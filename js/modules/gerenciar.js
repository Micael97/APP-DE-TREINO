// Gerenciamento de exercícios customizados, sessões salvas e modal de reset geral
import { WORKOUT_DB } from "../data/treinos.js";
import {
  appState,
  saveState,
  showToast,
  formatDateBr,
  getSessionKey,
  getDayExercises,
  getAllKnownWeeks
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
    optionsSafe: [{ id: uid + "_opt", label: name, yt: name + " execucao correta" }],
    optionsStd: [{ id: uid + "_opt", label: name, yt: name + " execucao correta" }]
  };

  if (!appState.customExercises[dayKey]) appState.customExercises[dayKey] = [];
  appState.customExercises[dayKey].push(newEx);
  document.getElementById("addExName").value = "";
  saveState(true);
  renderAll();
  renderSheetsManager();
  showToast(`➕ "${name}" adicionado ao treino!`);
}


export function deleteExerciseById(dayKey, exId) {
  if (exId.startsWith("custom_")) {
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
  saveState(true);
  renderAll();
  renderSheetsManager();
  showToast("↺ Exercícios padrão restaurados!");
}


export function deleteSavedSession(week, dayKey) {
  const sKey = getSessionKey(week, dayKey);
  delete appState.sessions[sKey];
  const prefix = `w${week}_${dayKey}_`;
  Object.keys(appState.logs).forEach(k => {
    if (k.startsWith(prefix)) delete appState.logs[k];
  });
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
          <div style="font-weight:800;color:#fff;">${ex.sheetName}</div>
          <div style="font-size:0.69rem;color:var(--muted);">${ex.muscleGroup} • ${ex.sets}x ${ex.reps}</div>
        </div>
        <button type="button" class="mgr-del-btn" onclick="deleteExerciseById('${dayKey}', '${ex.id}')">🗑️ Excluir</button>
      </div>
    `).join("") : `<div style="font-size:0.75rem;color:var(--muted);padding:6px 0;">Nenhum exercício neste dia.</div>`;
  }

  const sessListEl = document.getElementById("mgrSessionList");
  if (sessListEl) {
    const daysOrder = ["seg", "ter", "qui", "sex"];
    const dayNames = { seg: "SEG (Sup A)", ter: "TER (Inf A)", qui: "QUI (Sup B)", sex: "SEX (Inf B)" };
    const rows = [];
    getRecordedHistoryItems().forEach(it => {
      rows.push(`
        <div class="mgr-row">
          <div style="min-width:0;">
            <div style="font-weight:800;color:#fff;">S${it.week} • ${it.dayLabel} ${it.finished ? '✅' : ''}</div>
            <div style="font-size:0.69rem;color:var(--muted);">${formatDateBr(it.date)} • ${it.durationMin || 0} min • ${it.volume.toLocaleString("pt-BR")} kg</div>
          </div>
          <button type="button" class="mgr-del-btn" onclick="deleteSavedSession(${it.week}, '${it.day}')">🗑️ Excluir</button>
        </div>
      `);
    });
    sessListEl.innerHTML = rows.length ? rows.join("") : `<div style="font-size:0.75rem;color:var(--muted);padding:6px 0;">Nenhum treino registrado ainda.</div>`;
  }
}

