// Estado central do aplicativo, helpers de data/semana, prontidão e persistência local
import { DEFAULT_SCRIPT_URL, STORAGE_KEY } from "./config.js";
import { WORKOUT_DB } from "./data/treinos.js";

let bgBackupScheduler = null;
export function registerBackgroundBackupScheduler(fn) {
  bgBackupScheduler = fn;
}

export function getIsoWeekNumber(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
}


export function getIsoWeekFromIsoStr(isoStr) {
  if (!isoStr || isoStr.length < 10) return getIsoWeekNumber(new Date());
  const parts = isoStr.slice(0, 10).split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return getIsoWeekNumber(new Date());
  return getIsoWeekNumber(new Date(parts[0], parts[1] - 1, parts[2]));
}


export function getIsoWeekYear(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  return date.getUTCFullYear();
}

export function getIsoWeeksInYear(year) {
  return getIsoWeekNumber(new Date(Date.UTC(year, 11, 28)));
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function fallbackExecCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = String(text ?? "");
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, ta.value.length);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (_) {}
  document.body.removeChild(ta);
  return ok;
}

export async function copyTextToClipboard(text) {
  const payload = String(text ?? "");
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(payload);
      return true;
    } catch (_) {
      return fallbackExecCopy(payload);
    }
  }
  return fallbackExecCopy(payload);
}

export const CURRENT_CAL_WEEK = getIsoWeekNumber(new Date());
export const CURRENT_CAL_YEAR = getIsoWeekYear(new Date());


export const appState = {
  currentWeek: CURRENT_CAL_WEEK,
  currentDay: "seg",
  gameWarmupFilter: "qui22",
  lombarSafe: true,
  keepScreenOn: true,
  lombarPattern: "Flexão/Cisalhamento",
  scriptUrl: DEFAULT_SCRIPT_URL,
  selectedEquip: {},
  logs: {},
  sessions: {},
  gameWarmupDone: {},
  exerciseNotes: {},
  cardioLogs: {},
  customExercises: { seg: [], ter: [], qui: [], sex: [] },
  deletedExerciseIds: [],
  deletedKeys: { sessions: {}, bodyMetrics: {}, fatigueHistory: {}, customExercises: {} },
  restoredDefaultAt: "",
  stateUpdatedAt: "",
  fatigueContextDay: "seg",
  fatigueHistory: [],
  bodyProfile: { heightCm: "" },
  bodyMetrics: [],
  fatigue: {}
};

export function normalizeAppState({ preserveScriptUrl = "" } = {}) {
  if (appState.keepScreenOn === undefined) appState.keepScreenOn = true;
  if (appState.lombarSafe === undefined) appState.lombarSafe = true;
  if (!appState.lombarPattern) appState.lombarPattern = "Flexão/Cisalhamento";
  if (!appState.gameWarmupFilter) appState.gameWarmupFilter = "qui22";
  if (!appState.selectedEquip || typeof appState.selectedEquip !== "object") appState.selectedEquip = {};
  if (!appState.logs || typeof appState.logs !== "object") appState.logs = {};
  if (!appState.sessions || typeof appState.sessions !== "object") appState.sessions = {};
  if (!appState.gameWarmupDone || typeof appState.gameWarmupDone !== "object") appState.gameWarmupDone = {};
  if (!appState.exerciseNotes || typeof appState.exerciseNotes !== "object") appState.exerciseNotes = {};
  if (!appState.cardioLogs || typeof appState.cardioLogs !== "object") appState.cardioLogs = {};
  if (!appState.customExercises || typeof appState.customExercises !== "object") {
    appState.customExercises = { seg: [], ter: [], qui: [], sex: [] };
  }
  ["seg", "ter", "qui", "sex"].forEach(d => {
    if (!Array.isArray(appState.customExercises[d])) appState.customExercises[d] = [];
  });
  if (!Array.isArray(appState.deletedExerciseIds)) appState.deletedExerciseIds = [];
  if (!appState.deletedKeys || typeof appState.deletedKeys !== "object") {
    appState.deletedKeys = { sessions: {}, bodyMetrics: {}, fatigueHistory: {}, customExercises: {} };
  }
  ["sessions", "bodyMetrics", "fatigueHistory", "customExercises"].forEach(b => {
    if (!appState.deletedKeys[b] || typeof appState.deletedKeys[b] !== "object") appState.deletedKeys[b] = {};
  });
  if (!appState.fatigue || typeof appState.fatigue !== "object") appState.fatigue = {};
  if (!Array.isArray(appState.fatigueHistory)) appState.fatigueHistory = [];
  if (!appState.bodyProfile || typeof appState.bodyProfile !== "object") appState.bodyProfile = { heightCm: "" };
  if (!Array.isArray(appState.bodyMetrics)) appState.bodyMetrics = [];
  if (!WORKOUT_DB[appState.currentDay]) appState.currentDay = "seg";
  const wNum = Number(appState.currentWeek);
  if (!wNum || wNum < 1 || wNum > 53) appState.currentWeek = getIsoWeekNumber(new Date());
  if (appState.fatigueContextDay !== "seg" && appState.fatigueContextDay !== "sex") {
    appState.fatigueContextDay = (appState.currentDay === "sex") ? "sex" : "seg";
  }
  if (preserveScriptUrl && (!appState.scriptUrl || typeof appState.scriptUrl !== "string" || !appState.scriptUrl.startsWith("http"))) {
    appState.scriptUrl = preserveScriptUrl;
  }
  if (!appState.scriptUrl || typeof appState.scriptUrl !== "string" || !appState.scriptUrl.startsWith("http")) {
    appState.scriptUrl = DEFAULT_SCRIPT_URL;
  }
}

