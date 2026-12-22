// Modal de calendário semanal/mensal e navegação rápida para treinos e aquecimentos
import {
  appState,
  CURRENT_CAL_WEEK,
  CURRENT_CAL_YEAR,
  getIsoWeekNumber,
  getIsoWeekFromIsoStr,
  getWeekSortScore,
  stepIsoWeek,
  getTodayIso,
  formatDateBr,
  ensureSessionObj,
  ensureFatigueObj,
  escapeHtml,
  saveState,
  showToast
} from "../state.js";
import { renderAll, setWeek } from "./treino.js";
import { isGameFatigueCheckRequired } from "./fadiga.js";
import { calcDayMetrics } from "./desempenho.js";
import { getCardioEntry, getCardioMachineLabel } from "./cardio.js";
import { switchTab } from "../app.js";

const nowInit = new Date();
let calViewYear = nowInit.getFullYear();
let calViewMonth = nowInit.getMonth();


export function openCalendarModal() {
  const modal = document.getElementById("calendarModal");
  if (modal) modal.classList.remove("hidden");
  renderCalendarModal();
}


export function closeCalendarModal() {
  const modal = document.getElementById("calendarModal");
  if (modal) modal.classList.add("hidden");
}


export function changeCalendarMonth(delta) {
  calViewMonth += delta;
  if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
  if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
  renderCalendarModal();
}


export function getScheduleInfoForDow(dow) {
  if (dow === 1) return { type: "workout", dayKey: "seg", icon: "🏋🏽‍♀️", label: "Segunda: Treino Superiores A" };
  if (dow === 2) return { type: "workout", dayKey: "ter", icon: "🏋🏽‍♀️", label: "Terça: Treino Inferiores A" };
  if (dow === 4) return { type: "both", dayKey: "qui", icon: "🏋🏽‍♀️⚽", label: "Quinta: Superiores B (15h40) + Jogo Society (22h00)" };
  if (dow === 5) return { type: "workout", dayKey: "sex", icon: "🏋🏽‍♀️", label: "Sexta: Treino Inferiores B (Pós-Jogo)" };
  if (dow === 0) return { type: "game", dayKey: null, icon: "⚽", label: "Domingo: Jogo de Futebol Society" };
  return { type: "rest", dayKey: null, icon: "🛌", label: "Descanso / Recuperação Ativa" };
}


export function getFinishedDatesSet() {
  const set = new Set();
  Object.values(appState.sessions || {}).forEach(s => {
    if (s && s.finished && s.date) set.add(s.date);
  });
  return set;
}


function getCardioDatesSet() {
  const set = new Set();
  Object.entries(appState.sessions || {}).forEach(([sKey, s]) => {
    if (!s || !s.date) return;
    const c = appState.cardioLogs && appState.cardioLogs[sKey];
    if (c && (c.done || Number(c.minutes) > 0)) set.add(s.date);
  });
  return set;
}


export function goToCurrentCalendarWeek() {
  const now = new Date();
  calViewYear = now.getFullYear();
  calViewMonth = now.getMonth();
  setWeek(getIsoWeekNumber(now));
}


