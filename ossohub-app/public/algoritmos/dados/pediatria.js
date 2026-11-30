/* Dados clínicos dos algoritmos — região: pediatria. Texto idêntico ao que estava em algoritmos.html. */
var ALGS = ALGS || {};
Object.assign(ALGS, {

// ═══════════════════════════════════════
// PEDIATRIA
// ═══════════════════════════════════════
supracondilar_ped:{
  region:"pediatria", num:"CB Vol.II",
  title:"Fratura Supracondilar do Úmero (Criança)",
  src:"Campbell's 15ª ed. · Vol. II + Rockwood Children 10ª ed.",
  icon:"👶", tags:["p","e","s"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Pulso radial ausente ou mão pálida/fria — suspeita de lesão vascular?",
      ctx:"Artéria braquial pode ser lesada ou em espasmo. Mão perfundida com déficit de pulso: urgência. Mão isquêmica: emergência.",
      yes:"q2", no:"q3"},
    q2:{type:"q",text:"Mão isquêmica (branca, fria) apesar de membro posicionado?",
      yes:"r1", no:"r2"},
    r1:{type:"r",cls:"emergency",title:"Mão isquêmica — Redução fechada urgente e reavaliação",
      txt:"Mão isquêmica (branca, fria): redução fechada urgente com fios de Kirschner e reavaliar a perfusão. Explorar a artéria braquial somente se a mão permanecer sem perfusão depois da redução e da fixação.",
      details:[["Primeiro passo","Redução fechada + fios K, sem demora"],["Reavaliação","Cor, calor e enchimento capilar logo após a fixação"],["Exploração","Só se a mão continuar avascular: via anterior e liberação do feixe no foco"],["Fasciotomia","Se houver síndrome compartimental"]]},
    r2:{type:"r",cls:"surgical",title:"Fratura Tipo III + Déficit de Pulso — Redução + Fios K Urgentes",
      txt:"Pulso ausente mas mão perfundida (mão rosada sem pulso): redução fechada + fios K. Pulso retorna em 60-70% após redução. Se não retornar após estabilização: exploração.",
      details:[["Redução","Fechada urgente com fluoroscopia"],["Fios K","2-3 fios divergentes laterais (configuração lateral)"],["Após redução","Verificar pulso e perfusão"],["Se sem pulso","Explorar artéria braquial após fios"]]},
    q3:{type:"q",text:"Classificação de Gartland: Tipo I (não deslocada)?",
      ctx:"Tipo I: linha anterior do úmero passa pelo capítulo. Sem desvio posterior.",
      yes:"r3", no:"q4"},
    r3:{type:"r",cls:"conservative",title:"Gartland I — Imobilização em Flexão",
      txt:"Fratura não deslocada: tala posterior com cotovelo em 90°+ e sling por 3-4 semanas. RX controle em 5-7 dias.",
      details:[["Tala","Posterior com cotovelo em 90-100° (verificar pulso)"],["Sling","3-4 semanas"],["RX","5-7 dias — detectar desvio secundário"],["Fisio","Mobilização ativa após remoção da tala"]]},
    q4:{type:"q",text:"Gartland II (desvio posterior com córtex posterior íntegro)?",
      ctx:"Tipo II: inclinação posterior mas córtex posterior em contato.",
      yes:"q5", no:"r4"},
    q5:{type:"q",text:"Desvio em rotação ou inclinação em varo/valgo associada?",
      yes:"r4", no:"r5"},
    r5:{type:"r",cls:"conservative",title:"Gartland II Sem Rotação — Redução Incruenta + Tala",
      txt:"Tipo II sem rotação e estável em flexão de até 90°: redução incruenta + tala posterior em cerca de 90°. Não imobilizar em 120° de flexão. Se a redução só se mantém acima de 90°, fixar com fios percutâneos.",
      details:[["Redução","Tração e correção do desvio; flexão só o bastante para manter a redução"],["Tala","Posterior em cerca de 90°, com pulso e perfusão checados"],["RX","Lateral: restaurar ângulo de Baumann"],["Admissão","Observar 4-6h antes de alta"]]},
    r4:{type:"r",cls:"surgical",title:"Gartland II com Rotação / Tipo III — Fios de Kirschner Percutâneos",
      txt:"Tipo II com rotação ou Tipo III: redução incruenta sob fluoroscopia + 2–3 fios laterais divergentes (cruzados só se necessário).",
      details:[["Fios K","2-3 fios laterais divergentes (70° entre si)"],["Configuração","Lateral preferida — menor risco de nervo ulnar"],["Cruzados","Aceitável se lateral insuficiente — cuidado com ulnar"],["Remoção","Fios em 3-4 semanas no ambulatório"],["RX","Ângulo de Baumann deve ser similar ao lado contralateral"]]}}
},

frat_femur_ped:{
  region:"pediatria", num:"CB Vol.II",
  title:"Fratura Diafisária do Fêmur (Criança)",
  src:"Campbell's 15ª ed. · Vol. II · Algoritmo de tratamento pediátrico",
  icon:"👶", tags:["p","c","s"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Criança < 6 meses de idade?",
      ctx:"Bebê: suspeitar de maus-tratos (fratura em espiral em bebê que não deambula). Notificação obrigatória se suspeita.",
      yes:"r1", no:"q2"},
    r1:{type:"r",cls:"conservative",title:"< 6 meses — Imobilização de Pavlik / Gesso Espica",
      txt:"Bebê: gesso espica (hip spica) 4-6 semanas. Investigar maus-tratos — equipe de proteção infantil.",
      details:[["Gesso","Espica 1,5 ou dupla; troca em 3 semanas"],["Maus-tratos","Esqueleto survey + relatório para proteção infantil"],["Consolidação","Rápida — 4-6 semanas"]]},
    q2:{type:"q",text:"Criança de 6 meses a 5 anos?",
      ctx:"Imobilização em espica é padrão. Hastes elásticas em casos selecionados.",
      yes:"r2", no:"q3"},
    r2:{type:"r",cls:"conservative",title:"Gesso Espica — Imobilização Definitiva",
      txt:"Gesso espica por 4-8 semanas dependendo da idade. Aceitar encurtamento até 2 cm (hiperatividade de crescimento).",
      details:[["Encurtamento","Aceitável < 2 cm (hipertrofia compensatória)"],["Angulação","< 15° sagital; < 10° coronal"],["Espica","1,5 ou dupla; posição 90/90"],["Alta","No mesmo dia (sem internação)"]]},
    q3:{type:"q",text:"Criança de 5-12 anos?",
      ctx:"Hastes elásticas (TENS) são o padrão nesta faixa etária.",
      yes:"r3", no:"q4"},
    r3:{type:"r",cls:"surgical",title:"Hastes Elásticas Intramedular (TENS) — Padrão 5-12 Anos",
      txt:"TENS (Titanium Elastic Nail System): 2 hastes elásticas em configuração divergente. Alta no dia seguinte; menos dor; melhor cosmese.",
      details:[["TENS","2 hastes 2-4 mm dependendo do diâmetro do canal"],["Entrada","Retrógrada: 2-3 cm acima do fisco distal"],["Carga","Parcial com muletas; total quando tolerado"],["Remoção","12 meses após consolidação completa"],["Critérios","Peso < 50 kg; sem fratura cominutiva > 50%; sem instabilidade rotacional"]]},
    q4:{type:"q",text:"Adolescente próximo à maturidade esquelética (> 11-12 anos, peso > 50 kg)?",
      ctx:"Esqueleto quase maduro: haste intramedular pode ser usada com cuidado para fises.",
      yes:"r4", no:"r3"},
    r4:{type:"r",cls:"surgical",title:"Haste Trocanteriana / TENS em Maiores ou Placa em Ponte",
      txt:"Adolescente com > 50 kg ou fratura instável: haste intramedular por entrada subtrocanteriana (poupando fise capital) ou placa em ponte.",
      details:[["HIM subtroc.","Entrada lateral subtroc — poupa fise capital; risco de fratura subtrocantérica"],["Placa","Placa de bloqueio em ponte (MIPO) — em adolescentes próximos da maturidade"],["Carga","Parcial imediata; total após consolidação"],["Remoção","Facultativa após consolidação completa"]]}}
},

