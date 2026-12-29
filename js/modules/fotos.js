// Módulo centralizado de fotos reais dos exercícios (free-exercise-db), cache e animação de frames
const PHOTO_DB_URLS = [
  "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/dist/exercises.json",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
];
export const PHOTO_IMG_BASE = "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/";

// Mapeamento exato e verificado visualmente contra yuhonas/free-exercise-db (treino + mobilidade + aquecimento)
export const EXERCISE_PHOTO_QUERIES = {
  // === SEGUNDA (Superiores A) ===
  rolo: "Rhomboids-SMR",
  rot4: "Cat Stretch",
  disloc: "Round The World Shoulder Stretch",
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
  pux_neut: "V-Bar Pulldown",
  ele_halt_sent: "Seated Side Lateral Raise",
  ele_polia: "Standing Low-Pulley Deltoid Raise",
  ele_maq_pan: "Seated Side Lateral Raise",
  ele_halt_pe: "Side Lateral Raise",
  tri_testa_halt: "Lying Dumbbell Tricep Extension",
  tri_testa_polia: "Cable Lying Triceps Extension",
  tri_testa_w: "EZ-Bar Skullcrusher",
  tri_franc_polia: "Cable Rope Overhead Triceps Extension",
  tri_maq_merg: "Dip Machine",
  tri_polia_uni: "Cable One Arm Tricep Extension",
  bic_halt_sent: "Alternate Incline Dumbbell Curl",
  bic_mart_sent: "Incline Hammer Curls",
  bic_polia: "Standing Biceps Cable Curl",
  bic_bar_w: "EZ-Bar Curl",

  // === TERÇA (Inferiores A) ===
  mob_torn: "Standing Soleus And Achilles Stretch",
  mob_9090: "Seated Spinal Twist",
  mob_band: "Monster Walk",
  aga_hack: "Hack Squat",
  aga_pend: "Narrow Stance Hack Squats",
  aga_belt: "Leverage Deadlift",
  aga_livre: "Barbell Full Squat",
  pos_hip_maq: "Barbell Hip Thrust",
  pos_hip_bar: "Barbell Hip Thrust",
  pos_hip_smith: "Barbell Hip Thrust",
  pos_rdl_bar: "Romanian Deadlift",
  pos_rdl_halt: "Stiff-Legged Dumbbell Deadlift",
  leg_45: "Leg Press",
  leg_horiz: "Narrow Stance Leg Press",
  leg_art: "Leg Press",
  fle_mesa: "Lying Leg Curls",
  fle_unilat: "Standing Leg Curl",
  pan_leg45: "Calf Press On The Leg Press Machine",
  pan_leg_h: "Calf Press",
  pan_sent: "Seated Calf Raise",
  pan_pe_maq: "Standing Calf Raises",
  pan_smith: "Smith Machine Calf Raise",
  cor_birddog: "Glute Kickback",
  cor_sideplank: "Side Bridge",
  cor_deadbug: "Dead Bug",
  cor_abd_maq: "Ab Crunch Machine",
  cor_infra_par: "Knee/Hip Raise On Parallel Bars",
  cor_roda: "Ab Roller",
  cor_prancha: "Plank",

  // === QUINTA (Superiores B + Priming) ===
  qui_psoas: "Kneeling Hip Flexor",
  qui_cossack: "Groiners",
  qui_escap: "Band Pull Apart",
  qui_sup_halt: "Incline Dumbbell Press",
  qui_sup_maq: "Leverage Incline Chest Press",
  qui_sup_smith: "Smith Machine Incline Bench Press",
  qui_bar_livre: "Pullups",
  qui_bar_grav: "Band Assisted Pull-Up",
  qui_pux_art: "Leverage High Row",
  qui_rem_serr: "One-Arm Dumbbell Row",
  qui_rem_maq_uni: "Leverage Iso Row",
  qui_rem_baixa: "Seated Cable Rows",
  qui_cru_maq: "Reverse Machine Flyes",
  qui_cru_pol: "Cable Rear Delt Fly",
  qui_facepull: "Face Pull",
  qui_ele_pol: "Standing Low-Pulley Deltoid Raise",
  qui_ele_maq: "Seated Side Lateral Raise",
  qui_ele_halt: "Seated Side Lateral Raise",
  qui_bic_inc: "Incline Dumbbell Curl",
  qui_bic_scott_m: "Machine Preacher Curls",
  qui_bic_scott_w: "Preacher Curl",
  qui_bic_bay: "Standing One-Arm Cable Curl",
  qui_bic_corda: "Cable Hammer Curls - Rope Attachment",
  qui_tri_corda: "Triceps Pushdown - Rope Attachment",
  qui_tri_barra_v: "Triceps Pushdown - V-Bar Attachment",

  // === SEXTA (Inferiores B - Pós-Jogo) ===
  sex_lib_mio: "Quadriceps-SMR",
  sex_cat_cow: "Cat Stretch",
  sex_wgs: "World's Greatest Stretch",
  sex_leg_uni_45: "Leg Press",
  sex_leg_uni_h: "Narrow Stance Leg Press",
  sex_bulg_apoio: "Split Squat with Dumbbells",
  sex_bulg_halt: "Split Squat with Dumbbells",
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
  sex_pal_ajo: "Pallof Press With Rotation",
  sex_woodchop: "Standing Cable Wood Chop",
  sex_abd_maq: "Ab Crunch Machine",

  // === AQUECIMENTO PRÉ-JOGO & RECUPERAÇÃO PÓS-JOGO ===
  q_1: "Kneeling Hip Flexor",
  q_2: "Standing Soleus And Achilles Stretch",
  q_3: "Front Leg Raises",
  q_4: "Groiners",
  q_5: "Fast Skipping",
  d_1: "World's Greatest Stretch",
  d_2: "Butt Lift (Bridge)",
  d_3: "Single Leg Butt Kick",
  d_4: "Lateral Cone Hops",
  d_5: "Front Leg Raises",
  p_1: "Child's Pose",
  p_2: "Kneeling Hip Flexor",
  p_3: "Ankle On The Knee",
  p_4: "Groin and Back Stretch"
};

