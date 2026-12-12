// Aba de fadiga, índice de Hooper, prontidão pré-treino e histórico de jogos
import {
  appState,
  saveState,
  showToast,
  getTodayIso,
  getNowTimeStr,
  formatDateBr,
  getFatigueKey,
  ensureFatigueObj,
  computeReadinessProfile
} from "../state.js";
import { renderAll } from "./treino.js";
import { syncStateBackupInBackground } from "./sync.js";
import { switchTab } from "../app.js";

export function isGameFatigueCheckRequired(dayOverride) {
  const targetDay = dayOverride || appState.currentDay;
  if (targetDay !== "seg" && targetDay !== "sex") return { required: false, reason: "" };
  const f = ensureFatigueObj(appState.currentWeek, targetDay);
  const gameLabel = targetDay === "seg" ? "Jogo de Domingo (Segunda)" : "Jogo de Quinta 22h (Sexta)";

  if (!f.gameStatus) {
    return {
      required: true,
      reason: `Obrigatório na ${targetDay === "seg" ? "Segunda" : "Sexta"} (${gameLabel}): informe se você jogou, se não teve jogo ou se não foi jogar.`
    };
  }
  if (f.gameStatus === "Joguei" && (f.gameRpe === "" || f.sleep === "")) {
    return {
      required: true,
      reason: `Você marcou 'Joguei o Society' (${gameLabel}). Informe o Esforço do Jogo (1-10) e as Horas de Sono para o app adaptar seu treino.`
    };
  }
  return { required: false, reason: "" };
}


export function setFatigueContextDay(d) {
  appState.fatigueContextDay = (d === "sex") ? "sex" : "seg";
  ensureFatigueObj(appState.currentWeek, appState.fatigueContextDay);
  saveState(false);
  renderAll();
}


export function renderHooperScale(rowId, fieldName, currentVal) {
  const row = document.getElementById(rowId);
  if (!row) return;
  let out = "";
  for (let i = 1; i <= 7; i++) {
    const isAct = Number(currentVal) === i;
    const tone = i >= 6 ? "danger" : (i >= 4 ? "warn" : "");
    out += `<button type="button" class="scale-btn ${isAct ? 'active ' + tone : ''}" onclick="setHooperField('${fieldName}', ${i})">${i}</button>`;
  }
  row.innerHTML = out;
}


export function setHooperField(fieldName, val) {
  const fDay = appState.fatigueContextDay || "seg";
  const f = ensureFatigueObj(appState.currentWeek, fDay);
  f[fieldName] = val;
  saveState(true);
  renderAll();
}


export function saveFatigueInputs() {
  const fDay = appState.fatigueContextDay || "seg";
  const f = ensureFatigueObj(appState.currentWeek, fDay);
  appState.lombarPattern = document.getElementById("lombarPattern").value;
  f.gameStatus = document.getElementById("fatGameStatus").value;
  f.gameMin = document.getElementById("fatGameMin").value;
  f.gameRpe = document.getElementById("fatGameRpe").value;
  f.sleep = document.getElementById("fatSleep").value;
  f.bulgaro = document.getElementById("fatBulgaro").value;
  f.tendon = document.getElementById("fatTendon").value;
  f.tendon24h = document.getElementById("fatTendon24h").value;
  f.redFlag = document.getElementById("fatRedFlag").checked;
  f.weight = document.getElementById("fatWeight").value;
  f.savedDate = getTodayIso();
  saveState(true);
  renderAll();
}


