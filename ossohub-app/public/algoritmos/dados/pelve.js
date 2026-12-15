/* Dados clínicos dos algoritmos — região: pelve. Texto idêntico ao que estava em algoritmos.html. */
var ALGS = ALGS || {};
Object.assign(ALGS, {

// ═══════════════════════════════════════
// PELVE E ACETÁBULO
// ═══════════════════════════════════════
frat_pelve_idoso:{
  region:"pelve", num:"RWA Alg.50-1",
  title:"Fratura do Anel Pélvico — Idoso / Insuficiência",
  src:"Rockwood Adults 10ª ed. · Cap. 50",
  icon:"🦋", tags:["c","s"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Paciente idoso com dor posterior na pelve após trauma de baixa energia (queda)?",
      ctx:"Fraturas de insuficiência pélvica são subdiagnosticadas. TC pélvica > RX na detecção.",
      yes:"q2", no:"q5"},
    q2:{type:"q",text:"TC pélvica positiva para fratura do anel?",
      ctx:"RX pode ser normal em até 50% das fraturas de insuficiência. TC é padrão-ouro.",
      yes:"q3", no:"r1"},
    r1:{type:"r",cls:"conservative",title:"Suspeita Clínica Forte — RM Complementar",
      txt:"TC negativa mas dor posterior persistente: RM pélvica para edema ósseo (fractura oculta de insuficiência do sacro ou íleo).",
      details:[["RM","STIR coronal + axial para edema ósseo do sacro"],["Cintilografia","Alternativa: scintigrafia com Tc99m"],["Manejo","Imobilizar e analgesia enquanto aguarda imagem"]]},
    q3:{type:"q",text:"Fratura instável do anel pélvico (tipo B ou C de Tile/OTA) com comprometimento hemodinâmico?",
      ctx:"Instabilidade: ruptura do complexo sacroilíaco posterior. Hipotensão: hemorragia retroperitoneal.",
      yes:"r2", no:"q4"},
    r2:{type:"r",cls:"emergency",title:"Estabilização de Emergência — Cinta Pélvica + Angioembolização",
      txt:"Instabilidade hemodinâmica: cinta pélvica de emergência (ao nível do trocânter maior) + ressuscitação. Angioembolização se persistir. Fixação definitiva após estabilização.",
      details:[["Cinta","Ao nível do trocânter maior — NÃO na cintura"],["Cristalóides","Restricão hídrica; preferir hemoderivados 1:1:1"],["Angioembolização","Se TAP persistir após cinta + hemotransfusão"],["Fixação","Fixador externo ou MIPPO após estabilização"]]},
    q4:{type:"q",text:"Fratura de insuficiência estável com dor incapacitante à deambulação?",
      yes:"r3", no:"r4"},
    r3:{type:"r",cls:"conservative",title:"Analgesia + Mobilização Precoce com Assistência",
      txt:"Fratura estável de insuficiência: analgesia multimodal (evitar opioides fortes), fisioterapia com auxílio e carga progressiva conforme tolerado.",
      details:[["Analgesia","AINE + paracetamol + tramadol; opioides com cautela"],["Mobilização","Com andador a partir do 1º dia se tolerado"],["Bisfosfonatos","Iniciar após exclusão de osteomalacia"],["Vitamina D","Reposição obrigatória"],["Sacroplastia","Considerar em fraturas do sacro refratárias"]]},
    r4:{type:"r",cls:"conservative",title:"Alta Hospitalar Precoce com Suporte Ambulatorial",
      txt:"Fratura estável de baixo impacto funcional: alta com órtese pélvica leve, fisioterapia ambulatorial, follow-up em 2-3 semanas.",
      details:[["Órtese","Cinta elástica pélvica para conforto 4-6 semanas"],["RX","Controle ortostático em 3-4 semanas"],["DXA","Solicitar após alta para rastreio de osteoporose"]]},
    q5:{type:"q",text:"Paciente jovem com trauma de alta energia e instabilidade hemodinâmica?",
      yes:"r2", no:"r5"},
    r5:{type:"r",cls:"surgical-major",title:"RAFI Eletiva — Pelve Instável Sem Choque",
      txt:"Pelve instável (Tile B ou C) sem choque: fixação cirúrgica definitiva em 3-5 dias após estabilização clínica.",
      details:[["Anterior","Fixador externo ou placa de pubis"],["Posterior","Parafusos iliosacral percutâneo ou fixação de SI"],["Timing","3-5 dias pós-trauma (partes moles adequadas)"]]}}
},

frat_acetabulo:{
  region:"pelve", num:"RWA Alg.51-1",
  title:"Fratura do Acetábulo",
  src:"Rockwood Adults 10ª ed. · Cap. 51",
  icon:"🦋", tags:["c","s","sm"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Luxação do quadril associada à fratura?",
      ctx:"Luxação: emergência ortopédica. Reduzir antes de qualquer outra avaliação detalhada.",
      yes:"r1", no:"q2"},
    r1:{type:"r",cls:"emergency",title:"Redução da Luxação em < 6h — Urgência",
      txt:"Redução da luxação em < 6h para minimizar risco de necrose avascular da cabeça femoral. Sedação + manobra de Bigelow ou tração longitudinal.",
      details:[["Timing","< 6h — risco de NAV aumenta exponencialmente após 6h"],["Manobra","Tração longitudinal em flexão 90° + rotação interna leve"],["Pós-redução","TC obrigatória para avaliar congruência e fragmentos intra-articulares"],["Tração","Cutânea ou esquelética se aguardando cirurgia definitiva"]]},
    q2:{type:"q",text:"Paciente hemodinamicamente instável?",
      yes:"r2", no:"q3"},
    r2:{type:"r",cls:"emergency",title:"Estabilização Hemodinâmica Antes de Qualquer Cirurgia Eletiva",
      txt:"Instabilidade: priorizar ressuscitação. Embolização de artérias pélvicas se hemorragia retroperitoneal. Fixação do acetábulo apenas após estabilização.",
      details:[["Hemostasia","Embolização radiológica ou packing pré-peritoneal"],["Tração","Esquelética provisória (distal do fêmur)"],["Cirurgia definit.","Após 3-5 dias de estabilização"]]},
    q3:{type:"q",text:"TC mostra congruência concêntrica da cabeça femoral E fratura com desvio < 2 mm?",
      ctx:"Cabeça bem centrada na cavidade + desvio mínimo = potencial para conservador.",
      yes:"q4", no:"q5"},
    q4:{type:"q",text:"Paciente com baixa demanda funcional (idoso, comorbidades) OU fratura em parede posterior sem instabilidade?",
      yes:"r3", no:"q5"},
    r3:{type:"r",cls:"conservative",title:"Tração Esquelética Temporária + Vigilância",
      txt:"Fratura congruente em idoso ou baixa demanda: tração esquelética por 4-6 semanas + RX seriado. Considerar ATQ precoce em idosos se fratura cominutiva.",
      details:[["Tração","Pino distal femoral, 6 kg, por 4-6 semanas"],["RX","Semanal para monitorar congruência"],["ATQ precoce","Em idosos > 70 anos com fratura de parede posterior cominutiva"],["Descarga","Parcial após 6-8 semanas"]]},
    q5:{type:"q",text:"Fratura com desvio > 2 mm E cabeça femoral excêntrica (incongruente)?",
      yes:"r4", no:"r3"},
    r4:{type:"r",cls:"surgical-major",title:"RAFI do Acetábulo — Via Conforme Padrão",
      txt:"Fratura deslocada ou incongruente: fixação cirúrgica para restaurar congruência articular e estabilidade. Via determinada pelo padrão de Letournel.",
      details:[["Parede/coluna posterior","Via de Kocher-Langenbeck"],["Parede/coluna anterior","Via ilio-inguinal ou Stoppa"],["Fraturas associadas","Via extensile ou combinada"],["Timing","3-7 dias (partes moles e hemostasia adequadas)"],["Meta","< 1 mm de degrau articular"],["ATQ precoce","Em idosos > 70 anos com cominuição irreconstruível"]]}}
},});
