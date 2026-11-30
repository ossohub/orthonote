/* Dados clínicos dos algoritmos — região: punho. Texto idêntico ao que estava em algoritmos.html. */
var ALGS = ALGS || {};
Object.assign(ALGS, {

// ═══════════════════════════════════════
// PUNHO E MÃO
// ═══════════════════════════════════════
frat_radio_distal:{
  region:"punho", num:"RWA Alg.43-1",
  title:"Fratura do Rádio Distal",
  src:"Rockwood Adults 10ª ed. · Cap. 43",
  icon:"✋", tags:["c","s"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Fratura não deslocada ou em idoso com baixa demanda?",
      ctx:"Critérios de estabilidade: varização < 5°, inclinação dorsal < 10°, comprimento ulnar ± 2 mm, sem comprometimento articular.",
      yes:"q2", no:"q3"},
    q2:{type:"q",text:"Critérios radiológicos aceitáveis (inclinação radial ≥ 15°, inclinação volar 0-20°, comprimento radial adequado)?",
      yes:"r1", no:"q3"},
    r1:{type:"r",cls:"conservative",title:"Gesso Antebraquial — 6 Semanas",
      txt:"Fratura estável ou aceitável: gesso circular ou tala antebraquial incluindo o polegar em fratura cominutiva. RX controle em 1, 2, 3 e 6 semanas.",
      details:[["Gesso","Antebraquial (3 semanas supra-cotovelo se instável)"],["Posição","Pronossupinação neutra; pulso em leve flexão palmar e desvio ulnar"],["RX","Semanal nas primeiras 3 semanas — detectar perda de redução"],["Reabilitação","Fisio após remoção do gesso"]]},
    q3:{type:"q",text:"Fratura instável ou irredutível: inclinação dorsal > 20°, comprimento ulnar perdido > 3 mm, intraarticular deslocada > 2 mm?",
      yes:"q4", no:"q4"},
    q4:{type:"q",text:"Fratura articular com extensão para a face volar (fratura de Barton volar ou instabilidade articular)?",
      ctx:"Fratura volar de cisalhamento: fixação volar prioritária.",
      yes:"r3", no:"q5"},
    r3:{type:"r",cls:"surgical",title:"Placa Volar de Ângulo Fixo (Placa de Bloqueio Volar)",
      txt:"Padrão-ouro para fraturas articulares e instáveis: placa de ângulo fixo pela via de Henry modificada (FCR). Proporciona suporte a toda a cortical articular.",
      details:[["Via","Henry (FCR) — entre FCR e artéria radial"],["Placa","Volar de ângulo fixo com parafusos de bloqueio subcondrais"],["Posição dos parafusos","1-2 mm abaixo da superfície articular"],["Pós-op","Mobilização ativa do punho em 2-3 semanas"],["Artroscopia","Associar se suspeita de TFCC ou cárpica"]]},
    q5:{type:"q",text:"Fratura dorsal de cisalhamento com cominuição articular severa?",
      yes:"r4", no:"r5"},
    r4:{type:"r",cls:"surgical",title:"Placa Dorsal de Bloqueio",
      txt:"Fratura de Barton dorsal ou cominuição articular dorsal: abordagem dorsal com placa de bloqueio; elevação de fragmentos impactados + enxerto.",
      details:[["Via","Dorsal entre os compartimentos extensores 3 e 4"],["Placa","Dorsal de bloqueio (atenção ao EPL — transpor)"],["Enxerto","Cimento de fosfato de cálcio em fragmentos impactados"],["Pós-op","Mobilização após 2-3 semanas"]]},
    r5:{type:"r",cls:"surgical",title:"Redução Incruenta + Fios de Kirschner ou Fixador Externo",
      txt:"Fraturas simples instáveis, osso de boa qualidade: redução incruenta + 2-3 fios K percutâneos (técnica de Kapandji). Fixador externo para fraturas cominutivas sem osso adequado.",
      details:[["Fios K","2 radiais + 1 ulnar (Kapandji); gesso adicional 4-6 semanas"],["Fixador externo","Ponte entre 2º metacárpico e rádio; 6-8 semanas"],["Desvantagem","Rigidez do punho e dedos mais frequente"]]}}
},

frat_escafoide:{
  region:"punho", num:"RWA Alg.44-1",
  title:"Fratura do Escafoide",
  src:"Rockwood Adults 10ª ed. · Cap. 44",
  icon:"✋", tags:["c","s"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Fratura do escafoide confirmada (RX e/ou RM)?",
      ctx:"Suspeita clínica + RX normal → RM precoce ou repetir RX em 10-14 dias. 20% das fraturas invisíveis no RX inicial.",
      yes:"q2", no:"r1"},
    r1:{type:"r",cls:"conservative",title:"Suspeita de Fratura — Imobilização Provisória",
      txt:"RX normal mas dor na tabaqueira anatômica: gesso com polegar + RM em 3-5 dias. Se RM normal: afastar fratura.",
      details:[["Gesso","Antebraquial com polegar, 2 semanas"],["RM","Solicitar em 3-5 dias — 100% de sensibilidade"],["Cintilografia","Alternativa se RM indisponível"]]},
    q2:{type:"q",text:"Fratura do polo proximal?",
      ctx:"Polo proximal: vascularização retrógrada — alto risco de necrose avascular. Cirurgia quase sempre indicada.",
      yes:"r2", no:"q3"},
    r2:{type:"r",cls:"surgical",title:"Parafuso Compressivo — Polo Proximal",
      txt:"Polo proximal: fixação interna com parafuso compressivo (Herbert ou canulado 4 mm) — mesmo sem desvio. Via dorsal percutânea ou aberta.",
      details:[["Parafuso","Herbert ou canulado 4 mm — percutâneo se alinhado"],["Imobilização","Gesso 6 semanas; sem carga completa 3 meses"],["Vascularização","RM pós-op para monitorar necrose avascular"],["Enxerto","Enxerto vascularizado (1,2-ICSRA) se necrose"],["Consolidação","12-24 semanas"]]},
    q3:{type:"q",text:"Fratura do terço médio (cintura do escafoide) com desvio > 1 mm ou angulação DISI > 15°?",
      yes:"r3", no:"q4"},
    r3:{type:"r",cls:"surgical",title:"RAFI — Parafuso Compressivo via Percutânea ou Aberta",
      txt:"Fratura deslocada da cintura: fixação cirúrgica com parafuso compressivo. Percutâneo preferido se boa técnica disponível.",
      details:[["Percutâneo","Via palmar: parafuso de 3,5-4 mm canulado"],["Aberto","Via palmar (Henry FCR) se desvio severo — restaurar comprimento"],["Pós-op","Gesso 4-6 semanas; carga progressiva"],["Taxa de consolidação","90-95% com fixação"]]},
    q4:{type:"q",text:"Fratura não deslocada do terço médio ou distal?",
      yes:"q5", no:"r4"},
    r4:{type:"r",cls:"conservative",title:"Fratura do Polo Distal — Conservador",
      txt:"Polo distal: vascularização abundante. Gesso antebraquial incluindo polegar por 6-8 semanas. Taxa de consolidação > 95%.",
      details:[["Gesso","Antebraquial com polegar 6-8 semanas"],["Controle","RM em 8 semanas se dúvida sobre consolidação"]]},
    q5:{type:"q",text:"Paciente jovem, ativo, e aceita tratamento cirúrgico para retorno mais precoce?",
      yes:"r3", no:"r5"},
    r5:{type:"r",cls:"conservative",title:"Fratura Não Deslocada da Cintura — Gesso",
      txt:"Fratura não deslocada: gesso antebraquial com polegar por 8-12 semanas. Taxa de consolidação > 90% com imobilização adequada.",
      details:[["Gesso","Antebraquial com polegar em extensão leve e desvio radial"],["Duração","8-12 semanas dependendo do RX/TC"],["TC","Para confirmar consolidação antes de liberar carga"]]}}
},});