export function recordDeletedKey(bucket, key) {
  if (!bucket || !key) return;
  if (!appState.deletedKeys || typeof appState.deletedKeys !== "object") {
    appState.deletedKeys = { sessions: {}, bodyMetrics: {}, fatigueHistory: {}, customExercises: {} };
  }
  if (!appState.deletedKeys[bucket] || typeof appState.deletedKeys[bucket] !== "object") {
    appState.deletedKeys[bucket] = {};
  }
  appState.deletedKeys[bucket][String(key)] = new Date().toISOString();
}

export function clearDeletedKey(bucket, key) {
  if (appState.deletedKeys && appState.deletedKeys[bucket] && key in appState.deletedKeys[bucket]) {
    delete appState.deletedKeys[bucket][key];
  }
}


export function getFatigueKey(week, dayKey) {
  const d = (dayKey === "sex") ? "sex" : "seg";
  return `w${week}_${d}`;
}


export function getLatestBodyWeight() {
  const metrics = Array.isArray(appState.bodyMetrics) ? appState.bodyMetrics : [];
  if (metrics.length > 0) {
    const sorted = [...metrics].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    const w = parseNum(sorted[0]?.weight);
    if (w > 0) return w;
  }
  const fatList = Array.isArray(appState.fatigueHistory) ? appState.fatigueHistory : [];
  for (const item of fatList) {
    const w = parseNum(item?.weight);
    if (w > 0) return w;
  }
  return 86;
}


export function ensureFatigueObj(week, dayKey) {
  if (!appState.fatigue) appState.fatigue = {};
  const fk = getFatigueKey(week, dayKey || appState.fatigueContextDay || "seg");
  if (!appState.fatigue[fk]) {
    appState.fatigue[fk] = {
      gameStatus: "", gameMin: 60, gameRpe: "",
      hooperSleep: 2, hooperFatigue: 2, hooperStress: 2, hooperDoms: 2,
      sleep: "", bulgaro: "Estável", tendon: "", tendon24h: "Não",
      redFlag: false, weight: getLatestBodyWeight(), savedDate: "", savedAt: ""
    };
  }
  const obj = appState.fatigue[fk];
  if (obj.hooperSleep === undefined) obj.hooperSleep = 2;
  if (obj.hooperFatigue === undefined) obj.hooperFatigue = 2;
  if (obj.hooperStress === undefined) obj.hooperStress = 2;
  if (obj.hooperDoms === undefined) obj.hooperDoms = 2;
  if (obj.tendon24h === undefined) obj.tendon24h = "Não";
  if (obj.redFlag === undefined) obj.redFlag = false;
  return obj;
}

// Calcula o Semáforo de Prontidão (Verde / Amarelo / Vermelho) e as Adaptações Automáticas do Treino

