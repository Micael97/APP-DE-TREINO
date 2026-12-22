// Sincronização com Google Sheets / Apps Script, backup em nuvem, reset remoto e resumo WhatsApp
import { DEFAULT_SCRIPT_URL } from "../config.js";
import { WORKOUT_DB } from "../data/treinos.js";
import {
  appState,
  getIsoWeekNumber,
  getIsoWeekFromIsoStr,
  getTodayIso,
  getNowTimeStr,
  formatDateBr,
  getSessionKey,
  ensureSessionObj,
  ensureFatigueObj,
  getDayExercises,
  getOptionsForEx,
  getActiveOption,
  getEffectiveExerciseConfig,
  getLogKey,
  migrateLegacyWeeksByDate,
  saveState,
  showToast
} from "../state.js";
import { renderAll, getCurrentWorkoutElapsedSec } from "./treino.js";
import { renderGameWarmup } from "./aquecimento.js";
import { isGameFatigueCheckRequired } from "./fadiga.js";
import { closeResetAllModal, renderSheetsManager } from "./gerenciar.js";
import { renderPerformanceTab } from "./desempenho.js";
import { renderBodyTab } from "./corpo.js";
import { renderCalendarModal } from "./calendario.js";
import { getCardioEntry, getCardioMachineLabel } from "./cardio.js";
import { switchTab } from "../app.js";

const PENDING_SYNC_KEY = "treino_pending_sync_v1";
let cloudSyncReady = false;
let pendingCloudBackup = false;
let bgBackupTimer = null;

function markOfflineSyncPending(payload = null) {
  try {
    const existing = JSON.parse(localStorage.getItem(PENDING_SYNC_KEY) || "null") || { stateDirty: false, finishPayloads: [] };
    if (payload) {
      existing.finishPayloads = (existing.finishPayloads || []).filter(p => !(p.week === payload.week && p.day === payload.day));
      existing.finishPayloads.push(payload);
    } else {
      existing.stateDirty = true;
    }
    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(existing));
  } catch (_) {}
}

function clearOfflineSyncPending() {
  try { localStorage.removeItem(PENDING_SYNC_KEY); } catch (_) {}
}

function readOfflineSyncPending() {
  try { return JSON.parse(localStorage.getItem(PENDING_SYNC_KEY) || "null"); } catch (_) { return null; }
}

export async function flushPendingOfflineSync() {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return;
  const pending = readOfflineSyncPending();
  if (!pending) return;
  const url = appState.scriptUrl || DEFAULT_SCRIPT_URL;
  const badge = document.getElementById("syncBadge");
  if (badge) badge.textContent = "⏳ Reenviando pendentes...";

  const remainingFinishes = [];
  for (const p of (pending.finishPayloads || [])) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(Object.assign({}, p, { state: appState }))
      });
      const data = await res.json();
      if (data.status !== "ok") remainingFinishes.push(p);
    } catch (_) {
      remainingFinishes.push(p);
    }
  }

  let stateOk = true;
  if (pending.stateDirty || remainingFinishes.length === 0) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ week: appState.currentWeek, rows: [], state: appState })
      });
      const data = await res.json();
      if (data.status !== "ok") stateOk = false;
    } catch (_) {
      stateOk = false;
    }
  }

  if (remainingFinishes.length === 0 && stateOk) {
    clearOfflineSyncPending();
    pendingCloudBackup = false;
    if (badge) {
      badge.textContent = "✅ Planilha Sincronizada";
      badge.style.borderColor = "#10b981";
      badge.style.color = "#34d399";
    }
    showToast("🌐 Conexão restaurada! Treinos pendentes sincronizados.");
  } else {
    try {
      localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify({ stateDirty: !stateOk, finishPayloads: remainingFinishes }));
    } catch (_) {}
  }
}

