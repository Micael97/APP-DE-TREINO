// Aba de desempenho: gráficos SVG, métricas por grupo/semana e exclusão seletiva de histórico
import { WORKOUT_DB } from "../data/treinos.js";
import {
  appState,
  saveState,
  showToast,
  formatDateBr,
  getSessionKey,
  getSessionObj,
  getDayExercises,
  getOptionsForEx,
  getLogKey,
  getAllKnownWeeks,
  getRecentWeekWindow,
  getWeekSortScore,
  recordDeletedKey,
  parseNum,
  parseRepsNumber,
  getCanonicalMuscleGroup,
  escapeHtml
} from "../state.js";
import { renderAll } from "./treino.js";
import { renderSheetsManager } from "./gerenciar.js";
import { getCardioEntry, getCardioMachineLabel } from "./cardio.js";
import { renderPerformanceEvaluation } from "./avaliacao.js";

export function renderSvgHorizontalBars(containerId, labels, values, colors, unit = "kg") {
  const el = document.getElementById(containerId);
  if (!el) return;
  const maxVal = Math.max(...values, 1);
  const rowH = 26;
  const padTop = 8, padBot = 8;
  const labelW = 128, rightW = 58, chartW = 360;
  const barMaxW = chartW - labelW - rightW;
  const h = padTop + labels.length * rowH + padBot;

  let rows = "";
  labels.forEach((lbl, i) => {
    const val = Number(values[i]) || 0;
    const y = padTop + i * rowH;
    const bw = val > 0 ? Math.max(4, (val / maxVal) * barMaxW) : 0;
    const col = Array.isArray(colors) ? colors[i % colors.length] : colors;
    const shortLbl = escapeHtml(lbl.length > 18 ? lbl.slice(0, 17) + "…" : lbl);
    const valTxt = val > 0 ? `${val.toLocaleString("pt-BR")} ${escapeHtml(unit)}` : "0";
    rows += `
      <text x="${labelW - 6}" y="${y + 15}" text-anchor="end" fill="#cbd5e1" font-size="10.5" font-weight="700">${shortLbl}</text>
      <rect x="${labelW}" y="${y + 4}" width="${barMaxW}" height="15" rx="4" fill="rgba(51,65,85,0.45)"/>
      ${bw > 0 ? `<rect x="${labelW}" y="${y + 4}" width="${bw.toFixed(1)}" height="15" rx="4" fill="${col}"/>` : ""}
      <text x="${labelW + barMaxW + 6}" y="${y + 15}" text-anchor="start" fill="${val > 0 ? '#f8fafc' : '#64748b'}" font-size="10" font-weight="800">${valTxt}</text>
    `;
  });

  el.innerHTML = `<svg viewBox="0 0 ${chartW} ${h}" role="img" aria-label="Gráfico de barras">${rows}</svg>`;
}

let radarMetricMode = "series"; // "series" | "peso" | "exercicios"
let selectedRadarAxisIdx = null;

export function setRadarMetricMode(mode) {
  radarMetricMode = mode || "series";
  renderPerformanceTab();
}

export function selectRadarAxis(idx) {
  selectedRadarAxisIdx = Number(idx);
  renderPerformanceTab();
}

export function renderSvgRadarChart(containerId, axesConfig, values, setsList, maxWeightsList, activeIdx, isUserSelected) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const w = 360, h = 312;
  const cx = 180, cy = 156;
  const R = 86;
  const n = axesConfig.length;
  const maxVal = Math.max(...values, 1);
  const hasAnyData = values.some(v => v > 0);

  let bg = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#232834" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>`;
  for (let ring = 1; ring <= 3; ring++) {
    const rr = (R * ring) / 4;
    bg += `<circle cx="${cx}" cy="${cy}" r="${rr.toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>`;
  }

  let spokes = "";
  let labelsSvg = "";
  const pts = [];
  const dots = [];

  for (let i = 0; i < n; i++) {
    const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / n;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const xEnd = cx + R * cosA;
    const yEnd = cy + R * sinA;
    const isSel = i === activeIdx;

    spokes += `<line x1="${cx}" y1="${cy}" x2="${xEnd.toFixed(1)}" y2="${yEnd.toFixed(1)}" stroke="${isSel ? 'rgba(0,208,132,0.55)' : 'rgba(255,255,255,0.07)'}" stroke-width="${isSel ? 1.8 : 1}"/>`;

    const lblR = R + 23;
    const lx = cx + lblR * cosA;
    const ly = cy + lblR * sinA + (Math.abs(sinA) < 0.2 ? 3.5 : (sinA > 0 ? 7 : -2));
    let anchor = "middle";
    if (cosA > 0.25) anchor = "start";
    else if (cosA < -0.25) anchor = "end";
    const lxAdj = anchor === "start" ? lx - 4 : (anchor === "end" ? lx + 4 : lx);

    labelsSvg += `
      <g onclick="selectRadarAxis(${i})" style="cursor:pointer;">
        <text x="${lxAdj.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" fill="${isSel ? '#00d084' : '#cbd5e1'}" font-size="${isSel ? '10.2' : '9.3'}" font-weight="${isSel ? '900' : '700'}" letter-spacing="0.35">${escapeHtml(axesConfig[i].label)}</text>
      </g>`;

    const rawVal = Number(values[i]) || 0;
    const ratio = hasAnyData ? (rawVal > 0 ? 0.16 + 0.76 * (rawVal / maxVal) : 0.06) : 0.06;
    const px = cx + R * ratio * cosA;
    const py = cy + R * ratio * sinA;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);

    dots.push(`
      <g onclick="selectRadarAxis(${i})" style="cursor:pointer;">
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="12" fill="transparent"/>
        ${isSel ? `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7.5" fill="rgba(0,208,132,0.22)" stroke="#00d084" stroke-width="1.4"/>` : ""}
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isSel ? 4.6 : (rawVal > 0 ? 3.5 : 2.2)}" fill="${isSel ? '#00d084' : '#f43f5e'}" stroke="#fff" stroke-width="1.1"/>
      </g>`);
  }

  const polySvg = hasAnyData
    ? `<polygon points="${pts.join(" ")}" fill="rgba(244,63,94,0.22)" stroke="#f43f5e" stroke-width="2.5" stroke-linejoin="round"/>${dots.join("")}`
    : `<circle cx="${cx}" cy="${cy}" r="5" fill="rgba(244,63,94,0.35)" stroke="#f43f5e" stroke-width="1.8"/>${dots.join("")}`;

  const selName = axesConfig[activeIdx] ? axesConfig[activeIdx].display : "Sem registros";
  const selSets = Number(setsList[activeIdx]) || 0;
  const selMaxW = Number(maxWeightsList[activeIdx]) || 0;

  el.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:10px;">
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfico radar de métricas de treino" style="width:100%; max-width:360px; margin:0 auto; display:block;">
        ${bg}
        ${spokes}
        ${polySvg}
        ${labelsSvg}
      </svg>
      <div style="background:rgba(255,255,255,0.045); border:1px solid rgba(0,208,132,0.28); border-radius:14px; padding:12px 14px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <div>
          <div style="font-size:0.70rem; color:#8b9bb0; font-weight:700; margin-bottom:2px;">${isUserSelected ? "Grupo selecionado" : "Destaque do período"} • toque no radar</div>
          <div style="font-size:1.06rem; color:#f8fafc; font-weight:900; line-height:1.2;">${escapeHtml(selName)}</div>
        </div>
        <div style="display:flex; gap:14px; align-items:center;">
          <div style="text-align:right;">
            <div style="font-size:1.28rem; color:#00d084; font-weight:900; line-height:1.1;">${selSets}</div>
            <div style="font-size:0.68rem; color:#94a3b8; font-weight:700;">Séries</div>
          </div>
          <div style="width:1px; height:28px; background:rgba(148,163,184,0.22);"></div>
          <div style="text-align:right;">
            <div style="font-size:1.28rem; color:#f8fafc; font-weight:900; line-height:1.1;">${selMaxW > 0 ? selMaxW + " kg" : "0 kg"}</div>
            <div style="font-size:0.68rem; color:#94a3b8; font-weight:700;">Maior peso</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function ensureRadarCardDom() {
  let card = document.getElementById("perfRadarCard");
  if (!card) {
    const tab = document.getElementById("tab-desempenho");
    const grid = tab ? tab.querySelector(".charts-grid") : null;
    if (!grid) return null;
    card = document.createElement("div");
    card.id = "perfRadarCard";
    card.className = "card-box";
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
        <h3 style="margin:0; display:flex; align-items:center; gap:7px; font-size:1rem;">
          <span style="font-size:1.1rem;">⏱️</span> Métricas de treino
        </h3>
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button type="button" id="radarBtnSeries" class="anat-pill-btn active" style="padding:4px 9px; font-size:0.70rem;" onclick="setRadarMetricMode('series')">Séries</button>
          <button type="button" id="radarBtnPeso" class="anat-pill-btn" style="padding:4px 9px; font-size:0.70rem;" onclick="setRadarMetricMode('peso')">Maior Peso</button>
          <button type="button" id="radarBtnExercicios" class="anat-pill-btn" style="padding:4px 9px; font-size:0.70rem;" onclick="setRadarMetricMode('exercicios')">Exercícios</button>
        </div>
      </div>
      <div class="svg-chart-box" id="chartMuscleRadar"></div>
    `;
    grid.insertBefore(card, grid.firstChild);
  }
  const bSe = document.getElementById("radarBtnSeries");
  const bPe = document.getElementById("radarBtnPeso");
  const bEx = document.getElementById("radarBtnExercicios");
  if (bSe) bSe.classList.toggle("active", radarMetricMode === "series");
  if (bPe) bPe.classList.toggle("active", radarMetricMode === "peso");
  if (bEx) bEx.classList.toggle("active", radarMetricMode === "exercicios");
  return card;
}