export function computeReadinessProfile(week, workoutDay) {
  // Segunda e Terça herdam o pós-jogo de Domingo (seg); Sexta usa o pós-jogo de Quinta 22h (sex)
  const sourceFatDay = (workoutDay === "sex") ? "sex" : ((workoutDay === "seg" || workoutDay === "ter") ? "seg" : null);
  if (!sourceFatDay) {
    return { level: "green", label: "🟢 VERDE — Treino 100%", rirOverride: null, posteriorSetDelta: 0, forceLegUni: false, forceExtIso: false, forceLombarSafe: false, reasons: [], hasRecord: false };
  }
  const f = ensureFatigueObj(week, sourceFatDay);
  if (!f.gameStatus) {
    return { level: "green", label: "⚪ Pendente Registro", rirOverride: null, posteriorSetDelta: 0, forceLegUni: false, forceExtIso: false, forceLombarSafe: false, reasons: [], hasRecord: false };
  }

  const reasons = [];
  let level = "green";
  let rirOverride = null;
  let posteriorSetDelta = 0;
  let forceLegUni = false;
  let forceExtIso = false;
  let forceLombarSafe = false;

  const raiseLevel = (next) => {
    const rank = { green: 0, yellow: 1, red: 2 };
    if ((rank[next] || 0) > (rank[level] || 0)) level = next;
  };
  const raiseRir = (nextRir) => {
    if (rirOverride === "3") return;
    rirOverride = nextRir;
  };

  if (f.redFlag) {
    raiseLevel("red");
    forceLombarSafe = true;
    raiseRir("3");
    posteriorSetDelta = -1;
    reasons.push("🚨 Red Flag Lombar ativa: Lombar Safe forçado, RIR 3 e -1 série posterior (avalie com fisioterapeuta/médico).");
  }

  if (f.gameStatus === "Não teve jogo" || f.gameStatus === "Não fui jogar") {
    if (!f.redFlag) {
      reasons.push(`Sem carga de jogo ("${f.gameStatus}") — treino 100% liberado em carga e volume normais.`);
    }
    return { level, label: level === "red" ? "🔴 VERMELHO — Proteção Lombar" : "🟢 VERDE — Treino 100%", rirOverride, posteriorSetDelta, forceLegUni, forceExtIso, forceLombarSafe, reasons, hasRecord: true, hooper: 0, srpe: 0 };
  }

  const srpe = (Number(f.gameMin) || 0) * (Number(f.gameRpe) || 0);
  const hooper = (Number(f.hooperSleep) || 0) + (Number(f.hooperFatigue) || 0) + (Number(f.hooperStress) || 0) + (Number(f.hooperDoms) || 0);
  const tendonVal = Number(f.tendon) || 0;
  const domsVal = Number(f.hooperDoms) || 0;
  const hasSleep = f.sleep !== "" && f.sleep !== null && f.sleep !== undefined && !isNaN(Number(f.sleep));
  const sleepHrs = hasSleep ? Number(f.sleep) : 7;

  if (tendonVal > 5 || (f.tendon24h === "Sim" && tendonVal >= 4) || hooper >= 22) {
    raiseLevel("red");
    raiseRir("2-3");
    posteriorSetDelta = -1;
    forceExtIso = true;
    forceLegUni = true;
    if (tendonVal > 5 || f.tendon24h === "Sim") reasons.push("🔴 Tendão sensível / piorou em 24h (Silbernagel): Extensora em Isometria 2×30s e redução de volume.");
    if (hooper >= 22) reasons.push(`🔴 Hooper elevado (${hooper}/28): fadiga sistêmica alta — RIR ${rirOverride} e volume reduzido.`);
  } else {
    if (domsVal >= 5) {
      raiseLevel("yellow");
      posteriorSetDelta = -1;
      reasons.push(`🟡 DOMS/Posteriores (${domsVal}/7): -1 série automática na cadeia posterior.`);
    }
    if (sleepHrs < 6 || hooper >= 16 || srpe >= 600) {
      raiseLevel("yellow");
      raiseRir("2-3");
      if (sleepHrs < 6) reasons.push(`🟡 Sono curto (${sleepHrs}h): RIR ajustado para ${rirOverride}.`);
      if (hooper >= 16) reasons.push(`🟡 Hooper moderado (${hooper}/28): manter RIR ${rirOverride}.`);
      if (srpe >= 600) reasons.push(`🟡 Jogo intenso (sRPE ${srpe} UA): manter RIR ${rirOverride}.`);
    }
    if (tendonVal >= 4) {
      raiseLevel("yellow");
      forceExtIso = true;
      reasons.push(`🟡 Tendão (${tendonVal}/10): Cadeira Extensora ajustada p/ Isometria 2×30s.`);
    }
    if (f.bulgaro === "Instável") {
      raiseLevel("yellow");
      forceLegUni = true;
      reasons.push("🟡 Instabilidade unilateral: selecionado Leg Press 45° Unilateral na Sexta.");
    }
  }

  if (reasons.length === 0) {
    reasons.push(`✅ Prontidão ótima (Hooper ${hooper}/28${srpe ? ' • sRPE ' + srpe + ' UA' : ''}) — treino 100% liberado!`);
  }

  const label = level === "red"
    ? "🔴 VERMELHO — Proteção & Regenerativo"
    : (level === "yellow" ? "🟡 AMARELO — Treino Adaptado pela Fadiga" : "🟢 VERDE — Treino 100% Liberado");

  return { level, label, rirOverride, posteriorSetDelta, forceLegUni, forceExtIso, forceLombarSafe, reasons, hasRecord: true, hooper, srpe };
}


