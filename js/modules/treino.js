// Aba principal de treino: renderização da lista de exercícios, cronômetro da sessão e registro de séries
import { WORKOUT_DB } from "../data/treinos.js";
import { getVariationObs } from "../data/equipamentos.js";
import {
  appState,
  saveState,
  showToast,
  getTodayIso,
  getNowTimeStr,
  formatDateBr,
  getSessionKey,
  ensureSessionObj,
  ensureFatigueObj,
  computeReadinessProfile,
  getDayExercises,
  getOptionsForEx,
  getActiveOption,
  getEffectiveExerciseConfig,
  getLogKey,
  getPriorWeeksChronological,
  getLatestBodyWeight,
  clearDeletedKey,
  parseNum,
  parseRepsNumber,
  escapeHtml
} from "../state.js";
import {
  isGameFatigueCheckRequired,
  renderHooperScale,
  renderQuickNumericScale,
  renderWeeklyGameLoadSummary,
  updateDiagnosticBanner,
  renderFatigueHistory
} from "./fadiga.js";
import { startInlineTimer, updateAlarmOptionButtons, refreshActiveTimerUIIfRunning } from "./notificacoes.js";
import { renderCalendarModal } from "./calendario.js";
import { switchTab } from "../app.js";
import { hydrateCardPhoto, syncCardMotionTimer, isCardMotionOn } from "./fotos.js";
import { buildCardioCardElement, isCardioDone, saveCardioField, setCardioStress, toggleCardioDone as toggleCardioDoneState } from "./cardio.js";

const MOBILITY_SETS_COUNT = 3;
let workoutTimerInterval = null;
let activeSetModalCtx = null;

// Cards concluídos que o usuário expandiu manualmente para consulta/edição
const expandedCompletedCards = new Set();

function getCollapseKey(type, id, subId = "") {
  return `w${appState.currentWeek}_${appState.currentDay}_${type}_${id}${subId ? "_" + subId : ""}`;
}

export function toggleCompletedCard(collapseKey) {
  if (!collapseKey) return;
  if (expandedCompletedCards.has(collapseKey)) expandedCompletedCards.delete(collapseKey);
  else expandedCompletedCards.add(collapseKey);
  renderAll();
}

export function toggleAllCompletedCards() {
  const keys = getCompletedCardKeysForCurrentDay();
  if (!keys.length) return;
  const allExpanded = keys.every(k => expandedCompletedCards.has(k));
  if (allExpanded) keys.forEach(k => expandedCompletedCards.delete(k));
  else keys.forEach(k => expandedCompletedCards.add(k));
  renderAll();
}

export function toggleCardioDone() {
  toggleCardioDoneState(nowDone => {
    const cardioKey = getCollapseKey("cardio", "day");
    expandedCompletedCards.delete(cardioKey);
    if (nowDone) showToast("✅ Cardio concluído e recolhido!");
    renderAll();
  });
}

export { saveCardioField, setCardioStress };

function getCompletedCardKeysForCurrentDay() {
  const keys = [];
  const readiness = computeReadinessProfile(appState.currentWeek, appState.currentDay);
  const allDayEx = getDayExercises(appState.currentDay);
  allDayEx.forEach(ex => {
    const opts = getOptionsForEx(ex);
    if (ex.id.endsWith("_mob")) {
      let doneItems = 0;
      opts.forEach(o => {
        let doneSets = 0;
        for (let s = 1; s <= MOBILITY_SETS_COUNT; s++) {
          if (appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, o.id, s)]?.done) doneSets++;
        }
        if (doneSets === MOBILITY_SETS_COUNT) {
          doneItems++;
          keys.push(getCollapseKey("mobitem", ex.id, o.id));
        }
      });
      if (opts.length > 0 && doneItems === opts.length) {
        keys.push(getCollapseKey("ex", ex.id));
      }
      return;
    }
    const { activeOpt, effectiveSets } = getEffectiveExerciseConfig(ex, appState.currentWeek, appState.currentDay, readiness);
    let doneSets = 0;
    for (let s = 1; s <= effectiveSets; s++) {
      if (appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, activeOpt.id, s)]?.done) doneSets++;
    }
    if (effectiveSets > 0 && doneSets === effectiveSets) {
      keys.push(getCollapseKey("ex", ex.id));
    }
  });
  if (isCardioDone(appState.currentWeek, appState.currentDay)) {
    keys.push(getCollapseKey("cardio", "day"));
  }
  return keys;
}

function buildExerciseDoneSummary(ex, activeOpt, effectiveSets) {
  const weights = [];
  const repsList = [];
  for (let s = 1; s <= effectiveSets; s++) {
    const entry = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, activeOpt.id, s)];
    if (entry && entry.done) {
      if (entry.weight !== "" && entry.weight !== undefined) weights.push(String(entry.weight));
      if (entry.reps !== "" && entry.reps !== undefined) repsList.push(String(entry.reps));
    }
  }
  const base = `${effectiveSets}/${effectiveSets} séries`;
  if (!weights.length && !repsList.length) return base;
  const uniqueWeights = [...new Set(weights)];
  if (uniqueWeights.length === 1 && repsList.length) {
    return `${base} • ${uniqueWeights[0]}kg (${repsList.join("/")})`;
  }
  if (weights.length) {
    const nums = weights.map(w => Number(String(w).replace(",", "."))).filter(n => !isNaN(n));
    if (nums.length) {
      const maxW = Math.max(...nums);
      return `${base} • topo ${maxW}kg`;
    }
  }
  return `${base} • ${repsList.join("/")} reps`;
}

export function getCurrentWorkoutElapsedSec(sess) {
  if (!sess) return 0;
  let total = Number(sess.elapsedSec) || 0;
  if (sess.timerRunning && sess.timerStartedAt > 0) {
    total += Math.max(0, Math.floor((Date.now() - sess.timerStartedAt) / 1000));
  }
  return total;
}


