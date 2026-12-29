// Ponto de entrada do app: inicialização, troca de abas e exposição dos handlers para o HTML
import { DEFAULT_SCRIPT_URL, STORAGE_KEY } from "./config.js";
import { WORKOUT_DB } from "./data/treinos.js";
import {
  appState,
  getIsoWeekNumber,
  ensureFatigueObj,
  migrateLegacyWeeksByDate,
  normalizeAppState,
  registerBackgroundBackupScheduler,
  showToast
} from "./state.js";
import {
  scheduleBackgroundBackup,
  forceCloudSyncNow,
  autoSyncFromSheetsOnLoad,
  flushPendingOfflineSync,
  exportLocalBackupJson,
  importLocalBackupJson,
  confirmResetAll,
  copyUpdatedAppsScript,
  saveScriptUrl,
  syncToSheets,
  pingSheets,
  restoreFromSheets,
  copyWhatsappSummary
} from "./modules/sync.js";
import {
  toggleKeepScreenOn,
  closeNotifHelpModal,
  testAlarmSoundAndVibrate,
  requestAlarmNotifications,
  toggleInlineTimer,
  stopInlineTimer,
  adjustInlineTimer,
  handleVisibilityChange
} from "./modules/notificacoes.js";
import {
  toggleMuscleAnim,
  cycleMuscleAnimSpeed,
  selectVariationInsideModal,
  switchMuscleModalMode,
  openMuscleModalForEx,
  openMuscleModalForDay,
  closeMuscleModal,
  openMuscleModalForWarmupItem,
  openMuscleModalForWarmupProtocol,
  setMuscle3DView,
  setHowToVisualMode,
  toggleHowToVisualMode,
  setHowToPhotoFrame,
  stepHowToPhoto,
  toggleHowToPhotoPlay,
  fallbackHowToPhotoToSvg
} from "./modules/anatomia.js";
import {
  openCalendarModal,
  closeCalendarModal,
  changeCalendarMonth,
  goToCurrentCalendarWeek,
  selectCalendarDate,
  openWorkoutFromCalendar,
  openWarmupFromCalendar
} from "./modules/calendario.js";
import {
  saveBodyMeasurement,
  editBodyMeasurement,
  deleteBodyMeasurement,
  renderBodyTab
} from "./modules/corpo.js";
import {
  setFatigueContextDay,
  setHooperField,
  setFatigueQuickField,
  saveFatigueInputs,
  saveFatigueAndGoToWorkout,
  deleteFatigueHistoryItem
} from "./modules/fadiga.js";
import {
  onPerfPeriodChange,
  onPerfDateFilterInput,
  renderPerformanceTab,
  setRadarMetricMode,
  selectRadarAxis,
  openDeleteHistoryModal,
  closeDeleteHistoryModal,
  updateDelHistoryCount,
  toggleSelectAllHistoryDates,
  confirmDeleteSelectedHistoryDates
} from "./modules/desempenho.js";
import { copyPerformanceEvaluation } from "./modules/avaliacao.js";
import {
  setGameWarmupFilter,
  toggleGameWarmupItem,
  toggleCompletedWarmupCard,
  toggleAllCompletedWarmupCards,
  resetGameWarmupChecks,
  startNextWarmupStep,
  renderGameWarmup
} from "./modules/aquecimento.js";
import { toggleCardMotion } from "./modules/fotos.js";
import {
  openResetAllModal,
  closeResetAllModal,
  addCustomExercise,
  deleteExerciseById,
  restoreDefaultExercises,
  deleteSavedSession,
  renderSheetsManager
} from "./modules/gerenciar.js";
import {
  toggleWorkoutTimer,
  resetWorkoutTimer,
  formatTimeInput,
  updateSessionMeta,
  reopenDaySession,
  setWeek,
  setDay,
  toggleLombarSafe,
  selectEquipment,
  renderAll,
  openSetModal,
  closeSetModal,
  saveSetModalAndStartTimer,
  unmarkSetFromModal,
  nudgeSetModalInput,
  applyPrevSetToModal,
  handleSetModalKeydown,
  toggleMobilitySet,
  toggleCompletedCard,
  toggleAllCompletedCards,
  saveExerciseNoteField,
  saveCardioField,
  setCardioStress,
  toggleCardioDone
} from "./modules/treino.js";

// Conecta o agendador de backup em nuvem ao módulo de estado sem dependência circular
registerBackgroundBackupScheduler(scheduleBackgroundBackup);

