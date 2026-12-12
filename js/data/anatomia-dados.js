// Perfis biomecânicos (músculos agonistas, sinergistas, antagonistas e animações) para treinos e aquecimentos

export const BIOMECH_PROFILES = {
  // SEGUNDA — Superiores A
  seg_mob: {
    joint: "Coluna Torácica & Escápula",
    animType: "row_pull",
    agonists: ["upperback", "shoulders_post"],
    synergists: ["traps", "core"],
    antagonists: ["chest", "shoulders"],
    agonistText: "Trapézio Médio/Inferior, Romboides e Extensores Torácicos — abrem o tórax e estabilizam as escápulas.",
    synergistText: "Manguito Rotador (Infra-espinhal/Redondo Menor) e Core — controlam a rotação sem compensar na lombar.",
    antagonistText: "Peitoral Maior/Menor e Deltoide Anterior — alongam e soltam a rigidez anterior do ombro.",
    note: "A extensão torácica e o deslocamento de ombros ativam os retratores escapulares (vermelho) enquanto soltam o encurtamento do peitoral (azul)."
  },
  seg_sup: {
    joint: "Ombro + Cotovelo",
    animType: "chest_press",
    agonists: ["chest"],
    synergists: ["shoulders", "triceps"],
    antagonists: ["lats", "upperback", "shoulders_post"],
    agonistText: "Peitoral Maior (ênfase porção clavicular/superior) — realiza a adução horizontal e flexão do ombro.",
    synergistText: "Deltoide Anterior e Tríceps Braquial — auxiliam a empurrar a carga acima do peito.",
    antagonistText: "Grande Dorsal, Romboides, Trapézio Médio e Deltoide Posterior — estabilizam as escápulas no banco.",
    note: "Na subida (Concêntrica), o Peitoral (vermelho) encurta aproximando os braços à frente enquanto os músculos das Costas (azul) estabilizam a base."
  },
  seg_rem: {
    joint: "Ombro + Escápula",
    animType: "row_pull",
    agonists: ["upperback", "lats"],
    synergists: ["biceps", "shoulders_post", "forearms"],
    antagonists: ["chest", "shoulders"],
    agonistText: "Grande Dorsal, Romboides e Trapézio Médio — puxam os cotovelos para trás e retraem as escápulas.",
    synergistText: "Bíceps Braquial, Braquial, Deltoide Posterior e Antebraços.",
    antagonistText: "Peitoral Maior e Deltoide Anterior — alongam durante a contração das costas e equilibram o ombro.",
    note: "Na puxada (Concêntrica), Dorsais e Romboides (vermelho) fecham as escápulas enquanto o Peitoral (azul) abre e alonga na frente."
  },
  seg_des: {
    joint: "Ombro + Cotovelo",
    animType: "shoulder_press",
    agonists: ["shoulders"],
    synergists: ["triceps", "traps", "core"],
    antagonists: ["lats"],
    agonistText: "Deltoide Anterior e Lateral — elevam o úmero em abdução/flexão acima da cabeça.",
    synergistText: "Tríceps Braquial, Trapézio Superior/Serrátil e Core (estabilização lombar).",
    antagonistText: "Grande Dorsal (e Peitoral Inferior) — alongam durante o empurrão vertical e controlam a descida.",
    note: "Ao empurrar acima da cabeça (Concêntrica), os Deltoides (vermelho) contraem intensamente enquanto o Grande Dorsal (azul) se alonga na lateral do tronco."
  },
  seg_pux: {
    joint: "Ombro + Cotovelo",
    animType: "lat_pulldown",
    agonists: ["lats"],
    synergists: ["upperback", "biceps", "forearms"],
    antagonists: ["shoulders", "chest"],
    agonistText: "Grande Dorsal (Lats) e Redondo Maior — puxam o úmero para baixo (adução/extensão do ombro).",
    synergistText: "Romboides, Trapézio Inferior, Bíceps Braquial e Flexores do Antebraço.",
    antagonistText: "Deltoide Lateral/Anterior e Peitoral Superior — alongam na puxada e equilibram o retorno.",
    note: "Na puxada vertical (Concêntrica), o Grande Dorsal (vermelho) contrai trazendo os cotovelos junto ao tronco enquanto os Deltoides (azul) alongam."
  },
  seg_ele: {
    joint: "Ombro (Abdução)",
    animType: "lateral_raise",
    agonists: ["shoulders"],
    synergists: ["traps", "forearms"],
    antagonists: ["lats", "chest"],
    agonistText: "Deltoide Lateral (Porção Acromial) — principal motor da abdução lateral do braço.",
    synergistText: "Supra-espinhal, Trapézio Superior e Antebraços (estabilização do punho).",
    antagonistText: "Grande Dorsal e Peitoral Maior (adutores do ombro) — alongam à medida que o braço sobe.",
    note: "Na elevação (Concêntrica), o Deltoide Lateral (vermelho) contrai abrindo o braço até 90° enquanto Dorsal e Peitoral (azul) relaxam/alongam."
  },
  seg_tri: {
    joint: "Cotovelo (Extensão)",
    animType: "elbow_ext",
    agonists: ["triceps"],
    synergists: ["forearms"],
    antagonists: ["biceps"],
    agonistText: "Tríceps Braquial (Cabeças Longa, Lateral e Medial) — estende o cotovelo contra a carga.",
    synergistText: "Ancôneo e Estabilizadores do Punho/Ombro.",
    antagonistsText: "",
    antagonistText: "Bíceps Braquial e Braquial — alongam durante a extensão e ajudam a frear o retorno.",
    note: "Na extensão (Concêntrica), o Tríceps (vermelho) engrossa e empurra o antebraço enquanto o Bíceps (azul) se alonga na frente do braço."
  },
  seg_bic: {
    joint: "Cotovelo (Flexão)",
    animType: "elbow_flex",
    agonists: ["biceps"],
    synergists: ["forearms"],
    antagonists: ["triceps"],
    agonistText: "Bíceps Braquial (Cabeça Longa e Curta) e Braquial — flexionam o cotovelo e supinam o antebraço.",
    synergistText: "Braquiorradial e Flexores do Antebraço — estabilizam o punho e reforçam a pegada.",
    antagonistText: "Tríceps Braquial — relaxa e alonga na subida, controlando o retorno na descida.",
    note: "Na subida (Concêntrica), o Bíceps (vermelho) encurta puxando o antebraço enquanto o Tríceps (azul) alonga na parte posterior."
  },

  // TERÇA — Inferiores A
  ter_mob: {
    joint: "Quadril & Tornozelo",
    animType: "hip_hinge",
    agonists: ["glutes", "calves"],
    synergists: ["adductors", "core"],
    antagonists: ["quads", "hamstrings"],
    agonistText: "Glúteo Médio (mini-band), Rotadores do Quadril (90/90) e Complexo Tornozelo/Sóleo.",
    synergistText: "Adutores e Core — mantêm a pelve neutra durante os giros de quadril.",
    antagonistText: "Flexores do Quadril e Cadeia Posterior rígida — ganham amplitude antes das cargas.",
    note: "Ativa os estabilizadores do quadril (vermelho) e libera a dorsiflexão de tornozelo para agachar fundo sem arredondar a lombar."
  },
  ter_aga: {
    joint: "Joelho + Quadril",
    animType: "squat_press",
    agonists: ["quads", "glutes"],
    synergists: ["adductors", "core", "calves"],
    antagonists: ["hamstrings"],
    agonistText: "Quadríceps (extensão do joelho) e Glúteo Máximo (extensão do quadril) — motores principais da subida.",
    synergistText: "Adutor Magno, Core/Eretores da Espinha e Panturrilhas — mantêm tronco firme e joelhos alinhados.",
    antagonistText: "Isquiotibiais — atuam como estabilizadores dinâmicos (paradoxo de Lombard) controlando o joelho.",
    note: "Na subida (Concêntrica), Quadríceps e Glúteos (vermelho) estendem joelho e quadril juntos enquanto os Isquiotibiais (azul) estabilizam a articulação."
  },
  ter_pos: {
    joint: "Quadril (Dobradiça / Hinge)",
    animType: "hip_hinge",
    agonists: ["hamstrings", "glutes"],
    synergists: ["core", "lats", "forearms"],
    antagonists: ["quads"],
    agonistText: "Isquiotibiais e Glúteo Máximo — executam a extensão potente do quadril na dobradiça (RDL).",
    synergistText: "Eretores da Espinha/Core (isometria lombar), Grande Dorsal (barra próxima à coxa) e Antebraços.",
    antagonistText: "Quadríceps e Iliopsoas (flexores do quadril) — alongam na extensão final do quadril.",
    note: "Na descida, o quadril recua alongando Isquiotibiais sob tensão; na subida (Concêntrica), Glúteos e Posteriores (vermelho) empurram o quadril à frente."
  },
  ter_leg: {
    joint: "Joelho + Quadril",
    animType: "squat_press",
    agonists: ["quads", "glutes"],
    synergists: ["adductors", "calves"],
    antagonists: ["hamstrings"],
    agonistText: "Quadríceps e Glúteo Máximo — empurram a plataforma com carga alta e lombar protegida no encosto.",
    synergistText: "Adutor Magno e Panturrilhas.",
    antagonistText: "Isquiotibiais — estabilizam o joelho durante toda a extensão da perna.",
    note: "Ao empurrar a plataforma (Concêntrica), Quadríceps e Glúteos (vermelho) contraem forte enquanto os Isquiotibiais (azul) equilibram o joelho."
  },
  ter_fle: {
    joint: "Joelho (Flexão)",
    animType: "knee_flex",
    agonists: ["hamstrings"],
    synergists: ["calves", "glutes"],
    antagonists: ["quads"],
    agonistText: "Isquiotibiais (Bíceps Femoral, Semitendinoso e Semimembranáceo) — flexionam o joelho e blindam para sprints.",
    synergistText: "Gastrocnêmio (Panturrilha) e Glúteo Máximo (estabilização pélvica).",
    antagonistText: "Quadríceps — relaxa e alonga na frente da coxa durante a flexão do joelho.",
    note: "Na flexão (Concêntrica), os Posteriores (vermelho) encurtam puxando o rolo em direção ao glúteo enquanto o Quadríceps (azul) se alonga na frente."
  },
  ter_pan: {
    joint: "Tornozelo (Flexão Plantar)",
    animType: "calf_raise",
    agonists: ["calves"],
    synergists: ["hamstrings"],
    antagonists: ["quads"],
    agonistText: "Gastrocnêmio (cabeças medial e lateral) e Sóleo — realizam a flexão plantar com joelho estendido.",
    synergistText: "Fibular Longo/Curto e Tibial Posterior — estabilizam o arco do pé no apoio.",
    antagonistText: "Tibial Anterior (frente da canela) — alonga na subida e controla a dorsiflexão na descida.",
    note: "Na subida (Concêntrica), a Panturrilha (vermelho) contrai elevando o calcanhar enquanto o Tibial Anterior (azul) alonga na frente da canela."
  },
  ter_cor: {
    joint: "Coluna Lombar / Core",
    animType: "core_brace",
    agonists: ["core"],
    synergists: ["lats", "shoulders", "glutes"],
    antagonists: ["upperback"],
    agonistText: "Reto Abdominal, Transverso do Abdômen e Oblíquos — resistem à hiperextensão da coluna.",
    synergistText: "Grande Dorsal, Serrátil Anterior e Glúteos (retroversão pélvica protetora).",
    antagonistText: "Eretores da Espinha (Paravertebrais) — equilibram a tensão anterior para manter a coluna neutra.",
    note: "Na contração (Concêntrica/Anti-extensão), o Abdômen (vermelho) trava as costelas para dentro protegendo a lombar contra o arqueamento."
  },

  // QUINTA — Superiores B + Priming
  qui_mob: {
    joint: "Quadril, Virilha & Escápulas",
    animType: "hip_adduction",
    agonists: ["adductors", "glutes"],
    synergists: ["core", "upperback"],
    antagonists: ["quads", "hamstrings"],
    agonistText: "Adutores (Cossack), Glúteo Médio e Escápulas — preparam quadril e virilha para o Society da noite.",
    synergistText: "Core e Trapézio Inferior — alinham o tronco nos deslocamentos laterais.",
    antagonistText: "Iliopsoas e Cadeia Anterior encurtada — soltam a tensão antes do jogo.",
    note: "O trabalho dinâmico lateral abre os adutores e ativa glúteo médio (vermelho), deixando o quadril solto para mudanças de direção."
  },
  qui_sup: {
    joint: "Ombro + Cotovelo",
    animType: "chest_press",
    agonists: ["chest"],
    synergists: ["shoulders", "triceps"],
    antagonists: ["lats", "upperback", "shoulders_post"],
    agonistText: "Peitoral Superior (Porção Clavicular) — principal motor na inclinação do banco.",
    synergistText: "Deltoide Anterior e Tríceps Braquial.",
    antagonistText: "Grande Dorsal, Romboides e Deltoide Posterior — estabilizam os ombros na descida.",
    note: "Na fase concêntrica, o Peitoral Superior (vermelho) contrai empurrando os halteres para cima enquanto as Costas (azul) ancoram o banco."
  },
  qui_bar: {
    joint: "Ombro + Cotovelo",
    animType: "lat_pulldown",
    agonists: ["lats"],
    synergists: ["upperback", "biceps", "forearms", "core"],
    antagonists: ["shoulders", "chest"],
    agonistText: "Grande Dorsal (Lats) e Redondo Maior — puxam o corpo/alavanca para baixo.",
    synergistText: "Bíceps Braquial, Trapézio Inferior, Romboides, Antebraços e Core.",
    antagonistText: "Deltoides e Peitoral Superior — alongam na tração vertical.",
    note: "Na puxada (Concêntrica), os Dorsais (vermelho) contraem puxando os cotovelos para baixo enquanto os Ombros/Peitoral (azul) alongam."
  },
  qui_rem: {
    joint: "Ombro + Escápula",
    animType: "row_pull",
    agonists: ["lats", "upperback"],
    synergists: ["biceps", "shoulders_post", "forearms"],
    antagonists: ["chest", "shoulders"],
    agonistText: "Grande Dorsal (porção baixa/média) e Romboides — tracionam o cabo em direção ao umbigo.",
    synergistText: "Bíceps Braquial, Deltoide Posterior e Antebraços.",
    antagonistText: "Peitoral Maior e Deltoide Anterior — alongam na retração escapular.",
    note: "Ao puxar o triângulo/cabo (Concêntrica), Dorsais e Costas Média (vermelho) contraem enquanto o Peitoral (azul) abre na frente."
  },
  qui_cru: {
    joint: "Ombro (Abdução Horizontal)",
    animType: "row_pull",
    agonists: ["shoulders_post", "upperback"],
    synergists: ["traps"],
    antagonists: ["chest", "shoulders"],
    agonistText: "Deltoide Posterior, Romboides e Trapézio Médio — abrem os braços para trás corrigindo a postura.",
    synergistText: "Infra-espinhal e Redondo Menor (manguito rotador).",
    antagonistText: "Peitoral Maior e Deltoide Anterior — alongam completamente na abertura.",
    note: "Na abertura posterior (Concêntrica), o Deltoide Posterior e Costas Altas (vermelho) contraem enquanto o Peitoral (azul) alonga na frente."
  },
  qui_ele: {
    joint: "Ombro (Abdução na Polia)",
    animType: "lateral_raise",
    agonists: ["shoulders"],
    synergists: ["traps", "forearms"],
    antagonists: ["lats", "chest"],
    agonistText: "Deltoide Lateral — tensão contínua na polia desde o início do movimento.",
    synergistText: "Supra-espinhal e Trapézio Superior.",
    antagonistText: "Grande Dorsal e Peitoral Maior — alongam durante a abdução.",
    note: "A polia mantém resistência mesmo embaixo: o Deltoide Lateral (vermelho) contrai elevando o braço enquanto Dorsal/Peitoral (azul) alongam."
  },
  qui_bic: {
    joint: "Cotovelo (Flexão)",
    animType: "elbow_flex",
    agonists: ["biceps"],
    synergists: ["forearms"],
    antagonists: ["triceps"],
    agonistText: "Bíceps Braquial (ênfase cabeça longa no banco inclinado ou cabeça curta/braquial no Scott).",
    synergistText: "Braquiorradial e Flexores do Punho.",
    antagonistText: "Tríceps Braquial — alonga durante toda a flexão do cotovelo.",
    note: "Na flexão (Concêntrica), o Bíceps (vermelho) encurta e ganha volume enquanto o Tríceps (azul) alonga atrás do úmero."
  },
  qui_tri: {
    joint: "Cotovelo (Extensão na Polia)",
    animType: "elbow_ext",
    agonists: ["triceps"],
    synergists: ["forearms"],
    antagonists: ["biceps"],
    agonistText: "Tríceps Braquial (destaque cabeça lateral e medial ao abrir a corda no final).",
    synergistText: "Ancôneo e Antebraços.",
    antagonistText: "Bíceps Braquial — alonga e estabiliza o retorno na polia.",
    note: "Ao empurrar a corda para baixo (Concêntrica), o Tríceps (vermelho) contrai forte enquanto o Bíceps (azul) relaxa e alonga."
  },

  // SEXTA — Inferiores B (Pós-Jogo)
  sex_mob: {
    joint: "Quadril, Tornozelo & Torácica",
    animType: "hip_hinge",
    agonists: ["glutes", "calves"],
    synergists: ["core", "adductors"],
    antagonists: ["hamstrings", "quads"],
    agonistText: "Glúteos, Panturrilha/Tornozelo e Mobilidade Global Pós-Jogo.",
    synergistText: "Core e Adutores — reduzem rigidez após a partida de quinta.",
    antagonistText: "Isquiotibiais e Quadríceps fatigados — recebem fluxo sanguíneo e liberação miofascial.",
    note: "Combina liberação e mobilidade para restaurar a amplitude de quadril e tornozelo após os sprints do society."
  },
  sex_uni: {
    joint: "Joelho + Quadril Unilateral",
    animType: "squat_press",
    agonists: ["quads", "glutes"],
    synergists: ["adductors", "core", "calves"],
    antagonists: ["hamstrings"],
    agonistText: "Quadríceps e Glúteo Máximo/Médio (unilateral) — força específica de arranque e estabilidade de joelho.",
    synergistText: "Adutores, Core e Estabilizadores de Tornozelo.",
    antagonistText: "Isquiotibiais — estabilizam o joelho na aterrissagem e na subida unilateral.",
    note: "Na subida unilateral (Concêntrica), Quadríceps e Glúteo (vermelho) impulsionam o corpo enquanto os Isquiotibiais (azul) protegem o joelho."
  },
  sex_ext: {
    joint: "Joelho (Extensão)",
    animType: "knee_ext",
    agonists: ["quads"],
    synergists: ["core"],
    antagonists: ["hamstrings"],
    agonistText: "Quadríceps (Reto Femoral, Vasto Lateral, Medial e Intermédio) — estende o joelho e fortalece o tendão patelar.",
    synergistText: "Core / Abdômen — mantém o quadril colado no banco.",
    antagonistText: "Isquiotibiais — alongam atrás da coxa e protegem a articulação do joelho.",
    note: "Ao estender a perna (Concêntrica), o Quadríceps (vermelho) encurta na frente da coxa enquanto os Isquiotibiais (azul) alongam atrás."
  },
  sex_fle: {
    joint: "Joelho (Flexão Sentado)",
    animType: "knee_flex",
    agonists: ["hamstrings"],
    synergists: ["calves", "glutes"],
    antagonists: ["quads"],
    agonistText: "Isquiotibiais (trabalhados em maior comprimento muscular com o quadril flexionado).",
    synergistText: "Gastrocnêmio (Panturrilha) e Glúteo Máximo.",
    antagonistText: "Quadríceps — alonga na frente da coxa durante a flexão.",
    note: "Na cadeira flexora, o quadril dobrado pré-alonga os Posteriores (vermelho), gerando forte estímulo enquanto o Quadríceps (azul) relaxa."
  },
  sex_adu: {
    joint: "Quadril (Adução / Virilha)",
    animType: "hip_adduction",
    agonists: ["adductors"],
    synergists: ["core", "glutes"],
    antagonists: ["glutes"],
    agonistText: "Adutores do Quadril (Adutor Longo, Magno, Curto, Grácil e Pectíneo) — blindagem contra pubalgia e lesão de virilha.",
    synergistText: "Core (Oblíquos/Transverso no Copenhagen) e Estabilizadores Pélvicos.",
    antagonistText: "Glúteo Médio e Tensor da Fáscia Lata (abdutores do quadril) — alongam no fechamento.",
    note: "Ao fechar as pernas/sustentar o Copenhagen (Concêntrica), os Adutores da virilha (vermelho) contraem enquanto os Abdutores laterais (azul) alongam."
  },
  sex_pan: {
    joint: "Tornozelo (Joelho Flexionado)",
    animType: "calf_raise",
    agonists: ["calves"],
    synergists: ["hamstrings"],
    antagonists: ["quads"],
    agonistText: "Sóleo (músculo profundo da panturrilha) — absorve alto impacto nas frenagens do futebol society.",
    synergistText: "Gastrocnêmio (auxiliar com joelho dobrado) e Tibial Posterior.",
    antagonistText: "Tibial Anterior — alonga na subida e controla a descida.",
    note: "Com o joelho dobrado a 90°, o foco transfere para o Sóleo (vermelho), essencial para estabilidade do tornozelo e prevenção de tendinite de Aquiles."
  },
  sex_cor: {
    joint: "Tronco (Anti-Rotação)",
    animType: "core_brace",
    agonists: ["core"],
    synergists: ["glutes", "shoulders"],
    antagonists: ["upperback"],
    agonistText: "Oblíquos (Externo e Interno) e Transverso do Abdômen — resistem à torção lateral do cabo.",
    synergistText: "Glúteo Médio/Máximo (base atlética) e Ombros.",
    antagonistText: "Rotadores Contralaterais e Eretores Lombares — equilibram o torque anti-rotacional.",
    note: "Ao estender os braços à frente no Pallof Press, os Oblíquos e o Transverso (vermelho) travam a coluna contra a rotação da polia."
  }
};


