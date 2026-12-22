// Aba de aquecimento pré-jogo e recuperação pós-jogo (cards visuais com recolhimento automático ao concluir)
import { GAME_WARMUP_DB } from "../data/aquecimento.js";
import { appState, saveState, showToast } from "../state.js";
import { startInlineTimer, refreshActiveTimerUIIfRunning } from "./notificacoes.js";
import { hydrateCardPhoto, syncCardMotionTimer, isCardMotionOn } from "./fotos.js";

// Chaves de etapas concluídas que o usuário expandiu manualmente para revisão/edição
const expandedDoneWarmupKeys = new Set();

function getWarmupItemKey(fKey, itemId) {
  return `w${appState.currentWeek}_${fKey}_${itemId}`;
}

export function setGameWarmupFilter(key) {
  appState.gameWarmupFilter = key;
  saveState(false);
  renderGameWarmup();
}

export function toggleGameWarmupItem(itemId, durationSec, itemName) {
  const fKey = appState.gameWarmupFilter || "qui22";
  const key = getWarmupItemKey(fKey, itemId);
  const nowDone = !appState.gameWarmupDone[key];
  appState.gameWarmupDone[key] = nowDone;
  // Ao concluir, recolhe automaticamente; ao desmarcar, garante que volte expandido
  expandedDoneWarmupKeys.delete(key);
  saveState(true);
  renderGameWarmup();
  if (nowDone) {
    showToast(`✅ Etapa concluída e recolhida: ${itemName}`);
    if (durationSec > 0) startInlineTimer("warmTimerBtn-" + itemId, durationSec);
  }
}

export function toggleCompletedWarmupCard(key) {
  if (expandedDoneWarmupKeys.has(key)) expandedDoneWarmupKeys.delete(key);
  else expandedDoneWarmupKeys.add(key);
  renderGameWarmup();
}

export function toggleAllCompletedWarmupCards() {
  const fKey = appState.gameWarmupFilter || "qui22";
  const proto = GAME_WARMUP_DB[fKey];
  if (!proto) return;
  const doneKeys = proto.items
    .map(it => getWarmupItemKey(fKey, it.id))
    .filter(k => !!appState.gameWarmupDone[k]);
  if (!doneKeys.length) return;
  const allExpanded = doneKeys.every(k => expandedDoneWarmupKeys.has(k));
  if (allExpanded) doneKeys.forEach(k => expandedDoneWarmupKeys.delete(k));
  else doneKeys.forEach(k => expandedDoneWarmupKeys.add(k));
  renderGameWarmup();
}

export function resetGameWarmupChecks() {
  const fKey = appState.gameWarmupFilter || "qui22";
  const proto = GAME_WARMUP_DB[fKey];
  if (!proto) return;
  proto.items.forEach(item => {
    const k = getWarmupItemKey(fKey, item.id);
    delete appState.gameWarmupDone[k];
    expandedDoneWarmupKeys.delete(k);
  });
  saveState(true);
  renderGameWarmup();
  showToast("↺ Checklist reiniciado!");
}