frat_coluna_ped:{
  region:"pediatria", num:"RWC Sec.3",
  title:"Trauma Raquimedular Pediátrico",
  src:"Rockwood Children 10ª ed. · Seção 3 — Coluna",
  icon:"👶", tags:["p","e","s","sm"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"SCIWORA (déficit neurológico sem lesão visível à TC/RX)?",
      ctx:"SCIWORA mais comum em crianças < 8 anos pela maior elasticidade ligamentar. RM obrigatória.",
      yes:"r1", no:"q2"},
    r1:{type:"r",cls:"conservative",title:"SCIWORA — RM Urgente + Imobilização",
      txt:"SCIWORA: RM urgente para identificar lesão medular. Colarinho ou colete de Minerva dependendo do nível. Corticóide controverso em pediátrico.",
      details:[["RM","Urgente: T1, T2, STIR — lesão medular, disco, hematoma"],["Imobilização","Colarinho rígido (cervical) ou colete (toracolombar)"],["Corticóide","NÃO recomendado rotineiramente em < 14 anos"],["Prognóstico","Variável; lesão completa tem prognóstico sombrio"]]},
    q2:{type:"q",text:"Criança < 8 anos com fratura cervical (maior risco de lesão C1-C4)?",
      ctx:"< 8 anos: cabeça proporcionalmente maior, centro de rotação em C2-C3 (adulto: C5-C6). Lesões altas são mais comuns.",
      yes:"q3", no:"q4"},
    q3:{type:"q",text:"Fratura do arco de C1 (Jefferson) com instabilidade (TAL roto)?",
      ctx:"TAL roto: C1-C2 instável. Regra de Spence: soma do desvio lateral > 7 mm = TAL roto.",
      yes:"r2", no:"r3"},
    r2:{type:"r",cls:"surgical",title:"Fusão C1-C2 ou Halo-Colete",
      txt:"Jefferson instável (TAL roto): halo-colete por 12 semanas em crianças. Fusão C1-C2 se falha da imobilização.",
      details:[["Halo","Mais pinos de menor torque em crianças (skull fino)"],["Fusão","C1-C2 se lesão instável refratária"],["TAL roto","Fusão C1-C2 primária se desvio severo"]]},
    r3:{type:"r",cls:"conservative",title:"Colarinho Rígido ou Halo — 8-12 Semanas",
      txt:"Fratura estável: colarinho rígido 8-12 semanas. RM para avaliar ligamentos e medula.",
      details:[["Colarinho","Tipo Philadelphia em < 8 anos"],["RX","Controle a cada 3 semanas"],["RM","Para avaliar TAL e ligamentos"]]},
    q4:{type:"q",text:"Fratura toracolombar com déficit neurológico (ASIA B-D)?",
      yes:"r4", no:"r5"},
    r4:{type:"r",cls:"surgical-major",title:"Descompressão + Fusão Instrumentada em < 24h",
      txt:"Lesão incompleta: descompressão precoce < 24h. Menor foco de fusão possível para preservar crescimento.",
      details:[["Descompressão","< 24h das lesões incompletas"],["Fusão","Mais curta possível — risco de cifose de crescimento"],["Instrumentação","Pediátrica com parafusos de pedículo menor calibre"],["Corticóide","Não recomendado (NASCIS III não validado em pediátrico)"]]},
    r5:{type:"r",cls:"conservative",title:"TLSO ou Gesso de Milwaukee + Seguimento",
      txt:"Fratura estável sem déficit: TLSO ou gesso de Milwaukee dependendo do nível. Risco de cifoescoliose em longo prazo.",
      details:[["TLSO","Para fraturas toraco-lombares estáveis sem déficit"],["Duração","3-4 meses"],["Seguimento","Até maturidade esquelética — risco de deformidade progressiva"],["RX","A cada 3-6 meses até maturidade"]]}}
},

politrauma_ped:{
  region:"pediatria", num:"RWC Alg.5-1",
  title:"Politrauma Pediátrico",
  src:"Rockwood Children 10ª ed. · Cap. 5",
  icon:"👶", tags:["p","e"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Airway/Breathing comprometidos (estridor, saturação < 92%, FR > 40 ipm)?",
      ctx:"Criança: vias aéreas menores, tireóide alta, língua proporcionalmente maior. IOT mais difícil.",
      yes:"r1", no:"q2"},
    r1:{type:"r",cls:"emergency",title:"Intubação Orotraqueal (IOT) Imediata",
      txt:"Via aérea pediátrica: lâmina reta (Miller) em < 8 anos. Tubo sem cuff em < 8 anos (ou com cuff de baixa pressão). Atropina 0,01 mg/kg IV antes em < 1 ano.",
      details:[["Tubo","Diâmetro: idade/4 + 4 (em mm)"],["Profundidade","Kg/2 + 12 cm (em cm)"],["Atropina","0,01 mg/kg IV antes da laringoscopia em < 1 ano"],["Alternativa","Máscara laríngea em IOT difícil"]]},
    q2:{type:"q",text:"Circulação comprometida (TEC > 2s, pulso fraco, PA sistólica < 70 + 2×idade em anos)?",
      yes:"r2", no:"q3"},
    r2:{type:"r",cls:"emergency",title:"Ressuscitação Volêmica — Cristalóide + Hemoderivados",
      txt:"Criança: volume sanguíneo 80 mL/kg. Bolus inicial 20 mL/kg de cristalóide. Se sem resposta: hemotransfusão 10 mL/kg.",
      details:[["Cristalóide","20 mL/kg Ringer lactato — repetir 1×"],["Hemotransfusão","10 mL/kg O negativo se sem resposta"],["Acesso","IO (intraósseo) se acesso IV difícil em < 6 anos"],["Resposta","PA + FC + perfusão capilar"]]},
    q3:{type:"q",text:"TCE com GCS < 13 ou anisocoria?",
      ctx:"TCE grave em criança: hipertensão intracraniana + Cushing (bradicardia + hipertensão + Cheyne-Stokes).",
      yes:"r3", no:"q4"},
    r3:{type:"r",cls:"emergency",title:"Medidas Anti-hipertensão Intracraniana",
      txt:"HIC pediátrica: cabeceira 30°, normoventilar (pCO2 35-40 mmHg), manitol 0,25-1 g/kg. Neurocirurgia urgente se hematoma expansivo.",
      details:[["Cabeceira","30°, linha média"],["Manitol","0,25-1 g/kg IV; hiperventilação apenas se herniação iminente"],["pCO2","Manter 35-40 mmHg; hiperventilação temporária se herniação"],["Neurocirurgia","Hematoma epidural: craniectomia de urgência"]]},
    q4:{type:"q",text:"Abdome instável (FAST positivo com hipotensão)?",
      yes:"r4", no:"r5"},
    r4:{type:"r",cls:"emergency",title:"Laparotomia Exploradora de Urgência",
      txt:"FAST positivo + instabilidade: laparotomia de urgência. Em crianças estáveis: TC abdominal antes da cirurgia.",
      details:[["Estável","TC abdominal + manejo conservador de órgãos sólidos (baço, fígado)"],["Instável","Laparotomia imediata"],["Baço","Salvar se possível — criança: risco de sepse pós-esplenectomia"]]},
    r5:{type:"r",cls:"surgical",title:"Fraturas do Esqueleto — Estabilização em Ordem de Prioridade",
      txt:"Após estabilização das lesões vitais: tratar fraturas por ordem de prioridade (coluna > pelve > fêmur > outros).",
      details:[["Coluna","Imobilizar e confirmar via TC e RM"],["Pelve","Cinta pélvica se instável; fixação diferida"],["Fêmur","TENS ou gesso espica dependendo da idade"],["Membro superior","Fios K ou gesso; pode diferir 24-48h se estável"]]}}
},

  // ══════════════ PEDIATRIA (Lovell & Winter's Pediatric Orthopaedics) ══════════════
