// Observações por variação, ilustrações SVG de equipamentos e passo a passo de execução

export const VARIATION_OBS = {
  // SEGUNDA - Supino
  sup_inc_halt: "Banco inclinado a 30–45°, pés firmes no chão e escápulas retraídas. Controla a descida sem arquear a lombar.",
  sup_halt: "Banco reto com pés firmes no chão (ou apoiados no banco/step se arquear incomodar a lombar). Cotovelos a ~45° do tronco.",
  sup_bar: "Banco reto com barra: escápulas encaixadas, abdômen firme (bracing) e descida controlada até a linha do peito sem quicar.",
  sup_maq: "Hammer Strength / Panatta (MovFit): ajuste o banco para as manoplas alinharem na linha média do peitoral; braços independentes corrigem assimetrias com zero sobrecarga lombar.",
  sup_hoist: "Hoist ROC-IT / Cybex (MovFit): deixe o assento basculante da Hoist acompanhar o arco natural do movimento, mantendo escápulas encaixadas e lombar 100% protegida.",
  // SEGUNDA - Remada
  rem_cav_apoio: "Panatta / Realleader Cavalinho (MovFit): ajuste a altura do apoio para o esterno ficar firme no estofado, zerando cisalhamento lombar. Puxe conduzindo os cotovelos para trás.",
  rem_banco45: "Peito apoiado no banco inclinado a 45° com halteres. Coluna neutra do início ao fim, puxando em direção ao quadril.",
  rem_maq_art: "Hammer Strength Iso-Lateral / Hoist (MovFit): peito firme no apoio frontal; use os braços independentes (ou o balanço da Hoist) para alongar bem as dorsais sem girar o tronco.",
  rem_curv_bar: "Barra livre: mantenha coluna neutra com bracing abdominal forte (sem arredondar a lombar) e puxe a barra em direção ao umbigo.",
  rem_cav_livre: "Barra T livre: joelhos semiflexionados, quadril encaixado para trás e coluna totalmente neutra evitando balanço do tronco.",
  // SEGUNDA - Desenvolvimento
  des_halt: "Banco a 80–85° com costas coladas no encosto; contraia o abdômen para não hiperestender a lombar ao empurrar acima da cabeça.",
  des_maq: "Hammer Strength / Panatta Shoulder Press (MovFit): ajuste o assento na linha dos ombros, costas coladas no encosto e empurre sem desencostar a lombar.",
  des_barra: "Desenvolvimento militar sentado com barra: glúteos e costas firmes, bracing abdominal ativo e descida controlada até a clavícula.",
  // SEGUNDA - Puxada
  pux_pron: "Pegada pronada aberta: inicie o movimento baixando os ombros (depressão escapular) e traga a barra até a parte superior do peito.",
  pux_neut: "Pegada neutra (triângulo/barra romana): tronco quase vertical (sem jogar muito para trás) puxando os cotovelos rente ao corpo.",
  // SEGUNDA - Elevação Lateral
  ele_halt_sent: "Sentado no banco: elimina qualquer balanço da lombar. Eleve os halteres no plano escapular (leve ângulo à frente) até a linha dos ombros.",
  ele_polia: "Polia baixa unilateral: tensão contínua desde o início do movimento; mantenha o tronco firme sem inclinar demais para o lado.",
  ele_halt_pe: "Em pé com halteres: base firme, joelhos destravados e abdômen contraído para evitar impulso com a lombar.",
  ele_maq_pan: "Panatta / Realleader Lateral Raise (MovFit): alinhe o eixo da máquina com o ombro, costas coladas no encosto e suba controlado sem encolher o trapézio.",
  // SEGUNDA - Bi-set A1 Tríceps
  tri_testa_halt: "Deitado no banco reto com halteres em pegada neutra protegendo cotovelos e punhos. Ir p/ A2 (15s transição).",
  tri_testa_polia: "Em pé ou inclinado na polia com corda/barra: cotovelos apontados à frente, abdômen firme para não arquear a lombar. Ir p/ A2 (15s).",
  tri_testa_w: "Deitado no banco reto com Barra W (pegada semi-pronada confortável nos punhos): desça controlado até a linha da testa/acima da cabeça. Ir p/ A2 (15s).",
  // SEGUNDA - Bi-set A2 Bíceps
  bic_halt_sent: "Sentado no banco a 75–85° com costas apoiadas: elimina roubo lombar. Descansar 75s após concluir o par A1+A2.",
  bic_mart_sent: "Sentado com pegada neutra (martelo), foco em braquial e antebraço sem balançar o tronco. Descansar 75s após A1+A2.",
  bic_polia: "Em pé na polia baixa: joelhos destravados, abdômen travado e cotovelos fixos ao lado do corpo. Descansar 75s após A1+A2.",
  bic_bar_w: "Em pé com Barra W: postura estável sem jogar a lombar para trás na subida. Descansar 75s após A1+A2.",
  // TERÇA - Agachamento
  aga_hack: "Hammer Strength / Cybex / Realleader Hack (MovFit): sacro e lombar 100% colados no encosto; pés na base baixa-média e desça até o limite sem descolar a pelve.",
  aga_pend: "Panatta / Realleader Pendulum Squat (MovFit): melhor máquina da academia para quadríceps Lombar Safe — encaixe o batente de segurança e desça com controle total.",
  aga_belt: "Hammer Strength / Panatta Belt Squat (MovFit): cinto firme na crista ilíaca, zero carga axial nos discos vertebrais; tronco ereto e joelhos alinhados.",
  aga_livre: "Agachamento livre com barra: bracing abdominal forte, peito aberto e descida controlada sem retroversão pélvica (butt wink).",
  // TERÇA - Cadeia Posterior
  pos_hip_maq: "Panatta / Realleader / Impulse Hip Thrust (MovFit): ajuste o cinto firme no quadril, queixo recolhido e segure 1s no topo sem hiperestender a lombar.",
  pos_hip_bar: "Elevação Pélvica com barra no banco: queixo levemente recolhido, empurre pelos calcanhares e contraia os glúteos no topo.",
  pos_hip_smith: "Elevação Pélvica no Smith guiado: pés alinhados a 90° no topo do movimento, mantendo costelas fechadas para proteger a lombar.",
  pos_rdl_bar: "RDL com barra: deslize a barra rente às coxas levando o quadril para trás com coluna neutra e joelhos levemente flexionados.",
  pos_rdl_halt: "RDL com halteres: halteres rentes às pernas, coluna travada neutra e alongamento controlado dos isquiotibiais até abaixo dos joelhos.",
  // TERÇA - Leg Press
  leg_45: "Leg Press 45°: proibido tirar o quadril do encosto no fundo do movimento; mantenha a lombar apoiada o tempo todo.",
  leg_horiz: "Hoist ROC-IT / Life Fitness Leg Press Horizontal (MovFit): excelente opção Lombar Safe — o movimento do assento reduz a pressão lombar; não trave os joelhos no topo.",
  leg_art: "Leg Press Articulado / Iso-Lateral: distribui a carga de forma simétrica mantendo o sacro firme no banco.",
  // TERÇA - Mesa Flexora
  fle_mesa: "Cybex / Panatta / Impulse Mesa Flexora (MovFit): alinhe o joelho com o eixo do rolo, pressione o quadril contra o banco (sem arquear a lombar) e controle 3s na volta.",
  fle_unilat: "Flexora Vertical unilateral em pé: quadril encaixado no apoio, controle a volta em 3s para blindar posteriores nos sprints.",
  // TERÇA - Panturrilha
  pan_leg45: "Panturrilha no Leg Press 45°: sem carga nos ombros/coluna; faça pausa de 2s no alongamento máximo embaixo.",
  pan_leg_h: "Panturrilha no Leg Press Horizontal: joelhos quase estendidos (sem travar), amplitude completa com pausa de 2s no fundo.",
  pan_sent: "Panturrilha sentado na máquina: foco principal no sóleo com zero compressão na coluna; pausa de 2s embaixo.",
  pan_pe_maq: "Panturrilha em pé na máquina: abdômen contraído sob o apoio de ombros e pausa de 2s no alongamento completo.",
  pan_smith: "Panturrilha em pé no Smith com step: coluna neutra sob a barra e controle total na descida.",
  // TERÇA - Core
  cor_birddog: "Bird-Dog (McGill): estenda braço e perna opostos sem rodar a pelve nem arquear a lombar; segure 5–8s por repetição.",
  cor_sideplank: "Prancha Lateral (McGill): corpo totalmente alinhado dos ombros aos pés, empurrando o quadril para cima sem cair.",
  cor_deadbug: "Dead Bug: mantenha a lombar 100% colada no chão enquanto alterna braço e perna opostos em ritmo lento.",
  cor_roda: "Roda Abdominal: contraia glúteos e abdômen evitando qualquer queda/hiperextensão da lombar na ida à frente.",
  cor_prancha: "Prancha Ventral: retroversão leve da pelve, glúteos e abdômen contraídos em linha reta sem deixar o quadril afundar.",
  // QUINTA - Supino Inclinado
  qui_sup_halt: "Banco inclinado a 30–45° com halteres: manter RIR 2 estrito para não gerar fadiga sistêmica antes do futebol das 22h.",
  qui_sup_maq: "Supino Inclinado na máquina articulada: ótimo controle e economia neural antes do jogo; pare com RIR 2.",
  qui_sup_smith: "Supino Inclinado no Smith guiado: descida controlada até a parte alta do peitoral mantendo RIR 2.",
  // QUINTA - Barra / Puxada
  qui_bar_livre: "Barra Fixa livre: a suspensão ajuda a descomprimir os discos lombares; controle a descida sem balançar (RIR 2).",
  qui_bar_grav: "Barra Fixa no Graviton (assistida): aproveite a descompressão da coluna mantendo escápulas baixas e RIR 2.",
  qui_pux_art: "Hammer Strength / Panatta Iso-Lateral Pulldown (MovFit): trave bem as coxas no apoio, puxe os cotovelos para baixo com braços independentes mantendo RIR 2.",
  // QUINTA - Remada
  qui_rem_serr: "Remada Unilateral Serrote com apoio triplo no banco: retira a carga da lombar; puxe o halter em direção ao quadril.",
  qui_rem_maq_uni: "Remada Unilateral na máquina apoiada: peito firme no encosto, puxe sem girar o tronco mantendo RIR 2.",
  qui_rem_baixa: "Remada Baixa na polia com triângulo: coluna neutra (sem balançar para frente e para trás) e escápulas encaixadas.",
  // QUINTA - Crucifixo Inverso
  qui_cru_maq: "Peck Deck invertido: peito apoiado no encosto, abra os braços com foco em deltoide posterior sem encolher os ombros.",
  qui_cru_pol: "Crucifixo Inverso na polia alta (crossover): base firme e coluna neutra, abrindo os cabos em diagonal controlada.",
  qui_facepull: "Face Pull com corda na polia alta: puxe em direção à testa abrindo os cotovelos e rodando os ombros para fora.",
  // QUINTA - Elevação Lateral
  qui_ele_pol: "Polia baixa unilateral: tensão contínua sem impulso do tronco; leve o braço até a linha do ombro.",
  qui_ele_maq: "Elevação Lateral sentado na máquina: costas apoiadas e foco isolado no deltoide lateral sem roubo.", ele_maq_pan: "Elevação Lateral sentado na máquina: costas apoiadas e foco isolado no deltoide lateral sem roubo.",
  qui_ele_halt: "Elevação Lateral sentado com halteres: coluna apoiada, suba controlado no plano escapular.",
  // QUINTA - Bi-set B1 Bíceps
  qui_bic_inc: "Rosca Inclinada sentado (banco 45–60°): costas coladas no banco e cotovelos apontados para baixo. Ir p/ B2 (15s).",
  qui_bic_scott_m: "Rosca Scott na máquina: braços totalmente apoiados eliminando compensações; controle a descida. Ir p/ B2 (15s).",
  qui_bic_scott_w: "Rosca Scott livre com Barra W/halter: desça controlado sem soltar no fundo. Ir p/ B2 (15s).",
  // QUINTA - Bi-set B2 Tríceps
  qui_tri_corda: "Tríceps Corda na polia alta: cotovelos fixos ao lado do tronco, abra a corda no final da extensão. Descansar 75s após B1+B2.",
  qui_tri_barra_v: "Tríceps na polia com Barra V/Reta: postura firme sem curvar ombros à frente. Descansar 75s após B1+B2.",
  // SEXTA - Unilateral
  sex_leg_uni_45: "Leg Press 45° Unilateral: lombar 100% apoiada, garante trabalho unilateral pós-jogo sem risco de desequilíbrio.",
  sex_leg_uni_h: "Leg Press Horizontal Unilateral: foco seguro em quadríceps e glúteo com mínima demanda de equilíbrio pós-jogo.",
  sex_bulg_apoio: "Búlgaro com 1 halter e 1 mão apoiada: use o apoio para estabilizar o quadril sem perder equilíbrio pós-jogo.",
  sex_bulg_halt: "Búlgaro com halteres: tronco levemente inclinado à frente, joelho alinhado com a ponta do pé e coluna neutra.",
  sex_bulg_smith: "Búlgaro no Smith: trilho guiado ajuda na estabilidade; posicione o pé da frente confortável sem dobrar a lombar.",
  // SEXTA - Extensora
  sex_ext_bilat: "Panatta / Cybex / Hoist Extensora (MovFit): ajuste o encosto alinhando o joelho ao eixo de rotação da máquina e segure 1s no topo da contração.",
  sex_ext_iso: "Protocolo Tendão Patelar: faça 2 séries de isometria (30s a ~60° de joelho) para analgesia antes das séries normais.",
  sex_ext_uni: "Cadeira Extensora unilateral: corrige assimetrias entre perna dominante e de apoio do chute.",
  // SEXTA - Flexora
  sex_fle_cad: "Panatta / Cybex / Hoist Cadeira Flexora (MovFit): trave o apoio de coxa bem justo (evita compensação do quadril) e controle 3s na fase excêntrica.",
  sex_fle_cad_uni: "Cadeira Flexora unilateral: equilibra força entre as pernas pós-jogo; controle a volta em 3s.",
  sex_fle_mesa: "Mesa Flexora (alternativa): pressione o quadril contra o banco sem arquear a lombar na subida.",
  // SEXTA - Adutores
  sex_cad_adu: "Cadeira Adutora (fechando): blindagem direta da virilha/pubalgia; controle a abertura sem dar tranco.",
  sex_cad_abd: "Cadeira Abdutora (abrindo): foco em glúteo médio para estabilidade lateral do joelho nas mudanças de direção.",
  sex_copen: "Copenhagen Plank (alavanca curta com joelho no banco): protocolo científico contra lesão de virilha; quadril alinhado.",
  // SEXTA - Panturrilha
  sex_pan_sent: "Panturrilha sentado na máquina: foco total no sóleo (absorve grande impacto nas frenagens do society); pausa de 2s embaixo.",
  sex_pan_leg: "Panturrilha no Leg Press com joelhos levemente flexionados: enfatiza o sóleo sem carga axial na coluna.",
  // SEXTA - Core Anti-Rotação
  sex_pal_pe: "Pallof Press em pé (polia média): base atlética, empurre o cabo à frente resistindo à rotação do tronco por 2s.",
  sex_pal_ajo: "Pallof Press semi-ajoelhado: glúteo da perna de trás contraído, coluna alta e zero rotação ao estender os braços.",
  // MOBILIDADES (SEG, TER, QUI, SEX)
  rolo: "Extensão Torácica no Rolo: apoie o rolo no meio das costas (nunca na lombar), mãos atrás da cabeça e estenda suavemente o tórax para trás.",
  rot4: "Rotações Torácicas em 4 Apoios: mão atrás da nuca, gire o cotovelo abrindo o peito para o teto mantendo o quadril imóvel.",
  disloc: "Dislocamento de Ombro: segure o bastão ou elástico bem aberto com braços estendidos e passe por cima da cabeça até atrás do corpo sem arquear a lombar.",
  mob_torn: "Dorsiflexão de Tornozelo: pé próximo à parede/banco, projete o joelho à frente passando a linha dos dedos sem tirar o calcanhar do chão.",
  mob_9090: "Quadril 90/90 no Solo: sentado com ambos os joelhos a 90°, gire as pernas de um lado ao outro mantendo o tronco alto.",
  mob_band: "Glúteo Médio c/ Mini-band: elástico acima dos joelhos, semi-agachado, dê passos laterais controlados sem deixar o joelho cair para dentro.",
  qui_psoas: "Iliopsoas Dinâmico: posição semi-ajoelhada, contraia o glúteo da perna de trás e avance o quadril 2s por pulso sem forçar a lombar.",
  qui_cossack: "Cossack Squat Assistido: pernas bem afastadas, transfira o peso lateralmente flexionando um joelho enquanto a outra perna fica estendida alongando a virilha.",
  qui_escap: "Ativação Escapular c/ Elástico: braços estendidos à frente, abra o elástico levando as escápulas para trás e para baixo (band pull-apart).",
  sex_lib_mio: "Liberação Miofascial no Rolo: deslize lentamente quadríceps, glúteos e panturrilhas sobre o rolo por 30–45s em cada ponto tenso.",
  sex_cat_cow: "Gato-Vaca Suave (Cat-Cow): em 4 apoios, alterne entre arredondar e estender suavemente a coluna sincronizando com a respiração.",
  sex_wgs: "World's Greatest Stretch: dê um passo longo à frente em avanço, apoie a mão oposta no banco/solo e gire o outro braço apontando para o teto." 
};