function buildNoCacheUrl(url) {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}_t=${Date.now()}`;
}

function hasMeaningfulLocalData() {
  const hasLogs = Object.values(appState.logs || {}).some(l => l && (l.done || l.weight || l.reps));
  const hasFinishedOrFilledSession = Object.values(appState.sessions || {}).some(
    s => s && (s.finished || Number(s.durationMin) > 0 || Number(s.elapsedSec) > 0 || s.startTime)
  );
  const hasFatigueHist = (appState.fatigueHistory || []).length > 0;
  const hasBody = (appState.bodyMetrics || []).length > 0 || Boolean(appState.bodyProfile && appState.bodyProfile.heightCm);
  const hasWarmup = Object.values(appState.gameWarmupDone || {}).some(Boolean);
  const hasNotes = Object.values(appState.exerciseNotes || {}).some(n => n && (n.altVar || n.desc));
  const hasCardio = Object.values(appState.cardioLogs || {}).some(c => c && (c.done || c.minutes || c.stress || c.notes));
  return hasLogs || hasFinishedOrFilledSession || hasFatigueHist || hasBody || hasWarmup || hasNotes || hasCardio;
}

function sessionRichnessScore(s) {
  if (!s || typeof s !== "object") return 0;
  let score = 0;
  if (s.finished) score += 1000;
  if (s.finishedAt) score += 100;
  if (Number(s.durationMin) > 0) score += 40;
  if (Number(s.elapsedSec) > 0) score += 30;
  if (s.startTime) score += 20;
  if (s.endTime) score += 20;
  if (s.timerRunning) score += 10;
  return score;
}

function mergeSessions(remoteSessions, localSessions) {
  const out = {};
  const keys = new Set([
    ...Object.keys(remoteSessions || {}),
    ...Object.keys(localSessions || {})
  ]);
  keys.forEach(k => {
    const r = remoteSessions ? remoteSessions[k] : null;
    const l = localSessions ? localSessions[k] : null;
    if (r && !l) { out[k] = Object.assign({}, r); return; }
    if (l && !r) { out[k] = Object.assign({}, l); return; }
    if (!r && !l) return;

    const rScore = sessionRichnessScore(r);
    const lScore = sessionRichnessScore(l);

    let primary = r;
    let secondary = l;
    if (lScore > rScore) {
      primary = l;
      secondary = r;
    } else if (lScore === rScore && l.finishedAt && r.finishedAt && String(l.finishedAt) > String(r.finishedAt)) {
      primary = l;
      secondary = r;
    }

    out[k] = {
      date: primary.date || secondary.date || "",
      startTime: primary.startTime || secondary.startTime || "",
      endTime: primary.endTime || secondary.endTime || "",
      durationMin: primary.durationMin || secondary.durationMin || "",
      elapsedSec: Math.max(Number(primary.elapsedSec) || 0, Number(secondary.elapsedSec) || 0),
      timerRunning: Boolean(primary.timerRunning),
      timerStartedAt: primary.timerStartedAt || 0,
      finished: Boolean(primary.finished || secondary.finished),
      finishedAt: primary.finishedAt || secondary.finishedAt || ""
    };
  });
  return out;
}

function mergeLogs(remoteLogs, localLogs) {
  const out = {};
  const keys = new Set([
    ...Object.keys(remoteLogs || {}),
    ...Object.keys(localLogs || {})
  ]);
  keys.forEach(k => {
    const r = remoteLogs ? remoteLogs[k] : null;
    const l = localLogs ? localLogs[k] : null;
    if (r && !l) { out[k] = Object.assign({}, r); return; }
    if (l && !r) { out[k] = Object.assign({}, l); return; }
    if (!r && !l) return;

    const rFilled = (r.done ? 10 : 0) + (r.weight ? 2 : 0) + (r.reps ? 1 : 0);
    const lFilled = (l.done ? 10 : 0) + (l.weight ? 2 : 0) + (l.reps ? 1 : 0);
    out[k] = lFilled > rFilled ? Object.assign({}, r, l) : Object.assign({}, l, r);
  });
  return out;
}

function mergeArrayByKey(remoteArr, localArr, keyFn) {
  const map = new Map();
  (Array.isArray(localArr) ? localArr : []).forEach(item => {
    if (item) map.set(keyFn(item), item);
  });
  (Array.isArray(remoteArr) ? remoteArr : []).forEach(item => {
    if (item) map.set(keyFn(item), item);
  });
  return Array.from(map.values());
}

export function scheduleBackgroundBackup() {
  pendingCloudBackup = true;
  if (!cloudSyncReady) return;
  clearTimeout(bgBackupTimer);
  bgBackupTimer = setTimeout(() => {
    syncStateBackupInBackground();
  }, 1200);
}


export function forceCloudSyncNow() {
  if (!hasMeaningfulLocalData()) {
    autoSyncFromSheetsOnLoad();
    return;
  }
  cloudSyncReady = true;
  pendingCloudBackup = true;
  syncStateBackupInBackground(true);
}


export async function autoSyncFromSheetsOnLoad() {
  const url = appState.scriptUrl || DEFAULT_SCRIPT_URL;
  const badge = document.getElementById("syncBadge");
  if (badge) badge.textContent = "⏳ Buscando Planilha...";
  try {
    const res = await fetch(buildNoCacheUrl(url), { cache: "no-store" });
    const data = await res.json();
    if (data.status === "ok") {
      let updated = false;
      if (data.state && typeof data.state === "object") {
        // Mescla inteligente: sessões finalizadas e séries preenchidas na nuvem nunca são sobrescritas por objetos locais vazios
        appState.logs = mergeLogs(data.state.logs, appState.logs);
        appState.sessions = mergeSessions(data.state.sessions, appState.sessions);
        appState.selectedEquip = Object.assign({}, appState.selectedEquip || {}, data.state.selectedEquip || {});
        appState.gameWarmupDone = Object.assign({}, appState.gameWarmupDone || {}, data.state.gameWarmupDone || {});
        if (data.state.exerciseNotes && typeof data.state.exerciseNotes === "object") {
          appState.exerciseNotes = Object.assign({}, data.state.exerciseNotes, appState.exerciseNotes || {});
          Object.keys(data.state.exerciseNotes).forEach(nk => {
            const rn = data.state.exerciseNotes[nk];
            const ln = appState.exerciseNotes[nk];
            if (rn && (!ln || (rn.updatedAt && (!ln.updatedAt || rn.updatedAt > ln.updatedAt)))) {
              appState.exerciseNotes[nk] = rn;
            }
          });
        }
        if (data.state.cardioLogs && typeof data.state.cardioLogs === "object") {
          appState.cardioLogs = Object.assign({}, data.state.cardioLogs, appState.cardioLogs || {});
          Object.keys(data.state.cardioLogs).forEach(ck => {
            const rc = data.state.cardioLogs[ck];
            const lc = appState.cardioLogs[ck];
            if (rc && (!lc || (rc.updatedAt && (!lc.updatedAt || rc.updatedAt > lc.updatedAt)))) {
              appState.cardioLogs[ck] = rc;
            }
          });
        }
        if (data.state.fatigue) {
          Object.keys(data.state.fatigue).forEach(k => {
            const rf = data.state.fatigue[k];
            const lf = appState.fatigue[k];
            const rTs = String((rf && (rf.savedAt || rf.savedDate)) || "");
            const lTs = String((lf && (lf.savedAt || lf.savedDate)) || "");
            if (rf && (!lf || !lf.gameStatus || (rf.gameStatus && rTs > lTs))) {
              appState.fatigue[k] = Object.assign({}, lf || {}, rf);
            }
          });
        }
        if (Array.isArray(data.state.fatigueHistory) && data.state.fatigueHistory.length > 0) {
          appState.fatigueHistory = mergeArrayByKey(
            data.state.fatigueHistory,
            appState.fatigueHistory,
            it => it.id || `${it.date}_${it.day || ""}`
          ).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
        }
        if (Array.isArray(data.state.bodyMetrics) && data.state.bodyMetrics.length > 0) {
          appState.bodyMetrics = mergeArrayByKey(
            data.state.bodyMetrics,
            appState.bodyMetrics,
            it => it.id || it.date
          ).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
        }
        if (data.state.bodyProfile && data.state.bodyProfile.heightCm && !appState.bodyProfile.heightCm) {
          appState.bodyProfile.heightCm = data.state.bodyProfile.heightCm;
        }
        if (data.state.customExercises && typeof data.state.customExercises === "object") {
          ["seg", "ter", "qui", "sex"].forEach(d => {
            const remList = data.state.customExercises[d] || [];
            const locList = (appState.customExercises && appState.customExercises[d]) || [];
            if (remList.length > 0) {
              appState.customExercises[d] = mergeArrayByKey(remList, locList, ex => ex.id);
            }
          });
        }
        if (Array.isArray(data.state.deletedExerciseIds) && data.state.deletedExerciseIds.length > 0) {
          appState.deletedExerciseIds = Array.from(new Set([
            ...(appState.deletedExerciseIds || []),
            ...data.state.deletedExerciseIds
          ]));
        }
        updated = true;
      }
      if (Array.isArray(data.historyRows) && data.historyRows.length > 0) {
        importSheetHistoryRows(data.historyRows);
        updated = true;
      }
      migrateLegacyWeeksByDate();
      if (updated) {
        saveState(false);
        renderAll();
        renderGameWarmup();
        const perfTab = document.getElementById("tab-desempenho");
        if (perfTab && !perfTab.classList.contains("hidden")) renderPerformanceTab();
        const bodyTab = document.getElementById("tab-corpo");
        if (bodyTab && !bodyTab.classList.contains("hidden")) renderBodyTab();
        const sheetsTab = document.getElementById("tab-sheets");
        if (sheetsTab && !sheetsTab.classList.contains("hidden")) renderSheetsManager();
        const calModal = document.getElementById("calendarModal");
        if (calModal && !calModal.classList.contains("hidden")) renderCalendarModal();
      }
      if (badge) {
        badge.textContent = "✅ Planilha Sincronizada";
        badge.style.borderColor = "#10b981";
        badge.style.color = "#34d399";
      }
    } else if (badge) {
      badge.textContent = "⚠️ Sync Offline (Toque)";
      badge.style.borderColor = "#f59e0b";
      badge.style.color = "#fde68a";
    }
  } catch (e) {
    if (badge) badge.textContent = "💾 Local Salvo";
  } finally {
    cloudSyncReady = true;
    if (pendingCloudBackup && hasMeaningfulLocalData()) {
      scheduleBackgroundBackup();
    }
  }
}


export function importSheetHistoryRows(rows) {
  const dayMap = { "SEGUNDA": "seg", "TERCA": "ter", "TERÇA": "ter", "QUINTA": "qui", "SEXTA": "sex" };
  rows.forEach(r => {
    const rawDay = String(r.day || "").toUpperCase();
    let dKey = null;
    Object.keys(dayMap).forEach(k => { if (rawDay.includes(k)) dKey = dayMap[k]; });
    if (!dKey) return;

    let isoDate = "";
    if (r.date) {
      const sDate = String(r.date);
      const mBr = sDate.match(/(\d{2})\/(\d{2})\/(\d{4})/);
      const mIso = sDate.match(/(\d{4}-\d{2}-\d{2})/);
      if (mBr) isoDate = `${mBr[3]}-${mBr[2]}-${mBr[1]}`;
      else if (mIso) isoDate = mIso[1];
    }

    let w = Number(r.week) || 1;
    if (isoDate && w <= 4) {
      const realW = getIsoWeekFromIsoStr(isoDate);
      if (realW > 4) w = realW;
    }
    if (w < 1 || w > 53) return;

    const sess = ensureSessionObj(w, dKey);
    if (!sess.date && isoDate) sess.date = isoDate;
    if (rawDay.includes("FINALIZADO")) sess.finished = true;

    const notesStr = String(r.notes || "");
    if (notesStr) {
      const mHora = notesStr.match(/Hora:\s*(\d{2}:\d{2})-(\d{2}:\d{2})/);
      if (mHora) {
        if (!sess.startTime) sess.startTime = mHora[1];
        if (!sess.endTime) sess.endTime = mHora[2];
      }
      const mDur = notesStr.match(/Dura[çc][ãa]o:\s*(\d+)\s*min/i);
      if (mDur && !sess.durationMin) {
        sess.durationMin = Number(mDur[1]);
      }
    }

    // Reconstrói séries (peso e reps) se não existirem no aparelho
    const exName = String(r.exercise || "").trim();
    const setNum = Number(r.set) || 0;
    const weightStr = String(r.weight || "");
    if (exName && setNum > 0 && weightStr && weightStr !== "Mobilidade" && exName !== "Resumo da Sessão") {
      const exMatch = getDayExercises(dKey).find(e => e.sheetName === exName || exName.includes(e.sheetName));
      if (exMatch) {
        const wNumMatch = weightStr.match(/^([\d.,]+)/);
        const wNum = wNumMatch ? wNumMatch[1].replace(",", ".") : "";
        const optLabelMatch = weightStr.match(/\[(.+)\]/);
        const allOpts = getOptionsForEx(exMatch);
        const matchedOpt = (optLabelMatch && allOpts.find(o => o.label === optLabelMatch[1])) || allOpts[0];
        if (matchedOpt) {
          const lk = getLogKey(w, dKey, exMatch.id, matchedOpt.id, setNum);
          if (!appState.logs[lk]) {
            appState.logs[lk] = {
              week: w, day: WORKOUT_DB[dKey].name, exercise: exMatch.sheetName,
              equipment: matchedOpt.label, set: setNum,
              weight: wNum, reps: String(r.reps || ""), rir: String(r.rir || exMatch.rir), done: true
            };
          }
        }
      }
    }
  });
}


export async function confirmResetAll() {
  closeResetAllModal();
  const url = appState.scriptUrl || DEFAULT_SCRIPT_URL;
  const badge = document.getElementById("syncBadge");
  if (badge) badge.textContent = "⏳ Zerando...";

  appState.logs = {};
  appState.sessions = {};
  appState.gameWarmupDone = {};
  appState.exerciseNotes = {};
  appState.cardioLogs = {};
  appState.fatigue = {};
  appState.fatigueHistory = [];
  clearOfflineSyncPending();
  ensureFatigueObj(appState.currentWeek, appState.fatigueContextDay);
  saveState(false);
  renderAll();
  renderSheetsManager();
  renderPerformanceTab();
  renderGameWarmup();

  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "resetAll", state: appState })
    });
    if (badge) {
      badge.textContent = "✅ Tudo Zerado";
      badge.style.borderColor = "#10b981";
      badge.style.color = "#34d399";
    }
    showToast("🧹 App e planilha zerados com sucesso!");
  } catch (e) {
    if (badge) badge.textContent = "💾 App Zerado (Local)";
    showToast("🧹 App zerado localmente. Verifique a conexão com o Apps Script.");
  }
}


export function copyUpdatedAppsScript() {
  const code = `const HISTORICO_SHEET_NAME = 'Historico_App';