// ===== Cap.12 Musculoskeletal Infection =====

osteomielite_septica_ped:{
  region:"pediatria", num:"CAP.12",
  title:"Suspeita de Osteomielite/Artrite Séptica na Criança",
  src:"Lovell and Winter's Pediatric Orthopaedics, 8th ed. — Cap. 12 Musculoskeletal Infection",
  icon:"🦠", tags:["p","e","s"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Há sinal clínico de comprometimento articular (derrame, dor à mobilização passiva, postura antálgica) associado à claudicação ou recusa de apoio de carga?",
      ctx:"Diferencia artrite séptica (processo articular, emergência principalmente no quadril) de osteomielite hematogênica aguda isolada (processo ósseo, sem sinais articulares). É essencial localizar clinicamente o foco antes de escolher a via diagnóstica.",
      yes:"q2", no:"q4"},
    q2:{type:"q",text:"Aplicando os critérios de Kocher, a criança apresenta 3 ou mais dos 4 preditores: recusa de sustentar peso, febre >38,5°C, VHS ≥40mm/h e leucócitos >12.000/mm³?",
      ctx:"Com 3 preditores a probabilidade estimada de artrite séptica é de aproximadamente 93%; com os 4, aproximadamente 99% (estudo original). O escore complementa, mas não substitui, a punção articular e o julgamento clínico.",
      yes:"q3", no:"r1"},
    q3:{type:"q",text:"A punção articular (guiada por USG quando disponível) confirma líquido purulento/turvo e/ou leucocitose sinovial compatível com infecção (tipicamente >50.000/mm³, com predomínio de polimorfonucleares)?",
      ctx:"A aspiração articular é o padrão-ouro diagnóstico e, sempre que possível, deve ser realizada antes do início do antibiótico para não comprometer a cultura.",
      yes:"r2", no:"r3"},
    q4:{type:"q",text:"A RM (ou radiografia simples/cintilografia óssea, se RM indisponível) demonstra abscesso subperiosteal ou intraósseo?",
      ctx:"Na osteomielite hematogênica aguda sem sinais articulares, a indicação cirúrgica depende da presença de coleção purulenta demonstrada por imagem. A aspiração óssea para cultura deve ser realizada sempre que possível antes do antibiótico.",
      yes:"r4", no:"r5"},
    r1:{type:"r",cls:"conservative",title:"Provável Sinovite Transitória — Conduta Conservadora",
      txt:"Baixa probabilidade de artrite séptica pelos critérios de Kocher. Manter observação clínica, repouso relativo, analgesia e reavaliação em 24-48 horas, com repetição de exames se a claudicação ou a febre persistirem.",
      details:[["Critérios de Kocher positivos","0-2 de 4"],["Probabilidade estimada de artrite séptica","≈2-40%"],["Conduta","Observação clínica + reavaliação em 24-48h"],["Sinal de alerta","Piora clínica, febre persistente ou claudicação além de 72h → reavaliar e considerar punção"]]},
    r2:{type:"r",cls:"emergency",title:"Artrite Séptica Confirmada — Drenagem Cirúrgica de Urgência",
      txt:"Líquido purulento/turvo e/ou leucocitose sinovial confirmam artrite séptica. No quadril, trata-se de verdadeira emergência cirúrgica pelo risco de necrose avascular da cabeça femoral por hipertensão intra-articular. Indicada artrotomia/drenagem cirúrgica (abordagem anterior preferencial no quadril) associada a antibioticoterapia parenteral imediata após coleta de culturas.",
      details:[["Líquido sinovial","Purulento/turvo, predomínio de PMN"],["Leucócitos sinoviais","Tipicamente >50.000/mm³"],["Conduta","Desbridamento cirúrgico de urgência + drenagem com cateter de sucção"],["Antibiótico","Parenteral empírico, iniciado logo após a coleta de culturas"],["Quadril","Emergência cirúrgica verdadeira — risco de necrose avascular do quadril"]]},
    r3:{type:"r",cls:"conservative",title:"Diagnóstico Não Confirmado — Investigar Diferenciais",
      txt:"Derrame/aspiração não confirmam artrite séptica apesar de critérios de Kocher positivos. Reavaliar diagnósticos diferenciais (sinovite transitória, artrite idiopática juvenil, febre reumática pelos critérios de Jones, doença de Lyme) e repetir exames laboratoriais/imagem se a suspeita clínica persistir.",
      details:[["Diferenciais a excluir","Sinovite transitória, JIA, febre reumática (Jones), doença de Lyme"],["Conduta","Observação clínica seriada + reavaliação laboratorial"],["Reaspiração","Considerar se houver piora clínica"]]},
    r4:{type:"r",cls:"surgical",title:"Osteomielite Aguda com Abscesso — Desbridamento Cirúrgico",
      txt:"A presença de abscesso subperiosteal ou intraósseo na imagem exige desbridamento cirúrgico associado a antibioticoterapia parenteral, com fechamento sobre dreno e posterior conversão para via oral conforme resposta clínica e laboratorial.",
      details:[["Achado de imagem","Abscesso subperiosteal ou intraósseo"],["Conduta","Desbridamento cirúrgico + drenagem, fechamento sobre dreno"],["Antibiótico","Parenteral inicial → conversão para via oral após resposta favorável"],["Duração total","≈3 semanas, conforme evolução clínica/laboratorial (PCR)"]]},
    r5:{type:"r",cls:"conservative",title:"Osteomielite Aguda sem Abscesso — Tratamento Clínico",
      txt:"Na ausência de abscesso à imagem, a cirurgia não é indicada. Iniciar antibioticoterapia parenteral empírica com cobertura para S. aureus, convertendo para via oral após melhora clínica e queda da PCR.",
      details:[["Achado de imagem","Sem abscesso subperiosteal/intraósseo"],["Conduta","Antibioticoterapia parenteral, sem cirurgia"],["Conversão para via oral","Após resposta clínica favorável"],["Duração total","≈3 semanas, conforme evolução clínica/laboratorial"]]}
  }
},

