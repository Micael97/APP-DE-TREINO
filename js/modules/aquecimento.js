// Aba de aquecimento pré-jogo e recuperação pós-jogo (cards visuais estilo Gym WP com imagem em movimento)
import { GAME_WARMUP_DB } from "../data/aquecimento.js";
import { appState, saveState, showToast } from "../state.js";
import { startInlineTimer } from "./notificacoes.js";

const WARMUP_DB_URLS = [
  "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/dist/exercises.json",
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
];
const WARMUP_IMG_BASE = "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/";
let _warmupPhotoDbPromise = null;
let warmupMotionTimer = null;
let warmupMotionOn = true;
let warmupFrameIdx = 0;

function loadWarmupPhotoDb() {
  if (_warmupPhotoDbPromise) return _warmupPhotoDbPromise;
  _warmupPhotoDbPromise = (async () => {
    for (const url of WARMUP_DB_URLS) {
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
  return _warmupPhotoDbPromise;
}

const WARMUP_PHOTO_QUERIES = {
  q_1: "Kneeling Hip Flexor",
  q_2: "Standing Gastrocnemius Calf Stretch",
  q_3: "Front Leg Raises",
  q_4: "Side Lunge",
  q_5: "High Knee Jog",
  d_1: "World's Greatest Stretch",
  d_2: "Butt Lift (Bridge)",
  d_3: "Standing Hamstring and Calf Stretch",
  d_4: "Lateral Cone Hops",
  d_5: "Front Leg Raises",
  p_1: "Child's Pose",
  p_2: "Kneeling Hip Flexor",
  p_3: "Lying Glute",
  p_4: "Groin and Back Stretch"
};

async function fetchWarmupPhotoUrls(itemId, itemName) {
  const db = await loadWarmupPhotoDb();
  if (!db.length) return [];
  const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const target = norm(WARMUP_PHOTO_QUERIES[itemId] || itemName || "");
  if (!target) return [];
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
  return (match && match.images) ? match.images.slice(0, 2).map(p => WARMUP_IMG_BASE + p) : [];
}

function syncWarmupMotionTimer() {
  if (warmupMotionTimer !== null) {
    clearInterval(warmupMotionTimer);
    warmupMotionTimer = null;
  }
  if (!warmupMotionOn) return;
  warmupMotionTimer = setInterval(() => {
    const imgs = document.querySelectorAll("#gameWarmupList .gwp-poster-img[data-url1]");
    if (!imgs.length) return;
    warmupFrameIdx = warmupFrameIdx === 0 ? 1 : 0;
    imgs.forEach(img => {
      const next = warmupFrameIdx === 1 ? img.dataset.url1 : img.dataset.url0;
      if (next && img.getAttribute("src") !== next) img.src = next;
    });
  }, 1350);
}

if (typeof window !== "undefined") {
  window.toggleWarmupMotion = (ev) => {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    warmupMotionOn = !warmupMotionOn;
    document.querySelectorAll("#gameWarmupList .gwp-hero-motion-btn").forEach(btn => {
      btn.textContent = warmupMotionOn ? "⏸" : "▶";
      btn.title = warmupMotionOn ? "Pausar movimento" : "Ativar movimento";
    });
    syncWarmupMotionTimer();
  };
}

export function setGameWarmupFilter(key) {
  appState.gameWarmupFilter = key;
  saveState(false);
  renderGameWarmup();
}

export function toggleGameWarmupItem(itemId, durationSec, itemName) {
  const key = `w${appState.currentWeek}_${appState.gameWarmupFilter}_${itemId}`;
  appState.gameWarmupDone[key] = !appState.gameWarmupDone[key];
  saveState(true);
  renderGameWarmup();
  if (appState.gameWarmupDone[key] && durationSec > 0) startInlineTimer('warmTimerBtn-' + itemId, durationSec);
}

export function resetGameWarmupChecks() {
  const proto = GAME_WARMUP_DB[appState.gameWarmupFilter];
  if (!proto) return;
  proto.items.forEach(item => delete appState.gameWarmupDone[`w${appState.currentWeek}_${appState.gameWarmupFilter}_${item.id}`]);
  saveState(true);
  renderGameWarmup();
  showToast("↺ Checklist reiniciado!");
}

export function renderGameWarmup() {
  const fKey = appState.gameWarmupFilter || "qui22";
  ["qui22", "dom", "pos"].forEach(k => {
    const p = document.getElementById("gamePill-" + k);
    if (p) p.classList.toggle("active", k === fKey);
  });
  const proto = GAME_WARMUP_DB[fKey];
  if (!proto) return;

  const doneCount = proto.items.filter(it => appState.gameWarmupDone[`w${appState.currentWeek}_${fKey}_${it.id}`]).length;
  const titleEl = document.getElementById("warmupTitleStatus");
  if (titleEl) {
    titleEl.textContent = doneCount === proto.items.length
      ? "✅ Protocolo Concluído!"
      : `Progresso (S${appState.currentWeek}): ${doneCount}/${proto.items.length} concluídos`;
  }
  const subEl = document.getElementById("warmupSubStatus");
  if (subEl) subEl.textContent = proto.title;

  const listEl = document.getElementById("gameWarmupList");
  if (!listEl) return;

  const photoTasks = [];
  listEl.innerHTML = `<div class="alert-banner">${proto.banner}</div>` + proto.items.map((item, idx) => {
    const isDone = !!appState.gameWarmupDone[`w${appState.currentWeek}_${fKey}_${item.id}`];
    const safeName = item.name.replace(/'/g, "\\'");
    const heroImgId = `gwpWarmImg_${fKey}_${item.id}`;
    photoTasks.push({ imgId: heroImgId, itemId: item.id, name: item.name });

    return `
      <div class="ex-card gwp-card ${isDone ? 'gwp-card-done' : ''}">
        <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${isDone ? 100 : 0}%;"></div></div>
        <div class="gwp-hero-box ${isDone ? 'is-done' : ''}" onclick="openMuscleModalForWarmupItem('${item.id}', 'howto')" role="button" tabindex="0" title="Toque para ver foto grande, 3D, 2D e passo a passo">
          <img id="${heroImgId}" class="gwp-poster-img gwp-hero-img" alt="${item.name}" loading="lazy" />
          <div class="gwp-hero-grad"></div>
          <div class="gwp-hero-top">
            <div class="gwp-hero-top-left">
              <span class="gwp-poster-idx">ETAPA ${idx + 1}</span>
              <div class="gwp-badges-row" style="margin-bottom:0;">
                <span class="ex-tag">${item.phase}</span>
                <button type="button" class="ex-muscle-badge" onclick="event.stopPropagation(); openMuscleModalForWarmupItem('${item.id}', 'anatomy')" title="Ver anatomia dos músculos aquecidos">⚽ ${item.muscle}</button>
              </div>
            </div>
            <div class="gwp-hero-top-right">
              <span class="gwp-count-pill ${isDone ? 'done' : ''}">${isDone ? '✓ Feito' : '0/1'}</span>
              <button type="button" class="gwp-hero-motion-btn" onclick="toggleWarmupMotion(event)" title="${warmupMotionOn ? 'Pausar movimento' : 'Ativar movimento'}">${warmupMotionOn ? '⏸' : '▶'}</button>
            </div>
          </div>
          <div class="gwp-poster-play">${isDone ? '✓' : '▶'}</div>
          <div class="gwp-hero-bottom">
            <div class="gwp-hero-title">${item.name}</div>
          </div>
        </div>
        <div class="gwp-card-body">
          <div class="ex-meta gwp-meta-bar">
            <div class="gwp-meta-chips">
              <span class="gwp-meta-chip">🎯 ${item.reps}</span>
              <a class="yt-btn" style="padding:4px 9px; font-size:0.70rem;" href="https://www.youtube.com/results?search_query=${encodeURIComponent(item.yt)}" target="_blank" rel="noopener">▶ Vídeo</a>
            </div>
            <button type="button" class="rest-trigger-btn gwp-rest-btn" id="warmTimerBtn-${item.id}" data-default-label="⏱️ ${item.durationSec}s" onclick="toggleInlineTimer('warmTimerBtn-${item.id}', ${item.durationSec})">⏱️ ${item.durationSec}s</button>
          </div>
          <div class="ex-obs gwp-obs">${item.desc}</div>
          <button type="button" class="done-btn ${isDone ? 'completed' : ''}" style="width:100%; padding:11px; font-size:0.82rem; border-radius:12px; font-weight:800;"
            onclick="toggleGameWarmupItem('${item.id}', ${item.durationSec}, '${safeName}')">
            ${isDone ? '✓ Etapa Concluída' : '⏱️ Concluir & Iniciar Timer (' + item.durationSec + 's)'}
          </button>
        </div>
      </div>
    `;
  }).join("");

  photoTasks.forEach(t => {
    fetchWarmupPhotoUrls(t.itemId, t.name).then(urls => {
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
  syncWarmupMotionTimer();
}