export function formatHhMmSs(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  return `${String(Math.floor(sec / 3600)).padStart(2, "0")}:${String(Math.floor((sec % 3600) / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}


export function stopWorkoutIntervalLoop() {
  if (workoutTimerInterval !== null) {
    clearInterval(workoutTimerInterval);
    workoutTimerInterval = null;
  }
}

export function startWorkoutIntervalLoop() {
  stopWorkoutIntervalLoop();
  workoutTimerInterval = setInterval(() => {
    const sess = appState.sessions && appState.sessions[getSessionKey(appState.currentWeek, appState.currentDay)];
    if (!sess || !sess.timerRunning) {
      stopWorkoutIntervalLoop();
      return;
    }
    const disp = document.getElementById("workoutElapsedDisplay");
    if (disp) disp.textContent = formatHhMmSs(getCurrentWorkoutElapsedSec(sess));
  }, 1000);
}


export function ensureSessionStartedOnAction() {
  const sKey = getSessionKey(appState.currentWeek, appState.currentDay);
  clearDeletedKey("sessions", sKey);
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  if (!sess.date) sess.date = getTodayIso();
  if (!sess.startTime) sess.startTime = getNowTimeStr();
  if (!sess.timerRunning && !sess.finished && !sess.elapsedSec) {
    sess.timerRunning = true;
    sess.timerStartedAt = Date.now();
    startWorkoutIntervalLoop();
  }
  sess.updatedAt = new Date().toISOString();
}


export function toggleWorkoutTimer() {
  const sKey = getSessionKey(appState.currentWeek, appState.currentDay);
  clearDeletedKey("sessions", sKey);
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  if (!sess.date) sess.date = getTodayIso();
  if (!sess.startTime) sess.startTime = getNowTimeStr();
  if (sess.timerRunning) {
    sess.elapsedSec = getCurrentWorkoutElapsedSec(sess);
    sess.timerRunning = false;
    sess.timerStartedAt = 0;
    stopWorkoutIntervalLoop();
    if (!sess.durationMin) sess.durationMin = Math.max(1, Math.round(sess.elapsedSec / 60));
  } else {
    sess.timerRunning = true;
    sess.timerStartedAt = Date.now();
    startWorkoutIntervalLoop();
  }
  sess.updatedAt = new Date().toISOString();
  saveState(true);
  renderAll();
}


export function resetWorkoutTimer() {
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  sess.elapsedSec = 0;
  sess.timerRunning = false;
  sess.timerStartedAt = 0;
  sess.updatedAt = new Date().toISOString();
  stopWorkoutIntervalLoop();
  saveState(true);
  renderAll();
}


export function formatTimeInput(el) {
  let digits = el.value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    el.value = digits.slice(0, 2) + ":" + digits.slice(2);
  } else {
    el.value = digits;
  }
}


export function updateSessionMeta(field, val) {
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  sess[field] = val;
  if (field === "durationMin" && val !== "") {
    sess.elapsedSec = Number(val) * 60;
    sess.timerRunning = false;
    sess.timerStartedAt = 0;
    stopWorkoutIntervalLoop();
  }
  sess.updatedAt = new Date().toISOString();
  saveState(true);
  renderAll();
}


export function reopenDaySession() {
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  sess.finished = false;
  sess.updatedAt = new Date().toISOString();
  saveState(true);
  renderAll();
  showToast("✏️ Dia reaberto para edição!");
}


export function setWeek(w) {
  appState.currentWeek = w;
  saveState(false);
  renderAll();
  renderCalendarModal();
}


export function setDay(d) {
  appState.currentDay = d;
  if (d === "seg" || d === "sex") {
    appState.fatigueContextDay = d;
    const req = isGameFatigueCheckRequired(d);
    saveState(false);
    renderAll();
    if (req.required) {
      switchTab("fadiga");
      showToast(`🔋 Obrigatório na ${d === "seg" ? "Segunda" : "Sexta"}: preencha o status do jogo para iniciar o treino!`);
      const sel = document.getElementById("fatGameStatus");
      if (sel) sel.focus();
      return;
    }
  } else {
    saveState(false);
    renderAll();
  }
}


export function toggleLombarSafe() {
  const readiness = computeReadinessProfile(appState.currentWeek, appState.currentDay);
  if (readiness.forceLombarSafe && appState.lombarSafe) {
    showToast("🚨 Red Flag Lombar ativa na aba Fadiga — Lombar Safe mantido ligado por segurança.");
    return;
  }
  appState.lombarSafe = !appState.lombarSafe;
  saveState(true);
  renderAll();
}


export function getPreviousExerciseHistory(ex, dayKey, activeOpt) {
  const knownWeeks = getPriorWeeksChronological(appState.currentWeek);
  const targetOpt = activeOpt || getActiveOption(ex);

  // 1) Busca primeiro o histórico EXATO da variação selecionada
  for (let i = 0; i < knownWeeks.length; i++) {
    const w = knownWeeks[i];
    const parts = [];
    for (let s = 1; s <= ex.sets; s++) {
      const entry = appState.logs[getLogKey(w, dayKey, ex.id, targetOpt.id, s)];
      if (entry && entry.done && (entry.weight || entry.reps)) {
        parts.push(`${escapeHtml(entry.weight || 0)}kg×${escapeHtml(entry.reps || 0)}`);
      }
    }
    if (parts.length > 0) {
      const sess = appState.sessions[getSessionKey(w, dayKey)];
      const dateTag = (sess && sess.date) ? ` • ${formatDateBr(sess.date).slice(0, 5)}` : "";
      return `📌 Última vez nesta variação (S${w}${dateTag}): <b>${parts.join(" | ")}</b>`;
    }
  }

  // 2) Se nunca fez esta variação, mostra outra variação apenas como referência identificada
  const otherOpts = getOptionsForEx(ex).filter(o => o.id !== targetOpt.id);
  for (let i = 0; i < knownWeeks.length; i++) {
    const w = knownWeeks[i];
    for (let j = 0; j < otherOpts.length; j++) {
      const o = otherOpts[j];
      const parts = [];
      for (let s = 1; s <= ex.sets; s++) {
        const entry = appState.logs[getLogKey(w, dayKey, ex.id, o.id, s)];
        if (entry && entry.done && (entry.weight || entry.reps)) {
          parts.push(`${escapeHtml(entry.weight || 0)}kg×${escapeHtml(entry.reps || 0)}`);
        }
      }
      if (parts.length > 0) {
        return `ℹ️ Sem histórico nesta variação • Última em <i>${escapeHtml(o.label)}</i> (S${w}): <b>${parts.join(" | ")}</b>`;
      }
    }
  }
  return "";
}


export function selectEquipment(exId, optId) {
  const modePrefix = appState.lombarSafe ? "safe_" : "std_";
  appState.selectedEquip[modePrefix + appState.currentDay + "_" + exId] = optId;
  saveState(true);
  renderAll();
}




function getExNoteKey(week, day, exId) {
  return `w${week}_${day}_${exId}`;
}

function getExerciseNote(week, day, exId) {
  if (!appState.exerciseNotes || typeof appState.exerciseNotes !== "object") {
    appState.exerciseNotes = {};
  }
  return appState.exerciseNotes[getExNoteKey(week, day, exId)] || { altVar: "", desc: "" };
}

function buildObservationCardHtml(exId) {
  const note = getExerciseNote(appState.currentWeek, appState.currentDay, exId);
  const hasContent = Boolean((note.altVar && note.altVar.trim()) || (note.desc && note.desc.trim()));
  const safeExId = escapeHtml(exId);
  const badgeId = `obsSaved_${safeExId}`;
  return `
    <div class="gwp-obs-card ${hasContent ? "has-note" : ""}">
      <div class="gwp-obs-card-head">
        <span class="gwp-obs-card-title">📝 Observação</span>
        <span class="gwp-obs-saved-pill" id="${badgeId}">${hasContent ? "✓ Salvo" : "Opcional"}</span>
      </div>
      <div class="gwp-obs-fields">
        <input type="text" class="gwp-obs-input"
          placeholder="Outra variação que fez no dia (ex: Tríceps Francês, máquina diferente...)"
          value="${escapeHtml(note.altVar)}"
          oninput="saveExerciseNoteField('${safeExId}', 'altVar', this.value)" />
        <textarea class="gwp-obs-textarea" rows="2"
          placeholder="Descreva como foi o exercício (carga, execução, pump, desconforto...)"
          oninput="saveExerciseNoteField('${safeExId}', 'desc', this.value)">${escapeHtml(note.desc)}</textarea>
      </div>
    </div>
  `;
}

export function saveExerciseNoteField(exId, field, value) {
  if (!appState.exerciseNotes || typeof appState.exerciseNotes !== "object") {
    appState.exerciseNotes = {};
  }
  const k = getExNoteKey(appState.currentWeek, appState.currentDay, exId);
  const cur = appState.exerciseNotes[k] || { altVar: "", desc: "" };
  cur[field] = String(value || "");
  cur.updatedAt = new Date().toISOString();
  appState.exerciseNotes[k] = cur;
  clearDeletedKey("sessions", getSessionKey(appState.currentWeek, appState.currentDay));
  saveState(true);
  const badge = document.getElementById(`obsSaved_${exId}`);
  if (badge) {
    const filled = Boolean(cur.altVar.trim() || cur.desc.trim());
    badge.textContent = filled ? "✓ Salvo" : "Opcional";
  }
}

export function renderAll() {
  const hWeek = document.getElementById("headerWeekBadge");
  if (hWeek) hWeek.textContent = "S" + appState.currentWeek;

  // Calcula prontidão antes de desenhar o botão Lombar Safe para refletir Red Flag imediatamente
  const readiness = computeReadinessProfile(appState.currentWeek, appState.currentDay);
  if (readiness.forceLombarSafe && !appState.lombarSafe) {
    appState.lombarSafe = true;
  }

  const lBtn = document.getElementById("lombarBtn");
  if (lBtn) {
    lBtn.textContent = appState.lombarSafe ? "🛡️ Lombar Safe: ON" : "⚡ Lombar Safe: OFF";
    lBtn.classList.toggle("off", !appState.lombarSafe);
  }

  ["seg", "ter", "qui", "sex"].forEach(d => {
    const pill = document.getElementById("dayPill-" + d);
    const dSess = appState.sessions && appState.sessions[getSessionKey(appState.currentWeek, d)];
    if (pill) {
      pill.classList.toggle("active", d === appState.currentDay);
      pill.classList.toggle("finished-day", !!(dSess && dSess.finished));
    }
    const badgeEl = document.getElementById("dayBadge-" + d);
    if (badgeEl) badgeEl.innerHTML = (dSess && dSess.finished) ? `<span class="day-done-badge">✅ Finalizado</span>` : "";
  });

  const checkGame = isGameFatigueCheckRequired();
  const alertTreino = document.getElementById("mandatoryGameAlertTreino");
  const alertTreinoTxt = document.getElementById("mandatoryGameAlertText");
  if (alertTreino) {
    alertTreino.classList.toggle("hidden", !checkGame.required);
    if (alertTreinoTxt && checkGame.required) alertTreinoTxt.textContent = checkGame.reason;
  }
  const alertFadiga = document.getElementById("mandatoryGameAlertFadiga");
  const alertFadigaTxt = document.getElementById("mandatoryGameAlertFadigaText");
  if (alertFadiga) {
    alertFadiga.classList.toggle("hidden", !checkGame.required);
    if (alertFadigaTxt && checkGame.required) alertFadigaTxt.textContent = checkGame.reason;
  }

  const curSess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  if (curSess.timerRunning && !workoutTimerInterval) {
    startWorkoutIntervalLoop();
  } else if (!curSess.timerRunning && workoutTimerInterval) {
    stopWorkoutIntervalLoop();
  }

  const sPanel = document.getElementById("sessionPanel");
  if (sPanel) sPanel.classList.toggle("finished", !!curSess.finished);

  const sBadge = document.getElementById("sessionStatusBadge");
  if (sBadge) {
    sBadge.textContent = curSess.finished ? "✅ DIA FINALIZADO" : (curSess.timerRunning ? "⏱️ Treinando" : "📝 Em Andamento");
    sBadge.classList.toggle("done", !!curSess.finished);
  }

  const wDisp = document.getElementById("workoutElapsedDisplay");
  if (wDisp) wDisp.textContent = formatHhMmSs(getCurrentWorkoutElapsedSec(curSess));

  const wToggleBtn = document.getElementById("workoutTimerToggleBtn");
  if (wToggleBtn) {
    wToggleBtn.textContent = curSess.timerRunning ? "⏸ Pausar" : (curSess.elapsedSec > 0 ? "▶ Retomar" : "▶ Iniciar");
    wToggleBtn.classList.toggle("stop", !!curSess.timerRunning);
  }

  const sDateIn = document.getElementById("sessionDateInput");
  if (sDateIn) sDateIn.value = curSess.date || getTodayIso();
  const sTimeIn = document.getElementById("sessionTimeInput");
  if (sTimeIn) sTimeIn.value = curSess.startTime || "";
  const sDurIn = document.getElementById("sessionDurationInput");
  if (sDurIn) sDurIn.value = curSess.durationMin !== "" ? curSess.durationMin : "";

  const finBanner = document.getElementById("dayFinishedBanner");
  const finDetails = document.getElementById("dayFinishedDetails");
  if (finBanner) {
    finBanner.classList.toggle("hidden", !curSess.finished);
    if (curSess.finished && finDetails) {
      finDetails.textContent = `Data: ${formatDateBr(curSess.date)} | Hora: ${curSess.startTime || '--:--'}${curSess.endTime ? ' às ' + curSess.endTime : ''} | Duração: ${curSess.durationMin || 0} min`;
    }
  }

  const finishBtn = document.getElementById("finishSyncBtn");
  if (finishBtn) {
    finishBtn.textContent = curSess.finished
      ? "✅ Dia Finalizado! (Toque para Re-sincronizar)"
      : "☁️ Finalizar e Sincronizar Treino na Planilha";
  }

  const rBanner = document.getElementById("workoutReadinessBanner");
  if (rBanner) {
    if (readiness.hasRecord) {
      rBanner.className = "readiness-banner" + (readiness.level === "yellow" ? " yellow" : (readiness.level === "red" ? " red" : ""));
      rBanner.innerHTML = `<div class="readiness-title">${escapeHtml(readiness.label)}</div><div>${escapeHtml(readiness.reasons.join(" • "))}</div>`;
      rBanner.classList.remove("hidden");
    } else {
      rBanner.classList.add("hidden");
    }
  }

  const dayObj = WORKOUT_DB[appState.currentDay];
  const alertEl = document.getElementById("dayAlert");
  if (alertEl) alertEl.textContent = appState.lombarSafe ? dayObj.alertSafe : dayObj.alertStd;

  const listEl = document.getElementById("workoutList");
  if (listEl) {
    listEl.innerHTML = "";
    const allDayEx = getDayExercises(appState.currentDay);
    const motionOn = isCardMotionOn();
    const completedKeys = getCompletedCardKeysForCurrentDay();
    const totalTopBlocks = allDayEx.length + 1; // exercícios + cardio
    let completedTopBlocks = 0;

    // Toolbar placeholder (preenchida após contar blocos concluídos)
    const toolbarEl = document.createElement("div");
    listEl.appendChild(toolbarEl);

    let exVisualIndex = 0;

    allDayEx.forEach(ex => {
      const opts = getOptionsForEx(ex);
      const isMobility = ex.id.endsWith("_mob");

      if (isMobility) {
        const mobSetsCount = MOBILITY_SETS_COUNT;
        let completedExercisesCount = 0;

        const mobPhotoTasks = [];
        const mobItemsHtml = opts.map((o, mIdx) => {
          let doneSetsForThisMob = 0;
          let setBtnsHtml = "";
          for (let s = 1; s <= mobSetsCount; s++) {
            const entry = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, o.id, s)] || { done: false };
            if (entry.done) doneSetsForThisMob++;
            setBtnsHtml += `
              <button type="button" class="done-btn ${entry.done ? "completed" : ""}"
                onclick="toggleMobilitySet('${ex.id}', '${o.id}', ${s}, ${ex.rest})">
                ${entry.done ? "✓ Série " + s : "Série " + s}
              </button>
            `;
          }
          const isItemComplete = doneSetsForThisMob === mobSetsCount;
          if (isItemComplete) completedExercisesCount++;
          const mobItemKey = getCollapseKey("mobitem", ex.id, o.id);
          const isMobItemCollapsed = isItemComplete && !expandedCompletedCards.has(mobItemKey);
          const mobImgId = `gwpMobImg_${ex.id}_${o.id}`;
          mobPhotoTasks.push({ imgId: mobImgId, optId: o.id, label: o.label });

          const safeExId = escapeHtml(ex.id);
          const safeOptId = escapeHtml(o.id);
          const safeOptLabel = escapeHtml(o.label);

          const mobDoneBarHtml = isItemComplete ? `
            <div class="gwp-done-bar gwp-done-bar-sub" onclick="toggleCompletedCard('${escapeHtml(mobItemKey)}')" role="button" tabindex="0" aria-expanded="${!isMobItemCollapsed}">
              <span class="gwp-done-bar-check">✓</span>
              <span class="gwp-done-bar-info">
                <span class="gwp-done-bar-title">${safeOptLabel}</span>
                <span class="gwp-done-bar-meta">Mobilidade ${mIdx + 1} • ${mobSetsCount}/${mobSetsCount} séries</span>
              </span>
              <span class="gwp-done-bar-toggle">${isMobItemCollapsed ? "Ver ▾" : "Ocultar ▴"}</span>
            </div>
          ` : "";

          return `
            <div class="mob-item-box gwp-mob-card ${isItemComplete ? "mob-done" : ""} ${isMobItemCollapsed ? "gwp-card-collapsed" : ""}">
              ${mobDoneBarHtml}
              <div class="gwp-card-collapsible">
                <div class="gwp-hero-box gwp-mob-hero ${isItemComplete ? "is-done" : ""}" onclick="openMuscleModalForEx('${safeExId}', 'howto', '${safeOptId}')" role="button" tabindex="0" title="Toque para ver passo a passo, 2D e 3D">
                  <img id="${mobImgId}" class="gwp-poster-img gwp-hero-img" alt="${safeOptLabel}" loading="lazy" />
                  <div class="gwp-hero-grad"></div>
                  <div class="gwp-hero-top">
                    <span class="gwp-poster-idx">MOBILIDADE ${mIdx + 1}</span>
                    <div class="gwp-hero-top-right">
                      <span class="gwp-count-pill ${isItemComplete ? "done" : ""}">${isItemComplete ? "✓ " : ""}${doneSetsForThisMob}/${mobSetsCount}</span>
                      <button type="button" class="gwp-hero-motion-btn" onclick="toggleCardMotion(event)" title="${motionOn ? "Pausar movimento" : "Ativar movimento"}">${motionOn ? "⏸" : "▶"}</button>
                    </div>
                  </div>
                  <div class="gwp-poster-play">${isItemComplete ? "✓" : "▶"}</div>
                  <div class="gwp-hero-bottom">
                    <div class="gwp-mob-hero-title">${safeOptLabel}</div>
                  </div>
                </div>
                <div class="gwp-mob-body">
                  <div class="gwp-mob-subrow">
                    <div class="mob-item-status">${isItemComplete ? "✅ Concluída (" + mobSetsCount + "/" + mobSetsCount + ")" : "Alvo: " + escapeHtml(ex.reps) + " reps"}</div>
                    <a class="yt-btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(o.yt)}" target="_blank" rel="noopener">▶ Vídeo</a>
                  </div>
                  <div class="mob-sets-row">${setBtnsHtml}</div>
                </div>
              </div>
            </div>
          `;
        }).join("");

        const allMobDone = opts.length > 0 && completedExercisesCount === opts.length;
        if (allMobDone) completedTopBlocks++;
        const mobCardKey = getCollapseKey("ex", ex.id);
        const isMobCardCollapsed = allMobDone && !expandedCompletedCards.has(mobCardKey);
        const mobPct = opts.length > 0 ? Math.round((completedExercisesCount / opts.length) * 100) : 0;
        const card = document.createElement("div");
        card.className = "ex-card gwp-card" + (allMobDone ? " gwp-card-done" : "") + (isMobCardCollapsed ? " gwp-card-collapsed" : "");

        const mobBlockDoneBar = allMobDone ? `
          <div class="gwp-done-bar" onclick="toggleCompletedCard('${escapeHtml(mobCardKey)}')" role="button" tabindex="0" aria-expanded="${!isMobCardCollapsed}">
            <span class="gwp-done-bar-check">✓</span>
            <span class="gwp-done-bar-info">
              <span class="gwp-done-bar-title">Sequência de Mobilidade</span>
              <span class="gwp-done-bar-meta">${completedExercisesCount}/${opts.length} mobilidades concluídas • ${escapeHtml(ex.muscleGroup)}</span>
            </span>
            <button type="button" class="gwp-done-timer-pill" data-timer-mirror="exTimerBtn-${escapeHtml(ex.id)}" data-default-label="" onclick="event.stopPropagation(); toggleInlineTimer('exTimerBtn-${escapeHtml(ex.id)}', ${ex.rest})"></button>
            <span class="gwp-done-bar-toggle">${isMobCardCollapsed ? "Ver ▾" : "Ocultar ▴"}</span>
          </div>
        ` : "";

        card.innerHTML = `
          <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${mobPct}%;"></div></div>
          ${mobBlockDoneBar}
          <div class="gwp-card-collapsible">
            <div class="gwp-card-body">
              <div class="ex-header gwp-header" style="margin-bottom:8px;">
                <div class="gwp-header-main">
                  <div class="gwp-badges-row">
                    <span class="ex-tag">${escapeHtml(ex.cat)}</span>
                    <button type="button" class="ex-muscle-badge" onclick="openMuscleModalForEx('${escapeHtml(ex.id)}', 'anatomy')" title="Ver anatomia e animação">💪 ${escapeHtml(ex.muscleGroup)}</button>
                  </div>
                  <div class="ex-title">Sequência de Mobilidade (${completedExercisesCount}/${opts.length} concluídas)</div>
                </div>
                <button type="button" class="rest-trigger-btn gwp-rest-btn" id="exTimerBtn-${escapeHtml(ex.id)}" data-default-label="⏱️ ${ex.rest}s" onclick="toggleInlineTimer('exTimerBtn-${escapeHtml(ex.id)}', ${ex.rest})">⏱️ ${ex.rest}s</button>
              </div>
              <div class="ex-obs gwp-obs">${escapeHtml(ex.obs)}</div>
              ${buildObservationCardHtml(ex.id)}
              <div class="gwp-mob-list">${mobItemsHtml}</div>
            </div>
          </div>
        `;
        listEl.appendChild(card);

        mobPhotoTasks.forEach(t => hydrateCardPhoto(t.imgId, t.optId, t.label));
        return;
      }

      const { activeOpt, effectiveSets, effectiveRir, adaptTags } = getEffectiveExerciseConfig(ex, appState.currentWeek, appState.currentDay, readiness);
      const safeExId = escapeHtml(ex.id);
      const safeActiveOptId = escapeHtml(activeOpt.id);
      const safeActiveOptLabel = escapeHtml(activeOpt.label);

      const optionsHtml = opts.map(o => `
        <div class="equip-row">
          <button type="button" class="equip-chip ${o.id === activeOpt.id ? "selected" : ""}" onclick="selectEquipment('${safeExId}', '${escapeHtml(o.id)}')">
            <span class="equip-radio"></span>
            <span>${escapeHtml(o.label)}</span>
          </button>
          <div style="display:flex; gap:5px; align-items:center;"><button type="button" class="ex-howto-badge" style="margin-left:0; padding:6px 8px;" onclick="openMuscleModalForEx('${safeExId}', 'howto', '${escapeHtml(o.id)}')" title="Ver imagem e como fazer">🖼️</button><a class="yt-btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(o.yt)}" target="_blank" rel="noopener">▶ Vídeo</a></div>
        </div>
      `).join("");

      let setsHtml = "";
      let doneSetsCount = 0;
      let firstPendingFound = false;
      for (let s = 1; s <= effectiveSets; s++) {
        const entry = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, activeOpt.id, s)] || { weight: "", reps: "", done: false };
        if (entry.done) doneSetsCount++;
        const isNextSet = !entry.done && !firstPendingFound;
        if (isNextSet) firstPendingFound = true;
        const subText = (entry.done && (entry.weight || entry.reps))
          ? `<small>${escapeHtml(entry.weight || 0)} kg × ${escapeHtml(entry.reps || 0)}</small>`
          : `<small>${escapeHtml(ex.reps)} reps</small>`;

        setsHtml += `
          <button type="button" class="ex-set-btn ${entry.done ? "completed" : ""} ${isNextSet ? "next-set" : ""}"
            onclick="openSetModal('${safeExId}', '${safeActiveOptId}', ${s})">
            <span class="gwp-set-top">${entry.done ? "✓" : s}</span>
            <span class="gwp-set-lbl">Série ${s}</span>
            ${subText}
          </button>
        `;
      }

      const pctDone = effectiveSets > 0 ? Math.round((doneSetsCount / effectiveSets) * 100) : 0;
      const isExComplete = doneSetsCount === effectiveSets && effectiveSets > 0;
      if (isExComplete) completedTopBlocks++;
      const exCollapseKey = getCollapseKey("ex", ex.id);
      const isExCollapsed = isExComplete && !expandedCompletedCards.has(exCollapseKey);
      const prevHistStr = getPreviousExerciseHistory(ex, appState.currentDay, activeOpt);
      const prevHistHtml = prevHistStr ? `<div class="ex-prev-history">${prevHistStr}</div>` : "";
      const card = document.createElement("div");
      card.className = "ex-card gwp-card" + (isExComplete ? " gwp-card-done" : "") + (isExCollapsed ? " gwp-card-collapsed" : "");
      exVisualIndex++;
      const heroImgId = `gwpHeroImg_${ex.id}`;

      const exDoneBarHtml = isExComplete ? `
        <div class="gwp-done-bar" onclick="toggleCompletedCard('${escapeHtml(exCollapseKey)}')" role="button" tabindex="0" aria-expanded="${!isExCollapsed}">
          <span class="gwp-done-bar-check">✓</span>
          <span class="gwp-done-bar-info">
            <span class="gwp-done-bar-title">${exVisualIndex}. ${safeActiveOptLabel}</span>
            <span class="gwp-done-bar-meta">${escapeHtml(buildExerciseDoneSummary(ex, activeOpt, effectiveSets))}</span>
          </span>
          <button type="button" class="gwp-done-timer-pill" data-timer-mirror="exTimerBtn-${safeExId}" data-default-label="" onclick="event.stopPropagation(); toggleInlineTimer('exTimerBtn-${safeExId}', ${ex.rest})"></button>
          <span class="gwp-done-bar-toggle">${isExCollapsed ? "Ver ▾" : "Ocultar ▴"}</span>
        </div>
      ` : "";

      card.innerHTML = `
        <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${pctDone}%;"></div></div>
        ${exDoneBarHtml}
        <div class="gwp-card-collapsible">
          <div class="gwp-hero-box ${isExComplete ? "is-done" : ""}" onclick="openMuscleModalForEx('${safeExId}', 'howto', '${safeActiveOptId}')" role="button" tabindex="0" title="Toque para ver foto grande, 3D e passo a passo">
            <img id="${heroImgId}" class="gwp-poster-img gwp-hero-img" alt="${safeActiveOptLabel}" loading="lazy" />
            <div class="gwp-hero-grad"></div>
            <div class="gwp-hero-top">
              <div class="gwp-hero-top-left">
                <span class="gwp-poster-idx">EXERCÍCIO ${exVisualIndex}</span>
                <div class="gwp-badges-row" style="margin-bottom:0;">
                  <span class="ex-tag">${escapeHtml(ex.cat)}</span>
                  <button type="button" class="ex-muscle-badge" onclick="event.stopPropagation(); openMuscleModalForEx('${safeExId}', 'anatomy')" title="Ver anatomia e animação">💪 ${escapeHtml(ex.muscleGroup)}</button>
                  ${adaptTags.length ? `<span class="adapted-badge">${escapeHtml(adaptTags.join(" • "))}</span>` : ""}
                </div>
              </div>
              <div class="gwp-hero-top-right">
                <span class="gwp-count-pill ${isExComplete ? "done" : ""}">${isExComplete ? "✓ " : ""}${doneSetsCount}/${effectiveSets}</span>
                <button type="button" class="gwp-hero-motion-btn" onclick="toggleCardMotion(event)" title="${motionOn ? "Pausar movimento" : "Ativar movimento"}">${motionOn ? "⏸" : "▶"}</button>
              </div>
            </div>
            <div class="gwp-poster-play">${isExComplete ? "✓" : "▶"}</div>
            <div class="gwp-hero-bottom">
              <div class="gwp-hero-title">${safeActiveOptLabel}</div>
            </div>
          </div>
          <div class="gwp-card-body">
            <div class="ex-meta gwp-meta-bar">
              <div class="gwp-meta-chips">
                <span class="gwp-meta-chip">🎯 ${escapeHtml(ex.reps)}</span>
                <span class="gwp-meta-chip">🔥 RIR ${escapeHtml(effectiveRir)}</span>
              </div>
              <button type="button" class="rest-trigger-btn gwp-rest-btn" id="exTimerBtn-${safeExId}" data-default-label="⏱️ ${ex.rest}s" onclick="toggleInlineTimer('exTimerBtn-${safeExId}', ${ex.rest})">⏱️ ${ex.rest}s</button>
            </div>
            ${prevHistHtml}
            <div class="ex-sets-grid gwp-sets-grid">${setsHtml}</div>
            <div class="ex-obs gwp-obs">${escapeHtml(getVariationObs(activeOpt, ex))}</div>
            ${buildObservationCardHtml(ex.id)}
            ${opts.length > 1 ? `
              <details class="gwp-equip-details">
                <summary class="gwp-equip-summary">
                  <span>🔄 Trocar aparelho / variação (${opts.length} opções)</span>
                  <span class="gwp-equip-chev">▾</span>
                </summary>
                <div class="equip-selector-box gwp-equip-inner">
                  <div class="equip-options">${optionsHtml}</div>
                </div>
              </details>
            ` : ""}
          </div>
        </div>
      `;
      listEl.appendChild(card);

      hydrateCardPhoto(heroImgId, activeOpt.id, activeOpt.label);
    });

    const cardioDone = isCardioDone(appState.currentWeek, appState.currentDay);
    if (cardioDone) completedTopBlocks++;
    const cardioKey = getCollapseKey("cardio", "day");
    const isCardioCollapsed = cardioDone && !expandedCompletedCards.has(cardioKey);
    const cardioCard = buildCardioCardElement(appState.currentDay, {
      isCollapsed: isCardioCollapsed,
      collapseKey: cardioKey
    });
    if (cardioCard) listEl.appendChild(cardioCard);

    if (completedKeys.length > 0) {
      const allExpanded = completedKeys.every(k => expandedCompletedCards.has(k));
      toolbarEl.className = "gwp-done-toolbar";
      toolbarEl.innerHTML = `
        <span class="gwp-done-toolbar-info">✅ ${completedTopBlocks}/${totalTopBlocks} concluídos</span>
        <button type="button" class="gwp-done-toolbar-btn" onclick="toggleAllCompletedCards()">
          ${allExpanded ? "▴ Recolher concluídos" : "▾ Expandir concluídos"}
        </button>
      `;
    } else {
      toolbarEl.remove();
    }

    syncCardMotionTimer();
  }

  const fDay = appState.fatigueContextDay || ((appState.currentDay === "sex") ? "sex" : "seg");
  const f = ensureFatigueObj(appState.currentWeek, fDay);
  ["seg", "sex"].forEach(dk => {
    const p = document.getElementById("fatDayPill-" + dk);
    if (p) p.classList.toggle("active", dk === fDay);
  });
  const ctxTitle = document.getElementById("fatigueDayContextTitle");
  if (ctxTitle) ctxTitle.textContent = fDay === "seg" ? "Segunda (Pós-Jogo Domingo)" : "Sexta (Pós-Jogo Quinta 22h)";

  const alertFadigaCtx = isGameFatigueCheckRequired(fDay);
  if (alertFadiga) {
    alertFadiga.classList.toggle("hidden", !alertFadigaCtx.required);
    if (alertFadigaTxt && alertFadigaCtx.required) alertFadigaTxt.textContent = alertFadigaCtx.reason;
  }

  const fW2 = document.getElementById("fatigueGameWeekLabel");
  if (fW2) fW2.textContent = appState.currentWeek;
  const fGS = document.getElementById("fatGameStatus");
  if (fGS) fGS.value = f.gameStatus || "";

  const playedWrap = document.getElementById("gamePlayedFields");
  if (playedWrap) playedWrap.classList.toggle("hidden", f.gameStatus !== "Joguei");

  const fMin = document.getElementById("fatGameMin");
  if (fMin) fMin.value = f.gameMin !== undefined ? f.gameMin : 60;
  const fRpe = document.getElementById("fatGameRpe");
  if (fRpe) fRpe.value = f.gameRpe !== undefined ? f.gameRpe : "";
  const srpeVal = (Number(f.gameMin) || 0) * (Number(f.gameRpe) || 0);
  const srpeBadge = document.getElementById("srpeCalcBadge");
  if (srpeBadge) srpeBadge.textContent = srpeVal > 0 ? `sRPE: ${srpeVal} UA (${srpeVal >= 600 ? 'Carga Alta' : (srpeVal >= 350 ? 'Carga Moderada' : 'Carga Leve')})` : "sRPE: informe minutos e esforço (1-10)";

  renderHooperScale("hooperSleepRow", "hooperSleep", f.hooperSleep);
  renderHooperScale("hooperFatigueRow", "hooperFatigue", f.hooperFatigue);
  renderHooperScale("hooperStressRow", "hooperStress", f.hooperStress);
  renderHooperScale("hooperDomsRow", "hooperDoms", f.hooperDoms);
  renderQuickNumericScale("fatGameRpeRow", "gameRpe", 1, 10, f.gameRpe, 7, 9);
  renderQuickNumericScale("fatTendonRow", "tendon", 0, 10, f.tendon, 4, 6);
  const hTotal = (Number(f.hooperSleep) || 0) + (Number(f.hooperFatigue) || 0) + (Number(f.hooperStress) || 0) + (Number(f.hooperDoms) || 0);
  const hBadge = document.getElementById("hooperTotalBadge");
  if (hBadge) hBadge.textContent = `Hooper: ${hTotal} / 28`;

  const lPat = document.getElementById("lombarPattern");
  if (lPat) lPat.value = appState.lombarPattern;
  const fSleep = document.getElementById("fatSleep");
  if (fSleep) fSleep.value = f.sleep !== undefined ? f.sleep : "";
  const fBulg = document.getElementById("fatBulgaro");
  if (fBulg) fBulg.value = f.bulgaro || "Estável";
  const fTend = document.getElementById("fatTendon");
  if (fTend) fTend.value = f.tendon !== undefined ? f.tendon : "";
  const fTend24 = document.getElementById("fatTendon24h");
  if (fTend24) fTend24.value = f.tendon24h || "Não";
  const fRF = document.getElementById("fatRedFlag");
  if (fRF) fRF.checked = !!f.redFlag;
  const fWeight = document.getElementById("fatWeight");
  if (fWeight) fWeight.value = (f.weight !== undefined && f.weight !== "") ? f.weight : getLatestBodyWeight();

  renderWeeklyGameLoadSummary();
  updateDiagnosticBanner();
  renderFatigueHistory();
  updateAlarmOptionButtons();
  refreshActiveTimerUIIfRunning();
}


function getHistoricalBestForOption(dayKey, exId, optId, excludeCurrentWeek = true) {
  const weeks = excludeCurrentWeek ? getPriorWeeksChronological(appState.currentWeek) : [];
  let bestWeight = 0;
  let bestRepsAtBestW = 0;
  let bestE1rm = 0;
  let hadAny = false;
  weeks.forEach(w => {
    for (let s = 1; s <= 10; s++) {
      const e = appState.logs[getLogKey(w, dayKey, exId, optId, s)];
      if (!e || !e.done) continue;
      const wVal = parseNum(e.weight);
      const rVal = parseRepsNumber(e.reps);
      if (wVal > 0) {
        hadAny = true;
        const e1rm = rVal > 0 ? wVal * (1 + rVal / 30) : wVal;
        if (wVal > bestWeight || (wVal === bestWeight && rVal > bestRepsAtBestW)) {
          bestWeight = wVal;
          bestRepsAtBestW = rVal;
        }
        if (e1rm > bestE1rm) bestE1rm = e1rm;
      }
    }
  });
  return { hadAny, bestWeight, bestRepsAtBestW, bestE1rm };
}

function buildOverloadHint(prevEntry, targetRepsStr) {
  if (!prevEntry) return "";
  const prevW = parseNum(prevEntry.weight);
  const prevR = parseRepsNumber(prevEntry.reps);
  if (!prevW && !prevR) return "";
  const rangeMatch = String(targetRepsStr || "").match(/(\d+)\s*[-–]\s*(\d+)/);
  const maxTarget = rangeMatch ? Number(rangeMatch[2]) : 0;
  const minTarget = rangeMatch ? Number(rangeMatch[1]) : 0;
  if (prevW > 0 && maxTarget > 0 && prevR >= maxTarget) {
    const nextW = prevW >= 40 ? prevW + 2.5 : prevW + 2;
    return `🎯 Meta hoje: subir p/ ${nextW}kg × ${minTarget || prevR}`;
  }
  if (prevW > 0 && prevR > 0) {
    return `🎯 Meta hoje: ${prevW}kg × ${prevR + 1}`;
  }
  return "";
}

export function nudgeSetModalInput(field, delta) {
  const inputId = field === "weight" ? "modalWeightInput" : "modalRepsInput";
  const el = document.getElementById(inputId);
  if (!el) return;
  const cur = parseNum(el.value);
  const next = Math.max(0, Math.round((cur + Number(delta)) * 10) / 10);
  el.value = field === "reps" ? String(Math.round(next)) : String(next);
}

export function applyPrevSetToModal() {
  if (!activeSetModalCtx || !activeSetModalCtx.prevRef) return;
  const { weight, reps } = activeSetModalCtx.prevRef;
  const wEl = document.getElementById("modalWeightInput");
  const rEl = document.getElementById("modalRepsInput");
  if (wEl && weight !== "" && weight !== undefined) wEl.value = String(weight);
  if (rEl && reps !== "" && reps !== undefined) rEl.value = String(reps);
}

export function handleSetModalKeydown(ev, field) {
  if (ev.key !== "Enter") return;
  ev.preventDefault();
  if (field === "weight") {
    const rEl = document.getElementById("modalRepsInput");
    if (rEl) rEl.focus();
  } else {
    saveSetModalAndStartTimer();
  }
}

export function openSetModal(exId, optId, setNum) {
  const ex = getDayExercises(appState.currentDay).find(e => e.id === exId);
  if (!ex) return;
  const opt = getOptionsForEx(ex).find(o => o.id === optId) || getActiveOption(ex);
  const k = getLogKey(appState.currentWeek, appState.currentDay, exId, opt.id, setNum);
  const entry = appState.logs[k] || { weight: "", reps: "", done: false };

  // Busca referência de peso da série anterior no mesmo dia ou da semana anterior
  let suggestedWeight = entry.weight;
  let prevSameDaySet = null;
  if (setNum > 1) {
    const cand = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, exId, opt.id, setNum - 1)];
    if (cand && (cand.weight !== "" || cand.reps !== "")) {
      prevSameDaySet = cand;
      if (suggestedWeight === "" && cand.weight !== "") suggestedWeight = cand.weight;
    }
  }
  let prevWeekEntry = null;
  let prevWeekNum = null;
  const priorWeeks = getPriorWeeksChronological(appState.currentWeek);
  for (let i = 0; i < priorWeeks.length; i++) {
    const cand = appState.logs[getLogKey(priorWeeks[i], appState.currentDay, exId, opt.id, setNum)];
    if (cand && cand.done && (cand.weight || cand.reps)) {
      prevWeekEntry = cand;
      prevWeekNum = priorWeeks[i];
      break;
    }
  }
  if (suggestedWeight === "" && prevWeekEntry && prevWeekEntry.weight !== "") {
    suggestedWeight = prevWeekEntry.weight;
  }

  const repeatSrc = prevSameDaySet && prevSameDaySet.done
    ? { weight: prevSameDaySet.weight, reps: prevSameDaySet.reps, label: `Série ${setNum - 1}` }
    : (prevWeekEntry ? { weight: prevWeekEntry.weight, reps: prevWeekEntry.reps, label: `S${prevWeekNum}` } : null);

  const histBest = getHistoricalBestForOption(appState.currentDay, exId, opt.id, true);
  const effCfg = getEffectiveExerciseConfig(ex, appState.currentWeek, appState.currentDay);
  activeSetModalCtx = {
    exId,
    optId: opt.id,
    setNum,
    restSec: ex.rest || 60,
    totalSets: effCfg.effectiveSets,
    label: opt.label,
    sheetName: ex.sheetName,
    rir: effCfg.effectiveRir,
    targetReps: ex.reps,
    prevRef: repeatSrc,
    histBest
  };

  document.getElementById("setModalTitle").textContent = `Série #${setNum} de ${effCfg.effectiveSets}`;
  document.getElementById("setModalSub").textContent = opt.label;
  document.getElementById("modalWeightInput").value = suggestedWeight !== undefined ? suggestedWeight : "";
  const repsEl = document.getElementById("modalRepsInput");
  repsEl.value = (entry.reps && !String(entry.reps).includes("-")) ? entry.reps : "";
  repsEl.placeholder = `Alvo: ${ex.reps}`;
  document.getElementById("modalSaveStartBtn").textContent = `✓ Salvar & Iniciar Cronômetro (${ex.rest || 60}s)`;

  const refBox = document.getElementById("setModalPrevRef");
  if (prevWeekEntry && (prevWeekEntry.weight || prevWeekEntry.reps)) {
    const hint = buildOverloadHint(prevWeekEntry, ex.reps);
    const prBadge = histBest.hadAny ? ` • 🏆 PR: ${histBest.bestWeight}kg×${histBest.bestRepsAtBestW || "?"}` : "";
    refBox.innerHTML = `
      <div>📌 Última vez (S${prevWeekNum}): <b>${escapeHtml(prevWeekEntry.weight || 0)}kg × ${escapeHtml(prevWeekEntry.reps || 0)}</b>${escapeHtml(prBadge)}</div>
      ${hint ? `<div class="set-modal-overload-hint">${escapeHtml(hint)}</div>` : ""}
    `;
    refBox.classList.remove("hidden");
  } else if (histBest.hadAny) {
    refBox.innerHTML = `<div>🏆 Recorde anterior neste aparelho: <b>${histBest.bestWeight}kg × ${histBest.bestRepsAtBestW || "?"}</b></div>`;
    refBox.classList.remove("hidden");
  } else {
    refBox.classList.add("hidden");
  }

  const repeatBtn = document.getElementById("modalRepeatPrevBtn");
  if (repeatBtn) {
    if (repeatSrc && (repeatSrc.weight || repeatSrc.reps)) {
      repeatBtn.textContent = `⚡ Repetir ${repeatSrc.label} (${repeatSrc.weight || 0}kg × ${repeatSrc.reps || 0})`;
      repeatBtn.classList.remove("hidden");
    } else {
      repeatBtn.classList.add("hidden");
    }
  }

  const unmarkBtn = document.getElementById("modalUnmarkBtn");
  if (unmarkBtn) unmarkBtn.classList.toggle("hidden", !entry.done);

  document.getElementById("setInputModal").classList.remove("hidden");
  setTimeout(() => document.getElementById("modalWeightInput").focus(), 60);
}


