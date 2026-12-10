import type { TemaMusc } from "./types";

// Musculação — Exercícios por grupo muscular: membros inferiores e abdome.
// Um tema por grupo: anatomia funcional + uma seção por exercício (músculos,
// execução, erros, variações e cuidados ortopédicos). Texto em palavras próprias;
// números só quando presentes na fonte citada. Figuras = página do PDF.

export const MUSC_EX_INFERIORES: TemaMusc[] = [
  // ───────────────────────────── QUADRÍCEPS ─────────────────────────────
  {
    id: "m-ex-quadriceps",
    genero: "todos",
    tipo: "exercicios",
    grupo: "Coxas",
    titulo: "Quadríceps: exercícios, execução e anatomia",
    resumo:
      "Agachamentos, leg press, hack, afundos, subida no banco e cadeira extensora, com músculos recrutados, execução, erros e cuidados com joelho e coluna. A escolha entre livre, guiado e máquina depende da morfologia (comprimento do fêmur × tronco), da mobilidade de tornozelo/quadril e da tolerância femoropatelar e lombar.",
    tags: ["quadríceps", "agachamento", "agachamento frontal", "goblet", "hack", "leg press", "afundo", "búlgaro", "step-up", "cadeira extensora", "sissy squat", "pistol", "joelho", "femoropatelar"],
    secoes: [
      {
        t: "Anatomia funcional do quadríceps",
        itens: [
          "Quatro ventres: vasto lateral, vasto medial, vasto intermédio (profundo, coberto pelos demais) e reto femoral; convergem no tendão quadricipital, patela e ligamento patelar até a tuberosidade da tíbia (DELAFEM; BBANAT2 cap. 5).",
          "Ação comum: extensão do joelho. O reto femoral é biarticular (cruza o quadril) e também flete o quadril — por isso entra em exercícios abdominais e de elevação de pernas e é pouco solicitado quando o quadril está muito fletido (DELAFEM; NEWANAT).",
          "Sinergistas nos multiarticulares: glúteo máximo e adutor magno (extensão do quadril), isquiotibiais (estabilização), eretores da espinha (manter tronco), sóleo/gastrocnêmio (tornozelo) (BBANAT2; NSCA cap. 16).",
          "Morfologia muda o exercício: quanto mais longo o fêmur em relação ao tronco, maior a inclinação anterior no agachamento, mais glúteo/isquiotibiais e mais carga lombar; fêmur curto favorece tronco vertical e ênfase no quadríceps (DELAFEM; DELAWO).",
          "Base afastada desloca trabalho para adutores e glúteos; base fechada concentra no quadríceps e aumenta a solicitação do joelho (DELAFEM; DELAWO; BBANAT2).",
        ],
        figs: ["DELAFEM p. 81", "BBANAT2 p. 161", "BWANAT p. 139", "BBANAT p. 139"],
      },
      {
        t: "Agachamento livre com barra (back squat)",
        itens: [
          "Principais: quadríceps, glúteo máximo. Secundários: isquiotibiais, adutores, eretores da espinha, abdominais, panturrilha (BBANAT2; NSCA cap. 16).",
          "Execução: barra apoiada no trapézio/deltoide posterior (barra alta, na base do pescoço, ou barra baixa, mais larga e sobre o trapézio médio), nunca sobre a cervical; pés na largura dos ombros ou um pouco mais, pontas levemente para fora (NSCA cap. 16; DELAFEM).",
          "Descer flexionando quadril e joelho juntos, mantendo o ângulo do tronco com o solo relativamente constante, calcanhares no chão e joelhos alinhados aos pés (NSCA cap. 16).",
          "Profundidade-limite (NSCA): coxas paralelas ao solo, OU o tronco começa a fletir/arredondar, OU o calcanhar sai do chão — o que vier primeiro. Subir estendendo quadril e joelho na mesma velocidade.",
          "Respiração: expirar após o ponto de maior dificuldade (sticking point); Valsalva só em atleta experiente, com carga alta, por 1 a 2 s no máximo. Cinto: apenas em séries próximas do máximo em exercícios que carregam a coluna (NSCA cap. 16).",
        ],
        figs: ["DELAFEM p. 87", "BBANAT2 p. 166", "BBANAT p. 145", "NEWANAT p. 180"],
      },
      {
        t: "Agachamento livre — erros comuns e cuidados ortopédicos",
        itens: [
          "Erros: calcanhar subindo, tronco caindo para a frente ou dorso arredondando na subida, valgo dinâmico (joelhos para dentro) ou abdução excessiva (NSCA cap. 16); arredondar a lombar no fundo, sobretudo no fim da série (DELAFEM).",
          "Calcanhar elevado (anilha fina ou calço): ajuda quem tem fêmur longo ou tornozelo rígido a manter o tronco mais vertical; BBANAT2 cita calço de 2,5 cm, que também desloca ênfase para o quadríceps.",
          "Joelho recurvado (hiperextensão): não travar o joelho no topo; manter leve flexão para não sobrecarregar a cápsula posterior (DELAFEM).",
          "Profundidade é individual: DELAFEM e DELAWO alertam que, com fêmur longo, descer fundo força a lombar e sugerem substituir o exercício (Smith com pés à frente, leg press) em vez de insistir; BBANAT2 limita ao paralelo.",
          "Coluna: DELAFEM recomenda não fazer agachamento e terra pesados na mesma sessão quando as cargas crescem; olhar à frente/levemente acima, sem girar a cabeça.",
          "Fatores de correção (NEWANAT): calcanhar sobe → mobilidade de tornozelo; lombar arredonda → controle pélvico e flexibilidade de isquiotibiais/flexores do quadril; joelhos colapsam → glúteo médio/rotadores.",
        ],
        figs: ["DELAFEM p. 89", "DELAFEM p. 90", "DELAFEM p. 94", "NEWANAT p. 174"],
      },
      {
        t: "Agachamento frontal (front squat)",
        itens: [
          "Principais: quadríceps (mais que no agachamento posterior), glúteo máximo; secundários: eretores, abdominais (BBANAT2; NSCA cap. 16).",
          "Execução: barra sobre deltoides anteriores e clavículas, cotovelos altos (braços paralelos ao solo) em pegada fechada pronada ou braços cruzados; mesma mecânica de descida e limites de profundidade do agachamento posterior (NSCA cap. 16).",
          "Vantagem: tronco mais vertical, menor momento na coluna lombar; desloca recrutamento do glúteo para o quadríceps (DELAFEM; BBANAT2).",
          "Erros: deixar os cotovelos caírem (a barra rola), inclinar demais ou subir ‘de quadril’ primeiro (NSCA cap. 16).",
          "Cuidados: exige mobilidade de punho, ombro e torácica; técnica mais difícil e carga menor (BBANAT2). Alternativa com halter/kettlebell à frente (goblet) para quem não tolera a barra.",
        ],
        figs: ["DELAFEM p. 98", "DELAFEM p. 99", "NEWANAT p. 185"],
      },
      {
        t: "Agachamento com halteres e goblet",
        itens: [
          "Principais: quadríceps, glúteos; secundários: adutores, isquiotibiais, core (DELAFEM).",
          "Execução: um halter seguro entre as pernas/à frente do peito (goblet) ou dois halteres ao lado do corpo; mesma descida controlada, tronco firme, joelhos na linha dos pés.",
          "Vantagens: mais fácil manter a coluna reta e o equilíbrio do que com barra; bom para aprender o padrão e para treino em casa (DELAFEM; DELAWO).",
          "Limite: com a evolução da força, os halteres deixam de oferecer carga suficiente — migrar para barra (DELAFEM). O elástico acrescenta resistência crescente no fim da subida, onde o quadríceps é mais forte (DELAFEM; DELAWO).",
          "Cuidado: pegar e devolver os halteres do chão com a coluna neutra (padrão de terra), não em flexão lombar.",
        ],
        figs: ["DELAFEM p. 95", "DELAFEM p. 96", "DELAFEM p. 97", "DELAWO p. 149"],
      },
      {
        t: "Agachamento no Smith (guiado)",
        itens: [
          "Principais: quadríceps, glúteo máximo; secundários: isquiotibiais, adutores, eretores (BBANAT2).",
          "Execução: barra nas costas, destravar e descer até ~90° de joelho/coxas paralelas; parar alguns graus antes do bloqueio completo para manter tensão (BBANAT2).",
          "Posição dos pés: pés à frente → mais glúteo/isquiotibiais e tronco mais vertical, poupando coluna e joelho; pés sob o quadril → mais quadríceps e mais carga no joelho; juntos → quadríceps; afastados → adutores (DELAFEM; BBANAT2).",
          "Vantagem: menos risco de perder o equilíbrio — boa opção para iniciantes (DELAFEM).",
          "Limite: trajetória fixa pode não servir à morfologia de cada um e deixar a coluna em posição ruim; se a máquina ‘não encaixa’, preferir o leg press (DELAFEM).",
        ],
        figs: ["BBANAT2 p. 168", "DELAFEM p. 100", "MORAN p. 235"],
      },
      {
        t: "Agachamento hack (hack squat)",
        itens: [
          "Principais: quadríceps; secundários: glúteo máximo, isquiotibiais, adutores (BBANAT2).",
          "Execução: costas apoiadas no encosto, ombros sob as almofadas, pés na largura dos ombros; descer até ~90° de joelho e voltar sem bloquear (BBANAT2).",
          "Pés baixos na plataforma → mais quadríceps (e mais estresse anterior no joelho); pés altos → mais glúteo e isquiotibiais (BBANAT2).",
          "Vantagem: apoio da coluna e menor carga axial que o agachamento livre; prioriza quadríceps e reduz glúteo (BBANAT2; DELAFEM).",
          "Cuidado: manter coluna colada ao encosto; não deixar os joelhos colapsarem para dentro.",
        ],
        figs: ["BBANAT2 p. 172", "BBANAT p. 149", "DELAFEM p. 102"],
      },
      {
        t: "Leg press (inclinado 45° / horizontal)",
        itens: [
          "Principais: quadríceps, glúteo máximo; secundários: isquiotibiais, adutores (BBANAT2; NSCA cap. 16).",
          "Execução (NSCA): quadril, nádegas e lombar colados aos apoios; pés na largura do quadril, pontas levemente para fora; descer devagar até coxas paralelas à plataforma, joelhos alinhados aos pés; empurrar sem bloquear o joelho com força.",
          "Erros: calcanhar descolando da plataforma, joelhos para dentro ou para fora, quadril ‘rolando’ do banco no fundo (retroversão = flexão lombar sob carga) (NSCA cap. 16).",
          "Pés altos e afastados → glúteos/isquiotibiais/adutores; pés baixos e juntos → quadríceps, com mais compressão femoropatelar (BBANAT2).",
          "Encosto: ângulo de 90° entre assento e encosto aumenta ênfase em glúteo e estresse lombar; encosto mais reclinado poupa a coluna (BBANAT2). Boa alternativa ao agachamento para quem tem limitação lombar (DELAFEM).",
        ],
        figs: ["BBANAT2 p. 170", "BBANAT p. 147", "DELAFEM p. 105", "MORAN p. 237"],
      },
      {
        t: "Afundo / avanço (lunge) e passada",
        itens: [
          "Principais: quadríceps, glúteo máximo; secundários: isquiotibiais, adutores, iliopsoas da perna de trás (BBANAT2; NSCA cap. 16).",
          "Execução (NSCA): passo exagerado à frente, pé apontado para a frente; descer até o joelho de trás ficar 3–5 cm do chão; peso dividido entre a planta do pé da frente e o antepé de trás; empurrar com a perna da frente e voltar sem ‘passinhos’.",
          "Passo curto → mais quadríceps; passo longo → mais glúteo e isquiotibiais (BBANAT2; DELAFEM).",
          "Erros: passo curto demais com o joelho da frente avançando muito além do pé; tronco fletindo para a frente (NSCA cap. 16). Carga alta no afundo pode provocar dor patelar — usar carga menor que em outros exercícios de coxa (BBANAT2).",
          "Variações: halteres (mais estável), barra (mais equilíbrio), passada/caminhando, afundo reverso (passo para trás — menos frenagem no joelho da frente), Smith (DELAFEM; BBANAT2; BWANAT).",
          "Lombar: o afundo alonga o psoas da perna de trás e tende a aumentar a lordose quando ele é encurtado — controlar a pelve (DELAWO).",
        ],
        figs: ["BBANAT2 p. 174", "BBANAT p. 151", "DELAFEM p. 111", "NEWANAT p. 250"],
      },
      {
        t: "Agachamento búlgaro e agachamento dividido (split squat)",
        itens: [
          "Principais: quadríceps; secundários: glúteo máximo, adutor magno (BWANAT).",
          "Execução: base dividida com largura suficiente para a canela da frente ficar perto da vertical no fundo; tronco ereto, descer até o joelho de trás tocar ou quase tocar o chão; no búlgaro o dorso do pé de trás fica apoiado num banco (BWANAT).",
          "A maior parte do peso fica na perna da frente; a de trás só estabiliza (BWANAT).",
          "Ênfase: canela vertical e tronco inclinado → glúteo; passo mais curto, tronco ereto e joelho avançando à frente dos dedos → quadríceps (BWANAT).",
          "Erros: apoiar-se na perna de trás, perder o alinhamento joelho–2º dedo, colapso em valgo. Almofada sob o joelho de trás no split squat de peso corporal (BWANAT).",
          "Uso ortopédico: unilateral, menor carga axial na coluna que o agachamento com barra; revela e corrige assimetrias.",
        ],
        figs: ["BWANAT p. 157", "BWANAT p. 158", "DELAFEM p. 113", "MORAN p. 257"],
      },
      {
        t: "Subida no banco (step-up)",
        itens: [
          "Principais: quadríceps, glúteo máximo; secundários: isquiotibiais (NSCA cap. 16).",
          "Execução: caixa de 30–46 cm, ou altura que dê ~90° de joelho com o pé em cima (NSCA); NEWANAT sugere plataforma de 30–40 cm. Pé inteiro sobre a caixa, tronco ereto, subir estendendo quadril e joelho da perna da frente.",
          "Descer controlando com a mesma perna de apoio, colocando o pé de trás no mesmo ponto de partida (NSCA cap. 16).",
          "Erros: impulsionar com a perna de trás (tornozelo/panturrilha), inclinar o tronco à frente (NSCA cap. 16).",
          "Caixa mais alta → mais glúteo e mais amplitude de quadril (BWANAT; NEWANAT). NEWANAT pede que o joelho da frente não ultrapasse a linha dos dedos.",
        ],
        figs: ["BWANAT p. 185", "NEWANAT p. 257", "DELAFEM p. 63", "MORAN p. 215"],
      },
      {
        t: "Cadeira extensora (leg extension)",
        itens: [
          "Principais: quadríceps (os quatro ventres); secundário: tibial anterior (BBANAT2). Monoarticular de joelho, sem carga na coluna (DELAFEM).",
          "Execução: costas apoiadas, eixo do joelho alinhado ao eixo da máquina, rolo à frente do tornozelo; estender o joelho por completo sem ‘chutar’ nem bloquear com força; descer devagar (NSCA cap. 16).",
          "Amplitude: arco de ~90°; para reduzir estresse patelar, não fletir além de 90° (BBANAT2).",
          "Erros: tirar o quadril do banco, balançar o tronco, travar o joelho no fim da subida (NSCA cap. 16); arquear a lombar para ‘ajudar’ (DELAFEM).",
          "Joelho: cadeia aberta com força de cisalhamento anterior na tíbia; DELAFEM e DELAWO consideram o joelho em posição ‘precária’ — evitar cargas altas e execução explosiva, preferir séries longas e controladas.",
          "Variações: unilateral; ponta do pé para dentro/para fora muda pouco a ênfase entre vasto medial/lateral (BBANAT2); tornozeleira sentado numa cadeira ou elástico em casa (DELAFEM; DELAWO).",
        ],
        figs: ["BBANAT2 p. 164", "BBANAT p. 143", "DELAFEM p. 114", "DELAWO p. 166"],
      },
      {
        t: "Sissy squat",
        itens: [
          "Principais: quadríceps (isolador, com ênfase no reto femoral pela extensão do quadril) (DELAWO; BWANAT).",
          "Execução: base estreita, segurar num apoio; inclinar o tronco para trás enquanto os joelhos avançam e o calcanhar sobe; manter quadril estendido (linha joelho–quadril–ombro); subir pela extensão do joelho.",
          "Progressão: começar com pouca amplitude e aumentar a cada repetição; calço sob os calcanhares facilita (DELAWO).",
          "Cuidados: exercício lento, em tensão contínua, nunca explosivo; joelhos bem aquecidos. Alta carga femoropatelar — evitar em dor anterior do joelho ativa e em condropatia sintomática.",
        ],
        figs: ["DELAWO p. 156", "BWANAT p. 174", "MORAN p. 232"],
      },
      {
        t: "Agachamento com peso corporal e unilateral (pistol, no banco)",
        itens: [
          "Principais: quadríceps, glúteo máximo; secundários: adutor magno, isquiotibiais (BWANAT).",
          "Livre (air squat): base de ombros, descer controlando, joelhos na linha do 2º dedo, calcanhares no chão; é a base técnica de todos os agachamentos com carga (NEWANAT; DELAFEM).",
          "Agachamento no banco (box squat): sentar de forma controlada num banco/cadeira que define a profundidade; útil para ensinar o padrão e limitar a amplitude em joelho ou coluna sensíveis (BWANAT; DELAWO).",
          "Agachamento na parede (isometria): costas na parede, sustentar; bom primeiro estágio de fortalecimento do quadríceps (BWANAT).",
          "Unilateral (no banco → skater → pistol): muito mais difícil, sem carga axial na coluna; aumentar a amplitude aos poucos para evitar dor muscular intensa (DELAFEM; BWANAT).",
          "Agachamento profundo: NEWANAT considera seguro e eficaz sem contraindicação e com progressão; se a lordose lombar não se mantém, limitar a ~90° de joelho (ou começar com ~45°).",
        ],
        figs: ["NEWANAT p. 172", "BWANAT p. 145", "BWANAT p. 151", "BWANAT p. 155"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Profundidade do agachamento",
        texto: "BBANAT2 limita ao paralelo e diz que descer abaixo aumenta o risco para joelho e coluna; NEWANAT considera o agachamento profundo seguro e eficaz sem contraindicações e com boa progressão; NSCA define o limite pelo que vier primeiro (paralelo, flexão do tronco ou calcanhar subindo); DELAFEM/DELAWO condicionam à morfologia (fêmur longo = mais risco lombar).",
        fontes: ["BBANAT2", "NEWANAT", "NSCA", "DELAFEM", "DELAWO"],
      },
      {
        tipo: "diverge",
        tema: "Joelho à frente da ponta dos pés",
        texto: "NEWANAT orienta a não deixar o joelho passar da linha dos dedos no agachamento, afundo e subida; BWANAT recomenda deixar o joelho avançar bastante à frente dos dedos para ênfase no quadríceps no búlgaro; NSCA aponta como erro apenas o passo curto com o joelho avançando excessivamente. Na prática: o joelho pode ultrapassar os dedos se o calcanhar fica no chão e o alinhamento no plano frontal é mantido; em dor femoropatelar, limitar o avanço.",
        fontes: ["NEWANAT", "BWANAT", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Cadeira extensora e joelho",
        texto: "DELAFEM, DELAWO e BBANAT2 concordam em evitar carga alta e movimento explosivo; BBANAT2 limita a flexão a 90° para reduzir estresse patelar.",
        fontes: ["DELAFEM", "DELAWO", "BBANAT2"],
      },
    ],
    orientacoes: {
      progressao: [
        "Padrão antes da carga: agachamento livre/box → goblet → barra; split squat → búlgaro → pistol (NEWANAT; BWANAT).",
        "Ensinar o agachamento com amplitude parcial e aumentar à medida que a coluna se mantém neutra (NEWANAT).",
      ],
      seguranca: [
        "Calcanhar no chão, joelho alinhado ao 2º dedo, coluna neutra em toda a amplitude (NSCA cap. 16).",
        "Agachamento com barra nas costas e frontal pedem dois ajudantes nas pontas da barra ou rack com travas de segurança (NSCA cap. 16).",
        "Valsalva breve (1–2 s) só em atletas experientes; hipertensos e cardiopatas: expirar na subida (NSCA cap. 16).",
      ],
      pode: [
        "Joelho com dor femoropatelar: leg press/agachamento com amplitude limitada, box squat, isometria na parede, step-up baixo.",
        "Lombalgia: leg press com encosto reclinado, hack, Smith com pés à frente, unilaterais com halteres (DELAFEM; BBANAT2).",
      ],
      naoPode: [
        "Arredondar a lombar no fundo do agachamento ou no leg press (retroversão pélvica sob carga).",
        "Travar o joelho com força no topo, sobretudo em joelho recurvado (DELAFEM; NSCA).",
        "Extensora pesada e explosiva; sissy squat com dor anterior do joelho ativa.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 16 — técnica: hip sled, back squat, front squat, forward step lunge, step-up, leg (knee) extension; respiração e cinto" },
      { f: "DELAFEM", ref: "Tone Your Quadriceps (squat, leg press, lunge, leg extension)" },
      { f: "BBANAT2", ref: "cap. 5 Legs (leg extension, barbell/machine squat, leg press, hack squat, lunge)" },
      { f: "BBANAT", ref: "Legs (leg extension, squat, leg press, hack squat, lunge)" },
      { f: "NEWANAT", ref: "Compound and Power Exercises (air squat, back/front squat); Legs and Hips (lunge, bench step)" },
      { f: "DELAWO", ref: "Strengthen Your Thighs (squat, sissy squat, lunge, leg extension)" },
      { f: "BWANAT", ref: "cap. 7 Thighs (box/full/wall/single-leg squat, split squat, lunges, step-up, sissy squat)" },
      { f: "MORAN", ref: "Legs Group (sled squat, leg press, step-up, sissy squat, Smith split squat) — OCR" },
    ],
  },

  // ───────────────────────────── POSTERIORES DE COXA ─────────────────────────────
  {
    id: "m-ex-posteriores",
    genero: "todos",
    tipo: "exercicios",
    grupo: "Coxas",
    titulo: "Posteriores de coxa: exercícios, execução e anatomia",
    resumo:
      "Isquiotibiais trabalhados em dobradiça de quadril (stiff, romeno, terra, bom-dia, hiperextensão) e em flexão de joelho (mesas e cadeiras flexoras, nórdica, flexão deslizante). O ponto crítico é a lombar: manter coluna neutra e reduzir a amplitude quando ela começa a arredondar.",
    tags: ["isquiotibiais", "posteriores de coxa", "stiff", "levantamento terra romeno", "terra", "bom-dia", "mesa flexora", "cadeira flexora", "flexão nórdica", "hiperextensão", "kettlebell swing", "lombar"],
    secoes: [
      {
        t: "Anatomia funcional dos isquiotibiais",
        itens: [
          "Semitendíneo, semimembranáceo e bíceps femoral (cabeça longa e cabeça curta). Cabeças longas originam-se no túber isquiático e cruzam quadril e joelho; a cabeça curta do bíceps é monoarticular (só joelho) (DELAFEM; BBANAT2 cap. 5).",
          "Ações: extensão do quadril (biarticulares) e flexão do joelho; rotação medial (semis) e lateral (bíceps) da tíbia com joelho fletido (BBANAT2; NEWANAT).",
          "Consequência prática: dobradiças de quadril com joelho quase estendido alongam e carregam as porções biarticulares; flexoras de joelho isolam melhor e incluem a cabeça curta. Combine os dois padrões (DELAFEM; DELAWO).",
          "Músculos de sprint: lesões frequentes em esportes com aceleração; o treino excêntrico reduz a incidência de estiramentos (DELAWO; BWANAT).",
          "Equilíbrio flexores × extensores do joelho: programas focados só no quadríceps favorecem lesões do joelho (DELAWO).",
        ],
        figs: ["DELAFEM p. 117", "BBANAT2 p. 162", "BBANAT p. 141", "BWANAT p. 139"],
      },
      {
        t: "Stiff com barra (stiff-leg deadlift)",
        itens: [
          "Principais: isquiotibiais, glúteo máximo; secundários: eretores da espinha, quadríceps (BBANAT2).",
          "Execução: pés sob o quadril, joelhos leve a moderadamente fletidos e fixos; com coluna neutra, flexionar o quadril e descer a barra sob controle; subir estendendo o quadril (NSCA cap. 16).",
          "Fim da descida (NSCA): quando as anilhas tocam o chão, OU a coluna sai da posição neutra, OU os joelhos estendem por completo, OU o calcanhar sobe. Não é preciso subir num banco para aumentar amplitude: com a pelve em anteversão máxima o isquiotibial já está em alongamento total (BBANAT2).",
          "Erros: perder a coluna neutra, quicar a barra no chão, fletir ativamente os joelhos (NSCA cap. 16); puxar com as costas em vez dos posteriores (DELAFEM).",
          "Lombar: quando os eretores cansam e a curvatura se perde, reduzir a amplitude em vez de arredondar (DELAFEM; DELAWO). Exercício ‘mais perigoso do que parece’ e que gera dor muscular tardia intensa — progredir carga devagar (DELAFEM).",
        ],
        figs: ["DELAFEM p. 123", "BBANAT2 p. 180", "BBANAT p. 156", "DELAWO p. 171"],
      },
      {
        t: "Levantamento terra romeno (RDL) e stiff com halteres",
        itens: [
          "Principais: isquiotibiais, glúteo máximo; secundários: eretores da espinha (NSCA cap. 16; BBANAT2).",
          "Execução do romeno (NSCA): joelhos levemente fletidos; iniciar levando o quadril para trás, barra deslizando junto às coxas, escápulas retraídas, até a barra chegar à altura do tendão patelar e o tronco ficar ~paralelo ao solo; manter a lordose normal.",
          "Diferença prática: no romeno a barra não desce ao chão e o quadril vai para trás; no stiff a descida vai até o chão. Ambos são dobradiça de quadril, não agachamento.",
          "Erros (NSCA): arredondar as costas, barra afastando do corpo, não levar o quadril para trás o bastante (menos isquiotibial).",
          "Halteres: pegada semipronada natural; mais fácil para iniciantes e treino em casa; manter os halteres rentes às coxas (DELAFEM; BBANAT2).",
        ],
        figs: ["BBANAT2 p. 182", "DELAFEM p. 122", "DELAFEM p. 124"],
      },
      {
        t: "Levantamento terra convencional",
        itens: [
          "Principais: glúteo máximo, isquiotibiais, quadríceps, eretores da espinha; secundários: trapézio, latíssimo, antebraços (NSCA cap. 16; BBANAT2).",
          "Posição inicial (NSCA): pés entre a largura do quadril e dos ombros; barra a ~3 cm da canela, sobre o meio do pé; pegada pronada (ou alternada se a carga for alta) logo fora dos joelhos; coluna neutra ou levemente arqueada, escápulas deprimidas e retraídas, ombros sobre ou levemente à frente da barra.",
          "Subida: estender quadril e joelho mantendo o ângulo do tronco — o quadril não pode subir antes dos ombros; barra rente às canelas e coxas; terminar ereto, sem hiperextender a lombar (NSCA cap. 16).",
          "Erros: deixar a barra se afastar do corpo; não completar o bloqueio (NSCA cap. 16).",
          "Lombar: exige técnica antes da carga; cinto e Valsalva breve só para séries quase máximas (NSCA cap. 16). DELAFEM sugere não fazer terra e agachamento pesados no mesmo treino. Variação sumô (base larga) aumenta adutores e reduz a inclinação do tronco (BBANAT2).",
        ],
        figs: ["BBANAT2 p. 112", "BBANAT p. 95", "NEWANAT p. 206", "DELAFEM p. 247"],
      },
      {
        t: "Bom-dia (good morning)",
        itens: [
          "Principais: glúteo máximo, isquiotibiais, eretores da espinha (NSCA cap. 16); BBANAT2 coloca os eretores como principais.",
          "Execução (NSCA): barra nas costas como no agachamento; joelhos levemente fletidos; quadril vai para trás e o tronco desce até ~paralelo ao solo, coluna neutra e cotovelos altos; subir estendendo o quadril.",
          "Erros: arredondar as costas; fletir demais os joelhos, transformando a dobradiça em agachamento (NSCA cap. 16).",
          "Cuidado lombar: braço de alavanca longo com a carga sobre os ombros — usar cargas moderadas, amplitude limitada pela manutenção da lordose; reduzir a amplitude quando os eretores cansarem (DELAFEM). Variante com joelhos fletidos é mais tolerável (NEWANAT).",
        ],
        figs: ["BBANAT2 p. 116", "BBANAT p. 97", "DELAFEM p. 126", "NEWANAT p. 168"],
      },
      {
        t: "Stiff unilateral (romeno em uma perna)",
        itens: [
          "Principais: isquiotibiais; secundários: eretores, glúteo máximo; grande demanda de equilíbrio e de estabilizadores do quadril (BWANAT).",
          "Execução: apoiar numa perna; a perna livre vai para trás alinhada ao tronco; inclinar a partir do quadril mantendo a lombar arqueada e olhar para baixo (cervical neutra); descer até acabar a amplitude do isquiotibial; voltar (BWANAT).",
          "Erros: dobrar a perna de trás, perder o alinhamento perna–tronco, hiperestender o pescoço, arredondar as costas no fundo (BWANAT).",
          "Vantagem: menos carga na coluna que o bilateral; segurar num apoio no início (DELAWO). Começar pelo lado mais fraco (BWANAT).",
        ],
        figs: ["BWANAT p. 183", "DELAWO p. 171"],
      },
      {
        t: "Mesa flexora (flexão de joelhos deitado)",
        itens: [
          "Principais: isquiotibiais; secundários: glúteo máximo, gastrocnêmio (BBANAT2).",
          "Execução: deitar em decúbito ventral, rolo acima do calcanhar, joelho alinhado ao eixo; fletir até o máximo, segurar e descer devagar sem estender totalmente (DELAFEM; BBANAT2).",
          "Erros: arquear a lombar e levantar o quadril durante a contração — coloca a coluna em posição precária (DELAFEM).",
          "Ajustes: tornozelo em dorsiflexão (90°) reduz a participação do gastrocnêmio e isola os isquiotibiais; ponta do pé para dentro → semis; para fora → bíceps femoral (BBANAT2). Máquinas com banco angulado no quadril alongam mais os isquiotibiais e poupam a lombar (DELAFEM; BBANAT2).",
          "Variações: com halter entre os pés num banco, peso corporal no chão (pouca carga) (DELAFEM).",
        ],
        figs: ["BBANAT2 p. 176", "BBANAT p. 152", "DELAFEM p. 129", "DELAWO p. 174"],
      },
      {
        t: "Cadeira flexora (sentado)",
        itens: [
          "Principais: semimembranáceo, semitendíneo, bíceps femoral (NSCA cap. 16).",
          "Execução (NSCA): costas firmes no encosto, joelho no eixo da máquina, rolo sob o tornozelo, travas sobre a coxa; fletir o joelho por completo, voltar devagar sem bloquear.",
          "Erros: tirar o quadril do banco, deixar o peso cair rápido na fase excêntrica, amplitude incompleta (NSCA cap. 16).",
          "Vantagem: o quadril fletido alonga a porção proximal dos isquiotibiais; inclinar o tronco à frente aumenta o alongamento (DELAFEM). Sem carga axial na coluna.",
        ],
        figs: ["DELAFEM p. 134", "DELAFEM p. 135", "DELAWO p. 173"],
      },
      {
        t: "Flexora em pé (unilateral)",
        itens: [
          "Principais: isquiotibiais; secundários: glúteo máximo, gastrocnêmio (BBANAT2).",
          "Execução: apoiar o corpo na máquina, rolo atrás do tornozelo, flexionar o joelho de um lado sem mexer o quadril (BBANAT2).",
          "Vantagem: trabalha um lado por vez (detecta e corrige assimetria); alternativa com tornozeleira ou cabo (DELAFEM).",
          "Erro: compensar com extensão do quadril/lordose para subir mais o pé.",
        ],
        figs: ["BBANAT2 p. 178", "BBANAT p. 154", "DELAFEM p. 130"],
      },
      {
        t: "Flexão nórdica (nordic ham curl)",
        itens: [
          "Principais: isquiotibiais (bíceps femoral, semitendíneo, semimembranáceo); secundários: eretores, gastrocnêmio (BWANAT).",
          "Execução: ajoelhado sobre almofada, tornozelos presos; tronco ereto e glúteos contraídos (quadril estendido); descer o mais devagar possível; no fundo, aparar com as mãos em posição de flexão de braço e voltar com ajuda dos braços (BWANAT).",
          "Progressão: no início se ‘cai’ rápido — é normal; o objetivo é empurrar o ponto de falha cada vez mais para baixo (BWANAT).",
          "Uso ortopédico: excêntrico de alta intensidade para prevenção de estiramento dos isquiotibiais; NSCA usa a nórdica também como teste de força excêntrica (cap. 14).",
          "Cuidados: dor muscular tardia intensa nas primeiras sessões; volume baixo no início; evitar na fase aguda de estiramento.",
        ],
        figs: ["BWANAT p. 180"],
      },
      {
        t: "Flexão de joelhos deslizante e na bola (sliding/gliding leg curl)",
        itens: [
          "Principais: isquiotibiais; secundários: glúteo máximo (ponte mantida).",
          "Execução: em decúbito dorsal, calcanhares sobre discos deslizantes, toalhas ou bola; elevar o quadril em ponte e, mantendo-o alto, puxar os calcanhares em direção aos glúteos; voltar estendendo os joelhos devagar (BWANAT).",
          "Progressão: bilateral → só a fase excêntrica unilateral → unilateral completa (BWANAT).",
          "Erros: deixar o quadril cair durante a flexão; hiperestender a lombar para manter a ponte.",
          "Vantagem: treina simultaneamente extensão do quadril e flexão do joelho sem equipamento.",
        ],
        figs: ["BWANAT p. 194", "BWANAT p. 197", "MORAN p. 259"],
      },
      {
        t: "Hiperextensão / extensão de quadril no banco (45° ou 90°)",
        itens: [
          "Principais: glúteo máximo, isquiotibiais, eretores da espinha (BWANAT; DELAFEM).",
          "Execução: quadril apoiado na borda do banco, tornozelos presos; descer flexionando o quadril e subir até o tronco alinhado às pernas (ou logo acima da horizontal no banco de 90°) (BBANAT).",
          "Ênfase: coluna rígida e movimento só no quadril → glúteos/isquiotibiais (‘extensão de quadril’); lombar fletida e pés para fora → mais glúteo; joelhos fletidos → menos isquiotibiais (BWANAT).",
          "Cuidado: não hiperestender a lombar no topo. DELAFEM considera a hiperextensão uma forma segura de fortalecer os eretores, com pouca tensão nos discos comparada ao terra.",
          "Progressão: braços cruzados → mãos atrás da cabeça → anilha/barra; unilateral (BWANAT; DELAFEM).",
        ],
        figs: ["DELAFEM p. 253", "BBANAT p. 93", "NEWANAT p. 359", "BWANAT p. 190"],
      },
      {
        t: "Kettlebell swing",
        itens: [
          "Principais: glúteos, isquiotibiais; secundários: eretores, core, ombros (NEWANAT).",
          "Execução: pés na largura dos ombros; dobradiça de quadril levando o kettlebell entre as pernas e projeção explosiva do quadril à frente, braços apenas guiando; na versão russa o sino vai até a altura do peito, na americana acima da cabeça (NEWANAT).",
          "A força vem do quadril (glúteos), não dos braços nem da lombar (NEWANAT).",
          "Erros: agachar em vez de fazer dobradiça, arredondar a lombar na fase de descida, hiperestender a coluna no topo.",
          "Cuidado: versão americana (acima da cabeça) exige mobilidade de ombro e aumenta a extensão lombar — preferir a russa em lombalgia e ombro doloroso.",
        ],
        figs: ["NEWANAT p. 238"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Joelho no stiff",
        texto: "NSCA mantém joelhos leve a moderadamente fletidos e aponta a extensão completa do joelho como fim da descida; DELAFEM e DELAWO preferem pernas quase estendidas para maior alongamento dos isquiotibiais, aceitando leve flexão para iniciantes.",
        fontes: ["NSCA", "DELAFEM", "DELAWO"],
      },
      {
        tipo: "concorda",
        tema: "Amplitude limitada pela lombar",
        texto: "NSCA, DELAFEM, DELAWO e BBANAT2 concordam: a amplitude no stiff/romeno/bom-dia termina quando a coluna sai da neutralidade; reduzir a amplitude na fadiga.",
        fontes: ["NSCA", "DELAFEM", "DELAWO", "BBANAT2"],
      },
    ],
    orientacoes: {
      progressao: [
        "Ensinar a dobradiça: romeno com halteres leves → stiff/romeno com barra → terra; flexão deslizante → nórdica assistida → nórdica completa (BWANAT; NSCA).",
        "Combinar um exercício de quadril (stiff/romeno) e um de joelho (flexora) no mesmo ciclo.",
      ],
      seguranca: [
        "Barra sempre rente ao corpo no terra/romeno; coluna neutra é o limite da amplitude (NSCA cap. 16).",
        "Cinto e Valsalva breve só em séries quase máximas de terra/bom-dia (NSCA cap. 16).",
        "Excêntricos (nórdica, stiff) geram dor muscular tardia intensa — começar com volume baixo (DELAFEM; BWANAT).",
      ],
      pode: [
        "Lombalgia: flexoras (mesa/cadeira), flexão deslizante, ponte, stiff unilateral leve com apoio.",
        "Prevenção de estiramento em esportes de sprint: nórdica e excêntricos (DELAWO; BWANAT).",
      ],
      naoPode: [
        "Arredondar a lombar no stiff, terra ou bom-dia; quicar a barra no chão.",
        "Arquear a lombar e tirar o quadril da mesa flexora para completar a repetição.",
        "Nórdica e stiff pesado na fase aguda de lesão dos isquiotibiais.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 16 — good morning, deadlift, stiff-leg deadlift, RDL, seated leg curl; cap. 14 — Nordic hamstring test" },
      { f: "DELAFEM", ref: "Shape Your Hamstrings (stiff-leg deadlift, lying/seated leg curl); Lower Back (deadlift, hyperextension)" },
      { f: "BBANAT2", ref: "cap. 3 Back (deadlift, good morning); cap. 5 Legs (leg curls, stiff-legged deadlift)" },
      { f: "BBANAT", ref: "Back (lumbar extension, deadlift, good morning); Legs (leg curls, stiff-leg deadlift)" },
      { f: "DELAWO", ref: "Strengthen Your Legs (straight-legged deadlift, leg curls); Preventing Hamstring Tears" },
      { f: "BWANAT", ref: "cap. 7 Thighs (Nordic ham curl, single-leg RDL, back extension, sliding leg curls)" },
      { f: "MORAN", ref: "Legs Group (cable lying leg curl) — OCR" },
      { f: "NEWANAT", ref: "Compound and Power Exercises (good morning, dead lift, kettlebell swing); back extension apparatus" },
    ],
  },

  // ───────────────────────────── GLÚTEOS ─────────────────────────────
  {
    id: "m-ex-gluteos",
    genero: "todos",
    tipo: "exercicios",
    grupo: "Quadril",
    titulo: "Glúteos: exercícios, execução e anatomia",
    resumo:
      "Glúteo máximo trabalhado em extensão do quadril com joelho fletido (elevação pélvica, pontes, coice) e em padrões compostos (sumô, afundos, swing); o glúteo médio/mínimo aparece em abdução e estabilização (ver Adutores e abdutores). O erro central é trocar extensão do quadril por hiperextensão lombar.",
    tags: ["glúteos", "glúteo máximo", "glúteo médio", "elevação pélvica", "hip thrust", "ponte de glúteo", "coice", "kickback", "hiperextensão reversa", "agachamento sumô", "afundo reverso", "curtsy", "valgo dinâmico"],
    secoes: [
      {
        t: "Anatomia funcional dos glúteos",
        itens: [
          "Glúteo máximo: o maior; extensão e rotação lateral do quadril; fibras superiores ajudam na abdução. Glúteo médio e mínimo: abdução e estabilização da pelve no apoio unipodal; fibras anteriores rodam medialmente (DELAFEM; BWANAT cap. 8).",
          "Conexões com a fáscia toracolombar, trato iliotibial e ligamento sacrotuberal: o glúteo transmite força entre tronco e membro inferior (BWANAT).",
          "Pouco ativo na marcha lenta, muito recrutado na corrida, aceleração, salto e mudança de direção (DELAFEM; DELAWO).",
          "Joelho fletido encurta os isquiotibiais e aumenta a participação do glúteo na extensão do quadril (lógica das pontes e do hip thrust) (BWANAT).",
          "Glúteo fraco associa-se a valgo dinâmico do joelho e dor ao subir, aterrissar e agachar (BWANAT). A extensão do quadril é limitada pelo ligamento iliofemoral: tentar ir além disso só desloca o movimento para a lombar (DELAFEM; DELAWO).",
        ],
        figs: ["DELAFEM p. 38", "DELAFEM p. 39", "DELAWO p. 187", "BWANAT p. 205"],
      },
      {
        t: "Elevação pélvica (hip thrust)",
        itens: [
          "Principal: glúteo máximo. Secundários: isquiotibiais, eretores, adutor magno, quadríceps (BWANAT).",
          "Execução: parte superior das costas apoiada num banco, pés no chão; empurrar pelos calcanhares e estender o quadril contraindo os glúteos até a extensão neutra, lombar neutra; descer controlando (BWANAT).",
          "Diferença para o agachamento: a maior tensão está no topo (quadril estendido), faixa que o agachamento não carrega — por isso se complementam (BWANAT).",
          "Erros: ‘subir de lombar’ (hiperextensão com anteversão pélvica), encurtar a amplitude quando fica difícil, empurrar com a ponta dos pés.",
          "Progressão: peso corporal → B-stance (uma perna trabalha, a outra estabiliza) → unilateral → ombros e pés elevados (maior amplitude, mais isquiotibiais) → carga (barra/parceiro) (BWANAT).",
          "Cuidado: almofada para a barra sobre a pelve; tronco e pelve se movem como bloco.",
        ],
        figs: ["BWANAT p. 211", "BWANAT p. 213"],
      },
      {
        t: "Ponte de glúteo (glute bridge)",
        itens: [
          "Principal: glúteo máximo. Secundários: isquiotibiais, adutor magno, eretores (BWANAT; DELAFEM).",
          "Execução: decúbito dorsal, joelhos a ~90°, pés na largura do quadril; empurrar pelos calcanhares e elevar o quadril; segurar ~1 s no topo e descer sem encostar totalmente para manter a tensão (BWANAT; DELAFEM).",
          "Erros: hiperestender a lombar ou fazer anteversão pélvica para subir mais; girar a cabeça (olhar para o teto) (DELAFEM; DELAWO; BWANAT).",
          "Cãibra de isquiotibiais no início é comum e passa quando o glúteo assume a extensão do quadril (BWANAT).",
          "Variações: pés elevados num banco (mais amplitude), panturrilhas no banco, peso sobre a pelve, elástico nos joelhos (DELAFEM; BWANAT). Origem em reabilitação lombar (NEWANAT).",
        ],
        figs: ["BWANAT p. 207", "DELAFEM p. 57", "DELAWO p. 196", "NEWANAT p. 145"],
      },
      {
        t: "Ponte unilateral e ponte B-stance",
        itens: [
          "Principal: glúteo máximo do lado de apoio; maior demanda de estabilidade rotacional lombopélvica (BWANAT).",
          "B-stance: calcanhar do pé de apoio alinhado à ponta do pé que trabalha, servindo só de ‘apoio’ (BWANAT).",
          "Unilateral com perna estendida (calcanhar num banco): aumenta muito a participação dos isquiotibiais (BWANAT).",
          "Erros: deixar a pelve rodar ou cair para o lado livre; transferir peso para o pé de apoio na fadiga (BWANAT).",
          "DELAFEM alerta que unilaterais geram pressão assimétrica na lombar — cautela em lombalgia ativa.",
        ],
        figs: ["BWANAT p. 208", "BWANAT p. 193", "DELAFEM p. 60"],
      },
      {
        t: "Coice / extensão de quadril em quatro apoios (kickback)",
        itens: [
          "Principal: glúteo máximo; secundários: isquiotibiais, eretores (DELAFEM).",
          "Execução: quatro apoios, mãos sob os ombros e joelhos sob o quadril, coluna neutra; estender o quadril levando a perna para trás (joelho fletido = coice; estendido = mais isquiotibiais), sem rodar nem estender a coluna (BWANAT; DELAFEM).",
          "Erros: arquear a lombar para levantar mais a perna, rodar a pelve; DELAFEM: passado o limite do ligamento iliofemoral a perna só sobe se a coluna compensar.",
          "Variações: tornozeleira, elástico, sobre um banco (mais amplitude), braço e perna opostos (DELAFEM); máquina tipo ‘butt blaster’ (com extensão também do joelho) (DELAFEM).",
        ],
        figs: ["DELAFEM p. 53", "DELAFEM p. 55", "BWANAT p. 216", "DELAFEM p. 56"],
      },
      {
        t: "Extensão de quadril em pé (cabo, caneleira ou máquina)",
        itens: [
          "Principal: glúteo máximo; secundários: isquiotibiais, eretores (DELAFEM; DELAWO).",
          "Execução: em pé, apoio com as mãos, tronco levemente inclinado; levar a perna para trás com o glúteo, segurar 1 s, voltar; terminar um lado e passar ao outro (DELAFEM; DELAWO).",
          "A versão em pé sem carga é a mais fácil — pouca resistência; acrescentar cabo/caneleira (DELAFEM).",
          "Erros: rodar a pelve, inclinar demais ou estender a lombar para aumentar a amplitude (DELAFEM; DELAWO).",
          "Vantagem: isolador de fácil aprendizado; bom para quem não tolera carga axial.",
        ],
        figs: ["DELAFEM p. 46", "DELAFEM p. 49", "DELAFEM p. 50", "DELAWO p. 188"],
      },
      {
        t: "Hiperextensão reversa (reverse hyper)",
        itens: [
          "Principais: glúteo máximo, isquiotibiais; secundários: eretores (BWANAT).",
          "Execução: tronco apoiado numa mesa/aparelho, pernas pendentes e estendidas; elevar as pernas contraindo os glúteos e voltar com controle (BWANAT).",
          "Erros: hiperestender a lombar no topo, arredondar a lombar embaixo, olhar para cima (BWANAT).",
          "BWANAT descreve o exercício como benéfico para a coluna quando bem executado; variante de pernas afastadas e de joelhos fletidos aumentam a demanda glútea.",
        ],
        figs: ["BWANAT p. 220"],
      },
      {
        t: "Agachamento sumô (base larga) e plié",
        itens: [
          "Principais: quadríceps, glúteo máximo, adutores (adutor magno) (BWANAT; NEWANAT).",
          "Execução: base bem larga (BWANAT: cerca de duas vezes a largura dos ombros), pés para fora, joelhos seguindo a direção dos pés; tronco mais vertical; halter/kettlebell pendente entre as pernas ou barra nas costas (plié) (BWANAT; NEWANAT).",
          "Ensina a abrir os joelhos e sentar entre os calcanhares; base larga desloca trabalho para adutores, glúteos e isquiotibiais (DELAFEM; BWANAT).",
          "Erros: joelhos colapsando para dentro, pés mais abertos do que o quadril permite (estresse medial no joelho).",
          "Cuidado: limitar a abertura em dor inguinal/adutora e em impacto femoroacetabular sintomático.",
        ],
        figs: ["BWANAT p. 140", "NEWANAT p. 261", "DELAFEM p. 91"],
      },
      {
        t: "Afundo reverso e afundo cruzado (curtsy)",
        itens: [
          "Principais: glúteo máximo, quadríceps; secundários: adutores, glúteo médio (estabilização) (BWANAT).",
          "Afundo reverso: passo para trás com a maior parte do peso na perna da frente e leve inclinação do tronco (BWANAT cita ~30°) para ênfase glútea; joelho de trás desce em direção ao chão (BWANAT).",
          "Curtsy: passo para trás e para dentro, cruzando atrás da perna da frente; alonga mais o glúteo da perna da frente (flexão + adução + rotação) (BWANAT).",
          "Erros: deixar o joelho da frente cair em valgo, girar a pelve.",
          "Cuidado ortopédico: o reverso reduz a frenagem anterior do joelho e costuma ser mais tolerado que o afundo à frente; o curtsy aumenta o estresse em valgo — evitar em lesão ligamentar medial/dor patelar.",
        ],
        figs: ["BWANAT p. 164", "BWANAT p. 169", "BWANAT p. 162"],
      },
      {
        t: "Glúteo no aparelho de barra assistida (one-leg butt press)",
        itens: [
          "Principais: glúteo máximo; secundários: quadríceps, lombares (DELAFEM).",
          "Execução: segurar firme nas barras; um pé apoiado sobre a plataforma do gravitron (barra assistida) e o outro no degrau/solo; empurrar a plataforma para baixo contraindo o glúteo, sem estender o joelho por completo (DELAFEM).",
          "Vantagem: grande alongamento do glúteo e percepção rápida da contração (DELAFEM).",
          "Cuidados: unilateral gera pressão assimétrica na lombar; não arquear para ‘completar’ a contração; limitar a altura do pé no início para evitar dor tardia (DELAFEM). Alternativa semelhante: subida no banco unilateral (DELAFEM).",
        ],
        figs: ["DELAFEM p. 61", "DELAFEM p. 63"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ênfase glútea × lombar na extensão do quadril",
        texto: "DELAFEM e DELAWO proíbem arredondar ou arquear a lombar nas extensões de quadril por risco discal; BWANAT propõe, na hiperextensão, manter a lombar levemente fletida e os pés para fora para ‘desligar’ os eretores e aumentar o glúteo. Em lombalgia, prefira a coluna neutra.",
        fontes: ["DELAFEM", "DELAWO", "BWANAT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Ponte → ponte B-stance → hip thrust → hip thrust unilateral/com carga (BWANAT).",
        "Isoladores (coice, extensão em pé) como aquecimento ou complemento; compostos (hip thrust, afundos, sumô, terra) como base.",
      ],
      seguranca: [
        "A extensão termina no quadril neutro: não compensar com hiperextensão lombar (DELAFEM; BWANAT).",
        "Olhar para o teto nas pontes, sem girar a cabeça (DELAFEM; DELAWO).",
        "Unilaterais podem agravar lombalgia por carga assimétrica (DELAFEM).",
      ],
      pode: [
        "Lombalgia: pontes com coluna neutra, extensão em quatro apoios sem hiperextensão.",
        "Dor patelar e valgo dinâmico: fortalecer glúteo máximo e médio (BWANAT).",
      ],
      naoPode: [
        "Subir a pelve ‘de lombar’ no hip thrust e na ponte.",
        "Base muito aberta no sumô com dor inguinal ativa.",
      ],
    },
    fontes: [
      { f: "BWANAT", ref: "cap. 8 Glutes (glute bridge, hip thrust, quadruped hip extension, reverse hyper); cap. 7 (sumo squat, reverse/curtsy lunge)" },
      { f: "DELAFEM", ref: "Round Your Glutes (hip extension, bridge, one-leg butt press)" },
      { f: "DELAWO", ref: "Firm Up Your Glutes (hip extension, bridge)" },
      { f: "NEWANAT", ref: "Double leg bridge; freestanding barbell plié squats" },
    ],
  },

  // ───────────────────────────── ADUTORES E ABDUTORES ─────────────────────────────
  {
    id: "m-ex-adutores-abdutores",
    genero: "todos",
    tipo: "exercicios",
    grupo: "Quadril",
    titulo: "Adutores e abdutores",
    resumo:
      "Adutores (adutor magno, longo, curto, grácil, pectíneo) e abdutores (glúteo médio, mínimo, tensor da fáscia lata) controlam a pelve e o alinhamento do joelho. Máquinas, cabo e exercícios de solo; Copenhagen para prevenção de estiramento adutor e abduções/ostra para valgo dinâmico.",
    tags: ["adutores", "abdutores", "glúteo médio", "cadeira adutora", "cadeira abdutora", "Copenhagen", "ostra", "clam", "abdução lateral", "pubalgia", "valgo dinâmico"],
    secoes: [
      {
        t: "Anatomia funcional",
        itens: [
          "Adutores: adutor magno (porção posterior também estende o quadril), adutor longo, adutor curto, grácil (biarticular, cruza o joelho) e pectíneo; origem no púbis/ramo isquiopúbico, inserção na linha áspera e tíbia medial (grácil) (DELAFEM; NEWANAT).",
          "Abdutores: glúteo médio e mínimo, tensor da fáscia lata e fibras superiores do glúteo máximo; estabilizam a pelve no apoio unipodal (BWANAT; DELAFEM).",
          "Joelho ‘tremendo’ lateralmente no agachamento ou afundo sugere abdutores fracos; fortalecê-los protege o joelho (DELAFEM).",
          "Adutores são muito exigidos em mudanças de direção (futebol, esportes de quadra); o Copenhagen ganhou espaço pela redução de estiramentos (BWANAT).",
          "Também trabalham nos compostos: agachamento de base larga, sumô, afundo lateral (DELAFEM; BWANAT).",
        ],
        figs: ["DELAFEM p. 118", "NEWANAT p. 247", "DELAFEM p. 65"],
      },
      {
        t: "Cadeira adutora",
        itens: [
          "Principais: adutor magno, longo e curto, grácil, pectíneo (DELAFEM).",
          "Execução: sentado, pernas por fora das almofadas; aproximar as coxas com os adutores; segurar a contração (DELAFEM: contar até 5) e voltar devagar (DELAFEM).",
          "Erros: deixar a máquina abrir demais as pernas por não controlar a carga — risco de estiramento/ruptura adutora (DELAFEM).",
          "Cuidados: amplitude curta e lenta; atenção ao entrar e sair da máquina para não forçar a abertura (DELAFEM). Isolar adutores com peso livre é quase impossível — aqui a máquina é útil (DELAFEM).",
        ],
        figs: ["DELAFEM p. 137", "DELAFEM p. 138", "MORAN p. 249"],
      },
      {
        t: "Adução no cabo (polia baixa)",
        itens: [
          "Principais: adutores; secundários: estabilizadores do quadril de apoio (DELAFEM).",
          "Execução: tornozeleira presa na polia baixa do lado da perna de trabalho; em pé, levar a perna através da linha média até cruzar à frente da outra; voltar controlando (DELAFEM).",
          "Erros: inclinar o tronco para compensar, deixar o cabo puxar a perna para abdução excessiva.",
          "Uso: substituto da máquina; unilateral, também treina o equilíbrio do lado de apoio.",
        ],
        figs: ["DELAFEM p. 140", "MORAN p. 260"],
      },
      {
        t: "Adução de Copenhagen",
        itens: [
          "Principais: adutor magno, longo e curto, grácil, pectíneo; secundários: oblíquos (BWANAT).",
          "Execução: prancha lateral com a perna de cima apoiada num banco e a de baixo no chão; empurrando com a perna de cima, elevar o corpo e aproximar as pernas; voltar. Manter-se no plano frontal, sem girar ou dobrar o tronco (BWANAT).",
          "Progressão: alavanca curta (joelho no banco) → alavanca longa (tornozelo/pé no banco) → aumentar a altura do banco (BWANAT).",
          "Uso ortopédico: prevenção de estiramento adutor (BWANAT) — útil em atletas de mudança de direção.",
          "Cuidados: alta demanda — evitar na fase aguda de lesão adutora ou de pubalgia; começar na versão curta.",
        ],
        figs: ["BWANAT p. 202"],
      },
      {
        t: "Adução deitada de lado e com bola",
        itens: [
          "Principais: adutores; secundários: oblíquos (BWANAT).",
          "Execução: deitado de lado, perna de baixo estendida e a de cima fletida apoiada à frente; elevar a perna de baixo em adução, no plano frontal (BWANAT).",
          "No chão a amplitude é pequena; a versão sobre um banco (perna de baixo partindo de abdução) aumenta a amplitude e a eficácia (BWANAT).",
          "Em casa: apertar uma bola entre os joelhos ou agachamento de base larga com pontas para fora — pouca resistência, útil para iniciantes e reabilitação (DELAFEM).",
        ],
        figs: ["BWANAT p. 201", "DELAFEM p. 141", "DELAFEM p. 143"],
      },
      {
        t: "Cadeira abdutora",
        itens: [
          "Principais: glúteo médio e mínimo, tensor da fáscia lata, fibras superiores do glúteo máximo (DELAFEM).",
          "Execução: sentado, joelhos por dentro das almofadas; afastar as coxas e voltar com controle. Inclinar o tronco à frente ou para trás muda a região do glúteo trabalhada (DELAFEM).",
          "Existe versão em pé, unilateral ou bilateral (DELAFEM).",
          "Erros: balançar o tronco, usar impulso, parar antes da amplitude útil.",
          "Limite: trabalha uma pequena parte do glúteo — deve ser complemento, não base do treino de glúteo (DELAFEM).",
        ],
        figs: ["DELAFEM p. 72", "DELAFEM p. 73", "DELAFEM p. 75", "MORAN p. 251"],
      },
      {
        t: "Abdução de quadril deitado de lado e em pé (cabo/elástico)",
        itens: [
          "Principais: glúteo médio, glúteo mínimo; secundários: tensor da fáscia lata, glúteo máximo superior (DELAFEM; BWANAT).",
          "Execução deitado: corpo e pernas alinhados; elevar a perna de cima com o glúteo, segurar (DELAFEM: contar 2) e descer sem encostar na outra; BWANAT prefere quadril de cima estendido e levemente rodado medialmente (ponta do pé para baixo).",
          "Em pé: cabo, caneleira ou elástico no tornozelo; mais fácil e menos resistente que deitado (DELAFEM).",
          "Erros: subir demais — acima de certa altura os oblíquos assumem e a coluna roda, com risco de pinçamento discal (DELAWO); arquear a lombar para ganhar amplitude (DELAFEM).",
          "A amplitude varia com a forma óssea do quadril — não forçar além do limite natural (DELAFEM). Unilateral pode agravar lombalgia (DELAFEM).",
        ],
        figs: ["DELAFEM p. 64", "BWANAT p. 224", "DELAWO p. 192", "DELAFEM p. 70"],
      },
      {
        t: "Ostra (clam) e hidrante (fire hydrant)",
        itens: [
          "Ostra — principais: glúteo máximo, médio e mínimo; secundários: tensor da fáscia lata, rotadores laterais profundos (BWANAT).",
          "Ostra: deitado de lado, quadris fletidos ~135° e joelhos ~90°, calcanhares juntos; rodar o joelho de cima para cima sem girar a pelve nem a coluna (BWANAT).",
          "Hidrante: em quatro apoios, transferir o peso para a perna de apoio e abduzir a outra (joelho fletido), voltando à posição neutra antes de cada repetição (BWANAT).",
          "Erros: inclinar o tronco para trás, separar os calcanhares, mover a coluna em vez do quadril (BWANAT).",
          "Uso: aquecimento e ativação; reabilitação de valgo dinâmico, dor patelar e tendinopatia glútea leve (com cautela na abdução em decúbito em tendinopatia glútea dolorosa).",
        ],
        figs: ["BWANAT p. 227", "BWANAT p. 231"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Valor da abdução isolada",
        texto: "DELAFEM cita estudos em que a abdução lateral é o melhor exercício para o glúteo médio, mas diz que trabalha pequena parte do glúteo e deve ser fração menor do treino; BWANAT dá grande peso aos exercícios de abdução/rotação (ostra, hidrante, abdução lateral) para função do quadril e do joelho.",
        fontes: ["DELAFEM", "BWANAT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Adutores: bola/solo → máquina/cabo → Copenhagen curto → longo (BWANAT; DELAFEM).",
        "Abdutores: ostra → abdução deitado → cabo/elástico em pé → integrar em agachamentos e afundos.",
      ],
      seguranca: [
        "Cadeira adutora com amplitude curta e controlada; nunca deixar a máquina abrir as pernas (DELAFEM).",
        "Abdução sem passar do limite natural do quadril e sem rodar a coluna (DELAFEM; DELAWO).",
      ],
      pode: [
        "Valgo dinâmico, dor patelar, instabilidade pélvica: abdução, ostra, hidrante.",
        "Prevenção de lesão adutora em esportes de mudança de direção: Copenhagen (BWANAT).",
      ],
      naoPode: [
        "Copenhagen e adução com carga na fase aguda de estiramento adutor ou pubalgia.",
        "Forçar a abertura máxima na cadeira adutora.",
      ],
    },
    fontes: [
      { f: "DELAFEM", ref: "Lateral Hip Abduction; Thigh Adduction; anatomia dos adutores" },
      { f: "BWANAT", ref: "cap. 7 (side-lying e Copenhagen hip adduction); cap. 8 (side-lying abduction, clam, fire hydrant)" },
      { f: "DELAWO", ref: "Lateral Leg Raise (Abduction)" },
      { f: "NEWANAT", ref: "Legs and Hips — tabela de músculos" },
      { f: "MORAN", ref: "Legs Group (seated hip adduction/abduction, cable lying hip adduction) — OCR" },
    ],
  },

  // ───────────────────────────── PANTURRILHA ─────────────────────────────
  {
    id: "m-ex-panturrilha",
    genero: "todos",
    tipo: "exercicios",
    grupo: "Pernas",
    titulo: "Panturrilha: exercícios, execução e anatomia",
    resumo:
      "Tríceps sural (gastrocnêmio + sóleo) treinado em flexão plantar com joelho estendido (gastrocnêmio + sóleo) ou fletido (predomínio do sóleo). Amplitude completa, sem quicar, e coluna estável nas versões com carga nos ombros.",
    tags: ["panturrilha", "gastrocnêmio", "sóleo", "tríceps sural", "elevação de panturrilha", "panturrilha sentado", "burrinho", "leg press", "tendão calcâneo"],
    secoes: [
      {
        t: "Anatomia funcional da panturrilha",
        itens: [
          "Gastrocnêmio (cabeças medial e lateral): biarticular, origina-se acima dos côndilos femorais — flete plantarmente o tornozelo e, fracamente, o joelho. Sóleo: monoarticular, sob o gastrocnêmio; ambos formam o tendão calcâneo (DELAFEM; BBANAT2 cap. 5; NEWANAT).",
          "Joelho estendido: gastrocnêmio alongado e plenamente ativo; joelho fletido a ~90°: gastrocnêmio encurtado/insuficiente e o sóleo faz a maior parte do trabalho (DELAFEM; BBANAT2).",
          "O sóleo tem maior proporção de fibras lentas (BWANAT).",
          "Comprimento muscular × tendíneo é genético: panturrilha ‘curta’ com tendão longo responde menos à hipertrofia; nenhum exercício muda isso (DELAFEM; DELAWO).",
          "Músculos de apoio: tibial posterior, fibulares, flexores longos dos dedos e do hálux; o tibial anterior é o antagonista (DELAFEM; MORAN).",
        ],
        figs: ["DELAFEM p. 148", "DELAFEM p. 149", "BBANAT2 p. 163", "BWANAT p. 243"],
      },
      {
        t: "Elevação de panturrilha em pé (máquina ou Smith)",
        itens: [
          "Principais: gastrocnêmio, sóleo (NSCA cap. 16).",
          "Execução (NSCA): ombros sob as almofadas, antepé na borda do degrau, pés paralelos na largura do quadril, joelhos estendidos sem travar; descer o calcanhar até alongamento confortável, subir o mais alto possível e descer devagar.",
          "Erros: amplitude insuficiente; flexão significativa do joelho (NSCA); quicar no fundo (MORAN); inverter ou everter os pés (NSCA).",
          "Coluna: a máquina e o Smith colocam carga axial — nenhum balanço do tronco/lombar; se houver, manter joelhos levemente fletidos (DELAFEM).",
          "Pés: ponta para fora ou para dentro muda pouco (BBANAT2 cita ênfase em cabeça medial/lateral); DELAWO prefere pés retos para não torcer o joelho com carga — variar a largura, não a rotação.",
        ],
        figs: ["BBANAT2 p. 184", "BBANAT p. 158", "DELAFEM p. 155", "MORAN p. 243"],
      },
      {
        t: "Elevação unilateral com halter (e peso corporal no degrau)",
        itens: [
          "Principais: gastrocnêmio; secundário: sóleo (BBANAT2).",
          "Execução: antepé no degrau, halter na mão do mesmo lado, a outra mão apoiada; descer o calcanhar abaixo do degrau e subir na ponta do pé, segurando ~1 s no topo (BBANAT2; DELAFEM).",
          "Vantagens: o peso do corpo inteiro numa panturrilha, sem carga na coluna; melhor alongamento e contração; corrige assimetrias (DELAFEM; DELAWO).",
          "Progressão: bilateral no degrau → unilateral → unilateral com halter (BWANAT; DELAFEM).",
          "Erros: encurtar a amplitude, usar impulso dos joelhos.",
        ],
        figs: ["BBANAT2 p. 186", "DELAFEM p. 153", "BWANAT p. 244", "DELAWO p. 178"],
      },
      {
        t: "Panturrilha burrinho (donkey calf raise)",
        itens: [
          "Principais: gastrocnêmio; secundário: sóleo (BBANAT2).",
          "Execução: antepé sobre um bloco (BBANAT2: 7,5 cm), tronco inclinado à frente com apoio das mãos, quadril fletido; subir e descer na ponta dos pés com joelhos estendidos (BBANAT2).",
          "Vantagem: o quadril fletido alonga mais o gastrocnêmio (posição favorável na relação comprimento-tensão) do que a elevação em pé (DELAWO).",
          "Cuidado: carga sobre a pelve (parceiro ou máquina específica) — manter a coluna neutra; evitar em lombalgia que piora em flexão.",
        ],
        figs: ["BBANAT2 p. 188", "BBANAT p. 160", "DELAWO p. 181"],
      },
      {
        t: "Panturrilha no leg press (inclinado ou horizontal)",
        itens: [
          "Principais: gastrocnêmio, sóleo (BBANAT2).",
          "Execução: sentado no leg press, antepé na borda inferior da plataforma, joelhos estendidos sem travar; empurrar com a ponta dos pés e voltar com amplitude completa (BBANAT2).",
          "Vantagens: sem carga axial na coluna e com maior alongamento do que em pé (DELAFEM).",
          "Erros: quicar sem controle, carga excessiva, encurtar a amplitude (MORAN).",
          "Segurança: manter as travas próximas; o pé escorregar da plataforma com o joelho estendido é o principal risco — calçado firme e antepé bem apoiado.",
        ],
        figs: ["BBANAT2 p. 190", "BBANAT p. 162", "DELAFEM p. 156", "MORAN p. 245"],
      },
      {
        t: "Panturrilha sentado (seated calf raise)",
        itens: [
          "Principal: sóleo; o gastrocnêmio participa pouco com o joelho a 90° (DELAFEM; DELAWO; MORAN). NSCA lista sóleo e gastrocnêmio; BBANAT2 diz que enfatiza ambos.",
          "Execução (NSCA): sentado ereto, antepé na borda do degrau, almofada firme sobre a parte distal das coxas; liberar a trava, descer o calcanhar até alongamento, subir o máximo e descer devagar.",
          "Erros: puxar com as mãos ou dar tranco com o tronco; quicar no fundo (NSCA cap. 16).",
          "Em casa: peso sobre a coxa, nunca diretamente sobre o joelho (DELAWO: cerca de 5 cm acima).",
          "Útil para corredores e saltadores (DELAWO) e na reabilitação do tendão calcâneo, que exige carga do sóleo.",
        ],
        figs: ["BBANAT2 p. 192", "BBANAT p. 164", "DELAWO p. 183", "MORAN p. 247"],
      },
      {
        t: "Elevação de panturrilha com barra e em agachamento",
        itens: [
          "Com barra nas costas: alternativa à máquina, porém menos estável e com menor amplitude (DELAFEM). MORAN mostra a variação sentado com barra sobre as coxas.",
          "Em agachamento (squat calf raise): agachar até ~90° de joelho e, mantendo quadril e joelho fixos, subir e descer na ponta dos pés — ênfase no sóleo (BWANAT).",
          "Sit squat (DELAWO): isolador de sóleo com joelhos fletidos, sem equipamento.",
          "Cuidado: com barra, a carga axial e o desequilíbrio aumentam o risco lombar — preferir unilateral com halter em quem tem lombalgia (DELAWO).",
        ],
        figs: ["DELAFEM p. 154", "BWANAT p. 246", "DELAWO p. 182", "MORAN p. 223"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Panturrilha sentado",
        texto: "DELAFEM considera a versão sentado ‘perda de tempo’ para quem quer modelar a panturrilha, por isolar o sóleo e negligenciar o gastrocnêmio; BBANAT2 afirma que ela enfatiza sóleo e gastrocnêmio; NSCA lista os dois como principais; DELAWO a valoriza em esportes de corrida e salto.",
        fontes: ["DELAFEM", "BBANAT2", "NSCA", "DELAWO"],
      },
      {
        tipo: "diverge",
        tema: "Joelho estendido × levemente fletido",
        texto: "BBANAT2 pede joelhos travados retos para focar o gastrocnêmio; NSCA pede joelhos estendidos mas sem bloqueio forçado; DELAFEM afirma que o gastrocnêmio é mais forte com joelhos levemente fletidos e sugere essa posição para quem balança a coluna.",
        fontes: ["BBANAT2", "NSCA", "DELAFEM"],
      },
    ],
    orientacoes: {
      progressao: [
        "Bilateral no degrau → unilateral → unilateral com halter → máquina/leg press com carga (BWANAT; DELAFEM).",
        "Incluir versões com joelho estendido (gastrocnêmio) e fletido (sóleo).",
      ],
      seguranca: [
        "Amplitude completa e descida controlada; não quicar no fundo (NSCA cap. 16; MORAN).",
        "Em pé com carga nos ombros: tronco imóvel, sem oscilação lombar (DELAFEM; DELAWO).",
      ],
      pode: [
        "Lombalgia: unilateral com halter, leg press, sentado.",
        "Tendinopatia calcânea: progressão de carga em sóleo e gastrocnêmio, com descida lenta, conforme dor.",
      ],
      naoPode: [
        "Carga apoiada diretamente sobre o joelho na versão sentado (DELAWO).",
        "Quicar com carga alta no alongamento máximo, sobretudo com tendão calcâneo sintomático.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 16 — standing e seated calf (heel) raise (machine)" },
      { f: "DELAFEM", ref: "Trim Your Calves (standing calf raise e variações)" },
      { f: "BBANAT2", ref: "cap. 5 Legs — calves (standing, one-leg, donkey, machine, seated)" },
      { f: "BBANAT", ref: "Legs — calves" },
      { f: "DELAWO", ref: "Calves (standing, donkey, sit squat, seated)" },
      { f: "BWANAT", ref: "cap. 9 Calves (elevated e squat calf raise)" },
      { f: "NEWANAT", ref: "Legs and Hips — tabela de músculos" },
      { f: "MORAN", ref: "Legs Group (calf raises, 45° calf press, seated calf raise) — OCR" },
    ],
  },

  // ───────────────────────────── ABDOME E OBLÍQUOS ─────────────────────────────
  {
    id: "m-ex-abdome",
    genero: "todos",
    tipo: "exercicios",
    grupo: "Tronco",
    titulo: "Abdome e oblíquos: exercícios, execução e anatomia",
    resumo:
      "Exercícios dinâmicos de flexão do tronco (abdominais supra, infra, polia, máquina), de oblíquos (crunch oblíquo, rotação, flexão lateral) e de estabilização (pranchas, dead bug, rollout). Regra de ouro: no abdominal eficaz a pelve se aproxima das costelas e a lombar arredonda levemente; se a lombar arqueia, quem trabalha são os flexores do quadril.",
    tags: ["abdome", "reto do abdome", "oblíquos", "transverso", "abdominal", "crunch", "abdominal infra", "elevação de pernas", "prancha", "prancha lateral", "dead bug", "rollout", "flexão lateral", "lombar"],
    secoes: [
      {
        t: "Anatomia funcional do abdome",
        itens: [
          "Reto do abdome: do púbis às cartilagens da 5ª–7ª costelas e processo xifoide; flexão do tronco e retroversão pélvica. Oblíquos externo e interno: rotação e flexão lateral; transverso: compressão abdominal e estabilização; piramidal (inconstante) (BBANAT2 cap. 6; NEWANAT; DELAFEM).",
          "‘Supra’ × ‘infra’: o reto é um só músculo; o abdominal que move o tronco enfatiza a parte superior, o que move a pelve (retroversão) enfatiza a inferior (DELAFEM; BBANAT2).",
          "Iliopsoas e reto femoral elevam as pernas e o tronco a partir do quadril — não são abdominais; quando dominam, a lombar arqueia (DELAFEM; DELAWO).",
          "Core: além da parede abdominal, eretores, quadrado lombar, diafragma e assoalho pélvico; exercícios dinâmicos e de estabilização (anti-movimento) são complementares (BWANAT cap. 5).",
          "Sinal de exercício ruim: lombar arqueando durante a contração; sinal de exercício bom: costelas e pelve se aproximam (DELAFEM).",
        ],
        figs: ["DELAFEM p. 161", "BBANAT2 p. 196", "BWANAT p. 77", "DELAFEM p. 166"],
      },
      {
        t: "Abdominal supra (crunch)",
        itens: [
          "Principal: reto do abdome (parte superior); secundários: oblíquos (NSCA cap. 16; BBANAT2).",
          "Execução: decúbito dorsal, quadril e joelhos fletidos (NSCA: calcanhares num banco com quadril e joelhos a ~90°), braços cruzados no peito; enrolar o tronco aproximando o queixo do peito até as escápulas saírem do chão; desenrolar devagar.",
          "A lombar permanece no chão e não há movimento no quadril — diferença para o abdominal completo (sit-up) (BBANAT2).",
          "Expirar na subida; segurar ~2 s no topo; mãos ao lado do corpo → no peito → atrás da cabeça aumentam a dificuldade (DELAFEM; BBANAT2).",
          "Erros: puxar a cabeça com as mãos (cervical), subir o tronco inteiro com os flexores do quadril (MORAN), tirar os calcanhares do banco ou o quadril do chão (NSCA).",
        ],
        figs: ["BBANAT2 p. 200", "BBANAT p. 172", "DELAFEM p. 170", "MORAN p. 267"],
      },
      {
        t: "Abdominal completo (sit-up) e declinado",
        itens: [
          "Principal: reto do abdome; secundários: flexores do quadril (iliopsoas, reto femoral, sartório) (BBANAT2).",
          "Execução (NSCA): joelhos fletidos com calcanhares perto dos glúteos, braços cruzados; flexionar o pescoço e enrolar o tronco em direção às coxas até as costas saírem do solo; voltar desenrolando.",
          "Declinado (banco romano): BBANAT2 cita inclinação de 30–45°; descer até ~3/4 do caminho, sem relaxar o abdome no fundo, quando a tensão passa para a lombar.",
          "Joelhos fletidos reduzem o estresse lombar (BBANAT2). DELAFEM alerta que no sit-up o trabalho abdominal é secundário e a tensão lombar maior — preferir o crunch.",
          "Erros: pés saindo do chão, não voltar com controle (NSCA); impulso e tronco rígido (MORAN).",
        ],
        figs: ["BBANAT2 p. 198", "BBANAT p. 170", "BWANAT p. 90", "MORAN p. 269"],
      },
      {
        t: "Abdominal na polia alta (crunch com corda)",
        itens: [
          "Principal: reto do abdome; secundários: oblíquos, serrátil anterior (BBANAT2).",
          "Execução: ajoelhado sob a polia alta, corda junto à cabeça; flexionar o tronco levando os cotovelos em direção às coxas, enrolando a coluna; voltar devagar (BBANAT2).",
          "O quadril fica fixo: a flexão vem da coluna, não do quadril (sentar sobre os calcanhares) (BBANAT2).",
          "Erros: usar o peso do corpo e os flexores do quadril em vez de enrolar o tronco (MORAN); puxar com os braços.",
          "Vantagem: carga ajustável e progressiva; DELAFEM ilustra a versão com polia alta como alternativa válida.",
        ],
        figs: ["BBANAT2 p. 202", "BBANAT p. 174", "DELAFEM p. 179", "MORAN p. 291"],
      },
      {
        t: "Abdominal na máquina",
        itens: [
          "Principal: reto do abdome; secundários: oblíquos, serrátil anterior (BBANAT2; NSCA).",
          "Execução (NSCA): costas no encosto, pernas atrás dos rolos, mãos nas alças com os braços nos apoios; enrolar o tronco em direção às coxas mantendo as nádegas no banco; voltar controlando.",
          "Erros: tirar as nádegas do banco, puxar com pernas ou mãos para ajudar (NSCA cap. 16).",
          "Cuidado: muitas máquinas são mal desenhadas; se incomodar a lombar, voltar ao crunch no solo (DELAFEM; MORAN).",
        ],
        figs: ["BBANAT2 p. 204", "BBANAT p. 176", "DELAFEM p. 178", "MORAN p. 289"],
      },
      {
        t: "Abdominal infra (abdominal reverso / elevação de pernas deitado)",
        itens: [
          "Principal: reto do abdome (porção inferior); secundários: oblíquos, flexores do quadril (BBANAT2).",
          "Execução: deitado, joelhos fletidos a ~90°; enrolar a pelve, tirando primeiro os glúteos e depois a lombar do chão (retroversão), parando quando a parte alta das costas começa a sair; segurar ~2 s e descer sem encostar os glúteos (DELAFEM; BBANAT2).",
          "O que move o exercício é a pelve, não as pernas: elevar só as pernas (ou ‘tesoura’ perto do solo) é trabalho de iliopsoas e arqueia a lombar — DELAFEM considera essas variantes ineficazes e perigosas.",
          "Erros: impulso e quique, quadril subindo de forma explosiva (MORAN); cabeça levantando do chão.",
          "Lombalgia: manter amplitude pequena e controlada; joelhos fletidos.",
        ],
        figs: ["BBANAT2 p. 214", "BBANAT p. 184", "DELAWO p. 208", "MORAN p. 271"],
      },
      {
        t: "Elevação de pernas na barra (hanging leg raise) e na paralela",
        itens: [
          "Principal: reto do abdome; secundários: oblíquos, iliopsoas, reto femoral (BBANAT2).",
          "Execução: pendurado na barra (pegada pronada na largura dos ombros) ou apoiado nos antebraços na paralela; elevar os joelhos e, sobretudo, levantar e enrolar a pelve; descer sem passar das coxas paralelas ao solo (DELAFEM; BBANAT2).",
          "Pernas fletidas facilitam; estendidas dificultam (DELAFEM; BBANAT2). Variante de ataque oblíquo com rotação (BWANAT).",
          "Erros: balanço, mover as pernas sem mover a pelve (MORAN); sensação de puxão na lombar indica execução errada (DELAFEM).",
          "Cuidados: exige pegada e ombro saudável; o apoio na paralela/cadeira romana reduz balanço (BBANAT2).",
        ],
        figs: ["BBANAT2 p. 210", "DELAFEM p. 185", "NEWANAT p. 157", "MORAN p. 273"],
      },
      {
        t: "Elevação de joelhos sentado (knee-up / canivete)",
        itens: [
          "Principal: reto do abdome (inferior); secundários: iliopsoas, reto femoral, oblíquos (BBANAT2; MORAN).",
          "Execução: sentado na borda do banco, mãos atrás apoiadas, tronco inclinado para trás; aproximar joelhos e tronco simultaneamente e voltar sem encostar os pés no chão (BBANAT2; BWANAT).",
          "Erros: mover só as pernas e não o tronco, usar os braços para ajudar (MORAN).",
          "Progressões avançadas: L-sit e dragon flag exigem grande força e controle lombopélvico — reservar a avançados (BWANAT).",
        ],
        figs: ["BBANAT2 p. 212", "BBANAT p. 182", "BWANAT p. 86", "MORAN p. 275"],
      },
      {
        t: "Prancha frontal",
        itens: [
          "Principais: reto do abdome, transverso, oblíquos; estabilizadores de ombro e quadril (BWANAT; NEWANAT).",
          "Execução: apoio em antebraços e pontas dos pés, corpo alinhado de orelhas a tornozelos, pelve neutra; DELAFEM sugere manter ao menos 15 s.",
          "Prancha RKC: mesma posição com contração máxima de glúteos e abdome e retroversão pélvica — mais intensa em menos tempo (BWANAT; DELAFEM).",
          "Erros: lombar cedendo (hiperextensão, risco de pinçamento discal), quadril alto demais, prender a respiração — expirar em pequenas respirações (DELAFEM).",
          "Progressão: pés elevados, body saw (deslizar para frente e para trás), peso nas costas (BWANAT; DELAFEM).",
        ],
        figs: ["DELAFEM p. 195", "BWANAT p. 93", "BWANAT p. 95", "NEWANAT p. 141"],
      },
      {
        t: "Prancha lateral",
        itens: [
          "Principais: oblíquos, quadrado lombar; secundários: glúteo médio/mínimo e adutores (NEWANAT; BWANAT).",
          "Execução: apoio no antebraço (cotovelo sob o ombro) e na borda lateral dos pés; elevar o quadril até alinhar o corpo; segurar (BWANAT).",
          "Facilitar: apoio nos joelhos ou mão livre no chão à frente (DELAFEM).",
          "Erros: quadril caindo ou rodando para frente; ombro ‘afundando’.",
          "Uso: resistência à flexão lateral (anti-flexão lateral) com baixa compressão lombar; base para Copenhagen e abdução em prancha.",
        ],
        figs: ["BWANAT p. 96", "NEWANAT p. 143", "DELAFEM p. 196"],
      },
      {
        t: "Abdominal oblíquo (crunch lateral e crunch com rotação)",
        itens: [
          "Principais: oblíquos externo e interno; secundários: reto do abdome, serrátil anterior (BBANAT2).",
          "Crunch lateral (DELAFEM): deitado de lado, mão de cima atrás da cabeça; aproximar o cotovelo do quadril, o ombro de baixo sai ~2,5 cm do chão; segurar 1–2 s e voltar sem apoiar a cabeça.",
          "Crunch oblíquo (BBANAT2): deitado de costas com os joelhos caídos para um lado, ou cruzando o cotovelo em direção ao joelho oposto.",
          "Erros: quicar no chão para ganhar impulso, mover rápido, puxar a cabeça (MORAN).",
          "DELAFEM e BBANAT2 recomendam cargas leves nos oblíquos para não alargar a cintura, salvo em esportes de força.",
        ],
        figs: ["BBANAT2 p. 220", "BBANAT p. 188", "DELAFEM p. 187", "MORAN p. 281"],
      },
      {
        t: "Rotação do tronco (polia/elástico e twist)",
        itens: [
          "Principais: oblíquos externo e interno; secundários: serrátil anterior, reto do abdome (DELAFEM; MORAN).",
          "Execução: cabo ou elástico preso na altura do ombro; em pé, braços à frente, rodar o tronco a partir do tórax contra a resistência; voltar devagar (DELAFEM). Na polia alta, crunch oblíquo descendo o cotovelo em direção ao quadril oposto (BBANAT2).",
          "DELAFEM prefere resistência lateral (cabo/elástico) ao bastão nos ombros, que não oferece carga útil.",
          "Erros: amplitude excessiva e rápida (MORAN), girar a pelve junto e torcer joelhos.",
          "Lombar: a coluna lombar tem pouca rotação — rotação balística com carga é contraindicada em hérnia discal; preferir versões anti-rotacionais (resistir ao giro).",
        ],
        figs: ["DELAFEM p. 191", "BBANAT2 p. 222", "BBANAT p. 190", "MORAN p. 293"],
      },
      {
        t: "Flexão lateral com halter (side bend)",
        itens: [
          "Principais: oblíquos externo e interno, serrátil anterior; secundários: reto do abdome, quadrado lombar (BBANAT2; MORAN).",
          "Execução (BBANAT2): em pé, halter numa mão, outra mão atrás da cabeça; inclinar o tronco lateralmente até ~45° ou o halter na altura do joelho, sem inclinar para frente ou para trás; trabalha os oblíquos do lado oposto ao halter.",
          "Usar halter leve; nunca dois halteres ao mesmo tempo (um anula o outro) (BBANAT2; DELAFEM).",
          "DELAFEM desaconselha flexão lateral em pé com halter ou polia baixa (tensão desnecessária na coluna em posição desfavorável), salvo em esportes de força, e então com polia alta e unilateral.",
        ],
        figs: ["BBANAT2 p. 224", "BBANAT p. 192", "MORAN p. 279", "DELAFEM p. 189"],
      },
      {
        t: "Dead bug e hollow body (controle lombopélvico)",
        itens: [
          "Dead bug — principais: reto do abdome, transverso, oblíquos (BWANAT).",
          "Execução: decúbito dorsal, quadril e joelhos a 90°, braços para cima; com o abdome levemente contraído, estender braço e perna opostos ao máximo sem a lombar sair do chão; voltar e alternar (BWANAT).",
          "Hollow body: deitado, fletir a lombar e fazer retroversão pélvica, tirando pernas e parte alta do tronco do chão; BWANAT propõe sustentar 30 s.",
          "Variante de parede de DELAFEM (static stability): pressionar a lombar contra a parede e aproximar os pés até perder o contato, sustentando ≥20 s; para treinar transverso e oblíquos.",
          "Uso: primeiras fases de reabilitação lombar e pós-parto (sem diástase sintomática que piore com o esforço); erros: lombar descolando, prender a respiração.",
        ],
        figs: ["BWANAT p. 85", "BWANAT p. 108", "DELAFEM p. 194"],
      },
      {
        t: "Rollout (roda abdominal, bola ou deslizante)",
        itens: [
          "Principais: reto do abdome, oblíquos (anti-extensão); secundários: latíssimo, serrátil, estabilizadores do ombro (BWANAT; NEWANAT).",
          "Execução: de joelhos com as mãos na roda/bola (ou em pé com discos deslizantes, versão avançada); rolar para frente mantendo pelve em leve retroversão e lombar neutra; voltar puxando com o abdome (BWANAT; NEWANAT).",
          "Quanto mais longe as mãos, maior o braço de alavanca e a dificuldade (NEWANAT).",
          "Erros: deixar a lombar ceder em hiperextensão, voltar ‘de quadril’ primeiro.",
          "Cuidado: alta demanda lombar e de ombro — progredir bola → roda de joelhos → em pé (versão em pé está entre os exercícios de core mais difíceis, BWANAT).",
        ],
        figs: ["BWANAT p. 104", "NEWANAT p. 137", "BWANAT p. 107"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Flexão lateral com halter",
        texto: "BBANAT2 inclui a flexão lateral com halter (carga leve, ~45°) como exercício de oblíquos; DELAFEM desaconselha flexões laterais em pé com halter ou polia baixa por estresse desnecessário na coluna, exceto em esportes de força.",
        fontes: ["BBANAT2", "DELAFEM"],
      },
      {
        tipo: "diverge",
        tema: "Sit-up completo",
        texto: "NSCA e BBANAT2 descrevem o sit-up com joelhos fletidos como exercício padrão; DELAFEM recomenda substituí-lo pelo crunch por aumentar a tensão lombar e tornar o abdome secundário.",
        fontes: ["NSCA", "BBANAT2", "DELAFEM"],
      },
      {
        tipo: "diverge",
        tema: "Valor da prancha",
        texto: "BWANAT e NEWANAT tratam a prancha como base da estabilização do core; DELAFEM a considera pouco útil para a estética do abdome, mais indicada para quem precisa de core forte em esportes de contato.",
        fontes: ["BWANAT", "NEWANAT", "DELAFEM"],
      },
    ],
    orientacoes: {
      progressao: [
        "Estabilização (dead bug, prancha, prancha lateral) → dinâmicos de solo (crunch, reverso) → carga (polia, máquina) → avançados (elevação na barra, rollout, dragon flag) (BWANAT; NEWANAT).",
        "Aumentar dificuldade pela posição dos braços, inclinação do banco ou alavanca antes de acrescentar carga (BBANAT2).",
      ],
      seguranca: [
        "Em todo abdominal a lombar não deve arquear; se arquear, reduzir amplitude ou alavanca (DELAFEM).",
        "Não puxar a cabeça com as mãos; expirar na fase de contração (DELAFEM).",
        "Não prender a respiração nas pranchas (DELAFEM).",
      ],
      pode: [
        "Lombalgia: dead bug, prancha e prancha lateral, crunch curto com joelhos fletidos.",
        "Atletas de contato e de força: pranchas com carga, polia, rollout progressivo.",
      ],
      naoPode: [
        "Elevação de pernas estendidas perto do chão e ‘tesouras’ com lombar arqueada (DELAFEM).",
        "Rotação balística com carga e flexão lateral pesada em hérnia discal lombar.",
        "Sit-up com pés presos e impulso em quem tem dor lombar.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 16 — bent-knee sit-up, abdominal crunch, abdominal crunch (machine)" },
      { f: "DELAFEM", ref: "Flatten Your Abs (crunch, leg raise, side crunch, twist, static stability, plank)" },
      { f: "BBANAT2", ref: "cap. 6 Abdominals" },
      { f: "BBANAT", ref: "Abdominals" },
      { f: "BWANAT", ref: "cap. 5 Core (crunch, dead bug, knee-up, sit-up, planks, hanging leg raise, rollout, hollow body)" },
      { f: "NEWANAT", ref: "Abdominals and Core (tabela de músculos, ball roll, plank, side abdominal, hanging leg raises)" },
      { f: "DELAWO", ref: "Sculpt Your Abdominals (lying leg raise)" },
      { f: "MORAN", ref: "Abdominals and Lower Back Group — OCR" },
    ],
  },
];