export function renderSvgMultiLineChart(containerId, labels, seriesList, unit = "kg") {
  const el = document.getElementById(containerId);
  if (!el) return;
  const w = 360, h = 205;
  const padL = 32, padR = 24, padT = 24, padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const n = Math.max(labels.length, 1);

  const allVals = [];
  seriesList.forEach(s => s.values.forEach(v => { if (Number(v) > 0) allVals.push(Number(v)); }));
  const maxVal = Math.max(...allVals, 1);

  let grid = "";
  for (let g = 0; g <= 3; g++) {
    const gy = padT + (plotH * g) / 3;
    const gVal = Math.round(maxVal * (1 - g / 3));
    grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="rgba(51,65,85,0.45)" stroke-dasharray="3,3"/>`;
    grid += `<text x="${padL - 5}" y="${(gy + 3).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="8.5" font-weight="700">${gVal}</text>`;
  }

  let xLabels = "";
  labels.forEach((lbl, i) => {
    const x = n === 1 ? padL + plotW / 2 : padL + (plotW * i) / (n - 1);
    xLabels += `<text x="${x.toFixed(1)}" y="${h - 9}" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">${escapeHtml(lbl)}</text>`;
  });

  const safeUnit = escapeHtml(unit || "");
  let paths = "";
  let dots = "";
  seriesList.forEach((s, sIdx) => {
    const pts = [];
    s.values.forEach((v, i) => {
      const val = Number(v) || 0;
      if (val <= 0) return;
      const x = n === 1 ? padL + plotW / 2 : padL + (plotW * i) / (n - 1);
      const y = padT + plotH - (val / maxVal) * plotH;
      pts.push({ x, y, val });
    });
    if (pts.length >= 2) {
      paths += `<polyline fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="${pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}"/>`;
    }
    pts.forEach(p => {
      const rawDy = (sIdx % 2 === 0) ? -7 : 13;
      const labelY = Math.max(12, Math.min(padT + plotH - 2, p.y + rawDy));
      dots += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.2" fill="${s.color}" stroke="#0a0e13" stroke-width="1.5"/>`;
      dots += `<text x="${p.x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="${s.color}" font-size="8.8" font-weight="800">${p.val}${safeUnit}</text>`;
    });
  });

  const emptyNote = allVals.length === 0
    ? `<text x="${w / 2}" y="${padT + plotH / 2}" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">Sem cargas registradas nessas semanas</text>`
    : "";

  const legendHtml = `
    <div style="display:flex; flex-direction:column; gap:6px; margin-top:10px; padding-top:8px; border-top:1px solid rgba(51,65,85,0.55);">
      ${seriesList.map(s => {
        const best = Math.max(...s.values.map(v => Number(v) || 0), 0);
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:0.74rem; background:rgba(255,255,255,0.03); border:1px solid rgba(51,65,85,0.5); border-radius:8px; padding:6px 9px;">
            <div style="display:flex; align-items:center; gap:7px; min-width:0;">
              <span style="width:10px; height:10px; border-radius:50%; background:${s.color}; flex-shrink:0; box-shadow:0 0 8px ${s.color};"></span>
              <span style="color:#e2e8f0; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(s.label)}</span>
            </div>
            <span style="color:${best > 0 ? s.color : '#64748b'}; font-weight:900; white-space:nowrap; font-variant-numeric:tabular-nums;">${best > 0 ? best + (safeUnit ? " " + safeUnit : "") : "Sem reg."}</span>
          </div>
        `;
      }).join("")}
    </div>
  `;

  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolução de carga por aparelho">${grid}${xLabels}${paths}${dots}${emptyNote}</svg>${legendHtml}`;
}

