// Timer de descanso inline, alarme WebAudio sem baixar volume da música (sem audio-ducking), WakeLock e notificações
import { appState, saveState, showToast } from "../state.js";

let timerInterval = null;
let timerEndTime = 0;
let timerSeconds = 0;
let audioCtx = null;
let suspendAudioTimer = null;
let activeTimerBtnId = null;
let timerTimeout = null;
let wakeLockSentinel = null;


function getOrCreateAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx || audioCtx.state === "closed") {
    audioCtx = new AudioContextClass();
  }
  return audioCtx;
}

function scheduleAudioContextSuspend(delayMs = 1350) {
  clearTimeout(suspendAudioTimer);
  suspendAudioTimer = setTimeout(() => {
    try {
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
    } catch (e) {}
  }, delayMs);
}

// Mantido como stub exportado para compatibilidade caso algum módulo importe
export function buildWavDataUri(samples, sampleRate) {
  return "";
}

export function initAlarmAudioElements() {
  // Não cria <audio> em loop para evitar roubar o foco de áudio (ducking) do Spotify/YouTube Music no fone
  getOrCreateAudioContext();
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
  // Apenas desbloqueia o AudioContext no toque do usuário e suspende imediatamente
  // para NÃO baixar o volume da música no fone de ouvido durante o descanso.
  try {
    const ctx = getOrCreateAudioContext();
    if (!ctx) return;
    clearTimeout(suspendAudioTimer);
    if (ctx.state === "suspended") {
      ctx.resume().then(() => {
        if (ctx.state === "running") ctx.suspend().catch(() => {});
      }).catch(() => {});
    } else if (ctx.state === "running") {
      ctx.suspend().catch(() => {});
    }
  } catch (e) {}
}


export function stopBackgroundAudioKeepAlive() {
  try {
    clearTimeout(suspendAudioTimer);
    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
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
  showToast("🔊 Alarme sonoro + vibração testados sem baixar sua música!");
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
          renotify: true,
          silent: true
        });
        return true;
      }
    }
  } catch (e) {}
  try {
    new Notification(title, {
      body: bodyText,
      vibrate: [300, 120, 300, 120, 400],
      silent: true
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
  // Toca 3 bipes limpos via Web Audio API (sem <audio> HTML5) e suspende logo em seguida
  // para liberar o canal de áudio e não manter a música do fone baixa.
  try {
    const ctx = getOrCreateAudioContext();
    if (ctx) {
      const fireBeeps = () => {
        const now = ctx.currentTime;
        const pulses = [
          [0.00, 0.18],
          [0.26, 0.44],
          [0.52, 0.85]
        ];
        pulses.forEach(([startOff, endOff]) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(880, now + startOff);
          gain.gain.setValueAtTime(0.0001, now + startOff);
          gain.gain.linearRampToValueAtTime(0.32, now + startOff + 0.015);
          gain.gain.setValueAtTime(0.32, now + endOff - 0.02);
          gain.gain.linearRampToValueAtTime(0.0001, now + endOff);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + startOff);
          osc.stop(now + endOff + 0.01);
        });
        scheduleAudioContextSuspend(1050);
      };

      if (ctx.state === "suspended") {
        ctx.resume().then(fireBeeps).catch(() => {});
      } else {
        fireBeeps();
      }
    }
  } catch (e) {}
  try { if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 400]); } catch (e) {}
}


export function formatMmSs(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}


function getTimerTargets(btnId) {
  if (!btnId) return [];
  const targets = [];
  const main = document.getElementById(btnId);
  if (main) targets.push(main);
  document.querySelectorAll(`[data-timer-mirror="${btnId}"]`).forEach(el => targets.push(el));
  return targets;
}

export function resetActiveTimerBtnUI() {
  if (!activeTimerBtnId) return;
  getTimerTargets(activeTimerBtnId).forEach(btn => {
    btn.classList.remove("running", "finished");
    btn.textContent = btn.dataset.defaultLabel || "⏱️ Timer";
  });
}


let floatingFinishHideTimer = null;

function updateFloatingRestBar(state) {
  const bar = document.getElementById("floatingRestBar");
  if (!bar) return;
  const clockEl = document.getElementById("floatingRestClock");
  const statusEl = document.getElementById("floatingRestStatus");
  const adjBtns = bar.querySelectorAll(".floating-rest-adj");

  if (floatingFinishHideTimer) {
    clearTimeout(floatingFinishHideTimer);
    floatingFinishHideTimer = null;
  }

  if (state === "hidden") {
    bar.classList.add("hidden");
    bar.classList.remove("finished");
    return;
  }

  bar.classList.remove("hidden");
  if (state === "finished") {
    bar.classList.add("finished");
    if (clockEl) clockEl.textContent = "🔔 00:00";
    if (statusEl) statusEl.textContent = "Descanso pronto!";
    adjBtns.forEach(b => b.classList.add("hidden"));
    floatingFinishHideTimer = setTimeout(() => {
      if (!timerInterval) bar.classList.add("hidden");
    }, 8000);
  } else {
    bar.classList.remove("finished");
    if (clockEl) clockEl.textContent = `⏳ ${formatMmSs(timerSeconds)}`;
    if (statusEl) statusEl.textContent = "Descanso ativo";
    adjBtns.forEach(b => b.classList.remove("hidden"));
  }
}

export function adjustInlineTimer(deltaSec) {
  if (!timerEndTime || !timerInterval) return;
  const nextEnd = timerEndTime + Number(deltaSec) * 1000;
  const minEnd = Date.now() + 3000;
  timerEndTime = Math.max(minEnd, nextEnd);
  if (timerTimeout) clearTimeout(timerTimeout);
  timerTimeout = setTimeout(tickInlineTimer, Math.max(100, timerEndTime - Date.now() + 80));
  timerSeconds = Math.ceil((timerEndTime - Date.now()) / 1000);
  updateInlineTimerBtn();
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
    releaseWakeLock();

    getTimerTargets(activeTimerBtnId).forEach(btn => {
      btn.classList.remove("running");
      btn.classList.add("finished");
      btn.textContent = "🔔 Pronto!";
    });
    updateFloatingRestBar("finished");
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
  updateFloatingRestBar("hidden");
  activeTimerBtnId = null;
}


export function updateInlineTimerBtn() {
  if (!activeTimerBtnId) return;
  getTimerTargets(activeTimerBtnId).forEach(btn => {
    btn.classList.add("running");
    btn.classList.remove("finished");
    btn.textContent = btn.hasAttribute("data-timer-mirror")
      ? `⏳ ${formatMmSs(timerSeconds)}`
      : `⏳ ${formatMmSs(timerSeconds)} (Parar)`;
  });
  updateFloatingRestBar("running");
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