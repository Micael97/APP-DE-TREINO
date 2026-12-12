// Timer de descanso inline, áudio WAV/WebAudio, WakeLock e notificações do sistema
import { appState, saveState, showToast } from "../state.js";

let timerInterval = null;
let timerEndTime = 0;
let timerSeconds = 0;
let audioCtx = null;
let activeTimerBtnId = null;
let timerTimeout = null;
let wakeLockSentinel = null;
let keepAliveAudioEl = null;
let alarmWavAudioEl = null;


export function buildWavDataUri(samples, sampleRate) {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);
  const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
  }
  const bytes = new Uint8Array(buffer);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return "data:audio/wav;base64," + btoa(bin);
}


export function initAlarmAudioElements() {
  if (!keepAliveAudioEl) {
    // 1 segundo de áudio silencioso (mantém a aba acordada em segundo plano no Android/Chrome)
    const silentSamples = new Float32Array(8000);
    keepAliveAudioEl = new Audio(buildWavDataUri(silentSamples, 8000));
    keepAliveAudioEl.loop = true;
    keepAliveAudioEl.volume = 0.01;
  }
  if (!alarmWavAudioEl) {
    // Alarme nítido com 3 bipes (880Hz) em formato WAV nativo
    const sr = 16000;
    const totalLen = Math.floor(sr * 1.15);
    const samples = new Float32Array(totalLen);
    const beeps = [[0.0, 0.22], [0.34, 0.56], [0.68, 1.08]];
    for (let i = 0; i < totalLen; i++) {
      const t = i / sr;
      const inBeep = beeps.some(b => t >= b[0] && t <= b[1]);
      if (inBeep) {
        samples[i] = Math.sin(2 * Math.PI * 880 * t) * 0.65;
      }
    }
    alarmWavAudioEl = new Audio(buildWavDataUri(samples, sr));
    alarmWavAudioEl.volume = 1.0;
  }
}


export async function acquireWakeLock() {
  if (!appState.keepScreenOn) return;
  try {
    if ("wakeLock" in navigator && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => { wakeLockSentinel = null; });
    }
  } catch (e) {}
}


export function releaseWakeLock() {
  try {
    if (wakeLockSentinel) {
      wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch (e) {}
}


export function startBackgroundAudioKeepAlive() {
  try {
    initAlarmAudioElements();
    if (keepAliveAudioEl) {
      keepAliveAudioEl.currentTime = 0;
      const p = keepAliveAudioEl.play();
      if (p && p.catch) p.catch(() => {});
    }
    // Desbloqueia o elemento do alarme durante o toque do usuário
    if (alarmWavAudioEl) {
      alarmWavAudioEl.muted = true;
      const p2 = alarmWavAudioEl.play();
      if (p2 && p2.then) {
        p2.then(() => { alarmWavAudioEl.pause(); alarmWavAudioEl.currentTime = 0; alarmWavAudioEl.muted = false; }).catch(() => { alarmWavAudioEl.muted = false; });
      }
    }
  } catch (e) {}
}


export function stopBackgroundAudioKeepAlive() {
  try {
    if (keepAliveAudioEl) {
      keepAliveAudioEl.pause();
      keepAliveAudioEl.currentTime = 0;
    }
  } catch (e) {}
}


export function toggleKeepScreenOn() {
  appState.keepScreenOn = !appState.keepScreenOn;
  if (!appState.keepScreenOn) releaseWakeLock();
  else if (timerInterval) acquireWakeLock();
  saveState(false);
  updateAlarmOptionButtons();
  showToast(appState.keepScreenOn ? "🔆 Tela ativa durante o descanso: LIGADA" : "🌙 Tela ativa durante o descanso: DESLIGADA");
}


export function openNotifHelpModal() {
  const m = document.getElementById("notifHelpModal");
  if (m) m.classList.remove("hidden");
}


export function closeNotifHelpModal() {
  const m = document.getElementById("notifHelpModal");
  if (m) m.classList.add("hidden");
}


export function testAlarmSoundAndVibrate() {
  playBeep();
  try { if (navigator.vibrate) navigator.vibrate([250, 100, 250]); } catch (e) {}
  showToast("🔊 Alarme sonoro + vibração testados com sucesso!");
}


export async function dispatchSystemNotification(title, bodyText) {
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return false;
  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === "function") {
        await reg.showNotification(title, {
          body: bodyText,
          vibrate: [300, 120, 300, 120, 400],
          tag: "treino-rest-alarm",
          renotify: true
        });
        return true;
      }
    }
  } catch (e) {}
  try {
    new Notification(title, {
      body: bodyText,
      vibrate: [300, 120, 300, 120, 400]
    });
    return true;
  } catch (e) {
    return false;
  }
}


