// Aba de dados corporais (peso, IMC, relação cintura/estatura, massa magra, deltas, metas e edição)
import {
  appState,
  saveState,
  showToast,
  getTodayIso,
  formatDateBr,
  parseNum,
  ensureFatigueObj,
  recordDeletedKey,
  clearDeletedKey,
  escapeHtml
} from "../state.js";
import { renderSvgLineChart } from "./desempenho.js";

function parseOptionalPositive(elId, maxVal = 300) {
  const el = document.getElementById(elId);
  if (!el || String(el.value).trim() === "") return "";
  const v = parseNum(el.value);
  return v > 0 && v <= maxVal ? v : "";
}

export function saveBodyMeasurement() {
  const dateVal = document.getElementById("bodyDate").value || getTodayIso();
  const weightVal = parseNum(document.getElementById("bodyWeight").value);
  const rawHeight = parseNum(document.getElementById("bodyHeight").value);
  const heightVal = rawHeight > 0 ? rawHeight : parseNum(appState.bodyProfile?.heightCm);
  const rawBfStr = String(document.getElementById("bodyFatPct").value || "").trim();
  const rawBfVal = rawBfStr !== "" ? parseNum(rawBfStr) : "";
  const waistVal = parseOptionalPositive("bodyWaist", 250);
  const chestVal = parseOptionalPositive("bodyChest", 250);
  const armVal = parseOptionalPositive("bodyArm", 120);
  const thighVal = parseOptionalPositive("bodyThigh", 150);
  const calfVal = parseOptionalPositive("bodyCalf", 100);

  if (!weightVal || weightVal <= 0 || weightVal > 400) {
    showToast("⚠️ Informe um Peso válido (kg).");
    return;
  }
  if (heightVal && (heightVal < 80 || heightVal > 250)) {
    showToast("⚠️ Informe a Altura em centímetros (ex: 178).");
    return;
  }
  if (rawBfStr !== "" && (rawBfVal < 2 || rawBfVal > 70)) {
    showToast("⚠️ Informe um % de Gordura válido (entre 2% e 70%).");
    return;
  }

  if (heightVal > 0) {
    if (!appState.bodyProfile) appState.bodyProfile = {};
    appState.bodyProfile.heightCm = heightVal;
  }

  const nowIso = new Date().toISOString();
  const rec = {
    id: "body_" + Date.now(),
    date: dateVal,
    updatedAt: nowIso,
    weight: weightVal,
    heightCm: heightVal || "",
    bfPct: rawBfStr !== "" ? rawBfVal : "",
    waist: waistVal,
    chest: chestVal,
    arm: armVal,
    thigh: thighVal,
    calf: calfVal
  };

  if (!Array.isArray(appState.bodyMetrics)) appState.bodyMetrics = [];
  const sameDateIdx = appState.bodyMetrics.findIndex(m => m.date === dateVal);
  if (sameDateIdx >= 0) {
    rec.id = appState.bodyMetrics[sameDateIdx].id || rec.id;
    appState.bodyMetrics[sameDateIdx] = rec;
  } else {
    appState.bodyMetrics.push(rec);
  }
  clearDeletedKey("bodyMetrics", rec.id);

  appState.bodyMetrics.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

  // Mantém o peso da aba Fadiga (Seg e Sex) sincronizado com a medição corporal mais recente
  const latestW = appState.bodyMetrics[0]?.weight;
  if (latestW > 0) {
    ["seg", "sex"].forEach(dk => {
      const fObj = ensureFatigueObj(appState.currentWeek, dk);
      fObj.weight = latestW;
    });
    const fWInput = document.getElementById("fatWeight");
    if (fWInput) fWInput.value = latestW;
  }

  // Limpa campos opcionais após salvar, mantendo altura preenchida
  ["bodyWeight", "bodyFatPct", "bodyWaist", "bodyChest", "bodyArm", "bodyThigh", "bodyCalf"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  saveState(true);
  renderBodyTab();
  showToast(`💾 Medidas salvas (${weightVal} kg em ${formatDateBr(dateVal)})!`);
}


export function editBodyMeasurement(id) {
  const m = (appState.bodyMetrics || []).find(item => item.id === id);
  if (!m) return;
  const setVal = (elId, v) => {
    const el = document.getElementById(elId);
    if (el) el.value = v !== undefined && v !== null ? v : "";
  };
  setVal("bodyDate", m.date);
  setVal("bodyWeight", m.weight);
  setVal("bodyHeight", m.heightCm || appState.bodyProfile?.heightCm || "");
  setVal("bodyFatPct", m.bfPct);
  setVal("bodyWaist", m.waist);
  setVal("bodyChest", m.chest);
  setVal("bodyArm", m.arm);
  setVal("bodyThigh", m.thigh);
  setVal("bodyCalf", m.calf);

  const formCard = document.getElementById("bodyFormCard");
  if (formCard) formCard.scrollIntoView({ behavior: "smooth", block: "start" });
  showToast(`✏️ Editando medição de ${formatDateBr(m.date)}`);
}


export function deleteBodyMeasurement(id) {
  const target = (appState.bodyMetrics || []).find(m => m.id === id);
  const label = target ? `${formatDateBr(target.date)} (${target.weight} kg)` : "esta medição";
  if (!window.confirm(`Deseja realmente excluir a medição corporal de ${label}?`)) return;
  recordDeletedKey("bodyMetrics", id);
  if (target && target.date) recordDeletedKey("bodyMetrics", target.date);
  appState.bodyMetrics = (appState.bodyMetrics || []).filter(m => m.id !== id);
  saveState(true);
  renderBodyTab();
  showToast("🗑️ Medição corporal excluída.");
}


function buildDeltaChip(label, latestVal, firstVal, unit, lowerIsBetter = false) {
  const a = parseNum(latestVal);
  const b = parseNum(firstVal);
  if (!a || !b) return "";
  const diff = Math.round((a - b) * 10) / 10;
  const sign = diff > 0 ? "+" : "";
  const tone = diff === 0 ? "neutral" : ((lowerIsBetter ? diff < 0 : diff > 0) ? "good" : "warn");
  return `
    <div class="body-delta-chip tone-${tone}">
      <span class="body-delta-lbl">${label}</span>
      <span class="body-delta-cur">${a}${unit}</span>
      <span class="body-delta-diff">${diff === 0 ? "estável" : `${sign}${diff}${unit}`}</span>
    </div>
  `;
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
      const fatKg = Math.round((latest.weight - lean) * 10) / 10;
      leanEl.textContent = `${lean} kg`;
      bfSubEl.textContent = `Gordura: ${latest.bfPct}% (${fatKg} kg)`;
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

  // Comparativo de medidas (Δ vs 1ª medição) + Metas diárias de Hipertrofia/Recuperação
  const deltaBox = document.getElementById("bodyDeltaStrip");
  if (deltaBox) {
    if (latest && oldest) {
      const chips = [
        buildDeltaChip("Peso", latest.weight, oldest.weight, "kg", false),
        buildDeltaChip("Cintura", latest.waist, oldest.waist, "cm", true),
        buildDeltaChip("Tórax", latest.chest, oldest.chest, "cm", false),
        buildDeltaChip("Braço", latest.arm, oldest.arm, "cm", false),
        buildDeltaChip("Coxa", latest.thigh, oldest.thigh, "cm", false),
        buildDeltaChip("Panturrilha", latest.calf, oldest.calf, "cm", false)
      ].filter(Boolean);
      deltaBox.innerHTML = chips.length
        ? `<div class="body-delta-title">📊 Evolução vs. 1ª medição (${formatDateBr(oldest.date)})</div><div class="body-delta-grid">${chips.join("")}</div>`
        : "";
    } else {
      deltaBox.innerHTML = "";
    }
  }

  const targetsBox = document.getElementById("bodyTargetsBox");
  if (targetsBox) {
    const refWeight = latest ? parseNum(latest.weight) : 0;
    if (refWeight > 0) {
      const protMin = Math.round(refWeight * 1.8);
      const protMax = Math.round(refWeight * 2.2);
      const waterMin = (refWeight * 0.035).toFixed(1);
      const waterMax = (refWeight * 0.045).toFixed(1);
      const creatG = Math.max(3, Math.min(8, Math.round(refWeight * 0.07)));
      targetsBox.innerHTML = `
        <div class="body-targets-grid">
          <div class="body-target-pill">🥩 <b>Proteína/dia:</b> ${protMin}–${protMax} g <small>(1.8–2.2 g/kg)</small></div>
          <div class="body-target-pill">💧 <b>Água/dia:</b> ${waterMin}–${waterMax} L <small>(+0.5L em dia de jogo)</small></div>
          <div class="body-target-pill">⚡ <b>Creatina ref.:</b> ~${creatG} g/dia <small>(0.07 g/kg)</small></div>
        </div>
      `;
    } else {
      targetsBox.innerHTML = `<div style="font-size:0.73rem; color:var(--muted);">Registre seu peso atual para calcular metas diárias de proteína, hidratação e creatina.</div>`;
    }
  }

  // Histórico (com botão Editar + Excluir)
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
      const safeId = escapeHtml(m.id);
      return `
        <div class="mgr-row" style="align-items:flex-start;">
          <div style="min-width:0; flex:1;">
            <div style="font-weight:800; color:#fff;">📅 ${formatDateBr(m.date)} — ${m.weight} kg</div>
            <div style="font-size:0.7rem; color:var(--muted); margin-top:2px;">${extras.length ? extras.join(" • ") : "Somente peso registrado"}</div>
          </div>
          <div style="display:flex; gap:5px; flex-shrink:0;">
            <button type="button" class="timer-btn" style="padding:5px 8px; font-size:0.72rem;" onclick="editBodyMeasurement('${safeId}')" title="Editar medição">✏️</button>
            <button type="button" class="mgr-del-btn" onclick="deleteBodyMeasurement('${safeId}')" title="Excluir medição">🗑️</button>
          </div>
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