export function startNextWarmupStep() {
  const fKey = appState.gameWarmupFilter || "qui22";
  const proto = GAME_WARMUP_DB[fKey];
  if (!proto) return;
  const nextItem = proto.items.find(it => !appState.gameWarmupDone[getWarmupItemKey(fKey, it.id)]);
  if (!nextItem) {
    showToast("✅ Todas as etapas deste protocolo já foram concluídas!");
    return;
  }
  const timerBtn = document.getElementById("warmTimerBtn-" + nextItem.id);
  if (timerBtn) {
    const card = timerBtn.closest(".ex-card");
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  startInlineTimer("warmTimerBtn-" + nextItem.id, nextItem.durationSec || 45);
  showToast(`▶ Iniciado: ${nextItem.name} (${nextItem.durationSec}s)`);
}

export function renderGameWarmup() {
  const fKey = appState.gameWarmupFilter || "qui22";
  const todayDow = new Date().getDay();
  ["qui22", "dom", "pos"].forEach(k => {
    const p = document.getElementById("gamePill-" + k);
    if (p) {
      p.classList.toggle("active", k === fKey);
      const isTodayGame = (k === "qui22" && todayDow === 4) || (k === "dom" && todayDow === 0);
      p.classList.toggle("today-game-pill", isTodayGame);
    }
  });
  const proto = GAME_WARMUP_DB[fKey];
  if (!proto) return;

  const doneKeys = proto.items
    .map(it => getWarmupItemKey(fKey, it.id))
    .filter(k => !!appState.gameWarmupDone[k]);
  const doneCount = doneKeys.length;
  const allExpanded = doneCount > 0 && doneKeys.every(k => expandedDoneWarmupKeys.has(k));

  const remainingSec = proto.items
    .filter(it => !appState.gameWarmupDone[getWarmupItemKey(fKey, it.id)])
    .reduce((acc, it) => acc + (Number(it.durationSec) || 45), 0);
  const remLabel = remainingSec === 0
    ? "Tudo concluído!"
    : (remainingSec >= 60 ? `⏱️ Restam ~${Math.ceil(remainingSec / 60)} min` : `⏱️ Restam ${remainingSec}s`);

  const titleEl = document.getElementById("warmupTitleStatus");
  if (titleEl) {
    titleEl.textContent = doneCount === proto.items.length
      ? "✅ Protocolo Concluído!"
      : `Progresso (S${appState.currentWeek}): ${doneCount}/${proto.items.length} • ${remLabel}`;
  }
  const subEl = document.getElementById("warmupSubStatus");
  if (subEl) subEl.textContent = proto.title;

  const nextBtn = document.getElementById("warmupNextStepBtn");
  if (nextBtn) {
    nextBtn.classList.toggle("hidden", doneCount === proto.items.length);
  }

  const listEl = document.getElementById("gameWarmupList");
  if (!listEl) return;

  const motionOn = isCardMotionOn();
  const photoTasks = [];

  const doneToolbarHtml = doneCount > 0 ? `
    <div class="gwp-done-toolbar">
      <span class="gwp-done-toolbar-info">✅ ${doneCount}/${proto.items.length} etapas concluídas</span>
      <button type="button" class="gwp-done-toolbar-btn" onclick="toggleAllCompletedWarmupCards()">
        ${allExpanded ? "▴ Recolher concluídas" : "▾ Expandir concluídas"}
      </button>
    </div>
  ` : "";

  listEl.innerHTML = `<div class="alert-banner">${proto.banner}</div>${doneToolbarHtml}` + proto.items.map((item, idx) => {
    const itemKey = getWarmupItemKey(fKey, item.id);
    const isDone = !!appState.gameWarmupDone[itemKey];
    const isCollapsed = isDone && !expandedDoneWarmupKeys.has(itemKey);
    const safeName = item.name.replace(/'/g, "\\'");
    const heroImgId = `gwpWarmImg_${fKey}_${item.id}`;
    photoTasks.push({ imgId: heroImgId, itemId: item.id, name: item.name });

    const doneBarHtml = isDone ? `
      <div class="gwp-done-bar" onclick="toggleCompletedWarmupCard('${itemKey}')" role="button" tabindex="0" aria-expanded="${!isCollapsed}">
        <span class="gwp-done-bar-check">✓</span>
        <span class="gwp-done-bar-info">
          <span class="gwp-done-bar-title">Etapa ${idx + 1} • ${item.name}</span>
          <span class="gwp-done-bar-meta">${item.reps} • ${item.muscle}</span>
        </span>
        <button type="button" class="gwp-done-timer-pill" data-timer-mirror="warmTimerBtn-${item.id}" data-default-label="" onclick="event.stopPropagation(); toggleInlineTimer('warmTimerBtn-${item.id}', ${item.durationSec})"></button>
        <span class="gwp-done-bar-toggle">${isCollapsed ? "Ver ▾" : "Ocultar ▴"}</span>
      </div>
    ` : "";

    return `
      <div class="ex-card gwp-card ${isDone ? "gwp-card-done" : ""} ${isCollapsed ? "gwp-card-collapsed" : ""}">
        <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${isDone ? 100 : 0}%;"></div></div>
        ${doneBarHtml}
        <div class="gwp-card-collapsible">
          <div class="gwp-hero-box ${isDone ? "is-done" : ""}" onclick="openMuscleModalForWarmupItem('${item.id}', 'howto')" role="button" tabindex="0" title="Toque para ver foto grande, 3D, 2D e passo a passo">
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
                <span class="gwp-count-pill ${isDone ? "done" : ""}">${isDone ? "✓ Feito" : "0/1"}</span>
                <button type="button" class="gwp-hero-motion-btn" onclick="toggleCardMotion(event)" title="${motionOn ? "Pausar movimento" : "Ativar movimento"}">${motionOn ? "⏸" : "▶"}</button>
              </div>
            </div>
            <div class="gwp-poster-play">${isDone ? "✓" : "▶"}</div>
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
            <button type="button" class="done-btn ${isDone ? "completed" : ""}" style="width:100%; padding:11px; font-size:0.82rem; border-radius:12px; font-weight:800;"
              onclick="toggleGameWarmupItem('${item.id}', ${item.durationSec}, '${safeName}')">
              ${isDone ? "↺ Desmarcar Etapa Concluída" : "⏱️ Concluir & Iniciar Timer (" + item.durationSec + "s)"}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  photoTasks.forEach(t => hydrateCardPhoto(t.imgId, t.itemId, t.name));
  syncCardMotionTimer();
  refreshActiveTimerUIIfRunning();
}