// Migra automaticamente registros antigos (ex: Semana 1 com data 16/11/2026) para a semana ISO real (S47)
export function migrateLegacyWeeksByDate() {
  let changed = false;
  Object.keys(appState.sessions || {}).forEach(sKey => {
    const m = sKey.match(/^w(\d+)_(seg|ter|qui|sex)$/);
    if (!m) return;
    const oldW = Number(m[1]);
    const dayKey = m[2];
    const sess = appState.sessions[sKey];
    if (!sess || !sess.date || sess.date.length < 10) return;
    const realW = getIsoWeekFromIsoStr(sess.date);
    if (oldW <= 4 && realW > 4 && realW !== oldW) {
      const newSKey = getSessionKey(realW, dayKey);
      if (!appState.sessions[newSKey] || !appState.sessions[newSKey].finished) {
        appState.sessions[newSKey] = Object.assign({}, appState.sessions[newSKey] || {}, sess);
      }
      delete appState.sessions[sKey];

      const oldPrefix = `w${oldW}_${dayKey}_`;
      const newPrefix = `w${realW}_${dayKey}_`;
      Object.keys(appState.logs || {}).forEach(lKey => {
        if (lKey.startsWith(oldPrefix)) {
          const newLKey = newPrefix + lKey.slice(oldPrefix.length);
          if (!appState.logs[newLKey]) {
            appState.logs[newLKey] = Object.assign({}, appState.logs[lKey], { week: realW });
          }
          delete appState.logs[lKey];
        }
      });
      changed = true;
    }
  });
  if (changed) saveState(false);
}


let lastQuotaToastAt = 0;

export function saveState(markPending = true) {
  if (markPending) {
    appState.stateUpdatedAt = new Date().toISOString();
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    const now = Date.now();
    if (now - lastQuotaToastAt > 10000) {
      lastQuotaToastAt = now;
      showToast("⚠️ Armazenamento local cheio! Exporte um Backup JSON na aba Planilha.");
    }
  }
  if (markPending) {
    const badge = document.getElementById("syncBadge");
    if (badge) {
      badge.textContent = "🔄 Sincronizando...";
      badge.style.borderColor = "#f59e0b";
      badge.style.color = "#fde68a";
    }
    if (bgBackupScheduler) bgBackupScheduler();
  }
}


export function showToast(msg) {
  const el = document.getElementById("toastMsg");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 3600);
}


export function getTodayIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}


export function getNowTimeStr() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}


export function formatDateBr(isoDate) {
  if (!isoDate) return "--/--/----";
  const p = String(isoDate).split("-");
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : isoDate;
}


export function getSessionKey(week, day) {
  return `w${week}_${day}`;
}


export function getSessionObj(week, day) {
  const k = getSessionKey(week, day);
  return (appState.sessions && appState.sessions[k]) || null;
}