// ===== Cap.13 Bone and Soft Tissue Tumors ===== (CORRECTED/rebuilt version — from the second, fixed extraction pass)

lesao_ossea_suspeita_ped:{
  region:"pediatria", num:"CAP.13",
  title:"Abordagem da Lesão Óssea Suspeita na Criança",
  src:"Lovell and Winter's Pediatric Orthopaedics — Cap. 13 Bone and Soft Tissue Tumors",
  icon:"🎗️", tags:["p","e"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"A radiografia mostra margem geográfica bem definida, com borda esclerótica nítida, sem reação periosteal agressiva e sem massa de partes moles?", ctx:"Lesão bem circunscrita (ex.: fibroma não ossificante, cisto ósseo simples) versus padrão apolilhado/permeativo com transição mal definida sugerindo agressividade.", yes:"q2", no:"q3"},
    q2:{type:"q",text:"A lesão é pequena (< 50% do diâmetro do osso), assintomática ou com dor leve, sem fratura patológica e com localização/idade típicas de lesão benigna (ex.: metáfise em criança com fibroma não ossificante ou cisto ósseo simples)?", ctx:"Achado incidental ou dor discreta, sem sinais sistêmicos, sem elevação de FA/LDH/VHS relevante.", yes:"r1", no:"r2"},
    q3:{type:"q",text:"Há reação periosteal agressiva (triângulo de Codman, padrão em «casca de cebola» ou «raios de sol»), massa de partes moles associada, ou padrão de destruição apolilhado/permeativo?", ctx:"Achados radiográficos clássicos de osteossarcoma e sarcoma de Ewing descritos no capítulo.", yes:"r3", no:"q4"},
    q4:{type:"q",text:"A criança apresenta dor progressiva que piora à noite e não está claramente relacionada à atividade, associada a massa palpável em crescimento, fratura patológica, ou alterações laboratoriais (VHS muito elevado, FA ou LDH aumentados)?", ctx:"Dor noturna progressiva não ligada a atividade é típica de tumor maligno; dor noturna aliviada por AINE sugere osteoma osteoide (lesão benigna com padrão de dor diagnóstico).", yes:"r4", no:"r1"},
    r1:{type:"r",cls:"conservative",title:"Observação clínica e radiográfica — provável lesão benigna latente",txt:"Padrão radiográfico não agressivo e apresentação clínica típica de lesão benigna (ex.: fibroma não ossificante, defeito cortical fibroso, cisto ósseo simples pequeno). Biópsia geralmente desnecessária.",details:[["Conduta","Seguimento radiográfico periódico até maturidade esquelética ou resolução"],["Sinal de alerta","Reavaliar se surgir dor progressiva, aumento de tamanho ou fratura patológica"],["Fonte","Cap. 13, NOF/defeito cortical fibroso — biópsia geralmente desnecessária"]]},
    r2:{type:"r",cls:"surgical",title:"Lesão benigna ativa — avaliação ortopédica eletiva",txt:"Lesão com risco de fratura patológica (ex.: cisto ósseo simples ou fibroma não ossificante maior, ativo) ou sintomática, sem sinais de agressividade radiográfica. Encaminhar para ortopedista para decidir entre observação estruturada, curetagem/enxerto ou tratamento minimamente invasivo.",details:[["Conduta","Avaliação eletiva por ortopedista (não emergencial)"],["Risco","Lesões >50% do diâmetro do osso têm maior risco de fratura patológica"],["Fonte","Cap. 13, Cisto Ósseo Unicameral e Fibroma Não Ossificante"]]},
    r3:{type:"r",cls:"emergency",title:"Padrão radiográfico agressivo — encaminhamento urgente à oncologia ortopédica",txt:"Reação periosteal agressiva e/ou massa de partes moles associada são sinais clássicos de sarcoma primário ósseo (osteossarcoma, sarcoma de Ewing). Não realizar biópsia fora de um centro especializado — biópsia mal planejada compromete o tratamento definitivo (inclusive risco de amputação desnecessária).",details:[["Conduta","Encaminhamento urgente a centro de oncologia ortopédica pediátrica"],["Biópsia","Somente planejada em conjunto com a equipe que fará o tratamento definitivo"],["Exames complementares","RM local, TC de tórax, VHS/PCR, FA, LDH; estadiamento (Enneking/AJCC) antes de qualquer procedimento"],["Fonte","Cap. 13, Reação Periosteal e Biópsia — sociedade de tumores musculoesqueléticos"]]},
    r4:{type:"r",cls:"surgical-major",title:"Sinais clínicos de alarme — investigação oncológica completa",txt:"Dor progressiva não relacionada à atividade, que desperta a criança à noite, associada a massa em crescimento, fratura patológica ou alterações laboratoriais, exige investigação completa mesmo com radiografia inicial equívoca — tumores malignos podem ter apresentação radiográfica sutil em fase inicial.",details:[["Conduta","RM da lesão + laboratório completo (VHS, PCR, FA, LDH, cálcio/fósforo) e encaminhamento à oncologia ortopédica"],["Diagnóstico diferencial","Considerar abscesso de Brodie (osteomielite subaguda) se dor não aliviada por AINE; osteoma osteoide se dor noturna aliviada por AINE/aspirina"],["Fonte","Cap. 13, Queixa Principal — características da dor"]]}
  }
},

// ===== Cap.14 Cerebral Palsy =====

