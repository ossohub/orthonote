import type { TemaMusc } from "./types";

// Musculação — Peso corporal, Treino em casa, Funcional e Core.
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas
// (BWANAT, BWBLUE, HOME100, FUNC, CORE50, NEWANAT; NSCA para parâmetros).

export const MUSC_CORPO_CASA: TemaMusc[] = [
  // ───────────────────────────── PESO CORPORAL ─────────────────────────────
  {
    id: "m-peso-corporal-principios",
    titulo: "Treino com peso corporal: princípios e progressões",
    genero: "todos",
    tipo: "peso-corporal",
    grupo: "Peso corporal",
    resumo:
      "Sem carga externa, a sobrecarga vem de mudar a alavanca, a amplitude, o apoio (bilateral → unilateral), o tempo sob tensão e, com cautela, a estabilidade. A calistenia desenvolve sobretudo força relativa, controle corporal e resistência; ganha força absoluta limitada (NSCA), embora variações avançadas gerem estímulo alto (BWANAT). Progredir exige uma escada de variações por padrão de movimento e registro de tempo e repetições.",
    tags: ["calistenia", "peso corporal", "progressão", "regressão", "alavanca", "unilateral", "tempo sob tensão", "isometria", "rest-pause", "sobrecarga progressiva", "força relativa", "suspensão", "TRX"],
    secoes: [
      {
        t: "O que o peso corporal desenvolve (e o que não desenvolve)",
        itens: [
          "Benefícios listados pela NSCA: respeita a antropometria de cada um, usa cadeia fechada e várias articulações, treina vários grupos ao mesmo tempo, desenvolve força relativa e controle corporal, é barato e feito em qualquer lugar (NSCA cap. 17).",
          "Limite: a resistência máxima é o próprio peso; por isso o efeito sobre força absoluta é pequeno. Só aumentar repetições desloca o estímulo de força para resistência de força (NSCA cap. 17).",
          "Contreras pondera: repetições altas até perto da falha geram estímulo hipertrófico comparável a cargas maiores, e progredir em repetições com carga fixa foi tão eficaz quanto progredir em carga em estudo citado; variações unilaterais avançadas hipertrofiaram glúteos tanto quanto agachamento com barra progressivo (BWANAT cap. 1).",
          "Kolowich: com peso corporal fala-se de força relativa (carga/peso); repetições ≥10 constroem músculo e força relativa, mas força absoluta é difícil de construir só assim (BWBLUE caps. 1 e 3).",
          "Ganhos associados: coordenação intermuscular, resistência muscular, propriocepção e equilíbrio, mobilidade ativa — por isso quem é forte em barra pode 'quebrar' em prancha, barra fixa ou afundo (BWBLUE cap. 1).",
          "Desequilíbrio típico: o peso corporal favorece o empurrar (agachar, flexão, desenvolvimento invertido); puxar exige barra, suspensão ou mobília firme. Programas caseiros enviesados para empurrar favorecem dominância de quadríceps, ombros enrolados e anteversão pélvica (BWANAT cap. 1).",
        ],
      },
      {
        t: "Ferramentas de sobrecarga sem carga externa",
        tabela: {
          cab: ["Variável", "Como aplicar", "Exemplo / dado da fonte"],
          linhas: [
            ["Alavanca e ângulo", "Elevar pés, afastar o apoio, braço/perna mais longos", "Flexão ≈ 68% do peso corporal; pés elevados aumentam e mãos elevadas ou joelhos no chão reduzem a fração (BWANAT cap. 10); flexão de joelhos ≈ 20% menos peso que a padrão (BWANAT cap. 4)"],
            ["Inclinação na suspensão", "Mudar o ângulo do corpo em relação à ancoragem", "Remada invertida na suspensão: ~79% do peso a 75° do solo e ~37% a 30° (NSCA cap. 17)"],
            ["Amplitude", "Déficit (pé ou mão elevados), descer mais fundo", "Afundo reverso com déficit, búlgaro com déficit (BWANAT cap. 7)"],
            ["Base / unilateral", "Bilateral → base escalonada (B-stance) → unilateral", "B-stance com ~70% do peso na perna da frente (BWANAT cap. 7); pistol, flexão com um braço"],
            ["Tempo (cadência)", "Notação excêntrica-pausa-concêntrica-pausa", "2-1-4-1 = 8 s/rep, limite superior útil para hipertrofia (BWANAT cap. 10); 3-1-3-1 na flexão (BWBLUE cap. 3)"],
            ["Isometria e pausa", "Pausa de 1–5 s em ponto difícil; isometria cedente", "Pausas curtas (BWANAT cap. 10); isometria associada à concêntrica aumentaria a força em 10–15% (BWBLUE cap. 3)"],
            ["Excêntrica acentuada", "Descer devagar; negativas quando não completa a concêntrica", "Mergulho no banco descendo em 4 s (BWANAT cap. 10)"],
            ["Rest-pause", "Até a falha técnica, pausa curta, mais repetições", "Pausa de 10–20 s na última série (BWBLUE cap. 3)"],
            ["Estrutura da série", "Bi-set, série composta, tri-set, série gigante, circuito", "Tri-set = 3 exercícios; gigante ≥4; circuito 5–10 exercícios (BWBLUE cap. 3)"],
            ["Instabilidade / implementos", "Suspensão, bola, deslizadores", "Usar com cautela: instabilidade reduz força e potência (NSCA cap. 17) — ver divergências"],
          ],
        },
      },
      {
        t: "Escadas de progressão por padrão (do básico ao avançado)",
        itens: [
          "Empurrar horizontal: flexão inclinada (mãos em mesa/cadeira) → flexão de joelhos → flexão padrão → pés elevados → flexão com deslocamento lateral → flexão com um braço autoassistida → flexão com um braço (BWANAT caps. 4 e 10; BWBLUE cap. 4).",
          "Empurrar vertical: pike push-up → pike com pés elevados → flexão em parada de mão na parede (BWANAT cap. 3; BWBLUE caps. 4 e 6).",
          "Puxar horizontal: remada invertida com joelhos fletidos → pernas estendidas → pés elevados → remada invertida unilateral (BWANAT cap. 6).",
          "Puxar vertical: barra com caixa/apoio, elástico ou toalha → negativas → barra supinada (chin-up) → barra pronada → barra com deslocamento lateral (NEWANAT; BWANAT cap. 6; FUNC tab. 4.6).",
          "Joelho dominante: agachamento no banco (box) → agachamento livre profundo → afundo/agachamento dividido → búlgaro → skater → pistol (BWANAT caps. 7 e 10; FUNC tab. 4.1).",
          "Quadril dominante: ponte de glúteo → ponte unilateral → elevação pélvica no sofá → elevação pélvica unilateral; posteriores: hiperextensão reversa → flexora deslizante → flexão nórdica (BWANAT caps. 7–8).",
          "Regra prática: só avance quando a variação atual for executada com técnica impecável em toda a amplitude; regredir para consolidar o padrão acelera o progresso (BWANAT cap. 10; NEWANAT, guia de escalonamento).",
        ],
        figs: ["BWANAT p. 63", "BWANAT p. 70", "BWANAT p. 155", "NEWANAT p. 299"],
      },
      {
        t: "Variáveis de prescrição",
        itens: [
          "Esforço: maioria das séries com 1–3 repetições em reserva (RIR); falha real ocasional (BWANAT cap. 10).",
          "Volume: 10–20 séries semanais por músculo como referência, até ~30 em especialização (BWANAT cap. 10). Volume e esforço são inversos: treinar duro ou longo, não ambos.",
          "Intervalo: ~2 min na maior parte das séries, 3 min quando necessário, 1 min em exercícios pequenos no fim (BWANAT cap. 10); Kolowich usa 1–2 min após compostos e 30–60 s após isoladores (BWBLUE cap. 2).",
          "Recuperação entre sessões: por gerar menos fadiga central que cargas altas, ~24 h entre treinos de peso corporal costuma bastar (BWBLUE cap. 2).",
          "Frequência: prefira frequência a volume — 4 × 30 min rende mais que 2 × 60 min (BWANAT cap. 10).",
          "Repetições: por variarem muito com o nível, Contreras prescreve só séries e deixa as repetições ao nível do aluno (BWANAT cap. 10). Com peso corporal, repetições ≥10 servem a hipertrofia e força relativa (BWBLUE cap. 3).",
          "Registro: anote variação, cadência e repetições — repetições rápidas e lentas não são comparáveis (BWANAT cap. 10).",
        ],
      },
      {
        t: "Níveis práticos",
        tabela: {
          cab: ["Nível", "Perfil", "Foco"],
          linhas: [
            ["Iniciante", "Não faz flexão padrão nem barra; técnica instável", "Variações inclinadas/apoiadas, bilaterais; aprender bracing e alinhamento; 1 circuito (BWBLUE cap. 8)"],
            ["Intermediário", "Flexão e remada invertida com boa técnica; agachamento profundo", "Base escalonada e unilateral parcial, pausas e cadência, bi-sets; 2 rodadas (BWBLUE cap. 8)"],
            ["Avançado", "Barra pronada, búlgaro e elevação pélvica unilateral fluidos", "Pistol, flexão com um braço, nórdico, parada de mão; ≥3 rodadas, séries gigantes (BWANAT cap. 10; BWBLUE cap. 8)"],
          ],
        },
      },
      {
        t: "Erros comuns",
        itens: [
          "Escolher variação acima da capacidade: quadril cedendo na flexão, balanço na barra, lombar arredondada (BWANAT cap. 10).",
          "Programa só de empurrar; sem puxar e sem trabalho de cadeia posterior (BWANAT caps. 1 e 10).",
          "Aumentar só repetições indefinidamente, sem mudar alavanca, base ou cadência — vira treino de resistência (NSCA cap. 17).",
          "Mobília instável: cadeiras que deslizam, portas ocas para barra (BWANAT caps. 1 e 6).",
          "Acrescentar instabilidade para 'parecer funcional' em vez de progredir carga e padrão (FUNC cap. 2; NSCA cap. 17).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Peso corporal e força máxima",
        texto: "A NSCA afirma que o treino com peso corporal pouco afeta a força absoluta e que aumentar repetições o desloca para resistência. Contreras relata clientes que bateram recordes de supino após meses só de flexões e defende que variações avançadas geram força expressiva; Kolowich fica no meio (força relativa sim, absoluta difícil). Na prática: ótimo para força relativa e hipertrofia; para força máxima específica, cargas externas seguem superiores.",
        fontes: ["NSCA", "BWANAT", "BWBLUE"],
      },
      {
        tipo: "diverge",
        tema: "Instabilidade como progressão",
        texto: "Kolowich apresenta suspensão, bola e deslizadores como forma de aumentar recrutamento e intensidade. A NSCA mostra que a instabilidade reduz força e potência do agonista (pode cair abaixo de 70% da condição estável) e dá estímulo subótimo a indivíduos saudáveis, servindo mais como etapa inicial ou na reabilitação.",
        fontes: ["BWBLUE", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Intervalo entre séries",
        texto: "Contreras (~2 min, até 3) e Kolowich (1–2 min nos compostos) ficam dentro ou logo abaixo da faixa da NSCA para hipertrofia em multiarticulares (2–3 min) e 60–90 s nos monoarticulares.",
        fontes: ["BWANAT", "BWBLUE", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Ordem sugerida de progressão: técnica → amplitude completa → repetições → cadência/pausa → alavanca → unilateral.",
        "Trocar de variação quando a atual sair com técnica limpa e RIR alto; regredir se a técnica quebrar.",
        "Variar o estímulo periodicamente (repetições altas/médias/baixas, isometrias, excêntricas, pliometria) (BWANAT cap. 10).",
      ],
      seguranca: [
        "Testar o aparato (cadeira, mesa, porta, barra) com 1–2 repetições antes da série; mobília contra a parede ou sobre tapete (BWANAT cap. 1).",
        "Superfície macia (tapete, grama) em exercícios com risco de queda (BWANAT cap. 1).",
        "Negativas na barra causam mais dor muscular; introduzir com volume baixo (NEWANAT).",
      ],
      pode: [
        "Usar como treino principal em iniciantes e como manutenção em viagens.",
        "Combinar com elásticos ou mochila com carga para ampliar a faixa de força.",
      ],
      naoPode: [
        "Progredir para pistol, flexão com um braço ou nórdico sem dominar a variação anterior.",
        "Usar porta oca ou móvel instável como barra ou apoio.",
      ],
    },
    fontes: [
      { f: "BWANAT", ref: "caps. 1, 4, 6, 7 e 10 (pp. PDF 14–17, 248–257)" },
      { f: "BWBLUE", ref: "caps. 1–3 (pp. PDF 26–75)" },
      { f: "NSCA", ref: "cap. 17 — Bodyweight Training Methods (pp. 1092–1101)" },
      { f: "NSCA", ref: "cap. 18 — tab. 18.15 (pp. 1253–1254)" },
      { f: "FUNC", ref: "cap. 2 e tab. 4.1–4.6" },
      { f: "NEWANAT", ref: "Scaling Guide e Chin-ups (pp. PDF 73–74, 333)" },
    ],
  },

  {
    id: "m-peso-corporal-superiores",
    titulo: "Peso corporal: membros superiores",
    genero: "todos",
    tipo: "peso-corporal",
    grupo: "Peso corporal",
    resumo:
      "Flexões (inclinada → padrão → pés elevados → um braço), pike/parada de mão, mergulho, remada invertida e barra fixa cobrem os quatro vetores do membro superior. O cuidado central é equilibrar empurrar e puxar — no mínimo 1:1, idealmente com ênfase no puxar — e manter escápulas e tronco firmes.",
    tags: ["flexão de braço", "pike push-up", "parada de mão", "mergulho", "mergulho no banco", "remada invertida", "barra fixa", "chin-up", "face pull com toalha", "peitoral maior", "latíssimo do dorso", "tríceps", "serrátil anterior"],
    secoes: [
      {
        t: "Empurrar horizontal — flexão de braço e variações",
        itens: [
          "Execução: mãos um pouco além da largura dos ombros, antebraços verticais sob os cotovelos, braços ~45° do tronco, glúteos e abdome contraídos, corpo em linha; descer até o peito tocar o solo e estender até travar os cotovelos (BWANAT cap. 4).",
          "Músculos: peitoral maior, tríceps e deltoide anterior (primários); serrátil anterior, trapézio e reto abdominal (secundários) (BWANAT cap. 4; NEWANAT).",
          "Carga relativa: ≈68% do peso corporal na flexão padrão; inclinar (mãos elevadas) ou apoiar os joelhos reduz; elevar os pés aumenta e desloca o estímulo para o peitoral clavicular (BWANAT caps. 4 e 10).",
          "Progressões: inclinada → joelhos → padrão → pés elevados → hindu push-up → flexão com deslocamento lateral → flexão com um braço autoassistida → um braço (BWANAT cap. 4; BWBLUE cap. 4).",
          "Ênfase em tríceps: flexão fechada e diamante (mãos unidas) — o diamante depende mais do tríceps (BWANAT cap. 2).",
          "Erros: quadril cedendo, mãos muito afastadas, amplitude parcial, cabeça estendida (BWANAT cap. 4).",
        ],
        figs: ["BWANAT p. 59", "BWANAT p. 63", "BWBLUE p. 124", "NEWANAT p. 303"],
      },
      {
        t: "Empurrar vertical — pike e parada de mão",
        itens: [
          "Pike push-up: quadril alto, peso sobre as mãos, cabeça desce à frente das mãos; pés elevados aumentam a carga sobre deltoides e tríceps (BWANAT cap. 3; BWBLUE cap. 4).",
          "Flexão em parada de mão na parede: exige levantar quase todo o peso corporal — bem mais difícil que a flexão; base para o desenvolvimento invertido (BWANAT cap. 3).",
          "Pré-requisitos: sustentação em parada de mão na parede e caminhada na parede (wall walk) com passos curtos (BWBLUE cap. 6).",
          "Músculos: deltoides e tríceps; estabilizadores trapézio superior/inferior e serrátil anterior (BWANAT cap. 3).",
          "Equilíbrio escapular: elevação YTWL e elevação de deltoide posterior com toalha compensam o volume de empurrar (BWANAT cap. 3).",
        ],
        figs: ["BWANAT p. 41", "BWANAT p. 47", "BWBLUE p. 97"],
      },
      {
        t: "Mergulho",
        itens: [
          "Mergulho no banco (cadeiras firmes): bom construtor de tríceps; ajusta-se a dificuldade pela posição dos pés (BWANAT cap. 2).",
          "Mergulho nas paralelas (ou duas cadeiras muito firmes): exercício avançado de peitoral e tríceps que pede muita força de membro superior (BWANAT cap. 4; NEWANAT).",
          "Cuidados: evitar elevar/enrolar os ombros na descida; descer controlando (NEWANAT). Desconforto anterior de ombro na posição baixa → limitar a amplitude ou substituir por flexão fechada.",
        ],
        figs: ["BWANAT p. 34", "BWANAT p. 72", "NEWANAT p. 317"],
      },
      {
        t: "Puxar horizontal — remada invertida",
        itens: [
          "Execução em casa: segurar as bordas de mesa firme (ou cabo de vassoura apoiado em duas cadeiras), joelhos 90–135°, corpo alinhado joelho-ombro, puxar até o peito tocar a borda e descer controlando (BWANAT cap. 6).",
          "Músculos: latíssimo do dorso, redondo menor, trapézio, romboides (primários); braquial e bíceps (secundários) (BWANAT cap. 6).",
          "Progressão: pernas estendidas → pés elevados → remada com toalha → remada invertida com deslocamento lateral → unilateral (BWANAT caps. 6 e 10).",
          "Na suspensão a intensidade varia com o ângulo: ~79% do peso a 75° e ~37% a 30° do solo (NSCA cap. 17).",
          "Função postural: a remada contrabalança a flexão; só empurrar favorece escápulas protraídas e ombros em rotação interna (BWANAT cap. 10).",
        ],
        figs: ["BWANAT p. 116", "BWBLUE p. 79"],
      },
      {
        t: "Puxar vertical — barra fixa (pronada/supinada)",
        itens: [
          "Barra supinada (chin-up): começa em suspensão completa; mais bíceps; a pegada supinada costuma ser a porta de entrada (BWANAT cap. 2; FUNC tab. 4.6).",
          "Barra pronada (pull-up): latíssimo, braquial, bíceps e redondo menor; trapézio e romboides secundários (BWANAT cap. 6).",
          "Progressão sugerida: puxada ajoelhada com elástico → chin-up supinada → pegada neutra → pronada (FUNC tab. 4.6).",
          "Para quem não faz nenhuma: barra com caixa (reduzindo a altura), apoio com elástico/faixa, negativas (subir com apoio e descer devagar) — negativas geram mais distensão/dor muscular (NEWANAT).",
          "Especialização: duas séries de negativas várias vezes ao dia por algumas semanas aceleram a primeira repetição completa (BWANAT cap. 10).",
          "Na porta: só porta maciça e com dobradiças fortes; barra de batente é preferível (BWANAT cap. 6).",
        ],
        figs: ["BWANAT p. 30", "BWANAT p. 128", "BWBLUE p. 103", "NEWANAT p. 330"],
      },
      {
        t: "Isoladores possíveis sem equipamento",
        itens: [
          "Tríceps: extensão de tríceps na mesa (versão de alavanca curta para iniciantes) e extensão com lençol/toalha — equivalente em cadeia fechada do tríceps testa (BWANAT cap. 2).",
          "Bíceps: rosca invertida de alavanca curta na mesa e rosca com lençol (BWANAT cap. 2); roscas autorresistidas (uma mão resiste à outra) (BWBLUE cap. 4).",
          "Deltoide posterior e escápulas: elevação posterior com toalha, face pull com toalha, YTWL, encolhimento escapular entre duas cadeiras (BWANAT caps. 3 e 6).",
          "Racional: a porção longa do tríceps pouco cresce só com exercícios multiarticulares; extensões de cotovelo completam a hipertrofia (BWANAT cap. 10).",
        ],
        figs: ["BWANAT p. 22"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Equilíbrio empurrar × puxar",
        texto: "Contreras pede equilíbrio entre empurrar e puxar horizontal e vertical; VanKouwenberg vai além e sugere razão puxar:empurrar de 1:1 até 2:1, somada a carregamentos, para combater postura em flexão ('pescoço de texto').",
        fontes: ["BWANAT", "FUNC"],
      },
    ],
    orientacoes: {
      progressao: [
        "Primeiro amplitude completa, depois repetições, depois alavanca (pés elevados, um braço).",
        "Para a primeira barra: negativas e barra assistida com alta frequência e baixo volume (BWANAT cap. 10; NEWANAT).",
      ],
      seguranca: [
        "Mãos sob os cotovelos e braços ~45° protegem o ombro na flexão (BWANAT cap. 4).",
        "Barra em porta só com porta maciça; preferir barra de batente ou estrutura fixa (BWANAT cap. 6).",
        "Mergulho profundo pode irritar o ombro anterior; ajustar a amplitude.",
      ],
      pode: [
        "Fazer flexão inclinada em mesa ou bancada como porta de entrada em qualquer idade.",
        "Usar toalha ou lençol para criar puxadas quando não há barra.",
      ],
      naoPode: [
        "Montar treino só de flexões e mergulhos, sem remadas.",
        "Tentar parada de mão livre sem dominar a sustentação na parede.",
      ],
    },
    fontes: [
      { f: "BWANAT", ref: "caps. 2, 3, 4 e 6 (pp. PDF 18–54, 55–75, 111–135)" },
      { f: "BWANAT", ref: "cap. 10 — carga da flexão e estrutura (pp. PDF 250, 255)" },
      { f: "BWBLUE", ref: "cap. 4 — Upper-Body Exercises (pp. PDF 78–127)" },
      { f: "NEWANAT", ref: "Push-ups, Dips, Chin-ups (pp. PDF 299–305, 317, 330–335)" },
      { f: "FUNC", ref: "cap. 2 (razão puxar:empurrar) e tab. 4.3–4.6" },
      { f: "NSCA", ref: "cap. 17 — treino em suspensão (p. 1094)" },
    ],
  },

  {
    id: "m-peso-corporal-inferiores",
    titulo: "Peso corporal: membros inferiores e glúteos",
    genero: "todos",
    tipo: "peso-corporal",
    grupo: "Peso corporal",
    resumo:
      "Sem carga, o membro inferior progride pela base (bilateral → escalonada → unilateral), pela amplitude (déficit) e pela cadência. Equilibre joelho dominante (agachamentos, afundos, búlgaro, pistol) e quadril dominante (pontes, elevação pélvica, nórdico, hiperextensão reversa), inclua abdução de quadril e panturrilha com amplitude total.",
    tags: ["agachamento", "agachamento no banco", "afundo", "agachamento búlgaro", "skater squat", "pistol squat", "ponte de glúteo", "elevação pélvica", "hip thrust", "flexão nórdica", "panturrilha", "glúteo médio", "joelho dominante", "quadril dominante"],
    secoes: [
      {
        t: "Lógica: joelho dominante × quadril dominante",
        itens: [
          "Joelho dominante (agachamento, afundo, búlgaro): grande amplitude de joelho, carga alta no quadríceps (BWANAT cap. 10).",
          "Quadril dominante (ponte, elevação pélvica, hiperextensão reversa, nórdico): glúteos e isquiotibiais como motores principais (BWANAT cap. 10).",
          "Só agachar deixa glúteos e posteriores subdesenvolvidos, favorece dominância de quadríceps e dor no joelho e falta força em extensão terminal de quadril (BWANAT cap. 10).",
          "Isquiotibiais sem carga externa: a flexão de joelho (flexora deslizante, nórdico) é necessária, pois não há como carregar bem o stiff/bom-dia só com peso corporal (BWANAT cap. 10).",
          "Glúteo fraco associa-se a valgo dinâmico na aterrissagem e no agachamento, compensação lombar em flexão profunda do quadril, instabilidade sacroilíaca e dor anterior de quadril por deslizamento anterior da cabeça femoral (BWANAT cap. 8).",
        ],
      },
      {
        t: "Agachamentos",
        itens: [
          "Agachamento no banco (box): ensina a sentar para trás e usar o quadril; regressão do agachamento livre (BWANAT cap. 7; BWBLUE cap. 1).",
          "Agachamento livre profundo: pede boa dorsiflexão do tornozelo (BWANAT cap. 7). Para iniciantes, descer até ~90° de flexão do joelho; o agachamento profundo é seguro sem contraindicações e com progressão orientada (NEWANAT).",
          "Pontos-chave: lombar em bracing, olhar levemente acima do horizonte, peso distribuído no pé, joelhos sem colapsar para dentro, calcanhares no chão (NEWANAT).",
          "Isometria na parede (wall sit): quadríceps, útil em iniciantes e com dor ao movimento (BWANAT cap. 7).",
          "Agachamento com base escalonada (B-stance): ~70% do peso na perna da frente; ponte para o unilateral (BWANAT cap. 7).",
          "Agachamento unilateral no banco → skater squat → pistol: o pistol é provavelmente o exercício de peso corporal mais difícil para membros inferiores — estabilidade lombopélvica, força de glúteo/quadríceps, mobilidade da perna livre e equilíbrio; assistir com toalha na porta ou fazer só a excêntrica unilateral (BWANAT cap. 7).",
        ],
        figs: ["BWANAT p. 143", "BWANAT p. 145", "BWANAT p. 155", "NEWANAT p. 172"],
      },
      {
        t: "Afundos e agachamento búlgaro",
        itens: [
          "Agachamento dividido (split squat): o padrão básico de afundo; dominar antes de avançar (BWANAT cap. 7).",
          "Búlgaro (pé de trás elevado): exige adutores e abdutores sincronizados para estabilizar o fêmur e alinhar o joelho sobre o pé (BWANAT cap. 10); déficit no pé da frente aumenta a amplitude (BWANAT cap. 7).",
          "Ênfase: tronco inclinado e canela vertical → mais glúteo; base mais curta, joelho à frente e tronco ereto → mais quadríceps (BWANAT cap. 7).",
          "Afundo reverso, afundo andando, afundo deslizante, afundo cruzado (curtsy) e lateral/Cossack variam o plano e a ênfase (BWANAT cap. 7; FUNC tab. 4.1).",
          "Step-up: subir acima da altura do joelho aumenta o domínio do glúteo; descida controlada (step-down) prepara o step-up alto (BWANAT cap. 7).",
          "Unilaterais: começar pela perna mais fraca e descansar ~1 min entre lados para não somar fadiga (BWANAT cap. 7).",
        ],
        figs: ["BWANAT p. 157", "BWANAT p. 164", "BWBLUE p. 158", "NEWANAT p. 254"],
      },
      {
        t: "Ponte de glúteo e elevação pélvica",
        itens: [
          "Ponte de glúteo: joelhos ~90°, empurrar pelos calcanhares, mover só o quadril e manter a lombar neutra; joelho fletido encurta os isquiotibiais e desloca o trabalho para o glúteo máximo (BWANAT cap. 8).",
          "Cãibra em posteriores no início é comum e cede à medida que o glúteo assume o papel principal (BWANAT cap. 8).",
          "Progressões: ponte B-stance → pés elevados → unilateral com pé elevado → elevação pélvica (costas no sofá/banco) → unilateral → com ombros e pés elevados (BWANAT cap. 8).",
          "Frog pump (plantas unidas, joelhos abertos) carrega o glúteo em posição encurtada (BWANAT cap. 8).",
          "Abdução: concha (clam), abdução em decúbito lateral, hidrante, prancha lateral com abdução — glúteo médio e mínimo (BWANAT cap. 8).",
        ],
        figs: ["BWANAT p. 207", "BWANAT p. 211", "BWBLUE p. 162", "NEWANAT p. 145"],
      },
      {
        t: "Isquiotibiais: nórdico e flexoras sem máquina",
        itens: [
          "Flexão nórdica: pés presos sob sofá firme ou com parceiro, joelhos sobre almofada, tronco ereto e glúteos contraídos; descer o mais devagar possível e aparar a queda em posição de flexão (BWANAT cap. 7).",
          "No início a queda é rápida — o objetivo é empurrar o 'ponto de quebra' cada vez mais baixo. Enfatiza cabeça curta do bíceps femoral e semitendíneo (BWANAT cap. 7).",
          "Flexora deslizante (calcanhares em pratos de papel ou toalha no piso liso): primeiro excêntrica unilateral, depois completa unilateral (BWANAT cap. 7).",
          "Hiperextensão com parceiro e stiff unilateral com elevação de joelho completam o padrão de dobradiça de quadril (BWANAT cap. 7).",
        ],
        figs: ["BWANAT p. 180"],
      },
      {
        t: "Panturrilha",
        itens: [
          "Elevação de panturrilha em degrau: descer até alongar bem, subir o máximo, pausa de 1 s no topo; depois unilateral (BWANAT cap. 9).",
          "Agachamento com elevação de panturrilha (joelho fletido) enfatiza o sóleo (BWANAT cap. 9); variação de joelhos fletidos também isola o sóleo (BWBLUE cap. 5).",
          "A panturrilha já é muito solicitada em baixa intensidade (caminhada); crescer exige tensão alta, amplitude total e excêntricas lentas (BWANAT cap. 9).",
          "Componente genético forte (ventre longo, tendão calcâneo curto), mas trabalho consistente compensa em parte (BWANAT cap. 9).",
        ],
        figs: ["BWANAT p. 244"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Agachamento profundo",
        texto: "Diretrizes gerais limitam a flexão profunda do joelho pelo risco maior; Vella defende que, sem contraindicação e com progressão orientada, o agachamento profundo é seguro, recomendando ~90° apenas para iniciantes. Contreras usa agachamento completo como exercício de iniciante quando a dorsiflexão permite.",
        fontes: ["NEWANAT", "BWANAT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Bilateral → base escalonada → unilateral apoiado → unilateral livre (box → skater → pistol).",
        "Ponte → elevação pélvica → unilateral → pés/ombros elevados.",
        "Nórdico: aumentar a amplitude controlada antes do número de repetições.",
      ],
      seguranca: [
        "Joelho alinhado ao 2º dedo; sem valgo dinâmico (NEWANAT; BWANAT cap. 8).",
        "Nórdico e flexoras deslizantes causam dor tardia intensa: introduzir com 1–2 séries.",
        "Pistol: começar sobre caixa ou com assistência para limitar a profundidade.",
      ],
      pode: [
        "Usar isometria na parede e ponte de glúteo em dor femoropatelar irritável, quando o movimento completo dói.",
        "Usar degraus da casa para step-up e panturrilha.",
      ],
      naoPode: [
        "Treinar só agachamentos sem quadril dominante e flexão de joelho.",
        "Forçar profundidade com calcanhar saindo do chão ou lombar arredondando.",
      ],
    },
    fontes: [
      { f: "BWANAT", ref: "caps. 7, 8 e 9 (pp. PDF 136–247)" },
      { f: "BWANAT", ref: "cap. 10 — equilíbrio estrutural (p. PDF 250, 252)" },
      { f: "BWBLUE", ref: "cap. 5 — Lower-Body Exercises (pp. PDF 151–181)" },
      { f: "NEWANAT", ref: "Bodyweight/Air Squat, Lunge, Bench Step, Double Leg Bridge (pp. PDF 145, 172–177, 254–257)" },
      { f: "FUNC", ref: "tab. 4.1–4.2" },
    ],
  },
];
