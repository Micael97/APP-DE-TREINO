// Ponto de entrada do app: inicialização, troca de abas e exposição dos handlers para o HTML
import { DEFAULT_SCRIPT_URL, STORAGE_KEY } from "./config.js";
import { WORKOUT_DB } from "./data/treinos.js";
import {
  appState,
  getIsoWeekNumber,
  ensureFatigueObj,
  migrateLegacyWeeksByDate,
  registerBackgroundBackupScheduler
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
  openMuscleModalForWarmupProtocol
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
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) Object.assign(appState, JSON.parse(saved));
  } catch (e) {}

  if (appState.keepScreenOn === undefined) appState.keepScreenOn = true;
  if (!appState.selectedEquip) appState.selectedEquip = {};
  if (!appState.logs) appState.logs = {};
  if (!appState.sessions) appState.sessions = {};
  if (!appState.gameWarmupDone) appState.gameWarmupDone = {};
  if (!appState.exerciseNotes) appState.exerciseNotes = {};
  if (!appState.cardioLogs) appState.cardioLogs = {};
  if (!appState.customExercises) appState.customExercises = { seg: [], ter: [], qui: [], sex: [] };
  if (!Array.isArray(appState.deletedExerciseIds)) appState.deletedExerciseIds = [];
  if (!appState.fatigue) appState.fatigue = {};
  // Sempre abre na semana real do calendário e no dia de treino de hoje (se Seg/Ter/Qui/Sex)
  appState.currentWeek = getIsoWeekNumber(new Date());
  const todayDowMap = { 1: "seg", 2: "ter", 4: "qui", 5: "sex" };
  const todayWorkoutKey = todayDowMap[new Date().getDay()];
  if (todayWorkoutKey) appState.currentDay = todayWorkoutKey;
  if (!WORKOUT_DB[appState.currentDay]) appState.currentDay = "seg";
  if (!Array.isArray(appState.fatigueHistory)) appState.fatigueHistory = [];
  if (!appState.bodyProfile) appState.bodyProfile = { heightCm: "" };
  if (!Array.isArray(appState.bodyMetrics)) appState.bodyMetrics = [];
  if (appState.fatigueContextDay !== "seg" && appState.fatigueContextDay !== "sex") {
    appState.fatigueContextDay = (appState.currentDay === "sex") ? "sex" : "seg";
  }
  ensureFatigueObj(appState.currentWeek, appState.fatigueContextDay);
  if (!appState.scriptUrl) appState.scriptUrl = DEFAULT_SCRIPT_URL;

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
  selectVariationInsideModal,
  setCardioStress,
  setDay,
  setFatigueContextDay,
  setFatigueQuickField,
  setGameWarmupFilter,
  setHooperField,
  setWeek,
  startNextWarmupStep,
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
  toggleInlineTimer,
  toggleKeepScreenOn,
  toggleLombarSafe,
  toggleMobilitySet,
  toggleMuscleAnim,
  togglePosterCarouselMotion: toggleCardMotion,
  toggleSelectAllHistoryDates,
  toggleWarmupMotion: toggleCardMotion,
  toggleWorkoutTimer,
  unmarkSetFromModal,
  updateDelHistoryCount,
  updateSessionMeta
});

window.addEventListener("online", () => flushPendingOfflineSync());
document.addEventListener("visibilitychange", handleVisibilityChange);
window.addEventListener("DOMContentLoaded", loadState);