export function saveFatigueAndGoToWorkout() {
  saveFatigueInputs();
  const fDay = appState.fatigueContextDay || "seg";
  const check = isGameFatigueCheckRequired(fDay);
  if (check.required) {
    showToast("🚨 " + check.reason);
    return;
  }

  const fk = getFatigueKey(appState.currentWeek, fDay);
  const f = ensureFatigueObj(appState.currentWeek, fDay);
  const prof = computeReadinessProfile(appState.currentWeek, fDay);

  const record = {
    id: fk,
    date: getTodayIso(),
    time: getNowTimeStr(),
    week: appState.currentWeek,
    day: fDay,
    dayLabel: fDay === "seg" ? "Segunda (Jogo Domingo)" : "Sexta (Jogo Quinta 22h)",
    gameStatus: f.gameStatus,
    srpe: prof.srpe || 0,
    hooper: prof.hooper || 0,
    sleep: f.sleep,
    tendon: f.tendon,
    tendon24h: f.tendon24h,
    redFlag: !!f.redFlag,
    weight: f.weight,
    lombar: appState.lombarPattern,
    level: prof.level,
    levelLabel: prof.label,
    diagnostic: prof.reasons.join(" • ")
  };

  if (!Array.isArray(appState.fatigueHistory)) appState.fatigueHistory = [];
  const idx = appState.fatigueHistory.findIndex(item => item.id === fk);
  if (idx >= 0) appState.fatigueHistory[idx] = record;
  else appState.fatigueHistory.unshift(record);

  appState.currentDay = fDay;
  saveState(true);
  renderAll();
  switchTab("treinos");
  showToast(`✅ ${prof.label}! Treino adaptado e sincronizando...`);
  syncStateBackupInBackground();
}


export function deleteFatigueHistoryItem(id) {
  appState.fatigueHistory = (appState.fatigueHistory || []).filter(item => item.id !== id);
  if (appState.fatigue && appState.fatigue[id]) delete appState.fatigue[id];
  saveState(true);
  renderAll();
  showToast("🗑️ Registro de jogo/fadiga removido.");
}


export function renderFatigueHistory() {
  const el = document.getElementById("fatigueHistoryList");
  if (!el) return;
  const list = appState.fatigueHistory || [];
  if (!list.length) {
    el.innerHTML = `<div style="font-size:0.75rem; color:var(--muted); padding:6px 0;">Nenhum registro de jogo ou fadiga salvo ainda.</div>`;
    return;
  }
  el.innerHTML = list.map(item => {
    const details = item.gameStatus === "Joguei"
      ? `sRPE: ${item.srpe || 0} UA • Hooper: ${item.hooper || 0}/28 • Sono: ${item.sleep || "-"}h • Tendão: ${item.tendon || 0}/10 (24h: ${item.tendon24h || "Não"})`
      : `Lombar: ${item.lombar || "-"} • Peso: ${item.weight || "-"}kg`;
    return `
      <div class="mgr-row" style="align-items:flex-start;">
        <div style="min-width:0; flex:1;">
          <div style="font-weight:800; color:#fff;">📅 ${formatDateBr(item.date)} • S${item.week} • ${item.dayLabel}</div>
          <div style="font-size:0.73rem; color:#6ee7b7; font-weight:800; margin:2px 0;">${item.levelLabel || item.gameStatus} (${item.gameStatus})</div>
          <div style="font-size:0.7rem; color:var(--muted);">${details}</div>
          <div style="font-size:0.69rem; color:#fde68a; margin-top:3px;">${item.diagnostic || ""}</div>
        </div>
        <button type="button" class="mgr-del-btn" onclick="deleteFatigueHistoryItem('${item.id}')">🗑️</button>
      </div>
    `;
  }).join("");
}


export function updateDiagnosticBanner() {
  const fDay = appState.fatigueContextDay || "seg";
  const prof = computeReadinessProfile(appState.currentWeek, fDay);
  const box = document.getElementById("diagnosticResult");
  if (!box) return;
  box.className = "readiness-banner" + (prof.level === "yellow" ? " yellow" : (prof.level === "red" ? " red" : ""));
  if (!prof.hasRecord) {
    box.innerHTML = `<div class="readiness-title">⚪ Aguardando Registro</div><div>Selecione se jogou, não teve jogo ou não foi jogar para calcular o Semáforo de Prontidão.</div>`;
    return;
  }
  box.innerHTML = `<div class="readiness-title">${prof.label}</div><div>${prof.reasons.join(" • ")}</div>`;
}