export function closeSetModal() {
  document.getElementById("setInputModal").classList.add("hidden");
  activeSetModalCtx = null;
}


export function saveSetModalAndStartTimer() {
  if (!activeSetModalCtx) return;
  ensureSessionStartedOnAction();
  const ctx = activeSetModalCtx;
  const weightVal = document.getElementById("modalWeightInput").value.trim();
  const repsVal = document.getElementById("modalRepsInput").value.trim();
  const dayObj = WORKOUT_DB[appState.currentDay];
  const nowIso = new Date().toISOString();

  const k = getLogKey(appState.currentWeek, appState.currentDay, ctx.exId, ctx.optId, ctx.setNum);
  appState.logs[k] = {
    week: appState.currentWeek,
    day: dayObj.name,
    exercise: ctx.sheetName,
    equipment: ctx.label,
    set: ctx.setNum,
    weight: weightVal,
    reps: repsVal,
    rir: ctx.rir,
    done: true,
    updatedAt: nowIso
  };

  // Copia peso da Série 1 para próximas séries ainda vazias (com done: false para não exportar se não feitas)
  if (ctx.setNum === 1 && weightVal !== "") {
    for (let s = 2; s <= ctx.totalSets; s++) {
      const nk = getLogKey(appState.currentWeek, appState.currentDay, ctx.exId, ctx.optId, s);
      if (!appState.logs[nk]) {
        appState.logs[nk] = {
          week: appState.currentWeek, day: dayObj.name, exercise: ctx.sheetName,
          equipment: ctx.label, set: s, weight: weightVal, reps: "", rir: ctx.rir, done: false
        };
      } else if (!appState.logs[nk].weight) {
        appState.logs[nk].weight = weightVal;
      }
    }
  }

  // Detecta novo Recorde Pessoal (PR) neste aparelho
  const wNum = parseNum(weightVal);
  const rNum = parseRepsNumber(repsVal);
  const hist = ctx.histBest;
  const isNewPr = Boolean(
    hist && hist.hadAny && wNum > 0 && (
      wNum > hist.bestWeight ||
      (wNum === hist.bestWeight && rNum > hist.bestRepsAtBestW)
    )
  );

  let doneCountAfter = 0;
  for (let s = 1; s <= ctx.totalSets; s++) {
    if (appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ctx.exId, ctx.optId, s)]?.done) doneCountAfter++;
  }
  const justCompletedEx = ctx.totalSets > 0 && doneCountAfter === ctx.totalSets;
  if (justCompletedEx) {
    expandedCompletedCards.delete(getCollapseKey("ex", ctx.exId));
  }

  saveState(true);
  closeSetModal();
  renderAll();
  startInlineTimer("exTimerBtn-" + ctx.exId, ctx.restSec);
  if (isNewPr) {
    showToast(`🏆 NOVO PR! ${weightVal}kg × ${repsVal || "?"} em ${ctx.label}!`);
  } else if (justCompletedEx) {
    showToast(`✅ Concluído e recolhido: ${ctx.label}`);
  }
}