export function getVariationObs(opt, ex) {
  if (opt && VARIATION_OBS[opt.id]) return VARIATION_OBS[opt.id];
  return ex.obs || "";
}

// === MOTOR ANATÔMICO INTERATIVO (FRENTE/COSTAS + AGONISTA/SINERGISTA/ANTAGONISTA + ANIMAÇÃO) ===

export function getEquipIllustType(ex, activeOpt) {
  const oid = (activeOpt && activeOpt.id) || "";
  const id = (ex && ex.id) || "";

  // 1) Mapeamento direto e exato por ID de variação (98 variações + 14 aquecimentos)
  const EXACT = {
    // Mobilidades
    rolo: "mob_foam_roller", sex_lib_mio: "mob_foam_roller",
    rot4: "mob_quadruped", sex_cat_cow: "mob_quadruped",
    disloc: "mob_stick_band", qui_escap: "mob_stick_band",
    mob_torn: "mob_ankle_wall", q_2: "mob_ankle_wall",
    mob_9090: "mob_hip_9090", p_3: "mob_hip_9090",
    mob_band: "mob_miniband",
    qui_psoas: "mob_psoas_lunge", q_1: "mob_psoas_lunge", p_2: "mob_psoas_lunge",
    qui_cossack: "mob_cossack", q_4: "mob_cossack",
    sex_wgs: "mob_wgs", d_1: "mob_wgs",

    // Peito
    sup_inc_halt: "bench_incline_db", qui_sup_halt: "bench_incline_db",
    sup_halt: "bench_flat_db",
    sup_bar: "bench_flat_bar", qui_sup_smith: "bench_incline_smith",
    sup_maq: "chest_press_machine", sup_hoist: "chest_press_machine", qui_sup_maq: "chest_press_machine",

    // Remadas
    rem_cav_apoio: "row_tbar_supported",
    rem_banco45: "row_incline_db",
    rem_maq_art: "row_machine_seated", qui_rem_maq_uni: "row_machine_seated",
    rem_curv_bar: "row_barbell_bent",
    rem_cav_livre: "row_tbar_free",
    qui_rem_serr: "row_dumbbell_serrote",
    qui_rem_baixa: "row_cable_seated",

    // Ombros
    des_halt: "shoulder_press_db",
    des_maq: "shoulder_press_machine",
    des_barra: "shoulder_press_bar",
    ele_halt_sent: "lateral_raise_seated", qui_ele_halt: "lateral_raise_seated",
    ele_halt_pe: "lateral_raise_standing",
    ele_polia: "lateral_raise_cable", qui_ele_pol: "lateral_raise_cable",
    qui_ele_maq: "lateral_raise_machine",
    qui_cru_maq: "reverse_fly_machine",
    qui_cru_pol: "reverse_fly_cable",
    qui_facepull: "face_pull_rope",

    // Puxadas / Barra
    pux_pron: "lat_pulldown_wide",
    pux_neut: "lat_pulldown_neutral",
    qui_pux_art: "lat_pulldown_machine",
    qui_bar_livre: "pullup_free",
    qui_bar_grav: "pullup_graviton",

    // Tríceps
    tri_testa_halt: "triceps_skull_db",
    tri_testa_w: "triceps_skull_w",
    tri_testa_polia: "triceps_cable_overhead",
    qui_tri_corda: "triceps_cable_rope",
    qui_tri_barra_v: "triceps_cable_vbar",

    // Bíceps
    bic_halt_sent: "biceps_seated_db", qui_bic_inc: "biceps_incline_db",
    bic_mart_sent: "biceps_hammer_db",
    bic_polia: "biceps_curl_cable",
    bic_bar_w: "biceps_standing_w",
    qui_bic_scott_m: "biceps_scott_machine",
    qui_bic_scott_w: "biceps_scott_bar",

    // Agachamentos & Unilateral
    aga_hack: "squat_hack_machine",
    aga_pend: "squat_pendulum",
    aga_belt: "squat_belt",
    aga_livre: "squat_barbell_free",
    sex_leg_uni_45: "leg_press_45_uni",
    sex_leg_uni_h: "leg_press_horiz_uni",
    sex_bulg_apoio: "squat_bulgarian_support",
    sex_bulg_halt: "squat_bulgarian_db",
    sex_bulg_smith: "squat_bulgarian_smith",

    // Posteriores / Glúteos
    pos_hip_maq: "hip_thrust_machine",
    pos_hip_bar: "hip_thrust_bar",
    pos_hip_smith: "hip_thrust_smith",
    pos_rdl_bar: "rdl_bar",
    pos_rdl_halt: "rdl_db",
    d_2: "hip_thrust_bar",

    // Leg Press
    leg_45: "leg_press_45",
    leg_horiz: "leg_press_horiz",
    leg_art: "leg_press_articulado",

    // Extensora & Flexoras
    sex_ext_bilat: "leg_ext_bilat",
    sex_ext_iso: "leg_ext_iso",
    sex_ext_uni: "leg_ext_uni",
    fle_mesa: "leg_curl_lying", sex_fle_mesa: "leg_curl_lying",
    fle_unilat: "leg_curl_standing",
    sex_fle_cad: "leg_curl_seated",
    sex_fle_cad_uni: "leg_curl_seated_uni",

    // Adutores / Abdutores / Virilha
    sex_cad_adu: "adductor_machine",
    sex_cad_abd: "abductor_machine",
    sex_copen: "copenhagen_plank",

    // Panturrilha
    pan_leg45: "calf_leg45",
    pan_leg_h: "calf_leg_horiz", sex_pan_leg: "calf_leg_horiz",
    pan_sent: "calf_seated", sex_pan_sent: "calf_seated",
    pan_pe_maq: "calf_standing_maq",
    pan_smith: "calf_standing_smith",

    // Core
    cor_birddog: "core_birddog",
    cor_sideplank: "core_sideplank",
    cor_deadbug: "core_deadbug",
    cor_roda: "core_abwheel",
    cor_prancha: "core_plank",
    sex_pal_pe: "core_pallof_stand",
    sex_pal_ajo: "core_pallof_kneel"
  };

  if (oid && EXACT[oid]) return EXACT[oid];
  if (id && EXACT[id]) return EXACT[id];

  // Fallback seguro olhando primeiro o rótulo da variação escolhida
  const txt = `${(activeOpt && activeOpt.label) || ""} ${(ex && ex.sheetName) || ""}`.toLowerCase();
  if (txt.includes("supino") && txt.includes("máquina")) return "chest_press_machine";
  if (txt.includes("supino") && txt.includes("barra")) return "bench_flat_bar";
  if (txt.includes("supino")) return "bench_incline_db";
  if (txt.includes("remada") && txt.includes("polia")) return "row_cable_seated";
  if (txt.includes("remada")) return "row_tbar_supported";
  if (txt.includes("puxada")) return "lat_pulldown_wide";
  if (txt.includes("barra fixa")) return "pullup_free";
  if (txt.includes("desenvolvimento")) return "shoulder_press_db";
  if (txt.includes("elevação lateral")) return "lateral_raise_standing";
  if (txt.includes("tríceps")) return "triceps_cable_rope";
  if (txt.includes("rosca") || txt.includes("bíceps")) return "biceps_seated_db";
  if (txt.includes("leg press")) return "leg_press_45";
  if (txt.includes("extensora")) return "leg_ext_bilat";
  if (txt.includes("flexora")) return "leg_curl_seated";
  if (txt.includes("agachamento")) return "squat_hack_machine";
  if (txt.includes("panturrilha")) return "calf_standing_maq";
  return "mob_psoas_lunge";
}


