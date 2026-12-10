import type { TemaMusc } from "./types";

// Musculação — Exercícios por grupo muscular: membros superiores e tronco
// (peito, costas, ombros, bíceps, tríceps, antebraço). Um tema por grupo; uma
// seção por exercício, com músculos, execução, erros, ajustes e cuidados.
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.
// Figuras: "<FONTE> p. <página do PDF>".

export const MUSC_EX_SUPERIORES: TemaMusc[] = [
  // ───────────────────────────── PEITO ─────────────────────────────
  {
    id: "m-ex-peito",
    titulo: "Peito: exercícios, execução e anatomia",
    genero: "todos",
    tipo: "exercicios",
    grupo: "Peito",
    resumo:
      "Peitoral maior (porções clavicular e esternal), serrátil anterior e peitoral menor. Os empurrar horizontais (supinos, flexão, mergulho) somam deltoide anterior e tríceps; os de adução horizontal (crucifixo, voador, crossover) isolam o peitoral. Ângulo do banco, largura da pegada e profundidade da descida mudam o foco e a carga sobre o ombro.",
    tags: ["peito", "peitoral maior", "supino", "supino inclinado", "supino declinado", "crucifixo", "voador", "peck deck", "crossover", "flexão de braço", "mergulho", "pullover", "serrátil anterior"],
    secoes: [
      {
        t: "Anatomia funcional do peito",
        itens: [
          "Peitoral maior: músculo em leque com duas cabeças — clavicular (superior, da clavícula) e esternal (inferior, do esterno). Convergem num tendão que se torce ao inserir no úmero: a cabeça superior insere por baixo da inferior (BBANAT2 cap. 2).",
          "Ações do peitoral maior: adução, flexão e rotação interna do ombro — leva o braço à frente e através do tórax. Na prática, três regiões (superior, média e inferior), recrutadas conforme o ângulo do braço em relação ao tronco (BBANAT2 cap. 2).",
          "Serrátil anterior: da face profunda da escápula às oito costelas superiores; protrai e fixa a escápula no gradil costal. Trabalha muito no final (travamento) da flexão de braço e do supino (BBANAT2 cap. 2).",
          "Peitoral menor: profundo, função secundária, não contribui para o volume do peito (BBANAT2 cap. 2).",
          "Sinérgicos: deltoide anterior e tríceps em todos os empurrar; a cabeça longa do bíceps fica sob tensão nos crucifixos com cotovelo estendido (BBANAT2 cap. 2).",
          "Ângulo do banco: inclinado de 30 a 45° enfatiza a porção superior; a partir de 60° o foco passa ao deltoide anterior; declinado de 20 a 40° enfatiza a porção inferior (BBANAT2 cap. 2).",
          "Pegada: fechada → porção interna e mais tríceps; aberta → mais alongamento, porção externa e menos tríceps; pegada supinada no supino desloca o trabalho para o tríceps (BBANAT2 cap. 2).",
          "Postura nos bancos: contato em cinco pontos — cabeça, ombros e parte alta das costas, glúteos, pé direito e pé esquerdo no chão — durante toda a série (NSCA cap. 16).",
        ],
        figs: ["BBANAT2 p. 52", "BBANAT p. 46"],
      },
      {
        t: "Supino reto com barra",
        itens: [
          "Principais: peitoral maior (porção média). Secundários: deltoide anterior, tríceps braquial; serrátil anterior no travamento (BBANAT2; NSCA).",
          "1. Deite em contato de cinco pontos, olhos logo abaixo da barra no suporte; pegada pronada fechada (polegar em volta da barra), um pouco mais larga que os ombros.",
          "2. Retire a barra com ajuda do auxiliar e posicione-a sobre o peito, cotovelos estendidos.",
          "3. Desça sob controle até tocar o peito na altura dos mamilos, com punhos firmes e antebraços verticais e paralelos.",
          "4. Empurre para cima e levemente para trás até estender os cotovelos, sem tirar o quadril do banco (NSCA cap. 16).",
          "Erros comuns: quicar a barra no peito; tirar o quadril do banco ou elevar o tórax ao encontro da barra; pegada sem polegar (pegada falsa) (NSCA).",
          "Ajustes: pegada na largura dos ombros ou pouco mais é o padrão; fechada enfatiza porção interna e tríceps; aberta, porção externa. Parar logo antes do travamento mantém a tensão no peitoral; afastar os cotovelos ao descer aumenta o isolamento (BBANAT2).",
          "Cuidado ortopédico: pegada muito aberta com cotovelos afastados e pegada pronada maximiza o alongamento e o risco de ruptura do tendão do peitoral (DELAFEM). Arquear a lombar dá mais carga, mas reduz a amplitude e expõe a coluna (DELAFEM). Cargas altas sempre com auxiliar (NSCA).",
        ],
        figs: ["BBANAT2 p. 64", "BBANAT p. 55", "NEWANAT p. 309", "DELAFEM p. 265"],
      },
      {
        t: "Supino reto com halteres",
        itens: [
          "Principais: peitoral maior. Secundários: deltoide anterior, tríceps braquial (BBANAT2; NSCA).",
          "1. Deite em contato de cinco pontos com os halteres na pegada pronada; leve-os acima do peito com cotovelos estendidos.",
          "2. Desça na vertical em direção à linha dos mamilos, punhos firmes sobre os cotovelos.",
          "3. Suba e aproxime os halteres no alto, sem bater um no outro com força.",
          "Erros comuns: halteres desalinhados (um sobe antes do outro); arquear a lombar; descer mais que a mobilidade do ombro permite.",
          "Ajustes: pegada pronada dá mais alongamento no fundo; neutra (palmas frente a frente) dá melhor contração no travamento (BBANAT2). Cotovelos junto ao corpo e pegada neutra alongam menos o peitoral e transferem trabalho ao ombro; cotovelos bem abertos e pegada pronada alongam mais, com maior risco tendíneo (DELAFEM).",
          "Auxílio: o auxiliar segura os antebraços perto dos punhos, não os halteres (NSCA cap. 16).",
          "Cuidado ortopédico: a amplitude é maior que com barra — controle o fundo. Com dor anterior no ombro, prefira pegada neutra e cotovelos mais próximos do tronco.",
        ],
        figs: ["BBANAT2 p. 66", "BBANAT p. 57", "NEWANAT p. 306", "DELAWO p. 117"],
      },
      {
        t: "Supino inclinado (barra ou halteres)",
        itens: [
          "Principais: porção clavicular (superior) do peitoral maior. Secundários: deltoide anterior, tríceps braquial (BBANAT2).",
          "1. Banco a 30–45°, contato de cinco pontos; barra com pegada pronada um pouco mais larga que os ombros, ou halteres em pegada pronada acima do rosto.",
          "2. Desça para baixo e um pouco para fora, até perto das axilas, na linha do terço superior do tórax (entre clavículas e mamilos), punhos acima dos cotovelos.",
          "3. Empurre de volta, halteres no mesmo ritmo e convergindo levemente, até estender os cotovelos (NSCA cap. 16).",
          "Erros comuns: arquear demais a lombar; amplitude insuficiente (NSCA).",
          "Ajustes: quanto mais inclinado, mais alto o foco; a partir de 60° o exercício vira trabalho de deltoide anterior (BBANAT2). Como o esforço se concentra na porção superior, a carga suportada é menor que no reto ou declinado (DELAFEM).",
          "Observação: Delavier (livro para mulheres) prioriza o inclinado porque trabalha a parte visível do peitoral e o deltoide anterior ao mesmo tempo (DELAFEM).",
          "Cuidado ortopédico: com impacto subacromial ou dor no ombro, prefira inclinação moderada, halteres e pegada neutra.",
        ],
        figs: ["BBANAT2 p. 54", "BBANAT2 p. 56", "BBANAT p. 47", "DELAFEM p. 269"],
      },
      {
        t: "Supino declinado (barra ou halteres)",
        itens: [
          "Principais: porção esternal (inferior) do peitoral maior. Secundários: tríceps braquial, deltoide anterior (BBANAT2).",
          "1. Banco declinado com os pés presos; desça a barra (pegada na largura dos ombros) ou os halteres em direção à parte baixa do peito.",
          "2. Afaste os cotovelos durante a descida para isolar o peitoral.",
          "3. Empurre até estender os cotovelos, sem soltar os pés do apoio.",
          "Ajustes: declínio de 20 a 40° é o mais eficaz para a porção inferior; mais íngreme desloca o foco ao tríceps. Pegada aberta → porção externa e mais alongamento; fechada → porção interna e tríceps (BBANAT2).",
          "Erros comuns: declínio excessivo; perder o apoio dos pés; descer a barra no pescoço.",
          "Observação: Delavier considera o declinado útil sobretudo para quem quer marcar a separação entre peito e abdome, e dispensável para mulheres (DELAFEM).",
          "Cuidado: entrar e sair do banco com auxílio; a posição de cabeça para baixo pode ser mal tolerada por quem tem tontura ou hipertensão mal controlada.",
        ],
        figs: ["BBANAT2 p. 74", "BBANAT2 p. 76", "BBANAT p. 63", "NEWANAT p. 311"],
      },
      {
        t: "Supino na máquina (chest press)",
        itens: [
          "Principais: peitoral maior. Secundários: deltoide anterior, tríceps braquial (NSCA).",
          "1. Sente em contato de cinco pontos; ajuste o banco para que os pegadores fiquem na altura dos mamilos.",
          "2. Pegada pronada fechada; empurre até estender os cotovelos, sem travá-los com força e sem arquear a lombar.",
          "3. Volte devagar à posição inicial, mantendo o encosto (NSCA cap. 16).",
          "Erros comuns: afastar as costas do encosto; encurtar a amplitude na volta (NSCA).",
          "Ajustes: máquinas dão mais estabilidade e segurança que a barra livre; a pegada neutra isola melhor o peitoral que a pronada (BBANAT2). Smith é um meio-termo entre barra livre e máquina (DELAFEM).",
          "Cuidado ortopédico: boa escolha para iniciantes, idosos e retorno pós-lesão. Ajuste o banco para que o ombro não fique em extensão excessiva no fundo.",
        ],
        figs: ["NSCA p. 998", "DELAFEM p. 267"],
      },
      {
        t: "Crucifixo com halteres (reto e inclinado)",
        itens: [
          "Principais: peitoral maior. Secundário: deltoide anterior (BBANAT2; NSCA).",
          "1. Deitado em contato de cinco pontos, halteres acima do peito em pegada neutra, cotovelos levemente flexionados e apontando para os lados.",
          "2. Desça em arco amplo até o nível dos ombros ou do peito, com mão, punho, cotovelo e ombro no mesmo plano vertical.",
          "3. Volte em arco ao ponto de partida, como quem abraça uma árvore, mantendo a leve flexão dos cotovelos (NSCA cap. 16).",
          "Erros comuns: estender demais os cotovelos; descer abaixo do nível do ombro (NSCA).",
          "Ajustes: no banco inclinado (30–45°) foco na porção superior, partindo com os halteres acima do rosto; no declinado, porção inferior. Pegada pronada é variação aceitável (BBANAT2; NSCA).",
          "Cuidado ortopédico: quanto mais desce, maior o alongamento e o risco de lesão do músculo e do ombro — parar no nível do peito (BBANAT2). Não buscar carga máxima: é exercício de isolamento.",
        ],
        figs: ["BBANAT2 p. 68", "BBANAT2 p. 58", "NEWANAT p. 314", "DELAWO p. 119"],
      },
      {
        t: "Crossover e crucifixo no cabo",
        itens: [
          "Principais: peitoral maior — porção esternal no crossover alto; porção superior no cabo de polia baixa. Secundários: deltoide anterior, bíceps (BBANAT2).",
          "1. Crossover: em pé entre as polias altas, um pé à frente, tronco ereto ou levemente inclinado; pegadores em D, cotovelos levemente flexionados.",
          "2. Traga as mãos em arco para frente e para baixo até se encontrarem; volte controlando.",
          "3. Polia baixa: mãos sobem em arco à frente até a altura do peito; fique um pouco à frente das polias para melhorar a trajetória (BBANAT2).",
          "Ajustes: encontro das mãos na altura do quadril → fibras mais baixas; na altura do peito → porção média; cruzar as mãos amplia o arco e a porção interna (BBANAT2). Tronco inclinado à frente → porção média (DELAFEM). Também pode ser feito deitado em banco reto ou inclinado com cabos (BBANAT2) ou com elástico em casa (DELAWO).",
          "Erros comuns: transformar o movimento em empurrar (flexionar e estender os cotovelos); balançar o tronco.",
          "Cuidado ortopédico: deixar as mãos passarem acima dos ombros na volta dá mais alongamento, mas estressa o ombro sem necessidade (BBANAT2). Leve flexão do cotovelo alivia a tensão no bíceps (BBANAT2).",
        ],
        figs: ["BBANAT2 p. 80", "BBANAT2 p. 60", "BBANAT p. 67", "DELAFEM p. 275"],
      },
      {
        t: "Voador (peck deck / crucifixo na máquina)",
        itens: [
          "Principais: peitoral maior. Secundários: deltoide anterior (BBANAT2; NSCA).",
          "1. Sente em contato de cinco pontos; ajuste o banco para que os pegadores fiquem no meio do peito, braços paralelos ao chão; pegada neutra.",
          "2. Aproxime os pegadores mantendo leve flexão dos cotovelos até os dedos se tocarem à frente.",
          "3. Volte devagar, sem deixar o peso bater (NSCA cap. 16).",
          "Erros comuns: tirar as costas do encosto (sobrecarga lombar); amplitude incompleta (NSCA).",
          "Ajustes: a porção interna trabalha mais no fechamento; parciais curtas perto do fechamento enfatizam essa região. Pegada neutra funciona melhor; cotovelos firmes e levemente flexionados (BBANAT2).",
          "Cuidado ortopédico: ajuste a máquina para que os braços não passem atrás do plano do tronco no início — abdução com rotação externa é a posição de risco para instabilidade anterior.",
        ],
        figs: ["BBANAT2 p. 72", "BBANAT p. 61", "DELAFEM p. 274"],
      },
      {
        t: "Flexão de braço",
        itens: [
          "Principais: peitoral maior, tríceps braquial, deltoide anterior. Secundários: serrátil anterior, trapézio, reto do abdome (BWANAT).",
          "1. Mãos no chão um pouco mais largas que os ombros, sob os cotovelos; pés juntos; corpo em linha reta dos calcanhares à cabeça.",
          "2. Contraia glúteos e abdome; com os braços a cerca de 45° do tronco, desça até o peito tocar o chão.",
          "3. Suba até estender os cotovelos (BWANAT).",
          "Erros comuns: deixar o quadril cair, mãos afastadas demais e amplitude incompleta (BWANAT).",
          "Variações: com joelhos apoiados (alavanca curta, cerca de 20% menos peso corporal), mãos elevadas (mais fácil), pés elevados (mais difícil), mãos afastadas (BWANAT); carga extra com elástico passado nas costas (DELAWO). Progressões detalhadas em NEWANAT.",
          "Cuidado ortopédico: punho doloroso — apoie em halteres ou barras de flexão para manter o punho neutro (DELAWO). Mãos muito afastadas aumentam o alongamento do tendão do peitoral; mãos próximas são mais seguras para o tendão (DELAWO).",
        ],
        figs: ["BWANAT p. 59", "NEWANAT p. 299", "DELAWO p. 115"],
      },
      {
        t: "Mergulho nas paralelas (ênfase no peito)",
        itens: [
          "Principais: porção esternal (inferior) do peitoral maior. Secundários: tríceps braquial, deltoide anterior (BBANAT2).",
          "1. Apoie-se nas paralelas com os braços estendidos e os joelhos flexionados.",
          "2. Incline levemente o tronco à frente e desça com os antebraços verticais até sentir alongamento no peito.",
          "3. Suba até estender os cotovelos (BWANAT; BBANAT2).",
          "Ajustes: tronco inclinado e cotovelos afastados → peito; tronco ereto → tríceps; pegada com polegares para trás → tríceps. A máquina de mergulho restringe o tronco e tende a trabalhar mais o tríceps. Carga extra com cinto de lastro (BBANAT2).",
          "Erros comuns: amplitude incompleta (BWANAT).",
          "Cuidado ortopédico: desça o suficiente para alongar, mas não a ponto de forçar o ombro (BWANAT). A extensão do ombro com todo o peso corporal sobrecarrega a cápsula anterior e a acromioclavicular — evite em instabilidade anterior ou artrose/dor acromioclavicular.",
        ],
        figs: ["BBANAT2 p. 82", "BBANAT p. 69", "BWANAT p. 72", "NEWANAT p. 319"],
      },
      {
        t: "Pullover com halter",
        itens: [
          "Principais: serrátil anterior, intercostais, grande dorsal. Secundários: peitoral maior, peitoral menor, tríceps braquial (BBANAT2).",
          "1. Apoie a parte alta das costas atravessada no banco (ou deite ao longo dele), pés firmes; segure o halter com as palmas contra a face interna do disco, braços acima do peito.",
          "2. Leve o halter para baixo e para trás da cabeça, num arco de cerca de 90°, inspirando e expandindo o tórax.",
          "3. Volte à vertical expirando (BBANAT2).",
          "Ajustes: braços quase estendidos dão ênfase ao peito; cotovelos flexionados a 90° deslocam o trabalho ao grande dorsal (DELAWO). Pare com o halter acima da cabeça, sem trazê-lo até o abdome (DELAFEM).",
          "Erros comuns: carga alta; flexionar demais os cotovelos (vira exercício de costas) (DELAFEM).",
          "Cuidado ortopédico: o ombro fica em posição instável — carga leve, mais repetições; evite em quem tem dor ou lesão no ombro (DELAFEM; DELAWO; BBANAT2). Com barra o equilíbrio é mais difícil e o ombro sofre mais; prefira halter (DELAFEM).",
        ],
        figs: ["BBANAT2 p. 228", "BBANAT p. 194", "DELAWO p. 121", "DELAFEM p. 278"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Travamento dos cotovelos no supino",
        texto:
          "A NSCA manda empurrar até a extensão completa dos cotovelos (sem travar com força nas máquinas). Evans sugere parar logo antes do travamento para manter a tensão no peitoral, e Delavier recomenda que mulheres, pelo maior recurvato do cotovelo, não estendam completamente com cargas altas.",
        fontes: ["NSCA", "BBANAT2", "DELAFEM"],
      },
      {
        tipo: "concorda",
        tema: "Profundidade do crucifixo",
        texto:
          "NSCA e Evans concordam em limitar a descida ao nível do ombro ou do peito; descer mais aumenta o alongamento e o risco de lesão do músculo e do ombro.",
        fontes: ["NSCA", "BBANAT2"],
      },
      {
        tipo: "diverge",
        tema: "Papel do pullover",
        texto:
          "Evans classifica o pullover como exercício de serrátil anterior e intercostais (no capítulo de abdome); Delavier & Gundill o descrevem como isolador de peito (braços estendidos) ou de dorsal (braços flexionados); o livro feminino de Delavier o vê como exercício de alongamento e postura, não de ganho de massa do peito.",
        fontes: ["BBANAT2", "DELAWO", "DELAFEM"],
      },
    ],
    orientacoes: {
      seguranca: [
        "Contato de cinco pontos em todo exercício deitado ou sentado no banco (NSCA cap. 16).",
        "Expire ao passar o ponto mais difícil da subida e inspire na descida; Valsalva só em atletas experientes e por no máximo 1–2 s (NSCA cap. 16).",
        "Supino com barra e cargas altas: sempre com auxiliar; com halteres, o auxiliar segura os antebraços perto dos punhos (NSCA cap. 16).",
        "Ombro doloroso: halteres ou máquina, pegada neutra, cotovelos mais próximos do tronco e amplitude que não leve o braço atrás do plano do corpo.",
      ],
      naoPode: [
        "Quicar a barra no peito ou tirar o quadril do banco (NSCA).",
        "Descer crucifixos e crossovers além do nível do ombro com carga alta (BBANAT2).",
        "Pullover pesado ou em quem tem dor no ombro (DELAFEM).",
        "Mergulho profundo em instabilidade anterior do ombro ou dor acromioclavicular.",
      ],
      pode: [
        "Flexão de braço como alternativa ao supino em casa — é um supino invertido, move o corpo em vez dos braços (DELAFEM).",
        "Usar apoios ou halteres na flexão para proteger o punho (DELAWO).",
      ],
    },
    fontes: [
      { f: "BBANAT2", ref: "cap. 2 (Peito), PDF pp. 51–83; pullover PDF pp. 228–229" },
      { f: "BBANAT", ref: "cap. 2 (Peito), PDF pp. 44–70; pullover PDF p. 194" },
      { f: "NSCA", ref: "cap. 16 (técnica de exercícios com pesos livres e máquinas), PDF pp. 949–1001" },
      { f: "NEWANAT", ref: "Peito, PDF pp. 299–320" },
      { f: "BWANAT", ref: "flexão e mergulho, PDF pp. 59–73" },
      { f: "DELAWO", ref: "Peito, PDF pp. 112–125" },
      { f: "DELAFEM", ref: "Peito, PDF pp. 259–281" },
    ],
  },
];
