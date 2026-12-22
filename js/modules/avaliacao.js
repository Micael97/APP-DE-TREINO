// Módulo de Avaliação Inteligente do Desempenho (Score 0-100, 5 pilares, diagnóstico e plano de ação)
import {
  appState,
  getSessionObj,
  getDayExercises,
  getOptionsForEx,
  getLogKey,
  getCanonicalMuscleGroup,
  getWeekSortScore,
  stepIsoWeek,
  copyTextToClipboard,
  parseNum,
  parseRepsNumber,
  showToast,
  escapeHtml
} from "../state.js";
import { getCardioEntry } from "./cardio.js";

let lastEvaluationReportText = "";

function clampScore(v) {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function scoreTone(score) {
  if (score >= 82) return "good";
  if (score >= 62) return "mid";
  return "warn";
}

function getTierInfo(totalScore) {
  if (totalScore >= 85) {
    return { badge: "🏆 ELITE", title: "Desempenho de Alto Nível", color: "#00d084", cls: "tier-elite" };
  }
  if (totalScore >= 70) {
    return { badge: "💪 FORTE", title: "Evolução Consistente", color: "#38bdf8", cls: "tier-strong" };
  }
  if (totalScore >= 50) {
    return { badge: "⚡ EM EVOLUÇÃO", title: "Boa Base com Ajustes Pontuais", color: "#f59e0b", cls: "tier-mid" };
  }
  return { badge: "🛡️ ATENÇÃO", title: "Foco em Consistência & Recuperação", color: "#f43f5e", cls: "tier-low" };
}

function buildRadialGaugeSvg(score, color) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const dash = Math.max(0, Math.min(c, (score / 100) * c));
  return `
    <svg viewBox="0 0 110 110" class="eval-gauge-svg" role="img" aria-label="Nota geral ${score} de 100">
      <circle cx="55" cy="55" r="${r}" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="10" />
      <circle cx="55" cy="55" r="${r}" fill="none" stroke="${color}" stroke-width="10"
        stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${c.toFixed(1)}"
        transform="rotate(-90 55 55)" />
      <text x="55" y="54" text-anchor="middle" fill="#f8fafc" font-size="24" font-weight="900">${score}</text>
      <text x="55" y="70" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="800">DE 100</text>
    </svg>
  `;
}

