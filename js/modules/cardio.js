// Módulo dedicado ao registro de Cardio Pós-Treino (com recolhimento automático ao concluir)
import { appState, saveState } from "../state.js";

export const CARDIO_MACHINES = [
  { id: "bike_horizontal", label: "Bicicleta Horizontal (Reclinada)" },
  { id: "bike_vertical", label: "Bicicleta Vertical (Ergo)" },
  { id: "eliptico", label: "Elíptico (Transport)" },
  { id: "esteira_inclinada", label: "Esteira (Caminhada Inclinada)" },
  { id: "esteira_corrida", label: "Esteira (Corrida)" },
  { id: "remo", label: "Remo (Ergômetro)" },
  { id: "escada", label: "Escada (StairMaster)" }
];

export const CARDIO_DAY_PRESETS = {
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

function escapeHtmlAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function getCardioKey(week, day) {
  return `w${week}_${day}`;
}

export function getCardioEntry(week, day) {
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

export function isCardioDone(week, day) {
  return Boolean(getCardioEntry(week, day).done);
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

export function buildCardioCardElement(day, { isCollapsed = false, collapseKey = "" } = {}) {
  const preset = CARDIO_DAY_PRESETS[day];
  if (!preset) return null;
  const entry = getCardioEntry(appState.currentWeek, day);
  const hasFilled = Boolean(entry.done || entry.minutes || entry.stress || entry.notes.trim());
  const prevStr = getPreviousCardioSummary(day);
  const machObj = CARDIO_MACHINES.find(m => m.id === entry.machine);
  const summaryParts = [machObj ? machObj.label.split("(")[0].trim() : "Cardio"];
  if (entry.minutes) summaryParts.push(`${entry.minutes} min`);
  if (entry.stress) summaryParts.push(`Estresse ${entry.stress}/10`);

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
  card.className = "ex-card gwp-card gwp-cardio-card" + (entry.done ? " gwp-card-done" : "") + (entry.done && isCollapsed ? " gwp-card-collapsed" : "");

  const doneBarHtml = entry.done ? `
    <button type="button" class="gwp-done-bar" onclick="toggleCompletedCard('${collapseKey}')" aria-expanded="${!isCollapsed}">
      <span class="gwp-done-bar-check">✓</span>
      <span class="gwp-done-bar-info">
        <span class="gwp-done-bar-title">Cardio Pós-Treino</span>
        <span class="gwp-done-bar-meta">${summaryParts.join(" • ")}</span>
      </span>
      <span class="gwp-done-bar-toggle">${isCollapsed ? "Ver ▾" : "Ocultar ▴"}</span>
    </button>
  ` : "";

  card.innerHTML = `
    <div class="gwp-card-progress"><div class="gwp-card-progress-fill" style="width:${entry.done ? 100 : (hasFilled ? 50 : 0)}%;"></div></div>
    ${doneBarHtml}
    <div class="gwp-card-collapsible">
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
    </div>
  `;
  return card;
}

export function saveCardioField(field, value) {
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
}

export function setCardioStress(val) {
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
}

export function toggleCardioDone(onAfterToggle) {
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
  if (typeof onAfterToggle === "function") onAfterToggle(cur.done);
}