// Ordem preferencial de frames quando o frame 0 do banco mostra apenas preparação
const PHOTO_FRAME_ORDER = {
  cor_prancha: [1],
  sex_bulg_apoio: [1, 0],
  sex_bulg_halt: [1, 0],
  sex_bulg_smith: [1, 0]
};

export const ILLUST_FALLBACK_QUERY = {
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
  rdl: "Stiff-Legged Dumbbell Deadlift",
  leg_press: "Leg Press",
  leg_extension: "Leg Extensions",
  leg_curl: "Seated Leg Curl",
  adductor: "Thigh Adductor",
  calf_raise: "Seated Calf Raise",
  bulgarian: "Split Squat with Dumbbells",
  core_plank: "Plank",
  pallof: "Pallof Press",
  foam_roller: "Rhomboids-SMR"
};

let _photoDbPromise = null;
const _resolvedEntryCache = new Map();

export function normPhotoQuery(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function loadExercisePhotoDb() {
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
    _photoDbPromise = null;
    return [];
  })();
  return _photoDbPromise;
}

export function findExercisePhotoEntry(db, optId, equipLabel, illustType) {
  if (!Array.isArray(db) || !db.length) return null;
  const target = EXERCISE_PHOTO_QUERIES[optId] || ILLUST_FALLBACK_QUERY[illustType] || equipLabel || "";
  const tNorm = normPhotoQuery(target);
  if (!tNorm) return null;

  // 1) Correspondência exata normalizada
  const exact = db.find(e => e.images && e.images.length && normPhotoQuery(e.name) === tNorm);
  if (exact) return exact;

  // 2) Substring completa
  const sub = db.find(e => e.images && e.images.length && (normPhotoQuery(e.name).includes(tNorm) || tNorm.includes(normPhotoQuery(e.name))));
  if (sub) return sub;

  // 3) Sobreposição conservadora de tokens (evita matches aleatórios com apenas 1 palavra)
  const tokens = tNorm.split(" ").filter(w => w.length > 2);
  if (!tokens.length) return null;
  const minTokensRequired = tokens.length >= 2 ? Math.ceil(tokens.length * 0.6) : 1;
  let best = null;
  let bestMatches = 0;
  for (const e of db) {
    if (!e.images || !e.images.length) continue;
    const eWords = new Set(normPhotoQuery(e.name).split(" "));
    let matched = 0;
    for (const tk of tokens) {
      if (eWords.has(tk)) matched++;
    }
    if (matched > bestMatches) {
      bestMatches = matched;
      best = e;
    }
  }
  return bestMatches >= minTokensRequired ? best : null;
}