export function renderSvgVerticalBars(containerId, labels, vals1, label1, color1, unit1, vals2, label2, color2, unit2) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const w = 360, h = 195;
  const padL = 14, padR = 14, padT = 32, padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const has2 = Array.isArray(vals2) && vals2.length === labels.length;
  const max1 = Math.max(...vals1, 1);
  const max2 = has2 ? Math.max(...vals2, 1) : 1;
  const n = Math.max(labels.length, 1);
  const slotW = plotW / n;

  let grid = "";
  for (let g = 0; g <= 3; g++) {
    const gy = padT + (plotH * g) / 3;
    grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="rgba(51,65,85,0.45)" stroke-dasharray="3,3"/>`;
  }

  let legend = `<rect x="${padL}" y="6" width="10" height="10" rx="2" fill="${color1}"/><text x="${padL + 14}" y="15" fill="#cbd5e1" font-size="10" font-weight="700">${escapeHtml(label1)}</text>`;
  if (has2) {
    legend += `<rect x="${w / 2 + 6}" y="6" width="10" height="10" rx="2" fill="${color2}"/><text x="${w / 2 + 20}" y="15" fill="#cbd5e1" font-size="10" font-weight="700">${escapeHtml(label2)}</text>`;
  }

  let bars = "";
  labels.forEach((lbl, i) => {
    const cx = padL + slotW * i + slotW / 2;
    const v1 = Number(vals1[i]) || 0;
    const h1 = v1 > 0 ? Math.max(4, (v1 / max1) * plotH) : 0;
    const y1 = padT + plotH - h1;

    if (has2) {
      const v2 = Number(vals2[i]) || 0;
      const h2 = v2 > 0 ? Math.max(4, (v2 / max2) * plotH) : 0;
      const y2 = padT + plotH - h2;
      const bw = Math.min(26, slotW * 0.34);
      const x1 = cx - bw - 2;
      const x2 = cx + 2;
      bars += `
        <rect x="${x1.toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${h1.toFixed(1)}" rx="4" fill="${color1}"/>
        ${v1 > 0 ? `<text x="${(x1 + bw / 2).toFixed(1)}" y="${(y1 - 4).toFixed(1)}" text-anchor="middle" fill="#93c5fd" font-size="9" font-weight="800">${v1.toLocaleString("pt-BR")}</text>` : ""}
        <rect x="${x2.toFixed(1)}" y="${y2.toFixed(1)}" width="${bw.toFixed(1)}" height="${h2.toFixed(1)}" rx="4" fill="${color2}"/>
        ${v2 > 0 ? `<text x="${(x2 + bw / 2).toFixed(1)}" y="${(y2 - 4).toFixed(1)}" text-anchor="middle" fill="#6ee7b7" font-size="9" font-weight="800">${v2}${unit2 === 'min' ? 'm' : ''}</text>` : ""}
      `;
    } else {
      const bw = Math.min(38, slotW * 0.52);
      const x1 = cx - bw / 2;
      bars += `
        <rect x="${x1.toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${h1.toFixed(1)}" rx="5" fill="${color1}"/>
        ${v1 > 0 ? `<text x="${cx.toFixed(1)}" y="${(y1 - 4).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="800">${v1.toLocaleString("pt-BR")}${unit1 ? ' ' + escapeHtml(unit1) : ''}</text>` : ""}
      `;
    }
    bars += `<text x="${cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">${escapeHtml(lbl)}</text>`;
  });

  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfico comparativo">${legend}${grid}${bars}</svg>`;
}