export function ensureSessionObj(week, day) {
  const k = getSessionKey(week, day);
  if (!appState.sessions[k]) {
    appState.sessions[k] = {
      date: "", startTime: "", endTime: "", durationMin: "",
      elapsedSec: 0, timerRunning: false, timerStartedAt: 0,
      finished: false, finishedAt: ""
    };
  }
  return appState.sessions[k];
}


export function getDayExercises(dayKey) {
  const base = (WORKOUT_DB[dayKey] && WORKOUT_DB[dayKey].exercises) ? WORKOUT_DB[dayKey].exercises : [];
  const custom = (appState.customExercises && appState.customExercises[dayKey]) ? appState.customExercises[dayKey] : [];
  const deleted = new Set(appState.deletedExerciseIds || []);
  return [...base, ...custom].filter(ex => !deleted.has(ex.id));
}


export function getOptionsForEx(ex) {
  if (ex.id.endsWith("_mob")) {
    return appState.lombarSafe ? ex.optionsSafe : ex.optionsStd;
  }
  const primary = appState.lombarSafe ? ex.optionsSafe : ex.optionsStd;
  const secondary = appState.lombarSafe ? ex.optionsStd : ex.optionsSafe;
  const seen = new Set();
  const merged = [];
  primary.forEach(o => {
    if (!seen.has(o.id)) {
      seen.add(o.id);
      merged.push(o);
    }
  });
  secondary.forEach(o => {
    if (!seen.has(o.id)) {
      seen.add(o.id);
      merged.push(Object.assign({}, o, { isAltMode: true }));
    }
  });
  return merged;
}


export function getActiveOption(ex) {
  const opts = getOptionsForEx(ex);
  const modePrefix = appState.lombarSafe ? "safe_" : "std_";
  const savedOptId = appState.selectedEquip[modePrefix + appState.currentDay + "_" + ex.id];
  return opts.find(o => o.id === savedOptId) || opts[0];
}


export function getEffectiveExerciseConfig(ex, week, dayKey, readinessObj) {
  const opts = getOptionsForEx(ex);
  const modePrefix = appState.lombarSafe ? "safe_" : "std_";
  const savedOptId = appState.selectedEquip[modePrefix + dayKey + "_" + ex.id];
  let activeOpt = opts.find(o => o.id === savedOptId) || opts[0];
  const r = readinessObj || computeReadinessProfile(week, dayKey);

  const isPosteriorEx = ["ter_pos", "ter_fle", "sex_fle", "sex_adu"].includes(ex.id);
  const effectiveSets = (isPosteriorEx && r.posteriorSetDelta < 0)
    ? Math.max(2, ex.sets + r.posteriorSetDelta)
    : ex.sets;
  const effectiveRir = (r.rirOverride && ex.rir !== "-") ? r.rirOverride : ex.rir;
  const adaptTags = [];
  if (effectiveSets < ex.sets) adaptTags.push("⚡ -1 série (Fadiga)");
  if (effectiveRir !== ex.rir) adaptTags.push(`⚡ RIR ${effectiveRir}`);
  if (ex.id === "sex_uni" && r.forceLegUni) {
    const legOpt = opts.find(o => o.id === "sex_leg_uni_45");
    if (legOpt) { activeOpt = legOpt; adaptTags.push("⚡ Leg Unilateral"); }
  }
  if (ex.id === "sex_ext" && r.forceExtIso) {
    const isoOpt = opts.find(o => o.id === "sex_ext_iso");
    if (isoOpt) { activeOpt = isoOpt; adaptTags.push("⚡ Isometria 2×30s"); }
  }
  return { opts, activeOpt, effectiveSets, effectiveRir, adaptTags };
}


export function getLogKey(week, day, exId, optId, setNum) {
  return `w${week}_${day}_${exId}_${optId}_s${setNum}`;
}


export function parseNum(v) {
  if (v === null || v === undefined || v === "") return 0;
  const n = Number(String(v).replace(",", "."));
  return isNaN(n) ? 0 : n;
}


export function parseRepsNumber(repsStr) {
  if (repsStr === null || repsStr === undefined || String(repsStr).trim() === "") return 0;
  const m = String(repsStr).match(/\d+/);
  return m ? Number(m[0]) : 0;
}