export function buildEquipmentSvg(type, customHeader) {
  const defs = `<defs>
    <pattern id="eqGrid" width="18" height="18" patternUnits="userSpaceOnUse">
      <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(148,163,184,0.07)" stroke-width="1"/>
    </pattern>
    <linearGradient id="eqBgGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#111927"/>
      <stop offset="100%" stop-color="#090e16"/>
    </linearGradient>
    <marker id="eqArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><polygon points="0 0, 8 4, 0 8" fill="#00d084"/></marker>
    <marker id="eqArrowB" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><polygon points="0 0, 8 4, 0 8" fill="#38bdf8"/></marker>
    <marker id="eqArrowR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><polygon points="0 0, 8 4, 0 8" fill="#f43f5e"/></marker>
  </defs>`;
  const frame = `<rect x="3" y="3" width="294" height="214" rx="12" fill="url(#eqBgGrad)" stroke="#293548" stroke-width="1.5"/>
    <rect x="4" y="4" width="292" height="212" rx="11" fill="url(#eqGrid)"/>
    <rect x="10" y="178" width="280" height="22" rx="7" fill="rgba(15,23,42,0.88)" stroke="rgba(51,65,85,0.75)" stroke-width="1"/>
    <g font-size="7.4" font-weight="700">
      <circle cx="24" cy="209" r="3" fill="#00d084"/><text x="31" y="211.5" fill="#94a3b8">Direção da Força</text>
      <circle cx="118" cy="209" r="3" fill="#f43f5e"/><text x="125" y="211.5" fill="#94a3b8">Carga / Alvo</text>
      <circle cx="198" cy="209" r="3" fill="#38bdf8"/><text x="205" y="211.5" fill="#94a3b8">Postura / Eixo</text>
    </g>`;
  const escXml = (s) => String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  const titleTxt = (customHeader || "").slice(0, 44);
  const hdr = (fb) => `<text x="150" y="20" text-anchor="middle" fill="#f8fafc" font-size="10.4" font-weight="800">${escXml(titleTxt || fb)}</text>`;
  const badge = (txt, col) => `<rect x="14" y="26" width="${Math.min(272, txt.length * 5.9 + 18)}" height="17" rx="8.5" fill="${col || '#1e293b'}" stroke="rgba(255,255,255,0.18)" stroke-width="1"/><text x="23" y="37.5" fill="#f8fafc" font-size="8.6" font-weight="800">${escXml(txt)}</text>`;
  const floor = `<line x1="22" y1="173" x2="278" y2="173" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>`;
  const jt = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>`;
  const tag = (x, y, txt, col = "#38bdf8") => `<rect x="${x}" y="${y}" width="${txt.length * 4.7 + 10}" height="13" rx="4" fill="rgba(10,14,19,0.86)" stroke="${col}" stroke-width="0.8"/><text x="${x + 5}" y="${y + 9.2}" fill="#f8fafc" font-size="7.4" font-weight="800">${escXml(txt)}</text>`;

  const S = {
    // === MOBILIDADES ===
    mob_foam_roller: `${hdr("Rolo Miofascial (Foam Roller)")}${badge("APARELHO: Rolo Cilíndrico", "#9a3412")}${floor}
      <circle cx="144" cy="156" r="16" fill="#f97316" stroke="#fed7aa" stroke-width="2"/>
      <circle cx="94" cy="126" r="10" fill="#cbd5e1"/>
      <path d="M104,132 Q144,138 186,148" fill="none" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="186" y1="148" x2="226" y2="170" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="118" y1="108" x2="172" y2="108" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Deslize suavemente sobre o rolo • Evite pressionar a lombar</text>`,

    mob_quadruped: `${hdr("4 Apoios (Rotação / Gato-Vaca)")}${badge("POSIÇÃO: 4 Apoios no Tapete", "#1e3a8a")}${floor}
      <circle cx="204" cy="106" r="10" fill="#cbd5e1"/>
      <path d="M192,114 Q148,96 106,118" fill="none" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="186" y1="116" x2="188" y2="170" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="106" y1="118" x2="106" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="106" y1="170" x2="72" y2="170" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <path d="M168,108 Q174,72 204,64" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Quadril estável • Mobilize a coluna torácica respirando fundo</text>`,

    mob_stick_band: `${hdr("Bastão / Elástico (Ombros & Escápulas)")}${badge("APARELHO: Bastão ou Elástico", "#065f46")}${floor}
      <circle cx="150" cy="64" r="10" fill="#cbd5e1"/>
      <rect x="134" y="78" width="32" height="50" rx="9" fill="#3b82f6"/>
      <line x1="142" y1="128" x2="138" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="158" y1="128" x2="162" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="134" y1="84" x2="92" y2="54" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="166" y1="84" x2="208" y2="54" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="76" y1="54" x2="224" y2="54" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <path d="M88,82 Q150,30 212,82" fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="4 2" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Braços estendidos • Abra o peito e retraia as escápulas</text>`,

    mob_ankle_wall: `${hdr("Dorsiflexão de Tornozelo na Parede")}${badge("APARELHO: Parede ou Banco", "#1e3a8a")}${floor}
      <rect x="212" y="42" width="16" height="132" fill="#475569"/>
      <circle cx="142" cy="62" r="10" fill="#cbd5e1"/>
      <line x1="142" y1="74" x2="142" y2="122" stroke="#3b82f6" stroke-width="12" stroke-linecap="round"/>
      <line x1="142" y1="122" x2="196" y2="130" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="196" y1="130" x2="180" y2="172" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <line x1="142" y1="122" x2="108" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="158" y1="112" x2="204" y2="112" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Leve o joelho até a parede sem tirar o calcanhar do chão</text>`,

    mob_hip_9090: `${hdr("Mobilidade de Quadril 90/90 no Solo")}${badge("POSIÇÃO: Sentado no Tapete", "#1e3a8a")}${floor}
      <circle cx="150" cy="74" r="10" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="150" y1="84" x2="150" y2="132" stroke="#38bdf8" stroke-width="12" stroke-linecap="round"/>
      <!-- Perna frente a 90° -->
      <line x1="150" y1="132" x2="196" y2="146" stroke="#f43f5e" stroke-width="9.5" stroke-linecap="round"/>
      <line x1="196" y1="146" x2="178" y2="168" stroke="#94a3b8" stroke-width="8.5" stroke-linecap="round"/>
      <!-- Perna trás a 90° -->
      <line x1="150" y1="132" x2="104" y2="146" stroke="#f43f5e" stroke-width="9.5" stroke-linecap="round"/>
      <line x1="104" y1="146" x2="84" y2="168" stroke="#94a3b8" stroke-width="8.5" stroke-linecap="round"/>
      ${jt(150,132)}${jt(196,146)}${jt(104,146)}
      <!-- Seta de rotação alternada -->
      <path d="M108,118 Q150,94 192,118" fill="none" stroke="#00d084" stroke-width="2.8" marker-end="url(#eqArrow)"/>
      ${tag(184, 86, "Gire os 2 lados", "#00d084")}
      ${tag(22, 118, "Joelhos 90°", "#f43f5e")}
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Tronco alto • Alterne os joelhos de um lado ao outro sem arredondar lombar</text>`,

    mob_miniband: `${hdr("Ativação Glúteo Médio c/ Mini-band")}${badge("APARELHO: Mini-band nos Joelhos", "#065f46")}${floor}
      <circle cx="150" cy="54" r="10" fill="#cbd5e1"/>
      <rect x="134" y="68" width="32" height="44" rx="9" fill="#3b82f6"/>
      <line x1="140" y1="112" x2="118" y2="142" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="118" y1="142" x2="116" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="160" y1="112" x2="182" y2="142" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="182" y1="142" x2="184" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <rect x="114" y="132" width="72" height="8" rx="4" fill="#f59e0b" stroke="#fff" stroke-width="1"/>
      <line x1="188" y1="156" x2="232" y2="156" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Passada lateral mantendo tensão constante no elástico</text>`,

    mob_psoas_lunge: `${hdr("Mobilidade Dinâmica de Iliopsoas")}${badge("POSIÇÃO: Semi-Ajoelhado", "#1e3a8a")}${floor}
      <circle cx="144" cy="60" r="10" fill="#cbd5e1"/>
      <line x1="144" y1="72" x2="144" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="144" y1="122" x2="192" y2="122" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="192" y1="122" x2="192" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="144" y1="122" x2="112" y2="168" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="112" y1="168" x2="72" y2="168" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="164" y1="98" x2="216" y2="98" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Contraia o glúteo de trás e projete o quadril suavemente</text>`,

    mob_cossack: `${hdr("Agachamento Cossack (Adutores)")}${badge("POSIÇÃO: Base Larga Lateral", "#065f46")}${floor}
      <circle cx="110" cy="78" r="10" fill="#cbd5e1"/>
      <line x1="110" y1="90" x2="112" y2="132" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="112" y1="132" x2="88" y2="148" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="88" y1="148" x2="94" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="112" y1="132" x2="214" y2="170" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="136" y1="112" x2="194" y2="112" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Transfira o peso de lado alongando a virilha com controle</text>`,

    mob_wgs: `${hdr("World's Greatest Stretch")}${badge("APARELHO: Mão no Banco / Solo", "#1e3a8a")}${floor}
      <rect x="192" y="130" width="52" height="10" rx="4" fill="#64748b"/>
      <line x1="218" y1="140" x2="218" y2="172" stroke="#475569" stroke-width="6"/>
      <circle cx="176" cy="96" r="10" fill="#cbd5e1"/>
      <line x1="168" y1="106" x2="112" y2="136" stroke="#3b82f6" stroke-width="12" stroke-linecap="round"/>
      <line x1="112" y1="136" x2="164" y2="136" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="164" y1="136" x2="168" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="112" y1="136" x2="62" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="168" y1="106" x2="196" y2="62" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <path d="M198,118 Q216,86 198,64" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Mão apoiada no banco e gire o outro braço para o teto</text>`,

    // === PEITO ===
    bench_incline_db: `${hdr("Supino Inclinado c/ Halteres")}${badge("APARELHO: Banco 30°–45° + Halteres", "#7f1d1d")}${floor}
      <line x1="78" y1="152" x2="148" y2="96" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="148" y1="152" x2="206" y2="152" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="94" y1="140" x2="94" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="186" y1="152" x2="186" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="150" cy="80" r="11" fill="#cbd5e1"/>
      <line x1="140" y1="90" x2="94" y2="132" stroke="#3b82f6" stroke-width="12" stroke-linecap="round"/>
      <line x1="144" y1="142" x2="196" y2="142" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="196" y1="142" x2="212" y2="172" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="126" y1="100" x2="130" y2="58" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <rect x="114" y="48" width="32" height="11" rx="4" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="166" y1="98" x2="166" y2="52" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Banco 30°–45° • Halteres descem até a linha do peito superior</text>`,

    bench_flat_db: `${hdr("Supino Reto c/ Halteres")}${badge("APARELHO: Banco Reto + Halteres", "#7f1d1d")}${floor}
      <rect x="64" y="132" width="144" height="11" rx="4" fill="#64748b"/>
      <line x1="88" y1="143" x2="88" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="186" y1="143" x2="186" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="84" cy="118" r="11" fill="#cbd5e1"/>
      <line x1="98" y1="120" x2="174" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="174" y1="120" x2="214" y2="126" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="214" y1="126" x2="222" y2="172" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="122" y1="114" x2="122" y2="62" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <rect x="104" y="50" width="36" height="12" rx="4" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="158" y1="102" x2="158" y2="54" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Banco horizontal • Pegada neutra/45° protegendo os ombros</text>`,

    bench_flat_bar: `${hdr("Supino Reto c/ Barra Livre")}${badge("APARELHO: Banco Reto + Rack + Barra", "#9a3412")}${floor}
      <line x1="112" y1="44" x2="112" y2="174" stroke="#475569" stroke-width="6"/>
      <rect x="64" y="132" width="144" height="11" rx="4" fill="#64748b"/>
      <line x1="186" y1="143" x2="186" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="84" cy="118" r="11" fill="#cbd5e1"/>
      <line x1="98" y1="120" x2="174" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="174" y1="120" x2="214" y2="126" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="214" y1="126" x2="222" y2="172" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="124" y1="114" x2="124" y2="62" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="124" cy="60" r="15" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <circle cx="124" cy="60" r="4" fill="#f8fafc"/>
      <line x1="158" y1="102" x2="158" y2="54" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Desça a barra tocando o peito médio • Suba com escápulas presas</text>`,

    bench_incline_smith: `${hdr("Supino Inclinado no Smith Guiado")}${badge("APARELHO: Máquina Smith + Banco 35°", "#9a3412")}${floor}
      <line x1="130" y1="40" x2="130" y2="174" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 3"/>
      <line x1="78" y1="152" x2="148" y2="96" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="148" y1="152" x2="206" y2="152" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <circle cx="150" cy="80" r="11" fill="#cbd5e1"/>
      <line x1="140" y1="90" x2="94" y2="132" stroke="#3b82f6" stroke-width="12" stroke-linecap="round"/>
      <line x1="130" y1="100" x2="130" y2="60" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="130" cy="58" r="14" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <line x1="168" y1="100" x2="168" y2="54" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Trilho guiado vertical • Destrave girando o punho e controle</text>`,

    chest_press_machine: `${hdr("Supino Máquina Articulada")}${badge("APARELHO: Máquina Articulada Sentado", "#065f46")}${floor}
      <rect x="68" y="48" width="18" height="126" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <rect x="88" y="76" width="10" height="64" rx="4" fill="#64748b"/>
      <rect x="92" y="132" width="54" height="10" rx="4" fill="#64748b"/>
      <line x1="118" y1="142" x2="118" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="114" cy="68" r="11" fill="#cbd5e1"/>
      <line x1="112" y1="82" x2="112" y2="126" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="114" y1="126" x2="162" y2="128" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="162" y1="128" x2="164" y2="172" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="88" y1="58" x2="188" y2="98" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <line x1="116" y1="98" x2="188" y2="98" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="188" cy="98" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="142" y1="74" x2="206" y2="74" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Costas coladas no encosto • Empurre à frente sem desencostar</text>`,

    // === REMADAS ===
    row_tbar_supported: `${hdr("Remada Cavalinho Máquina (Peito Apoiado)")}${badge("APARELHO: Cavalinho c/ Apoio de Peito", "#065f46")}${floor}
      <line x1="124" y1="174" x2="164" y2="82" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="146" y1="174" x2="226" y2="128" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="218" cy="134" r="14" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <circle cx="164" cy="64" r="11" fill="#cbd5e1"/>
      <line x1="154" y1="76" x2="108" y2="126" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="108" y1="126" x2="86" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="146" y1="88" x2="184" y2="136" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="202" y1="106" x2="168" y2="76" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Peito firme no apoio • Puxe a alavanca fechando as escápulas</text>`,

    row_incline_db: `${hdr("Remada c/ Halteres no Banco 45°")}${badge("APARELHO: Banco 45° + 2 Halteres", "#1e3a8a")}${floor}
      <line x1="92" y1="154" x2="164" y2="92" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="142" y1="112" x2="142" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="172" cy="76" r="11" fill="#cbd5e1"/>
      <line x1="160" y1="88" x2="104" y2="134" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="104" y1="134" x2="84" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="152" y1="96" x2="152" y2="148" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <rect x="136" y="144" width="32" height="11" rx="4" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="184" y1="152" x2="184" y2="106" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Deitado de bruços no banco 45° • Puxe os halteres ao quadril</text>`,

    row_machine_seated: `${hdr("Remada Máquina Articulada Sentado")}${badge("APARELHO: Máquina Articulada + Apoio", "#065f46")}${floor}
      <rect x="218" y="48" width="18" height="126" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <rect x="148" y="84" width="10" height="44" rx="4" fill="#64748b"/>
      <rect x="92" y="136" width="54" height="10" rx="4" fill="#64748b"/>
      <line x1="118" y1="146" x2="118" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="122" cy="68" r="11" fill="#cbd5e1"/>
      <line x1="124" y1="82" x2="118" y2="132" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="124" y1="96" x2="196" y2="96" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="218" y1="62" x2="196" y2="96" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="196" cy="96" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="200" y1="74" x2="144" y2="74" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Peito apoiado na almofada frontal • Puxe controlando o retorno</text>`,

    row_barbell_bent: `${hdr("Remada Curvada Livre c/ Barra")}${badge("APARELHO: Barra Livre (Em Pé)", "#9a3412")}${floor}
      <circle cx="184" cy="74" r="11" fill="#cbd5e1"/>
      <line x1="172" y1="80" x2="112" y2="108" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="112" y1="108" x2="132" y2="142" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="132" y1="142" x2="126" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="162" y1="88" x2="162" y2="134" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="162" cy="140" r="13" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <line x1="194" y1="142" x2="194" y2="98" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Tronco inclinado a 45° • Puxe a barra na direção do umbigo</text>`,

    row_tbar_free: `${hdr("Remada Cavalinho Livre (Barra T)")}${badge("APARELHO: Barra T no Solo (Landmine)", "#9a3412")}${floor}
      <line x1="56" y1="172" x2="188" y2="128" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="176" cy="132" r="14" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <circle cx="188" cy="72" r="11" fill="#cbd5e1"/>
      <line x1="176" y1="78" x2="118" y2="106" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="118" y1="106" x2="134" y2="142" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="134" y1="142" x2="128" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="168" y1="86" x2="168" y2="132" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="204" y1="138" x2="204" y2="96" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Barra fixa no chão • Puxe o triângulo até o peito com coluna firme</text>`,

    row_dumbbell_serrote: `${hdr("Remada Unilateral Serrote")}${badge("APARELHO: Banco Reto + 1 Halter", "#1e3a8a")}${floor}
      <rect x="74" y="128" width="136" height="10" rx="4" fill="#64748b"/>
      <line x1="92" y1="138" x2="92" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="190" y1="138" x2="190" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="192" cy="80" r="11" fill="#cbd5e1"/>
      <line x1="180" y1="88" x2="108" y2="92" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="180" y1="92" x2="184" y2="126" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
      <line x1="108" y1="96" x2="104" y2="126" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="112" y1="96" x2="80" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="164" y1="92" x2="156" y2="146" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <rect x="140" y="144" width="30" height="11" rx="4" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="132" y1="154" x2="132" y2="106" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Mão e joelho no banco • Puxe o halter em arco em direção ao quadril</text>`,

    row_cable_seated: `${hdr("Remada Baixa na Polia (Triângulo)")}${badge("APARELHO: Polia Baixa + Triângulo", "#1e3a8a")}${floor}
      <rect x="228" y="42" width="16" height="132" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <circle cx="236" cy="116" r="8" fill="#f59e0b"/>
      <line x1="158" y1="116" x2="230" y2="116" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>
      <rect x="74" y="138" width="76" height="10" rx="4" fill="#64748b"/>
      <line x1="92" y1="148" x2="92" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="136" y1="148" x2="136" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="102" cy="66" r="11" fill="#cbd5e1"/>
      <line x1="102" y1="80" x2="100" y2="134" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="104" y1="134" x2="174" y2="134" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="174" y1="134" x2="206" y2="154" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="104" y1="92" x2="88" y2="116" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="88" y1="116" x2="156" y2="116" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <circle cx="158" cy="116" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="186" y1="90" x2="128" y2="90" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Coluna ereta • Puxe o triângulo ao umbigo sem balançar</text>`,

    // === OMBROS ===
    shoulder_press_db: `${hdr("Desenvolvimento Sentado c/ Halteres")}${badge("APARELHO: Banco 85° + Halteres", "#7f1d1d")}${floor}
      <line x1="126" y1="144" x2="118" y2="80" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <rect x="122" y="140" width="54" height="10" rx="4" fill="#64748b"/>
      <line x1="148" y1="150" x2="148" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="138" cy="70" r="11" fill="#cbd5e1"/>
      <line x1="136" y1="84" x2="138" y2="136" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="142" y1="136" x2="184" y2="138" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="184" y1="138" x2="186" y2="172" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="138" y1="92" x2="146" y2="54" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <rect x="130" y="44" width="32" height="11" rx="4" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="186" y1="98" x2="186" y2="50" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Banco a 85° • Costelas fechadas • Cotovelos à frente do ombro</text>`,

    shoulder_press_bar: `${hdr("Desenvolvimento Militar c/ Barra")}${badge("APARELHO: Banco 85° + Barra Livre", "#9a3412")}${floor}
      <line x1="126" y1="144" x2="118" y2="80" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <rect x="122" y="140" width="54" height="10" rx="4" fill="#64748b"/>
      <line x1="148" y1="150" x2="148" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="138" cy="70" r="11" fill="#cbd5e1"/>
      <line x1="136" y1="84" x2="138" y2="136" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="140" y1="92" x2="150" y2="52" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="150" cy="52" r="14" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <circle cx="150" cy="52" r="4" fill="#f8fafc"/>
      <line x1="188" y1="98" x2="188" y2="50" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Desça a barra até o queixo • Empurre reto acima da cabeça</text>`,

    shoulder_press_machine: `${hdr("Desenvolvimento Máquina Articulada")}${badge("APARELHO: Máquina Articulada Ombros", "#065f46")}${floor}
      <rect x="86" y="48" width="18" height="126" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <rect x="108" y="82" width="10" height="60" rx="4" fill="#64748b"/>
      <rect x="112" y="136" width="54" height="10" rx="4" fill="#64748b"/>
      <line x1="138" y1="146" x2="138" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="132" cy="70" r="11" fill="#cbd5e1"/>
      <line x1="130" y1="84" x2="130" y2="132" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="104" y1="70" x2="152" y2="52" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <line x1="134" y1="92" x2="152" y2="52" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="152" cy="52" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="188" y1="98" x2="188" y2="50" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Trajetória guiada • Ajuste o banco para pegada na linha da orelha</text>`,

    lateral_raise_seated: `${hdr("Elevação Lateral Sentado c/ Halteres")}${badge("APARELHO: Banco + Halteres", "#1e3a8a")}${floor}
      <rect x="122" y="136" width="56" height="10" rx="4" fill="#64748b"/>
      <line x1="150" y1="146" x2="150" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="150" cy="64" r="11" fill="#cbd5e1"/>
      <rect x="132" y="78" width="36" height="56" rx="10" fill="#3b82f6"/>
      <line x1="132" y1="86" x2="72" y2="92" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="86" x2="228" y2="92" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <circle cx="68" cy="92" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <circle cx="232" cy="92" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M96,130 Q72,116 74,102" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <path d="M204,130 Q228,116 226,102" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Sentado elimina o impulso do tronco • Suba até 90°</text>`,

    lateral_raise_standing: `${hdr("Elevação Lateral em Pé c/ Halteres")}${badge("APARELHO: Halteres (Em Pé)", "#7f1d1d")}${floor}
      <circle cx="150" cy="58" r="11" fill="#cbd5e1"/>
      <rect x="132" y="72" width="36" height="50" rx="10" fill="#3b82f6"/>
      <line x1="140" y1="122" x2="136" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="160" y1="122" x2="164" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="132" y1="80" x2="72" y2="86" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="80" x2="228" y2="86" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <circle cx="68" cy="86" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <circle cx="232" cy="86" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M96,128 Q72,112 74,98" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <path d="M204,128 Q228,112 226,98" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Base firme em pé • Cotovelos levemente flexionados</text>`,

    lateral_raise_cable: `${hdr("Elevação Lateral na Polia Baixa")}${badge("APARELHO: Polia Baixa (Unilateral)", "#065f46")}${floor}
      <rect x="46" y="48" width="16" height="126" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <circle cx="54" cy="158" r="7" fill="#f59e0b"/>
      <circle cx="144" cy="58" r="11" fill="#cbd5e1"/>
      <rect x="126" y="72" width="36" height="50" rx="10" fill="#3b82f6"/>
      <line x1="134" y1="122" x2="130" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="154" y1="122" x2="158" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="162" y1="80" x2="226" y2="86" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="60" y1="158" x2="226" y2="86" stroke="#e2e8f0" stroke-width="2.5" stroke-dasharray="4 2"/>
      <circle cx="228" cy="86" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M196,132 Q228,114 228,98" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Cabo na altura do punho • Tensão contínua desde o início</text>`,

    lateral_raise_machine: `${hdr("Elevação Lateral Máquina Sentado")}${badge("APARELHO: Máquina Lateral Sentado", "#065f46")}${floor}
      <rect x="120" y="138" width="60" height="10" rx="4" fill="#64748b"/>
      <line x1="150" y1="148" x2="150" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="150" cy="64" r="11" fill="#cbd5e1"/>
      <rect x="132" y="78" width="36" height="56" rx="10" fill="#3b82f6"/>
      <rect x="84" y="84" width="22" height="14" rx="5" fill="#f59e0b" stroke="#fff" stroke-width="1"/>
      <rect x="194" y="84" width="22" height="14" rx="5" fill="#f59e0b" stroke="#fff" stroke-width="1"/>
      <line x1="132" y1="86" x2="96" y2="90" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="86" x2="204" y2="90" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <path d="M96,128 Q84,112 90,100" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <path d="M204,128 Q216,112 210,100" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Empurre as almofadas com os cotovelos até 90°</text>`,

    reverse_fly_machine: `${hdr("Crucifixo Inverso na Máquina")}${badge("APARELHO: Peck Deck Invertido", "#065f46")}
      <rect x="112" y="64" width="76" height="14" rx="5" fill="#64748b"/>
      <ellipse cx="150" cy="98" rx="34" ry="18" fill="#3b82f6"/>
      <circle cx="150" cy="96" r="10" fill="#cbd5e1"/>
      <line x1="118" y1="98" x2="62" y2="114" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="182" y1="98" x2="238" y2="114" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="60" cy="114" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <circle cx="240" cy="114" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M96,62 Q64,76 62,100" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <path d="M204,62 Q236,76 238,100" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Peito no apoio • Abra os braços para trás sem jogar o tronco</text>`,

    reverse_fly_cable: `${hdr("Crucifixo Inverso na Polia Alta")}${badge("APARELHO: Crossover / Polia Alta em X", "#1e3a8a")}${floor}
      <rect x="34" y="46" width="14" height="128" rx="3" fill="#334155" stroke="#64748b"/>
      <rect x="252" y="46" width="14" height="128" rx="3" fill="#334155" stroke="#64748b"/>
      <circle cx="150" cy="64" r="10" fill="#cbd5e1"/>
      <rect x="134" y="78" width="32" height="50" rx="9" fill="#3b82f6"/>
      <line x1="48" y1="62" x2="212" y2="96" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 2"/>
      <line x1="252" y1="62" x2="88" y2="96" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 2"/>
      <line x1="134" y1="88" x2="88" y2="96" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="166" y1="88" x2="212" y2="96" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="122" y1="116" x2="78" y2="116" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <line x1="178" y1="116" x2="222" y2="116" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Cabos cruzados na altura do ombro • Abra abrindo o peito</text>`,

    face_pull_rope: `${hdr("Face Pull na Polia Alta c/ Corda")}${badge("APARELHO: Polia Alta + Corda", "#065f46")}${floor}
      <rect x="232" y="46" width="16" height="128" rx="4" fill="#334155" stroke="#64748b"/>
      <circle cx="240" cy="66" r="7" fill="#f59e0b"/>
      <line x1="234" y1="66" x2="152" y2="74" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>
      <circle cx="116" cy="64" r="11" fill="#cbd5e1"/>
      <line x1="116" y1="78" x2="116" y2="128" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="116" y1="128" x2="116" y2="172" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="120" y1="86" x2="152" y2="74" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="152" cy="74" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="202" y1="92" x2="146" y2="92" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Puxe a corda na direção da testa com rotação externa dos ombros</text>`,

    // === PUXADAS / BARRA ===
    lat_pulldown_wide: `${hdr("Puxada Alta (Pegada Aberta)")}${badge("APARELHO: Polia Alta + Barra Longa", "#1e3a8a")}${floor}
      <line x1="150" y1="44" x2="150" y2="66" stroke="#e2e8f0" stroke-width="3"/>
      <line x1="88" y1="66" x2="212" y2="66" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>
      <rect x="120" y="144" width="60" height="10" rx="4" fill="#64748b"/>
      <line x1="150" y1="154" x2="150" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="150" cy="88" r="11" fill="#cbd5e1"/>
      <rect x="130" y="100" width="40" height="44" rx="10" fill="#3b82f6"/>
      <line x1="130" y1="106" x2="96" y2="68" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="170" y1="106" x2="204" y2="68" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="78" y1="70" x2="78" y2="118" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <line x1="222" y1="70" x2="222" y2="118" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Pegada pronada aberta • Puxe a barra até a parte alta do peito</text>`,

    lat_pulldown_neutral: `${hdr("Puxada Alta Neutra (Triângulo)")}${badge("APARELHO: Polia Alta + Triângulo", "#065f46")}${floor}
      <line x1="150" y1="44" x2="150" y2="62" stroke="#e2e8f0" stroke-width="3"/>
      <polygon points="150,58 134,74 166,74" fill="none" stroke="#f59e0b" stroke-width="4"/>
      <rect x="120" y="144" width="60" height="10" rx="4" fill="#64748b"/>
      <line x1="150" y1="154" x2="150" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="150" cy="90" r="11" fill="#cbd5e1"/>
      <rect x="130" y="102" width="40" height="42" rx="10" fill="#3b82f6"/>
      <line x1="132" y1="108" x2="136" y2="74" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="108" x2="164" y2="74" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="102" y1="74" x2="102" y2="122" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Pegada neutra fechada • Cotovelos descem juntos às costelas</text>`,

    lat_pulldown_machine: `${hdr("Puxada Alta Máquina Articulada")}${badge("APARELHO: Puxada Articulada Guiada", "#065f46")}${floor}
      <rect x="120" y="144" width="60" height="10" rx="4" fill="#64748b"/>
      <line x1="150" y1="154" x2="150" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="76" y1="54" x2="118" y2="74" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <line x1="224" y1="54" x2="182" y2="74" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="150" cy="88" r="11" fill="#cbd5e1"/>
      <rect x="130" y="100" width="40" height="44" rx="10" fill="#3b82f6"/>
      <line x1="130" y1="106" x2="118" y2="74" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="170" y1="106" x2="182" y2="74" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="86" y1="74" x2="86" y2="122" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Braços independentes • Foco isolado em cada grande dorsal</text>`,

    pullup_free: `${hdr("Barra Fixa Livre")}${badge("APARELHO: Barra Fixa Superior", "#9a3412")}
      <line x1="58" y1="52" x2="242" y2="52" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="70" y1="52" x2="70" y2="174" stroke="#475569" stroke-width="5"/>
      <line x1="230" y1="52" x2="230" y2="174" stroke="#475569" stroke-width="5"/>
      <circle cx="150" cy="80" r="11" fill="#cbd5e1"/>
      <rect x="132" y="94" width="36" height="44" rx="10" fill="#3b82f6"/>
      <line x1="132" y1="100" x2="108" y2="54" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="100" x2="192" y2="54" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="142" y1="138" x2="140" y2="168" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="158" y1="138" x2="160" y2="168" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="94" y1="126" x2="94" y2="74" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Descompressão axial natural • Leve o peito em direção à barra</text>`,

    pullup_graviton: `${hdr("Barra Fixa no Graviton (Assistida)")}${badge("APARELHO: Máquina Graviton (Joelhos)", "#065f46")}${floor}
      <line x1="78" y1="52" x2="222" y2="52" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>
      <rect x="116" y="148" width="68" height="11" rx="4" fill="#f59e0b" stroke="#fff" stroke-width="1"/>
      <circle cx="150" cy="80" r="11" fill="#cbd5e1"/>
      <rect x="132" y="94" width="36" height="40" rx="10" fill="#3b82f6"/>
      <line x1="132" y1="100" x2="112" y2="54" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="100" x2="188" y2="54" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="142" y1="134" x2="142" y2="148" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="158" y1="134" x2="158" y2="148" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="94" y1="134" x2="94" y2="78" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Joelhos apoiados na plataforma contrapeso • Subida controlada</text>`,

    // === TRÍCEPS ===
    triceps_skull_db: `${hdr("Tríceps Testa c/ Halteres (Neutro)")}${badge("APARELHO: Banco Reto + Halteres", "#7f1d1d")}${floor}
      <rect x="66" y="134" width="144" height="11" rx="4" fill="#64748b"/>
      <line x1="88" y1="145" x2="88" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="188" y1="145" x2="188" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="88" cy="120" r="11" fill="#cbd5e1"/>
      <line x1="102" y1="122" x2="176" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="114" y1="118" x2="106" y2="76" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="106" y1="76" x2="132" y2="54" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <rect x="122" y="46" width="24" height="10" rx="3" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M76,86 Q88,54 118,50" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Pegada neutra protege os cotovelos • Desça ao lado das orelhas</text>`,

    triceps_skull_w: `${hdr("Tríceps Testa c/ Barra W")}${badge("APARELHO: Banco Reto + Barra W", "#9a3412")}${floor}
      <rect x="66" y="134" width="144" height="11" rx="4" fill="#64748b"/>
      <line x1="88" y1="145" x2="88" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="188" y1="145" x2="188" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="88" cy="120" r="11" fill="#cbd5e1"/>
      <line x1="102" y1="122" x2="176" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="114" y1="118" x2="106" y2="76" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="106" y1="76" x2="132" y2="54" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <circle cx="136" cy="52" r="13" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <path d="M76,86 Q88,54 118,50" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Barra W alivia punhos • Leve a barra atrás da linha da testa</text>`,

    triceps_cable_overhead: `${hdr("Tríceps Testa na Polia")}${badge("APARELHO: Polia Média/Alta + Corda", "#065f46")}${floor}
      <rect x="44" y="48" width="16" height="126" rx="4" fill="#334155" stroke="#64748b"/>
      <circle cx="52" cy="76" r="7" fill="#f59e0b"/>
      <line x1="58" y1="76" x2="184" y2="72" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>
      <circle cx="138" cy="64" r="11" fill="#cbd5e1"/>
      <line x1="138" y1="78" x2="132" y2="126" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="132" y1="126" x2="126" y2="172" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="142" y1="84" x2="184" y2="72" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="186" cy="72" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="160" y1="100" x2="212" y2="84" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">De costas para a polia • Tensão contínua na cabeça longa</text>`,

    triceps_cable_rope: `${hdr("Tríceps Corda na Polia Alta")}${badge("APARELHO: Polia Alta + Corda", "#065f46")}${floor}
      <rect x="216" y="44" width="16" height="130" rx="4" fill="#334155" stroke="#64748b"/>
      <circle cx="224" cy="54" r="7" fill="#f59e0b"/>
      <line x1="218" y1="56" x2="176" y2="116" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>
      <circle cx="122" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="122" y1="72" x2="122" y2="124" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="122" y1="124" x2="122" y2="172" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="126" y1="80" x2="134" y2="110" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="134" y1="110" x2="176" y2="120" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <circle cx="178" cy="120" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M188,88 Q204,112 186,142" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Abra as pontas da corda no final para máxima contração</text>`,

    triceps_cable_vbar: `${hdr("Tríceps Barra V na Polia Alta")}${badge("APARELHO: Polia Alta + Barra V", "#1e3a8a")}${floor}
      <rect x="216" y="44" width="16" height="130" rx="4" fill="#334155" stroke="#64748b"/>
      <circle cx="224" cy="54" r="7" fill="#f59e0b"/>
      <line x1="218" y1="56" x2="176" y2="116" stroke="#e2e8f0" stroke-width="3"/>
      <polyline points="166,120 176,112 186,120" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="122" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="122" y1="72" x2="122" y2="124" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="122" y1="124" x2="122" y2="172" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="126" y1="80" x2="134" y2="110" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="134" y1="110" x2="176" y2="116" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <path d="M188,88 Q204,112 186,142" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Barra V permite maior carga estável • Cotovelos travados</text>`,

    // === BÍCEPS ===
    biceps_seated_db: `${hdr("Rosca Sentado c/ Halteres")}${badge("APARELHO: Banco 75°–85° + Halteres", "#7f1d1d")}${floor}
      <line x1="108" y1="140" x2="100" y2="76" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <rect x="104" y="136" width="54" height="10" rx="4" fill="#64748b"/>
      <line x1="130" y1="146" x2="130" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="120" cy="68" r="11" fill="#cbd5e1"/>
      <line x1="118" y1="82" x2="120" y2="132" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="124" y1="88" x2="132" y2="120" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="132" y1="120" x2="174" y2="96" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <rect x="166" y="88" width="24" height="10" rx="3" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M174,136 Q192,118 184,104" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Costas apoiadas no banco • Gire a palma para cima (supinação)</text>`,

    biceps_incline_db: `${hdr("Rosca Inclinada c/ Halteres")}${badge("APARELHO: Banco 45°–60° + Halteres", "#7f1d1d")}${floor}
      <line x1="94" y1="146" x2="134" y2="86" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <rect x="128" y="142" width="52" height="10" rx="4" fill="#64748b"/>
      <circle cx="142" cy="74" r="11" fill="#cbd5e1"/>
      <line x1="134" y1="86" x2="106" y2="136" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="132" y1="92" x2="122" y2="128" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="122" y1="128" x2="162" y2="112" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <circle cx="166" cy="110" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M156,144 Q174,130 168,118" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Braços atrás do tronco pré-alongam a cabeça longa do bíceps</text>`,

    biceps_hammer_db: `${hdr("Rosca Martelo (Pegada Neutra)")}${badge("APARELHO: Banco + Halteres (Neutro)", "#1e3a8a")}${floor}
      <circle cx="134" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="134" y1="72" x2="134" y2="124" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="134" y1="124" x2="134" y2="172" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="136" y1="80" x2="138" y2="118" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="138" y1="118" x2="180" y2="96" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <rect x="176" y="82" width="11" height="26" rx="3" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <path d="M182,138 Q198,120 192,106" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Polegar apontando para cima • Foco em Braquial e Antebraço</text>`,

    biceps_curl_cable: `${hdr("Rosca Direta na Polia Baixa")}${badge("APARELHO: Polia Baixa + Barra Reta/W", "#065f46")}${floor}
      <rect x="218" y="46" width="16" height="128" rx="4" fill="#334155" stroke="#64748b"/>
      <circle cx="226" cy="160" r="7" fill="#f59e0b"/>
      <line x1="220" y1="160" x2="176" y2="98" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>
      <circle cx="118" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="118" y1="72" x2="118" y2="124" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="118" y1="124" x2="118" y2="172" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="120" y1="80" x2="124" y2="116" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="124" y1="116" x2="174" y2="98" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <circle cx="176" cy="98" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M174,138 Q192,120 186,106" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Tensão contínua na polia baixa • Costas estáveis sem impulso</text>`,

    biceps_standing_w: `${hdr("Rosca Direta em Pé c/ Barra W")}${badge("APARELHO: Barra W (Em Pé)", "#9a3412")}${floor}
      <circle cx="134" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="134" y1="72" x2="134" y2="124" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="134" y1="124" x2="134" y2="172" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="136" y1="80" x2="138" y2="118" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="138" y1="118" x2="180" y2="96" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <circle cx="184" cy="94" r="13" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <path d="M182,140 Q200,122 194,108" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Pegada anatômica na Barra W • Abdômen travado</text>`,

    biceps_scott_machine: `${hdr("Rosca Scott na Máquina")}${badge("APARELHO: Máquina Scott Guiada", "#065f46")}${floor}
      <rect x="82" y="138" width="44" height="10" rx="4" fill="#64748b"/>
      <line x1="104" y1="148" x2="104" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="144" y1="90" x2="180" y2="132" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="162" y1="118" x2="162" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="118" cy="70" r="11" fill="#cbd5e1"/>
      <line x1="116" y1="84" x2="106" y2="134" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="124" y1="88" x2="164" y2="122" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="164" y1="122" x2="196" y2="88" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
      <circle cx="198" cy="86" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <path d="M210,124 Q216,104 206,94" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Braços travados na almofada • Evite hiperestender embaixo</text>`,

    biceps_scott_bar: `${hdr("Rosca Scott Livre c/ Barra W")}${badge("APARELHO: Banco Scott + Barra W", "#9a3412")}${floor}
      <rect x="82" y="138" width="44" height="10" rx="4" fill="#64748b"/>
      <line x1="104" y1="148" x2="104" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="144" y1="90" x2="180" y2="132" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="162" y1="118" x2="162" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="118" cy="70" r="11" fill="#cbd5e1"/>
      <line x1="116" y1="84" x2="106" y2="134" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="124" y1="88" x2="164" y2="122" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="164" y1="122" x2="196" y2="88" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
      <circle cx="198" cy="86" r="13" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <path d="M214,124 Q220,104 210,94" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Barra W no banco Scott • Controle total na fase excêntrica</text>`,

    // === AGACHAMENTOS & UNILATERAL ===
    squat_hack_machine: `${hdr("Agachamento Hack Machine")}${badge("APARELHO: Hack 45° (Costas Apoiadas)", "#065f46")}${floor}
      <line x1="88" y1="172" x2="144" y2="48" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="136" cy="68" r="11" fill="#cbd5e1"/>
      <line x1="132" y1="82" x2="112" y2="128" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="112" y1="128" x2="164" y2="136" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="164" y1="136" x2="152" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="192" y1="136" x2="206" y2="76" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Costas coladas no carrinho • Máxima proteção lombar</text>`,

    squat_pendulum: `${hdr("Agachamento Pêndulo (Pendulum)")}${badge("APARELHO: Máquina Pendulum Squat", "#065f46")}${floor}
      <path d="M84,172 Q84,84 148,54" fill="none" stroke="#f59e0b" stroke-width="5" stroke-dasharray="5 3"/>
      <circle cx="144" cy="68" r="11" fill="#cbd5e1"/>
      <line x1="140" y1="82" x2="120" y2="128" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="120" y1="128" x2="172" y2="136" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="172" y1="136" x2="160" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <path d="M196,136 Q208,104 202,74" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Arco pendular alivia a lombar e aprofunda a flexão de joelho</text>`,

    squat_belt: `${hdr("Belt Squat (Cinto no Quadril)")}${badge("APARELHO: Cinto no Quadril (Zero Carga Axial)", "#065f46")}${floor}
      <circle cx="146" cy="62" r="11" fill="#cbd5e1"/>
      <line x1="142" y1="76" x2="124" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <rect x="112" y="114" width="26" height="11" rx="4" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <line x1="125" y1="125" x2="125" y2="168" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 2"/>
      <line x1="124" y1="122" x2="172" y2="130" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="172" y1="130" x2="160" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="198" y1="134" x2="198" y2="74" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Carga presa ao quadril • 0% de compressão na coluna lombar</text>`,

    squat_barbell_free: `${hdr("Agachamento Livre c/ Barra")}${badge("APARELHO: Rack + Barra nas Costas", "#9a3412")}${floor}
      <circle cx="144" cy="62" r="11" fill="#cbd5e1"/>
      <circle cx="136" cy="74" r="12" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
      <line x1="138" y1="78" x2="114" y2="126" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="114" y1="126" x2="166" y2="132" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="166" y1="132" x2="148" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="196" y1="128" x2="196" y2="68" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Bracing abdominal firme • Joelhos alinhados à ponta dos pés</text>`,

    squat_bulgarian_support: `${hdr("Búlgaro c/ Mão Apoiada")}${badge("APARELHO: Banco + 1 Halter + Apoio", "#065f46")}${floor}
      <line x1="226" y1="50" x2="226" y2="174" stroke="#64748b" stroke-width="6"/>
      <rect x="58" y="132" width="54" height="10" rx="4" fill="#64748b"/>
      <circle cx="160" cy="60" r="11" fill="#cbd5e1"/>
      <line x1="158" y1="74" x2="148" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="156" y1="84" x2="222" y2="96" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <line x1="148" y1="120" x2="194" y2="130" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="194" y1="130" x2="194" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="148" y1="120" x2="96" y2="132" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Mão apoiada no rack dá equilíbrio • Foco total na perna da frente</text>`,

    squat_bulgarian_db: `${hdr("Agachamento Búlgaro c/ Halteres")}${badge("APARELHO: Banco + 2 Halteres", "#7f1d1d")}${floor}
      <rect x="64" y="132" width="54" height="10" rx="4" fill="#64748b"/>
      <line x1="90" y1="142" x2="90" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="164" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="162" y1="72" x2="152" y2="118" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="158" y1="84" x2="162" y2="134" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <rect x="150" y="132" width="24" height="10" rx="3" fill="#f59e0b" stroke="#fff" stroke-width="1"/>
      <line x1="152" y1="118" x2="198" y2="128" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="198" y1="128" x2="198" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="152" y1="118" x2="96" y2="132" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="226" y1="128" x2="226" y2="72" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Halteres ao lado do corpo • Tronco levemente inclinado à frente</text>`,

    squat_bulgarian_smith: `${hdr("Agachamento Búlgaro no Smith")}${badge("APARELHO: Máquina Smith + Banco", "#9a3412")}${floor}
      <line x1="158" y1="42" x2="158" y2="174" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 3"/>
      <rect x="64" y="132" width="54" height="10" rx="4" fill="#64748b"/>
      <circle cx="164" cy="58" r="11" fill="#cbd5e1"/>
      <circle cx="158" cy="70" r="12" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <line x1="160" y1="74" x2="152" y2="118" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="152" y1="118" x2="198" y2="128" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="198" y1="128" x2="198" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="152" y1="118" x2="96" y2="132" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Barra guiada no Smith • Estabilidade máxima para carga unilateral</text>`,

    // === POSTERIORES / GLÚTEOS ===
    hip_thrust_machine: `${hdr("Elevação Pélvica na Máquina")}${badge("APARELHO: Máquina Hip Thrust (Cinto)", "#065f46")}${floor}
      <rect x="62" y="114" width="46" height="60" rx="6" fill="#475569" stroke="#64748b" stroke-width="2"/>
      <circle cx="96" cy="96" r="11" fill="#cbd5e1"/>
      <line x1="106" y1="110" x2="162" y2="110" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <rect x="148" y="96" width="24" height="18" rx="5" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <line x1="162" y1="110" x2="212" y2="112" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="212" y1="112" x2="212" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="162" y1="162" x2="162" y2="124" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Cinto/almofada na máquina • Queixo no peito • 1s no topo</text>`,

    hip_thrust_bar: `${hdr("Elevação Pélvica c/ Barra Livre")}${badge("APARELHO: Banco + Barra + Protetor", "#7f1d1d")}${floor}
      <rect x="62" y="114" width="46" height="60" rx="6" fill="#475569" stroke="#64748b" stroke-width="2"/>
      <circle cx="96" cy="96" r="11" fill="#cbd5e1"/>
      <line x1="106" y1="110" x2="162" y2="110" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <circle cx="158" cy="100" r="14" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <line x1="162" y1="110" x2="212" y2="112" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="212" y1="112" x2="212" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="162" y1="162" x2="162" y2="124" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Barra livre apoiada no quadril • Empurre pelos calcanhares</text>`,

    hip_thrust_smith: `${hdr("Elevação Pélvica no Smith")}${badge("APARELHO: Máquina Smith + Banco", "#9a3412")}${floor}
      <line x1="158" y1="44" x2="158" y2="174" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 3"/>
      <rect x="62" y="114" width="46" height="60" rx="6" fill="#475569" stroke="#64748b" stroke-width="2"/>
      <circle cx="96" cy="96" r="11" fill="#cbd5e1"/>
      <line x1="106" y1="110" x2="162" y2="110" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <circle cx="158" cy="100" r="13" fill="#ef4444" stroke="#fff" stroke-width="2"/>
      <line x1="162" y1="110" x2="212" y2="112" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="212" y1="112" x2="212" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Trajetória vertical no Smith • Retroversão pélvica no topo</text>`,

    rdl_bar: `${hdr("Terra Romeno (RDL) c/ Barra")}${badge("APARELHO: Barra Livre", "#9a3412")}${floor}
      <circle cx="192" cy="76" r="11" fill="#cbd5e1"/>
      <line x1="180" y1="82" x2="112" y2="106" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="112" y1="106" x2="136" y2="142" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="136" y1="142" x2="136" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="168" y1="88" x2="160" y2="142" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
      <circle cx="160" cy="146" r="13" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
      <line x1="100" y1="106" x2="66" y2="106" stroke="#38bdf8" stroke-width="3" marker-end="url(#eqArrowB)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Barra deslizando rente às coxas • Quadril para trás</text>`,

    rdl_db: `${hdr("RDL com Halteres (Dobradiça de Quadril)")}${badge("APARELHO: Par de Halteres", "#7f1d1d")}${floor}
      <!-- Posição inicial em pé (tracejado) -->
      <g opacity="0.30" stroke-dasharray="3 3">
        <circle cx="152" cy="64" r="9" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <line x1="152" y1="74" x2="152" y2="118" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
        <line x1="152" y1="118" x2="152" y2="171" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
      </g>
      <!-- Execução: quadril para trás + coluna 100% neutra -->
      <line x1="100" y1="114" x2="164" y2="86" stroke="#38bdf8" stroke-width="11" stroke-linecap="round"/>
      <line x1="100" y1="105" x2="162" y2="78" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3 2"/>
      <circle cx="176" cy="80" r="10" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="100" y1="114" x2="122" y2="144" stroke="#f43f5e" stroke-width="10" stroke-linecap="round"/>
      <line x1="122" y1="144" x2="122" y2="171" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="152" y1="92" x2="144" y2="146" stroke="#f8fafc" stroke-width="6.5" stroke-linecap="round"/>
      <rect x="130" y="143" width="28" height="12" rx="4" fill="#f43f5e" stroke="#fff" stroke-width="1.5"/>
      ${jt(152,92)}${jt(100,114)}${jt(122,144)}
      <!-- Setas de trajetória clara -->
      <line x1="90" y1="114" x2="54" y2="114" stroke="#00d084" stroke-width="3" marker-end="url(#eqArrow)"/>
      <line x1="168" y1="149" x2="168" y2="124" stroke="#00d084" stroke-width="2.5" marker-end="url(#eqArrow)"/>
      ${tag(18, 96, "Quadril p/ trás", "#00d084")}
      ${tag(172, 54, "Coluna neutra", "#38bdf8")}
      ${tag(176, 140, "Halter rente", "#f43f5e")}
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Empurre o quadril p/ trás • Joelho semiflexionado • Halteres rentes</text>`,

    // === LEG PRESS ===
    leg_press_45: `${hdr("Leg Press 45° (Hammer / Cybex)")}${badge("APARELHO: Leg Press 45°", "#0f766e")}${floor}
      <!-- Estrutura do trilho 45° -->
      <line x1="118" y1="164" x2="238" y2="66" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <line x1="212" y1="62" x2="246" y2="104" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <circle cx="242" cy="64" r="14" fill="#334155" stroke="#f43f5e" stroke-width="2.5"/>
      <!-- Encosto lombar apoiado -->
      <line x1="68" y1="122" x2="112" y2="164" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
      <!-- Atleta -->
      <circle cx="72" cy="108" r="9.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="80" y1="116" x2="116" y2="150" stroke="#38bdf8" stroke-width="11" stroke-linecap="round"/>
      <line x1="116" y1="150" x2="156" y2="116" stroke="#f43f5e" stroke-width="10" stroke-linecap="round"/>
      <line x1="156" y1="116" x2="206" y2="86" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      ${jt(116,150)}${jt(156,116)}
      <!-- Seta de empuxo 45° -->
      <line x1="164" y1="90" x2="204" y2="58" stroke="#00d084" stroke-width="3" marker-end="url(#eqArrow)"/>
      ${tag(14, 134, "Lombar colada", "#38bdf8")}
      ${tag(110, 62, "Empurre 45°", "#00d084")}
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Não descolar o quadril do banco • Não travar joelhos no topo</text>`,

    leg_press_45_uni: `${hdr("Leg Press 45° Unilateral")}${badge("APARELHO: Leg 45° (1 Perna por Vez)", "#065f46")}${floor}
      <line x1="68" y1="124" x2="118" y2="162" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="178" y1="54" x2="226" y2="96" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <circle cx="72" cy="106" r="11" fill="#cbd5e1"/>
      <line x1="82" y1="116" x2="122" y2="146" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="122" y1="146" x2="152" y2="108" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="152" y1="108" x2="196" y2="74" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <text x="206" y="128" fill="#fde68a" font-size="11" font-weight="900">1× PERNA</text>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Pé centralizado • Corrige assimetrias sem carregar a lombar</text>`,

    leg_press_horiz: `${hdr("Leg Press Horizontal")}${badge("APARELHO: Leg Press Horizontal", "#1e3a8a")}${floor}
      <rect x="70" y="64" width="10" height="72" rx="4" fill="#64748b"/>
      <rect x="74" y="130" width="60" height="10" rx="4" fill="#64748b"/>
      <rect x="218" y="84" width="12" height="72" rx="4" fill="#64748b"/>
      <circle cx="94" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="92" y1="72" x2="92" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="96" y1="122" x2="154" y2="106" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="154" y1="106" x2="214" y2="116" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="148" y1="84" x2="208" y2="84" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Empurrão horizontal suave • Conforto total para a coluna</text>`,

    leg_press_horiz_uni: `${hdr("Leg Press Horizontal Unilateral")}${badge("APARELHO: Leg Horizontal (1 Perna)", "#1e3a8a")}${floor}
      <rect x="70" y="64" width="10" height="72" rx="4" fill="#64748b"/>
      <rect x="74" y="130" width="60" height="10" rx="4" fill="#64748b"/>
      <rect x="218" y="84" width="12" height="72" rx="4" fill="#64748b"/>
      <circle cx="94" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="92" y1="72" x2="92" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="96" y1="122" x2="154" y2="106" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="154" y1="106" x2="214" y2="116" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <text x="164" y="156" fill="#fde68a" font-size="11" font-weight="900">UNILATERAL</text>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Uma perna por vez • Controle a descida mantendo o joelho reto</text>`,

    leg_press_articulado: `${hdr("Leg Press Articulado / Iso-Lateral")}${badge("APARELHO: Leg Articulado (Anilhas)", "#065f46")}${floor}
      <rect x="70" y="66" width="10" height="70" rx="4" fill="#64748b"/>
      <rect x="74" y="130" width="60" height="10" rx="4" fill="#64748b"/>
      <line x1="214" y1="54" x2="214" y2="148" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
      <circle cx="94" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="92" y1="72" x2="92" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="96" y1="122" x2="154" y2="108" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="154" y1="108" x2="208" y2="116" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="148" y1="84" x2="206" y2="84" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Pedais articulados independentes • Equilibra força direita/esquerda</text>`,

    // === EXTENSORA & FLEXORAS ===
    leg_ext_bilat: `${hdr("Cadeira Extensora Bilateral")}${badge("APARELHO: Cadeira Extensora (2 Pernas)", "#1e3a8a")}${floor}
      <rect x="78" y="64" width="10" height="72" rx="4" fill="#64748b"/>
      <rect x="82" y="128" width="76" height="10" rx="4" fill="#64748b"/>
      <line x1="116" y1="138" x2="116" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="102" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="100" y1="72" x2="100" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="100" y1="120" x2="156" y2="120" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="156" y1="120" x2="212" y2="112" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <circle cx="206" cy="108" r="8" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <path d="M168,162 Q208,152 216,124" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Alinhe o eixo da máquina ao joelho • Segure 1s no topo</text>`,

    leg_ext_iso: `${hdr("Cadeira Extensora (Isometria 60°)")}${badge("PROTOCOLO: Analgesia Tendão Patelar", "#9a3412")}${floor}
      <rect x="78" y="64" width="10" height="72" rx="4" fill="#64748b"/>
      <rect x="82" y="128" width="76" height="10" rx="4" fill="#64748b"/>
      <circle cx="102" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="100" y1="72" x2="100" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="100" y1="120" x2="156" y2="120" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="156" y1="120" x2="196" y2="154" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <circle cx="192" cy="150" r="8" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <text x="206" y="128" fill="#fde68a" font-size="11" font-weight="900">⏱️ 30s @ 60°</text>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Segure parado a 60° por 30s antes das séries dinâmicas</text>`,

    leg_ext_uni: `${hdr("Cadeira Extensora Unilateral")}${badge("APARELHO: Extensora (1 Perna por Vez)", "#065f46")}${floor}
      <rect x="78" y="64" width="10" height="72" rx="4" fill="#64748b"/>
      <rect x="82" y="128" width="76" height="10" rx="4" fill="#64748b"/>
      <circle cx="102" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="100" y1="72" x2="100" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="100" y1="120" x2="156" y2="120" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="156" y1="120" x2="212" y2="112" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <circle cx="206" cy="108" r="8" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <text x="200" y="156" fill="#6ee7b7" font-size="11" font-weight="900">1× PERNA</text>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Equilibra força entre a perna de chute e a de apoio</text>`,

    leg_curl_lying: `${hdr("Mesa Flexora Deitado")}${badge("APARELHO: Mesa Flexora (De Bruços)", "#7f1d1d")}${floor}
      <rect x="64" y="122" width="132" height="11" rx="4" fill="#64748b"/>
      <line x1="88" y1="133" x2="88" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="176" y1="133" x2="176" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="78" cy="108" r="11" fill="#cbd5e1"/>
      <line x1="92" y1="112" x2="148" y2="112" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="148" y1="112" x2="196" y2="112" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <line x1="196" y1="112" x2="172" y2="68" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <circle cx="176" cy="72" r="8" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <path d="M232,108 Q226,72 190,66" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Quadril colado no banco • Não levante a pelve ao puxar</text>`,

    leg_curl_standing: `${hdr("Flexora Vertical em Pé (Unilateral)")}${badge("APARELHO: Flexora em Pé (1 Perna)", "#065f46")}${floor}
      <rect x="164" y="76" width="12" height="58" rx="4" fill="#64748b"/>
      <circle cx="144" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="144" y1="72" x2="144" y2="122" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="144" y1="122" x2="144" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="144" y1="122" x2="102" y2="122" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <circle cx="106" cy="126" r="8" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <path d="M126,162 Q94,154 96,132" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Coxa apoiada à frente • Flexione o joelho sem inclinar a lombar</text>`,

    leg_curl_seated: `${hdr("Cadeira Flexora Sentado")}${badge("APARELHO: Cadeira Flexora (Bilateral)", "#1e3a8a")}${floor}
      <rect x="78" y="64" width="10" height="72" rx="4" fill="#64748b"/>
      <rect x="82" y="128" width="76" height="10" rx="4" fill="#64748b"/>
      <circle cx="102" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="100" y1="72" x2="100" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="100" y1="120" x2="156" y2="120" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <rect x="134" y="106" width="24" height="8" rx="4" fill="#f59e0b"/>
      <line x1="156" y1="120" x2="150" y2="168" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <circle cx="144" cy="164" r="7" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>
      <path d="M210,126 Q204,162 166,166" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Trave o rolo sobre as coxas • Puxe o calcanhar para baixo</text>`,

    leg_curl_seated_uni: `${hdr("Cadeira Flexora Sentado Unilateral")}${badge("APARELHO: Cadeira Flexora (1 Perna)", "#065f46")}${floor}
      <rect x="78" y="64" width="10" height="72" rx="4" fill="#64748b"/>
      <rect x="82" y="128" width="76" height="10" rx="4" fill="#64748b"/>
      <circle cx="102" cy="58" r="11" fill="#cbd5e1"/>
      <line x1="100" y1="72" x2="100" y2="120" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="100" y1="120" x2="156" y2="120" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
      <rect x="134" y="106" width="24" height="8" rx="4" fill="#f59e0b"/>
      <line x1="156" y1="120" x2="150" y2="168" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <text x="196" y="142" fill="#6ee7b7" font-size="11" font-weight="900">1× PERNA</text>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Blindagem unilateral dos isquiotibiais contra estiramentos</text>`,

    // === ADUTORES / ABDUTORES / COPENHAGEN ===
    adductor_machine: `${hdr("Cadeira Adutora (Fechando)")}${badge("APARELHO: Cadeira Adutora (Virilha)", "#7f1d1d")}
      <rect x="108" y="54" width="84" height="26" rx="9" fill="#3b82f6"/>
      <line x1="126" y1="80" x2="88" y2="154" stroke="#f8fafc" stroke-width="11" stroke-linecap="round"/>
      <line x1="174" y1="80" x2="212" y2="154" stroke="#f8fafc" stroke-width="11" stroke-linecap="round"/>
      <rect x="96" y="108" width="12" height="26" rx="4" fill="#f59e0b"/>
      <rect x="192" y="108" width="12" height="26" rx="4" fill="#f59e0b"/>
      <line x1="88" y1="120" x2="134" y2="120" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <line x1="212" y1="120" x2="166" y2="120" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Feche as pernas controlando a abertura • Proteção da virilha</text>`,

    abductor_machine: `${hdr("Cadeira Abdutora (Abrindo)")}${badge("APARELHO: Cadeira Abdutora (Glúteo Médio)", "#1e3a8a")}
      <rect x="108" y="54" width="84" height="26" rx="9" fill="#3b82f6"/>
      <line x1="130" y1="80" x2="112" y2="154" stroke="#f8fafc" stroke-width="11" stroke-linecap="round"/>
      <line x1="170" y1="80" x2="188" y2="154" stroke="#f8fafc" stroke-width="11" stroke-linecap="round"/>
      <rect x="98" y="108" width="12" height="26" rx="4" fill="#f59e0b"/>
      <rect x="190" y="108" width="12" height="26" rx="4" fill="#f59e0b"/>
      <line x1="126" y1="120" x2="72" y2="120" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <line x1="174" y1="120" x2="228" y2="120" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Empurre as almofadas para fora • Estabiliza o joelho no society</text>`,

    copenhagen_plank: `${hdr("Copenhagen Plank (Joelho no Banco)")}${badge("APARELHO: Banco + Peso Corporal", "#065f46")}${floor}
      <rect x="168" y="124" width="74" height="10" rx="4" fill="#64748b"/>
      <line x1="184" y1="134" x2="184" y2="174" stroke="#475569" stroke-width="6"/>
      <line x1="226" y1="134" x2="226" y2="174" stroke="#475569" stroke-width="6"/>
      <circle cx="68" cy="112" r="10" fill="#cbd5e1"/>
      <line x1="78" y1="116" x2="148" y2="118" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="88" y1="122" x2="88" y2="170" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="148" y1="118" x2="212" y2="120" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="148" y1="126" x2="186" y2="156" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="148" y1="162" x2="148" y2="132" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Joelho de cima no banco • Quadril alto alinhado com o ombro</text>`,

    // === PANTURRILHAS ===
    calf_leg45: `${hdr("Panturrilha no Leg Press 45°")}${badge("APARELHO: Leg Press 45° (Ponta dos Pés)", "#065f46")}${floor}
      <line x1="176" y1="54" x2="226" y2="98" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
      <line x1="86" y1="144" x2="186" y2="96" stroke="#f8fafc" stroke-width="11" stroke-linecap="round"/>
      <path d="M108,144 Q138,154 166,120 Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <line x1="158" y1="68" x2="202" y2="50" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Ponta dos pés na borda inferior • Sem carga na coluna</text>`,

    calf_leg_horiz: `${hdr("Panturrilha no Leg Horizontal")}${badge("APARELHO: Leg Horizontal (Ponta dos Pés)", "#1e3a8a")}${floor}
      <rect x="218" y="76" width="12" height="82" rx="4" fill="#64748b"/>
      <line x1="90" y1="122" x2="206" y2="122" stroke="#f8fafc" stroke-width="11" stroke-linecap="round"/>
      <path d="M126,128 Q156,144 186,128 Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <line x1="156" y1="96" x2="210" y2="96" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Empurre pela ponta dos pés • Pausa de 2s no alongamento</text>`,

    calf_seated: `${hdr("Panturrilha Sentado na Máquina")}${badge("APARELHO: Máquina Panturrilha Sentado", "#065f46")}${floor}
      <rect x="78" y="124" width="60" height="10" rx="4" fill="#64748b"/>
      <line x1="108" y1="134" x2="108" y2="174" stroke="#475569" stroke-width="6"/>
      <rect x="164" y="150" width="44" height="24" rx="4" fill="#64748b"/>
      <circle cx="104" cy="60" r="11" fill="#cbd5e1"/>
      <line x1="104" y1="74" x2="104" y2="118" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="106" y1="118" x2="168" y2="118" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
      <rect x="148" y="102" width="26" height="11" rx="4" fill="#f59e0b"/>
      <line x1="168" y1="118" x2="168" y2="148" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="216" y1="154" x2="216" y2="104" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Joelho a 90° isola o Sóleo • Protege o tendão de Aquiles</text>`,

    calf_standing_maq: `${hdr("Panturrilha em Pé na Máquina")}${badge("APARELHO: Máquina Panturrilha em Pé", "#7f1d1d")}${floor}
      <rect x="134" y="146" width="56" height="28" rx="4" fill="#64748b"/>
      <line x1="146" y1="54" x2="146" y2="128" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
      <path d="M138,68 Q116,96 138,122 Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <polygon points="146,126 178,146 124,140" fill="#94a3b8" stroke="#fff" stroke-width="1.5"/>
      <line x1="206" y1="136" x2="206" y2="74" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Apoio nos ombros • Pausa de 2s embaixo sem quicar</text>`,

    calf_standing_smith: `${hdr("Panturrilha em Pé no Smith")}${badge("APARELHO: Smith + Step no Chão", "#9a3412")}${floor}
      <line x1="146" y1="46" x2="146" y2="174" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 3"/>
      <rect x="134" y="148" width="56" height="26" rx="4" fill="#64748b"/>
      <line x1="146" y1="62" x2="146" y2="130" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
      <path d="M138,76 Q116,100 138,124 Z" fill="#ef4444" stroke="#fff" stroke-width="1"/>
      <polygon points="146,128 178,148 124,142" fill="#94a3b8" stroke="#fff" stroke-width="1.5"/>
      <line x1="206" y1="136" x2="206" y2="74" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Ponta dos pés no step sob o Smith • Amplitude máxima</text>`,

    // === CORE ===
    core_birddog: `${hdr("Bird-Dog (Perdigueiro McGill)")}${badge("POSIÇÃO: 4 Apoios no Tapete", "#065f46")}${floor}
      <circle cx="192" cy="108" r="10" fill="#cbd5e1"/>
      <line x1="180" y1="114" x2="114" y2="116" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="176" y1="116" x2="176" y2="170" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="114" y1="116" x2="114" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="184" y1="110" x2="242" y2="106" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
      <line x1="112" y1="116" x2="52" y2="114" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Estenda braço + perna oposta • Segure 8–10s sem girar o quadril</text>`,

    core_sideplank: `${hdr("Prancha Lateral (McGill)")}${badge("POSIÇÃO: Lateral no Antebraço", "#065f46")}${floor}
      <circle cx="80" cy="102" r="10" fill="#cbd5e1"/>
      <line x1="92" y1="108" x2="174" y2="132" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="174" y1="132" x2="232" y2="168" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="98" y1="114" x2="98" y2="170" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="146" y1="164" x2="146" y2="132" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Quadril alto alinhado • Blindagem lateral da coluna lombar</text>`,

    core_deadbug: `${hdr("Dead Bug Controlado")}${badge("POSIÇÃO: Deitado de Costas no Tapete", "#1e3a8a")}${floor}
      <circle cx="76" cy="154" r="10" fill="#cbd5e1"/>
      <line x1="88" y1="160" x2="166" y2="160" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <line x1="106" y1="156" x2="106" y2="106" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="166" y1="158" x2="178" y2="112" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <line x1="166" y1="160" x2="236" y2="148" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Lombar colada no chão o tempo todo • Alterne braço e perna</text>`,

    core_abwheel: `${hdr("Roda Abdominal (Ab Wheel)")}${badge("APARELHO: Roda Abdominal", "#9a3412")}${floor}
      <circle cx="196" cy="94" r="11" fill="#cbd5e1"/>
      <line x1="184" y1="102" x2="96" y2="124" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="96" y1="124" x2="72" y2="170" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
      <line x1="176" y1="106" x2="212" y2="160" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <circle cx="216" cy="162" r="10" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
      <line x1="196" y1="140" x2="246" y2="140" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Glúteos contraídos • Não deixe a lombar afundar na extensão</text>`,

    core_plank: `${hdr("Prancha Ventral Isométrica")}${badge("POSIÇÃO: Antebraços no Tapete", "#1e3a8a")}${floor}
      <circle cx="204" cy="108" r="10" fill="#cbd5e1"/>
      <line x1="192" y1="114" x2="86" y2="132" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <line x1="184" y1="120" x2="188" y2="170" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/>
      <line x1="86" y1="132" x2="62" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <rect x="116" y="118" width="44" height="10" rx="4" fill="#ef4444"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Corpo em linha reta • Glúteo e abdômen firmes sem afundar quadril</text>`,

    core_pallof_stand: `${hdr("Pallof Press na Polia (Em Pé)")}${badge("APARELHO: Polia Média (Em Pé)", "#065f46")}${floor}
      <rect x="44" y="48" width="16" height="126" rx="4" fill="#334155" stroke="#64748b"/>
      <circle cx="52" cy="96" r="7" fill="#f59e0b"/>
      <line x1="58" y1="96" x2="166" y2="96" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>
      <circle cx="150" cy="58" r="11" fill="#cbd5e1"/>
      <rect x="134" y="72" width="32" height="50" rx="10" fill="#3b82f6"/>
      <line x1="142" y1="122" x2="136" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="158" y1="122" x2="164" y2="172" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <circle cx="166" cy="96" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="178" y1="96" x2="226" y2="96" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Base atlética em pé • Empurre à frente resistindo à rotação</text>`,

    core_pallof_kneel: `${hdr("Pallof Press Semi-Ajoelhado")}${badge("APARELHO: Polia Média (Semi-Ajoelhado)", "#065f46")}${floor}
      <rect x="44" y="48" width="16" height="126" rx="4" fill="#334155" stroke="#64748b"/>
      <circle cx="52" cy="112" r="7" fill="#f59e0b"/>
      <line x1="58" y1="112" x2="168" y2="112" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>
      <circle cx="150" cy="76" r="11" fill="#cbd5e1"/>
      <rect x="134" y="90" width="32" height="44" rx="10" fill="#3b82f6"/>
      <line x1="144" y1="134" x2="136" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="156" y1="134" x2="182" y2="170" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <circle cx="168" cy="112" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
      <line x1="180" y1="112" x2="228" y2="112" stroke="#10b981" stroke-width="3" marker-end="url(#eqArrow)"/>
      <text x="150" y="190" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Semi-ajoelhado trava o quadril • Zero rotação do tronco</text>`
  };

  const bodySvg = (S[type] || S.mob_psoas_lunge).replace(/y="190"([^>]*)font-size="9\.2"/g, 'y="192"$1font-size="8.6" font-weight="700" fill="#e2e8f0"');
  return `<svg viewBox="0 0 300 220" class="equip-illust-svg">${defs}${frame}${bodySvg}</svg>`;
}


