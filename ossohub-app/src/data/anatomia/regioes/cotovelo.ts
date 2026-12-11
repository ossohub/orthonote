import type { TemaAnat, TesteExame } from "../types";

// Cotovelo e antebraço — aba ANATOMIA E EXAME FÍSICO.
// Texto em palavras próprias; números (ADM, sensibilidade, especificidade, LR) apenas das fontes citadas.
// figs: "<FONTE> p. <página do PDF>"; o rótulo é a letra/número que o texto cita.

export const TEMAS_COTOVELO: TemaAnat[] = [];

/** Testes desta região: mesmo id do Reider (ef-...) substitui o original; ids novos entram como novos. */
export const TESTES_COTOVELO: TesteExame[] = [
  // ───────────────────────────── Nervo ulnar (túnel cubital) ─────────────────────────────
  {
    id: "ef-cotovelo-tinel",
    regiao: "cotovelo",
    grupo: "Nervo ulnar (túnel cubital)",
    nome: "Sinal de Tinel do nervo ulnar no cotovelo",
    resumo: "Percussão do nervo ulnar no sulco retroepicondilar — a triagem mais simples da neuropatia ulnar no cotovelo.",
    tecnica:
      "Paciente sentado, cotovelo levemente fletido e ombro em discreta abdução para expor a face medial. Localize o nervo entre o epicôndilo medial e o olécrano (cordão mole, pouco mais grosso que um cadarço) e percuta-o com delicadeza com a ponta do dedo médio (Fig. A). Na versão usada nos estudos de acurácia, dão-se 4 a 6 toques logo proximal ao túnel cubital (Fig. B). Compare com o lado oposto.",
    positivo:
      "Choque ou parestesia que irradia do ponto percutido para a face ulnar do antebraço e para o 4º e 5º dedos. Indica irritação do nervo ulnar: compressão na entrada do flexor ulnar do carpo (túnel cubital), apoio prolongado sobre o cotovelo, subluxação habitual do nervo sobre o epicôndilo ou tração por cúbito valgo/instabilidade em valgo.",
    negativo: "Desconforto local leve, sem irradiação distal — resposta comum em nervo normal.",
    alerta:
      "Percussão forte dói até em nervo sadio, e a repetição pode lesá-lo. Tinel positivo é frequente em assintomáticos (48 de 204 cotovelos normais numa série citada por Cook) — nunca diagnostique só com ele; associe flexão/compressão, sensibilidade e força dos músculos ulnares.",
    acuracia:
      "Sens 0,70; esp 0,98; LR+ 35; LR− 0,31 (pacientes com túnel cubital confirmado por eletroneuromiografia × controles assintomáticos; NETTEREX p. 547). O desenho com controles sadios tende a inflar a especificidade.",
    figs: [
      { ref: "REIDER p. 95", rotulo: "A" },
      { ref: "NETTEREX p. 548", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 86-87" },
      { f: "NETTEREX", ref: "cap. 10, p. 547-548" },
      { f: "CLINTEST", ref: "cap. 3, p. 152" },
      { f: "COOK", ref: "cap. 7, p. 237" },
    ],
  },
  {
    id: "ef-cotovelo-ulnar-instabilidade",
    regiao: "cotovelo",
    grupo: "Nervo ulnar (túnel cubital)",
    nome: "Teste de instabilidade (subluxação) do nervo ulnar",
    resumo: "Palpação dinâmica do nervo no sulco durante a flexo-extensão para detectar subluxação anterior sobre o epicôndilo medial.",
    tecnica:
      "Com toque leve e constante, palpe o nervo ulnar entre o epicôndilo medial e o olécrano enquanto flexiona e estende passivamente o cotovelo do paciente em todo o arco (Fig. A).",
    positivo:
      "O nervo escorrega para a frente, por cima do epicôndilo, durante a flexão — em geral com um estalo suave palpável. Indica nervo ulnar instável (subluxação/luxação), causa de irritação por atrito; em arremessador, procure instabilidade em valgo associada.",
    negativo: "O nervo permanece no sulco durante todo o arco, sem deslizamento palpável.",
    alerta:
      "Pressão excessiva impede o nervo de se deslocar e gera falso-negativo. Diferencie do ressalto da cabeça medial do tríceps, que estala mais posterior e proximal.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 95", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 3, p. 87" }],
  },
  {
    id: "ef-cotovelo-flexao-cubital",
    regiao: "cotovelo",
    grupo: "Nervo ulnar (túnel cubital)",
    nome: "Teste de flexão do cotovelo (síndrome do túnel cubital)",
    resumo: "Flexão máxima sustentada aumenta a tração e a pressão sobre o nervo ulnar no túnel cubital.",
    tecnica:
      "O examinador flete passivamente o cotovelo do paciente ao máximo e mantém a posição por 1 minuto ou mais (Fig. A). Variantes publicadas: antebraço em supinação total e punho neutro por 60 s (versão com melhor acurácia); punho estendido por 3 min; punho fletido por até 5 min, com o paciente mantendo a posição ativamente (Fig. B).",
    positivo:
      "Parestesia progressiva no 5º dedo e na metade ulnar do 4º (às vezes dor na face medial do antebraço). Sugere síndrome do túnel cubital; acrescentar pressão digital sobre o nervo transforma o teste no de compressão ulnar (mais sensível).",
    negativo: "Nenhuma parestesia após o tempo completo de flexão.",
    alerta:
      "Não encerre antes do tempo — os sintomas surgem aos poucos. Há positivos em normais: 7% a 13% conforme a variante (punho estendido e/ou ombro abduzido), numa série de cotovelos sem queixa citada por Cook.",
    acuracia:
      "Flexão máxima + supinação total + punho neutro por 60 s: sens 0,75; esp 0,99; LR+ 75; LR− 0,25. Flexão com punho em extensão por 10 s: sens 0,60; esp 1,00; LR− 0,40 (NETTEREX p. 547; referência eletrodiagnóstica).",
    figs: [
      { ref: "REIDER p. 100", rotulo: "A" },
      { ref: "CLINTEST p. 152", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 91-92" },
      { f: "NETTEREX", ref: "cap. 10, p. 547" },
      { f: "COOK", ref: "cap. 7, p. 235-236" },
      { f: "CLINTEST", ref: "cap. 3, p. 152-153" },
    ],
  },
  {
    id: "ef-cotovelo-compressao-ulnar",
    regiao: "cotovelo",
    grupo: "Nervo ulnar (túnel cubital)",
    nome: "Teste de compressão do nervo ulnar (flexão + pressão)",
    resumo: "Soma a flexão máxima sustentada à pressão digital direta sobre o nervo no túnel cubital — o teste provocativo mais acurado para túnel cubital.",
    tecnica:
      "Com o cotovelo em flexão máxima (antebraço supinado), o examinador apoia dois dedos sobre o nervo ulnar logo proximal ao túnel cubital e mantém pressão firme por 60 s (Fig. A). Variante só com pressão: cotovelo a 20° de flexão e antebraço supinado, mesma pressão por 60 s.",
    positivo: "Reprodução ou aumento das parestesias no 5º dedo e na metade ulnar do 4º. Sugere síndrome do túnel cubital.",
    negativo: "Nenhuma parestesia após 60 s de flexão com pressão.",
    alerta:
      "É a soma dos dois estímulos (tração em flexão + compressão) que dá a sensibilidade. Pressione sobre o nervo, não sobre o epicôndilo — dor óssea local não tem valor.",
    acuracia:
      "Flexão + pressão: sens 0,98; esp 0,95; LR+ 19,6; LR− 0,02. Pressão isolada (20° de flexão): sens 0,89; esp 0,98; LR+ 44,5; LR− 0,11 (NETTEREX p. 547; referência eletrodiagnóstica, controles assintomáticos). Cook recomenda cautela pelo risco de viés dos estudos.",
    figs: [{ ref: "REIDER p. 100", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 92" },
      { f: "NETTEREX", ref: "cap. 10, p. 547" },
      { f: "COOK", ref: "cap. 7, p. 235" },
    ],
  },
  {
    id: "ef-cotovelo-rotacao-interna-ombro",
    regiao: "cotovelo",
    grupo: "Nervo ulnar (túnel cubital)",
    nome: "Teste de rotação interna do ombro (túnel cubital)",
    resumo: "Posição que soma flexão do cotovelo e rotação interna do ombro para tensionar o nervo ulnar no cotovelo.",
    tecnica:
      "Ombro a 90° de abdução, rotação interna máxima e 10° de flexão; cotovelo a 90° de flexão; antebraço e punho neutros; dedos totalmente estendidos. O paciente mantém a posição por 10 s (Fig. A).",
    positivo: "Sintomas no território do nervo ulnar (4º–5º dedos, borda ulnar da mão) durante a manutenção da posição.",
    negativo: "Nenhum sintoma ulnar em 10 s.",
    alerta:
      "Estudo único que incluiu também pacientes com radiculopatia cervical — ainda assim, sintomas ulnares nesta posição não excluem doença proximal; complete com o exame cervical.",
    acuracia:
      "Sens 0,80; esp 1,00; LR− 0,20 (93 indivíduos: túnel cubital confirmado por eletroneuromiografia, outras neuropatias e assintomáticos; NETTEREX p. 547).",
    figs: [{ ref: "NETTEREX p. 548", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 10, p. 547-548" }],
  },
  {
    id: "ef-cotovelo-bouvier",
    regiao: "cotovelo",
    grupo: "Nervo ulnar (túnel cubital)",
    nome: "Teste de Bouvier (garra ulnar)",
    resumo: "Na mão em garra ulnar, bloquear a hiperextensão das MCF mostra se o aparelho extensor consegue estender as interfalângicas.",
    tecnica:
      "Diante da garra ulnar — hiperextensão das MCF com flexão das IFP do 4º e 5º dedos (Fig. A) — o examinador impede passivamente a hiperextensão das MCF e pede ao paciente que estenda ativamente as IFP (Fig. B).",
    positivo:
      "Com as MCF bloqueadas, as IFP estendem por completo: a garra decorre da paralisia intrínseca (lumbricais/interósseos), com extensor extrínseco competente — Bouvier positivo, favorável a transferência estática/capsulodese.",
    negativo:
      "Mesmo com as MCF bloqueadas as IFP não estendem — aparelho extensor insuficiente ou contratura articular; o reequilíbrio exigirá procedimento dinâmico.",
    alerta:
      "A garra costuma ser menos acentuada na lesão alta (no cotovelo) que na baixa (no punho), porque o flexor profundo do 4º e 5º dedos também está paralisado. Fraqueza do flexor profundo do 5º dedo e do flexor ulnar do carpo localiza a lesão proximal ao punho.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [
      { ref: "REIDER p. 100", rotulo: "A" },
      { ref: "REIDER p. 100", rotulo: "B" },
    ],
    fontes: [{ f: "REIDER", ref: "cap. 3, p. 92-93" }],
  },

  // ───────────────────────────── Nervo radial / NIP ─────────────────────────────
  {
    id: "ef-cotovelo-extensao-dedo-longo",
    regiao: "cotovelo",
    grupo: "Nervo radial / NIP (túnel radial)",
    nome: "Teste de extensão resistida do dedo médio (túnel radial)",
    resumo: "Extensão resistida do 3º dedo carrega o extensor radial curto do carpo, cuja borda tendínea comprime o NIP no túnel radial.",
    tecnica:
      "Paciente com todos os dedos estendidos e punho em cerca de 30° de extensão. O examinador pressiona o dorso do dedo médio tentando fletir a MCF enquanto o paciente resiste (Fig. A).",
    positivo:
      "Reproduz a dor habitual na região do túnel radial (massa extensora proximal). Reforça síndrome do túnel radial (NIP sob o arco de Frohse).",
    negativo: "Sem dor durante a extensão resistida do dedo médio.",
    alerta:
      "Pode doer também na epicondilite lateral (é a mesma manobra do teste de Maudsley). Diferencie pela dor máxima à palpação: logo distal ao epicôndilo lateral na epicondilite; cerca de 4 dedos transversos distal a ele no túnel radial.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 101", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 3, p. 92-93" }],
  },
  {
    id: "ef-cotovelo-compressao-supinador",
    regiao: "cotovelo",
    grupo: "Nervo radial / NIP (túnel radial)",
    nome: "Palpação do arco de Frohse / teste de compressão do supinador",
    resumo: "Pressão sobre o NIP na borda proximal do supinador, isolada ou somada à prono-supinação resistida.",
    tecnica:
      "Antebraço relaxado e pronado. Alinhe quatro dedos sobre a massa extensora a partir do epicôndilo lateral: o indicador cai sobre o arco de Frohse; pressione nesse ponto (Fig. A). Variante de Buckup: palpe o sulco lateral ao extensor radial do carpo, distal ao epicôndilo, enquanto a outra mão resiste à pronação e à supinação ativas (Fig. B).",
    positivo:
      "Reproduz a dor profunda na massa extensora proximal, que aumenta com a prono-supinação resistida. Sugere compressão do ramo profundo do radial/NIP no supinador (síndrome do túnel radial). Fraqueza de extensão das MCF (exceto polegar) indica paralisia do NIP.",
    negativo: "Sem dor no ponto do arco de Frohse e sem piora com a rotação resistida.",
    alerta:
      "O ponto doloroso fica mais distal e anterior que o da epicondilite lateral (esta dói até 1 dedo transverso do epicôndilo). Causas de compressão incluem fibrose do supinador, fratura da cabeça do rádio e tumores de partes moles.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [
      { ref: "REIDER p. 92", rotulo: "A" },
      { ref: "CLINTEST p. 153", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 83-84 (PDF 91-92)" },
      { f: "CLINTEST", ref: "cap. 3, p. 153" },
      { f: "SHULTZ", ref: "cap. 13, p. 323" },
    ],
  },

  // ───────────────────────────── Nervo mediano proximal ─────────────────────────────
  {
    id: "ef-cotovelo-compressao-pronador",
    regiao: "cotovelo",
    grupo: "Nervo mediano proximal",
    nome: "Teste de compressão do pronador (síndrome do pronador)",
    resumo: "Pressão sobre o pronador redondo durante pronação resistida — a triagem mais confiável da compressão do mediano entre as cabeças do pronador.",
    tecnica:
      "Posicione como no teste de força de pronação (cotovelo a 90°, braço junto ao tronco). Uma mão resiste à pronação; o polegar da outra pressiona firme a massa pronadora cerca de 3 dedos transversos distal à prega do cotovelo (Fig. A). Complemento: resistir à pronação por 60 s ou mais. Para compressão no lacerto fibroso, resistir de forma prolongada à flexão do cotovelo com supinação.",
    positivo:
      "Reprodução da dor vaga no antebraço proximal e/ou parestesias no território do mediano (polegar, indicador, médio). Sugere síndrome do pronador. Se os sintomas surgem com flexão+supinação resistidas, suspeite do lacerto fibroso; com flexão resistida da IFP do dedo médio, da arcada do flexor superficial.",
    negativo: "Sem reprodução de sintomas com a pressão nem com a pronação prolongada.",
    alerta:
      "Diferencie do túnel do carpo: na síndrome do pronador o ramo cutâneo palmar (que sai antes do carpo) também é afetado — a sensibilidade da base da eminência tênar fica alterada; no túnel do carpo ela é poupada. Fraqueza, quando existe, é variável.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 91", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 82-83, 90, 93 (PDF 90-91, 98, 101)" },
      { f: "SHULTZ", ref: "cap. 13, p. 322-323" },
      { f: "NETTERMSK", ref: "cap. 10, p. 263" },
    ],
  },
  {
    id: "ef-cotovelo-flexao-dedo-longo",
    regiao: "cotovelo",
    grupo: "Nervo mediano proximal",
    nome: "Teste de flexão resistida da IFP do dedo médio (arcada do flexor superficial)",
    resumo: "Carrega o flexor superficial dos dedos para provocar compressão do mediano pela arcada de origem desse músculo.",
    tecnica:
      "Antebraço supinado, o paciente flete os dedos. O examinador engancha o próprio dedo sob a falange média do dedo médio e tenta estender a IFP enquanto o paciente resiste com força máxima (Fig. A).",
    positivo: "Reproduz a dor e/ou parestesias habituais. Sugere compressão do nervo mediano pela arcada do flexor superficial dos dedos.",
    negativo: "Sem reprodução de sintomas.",
    alerta: "Mantenha o antebraço supinado durante todo o teste. Interprete junto com os testes do pronador e do lacerto fibroso — os três sítios se sobrepõem clinicamente.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 102", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 3, p. 93-94" }],
  },
  {
    id: "ef-cotovelo-ain",
    regiao: "cotovelo",
    grupo: "Nervo mediano proximal",
    nome: "Sinal do “O” (Kiloh-Nevin) — nervo interósseo anterior",
    resumo: "Pinça polpa a polpa entre polegar e indicador testa o flexor longo do polegar e o flexor profundo do indicador (NIA).",
    tecnica:
      "Peça um “O” firme, pinçando as pontas do polegar e do indicador. O examinador engancha os próprios indicadores dentro do “O” e tenta abri-lo (Fig. A). Compare com a outra mão. Para o pronador quadrado (também do NIA), teste a força de pronação com o cotovelo em flexão total, o que tira vantagem do pronador redondo.",
    positivo:
      "O “O” se desfaz com facilidade ou o paciente não consegue fletir a IFD do indicador e a IF do polegar, formando uma pinça achatada (polpa com polpa, em “gota”). Indica fraqueza do flexor longo do polegar e do flexor profundo do indicador — síndrome do nervo interósseo anterior, que não tem déficit sensitivo.",
    negativo: "O “O” se mantém redondo e firme, com força simétrica.",
    alerta:
      "Se além disso houver fraqueza da flexão do punho e dos dedos e perda sensitiva, a lesão é do tronco do mediano: na lesão proximal ao cotovelo, a tentativa de fechar a mão produz a mão em bênção (Fig. B). Ruptura tendínea do flexor longo do polegar simula NIA — verifique o efeito tenodese.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [
      { ref: "REIDER p. 102", rotulo: "A" },
      { ref: "REIDER p. 102", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 94" },
      { f: "NETTERMSK", ref: "cap. 10, p. 263" },
    ],
  },

  // ───────────────────────────── Epicondilite lateral ─────────────────────────────
  {
    id: "ef-cotovelo-extensao-punho-resistida",
    regiao: "cotovelo",
    grupo: "Epicondilite lateral",
    nome: "Extensão resistida do punho (epicondilite lateral)",
    resumo: "Contração resistida dos extensores do punho carrega a origem extensora comum (sobretudo o extensor radial curto do carpo).",
    tecnica:
      "O examinador apoia o antebraço do paciente, que fecha a mão e estende o punho; o paciente mantém a extensão enquanto o examinador empurra o dorso da mão para fletir o punho (Fig. A, painel A). Com o antebraço apoiado na maca, uma mão fica livre para comprimir a origem extensora durante a resistência (Fig. A, painel B).",
    positivo: "Reproduz ou aumenta a dor lateral do cotovelo, logo distal ao epicôndilo. Sugere tendinopatia da origem extensora (epicondilite lateral).",
    negativo: "Sem dor durante a extensão resistida.",
    alerta:
      "Teste primeiro a resistência e depois a resistência com compressão, para separar dor de contração de dor à palpação. Dor 4 dedos transversos distal ao epicôndilo aponta para túnel radial.",
    acuracia: "Sem estudo de acurácia diagnóstica (COOK p. 247; MSKHAND p. 301) — os testes de epicondilite são de consenso.",
    figs: [{ ref: "REIDER p. 103", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 94-95" },
      { f: "COOK", ref: "cap. 7, p. 235" },
      { f: "MSKHAND", ref: "cap. 10, p. 288" },
    ],
  },
  {
    id: "ef-cotovelo-cozen",
    regiao: "cotovelo",
    grupo: "Epicondilite lateral",
    nome: "Teste de Cozen",
    resumo: "Extensão resistida do punho com antebraço pronado e desvio radial, palpando o epicôndilo lateral.",
    tecnica:
      "Paciente sentado. O polegar do examinador fica sobre o epicôndilo lateral, estabilizando o cotovelo; o paciente fecha a mão com antebraço pronado e punho em desvio radial e estende o punho contra a resistência da outra mão do examinador, apoiada no dorso da mão fechada (Fig. A). Alternativa: o paciente mantém o punho estendido e o examinador tenta fleti-lo.",
    positivo: "Dor localizada no epicôndilo lateral ou na massa extensora. Sugere epicondilite lateral.",
    negativo: "Sem dor no epicôndilo durante a extensão resistida.",
    alerta: "Estabilize bem o cotovelo; a pronação com desvio radial põe em tensão máxima o extensor radial curto do carpo.",
    acuracia: "Sem estudo de acurácia diagnóstica (COOK p. 245-247).",
    figs: [{ ref: "CLINTEST p. 149", rotulo: "A" }],
    fontes: [
      { f: "CLINTEST", ref: "cap. 3, p. 149-150" },
      { f: "COOK", ref: "cap. 7, p. 245" },
    ],
  },
  {
    id: "ef-cotovelo-mill",
    regiao: "cotovelo",
    grupo: "Epicondilite lateral",
    nome: "Teste de Mill (estiramento passivo dos extensores)",
    resumo: "Alongamento passivo máximo da origem extensora: cotovelo estendido, antebraço pronado e punho fletido.",
    tecnica:
      "Clássico: paciente sentado, cotovelo em extensão total; o examinador prona passivamente o antebraço e leva o punho (e os dedos) à flexão máxima. Variante descrita por Buckup: cotovelo fletido, antebraço levemente pronado e punho em leve extensão; o paciente supina contra a resistência do examinador, que segura o antebraço distal (Fig. A).",
    positivo: "Dor no epicôndilo lateral e/ou nos extensores laterais. Sugere epicondilite lateral.",
    negativo: "Alongamento indolor e com amplitude simétrica.",
    alerta:
      "A posição clássica também tensiona o nervo radial: se positiva, acrescente sensibilizadores neurais (depressão da cintura escapular) para separar componente neural de tendíneo.",
    acuracia: "Sem estudo de acurácia diagnóstica (COOK p. 246; MSKHAND p. 299).",
    figs: [{ ref: "CLINTEST p. 148", rotulo: "A" }],
    fontes: [
      { f: "COOK", ref: "cap. 7, p. 246" },
      { f: "MSKHAND", ref: "cap. 10, p. 286, 288" },
      { f: "CLINTEST", ref: "cap. 3, p. 148" },
    ],
  },
  {
    id: "ef-cotovelo-maudsley",
    regiao: "cotovelo",
    grupo: "Epicondilite lateral",
    nome: "Teste de Maudsley (extensão resistida do 3º dedo)",
    resumo: "Extensão resistida do dedo médio carrega o extensor dos dedos e o extensor radial curto do carpo na origem lateral.",
    tecnica:
      "Paciente sentado, cotovelo estendido, punho e dedos estendidos. O examinador resiste à extensão do dedo médio na falange proximal (mesma manobra do teste de extensão do dedo médio do túnel radial — Fig. A).",
    positivo: "Dor no epicôndilo lateral. Sugere epicondilite lateral.",
    negativo: "Sem dor lateral.",
    alerta:
      "Positivo também na síndrome do túnel radial. Localize a dor: junto ao epicôndilo = epicondilite; cerca de 4 dedos transversos distal = túnel radial.",
    acuracia: "Sem estudo de acurácia diagnóstica (COOK p. 246-247).",
    figs: [{ ref: "REIDER p. 101", rotulo: "A" }],
    fontes: [
      { f: "COOK", ref: "cap. 7, p. 245-246" },
      { f: "REIDER", ref: "cap. 3, p. 93" },
    ],
  },
  {
    id: "ef-cotovelo-cadeira",
    regiao: "cotovelo",
    grupo: "Epicondilite lateral",
    nome: "Teste da cadeira",
    resumo: "Teste funcional: levantar uma cadeira com o cotovelo estendido e o antebraço pronado.",
    tecnica: "O paciente levanta uma cadeira pelo encosto com o braço estendido e o antebraço em pronação (Fig. A).",
    positivo: "Dor no epicôndilo lateral e na origem dos extensores. Sugere epicondilite lateral.",
    negativo: "Levanta a cadeira sem dor.",
    alerta: "Teste funcional, pouco específico; útil para acompanhar a evolução e o retorno à atividade.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "CLINTEST p. 146", rotulo: "A" }],
    fontes: [{ f: "CLINTEST", ref: "cap. 3, p. 146" }],
  },

  // ───────────────────────────── Epicondilite medial / apófise ─────────────────────────────
  {
    id: "ef-cotovelo-flexao-punho-resistida",
    regiao: "cotovelo",
    grupo: "Epicondilite medial",
    nome: "Flexão resistida do punho (epicondilite medial)",
    resumo: "Contração resistida dos flexores do punho carrega a origem flexo-pronadora no epicôndilo medial.",
    tecnica:
      "O examinador apoia o antebraço; o paciente fecha a mão, flete o punho e mantém a flexão enquanto o examinador tenta estendê-lo (Fig. A). Com o antebraço apoiado na maca, palpe a origem flexo-pronadora com uma mão enquanto resiste com a outra.",
    positivo: "Reproduz a dor medial, logo distal ao epicôndilo. Sugere epicondilite medial (tendinopatia flexo-pronadora).",
    negativo: "Sem dor medial.",
    alerta: "Se equívoco, faça a pronação excêntrica resistida, que reproduz melhor a dor. Dor medial no arremessador: diferencie de lesão do LCM (palpação do feixe anterior, moving valgus).",
    acuracia: "Sem estudo de acurácia diagnóstica (COOK p. 247; MSKHAND p. 301).",
    figs: [{ ref: "REIDER p. 103", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 3, p. 95" }],
  },
  {
    id: "ef-cotovelo-pronacao-resistida",
    regiao: "cotovelo",
    grupo: "Epicondilite medial",
    nome: "Pronação excêntrica resistida do antebraço",
    resumo: "Contração excêntrica do pronador redondo — na experiência de Reider, mais confiável que a flexão resistida do punho para epicondilite medial.",
    tecnica:
      "Antebraço em rotação neutra. O examinador segura a mão do paciente com as duas mãos, avisa que vai tentar supiná-la e pede resistência máxima (Fig. A) — o pronador redondo trabalha em contração excêntrica.",
    positivo:
      "Reproduz a dor medial do cotovelo: tendinopatia flexo-pronadora com envolvimento da origem do pronador redondo. Se a queixa é dor surda no antebraço proximal com parestesia no mediano, pense em síndrome do pronador — mantenha a resistência por 60 s ou mais.",
    negativo: "Sem dor medial nem sintomas no mediano.",
    alerta: "Use esta variante excêntrica quando a pronação resistida comum for equívoca.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 104", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 3, p. 95-96" }],
  },
  {
    id: "ef-cotovelo-cozen-reverso",
    regiao: "cotovelo",
    grupo: "Epicondilite medial",
    nome: "Cozen reverso e sinal do golfista",
    resumo: "Flexão resistida do punho com antebraço supinado e palpação do epicôndilo medial; variante com extensão resistida do cotovelo.",
    tecnica:
      "Cozen reverso: paciente sentado, antebraço supinado; o examinador palpa o epicôndilo medial e, com a outra mão no punho, resiste à flexão do punho (Fig. A). Sinal do golfista: cotovelo e punho fletidos; o examinador fixa o braço e resiste quando o paciente tenta estender o cotovelo (Fig. B).",
    positivo: "Dor aguda no epicôndilo medial e na origem dos flexores. Sugere epicondilite medial.",
    negativo: "Sem dor medial.",
    alerta:
      "Estabilize bem o cotovelo: pronação compensatória forçada pode exacerbar compressão do mediano na massa pronadora.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [
      { ref: "CLINTEST p. 150", rotulo: "A" },
      { ref: "CLINTEST p. 151", rotulo: "B" },
    ],
    fontes: [{ f: "CLINTEST", ref: "cap. 3, p. 150-151" }],
  },
  {
    id: "ef-cotovelo-estresse-epicondilo-medial",
    regiao: "cotovelo",
    grupo: "Epicondilite medial",
    nome: "Estresse do epicôndilo medial (apofisite — “cotovelo da liga infantil”)",
    resumo: "Manipulação direta do epicôndilo medial no arremessador esqueleticamente imaturo.",
    tecnica: "O examinador pinça o epicôndilo medial entre polegar e indicador e tenta movê-lo para a frente e para trás (Fig. A).",
    positivo:
      "Dor viva à manipulação, sem mobilidade detectável. Sugere apofisite do epicôndilo medial por tração repetida da massa flexo-pronadora (pré-adolescente/adolescente arremessador). Mobilidade real sugere avulsão.",
    negativo: "Manipulação indolor.",
    alerta: "No esqueleto imaturo a sobrecarga medial agride o osso (apófise) antes do tendão — considere radiografia comparativa.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 93", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 85 (PDF 93)" },
      { f: "SHULTZ", ref: "cap. 13, p. 294" },
    ],
  },

  // ───────────────────────────── Ligamentos e instabilidade ─────────────────────────────
  {
    id: "ef-cotovelo-valgo",
    regiao: "cotovelo",
    grupo: "Ligamentos e instabilidade",
    nome: "Teste de estresse em valgo (LCM)",
    resumo: "Avalia o ligamento colateral medial (ulnar), principal estabilizador ligamentar contra o valgo.",
    tecnica:
      "Ombro em rotação externa máxima (evita que o úmero gire), cotovelo a cerca de 15° de flexão — relaxa a cápsula anterior e desencaixa o olécrano da fossa — e antebraço pronado. O examinador segura o antebraço com as duas mãos ou com uma acima e outra abaixo do cotovelo e aplica valgo suave (Fig. A, seta). Variantes: em extensão total e a 20–30° de flexão, palpando o LCM (Fig. B). Palpe também o feixe anterior do LCM, logo anterior ao nervo ulnar, com 30–60° de flexão (Fig. C).",
    positivo:
      "Os ossos se afastam discretamente sob o estresse e voltam com um “clunk” ao soltar, ou há dor medial. Frouxidão em pronação reflete lesão do feixe anterior do LCM; em supinação, pode ser o LCM anterior ou a porção ulnar do colateral lateral (instabilidade posterolateral).",
    negativo: "Praticamente nenhuma abertura em valgo, simétrica ao outro lado.",
    alerta:
      "Lesão parcial do LCM (arremessador) muitas vezes não abre: valorize a dor à palpação do feixe anterior e use milking/moving valgus. Não deixe o braço girar no ombro — a rotação simula ou mascara a abertura.",
    acuracia:
      "Estresse em valgo a 30°, 60°, 70° e 90° (21 pacientes com lesão crônica do LCM, referência cirúrgica): dor — sens 0,65; esp 0,50; LR+ 1,3; LR− 0,70; frouxidão — sens 0,19; esp 1,0; LR− 0,81 (NETTEREX p. 549). Inferior ao moving valgus.",
    figs: [
      { ref: "REIDER p. 104", rotulo: "A" },
      { ref: "CLINTEST p. 145", rotulo: "B" },
      { ref: "REIDER p. 96", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 87, 96" },
      { f: "NETTEREX", ref: "cap. 10, p. 549" },
      { f: "COOK", ref: "cap. 7, p. 242" },
      { f: "CLINTEST", ref: "cap. 3, p. 144-145" },
    ],
  },
  {
    id: "ef-cotovelo-milking",
    regiao: "cotovelo",
    grupo: "Ligamentos e instabilidade",
    nome: "Manobra da ordenha (milking — O'Brien)",
    resumo: "Valgo aplicado com o cotovelo em flexão total, tracionando o polegar — provoca dor na lesão parcial do LCM.",
    tecnica: "O examinador segura o polegar do paciente e o puxa para trás, levando o cotovelo à flexão total; isso aplica valgo e tensiona o LCM (Fig. A).",
    positivo: "Reproduz a dor medial habitual. Sugere lesão do LCM, inclusive parcial.",
    negativo: "Sem dor medial.",
    alerta:
      "Útil quando o estresse em valgo é equívoco; associe palpação do feixe anterior. A versão dinâmica (moving valgus) tem dados de acurácia e é preferível.",
    acuracia: "Sem estudo de acurácia diagnóstica nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 105", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 3, p. 96-97" }],
  },
  {
    id: "ef-cotovelo-moving-valgus",
    regiao: "cotovelo",
    grupo: "Ligamentos e instabilidade",
    nome: "Moving valgus stress test (O'Driscoll)",
    resumo: "Valgo constante durante extensão rápida do cotovelo, reproduzindo a fase de armação tardia do arremesso — teste de escolha para lesão crônica/parcial do LCM.",
    tecnica:
      "Paciente sentado ou em pé, ombro a 90° de abdução. Com o cotovelo em flexão máxima, aplique valgo moderado até o ombro atingir a rotação externa máxima; mantendo o valgo constante, estenda rapidamente o cotovelo até cerca de 30° (Fig. A). Repita voltando à flexão.",
    positivo:
      "Dor medial reproduzida no arco entre 120° e 70° de flexão (ao estender e, em geral, também ao voltar). Indica insuficiência do LCM — sobretudo lesão crônica ou parcial do arremessador.",
    negativo: "Movimento indolor em todo o arco.",
    alerta:
      "Dor fora desse arco (por exemplo, só na extensão terminal) aponta para impacto posteromedial/sobrecarga em extensão-valgo. Estudo pequeno e quase só com homens (viés de espectro).",
    acuracia:
      "Sens 1,0 (IC 95% 0,81–1,0); esp 0,75 (0,19–0,99); LR+ 4,0; LR− 0,04 — 21 pacientes com dor medial crônica, referência cirúrgica (NETTEREX p. 549; mesmo estudo em SHULTZ p. 314).",
    figs: [{ ref: "NETTEREX p. 549", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 10, p. 549" },
      { f: "SHULTZ", ref: "cap. 13, p. 313-314" },
      { f: "COOK", ref: "cap. 7, p. 240" },
      { f: "MSKHAND", ref: "cap. 10, p. 285" },
    ],
  },
  {
    id: "ef-cotovelo-varo",
    regiao: "cotovelo",
    grupo: "Ligamentos e instabilidade",
    nome: "Teste de estresse em varo (complexo colateral lateral)",
    resumo: "Avalia a frouxidão crônica em varo do complexo ligamentar lateral.",
    tecnica:
      "Igual ao valgo com a força invertida: ombro em rotação interna, uma mão acima e outra abaixo do cotovelo, aplique varo controlado (Fig. A, seta). Teste em extensão total e a 20–30° de flexão, palpando o colateral lateral (Fig. B).",
    positivo:
      "Abertura lateral sob o estresse com retorno em “clunk”, ou dor lateral à distração (e medial à compressão). Sugere frouxidão do complexo colateral lateral.",
    negativo: "Sem abertura, simétrico ao outro lado.",
    alerta:
      "Instabilidade em varo pura é rara; a lesão lateral costuma se expressar como instabilidade rotatória posterolateral — faça o pivot shift. Evite girar o membro inteiro.",
    acuracia: "Nenhum estudo de acurácia publicado para o estresse em varo do cotovelo (NETTEREX p. 533; COOK p. 241).",
    figs: [
      { ref: "REIDER p. 105", rotulo: "A" },
      { ref: "CLINTEST p. 145", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 97" },
      { f: "COOK", ref: "cap. 7, p. 241" },
      { f: "CLINTEST", ref: "cap. 3, p. 144-145" },
      { f: "NETTEREX", ref: "cap. 10, p. 533" },
    ],
  },
  {
    id: "ef-cotovelo-pivot-shift",
    regiao: "cotovelo",
    grupo: "Ligamentos e instabilidade",
    nome: "Pivot shift lateral do cotovelo (instabilidade rotatória posterolateral — O'Driscoll)",
    resumo: "Valgo, compressão axial e supinação durante a flexão subluxam e depois reduzem a articulação na insuficiência do ligamento colateral ulnar lateral (LCUL).",
    tecnica:
      "Decúbito dorsal, ombro fletido acima da cabeça e em rotação externa máxima (bloqueia a rotação do úmero). Antebraço supinado, cotovelo em extensão total. Aplique valgo, compressão axial e torque de supinação e flexione gradualmente (Fig. A): a subluxação posterolateral cresce até cerca de 40° e reduz subitamente com mais flexão. Buckup descreve subluxação a 20–30° e redução a 40–70° (Fig. B).",
    positivo:
      "Acordado: apreensão crescente com a flexão (o paciente sente que o cotovelo vai sair). Sob anestesia: proeminência posterolateral da cabeça do rádio com depressão cutânea logo proximal a ela, seguida de redução palpável e visível (“clunk”). Indica instabilidade rotatória posterolateral.",
    negativo: "Sem apreensão, subluxação ou ressalto em todo o arco.",
    alerta:
      "No paciente acordado o ressalto raramente aparece — a apreensão é o achado útil; o teste sob anestesia é o mais demonstrativo. Faça-o com cuidado: é provocativo e pode luxar.",
    acuracia:
      "Sem estudo de acurácia; a descrição original é uma série de 5 casos com apreensão e subluxação da cabeça do rádio confirmadas sob anestesia (COOK p. 241; MSKHAND p. 286).",
    figs: [
      { ref: "REIDER p. 106", rotulo: "A" },
      { ref: "CLINTEST p. 145", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 3, p. 97-98" },
      { f: "CLINTEST", ref: "cap. 3, p. 145-146" },
      { f: "COOK", ref: "cap. 7, p. 240-241" },
      { f: "MSKHAND", ref: "cap. 10, p. 285-286" },
    ],
  },

  // ───────────────────────────── Bíceps distal ─────────────────────────────
  {
    id: "ef-cotovelo-hook",
    regiao: "cotovelo",
    grupo: "Bíceps distal",
    nome: "Hook test (gancho do bíceps distal — O'Driscoll)",
    resumo: "Tentativa de enganchar o tendão distal do bíceps com o indicador pela borda lateral — tendão íntegro forma um cordão enganchável.",
    tecnica:
      "Paciente sentado ou em pé, cotovelo ativamente fletido a 90° e antebraço em supinação máxima. Pela borda lateral da fossa cubital, o examinador passa o indicador por baixo do tendão, de lateral para medial, tentando enganchá-lo.",
    positivo: "Não há cordão para enganchar (o dedo não entra pelo menos 1 cm sob o tendão). Indica ruptura completa do tendão distal do bíceps.",
    negativo: "Cordão tenso enganchável — tendão inserido.",
    alerta:
      "Enganche por lateral: pela borda medial o examinador encontra o lacerto fibroso (aponeurose bicipital), que pode estar íntegro e simular tendão. Combine com a pronação passiva e o intervalo da prega.",
    acuracia:
      "Sens 0,81; esp 1,0; LR− 0,19 (48 pacientes com suspeita de lesão, referência cirúrgica e/ou RM). Hook test + pronação passiva do antebraço + intervalo da prega do bíceps, todos positivos: sens 1,0; esp 1,0 (NETTEREX p. 551).",
    fontes: [
      { f: "NETTEREX", ref: "cap. 10, p. 551" },
      { f: "COOK", ref: "cap. 7, p. 244" },
    ],
  },
  {
    id: "ef-cotovelo-squeeze-biceps",
    regiao: "cotovelo",
    grupo: "Bíceps distal",
    nome: "Teste de compressão (squeeze) do bíceps",
    resumo: "Análogo do Thompson: apertar o ventre do bíceps deve supinar o antebraço se o tendão distal estiver inserido.",
    tecnica:
      "Paciente sentado, antebraço apoiado no colo, cotovelo a 60–80° de flexão e leve pronação. O examinador aperta firmemente o bíceps com as duas mãos — uma no ventre, outra na junção miotendínea distal.",
    positivo: "Ausência de supinação do antebraço ao apertar. Indica ruptura do tendão distal (ou do ventre) do bíceps.",
    negativo: "O antebraço supina discretamente a cada compressão.",
    alerta: "Compare com o outro lado; a supinação provocada é pequena e exige antebraço relaxado em leve pronação.",
    acuracia:
      "Sens 0,96; esp 1,0; LR− 0,04 (25 pacientes com suspeita de lesão, referência cirúrgica ou RM; NETTEREX p. 550). Amostra só masculina (COOK p. 243).",
    fontes: [
      { f: "NETTEREX", ref: "cap. 10, p. 550" },
      { f: "COOK", ref: "cap. 7, p. 243" },
    ],
  },
  {
    id: "ef-cotovelo-aponeurose-bicipital",
    regiao: "cotovelo",
    grupo: "Bíceps distal",
    nome: "Teste de flexão da aponeurose bicipital (lacerto fibroso)",
    resumo: "Avalia a borda aguda do lacerto fibroso na fossa cubital medial — sua ausência acompanha a ruptura completa com lacerto roto.",
    tecnica:
      "O paciente fecha a mão e flete ativamente o punho com o antebraço supinado; mantendo isso, flete o cotovelo a 75°. O examinador palpa a face medial da fossa cubital procurando a borda fina e afiada da aponeurose (Fig. A).",
    positivo: "Borda da aponeurose não palpável. Sugere ruptura completa do bíceps distal com lesão do lacerto.",
    negativo: "Borda afiada e tensa palpável medialmente.",
    alerta: "Lacerto íntegro não exclui ruptura do tendão (pode manter o coto pouco retraído) — use junto com o hook test.",
    acuracia: "Sens 1,0; esp 0,90; LR+ 10; LR− 0,00 (17 pacientes, referência cirúrgica; NETTEREX p. 550).",
    figs: [{ ref: "NETTEREX p. 552", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 10, p. 550, 552" }],
  },
  {
    id: "ef-cotovelo-intervalo-prega-biceps",
    regiao: "cotovelo",
    grupo: "Bíceps distal",
    nome: "Intervalo (índice) da prega do bíceps",
    resumo: "Mede a retração do ventre: distância entre a prega antecubital e a cúspide distal do bíceps.",
    tecnica:
      "Com o cotovelo e o antebraço em posição padronizada, meça em centímetros a distância da prega antecubital até o ponto mais distal do contorno do ventre do bíceps (Fig. A); compare com o lado são.",
    positivo: "Distância maior que 6 cm (ou claramente maior que a contralateral). Sugere ruptura completa com retração.",
    negativo: "Intervalo menor que 6 cm e simétrico.",
    alerta: "Estudos de baixa qualidade metodológica (COOK p. 243) — não use isoladamente.",
    acuracia: "Sens 0,88; esp 0,50; LR+ 1,76; LR− 0,24 (48 pacientes; NETTEREX p. 551).",
    figs: [{ ref: "NETTEREX p. 552", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 10, p. 551-552" },
      { f: "COOK", ref: "cap. 7, p. 243" },
    ],
  },

  // ───────────────────────────── Fratura (triagem) ─────────────────────────────
  {
    id: "ef-cotovelo-extensao-fratura",
    regiao: "cotovelo",
    grupo: "Trauma (triagem de fratura)",
    nome: "Teste de extensão do cotovelo (triagem de fratura)",
    resumo: "Extensão completa ativa do cotovelo após trauma praticamente exclui fratura que exija conduta.",
    tecnica:
      "Paciente sentado com os braços supinados: flete os ombros a 90° e estende os dois cotovelos ao mesmo tempo; ou, em decúbito dorsal, estende ativamente o cotovelo lesado. Compare com o lado são.",
    positivo: "Extensão menor que a do lado oposto (não trava em extensão). Indica radiografia.",
    negativo: "Extensão completa, simétrica — fratura muito improvável; ainda assim reavalie em 7–10 dias se a dor persistir.",
    alerta:
      "Serve para excluir, não para confirmar (especificidade baixa). Na criança ou com dor óssea localizada (olécrano, cabeça do rádio), radiografe mesmo com teste negativo; fratura sem desvio da cabeça do rádio pode permitir extensão completa.",
    acuracia:
      "Sens 0,97 (IC 0,95–0,98); esp 0,49; LR+ 1,88; LR− 0,06 em 2.127 adultos e crianças no pronto-socorro; outros estudos: sens 0,91–0,97, esp 0,69–0,70, LR− 0,04–0,13 (NETTEREX p. 546).",
    fontes: [
      { f: "NETTEREX", ref: "cap. 10, p. 546" },
      { f: "COOK", ref: "cap. 7, p. 238" },
      { f: "MSKHAND", ref: "cap. 10, p. 279" },
    ],
  },
];