export function unmarkSetFromModal() {
  if (!activeSetModalCtx) return;
  const ctx = activeSetModalCtx;
  const k = getLogKey(appState.currentWeek, appState.currentDay, ctx.exId, ctx.optId, ctx.setNum);
  if (appState.logs[k]) {
    appState.logs[k].done = false;
    appState.logs[k].updatedAt = new Date().toISOString();
  }
  expandedCompletedCards.delete(getCollapseKey("ex", ctx.exId));
  saveState(true);
  closeSetModal();
  renderAll();
}


export function toggleMobilitySet(exId, optId, setNum, restSec) {
  const ex = getDayExercises(appState.currentDay).find(e => e.id === exId);
  if (!ex) return;
  ensureSessionStartedOnAction();
  const k = getLogKey(appState.currentWeek, appState.currentDay, exId, optId, setNum);
  const dayObj = WORKOUT_DB[appState.currentDay];
  const opts = getOptionsForEx(ex);
  const opt = opts.find(o => o.id === optId) || opts[0];
  if (!opt) return;

  if (!appState.logs[k]) {
    appState.logs[k] = { week: appState.currentWeek, day: dayObj.name, exercise: opt.label, equipment: opt.label, set: setNum, weight: "0", reps: ex.reps, rir: "-", done: false };
  }
  appState.logs[k].done = !appState.logs[k].done;
  appState.logs[k].updatedAt = new Date().toISOString();

  let doneCount = 0;
  for (let s = 1; s <= MOBILITY_SETS_COUNT; s++) {
    if (appState.logs[getLogKey(appState.currentWeek, appState.currentDay, exId, optId, s)]?.done) doneCount++;
  }
  const itemCompleted = appState.logs[k].done && doneCount === MOBILITY_SETS_COUNT;
  if (itemCompleted) {
    expandedCompletedCards.delete(getCollapseKey("mobitem", exId, optId));
  }

  // Verifica se toda a sequência de mobilidade foi concluída
  const allMobCompleted = opts.length > 0 && opts.every(o => {
    let c = 0;
    for (let s = 1; s <= MOBILITY_SETS_COUNT; s++) {
      if (appState.logs[getLogKey(appState.currentWeek, appState.currentDay, exId, o.id, s)]?.done) c++;
    }
    return c === MOBILITY_SETS_COUNT;
  });
  if (allMobCompleted) {
    expandedCompletedCards.delete(getCollapseKey("ex", exId));
  }

  saveState(true);
  renderAll();

  if (appState.logs[k].done) {
    if (allMobCompleted) {
      showToast("✅ Sequência de mobilidade concluída e recolhida!");
    } else if (itemCompleted) {
      showToast(`✅ Mobilidade concluída e recolhida: ${opt.label}`);
    }
    startInlineTimer("exTimerBtn-" + exId, restSec || 30);
  }
}