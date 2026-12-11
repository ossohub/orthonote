import type { TemaAnat, TesteExame } from "../types";

// Aba ANATOMIA E EXAME FÍSICO — Joelho.
// Texto em palavras próprias. Números (sens./esp./LR, graus, distâncias) somente das fontes citadas.
// figs: "<FONTE> p. <página do PDF>"; o rótulo é a letra citada no texto — "(Fig. A)".
// Referências de página em `fontes`: REIDER e COOK/CLINTEST = página impressa do livro (PDF entre parênteses quando útil);
// NETTEREX, SHULTZ, NETTERMSK e AIDS = página do PDF.

export const TEMAS_JOELHO: TemaAnat[] = [];

/** Testes desta região: mesmo id do Reider (ef-...) substitui o original; ids novos entram como novos. */
export const TESTES_JOELHO: TesteExame[] = [
  // ───────────────────────────── DERRAME ARTICULAR ─────────────────────────────
  {
    id: "ef-joelho-onda-fluido-visivel",
    regiao: "joelho",
    grupo: "Derrame articular",
    nome: "Onda de líquido visível (sinal da onda / stroke test)",
    resumo: "Detecta derrame pequeno, que ainda não produz balotamento: o líquido é ordenhado para um lado e se vê voltar às goteiras parapatelares.",
    tecnica:
      "Decúbito dorsal, joelho estendido e quadríceps relaxado. 1) Com polegar de um lado e indicador/médio do outro, comprima as goteiras medial e lateral da patela, empurrando o líquido para a bolsa suprapatelar. 2) Retire rapidamente essa mão. 3) Com a outra mão, comprima com firmeza a bolsa suprapatelar e observe as goteiras (Fig. A — sequência de três quadros; a seta do último mostra o abaulamento). Variante (stroke test): ordenhe o lado medial de baixo para cima 2–3 vezes e depois deslize a mão de cima para baixo pela face lateral, olhando o lado medial.",
    positivo:
      "Uma onda de líquido reaparece e abaula a goteira parapatelar (em geral medial) logo após a compressão suprapatelar. Indica derrame de pequeno volume. Na graduação do stroke test: zero (sem onda), traço, 1+, 2+ (o líquido volta sozinho) e 3+ (não se consegue deslocar o líquido).",
    negativo: "Goteiras permanecem planas após a compressão.",
    alerta:
      "Repita a manobra — a onda pode não aparecer na primeira tentativa. Pouco útil no obeso, em que a gordura apaga as goteiras; nesse caso use a onda palpável (ef-joelho-onda-fluido-palpavel).",
    acuracia:
      "Stroke test: concordância interexaminador κ = 0,64 (IC 0,54–0,81) em 75 pacientes ambulatoriais (NETTEREX p. 352). Sem estudo de sensibilidade/especificidade nas fontes.",
    figs: [{ ref: "REIDER p. 234", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 225-226 (Fig. 6-43)" },
      { f: "NETTEREX", ref: "cap. 7, p. 352" },
    ],
  },
  {
    id: "ef-joelho-onda-fluido-palpavel",
    regiao: "joelho",
    grupo: "Derrame articular",
    nome: "Onda de líquido palpável",
    resumo: "Versão tátil da onda de líquido; mantém valor quando a inspeção é prejudicada (obesidade, edema).",
    tecnica:
      "Decúbito dorsal, joelho estendido. Uma mão comprime as duas goteiras parapatelares e mantém a pressão (Fig. A, quadro esquerdo). A outra mão comprime firmemente a bolsa suprapatelar (Fig. A, quadro direito), enquanto a primeira sente se o polegar e os dedos são afastados.",
    positivo: "Sensação de o líquido empurrar para fora o polegar e os dedos que estão nas goteiras. Indica derrame articular.",
    negativo: "Nenhum afastamento perceptível dos dedos.",
    alerta:
      "No obeso, comprima onde as goteiras deveriam estar: a informação tátil substitui a visual. Correlacione com a história — derrame rápido (horas) pós-trauma sugere hemartrose (LCA, luxação da patela, fratura osteocondral).",
    figs: [{ ref: "REIDER p. 235", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 226-227 (Fig. 6-44)" }],
  },
  {
    id: "ef-joelho-ballotement-patelar",
    regiao: "joelho",
    grupo: "Derrame articular",
    nome: "Balotamento patelar (choque da patela / “patela flutuante”)",
    resumo: "Teste de derrame moderado a volumoso: a patela, “boiando”, bate na tróclea quando empurrada.",
    tecnica:
      "Decúbito dorsal, joelho estendido e relaxado. Opcional: uma mão ordenha a bolsa suprapatelar para baixo, concentrando o líquido sob a patela. Com dois ou três dedos da outra mão, empurre a patela para trás com um golpe rápido e firme (Fig. A).",
    positivo: "A patela desce, choca-se com a tróclea com um impacto nítido e volta a subir. Indica derrame de volume moderado a grande.",
    negativo: "A patela já está apoiada na tróclea; não há impacto.",
    alerta:
      "Derrame muito grande e tenso pode impedir que a patela desça — o impacto falta mesmo com derrame maciço. Derrame pequeno também não produz balotamento: use as ondas de líquido.",
    acuracia:
      "134 pacientes com queixa traumática, referência RM: sens. 0,83; esp. 0,49; LR+ 1,6; LR− 0,30. Associado ao relato de inchaço percebido pelo paciente: sens. 0,67; esp. 0,82; LR+ 3,6; LR− 0,40 (NETTEREX p. 352). Isolado, tem valor limitado no joelho traumático agudo (< 5 semanas); combinado com o relato de inchaço, ganha relevância (COOK p. 494-495).",
    figs: [{ ref: "REIDER p. 235", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 226 (Fig. 6-45)" },
      { f: "NETTEREX", ref: "cap. 7, p. 352" },
      { f: "COOK", ref: "cap. 13, p. 494-495" },
    ],
  },

  // ─────────────────────────── LIGAMENTOS COLATERAIS ───────────────────────────
  {
    id: "ef-joelho-valgo-stress",
    regiao: "joelho",
    grupo: "Ligamentos colaterais",
    nome: "Estresse em valgo (abdução) — LCM",
    resumo: "Avalia o LCM e o canto posteromedial; testado em extensão total e em 20–30° de flexão.",
    tecnica:
      "Decúbito dorsal, paciente relaxado. O examinador eleva o membro pelo tornozelo, apoia uma mão na face lateral do joelho e aplica força em valgo (joelho para dentro, tornozelo para fora). 1) Em extensão completa (Fig. A, quadro A). 2) Com o joelho fletido 10–15° a 30° (Fig. A, quadro B), posição que isola o LCM. Se o paciente não relaxa, apoie a coxa na maca, deixando a perna pendente pela borda (Fig. A, quadro C). Comparação lado a lado de varo e valgo: Fig. B.",
    positivo:
      "Abertura medial maior que no lado oposto, com ponto final mole e “clunk” ao soltar a força. Só em flexão = lesão predominantemente isolada do LCM. Também em extensão completa = lesão associada de cápsula posteromedial e, com frequência, de cruzado(s) — lesão mais grave.",
    negativo: "Abertura simétrica, ponto final firme e indolor.",
    alerta:
      "O membro deve estar em “peso morto”; contração involuntária mascara frouxidão. Compare sempre com o lado sadio. Dor na interlinha medial sem abertura pode ser menisco, não ligamento.",
    acuracia:
      "Em 134 pacientes com trauma de joelho (referência RM): dor ao valgo em 30° — sens. 0,78; esp. 0,67; LR+ 2,3; LR− 0,30. Frouxidão ao valgo em 30° — sens. 0,91; esp. 0,49; LR+ 1,8; LR− 0,20. Dor + frouxidão + trauma em rotação/força externa: sens. 0,56; esp. 0,91; LR+ 6,4. Confiabilidade interexaminador da frouxidão κ = 0,48 (NETTEREX p. 376 e 383).",
    figs: [
      { ref: "REIDER p. 236", rotulo: "A" },
      { ref: "NETTEREX p. 376", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 227-229 (Fig. 6-46)" },
      { f: "NETTEREX", ref: "cap. 7, p. 376 e 383" },
    ],
  },
  {
    id: "ef-joelho-varo-stress",
    regiao: "joelho",
    grupo: "Ligamentos colaterais",
    nome: "Estresse em varo (adução) — LCL e canto posterolateral",
    resumo: "Avalia o LCL e o complexo posterolateral, em extensão e em 20–30° de flexão.",
    tecnica:
      "Decúbito dorsal, paciente relaxado. O examinador sustenta o tornozelo, apoia a outra mão na face medial do joelho e aplica força em varo (joelho para fora, tornozelo para dentro): primeiro em extensão completa (Fig. A, quadro A), depois com 10–15° a 30° de flexão (Fig. A, quadro B). Palpe a interlinha lateral para sentir a abertura. O LCL é palpado com facilidade na posição em “4” (tornozelo sobre o joelho oposto). Esquema das duas manobras: Fig. B.",
    positivo:
      "Abertura lateral maior que no lado sadio, com “clunk” ao soltar. Positivo em extensão completa sugere lesão extensa do complexo posterolateral, muitas vezes com cruzado(s).",
    negativo: "Abertura simétrica e ponto final firme.",
    alerta:
      "A frouxidão lateral fisiológica é maior que a medial — só a assimetria em relação ao lado sadio tem valor. Lesão do canto posterolateral tem risco de lesão associada do n. fibular comum: examine dorsiflexão do tornozelo e do hálux e a sensibilidade do dorso do pé.",
    acuracia:
      "Sem dados de sensibilidade/especificidade nas fontes. Confiabilidade interexaminador baixa: frouxidão κ = 0,24; dor κ = 0,18 (NETTEREX p. 376).",
    figs: [
      { ref: "REIDER p. 237", rotulo: "A" },
      { ref: "NETTEREX p. 376", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 229 (Fig. 6-47)" },
      { f: "NETTEREX", ref: "cap. 7, p. 376" },
    ],
  },

  // ─────────────────────── LCA / INSTABILIDADE ANTEROLATERAL ───────────────────────
  {
    id: "ef-joelho-gaveta-anterior",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Gaveta anterior (90°)",
    resumo: "Translação anterior da tíbia com o joelho a 90°; menos sensível que o Lachman, sobretudo na lesão aguda.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90°, pé apoiado na maca. O examinador senta-se sobre o antepé para fixá-lo (Fig. A, quadro A), segura a tíbia proximal com as duas mãos (polegares na interlinha, indicadores conferindo o relaxamento dos isquiotibiais) e traciona para a frente (Fig. A, quadro B), estimando a translação e a qualidade do ponto final. Repita em rotação interna e externa da tíbia. Pegada alternativa, com as mãos envolvendo a tíbia: Fig. B.",
    positivo:
      "Translação anterior maior que no lado sadio com ponto final mole ou ausente (Fig. A, quadro C). Nos estudos, considera-se positiva a subluxação anterior > 5 mm (ou > 6 mm de diferença com ponto final mole). Sugere lesão do LCA.",
    negativo: "Translação simétrica com ponto final firme.",
    alerta:
      "Antes de puxar, confira se a tíbia não está posteriorizada (LCP roto): partir de posição subluxada posterior dá falsa gaveta anterior. Isquiotibiais contraídos, hemartrose e dor reduzem a sensibilidade no quadro agudo.",
    acuracia:
      "Metanálise 2006 (20 estudos, 1.809 pacientes), sem anestesia: sens. 0,55; esp. 0,92; LR+ 7,3; LR− 0,50. Sob anestesia: sens. 0,77; esp. 0,87; LR+ 5,9; LR− 0,40. Metanálise 2013: sens. 0,38; esp. 0,81 em um agrupamento e 0,63/0,91 em outro. Confiabilidade interexaminador κ = 0,34 (NETTEREX p. 372-373).",
    figs: [
      { ref: "REIDER p. 238", rotulo: "A" },
      { ref: "NETTEREX p. 372", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 230 (Fig. 6-48)" },
      { f: "NETTEREX", ref: "cap. 7, p. 372-373" },
    ],
  },
  {
    id: "ef-joelho-lachman",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Lachman",
    resumo: "Teste clínico mais sensível para ruptura do LCA: translação anterior da tíbia em 20–30° de flexão.",
    tecnica:
      "Decúbito dorsal, joelho em leve flexão (20–30°; 10–20° na descrição dos estudos). Uma mão segura a coxa logo acima da patela; a outra envolve a tíbia proximal com o polegar sobre a tuberosidade (Fig. A, quadro A). Com o paciente relaxado, puxe a tíbia para a frente enquanto empurra o fêmur para trás. Mãos pequenas/coxa grossa: apoie a coxa do paciente sobre a sua própria coxa ou sobre a maca (Fig. A, quadro B). Variante em decúbito ventral (Lachman prono): coxa sobre um rolo, a mão proximal empurra a tíbia para a frente por trás e a distal palpa a translação na interlinha (Fig. B).",
    positivo:
      "Translação anterior aumentada em relação ao lado sadio com ponto final mole ou ausente. Lesão parcial: translação aumentada, mas com ponto final ainda perceptível. No Lachman prono, positivo = ausência de ponto final ou > 3 mm a mais que o lado sadio.",
    negativo: "Pouca ou nenhuma excursão, ponto final firme e simétrico.",
    alerta:
      "Se sentir os isquiotibiais contraídos, mostre ao paciente o músculo tenso e massageie-o — costuma permitir o relaxamento. Gradue (1+ a 3+) sempre por comparação bilateral; a confiabilidade da graduação é baixa.",
    acuracia:
      "Metanálise 2013 (17 estudos, 1.579 pacientes), sem anestesia: sens. 0,81; esp. 0,81; LR+ 4,26; LR− 0,24. Metanálise 2006 (21 estudos): sens. 0,85; esp. 0,94; LR− 0,20; sob anestesia: sens. 0,97; esp. 0,93; LR+ 12,9; LR− 0,10. Lachman prono: sens. 0,70; esp. 0,80; LR+ 3,5; LR− 0,57; κ interexaminador 0,60. Lachman em decúbito dorsal: κ intra 0,51 e inter 0,19 (NETTEREX p. 369-371).",
    figs: [
      { ref: "REIDER p. 239", rotulo: "A" },
      { ref: "NETTEREX p. 371", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 230-231 (Fig. 6-49)" },
      { f: "NETTEREX", ref: "cap. 7, p. 369-371" },
    ],
  },
  {
    id: "ef-joelho-pivot-shift",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Pivot shift clássico",
    resumo: "Reproduz a subluxação anterolateral do platô tibial lateral e sua redução súbita; muito específico, pouco sensível sem anestesia.",
    tecnica:
      "Decúbito dorsal, paciente relaxado. O examinador eleva o membro pelo pé, com o joelho estendido, e roda internamente a tíbia (Fig. A, quadro A). A outra mão, na face lateral da perna logo abaixo do joelho, aplica valgo; então flexiona-se o joelho lentamente (Fig. A, quadro B). Observe o tubérculo de Gerdy. Variante ilustrada (Fig. B): flexão do quadril a 45° com o joelho estendido, polegar sob a cabeça da fíbula, rotação interna forte da tíbia e valgo, deixando o joelho fletir até cerca de 20°.",
    positivo:
      "Entre cerca de 20° e 30° de flexão a tíbia, subluxada anteriormente em extensão, reduz-se de forma súbita (salto visível/palpável no tubérculo de Gerdy), reproduzindo a sensação de falseio. Sugere ruptura completa do LCA (ou alongamento importante). Gradue pela intensidade do salto.",
    negativo: "Movimento suave de extensão para flexão, sem salto.",
    alerta:
      "Exige relaxamento: dor, derrame tenso, contratura dos isquiotibiais e menisco luxado (alça de balde) impedem o teste. Lesão associada do LCM (sem fulcro medial) ou da banda iliotibial pode tornar o pivot falsamente negativo. No consultório, comece pela gaveta em flexão-rotação, mais suave.",
    acuracia:
      "Metanálise 2006 (15 estudos), sem anestesia: sens. 0,24; esp. 0,98; LR+ 8,5; LR− 0,90; sob anestesia: sens. 0,74; esp. 0,99. Metanálise 2013 sem anestesia: sens. 0,28; esp. 0,81; sob anestesia: sens. 0,73; esp. 0,98; LR+ 36,5; LR− 0,28 (NETTEREX p. 374). Positivo confirma; negativo no consultório não exclui.",
    figs: [
      { ref: "REIDER p. 240", rotulo: "A" },
      { ref: "NETTEREX p. 374", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 231-232 (Fig. 6-50)" },
      { f: "NETTEREX", ref: "cap. 7, p. 374 (Fig. B: técnica ilustrada)" },
    ],
  },
  {
    id: "ef-joelho-flexao-rotacao-gaveta",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Gaveta em flexão-rotação (Noyes)",
    resumo: "Versão suave do pivot shift, controlada pelo tornozelo; bem tolerada pelo paciente.",
    tecnica:
      "Decúbito dorsal. O examinador segura a perna pelo tornozelo/panturrilha com as duas mãos, joelho próximo da extensão (Fig. A, quadro A). Pelo tornozelo aplica-se indiretamente rotação interna, valgo e uma leve força posterior na tíbia enquanto se flexiona o joelho (Fig. A, quadro B); o peso da coxa faz o fêmur rodar externamente sobre a tíbia subluxada.",
    positivo: "Redução perceptível da subluxação anterior do platô lateral durante a flexão, em geral menos brusca que no pivot clássico. Sugere insuficiência do LCA.",
    negativo: "Flexão suave, sem redução perceptível.",
    alerta: "Comece por ele; parta para o pivot shift clássico só se o resultado for duvidoso.",
    acuracia: "Sem dados de acurácia específicos nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 240", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 232-233 (Fig. 6-51)" }],
  },
  {
    id: "ef-joelho-losse",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Teste de Losee",
    resumo: "Variante do pivot que parte da flexão para a extensão; só é positivo se o paciente reconhecer a sensação de falseio.",
    tecnica:
      "O examinador apoia pé e tornozelo do paciente, em rotação externa, contra o próprio abdome, com o joelho a cerca de 30° de flexão para relaxar os isquiotibiais (Fig. A, quadro A). A outra mão fica sobre o joelho — dedos sobre a patela, polegar atrás da cabeça da fíbula. Aplica-se valgo enquanto o joelho é estendido lentamente e o polegar empurra a cabeça da fíbula para a frente (Fig. A, quadro B). Visão alternativa da manobra: Fig. B.",
    positivo:
      "Perto da extensão o platô tibial lateral subluxa para a frente (Fig. A, quadro C) e o paciente reconhece essa sensação como a sua queixa. Sugere insuficiência do LCA.",
    negativo: "Extensão sem subluxação, ou movimento percebido que o paciente não reconhece.",
    alerta: "Sem o reconhecimento do sintoma pelo paciente, o teste não deve ser considerado positivo.",
    acuracia: "Sem dados de acurácia nas fontes consultadas.",
    figs: [
      { ref: "REIDER p. 241", rotulo: "A" },
      { ref: "CLINTEST p. 266", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 233 (Fig. 6-52)" },
      { f: "CLINTEST", ref: "cap. 6, p. 248-249 (Fig. 6.46; Fig. B)" },
    ],
  },

  // ─────────────────────── LCP E CANTO POSTEROLATERAL ───────────────────────
  {
    id: "ef-joelho-gaveta-posterior",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Gaveta posterior e afundamento posterior (dropback)",
    resumo: "Teste-padrão para o LCP: primeiro observar o degrau anterior (afundamento), depois empurrar a tíbia para trás.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90°, pé fixo na maca (examinador sentado sobre o antepé). 1) Antes de qualquer força, olhe os dois joelhos de perfil: na lesão do LCP a gravidade posterioriza a tíbia (Fig. A). 2) Palpe o degrau tibial anterior: normalmente os platôs ficam à frente dos côndilos femorais; compare com o lado sadio. 3) Com as duas mãos na tíbia proximal (polegares na interlinha), empurre-a para trás (Fig. B, quadro A posição inicial; quadro B aplicação da força). Repita com o pé em rotação interna e externa.",
    positivo:
      "Tuberosidade tibial menos proeminente e patela mais saliente no perfil (afundamento); a tíbia recua ainda mais com a força. Graduação pela translação posterior: grau 1+ (0–5 mm), 2+ (6–10 mm) e 3+ (≥ 11 mm), este último com a tíbia atrás dos côndilos — em geral lesão combinada do canto posterolateral (Fig. C).",
    negativo: "Degrau anterior preservado e translação posterior simétrica.",
    alerta:
      "Mesmo com LCP totalmente roto o ponto final pode parecer firme, porque a frouxidão já foi “consumida” pelo afundamento — não confunda com integridade. Na lesão aguda a defesa muscular reduz a sensibilidade. Gaveta posterior que diminui em rotação interna aponta para canto posterolateral; se persiste em rotação interna, o LCP está lesado.",
    acuracia:
      "Rubinstein 1994: sens. 0,90; esp. 0,99; LR+ 90; LR− 0,10 (SHULTZ p. 495). Nos estudos de melhor qualidade é sensível — negativo ajuda a afastar lesão do LCP —, mas vários estudos são pequenos e retrospectivos (COOK p. 452-453).",
    figs: [
      { ref: "REIDER p. 242", rotulo: "A" },
      { ref: "REIDER p. 242", rotulo: "B" },
      { ref: "REIDER p. 243", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 233-234 (Figs. 6-53, 6-54 e 6-56)" },
      { f: "SHULTZ", ref: "cap. 17, p. 495" },
      { f: "COOK", ref: "cap. 13, p. 452-453 (graduação 1+ a 3+ em p. 452)" },
    ],
  },
  {
    id: "ef-joelho-godfrey",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Godfrey (afundamento em 90/90)",
    resumo: "Afundamento posterior pela gravidade com quadris e joelhos a 90°; sinal visual simples para LCP.",
    tecnica:
      "Decúbito dorsal. O examinador (ou auxiliar) sustenta as duas pernas pelos calcanhares/tornozelos, com quadris e joelhos a 90° (posição 90/90), e observa o perfil das tuberosidades tibiais (Fig. A). Variante: pedir ao paciente que eleve o pé e ver a tíbia voltar para a frente (Fig. B).",
    positivo: "A tíbia do lado lesado afunda posteriormente em relação ao fêmur, comparada ao lado sadio. Sugere lesão do LCP.",
    negativo: "Perfis simétricos.",
    alerta: "Não aplique força: o achado é só da gravidade. Olhe na altura dos joelhos e compare os dois lados ao mesmo tempo.",
    acuracia:
      "O afundamento posterior (sag) parece útil como triagem quando negativo, pela alta sensibilidade descrita, mas depende da habilidade do examinador e pode falhar nas lesões multiligamentares (COOK p. 453). Números de estudo ilegíveis na fonte digital disponível.",
    figs: [
      { ref: "REIDER p. 243", rotulo: "A" },
      { ref: "CLINTEST p. 277", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 234-235 (Fig. 6-55)" },
      { f: "CLINTEST", ref: "cap. 6, p. 260 (Fig. 6.60; Fig. B — variante com elevação do pé)" },
      { f: "COOK", ref: "cap. 13, p. 453" },
    ],
  },
  {
    id: "ef-joelho-quadriceps-ativo",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Quadríceps ativo (gaveta ativa do quadríceps — Daniel)",
    resumo: "A contração isométrica do quadríceps a 90° traz para a frente a tíbia posteriorizada; muito específico para LCP.",
    tecnica:
      "Decúbito dorsal, joelho a 90°, pé apoiado. O examinador segura o pé e pede ao paciente que tente deslizá-lo para a frente sobre a maca (contração isométrica do quadríceps), resistindo ao movimento; olhe o perfil da tuberosidade tibial na altura do joelho (Fig. A — a seta indica o deslocamento anormal; sequência repouso → contração na Fig. B).",
    positivo: "A tíbia, posteriorizada em repouso, desloca-se para a frente até a posição reduzida quando o quadríceps contrai. Indica lesão do LCP.",
    negativo: "Nenhum deslocamento anterior da tíbia.",
    alerta: "Confirme visualmente ou à palpação que o quadríceps realmente contraiu; sem contração o teste não vale.",
    acuracia:
      "Rubinstein 1994: sens. 0,54; esp. 0,97; LR+ 26,3; LR− 0,47 (SHULTZ p. 496). Positivo ajuda a confirmar lesão do LCP; estudos de qualidade que tornam a conclusão provisória (COOK p. 454).",
    figs: [
      { ref: "REIDER p. 243", rotulo: "A" },
      { ref: "CLINTEST p. 273", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 234 (Fig. 6-57)" },
      { f: "CLINTEST", ref: "cap. 6, p. 256 (Fig. 6.55; Fig. B — sequência da contração)" },
      { f: "SHULTZ", ref: "cap. 17, p. 496" },
      { f: "COOK", ref: "cap. 13, p. 454" },
    ],
  },
  {
    id: "ef-joelho-shift-posterior-dinamico",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Shift posterior dinâmico (Shelbourne)",
    resumo: "Com o quadril a 90°, a extensão passiva do joelho reduz bruscamente a tíbia posteriorizada.",
    tecnica:
      "Decúbito dorsal. O examinador eleva a coxa até 90° de flexão do quadril, com o joelho também a 90° (Fig. A, quadro A); mantendo o quadril a 90°, estende passivamente o joelho (Fig. A, quadro B).",
    positivo: "Perto da extensão a tíbia, subluxada posteriormente pela tensão dos isquiotibiais, reduz-se com um “clunk”. Sugere frouxidão posterior ou posterolateral combinada.",
    negativo: "Extensão suave, sem redução súbita.",
    alerta: "A flexão do quadril tensiona os isquiotibiais e acentua a subluxação; observe o fim da extensão, momento em que a redução costuma acontecer.",
    acuracia:
      "Parece específico para confirmar lesão do LCP quando positivo, com estudos de qualidade moderada (Rubinstein; COOK p. 455). Números ilegíveis na fonte digital disponível.",
    figs: [{ ref: "REIDER p. 244", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 235 (Fig. 6-58)" },
      { f: "COOK", ref: "cap. 13, p. 455" },
    ],
  },
  {
    id: "ef-joelho-rotacao-externa",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Rotação externa a 30° e 90° (dial test)",
    resumo: "Compara a rotação externa da tíbia nos dois lados em 30° e 90° de flexão para separar lesão do canto posterolateral isolada da combinada com LCP.",
    tecnica:
      "Decúbito dorsal (ou ventral, que permite testar os dois lados ao mesmo tempo). Joelhos e tornozelos juntos, joelhos a 30°: o examinador roda passivamente os dois pés para fora e compara o ângulo pé-coxa (Fig. A). Repete a 90°. Observe também, de frente, a tuberosidade tibial: no canto posterolateral lesado o platô lateral roda para trás (Fig. B, quadros A e B).",
    positivo:
      "Diferença perceptível de rotação externa em relação ao lado sadio. Aumentada só a 30° = lesão posterolateral isolada. Aumentada a 30° e a 90° = lesão posterolateral + LCP. Maior a 90° que a 30° no mesmo lado = LCP.",
    negativo: "Rotação externa simétrica nos dois ângulos.",
    alerta:
      "Joelhos frouxos têm muita rotação externa fisiológica: o critério é a assimetria. Em decúbito dorsal, segure a coxa para que a rotação do quadril não simule rotação da tíbia; palpe a tuberosidade para separar subluxação posterolateral de anteromedial.",
    acuracia: "Nenhum estudo de acurácia ou confiabilidade do dial test na revisão de COOK (p. 462).",
    figs: [
      { ref: "REIDER p. 245", rotulo: "A" },
      { ref: "REIDER p. 244", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 236 (Figs. 6-59 e 6-60)" },
      { f: "COOK", ref: "cap. 13, p. 462" },
    ],
  },
  {
    id: "ef-joelho-varo-recurvatum",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Recurvato-rotação externa (Hughston) / recurvato em varo",
    resumo: "Ao elevar o membro pelo hálux, o joelho com lesão posterolateral cai em hiperextensão, varo e rotação externa.",
    tecnica:
      "Decúbito dorsal, relaxado, pernas estendidas. O examinador segura os dois hálux e eleva os membros cerca de 30 cm da maca, comparando os joelhos (Fig. A). Variante de Hughston: segurar o calcanhar a 30° de flexão e estender lentamente o joelho com a outra mão na face posterolateral, sentindo hiperextensão e rotação externa (Fig. B).",
    positivo:
      "O joelho lesado cai em recurvato e varo (tuberosidade tibial roda para fora) em relação ao lado sadio. Sugere lesão complexa do canto posterolateral (LCL, poplíteo, ligamento arqueado), frequentemente com LCP.",
    negativo: "Grau de hiperextensão simétrico.",
    alerta:
      "O paciente costuma ter marcha em recurvato-varo (thrust em varo) e incapacidade importante; procure os outros sinais de instabilidade posterolateral e examine o n. fibular comum.",
    acuracia:
      "Estudos de baixa qualidade; o valor do teste positivo precisa de confirmação (COOK p. 457). Sem números confiáveis nas fontes.",
    figs: [
      { ref: "REIDER p. 245", rotulo: "A" },
      { ref: "CLINTEST p. 276", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 236-237 (Fig. 6-61)" },
      { f: "CLINTEST", ref: "cap. 6, p. 259 (Fig. 6.59)" },
      { f: "COOK", ref: "cap. 13, p. 457" },
    ],
  },
  {
    id: "ef-joelho-reverse-pivot-shift",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Pivot shift reverso (Jakob)",
    resumo: "Redução súbita do platô lateral posteriorizado ao estender o joelho com valgo e rotação externa — instabilidade rotatória posterolateral.",
    tecnica:
      "Decúbito dorsal, relaxado. O examinador apoia o pé do paciente, em rotação externa, contra o próprio corpo e flete o joelho a 70–80° (Fig. A, quadro A). Deixa o joelho estender-se com o peso da perna, aplicando carga axial e valgo pelo pé (crista ilíaca do examinador como fulcro) (Fig. A, quadro B). Versão de Jakob, mesmo princípio: Fig. B.",
    positivo:
      "Perto de 20° de flexão, o platô lateral passa de subluxado posterior e em rotação externa para reduzido, com salto perceptível. Sugere instabilidade rotatória posterolateral.",
    negativo: "Extensão suave, sem salto.",
    alerta:
      "Alguns joelhos frouxos normais apresentam pivot reverso leve — compare com o lado sadio e só valorize se assimétrico. Pode ser feito no sentido inverso (da extensão para a flexão).",
    acuracia: "Achado ocasional na lesão isolada do LCP; dados de estudos de qualidade moderada (COOK p. 454-455). Sem números legíveis nas fontes.",
    figs: [
      { ref: "REIDER p. 246", rotulo: "A" },
      { ref: "CLINTEST p. 272", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 237 (Fig. 6-62)" },
      { f: "CLINTEST", ref: "cap. 6, p. 255 (Fig. 6.54; Fig. B — versão de Jakob)" },
      { f: "COOK", ref: "cap. 13, p. 454-455" },
    ],
  },

  // ──────────────────────────────── PATELOFEMORAL ────────────────────────────────
  {
    id: "ef-joelho-grinding-passivo",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Compressão patelar passiva (grind passivo)",
    resumo: "Pesquisa crepitação da articulação patelofemoral comprimindo a patela durante a flexão passiva.",
    tecnica:
      "Decúbito dorsal, relaxado. Com a palma de uma mão, o examinador comprime levemente a patela contra a tróclea enquanto flexiona e estende passivamente o joelho com a outra (Fig. A).",
    positivo:
      "Atrito/crepitação transmitido pela patela — irregularidade condral da patela ou da tróclea. O ângulo em que aparece orienta a localização: perto da extensão = polo inferior da patela/tróclea proximal; em flexão maior = patela proximal/tróclea distal.",
    negativo: "Deslizamento liso, sem crepitação.",
    alerta: "Use pressão leve: comprimir forte dói até em joelho normal e tira a especificidade.",
    acuracia: "Sem dados específicos para a versão passiva; ver Clarke (ef-joelho-clarke) para a acurácia da compressão patelar.",
    figs: [{ ref: "REIDER p. 246", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 237-238 (Fig. 6-63)" }],
  },
  {
    id: "ef-joelho-grinding-ativo",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Crepitação patelar ativa (grind ativo)",
    resumo: "O paciente estende o joelho contra a mão apoiada na patela; ele próprio controla a carga.",
    tecnica:
      "Paciente sentado na borda da maca, joelho fletido. O examinador apoia suavemente a mão sobre a patela e pede extensão ativa completa, sentindo a crepitação ao longo do arco (Fig. A).",
    positivo: "Atrito/crepitação palpável durante a extensão ativa. Sugere lesão condral patelofemoral.",
    negativo: "Arco liso.",
    alerta: "Preferível à versão passiva no uso rotineiro: o paciente gradua a compressão pela contração e pode parar se doer. Crepitação indolor e simétrica é frequente e tem pouco significado.",
    figs: [{ ref: "REIDER p. 246", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 238 (Fig. 6-64)" }],
  },
  {
    id: "ef-joelho-step-up-down",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Subir e descer degrau (step-up/step-down)",
    resumo: "Carga funcional que revela crepitação e dor patelofemoral não evidentes nos testes em repouso.",
    tecnica:
      "O paciente sobe num banco baixo como num degrau e desce de volta, enquanto o examinador apoia levemente a mão sobre a patela (Fig. A).",
    positivo: "Crepitação palpável (às vezes audível) e/ou dor anterior na subida ou na descida. Sugere lesão condral patelofemoral significativa.",
    negativo: "Movimento indolor e sem crepitação.",
    alerta: "Observe também o controle do quadril e do valgo dinâmico na descida — queda da pelve e valgo excessivo acompanham a dor patelofemoral.",
    figs: [{ ref: "REIDER p. 247", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 238-239 (Fig. 6-65)" }],
  },
  {
    id: "ef-joelho-glide-patelar",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Deslizamento (glide) patelar passivo",
    resumo: "Mede a mobilidade medial e lateral da patela, em centímetros ou em quadrantes.",
    tecnica:
      "Decúbito dorsal, joelho estendido (alguns autores preferem leve flexão) e quadríceps relaxado. O examinador desloca a patela lateralmente (Fig. A, quadros A posição inicial e B deslocada) e depois medialmente (Fig. A, quadros C e D), estimando a excursão em relação ao fêmur distal.",
    positivo:
      "Glide lateral muito reduzido (bem menos que a média de cerca de 1 cm) sugere síndrome da hiperpressão lateral (retináculo lateral tenso). Glide lateral aumentado identifica o paciente em risco de instabilidade patelar.",
    negativo: "Excursão simétrica, próxima de 1 cm para cada lado.",
    alerta: "A amplitude normal varia muito: compare sempre com o outro joelho. Glide alterado indica risco, não diagnóstico.",
    acuracia:
      "Mobilidade medial-lateral para síndrome da dor patelofemoral: sens. 0,54; esp. 0,69; LR+ 1,8; LR− 0,70; κ interexaminador 0,59 (NETTEREX p. 364).",
    figs: [{ ref: "REIDER p. 248", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 239 (Fig. 6-67)" },
      { f: "NETTEREX", ref: "cap. 7, p. 364" },
    ],
  },
  {
    id: "ef-joelho-apreensao-patelar",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Apreensão patelar (Fairbank)",
    resumo: "Simula, de forma controlada, um episódio de luxação lateral da patela.",
    tecnica:
      "Decúbito dorsal, relaxado. O examinador segura o tornozelo e abduz o membro para que o joelho possa fletir pela borda da maca. Com o polegar (ou os dois polegares na borda medial), empurra a patela o máximo possível para lateral (Fig. A, quadro A) e então flexiona lentamente o joelho (Fig. A, quadro B). Na forma estática, mantém o joelho em 20–30° de flexão e aplica a força lateral (Fig. B).",
    positivo:
      "Apreensão: expressão verbal de medo, contração reflexa do quadríceps que impede a flexão ou o paciente segura a mão do examinador. Indica instabilidade patelar sintomática (subluxação/luxação recidivante).",
    negativo: "Patela deslocada lateralmente sem apreensão nem dor.",
    alerta: "Faça devagar e pare assim que surgir a resposta — o objetivo é provocar a apreensão, não luxar a patela.",
    acuracia:
      "Forma estática (Nunes 2013): sens. 0,15; esp. 0,89; LR+ 1,3; LR− 1,0 (SHULTZ p. 511). Mais específico que sensível — positivo ajuda a confirmar (COOK p. 469). A forma dinâmica tem acurácia muito superior (ver ef-joelho-apreensao-patelar-dinamica).",
    figs: [
      { ref: "REIDER p. 248", rotulo: "A" },
      { ref: "CLINTEST p. 226", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 239-240 (Fig. 6-68)" },
      { f: "CLINTEST", ref: "cap. 6, p. 208 (Fig. 6.10; Fig. B — forma estática)" },
      { f: "SHULTZ", ref: "cap. 17, p. 511" },
      { f: "COOK", ref: "cap. 13, p. 469" },
    ],
  },

  // ───────────────────────────────── MENISCO ─────────────────────────────────
  {
    id: "ef-joelho-childress",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Childress (marcha de pato / duck walk)",
    resumo: "Carga em agachamento profundo sobre os cornos posteriores dos meniscos.",
    tecnica:
      "O paciente caminha em agachamento profundo (Fig. A). A cada passo, quando o membro contralateral sai do chão, todo o peso comprime o joelho que fica em flexão máxima. Fase de agachamento: Fig. B.",
    positivo: "Dor localizada na interlinha (medial ou lateral) do joelho apoiado, às vezes com estalido ou incapacidade de completar o agachamento. Sugere lesão do corno posterior do menisco.",
    negativo: "Agachamento e marcha sem dor na interlinha.",
    alerta:
      "A localização da dor decide: retropatelar = patelofemoral; fossa poplítea = derrame/cisto; só dor na interlinha sugere menisco. Evite em idosos, artrose avançada ou dor intensa.",
    acuracia: "Na revisão de COOK, dor ao agachar ou na marcha de pato não discrimina lesão meniscal (COOK p. 440).",
    figs: [
      { ref: "REIDER p. 249", rotulo: "A" },
      { ref: "CLINTEST p. 244", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 240-241 (Fig. 6-69)" },
      { f: "CLINTEST", ref: "cap. 6, p. 226 (Fig. 6.28; Fig. B)" },
      { f: "COOK", ref: "cap. 13, p. 440" },
    ],
  },
  {
    id: "ef-joelho-mcmurray",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "McMurray",
    resumo: "Rotação da tíbia em flexão máxima seguida de extensão, para prender o fragmento meniscal entre fêmur e tíbia.",
    tecnica:
      "Decúbito dorsal, joelho em flexão máxima. Menisco medial: segure o calcanhar, rode a tíbia externamente e aplique varo (comprime o compartimento medial) (Fig. A, quadro A); estenda passivamente o joelho até cerca de 90° palpando a interlinha medial (Fig. A, quadro B). Menisco lateral: rotação interna + valgo em hiperflexão (Fig. A, quadro C) e extensão (Fig. A, quadro D), palpando a interlinha lateral. Esquema da rotação interna e externa da tíbia: Fig. B.",
    positivo:
      "Dor na interlinha correspondente, com ou sem estalido (clique) palpável, ao estender a partir da posição rodada. Sugere lesão do menisco daquele lado. O clique verdadeiro é raro, sobretudo no teste lateral.",
    negativo: "Extensão indolor, sem clique na interlinha.",
    alerta:
      "Dor sem clique é comum e já pode indicar lesão; artrose também provoca dor — o teste não é totalmente específico. Combine com a sensibilidade da interlinha (ef-joelho-palpacao-interlinha).",
    acuracia:
      "Metanálise 2010 (13 estudos): sens. 0,51; esp. 0,78; LR+ 2,3; LR− 0,63. Metanálise 2007: sens. 0,71; esp. 0,71; LR+ 2,5; LR− 0,41. Konan (109 pacientes): menisco medial sens. 0,50; esp. 0,77. Confiabilidade interexaminador κ = 0,16 em artrose. Associado à dor na interlinha (ambos positivos): menisco medial sens. 0,91; esp. 0,91; LR+ 10,1; LR− 0,10; lateral sens. 0,75; esp. 0,99; LR+ 75 (NETTEREX p. 377 e 384).",
    figs: [
      { ref: "REIDER p. 249", rotulo: "A" },
      { ref: "NETTEREX p. 377", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 241-242 (Fig. 6-70)" },
      { f: "NETTEREX", ref: "cap. 7, p. 377 e 384 (Fig. B: rotação interna e externa)" },
    ],
  },
  {
    id: "ef-joelho-apley",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Apley (distração e compressão)",
    resumo: "Em decúbito ventral, compara a dor à rotação com tração (ligamentos) e com compressão (menisco).",
    tecnica:
      "Decúbito ventral, joelho a 90°. O examinador estabiliza a coxa do paciente com o próprio joelho. 1) Distração: traciona o pé para cima e roda a tíbia interna e externamente (Fig. A, quadros A e B). 2) Compressão: empurra o pé para baixo, carregando o joelho, e repete as rotações (Fig. A, quadros C e D; esquema da compressão na Fig. B).",
    positivo:
      "Dor na compressão e não na distração. Dor na interlinha medial (em geral com rotação externa) = menisco medial; na lateral (em geral com rotação interna) = menisco lateral. Dor na distração sugere lesão capsuloligamentar.",
    negativo: "Rotações indolores nas duas fases.",
    alerta: "Se a distração já dói, o teste deixa de ser confiável para menisco — interrompa (embora ainda possa haver lesão meniscal).",
    acuracia:
      "Metanálise 2010 (7 estudos): sens. 0,38; esp. 0,84; LR+ 2,4; LR− 0,73. Metanálise 2008 (qualidade ajustada): sens. 0,22; esp. 0,88. Metanálise 2007: sens. 0,61; esp. 0,70; LR+ 2,0; LR− 0,56 (NETTEREX p. 378). Pouco sensível — negativo não exclui.",
    figs: [
      { ref: "REIDER p. 250", rotulo: "A" },
      { ref: "NETTEREX p. 378", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 242 (Fig. 6-71)" },
      { f: "NETTEREX", ref: "cap. 7, p. 378 (Fig. B)" },
    ],
  },
  {
    id: "ef-joelho-extensao-passiva",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Extensão passiva forçada (bounce home)",
    resumo: "Leva o joelho ao fim da extensão para revelar bloqueio mecânico por alça de balde deslocada.",
    tecnica:
      "O paciente estende ativamente o joelho ao máximo; o examinador então completa a extensão passivamente, com leve pressão (Fig. A). Variante bounce home: segurando o calcanhar com o joelho fletido, deixe o joelho cair em extensão e observe se “quica” até o fim.",
    positivo:
      "Dor aguda e localizada na junção côndilo femoral medial–platô tibial medial, ou bloqueio elástico da extensão: sugere ruptura em alça de balde do menisco medial deslocada (no lateral a dor é menos localizada).",
    negativo: "Extensão completa, indolor e simétrica.",
    alerta:
      "Qualifique a dor: central e profunda sugere coto de LCA roto bloqueando a extensão (lesão de ciclope); difusa sugere derrame ou espasmo de isquiotibiais.",
    acuracia:
      "Dor ou bloqueio na extensão não parecem indicar lesão meniscal; não há dados específicos do bounce home (COOK p. 439). Para LCA, o teste de perda de extensão tem bom desempenho (ver ef-joelho-perda-extensao).",
    figs: [{ ref: "REIDER p. 251", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 243 (Fig. 6-72)" },
      { f: "COOK", ref: "cap. 13, p. 439" },
    ],
  },

  // ──────────────────────────────── OSTEOCONDRAL ────────────────────────────────
  {
    id: "ef-joelho-wilson",
    regiao: "joelho",
    grupo: "Osteocondral",
    nome: "Wilson (osteocondrite dissecante do côndilo medial)",
    resumo: "A rotação interna da tíbia na extensão faz a eminência tibial/LCA tocar a lesão clássica na face lateral do côndilo femoral medial.",
    tecnica:
      "Paciente sentado ou em decúbito dorsal, joelho fletido a 90°. O examinador roda a tíbia internamente (Fig. A, quadro A) e estende o joelho mantendo a rotação (Fig. A, quadro B; mesma sequência na Fig. B). Se doer, desfaz a rotação interna e observa o alívio.",
    positivo: "Dor anterior no joelho ao chegar à extensão com a tíbia em rotação interna, que diminui quando a rotação interna é desfeita. Sugere osteocondrite dissecante na face lateral do côndilo femoral medial.",
    negativo: "Extensão indolor nas duas rotações.",
    alerta: "Sensibilidade baixa; pouco usado hoje. Teste negativo não exclui — na suspeita, radiografia com incidência do túnel (intercondilar).",
    acuracia: "Sem dados de acurácia nas fontes (SHULTZ p. 516: sens./esp. não disponíveis).",
    figs: [
      { ref: "REIDER p. 251", rotulo: "A" },
      { ref: "CLINTEST p. 247", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 243-244 (Fig. 6-73)" },
      { f: "CLINTEST", ref: "cap. 6, p. 230 (Fig. 6.31; Fig. B)" },
      { f: "SHULTZ", ref: "cap. 17, p. 516" },
    ],
  },

  // ─────────────────────────────── TESTES ACRESCENTADOS ───────────────────────────────
  {
    id: "ef-joelho-palpacao-interlinha",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Dor à palpação da interlinha articular",
    resumo: "Achado isolado mais útil na suspeita de lesão meniscal; base sobre a qual se somam os testes provocativos.",
    tecnica:
      "Paciente sentado ou em decúbito dorsal, joelho a 90° — a flexão faz o fêmur rolar para trás e expõe a interlinha anterior. Com a ponta do indicador, localize a interlinha medial junto ao tendão patelar e pressione repetidamente, avançando para trás ao redor do joelho (Fig. A). Repita na interlinha lateral (Fig. B), lembrando que o LCL e o tendão do poplíteo cruzam a parte posterolateral.",
    positivo:
      "Dor reproduzida no terço médio a posterior da interlinha: altamente sugestiva de lesão do compartimento (menisco ou artrose). Tumefação firme na interlinha posterolateral sugere cisto meniscal.",
    negativo: "Palpação indolor em toda a interlinha.",
    alerta:
      "Dor só na interlinha anterior é inespecífica — exceto no joelho bloqueado por alça de balde, em que a dor anteromedial é típica. A dor na inserção do LCM ou na pata de ganso pode ser confundida com a interlinha medial.",
    acuracia:
      "Metanálise 2010 (13 estudos): sens. 0,64; esp. 0,61; LR+ 1,6; LR− 0,59. Metanálise 2008 (qualidade ajustada): sens. 0,76; esp. 0,77; LR+ 3,3; LR− 0,31. Konan (109 pacientes, artroscopia): medial sens. 0,83; esp. 0,76; LR+ 3,5; LR− 0,22; lateral sens. 0,68; esp. 0,97; LR+ 22,7; LR− 0,33. Concordância interexaminador fraca (κ 0,10–0,48) (NETTEREX p. 367-368).",
    figs: [
      { ref: "REIDER p. 229", rotulo: "A" },
      { ref: "REIDER p. 231", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 221-223 (Figs. 6-32 e 6-35)" },
      { f: "NETTEREX", ref: "cap. 7, p. 367-368" },
    ],
  },
  {
    id: "ef-joelho-thessaly",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Thessaly (a 20° de flexão)",
    resumo: "Rotação do corpo em apoio monopodal com o joelho levemente fletido: carga axial dinâmica sobre os meniscos.",
    tecnica:
      "O paciente fica em apoio só no membro examinado, segurando as mãos do examinador para equilíbrio, com o joelho fletido a 5° e depois a 20° (Fig. A). Roda o corpo (e o joelho) interna e externamente três vezes para cada lado. Teste primeiro o joelho sadio, para o paciente aprender a manobra.",
    positivo: "Dor na interlinha medial ou lateral, sensação de travamento ou de prender. Sugere lesão meniscal; a versão a 20° é a mais acurada.",
    negativo: "Rotações sem dor na interlinha e sem travamento.",
    alerta:
      "O estudo original (Karachalios) usou desenho caso-controle e RM como referência, o que superestima a acurácia; estudo posterior com desenho melhor encontrou valores bem menores (COOK p. 431). Evite em joelho agudo, instável ou muito doloroso.",
    acuracia:
      "Estudo original (213 pacientes + 197 voluntários, RM), a 20°: menisco medial sens. 0,89; esp. 0,97; LR+ 29,7; LR− 0,11; lateral sens. 0,92; esp. 0,96; LR+ 23,0; LR− 0,08. A 5°: medial 0,66/0,96; lateral 0,81/0,91. Konan (109 pacientes, artroscopia), a 20°: medial sens. 0,59; esp. 0,67; LR+ 1,79; LR− 0,61; lateral sens. 0,31; esp. 0,95; LR+ 6,2; LR− 0,73. Dor na interlinha + Thessaly a 20°: medial sens. 0,93; esp. 0,92; LR+ 11,6; LR− 0,08 (NETTEREX p. 380-381 e 384).",
    figs: [{ ref: "NETTEREX p. 380", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 7, p. 380-381 e 384" },
      { f: "COOK", ref: "cap. 13, p. 431-432" },
    ],
  },
  {
    id: "ef-joelho-ege",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Ege (agachamento com rotação)",
    resumo: "Agachamento com os pés em rotação máxima — versão em carga do McMurray.",
    tecnica:
      "Em pé, pés afastados 30–40 cm e joelhos estendidos. Menisco medial: pés em rotação externa máxima; o paciente agacha lentamente até o máximo e levanta (Fig. A). Menisco lateral: pés em rotação interna máxima e o mesmo agachamento.",
    positivo: "Dor e/ou clique na interlinha correspondente durante o agachamento — em geral perto da flexão máxima.",
    negativo: "Agachamento completo sem dor ou clique na interlinha.",
    alerta: "Exige agachamento completo: inviável em artrose avançada, dor patelofemoral importante ou joelho agudo. A rotação interna máxima limita bastante o agachamento mesmo em joelhos normais.",
    acuracia:
      "150 pacientes consecutivos (artroscopia): menisco medial sens. 0,67; esp. 0,81; LR+ 3,5; LR− 0,41; lateral sens. 0,64; esp. 0,90; LR+ 6,4; LR− 0,40 (NETTEREX p. 379; COOK p. 433). Estudo único; precisa de confirmação.",
    figs: [{ ref: "NETTEREX p. 379", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 7, p. 379" },
      { f: "COOK", ref: "cap. 13, p. 433" },
    ],
  },
  {
    id: "ef-joelho-perda-extensao",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Perda de extensão (distância calcanhar-maca)",
    resumo: "Déficit de extensão passiva comparado ao lado sadio, medido pela altura do calcanhar; útil no joelho agudo, quando Lachman e pivot são difíceis.",
    tecnica:
      "Decúbito dorsal, patela voltada para cima. Um examinador estabiliza a coxa e leva o joelho à extensão passiva máxima; um segundo mede a distância entre o calcanhar e a maca (Fig. A). Compare com o lado sadio.",
    positivo: "O joelho acometido estende menos que o sadio (calcanhar mais alto). No contexto de trauma, sugere ruptura do LCA (coto interposto, derrame, lesão associada).",
    negativo: "Extensão simétrica.",
    alerta: "Não é específico do LCA: alça de balde, corpo livre, derrame volumoso e dor também tiram a extensão. Diferencie pelo tipo de dor (ver ef-joelho-extensao-passiva) e pelo prone hanging test (desnível dos calcanhares em decúbito ventral).",
    acuracia: "196 pacientes com patologia unilateral (RM ou cirurgia): sens. 0,78; esp. 0,95; LR+ 15,6; LR− 0,23 (NETTEREX p. 375).",
    figs: [{ ref: "NETTEREX p. 375", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 7, p. 375" }],
  },
  {
    id: "ef-joelho-afundamento-posterior",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Afundamento posterior (sag sign / sinal da gravidade)",
    resumo: "Inspeção do degrau tibial anterior com o joelho fletido: primeiro passo antes de qualquer gaveta.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90–110°, pé apoiado e quadríceps totalmente relaxado. O examinador olha os dois joelhos de perfil, na altura deles, sem aplicar força (Fig. A). Variante: quadris e joelhos a 90° com as pernas sustentadas pelos calcanhares (Fig. B), que acentua o efeito da gravidade (ver também ef-joelho-godfrey).",
    positivo: "A tíbia do lado lesado “afunda” em relação ao fêmur: tuberosidade tibial menos saliente, degrau anterior apagado. Indica lesão do LCP (pode haver também cápsula posterior e complexo arqueado).",
    negativo: "Perfis simétricos, degrau tibial anterior preservado.",
    alerta:
      "Se não perceber o afundamento antes de fazer a gaveta anterior, uma tíbia posteriorizada que volta à posição neutra é lida como “gaveta anterior positiva” — erro clássico que leva a diagnosticar LCA em vez de LCP.",
    acuracia: "Útil como triagem quando negativo (alta sensibilidade relatada), mas dependente do examinador e menos confiável em lesões multiligamentares (COOK p. 453). SHULTZ (p. 495) não traz sens./esp. para esta manobra.",
    figs: [
      { ref: "SHULTZ p. 495", rotulo: "A" },
      { ref: "CLINTEST p. 275", rotulo: "B" },
    ],
    fontes: [
      { f: "SHULTZ", ref: "cap. 17, p. 495" },
      { f: "CLINTEST", ref: "cap. 6, p. 258 (Fig. 6.58)" },
      { f: "COOK", ref: "cap. 13, p. 453" },
    ],
  },
  {
    id: "ef-joelho-gaveta-posterolateral",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Gaveta posterolateral (Hughston)",
    resumo: "Gaveta posterior feita em rotação neutra, externa e interna para detectar a rotação posterolateral do platô lateral.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90°, pé fixo. Faça a gaveta posterior com a tíbia em rotação neutra, em 15° de rotação externa e em 15° de rotação interna, observando os dois platôs.",
    positivo:
      "Na fase de empurrar, o platô tibial lateral recua mais que o medial (rotação posterolateral), sobretudo em rotação externa. Sugere instabilidade rotatória posterolateral.",
    negativo: "Os dois platôs recuam igualmente e de forma simétrica ao lado sadio.",
    alerta:
      "Em rotação interna as fibras íntegras do LCP se tensionam: qualquer translação posterior nessa posição indica lesão do LCP. Com o LCP roto, a rotação posterolateral pura pode não aparecer, porque some o pivô central.",
    acuracia: "Sem dados de acurácia ou confiabilidade nas modificações descritas (COOK p. 463).",
    fontes: [{ f: "COOK", ref: "cap. 13, p. 463" }],
  },
  {
    id: "ef-joelho-apreensao-patelar-dinamica",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Apreensão patelar dinâmica (moving patellar apprehension test)",
    resumo: "Apreensão provocada com a patela lateralizada durante o arco de flexão e desaparecida com a patela medializada; muito mais acurada que a forma estática.",
    tecnica:
      "Decúbito dorsal, tornozelo para fora da maca, joelho estendido. 1) Segure a patela deslocada lateralmente e flexione o joelho até 90° e volte à extensão (Fig. A). 2) Repita com a patela deslocada medialmente.",
    positivo: "Apreensão e/ou contração do quadríceps na fase com deslize lateral e ausência de apreensão na fase com deslize medial. Indica instabilidade lateral da patela.",
    negativo: "Nenhuma apreensão em nenhuma das fases.",
    alerta: "A segunda fase (medial) funciona como controle e alívio — se também provoca apreensão, pense em ansiedade, dor anterior inespecífica ou instabilidade medial (rara, quase sempre pós-operatória).",
    acuracia: "51 pacientes operados com suspeita de instabilidade (referência: luxação sob anestesia): sens. 1,0; esp. 0,88; LR+ 8,3; LR− 0,00 (NETTEREX p. 382). Estudo pequeno.",
    figs: [{ ref: "NETTEREX p. 382", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 7, p. 382" }],
  },
  {
    id: "ef-joelho-sinal-j",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Sinal do J (trajeto patelar dinâmico)",
    resumo: "Observação da trajetória da patela na extensão ativa: desvio lateral brusco no fim da extensão desenha um “J” invertido.",
    tecnica:
      "Paciente sentado na borda da maca. Pede-se extensão ativa de 90° até a extensão completa enquanto o examinador observa a patela de frente; apoiar levemente polegar e indicador de cada lado da patela ajuda a acompanhar o trajeto (Fig. A). Compare com o lado oposto.",
    positivo:
      "Na extensão terminal a patela sai da tróclea e desvia lateralmente (com inclinação) de forma abrupta, desenhando um J invertido (Fig. B). Indica predomínio das forças laterais (VMO insuficiente, retináculo lateral tenso, displasia troclear, patela alta) e risco de instabilidade patelar; no extremo, luxação habitual a cada extensão.",
    negativo: "A patela sobe em linha reta e só desvia/inclina discretamente no fim da extensão — padrão normal.",
    alerta: "Um pequeno desvio lateral terminal é fisiológico; só o desvio marcado e assimétrico tem significado. Correlacione com glide patelar, apreensão e imagem (altura patelar, TA-GT, displasia troclear).",
    acuracia: "Sem dados de acurácia nas fontes consultadas.",
    figs: [
      { ref: "REIDER p. 247", rotulo: "A" },
      { ref: "EXAMDIAG p. 194", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 239 (Fig. 6-66)" },
      { f: "EXAMDIAG", ref: "cap. 5, p. 194 do PDF (Figs. 5.8 e 5.9)" },
    ],
  },
  {
    id: "ef-joelho-clarke",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Clarke (sinal de Zohlen / compressão suprapatelar)",
    resumo: "Contração do quadríceps contra a patela empurrada distalmente; provoca dor patelofemoral, mas com baixa acurácia.",
    tecnica:
      "Decúbito dorsal, joelho estendido e relaxado (ou sobre um apoio). O examinador apoia a borda da mão (espaço entre polegar e indicador) logo acima do polo superior da patela e a empurra distalmente; então pede contração do quadríceps (Fig. A).",
    positivo: "Dor retropatelar com a contração, reproduzindo a queixa. Sugere condropatia/dor patelofemoral.",
    negativo: "Contração indolor.",
    alerta: "Feito com força, é positivo em quase todos — use pressão moderada e compare com o outro lado. Não use isoladamente para diagnosticar condromalácia.",
    acuracia:
      "Faixa de estudos (Doberstein, Elton, Nijs, Niskanen): sens. 0,29–0,49; esp. 0,67–0,95; LR+ 0,90–7,40; LR− 0,70–1,10 (SHULTZ p. 514). Pouco útil para diagnosticar patologia patelofemoral; estudos de baixa qualidade (COOK p. 474).",
    figs: [{ ref: "CLINTEST p. 224", rotulo: "A" }],
    fontes: [
      { f: "CLINTEST", ref: "cap. 6, p. 206 (Fig. 6.7)" },
      { f: "SHULTZ", ref: "cap. 17, p. 514" },
      { f: "COOK", ref: "cap. 13, p. 474" },
    ],
  },
  {
    id: "ef-joelho-noble",
    regiao: "joelho",
    grupo: "Banda iliotibial",
    nome: "Noble (compressão da banda iliotibial)",
    resumo: "Compressão da banda iliotibial sobre o epicôndilo lateral durante a extensão; reproduz a dor da síndrome do atrito da banda iliotibial.",
    tecnica:
      "Decúbito dorsal, quadril fletido ao menos 45° e joelho a 90°. O examinador controla a perna pelo pé e comprime com o polegar a banda iliotibial logo acima do epicôndilo femoral lateral — o ponto de maior dor à palpação (Fig. A) — enquanto o joelho é estendido passiva ou ativamente.",
    positivo: "Dor no epicôndilo lateral por volta de 30° antes da extensão completa, quando a banda passa sobre o côndilo. Sugere síndrome do atrito da banda iliotibial.",
    negativo: "Extensão indolor sob compressão.",
    alerta: "Diferencie de lesão do menisco lateral (dor na interlinha, abaixo do epicôndilo), tendinopatia do bíceps femoral (cabeça da fíbula) e do poplíteo. Avalie a tensão da banda pelo teste de Ober (quadril).",
    acuracia: "Sem dados de acurácia (SHULTZ p. 508: sens./esp. não disponíveis).",
    figs: [{ ref: "REIDER p. 231", rotulo: "A" }],
    fontes: [
      { f: "SHULTZ", ref: "cap. 17, p. 508" },
      { f: "REIDER", ref: "cap. 6, p. 223 (Fig. 6-36A)" },
    ],
  },
  {
    id: "ef-joelho-renne",
    regiao: "joelho",
    grupo: "Banda iliotibial",
    nome: "Renne (agachamento monopodal)",
    resumo: "Versão em carga da compressão da banda iliotibial: dor lateral ao agachar sobre o membro acometido.",
    tecnica:
      "Em pé, apoio só no membro examinado. O paciente flexiona o joelho lentamente (meio agachamento), enquanto o examinador palpa a banda iliotibial sobre o epicôndilo femoral lateral.",
    positivo: "Dor (às vezes com rangido) sobre o epicôndilo lateral ao passar pela faixa de cerca de 30° de flexão, onde a banda cruza o côndilo. Sugere síndrome do atrito da banda iliotibial.",
    negativo: "Agachamento monopodal indolor na face lateral.",
    alerta: "Teste clássico (Renne, 1975) sem descrição detalhada nem estudo de acurácia nas fontes desta aba; o ângulo citado refere-se ao ponto de atrito descrito para a síndrome (SHULTZ p. 508). Confirme com Noble e palpação.",
    fontes: [
      { f: "SHULTZ", ref: "cap. 17, p. 508 (fisiopatologia do atrito a cerca de 30°)" },
      { f: "REIDER", ref: "cap. 6, p. 223" },
    ],
  },
];