export function getHowToSteps(ex, activeOpt, warmupItem) {
  const escHtml = (s) => String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  if (warmupItem) {
    return [
      `<b>Posição Inicial:</b> ${escHtml(warmupItem.phase)} — organize a postura e respire fundo antes de iniciar.`,
      `<b>Execução:</b> ${escHtml(warmupItem.desc)}`,
      `<b>Ritmo & Volume:</b> Complete <b>${escHtml(warmupItem.reps)}</b> em ritmo fluido, sem trancos e mantendo as articulações alinhadas.`
    ];
  }
  const obsText = activeOpt ? getVariationObs(activeOpt, ex) : (ex.obs || "Mantenha controle total na subida e descida.");
  const label = activeOpt ? activeOpt.label : ex.sheetName;
  return [
    `<b>Aparelho Escolhido:</b> Ajuste <b>${escHtml(label)}</b> (banco, polia ou carga) garantindo estabilidade antes da 1ª repetição.`,
    `<b>Como Fazer (Técnica):</b> ${escHtml(obsText)}`,
    `<b>Séries, Reps & Ritmo:</b> Faça <b>${escHtml(ex.reps)} reps</b> (RIR ${escHtml(ex.rir || "1-2")}), expirando na força (concêntrica) e controlando 2–3s no retorno (excêntrica).`
  ];
}