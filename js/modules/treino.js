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
  getAllKnownWeeks
} from "../state.js";
import { isGameFatigueCheckRequired, renderHooperScale, updateDiagnosticBanner, renderFatigueHistory } from "./fadiga.js";
import { startInlineTimer, updateAlarmOptionButtons, refreshActiveTimerUIIfRunning } from "./notificacoes.js";
import { renderCalendarModal } from "./calendario.js";
import { scheduleBackgroundBackup } from "./sync.js";
import { switchTab } from "../app.js";

let workoutTimerInterval = null;
let activeSetModalCtx = null;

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


export function startWorkoutIntervalLoop() {
  if (workoutTimerInterval) clearInterval(workoutTimerInterval);
  workoutTimerInterval = setInterval(() => {
    const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
    const disp = document.getElementById("workoutElapsedDisplay");
    if (disp) disp.textContent = formatHhMmSs(getCurrentWorkoutElapsedSec(sess));
  }, 1000);
}


export function ensureSessionStartedOnAction() {
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  if (!sess.date) sess.date = getTodayIso();
  if (!sess.startTime) sess.startTime = getNowTimeStr();
  if (!sess.timerRunning && !sess.finished && !sess.elapsedSec) {
    sess.timerRunning = true;
    sess.timerStartedAt = Date.now();
    startWorkoutIntervalLoop();
  }
}


export function toggleWorkoutTimer() {
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  if (!sess.date) sess.date = getTodayIso();
  if (!sess.startTime) sess.startTime = getNowTimeStr();
  if (sess.timerRunning) {
    sess.elapsedSec = getCurrentWorkoutElapsedSec(sess);
    sess.timerRunning = false;
    sess.timerStartedAt = 0;
    if (!sess.durationMin) sess.durationMin = Math.max(1, Math.round(sess.elapsedSec / 60));
  } else {
    sess.timerRunning = true;
    sess.timerStartedAt = Date.now();
    startWorkoutIntervalLoop();
  }
  saveState(true);
  renderAll();
}


export function resetWorkoutTimer() {
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  sess.elapsedSec = 0;
  sess.timerRunning = false;
  sess.timerStartedAt = 0;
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
  }
  saveState(true);
  renderAll();
}


export function reopenDaySession() {
  const sess = ensureSessionObj(appState.currentWeek, appState.currentDay);
  sess.finished = false;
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
  appState.lombarSafe = !appState.lombarSafe;
  saveState(true);
  renderAll();
}