export function renderPerformanceEvaluation({ windowWeeks, knownWeeks, daysOrder, period }) {
  const container = document.getElementById("perfEvaluationCard");
  if (!container) return;

  const countActiveDaysInWeek = (w) => {
    let wDays = 0;
    daysOrder.forEach(d => {
      const s = getSessionObj(w, d);
      const hasLogs = Object.keys(appState.logs || {}).some(k => k.startsWith(`w${w}_${d}_`) && appState.logs[k]?.done);
      if ((s && s.finished) || hasLogs) wDays++;
    });
    return wDays;
  };

  // === PILAR 1: CONSISTÊNCIA & FREQUÊNCIA (25%) ===
  let activeWeeksCount = 0;
  let totalCompletedDays = 0;
  let curWeekDays = 0;
  let streakWeeks = 0;

  windowWeeks.forEach(w => {
    const wDays = countActiveDaysInWeek(w);
    if (wDays > 0) activeWeeksCount++;
    totalCompletedDays += wDays;
    if (w === appState.currentWeek) curWeekDays = wDays;
  });

  // Sequência de semanas ISO realmente consecutivas (sem pular lacunas de meses)
  const refYear = Math.floor(getWeekSortScore(appState.currentWeek) / 100);
  for (let offset = 0; offset < 12; offset++) {
    const w = stepIsoWeek(appState.currentWeek, -offset, refYear);
    const wDays = countActiveDaysInWeek(w);
    if (wDays >= 2) streakWeeks++;
    else if (offset > 0) break;
  }

  const denomWeeks = Math.max(1, activeWeeksCount);
  const consistencyPct = totalCompletedDays > 0 ? Math.min(100, (totalCompletedDays / (denomWeeks * 4)) * 100) : 0;
  const consistencyScore = clampScore(consistencyPct);
  const consistencySub = totalCompletedDays > 0
    ? `${totalCompletedDays}/${denomWeeks * 4} treinos (${denomWeeks} sem ativa${denomWeeks > 1 ? "s" : ""}) • S${appState.currentWeek}: ${curWeekDays}/4`
    : "Nenhum treino registrado ainda";

  // === PILAR 2: PROGRESSÃO DE CARGAS / SOBRECARGA (25%) ===
  let progressed = [];
  let maintained = [];
  let regressed = [];

  daysOrder.forEach(dKey => {
    getDayExercises(dKey).forEach(ex => {
      if (ex.id.endsWith("_mob")) return;
      getOptionsForEx(ex).forEach(opt => {
        const weekPoints = [];
        knownWeeks.forEach(w => {
          let bestW = 0, bestE1rm = 0, bestReps = 0;
          for (let s = 1; s <= Math.max(ex.sets || 4, 8); s++) {
            const e = appState.logs[getLogKey(w, dKey, ex.id, opt.id, s)];
            if (!e || e.done !== true) continue;
            const wv = parseNum(e.weight);
            const rv = parseRepsNumber(e.reps);
            if (rv > bestReps) bestReps = rv;
            if (wv <= 0) continue;
            const e1 = rv > 0 ? wv * (1 + rv / 30) : wv;
            if (wv > bestW) bestW = wv;
            if (e1 > bestE1rm) bestE1rm = e1;
          }
          if (bestW > 0 || bestReps > 0) weekPoints.push({ w, bestW, bestE1rm, bestReps });
        });
        if (weekPoints.length >= 2) {
          const prev = weekPoints[weekPoints.length - 2];
          const curr = weekPoints[weekPoints.length - 1];
          const shortName = opt.label.split("(")[0].trim();
          if (curr.bestW > 0 || prev.bestW > 0) {
            if (curr.bestW > prev.bestW || curr.bestE1rm > prev.bestE1rm + 0.4) {
              progressed.push({ name: shortName, from: `${prev.bestW}kg`, to: `${curr.bestW}kg` });
            } else if (curr.bestW < prev.bestW - 1 && curr.bestE1rm < prev.bestE1rm - 1) {
              regressed.push({ name: shortName, from: `${prev.bestW}kg`, to: `${curr.bestW}kg` });
            } else {
              maintained.push({ name: shortName, w: `${curr.bestW}kg` });
            }
          } else if (curr.bestReps > prev.bestReps) {
            progressed.push({ name: shortName, from: `${prev.bestReps} reps`, to: `${curr.bestReps} reps` });
          } else if (curr.bestReps < prev.bestReps - 1) {
            regressed.push({ name: shortName, from: `${prev.bestReps} reps`, to: `${curr.bestReps} reps` });
          } else {
            maintained.push({ name: shortName, w: `${curr.bestReps} reps` });
          }
        }
      });
    });
  });

  const comparedTotal = progressed.length + maintained.length + regressed.length;
  let progressionScore = 65;
  if (comparedTotal > 0) {
    const progRatio = progressed.length / comparedTotal;
    const stableRatio = (progressed.length + maintained.length) / comparedTotal;
    const regRatio = regressed.length / comparedTotal;
    progressionScore = clampScore(35 + progRatio * 55 + stableRatio * 15 - regRatio * 25);
  } else if (totalCompletedDays > 0) {
    progressionScore = 72; // primeira semana registrada (base inicial)
  } else {
    progressionScore = 0;
  }
  const progressionSub = comparedTotal > 0
    ? `${progressed.length} subiram • ${maintained.length} mantidos • ${regressed.length} em queda`
    : (totalCompletedDays > 0 ? "Base inicial criada (compare na próxima semana)" : "Registre 2+ semanas para medir progressão");

  // === PILAR 3: EQUILÍBRIO MUSCULAR (20%) ===
  const groupSetsWindow = {
    Peitoral: 0, Costas: 0, Ombros: 0, Bíceps: 0, Tríceps: 0,
    Quadríceps: 0, "Posteriores / Glúteos": 0, Panturrilhas: 0, Core: 0
  };
  windowWeeks.forEach(w => {
    daysOrder.forEach(d => {
      getDayExercises(d).forEach(ex => {
        if (ex.id.endsWith("_mob")) return;
        const grp = getCanonicalMuscleGroup(ex);
        if (groupSetsWindow[grp] === undefined) return;
        getOptionsForEx(ex).forEach(opt => {
          for (let s = 1; s <= Math.max(ex.sets || 4, 8); s++) {
            const e = appState.logs[getLogKey(w, d, ex.id, opt.id, s)];
            if (e && e.done === true) groupSetsWindow[grp]++;
          }
        });
      });
    });
  });

  const totalMuscleSets = Object.values(groupSetsWindow).reduce((a, b) => a + b, 0);
  const pushSets = groupSetsWindow.Peitoral + groupSetsWindow.Ombros + groupSetsWindow.Tríceps;
  const pullSets = groupSetsWindow.Costas + groupSetsWindow.Bíceps;
  const quadSets = groupSetsWindow.Quadríceps;
  const postSets = groupSetsWindow["Posteriores / Glúteos"];
  const calfSets = groupSetsWindow.Panturrilhas;

  let balanceScore = 0;
  const balanceAlerts = [];
  if (totalMuscleSets > 0) {
    balanceScore = 92;
    if (pushSets > 0 && pullSets > 0) {
      const ppRatio = pushSets / pullSets;
      if (ppRatio > 1.8) {
        balanceScore -= 14;
        balanceAlerts.push(`Empurrar (${pushSets} séries) muito acima de Puxar (${pullSets} séries) — capriche nas remadas/puxadas.`);
      } else if (ppRatio < 0.55) {
        balanceScore -= 10;
        balanceAlerts.push(`Puxar (${pullSets} séries) bem acima de Empurrar (${pushSets} séries).`);
      }
    } else if (pushSets > 0 && pullSets === 0) {
      balanceScore -= 18;
      balanceAlerts.push("Nenhuma série de Costas/Bíceps registrada no ciclo.");
    }
    if (quadSets > 0 && postSets < quadSets * 0.5) {
      balanceScore -= 18;
      balanceAlerts.push(`Posteriores/Glúteos (${postSets} séries) abaixo da metade de Quadríceps (${quadSets}) — atenção p/ sprints no society.`);
    }
    if (quadSets + postSets >= 8 && calfSets === 0) {
      balanceScore -= 10;
      balanceAlerts.push("Panturrilhas/Sóleo sem séries registradas (importante para proteger o tendão de Aquiles no society).");
    }
    balanceScore = clampScore(balanceScore);
  }
  const balanceSub = totalMuscleSets > 0
    ? `Empurrar ${pushSets} vs Puxar ${pullSets} • Quad ${quadSets} vs Post ${postSets}`
    : "Conclua séries para avaliar o equilíbrio muscular";

  // === PILAR 4: CARDIO & CONDICIONAMENTO (15%) ===
  let cardioMins = 0, cardioSessions = 0, stressSum = 0, stressCnt = 0;
  windowWeeks.forEach(w => {
    daysOrder.forEach(d => {
      const c = getCardioEntry(w, d);
      const mins = Number(c.minutes) || 0;
      const st = Number(c.stress) || 0;
      if (c.done || mins > 0 || st > 0) {
        cardioSessions++;
        cardioMins += mins;
        if (st > 0) { stressSum += st; stressCnt++; }
      }
    });
  });
  const cardioTarget = denomWeeks * 60; // meta: ~60 min/sem (20+15+10+15)
  const avgStress = stressCnt > 0 ? Math.round((stressSum / stressCnt) * 10) / 10 : 0;
  let cardioScore = cardioMins > 0 ? clampScore((cardioMins / cardioTarget) * 100) : (cardioSessions > 0 ? 55 : 0);
  if (avgStress >= 8 && cardioScore > 60) cardioScore = clampScore(cardioScore - 10);
  const cardioSub = cardioSessions > 0
    ? `${cardioMins} min em ${cardioSessions} sessão(ões) (meta ${cardioTarget}m)${avgStress ? ` • Estresse ${avgStress}/10` : ""}`
    : "Sem cardio registrado nas últimas semanas";

  // === PILAR 5: PRONTIDÃO & GESTÃO DE FADIGA (15%) ===
  const recentFatigue = (appState.fatigueHistory || []).slice(0, 6);
  let readinessScore = 75;
  let avgHooper = 0;
  let redCount = 0;
  let highTendonCount = 0;
  if (recentFatigue.length > 0) {
    const hooperList = recentFatigue.map(f => Number(f.hooper) || 0).filter(v => v > 0);
    avgHooper = hooperList.length ? Math.round((hooperList.reduce((a, b) => a + b, 0) / hooperList.length) * 10) / 10 : 0;
    redCount = recentFatigue.filter(f => f.level === "red" || f.redFlag).length;
    highTendonCount = recentFatigue.filter(f => Number(f.tendon) >= 4 || f.tendon24h === "Sim").length;

    readinessScore = 95;
    if (avgHooper >= 20) readinessScore -= 35;
    else if (avgHooper >= 16) readinessScore -= 18;
    else if (avgHooper >= 13) readinessScore -= 8;
    readinessScore -= redCount * 15;
    readinessScore -= highTendonCount * 8;
    readinessScore = clampScore(readinessScore);
  }
  const readinessSub = recentFatigue.length > 0
    ? `Hooper méd: ${avgHooper || "--"}/28 • ${redCount} alerta(s) vermelho(s)`
    : "Registre pós-jogo na aba Fadiga para refinar a prontidão";

  // === NOTA GERAL PONDERADA ===
  const hasAnyWorkoutData = totalCompletedDays > 0 || totalMuscleSets > 0;
  const totalScore = hasAnyWorkoutData
    ? clampScore(
        consistencyScore * 0.25 +
        progressionScore * 0.25 +
        balanceScore * 0.20 +
        cardioScore * 0.15 +
        readinessScore * 0.15
      )
    : 0;

  const tier = hasAnyWorkoutData
    ? getTierInfo(totalScore)
    : { badge: "🚀 INÍCIO", title: "Registre seu 1º Treino para Avaliar", color: "#64748b", cls: "tier-mid" };

  // === PONTOS FORTES & PLANO DE AÇÃO ===
  const strengths = [];
  const actions = [];

  if (consistencyScore >= 75) {
    strengths.push(`Ótima consistência: ${totalCompletedDays} treino(s) concluído(s)${streakWeeks >= 2 ? ` (${streakWeeks} semanas seguidas ativas)` : ""}.`);
  } else if (hasAnyWorkoutData) {
    actions.push(`Aumente a regularidade semanal: você fechou ${curWeekDays}/4 dias na S${appState.currentWeek}. Tente cumprir ao menos 3–4 dias.`);
  }

  if (progressed.length > 0) {
    const topProg = progressed.slice(0, 2).map(p => `${p.name} (${p.from}→${p.to})`).join(" e ");
    strengths.push(`Sobrecarga progressiva ativa em ${progressed.length} aparelho(s): ${topProg}.`);
  }
  if (maintained.length > 0 && progressed.length === 0) {
    actions.push(`Hora de buscar progressão: tente +1 rep ou +2kg em ${maintained[0].name} (${maintained[0].w}).`);
  }
  if (regressed.length > 0) {
    actions.push(`Queda de carga detectada em ${regressed[0].name} (${regressed[0].from}→${regressed[0].to}) — cheque sono, fadiga pós-jogo e recuperação.`);
  }

  if (balanceScore >= 85 && totalMuscleSets > 0) {
    strengths.push("Bom equilíbrio entre empurrar/puxar e cadeia anterior/posterior.");
  }
  balanceAlerts.forEach(a => actions.push(a));

  if (cardioScore >= 75) {
    strengths.push(`Cardio em dia (${cardioMins} min no ciclo) — excelente suporte de fôlego para o society.`);
  } else if (hasAnyWorkoutData) {
    actions.push(`Adicione cardio pós-treino (${cardioMins}/${cardioTarget} min): 15–20 min em Zona 1/2 já aceleram recuperação e resistência.`);
  }

  if (recentFatigue.length > 0) {
    if (readinessScore >= 80) {
      strengths.push(`Prontidão controlada (Hooper médio ${avgHooper || "--"}/28) — corpo respondendo bem à rotina treino + society.`);
    } else {
      if (highTendonCount > 0) actions.push("Sinais recorrentes em tendões (≥4/10): mantenha a Cadeira Extensora isométrica e sóleo/panturrilha em dia.");
      if (avgHooper >= 16 || redCount > 0) actions.push(`Fadiga acumulada (Hooper ${avgHooper}/28): priorize 7h+ de sono, Lombar Safe ON e mantenha RIR 2-3.`);
    }
  } else {
    actions.push("Preencha a aba 🔋 Fadiga após os jogos de Domingo e Quinta para o app adaptar automaticamente suas séries.");
  }

  // Dados corporais integrados ao diagnóstico
  const bodyList = [...(appState.bodyMetrics || [])].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  if (bodyList.length >= 2) {
    const latestB = bodyList[0];
    const firstB = bodyList[bodyList.length - 1];
    if (latestB.waist && firstB.waist && Number(latestB.waist) < Number(firstB.waist)) {
      const wDrop = Math.round((Number(firstB.waist) - Number(latestB.waist)) * 10) / 10;
      strengths.push(`Composição corporal evoluindo: cintura reduziu -${wDrop} cm desde ${firstB.date.slice(5).split("-").reverse().join("/")}.`);
    }
  }

  if (!strengths.length) {
    strengths.push("Estrutura de treino, mobilidade e controle lombar já configurados — conclua seus treinos para liberar a análise completa.");
  }
  if (!actions.length) {
    actions.push("Continue progredindo carga de forma controlada (RIR 1–2) mantendo a proteção lombar e a recuperação pós-jogo.");
  }

  const pillars = [
    { icon: "📅", name: "Consistência", score: consistencyScore, sub: consistencySub },
    { icon: "📈", name: "Progressão de Cargas", score: progressionScore, sub: progressionSub },
    { icon: "⚖️", name: "Equilíbrio Muscular", score: balanceScore, sub: balanceSub },
    { icon: "🏃", name: "Cardio & Fôlego", score: cardioScore, sub: cardioSub },
    { icon: "🔋", name: "Prontidão & Fadiga", score: readinessScore, sub: readinessSub }
  ];

  // Guarda texto copiável da avaliação
  lastEvaluationReportText = [
    `📊 *AVALIAÇÃO DE DESEMPENHO — S${appState.currentWeek} (${period.toUpperCase()})*`,
    `Nota Geral: *${totalScore}/100* (${tier.badge} — ${tier.title})`,
    "",
    ...pillars.map(p => `• ${p.icon} *${p.name}:* ${p.score}/100 (${p.sub})`),
    "",
    "✅ *Pontos Fortes:*",
    ...strengths.map(s => `  - ${s}`),
    "",
    "🎯 *Plano de Ação:*",
    ...actions.map(a => `  - ${a}`)
  ].join("\n");

  container.innerHTML = `
    <div class="eval-header">
      <div>
        <div class="eval-title-row">
          <h3 style="margin:0;">🧠 Avaliação Inteligente do Desempenho</h3>
          <span class="eval-tier-pill ${tier.cls}">${tier.badge}</span>
        </div>
        <div class="eval-subtitle">${tier.title} • Análise de S${windowWeeks[0]} a S${windowWeeks[windowWeeks.length - 1]}</div>
      </div>
      <button type="button" class="timer-btn" onclick="copyPerformanceEvaluation()" title="Copiar relatório completo">📋 Copiar</button>
    </div>

    <div class="eval-top-grid">
      <div class="eval-gauge-wrap">
        ${buildRadialGaugeSvg(totalScore, tier.color)}
      </div>
      <div class="eval-pillars">
        ${pillars.map(p => `
          <div class="eval-pillar-row">
            <div class="eval-pillar-head">
              <span class="eval-pillar-name">${p.icon} ${p.name}</span>
              <span class="eval-pillar-score tone-${scoreTone(p.score)}">${p.score}/100</span>
            </div>
            <div class="eval-pillar-bar"><div class="eval-pillar-fill tone-${scoreTone(p.score)}" style="width:${p.score}%;"></div></div>
            <div class="eval-pillar-sub">${escapeHtml(p.sub)}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="eval-insights-grid">
      <div class="eval-insight-box good">
        <div class="eval-insight-title">✅ Pontos Fortes</div>
        <ul>${strengths.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
      </div>
      <div class="eval-insight-box action">
        <div class="eval-insight-title">🎯 O que focar na próxima semana</div>
        <ul>${actions.map(a => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}

export async function copyPerformanceEvaluation() {
  if (!lastEvaluationReportText) {
    showToast("⚠️ Abra a aba Desempenho para gerar a avaliação primeiro.");
    return;
  }
  const copied = await copyTextToClipboard(lastEvaluationReportText);
  showToast(copied ? "📋 Avaliação de desempenho copiada!" : "⚠️ Não foi possível copiar a avaliação.");
}
