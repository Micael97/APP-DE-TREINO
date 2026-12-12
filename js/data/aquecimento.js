// Protocolos de aquecimento pré-jogo (Quinta 22h, Domingo) e recuperação pós-jogo
export const GAME_WARMUP_DB = {
  qui22: {
    title: "Quinta-Feira 22h00 — Pré-Jogo Dinâmico (12 min)",
    banner: "⚡ Foco 15 min antes do jogo: soltar psoas/quadril, ativar glúteo médio e aquecer isquiotibiais e adutores de forma dinâmica (evite alongamento estático forte antes de sprints).",
    items: [
      { id: "q_1", phase: "Fase 1: Mobilidade Lombar (3 min)", name: "Alongamento Dinâmico de Iliopsoas + Giro Torácico", durationSec: 45, reps: "8 pulsos/lado (45s)", muscle: "Iliopsoas & Lombar", desc: "Semi-ajoelhado, contraia o glúteo de trás e projete o quadril suavemente por 2s.", yt: "alongamento dinamico iliopsoas mobilidade quadril futebol" },
      { id: "q_2", phase: "Fase 1: Tornozelo (2 min)", name: "Mobilidade Dinâmica de Tornozelo & Sóleo", durationSec: 40, reps: "12 avanços/lado (40s)", muscle: "Tornozelo & Aquiles", desc: "Avance o joelho à frente na parede/alambrado sem tirar o calcanhar do chão.", yt: "mobilidade tornozelo parede aquecimento futebol" },
      { id: "q_3", phase: "Fase 2: Alongamento Dinâmico (3 min)", name: "Chute Frontal Controlado + Abertura de Virilha", durationSec: 60, reps: "10 reps/perna (60s)", muscle: "Isquiotibiais & Adutores", desc: "Eleve a perna estendida à frente e faça rotações de quadril ('abrir o portão').", yt: "aquecimento dinamico futebol posteriores e adutores" },
      { id: "q_4", phase: "Fase 2: Virilha & Adutores (2 min)", name: "Agachamento Cossack Dinâmico Curto", durationSec: 45, reps: "8 transferências/lado", muscle: "Adutores & Glúteo Médio", desc: "Transfira o peso lateralmente flexionando um joelho para blindar a virilha.", yt: "cossack squat aquecimento adutores futebol" },
      { id: "q_5", phase: "Fase 3: Potenciação Neural (2 min)", name: "Skipping Alto + 3 Sprints Progressivos (60-90%)", durationSec: 60, reps: "20s Skipping + 3 tiros 15m", muscle: "SNC & Posteriores", desc: "Eleve os joelhos no lugar e faça 3 arrancadas curtas antes do apito inicial.", yt: "aquecimento fifa 11+ futebol society sprints" }
    ]
  },
  dom: {
    title: "Domingo — Despertar Articular & Pré-Jogo (15 min)",
    banner: "☀️ Jogo de Domingo: Destrave quadril e coluna antes de acelerar no gramado sintético.",
    items: [
      { id: "d_1", phase: "Fase 1: Coluna & Quadril (3 min)", name: "World's Greatest Stretch Dinâmico", durationSec: 60, reps: "5 reps/lado", muscle: "Posterior, Virilha & Torácica", desc: "Passo longo à frente, mão no chão/banco e gire o tronco para cima.", yt: "worlds greatest stretch aquecimento futebol" },
      { id: "d_2", phase: "Fase 1: Ativação Glútea (3 min)", name: "Ponte de Glúteo ou Passada Lateral", durationSec: 45, reps: "12 reps/lado", muscle: "Glúteo Máximo & Médio", desc: "Acorda os glúteos para poupar lombar e isquiotibiais durante a partida.", yt: "ponte de gluteo ativacao pre treino futebol" },
      { id: "d_3", phase: "Fase 2: Dinâmico Coxa/Posterior (3 min)", name: "Calcanhar no Glúteo + Varredura (Scoops)", durationSec: 60, reps: "10 passos alternados", muscle: "Quadríceps & Isquiotibiais", desc: "Puxe o pé atrás em movimento e varra as mãos debaixo para cima com calcanhar no chão.", yt: "hamstring scoops dynamic warmup soccer" },
      { id: "d_4", phase: "Fase 3: Mudança de Direção (3 min)", name: "Deslocamento Lateral + Parada Unipodal", durationSec: 60, reps: "4 idas e vindas", muscle: "Patelar & Tornozelo", desc: "Desloque lateralmente baixo e estabilize em uma perna por 2 segundos.", yt: "aquecimento mudanca de direcao futebol society" },
      { id: "d_5", phase: "Fase 3: Chute & Sprints (3 min)", name: "Balanço de Perna Cruzado + 3 Arrancadas", durationSec: 60, reps: "10 balanços + 3 tiros", muscle: "Iliopsoas & Explosão", desc: "Simule passes/chutes balançando a perna e finalize com 3 tiros progressivos.", yt: "leg swings aquecimento futebol chute" }
    ]
  },
  pos: {
    title: "Pós-Jogo — Soltura & Descompressão Lombar (8 min)",
    banner: "🧘 Faça após o apito final: alongamento ESTÁTICO SUAVE para descomprimir L4-L5/L5-S1 e acelerar a recuperação.",
    items: [
      { id: "p_1", phase: "Descompressão #1 (2 min)", name: "Postura da Criança ou Joelhos ao Peito", durationSec: 60, reps: "2x30s respirando fundo", muscle: "Paravertebrais Lombares", desc: "Solte o peso do quadril e respire pelo abdômen para abrir espaço nos discos.", yt: "postura da crianca alongamento lombar" },
      { id: "p_2", phase: "Soltura Psoas (2 min)", name: "Alongamento Estático de Iliopsoas", durationSec: 60, reps: "30s por perna", muscle: "Iliopsoas & Reto Femoral", desc: "Alongar o psoas pós-jogo evita acordar com a lombar travada.", yt: "alongamento iliopsoas dor lombar" },
      { id: "p_3", phase: "Soltura Piriforme (2 min)", name: "Alongamento Figura 4 Deitado", durationSec: 60, reps: "30s por lado", muscle: "Glúteo & Piriforme", desc: "Cruze o tornozelo sobre o joelho oposto deitado e puxe suavemente.", yt: "alongamento piriforme deitado figura 4" },
      { id: "p_4", phase: "Adutores & Panturrilha (2 min)", name: "Borboleta Sentado + Panturrilha na Parede", durationSec: 60, reps: "30s cada", muscle: "Virilha & Aquiles", desc: "Apoie a coluna na parede para a borboleta e depois alongue a panturrilha.", yt: "alongamento adutores borboleta e panturrilha" }
    ]
  }
};

