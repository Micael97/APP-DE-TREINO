// Gerenciamento de exercícios customizados, sessões salvas e modal de reset geral
import { WORKOUT_DB } from "../data/treinos.js";
import {
  appState,
  saveState,
  showToast,
  formatDateBr,
  getSessionKey,
  getDayExercises,
  recordDeletedKey,
  clearDeletedKey,
  escapeHtml
} from "../state.js";
import { renderAll } from "./treino.js";
import { getRecordedHistoryItems } from "./desempenho.js";

export function openResetAllModal() {
  document.getElementById("resetAllModal").classList.remove("hidden");
}


export function closeResetAllModal() {
  document.getElementById("resetAllModal").classList.add("hidden");
}


export function addCustomExercise() {
  const dayKey = document.getElementById("addExDay").value;
  const name = document.getElementById("addExName").value.trim();
  const muscle = document.getElementById("addExMuscle").value;
  const sets = Math.max(1, Math.min(8, Number(document.getElementById("addExSets").value) || 3));
  const reps = document.getElementById("addExReps").value.trim() || "10-12";
  const rest = Math.max(15, Number(document.getElementById("addExRest").value) || 60);

  if (!name) {
    showToast("⚠️ Digite o nome do exercício para adicionar.");
    return;
  }

  const uid = "custom_" + Date.now();
  const newEx = {
    id: uid,
    cat: "Personalizado",
    muscleGroup: muscle,
    canonicalGroup: muscle,
    sheetName: name,
    sets: sets,
    reps: reps,
    rest: rest,
    rir: "1-2",
    obs: "Exercício adicionado manualmente pelo usuário.",
    updatedAt: new Date().toISOString(),
    optionsSafe: [{ id: uid + "_opt", label: name, yt: name + " execucao correta" }],
    optionsStd: [{ id: uid + "_opt", label: name, yt: name + " execucao correta" }]
  };

  if (!appState.customExercises[dayKey]) appState.customExercises[dayKey] = [];
  appState.customExercises[dayKey].push(newEx);
  clearDeletedKey("customExercises", uid);
  document.getElementById("addExName").value = "";
  saveState(true);
  renderAll();
  renderSheetsManager();
  showToast(`➕ "${name}" adicionado ao treino!`);
}


export function deleteExerciseById(dayKey, exId) {
  const ex = getDayExercises(dayKey).find(e => e.id === exId);
  const label = ex ? ex.sheetName : "este exercício";
  if (!window.confirm(`Deseja realmente remover "${label}" do treino?`)) return;
  if (exId.startsWith("custom_")) {
    recordDeletedKey("customExercises", exId);
    appState.customExercises[dayKey] = (appState.customExercises[dayKey] || []).filter(e => e.id !== exId);
  } else if (!appState.deletedExerciseIds.includes(exId)) {
    appState.deletedExerciseIds.push(exId);
  }
  saveState(true);
  renderAll();
  renderSheetsManager();
  showToast("🗑️ Exercício removido do treino.");
}


export function restoreDefaultExercises() {
  appState.deletedExerciseIds = [];
  appState.restoredDefaultAt = new Date().toISOString();
  saveState(true);
  renderAll();
  renderSheetsManager();
  showToast("↺ Exercícios padrão restaurados!");
}


export function deleteSavedSession(week, dayKey) {
  if (!window.confirm(`Deseja realmente excluir o treino S${week} (${String(dayKey).toUpperCase()}) incluindo séries, cardio e observações?`)) {
    return;
  }
  const sKey = getSessionKey(week, dayKey);
  recordDeletedKey("sessions", sKey);
  delete appState.sessions[sKey];
  const prefix = `w${week}_${dayKey}_`;
  Object.keys(appState.logs || {}).forEach(k => {
    if (k.startsWith(prefix)) delete appState.logs[k];
  });
  Object.keys(appState.exerciseNotes || {}).forEach(k => {
    if (k.startsWith(prefix)) delete appState.exerciseNotes[k];
  });
  if (appState.cardioLogs && appState.cardioLogs[sKey]) {
    delete appState.cardioLogs[sKey];
  }
  saveState(true);
  renderAll();
  renderSheetsManager();
  showToast(`🗑️ Treino S${week} (${dayKey.toUpperCase()}) excluído!`);
}


export function renderSheetsManager() {
  const dayKey = document.getElementById("addExDay") ? document.getElementById("addExDay").value : appState.currentDay;
  const exListEl = document.getElementById("mgrExerciseList");
  if (exListEl) {
    const exs = getDayExercises(dayKey);
    exListEl.innerHTML = exs.length ? exs.map(ex => `
      <div class="mgr-row">
        <div style="min-width:0;">
          <div style="font-weight:800;color:#fff;">${escapeHtml(ex.sheetName)}</div>
          <div style="font-size:0.69rem;color:var(--muted);">${escapeHtml(ex.muscleGroup)} • ${ex.sets}x ${escapeHtml(ex.reps)}</div>
        </div>
        <button type="button" class="mgr-del-btn" onclick="deleteExerciseById('${escapeHtml(dayKey)}', '${escapeHtml(ex.id)}')">🗑️ Excluir</button>
      </div>
    `).join("") : `<div style="font-size:0.75rem;color:var(--muted);padding:6px 0;">Nenhum exercício neste dia.</div>`;
  }

  const sessListEl = document.getElementById("mgrSessionList");
  if (sessListEl) {
    const rows = [];
    getRecordedHistoryItems().forEach(it => {
      rows.push(`
        <div class="mgr-row">
          <div style="min-width:0;">
            <div style="font-weight:800;color:#fff;">S${it.week} • ${escapeHtml(it.dayLabel)} ${it.finished ? "✅" : ""}</div>
            <div style="font-size:0.69rem;color:var(--muted);">${formatDateBr(it.date)} • ${it.durationMin || 0} min • ${it.volume.toLocaleString("pt-BR")} kg</div>
          </div>
          <button type="button" class="mgr-del-btn" onclick="deleteSavedSession(${it.week}, '${escapeHtml(it.day)}')">🗑️ Excluir</button>
        </div>
      `);
    });
    sessListEl.innerHTML = rows.length ? rows.join("") : `<div style="font-size:0.75rem;color:var(--muted);padding:6px 0;">Nenhum treino registrado ainda.</div>`;
  }

  const diagEl = document.getElementById("storageDiagBox");
  if (diagEl) {
    let kbUsed = "0";
    try {
      const raw = JSON.stringify(appState);
      kbUsed = (new Blob([raw]).size / 1024).toFixed(1);
    } catch (_) {}
    const finSessions = Object.values(appState.sessions || {}).filter(s => s && s.finished).length;
    const cardioCount = Object.values(appState.cardioLogs || {}).filter(c => c && (c.done || c.minutes || c.stress)).length;
    const bodyCount = (appState.bodyMetrics || []).length;
    const fatCount = (appState.fatigueHistory || []).length;
    diagEl.innerHTML = `
      <span class="gwp-meta-chip">✅ ${finSessions} treinos</span>
      <span class="gwp-meta-chip">🏃 ${cardioCount} cardios</span>
      <span class="gwp-meta-chip">🔋 ${fatCount} fadigas</span>
      <span class="gwp-meta-chip">📏 ${bodyCount} medidas</span>
      <span class="gwp-meta-chip">💾 ${kbUsed} KB local</span>
    `;
  }
}