quadril_pc_vigilancia:{
  region:"pediatria", num:"CAP.14",
  title:"Vigilância e Manejo do Quadril na Paralisia Cerebral",
  src:"Lovell and Winter's Pediatric Orthopaedics, 8ª edição, Cap.14 — Cerebral Palsy (Shore, Thomason, Reid, Shrader, Graham)",
  icon:"🧠", tags:["p","c","s","sm"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Criança com PC confirmada está em GMFCS nível I, sem alterações ao exame clínico do quadril (abdução simétrica, sem contratura)?", ctx:"A vigilância do quadril na PC é estratificada pelo nível GMFCS — quanto maior o nível, maior o risco de deslocamento (I ≈ risco basal da população geral; V ≈ 90%).", yes:"r1", no:"q2"},
    q2:{type:"q",text:"Radiografia de bacia em AP, com técnica padronizada, mostra Índice de Migração (MP) de Reimers menor que 30%?", ctx:"MP = percentual da cabeça femoral não coberta pelo acetábulo; erro de medida aceitável <10%.", yes:"r2", no:"q3"},
    q3:{type:"q",text:"MP entre 30% e 40%, com progressão confirmada em 2 ou mais radiografias seriadas, em criança ambulante (GMFCS II-III) com contratura de adutores/flexores do quadril?", yes:"r3", no:"q4"},
    q4:{type:"q",text:"MP maior que 40% — mantido por mais de 12 meses após liberação de partes moles, ou já presente ao diagnóstico em criança maior de 8 anos — sem deformidade grave de cabeça femoral/acetábulo e com condição clínica otimizável para cirurgia?", yes:"r4", no:"q5"},
    q5:{type:"q",text:"Quadril já luxado, doloroso, com deformidade grave e não passível de reconstrução?", yes:"r5", no:"r6"},
    r1:{type:"r",cls:"conservative",title:"Vigilância mínima — GMFCS I",txt:"Risco de deslocamento do quadril semelhante ao da população geral; radiografia apenas se surgirem achados no exame clínico.",details:[["Conduta","Exame clínico periódico do quadril"],["Radiografia","Somente se houver sinais clínicos de risco"],["Nível GMFCS","I"]]},
    r2:{type:"r",cls:"conservative",title:"Vigilância radiográfica seriada",txt:"Quadril estável (MP<30%); manter radiografias seriadas com frequência de acordo com o nível GMFCS, sem indicação cirúrgica neste momento.",details:[["MP","< 30%"],["Frequência GMFCS II-III","anual"],["Frequência GMFCS IV-V","a cada 6-12 meses"],["Intervenção cirúrgica","Não indicada"]]},
    r3:{type:"r",cls:"surgical",title:"Cirurgia preventiva de partes moles",txt:"Liberação cirúrgica de adutores (± iliopsoas sobre a borda pélvica) para deter a progressão da migração e reduzir o efeito de tesoura (scissoring), idealmente em criança mais jovem.",details:[["MP","30-50% e progressiva"],["Procedimento","Liberação de adutor longo + grácil ± psoas"],["Melhor resultado","GMFCS II-III, crianças mais jovens"],["Meta","Prevenir progressão para deslocamento"]]},
    r4:{type:"r",cls:"surgical-major",title:"Cirurgia reconstrutiva do quadril",txt:"Reconstrução óssea — liberação de adutores + osteotomia femoral de varização/derrotação (VDRO) ± osteotomia pélvica — indicada por MP persistentemente >40% ou como cirurgia índice em criança maior.",details:[["MP","> 40%"],["Componentes","Liberação de adutores + VDRO ± osteotomia pélvica"],["Pré-operatório","Otimizar nutrição, quadro respiratório e constipação"],["Complicações relatadas","~50% clínicas / ~10% cirúrgicas"]]},
    r5:{type:"r",cls:"surgical-major",title:"Cirurgia de salvamento",txt:"Indicada para quadril luxado, doloroso, não passível de reconstrução; nenhuma técnica de salvamento é totalmente previsível — priorizar controle da dor e otimização clínica antes da cirurgia.",details:[["Indicação","Deslocamento doloroso irredutível"],["Opções","Osteotomia de ressecção proximal do fêmur, McHale, artroplastia"],["Alternativa temporária","Infiltração intra-articular + toxina botulínica em adutores/flexores"],["Prognóstico","Resultados imprevisíveis; equipe multidisciplinar essencial"]]},
    r6:{type:"r",cls:"conservative",title:"Otimização clínica e reavaliação",txt:"Quadril deslocado ou com deformidade grave, porém sem dor incapacitante no momento; otimizar saúde geral e reavaliar periodicamente antes de indicar cirurgia de salvamento.",details:[["Conduta","Controle da dor, posicionamento, cuidados de higiene"],["Reavaliação","Multidisciplinar periódica"],["Gatilho para salvamento","Dor refratária ou piora funcional"]]}
  }
},
// ===== Cap.16 Idiopathic Scoliosis =====
escoliose_idiopatica_ped:{region:'pediatria', num:'LW Cap.16', title:'Escoliose Idiopática em Paciente Esqueleticamente Imaturo', src:'Yaszay B, Newton PO, Cap.16 Idiopathic Scoliosis, In: Lovell and Winter\'s Pediatric Orthopaedics, p.2043-2284', icon:'🦴', tags:['p','c','s','sm','e'], start:'q1', nodes:{
q1:{type:'q', text:'Presença de sinais de alerta para causa não idiopática (dor intensa/noturna, curva torácica esquerda, início <10 anos, déficit neurológico, cavo unilateral, reflexo abdominal cutâneo assimétrico)?', ctx:'Escoliose idiopática é diagnóstico de exclusão — achados atípicos exigem RM de neuroeixo completo antes de aplicar os critérios de manejo abaixo.', yes:'r1', no:'q2'},
q2:{type:'q', text:'Ângulo de Cobb na radiografia PA em pé <10°?', ctx:'Abaixo de 10° é considerada assimetria espinhal normal, não escoliose verdadeira.', yes:'r2', no:'q3'},
q3:{type:'q', text:'Curva entre 10-24° em paciente com crescimento remanescente significativo (Risser 0-2, pré/perimenárquica ou Sanders <6)?', ctx:'Risco de progressão é inversamente proporcional à maturidade esquelética.', yes:'r3', no:'q4'},
q4:{type:'q', text:'Curva progressiva (aumento ≥6° documentado) ou magnitude ≥25° em paciente ainda imaturo (Risser ≤2)?', ctx:'Indicação clássica de órtese: ≥25° com crescimento remanescente; considerar já em 20° se forte história familiar de progressão.', yes:'r4', no:'q5'},
q5:{type:'q', text:'Curva torácica ≥40-50° em paciente imaturo, OU ≥50° em paciente maduro, OU deformidade de tronco desproporcional ao Cobb (translação/rotação apical importante)?', ctx:'Os limiares de Cobb são orientadores — considerar também padrão de curva e balanço do tronco.', yes:'q6', no:'r5'},
q6:{type:'q', text:'Curva torácica dominante (padrão Lenke 1) com componente lombar flexível (<25° no bending) e boa correspondência clínica?', ctx:'Avaliar viabilidade de fusão seletiva torácica, poupando segmentos lombares.', yes:'r6', no:'r7'},
r1:{type:'r', cls:'emergency', title:'Suspeita de Escoliose Não Idiopática — Investigação Adicional', txt:'Achados de alerta sugerem etiologia não idiopática (intraespinal, neuromuscular, congênita). Solicitar RM de neuroeixo completo e reavaliação neurológica detalhada antes de aplicar os critérios de escoliose idiopática.', details:[['Sinais de alerta','Dor intensa/noturna, curva torácica esquerda, início <10 anos, déficit neurológico, cavo unilateral, reflexo abdominal assimétrico'],['RM','Neuroeixo completo — da fossa posterior ao sacro'],['Achados a excluir','Siringomielia, malformação de Chiari, medula presa, tumor intraespinal'],['Encaminhamento','Neurocirurgia se lesão intraespinal confirmada']]},
r2:{type:'r', cls:'conservative', title:'Assimetria Espinhal — Sem Escoliose', txt:'Curva <10° é considerada assimetria espinhal normal. Reforçar orientação e devolver ao acompanhamento pediátrico de rotina.', details:[['Conduta','Alta para pediatra; sem necessidade de radiografia seriada'],['Reavaliação','Se novo achado no exame físico em consulta de rotina']]},
r3:{type:'r', cls:'conservative', title:'Observação Clínica e Radiográfica', txt:'Curva leve (10-24°) com crescimento remanescente: seguimento periódico para detectar progressão precocemente.', details:[['Intervalo padrão','A cada 6-12 meses'],['Fase de crescimento rápido','A cada 4-6 meses'],['Critério de progressão','Aumento ≥6° no Cobb entre exames'],['Após maturidade','Radiografia a cada ~5 anos se curva >30°']]},
r4:{type:'r', cls:'conservative', title:'Indicação de Órtese (Colete)', txt:'Curva progressiva ≥25° (ou 20° com forte história familiar) em paciente com crescimento remanescente: tratamento com órtese para modular o crescimento e evitar progressão até a maturidade.', details:[['Tipo','TLSO para ápice abaixo de T7; órtese noturna de flexão para curva toracolombar/lombar única'],['Uso recomendado','18-20h/dia — efeito dose-dependente (BRAIST)'],['Meta in-brace','≥50% correção (TLSO) ou >75% (órtese noturna)'],['Limite superior','Curva até ~40-45°'],['Seguimento','Radiografia fora do colete a cada 6 meses']]},
r5:{type:'r', cls:'conservative', title:'Observação Estendida — Sem Critério Cirúrgico', txt:'Curva não atinge o limiar cirúrgico e/ou o desequilíbrio de tronco não justifica cirurgia neste momento. Manter observação; reconsiderar órtese se ainda imaturo e progressiva.', details:[['Reavaliação','A cada 4-6 meses se em crescimento rápido'],['Reconsiderar órtese','Se progressão ≥6° documentada e Risser ≤2'],['Sinal para cirurgia','Progressão contínua após maturidade ou piora clínica do tronco']]},
r6:{type:'r', cls:'surgical', title:'Fusão Seletiva Torácica', txt:'Padrão de curva torácica dominante com componente lombar flexível: fusão instrumentada limitada à curva torácica, poupando os segmentos lombares.', details:[['Nível distal','Vértebra estável ou 1 nível proximal a ela'],['Requisito','Curva lombar corrige para <25° no bending'],['Risco','Descompensação do tronco pós-operatória se indicação inadequada'],['Abordagem','Instrumentação posterior com parafusos pediculares']]},
r7:{type:'r', cls:'surgical-major', title:'Artrodese Instrumentada Torácica e Lombar', txt:'Curva grande e/ou dupla estrutural (padrões Lenke 2, 3, 4 ou 6), ou deformidade de tronco desproporcional: artrodese instrumentada abrangendo torácica e lombar conforme a classificação de Lenke.', details:[['Seleção de níveis','Definida pelo tipo de curva de Lenke + modificador lombar + modificador sagital torácico'],['Abordagem','Instrumentação posterior segmentar com parafusos pediculares'],['Alternativa fusionless','Tethering vertebral anterior em curva de 45-65° com 2-3 anos de crescimento remanescente'],['Objetivo','Impedir progressão e obter realinhamento 3D preservando segmentos lombares móveis']]}}
},