const SNAPSHOT_COL = 26; // Coluna Z
const SNAPSHOT_CHUNK_SIZE = 45000;
const SNAPSHOT_MAX_ROWS = 100;

function readSnapshotState_(histSheet) {
  const vals = histSheet.getRange(1, SNAPSHOT_COL, SNAPSHOT_MAX_ROWS, 1).getValues();
  let joined = '';
  for (let i = 0; i < vals.length; i++) {
    const part = vals[i][0];
    if (!part) break;
    joined += String(part);
  }
  if (!joined) return null;
  try { return JSON.parse(joined); } catch (err) { return null; }
}

function writeSnapshotState_(histSheet, stateObj) {
  const raw = JSON.stringify(stateObj);
  const chunks = [];
  for (let i = 0; i < raw.length; i += SNAPSHOT_CHUNK_SIZE) {
    chunks.push([raw.slice(i, i + SNAPSHOT_CHUNK_SIZE)]);
  }
  histSheet.getRange(1, SNAPSHOT_COL, SNAPSHOT_MAX_ROWS, 1).clearContent();
  if (chunks.length > 0) {
    histSheet.getRange(1, SNAPSHOT_COL, chunks.length, 1).setValues(chunks);
  }
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const histSheet = getOrCreateHistorySheet_(ss);
    const state = readSnapshotState_(histSheet);

    const lastRow = histSheet.getLastRow();
    const historyRows = [];
    if (lastRow > 1) {
      const vals = histSheet.getRange(2, 1, lastRow - 1, 10).getValues();
      vals.forEach(function(r) {
        if (r[0] || r[2]) {
          historyRows.push({ date: r[0], week: r[1], day: r[2], lombarMode: r[3], exercise: r[4], set: r[5], weight: r[6], reps: r[7], rir: r[8], notes: r[9] });
        }
      });
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: 'ok', updatedAt: new Date().toISOString(), state: state, historyRows: historyRows
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (!e || !e.postData || !e.postData.contents) throw new Error('Payload vazio.');
    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const histSheet = getOrCreateHistorySheet_(ss);

    if (payload.action === 'resetAll') {
      const lastRow = histSheet.getLastRow();
      if (lastRow > 1) histSheet.getRange(2, 1, lastRow - 1, 10).clearContent();
      histSheet.getRange(1, SNAPSHOT_COL, SNAPSHOT_MAX_ROWS, 1).clearContent();
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok', reset: true })).setMimeType(ContentService.MimeType.JSON);
    }

    const dataFormatada = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss');
    const stateToSave = payload.state || payload;
    writeSnapshotState_(histSheet, stateToSave);

    const explicitRows = payload.rows || [];
    if (Array.isArray(explicitRows) && explicitRows.length > 0) {
      const valuesToAppend = explicitRows.map(function(item) {
        return [
          item.date || dataFormatada, item.week || payload.week || 1, item.day || payload.day || '-',
          item.lombarMode ? 'Lombar Safe ON' : 'Padrão', item.exercise || '-', item.set || '-',
          item.weight || '-', item.reps || '-', item.rir || '-', item.notes || '-'
        ];
      });
      histSheet.getRange(histSheet.getLastRow() + 1, 1, valuesToAppend.length, 10).setValues(valuesToAppend);
    }
    return ContentService.createTextOutput(JSON.stringify({ status: 'ok', timestamp: dataFormatada })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.toString() })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateHistorySheet_(ss) {
  let sheet = ss.getSheetByName(HISTORICO_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(HISTORICO_SHEET_NAME);
    const headers = ['Data / Hora','Semana','Treino / Dia','Modo Lombar','Exercício','Série','Carga (kg)','Repetições','RIR','Observações / Status Lombar'];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setBackground('#1B365D').setFontColor('#FFFFFF').setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('Y1').setValue('SNAPSHOT_JSON_BACKUP ->');
  }
  return sheet;
}`;
  try {
    navigator.clipboard.writeText(code);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = code;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  showToast("📋 Código do Apps Script (com suporte a backup ilimitado em Z1:Z100) copiado!");
}


export async function syncStateBackupInBackground(showFeedback = false) {
  if (!cloudSyncReady) {
    pendingCloudBackup = true;
    return;
  }
  if (!hasMeaningfulLocalData()) return;

  const url = appState.scriptUrl || DEFAULT_SCRIPT_URL;
  const badge = document.getElementById("syncBadge");
  if (badge) {
    badge.textContent = "⏳ Sincronizando...";
    badge.style.borderColor = "#3b82f6";
    badge.style.color = "#93c5fd";
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ week: appState.currentWeek, rows: [], state: appState })
    });
    const data = await res.json();
      if (data.status === "ok") {
      pendingCloudBackup = false;
      const pend = readOfflineSyncPending();
      if (pend && (!pend.finishPayloads || pend.finishPayloads.length === 0)) clearOfflineSyncPending();
      if (badge) {
        badge.textContent = "✅ Sincronizado";
        badge.style.borderColor = "#10b981";
        badge.style.color = "#34d399";
      }
      if (showFeedback) showToast("✅ Dados sincronizados com a planilha!");
    } else {
      throw new Error(data.message || "Erro na resposta");
    }
  } catch (e) {
    markOfflineSyncPending();
    if (badge) {
      badge.textContent = "⚠️ Sync Offline (Toque)";
      badge.style.borderColor = "#f59e0b";
      badge.style.color = "#fde68a";
    }
    if (showFeedback) {
      const detail = (e && e.message && e.message !== "Failed to fetch") ? ` (${e.message.slice(0, 70)})` : "";
      showToast(`⚠️ Salvo no aparelho. Sem resposta da planilha${detail}`);
    }
  }
}


export function saveScriptUrl() {
  appState.scriptUrl = document.getElementById("scriptUrlInput").value.trim() || DEFAULT_SCRIPT_URL;
  saveState(false);
}


export async function syncToSheets() {
  const checkGame = isGameFatigueCheckRequired();
  if (checkGame.required) {
    showToast("🚨 Preencha o status obrigatório do jogo na aba 🔋 Fadiga antes de finalizar!");
    switchTab("fadiga");
    return;
  }

  const badge = document.getElementById("syncBadge");
  if (badge) badge.textContent = "⏳ Finalizando...";
  const url = appState.scriptUrl || DEFAULT_SCRIPT_URL;

  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  if (sess.timerRunning) {
    sess.elapsedSec = getCurrentWorkoutElapsedSec(sess);
    sess.timerRunning = false;
    sess.timerStartedAt = 0;
  }
  sess.date = document.getElementById("sessionDateInput").value || sess.date || getTodayIso();
  sess.startTime = document.getElementById("sessionTimeInput").value || sess.startTime || getNowTimeStr();
  sess.endTime = getNowTimeStr();

  const durVal = document.getElementById("sessionDurationInput").value;
  if (durVal !== "") sess.durationMin = Number(durVal);
  else if (sess.elapsedSec > 0) sess.durationMin = Math.max(1, Math.round(sess.elapsedSec / 60));
  else if (!sess.durationMin) sess.durationMin = 50;

  sess.finished = true;
  sess.finishedAt = new Date().toISOString();

  saveState(false);
  renderAll();
  showToast(`✅ DIA FINALIZADO! (${formatDateBr(sess.date)} • ${sess.startTime} • ${sess.durationMin} min)`);

  const dayObj = WORKOUT_DB[appState.currentDay];
  const f = ensureFatigueObj(appState.currentWeek, appState.currentDay);
  const metaNote = `Data: ${formatDateBr(sess.date)} | Hora: ${sess.startTime}-${sess.endTime} | Duração: ${sess.durationMin}min | Jogo: ${f.gameStatus || "N/A"} | DIA FINALIZADO`;
  const rows = [];

  getDayExercises(appState.currentDay).forEach(ex => {
    const noteObj = (appState.exerciseNotes && appState.exerciseNotes[`w${appState.currentWeek}_${appState.currentDay}_${ex.id}`]) || null;
    const userNoteParts = [];
    if (noteObj && noteObj.altVar && noteObj.altVar.trim()) userNoteParts.push(`Var. alt: ${noteObj.altVar.trim()}`);
    if (noteObj && noteObj.desc && noteObj.desc.trim()) userNoteParts.push(`Obs: ${noteObj.desc.trim()}`);
    const userNoteSuffix = userNoteParts.length ? ` | ${userNoteParts.join(" | ")}` : "";

    if (ex.id.endsWith("_mob")) {
      getOptionsForEx(ex).forEach(opt => {
        for (let s = 1; s <= 3; s++) {
          const entry = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, opt.id, s)];
          if (entry && entry.done) {
            rows.push({
              week: appState.currentWeek,
              day: dayObj.name + " [DIA FINALIZADO]",
              date: sess.date,
              startTime: sess.startTime,
              endTime: sess.endTime,
              durationMin: sess.durationMin,
              lombarMode: appState.lombarSafe,
              exercise: opt.label,
              set: s,
              weight: "Mobilidade",
              reps: ex.reps,
              rir: "-",
              notes: `Mobilidade Concluída | ${metaNote}${userNoteSuffix}`
            });
          }
        }
      });
      return;
    }
    const effCfg = getEffectiveExerciseConfig(ex, appState.currentWeek, appState.currentDay);
    const activeOpt = effCfg.activeOpt;
    for (let s = 1; s <= effCfg.effectiveSets; s++) {
      const entry = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, activeOpt.id, s)];
      if (entry && (entry.weight || entry.reps || entry.done)) {
        rows.push({
          week: appState.currentWeek,
          day: dayObj.name + " [DIA FINALIZADO]",
          date: sess.date,
          startTime: sess.startTime,
          endTime: sess.endTime,
          durationMin: sess.durationMin,
          lombarMode: appState.lombarSafe,
          exercise: ex.sheetName,
          set: s,
          weight: (entry.weight || "0") + " [" + activeOpt.label + "]",
          reps: entry.reps || "-",
          rir: effCfg.effectiveRir,
          notes: `Aparelho: ${activeOpt.label} | ${metaNote} | Lombar: ${appState.lombarPattern}${userNoteSuffix}`
        });
      }
    }
  });

  // Inclui registro de Cardio Pós-Treino nas linhas da planilha quando preenchido
  const cardio = getCardioEntry(appState.currentWeek, appState.currentDay);
  if (cardio && (cardio.done || cardio.minutes || cardio.stress || (cardio.notes && cardio.notes.trim()))) {
    const machLabel = getCardioMachineLabel(cardio.machine);
    const zoneLabel = cardio.zone === "z3" ? "Z3/Z4 Forte" : (cardio.zone === "z2" ? "Z2 Moderado" : "Z1 Leve");
    const cNoteParts = [`Intensidade: ${zoneLabel}`];
    if (cardio.stress) cNoteParts.push(`Estresse pernas: ${cardio.stress}/10`);
    if (cardio.notes && cardio.notes.trim()) cNoteParts.push(`Obs: ${cardio.notes.trim()}`);
    rows.push({
      week: appState.currentWeek,
      day: dayObj.name + " [DIA FINALIZADO]",
      date: sess.date,
      startTime: sess.startTime,
      endTime: sess.endTime,
      durationMin: sess.durationMin,
      lombarMode: appState.lombarSafe,
      exercise: `Cardio — ${machLabel}`,
      set: 1,
      weight: cardio.minutes ? `${cardio.minutes} min` : "Cardio",
      reps: zoneLabel,
      rir: cardio.stress ? `Estresse ${cardio.stress}/10` : "-",
      notes: `${cNoteParts.join(" | ")} | ${metaNote}`
    });
  }

  if (rows.length === 0) {
    rows.push({
      week: appState.currentWeek, day: dayObj.name + " [DIA FINALIZADO]",
      date: sess.date, startTime: sess.startTime, endTime: sess.endTime, durationMin: sess.durationMin,
      lombarMode: appState.lombarSafe, exercise: "Resumo da Sessão", set: 1, weight: "0", reps: "-", rir: "-", notes: metaNote
    });
  }

  const finishPayload = {
    week: appState.currentWeek, day: dayObj.name, dayStatus: "DIA FINALIZADO",
    sessionDate: sess.date, sessionStartTime: sess.startTime, sessionEndTime: sess.endTime, sessionDurationMin: sess.durationMin,
    lombarMode: appState.lombarSafe, rows, fatigue: f
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({}, finishPayload, { state: appState }))
    });
    const data = await res.json();
    if (data.status === "ok" && badge) {
      clearOfflineSyncPending();
      badge.textContent = "✅ Dia Finalizado & Sync";
      badge.style.borderColor = "#10b981";
      badge.style.color = "#34d399";
    } else {
      markOfflineSyncPending(finishPayload);
      if (badge) {
        badge.textContent = "⚠️ Erro no Sync (Toque)";
        badge.style.borderColor = "#f59e0b";
        badge.style.color = "#fde68a";
      }
    }
  } catch (err) {
    markOfflineSyncPending(finishPayload);
    if (badge) {
      badge.textContent = "⏳ Pendente Offline (Salvo)";
      badge.style.borderColor = "#f59e0b";
      badge.style.color = "#fde68a";
    }
  }
}


export async function pingSheets() {
  const el = document.getElementById("pingStatus");
  if (el) el.textContent = "⏳ Testando conexão...";
  try {
    const res = await fetch(buildNoCacheUrl(appState.scriptUrl || DEFAULT_SCRIPT_URL), { cache: "no-store" });
    const data = await res.json();
    if (el) el.textContent = data.status === "ok" ? "✅ Conexão OK às " + getNowTimeStr() : "⚠️ Erro: " + (data.message || "Desconhecido");
  } catch (e) {
    if (el) el.textContent = "❌ Falha na conexão. Verifique a implantação do Apps Script.";
  }
}


export async function restoreFromSheets() {
  const el = document.getElementById("pingStatus");
  if (el) el.textContent = "⏳ Buscando backup (Z1)...";
  try {
    const res = await fetch(buildNoCacheUrl(appState.scriptUrl || DEFAULT_SCRIPT_URL), { cache: "no-store" });
    const data = await res.json();
    if (data.status === "ok" && data.state) {
      Object.assign(appState, data.state);
      appState.currentWeek = getIsoWeekNumber(new Date());
      if (Array.isArray(data.historyRows) && data.historyRows.length > 0) {
        importSheetHistoryRows(data.historyRows);
      }
      migrateLegacyWeeksByDate();
      saveState(false);
      renderAll();
      renderGameWarmup();
      renderSheetsManager();
      if (el) el.textContent = "✅ Backup restaurado com sucesso!";
    } else if (el) {
      el.textContent = "ℹ️ Nenhum backup encontrado em Z1.";
    }
  } catch (e) {
    if (el) el.textContent = "❌ Erro ao restaurar da planilha.";
  }
}


export function exportLocalBackupJson() {
  try {
    const payload = {
      exportedAt: new Date().toISOString(),
      appVersion: "2.0",
      state: appState
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup-app-treino-${getTodayIso()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("💾 Backup JSON baixado no aparelho!");
  } catch (e) {
    showToast("❌ Não foi possível exportar o backup JSON.");
  }
}


export function importLocalBackupJson(inputEl) {
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      const importedState = (parsed && parsed.state && typeof parsed.state === "object") ? parsed.state : parsed;
      if (!importedState || typeof importedState !== "object" || (!importedState.logs && !importedState.sessions && !importedState.bodyMetrics)) {
        showToast("⚠️ Arquivo JSON inválido para o App de Treino.");
        return;
      }
      if (!window.confirm("Restaurar este backup JSON? Ele vai mesclar/substituir os dados atuais no aparelho.")) return;
      Object.assign(appState, importedState);
      if (!appState.exerciseNotes) appState.exerciseNotes = {};
      if (!appState.cardioLogs) appState.cardioLogs = {};
      if (!appState.customExercises) appState.customExercises = { seg: [], ter: [], qui: [], sex: [] };
      migrateLegacyWeeksByDate();
      saveState(true);
      renderAll();
      renderGameWarmup();
      renderSheetsManager();
      renderPerformanceTab();
      renderBodyTab();
      showToast("✅ Backup JSON restaurado com sucesso!");
    } catch (_) {
      showToast("❌ Erro ao ler arquivo JSON. Verifique o arquivo.");
    } finally {
      inputEl.value = "";
    }
  };
  reader.readAsText(file);
}


export function copyWhatsappSummary() {
  const dayObj = WORKOUT_DB[appState.currentDay];
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  let txt = `*${dayObj.name} - S${appState.currentWeek}*\n`;
  txt += `Status: ${sess.finished ? "✅ DIA FINALIZADO" : "Em andamento"}\n`;
  txt += `Data: ${formatDateBr(sess.date || getTodayIso())} | Hora: ${sess.startTime || "--:--"} | Duração: ${sess.durationMin || 0} min\n\n`;

  getDayExercises(appState.currentDay).forEach(ex => {
    const noteObj = (appState.exerciseNotes && appState.exerciseNotes[`w${appState.currentWeek}_${appState.currentDay}_${ex.id}`]) || null;
    if (ex.id.endsWith("_mob")) {
      const doneMobs = [];
      getOptionsForEx(ex).forEach(o => {
        let c = 0;
        for (let s = 1; s <= 3; s++) {
          if (appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, o.id, s)]?.done) c++;
        }
        if (c > 0) doneMobs.push(`${o.label} (${c}/3)`);
      });
      if (doneMobs.length) txt += `🧘 *Mobilidade:* ${doneMobs.join(" • ")}\n`;
      return;
    }
    const effCfg = getEffectiveExerciseConfig(ex, appState.currentWeek, appState.currentDay);
    const activeOpt = effCfg.activeOpt;
    const setsArr = [];
    for (let s = 1; s <= effCfg.effectiveSets; s++) {
      const entry = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, activeOpt.id, s)];
      if (entry && (entry.weight || entry.reps || entry.done)) setsArr.push(`${entry.weight || 0}kg × ${entry.reps || ex.reps}`);
    }
    if (setsArr.length) {
      txt += `• *${activeOpt.label}:* ${setsArr.join(" | ")}\n`;
      if (noteObj && (noteObj.altVar?.trim() || noteObj.desc?.trim())) {
        const extra = [noteObj.altVar?.trim(), noteObj.desc?.trim()].filter(Boolean).join(" — ");
        txt += `  _Obs: ${extra}_\n`;
      }
    }
  });

  const cardio = getCardioEntry(appState.currentWeek, appState.currentDay);
  if (cardio && (cardio.done || cardio.minutes || cardio.stress)) {
    const machLabel = getCardioMachineLabel(cardio.machine).split("(")[0].trim();
    const parts = [machLabel];
    if (cardio.minutes) parts.push(`${cardio.minutes} min`);
    if (cardio.stress) parts.push(`Estresse ${cardio.stress}/10`);
    txt += `\n🏃 *Cardio:* ${parts.join(" • ")}\n`;
    if (cardio.notes && cardio.notes.trim()) txt += `  _Obs: ${cardio.notes.trim()}_\n`;
  }

  try {
    navigator.clipboard.writeText(txt);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  showToast("📋 Resumo completo copiado para o WhatsApp!");
}