export function renderCalendarModal() {
  const todayBtn = document.getElementById("calTodayWeekBtn");
  if (todayBtn) todayBtn.textContent = `📍 Hoje (S${getIsoWeekNumber(new Date())})`;
  const swEl = document.getElementById("calWeekSwitcher");
  if (swEl) {
    const refYear = Math.floor(getWeekSortScore(appState.currentWeek) / 100);
    const weeks = [-1, 0, 1, 2].map(delta => stepIsoWeek(appState.currentWeek, delta, refYear));
    swEl.innerHTML = weeks.map(w => `
      <button type="button" class="week-btn ${w === appState.currentWeek ? "active" : ""}" onclick="setWeek(${w})">
        S${w}${w === CURRENT_CAL_WEEK ? " •" : ""}
      </button>
    `).join("");
  }

  const monthNames = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
  const mLabel = document.getElementById("calMonthLabel");
  if (mLabel) mLabel.textContent = `${monthNames[calViewMonth]} ${calViewYear}`;

  const grid = document.getElementById("calDaysGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const firstDow = new Date(calViewYear, calViewMonth, 1).getDay();
  const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  const todayIso = getTodayIso();
  const finishedDates = getFinishedDatesSet();
  const cardioDates = getCardioDatesSet();

  for (let i = 0; i < firstDow; i++) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "cal-cell empty";
    grid.appendChild(emptyEl);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${calViewYear}-${String(calViewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const dow = new Date(calViewYear, calViewMonth, d).getDay();
    const info = getScheduleInfoForDow(dow);
    const isFinished = finishedDates.has(iso);
    const hasCardio = cardioDates.has(iso);

    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cal-cell";
    if (iso === todayIso) cell.classList.add("today");
    if (info.type === "workout") cell.classList.add("has-workout");
    if (info.type === "game") cell.classList.add("has-game");
    if (info.type === "both") cell.classList.add("has-both");

    cell.innerHTML = `<span class="cal-day-num">${d}</span><span class="cal-tags">${info.icon}${isFinished ? "✅" : ""}${hasCardio ? "🏃" : ""}</span>`;
    cell.onclick = () => selectCalendarDate(iso, dow, isFinished);
    grid.appendChild(cell);
  }
}


export function selectCalendarDate(iso, dow, isFinished) {
  const info = getScheduleInfoForDow(dow);
  const box = document.getElementById("calSelectedInfo");
  if (!box) return;

  const isoW = getIsoWeekFromIsoStr(iso);
  const selectedYear = Number(String(iso).slice(0, 4)) || CURRENT_CAL_YEAR;
  const summaryLines = [];

  if (info.dayKey) {
    const sess = appState.sessions && appState.sessions[`w${isoW}_${info.dayKey}`];
    const m = calcDayMetrics(isoW, info.dayKey, "all");
    const dateMatches = Boolean(sess && sess.date === iso);
    const undatedCurrentYear = Boolean((!sess || !sess.date) && selectedYear === CURRENT_CAL_YEAR && m.setsDone > 0);

    if (dateMatches || undatedCurrentYear) {
      const parts = [];
      if (m.setsDone > 0) parts.push(`${m.setsDone} séries`);
      if (m.maxWeight > 0) parts.push(`Máx ${m.maxWeight}kg`);
      if (sess && sess.durationMin) parts.push(`${sess.durationMin} min`);
      if (parts.length) summaryLines.push(`🏋️ <b>Treino S${isoW}:</b> ${parts.join(" • ")}`);

      const cardio = getCardioEntry(isoW, info.dayKey);
      if (cardio && (cardio.done || Number(cardio.minutes) > 0)) {
        const mach = escapeHtml(getCardioMachineLabel(cardio.machine).split("(")[0].trim());
        summaryLines.push(`🏃 <b>Cardio:</b> ${mach}${cardio.minutes ? ` • ${escapeHtml(cardio.minutes)} min` : ""}${cardio.stress ? ` • Estresse ${escapeHtml(cardio.stress)}/10` : ""}`);
      }
    }
  }

  const fatRec = (appState.fatigueHistory || []).find(f => f.date === iso);
  if (fatRec) {
    summaryLines.push(`🔋 <b>Fadiga:</b> ${escapeHtml(fatRec.gameStatus)}${fatRec.srpe ? ` • sRPE ${fatRec.srpe} UA` : ""}${fatRec.hooper ? ` • Hooper ${fatRec.hooper}/28` : ""}`);
  }

  const bodyRec = (appState.bodyMetrics || []).find(b => b.date === iso);
  if (bodyRec) {
    summaryLines.push(`📏 <b>Medição Corporal:</b> ${bodyRec.weight} kg${bodyRec.waist ? ` • Cintura ${bodyRec.waist} cm` : ""}`);
  }

  let actionsHtml = "";
  if (info.dayKey) {
    actionsHtml += `<button type="button" class="session-btn" style="margin-top:8px;margin-right:6px;" onclick="openWorkoutFromCalendar('${info.dayKey}', '${iso}')">🏋🏽‍♀️ Abrir Treino</button>`;
  }
  if (info.type === "game" || info.type === "both") {
    const warmKey = dow === 4 ? "qui22" : "dom";
    actionsHtml += `<button type="button" class="session-btn" style="margin-top:8px;margin-right:6px;background:var(--success);color:#052e16;" onclick="openWarmupFromCalendar('${warmKey}')">🏃🏻‍♂️ Aquecimento</button>`;
    actionsHtml += `<button type="button" class="session-btn" style="margin-top:8px;background:var(--warning);color:#0f172a;" onclick="closeCalendarModal(); switchTab('fadiga');">🔋 Fadiga</button>`;
  }

  box.innerHTML = `
    <div style="font-weight:800;color:#fff;margin-bottom:4px;">📅 ${formatDateBr(iso)} ${isFinished ? '• <span style="color:#34d399;">✅ Dia Finalizado</span>' : ""}</div>
    <div style="color:#cbd5e1;">${info.label}</div>
    ${summaryLines.length ? `<div style="margin-top:6px; font-size:0.72rem; color:#bae6fd; display:flex; flex-direction:column; gap:3px;">${summaryLines.map(l => `<div>${l}</div>`).join("")}</div>` : ""}
    <div>${actionsHtml}</div>
  `;
}


export function openWorkoutFromCalendar(dayKey, isoDate) {
  appState.currentWeek = getIsoWeekFromIsoStr(isoDate);
  appState.currentDay = dayKey;
  ensureFatigueObj(appState.currentWeek, dayKey);
  const sess = ensureSessionObj(appState.currentWeek, dayKey);
  if (!sess.date) sess.date = isoDate;
  saveState(false);
  closeCalendarModal();
  if ((dayKey === "seg" || dayKey === "sex") && isGameFatigueCheckRequired(dayKey).required) {
    appState.fatigueContextDay = dayKey;
    switchTab("fadiga");
    renderAll();
    showToast(`🔋 Preencha a fadiga obrigatória antes de iniciar o treino de ${dayKey === "seg" ? "Segunda" : "Sexta"}!`);
    return;
  }
  switchTab("treinos");
  renderAll();
}


export function openWarmupFromCalendar(warmKey) {
  appState.gameWarmupFilter = warmKey;
  saveState(false);
  closeCalendarModal();
  switchTab("alongamento");
}