// ===== Cap.19 Spondylolysis and Spondylolisthesis =====
espondilolistese_ped:{region:'pediatria', num:'19', title:'Espondilólise e Espondilolistese — Avaliação e Conduta', src:'Andras L, Luhmann SJ, Skaggs DL, Cap.19 Spondylolysis and Spondylolisthesis, In: Lovell and Winter\'s Pediatric Orthopaedics, p.2528-2609', icon:'🦴', tags:['p','c','s','sm','e'], start:'q1', nodes:{
q1:{type:'q', text:'O achado de espondilólise/espondilolistese é incidental, em radiografia obtida por outro motivo, em paciente completamente assintomático?', ctx:'Ex.: avaliação de escoliose ou radiografia de trauma. Espondilólise/listese leve não causa necessariamente lombalgia — a presença radiográfica não implica que seja a causa da queixa do paciente.', yes:'r1', no:'q2'},
q2:{type:'q', text:'Há déficit neurológico agudo ou progressivo (síndrome da cauda equina, disfunção esfincteriana, fraqueza motora, claudicação neurogênica) ou instabilidade grave ao exame?', ctx:'Avaliar reflexo aquileu, força do extensor longo do hálux, sensibilidade perineal, marcha (padrão de Phalen-Dickson: flexão de quadris e joelhos na marcha) e encurtamento de isquiotibiais. Sinais neurológicos são raros mas mais prováveis em graus altos (dysplásicos, arco neural intacto).', yes:'r2', no:'q3'},
q3:{type:'q', text:'Ao medir em radiografia em perfil ortostática (com carga), o escorregamento é ≥50% (Meyerding grau III, IV ou V) e/ou o ângulo de escorregamento (cifose lombossacral) é maior que +45°?', ctx:'Radiografia em perfil, de pé, é o exame inicial de escolha. Se negativa mas com alta suspeita clínica, complementar com RM (preferível, sem radiação, avalia atividade inflamatória/edema ósseo) ou TC/cintilografia SPECT para o defeito da pars.', yes:'q4', no:'q5'},
q4:{type:'q', text:'Trata-se de espondiloptose grau V ou o escorregamento permanece irredutível mesmo em estudo de posicionamento (RM/TC em decúbito prono)?', ctx:'Escorregamentos graves que não reduzem exigem estratégia diferente daqueles parcialmente redutíveis — o objetivo nunca é a redução completa, pelo risco de estiramento das raízes L5/S1.', yes:'r5', no:'r4'},
q5:{type:'q', text:'Os sintomas persistem ou são incapacitantes após um período adequado (4 a 6 meses) de tratamento conservador bem conduzido (restrição de atividades, órtese TLSO/LSO por 6-12 semanas e fisioterapia)?', ctx:'A maioria dos pacientes com espondilólise/listese de baixo grau melhora com tratamento conservador; a cirurgia só é considerada após falha documentada dessa abordagem, exceto se houver indicação absoluta (déficit neurológico ou escorregamento ≥50%).', yes:'q6', no:'r3'},
q6:{type:'q', text:'O defeito é ístmico, com atividade metabólica confirmada em RM/cintilografia, sem doença discal degenerativa adjacente e sem sintomas radiculares associados?', ctx:'Estes são os critérios para candidatura ao reparo direto da pars interarticularis, uma alternativa que preserva o segmento móvel em pacientes jovens.', yes:'r6', no:'r7'},
r1:{type:'r', cls:'conservative', title:'Observação — achado incidental assintomático', txt:'Nenhuma restrição de atividade ou esportiva é necessária. No paciente em crescimento, repetir radiografia em perfil ortostática ao final do crescimento para monitorar eventual progressão do escorregamento. No paciente com crescimento completo e sem sintomas, nenhum seguimento adicional é necessário.', details:[['Conduta','Observação, sem restrição de atividades'],['Seguimento','Radiografia ao final do crescimento se esqueleto imaturo'],['Prognóstico','História natural geralmente benigna']]},
r2:{type:'r', cls:'emergency', title:'Avaliação cirúrgica urgente — déficit neurológico', txt:'Déficit neurológico agudo ou progressivo (especialmente síndrome da cauda equina) exige RM urgente para avaliar compressão neural e programação cirúrgica em caráter de urgência, com descompressão radicular ampla (laminectomia de L5, foraminotomia bilateral) associada a artrodese instrumentada. Todo déficit pré-operatório, independentemente do grau de escorregamento, deve ser descomprimido.', details:[['Conduta','Descompressão + artrodese instrumentada em caráter de urgência'],['Exame','RM de urgência para mapear compressão neural'],['Observação','Estabilização espinhal costuma ser necessária pela desestabilização causada pela descompressão ampla']]},
r3:{type:'r', cls:'conservative', title:'Manter tratamento conservador — baixo grau, respondendo ao tratamento', txt:'Escorregamento <50% sem déficit neurológico e com melhora, ainda que parcial, sob tratamento conservador: manter observação, modificação de atividades, órtese e fisioterapia de fortalecimento do core, evitando extremos de extensão lombar. Retorno gradual ao esporte quando assintomático; considerar cinta de baixo perfil em casos crônicos para permitir retorno esportivo mesmo sem consolidação óssea completa.', details:[['Grau','Meyerding I-II (<50%)'],['Órtese','TLSO/LSO ou cinta sacroilíaca por 6-12 semanas'],['Retorno ao esporte','Gradual, após controle da dor, tipicamente em 2-4 meses']]},
r4:{type:'r', cls:'surgical-major', title:'Artrodese circunferencial com redução parcial — alto grau redutível', txt:'Escorregamento grau III-IV que não reduz espontaneamente ao posicionamento cirúrgico: indicada artrodese circunferencial (fusão posterior instrumentada com parafusos pediculares associada a fusão intersomática anterior/ALIF), com descompressão radicular ampla de L5 (e S1 se necessário) antes de qualquer manobra de redução. Buscar correção parcial da translação e, principalmente, do ângulo de escorregamento (cifose lombossacral), sem perseguir redução completa pelo risco de radiculopatia iatrogênica de L5/S1. Considerar extensão da fusão a L4 e fixação sacropélvica quando indicado.', details:[['Grau','Meyerding III-IV (≥50%) ou ângulo de escorregamento >45°'],['Técnica','Artrodese circunferencial (posterior + ALIF), redução parcial'],['Cuidado principal','Descompressão neural ampla antes da redução, evitando estiramento radicular'],['Fixação adicional','Considerar extensão a L4 e fixação sacropélvica']]},
r5:{type:'r', cls:'surgical-major', title:'Fixação in situ — espondiloptose grau V / escorregamento irredutível', txt:'Nos escorregamentos graves e irredutíveis, incluindo espondiloptose grau V, o objetivo é proteger as raízes nervosas, aliviar a dor e melhorar a cifose lombossacral — não a redução completa da translação. Realizar fixação in situ por via posterior, com parafusos pediculares de L5 estendidos através do disco L5-S1 até o corpo de S1 (proporcionando suporte anterior), associada a descompressão radicular ampla e osteotomia do promontório sacral quando houver bloqueio ósseo posterior à dura-máter. Considerar fixação sacropélvica.', details:[['Grau','Meyerding V (espondiloptose) ou escorregamento irredutível'],['Técnica','Fixação in situ, parafusos de L5 estendidos ao corpo de S1'],['Objetivo','Proteção neural e correção da cifose — não a redução completa'],['Adjunto','Osteotomia do promontório sacral se houver obstrução dural']]},
r6:{type:'r', cls:'surgical', title:'Reparo direto da pars interarticularis', txt:'Em espondilólise ou escorregamento mínimo que reduz ao posicionamento, sem degeneração discal adjacente, com atividade metabólica confirmada em RM/cintilografia e sem sintomas radiculares: reparo direto do istmo (técnica de parafuso pedicular com gancho infralaminar, ou fios/cerclagem), preservando o segmento de movimento. Retorno ao esporte geralmente liberado em torno de 3 meses, após confirmação radiográfica/tomográfica da consolidação.', details:[['Indicação ideal','Espondilólise/listese mínima, L5 lordótico, sem doença discal'],['Técnica','Osteossíntese direta da pars (parafuso+gancho ou cerclagem) com enxerto ósseo local'],['Contraindicação relativa','Ausência de atividade metabólica na RM, sintomas radiculares']]},
r7:{type:'r', cls:'surgical', title:'Artrodese L5-S1 instrumentada — baixo grau refratário', txt:'Paciente não candidato a reparo direto da pars (defeito crônico/sem atividade metabólica, doença discal adjacente ou sintomas radiculares): fusão posterolateral instrumentada com parafusos pediculares de L5-S1, com forte consideração de fusão anterior associada (ALIF) para aumentar a área de superfície de fusão disponível, especialmente em atletas de alto rendimento que desejam retornar à competição.', details:[['Indicação','Falha do tratamento conservador, sem critérios para reparo direto'],['Técnica','Artrodese posterolateral instrumentada L5-S1 ± ALIF'],['Retorno ao esporte','Tipicamente liberado aos 3 meses, com confirmação de fusão por TC limitada']]}}
},

