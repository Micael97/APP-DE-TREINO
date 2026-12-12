// Aba de dados corporais (peso, IMC, relação cintura/estatura, massa magra e histórico)
import { appState, saveState, showToast, getTodayIso, formatDateBr, parseNum } from "../state.js";
import { renderSvgLineChart } from "./desempenho.js";
import { scheduleBackgroundBackup } from "./sync.js";

export function saveBodyMeasurement() {
  const dateVal = document.getElementById("bodyDate").value || getTodayIso();
  const weightVal = Number(document.getElementById("bodyWeight").value);
  const heightVal = Number(document.getElementById("bodyHeight").value) || Number(appState.bodyProfile?.heightCm) || 0;
  const bfVal = document.getElementById("bodyFatPct").value !== "" ? Number(document.getElementById("bodyFatPct").value) : "";
  const waistVal = document.getElementById("bodyWaist").value !== "" ? Number(document.getElementById("bodyWaist").value) : "";
  const chestVal = document.getElementById("bodyChest").value !== "" ? Number(document.getElementById("bodyChest").value) : "";
  const armVal = document.getElementById("bodyArm").value !== "" ? Number(document.getElementById("bodyArm").value) : "";
  const thighVal = document.getElementById("bodyThigh").value !== "" ? Number(document.getElementById("bodyThigh").value) : "";
  const calfVal = document.getElementById("bodyCalf").value !== "" ? Number(document.getElementById("bodyCalf").value) : "";

  if (!weightVal || weightVal <= 0) {
    showToast("⚠️ Informe pelo menos o seu Peso (kg).");
    return;
  }

  if (heightVal > 0) {
    if (!appState.bodyProfile) appState.bodyProfile = {};
    appState.bodyProfile.heightCm = heightVal;
  }

  const rec = {
    id: "body_" + Date.now(),
    date: dateVal,
    weight: weightVal,
    heightCm: heightVal || "",
    bfPct: bfVal,
    waist: waistVal,
    chest: chestVal,
    arm: armVal,
    thigh: thighVal,
    calf: calfVal
  };

  if (!Array.isArray(appState.bodyMetrics)) appState.bodyMetrics = [];
  const sameDateIdx = appState.bodyMetrics.findIndex(m => m.date === dateVal);
  if (sameDateIdx >= 0) appState.bodyMetrics[sameDateIdx] = rec;
  else appState.bodyMetrics.push(rec);

  appState.bodyMetrics.sort((a, b) => b.date.localeCompare(a.date));
  saveState(true);
  renderBodyTab();
  scheduleBackgroundBackup();
  showToast(`💾 Medidas salvas (${weightVal} kg em ${formatDateBr(dateVal)})!`);
}


export function deleteBodyMeasurement(id) {
  appState.bodyMetrics = (appState.bodyMetrics || []).filter(m => m.id !== id);
  saveState(true);
  renderBodyTab();
  scheduleBackgroundBackup();
  showToast("🗑️ Medição corporal excluída.");
}