export async function requestAlarmNotifications() {
  if (typeof Notification === "undefined") {
    showToast("ℹ️ Este navegador não suporta notificações do sistema. Usando alarme sonoro + vibração.");
    testAlarmSoundAndVibrate();
    return;
  }

  if (Notification.permission === "granted") {
    updateAlarmOptionButtons();
    await dispatchSystemNotification("🔔 Notificações Ativas!", "O alarme de descanso está pronto para avisar você.");
    testAlarmSoundAndVibrate();
    showToast("✅ Notificações já estão ativadas!");
    return;
  }

  if (Notification.permission === "denied") {
    updateAlarmOptionButtons();
    openNotifHelpModal();
    return;
  }

  try {
    const res = await Notification.requestPermission();
    updateAlarmOptionButtons();
    if (res === "granted") {
      await dispatchSystemNotification("🔔 Notificações Ativadas!", "Avisaremos quando o seu descanso acabar.");
      showToast("🔔 Notificações de alarme ativadas!");
    } else if (res === "denied") {
      openNotifHelpModal();
    } else {
      showToast("ℹ️ Permissão não confirmada. Toque novamente em Ativar Notificação.");
    }
  } catch (e) {
    openNotifHelpModal();
  }
}


export function updateAlarmOptionButtons() {
  const wlBtn = document.getElementById("wakeLockToggleBtn");
  if (wlBtn) {
    wlBtn.textContent = appState.keepScreenOn ? "🔆 Tela Ativa: ON" : "🌙 Tela Ativa: OFF";
    wlBtn.classList.toggle("on", !!appState.keepScreenOn);
  }
  const nBtn = document.getElementById("notifPermBtn");
  if (nBtn) {
    const perm = (typeof Notification !== "undefined") ? Notification.permission : "unsupported";
    const granted = perm === "granted";
    const denied = perm === "denied";
    nBtn.textContent = granted ? "🔔 Notificação: ON" : (denied ? "🔕 Liberar Notif." : "🔔 Ativar Notificação");
    nBtn.classList.toggle("on", granted);
    nBtn.classList.toggle("warn", denied);
  }
}


export function sendAlarmNotification() {
  dispatchSystemNotification("⏱️ Descanso Finalizado!", "Hora da próxima série! Volte para o treino.");
}


export function playBeep() {
  try {
    initAlarmAudioElements();
    if (alarmWavAudioEl) {
      alarmWavAudioEl.muted = false;
      alarmWavAudioEl.currentTime = 0;
      const p = alarmWavAudioEl.play();
      if (p && p.catch) p.catch(() => {});
    }
  } catch (e) {}
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx && AudioContextClass) audioCtx = new AudioContextClass();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    if (audioCtx) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.55);
    }
  } catch (e) {}
  try { if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 400]); } catch (e) {}
}


export function formatMmSs(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}


export function resetActiveTimerBtnUI() {
  if (!activeTimerBtnId) return;
  const btn = document.getElementById(activeTimerBtnId);
  if (btn) {
    btn.classList.remove("running", "finished");
    btn.textContent = btn.dataset.defaultLabel || "⏱️ Timer";
  }
}


export function toggleInlineTimer(btnId, sec) {
  if (activeTimerBtnId === btnId && timerInterval) {
    stopInlineTimer();
    return;
  }
  startInlineTimer(btnId, sec);
}


export function startInlineTimer(btnId, sec) {
  if (timerInterval) clearInterval(timerInterval);
  if (timerTimeout) clearTimeout(timerTimeout);
  resetActiveTimerBtnUI();

  activeTimerBtnId = btnId;
  const duration = Number(sec) || 60;
  timerSeconds = duration;
  timerEndTime = Date.now() + duration * 1000;

  acquireWakeLock();
  startBackgroundAudioKeepAlive();
  updateInlineTimerBtn();

  timerInterval = setInterval(tickInlineTimer, 250);
  timerTimeout = setTimeout(tickInlineTimer, duration * 1000 + 80);
}


export function tickInlineTimer() {
  if (!timerEndTime) return;
  const rem = timerEndTime - Date.now();
  if (rem <= 0) {
    if (timerInterval) clearInterval(timerInterval);
    if (timerTimeout) clearTimeout(timerTimeout);
    timerInterval = null;
    timerTimeout = null;
    timerSeconds = 0;
    timerEndTime = 0;
    stopBackgroundAudioKeepAlive();
    releaseWakeLock();

    const btn = activeTimerBtnId ? document.getElementById(activeTimerBtnId) : null;
    if (btn) {
      btn.classList.remove("running");
      btn.classList.add("finished");
      btn.textContent = "🔔 Pronto!";
    }
    playBeep();
    sendAlarmNotification();
    showToast("🔔 Descanso finalizado! Próxima série!");
  } else {
    timerSeconds = Math.ceil(rem / 1000);
    updateInlineTimerBtn();
  }
}


export function stopInlineTimer() {
  if (timerInterval) clearInterval(timerInterval);
  if (timerTimeout) clearTimeout(timerTimeout);
  timerInterval = null;
  timerTimeout = null;
  timerSeconds = 0;
  timerEndTime = 0;
  stopBackgroundAudioKeepAlive();
  releaseWakeLock();
  resetActiveTimerBtnUI();
  activeTimerBtnId = null;
}


export function updateInlineTimerBtn() {
  if (!activeTimerBtnId) return;
  const btn = document.getElementById(activeTimerBtnId);
  if (!btn) return;
  btn.classList.add("running");
  btn.classList.remove("finished");
  btn.textContent = `⏳ ${formatMmSs(timerSeconds)} (Parar)`;
}


export function refreshActiveTimerUIIfRunning() {
  if (timerInterval && activeTimerBtnId) updateInlineTimerBtn();
}

export function handleVisibilityChange() {
  if (!document.hidden && timerEndTime > 0) {
    acquireWakeLock();
    tickInlineTimer();
  }
}