const VIEW_MODE_KEY = "treino_view_mode_v1";
const VIEWPORT_MOBILE_CONTENT = "width=device-width, initial-scale=1.0, viewport-fit=cover";
const VIEWPORT_PC_CONTENT = "width=1024, viewport-fit=cover";

export function applyViewMode(mode, { persist = true, notify = false } = {}) {
  const normalized = mode === "pc" ? "pc" : "mobile";
  const isPc = normalized === "pc";

  if (document.body) {
    document.body.classList.toggle("view-mode-pc", isPc);
    document.body.classList.toggle("view-mode-mobile", !isPc);
  }
  if (document.documentElement) {
    document.documentElement.dataset.viewMode = normalized;
  }

  const vpMeta = document.querySelector('meta[name="viewport"]');
  if (vpMeta) {
    const isNarrowScreen = Math.min(window.screen?.width || 9999, window.innerWidth || 9999) < 768;
    vpMeta.setAttribute("content", isPc && isNarrowScreen ? VIEWPORT_PC_CONTENT : VIEWPORT_MOBILE_CONTENT);
  }

  const btn = document.getElementById("viewModeBtn");
  if (btn) {
    btn.textContent = isPc ? "💻 PC" : "📱 Mobile";
    btn.classList.toggle("is-pc", isPc);
    btn.classList.toggle("is-mobile", !isPc);
    btn.setAttribute("aria-pressed", isPc ? "true" : "false");
    btn.title = isPc
      ? "Modo PC ativo — toque para alternar para Modo Mobile"
      : "Modo Mobile ativo — toque para alternar para Modo PC";
  }

  if (persist) {
    try { localStorage.setItem(VIEW_MODE_KEY, normalized); } catch (_) {}
  }
  if (notify) {
    showToast(isPc ? "💻 Modo PC ativado (layout amplo em 2 colunas)" : "📱 Modo Mobile ativado (layout compacto)");
  }
}

export function initViewMode() {
  let saved = "";
  try { saved = localStorage.getItem(VIEW_MODE_KEY) || ""; } catch (_) {}
  if (saved === "pc" || saved === "mobile") {
    applyViewMode(saved, { persist: false, notify: false });
    return;
  }
  const defaultMode = (window.innerWidth || 0) >= 768 ? "pc" : "mobile";
  applyViewMode(defaultMode, { persist: false, notify: false });
}

export function toggleViewMode() {
  const currentlyPc = Boolean(document.body && document.body.classList.contains("view-mode-pc"));
  applyViewMode(currentlyPc ? "mobile" : "pc", { persist: true, notify: true });
}

export function switchTab(tab) {
  ["treinos", "corpo", "fadiga", "sheets", "desempenho", "alongamento"].forEach(t => {
    const sec = document.getElementById("tab-" + t);
    const btn = document.getElementById("tabBtn-" + t);
    if (sec) sec.classList.toggle("hidden", t !== tab);
    if (btn) btn.classList.toggle("active", t === tab);
  });
  if (tab === "corpo") requestAnimationFrame(() => renderBodyTab());
  if (tab === "desempenho") requestAnimationFrame(() => renderPerformanceTab());
  if (tab === "alongamento") renderGameWarmup();
  if (tab === "sheets") renderSheetsManager();
}


export function loadState() {
  initViewMode();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) Object.assign(appState, JSON.parse(saved));
  } catch (e) {}

  normalizeAppState({ preserveScriptUrl: DEFAULT_SCRIPT_URL });
  // Sempre abre na semana real do calendário e no dia de treino de hoje (se Seg/Ter/Qui/Sex)
  appState.currentWeek = getIsoWeekNumber(new Date());
  const todayDowMap = { 1: "seg", 2: "ter", 4: "qui", 5: "sex" };
  const todayWorkoutKey = todayDowMap[new Date().getDay()];
  if (todayWorkoutKey) appState.currentDay = todayWorkoutKey;
  if (!WORKOUT_DB[appState.currentDay]) appState.currentDay = "seg";
  ensureFatigueObj(appState.currentWeek, appState.fatigueContextDay);

  const scriptInput = document.getElementById("scriptUrlInput");
  if (scriptInput) scriptInput.value = appState.scriptUrl;

  migrateLegacyWeeksByDate();
  renderAll();
  renderGameWarmup();
  autoSyncFromSheetsOnLoad().then(() => flushPendingOfflineSync());

  // Registra Service Worker PWA para funcionamento offline na academia e notificações nativas
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function handleGlobalKeydown(ev) {
  if (ev.key === "Escape") {
    const modalClosers = [
      ["setInputModal", closeSetModal],
      ["muscleModal", closeMuscleModal],
      ["calendarModal", closeCalendarModal],
      ["deleteHistoryModal", closeDeleteHistoryModal],
      ["resetAllModal", closeResetAllModal],
      ["notifHelpModal", closeNotifHelpModal]
    ];
    for (const [id, closeFn] of modalClosers) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains("hidden")) {
        ev.preventDefault();
        closeFn();
        return;
      }
    }
    return;
  }

  if (ev.key === "Enter" || ev.key === " ") {
    const target = ev.target;
    if (
      target &&
      target.getAttribute &&
      target.getAttribute("role") === "button" &&
      target.tagName !== "BUTTON" &&
      target.tagName !== "A"
    ) {
      ev.preventDefault();
      target.click();
    }
  }
}