export const WARMUP_BIOMECH = {
  q_1: { joint: "Quadril & Torácica", animType: "hip_hinge", agonists: ["glutes", "core"], synergists: ["upperback"], antagonists: ["quads"], agonistText: "Glúteo Máximo e Rotadores Torácicos — ativam extensão de quadril e giro de tronco.", synergistText: "Core e Escápulas.", antagonistText: "Iliopsoas e Reto Femoral — alongamento dinâmico para soltar a lombar.", note: "Contrair o glúteo atrás (vermelho) relaxa reflexamente o iliopsoas na frente (azul), protegendo a lombar antes do jogo." },
  q_2: { joint: "Tornozelo & Aquiles", animType: "calf_raise", agonists: ["calves"], synergists: ["quads"], antagonists: ["hamstrings"], agonistText: "Complexo Tornozelo, Sóleo e Tendão de Aquiles — lubrificação articular em dorsiflexão.", synergistText: "Estabilizadores do Pé e Joelho.", antagonistText: "Tibial Anterior — auxilia puxando a canela à frente sobre o pé.", note: "O avanço dinâmico do joelho sobre o pé prepara o tendão de Aquiles e o sóleo (vermelho) para arrancadas e freadas." },
  q_3: { joint: "Quadril (Flexão & Abertura)", animType: "hip_hinge", agonists: ["quads", "adductors"], synergists: ["core", "glutes"], antagonists: ["hamstrings"], agonistText: "Flexores do Quadril e Rotadores (abrir o portão) — mobilidade ativa de chute e virilha.", synergistText: "Core e Glúteo Médio da perna de apoio.", antagonistText: "Isquiotibiais e Adutores — alongamento dinâmico controlado sem perder potência.", note: "Elevar a perna ativa a frente da coxa (vermelho) enquanto dá elasticidade dinâmica aos isquiotibiais (azul)." },
  q_4: { joint: "Quadril Lateral (Virilha)", animType: "hip_adduction", agonists: ["adductors", "glutes"], synergists: ["quads", "core"], antagonists: ["hamstrings"], agonistText: "Adutores da Virilha e Glúteo Médio — mobilidade lateral sob carga corporal.", synergistText: "Quadríceps e Core.", antagonistText: "Isquiotibiais e Abdutores do lado oposto — alongam na transferência lateral.", note: "O Cossack curto aquece virilha e glúteo médio (vermelho) para os cortes rápidos laterais do society." },
  q_5: { joint: "Joelho + Quadril (Sprints)", animType: "knee_ext", agonists: ["quads", "hamstrings", "glutes"], synergists: ["calves", "core"], antagonists: ["adductors"], agonistText: "Cadeia de Propulsão (Quadríceps, Isquiotibiais e Glúteos) + Sistema Nervoso Central.", synergistText: "Panturrilhas (impulsão) e Core.", antagonistText: "Músculos antagonistas alternam rapidamente em co-contração protetora no sprint.", note: "O skipping e os 3 tiros progressivos acordam o recrutamento neural rápido (vermelho) antes do apito inicial." },
  d_1: { joint: "Quadril + Coluna Torácica", animType: "hip_hinge", agonists: ["glutes", "upperback"], synergists: ["core", "adductors"], antagonists: ["hamstrings", "quads"], agonistText: "Glúteos e Rotadores Torácicos — integração completa de cadeia posterior e tronco.", synergistText: "Core e Estabilizadores de Ombro.", antagonistText: "Iliopsoas, Virilha e Isquiotibiais — ganham mobilidade simultânea.", note: "O World's Greatest Stretch mobiliza quadril, virilha e torácica em um único movimento fluido." },
  d_2: { joint: "Quadril (Ativação Glútea)", animType: "hip_hinge", agonists: ["glutes"], synergists: ["hamstrings", "core"], antagonists: ["quads"], agonistText: "Glúteo Máximo e Glúteo Médio — acordam a extensão e estabilidade lateral do quadril.", synergistText: "Isquiotibiais e Core.", antagonistText: "Flexores do Quadril (Iliopsoas/Reto Femoral) — alongam no topo da ponte.", note: "Na subida da ponte (Concêntrica), os Glúteos (vermelho) contraem forte tirando a sobrecarga da lombar." },
  d_3: { joint: "Joelho + Quadril", animType: "knee_flex", agonists: ["hamstrings", "quads"], synergists: ["calves", "glutes"], antagonists: ["core"], agonistText: "Alternância dinâmica entre Isquiotibiais (calcanhar no glúteo) e Quadríceps (varredura/scoops).", synergistText: "Panturrilhas e Glúteos.", antagonistText: "Cada fase aquece um lado enquanto alonga dinamicamente o antagonista.", note: "Alterna contração de posteriores (vermelho) com alongamento ativo da cadeia posterior nos scoops." },
  d_4: { joint: "Joelho + Tornozelo (Frenagem)", animType: "knee_ext", agonists: ["quads", "glutes"], synergists: ["calves", "adductors"], antagonists: ["hamstrings"], agonistText: "Quadríceps (tendão patelar) e Glúteo Médio — absorção excêntrica nas paradas unipodais.", synergistText: "Panturrilhas e Adutores.", antagonistText: "Isquiotibiais — co-contraem atrás do joelho estabilizando a parada brusca.", note: "Ensina joelho e tornozelo a absorverem o impacto lateral do gramado sintético sem valgo dinâmico." },
  d_5: { joint: "Quadril (Balanço + Explosão)", animType: "hip_adduction", agonists: ["adductors", "glutes", "quads"], synergists: ["hamstrings", "calves"], antagonists: ["core"], agonistText: "Adutores, Iliopsoas e Propulsores de Sprint — transição final para velocidade máxima.", synergistText: "Isquiotibiais e Panturrilhas.", antagonistText: "Rotadores opostos controlam a amplitude do balanço de perna.", note: "O balanço cruzado solta a virilha e prepara o quadril para as 3 arrancadas curtas finais." },
  p_1: { joint: "Coluna Lombar (Descompressão)", animType: "core_brace", agonists: ["core"], synergists: ["lats", "glutes"], antagonists: ["upperback"], agonistText: "Paravertebrais Lombares e Fáscia Toracolombar — descompressão suave em flexão.", synergistText: "Grande Dorsal e Glúteos (relaxamento).", antagonistText: "Abdômen anterior relaxa permitindo respiração diafragmática profunda.", note: "Alivia a compressão axial acumulada nos saltos e freadas do jogo." },
  p_2: { joint: "Quadril Anterior (Soltura)", animType: "hip_hinge", agonists: ["glutes"], synergists: ["core"], antagonists: ["quads"], agonistText: "Glúteo Máximo (contração leve) — estabiliza a pelve sem arquear a lombar.", synergistText: "Abdômen.", antagonistText: "Iliopsoas e Reto Femoral — alongamento estático pós-jogo para reduzir tensão lombar.", note: "Solta os flexores do quadril (azul) que encurtam muito após 1 hora de sprints." },
  p_3: { joint: "Quadril Posterior (Piriforme)", animType: "hip_hinge", agonists: ["glutes"], synergists: ["hamstrings"], antagonists: ["adductors"], agonistText: "Glúteo Máximo, Médio e Piriforme — soltura profunda dos rotadores externos.", synergistText: "Posteriores de Coxa.", antagonistText: "Adutores e Flexores anteriores relaxam em decúbito dorsal.", note: "A posição Figura 4 alivia a tensão profunda do glúteo e do nervo ciático após o jogo." },
  p_4: { joint: "Virilha & Aquiles (Soltura)", animType: "hip_adduction", agonists: ["adductors", "calves"], synergists: ["hamstrings"], antagonists: ["quads"], agonistText: "Adutores da Virilha (borboleta) e Gastrocnêmio/Sóleo (parede) — recuperação pós-esforço.", synergistText: "Fáscia plantar e posteriores.", antagonistText: "Quadríceps e Tibial Anterior relaxam durante a soltura.", note: "Devolve o comprimento de repouso à virilha e às panturrilhas para acelerar a recuperação até sexta-feira." }
};