export function getPreviousExerciseHistory(ex, dayKey, activeOpt) {
  const knownWeeks = getAllKnownWeeks().filter(w => w < appState.currentWeek).sort((a, b) => b - a);
  const targetOpt = activeOpt || getActiveOption(ex);

  // 1) Busca primeiro o histórico EXATO da variação selecionada
  for (let i = 0; i < knownWeeks.length; i++) {
    const w = knownWeeks[i];
    const parts = [];
    for (let s = 1; s <= ex.sets; s++) {
      const entry = appState.logs[getLogKey(w, dayKey, ex.id, targetOpt.id, s)];
      if (entry && entry.done && (entry.weight || entry.reps)) {
        parts.push(`${entry.weight || 0}kg×${entry.reps || 0}`);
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
          parts.push(`${entry.weight || 0}kg×${entry.reps || 0}`);
        }
      }
      if (parts.length > 0) {
        return `ℹ️ Sem histórico nesta variação • Última em <i>${o.label}</i> (S${w}): <b>${parts.join(" | ")}</b>`;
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




const POSTER_DB_URLS = [
  "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/dist/exercises.json",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
];
const POSTER_IMG_BASE = "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/";
let _posterDbPromise = null;

function loadPosterPhotoDb() {
  if (_posterDbPromise) return _posterDbPromise;
  _posterDbPromise = (async () => {
    for (const url of POSTER_DB_URLS) {
      try {
        const res = await fetch(url, { cache: "force-cache" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length) return data;
        }
      } catch (_) {}
    }
    return [];
  })();
  return _posterDbPromise;
}

const POSTER_OPT_QUERIES = {
  rolo: "Upper Back-SMR", rot4: "Cat Stretch", disloc: "Shoulder Stretch",
  mob_torn: "Seated Calf Stretch", mob_9090: "Groin and Back Stretch", mob_band: "Side Lying Hip Raise",
  qui_psoas: "Kneeling Hip Flexor", qui_cossack: "Side Lunge", qui_escap: "Band Pull Apart",
  sex_lib_mio: "Quadriceps-SMR", sex_cat_cow: "Cat Stretch", sex_wgs: "World's Greatest Stretch",
  sup_inc_halt: "Incline Dumbbell Press", sup_halt: "Dumbbell Bench Press", sup_bar: "Barbell Bench Press - Medium Grip",
  sup_maq: "Machine Bench Press", sup_hoist: "Leverage Chest Press",
  rem_cav_apoio: "Lying T-Bar Row", rem_banco45: "Dumbbell Incline Row", rem_maq_art: "Leverage Iso Row",
  rem_curv_bar: "Bent Over Barbell Row", rem_cav_livre: "T-Bar Row with Handle",
  des_halt: "Seated Dumbbell Press", des_maq: "Leverage Shoulder Press", des_barra: "Seated Barbell Military Press",
  pux_pron: "Wide-Grip Lat Pulldown", pux_neut: "Close-Grip Front Lat Pulldown",
  ele_halt_sent: "Seated Side Lateral Raise", ele_polia: "Cable Seated Lateral Raise",
  ele_maq_pan: "Side Lateral Raise", ele_halt_pe: "Side Lateral Raise",
  tri_testa_halt: "Lying Dumbbell Tricep Extension",
  tri_franc_polia: "Cable One Arm Tricep Extension",
  tri_maq_merg: "Dip Machine",
  tri_polia_uni: "Cable One Arm Tricep Extension",
  cor_abd_maq: "Ab Crunch Machine",
  cor_infra_par: "Knee/Hip Raise On Parallel Bars",
  qui_bic_bay: "Overhead Cable Curl",
  qui_bic_corda: "Cable Hammer Curls - Rope Attachment",
  sex_woodchop: "Standing Cable Wood Chop",
  sex_abd_maq: "Ab Crunch Machine", tri_testa_polia: "Cable Lying Triceps Extension", tri_testa_w: "EZ-Bar Skullcrusher",
  bic_halt_sent: "Alternate Incline Dumbbell Curl", bic_mart_sent: "Hammer Curls",
  bic_polia: "Cable Hammer Curls - Rope Attachment", bic_bar_w: "EZ-Bar Curl",
  aga_hack: "Hack Squat", aga_pend: "Hack Squat", aga_belt: "Barbell Squat", aga_livre: "Barbell Full Squat",
  pos_hip_maq: "Barbell Hip Thrust", pos_hip_bar: "Barbell Hip Thrust", pos_hip_smith: "Barbell Hip Thrust",
  pos_rdl_bar: "Romanian Deadlift", pos_rdl_halt: "Romanian Deadlift With Dumbbells",
  leg_45: "Leg Press", leg_horiz: "Leg Press", leg_art: "Leg Press",
  fle_mesa: "Lying Leg Curls", fle_unilat: "Standing Leg Curl",
  pan_leg45: "Calf Press On The Leg Press Machine", pan_leg_h: "Calf Press On The Leg Press Machine",
  pan_sent: "Seated Calf Raise", pan_pe_maq: "Standing Calf Raises", pan_smith: "Smith Machine Calf Raise",
  cor_birddog: "Superman", cor_sideplank: "Side Bridge", cor_deadbug: "Dead Bug", cor_roda: "Ab Roller", cor_prancha: "Plank",
  qui_sup_halt: "Incline Dumbbell Press", qui_sup_maq: "Leverage Incline Chest Press", qui_sup_smith: "Smith Machine Incline Bench Press",
  qui_bar_livre: "Pullups", qui_bar_grav: "Band Assisted Pull-Up", qui_pux_art: "Full Range-Of-Motion Lat Pulldown",
  qui_rem_serr: "One-Arm Dumbbell Row", qui_rem_maq_uni: "Leverage Iso Row", qui_rem_baixa: "Seated Cable Rows",
  qui_cru_maq: "Reverse Machine Flyes", qui_cru_pol: "Cable Rear Delt Fly", qui_facepull: "Face Pull",
  qui_ele_pol: "One-Arm Side Laterals", qui_ele_maq: "Seated Side Lateral Raise", qui_ele_halt: "Seated Side Lateral Raise",
  qui_bic_inc: "Incline Dumbbell Curl", qui_bic_scott_m: "Machine Preacher Curls", qui_bic_scott_w: "Preacher Curl",
  qui_tri_corda: "Triceps Pushdown - Rope Attachment", qui_tri_barra_v: "Triceps Pushdown - V-Bar Attachment",
  sex_leg_uni_45: "Single Leg Press", sex_leg_uni_h: "Single Leg Press",
  sex_bulg_apoio: "Single Leg Split Squat", sex_bulg_halt: "Dumbbell Lunges", sex_bulg_smith: "Smith Single-Leg Split Squat",
  sex_ext_bilat: "Leg Extensions", sex_ext_iso: "Leg Extensions", sex_ext_uni: "Single-Leg Leg Extension",
  sex_fle_cad: "Seated Leg Curl", sex_fle_cad_uni: "Seated Leg Curl", sex_fle_mesa: "Lying Leg Curls",
  sex_cad_adu: "Thigh Adductor", sex_cad_abd: "Thigh Abductor", sex_copen: "Side Bridge",
  sex_pan_sent: "Seated Calf Raise", sex_pan_leg: "Calf Press On The Leg Press Machine",
  sex_pal_pe: "Pallof Press", sex_pal_ajo: "Pallof Press With Rotation"
};

async function fetchPosterPhotoUrls(optId, equipLabel) {
  const db = await loadPosterPhotoDb();
  if (!db.length) return [];
  const target = (POSTER_OPT_QUERIES[optId] || equipLabel || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (!target) return [];
  const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  let match = db.find(e => e.images && e.images.length && norm(e.name) === target);
  if (!match) match = db.find(e => e.images && e.images.length && (norm(e.name).includes(target) || target.includes(norm(e.name))));
  if (!match) {
    const tks = target.split(" ").filter(w => w.length > 2);
    let best = null, bestSc = 0;
    for (const e of db) {
      if (!e.images || !e.images.length) continue;
      const en = norm(e.name);
      let sc = 0;
      for (const tk of tks) if (en.includes(tk)) sc += 2;
      if (sc > bestSc) { bestSc = sc; best = e; }
    }
    if (bestSc >= 2) match = best;
  }
  return (match && match.images) ? match.images.slice(0, 2).map(p => POSTER_IMG_BASE + p) : [];
}

let posterMotionTimer = null;
let posterMotionOn = true;
let posterFrameIdx = 0;

function syncPosterMotionTimer() {
  if (posterMotionTimer !== null) {
    clearInterval(posterMotionTimer);
    posterMotionTimer = null;
  }
  if (!posterMotionOn) return;
  posterMotionTimer = setInterval(() => {
    const imgs = document.querySelectorAll(".gwp-poster-img[data-url1]");
    if (!imgs.length) return;
    posterFrameIdx = posterFrameIdx === 0 ? 1 : 0;
    imgs.forEach(img => {
      const next = posterFrameIdx === 1 ? img.dataset.url1 : img.dataset.url0;
      if (next && img.getAttribute("src") !== next) img.src = next;
    });
  }, 1350);
}

if (typeof window !== "undefined") {
  window.togglePosterCarouselMotion = (ev) => {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    posterMotionOn = !posterMotionOn;
    document.querySelectorAll(".gwp-hero-motion-btn").forEach(btn => {
      btn.textContent = posterMotionOn ? "⏸" : "▶";
      btn.title = posterMotionOn ? "Pausar movimento" : "Ativar movimento";
    });
    const cardioCard = buildCardioCardElement(appState.currentDay);
    if (cardioCard) listEl.appendChild(cardioCard);
    syncPosterMotionTimer();
  };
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

function escapeHtmlAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildObservationCardHtml(exId) {
  const note = getExerciseNote(appState.currentWeek, appState.currentDay, exId);
  const hasContent = Boolean((note.altVar && note.altVar.trim()) || (note.desc && note.desc.trim()));
  const badgeId = `obsSaved_${exId}`;
  return `
    <div class="gwp-obs-card ${hasContent ? 'has-note' : ''}">
      <div class="gwp-obs-card-head">
        <span class="gwp-obs-card-title">📝 Observação</span>
        <span class="gwp-obs-saved-pill" id="${badgeId}">${hasContent ? '✓ Salvo' : 'Opcional'}</span>
      </div>
      <div class="gwp-obs-fields">
        <input type="text" class="gwp-obs-input"
          placeholder="Outra variação que fez no dia (ex: Tríceps Francês, máquina diferente...)"
          value="${escapeHtmlAttr(note.altVar)}"
          oninput="saveExerciseNoteField('${exId}', 'altVar', this.value)" />
        <textarea class="gwp-obs-textarea" rows="2"
          placeholder="Descreva como foi o exercício (carga, execução, pump, desconforto...)"
          oninput="saveExerciseNoteField('${exId}', 'desc', this.value)">${escapeHtmlAttr(note.desc)}</textarea>
      </div>
    </div>
  `;
}

if (typeof window !== "undefined") {
  window.saveExerciseNoteField = (exId, field, value) => {
    if (!appState.exerciseNotes || typeof appState.exerciseNotes !== "object") {
      appState.exerciseNotes = {};
    }
    const k = getExNoteKey(appState.currentWeek, appState.currentDay, exId);
    const cur = appState.exerciseNotes[k] || { altVar: "", desc: "" };
    cur[field] = String(value || "");
    cur.updatedAt = new Date().toISOString();
    appState.exerciseNotes[k] = cur;
    saveState(true);
    const badge = document.getElementById(`obsSaved_${exId}`);
    if (badge) {
      const filled = Boolean(cur.altVar.trim() || cur.desc.trim());
      badge.textContent = filled ? "✓ Salvo" : "Opcional";
    }
  };
}


const CARDIO_MACHINES = [
  { id: "bike_horizontal", label: "Bicicleta Horizontal (Reclinada)" },
  { id: "bike_vertical", label: "Bicicleta Vertical (Ergo)" },
  { id: "eliptico", label: "Elíptico (Transport)" },
  { id: "esteira_inclinada", label: "Esteira (Caminhada Inclinada)" },
  { id: "esteira_corrida", label: "Esteira (Corrida)" },
  { id: "remo", label: "Remo (Ergômetro)" },
  { id: "escada", label: "Escada (StairMaster)" }
];

const CARDIO_DAY_PRESETS = {
  seg: {
    badge: "SEG • SUP A",
    targetMin: 20,
    targetLabel: "20–25 min • Zona 2",
    defaultMachine: "eliptico",
    defaultZone: "z2",
    recommended: "Elíptico ou Bicicleta Vertical",
    tip: "Pós-superior: mantenha ritmo constante em Zona 2 (esforço 5–6/10) para ganhar fôlego sem pesar as pernas."
  },
  ter: {
    badge: "TER • INF A",
    targetMin: 15,
    targetLabel: "15 min • Recuperação",
    defaultMachine: "bike_horizontal",
    defaultZone: "z1",
    recommended: "Bicicleta Horizontal (Reclinada)",
    tip: "Pós-treino de pernas: giro leve na bicicleta horizontal com encosto para ativar circulação e poupar joelhos e lombar."
  },
  qui: {
    badge: "QUI • PRÉ-JOGO 22h",
    targetMin: 10,
    targetLabel: "10–15 min • Muito Leve",
    defaultMachine: "bike_horizontal",
    defaultZone: "z1",
    recommended: "Bicicleta Horizontal (Reclinada)",
    tip: "Dia de society às 22h: o jogo já conta como cardio intenso. Faça só 10–15 min bem leves se quiser soltar a musculatura."
  },
  sex: {
    badge: "SEX • INF B",
    targetMin: 15,
    targetLabel: "15 min • Pós-Jogo",
    defaultMachine: "bike_horizontal",
    defaultZone: "z1",
    recommended: "Bicicleta Horizontal (Reclinada)",
    tip: "Pós-jogo de quinta e treino de pernas: carga leve na horizontal para acelerar a recuperação das pernas."
  }
};

function getCardioKey(week, day) {
  return `w${week}_${day}`;
}

function getCardioEntry(week, day) {
  const preset = CARDIO_DAY_PRESETS[day] || CARDIO_DAY_PRESETS.seg;
  const raw = (appState.cardioLogs && appState.cardioLogs[getCardioKey(week, day)]) || null;
  if (!raw) {
    return {
      done: false,
      machine: preset.defaultMachine,
      minutes: "",
      zone: preset.defaultZone,
      stress: "",
      notes: ""
    };
  }
  return {
    done: Boolean(raw.done),
    machine: raw.machine || preset.defaultMachine,
    minutes: raw.minutes !== undefined && raw.minutes !== null ? String(raw.minutes) : "",
    zone: raw.zone || preset.defaultZone,
    stress: raw.stress !== undefined && raw.stress !== null ? String(raw.stress) : "",
    notes: raw.notes || ""
  };
}

function getPreviousCardioSummary(day) {
  if (!appState.cardioLogs || typeof appState.cardioLogs !== "object") return "";
  const curW = Number(appState.currentWeek) || 1;
  let bestW = -1;
  let bestObj = null;
  Object.keys(appState.cardioLogs).forEach(k => {
    const m = k.match(/^w(\d+)_([a-z]+)$/);
    if (!m) return;
    const w = Number(m[1]);
    const d = m[2];
    const obj = appState.cardioLogs[k];
    if (d === day && w < curW && w > bestW && obj && (obj.done || obj.minutes || obj.stress)) {
      bestW = w;
      bestObj = obj;
    }
  });
  if (!bestObj) return "";
  const mach = CARDIO_MACHINES.find(x => x.id === bestObj.machine);
  const parts = [mach ? mach.label : "Cardio"];
  if (bestObj.minutes) parts.push(`${bestObj.minutes} min`);
  if (bestObj.stress) parts.push(`Estresse ${bestObj.stress}/10`);
  return `📌 Último registro (S${bestW}): <strong>${parts.join(" • ")}</strong>`;
}

function buildCardioCardElement(day) {
  const preset = CARDIO_DAY_PRESETS[day];
  if (!preset) return null;
  const entry = getCardioEntry(appState.currentWeek, day);
  const hasFilled = Boolean(entry.done || entry.minutes || entry.stress || entry.notes.trim());
  const prevStr = getPreviousCardioSummary(day);

  const machineOptsHtml = CARDIO_MACHINES.map(m =>
    `<option value="${m.id}" ${entry.machine === m.id ? "selected" : ""}>${m.label}</option>`
  ).join("");

  const stressBtnsHtml = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => {
    const active = Number(entry.stress) === n;
    const tone = n <= 4 ? "low" : (n <= 7 ? "mid" : "high");
    return `<button type="button" class="gwp-stress-btn tone-${tone} ${active ? "active" : ""}" onclick="setCardioStress(${n})">${n}</button>`;
  }).join("");

  const card = document.createElement("div");
  card.id = "gwpCardioCard";
  card.className = "ex-card gwp-card gwp-cardio-card" + (entry.done ? " gwp-card-done" : "");
  card.innerHTML = `
    <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${entry.done ? 100 : (hasFilled ? 50 : 0)}%;"></div></div>
    <div class="gwp-card-body">
      <div class="gwp-cardio-head">
        <div>
          <div class="gwp-badges-row" style="margin-bottom:6px;">
            <span class="ex-tag gwp-cardio-tag">🏃 CARDIO PÓS-TREINO</span>
            <span class="gwp-meta-chip">${preset.badge}</span>
            <span class="gwp-meta-chip">🎯 ${preset.targetLabel}</span>
          </div>
          <div class="ex-title" style="font-size:1rem;">Registro de Cardio do Dia</div>
        </div>
        <button type="button" id="cardioDoneBtn" class="gwp-cardio-done-btn ${entry.done ? "done" : ""}" onclick="toggleCardioDone()">
          ${entry.done ? "✓ Feito" : "Marcar Feito"}
        </button>
      </div>

      <div class="ex-obs gwp-obs" style="margin-top:8px;">
        <strong>Recomendado hoje:</strong> ${preset.recommended}. ${preset.tip}
      </div>

      ${prevStr ? `<div class="ex-prev-history">${prevStr}</div>` : ""}

      <div class="gwp-cardio-grid">
        <label class="gwp-cardio-field gwp-cardio-field-full">
          <span>Aparelho utilizado</span>
          <select class="gwp-obs-input" onchange="saveCardioField('machine', this.value)">
            ${machineOptsHtml}
          </select>
        </label>

        <label class="gwp-cardio-field">
          <span>Tempo (min)</span>
          <input type="number" inputmode="numeric" min="0" max="180" class="gwp-obs-input"
            placeholder="Ex: ${preset.targetMin}"
            value="${escapeHtmlAttr(entry.minutes)}"
            oninput="saveCardioField('minutes', this.value)" />
        </label>

        <label class="gwp-cardio-field">
          <span>Intensidade</span>
          <select class="gwp-obs-input" onchange="saveCardioField('zone', this.value)">
            <option value="z1" ${entry.zone === "z1" ? "selected" : ""}>Leve (Recuperação • Z1)</option>
            <option value="z2" ${entry.zone === "z2" ? "selected" : ""}>Moderado (Base • Z2)</option>
            <option value="z3" ${entry.zone === "z3" ? "selected" : ""}>Forte (Tiros • Z3/Z4)</option>
          </select>
        </label>
      </div>

      <div class="gwp-cardio-stress-wrap">
        <div class="gwp-obs-card-head" style="margin-bottom:6px;">
          <span class="gwp-obs-card-title">⚡ Estresse / Cansaço nas pernas (1 a 10)</span>
          <span class="gwp-obs-saved-pill" id="cardioSavedBadge">${entry.done ? "✓ Concluído" : (hasFilled ? "✓ Salvo" : "Opcional")}</span>
        </div>
        <div class="gwp-stress-row" id="cardioStressRow">${stressBtnsHtml}</div>
      </div>

      <div class="gwp-cardio-field" style="margin-top:8px;">
        <span>Observação do cardio</span>
        <textarea class="gwp-obs-textarea" rows="2"
          placeholder="Ex: inclinação 7% a 5 km/h, pernas soltas, fôlego bom..."
          oninput="saveCardioField('notes', this.value)">${escapeHtmlAttr(entry.notes)}</textarea>
      </div>
    </div>
  `;
  return card;
}

if (typeof window !== "undefined") {
  window.saveCardioField = (field, value) => {
    if (!appState.cardioLogs || typeof appState.cardioLogs !== "object") {
      appState.cardioLogs = {};
    }
    const day = appState.currentDay;
    const k = getCardioKey(appState.currentWeek, day);
    const cur = getCardioEntry(appState.currentWeek, day);
    cur[field] = String(value || "");
    cur.updatedAt = new Date().toISOString();
    appState.cardioLogs[k] = cur;
    saveState(true);
    const badge = document.getElementById("cardioSavedBadge");
    if (badge) {
      const filled = Boolean(cur.done || cur.minutes || cur.stress || cur.notes.trim());
      badge.textContent = cur.done ? "✓ Concluído" : (filled ? "✓ Salvo" : "Opcional");
    }
  };

  window.setCardioStress = (val) => {
    if (!appState.cardioLogs || typeof appState.cardioLogs !== "object") {
      appState.cardioLogs = {};
    }
    const day = appState.currentDay;
    const k = getCardioKey(appState.currentWeek, day);
    const cur = getCardioEntry(appState.currentWeek, day);
    cur.stress = Number(cur.stress) === val ? "" : String(val);
    cur.updatedAt = new Date().toISOString();
    appState.cardioLogs[k] = cur;
    saveState(true);
    const row = document.getElementById("cardioStressRow");
    if (row) {
      row.querySelectorAll(".gwp-stress-btn").forEach((btn, idx) => {
        btn.classList.toggle("active", Number(cur.stress) === idx + 1);
      });
    }
    const badge = document.getElementById("cardioSavedBadge");
    if (badge) {
      const filled = Boolean(cur.done || cur.minutes || cur.stress || cur.notes.trim());
      badge.textContent = cur.done ? "✓ Concluído" : (filled ? "✓ Salvo" : "Opcional");
    }
  };

  window.toggleCardioDone = () => {
    if (!appState.cardioLogs || typeof appState.cardioLogs !== "object") {
      appState.cardioLogs = {};
    }
    const day = appState.currentDay;
    const preset = CARDIO_DAY_PRESETS[day] || CARDIO_DAY_PRESETS.seg;
    const k = getCardioKey(appState.currentWeek, day);
    const cur = getCardioEntry(appState.currentWeek, day);
    cur.done = !cur.done;
    if (cur.done && !cur.minutes) {
      cur.minutes = String(preset.targetMin);
    }
    cur.updatedAt = new Date().toISOString();
    appState.cardioLogs[k] = cur;
    saveState(true);
    renderAll();
  };
}

export function renderAll() {
  const hWeek = document.getElementById("headerWeekBadge");
  if (hWeek) hWeek.textContent = "S" + appState.currentWeek;

  const lBtn = document.getElementById("lombarBtn");
  if (lBtn) {
    lBtn.textContent = appState.lombarSafe ? "🛡️ Lombar Safe: ON" : "⚡ Lombar Safe: OFF";
    lBtn.classList.toggle("off", !appState.lombarSafe);
  }

  ["seg", "ter", "qui", "sex"].forEach(d => {
    const pill = document.getElementById("dayPill-" + d);
    const dSess = ensureSessionObj(appState.currentWeek, d);
    if (pill) {
      pill.classList.toggle("active", d === appState.currentDay);
      pill.classList.toggle("finished-day", !!dSess.finished);
    }
    const badgeEl = document.getElementById("dayBadge-" + d);
    if (badgeEl) badgeEl.innerHTML = dSess.finished ? `<span class="day-done-badge">✅ Finalizado</span>` : "";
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

  const readiness = computeReadinessProfile(appState.currentWeek, appState.currentDay);
  if (readiness.forceLombarSafe && !appState.lombarSafe) {
    appState.lombarSafe = true;
  }
  const rBanner = document.getElementById("workoutReadinessBanner");
  if (rBanner) {
    if (readiness.hasRecord) {
      rBanner.className = "readiness-banner" + (readiness.level === "yellow" ? " yellow" : (readiness.level === "red" ? " red" : ""));
      rBanner.innerHTML = `<div class="readiness-title">${readiness.label}</div><div>${readiness.reasons.join(" • ")}</div>`;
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
    let exVisualIndex = 0;

    allDayEx.forEach(ex => {
      const opts = getOptionsForEx(ex);
      const isMobility = ex.id.endsWith("_mob");

      if (isMobility) {
        const mobSetsCount = 3;
        let completedExercisesCount = 0;

        const mobPhotoTasks = [];
        const mobItemsHtml = opts.map((o, mIdx) => {
          let doneSetsForThisMob = 0;
          let setBtnsHtml = "";
          for (let s = 1; s <= mobSetsCount; s++) {
            const entry = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, ex.id, o.id, s)] || { done: false };
            if (entry.done) doneSetsForThisMob++;
            setBtnsHtml += `
              <button type="button" class="done-btn ${entry.done ? 'completed' : ''}"
                onclick="toggleMobilitySet('${ex.id}', '${o.id}', ${s}, ${ex.rest})">
                ${entry.done ? '✓ Série ' + s : 'Série ' + s}
              </button>
            `;
          }
          const isItemComplete = doneSetsForThisMob === mobSetsCount;
          if (isItemComplete) completedExercisesCount++;
          const mobImgId = `gwpMobImg_${ex.id}_${o.id}`;
          mobPhotoTasks.push({ imgId: mobImgId, optId: o.id, label: o.label });

          return `
            <div class="mob-item-box gwp-mob-card ${isItemComplete ? 'mob-done' : ''}">
              <div class="gwp-hero-box gwp-mob-hero ${isItemComplete ? 'is-done' : ''}" onclick="openMuscleModalForEx('${ex.id}', 'howto', '${o.id}')" role="button" tabindex="0" title="Toque para ver passo a passo, 2D e 3D">
                <img id="${mobImgId}" class="gwp-poster-img gwp-hero-img" alt="${o.label}" loading="lazy" />
                <div class="gwp-hero-grad"></div>
                <div class="gwp-hero-top">
                  <span class="gwp-poster-idx">MOBILIDADE ${mIdx + 1}</span>
                  <div class="gwp-hero-top-right">
                    <span class="gwp-count-pill ${isItemComplete ? 'done' : ''}">${isItemComplete ? '✓ ' : ''}${doneSetsForThisMob}/${mobSetsCount}</span>
                    <button type="button" class="gwp-hero-motion-btn" onclick="togglePosterCarouselMotion(event)" title="${posterMotionOn ? 'Pausar movimento' : 'Ativar movimento'}">${posterMotionOn ? '⏸' : '▶'}</button>
                  </div>
                </div>
                <div class="gwp-poster-play">${isItemComplete ? '✓' : '▶'}</div>
                <div class="gwp-hero-bottom">
                  <div class="gwp-mob-hero-title">${o.label}</div>
                </div>
              </div>
              <div class="gwp-mob-body">
                <div class="gwp-mob-subrow">
                  <div class="mob-item-status">${isItemComplete ? '✅ Concluída (' + mobSetsCount + '/' + mobSetsCount + ')' : 'Alvo: ' + ex.reps + ' reps'}</div>
                  <a class="yt-btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(o.yt)}" target="_blank" rel="noopener">▶ Vídeo</a>
                </div>
                <div class="mob-sets-row">${setBtnsHtml}</div>
              </div>
            </div>
          `;
        }).join("");

        const allMobDone = completedExercisesCount === opts.length;
        const mobPct = opts.length > 0 ? Math.round((completedExercisesCount / opts.length) * 100) : 0;
        const card = document.createElement("div");
        card.className = "ex-card gwp-card" + (allMobDone ? " gwp-card-done" : "");
        card.innerHTML = `
          <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${mobPct}%;"></div></div>
          <div class="gwp-card-body">
            <div class="ex-header gwp-header" style="margin-bottom:8px;">
              <div class="gwp-header-main">
                <div class="gwp-badges-row">
                  <span class="ex-tag">${ex.cat}</span>
                  <button type="button" class="ex-muscle-badge" onclick="openMuscleModalForEx('${ex.id}', 'anatomy')" title="Ver anatomia e animação">💪 ${ex.muscleGroup}</button>
                </div>
                <div class="ex-title">Sequência de Mobilidade (${completedExercisesCount}/${opts.length} concluídas)</div>
              </div>
              <button type="button" class="rest-trigger-btn gwp-rest-btn" id="exTimerBtn-${ex.id}" data-default-label="⏱️ ${ex.rest}s" onclick="toggleInlineTimer('exTimerBtn-${ex.id}', ${ex.rest})">⏱️ ${ex.rest}s</button>
            </div>
            <div class="ex-obs gwp-obs">${ex.obs}</div>
            ${buildObservationCardHtml(ex.id)}
            <div class="gwp-mob-list">${mobItemsHtml}</div>
          </div>
        `;
        listEl.appendChild(card);

        mobPhotoTasks.forEach(t => {
          fetchPosterPhotoUrls(t.optId, t.label).then(urls => {
            const imgEl = document.getElementById(t.imgId);
            if (!imgEl || !urls || !urls.length) return;
            imgEl.src = urls[0];
            imgEl.dataset.url0 = urls[0];
            if (urls[1]) {
              imgEl.dataset.url1 = urls[1];
              const pre = new Image();
              pre.src = urls[1];
            }
            imgEl.classList.add("loaded");
          }).catch(() => {});
        });
        return;
      }

      const { activeOpt, effectiveSets, effectiveRir, adaptTags } = getEffectiveExerciseConfig(ex, appState.currentWeek, appState.currentDay, readiness);

      const optionsHtml = opts.map(o => `
        <div class="equip-row">
          <button type="button" class="equip-chip ${o.id === activeOpt.id ? 'selected' : ''}" onclick="selectEquipment('${ex.id}', '${o.id}')">
            <span class="equip-radio"></span>
            <span>${o.label}</span>
          </button>
          <div style="display:flex; gap:5px; align-items:center;"><button type="button" class="ex-howto-badge" style="margin-left:0; padding:6px 8px;" onclick="openMuscleModalForEx('${ex.id}', 'howto', '${o.id}')" title="Ver imagem e como fazer">🖼️</button><a class="yt-btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(o.yt)}" target="_blank" rel="noopener">▶ Vídeo</a></div>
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
          ? `<small>${entry.weight || 0} kg × ${entry.reps || 0}</small>`
          : `<small>${ex.reps} reps</small>`;

        setsHtml += `
          <button type="button" class="ex-set-btn ${entry.done ? 'completed' : ''} ${isNextSet ? 'next-set' : ''}"
            onclick="openSetModal('${ex.id}', '${activeOpt.id}', ${s})">
            <span class="gwp-set-top">${entry.done ? '✓' : s}</span>
            <span class="gwp-set-lbl">Série ${s}</span>
            ${subText}
          </button>
        `;
      }

      const pctDone = effectiveSets > 0 ? Math.round((doneSetsCount / effectiveSets) * 100) : 0;
      const isExComplete = doneSetsCount === effectiveSets && effectiveSets > 0;
      const prevHistStr = getPreviousExerciseHistory(ex, appState.currentDay, activeOpt);
      const prevHistHtml = prevHistStr ? `<div class="ex-prev-history">${prevHistStr}</div>` : "";
      const card = document.createElement("div");
      card.className = "ex-card gwp-card" + (isExComplete ? " gwp-card-done" : "");
      exVisualIndex++;
      const heroImgId = `gwpHeroImg_${ex.id}`;
      card.innerHTML = `
        <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${pctDone}%;"></div></div>
        <div class="gwp-hero-box ${isExComplete ? 'is-done' : ''}" onclick="openMuscleModalForEx('${ex.id}', 'howto', '${activeOpt.id}')" role="button" tabindex="0" title="Toque para ver foto grande, 3D e passo a passo">
          <img id="${heroImgId}" class="gwp-poster-img gwp-hero-img" alt="${activeOpt.label}" loading="lazy" />
          <div class="gwp-hero-grad"></div>
          <div class="gwp-hero-top">
            <div class="gwp-hero-top-left">
              <span class="gwp-poster-idx">EXERCÍCIO ${exVisualIndex}</span>
              <div class="gwp-badges-row" style="margin-bottom:0;">
                <span class="ex-tag">${ex.cat}</span>
                <button type="button" class="ex-muscle-badge" onclick="event.stopPropagation(); openMuscleModalForEx('${ex.id}', 'anatomy')" title="Ver anatomia e animação">💪 ${ex.muscleGroup}</button>
                ${adaptTags.length ? `<span class="adapted-badge">${adaptTags.join(' • ')}</span>` : ''}
              </div>
            </div>
            <div class="gwp-hero-top-right">
              <span class="gwp-count-pill ${isExComplete ? 'done' : ''}">${isExComplete ? '✓ ' : ''}${doneSetsCount}/${effectiveSets}</span>
              <button type="button" class="gwp-hero-motion-btn" onclick="togglePosterCarouselMotion(event)" title="${posterMotionOn ? 'Pausar movimento' : 'Ativar movimento'}">${posterMotionOn ? '⏸' : '▶'}</button>
            </div>
          </div>
          <div class="gwp-poster-play">${isExComplete ? '✓' : '▶'}</div>
          <div class="gwp-hero-bottom">
            <div class="gwp-hero-title">${activeOpt.label}</div>
          </div>
        </div>
        <div class="gwp-card-body">
        <div class="ex-meta gwp-meta-bar">
          <div class="gwp-meta-chips">
            <span class="gwp-meta-chip">🎯 ${ex.reps}</span>
            <span class="gwp-meta-chip">🔥 RIR ${effectiveRir}</span>
          </div>
          <button type="button" class="rest-trigger-btn gwp-rest-btn" id="exTimerBtn-${ex.id}" data-default-label="⏱️ ${ex.rest}s" onclick="toggleInlineTimer('exTimerBtn-${ex.id}', ${ex.rest})">⏱️ ${ex.rest}s</button>
        </div>
        ${prevHistHtml}
        <div class="ex-sets-grid gwp-sets-grid">${setsHtml}</div>
        <div class="ex-obs gwp-obs">${getVariationObs(activeOpt, ex)}</div>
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
        ` : ''}
        </div>
      `;
      listEl.appendChild(card);

      fetchPosterPhotoUrls(activeOpt.id, activeOpt.label).then(urls => {
        const imgEl = document.getElementById(heroImgId);
        if (!imgEl || !urls || !urls.length) return;
        imgEl.src = urls[0];
        imgEl.dataset.url0 = urls[0];
        if (urls[1]) {
          imgEl.dataset.url1 = urls[1];
          const pre = new Image();
          pre.src = urls[1];
        }
        imgEl.classList.add("loaded");
      }).catch(() => {});
    });
    syncPosterMotionTimer();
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
  const hTotal = (Number(f.hooperSleep)||0) + (Number(f.hooperFatigue)||0) + (Number(f.hooperStress)||0) + (Number(f.hooperDoms)||0);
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
  if (fWeight) fWeight.value = f.weight !== undefined ? f.weight : 86;

  updateDiagnosticBanner();
  renderFatigueHistory();
  updateAlarmOptionButtons();
  refreshActiveTimerUIIfRunning();
}


export function openSetModal(exId, optId, setNum) {
  const dayObj = WORKOUT_DB[appState.currentDay];
  const ex = getDayExercises(appState.currentDay).find(e => e.id === exId);
  if (!ex) return;
  const opt = getOptionsForEx(ex).find(o => o.id === optId) || getActiveOption(ex);
  const k = getLogKey(appState.currentWeek, appState.currentDay, exId, opt.id, setNum);
  const entry = appState.logs[k] || { weight: "", reps: "", done: false };

  // Busca referência de peso da série anterior no mesmo dia ou da semana anterior
  let suggestedWeight = entry.weight;
  if (suggestedWeight === "" && setNum > 1) {
    const prevSet = appState.logs[getLogKey(appState.currentWeek, appState.currentDay, exId, opt.id, setNum - 1)];
    if (prevSet && prevSet.weight !== "") suggestedWeight = prevSet.weight;
  }
  let prevWeekEntry = null;
  let prevWeekNum = null;
  const priorWeeks = getAllKnownWeeks().filter(w => w < appState.currentWeek).sort((a, b) => b - a);
  for (let i = 0; i < priorWeeks.length; i++) {
    const cand = appState.logs[getLogKey(priorWeeks[i], appState.currentDay, exId, opt.id, setNum)];
    if (cand && cand.done && (cand.weight || cand.reps)) {
      prevWeekEntry = cand;
      prevWeekNum = priorWeeks[i];
      break;
    }
  }

  const effCfg = getEffectiveExerciseConfig(ex, appState.currentWeek, appState.currentDay);
  activeSetModalCtx = { exId, optId: opt.id, setNum, restSec: ex.rest || 60, totalSets: effCfg.effectiveSets, label: opt.label, sheetName: ex.sheetName, rir: effCfg.effectiveRir, targetReps: ex.reps };

  document.getElementById("setModalTitle").textContent = `Série #${setNum} de ${effCfg.effectiveSets}`;
  document.getElementById("setModalSub").textContent = opt.label;
  document.getElementById("modalWeightInput").value = suggestedWeight !== undefined ? suggestedWeight : "";
  const repsEl = document.getElementById("modalRepsInput");
  repsEl.value = (entry.reps && !String(entry.reps).includes("-")) ? entry.reps : "";
  repsEl.placeholder = `Alvo: ${ex.reps}`;
  document.getElementById("modalSaveStartBtn").textContent = `✓ Salvar & Iniciar Cronômetro (${ex.rest || 60}s)`;

  const refBox = document.getElementById("setModalPrevRef");
  if (prevWeekEntry && (prevWeekEntry.weight || prevWeekEntry.reps)) {
    refBox.textContent = `📌 Última vez nesta variação (S${prevWeekNum}): ${prevWeekEntry.weight || 0}kg × ${prevWeekEntry.reps || 0}`;
    refBox.classList.remove("hidden");
  } else {
    refBox.classList.add("hidden");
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
    done: true
  };

  // Copia peso da Série 1 para próximas séries ainda vazias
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

  saveState(true);
  closeSetModal();
  renderAll();
  startInlineTimer('exTimerBtn-' + ctx.exId, ctx.restSec);
  scheduleBackgroundBackup();
}


export function unmarkSetFromModal() {
  if (!activeSetModalCtx) return;
  const ctx = activeSetModalCtx;
  const k = getLogKey(appState.currentWeek, appState.currentDay, ctx.exId, ctx.optId, ctx.setNum);
  if (appState.logs[k]) appState.logs[k].done = false;
  saveState(true);
  closeSetModal();
  renderAll();
}


export function toggleMobilitySet(exId, optId, setNum, restSec) {
  ensureSessionStartedOnAction();
  const k = getLogKey(appState.currentWeek, appState.currentDay, exId, optId, setNum);
  const dayObj = WORKOUT_DB[appState.currentDay];
  const ex = getDayExercises(appState.currentDay).find(e => e.id === exId);
  const opt = getOptionsForEx(ex).find(o => o.id === optId) || getOptionsForEx(ex)[0];

  if (!appState.logs[k]) {
    appState.logs[k] = { week: appState.currentWeek, day: dayObj.name, exercise: opt.label, equipment: opt.label, set: setNum, weight: "0", reps: ex.reps, rir: "-", done: false };
  }
  appState.logs[k].done = !appState.logs[k].done;
  saveState(true);
  renderAll();
  scheduleBackgroundBackup();

  if (appState.logs[k].done) {
    let doneCount = 0;
    for (let s = 1; s <= 3; s++) {
      if (appState.logs[getLogKey(appState.currentWeek, appState.currentDay, exId, optId, s)]?.done) doneCount++;
    }
    if (doneCount === 3) {
      showToast(`✅ Mobilidade concluída: ${opt.label}`);
    }
    startInlineTimer('exTimerBtn-' + exId, restSec || 30);
  }
}