// ===== Cap.20 The Cervical Spine =====
torcicolo_atlantoaxial_ped:{region:'pediatria', num:'20', title:'Torcicolo Pediátrico e Instabilidade Atlantoaxial — Diagnóstico Diferencial e Conduta', src:'El-Hawary R, Pahys JM, Cap.20 The Cervical Spine, In: Lovell and Winter\'s Pediatric Orthopaedics — p.2641-2708, 2728-2749, 2778, 2798-2799', icon:'🦴', tags:['p','c','s','sm','e'], start:'q1', nodes:{
q1:{type:'q', text:'Lactente com torcicolo (inclinação cefálica + rotação do queixo para o lado oposto), com massa ou contratura firme e não dolorosa no ventre do esternocleidomastóideo, início nas primeiras semanas de vida, sem sinais neurológicos e com radiografia cervical simples normal?', ctx:'Torcicolo muscular congênito é a causa mais comum de torcicolo no lactente (idade mediana de apresentação: 2 meses). Ultrassonografia do ECM ajuda a diferenciar de outras causas.', yes:'q2', no:'q3'},
q2:{type:'q', text:'Défice de rotação cervical passiva igual ou maior que 30 graus e/ou assimetria facial (plagiocefalia) já estabelecida, OU falha de resposta a um programa supervisionado de alongamento por 6 a 12 meses em criança com mais de 1 ano de idade?', ctx:'Fibrose que acomete todo o comprimento do músculo ao ultrassom prediz maior chance de necessidade cirúrgica (até 35%), enquanto fibrose restrita ao terço inferior responde bem à fisioterapia.', yes:'r2', no:'r1'},
q3:{type:'q', text:'Início agudo/subagudo em criança maior (pré-escolar ou escolar) de torcicolo doloroso, tipo «cocked-robin», com resistência à mobilização passiva, geralmente precedido por infecção de vias aéreas superiores, trauma cervical leve (ex.: fratura de clavícula) ou cirurgia otorrinolaringológica, com espasmo do esternocleidomastóideo do lado oposto à rotação?', ctx:'Padrão sugestivo de subluxação/fixação rotatória atlantoaxial (AARF), incluindo a síndrome de Grisel pós-infecciosa. O diagnóstico é primariamente clínico.', yes:'q4', no:'q5'},
q4:{type:'q', text:'Sintomas presentes há menos de 4 semanas?', ctx:'Casos com menos de 1 mês de evolução são geralmente os mais leves e mais responsivos ao tratamento não cirúrgico.', yes:'r3', no:'q4b'},
q4b:{type:'q', text:'Há comprometimento neurológico, deslocamento anterior de C1 sobre C2 (Fielding-Hawkins tipo II a IV), falha em obter ou manter a redução após tração, deformidade presente há mais de 3 meses, ou recidiva após um período adequado de tratamento conservador (imobilização de pelo menos 6 semanas)?', ctx:'Estas são as indicações formais de artrodese C1-C2 posterior segundo o capítulo.', yes:'r4', no:'r3'},
q5:{type:'q', text:'Há sinais de alerta — sinais neurológicos (hiperreflexia, fraqueza, alteração de marcha, incontinência), instabilidade craniocervical conhecida ou de risco (síndrome de Down, os odontoideum, invaginação basilar, displasias esqueléticas, síndrome de Klippel-Feil) ou torcicolo atípico/progressivo apesar de tratamento adequado?', ctx:'Causas neurogênicas (tumor de fossa posterior, malformação de Chiari, tumor medular), oculares e outras devem ser consideradas quando o torcicolo não se enquadra no padrão de TMC ou AARF.', yes:'q6', no:'r3'},
q6:{type:'q', text:'Exames de imagem (RM/TC) evidenciam compressão medular aguda — sinal medular em T2, ADI acentuadamente aumentado com SAC criticamente reduzido — associada a déficit neurológico agudo ou rapidamente progressivo?', ctx:'Nesta situação, o risco de lesão medular catastrófica é iminente.', yes:'r5', no:'q7'},
q7:{type:'q', text:'Critérios radiográficos de instabilidade estão confirmados mesmo sem compressão medular aguda (ex.: ADI 5 mm ou mais / SAC 14 mm ou menos na síndrome de Down; ADI 10 mm ou mais / SAC 13 mm ou menos no os odontoideum), especialmente com anomalia óssea associada (os odontoideum, sincondrose persistente, espinha bífida oculta de C1)?', ctx:'Nesses casos, mesmo sem compressão aguda, a fusão eletiva costuma ser indicada pelo risco de lesão medular com trauma mínimo.', yes:'r6', no:'r3'},
r1:{type:'r', cls:'conservative', title:'Torcicolo Muscular Congênito — tratamento conservador', txt:'Iniciar programa de alongamento passivo do esternocleidomastóideo guiado por fisioterapeuta, associado a modificações posturais e ambientais (posicionamento de brinquedos/berço estimulando rotação para o lado contralateral). Reavaliar periodicamente.', details:[['Taxa de sucesso','90-95% com alongamento isolado'],['Subgrupo massa/tumoração','54-70% de resposta, ~8% necessitam cirurgia'],['Subgrupo postural','resolução quase universal, cirurgia rara'],['Se falhar após 1 ano de idade','considerar liberação cirúrgica']]},
r2:{type:'r', cls:'surgical', title:'Torcicolo Muscular Congênito — liberação cirúrgica do esternocleidomastóideo', txt:'Indicada após falha do alongamento (geralmente após 1 ano de idade) ou diante de deformidade facial estabelecida/déficit rotacional importante. Técnica preferida: liberação bipolar (origem mastóidea + inserção esternoclavicular) com plastia em Z do ramo esternal, preservando o contorno em V do pescoço.', details:[['Janela ideal','1 a 4 anos de idade'],['Resultado (liberação bipolar + Z-plastia)','até 92% satisfatórios'],['Estruturas em risco','nervo acessório espinhal, veias jugular externa/anterior, feixe carotídeo, nervo facial'],['Pós-operatório','alongamento precoce + órtese cervical por 3-4 meses']]},
r3:{type:'r', cls:'conservative', title:'AARF/Grisel — redução não cirúrgica ou observação de outras causas de torcicolo', txt:'Tratamento inicial com colar cervical macio, analgésicos e relaxante muscular (ex.: diazepam) por 1-2 semanas. Se não houver redução espontânea, hospitalizar para tração halter; em casos com mais de 1 mês de evolução, considerar tração halo por até 2 semanas (prognóstico mais reservado). Sem deslocamento anterior após redução: manter suporte apenas enquanto persistirem sintomas. Com deslocamento anterior: imobilizar por 6 semanas. Nos casos sem padrão típico de TMC/AARF e sem sinais de alerta, manter observação clínica e investigação direcionada (avaliação oftalmológica/neurológica conforme suspeita).', details:[['Resolução espontânea','maioria dos casos de AARS/Grisel'],['Duração do colar','1-2 semanas até resolução dos sintomas'],['Tração halo (>1 mês de sintomas)','até 2 semanas, prognóstico reservado'],['Deslocamento anterior presente','imobilização por 6 semanas']]},
r4:{type:'r', cls:'surgical', title:'AARF fixa/crônica — fusão C1-C2 posterior', txt:'Quando presentes critérios de cronicidade ou falha do tratamento conservador, realizar tração halo por alguns dias para alinhamento (evitar redução manipulativa forçada), seguida de artrodese C1-C2 posterior instrumentada (parafusos de massa lateral de C1 + parafusos pediculares/pars de C2, técnica de Harms-Melcher).', details:[['Indicações','comprometimento neurológico, deslocamento anterior, falha em manter redução, deformidade >3 meses, recidiva pós-tratamento adequado'],['Preparo pré-operatório','tração halo por alguns dias, sem manipulação forçada'],['Técnica preferida','parafusos de massa lateral C1 + parafusos pediculares/pars C2']]},
r5:{type:'r', cls:'emergency', title:'Instabilidade craniocervical com compressão medular aguda — estabilização e descompressão urgentes', txt:'Situação de emergência com risco de lesão medular catastrófica. Estabilizar imediatamente a coluna cervical (evitar manipulação e tração excessiva se houver suspeita de luxação atlanto-occipital), obter RM/TC urgentes e proceder à descompressão/fusão cirúrgica em caráter de urgência (ex.: laminectomia de C1 associada a fusão occipitocervical ou C1-C2, conforme o nível acometido).', details:[['Sinais de alarme','déficit neurológico agudo/progressivo, sinal medular em T2'],['Tração','contraindicada se suspeita de luxação atlanto-occipital (risco de distração)'],['Conduta','estabilização imediata + descompressão/fusão cirúrgica de urgência']]},
r6:{type:'r', cls:'surgical-major', title:'Instabilidade craniocervical crônica com critério cirúrgico — fusão occipitocervical/C1-C2 eletiva', txt:'Instabilidade radiograficamente confirmada (síndrome de Down, os odontoideum, outras anomalias craniocervicais) sem compressão medular aguda, mas com critérios formais de instabilidade. Planejar fusão eletiva com TC pré-operatória detalhada da anatomia craniocervical; tração halo pré-operatória pode reduzir a necessidade de descompressão transoral. Fixação rígida com parafusos de massa lateral de C1 e parafusos pediculares/pars de C2, enxerto autólogo (costela ou crista ilíaca conforme idade).', details:[['Taxas de fusão (fixação rígida moderna)','58-95%'],['Taxas de fusão (técnicas antigas/sublaminares)','~40%, alta taxa de complicação'],['Tração halo pré-operatória','pode evitar descompressão transoral'],['Enxerto','autólogo — costela ou crista ilíaca']]}}
},});