export function renderSvgLineChart(containerId, labels, vals1, label1, color1, unit1, vals2, label2, color2, unit2) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const w = 360, h = 195;
  const padL = 24, padR = 24, padT = 36, padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const n = Math.max(labels.length, 1);

  const computeDynamicRange = (arr) => {
    const pos = arr.filter(v => v !== null && v !== undefined && !isNaN(v) && Number(v) > 0).map(Number);
    if (!pos.length) return { min: 0, max: 1, span: 1 };
    const rawMin = Math.min(...pos);
    const rawMax = Math.max(...pos);
    const rawSpan = rawMax - rawMin;
    const margin = rawSpan > 0 ? Math.max(rawSpan * 0.25, 0.8) : Math.max(rawMax * 0.04, 1.5);
    const min = Math.max(0, rawMin - margin);
    const max = rawMax + margin;
    return { min, max, span: Math.max(max - min, 1) };
  };

  const range1 = computeDynamicRange(vals1);
  const has2 = Array.isArray(vals2) && vals2.some(v => v !== null && v !== undefined && Number(v) > 0);
  const range2 = has2 ? computeDynamicRange(vals2) : { min: 0, max: 1, span: 1 };

  let grid = "";
  for (let g = 0; g <= 3; g++) {
    const gy = padT + (plotH * g) / 3;
    grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="rgba(51,65,85,0.45)" stroke-dasharray="3,3"/>`;
  }

  let legend = `<circle cx="${padL + 4}" cy="11" r="4" fill="${color1}"/><text x="${padL + 12}" y="15" fill="#cbd5e1" font-size="10" font-weight="700">${escapeHtml(label1)}</text>`;
  if (has2) {
    legend += `<circle cx="${w / 2 + 12}" cy="11" r="4" fill="${color2}"/><text x="${w / 2 + 20}" y="15" fill="#cbd5e1" font-size="10" font-weight="700">${escapeHtml(label2)}</text>`;
  }

  const getX = (i) => n === 1 ? padL + plotW / 2 : padL + (plotW * i) / (n - 1);
  const getY1 = (v) => padT + plotH - ((v - range1.min) / range1.span) * plotH;
  const getY2 = (v) => padT + plotH - ((v - range2.min) / range2.span) * plotH;

  let pts1 = [], dots1 = "";
  labels.forEach((lbl, i) => {
    const x = getX(i);
    const v = vals1[i];
    if (v !== null && v !== undefined && !isNaN(v) && Number(v) > 0) {
      const y = getY1(Number(v));
      pts1.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      dots1 += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${color1}" stroke="#0f172a" stroke-width="1.5"/>`;
      dots1 += `<text x="${x.toFixed(1)}" y="${Math.max(24, y - 8).toFixed(1)}" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800">${v}${escapeHtml(unit1 || "")}</text>`;
    }
    dots1 += `<text x="${x.toFixed(1)}" y="${h - 10}" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="700">${escapeHtml(lbl)}</text>`;
  });

  let area1 = "";
  if (pts1.length >= 2) {
    const firstX = pts1[0].split(",")[0];
    const lastX = pts1[pts1.length - 1].split(",")[0];
    const baseY = (padT + plotH).toFixed(1);
    area1 = `<polygon points="${firstX},${baseY} ${pts1.join(" ")} ${lastX},${baseY}" fill="${color1}" fill-opacity="0.14"/>`;
  }
  const line1 = pts1.length >= 2 ? `<polyline points="${pts1.join(" ")}" fill="none" stroke="${color1}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>` : "";

  let line2 = "", dots2 = "";
  if (has2) {
    let pts2 = [];
    labels.forEach((_, i) => {
      const v = vals2[i];
      if (v !== null && v !== undefined && !isNaN(v) && Number(v) > 0) {
        const x = getX(i), y = getY2(Number(v));
        pts2.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        dots2 += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="${color2}" stroke="#0f172a" stroke-width="1.5"/>`;
        dots2 += `<text x="${x.toFixed(1)}" y="${Math.min(padT + plotH + 10, y + 13).toFixed(1)}" text-anchor="middle" fill="#6ee7b7" font-size="9" font-weight="800">${v}${escapeHtml(unit2 || "")}</text>`;
      }
    });
    if (pts2.length >= 2) line2 = `<polyline points="${pts2.join(" ")}" fill="none" stroke="${color2}" stroke-width="2.2" stroke-dasharray="4,2"/>`;
  }

  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfico de evolução">${legend}${grid}${area1}${line1}${line2}${dots1}${dots2}</svg>`;
}


export function calcDayMetrics(week, dayKey, groupFilter = "all") {
  let volume = 0, setsDone = 0, exercisesDone = 0, maxWeight = 0, weightSum = 0, weightCount = 0;
  getDayExercises(dayKey).forEach(ex => {
    if (ex.id.endsWith("_mob")) return;
    const grp = getCanonicalMuscleGroup(ex);
    if (groupFilter !== "all" && grp !== groupFilter) return;

    let exHadDoneSet = false;
    const allOpts = getOptionsForEx(ex);
    allOpts.forEach(opt => {
      for (let s = 1; s <= ex.sets; s++) {
        const entry = appState.logs[getLogKey(week, dayKey, ex.id, opt.id, s)];
        if (entry && entry.done === true) {
          exHadDoneSet = true;
          const wVal = parseNum(entry.weight);
          const rVal = parseRepsNumber(entry.reps);
          volume += wVal * rVal;
          setsDone++;
          if (wVal > 0) {
            if (wVal > maxWeight) maxWeight = wVal;
            weightSum += wVal;
            weightCount++;
          }
        }
      }
    });
    if (exHadDoneSet) exercisesDone++;
  });
  const avgWeight = weightCount > 0 ? Math.round((weightSum / weightCount) * 10) / 10 : 0;
  return { volume: Math.round(volume), setsDone, exercisesDone, maxWeight, avgWeight, weightSum, weightCount };
}


export function onPerfPeriodChange() {
  const period = document.getElementById("perfPeriodSelect").value;
  const fromEl = document.getElementById("perfDateFrom");
  const toEl = document.getElementById("perfDateTo");
  const now = new Date();
  if (period === "mensal" && fromEl && toEl) {
    const y = now.getFullYear(), m = now.getMonth();
    fromEl.value = `${y}-${String(m + 1).padStart(2, "0")}-01`;
    const lastDay = new Date(y, m + 1, 0).getDate();
    toEl.value = `${y}-${String(m + 1).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
  } else if (period === "semanal" && fromEl && toEl) {
    fromEl.value = "";
    toEl.value = "";
  }
  renderPerformanceTab();
}


export function onPerfDateFilterInput() {
  const pSel = document.getElementById("perfPeriodSelect");
  if (pSel && pSel.value === "semanal") pSel.value = "datas";
  renderPerformanceTab();
}


export function renderPerformanceTab(resetVarSelect = false) {
  const periodSel = document.getElementById("perfPeriodSelect");
  const period = periodSel ? periodSel.value : "semanal";
  const groupSel = document.getElementById("perfGroupSelect");
  const selectedGroup = groupSel ? groupSel.value : "all";
  const metricSel = document.getElementById("perfMetricSelect");
  const metric = metricSel ? metricSel.value : "peso";
  const isPeso = metric === "peso";

  const fromEl = document.getElementById("perfDateFrom");
  const toEl = document.getElementById("perfDateTo");
  const dateFilterRow = document.getElementById("perfDateFilterRow");
  if (dateFilterRow) dateFilterRow.classList.toggle("hidden", period === "semanal");
  if (period === "mensal" && fromEl && toEl && !fromEl.value && !toEl.value) {
    const nowInit = new Date();
    const y = nowInit.getFullYear(), m = nowInit.getMonth();
    fromEl.value = `${y}-${String(m + 1).padStart(2, "0")}-01`;
    const lastDay = new Date(y, m + 1, 0).getDate();
    toEl.value = `${y}-${String(m + 1).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
  }
  const fromDate = fromEl?.value || "";
  const toDate = toEl?.value || "";
  const sel = document.getElementById("perfExSelect");

  const daysOrder = ["seg", "ter", "qui", "sex"];
  const dayLabels = { seg: "SEG", ter: "TER", qui: "QUI", sex: "SEX" };

  if (sel) {
    const prevVal = sel.value;
    sel.innerHTML = "";
    daysOrder.forEach(dKey => {
      getDayExercises(dKey).forEach(ex => {
        if (ex.id.endsWith("_mob")) return;
        const grp = getCanonicalMuscleGroup(ex);
        if (selectedGroup !== "all" && grp !== selectedGroup) return;
        const opt = document.createElement("option");
        opt.value = `${dKey}__${ex.id}`;
        opt.textContent = `[${dayLabels[dKey]}] ${ex.sheetName}`;
        sel.appendChild(opt);
      });
    });
    if ([...sel.options].some(o => o.value === prevVal)) sel.value = prevVal;
  }

  const windowWeeks = getRecentWeekWindow(appState.currentWeek, 4);
  const knownWeeks = getAllKnownWeeks();
  const muscleGroupsList = ["Peitoral", "Costas", "Ombros", "Bíceps", "Tríceps", "Quadríceps", "Posteriores / Glúteos", "Panturrilhas", "Core"];
  const groupVolumeTotals = {};
  const groupMaxWeights = {};
  const groupSetsTotals = {};
  const groupExercisesTotals = {};
  muscleGroupsList.forEach(g => {
    groupVolumeTotals[g] = 0;
    groupMaxWeights[g] = 0;
    groupSetsTotals[g] = 0;
    groupExercisesTotals[g] = 0;
  });

  let totalFinished = 0, totalVol = 0, totalSets = 0, totalDur = 0, durCount = 0;
  let periodMaxWeight = 0, periodWeightSum = 0, periodWeightCount = 0;
  const now = new Date();
  const curMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const matchesFilter = (w, sess) => {
    const sDate = sess && sess.date ? sess.date : "";
    if (period === "semanal") return w === appState.currentWeek;
    if (period === "mensal") {
      if (fromDate && toDate && sDate) return sDate >= fromDate && sDate <= toDate;
      if (sDate) return sDate.startsWith(curMonthPrefix);
      return windowWeeks.includes(w);
    }
    if (fromDate && sDate && sDate < fromDate) return false;
    if (toDate && sDate && sDate > toDate) return false;
    if ((fromDate || toDate) && !sDate) return false;
    return true;
  };

  const historyRowsList = [];
  knownWeeks.forEach(w => {
    daysOrder.forEach(d => {
      const sess = getSessionObj(w, d) || { date: "", startTime: "", endTime: "", durationMin: "", finished: false };
      const m = calcDayMetrics(w, d, selectedGroup);
      const hasData = sess.finished || sess.date || m.volume > 0 || m.setsDone > 0;
      if (!hasData || !matchesFilter(w, sess)) return;

      totalVol += m.volume;
      totalSets += m.setsDone;
      if (m.maxWeight > periodMaxWeight) periodMaxWeight = m.maxWeight;
      periodWeightSum += m.weightSum;
      periodWeightCount += m.weightCount;
      if (sess.finished) totalFinished++;
      if (Number(sess.durationMin) > 0) {
        totalDur += Number(sess.durationMin);
        durCount++;
      }
      muscleGroupsList.forEach(g => {
        const gm = calcDayMetrics(w, d, g);
        groupVolumeTotals[g] += gm.volume;
        groupSetsTotals[g] += gm.setsDone;
        groupExercisesTotals[g] += gm.exercisesDone;
        if (gm.maxWeight > groupMaxWeights[g]) groupMaxWeights[g] = gm.maxWeight;
      });

      const metricCell = isPeso
        ? `<b>${m.maxWeight} kg</b>${m.avgWeight ? ` <small style="color:var(--muted);">(méd ${m.avgWeight})</small>` : ""}`
        : `<b>${m.volume.toLocaleString("pt-BR")} kg</b>`;

      historyRowsList.push({
        sortDate: sess.date || "",
        sortWeek: getWeekSortScore(w),
        dayIdx: daysOrder.indexOf(d),
        html: `<tr>
          <td><b>S${w}</b> ${dayLabels[d]}</td>
          <td>${sess.finished ? '<span style="color:#34d399;font-weight:800;">✅ Finalizado</span>' : '<span style="color:#fde68a;">Aberto</span>'}</td>
          <td>${formatDateBr(sess.date)}</td>
          <td>${sess.startTime || "--:--"}${sess.endTime ? "–" + sess.endTime : ""}</td>
          <td>${sess.durationMin ? sess.durationMin + " min" : "--"}</td>
          <td>${metricCell}</td>
        </tr>`
      });
    });
  });

  // Ordena a tabela do treino mais recente para o mais antigo
  historyRowsList.sort((a, b) => b.sortDate.localeCompare(a.sortDate) || b.sortWeek - a.sortWeek || b.dayIdx - a.dayIdx);
  const rowsHtml = historyRowsList.map(r => r.html).join("");

  const periodAvgWeight = periodWeightCount > 0 ? Math.round((periodWeightSum / periodWeightCount) * 10) / 10 : 0;

  // Séries das 4 semanas da janela (suporta virada de ano S52 -> S1)
  const windowVols = windowWeeks.map(w => daysOrder.reduce((acc, d) => acc + calcDayMetrics(w, d, selectedGroup).volume, 0));
  const windowWeights = windowWeeks.map(w => {
    let wMax = 0, wSum = 0, wCnt = 0;
    daysOrder.forEach(d => {
      const dm = calcDayMetrics(w, d, selectedGroup);
      if (dm.maxWeight > wMax) wMax = dm.maxWeight;
      wSum += dm.weightSum;
      wCnt += dm.weightCount;
    });
    return selectedGroup === "all"
      ? (wCnt > 0 ? Math.round((wSum / wCnt) * 10) / 10 : 0)
      : wMax;
  });
  const windowDurs = windowWeeks.map(w => daysOrder.reduce((acc, d) => acc + (Number(getSessionObj(w, d)?.durationMin) || 0), 0));
  const windowLabels = windowWeeks.map(w => `S${w}`);

  const curWeekMetrics = daysOrder.map(d => calcDayMetrics(appState.currentWeek, d, selectedGroup));
  const curWeekVol = curWeekMetrics.reduce((acc, m) => acc + m.volume, 0);
  const curWeekMaxW = curWeekMetrics.reduce((mx, m) => Math.max(mx, m.maxWeight), 0);
  const curWeekFin = daysOrder.filter(d => Boolean(getSessionObj(appState.currentWeek, d)?.finished)).length;

  const prevWeekNum = windowWeeks.length >= 2 ? windowWeeks[windowWeeks.length - 2] : null;
  const prevWeekMetrics = prevWeekNum ? daysOrder.map(d => calcDayMetrics(prevWeekNum, d, selectedGroup)) : [];
  const prevWeekVol = prevWeekMetrics.reduce((acc, m) => acc + m.volume, 0);
  const prevWeekMaxW = prevWeekMetrics.reduce((mx, m) => Math.max(mx, m.maxWeight), 0);
  let weekDeltaSuffix = "";
  if (isPeso && prevWeekMaxW > 0 && curWeekMaxW > 0) {
    const diff = Math.round((curWeekMaxW - prevWeekMaxW) * 10) / 10;
    if (diff !== 0) weekDeltaSuffix = ` (${diff > 0 ? "+" : ""}${diff}kg vs S${prevWeekNum})`;
  } else if (!isPeso && prevWeekVol > 0 && curWeekVol > 0) {
    const pct = Math.round(((curWeekVol - prevWeekVol) / prevWeekVol) * 100);
    if (pct !== 0) weekDeltaSuffix = ` (${pct > 0 ? "+" : ""}${pct}% vs S${prevWeekNum})`;
  }

  const targetDaysDenom = period === "semanal" ? 4 : (period === "mensal" ? 16 : 0);
  document.getElementById("kpiFinishedCount").textContent = targetDaysDenom ? `${totalFinished} / ${targetDaysDenom}` : `${totalFinished}`;
  document.getElementById("kpiFinishedPct").textContent = targetDaysDenom
    ? `${Math.min(100, Math.round((totalFinished / targetDaysDenom) * 100))}% (${period})`
    : "no período filtrado";

  const kpiMetricLabel = document.getElementById("kpiMetricLabel");
  if (isPeso) {
    if (kpiMetricLabel) kpiMetricLabel.textContent = "Maior Carga";
    document.getElementById("kpiTotalVolume").textContent = `${periodMaxWeight} kg`;
    document.getElementById("kpiTotalSets").textContent = `Média: ${periodAvgWeight} kg • ${totalSets} séries`;
    document.getElementById("kpiWeekVolume").textContent = `Máx: ${curWeekMaxW} kg${weekDeltaSuffix}`;
  } else {
    if (kpiMetricLabel) kpiMetricLabel.textContent = "Volume Total";
    document.getElementById("kpiTotalVolume").textContent = `${totalVol.toLocaleString("pt-BR")} kg`;
    document.getElementById("kpiTotalSets").textContent = selectedGroup === "all" ? `${totalSets} séries concluídas` : `${totalSets} séries (${selectedGroup})`;
    document.getElementById("kpiWeekVolume").textContent = `${curWeekVol.toLocaleString("pt-BR")} kg${weekDeltaSuffix}`;
  }

  document.getElementById("kpiTotalDuration").textContent = `${totalDur} min`;
  document.getElementById("kpiAvgDuration").textContent = `Média: ${durCount ? Math.round(totalDur / durCount) : 0} min`;
  document.getElementById("kpiCurWeek").textContent = appState.currentWeek;
  document.getElementById("kpiWeekDays").textContent = `${curWeekFin}/4 dias`;

  const wTitle = document.getElementById("weeklyVolumeChartTitle");
  if (wTitle) {
    wTitle.textContent = isPeso
      ? (selectedGroup === "all"
          ? `🏋️ Carga Média Executada (kg) e Duração (${windowLabels[0]}–${windowLabels[windowLabels.length - 1]})`
          : `🏋️ Carga Máxima — ${selectedGroup} (${windowLabels[0]}–${windowLabels[windowLabels.length - 1]})`)
      : (selectedGroup === "all"
          ? `📦 Volume (kg) e Duração (${windowLabels[0]}–${windowLabels[windowLabels.length - 1]})`
          : `📦 Volume Semanal — ${selectedGroup} (kg)`);
  }

  const mTitle = document.getElementById("muscleGroupChartTitle");
  if (mTitle) {
    mTitle.textContent = isPeso
      ? (selectedGroup === "all"
          ? `💪 Maior Peso Executado por Grupo (${period.toUpperCase()})`
          : `💪 Carga Máxima: ${selectedGroup} (${windowLabels[0]}–${windowLabels[windowLabels.length - 1]})`)
      : (selectedGroup === "all"
          ? `💪 Volume por Grupo (${period.toUpperCase()})`
          : `💪 Volume Individual: ${selectedGroup} (${windowLabels[0]}–${windowLabels[windowLabels.length - 1]})`);
  }

  let dayChartWeek = appState.currentWeek;
  const hasCurWeekActivity = daysOrder.some(d => calcDayMetrics(appState.currentWeek, d, selectedGroup).setsDone > 0 || (Number(getSessionObj(appState.currentWeek, d)?.durationMin) || 0) > 0);
  if (!hasCurWeekActivity) {
    const prevWithData = [...knownWeeks].reverse().find(w => daysOrder.some(d => calcDayMetrics(w, d, selectedGroup).setsDone > 0 || (Number(getSessionObj(w, d)?.durationMin) || 0) > 0));
    if (prevWithData) dayChartWeek = prevWithData;
  }

  const dayTitle = document.getElementById("dayBreakdownChartTitle");
  if (dayTitle) {
    dayTitle.innerHTML = isPeso
      ? `📅 Peso Máximo (kg) e Duração por Dia (S<span id="perfDayWeekLabel">${dayChartWeek}</span>)`
      : `📅 Volume (kg) e Duração por Dia (S<span id="perfDayWeekLabel">${dayChartWeek}</span>)`;
  }

  const hMetricCol = document.getElementById("historyMetricHeader");
  if (hMetricCol) hMetricCol.textContent = isPeso ? "Peso (Máx/Méd)" : "Volume";

  document.getElementById("sessionHistoryBody").innerHTML = rowsHtml || `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:12px;">Nenhum treino concluído encontrado para este filtro.</td></tr>`;

  // 0) Gráfico Radar — Métricas de treino (clicável por grupo: Séries + Maior Peso)
  ensureRadarCardDom();
  const radarAxesConfig = [
    { label: "PANTURRILHA", group: "Panturrilhas", display: "Panturrilha" },
    { label: "PEITORAL", group: "Peitoral", display: "Peitoral" },
    { label: "DELTÓIDE", group: "Ombros", display: "Deltóide" },
    { label: "DORSAL", group: "Costas", display: "Dorsal" },
    { label: "TRÍCEPS", group: "Tríceps", display: "Tríceps" },
    { label: "QUADRÍCEPS", group: "Quadríceps", display: "Quadríceps" },
    { label: "BÍCEPS", group: "Bíceps", display: "Bíceps" },
    { label: "GLÚTEO / POST.", group: "Posteriores / Glúteos", display: "Glúteo / Post." }
  ];
  const radarSourceMap = radarMetricMode === "peso"
    ? groupMaxWeights
    : (radarMetricMode === "exercicios" ? groupExercisesTotals : groupSetsTotals);
  const radarValues = radarAxesConfig.map(a => radarSourceMap[a.group] || 0);
  const radarSetsList = radarAxesConfig.map(a => groupSetsTotals[a.group] || 0);
  const radarMaxWeightsList = radarAxesConfig.map(a => groupMaxWeights[a.group] || 0);

  let topRadarIdx = 0;
  for (let i = 1; i < radarValues.length; i++) {
    if (radarValues[i] > radarValues[topRadarIdx]) topRadarIdx = i;
  }
  const hasUserPick = selectedRadarAxisIdx !== null && selectedRadarAxisIdx >= 0 && selectedRadarAxisIdx < radarAxesConfig.length;
  const activeRadarIdx = hasUserPick ? selectedRadarAxisIdx : topRadarIdx;
  renderSvgRadarChart(
    "chartMuscleRadar",
    radarAxesConfig,
    radarValues,
    radarSetsList,
    radarMaxWeightsList,
    activeRadarIdx,
    hasUserPick
  );

  // 1) Gráfico de Grupos Musculares (Todos vs Individual)
  if (selectedGroup === "all") {
    renderSvgHorizontalBars(
      "chartMuscleGroups",
      muscleGroupsList,
      muscleGroupsList.map(g => isPeso ? groupMaxWeights[g] : groupVolumeTotals[g]),
      ["#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#06b6d4","#ef4444","#84cc16","#f97316"],
      "kg"
    );
  } else {
    renderSvgVerticalBars(
      "chartMuscleGroups",
      windowLabels,
      isPeso ? windowWeights : windowVols,
      isPeso ? `Carga Máx ${selectedGroup} (kg)` : `Volume ${selectedGroup} (kg)`,
      "#ef4444",
      "kg"
    );
  }

  // 2) Gráfico Semanal (Peso/Volume + Duração)
  renderSvgVerticalBars(
    "chartWeeklyVolume",
    windowLabels,
    isPeso ? windowWeights : windowVols,
    isPeso ? (selectedGroup === "all" ? "Carga Média (kg)" : `Máx ${selectedGroup} (kg)`) : "Volume (kg)",
    "#3b82f6",
    "kg",
    windowDurs,
    "Duração (min)",
    "#10b981",
    "min"
  );

  // 3) Gráfico Evolução por Exercício — todos os aparelhos em cores diferentes + legenda abaixo
  const selVal = sel && sel.value ? sel.value : "seg__seg_sup";
  const [dKeySel, exIdSel] = selVal.split("__");
  const exObj = getDayExercises(dKeySel).find(e => e.id === exIdSel);
  const varSel = document.getElementById("perfVarSelect");
  const varPalette = ["#00d084", "#3b82f6", "#f59e0b", "#f43f5e", "#a855f7", "#06b6d4", "#ec4899"];
  const multiSeries = [];

  if (exObj) {
    const allOpts = getOptionsForEx(exObj);
    if (varSel) {
      const prevVar = resetVarSelect ? "all" : varSel.value;
      varSel.innerHTML = `<option value="all">🌐 Todos os aparelhos (comparar cores)</option>`
        + allOpts.map(o => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`).join("");

      if (prevVar && [...varSel.options].some(o => o.value === prevVar)) {
        varSel.value = prevVar;
      } else {
        varSel.value = "all";
      }
    }

    const chosenVarId = varSel ? varSel.value : "all";
    const targetOpts = chosenVarId === "all" ? allOpts : allOpts.filter(o => o.id === chosenVarId);

    targetOpts.forEach((opt, optIdx) => {
      const colorIdx = allOpts.findIndex(o => o.id === opt.id);
      const vals = windowWeeks.map(w => {
        let mx = 0;
        for (let s = 1; s <= exObj.sets; s++) {
          const entry = appState.logs[getLogKey(w, dKeySel, exObj.id, opt.id, s)];
          if (entry && entry.done === true && parseNum(entry.weight) > mx) {
            mx = parseNum(entry.weight);
          }
        }
        return mx;
      });
      multiSeries.push({
        label: opt.label,
        color: varPalette[(colorIdx >= 0 ? colorIdx : optIdx) % varPalette.length],
        values: vals
      });
    });
  }

  renderSvgMultiLineChart("chartExProgression", windowLabels, multiSeries, "kg");

  // 4) Gráfico Por Dia (SEG, TER, QUI, SEX)
  renderSvgVerticalBars(
    "chartDayBreakdown",
    ["SEG", "TER", "QUI", "SEX"],
    daysOrder.map(d => {
      const dm = calcDayMetrics(dayChartWeek, d, selectedGroup);
      return isPeso ? dm.maxWeight : dm.volume;
    }),
    isPeso ? `Peso Máx S${dayChartWeek} (kg)` : `Volume S${dayChartWeek} (kg)`,
    "#8b5cf6",
    "kg",
    daysOrder.map(d => Number(getSessionObj(dayChartWeek, d)?.durationMin) || 0),
    `Duração S${dayChartWeek} (min)`,
    "#10b981",
    "min"
  );

  // 5) Gráfico de Prontidão (Hooper) & Carga dos Jogos (sRPE)
  const hist = [...(appState.fatigueHistory || [])].reverse().slice(-8);
  const fatLabels = hist.length ? hist.map(h => `${formatDateBr(h.date).slice(0, 5)}`) : ["Sem jogos"];
  const srpeData = hist.length ? hist.map(h => Number(h.srpe) || 0) : [0];
  const hooperData = hist.length ? hist.map(h => Number(h.hooper) || 0) : [0];

  renderSvgVerticalBars(
    "chartFatigueTrend",
    fatLabels,
    srpeData,
    "Jogo sRPE (UA)",
    "#f59e0b",
    "",
    hooperData,
    "Hooper (4–28)",
    "#ef4444",
    ""
  );

  // 6) Avaliação Inteligente do Desempenho (Score 0-100 + 5 pilares + plano de ação)
  renderPerformanceEvaluation({ windowWeeks, knownWeeks, daysOrder, period });

  // 7) Gráfico & Resumo de Cardio Pós-Treino (4 semanas)
  renderCardioPerformanceSection(windowWeeks, windowLabels, daysOrder);

  // 8) Recordes Pessoais (PRs & 1RM Estimado)
  renderPersonalRecordsSection(knownWeeks, daysOrder, selectedGroup);
}


function renderCardioPerformanceSection(windowWeeks, windowLabels, daysOrder) {
  const sumEl = document.getElementById("perfCardioSummary");
  const windowMin = [];
  const windowAvgStress = [];
  let totalMin = 0, totalSessions = 0, stressSum = 0, stressCnt = 0;
  const machineCounts = {};

  windowWeeks.forEach(w => {
    let wMin = 0, wStressSum = 0, wStressCnt = 0;
    daysOrder.forEach(d => {
      const c = getCardioEntry(w, d);
      const mins = Number(c.minutes) || 0;
      const st = Number(c.stress) || 0;
      if (c.done || mins > 0 || st > 0) {
        totalSessions++;
        wMin += mins;
        totalMin += mins;
        const mLabel = getCardioMachineLabel(c.machine).split("(")[0].trim();
        machineCounts[mLabel] = (machineCounts[mLabel] || 0) + 1;
        if (st > 0) {
          wStressSum += st;
          wStressCnt++;
          stressSum += st;
          stressCnt++;
        }
      }
    });
    windowMin.push(wMin);
    windowAvgStress.push(wStressCnt > 0 ? Math.round((wStressSum / wStressCnt) * 10) / 10 : 0);
  });

  if (sumEl) {
    const avgStress = stressCnt > 0 ? (stressSum / stressCnt).toFixed(1) : "--";
    const favMach = Object.entries(machineCounts).sort((a, b) => b[1] - a[1])[0];
    sumEl.innerHTML = `
      <span class="gwp-meta-chip">🏃 ${totalSessions} sessões (${windowLabels[0]}–${windowLabels[windowLabels.length - 1]})</span>
      <span class="gwp-meta-chip">⏱️ ${totalMin} min totais</span>
      <span class="gwp-meta-chip">⚡ Estresse méd: ${avgStress}/10</span>
      ${favMach ? `<span class="gwp-meta-chip">⭐ Top: ${escapeHtml(favMach[0])}</span>` : ""}
    `;
  }

  renderSvgVerticalBars(
    "chartCardioWeekly",
    windowLabels,
    windowMin,
    "Cardio (min)",
    "#38bdf8",
    "min",
    windowAvgStress,
    "Estresse Méd (1-10)",
    "#f59e0b",
    ""
  );
}


function renderPersonalRecordsSection(knownWeeks, daysOrder, selectedGroup) {
  const listEl = document.getElementById("perfPrList");
  if (!listEl) return;
  const prs = [];

  daysOrder.forEach(dKey => {
    getDayExercises(dKey).forEach(ex => {
      if (ex.id.endsWith("_mob")) return;
      const grp = getCanonicalMuscleGroup(ex);
      if (selectedGroup !== "all" && grp !== selectedGroup) return;

      getOptionsForEx(ex).forEach(opt => {
        let bestW = 0, bestReps = 0, bestE1rm = 0, bestWeek = null;
        knownWeeks.forEach(w => {
          for (let s = 1; s <= Math.max(ex.sets || 4, 8); s++) {
            const entry = appState.logs[getLogKey(w, dKey, ex.id, opt.id, s)];
            if (!entry || entry.done !== true) continue;
            const wVal = parseNum(entry.weight);
            const rVal = parseRepsNumber(entry.reps);
            if (wVal <= 0) continue;
            const e1rm = rVal > 0 ? Math.round(wVal * (1 + rVal / 30) * 10) / 10 : wVal;
            if (wVal > bestW || (wVal === bestW && rVal > bestReps)) {
              bestW = wVal;
              bestReps = rVal;
              bestE1rm = Math.max(bestE1rm, e1rm);
              bestWeek = w;
            } else if (e1rm > bestE1rm) {
              bestE1rm = e1rm;
            }
          }
        });
        if (bestW > 0) {
          prs.push({
            label: opt.label,
            group: grp,
            bestW,
            bestReps,
            bestE1rm,
            bestWeek
          });
        }
      });
    });
  });

  prs.sort((a, b) => b.bestW - a.bestW || b.bestE1rm - a.bestE1rm);
  if (!prs.length) {
    listEl.innerHTML = `<div style="font-size:0.76rem; color:var(--muted); padding:6px 0;">Conclua séries com carga registrada para acompanhar seus Recordes Pessoais (PRs) e 1RM estimado aqui.</div>`;
    return;
  }

  listEl.innerHTML = prs.slice(0, 12).map((pr, idx) => `
    <div class="perf-pr-row">
      <div class="perf-pr-rank">${idx < 3 ? ["🥇", "🥈", "🥉"][idx] : "#" + (idx + 1)}</div>
      <div class="perf-pr-info">
        <div class="perf-pr-name">${escapeHtml(pr.label)}</div>
        <div class="perf-pr-sub">${escapeHtml(pr.group)} • S${pr.bestWeek}</div>
      </div>
      <div class="perf-pr-vals">
        <div class="perf-pr-weight">${pr.bestW} kg${pr.bestReps ? ` × ${pr.bestReps}` : ""}</div>
        <div class="perf-pr-1rm">1RM est. ~${pr.bestE1rm} kg</div>
      </div>
    </div>
  `).join("");
}


export function getRecordedHistoryItems() {
  const daysOrder = ["seg", "ter", "qui", "sex"];
  const dayNames = { seg: "SEG (Sup A)", ter: "TER (Inf A)", qui: "QUI (Sup B)", sex: "SEX (Inf B)" };
  const items = [];
  getAllKnownWeeks().forEach(w => {
    daysOrder.forEach(d => {
      const s = appState.sessions[getSessionKey(w, d)];
      const m = calcDayMetrics(w, d, "all");
      const hasAnyLog = Object.keys(appState.logs).some(k => k.startsWith(`w${w}_${d}_`));
      if ((s && (s.finished || s.date)) || m.volume > 0 || hasAnyLog) {
        items.push({
          key: `${w}__${d}`,
          week: w,
          day: d,
          dayLabel: dayNames[d],
          date: (s && s.date) ? s.date : "",
          startTime: (s && s.startTime) ? s.startTime : "",
          endTime: (s && s.endTime) ? s.endTime : "",
          durationMin: (s && s.durationMin) ? Number(s.durationMin) : 0,
          finished: !!(s && s.finished),
          volume: m.volume
        });
      }
    });
  });
  return items.sort((a, b) => (b.date || "").localeCompare(a.date || "") || getWeekSortScore(b.week) - getWeekSortScore(a.week));
}


export function openDeleteHistoryModal() {
  const listEl = document.getElementById("deleteHistoryDateList");
  const items = getRecordedHistoryItems();
  if (!listEl) return;

  if (items.length === 0) {
    listEl.innerHTML = `<div style="font-size:0.78rem; color:var(--muted); padding:10px 0; text-align:center;">Nenhum histórico de treino registrado para apagar.</div>`;
  } else {
    listEl.innerHTML = items.map(it => `
      <label class="del-date-item">
        <input type="checkbox" class="del-history-chk" value="${it.key}" onchange="updateDelHistoryCount()" />
        <div style="min-width:0; flex:1;">
          <div style="font-weight:800; color:#fff;">📅 ${it.date ? formatDateBr(it.date) : "Sem data"} — S${it.week} ${it.dayLabel} ${it.finished ? "✅" : ""}</div>
          <div style="font-size:0.7rem; color:var(--muted);">Duração: ${it.durationMin} min • Volume: ${it.volume.toLocaleString("pt-BR")} kg</div>
        </div>
      </label>
    `).join("");
  }
  updateDelHistoryCount();
  document.getElementById("deleteHistoryModal").classList.remove("hidden");
}


export function closeDeleteHistoryModal() {
  document.getElementById("deleteHistoryModal").classList.add("hidden");
}


export function updateDelHistoryCount() {
  const checked = document.querySelectorAll(".del-history-chk:checked").length;
  const lbl = document.getElementById("delHistoryCountLabel");
  if (lbl) lbl.textContent = `${checked} selecionada(s)`;
}


export function toggleSelectAllHistoryDates() {
  const chks = [...document.querySelectorAll(".del-history-chk")];
  if (!chks.length) return;
  const allChecked = chks.every(c => c.checked);
  chks.forEach(c => c.checked = !allChecked);
  updateDelHistoryCount();
}


export function confirmDeleteSelectedHistoryDates() {
  const selected = [...document.querySelectorAll(".del-history-chk:checked")].map(c => c.value);
  if (selected.length === 0) {
    showToast("⚠️ Selecione pelo menos uma data para apagar.");
    return;
  }
  selected.forEach(val => {
    const [wStr, dayKey] = val.split("__");
    const w = Number(wStr);
    const sKey = getSessionKey(w, dayKey);
    recordDeletedKey("sessions", sKey);
    delete appState.sessions[sKey];
    const prefix = `w${w}_${dayKey}_`;
    Object.keys(appState.logs || {}).forEach(k => {
      if (k.startsWith(prefix)) delete appState.logs[k];
    });
    Object.keys(appState.exerciseNotes || {}).forEach(k => {
      if (k.startsWith(prefix)) delete appState.exerciseNotes[k];
    });
    if (appState.cardioLogs && appState.cardioLogs[sKey]) {
      delete appState.cardioLogs[sKey];
    }
  });
  saveState(true);
  closeDeleteHistoryModal();
  renderAll();
  renderSheetsManager();
  renderPerformanceTab();
  showToast(`🗑️ ${selected.length} data(s) de histórico apagada(s)!`);
}