export function renderBodyTab() {
  const dateIn = document.getElementById("bodyDate");
  if (dateIn && !dateIn.value) dateIn.value = getTodayIso();
  const hIn = document.getElementById("bodyHeight");
  if (hIn && !hIn.value && appState.bodyProfile?.heightCm) hIn.value = appState.bodyProfile.heightCm;

  const list = [...(appState.bodyMetrics || [])].sort((a, b) => b.date.localeCompare(a.date));
  const latest = list[0] || null;
  const oldest = list.length > 1 ? list[list.length - 1] : null;

  // KPIs
  const wEl = document.getElementById("bodyKpiWeight");
  const wDiffEl = document.getElementById("bodyKpiWeightDiff");
  const bmiEl = document.getElementById("bodyKpiBmi");
  const bmiClsEl = document.getElementById("bodyKpiBmiClass");
  const whtrEl = document.getElementById("bodyKpiWhtr");
  const whtrClsEl = document.getElementById("bodyKpiWhtrClass");
  const leanEl = document.getElementById("bodyKpiLean");
  const bfSubEl = document.getElementById("bodyKpiBfSub");

  if (latest) {
    wEl.textContent = `${latest.weight} kg`;
    if (oldest) {
      const diff = Math.round((latest.weight - oldest.weight) * 10) / 10;
      wDiffEl.textContent = `${diff > 0 ? "+" : ""}${diff} kg vs. 1ª medição`;
    } else {
      wDiffEl.textContent = `Em ${formatDateBr(latest.date)}`;
    }

    const hCm = Number(latest.heightCm || appState.bodyProfile?.heightCm || 0);
    if (hCm > 0) {
      const hM = hCm / 100;
      const bmi = Math.round((latest.weight / (hM * hM)) * 10) / 10;
      bmiEl.textContent = bmi.toFixed(1);
      bmiClsEl.textContent = bmi < 18.5 ? "Abaixo do peso" : (bmi < 25 ? "Faixa normal" : (bmi < 30 ? "Sobrepeso / Massa" : "Obesidade"));

      if (latest.waist) {
        const ratio = Math.round((Number(latest.waist) / hCm) * 100) / 100;
        whtrEl.textContent = ratio.toFixed(2);
        whtrClsEl.textContent = ratio < 0.50 ? "✅ Zona saudável (<0.50)" : "⚠️ Atenção (≥0.50)";
      } else {
        whtrEl.textContent = "--";
        whtrClsEl.textContent = "Informe a cintura";
      }
    } else {
      bmiEl.textContent = "--";
      bmiClsEl.textContent = "Informe a altura (cm)";
      whtrEl.textContent = "--";
      whtrClsEl.textContent = "Alvo ideal: < 0.50";
    }

    if (latest.bfPct !== "" && Number(latest.bfPct) > 0) {
      const lean = Math.round(latest.weight * (1 - Number(latest.bfPct) / 100) * 10) / 10;
      leanEl.textContent = `${lean} kg`;
      bfSubEl.textContent = `Gordura: ${latest.bfPct}%`;
    } else {
      leanEl.textContent = "-- kg";
      bfSubEl.textContent = "Informe % de gordura";
    }
  } else {
    wEl.textContent = "-- kg";
    wDiffEl.textContent = "Sem medições ainda";
    bmiEl.textContent = "--";
    bmiClsEl.textContent = "Informe altura e peso";
    whtrEl.textContent = "--";
    whtrClsEl.textContent = "Alvo ideal: < 0.50";
    leanEl.textContent = "-- kg";
    bfSubEl.textContent = "Informe % de gordura";
  }

  // Histórico
  const histEl = document.getElementById("bodyHistoryList");
  if (histEl) {
    histEl.innerHTML = list.length ? list.map(m => {
      const extras = [];
      if (m.bfPct !== "" && m.bfPct !== undefined) extras.push(`BF: ${m.bfPct}%`);
      if (m.waist) extras.push(`Cintura: ${m.waist}cm`);
      if (m.chest) extras.push(`Tórax: ${m.chest}cm`);
      if (m.arm) extras.push(`Braço: ${m.arm}cm`);
      if (m.thigh) extras.push(`Coxa: ${m.thigh}cm`);
      if (m.calf) extras.push(`Pant: ${m.calf}cm`);
      return `
        <div class="mgr-row" style="align-items:flex-start;">
          <div style="min-width:0; flex:1;">
            <div style="font-weight:800; color:#fff;">📅 ${formatDateBr(m.date)} — ${m.weight} kg</div>
            <div style="font-size:0.7rem; color:var(--muted); margin-top:2px;">${extras.length ? extras.join(" • ") : "Somente peso registrado"}</div>
          </div>
          <button type="button" class="mgr-del-btn" onclick="deleteBodyMeasurement('${m.id}')">🗑️</button>
        </div>
      `;
    }).join("") : `<div style="font-size:0.75rem; color:var(--muted); padding:6px 0;">Nenhuma medição salva ainda. Registre acima para acompanhar sua evolução!</div>`;
  }

  // Gráfico Peso & Cintura (SVG nativo)
  const chrono = [...list].reverse().slice(-10);
  const labels = chrono.length ? chrono.map(m => formatDateBr(m.date).slice(0, 5)) : ["Sem dados"];
  const weights = chrono.length ? chrono.map(m => parseNum(m.weight)) : [0];
  const waists = chrono.length ? chrono.map(m => m.waist ? parseNum(m.waist) : null) : [null];
  renderSvgLineChart("chartBodyMetrics", labels, weights, "Peso (kg)", "#3b82f6", "kg", waists, "Cintura (cm)", "#10b981", "cm");
}

