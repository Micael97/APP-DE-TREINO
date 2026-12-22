// Banco de dados dos treinos — MovFit Santarém PA (Hammer Strength, Panatta, Cybex, Life Fitness, Hoist, Realleader e Impulse)
export const WORKOUT_DB = {
  seg: {
    name: "SEGUNDA (Superiores A)",
    alertSafe: "🛡️ Lombar Safe ON: Selecione o aparelho usado. Ao concluir uma série, o cronômetro dispara automaticamente.",
    alertStd: "⚡ Modo Padrão: Selecione o aparelho utilizado para registrar cargas e assistir à execução.",
    exercises: [
      {
        id: "seg_mob",
        cat: "Mobilidade (10 min)",
        muscleGroup: "Coluna Torácica & Escápulas",
        sheetName: "Extensão Torácica no Rolo + Rotações 4 Apoios + Dislocamento Ombro",
        sets: 3, reps: "10-12", rest: 30, rir: "-",
        obs: "Preparação escapular e torácica; poupa pernas e lombar.",
        optionsSafe: [
          { id: "rolo", label: "Extensão Torácica no Rolo (Foam Roller)", yt: "extensao toracica rolo foam roller" },
          { id: "rot4", label: "Rotações Torácicas em 4 Apoios", yt: "rotacao toracica 4 apoios mobilidade" },
          { id: "disloc", label: "Dislocamento de Ombro c/ Bastão ou Elástico", yt: "dislocamento de ombro bastao mobilidade" }
        ],
        optionsStd: [
          { id: "rolo", label: "Extensão Torácica no Rolo (Foam Roller)", yt: "extensao toracica rolo foam roller" },
          { id: "rot4", label: "Rotações Torácicas em 4 Apoios", yt: "rotacao toracica 4 apoios mobilidade" },
          { id: "disloc", label: "Dislocamento de Ombro c/ Bastão ou Elástico", yt: "dislocamento de ombro bastao mobilidade" }
        ]
      },
      {
        id: "seg_sup",
        cat: "Força / Hipertrofia",
        muscleGroup: "Peitoral Maior, Tríceps & Deltoide Anterior",
        sheetName: "Supino Inclinado com Halter (ou Barra)",
        sets: 4, reps: "6-8", rest: 120, rir: "1-2",
        obs: "Pés firmes no chão ou apoiados no banco/step se arquear incomodar a lombar.",
        optionsSafe: [
          { id: "sup_inc_halt", label: "Supino Inclinado com Halter", yt: "supino inclinado com halter execucao correta" },
          { id: "sup_halt", label: "Supino Reto com Halteres", yt: "supino reto com halteres execucao correta" },
          { id: "sup_bar", label: "Supino Reto com Barra", yt: "supino reto com barra execucao correta" },
          { id: "sup_maq", label: "Supino Reto Articulado (Hammer Strength / Panatta)", yt: "hammer strength chest press execucao correta" },
          { id: "sup_hoist", label: "Supino Máquina (Hoist ROC-IT / Cybex)", yt: "hoist roc it chest press execucao" }
        ],
        optionsStd: [
          { id: "sup_inc_halt", label: "Supino Inclinado com Halter", yt: "supino inclinado com halter execucao correta" },
          { id: "sup_bar", label: "Supino Reto com Barra", yt: "supino reto com barra execucao correta" },
          { id: "sup_halt", label: "Supino Reto com Halteres", yt: "supino reto com halteres execucao correta" },
          { id: "sup_maq", label: "Supino Reto Articulado (Hammer Strength / Panatta)", yt: "hammer strength chest press execucao correta" },
          { id: "sup_hoist", label: "Supino Máquina (Hoist ROC-IT / Cybex)", yt: "hoist roc it chest press execucao" }
        ]
      },
      {
        id: "seg_rem",
        cat: "Força / Costas",
        muscleGroup: "Costas Média (Trapézio/Romboides) & Dorsal",
        sheetName: "Remada Curvada ou Cavalinho",
        sets: 4, reps: "8-10", rest: 120, rir: "1-2",
        obs: "Peito 100% apoiado no encosto para zerar cisalhamento lombar.",
        optionsSafe: [
          { id: "rem_cav_apoio", label: "Remada Cavalinho Peito Apoiado (Panatta / Realleader)", yt: "remada cavalinho maquina peito apoiado" },
          { id: "rem_banco45", label: "Remada c/ Halteres no Banco Inclinado 45°", yt: "remada com halteres banco inclinado peito apoiado" },
          { id: "rem_maq_art", label: "Remada Articulada Iso-Lateral (Hammer Strength / Hoist)", yt: "remada maquina articulada peito apoiado" }
        ],
        optionsStd: [
          { id: "rem_curv_bar", label: "Remada Curvada Livre c/ Barra", yt: "remada curvada com barra execucao" },
          { id: "rem_cav_livre", label: "Remada Cavalinho Livre (Barra T)", yt: "remada cavalinho barra t execucao" }
        ]
      },
      {
        id: "seg_des",
        cat: "Hipertrofia",
        muscleGroup: "Ombros (Deltoide Anterior & Lateral)",
        sheetName: "Desenvolvimento Militar Sentado (Halteres)",
        sets: 3, reps: "8-10", rest: 90, rir: "1-2",
        obs: "Costas coladas no banco a 85°; contrair abdômen para não hiperestender.",
        optionsSafe: [
          { id: "des_halt", label: "Desenvolvimento Sentado c/ Halteres (Banco 85°)", yt: "desenvolvimento sentado com halteres execucao" },
          { id: "des_maq", label: "Desenvolvimento Articulado (Hammer Strength / Panatta)", yt: "desenvolvimento ombro maquina articulada" }
        ],
        optionsStd: [
          { id: "des_halt", label: "Desenvolvimento Sentado c/ Halteres", yt: "desenvolvimento sentado com halteres execucao" },
          { id: "des_barra", label: "Desenvolvimento Militar c/ Barra Sentado", yt: "desenvolvimento militar barra sentado" }
        ]
      },
      {
        id: "seg_pux",
        cat: "Hipertrofia",
        muscleGroup: "Grande Dorsal (Lats) & Bíceps",
        sheetName: "Puxada Alta (Pegada Pronada ou Neutra)",
        sets: 3, reps: "10-12", rest: 90, rir: "1-2",
        obs: "Descer até o queixo/peito mantendo depressão escapular.",
        optionsSafe: [
          { id: "pux_pron", label: "Puxada Alta Frente Pronada (Life Fitness / Cybex / Impulse)", yt: "puxada alta frente pegada pronada" },
          { id: "pux_neut", label: "Puxada Alta Neutra / Triângulo (Hammer Strength / Hoist)", yt: "puxada alta pegada neutra barra romana" }
        ],
        optionsStd: [
          { id: "pux_pron", label: "Puxada Alta Frente Pronada (Life Fitness / Cybex / Impulse)", yt: "puxada alta frente pegada pronada" },
          { id: "pux_neut", label: "Puxada Alta Neutra / Triângulo (Hammer Strength / Hoist)", yt: "puxada alta pegada neutra barra romana" }
        ]
      },
      {
        id: "seg_ele",
        cat: "Hipertrofia",
        muscleGroup: "Ombros (Deltoide Lateral)",
        sheetName: "Elevação Lateral (Halteres ou Polia)",
        sets: 4, reps: "12-15", rest: 60, rir: "1-2",
        obs: "Fazer sentado elimina qualquer roubo ou balanço da lombar.",
        optionsSafe: [
          { id: "ele_halt_sent", label: "Elevação Lateral Sentado com Halteres", yt: "elevacao lateral sentado com halteres" },
          { id: "ele_polia", label: "Elevação Lateral Polia Baixa (Life Fitness / Cybex)", yt: "elevacao lateral na polia baixa execucao" },
          { id: "ele_maq_pan", label: "Elevação Lateral Máquina (Panatta / Realleader)", yt: "panatta lateral deltoid raise execucao" }
        ],
        optionsStd: [
          { id: "ele_halt_pe", label: "Elevação Lateral em Pé com Halteres", yt: "elevacao lateral com halteres execucao" },
          { id: "ele_polia", label: "Elevação Lateral Polia Baixa (Life Fitness / Cybex)", yt: "elevacao lateral na polia baixa execucao" },
          { id: "ele_maq_pan", label: "Elevação Lateral Máquina (Panatta / Realleader)", yt: "panatta lateral deltoid raise execucao" }
        ]
      },
      {
        id: "seg_tri",
        cat: "Bi-set (A1 - Tríceps)",
        muscleGroup: "Tríceps Braquial",
        sheetName: "Tríceps Testa (Barra W ou Polia)",
        sets: 3, reps: "10-12", rest: 15, rir: "1-2",
        obs: "Deitado no banco reto, pegada neutra protegendo cotovelos e coluna. Ir p/ A2 (15s).",
        optionsSafe: [
          { id: "tri_testa_halt", label: "Tríceps Testa Deitado c/ Halteres (Pegada Neutra)", yt: "triceps testa com halteres pegada neutra" },
          { id: "tri_testa_polia", label: "Tríceps Testa na Polia (Life Fitness / Impulse)", yt: "triceps testa na polia execucao" },
          { id: "tri_testa_w", label: "Tríceps Testa Deitado c/ Barra W", yt: "triceps testa barra w execucao" },
          { id: "tri_franc_polia", label: "Tríceps Francês na Polia c/ Corda (Life Fitness / Cybex)", yt: "triceps frances polia corda execucao" },
          { id: "tri_maq_merg", label: "Tríceps Mergulho Máquina (Hammer Strength / Panatta / Hoist)", yt: "triceps maquina mergulho sentado execucao" },
          { id: "tri_polia_uni", label: "Tríceps Unilateral na Polia Alta (Life Fitness / Impulse)", yt: "triceps unilateral polia alta execucao" }
        ],
        optionsStd: [
          { id: "tri_testa_w", label: "Tríceps Testa c/ Barra W", yt: "triceps testa barra w execucao" },
          { id: "tri_testa_polia", label: "Tríceps Testa na Polia (Life Fitness / Impulse)", yt: "triceps testa na polia execucao" },
          { id: "tri_testa_halt", label: "Tríceps Testa c/ Halteres", yt: "triceps testa com halteres pegada neutra" },
          { id: "tri_franc_polia", label: "Tríceps Francês na Polia c/ Corda (Life Fitness / Cybex)", yt: "triceps frances polia corda execucao" },
          { id: "tri_maq_merg", label: "Tríceps Mergulho Máquina (Hammer Strength / Panatta / Hoist)", yt: "triceps maquina mergulho sentado execucao" },
          { id: "tri_polia_uni", label: "Tríceps Unilateral na Polia Alta (Life Fitness / Impulse)", yt: "triceps unilateral polia alta execucao" }
        ]
      },
      {
        id: "seg_bic",
        cat: "Bi-set (A2 - Bíceps)",
        muscleGroup: "Bíceps Braquial & Antebraço",
        sheetName: "Rosca Direta (Barra W ou Polia)",
        sets: 3, reps: "10-12", rest: 75, rir: "1-2",
        obs: "Tronco apoiado no banco; descansar 75s após concluir o par A1+A2.",
        optionsSafe: [
          { id: "bic_halt_sent", label: "Rosca c/ Halteres Sentado (Banco 75-85°)", yt: "rosca alternada sentado banco inclinado" },
          { id: "bic_mart_sent", label: "Rosca Martelo c/ Halteres Sentado", yt: "rosca martelo sentado com halteres" },
          { id: "bic_polia", label: "Rosca Direta Polia Baixa (Life Fitness / Cybex)", yt: "rosca direta na polia baixa execucao" }
        ],
        optionsStd: [
          { id: "bic_bar_w", label: "Rosca Direta c/ Barra W", yt: "rosca direta barra w execucao" },
          { id: "bic_polia", label: "Rosca Direta Polia Baixa (Life Fitness / Cybex)", yt: "rosca direta na polia baixa execucao" },
          { id: "bic_halt_sent", label: "Rosca c/ Halteres Sentado", yt: "rosca alternada sentado banco inclinado" }
        ]
      }
    ]
  },
  ter: {
    name: "TERÇA (Inferiores A)",
    alertSafe: "🛡️ Lombar Safe ON: RDL e Agachamento Livre substituídos por aparelhos guiados.",
    alertStd: "⚡ Modo Padrão: Evitar falha concêntrica para recuperar até quinta às 22h.",
    exercises: [
      {
        id: "ter_mob",
        cat: "Mobilidade (15 min)",
        muscleGroup: "Quadril, Tornozelo & Glúteo Médio",
        sheetName: "Dorsiflexão Tornozelo + 90/90 Quadril + Glúteo Médio (Mini-band)",
        sets: 3, reps: "10-12", rest: 30, rir: "-",
        obs: "Soltar quadril e tornozelo para agachar sem compensar na lombar.",
        optionsSafe: [
          { id: "mob_torn", label: "Dorsiflexão de Tornozelo na Parede/Banco", yt: "mobilidade dorsiflexao tornozelo parede" },
          { id: "mob_9090", label: "Mobilidade de Quadril 90/90 no Solo", yt: "mobilidade quadril 90 90 execucao" },
          { id: "mob_band", label: "Ativação Glúteo Médio c/ Mini-band", yt: "ativacao gluteo medio mini band passada lateral" }
        ],
        optionsStd: [
          { id: "mob_torn", label: "Dorsiflexão de Tornozelo na Parede/Banco", yt: "mobilidade dorsiflexao tornozelo parede" },
          { id: "mob_9090", label: "Mobilidade de Quadril 90/90 no Solo", yt: "mobilidade quadril 90 90 execucao" },
          { id: "mob_band", label: "Ativação Glúteo Médio c/ Mini-band", yt: "ativacao gluteo medio mini band passada lateral" }
        ]
      },
      {
        id: "ter_aga",
        cat: "Força / Quadríceps",
        muscleGroup: "Quadríceps & Glúteos",
        sheetName: "Agachamento Livre, Hack ou Pêndulo",
        sets: 4, reps: "6-8", rest: 150, rir: "1-2",
        obs: "Sacro e lombar 100% colados no encosto; descer até onde a pelve não descola.",
        optionsSafe: [
          { id: "aga_hack", label: "Agachamento Hack Machine (Hammer Strength / Cybex / Realleader)", yt: "agachamento hack machine execucao correta" },
          { id: "aga_pend", label: "Agachamento Pêndulo (Panatta / Realleader)", yt: "pendulum squat agachamento pendulo execucao" },
          { id: "aga_belt", label: "Belt Squat (Hammer Strength / Panatta - Zero Carga Axial)", yt: "belt squat execucao correta" }
        ],
        optionsStd: [
          { id: "aga_livre", label: "Agachamento Livre com Barra", yt: "agachamento livre com barra execucao correta" },
          { id: "aga_hack", label: "Agachamento Hack Machine (Hammer Strength / Cybex)", yt: "agachamento hack machine execucao correta" },
          { id: "aga_pend", label: "Agachamento Pêndulo (Panatta / Realleader)", yt: "pendulum squat agachamento pendulo execucao" }
        ]
      },
      {
        id: "ter_pos",
        cat: "Força / Cadeia Posterior",
        muscleGroup: "Glúteo Máximo & Isquiotibiais",
        sheetName: "Levantamento Terra Romeno (RDL)",
        sets: 4, reps: "8-10", rest: 120, rir: "2",
        obs: "Máxima ativação de glúteo e posterior sem cisalhamento em L4-L5/L5-S1.",
        optionsSafe: [
          { id: "pos_hip_maq", label: "Elevação Pélvica Máquina / Hip Thrust (Panatta / Realleader / Impulse)", yt: "elevacao pelvica maquina hip thrust execucao" },
          { id: "pos_hip_bar", label: "Elevação Pélvica com Barra Livre no Banco", yt: "elevacao pelvica com barra execucao correta" },
          { id: "pos_hip_smith", label: "Elevação Pélvica no Smith (Life Fitness / Impulse)", yt: "elevacao pelvica no smith execucao" }
        ],
        optionsStd: [
          { id: "pos_rdl_bar", label: "Levantamento Terra Romeno (RDL) c/ Barra", yt: "rdl levantamento terra romeno barra execucao" },
          { id: "pos_rdl_halt", label: "Levantamento Terra Romeno (RDL) c/ Halteres", yt: "rdl com halteres execucao correta" }
        ]
      },
      {
        id: "ter_leg",
        cat: "Hipertrofia",
        muscleGroup: "Quadríceps & Glúteos",
        sheetName: "Leg Press 45°",
        sets: 3, reps: "10-12", rest: 120, rir: "1-2",
        obs: "Não tirar o quadril do apoio no fundo do movimento (evitar retroversão pélvica).",
        optionsSafe: [
          { id: "leg_45", label: "Leg Press 45° (Hammer Strength / Cybex / Impulse)", yt: "leg press 45 sem tirar quadril do banco" },
          { id: "leg_horiz", label: "Leg Press Horizontal (Hoist ROC-IT / Life Fitness)", yt: "leg press horizontal maquina execucao" },
          { id: "leg_art", label: "Leg Press Articulado Iso-Lateral (Hammer Strength / Panatta)", yt: "leg press articulado execucao" }
        ],
        optionsStd: [
          { id: "leg_45", label: "Leg Press 45° (Hammer Strength / Cybex / Impulse)", yt: "leg press 45 execucao correta" },
          { id: "leg_art", label: "Leg Press Articulado Iso-Lateral (Hammer Strength / Panatta)", yt: "leg press articulado execucao" }
        ]
      },
      {
        id: "ter_fle",
        cat: "Prevenção Sprints",
        muscleGroup: "Isquiotibiais (Posteriores de Coxa)",
        sheetName: "Mesa Flexora",
        sets: 3, reps: "10-12", rest: 90, rir: "1-2",
        obs: "Blindagem excêntrica de isquiotibiais (descer em 3s) para sprints na grama sintética.",
        optionsSafe: [
          { id: "fle_mesa", label: "Mesa Flexora Deitado (Cybex / Panatta / Impulse)", yt: "mesa flexora execucao correta sem arquear lombar" },
          { id: "fle_unilat", label: "Flexora Vertical Unilateral em Pé (Panatta / Realleader)", yt: "flexora vertical em pe unilateral execucao" }
        ],
        optionsStd: [
          { id: "fle_mesa", label: "Mesa Flexora Deitado (Cybex / Panatta / Impulse)", yt: "mesa flexora execucao correta" },
          { id: "fle_unilat", label: "Flexora Vertical Unilateral (Panatta / Realleader)", yt: "flexora vertical em pe unilateral execucao" }
        ]
      },
      {
        id: "ter_pan",
        cat: "Tendão / Panturrilha",
        muscleGroup: "Panturrilhas (Gastrocnêmio & Sóleo)",
        sheetName: "Panturrilha em Pé (Máquina ou Smith)",
        sets: 4, reps: "10-12", rest: 60, rir: "1-2",
        obs: "Pausa de 2s no alongamento; no modo Lombar Safe evita comprimir a coluna.",
        optionsSafe: [
          { id: "pan_leg45", label: "Panturrilha no Leg Press 45° (Hammer Strength / Cybex)", yt: "panturrilha no leg press 45 execucao" },
          { id: "pan_leg_h", label: "Panturrilha no Leg Press Horizontal (Hoist / Life Fitness)", yt: "panturrilha no leg press horizontal" },
          { id: "pan_sent", label: "Panturrilha Sentado Máquina (Hammer Strength / Panatta / Realleader)", yt: "panturrilha sentado maquina execucao" }
        ],
        optionsStd: [
          { id: "pan_pe_maq", label: "Panturrilha em Pé Máquina (Panatta / Impulse)", yt: "panturrilha em pe na maquina execucao" },
          { id: "pan_smith", label: "Panturrilha em Pé no Smith (Life Fitness / Impulse)", yt: "panturrilha em pe no smith execucao" }
        ]
      },
      {
        id: "ter_cor",
        cat: "Core Blindagem Lombar",
        muscleGroup: "Core Profundo",
        sheetName: "Roda Abdominal ou Prancha Ventral",
        sets: 3, reps: "10/lado + 35s", rest: 60, rir: "-",
        obs: "Estabilização lombar sem flexão ou hiperextensão.",
        optionsSafe: [
          { id: "cor_birddog", label: "Bird-Dog (Perdigueiro Isométrico - McGill)", yt: "bird dog exercise mcgill execucao perdigueiro" },
          { id: "cor_sideplank", label: "Prancha Lateral Isométrica (McGill)", yt: "prancha lateral abdominal execucao correta" },
          { id: "cor_deadbug", label: "Dead Bug Controlado", yt: "dead bug abdominal execucao correta" },
          { id: "cor_abd_maq", label: "Abdominal Máquina Lombar Apoiada (Hoist ROC-IT / Cybex)", yt: "abdominal maquina sentado execucao" },
          { id: "cor_infra_par", label: "Elevação de Joelhos na Paralela (Apoio Lombar)", yt: "elevacao de joelhos paralela abdominal" }
        ],
        optionsStd: [
          { id: "cor_roda", label: "Roda Abdominal (Ab Wheel)", yt: "roda abdominal execucao correta" },
          { id: "cor_prancha", label: "Prancha Ventral Isométrica", yt: "prancha abdominal ventral execucao correta" },
          { id: "cor_abd_maq", label: "Abdominal Máquina Lombar Apoiada (Hoist ROC-IT / Cybex)", yt: "abdominal maquina sentado execucao" },
          { id: "cor_infra_par", label: "Elevação de Joelhos na Paralela (Apoio Lombar)", yt: "elevacao de joelhos paralela abdominal" }
        ]
      }
    ]
  },
  qui: {
    name: "QUINTA 15h40 (Superiores B + Priming)",
    alertSafe: "⚽ Jogo hoje às 22h00: Preservar fôlego e lombar. Lembre-se de preencher o status do jogo na aba 🔋 Fadiga!",
    alertStd: "⚽ Jogo hoje às 22h00: Preservar fôlego e lombar.",
    exercises: [
      {
        id: "qui_mob",
        cat: "Priming Jogo (15 min)",
        muscleGroup: "Iliopsoas, Adutores & Escápulas",
        sheetName: "Alongamento Dinâmico Psoas + Cossack Squats Assistido + Escápulas",
        sets: 3, reps: "8-10", rest: 30, rir: "-",
        obs: "Descomprime o psoas e solta adutores para o jogo das 22h.",
        optionsSafe: [
          { id: "qui_psoas", label: "Mobilidade Dinâmica de Iliopsoas", yt: "alongamento dinamico iliopsoas mobilidade quadril" },
          { id: "qui_cossack", label: "Cossack Squat Assistido (Adutores)", yt: "cossack squat mobilidade adutores quadril" },
          { id: "qui_escap", label: "Ativação Escapular c/ Elástico", yt: "band pull apart ativacao escapular" }
        ],
        optionsStd: [
          { id: "qui_psoas", label: "Mobilidade Dinâmica de Iliopsoas", yt: "alongamento dinamico iliopsoas mobilidade quadril" },
          { id: "qui_cossack", label: "Cossack Squat Assistido", yt: "cossack squat mobilidade adutores quadril" },
          { id: "qui_escap", label: "Ativação Escapular", yt: "band pull apart ativacao escapular" }
        ]
      },
      {
        id: "qui_sup",
        cat: "Hipertrofia",
        muscleGroup: "Peitoral Superior & Tríceps",
        sheetName: "Supino Inclinado com Halteres",
        sets: 4, reps: "8-12", rest: 90, rir: "2",
        obs: "Manter RIR 2 estrito para não gerar fadiga sistêmica antes do futebol.",
        optionsSafe: [
          { id: "qui_sup_halt", label: "Supino Inclinado com Halteres (30-45°)", yt: "supino inclinado com halteres execucao correta" },
          { id: "qui_sup_maq", label: "Supino Inclinado Articulado (Hammer Strength / Panatta)", yt: "supino inclinado maquina articulada execucao" },
          { id: "qui_sup_smith", label: "Supino Inclinado no Smith (Life Fitness / Impulse)", yt: "supino inclinado no smith execucao" }
        ],
        optionsStd: [
          { id: "qui_sup_halt", label: "Supino Inclinado com Halteres", yt: "supino inclinado com halteres execucao correta" },
          { id: "qui_sup_maq", label: "Supino Inclinado Articulado (Hammer Strength / Panatta)", yt: "supino inclinado maquina articulada execucao" }
        ]
      },
      {
        id: "qui_bar",
        cat: "Hipertrofia",
        muscleGroup: "Grande Dorsal & Bíceps",
        sheetName: "Barra Fixa ou Puxada Articulada",
        sets: 4, reps: "8-10", rest: 90, rir: "2",
        obs: "A suspensão na barra ajuda a descomprimir os discos vertebrais.",
        optionsSafe: [
          { id: "qui_bar_livre", label: "Barra Fixa Livre (Descompressão Axial)", yt: "barra fixa pronada execucao correta" },
          { id: "qui_bar_grav", label: "Barra Fixa no Graviton (Life Fitness / Cybex / Hoist)", yt: "barra fixa graviton execucao correta" },
          { id: "qui_pux_art", label: "Puxada Alta Articulada Iso-Lateral (Hammer Strength / Panatta)", yt: "puxada alta articulada maquina execucao" }
        ],
        optionsStd: [
          { id: "qui_bar_livre", label: "Barra Fixa Livre", yt: "barra fixa pronada execucao correta" },
          { id: "qui_pux_art", label: "Puxada Alta Articulada Iso-Lateral (Hammer Strength / Panatta)", yt: "puxada alta articulada maquina execucao" }
        ]
      },
      {
        id: "qui_rem",
        cat: "Hipertrofia",
        muscleGroup: "Costas Média & Dorsal",
        sheetName: "Remada Baixa no Triângulo ou Unilateral",
        sets: 3, reps: "10-12", rest: 90, rir: "2",
        obs: "Apoio triplo no banco (Serrote) ou máquina apoiada protege a lombar.",
        optionsSafe: [
          { id: "qui_rem_serr", label: "Remada Unilateral c/ Halter (Serrote)", yt: "remada unilateral halter serrote execucao" },
          { id: "qui_rem_maq_uni", label: "Remada Unilateral Apoiada (Hammer Strength / Panatta / Hoist)", yt: "remada unilateral maquina peito apoiado" },
          { id: "qui_rem_baixa", label: "Remada Baixa Polia Triângulo (Life Fitness / Cybex)", yt: "remada baixa triangulo postura correta" }
        ],
        optionsStd: [
          { id: "qui_rem_baixa", label: "Remada Baixa Polia Triângulo (Life Fitness / Cybex)", yt: "remada baixa triangulo postura correta" },
          { id: "qui_rem_serr", label: "Remada Unilateral Serrote c/ Halter", yt: "remada unilateral halter serrote execucao" }
        ]
      },
      {
        id: "qui_cru",
        cat: "Hipertrofia",
        muscleGroup: "Deltoide Posterior & Trapézio",
        sheetName: "Crucifixo Inverso (Máquina ou Polia)",
        sets: 3, reps: "12-15", rest: 60, rir: "1-2",
        obs: "Foco em deltoide posterior e postura torácica.",
        optionsSafe: [
          { id: "qui_cru_maq", label: "Crucifixo Inverso Peck Deck (Cybex / Life Fitness / Panatta)", yt: "crucifixo inverso maquina peck deck execucao" },
          { id: "qui_cru_pol", label: "Crucifixo Inverso Polia Alta (Life Fitness / Impulse)", yt: "crucifixo inverso na polia crossover" },
          { id: "qui_facepull", label: "Face Pull Polia Alta c/ Corda (Life Fitness / Cybex)", yt: "face pull polia corda execucao" }
        ],
        optionsStd: [
          { id: "qui_cru_maq", label: "Crucifixo Inverso Peck Deck (Cybex / Life Fitness / Panatta)", yt: "crucifixo inverso maquina peck deck execucao" },
          { id: "qui_cru_pol", label: "Crucifixo Inverso Polia Alta (Life Fitness / Impulse)", yt: "crucifixo inverso na polia crossover" }
        ]
      },
      {
        id: "qui_ele",
        cat: "Hipertrofia",
        muscleGroup: "Ombros (Deltoide Lateral)",
        sheetName: "Elevação Lateral na Polia",
        sets: 3, reps: "12-15", rest: 60, rir: "1-2",
        obs: "Tensão contínua sem impulso do tronco.",
        optionsSafe: [
          { id: "qui_ele_pol", label: "Elevação Lateral Unilateral Polia (Life Fitness / Cybex)", yt: "elevacao lateral na polia baixa execucao" },
          { id: "qui_ele_maq", label: "Elevação Lateral Máquina (Panatta / Realleader / Cybex)", yt: "elevacao lateral maquina sentado execucao" },
          { id: "qui_ele_halt", label: "Elevação Lateral Sentado com Halteres", yt: "elevacao lateral sentado com halteres" }
        ],
        optionsStd: [
          { id: "qui_ele_pol", label: "Elevação Lateral Unilateral Polia (Life Fitness / Cybex)", yt: "elevacao lateral na polia baixa execucao" },
          { id: "qui_ele_maq", label: "Elevação Lateral Máquina (Panatta / Realleader / Cybex)", yt: "elevacao lateral maquina sentado execucao" }
        ]
      },
      {
        id: "qui_bic",
        cat: "Bi-set (B1 - Bíceps)",
        muscleGroup: "Bíceps Braquial",
        sheetName: "Rosca Inclinada c/ Halteres ou Rosca Scott",
        sets: 3, reps: "10-12", rest: 15, rir: "1-2",
        obs: "Coluna apoiada; ir p/ o Tríceps Corda (15s transição).",
        optionsSafe: [
          { id: "qui_bic_inc", label: "Rosca Inclinada Sentado c/ Halteres", yt: "rosca inclinada com halteres execucao" },
          { id: "qui_bic_scott_m", label: "Rosca Scott Máquina (Panatta / Hoist / Life Fitness)", yt: "rosca scott maquina execucao correta" },
          { id: "qui_bic_scott_w", label: "Rosca Scott Livre c/ Barra W", yt: "rosca scott barra w execucao correta" },
          { id: "qui_bic_bay", label: "Rosca Bayesiana na Polia Baixa (Life Fitness / Cybex)", yt: "rosca bayesiana polia baixa biceps" },
          { id: "qui_bic_corda", label: "Rosca Martelo na Polia c/ Corda (Life Fitness / Impulse)", yt: "rosca martelo polia corda execucao" }
        ],
        optionsStd: [
          { id: "qui_bic_inc", label: "Rosca Inclinada c/ Halteres", yt: "rosca inclinada com halteres execucao" },
          { id: "qui_bic_scott_m", label: "Rosca Scott Máquina (Panatta / Hoist / Life Fitness)", yt: "rosca scott maquina execucao correta" },
          { id: "qui_bic_scott_w", label: "Rosca Scott Barra W", yt: "rosca scott barra w execucao correta" },
          { id: "qui_bic_bay", label: "Rosca Bayesiana na Polia Baixa (Life Fitness / Cybex)", yt: "rosca bayesiana polia baixa biceps" },
          { id: "qui_bic_corda", label: "Rosca Martelo na Polia c/ Corda (Life Fitness / Impulse)", yt: "rosca martelo polia corda execucao" }
        ]
      },
      {
        id: "qui_tri",
        cat: "Bi-set (B2 - Tríceps)",
        muscleGroup: "Tríceps Braquial",
        sheetName: "Tríceps Corda na Polia Alta",
        sets: 3, reps: "10-12", rest: 75, rir: "1-2",
        obs: "Descansar 75s após o par B1+B2.",
        optionsSafe: [
          { id: "qui_tri_corda", label: "Tríceps Polia Alta Corda (Life Fitness / Cybex / Impulse)", yt: "triceps corda na polia alta execucao" },
          { id: "qui_tri_barra_v", label: "Tríceps Polia Alta Barra V (Life Fitness / Impulse)", yt: "triceps pulley barra v execucao" }
        ],
        optionsStd: [
          { id: "qui_tri_corda", label: "Tríceps Polia Alta Corda (Life Fitness / Cybex / Impulse)", yt: "triceps corda na polia alta execucao" },
          { id: "qui_tri_barra_v", label: "Tríceps Polia Alta Barra V (Life Fitness / Impulse)", yt: "triceps pulley barra v execucao" }
        ]
      }
    ]
  },
  sex: {
    name: "SEXTA (Inferiores B - Pós-Jogo)",
    alertSafe: "🛡️ Pós-Jogo de Quinta (22h): Zero carga axial na coluna. Preencha a aba 🔋 Fadiga se jogou ontem!",
    alertStd: "⚡ Pós-Jogo de Quinta: Se houver instabilidade no Búlgaro, use Leg Press Unilateral.",
    exercises: [
      {
        id: "sex_mob",
        cat: "Recuperação (15 min)",
        muscleGroup: "Fáscia, Quadril & Tornozelo",
        sheetName: "Liberação Miofascial + Mobilidade Tornozelo + World's Greatest Stretch",
        sets: 3, reps: "8-10", rest: 30, rir: "-",
        obs: "Aliviar tensão residual nas pernas e pelve após o jogo noturno.",
        optionsSafe: [
          { id: "sex_lib_mio", label: "Liberação Miofascial no Rolo", yt: "liberacao miofascial rolo quadriceps gluteo" },
          { id: "sex_cat_cow", label: "Mobilidade Gato-Vaca Suave (Cat-Cow)", yt: "exercicio gato vaca mobilidade coluna cat cow" },
          { id: "sex_wgs", label: "World's Greatest Stretch (Mão no Banco)", yt: "worlds greatest stretch mobilidade quadril" }
        ],
        optionsStd: [
          { id: "sex_lib_mio", label: "Liberação Miofascial no Rolo", yt: "liberacao miofascial rolo quadriceps gluteo" },
          { id: "sex_wgs", label: "World's Greatest Stretch", yt: "worlds greatest stretch mobilidade quadril" }
        ]
      },
      {
        id: "sex_uni",
        cat: "Estabilidade / Quadríceps",
        muscleGroup: "Quadríceps Unilateral & Glúteo Médio",
        sheetName: "Agachamento Búlgaro (Halteres ou Smith)",
        sets: 3, reps: "8-10/perna", rest: 90, rir: "2",
        obs: "Trabalho unilateral seguro pós-jogo protegendo a lombar.",
        optionsSafe: [
          { id: "sex_leg_uni_45", label: "Leg Press 45° Unilateral (Hammer Strength / Cybex)", yt: "leg press 45 unilateral execucao correta" },
          { id: "sex_leg_uni_h", label: "Leg Press Horizontal Unilateral (Hoist ROC-IT / Life Fitness)", yt: "leg press horizontal unilateral execucao" },
          { id: "sex_bulg_apoio", label: "Agachamento Búlgaro c/ Mão Apoiada", yt: "agachamento bulgaro com apoio execucao" }
        ],
        optionsStd: [
          { id: "sex_bulg_halt", label: "Agachamento Búlgaro com Halteres", yt: "agachamento bulgaro com halteres execucao" },
          { id: "sex_bulg_smith", label: "Agachamento Búlgaro no Smith (Life Fitness / Impulse)", yt: "agachamento bulgaro no smith execucao" },
          { id: "sex_leg_uni_45", label: "Leg Press 45° Unilateral (Hammer Strength / Cybex)", yt: "leg press 45 unilateral execucao correta" }
        ]
      },
      {
        id: "sex_ext",
        cat: "Tendão / Quadríceps",
        muscleGroup: "Quadríceps",
        sheetName: "Cadeira Extensora",
        sets: 4, reps: "12-15", rest: 75, rir: "1-2",
        obs: "Encosto bem ajustado para apoiar toda a lombar.",
        optionsSafe: [
          { id: "sex_ext_bilat", label: "Cadeira Extensora Bilateral (Panatta / Cybex / Hoist)", yt: "cadeira extensora execucao correta" },
          { id: "sex_ext_iso", label: "Cadeira Extensora Isometria 2x30s + Séries (Panatta / Cybex)", yt: "isometria cadeira extensora tendinite patelar" },
          { id: "sex_ext_uni", label: "Cadeira Extensora Unilateral (Panatta / Hoist)", yt: "cadeira extensora unilateral execucao" }
        ],
        optionsStd: [
          { id: "sex_ext_bilat", label: "Cadeira Extensora Bilateral (Panatta / Cybex / Hoist)", yt: "cadeira extensora execucao correta" },
          { id: "sex_ext_uni", label: "Cadeira Extensora Unilateral (Panatta / Hoist)", yt: "cadeira extensora unilateral execucao" }
        ]
      },
      {
        id: "sex_fle",
        cat: "Hipertrofia Posterior",
        muscleGroup: "Isquiotibiais",
        sheetName: "Cadeira Flexora (Sentado)",
        sets: 4, reps: "10-12", rest: 75, rir: "1-2",
        obs: "Alto estímulo hipertrófico com custo neural mínimo.",
        optionsSafe: [
          { id: "sex_fle_cad", label: "Cadeira Flexora Sentado Bilateral (Panatta / Cybex / Hoist)", yt: "cadeira flexora sentado execucao correta" },
          { id: "sex_fle_cad_uni", label: "Cadeira Flexora Sentado Unilateral (Panatta / Cybex)", yt: "cadeira flexora unilateral execucao" },
          { id: "sex_fle_mesa", label: "Mesa Flexora (Cybex / Panatta / Impulse)", yt: "mesa flexora execucao correta" }
        ],
        optionsStd: [
          { id: "sex_fle_cad", label: "Cadeira Flexora Sentado (Panatta / Cybex / Hoist)", yt: "cadeira flexora sentado execucao correta" },
          { id: "sex_fle_mesa", label: "Mesa Flexora (Cybex / Panatta / Impulse)", yt: "mesa flexora execucao correta" }
        ]
      },
      {
        id: "sex_adu",
        cat: "Prevenção Pubalgia",
        muscleGroup: "Adutores & Glúteo Médio",
        sheetName: "Cadeira Adutora ou Copenhagen Plank",
        sets: 3, reps: "12-15", rest: 60, rir: "2",
        obs: "Blindagem da virilha e estabilidade lateral do joelho para domingo.",
        optionsSafe: [
          { id: "sex_cad_adu", label: "Cadeira Adutora (Cybex / Life Fitness / Impulse)", yt: "cadeira adutora execucao correta" },
          { id: "sex_cad_abd", label: "Cadeira Abdutora Glúteo Médio (Cybex / Life Fitness / Impulse)", yt: "cadeira abdutora gluteo medio execucao" },
          { id: "sex_copen", label: "Copenhagen Plank (Joelho no Banco)", yt: "copenhagen plank adutor execucao" }
        ],
        optionsStd: [
          { id: "sex_cad_adu", label: "Cadeira Adutora (Cybex / Life Fitness / Impulse)", yt: "cadeira adutora execucao correta" },
          { id: "sex_copen", label: "Copenhagen Plank", yt: "copenhagen plank adutor execucao" }
        ]
      },
      {
        id: "sex_pan",
        cat: "Tendão / Sóleo",
        muscleGroup: "Panturrilhas (Sóleo)",
        sheetName: "Panturrilha Sentado (Foco no Sóleo)",
        sets: 4, reps: "12-15", rest: 60, rir: "1-2",
        obs: "O sóleo absorve grande impacto nas frenagens do society.",
        optionsSafe: [
          { id: "sex_pan_sent", label: "Panturrilha Sentado Máquina (Hammer Strength / Panatta / Realleader)", yt: "panturrilha sentado maquina execucao correta" },
          { id: "sex_pan_leg", label: "Panturrilha no Leg Press (Hammer Strength / Hoist)", yt: "panturrilha no leg press execucao" }
        ],
        optionsStd: [
          { id: "sex_pan_sent", label: "Panturrilha Sentado Máquina (Hammer Strength / Panatta / Realleader)", yt: "panturrilha sentado maquina execucao correta" },
          { id: "sex_pan_leg", label: "Panturrilha no Leg Press (Hammer Strength / Hoist)", yt: "panturrilha no leg press execucao" }
        ]
      },
      {
        id: "sex_cor",
        cat: "Core Anti-Rotação",
        muscleGroup: "Core (Oblíquos & Transverso)",
        sheetName: "Pallof Press na Polia Média",
        sets: 3, reps: "12/lado", rest: 60, rir: "-",
        obs: "Protege a coluna contra forças rotacionais em disputas de corpo e chutes.",
        optionsSafe: [
          { id: "sex_pal_pe", label: "Pallof Press Polia Média em Pé (Life Fitness / Cybex / Impulse)", yt: "pallof press polia execucao correta" },
          { id: "sex_pal_ajo", label: "Pallof Press Semi-Ajoelhado (Life Fitness / Cybex)", yt: "half kneeling pallof press semi ajoelhado" },
          { id: "sex_woodchop", label: "Woodchopper Controlado na Polia (Life Fitness / Cybex)", yt: "woodchopper polia obliquos execucao" },
          { id: "sex_abd_maq", label: "Abdominal Máquina Lombar Apoiada (Hoist ROC-IT / Cybex)", yt: "abdominal maquina sentado execucao" }
        ],
        optionsStd: [
          { id: "sex_pal_pe", label: "Pallof Press Polia Média em Pé (Life Fitness / Cybex / Impulse)", yt: "pallof press polia execucao correta" },
          { id: "sex_pal_ajo", label: "Pallof Press Semi-Ajoelhado (Life Fitness / Cybex)", yt: "half kneeling pallof press semi ajoelhado" },
          { id: "sex_woodchop", label: "Woodchopper Controlado na Polia (Life Fitness / Cybex)", yt: "woodchopper polia obliquos execucao" },
          { id: "sex_abd_maq", label: "Abdominal Máquina Lombar Apoiada (Hoist ROC-IT / Cybex)", yt: "abdominal maquina sentado execucao" }
        ]
      }
    ]
  }
};

// ANATOMY_DB substituído pelo motor anatômico interativo (BIOMECH_PROFILES + SVG Frente/Costas + Animação)