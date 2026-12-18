// Modal de anatomia 3D/SVG, animação biomecânica e guia 'Como Fazer'
import { WORKOUT_DB } from "../data/treinos.js";
import { GAME_WARMUP_DB } from "../data/aquecimento.js";
import { BIOMECH_PROFILES, WARMUP_BIOMECH } from "../data/anatomia-dados.js";
import { getEquipIllustType, buildEquipmentSvg, getHowToSteps } from "../data/equipamentos.js";
import { appState, getDayExercises, getOptionsForEx, getActiveOption } from "../state.js";
import { selectEquipment } from "./treino.js";
import { mountMuscle3D, unmountMuscle3D, setMuscle3DView } from "./anatomia3d.js";

let howToVisualMode = "photo"; // "photo" (real), "3d" (anatomia 3D), "2d" (desenho SVG)
let userPinnedVisualMode = false;
let lastHowToOpts = null;
let photoToggleTimer = null;
let photoActiveIdx = 0;
let photoCurrentUrls = [];
let photoAutoPlay = true;

const PHOTO_DB_URLS = [
  "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/dist/exercises.json",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
];
const PHOTO_IMG_BASE = "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/";

let _photoDbPromise = null;
function loadExercisePhotoDb() {
  if (_photoDbPromise) return _photoDbPromise;
  _photoDbPromise = (async () => {
    for (const url of PHOTO_DB_URLS) {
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
  return _photoDbPromise;
}

const EQUIP_PHOTO_QUERIES = {
  // SEG - Sup A
  rolo: "Upper Back-SMR",
  rot4: "Cat Stretch",
  disloc: "Shoulder Stretch",
  sup_inc_halt: "Incline Dumbbell Press",
  sup_halt: "Dumbbell Bench Press",
  sup_bar: "Barbell Bench Press - Medium Grip",
  sup_maq: "Machine Bench Press",
  sup_hoist: "Leverage Chest Press",
  rem_cav_apoio: "Lying T-Bar Row",
  rem_banco45: "Dumbbell Incline Row",
  rem_maq_art: "Leverage Iso Row",
  rem_curv_bar: "Bent Over Barbell Row",
  rem_cav_livre: "T-Bar Row with Handle",
  des_halt: "Seated Dumbbell Press",
  des_maq: "Leverage Shoulder Press",
  des_barra: "Seated Barbell Military Press",
  pux_pron: "Wide-Grip Lat Pulldown",
  pux_neut: "Close-Grip Front Lat Pulldown",
  ele_halt_sent: "Seated Side Lateral Raise",
  ele_polia: "Cable Seated Lateral Raise",
  ele_maq_pan: "Side Lateral Raise",
  ele_halt_pe: "Side Lateral Raise",
  tri_testa_halt: "Lying Dumbbell Tricep Extension",
  tri_testa_polia: "Cable Lying Triceps Extension",
  tri_testa_w: "EZ-Bar Skullcrusher",
  bic_halt_sent: "Alternate Incline Dumbbell Curl",
  bic_mart_sent: "Hammer Curls",
  bic_polia: "Cable Hammer Curls - Rope Attachment",
  bic_bar_w: "EZ-Bar Curl",

  // TER - Inf A
  mob_torn: "Seated Calf Stretch",
  mob_9090: "Groin and Back Stretch",
  mob_band: "Side Lying Hip Raise",
  aga_hack: "Hack Squat",
  aga_pend: "Hack Squat",
  aga_belt: "Barbell Squat",
  aga_livre: "Barbell Full Squat",
  pos_hip_maq: "Barbell Hip Thrust",
  pos_hip_bar: "Barbell Hip Thrust",
  pos_hip_smith: "Barbell Hip Thrust",
  pos_rdl_bar: "Romanian Deadlift",
  pos_rdl_halt: "Romanian Deadlift With Dumbbells",
  leg_45: "Leg Press",
  leg_horiz: "Leg Press",
  leg_art: "Leg Press",
  fle_mesa: "Lying Leg Curls",
  fle_unilat: "Standing Leg Curl",
  pan_leg45: "Calf Press On The Leg Press Machine",
  pan_leg_h: "Calf Press On The Leg Press Machine",
  pan_sent: "Seated Calf Raise",
  pan_pe_maq: "Standing Calf Raises",
  pan_smith: "Smith Machine Calf Raise",
  cor_birddog: "Superman",
  cor_sideplank: "Side Bridge",
  cor_deadbug: "Dead Bug",
  cor_roda: "Ab Roller",
  cor_prancha: "Plank",

  // QUI - Sup B + Jogo
  qui_psoas: "Kneeling Hip Flexor",
  qui_cossack: "Side Lunge",
  qui_escap: "Band Pull Apart",
  qui_sup_halt: "Incline Dumbbell Press",
  qui_sup_maq: "Leverage Incline Chest Press",
  qui_sup_smith: "Smith Machine Incline Bench Press",
  qui_bar_livre: "Pullups",
  qui_bar_grav: "Band Assisted Pull-Up",
  qui_pux_art: "Full Range-Of-Motion Lat Pulldown",
  qui_rem_serr: "One-Arm Dumbbell Row",
  qui_rem_maq_uni: "Leverage Iso Row",
  qui_rem_baixa: "Seated Cable Rows",
  qui_cru_maq: "Reverse Machine Flyes",
  qui_cru_pol: "Cable Rear Delt Fly",
  qui_facepull: "Face Pull",
  qui_ele_pol: "One-Arm Side Laterals",
  qui_ele_maq: "Seated Side Lateral Raise",
  qui_ele_halt: "Seated Side Lateral Raise",
  qui_bic_inc: "Incline Dumbbell Curl",
  qui_bic_scott_m: "Machine Preacher Curls",
  qui_bic_scott_w: "Preacher Curl",
  qui_tri_corda: "Triceps Pushdown - Rope Attachment",
  qui_tri_barra_v: "Triceps Pushdown - V-Bar Attachment",

  // SEX - Inf B
  sex_lib_mio: "Quadriceps-SMR",
  sex_cat_cow: "Cat Stretch",
  sex_wgs: "World's Greatest Stretch",
  sex_leg_uni_45: "Single Leg Press",
  sex_leg_uni_h: "Single Leg Press",
  sex_bulg_apoio: "Single Leg Split Squat",
  sex_bulg_halt: "Dumbbell Lunges",
  sex_bulg_smith: "Smith Single-Leg Split Squat",
  sex_ext_bilat: "Leg Extensions",
  sex_ext_iso: "Leg Extensions",
  sex_ext_uni: "Single-Leg Leg Extension",
  sex_fle_cad: "Seated Leg Curl",
  sex_fle_cad_uni: "Seated Leg Curl",
  sex_fle_mesa: "Lying Leg Curls",
  sex_cad_adu: "Thigh Adductor",
  sex_cad_abd: "Thigh Abductor",
  sex_copen: "Side Bridge",
  sex_pan_sent: "Seated Calf Raise",
  sex_pan_leg: "Calf Press On The Leg Press Machine",
  sex_pal_pe: "Pallof Press",
  sex_pal_ajo: "Pallof Press With Rotation"
};

const ILLUST_FALLBACK_QUERY = {
  bench_incline: "Incline Dumbbell Press",
  bench_flat: "Dumbbell Bench Press",
  machine_press: "Machine Bench Press",
  row_machine: "Leverage Iso Row",
  row_free: "Bent Over Barbell Row",
  shoulder_press: "Seated Dumbbell Press",
  lat_pulldown: "Wide-Grip Lat Pulldown",
  pullup: "Pullups",
  lateral_raise: "Side Lateral Raise",
  triceps_skull: "Lying Dumbbell Tricep Extension",
  triceps_pushdown: "Triceps Pushdown - Rope Attachment",
  biceps_curl: "Dumbbell Bicep Curl",
  preacher_curl: "Preacher Curl",
  rear_delt: "Reverse Machine Flyes",
  hack_squat: "Hack Squat",
  barbell_squat: "Barbell Full Squat",
  hip_thrust: "Barbell Hip Thrust",
  rdl: "Romanian Deadlift With Dumbbells",
  leg_press: "Leg Press",
  leg_extension: "Leg Extensions",
  leg_curl: "Seated Leg Curl",
  adductor: "Thigh Adductor",
  calf_raise: "Seated Calf Raise",
  bulgarian: "Single Leg Split Squat",
  core_plank: "Plank",
  pallof: "Pallof Press",
  foam_roller: "Upper Back-SMR"
};

function normQuery(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function findExercisePhotoEntry(db, optId, equipLabel, illustType) {
  if (!Array.isArray(db) || !db.length) return null;
  const target = EQUIP_PHOTO_QUERIES[optId] || ILLUST_FALLBACK_QUERY[illustType] || equipLabel || "";
  const tNorm = normQuery(target);
  if (!tNorm) return null;

  // 1) Exact normalized match
  const exact = db.find(e => e.images && e.images.length && normQuery(e.name) === tNorm);
  if (exact) return exact;

  // 2) Substring match
  const sub = db.find(e => e.images && e.images.length && (normQuery(e.name).includes(tNorm) || tNorm.includes(normQuery(e.name))));
  if (sub) return sub;

  // 3) Token overlap score
  const tokens = tNorm.split(" ").filter(w => w.length > 2);
  let best = null, bestScore = 0;
  for (const e of db) {
    if (!e.images || !e.images.length) continue;
    const eNorm = normQuery(e.name);
    let score = 0;
    for (const tk of tokens) {
      if (eNorm.includes(tk)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }
  return bestScore >= 2 ? best : null;
}


export async function getExercisePhotoUrls(optId, equipLabel, illustType) {
  const db = await loadExercisePhotoDb();
  const entry = findExercisePhotoEntry(db, optId, equipLabel, illustType);
  if (!entry || !entry.images || !entry.images.length) return [];
  return entry.images.slice(0, 2).map(p => PHOTO_IMG_BASE + p);
}

function stopPhotoToggleLoop() {
  if (photoToggleTimer !== null) {
    clearInterval(photoToggleTimer);
    photoToggleTimer = null;
  }
}

function updatePhotoFrameDom() {
  const img = document.getElementById("howtoRealPhotoImg");
  const badge = document.getElementById("howtoPhotoStepBadge");
  const btn0 = document.getElementById("howtoPhotoBtn0");
  const btn1 = document.getElementById("howtoPhotoBtn1");
  const playBtn = document.getElementById("howtoPhotoPlayBtn");
  if (!img || !photoCurrentUrls.length) return;
  const idx = photoActiveIdx % photoCurrentUrls.length;
  img.src = photoCurrentUrls[idx];
  if (badge) {
    badge.textContent = idx === 0
      ? `1/${photoCurrentUrls.length} • Posição Inicial`
      : `2/${photoCurrentUrls.length} • Execução / Final`;
  }
  if (btn0) btn0.classList.toggle("active", idx === 0);
  if (btn1) btn1.classList.toggle("active", idx === 1);
  if (playBtn) playBtn.textContent = photoAutoPlay ? "⏸ Pausar" : "▶ Animar";
}

function startPhotoToggleLoop() {
  stopPhotoToggleLoop();
  if (!photoAutoPlay || photoCurrentUrls.length < 2) return;
  photoToggleTimer = setInterval(() => {
    const img = document.getElementById("howtoRealPhotoImg");
    if (!img) { stopPhotoToggleLoop(); return; }
    photoActiveIdx = (photoActiveIdx + 1) % photoCurrentUrls.length;
    updatePhotoFrameDom();
  }, 1250);
}

async function mountRealExercisePhoto(opts) {
  stopPhotoToggleLoop();
  const stage = document.getElementById("howtoPhotoStage");
  if (!stage) return;

  const db = await loadExercisePhotoDb();
  // Confirm stage is still in DOM for this modal
  if (!document.getElementById("howtoPhotoStage")) return;

  const entry = findExercisePhotoEntry(db, opts.optId, opts.equipLabel, opts.illustType);
  if (!entry || !entry.images || !entry.images.length) {
    stage.innerHTML = `
      <div style="font-size:0.72rem; color:#94a3b8; text-align:center; margin-bottom:6px;">📐 Exibindo esquema ilustrativo (foto indisponível para esta variação)</div>
      ${buildEquipmentSvg(opts.illustType, opts.equipLabel)}
    `;
    return;
  }

  photoCurrentUrls = entry.images.slice(0, 2).map(p => PHOTO_IMG_BASE + p);
  photoActiveIdx = 0;
  photoAutoPlay = true;

  // Preload second frame silently so switching is instant
  if (photoCurrentUrls[1]) {
    const pre = new Image();
    pre.src = photoCurrentUrls[1];
  }

  const hasTwo = photoCurrentUrls.length > 1;
  stage.innerHTML = `
    <div style="position:relative; width:100%; border-radius:12px; overflow:hidden; border:1px solid #334155; background:#0b1220; min-height:220px; display:flex; align-items:center; justify-content:center; cursor:pointer;" onclick="stepHowToPhoto()">
      <img id="howtoRealPhotoImg" src="${photoCurrentUrls[0]}" alt="${opts.equipLabel}" style="width:100%; max-height:270px; object-fit:contain; display:block; background:#0b1220;" onerror="fallbackHowToPhotoToSvg()" />
      <span id="howtoPhotoStepBadge" style="position:absolute; top:8px; left:8px; background:rgba(15,23,42,0.86); color:#f8fafc; border:1px solid rgba(148,163,184,0.35); border-radius:999px; padding:3px 10px; font-size:0.68rem; font-weight:800;">1/${photoCurrentUrls.length} • Posição Inicial</span>
    </div>
    ${hasTwo ? `
      <div style="display:flex; justify-content:center; gap:6px; flex-wrap:wrap; margin-top:8px;">
        <button type="button" id="howtoPhotoBtn0" class="anat-pill-btn active" onclick="setHowToPhotoFrame(0)">1️⃣ Posição Inicial</button>
        <button type="button" id="howtoPhotoBtn1" class="anat-pill-btn" onclick="setHowToPhotoFrame(1)">2️⃣ Execução</button>
        <button type="button" id="howtoPhotoPlayBtn" class="anat-pill-btn" onclick="toggleHowToPhotoPlay()">⏸ Pausar</button>
      </div>
    ` : ""}
    <div style="font-size:0.62rem; color:#64748b; text-align:center; margin-top:5px;">Referência visual: ${entry.name} • Toque na imagem para alternar</div>
  `;
  startPhotoToggleLoop();
}

if (typeof window !== "undefined") {
  window.setMuscle3DView = setMuscle3DView;
  window.setHowToVisualMode = (mode) => {
    userPinnedVisualMode = true;
    howToVisualMode = mode || "photo";
    if (lastHowToOpts) renderHowToModalContent(lastHowToOpts);
  };
  window.toggleHowToVisualMode = () => {
    userPinnedVisualMode = true;
    howToVisualMode = howToVisualMode === "photo" ? "3d" : (howToVisualMode === "3d" ? "2d" : "photo");
    if (lastHowToOpts) renderHowToModalContent(lastHowToOpts);
  };
  window.setHowToPhotoFrame = (idx) => {
    photoAutoPlay = false;
    stopPhotoToggleLoop();
    photoActiveIdx = Number(idx) || 0;
    updatePhotoFrameDom();
  };
  window.stepHowToPhoto = () => {
    if (photoCurrentUrls.length < 2) return;
    photoActiveIdx = (photoActiveIdx + 1) % photoCurrentUrls.length;
    updatePhotoFrameDom();
  };
  window.toggleHowToPhotoPlay = () => {
    photoAutoPlay = !photoAutoPlay;
    updatePhotoFrameDom();
    if (photoAutoPlay) startPhotoToggleLoop();
    else stopPhotoToggleLoop();
  };
  window.fallbackHowToPhotoToSvg = () => {
    stopPhotoToggleLoop();
    const stage = document.getElementById("howtoPhotoStage");
    if (stage && lastHowToOpts) {
      stage.innerHTML = `
        <div style="font-size:0.70rem; color:#fbbf24; text-align:center; margin-bottom:6px;">⚠️ Sem conexão para foto real — exibindo esquema 2D</div>
        ${buildEquipmentSvg(lastHowToOpts.illustType, lastHowToOpts.equipLabel)}
      `;
    }
  };
}

let muscleAnimRafId = null;
let muscleAnimPlaying = true;
let muscleAnimSpeed = 1;
let muscleAnimPhaseT = 0;
let muscleAnimLastTs = 0;
let currentModalProfile = null;


export function getBiomechProfileForExercise(ex) {
  if (ex && BIOMECH_PROFILES[ex.id]) return BIOMECH_PROFILES[ex.id];
  const grp = String((ex && (ex.canonicalGroup || ex.muscleGroup)) || "").toLowerCase();
  if (grp.includes("peit")) return BIOMECH_PROFILES.seg_sup;
  if (grp.includes("cost") || grp.includes("dors")) return BIOMECH_PROFILES.seg_rem;
  if (grp.includes("ombr") || grp.includes("delt")) return BIOMECH_PROFILES.seg_des;
  if (grp.includes("bícep") || grp.includes("bicep")) return BIOMECH_PROFILES.seg_bic;
  if (grp.includes("trícep") || grp.includes("tricep")) return BIOMECH_PROFILES.seg_tri;
  if (grp.includes("quad")) return BIOMECH_PROFILES.ter_aga;
  if (grp.includes("isquio") || grp.includes("posterior")) return BIOMECH_PROFILES.ter_fle;
  if (grp.includes("glút") || grp.includes("glut")) return BIOMECH_PROFILES.ter_pos;
  if (grp.includes("adut") || grp.includes("virilh")) return BIOMECH_PROFILES.sex_adu;
  if (grp.includes("pant") || grp.includes("sóleo") || grp.includes("soleo")) return BIOMECH_PROFILES.ter_pan;
  if (grp.includes("core") || grp.includes("abdom") || grp.includes("lomb")) return BIOMECH_PROFILES.ter_cor;
  return BIOMECH_PROFILES.seg_sup;
}


export function buildDualBodySvgHtml() {
  return `
    <div class="anat-body-views">
      <div class="anat-body-col">
        <div class="anat-view-tag">Vista Anterior (Frente)</div>
        <svg viewBox="0 0 180 330" class="anat-body-svg">
          <ellipse cx="90" cy="24" rx="14" ry="17" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
          <rect x="82" y="40" width="16" height="12" rx="4" fill="#334155"/>
          <path data-m="traps" class="m-base" d="M62,56 L82,46 L82,58 Z M118,56 L98,46 L98,58 Z"/>
          <path data-m="shoulders" class="m-base" d="M44,64 Q48,52 63,56 Q62,74 47,82 Q40,74 44,64 Z"/>
          <path data-m="shoulders" class="m-base" d="M136,64 Q132,52 117,56 Q118,74 133,82 Q140,74 136,64 Z"/>
          <path data-m="chest" class="m-base" d="M63,58 Q88,54 89,84 Q70,89 61,76 Z"/>
          <path data-m="chest" class="m-base" d="M117,58 Q92,54 91,84 Q110,89 119,76 Z"/>
          <path data-m="biceps" class="m-base" d="M46,84 Q56,82 57,108 Q50,118 42,108 Z"/>
          <path data-m="biceps" class="m-base" d="M134,84 Q124,82 123,108 Q130,118 138,108 Z"/>
          <path data-m="forearms" class="m-base" d="M41,113 L53,115 L46,154 L35,150 Z"/>
          <path data-m="forearms" class="m-base" d="M139,113 L127,115 L134,154 L145,150 Z"/>
          <ellipse cx="38" cy="162" rx="6" ry="9" fill="#334155"/>
          <ellipse cx="142" cy="162" rx="6" ry="9" fill="#334155"/>
          <rect data-m="core" class="m-base" x="74" y="88" width="15" height="15" rx="3"/>
          <rect data-m="core" class="m-base" x="91" y="88" width="15" height="15" rx="3"/>
          <rect data-m="core" class="m-base" x="74" y="105" width="15" height="15" rx="3"/>
          <rect data-m="core" class="m-base" x="91" y="105" width="15" height="15" rx="3"/>
          <rect data-m="core" class="m-base" x="75" y="122" width="14" height="18" rx="3"/>
          <rect data-m="core" class="m-base" x="91" y="122" width="14" height="18" rx="3"/>
          <path data-m="core" class="m-base" d="M62,82 L73,90 L73,136 L63,128 Z"/>
          <path data-m="core" class="m-base" d="M118,82 L107,90 L107,136 L117,128 Z"/>
          <path data-m="adductors" class="m-base" d="M77,150 L89,154 L85,204 L76,192 Z"/>
          <path data-m="adductors" class="m-base" d="M103,150 L91,154 L95,204 L104,192 Z"/>
          <path data-m="quads" class="m-base" d="M61,144 Q76,144 82,196 Q75,222 62,216 Q54,185 61,144 Z"/>
          <path data-m="quads" class="m-base" d="M119,144 Q104,144 98,196 Q105,222 118,216 Q126,185 119,144 Z"/>
          <ellipse cx="71" cy="226" rx="9" ry="7" fill="#334155"/>
          <ellipse cx="109" cy="226" rx="9" ry="7" fill="#334155"/>
          <path data-m="calves" class="m-base" d="M62,235 Q72,234 79,264 L74,300 L64,300 Z"/>
          <path data-m="calves" class="m-base" d="M118,235 Q108,234 101,264 L106,300 L116,300 Z"/>
          <ellipse cx="68" cy="312" rx="10" ry="6" fill="#334155"/>
          <ellipse cx="112" cy="312" rx="10" ry="6" fill="#334155"/>
        </svg>
      </div>
      <div class="anat-body-col">
        <div class="anat-view-tag">Vista Posterior (Costas)</div>
        <svg viewBox="0 0 180 330" class="anat-body-svg">
          <ellipse cx="90" cy="24" rx="14" ry="17" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
          <rect x="82" y="40" width="16" height="12" rx="4" fill="#334155"/>
          <polygon data-m="upperback" class="m-base" points="90,44 118,60 104,102 90,112 76,102 62,60"/>
          <path data-m="shoulders_post" class="m-base" d="M44,64 Q49,53 63,58 Q61,76 47,82 Z"/>
          <path data-m="shoulders_post" class="m-base" d="M136,64 Q131,53 117,58 Q119,76 133,82 Z"/>
          <path data-m="lats" class="m-base" d="M60,78 L86,108 L80,136 L64,120 Z"/>
          <path data-m="lats" class="m-base" d="M120,78 L94,108 L100,136 L116,120 Z"/>
          <rect data-m="core" class="m-base" x="81" y="114" width="18" height="28" rx="4"/>
          <path data-m="triceps" class="m-base" d="M45,84 L58,86 L55,114 L42,110 Z"/>
          <path data-m="triceps" class="m-base" d="M135,84 L122,86 L125,114 L138,110 Z"/>
          <path data-m="forearms" class="m-base" d="M41,114 L53,116 L46,154 L35,150 Z"/>
          <path data-m="forearms" class="m-base" d="M139,114 L127,116 L134,154 L145,150 Z"/>
          <ellipse cx="38" cy="162" rx="6" ry="9" fill="#334155"/>
          <ellipse cx="142" cy="162" rx="6" ry="9" fill="#334155"/>
          <path data-m="glutes" class="m-base" d="M60,144 Q76,138 89,150 Q89,178 62,174 Z"/>
          <path data-m="glutes" class="m-base" d="M120,144 Q104,138 91,150 Q91,178 118,174 Z"/>
          <path data-m="hamstrings" class="m-base" d="M61,176 L85,178 L80,224 L62,222 Z"/>
          <path data-m="hamstrings" class="m-base" d="M119,176 L95,178 L100,224 L118,222 Z"/>
          <path data-m="calves" class="m-base" d="M62,234 Q72,232 82,256 Q79,282 74,300 L64,300 Q58,272 62,234 Z"/>
          <path data-m="calves" class="m-base" d="M118,234 Q108,232 98,256 Q101,282 106,300 L116,300 Q122,272 118,234 Z"/>
          <ellipse cx="68" cy="312" rx="10" ry="6" fill="#334155"/>
          <ellipse cx="112" cy="312" rx="10" ry="6" fill="#334155"/>
        </svg>
      </div>
    </div>`;
}


export function renderMuscleModalContent(profile, pillsHtml) {
  stopPhotoToggleLoop();
  unmountMuscle3D();
  currentModalProfile = profile;
  const body = document.getElementById("muscleModalBody");
  const modeTabsHtml = `
    <div class="modal-mode-tabs">
      <button type="button" class="modal-mode-tab" onclick="switchMuscleModalMode('howto')">🏋️ Equipamento & Como Fazer</button>
      <button type="button" class="modal-mode-tab active" onclick="switchMuscleModalMode('anatomy')">🧬 Anatomia & Movimento</button>
    </div>`;
  body.innerHTML = `
    ${pillsHtml || ""}
    ${modeTabsHtml}
    <div class="anat-legend">
      <span class="anat-leg-item"><span class="anat-dot ag"></span> Agonista (Principal — Contrai)</span>
      <span class="anat-leg-item"><span class="anat-dot sy"></span> Sinergista (Auxiliar)</span>
      <span class="anat-leg-item"><span class="anat-dot an"></span> Antagonista (Oposto — Alonga)</span>
    </div>
    <div class="anat-modal-grid">
      <div class="anat-panel">
        <div class="anat-panel-title">
          <span>🧍 Mapa Anatômico (Frente & Costas)</span>
        </div>
        ${buildDualBodySvgHtml()}
        <div class="anat-role-list">
          <div class="anat-role-box ag"><b>🔴 Agonista (Principal)</b>${profile.agonistText}</div>
          <div class="anat-role-box sy"><b>🟠 Sinergista (Auxiliar)</b>${profile.synergistText}</div>
          <div class="anat-role-box an"><b>🔵 Antagonista (Oposto)</b>${profile.antagonistText}</div>
        </div>
      </div>
      <div class="anat-panel">
        <div class="anat-panel-title">
          <span>🎬 Movimento Animado</span>
          <span style="font-size:0.68rem; color:#6ee7b7;">${profile.joint}</span>
        </div>
        <div class="anat-anim-stage">
          <svg viewBox="0 0 260 220" class="anat-anim-svg" id="modalMotionSvg"></svg>
          <div class="anat-phase-pill" id="modalPhasePill">🔴 Concêntrica — Agonista Contraindo</div>
          <div class="anat-anim-controls">
            <button type="button" class="anat-ctrl-btn" id="modalPlayPauseBtn" onclick="toggleMuscleAnim()">${muscleAnimPlaying ? "⏸ Pausar" : "▶ Continuar"}</button>
            <button type="button" class="anat-ctrl-btn" id="modalSpeedBtn" onclick="cycleMuscleAnimSpeed()">⚡ Velocidade: ${muscleAnimSpeed}x</button>
          </div>
        </div>
        <div class="anat-bio-note">${profile.note}</div>
      </div>
    </div>
  `;

  body.querySelectorAll("[data-m]").forEach(el => {
    const key = el.getAttribute("data-m");
    el.classList.remove("m-agonist", "m-synergist", "m-antagonist");
    if (profile.agonists && profile.agonists.includes(key)) el.classList.add("m-agonist");
    else if (profile.synergists && profile.synergists.includes(key)) el.classList.add("m-synergist");
    else if (profile.antagonists && profile.antagonists.includes(key)) el.classList.add("m-antagonist");
  });

  startMuscleAnimLoop();
}


export function toggleMuscleAnim() {
  muscleAnimPlaying = !muscleAnimPlaying;
  const btn = document.getElementById("modalPlayPauseBtn");
  if (btn) btn.textContent = muscleAnimPlaying ? "⏸ Pausar" : "▶ Continuar";
}


export function cycleMuscleAnimSpeed() {
  muscleAnimSpeed = muscleAnimSpeed === 1 ? 0.5 : (muscleAnimSpeed === 0.5 ? 1.6 : 1);
  const btn = document.getElementById("modalSpeedBtn");
  if (btn) btn.textContent = `⚡ Velocidade: ${muscleAnimSpeed}x`;
}


export function drawBiomechMotionFrame(p, goingUp) {
  const svg = document.getElementById("modalMotionSvg");
  const pill = document.getElementById("modalPhasePill");
  if (!svg || !currentModalProfile) return;

  if (pill) {
    if (goingUp) {
      pill.textContent = "🔴 Concêntrica — Agonista Contraindo";
      pill.classList.remove("ecc");
    } else {
      pill.textContent = "🔵 Excêntrica — Controle & Alongamento";
      pill.classList.add("ecc");
    }
  }

  const t = currentModalProfile.animType;

  if (t === "elbow_flex" || t === "elbow_ext") {
    const isBicepsAg = t === "elbow_flex";
    const flexAmt = isBicepsAg ? p : (1 - p);
    const rad = ((15 + flexAmt * 112) * Math.PI) / 180;
    const elbowX = 115, elbowY = 148, shX = 115, shY = 48;
    const handX = elbowX + Math.cos(Math.PI / 2 - rad) * 82;
    const handY = elbowY + Math.sin(Math.PI / 2 - rad) * 82;
    const bicBulge = 12 + flexAmt * 14;
    const triBulge = 12 + (1 - flexAmt) * 14;
    const bicCol = isBicepsAg ? "#ef4444" : "#38bdf8";
    const triCol = isBicepsAg ? "#38bdf8" : "#ef4444";
    svg.innerHTML = `
      <line x1="${shX}" y1="${shY}" x2="${elbowX}" y2="${elbowY}" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="${elbowX}" y1="${elbowY}" x2="${handX.toFixed(1)}" y2="${handY.toFixed(1)}" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${handX.toFixed(1)}" cy="${handY.toFixed(1)}" r="11" fill="#475569" stroke="#f8fafc" stroke-width="2"/>
      <path d="M${shX+6},${shY+12} Q${shX+12+bicBulge},${(shY+elbowY)/2} ${elbowX+8},${elbowY-8} Q${shX+10},${(shY+elbowY)/2} ${shX+6},${shY+12} Z" fill="${bicCol}" fill-opacity="0.9" stroke="#fff" stroke-width="1"/>
      <path d="M${shX-6},${shY+12} Q${shX-12-triBulge},${(shY+elbowY)/2} ${elbowX-8},${elbowY-6} Q${shX-10},${(shY+elbowY)/2} ${shX-6},${shY+12} Z" fill="${triCol}" fill-opacity="0.9" stroke="#fff" stroke-width="1"/>
      <circle cx="${shX}" cy="${shY}" r="9" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <circle cx="${elbowX}" cy="${elbowY}" r="8" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <text x="${shX+26+bicBulge}" y="100" fill="${bicCol}" font-size="11" font-weight="800">Bíceps</text>
      <text x="${shX-28-triBulge}" y="100" text-anchor="end" fill="${triCol}" font-size="11" font-weight="800">Tríceps</text>
    `;
  } else if (t === "chest_press" || t === "row_pull") {
    const isPress = t === "chest_press";
    const ext = isPress ? p : (1 - p);
    const armY = 128 - ext * 68;
    const armSpread = 76 - ext * 22;
    const chestCol = isPress ? "#ef4444" : "#38bdf8";
    const backCol = isPress ? "#38bdf8" : "#ef4444";
    const chestThick = 8 + (isPress ? p * 9 : (1 - p) * 9);
    const backThick = 8 + (isPress ? (1 - p) * 9 : p * 9);
    svg.innerHTML = `
      <text x="130" y="18" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Vista Superior (Tronco & Braços)</text>
      <ellipse cx="130" cy="135" rx="54" ry="26" fill="#334155" stroke="#64748b" stroke-width="2"/>
      <path d="M84,122 Q130,${114 - chestThick} 176,122 Q130,130 84,122 Z" fill="${chestCol}" stroke="#fff" stroke-width="1"/>
      <path d="M84,148 Q130,${156 + backThick} 176,148 Q130,140 84,148 Z" fill="${backCol}" stroke="#fff" stroke-width="1"/>
      <line x1="78" y1="130" x2="${(130 - armSpread).toFixed(1)}" y2="${armY.toFixed(1)}" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <line x1="182" y1="130" x2="${(130 + armSpread).toFixed(1)}" y2="${armY.toFixed(1)}" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <line x1="${(130 - armSpread - 16).toFixed(1)}" y1="${armY.toFixed(1)}" x2="${(130 + armSpread + 16).toFixed(1)}" y2="${armY.toFixed(1)}" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>
      <circle cx="${(130 - armSpread).toFixed(1)}" cy="${armY.toFixed(1)}" r="8" fill="#f59e0b"/>
      <circle cx="${(130 + armSpread).toFixed(1)}" cy="${armY.toFixed(1)}" r="8" fill="#f59e0b"/>
      <text x="130" y="98" text-anchor="middle" fill="${chestCol}" font-size="11" font-weight="800">Peitoral ${isPress ? "(Agonista)" : "(Antagonista)"}</text>
      <text x="130" y="185" text-anchor="middle" fill="${backCol}" font-size="11" font-weight="800">Costas / Dorsais ${isPress ? "(Antagonista)" : "(Agonista)"}</text>
    `;
  } else if (t === "shoulder_press" || t === "lat_pulldown") {
    const isPress = t === "shoulder_press";
    const upAmt = isPress ? p : (1 - p);
    const barY = 92 - upAmt * 56;
    const elbowY = 124 - upAmt * 42;
    const deltCol = isPress ? "#ef4444" : "#38bdf8";
    const latCol = isPress ? "#38bdf8" : "#ef4444";
    const deltR = 11 + (isPress ? p * 6 : (1 - p) * 6);
    const latW = 10 + (isPress ? (1 - p) * 8 : p * 8);
    svg.innerHTML = `
      <text x="130" y="16" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">${isPress ? "Empurrão Vertical" : "Puxada Vertical"}</text>
      <ellipse cx="130" cy="78" rx="14" ry="15" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <rect x="104" y="96" width="52" height="82" rx="14" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <path d="M104,112 Q${94 - latW},140 106,166 Z" fill="${latCol}" stroke="#fff" stroke-width="1"/>
      <path d="M156,112 Q${166 + latW},140 154,166 Z" fill="${latCol}" stroke="#fff" stroke-width="1"/>
      <circle cx="96" cy="106" r="${deltR.toFixed(1)}" fill="${deltCol}" stroke="#fff" stroke-width="1"/>
      <circle cx="164" cy="106" r="${deltR.toFixed(1)}" fill="${deltCol}" stroke="#fff" stroke-width="1"/>
      <line x1="96" y1="106" x2="66" y2="${elbowY.toFixed(1)}" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
      <line x1="66" y1="${elbowY.toFixed(1)}" x2="72" y2="${barY.toFixed(1)}" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
      <line x1="164" y1="106" x2="194" y2="${elbowY.toFixed(1)}" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
      <line x1="194" y1="${elbowY.toFixed(1)}" x2="188" y2="${barY.toFixed(1)}" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
      <line x1="56" y1="${barY.toFixed(1)}" x2="204" y2="${barY.toFixed(1)}" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>
      <text x="130" y="198" text-anchor="middle" fill="${isPress ? deltCol : latCol}" font-size="11" font-weight="800">${isPress ? "Deltoides (Agonista)" : "Grande Dorsal (Agonista)"}</text>
      <text x="130" y="213" text-anchor="middle" fill="${isPress ? latCol : deltCol}" font-size="10" font-weight="700">${isPress ? "Dorsais (Antagonista)" : "Deltoides (Antagonista)"}</text>
    `;
  } else if (t === "lateral_raise") {
    const ang = ((12 + p * 78) * Math.PI) / 180;
    const armLen = 78;
    const lX = 96 - Math.sin(ang) * armLen, lY = 92 + Math.cos(ang) * armLen;
    const rX = 164 + Math.sin(ang) * armLen, rY = 92 + Math.cos(ang) * armLen;
    const deltR = 11 + p * 7;
    svg.innerHTML = `
      <text x="130" y="18" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Abdução Lateral do Ombro</text>
      <ellipse cx="130" cy="64" rx="14" ry="15" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <rect x="102" y="84" width="56" height="86" rx="14" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <path d="M102,108 Q92,136 104,162 Z" fill="#38bdf8" stroke="#fff" stroke-width="1"/>
      <path d="M158,108 Q168,136 156,162 Z" fill="#38bdf8" stroke="#fff" stroke-width="1"/>
      <line x1="96" y1="92" x2="${lX.toFixed(1)}" y2="${lY.toFixed(1)}" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
      <line x1="164" y1="92" x2="${rX.toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
      <circle cx="${lX.toFixed(1)}" cy="${lY.toFixed(1)}" r="9" fill="#475569" stroke="#f8fafc" stroke-width="2"/>
      <circle cx="${rX.toFixed(1)}" cy="${rY.toFixed(1)}" r="9" fill="#475569" stroke="#f8fafc" stroke-width="2"/>
      <circle cx="96" cy="92" r="${deltR.toFixed(1)}" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <circle cx="164" cy="92" r="${deltR.toFixed(1)}" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <text x="130" y="194" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="800">Deltoide Lateral (Agonista)</text>
      <text x="130" y="210" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Dorsal / Peitoral (Antagonista)</text>
    `;
  } else if (t === "squat_press") {
    // p=0 agachado embaixo, p=1 estendido em cima
    const hipY = 128 - p * 44;
    const hipX = 96 + p * 18;
    const kneeX = 162 - p * 26;
    const kneeY = 136 - p * 4;
    const ankleX = 128, ankleY = 190;
    const shX = hipX + 18 - p * 10, shY = hipY - 56;
    const qBulge = 10 + p * 12;
    svg.innerHTML = `
      <text x="130" y="16" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Extensão de Joelho + Quadril</text>
      <line x1="70" y1="196" x2="190" y2="196" stroke="#475569" stroke-width="3"/>
      <line x1="${shX.toFixed(1)}" y1="${shY.toFixed(1)}" x2="${hipX.toFixed(1)}" y2="${hipY.toFixed(1)}" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
      <line x1="${hipX.toFixed(1)}" y1="${hipY.toFixed(1)}" x2="${kneeX.toFixed(1)}" y2="${kneeY.toFixed(1)}" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
      <line x1="${kneeX.toFixed(1)}" y1="${kneeY.toFixed(1)}" x2="${ankleX}" y2="${ankleY}" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="${(hipX - 10).toFixed(1)}" cy="${(hipY + 2).toFixed(1)}" rx="${(11 + p * 7).toFixed(1)}" ry="14" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <path d="M${hipX.toFixed(1)},${(hipY-6).toFixed(1)} Q${((hipX+kneeX)/2 + 6).toFixed(1)},${((hipY+kneeY)/2 - qBulge).toFixed(1)} ${kneeX.toFixed(1)},${(kneeY-5).toFixed(1)} Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <path d="M${hipX.toFixed(1)},${(hipY+6).toFixed(1)} Q${((hipX+kneeX)/2 - 6).toFixed(1)},${((hipY+kneeY)/2 + 12).toFixed(1)} ${kneeX.toFixed(1)},${(kneeY+5).toFixed(1)} Z" fill="#38bdf8" stroke="#fff" stroke-width="1"/>
      <circle cx="${hipX.toFixed(1)}" cy="${hipY.toFixed(1)}" r="7" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <circle cx="${kneeX.toFixed(1)}" cy="${kneeY.toFixed(1)}" r="7" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <text x="198" y="102" fill="#ef4444" font-size="10" font-weight="800">Quadríceps</text>
      <text x="18" y="128" fill="#ef4444" font-size="10" font-weight="800">Glúteo</text>
      <text x="188" y="164" fill="#38bdf8" font-size="10" font-weight="700">Posteriores</text>
    `;
  } else if (t === "hip_hinge") {
    // Dobradiça de quadril (RDL / Ponte / Mobilidade): p=0 inclinado, p=1 ereto/estendido
    const hipX = 112 - (1 - p) * 24, hipY = 116;
    const kneeX = 122, kneeY = 156;
    const ankleX = 122, ankleY = 194;
    const torsoAng = ((76 - p * 66) * Math.PI) / 180;
    const shX = hipX + Math.sin(torsoAng) * 72;
    const shY = hipY - Math.cos(torsoAng) * 72;
    const gluteR = 11 + p * 8;
    const hamBulge = 10 + p * 10;
    svg.innerHTML = `
      <text x="130" y="16" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Dobradiça de Quadril (Hip Hinge)</text>
      <line x1="70" y1="198" x2="190" y2="198" stroke="#475569" stroke-width="3"/>
      <line x1="${shX.toFixed(1)}" y1="${shY.toFixed(1)}" x2="${hipX.toFixed(1)}" y2="${hipY}" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
      <line x1="${hipX.toFixed(1)}" y1="${hipY}" x2="${kneeX}" y2="${kneeY}" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
      <line x1="${kneeX}" y1="${kneeY}" x2="${ankleX}" y2="${ankleY}" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${(hipX - 10).toFixed(1)}" cy="${hipY}" r="${gluteR.toFixed(1)}" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <path d="M${(hipX-4).toFixed(1)},${hipY+6} Q${(hipX-10-hamBulge).toFixed(1)},${(hipY+kneeY)/2} ${kneeX-6},${kneeY-2} Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <path d="M${(hipX+6).toFixed(1)},${hipY+4} Q${(hipX+20).toFixed(1)},${(hipY+kneeY)/2} ${kneeX+6},${kneeY-2} Z" fill="#38bdf8" stroke="#fff" stroke-width="1"/>
      <circle cx="${hipX.toFixed(1)}" cy="${hipY}" r="7" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <circle cx="${kneeX}" cy="${kneeY}" r="7" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <text x="14" y="114" fill="#ef4444" font-size="10" font-weight="800">Glúteo</text>
      <text x="12" y="152" fill="#ef4444" font-size="10" font-weight="800">Posteriores</text>
      <text x="148" y="148" fill="#38bdf8" font-size="10" font-weight="700">Quadríceps/Psoas</text>
    `;
  } else if (t === "hip_adduction") {
    // Adução de quadril (Cadeira Adutora / Copenhagen / Cossack): p=0 pernas abertas, p=1 fechadas
    const spread = 56 - p * 36;
    const adCol = "#ef4444";
    const abCol = "#38bdf8";
    const adThick = 8 + p * 11;
    svg.innerHTML = `
      <text x="130" y="18" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Adução de Quadril (Virilha)</text>
      <rect x="92" y="42" width="76" height="28" rx="12" fill="#334155" stroke="#64748b" stroke-width="2"/>
      <line x1="106" y1="68" x2="${(106 - spread).toFixed(1)}" y2="164" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/>
      <line x1="154" y1="68" x2="${(154 + spread).toFixed(1)}" y2="164" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/>
      <path d="M112,72 Q${(122 - spread*0.35 + adThick*0.4).toFixed(1)},115 ${(114 - spread*0.7).toFixed(1)},148 Z" fill="${adCol}" stroke="#fff" stroke-width="1"/>
      <path d="M148,72 Q${(138 + spread*0.35 - adThick*0.4).toFixed(1)},115 ${(146 + spread*0.7).toFixed(1)},148 Z" fill="${adCol}" stroke="#fff" stroke-width="1"/>
      <ellipse cx="90" cy="64" rx="10" ry="16" fill="${abCol}" stroke="#fff" stroke-width="1"/>
      <ellipse cx="170" cy="64" rx="10" ry="16" fill="${abCol}" stroke="#fff" stroke-width="1"/>
      <text x="130" y="188" text-anchor="middle" fill="${adCol}" font-size="11" font-weight="800">Adutores / Virilha (Agonista)</text>
      <text x="130" y="205" text-anchor="middle" fill="${abCol}" font-size="10" font-weight="700">Glúteo Médio / Abdutores (Antagonista)</text>
    `;
  } else if (t === "calf_raise") {
    // Flexão Plantar: p=0 calcanhar baixo, p=1 ponta do pé elevado
    const lift = p * 26;
    const kneeX = 122, kneeY = 58 - lift * 0.6;
    const ankleX = 122, ankleY = 152 - lift;
    const toeX = 176, toeY = 182;
    const heelX = 104, heelY = 178 - lift;
    const calfBulge = 12 + p * 13;
    svg.innerHTML = `
      <text x="130" y="18" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Flexão Plantar (Tornozelo)</text>
      <line x1="60" y1="188" x2="200" y2="188" stroke="#475569" stroke-width="3"/>
      <line x1="${kneeX}" y1="${kneeY.toFixed(1)}" x2="${ankleX}" y2="${ankleY.toFixed(1)}" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
      <polygon points="${ankleX},${ankleY.toFixed(1)} ${toeX},${toeY} ${heelX},${heelY.toFixed(1)}" fill="#64748b" stroke="#f8fafc" stroke-width="2"/>
      <path d="M${kneeX-6},${(kneeY+10).toFixed(1)} Q${(kneeX-14-calfBulge).toFixed(1)},${((kneeY+ankleY)/2 - 6).toFixed(1)} ${ankleX-5},${(ankleY-8).toFixed(1)} Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <path d="M${kneeX+6},${(kneeY+14).toFixed(1)} Q${kneeX+18},${((kneeY+ankleY)/2).toFixed(1)} ${ankleX+5},${(ankleY-6).toFixed(1)} Z" fill="#38bdf8" stroke="#fff" stroke-width="1"/>
      <circle cx="${ankleX}" cy="${ankleY.toFixed(1)}" r="7" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <text x="18" y="108" fill="#ef4444" font-size="10" font-weight="800">Panturrilha</text>
      <text x="18" y="121" fill="#ef4444" font-size="9" font-weight="700">(Gastroc./Sóleo)</text>
      <text x="148" y="108" fill="#38bdf8" font-size="10" font-weight="700">Tibial Anterior</text>
    `;
  } else if (t === "core_brace") {
    // Anti-extensão / Core Brace (Roda Abdominal / Prancha / Pallof): p=0 braço estendido sob tensão, p=1 contração máxima
    const reach = (1 - p) * 38;
    const absBulge = 8 + p * 10;
    svg.innerHTML = `
      <text x="130" y="18" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Estabilização de Core & Lombar</text>
      <line x1="36" y1="168" x2="224" y2="168" stroke="#475569" stroke-width="3"/>
      <line x1="68" y1="126" x2="164" y2="108" stroke="#94a3b8" stroke-width="14" stroke-linecap="round"/>
      <line x1="68" y1="126" x2="48" y2="164" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <line x1="164" y1="108" x2="${(178 + reach).toFixed(1)}" y2="162" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${(178 + reach).toFixed(1)}" cy="162" r="9" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <path d="M84,128 Q122,${(134 + absBulge).toFixed(1)} 154,116 Q120,126 84,128 Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <path d="M84,114 Q118,104 152,102 Q118,112 84,114 Z" fill="#38bdf8" stroke="#fff" stroke-width="1"/>
      <text x="122" y="158" text-anchor="middle" fill="#ef4444" font-size="10" font-weight="800">Abdômen / Oblíquos (Agonista)</text>
      <text x="118" y="88" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Eretores Lombares (Equilíbrio)</text>
    `;
  } else {
    // knee_ext / knee_flex
    const isExt = t === "knee_ext";
    const extAmt = isExt ? p : (1 - p);
    const hipX = 68, hipY = 92, kneeX = 148, kneeY = 92;
    const ang = ((90 - extAmt * 82) * Math.PI) / 180;
    const footX = kneeX + Math.cos(ang) * 82;
    const footY = kneeY + Math.sin(ang) * 82;
    const quadCol = isExt ? "#ef4444" : "#38bdf8";
    const hamCol = isExt ? "#38bdf8" : "#ef4444";
    const qBulge = 10 + extAmt * 14;
    const hBulge = 10 + (1 - extAmt) * 14;
    svg.innerHTML = `
      <line x1="${hipX}" y1="${hipY}" x2="${kneeX}" y2="${kneeY}" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
      <line x1="${kneeX}" y1="${kneeY}" x2="${footX.toFixed(1)}" y2="${footY.toFixed(1)}" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${footX.toFixed(1)}" cy="${footY.toFixed(1)}" r="10" fill="#475569" stroke="#f8fafc" stroke-width="2"/>
      <path d="M${hipX+8},${hipY-6} Q${(hipX+kneeX)/2},${hipY-12-qBulge} ${kneeX-6},${kneeY-6} Z" fill="${quadCol}" fill-opacity="0.9" stroke="#fff" stroke-width="1"/>
      <path d="M${hipX+8},${hipY+6} Q${(hipX+kneeX)/2},${hipY+12+hBulge} ${kneeX-6},${kneeY+6} Z" fill="${hamCol}" fill-opacity="0.9" stroke="#fff" stroke-width="1"/>
      <circle cx="${hipX}" cy="${hipY}" r="9" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <circle cx="${kneeX}" cy="${kneeY}" r="8" fill="#334155" stroke="#f8fafc" stroke-width="2"/>
      <text x="108" y="${(hipY - 18 - qBulge).toFixed(1)}" text-anchor="middle" fill="${quadCol}" font-size="11" font-weight="800">Quadríceps</text>
      <text x="108" y="${(hipY + 28 + hBulge).toFixed(1)}" text-anchor="middle" fill="${hamCol}" font-size="11" font-weight="800">Isquiotibiais (Posterior)</text>
    `;
  }
}


export function startMuscleAnimLoop() {
  stopMuscleAnimLoop();
  muscleAnimLastTs = 0;
  function tick(ts) {
    if (!muscleAnimLastTs) muscleAnimLastTs = ts;
    const dt = (ts - muscleAnimLastTs) / 1000;
    muscleAnimLastTs = ts;
    if (muscleAnimPlaying) {
      muscleAnimPhaseT = (muscleAnimPhaseT + dt * 0.45 * muscleAnimSpeed) % 1;
    }
    const p = 0.5 - 0.5 * Math.cos(muscleAnimPhaseT * Math.PI * 2);
    const goingUp = muscleAnimPhaseT < 0.5;
    drawBiomechMotionFrame(p, goingUp);
    muscleAnimRafId = requestAnimationFrame(tick);
  }
  muscleAnimRafId = requestAnimationFrame(tick);
}


export function stopMuscleAnimLoop() {
  if (muscleAnimRafId !== null) {
    cancelAnimationFrame(muscleAnimRafId);
    muscleAnimRafId = null;
  }
}

// === GUIA VISUAL DO EQUIPAMENTO & COMO FAZER (DINÂMICO POR APARELHO / VARIAÇÃO) ===

let currentModalMode = "anatomy";
let currentModalContext = { type: "ex", id: null, optId: null };


export function selectVariationInsideModal(exId, optId) {
  const exList = getDayExercises(appState.currentDay);
  const ex = exList.find(e => e.id === exId);
  if (ex && !ex.id.endsWith("_mob")) {
    selectEquipment(exId, optId);
  }
  openMuscleModalForEx(exId, currentModalMode, optId);
}


export function switchMuscleModalMode(mode) {
  currentModalMode = mode;
  if (currentModalContext.type === "ex") openMuscleModalForEx(currentModalContext.id, mode, currentModalContext.optId);
  else if (currentModalContext.type === "day") openMuscleModalForDay(mode);
  else if (currentModalContext.type === "warmup") openMuscleModalForWarmupItem(currentModalContext.id, mode);
  else if (currentModalContext.type === "warmup_proto") openMuscleModalForWarmupProtocol(mode);
}


export function renderHowToModalContent(opts) {
  stopMuscleAnimLoop();
  stopPhotoToggleLoop();
  unmountMuscle3D();
  lastHowToOpts = opts;
  if (!userPinnedVisualMode) {
    howToVisualMode = opts.isMobility ? "2d" : "photo";
  }
  const body = document.getElementById("muscleModalBody");
  const modeTabs = `
    <div class="modal-mode-tabs">
      <button type="button" class="modal-mode-tab active" onclick="switchMuscleModalMode('howto')">🏋️ Equipamento & Como Fazer</button>
      <button type="button" class="modal-mode-tab" onclick="switchMuscleModalMode('anatomy')">🧬 Anatomia & Movimento</button>
    </div>`;
  const stepsHtml = opts.steps.map((s, idx) => `
    <div class="howto-step"><span class="howto-num">${idx + 1}</span><div>${s}</div></div>
  `).join("");
  const ytHtml = opts.yt ? `<a class="yt-btn" style="display:inline-flex; justify-content:center; width:100%; margin-top:8px; padding:9px 12px; font-size:0.78rem;" href="https://www.youtube.com/results?search_query=${encodeURIComponent(opts.yt)}" target="_blank" rel="noopener">▶ Ver "${opts.equipLabel}" no YouTube</a>` : "";

  const visualModeBar = `
    <div style="display:flex; justify-content:center; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
      <button type="button" class="anat-pill-btn ${howToVisualMode === "photo" ? "active" : ""}" onclick="setHowToVisualMode('photo')">${opts.isMobility ? "📸 Foto Referência" : "📸 Foto do Aparelho"}</button>
      <button type="button" class="anat-pill-btn ${howToVisualMode === "3d" ? "active" : ""}" onclick="setHowToVisualMode('3d')">🧬 Músculos 3D</button>
      <button type="button" class="anat-pill-btn ${howToVisualMode === "2d" ? "active" : ""}" onclick="setHowToVisualMode('2d')">📐 Esquema 2D</button>
    </div>
  `;

  let visualHtml = "";
  if (howToVisualMode === "photo") {
    visualHtml = `
      <div style="width:100%; position:relative;">
        ${visualModeBar}
        <div id="howtoPhotoStage" style="width:100%;">
          <div style="height:220px; border-radius:12px; border:1px solid #334155; background:#0b1220; display:flex; align-items:center; justify-content:center; color:#93c5fd; font-size:0.78rem; font-weight:700;">⏳ Carregando foto real do aparelho...</div>
        </div>
      </div>
    `;
  } else if (howToVisualMode === "3d") {
    visualHtml = `
      <div style="width:100%; position:relative;">
        ${visualModeBar}
        <div id="m3dStatusBadge" style="font-size:0.70rem; color:#93c5fd; font-weight:700; text-align:center; margin-bottom:6px;">⏳ Carregando anatomia 3D realista...</div>
        <div style="position:relative; width:100%; border-radius:12px; overflow:hidden; border:1px solid #334155; background:#eef2f7;">
          <div id="muscle3dMount" style="width:100%; height:310px; touch-action:none;"></div>
          <div id="m3dPhaseBadge" style="position:absolute; bottom:8px; left:50%; transform:translateX(-50%); background:rgba(15,23,42,0.86); color:#f8fafc; border:1px solid rgba(255,255,255,0.18); border-radius:999px; padding:4px 11px; font-size:0.68rem; font-weight:800; white-space:nowrap; pointer-events:none; backdrop-filter:blur(6px);">🔴 Contração (Concêntrica)</div>
        </div>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:7px; font-size:0.68rem; font-weight:700;">
          <span style="color:#f43f5e;">🔴 Foco Principal</span>
          <span style="color:#fb923c;">🟠 Sinergista</span>
          <span style="color:#60a5fa;">🔵 Estabilizador</span>
        </div>
        <div style="display:flex; justify-content:center; gap:6px; flex-wrap:wrap; margin-top:8px;">
          <button type="button" class="anat-pill-btn active" onclick="setMuscle3DView('focus')">🎯 Focar Músculo</button>
          <button type="button" class="anat-pill-btn" onclick="setMuscle3DView('front')">👤 Frente</button>
          <button type="button" class="anat-pill-btn" onclick="setMuscle3DView('back')">🔄 Costas</button>
          <button type="button" id="m3dRotateBtn" class="anat-pill-btn" onclick="setMuscle3DView('rotate')">▶ Girar 360°</button>
          <button type="button" id="m3dThemeBtn" class="anat-pill-btn" onclick="setMuscle3DView('theme')">🌙 Fundo Escuro</button>
        </div>
        <div style="font-size:0.62rem; color:#64748b; text-align:center; margin-top:5px;">Anatomia 3D: BodyParts3D / Kinetic Atlas (CC BY 4.0)</div>
      </div>
    `;
  } else {
    const prof = opts.profile || null;
    const bodyMapHtml = prof ? `
      <div style="background:#0b1220; border:1px solid #334155; border-radius:12px; padding:10px; margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
          <span style="font-size:0.74rem; font-weight:800; color:#f8fafc;">🧍 Onde Pega (Mapa 2D — Frente & Costas)</span>
          <span style="font-size:0.66rem; color:#6ee7b7; font-weight:700;">${prof.joint || ""}</span>
        </div>
        <div id="howto2dBodyMap">${buildDualBodySvgHtml()}</div>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:6px; font-size:0.66rem; font-weight:700;">
          <span style="color:#f87171;">🔴 Foco Principal</span>
          <span style="color:#fbbf24;">🟠 Auxiliar</span>
          <span style="color:#38bdf8;">🔵 Oposto / Estabilizador</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:5px; margin-top:8px; font-size:0.72rem; line-height:1.35;">
          ${prof.agonistText ? `<div style="background:rgba(239,68,68,0.12); border-left:3px solid #ef4444; padding:6px 8px; border-radius:6px; color:#fecaca;"><b>🔴 Principal:</b> ${prof.agonistText}</div>` : ""}
          ${prof.synergistText ? `<div style="background:rgba(245,158,11,0.12); border-left:3px solid #f59e0b; padding:6px 8px; border-radius:6px; color:#fde68a;"><b>🟠 Auxiliar:</b> ${prof.synergistText}</div>` : ""}
          ${prof.note ? `<div style="background:rgba(56,189,248,0.10); border-left:3px solid #38bdf8; padding:6px 8px; border-radius:6px; color:#bae6fd;"><b>💡 Dica Técnica:</b> ${prof.note}</div>` : ""}
        </div>
      </div>
    ` : "";

    visualHtml = `
      <div style="width:100%;">
        ${visualModeBar}
        ${bodyMapHtml}
        <div style="background:#0b1220; border:1px solid #334155; border-radius:12px; padding:8px;">
          <div style="font-size:0.72rem; font-weight:800; color:#cbd5e1; margin-bottom:6px; text-align:center;">📐 Posição & Trajetória do Movimento</div>
          ${buildEquipmentSvg(opts.illustType, opts.equipLabel)}
        </div>
      </div>
    `;
  }

  body.innerHTML = `
    ${opts.pillsHtml || ""}
    ${modeTabs}
    ${opts.varPickerHtml || ""}
    <div class="equip-guide-grid">
      <div class="equip-illust-box">
        ${visualHtml}
        <div class="equip-tag-pill">❚█══█❚ ${opts.equipLabel}</div>
        ${ytHtml}
      </div>
      <div class="anat-panel">
        <div class="anat-panel-title"><span>📋 Passo a Passo de Como Fazer</span></div>
        <div class="howto-steps">${stepsHtml}</div>
      </div>
    </div>
  `;

  if (howToVisualMode === "photo") {
    requestAnimationFrame(() => mountRealExercisePhoto(opts));
  } else if (howToVisualMode === "3d") {
    requestAnimationFrame(() => mountMuscle3D("muscle3dMount", opts.profile || null));
  } else if (opts.profile) {
    const map2d = document.getElementById("howto2dBodyMap");
    if (map2d) {
      map2d.querySelectorAll("[data-m]").forEach(el => {
        const key = el.getAttribute("data-m");
        el.classList.remove("m-agonist", "m-synergist", "m-antagonist");
        if (opts.profile.agonists && opts.profile.agonists.includes(key)) el.classList.add("m-agonist");
        else if (opts.profile.synergists && opts.profile.synergists.includes(key)) el.classList.add("m-synergist");
        else if (opts.profile.antagonists && opts.profile.antagonists.includes(key)) el.classList.add("m-antagonist");
      });
    }
  }
}


export function openMuscleModalForEx(exId, mode, forcedOptId) {
  const exList = getDayExercises(appState.currentDay);
  const ex = exList.find(e => e.id === exId);
  if (!ex) return;
  const activeMode = mode || "anatomy";
  const allOpts = getOptionsForEx(ex);
  const activeOpt = (forcedOptId && allOpts.find(o => o.id === forcedOptId)) || getActiveOption(ex) || allOpts[0];

  currentModalMode = activeMode;
  currentModalContext = { type: "ex", id: exId, optId: activeOpt ? activeOpt.id : null };

  const pillsHtml = `<div class="anat-pills">${exList.map(item => `
    <button type="button" class="anat-pill-btn ${item.id === ex.id ? "active" : ""}" onclick="openMuscleModalForEx('${item.id}', '${activeMode}')">${item.sheetName.split("(")[0].trim().slice(0, 26)}</button>
  `).join("")}</div>`;

  const varPickerHtml = allOpts.length > 1 ? `
    <div class="modal-var-box">
      <span class="modal-var-label">❚█══█❚ Escolha o Aparelho / Variação (${allOpts.length} opções — muda a imagem e o passo a passo):</span>
      <div class="modal-var-pills">
        ${allOpts.map(o => `
          <button type="button" class="modal-var-btn ${activeOpt && o.id === activeOpt.id ? "active" : ""}" onclick="selectVariationInsideModal('${ex.id}', '${o.id}')">${o.label}</button>
        `).join("")}
      </div>
    </div>` : "";

  let profile = getBiomechProfileForExercise(ex);
  if (activeOpt && activeOpt.id === "sex_cad_abd") {
    profile = {
      ...profile,
      agonists: ["glutes"],
      synergists: ["core"],
      antagonists: ["adductors"],
      agonistText: "Glúteo Médio e Mínimo (Abdutores do Quadril) — estabilizam o joelho nas mudanças de direção do society.",
      antagonistText: "Adutores da Virilha — alongam enquanto o quadril abre."
    };
  }

  if (activeMode === "howto") {
    document.getElementById("muscleModalTitle").textContent = `🏋️ Como Fazer`;
    document.getElementById("muscleModalSub").textContent = activeOpt ? activeOpt.label : ex.sheetName;
    userPinnedVisualMode = false;
    renderHowToModalContent({
      pillsHtml,
      varPickerHtml,
      isMobility: ex.id.endsWith("_mob"),
      optId: activeOpt ? activeOpt.id : ex.id,
      illustType: getEquipIllustType(ex, activeOpt),
      equipLabel: (activeOpt ? activeOpt.label : ex.sheetName),
      steps: getHowToSteps(ex, activeOpt, null),
      yt: activeOpt ? activeOpt.yt : ex.sheetName,
      profile
    });
  } else {
    document.getElementById("muscleModalTitle").textContent = `🧬 ${ex.muscleGroup}`;
    document.getElementById("muscleModalSub").textContent = activeOpt ? activeOpt.label : ex.sheetName;
    renderMuscleModalContent(profile, pillsHtml + varPickerHtml);
  }
  document.getElementById("muscleModal").classList.remove("hidden");
}


export function openMuscleModalForDay(mode) {
  const d = appState.currentDay;
  const dayObj = WORKOUT_DB[d];
  const exList = getDayExercises(d);
  const activeMode = mode || "anatomy";
  currentModalMode = activeMode;
  currentModalContext = { type: "day", id: d };

  if (activeMode === "howto" && exList.length) {
    openMuscleModalForEx(exList[0].id, "howto");
    return;
  }

  const agSet = new Set(), sySet = new Set(), anSet = new Set();
  exList.forEach(ex => {
    const p = getBiomechProfileForExercise(ex);
    (p.agonists || []).forEach(m => agSet.add(m));
    (p.synergists || []).forEach(m => sySet.add(m));
    (p.antagonists || []).forEach(m => anSet.add(m));
  });
  agSet.forEach(m => { sySet.delete(m); anSet.delete(m); });
  sySet.forEach(m => anSet.delete(m));

  const firstMain = exList.find(e => !e.id.endsWith("_mob")) || exList[0];
  const firstProf = getBiomechProfileForExercise(firstMain);

  const dayProfile = {
    joint: "Visão Geral do Dia",
    animType: firstProf.animType,
    agonists: [...agSet],
    synergists: [...sySet],
    antagonists: [...anSet],
    agonistText: `Todos os grupamentos principais de ${dayObj.name} (${exList.length} blocos).`,
    synergistText: "Músculos auxiliares e estabilizadores recrutados ao longo da sessão.",
    antagonistText: "Músculos opostos que equilibram as articulações. Toque em qualquer exercício acima para ver o par exato e a animação dele!",
    note: `Mapa consolidado de ${dayObj.name}. Toque em qualquer botão de exercício acima para isolar o Agonista, Antagonista e a animação biomecânica específica.`
  };

  const pillsHtml = `<div class="anat-pills">
    <button type="button" class="anat-pill-btn active" onclick="openMuscleModalForDay('anatomy')">🧍 Visão Geral</button>
    ${exList.map(item => `
      <button type="button" class="anat-pill-btn" onclick="openMuscleModalForEx('${item.id}', 'anatomy')">${item.sheetName.split("(")[0].trim().slice(0, 24)}</button>
    `).join("")}
  </div>`;

  document.getElementById("muscleModalTitle").textContent = `🧬 Mapa Muscular — ${dayObj.name}`;
  document.getElementById("muscleModalSub").textContent = `${exList.length} exercícios • Toque em um exercício para ver a animação ou como fazer`;
  renderMuscleModalContent(dayProfile, pillsHtml);
  document.getElementById("muscleModal").classList.remove("hidden");
}


export function closeMuscleModal() {
  userPinnedVisualMode = false;
  stopMuscleAnimLoop();
  stopPhotoToggleLoop();
  unmountMuscle3D();
  document.getElementById("muscleModal").classList.add("hidden");
}


export function openMuscleModalForWarmupItem(itemId, mode) {
  const fKey = appState.gameWarmupFilter || "qui22";
  const proto = GAME_WARMUP_DB[fKey];
  if (!proto) return;
  const item = proto.items.find(it => it.id === itemId);
  if (!item) return;

  const activeMode = mode || "anatomy";
  currentModalMode = activeMode;
  currentModalContext = { type: "warmup", id: itemId };

  const pillsHtml = `<div class="anat-pills">${proto.items.map(it => `
    <button type="button" class="anat-pill-btn ${it.id === item.id ? "active" : ""}" onclick="openMuscleModalForWarmupItem('${it.id}', '${activeMode}')">${it.name.split("+")[0].trim().slice(0, 26)}</button>
  `).join("")}</div>`;

  if (activeMode === "howto") {
    const warmProfile = WARMUP_BIOMECH[item.id] || BIOMECH_PROFILES.ter_mob;
    document.getElementById("muscleModalTitle").textContent = `🏃🏻‍♂️ Como Fazer — Aquecimento`;
    document.getElementById("muscleModalSub").textContent = item.name;
    userPinnedVisualMode = false;
    renderHowToModalContent({
      pillsHtml,
      isMobility: true,
      optId: item.id,
      illustType: getEquipIllustType({ id: item.id, sheetName: item.name }, null),
      equipLabel: item.muscle,
      steps: getHowToSteps(null, null, item),
      yt: item.yt,
      profile: warmProfile
    });
  } else {
    const profile = WARMUP_BIOMECH[item.id] || BIOMECH_PROFILES.ter_mob;
    document.getElementById("muscleModalTitle").textContent = `🏃🏻‍♂️ Aquecimento: ${item.muscle}`;
    document.getElementById("muscleModalSub").textContent = `${item.phase} • ${item.name}`;
    renderMuscleModalContent(profile, pillsHtml);
  }
  document.getElementById("muscleModal").classList.remove("hidden");
}


export function openMuscleModalForWarmupProtocol(mode) {
  const fKey = appState.gameWarmupFilter || "qui22";
  const proto = GAME_WARMUP_DB[fKey];
  if (!proto) return;

  const activeMode = mode || "anatomy";
  currentModalMode = activeMode;
  currentModalContext = { type: "warmup_proto", id: fKey };

  if (activeMode === "howto" && proto.items.length) {
    openMuscleModalForWarmupItem(proto.items[0].id, "howto");
    return;
  }

  const agSet = new Set(), sySet = new Set(), anSet = new Set();
  proto.items.forEach(it => {
    const p = WARMUP_BIOMECH[it.id] || BIOMECH_PROFILES.ter_mob;
    (p.agonists || []).forEach(m => agSet.add(m));
    (p.synergists || []).forEach(m => sySet.add(m));
    (p.antagonists || []).forEach(m => anSet.add(m));
  });
  agSet.forEach(m => { sySet.delete(m); anSet.delete(m); });
  sySet.forEach(m => anSet.delete(m));

  const firstProf = WARMUP_BIOMECH[proto.items[0]?.id] || BIOMECH_PROFILES.ter_mob;
  const protoProfile = {
    joint: "Protocolo Completo",
    animType: firstProf.animType,
    agonists: [...agSet],
    synergists: [...sySet],
    antagonists: [...anSet],
    agonistText: `Principais regiões ativadas e mobilizadas em ${proto.title}.`,
    synergistText: "Estabilizadores de quadril, core e tornozelo recrutados durante a preparação.",
    antagonistText: "Músculos alongados dinamicamente para prevenir estiramentos no society.",
    note: "Toque em qualquer exercício do protocolo acima para ver a animação individual ou o guia de como fazer."
  };

  const pillsHtml = `<div class="anat-pills">
    <button type="button" class="anat-pill-btn active" onclick="openMuscleModalForWarmupProtocol('anatomy')">🧍 Protocolo Geral</button>
    ${proto.items.map(it => `
      <button type="button" class="anat-pill-btn" onclick="openMuscleModalForWarmupItem('${it.id}', 'anatomy')">${it.name.split("+")[0].trim().slice(0, 24)}</button>
    `).join("")}
  </div>`;

  document.getElementById("muscleModalTitle").textContent = `🏃🏻‍♂️ Músculos do Aquecimento`;
  document.getElementById("muscleModalSub").textContent = proto.title;
  renderMuscleModalContent(protoProfile, pillsHtml);
  document.getElementById("muscleModal").classList.remove("hidden");
}

// === ABA 2: DADOS CORPORAIS ===