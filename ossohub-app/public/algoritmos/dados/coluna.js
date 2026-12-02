/* Dados clínicos dos algoritmos — região: coluna. Texto idêntico ao que estava em algoritmos.html. */
var ALGS = ALGS || {};
Object.assign(ALGS, {

// ═══════════════════════════════════════
// COLUNA VERTEBRAL
// ═══════════════════════════════════════
libera_coluna_cerv:{
  region:"coluna", num:"RWA Alg.47-1",
  title:"Liberação da Coluna Cervical no Trauma",
  src:"Rockwood Adults 10ª ed. · Cap. 47",
  icon:"🧱", tags:["e","c"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Paciente alerta, cooperativo, sem alteração do sensório (GCS 15)?",
      ctx:"Paciente sonolento, intoxicado, com TCE ou entubado NÃO pode ser liberado clinicamente.",
      yes:"q2", no:"q7"},
    q2:{type:"q",text:"Ausência de dor cervical à palpação e sem déficit neurológico?",
      ctx:"Critérios NEXUS: dor à palpação da linha média posterior cervical = colarinho e imagem.",
      yes:"q3", no:"q5"},
    q3:{type:"q",text:"Ausência de distracting injury (fratura de ossos longos, lesão torácica, abdominal, etc.)?",
      yes:"r1", no:"q4"},
    r1:{type:"r",cls:"conservative",title:"Liberação Clínica — Sem Imagem Necessária",
      txt:"Critérios NEXUS negativos em paciente alerta: coluna cervical liberada clinicamente. Remover colarinho.",
      details:[["NEXUS","GCS 15, sem dor cervical, sem déficit, sem distração, sem intoxicação"],["Liberação","Clínica — sem RX/TC necessário"],["Regra Canadense","Alternativa válida: mecanismo baixo + faixa etária 16-65 + ausência de parestesias"]]},
    q4:{type:"q",text:"Mecanismo de baixo risco (não axial, não de alta velocidade) e paciente capaz de girar o pescoço 45° bilateralmente?",
      yes:"r1", no:"q5"},
    q5:{type:"q",text:"TC da coluna cervical disponível (padrão atual)?",
      ctx:"TC multicorte substituiu RX simples no trauma de alta energia. Sensibilidade > 99%.",
      yes:"q6", no:"r2"},
    r2:{type:"r",cls:"conservative",title:"RX em 3 Incidências — Manter Colarinho",
      txt:"TC indisponível: RX AP, Lateral e AP da abertura da boca (odontoide). Manter colarinho rígido até avaliação radiológica.",
      details:[["RX","AP + Lateral + Odontoide (3 incidências obrigatórias)"],["C7-T1","Obrigatória visualização da junção C7-T1"],["Se inadequado","RM ou manter colarinho 48h"]]},
    q6:{type:"q",text:"TC cervical sem alterações ósseas?",
      yes:"q8", no:"r3"},
    r3:{type:"r",cls:"emergency",title:"TC Anormal — Avaliação Especializada + Manutenção do Colarinho",
      txt:"Qualquer achado na TC: manter colarinho, neurocirurgia/ortopedia de coluna, RM complementar se suspeita de lesão ligamentar.",
      details:[["RM","Indicada se déficit neurológico ou suspeita de lesão disco-ligamentar"],["Consulta","Neurocirurgia ou ortopedia de coluna"],["Colarinho","Rígido até definição do especialista"]]},
    q8:{type:"q",text:"TC normal mas paciente com dor cervical persistente ou mecanismo de alta energia?",
      yes:"r4", no:"r1"},
    r4:{type:"r",cls:"conservative",title:"RM Cervical Complementar para Lesão Ligamentar",
      txt:"TC normal + sintomas persistentes: RM para afastar lesão disco-ligamentar oculta (SCIWORA, injúria ligamentar pura).",
      details:[["RM","Protocolo STIR + T2 para lesão ligamentar e medular"],["Se RM normal","Liberação com colarinho macio 2-4 semanas (sintomático)"],["Flexão-extensão","Apenas em paciente alerta, após 2 semanas se dúvida"]]},
    q7:{type:"q",text:"Paciente inconsciente, entubado ou com GCS < 15?",
      yes:"r5", no:"r5"},
    r5:{type:"r",cls:"conservative",title:"TC Obrigatória — Colarinho Mantido Até Liberação",
      txt:"Paciente sem condições de avaliação clínica: TC multicorte obrigatória. Se TC normal: RM para lesão ligamentar. Colarinho removido apenas após protocolo completo.",
      details:[["TC","Toda a coluna cervical em cortes finos"],["Se TC normal","RM STIR cervical para ligamentos"],["Colarinho","Manter até avaliação completa (TC + RM se indicado)"]]}}
},

frat_toracolombar:{
  region:"coluna", num:"RWA Cap.49 · TLICS",
  title:"Fratura Toracolombar — Score TLICS",
  src:"Rockwood Adults 10ª ed. · Cap. 49",
  icon:"🧱", tags:["c","s","sm"],
  start:"q1",
  nodes:{
    q1:{type:"q",text:"Calcular o Score TLICS (Thoracolumbar Injury Classification and Severity Score)",
      ctx:"TLICS avalia 3 domínios: (A) Morfologia da fratura; (B) Integridade do complexo ligamentar posterior (CLP); (C) Status neurológico.",
      type:"multi", options:[
        {label:"Score TLICS ≤ 3", desc:"Soma dos 3 domínios: morfologia + CLP + neurologia", next:"r1"},
        {label:"Score TLICS = 4", desc:"Indeterminado — decisão individualizada", next:"r2"},
        {label:"Score TLICS ≥ 5", desc:"Indica cirurgia", next:"q2"}
      ]},
    r1:{type:"r",cls:"conservative",title:"TLICS ≤ 3 — Tratamento Conservador",
      txt:"Fratura estável: colete TLSO por 8-12 semanas (ou mobilização precoce sem colete em fraturas por compressão simples). Deambulação precoce.",
      details:[["Compressão simples < 50%","Sem colete; deambulação com dor como guia"],["Compressão > 50% ou lesão CLP parcial","TLSO 8-12 semanas"],["Controle","RX em posição ortostática 6 semanas"],["Fisio","Programa de estabilização lombar"]]},
    r2:{type:"r",cls:"conservative",title:"TLICS = 4 — Decisão Individualizada",
      txt:"Score 4 é zona de indecisão. Avaliar individualmente: paciente jovem ativo com lesão CLP suspeita → tendência cirúrgica. Idoso frágil com lesão neurológica incompleta → conservador.",
      details:[["Jovem ativo","Tendência à cirurgia se CLP lesado"],["Idoso frágil","Conservador com TLSO"],["RM","Obrigatória para definir CLP e avaliação da medula"],["Decisão","Neurocirurgia/coluna"]]},
    q2:{type:"q",text:"Déficit neurológico completo abaixo do nível de lesão (ASIA A)?",
      ctx:"Lesão completa: objetivos são estabilização, posicionamento e prevenção de complicações.",
      yes:"r3", no:"q3"},
    r3:{type:"r",cls:"surgical-major",title:"Fixação Cirúrgica — Estabilização e Posicionamento",
      txt:"Lesão completa ASIA A: cirurgia para estabilização e facilitar cuidados/reabilitação. Descompressão tem benefício questionável mas pode melhorar nível da lesão.",
      details:[["Objetivos","Estabilização + posicionamento + prevenção de úlceras"],["Descompressão","Discutível; pode melhorar 1-2 níveis neurológicos"],["Corticóide","Não recomendado rotineiramente (NASCIS III)"],["Timing","< 24h nas lesões incompletas progressivas"]]},
    q3:{type:"q",text:"Lesão neurológica incompleta ou cauda equina?",
      yes:"r4", no:"r5"},
    r4:{type:"r",cls:"emergency",title:"Cirurgia Urgente — Descompressão em < 24h",
      txt:"Lesão incompleta ou síndrome da cauda equina: descompressão cirúrgica precoce (< 24h) melhora prognóstico neurológico. Evidência nível I-II.",
      details:[["Timing","< 24h — especialmente na síndrome da cauda equina"],["Acesso","Posterior com pedicular screws + descompressão direta"],["Instrumentação","Fusão curta (2 níveis acima e abaixo)"],["UTI","Manejo da pressão arterial (PAM > 85 mmHg por 7 dias)"]]},
    r5:{type:"r",cls:"surgical-major",title:"Cirurgia Eletiva — Estabilização Posterior",
      txt:"TLICS ≥ 5 sem déficit: cirurgia para estabilização da coluna instável. Fusão posterior percutânea ou aberta.",
      details:[["Fusão","2 níveis acima e abaixo (para explosão); 1 nível em disrupção pura"],["Percutânea","Preferida em lesões sem componente neurológico"],["Timing","48-72h (após estabilização clínica)"]]}}
},});
