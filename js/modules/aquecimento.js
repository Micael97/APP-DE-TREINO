// Aba de aquecimento pré-jogo e recuperação pós-jogo
import { GAME_WARMUP_DB } from "../data/aquecimento.js";
import { appState, saveState, showToast } from "../state.js";
import { startInlineTimer } from "./notificacoes.js";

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
  const doneCount = proto.items.filter(it => appState.gameWarmupDone[`w${appState.currentWeek}_${fKey}_${it.id}`]).length;
  document.getElementById("warmupTitleStatus").textContent = doneCount === proto.items.length
    ? "✅ Protocolo Concluído!"
    : `Progresso (S${appState.currentWeek}): ${doneCount}/${proto.items.length} concluídos`;
  document.getElementById("warmupSubStatus").textContent = proto.title;

  document.getElementById("gameWarmupList").innerHTML = `<div class="alert-banner">${proto.banner}</div>` + proto.items.map(item => {
    const isDone = !!appState.gameWarmupDone[`w${appState.currentWeek}_${fKey}_${item.id}`];
    const safeName = item.name.replace(/'/g, "\'");
    return `
      <div class="ex-card" style="${isDone ? 'border-color:var(--success);background:linear-gradient(180deg, rgba(16,185,129,0.08) 0%, var(--card) 100%);' : ''}">
        <div class="ex-header">
          <div>
            <span class="ex-tag">${item.phase}</span>
            <button type="button" class="ex-muscle-badge" onclick="openMuscleModalForWarmupItem('${item.id}', 'anatomy')" title="Ver anatomia dos músculos aquecidos">⚽ ${item.muscle} ⓘ</button><button type="button" class="ex-howto-badge" onclick="openMuscleModalForWarmupItem('${item.id}', 'howto')" title="Ver imagem e passo a passo">🖼️ Como Fazer</button>
            <div class="ex-title">${item.name}</div>
          </div>
          <a class="yt-btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(item.yt)}" target="_blank" rel="noopener">▶ Vídeo</a>
        </div>
        <div class="ex-meta">
          <span>Meta: <b>${item.reps}</b></span>
          <button type="button" class="rest-trigger-btn" id="warmTimerBtn-${item.id}" data-default-label="⏱️ ${item.durationSec}s" onclick="toggleInlineTimer('warmTimerBtn-${item.id}', ${item.durationSec})">⏱️ ${item.durationSec}s</button>
        </div>
        <div class="ex-obs">${item.desc}</div>
        <button type="button" class="done-btn ${isDone ? 'completed' : ''}" style="width:100%;padding:9px;font-size:0.8rem;"
          onclick="toggleGameWarmupItem('${item.id}', ${item.durationSec}, '${safeName}')">
          ${isDone ? '✓ Etapa Concluída' : '⏱️ Concluir & Iniciar Timer (' + item.durationSec + 's)'}
        </button>
      </div>
    `;
  }).join("");
}