// Expõe as funções usadas em atributos onclick/onchange/oninput do HTML no escopo global
Object.assign(window, {
  addCustomExercise,
  adjustInlineTimer,
  applyPrevSetToModal,
  changeCalendarMonth,
  closeCalendarModal,
  closeDeleteHistoryModal,
  closeMuscleModal,
  closeNotifHelpModal,
  closeResetAllModal,
  closeSetModal,
  confirmDeleteSelectedHistoryDates,
  confirmResetAll,
  copyPerformanceEvaluation,
  copyUpdatedAppsScript,
  copyWhatsappSummary,
  cycleMuscleAnimSpeed,
  deleteBodyMeasurement,
  deleteExerciseById,
  deleteFatigueHistoryItem,
  deleteSavedSession,
  editBodyMeasurement,
  exportLocalBackupJson,
  fallbackHowToPhotoToSvg,
  forceCloudSyncNow,
  formatTimeInput,
  goToCurrentCalendarWeek,
  handleSetModalKeydown,
  importLocalBackupJson,
  nudgeSetModalInput,
  onPerfDateFilterInput,
  onPerfPeriodChange,
  openCalendarModal,
  openDeleteHistoryModal,
  openMuscleModalForDay,
  openMuscleModalForEx,
  openMuscleModalForWarmupItem,
  openMuscleModalForWarmupProtocol,
  openResetAllModal,
  openSetModal,
  openWarmupFromCalendar,
  openWorkoutFromCalendar,
  pingSheets,
  renderPerformanceTab,
  renderSheetsManager,
  reopenDaySession,
  requestAlarmNotifications,
  resetGameWarmupChecks,
  resetWorkoutTimer,
  restoreDefaultExercises,
  restoreFromSheets,
  saveBodyMeasurement,
  saveCardioField,
  saveExerciseNoteField,
  saveFatigueAndGoToWorkout,
  saveFatigueInputs,
  saveScriptUrl,
  saveSetModalAndStartTimer,
  selectCalendarDate,
  selectEquipment,
  selectRadarAxis,
  selectVariationInsideModal,
  setCardioStress,
  setDay,
  setFatigueContextDay,
  setFatigueQuickField,
  setGameWarmupFilter,
  setHooperField,
  setHowToPhotoFrame,
  setHowToVisualMode,
  setMuscle3DView,
  setRadarMetricMode,
  setWeek,
  startNextWarmupStep,
  stepHowToPhoto,
  stopInlineTimer,
  switchMuscleModalMode,
  switchTab,
  syncToSheets,
  testAlarmSoundAndVibrate,
  toggleAllCompletedCards,
  toggleAllCompletedWarmupCards,
  toggleCardMotion,
  toggleCardioDone,
  toggleCompletedCard,
  toggleCompletedWarmupCard,
  toggleGameWarmupItem,
  toggleHowToPhotoPlay,
  toggleHowToVisualMode,
  toggleInlineTimer,
  toggleKeepScreenOn,
  toggleLombarSafe,
  toggleMobilitySet,
  toggleMuscleAnim,
  togglePosterCarouselMotion: toggleCardMotion,
  toggleSelectAllHistoryDates,
  toggleViewMode,
  toggleWarmupMotion: toggleCardMotion,
  toggleWorkoutTimer,
  unmarkSetFromModal,
  updateDelHistoryCount,
  updateSessionMeta
});

window.addEventListener("online", () => flushPendingOfflineSync());
document.addEventListener("visibilitychange", handleVisibilityChange);
document.addEventListener("keydown", handleGlobalKeydown);
window.addEventListener("DOMContentLoaded", loadState);