function getCacheKey(optId, equipLabel, illustType) {
  return `${optId || ""}|${illustType || ""}|${EXERCISE_PHOTO_QUERIES[optId] ? "" : (equipLabel || "")}`;
}

function buildOrderedPhotoUrls(entry, optId) {
  if (!entry || !entry.images || !entry.images.length) return [];
  const customOrder = PHOTO_FRAME_ORDER[optId];
  if (Array.isArray(customOrder) && customOrder.length) {
    const picked = customOrder
      .map(idx => entry.images[idx])
      .filter(Boolean)
      .map(p => PHOTO_IMG_BASE + p);
    if (picked.length) return picked;
  }
  return entry.images.slice(0, 2).map(p => PHOTO_IMG_BASE + p);
}

export function getCachedExercisePhotoUrls(optId, equipLabel, illustType) {
  const key = getCacheKey(optId, equipLabel, illustType);
  const cached = _resolvedEntryCache.get(key);
  return buildOrderedPhotoUrls(cached, optId);
}

export async function getExercisePhotoEntry(optId, equipLabel, illustType) {
  const key = getCacheKey(optId, equipLabel, illustType);
  if (_resolvedEntryCache.has(key)) return _resolvedEntryCache.get(key);
  const db = await loadExercisePhotoDb();
  const entry = findExercisePhotoEntry(db, optId, equipLabel, illustType);
  if (db.length) _resolvedEntryCache.set(key, entry || null);
  return entry;
}

export async function getExercisePhotoUrls(optId, equipLabel, illustType) {
  const entry = await getExercisePhotoEntry(optId, equipLabel, illustType);
  return buildOrderedPhotoUrls(entry, optId);
}

function applyPhotoUrlsToImg(imgEl, urls) {
  if (!imgEl || !urls || !urls.length) return;
  const currentUrl = cardMotionFrameIdx === 1 && urls[1] ? urls[1] : urls[0];
  imgEl.src = currentUrl;
  imgEl.dataset.url0 = urls[0];
  if (urls[1]) {
    imgEl.dataset.url1 = urls[1];
    const pre = new Image();
    pre.src = urls[1];
  } else {
    delete imgEl.dataset.url1;
  }
  imgEl.classList.add("loaded");
}

export function hydrateCardPhoto(imgId, optId, equipLabel, illustType) {
  const targetKey = getCacheKey(optId, equipLabel, illustType);
  const initialEl = document.getElementById(imgId);
  if (initialEl) initialEl.dataset.photoKey = targetKey;

  const cached = getCachedExercisePhotoUrls(optId, equipLabel, illustType);
  if (cached && cached.length) {
    if (initialEl) applyPhotoUrlsToImg(initialEl, cached);
    return;
  }
  getExercisePhotoUrls(optId, equipLabel, illustType).then(urls => {
    const imgEl = document.getElementById(imgId);
    if (imgEl && imgEl.dataset.photoKey === targetKey && urls && urls.length) {
      applyPhotoUrlsToImg(imgEl, urls);
    }
  }).catch(() => {});
}

// === CONTROLADOR ÚNICO DE ANIMAÇÃO DOS CARDS (EVITA TIMERS DUPLICADOS) ===
let cardMotionTimer = null;
let cardMotionOn = true;
let cardMotionFrameIdx = 0;

export function isCardMotionOn() {
  return cardMotionOn;
}

export function syncCardMotionTimer() {
  if (cardMotionTimer !== null) {
    clearInterval(cardMotionTimer);
    cardMotionTimer = null;
  }
  if (!cardMotionOn) return;
  cardMotionTimer = setInterval(() => {
    const imgs = document.querySelectorAll(".gwp-poster-img[data-url1]");
    if (!imgs.length) return;
    cardMotionFrameIdx = cardMotionFrameIdx === 0 ? 1 : 0;
    imgs.forEach(img => {
      // Pula imagens dentro de cards colapsados ou abas ocultas
      if (img.offsetParent === null) return;
      const next = cardMotionFrameIdx === 1 ? img.dataset.url1 : img.dataset.url0;
      if (next && img.getAttribute("src") !== next) img.src = next;
    });
  }, 1350);
}

export function toggleCardMotion(ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  cardMotionOn = !cardMotionOn;
  document.querySelectorAll(".gwp-hero-motion-btn").forEach(btn => {
    btn.textContent = cardMotionOn ? "⏸" : "▶";
    btn.title = cardMotionOn ? "Pausar movimento" : "Ativar movimento";
  });
  syncCardMotionTimer();
}