export function getCanonicalMuscleGroup(ex) {
  if (ex.canonicalGroup) return ex.canonicalGroup;
  const id = ex.id || "";
  if (id.includes("_sup")) return "Peitoral";
  if (id.includes("_rem") || id.includes("_pux") || id.includes("_bar")) return "Costas";
  if (id.includes("_des") || id.includes("_ele") || id.includes("_cru")) return "Ombros";
  if (id.includes("_bic")) return "Bíceps";
  if (id.includes("_tri")) return "Tríceps";
  if (id.includes("_aga") || id.includes("_leg") || id.includes("_uni") || id.includes("_ext")) return "Quadríceps";
  if (id.includes("_pos") || id.includes("_fle") || id.includes("_adu")) return "Posteriores / Glúteos";
  if (id.includes("_pan")) return "Panturrilhas";
  if (id.includes("_cor")) return "Core";
  return "Mobilidade";
}


export function getWeekSortScore(week) {
  const w = Number(week) || 1;
  // Se houver sessão com data real nesta semana, usa o ano ISO da data mais recente
  let bestDateScore = 0;
  ["seg", "ter", "qui", "sex"].forEach(d => {
    const sess = appState.sessions && appState.sessions[`w${w}_${d}`];
    if (sess && sess.date && sess.date.length >= 10) {
      const p = sess.date.slice(0, 10).split("-").map(Number);
      if (p.length === 3 && !p.some(isNaN)) {
        const dt = new Date(p[0], p[1] - 1, p[2]);
        const isoY = getIsoWeekYear(dt);
        const sc = isoY * 100 + w;
        if (sc > bestDateScore) bestDateScore = sc;
      }
    }
  });
  if (bestDateScore > 0) return bestDateScore;

  // Inferência segura na virada de ano (ex: em jan/S1-S12, semanas S40-S53 são do ano anterior)
  let inferredYear = CURRENT_CAL_YEAR;
  if (CURRENT_CAL_WEEK <= 12 && w >= 40) inferredYear = CURRENT_CAL_YEAR - 1;
  else if (CURRENT_CAL_WEEK >= 40 && w <= 12) inferredYear = CURRENT_CAL_YEAR + 1;
  return inferredYear * 100 + w;
}


export function getAllKnownWeeks() {
  const wSet = new Set([appState.currentWeek, CURRENT_CAL_WEEK]);
  Object.keys(appState.sessions || {}).forEach(k => {
    const m = k.match(/^w(\d+)_/);
    if (m) wSet.add(Number(m[1]));
  });
  Object.keys(appState.logs || {}).forEach(k => {
    const m = k.match(/^w(\d+)_/);
    if (m) wSet.add(Number(m[1]));
  });
  Object.keys(appState.cardioLogs || {}).forEach(k => {
    const m = k.match(/^w(\d+)_/);
    if (m) wSet.add(Number(m[1]));
  });
  return [...wSet].sort((a, b) => getWeekSortScore(a) - getWeekSortScore(b));
}


export function getPriorWeeksChronological(refWeek = appState.currentWeek) {
  const refScore = getWeekSortScore(refWeek);
  return getAllKnownWeeks()
    .filter(w => getWeekSortScore(w) < refScore)
    .sort((a, b) => getWeekSortScore(b) - getWeekSortScore(a));
}


export function stepIsoWeek(week, delta, refYear = CURRENT_CAL_YEAR) {
  let w = Number(week) || 1;
  let y = refYear;
  let remaining = delta;
  while (remaining > 0) {
    const maxW = getIsoWeeksInYear(y);
    if (w < maxW) {
      w++;
    } else {
      y++;
      w = 1;
    }
    remaining--;
  }
  while (remaining < 0) {
    if (w > 1) {
      w--;
    } else {
      y--;
      w = getIsoWeeksInYear(y);
    }
    remaining++;
  }
  return w;
}


export function getRecentWeekWindow(endWeek = appState.currentWeek, count = 4) {
  const refYear = Math.floor(getWeekSortScore(endWeek) / 100);
  const res = [];
  for (let i = count - 1; i >= 0; i--) {
    res.push(stepIsoWeek(endWeek, -i, refYear));
  }
  return res;
}


