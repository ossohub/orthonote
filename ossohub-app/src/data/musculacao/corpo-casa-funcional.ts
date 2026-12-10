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

  {
    id: "m-peso-corporal-treinos",
    titulo: "Treinos prontos de peso corporal por objetivo",
    genero: "todos",
    tipo: "peso-corporal",
    grupo: "Peso corporal",
    resumo:
      "Kolowich organiza o peso corporal em quatro tipos de sessão — força, performance (potência/pliometria), resistência (HIIT) e mobilidade — num ciclo de 12 semanas que troca o método de intensificação a cada semana do mês. Contreras oferece modelos por divisão (corpo todo, superior/inferior, empurrar/puxar, por grupo). Aqui está a lógica de montagem, não os programas.",
    tags: ["treino pronto", "circuito", "bi-set", "tri-set", "série gigante", "HIIT", "Tabata", "EMOM", "AMRAP", "pliometria", "contatos de pé", "corpo todo", "superior/inferior", "empurrar-puxar", "hipertrofia", "emagrecimento"],
    secoes: [
      {
        t: "Arquitetura semanal do Bodyweight Blueprint",
        itens: [
          "Força: 3 sessões/semana, cada uma com ~6 exercícios cobrindo empurrar, puxar, joelho/quadril, panturrilha e core, com versão regredida indicada para cada um (BWBLUE cap. 8).",
          "Performance (saltos, pliometria, balísticos): 1 sessão/semana, pela demanda alta (BWBLUE cap. 9).",
          "Resistência (HIIT): 1 sessão/semana (BWBLUE cap. 10).",
          "Mobilidade/flexibilidade: 1 sessão/semana, funciona também como volta à calma (BWBLUE cap. 11).",
          "Ciclo mensal de métodos na força: semana 1 circuito → semana 2 bi-set → semana 3 tri-set → semana 4 série gigante; repetido nos 3 meses com novas combinações (BWBLUE caps. 8–9).",
          "Rodadas por nível: iniciante 1, intermediário 2, avançado ≥3 (BWBLUE cap. 8).",
          "Cadência padrão nos exercícios de força: 2 s concêntrica e 3 s excêntrica; séries até a falha com boa técnica quando não há repetição definida (BWBLUE cap. 8).",
        ],
      },
      {
        t: "Estruturas de série (intensificação)",
        tabela: {
          cab: ["Método", "Estrutura", "Pausas usadas no livro"],
          linhas: [
            ["Circuito", "5–10 exercícios em sequência, descanso no fim", "15–60 s entre exercícios na semana 1 de força (BWBLUE caps. 3 e 8)"],
            ["Bi-set (agonista ou antagonista)", "2 exercícios seguidos", "≤20 s entre os dois; 30–60 s após o par (BWBLUE cap. 8)"],
            ["Série composta", "2 exercícios do mesmo grupo sem pausa", "Ex.: barra + remada invertida; elevação pélvica + step-up (BWBLUE cap. 3)"],
            ["Tri-set", "3 exercícios", "Mesmo grupo (hipertrofia) ou corpo todo (gasto energético) (BWBLUE cap. 3)"],
            ["Série gigante", "≥4 exercícios", "≤20 s entre exercícios; eficiente quando falta tempo (BWBLUE caps. 3 e 9)"],
            ["Pares A1/A2 (Contreras)", "Bi-set de padrões opostos", "Séries 'sobrando' do exercício com menos séries vão no fim do bloco (BWANAT cap. 10)"],
          ],
        },
      },
      {
        t: "Força e hipertrofia com peso corporal",
        itens: [
          "Compostos primeiro, enquanto há energia; isoladores no fim. Inverter (pré-exaustão/princípio da prioridade) só para um grupo atrasado — focar dois dilui o efeito (BWBLUE cap. 3).",
          "Modelos de Contreras (só séries; repetições conforme o nível): corpo todo 2–5×/semana, 3× o mais comum — joelho dominante + puxar, quadril dominante + empurrar, depois pares de alvo (panturrilha/abdução, deltoide posterior, escápulas, abdome), 2–3 séries cada (BWANAT cap. 10).",
          "Superior/inferior: 2 + 2 sessões/semana, séries retas, ~4 exercícios por sessão, 2–3 séries (BWANAT cap. 10).",
          "Empurrar/puxar: 2 + 2 sessões; empurrar inclui quadríceps e glúteo, puxar inclui posteriores (BWANAT cap. 10).",
          "Divisão por grupo: possível em 3–5 dias, mas o autor prefere corpo todo para peso corporal, porque séries em fadiga acumulada perdem qualidade (BWANAT cap. 10).",
          "Especialização (ex.: glúteos): corpo todo 3×/semana com padrões de glúteo em vários vetores (ponte/thrust, agachar/afundar, flexão de joelho, abdução frontal e transversa) e o resto reduzido (BWANAT cap. 10).",
          "Variedade de faixas: alternar blocos de repetições altas, médias e baixas, isometrias, excêntricas e pliometria; trocar foco de padrão a cada mês (BWANAT cap. 10).",
        ],
      },
      {
        t: "Performance: saltos, pliometria e balísticos",
        itens: [
          "Colocar logo após o aquecimento, com sistema nervoso descansado (BWBLUE cap. 2).",
          "Interromper a série quando a altura/velocidade cai — daí em diante é resistência, não potência; costuma ocorrer entre 4 e 12 repetições (BWBLUE cap. 2).",
          "Intervalo de 2–5 min entre séries para manter a qualidade; métodos avançados usam 45–60 s (BWBLUE cap. 2).",
          "Volume em contatos de pé por sessão: iniciante 80–100, intermediário/avançado 100–140 (BWBLUE cap. 2); NSCA: 80–100 (iniciante, baixa intensidade), 100–120 (intermediário), 120–200 (avançado) (NSCA cap. 19, tab. 19.6).",
          "Exemplos: agachamento com salto, salto em distância, afundo com salto, skater, saltos laterais, polichinelo, burpee (BWBLUE caps. 5–6; NEWANAT).",
        ],
        figs: ["BWBLUE p. 218", "NEWANAT p. 289"],
      },
      {
        t: "Resistência e condicionamento",
        itens: [
          "HIIT: estímulos de 10 s a 3 min com recuperação igual ou maior; intensidade 7–9 numa escala de 1–10, maior quanto mais curto o estímulo (BWBLUE cap. 2).",
          "Razões trabalho:pausa: Tabata 20 s/10 s × 8; em blocos de 60 s — 10/50, 15/45, 20/40, 30/30 (BWBLUE cap. 2). Na sessão semanal de resistência do programa: 30 s/2 min (1:4), 30 s/90 s e 60 s/3 min (1:3) etc.; duração até 20 min (iniciante), 20–30 (intermediário), ≥30 (avançado) (BWBLUE cap. 10).",
          "Mais de 3 sessões de HIIT/semana é difícil de sustentar (BWBLUE cap. 2).",
          "EMOM (repetições no início de cada minuto, descansa o restante) e AMRAP (máximo de rodadas num tempo) (BWBLUE cap. 2).",
          "Contínuo: 20–60 min a 50–70% da FCmáx; com peso corporal, circuitos de ≥5 exercícios em 30/30 s ou 20/40 s (BWBLUE cap. 2).",
          "Kolowich cita revisão segundo a qual benefícios de HIIT e contínuo são semelhantes — escolher por tempo e preferência (BWBLUE cap. 2).",
        ],
      },
      {
        t: "Emagrecimento",
        itens: [
          "O treino que constrói músculo mantém músculo: manter o treino de força e criar déficit calórico — a variável mais importante (BWANAT cap. 10).",
          "Contreras sugere 3–5 sessões de força/semana, proteína de 0,7–1 g por libra de peso (≈1,5–2,2 g/kg/dia) e acrescentar cardio ou meta de passos (ex.: 10.000/dia, subindo para 15.000–20.000) (BWANAT cap. 10).",
          "Densidade (mais trabalho por minuto) ajuda o gasto, mas quem faz circuito sem ganhar força ganha menos músculo do que quem progride força (BWANAT cap. 10).",
          "Não existe redução localizada de gordura; abdome aparece com composição corporal (FUNC cap. 3).",
        ],
      },
      {
        t: "Aquecimento e volta à calma (modelo do livro)",
        itens: [
          "Aquecimento: 5–10 min de caminhada ou trote + 12 repetições de 5 exercícios dinâmicos (círculos de braço, balanço cruzado de braços, rotação de tronco, balanço de perna) (BWBLUE caps. 8–10).",
          "Volta à calma: 5–10 min de caminhada + alongamentos estáticos de 15–60 s para peitoral, tríceps, ombro, quadríceps, posteriores e panturrilha (BWBLUE caps. 8–10).",
          "Estrutura geral de sessão de Vella: aquecimento RAMP 6–8 min → habilidade/técnica 10–15 min → bloco principal 8–30 min → volta à calma 5–10 min (NEWANAT).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Volume de saltos",
        texto: "Os contatos de pé por sessão sugeridos por Kolowich (80–100 iniciante; 100–140 intermediário/avançado) ficam dentro da tabela da NSCA (80–100 / 100–120 / 120–200).",
        fontes: ["BWBLUE", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Divisão preferida",
        texto: "Contreras recomenda corpo todo para quem treina só com peso corporal e desaconselha divisão por grupo; Kolowich trabalha três sessões de força de corpo todo mas organiza a semana por qualidade física (força, potência, HIIT, mobilidade). As duas são compatíveis; a divisão por grupo é a menos indicada nas duas leituras.",
        fontes: ["BWANAT", "BWBLUE"],
      },
    ],
    orientacoes: {
      progressao: [
        "Trocar o método de intensificação semanalmente (circuito → bi-set → tri-set → gigante) mantendo os padrões (BWBLUE).",
        "Subir de 1 para 2 e ≥3 rodadas conforme o nível (BWBLUE cap. 8).",
        "Alterar exercícios a cada mês mantendo o equilíbrio de padrões (BWANAT cap. 10).",
      ],
      seguranca: [
        "Saltos só com aterrissagem controlada; reduzir contatos se houver dor patelar ou no tendão calcâneo.",
        "HIIT: escolher modalidade compatível com joelhos e condicionamento; não usar corrida de tiro em quem não corre (BWBLUE cap. 2).",
        "Encurtar intervalos aumenta fadiga e risco de perder técnica em exercícios de risco (BWBLUE cap. 3).",
      ],
      pode: [
        "Usar o modelo corpo todo 3×/semana como padrão para iniciantes e intermediários.",
        "Inserir 1 sessão de HIIT e 1 de mobilidade na semana.",
      ],
      naoPode: [
        "Somar exercícios indefinidamente: ao acrescentar algo, retirar algo (BWANAT cap. 10).",
        "Fazer pliometria no fim da sessão, em fadiga.",
      ],
    },
    fontes: [
      { f: "BWBLUE", ref: "caps. 2–3 (pp. PDF 40–75) e caps. 8–11 (pp. PDF 305–380)" },
      { f: "BWANAT", ref: "cap. 10 — tab. 10.1–10.5 e emagrecimento (pp. PDF 251–260)" },
      { f: "NSCA", ref: "cap. 19 — tab. 19.6, volume pliométrico (p. 1279)" },
      { f: "NEWANAT", ref: "Basic Workout Structure (p. PDF 74); 4-Point Burpee" },
      { f: "FUNC", ref: "cap. 3 — mitos (redução localizada)" },
    ],
  },

  // ───────────────────────────── EM CASA ─────────────────────────────
  {
    id: "m-casa",
    titulo: "Treino em casa: halteres, elásticos e peso corporal",
    genero: "todos",
    tipo: "casa",
    grupo: "Em casa",
    resumo:
      "Com barra de porta (ou mesa firme), um par de halteres ou kettlebell e elásticos de tensões diferentes cobre-se todos os padrões. O elástico gera tensão crescente com o estiramento (lei de Hooke) e varia entre lotes; a carga média deve ser estimada. A segurança doméstica (móveis, portas, piso) é parte da prescrição.",
    tags: ["treino em casa", "home gym", "halteres", "kettlebell", "elásticos", "faixa elástica", "lei de Hooke", "banco inclinado", "suspensão", "barra de porta", "segurança", "circuito"],
    secoes: [
      {
        t: "Equipamento mínimo e o que cada item resolve",
        tabela: {
          cab: ["Item", "Resolve", "Observação"],
          linhas: [
            ["Colchonete / piso macio", "Core, pontes, segurança em quedas", "Superfície macia para exercícios com risco de escorregar (BWANAT cap. 1)"],
            ["Barra de batente ou estação de remada", "Puxar vertical e horizontal — o ponto fraco do peso corporal", "Preferível a porta, mesa ou viga (BWANAT cap. 1)"],
            ["Suspensão (fitas tipo TRX)", "Remadas, flexões e afundos ajustáveis pelo ângulo", "Portátil, barata, escalável; carga limitada ao peso corporal, salvo colete (NSCA cap. 17)"],
            ["Halteres ou kettlebell", "Agachamento goblet, remada unilateral, desenvolvimento, terra", "Progressões unilaterais (FUNC tab. 4.1–4.5)"],
            ["Elásticos de várias espessuras", "Puxadas, assistência na barra, resistência variável", "Tensão aumenta com o estiramento (NSCA cap. 17)"],
            ["Degrau / banco / sofá firme", "Step-up, búlgaro, elevação pélvica, mergulho", "Encostar na parede antes de usar (BWANAT cap. 1)"],
            ["Deslizadores (pratos de papel, toalha)", "Flexora deslizante, rollout, body saw", "Exigem piso liso (BWANAT caps. 5 e 7)"],
          ],
        },
      },
      {
        t: "Elásticos: como estimar e trocar a resistência",
        itens: [
          "Tensão = rigidez × deformação (lei de Hooke): quanto mais o elástico é esticado, maior a tensão; na prática há regiões lineares e curvilíneas (NSCA cap. 17).",
          "A tensão depende do material, da largura/espessura e do comprimento estirado; cores/larguras maiores = mais rígidos (NSCA cap. 17, tab. 17.2).",
          "Exemplo da tabela da NSCA (110 → 150 cm de comprimento): faixa amarela de 14 mm ~2,6 → 11,5 kg; vermelha 22 mm ~4,6 → 19,2 kg; azul 32 mm ~8,5 → 27,3 kg; preta 67 mm ~15,4 → 57,2 kg. Valores de um fabricante — não generalizar para outras marcas (NSCA cap. 17).",
          "Elásticos 'iguais' diferem 3,2–5,2% nas dimensões, o que pode dar 8–19% de diferença na tensão média — calibrar cada um (NSCA cap. 17).",
          "Carga média = (tensão no ponto mais curto + tensão no ponto mais longo) / 2. Associado a halter/barra, subtrai-se essa média da carga livre para manter a intensidade (NSCA cap. 17).",
          "Trocar a resistência em casa: (1) passar para elástico mais rígido; (2) aumentar o pré-estiramento (afastar-se da ancoragem); (3) dobrar o elástico ou usar dois em paralelo; (4) somar halter; (5) mudar alavanca/cadência.",
          "Evidência: uso de elásticos associados a cargas livres tem efeitos agudos favoráveis em potência em alguns estudos, mas há resultados contrários e poucos estudos longitudinais (NSCA cap. 17).",
        ],
      },
      {
        t: "Banco inclinado de peso corporal (home gym tipo carrinho deslizante)",
        itens: [
          "O usuário desliza sobre uma prancha inclinada; a resistência é uma fração do peso corporal que cresce com o nível de inclinação, somada a bandas elásticas e anilhas opcionais (HOME100).",
          "Fração média medida pelo fabricante (média de força estática, em movimento e de pico): de ~42% do peso corporal no nível 2 a ~73% no nível 11; sentado com polias, de ~4% a ~47% (sem polias, ~10% a ~72%). Varia com a velocidade de execução (HOME100).",
          "Nível 1 reservado a Pilates e iniciantes (HOME100).",
          "Posicionamento: ombros sobre o topo do estofado quando deitado; quadril próximo ao topo quando sentado e próximo ao apoio de pés nos exercícios de perna (HOME100).",
          "Cobre leg press/agachamento, flexora, adução/abdução, supino, puxada, remada, desenvolvimento, roscas, tríceps, abdominais e sequência de Pilates (HOME100).",
        ],
        figs: ["HOME100 p. 13", "HOME100 p. 47", "HOME100 p. 62", "HOME100 p. 69"],
      },
      {
        t: "Parâmetros gerais para casa",
        itens: [
          "Recomendação do manual: 2–3 séries de 8–20 repetições por grupo muscular principal, ~20 min/dia, 3 dias/semana; iniciantes começam com 1 exercício por grupo (HOME100).",
          "Faixas do manual: 8–10 repetições para massa, 11–13 condicionamento geral, 14–20 resistência (HOME100) — ver divergência com a NSCA.",
          "NSCA como referência: força ≤6 repetições (≥85% 1RM, 2–5 min); hipertrofia 8–12 (67–80% 1RM; 2–3 min multiarticular, 60–90 s monoarticular); resistência ≥12 (≤67% 1RM, ≤30 s) (NSCA cap. 18, tab. 18.11 e 18.15).",
          "Progressão com halteres fixos: quando as últimas repetições ficam fáceis, subir 5–10 lb (≈2–5 kg) (FUNC cap. 10); sem halteres mais pesados, progredir para unilateral, cadência e pausas.",
          "Regra 2-por-2: se fizer ≥2 repetições além do alvo na última série em duas sessões seguidas, aumentar a carga (NSCA cap. 18).",
        ],
      },
      {
        t: "Exemplo de semana (3 dias, corpo todo)",
        tabela: {
          cab: ["Bloco", "Dia A", "Dia B", "Dia C"],
          linhas: [
            ["A1 joelho dominante", "Agachamento goblet (halter)", "Búlgaro (peso corporal ou halteres)", "Step-up no degrau"],
            ["A2 puxar", "Remada invertida na mesa / suspensão", "Barra de porta (ou puxada com elástico)", "Remada unilateral com halter"],
            ["B1 quadril dominante", "Elevação pélvica no sofá", "Terra romeno com halteres", "Flexora deslizante"],
            ["B2 empurrar", "Flexão de braço (variação do nível)", "Desenvolvimento ajoelhado unilateral (halter)", "Flexão com pés elevados ou mergulho no banco"],
            ["C core", "Prancha frontal", "Press antirrotação com elástico", "Prancha lateral"],
            ["Rodadas / intervalo", "2–3 séries; RIR 1–3; ~2 min nos pares principais", "idem", "idem"],
          ],
        },
        texto:
          "Montagem segundo a lógica de corpo todo de Contreras (pares joelho/puxar e quadril/empurrar, 2–3 séries) e a seleção por padrões de VanKouwenberg; os exercícios específicos são exemplos (BWANAT cap. 10; FUNC caps. 4 e 10). Acrescentar, se desejado, 1 sessão curta de HIIT e 1 de mobilidade (BWBLUE).",
      },
      {
        t: "Segurança doméstica",
        itens: [
          "Toda mobília usada deve ser segura, estável e resistente; encostar na parede ou apoiar sobre tapete; calçar a porta aberta com livro (BWANAT cap. 1).",
          "Testar a montagem com 1–2 repetições; se parecer instável, trocar de exercício (BWANAT cap. 1).",
          "Barra em porta: só porta maciça com dobradiças fortes; evitar portas ocas internas (BWANAT cap. 6).",
          "Elástico: inspecionar fissuras e ancoragem; ponto de fixação fora da linha do rosto; lembrar que a tensão máxima ocorre no fim da amplitude (NSCA cap. 17).",
          "Aquecer e alongar antes e depois; respeitar a recuperação entre sessões (HOME100).",
        ],
        figs: ["HOME100 p. 33"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Faixas de repetição",
        texto: "O manual do aparelho doméstico atribui 8–10 repetições à massa muscular e 14–20 à resistência; a NSCA usa 8–12 (ou 6–12 em intermediários) para hipertrofia e ≥12 para resistência, com evidência de que várias faixas produzem hipertrofia quando próximas da falha. Preferir a NSCA.",
        fontes: ["HOME100", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Elásticos e suspensão como carga",
        texto: "NSCA e Kolowich concordam que a suspensão permite escalar a carga pelo ângulo do corpo, mas a NSCA ressalta o teto (peso corporal) e a imprecisão dos elásticos, que precisam de estimativa de tensão.",
        fontes: ["NSCA", "BWBLUE"],
      },
    ],
    orientacoes: {
      progressao: [
        "Peso corporal → elástico leve → halter, por padrão de movimento.",
        "Com equipamento limitado: unilateral, cadência 3 s excêntrica, pausas e rest-pause antes de comprar carga.",
        "Halteres: +2–5 kg quando as últimas repetições ficarem fáceis (FUNC cap. 10); regra 2-por-2 (NSCA).",
      ],
      seguranca: [
        "Mobília estável e testada; piso antiderrapante (BWANAT cap. 1).",
        "Elásticos íntegros; nunca soltar o elástico estirado.",
        "Barra de porta só em porta maciça (BWANAT cap. 6).",
      ],
      pode: [
        "Treinar 3×/semana, 20–40 min, com resultados consistentes em iniciantes (HOME100; BWANAT).",
        "Usar elástico para assistir a barra fixa ou o pistol.",
      ],
      naoPode: [
        "Confiar na cor do elástico como medida de carga entre marcas diferentes.",
        "Ancorar elástico em maçaneta ou móvel leve.",
      ],
    },
    fontes: [
      { f: "HOME100", ref: "Introduction, Exercise Tips, Resistance Calculation, Power Bands, Body Positioning (pp. PDF 5–16, 24–35)" },
      { f: "HOME100", ref: "Exercícios 13–74 (pp. PDF 47–107)" },
      { f: "NSCA", ref: "cap. 17 — Resistance Band Exercises, tab. 17.2 (pp. 1107–1111); suspensão (p. 1094)" },
      { f: "NSCA", ref: "cap. 18 — tab. 18.11, 18.13, 18.15; regra 2-por-2 (pp. 1237–1254)" },
      { f: "BWANAT", ref: "cap. 1 — Safety First; cap. 6 — barra na porta; cap. 10" },
      { f: "BWBLUE", ref: "cap. 3 — equipamentos (pp. PDF 72–75)" },
      { f: "FUNC", ref: "tab. 4.1–4.5; cap. 10 (progressão de carga)" },
    ],
  },

  // ───────────────────────────── FUNCIONAL ─────────────────────────────
  {
    id: "m-funcional",
    titulo: "Treino funcional: padrões de movimento",
    genero: "todos",
    tipo: "funcional",
    grupo: "Funcional",
    resumo:
      "Funcional = exercícios multiarticulares em padrões realistas (agachar, avançar, dobradiça de quadril, empurrar e puxar horizontal/vertical, rotação e estabilidade do core: anti-extensão, anti-flexão/carregar, anti-rotação e anti-flexão lateral), nos três planos, com unilaterais e pesos livres. Não é sinônimo de instabilidade. Cada sessão inclui um exercício por padrão, com progressões e regressões ordenadas.",
    tags: ["treino funcional", "padrões de movimento", "agachar", "afundo", "dobradiça de quadril", "empurrar", "puxar", "rotação", "anti-rotação", "anti-extensão", "carregamento", "farmer walk", "planos de movimento", "unilateral", "bilateral", "articulação por articulação", "Boyle", "Gray Cook"],
    secoes: [
      {
        t: "O que torna um treino funcional",
        itens: [
          "Vários grupos musculares ao mesmo tempo, em padrões realistas; todos os planos (sagital, frontal, transverso); demanda de coordenação, estabilidade e excêntrica; unilaterais; pesos livres e implementos; saltos com ênfase na aterrissagem (FUNC cap. 2).",
          "Não é colocar bola suíça ou BOSU em tudo: o próprio movimento do campo migrou da prancha de equilíbrio para o búlgaro como símbolo (FUNC cap. 2).",
          "Racional: tarefas diárias (levantar um objeto do chão) se parecem com o levantamento terra/dobradiça, não com a soma de flexora, extensora, abdominal e lombar em máquinas (FUNC cap. 2).",
          "Frequência recomendada: 2–4 dias/semana, qualquer idade e objetivo (FUNC cap. 2).",
          "Isoladores podem existir (hipertrofia dirigida, reabilitação), mas são o complemento — os padrões são a base (FUNC cap. 3).",
        ],
      },
      {
        t: "Padrões de movimento e exemplos",
        tabela: {
          cab: ["Padrão", "Básico", "Intermediário", "Complexo"],
          linhas: [
            ["Agachar / joelho dominante", "Agachamento livre, goblet", "Agachamento dividido, frontal", "Búlgaro → agachamento unilateral (FUNC tab. 4.1)"],
            ["Avanço (lateralizações)", "Step-up, afundo reverso", "Afundo à frente, agachamento lateral", "Afundo lateral → afundo transverso (FUNC tab. 4.1)"],
            ["Dobradiça de quadril", "Dobradiça com bastão, terra com kettlebell", "Terra com barra hexagonal, romeno com carga", "Romeno unilateral; flexora deslizante unilateral (FUNC tab. 4.2)"],
            ["Empurrar horizontal", "Flexão (mãos elevadas → solo)", "Supino com barra/halteres", "Supino unilateral com halter (FUNC tab. 4.3)"],
            ["Empurrar vertical", "Desenvolvimento ajoelhado unilateral", "Desenvolvimento em pé alternado", "Push press unilateral (FUNC tab. 4.4)"],
            ["Puxar horizontal", "Remada invertida (TRX/barra)", "Remada unilateral com halter em pé / kickstand", "Remada unilateral no TRX; em bird dog (FUNC tab. 4.5)"],
            ["Puxar vertical", "Puxada ajoelhada (cabo/elástico)", "Barra supinada; pegada neutra", "Barra pronada (FUNC tab. 4.6)"],
            ["Anti-extensão", "Prancha", "Rollout na bola / roda", "Body saw (FUNC tab. 4.8)"],
            ["Anti-flexão / carregar", "Farmer walk", "Goblet carry; kettlebell em rack", "Kettlebell acima da cabeça (FUNC tab. 4.9)"],
            ["Anti-rotação", "Bird dog; prancha com alcance alternado", "Press antirrotação (isometria → press)", "Chop/lift diagonal; bear crawl lateral (FUNC tab. 4.10)"],
            ["Anti-flexão lateral", "Prancha lateral", "Prancha lateral escalonada / perna elevada", "Suitcase carry (FUNC tab. 4.11)"],
            ["Potência", "Salto na caixa, arremesso de medicine ball", "Salto horizontal, salto dividido", "Hang power clean (FUNC tab. 4.7)"],
          ],
        },
      },
      {
        t: "Planos de movimento",
        itens: [
          "Sagital (frente-trás, cima-baixo), frontal (lateral) e transverso (rotação); a maioria dos exercícios é sagital, mas frontal e transverso devem aparecer regularmente (FUNC cap. 3).",
          "Exemplos por plano: afundo à frente / lateral / transverso; abdominal com perna estendida / windmill com kettlebell / arremesso rotacional; salto na caixa / lateral / rotacional; prancha / prancha lateral / isometria antirrotação (FUNC tab. 3.1).",
          "Transferência: frontal → deslocamentos laterais; sagital → frente-trás; transverso → rotação (BWANAT cap. 5).",
          "Empurrar e puxar do membro superior são quase todos sagitais (FUNC tab. 3.1).",
        ],
      },
      {
        t: "Unilateral × bilateral",
        itens: [
          "A favor do unilateral: mais próximo da vida e do esporte (apoio em uma perna), exige coordenação, propriocepção e estabilidade, permite intensidade alta com carga menor — menos estresse lombar (FUNC cap. 3).",
          "A favor do bilateral: base de força e robustez, cargas totais maiores, permite intensidades máximas, com transferência para o desempenho unilateral (FUNC cap. 3).",
          "A controvérsia ganhou força quando Mike Boyle retirou o agachamento bilateral pesado de atletas avançados (2009); o autor recomenda expor alunos aos dois (FUNC cap. 3).",
          "No búlgaro, adutores e abdutores trabalham juntos para estabilizar o fêmur — qualidade que o bilateral não treina igual (BWANAT cap. 10).",
          "A NSCA trata o treino unilateral como modalidade alternativa no cap. 17; no restante, privilegia exercícios livres em base estável para força e potência (NSCA cap. 17).",
        ],
        figs: ["NEWANAT p. 254", "BWANAT p. 157"],
      },
      {
        t: "Abordagem articulação por articulação",
        itens: [
          "Articulações alternam função predominante de mobilidade e estabilidade ao subir a cadeia: pé (estável) → tornozelo (móvel) → joelho (estável) → quadril (móvel) → lombar (estável) → torácica (móvel) → escápula (estável) → glenoumeral (móvel) → cervical baixa (estável) → cervical alta (móvel) (FUNC cap. 3, fig. 3.1, a partir de Boyle e Gray Cook).",
          "Dor numa articulação costuma refletir disfunção acima ou abaixo (ex.: joelho doloroso por falta de mobilidade de tornozelo ou quadril) (FUNC cap. 3).",
          "Mobilidade: alongamento/mobilização por articulação + multiarticulares em amplitude total. Estabilidade: força em padrões multiarticulares, unilaterais e pesos livres, desaceleração e aterrissagem; não forçar articulações estáveis a ganhar mobilidade (ex.: rotação lombar forçada) (FUNC cap. 3).",
          "'Não adicione força à disfunção' (Gray Cook, citado em FUNC cap. 3).",
        ],
      },
      {
        t: "Montagem da sessão e progressão",
        itens: [
          "Escolher 1 exercício por categoria: potência, joelho dominante, dobradiça, empurrar, puxar e core (FUNC cap. 10).",
          "Potência no início, com sistema nervoso descansado, em séries de 3–5 repetições qualquer que seja o objetivo (FUNC cap. 10).",
          "Volume: 3–5 séries de 3–15 repetições conforme o objetivo — força 1–5, hipertrofia 8–12, resistência ≥15 (FUNC cap. 10).",
          "Intensidade simples: a última repetição deve ser perfeita, mas difícil; se sobrariam 5 boas repetições, está leve (FUNC cap. 10).",
          "Manter os exercícios ≥3 semanas antes de trocar; progredir a complexidade a cada 3–4 semanas (FUNC cap. 10).",
          "Periodização linear para períodos >8 semanas: hipertrofia 2–3 × 8–12 → força 3–4 × 5–6 → força máxima/potência 3–5 × 3–4; semana 4 de cada fase com menos repetições (descarga) (FUNC cap. 11).",
          "Complexos (2–4 exercícios em sequência curta) economizam tempo — ex.: salto na caixa, agachamento frontal e prancha, 3 rodadas com 2 min de pausa (FUNC cap. 10).",
          "Postura: razão puxar:empurrar de 1:1 até 2:1 e carregamentos frequentes (FUNC cap. 2).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Instabilidade não é funcionalidade",
        texto: "VanKouwenberg critica o excesso de bola/BOSU dos anos 2000; a NSCA mostra que exercícios livres em base estável já oferecem instabilidade suficiente, e que superfícies instáveis reduzem força e potência — úteis sobretudo em reabilitação e como etapa inicial.",
        fontes: ["FUNC", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Agachamento bilateral",
        texto: "A corrente de Boyle (citada por VanKouwenberg) retira o agachamento bilateral pesado de atletas avançados e privilegia unilaterais; Contreras e a NSCA mantêm o bilateral como base de força, com o unilateral como complemento. VanKouwenberg recomenda ensinar ambos.",
        fontes: ["FUNC", "BWANAT", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Equilíbrio de padrões",
        texto: "FUNC, BWANAT e NEWANAT organizam o treino por padrões (agachar, dobradiça, empurrar, puxar, core em vários planos), não por músculo isolado.",
        fontes: ["FUNC", "BWANAT", "NEWANAT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Progressão (↑ complexidade), regressão (↓) e lateralização (mesma dificuldade, outro plano ou implemento) (FUNC cap. 4).",
        "Em grupo, começar pela variação que a maioria executa e individualizar regredindo ou lateralizando (FUNC cap. 4).",
        "Bilateral → escalonado → unilateral; sagital → frontal → transverso.",
      ],
      seguranca: [
        "Técnica antes de carga; última repetição perfeita (FUNC cap. 10).",
        "Ênfase em desaceleração e aterrissagem nos saltos (FUNC cap. 3).",
        "Não forçar rotação lombar em alongamentos (FUNC cap. 3).",
      ],
      pode: [
        "Aplicar em qualquer idade, 2–4×/semana (FUNC cap. 2).",
        "Usar isoladores como complemento para hipertrofia ou reabilitação.",
      ],
      naoPode: [
        "Rotular como 'funcional' qualquer exercício feito sobre superfície instável.",
        "Treinar só no plano sagital.",
      ],
    },
    fontes: [
      { f: "FUNC", ref: "cap. 2 — Why Functional Strength Training? (pp. PDF 31–41)" },
      { f: "FUNC", ref: "cap. 3 — joint-by-joint, padrões, planos, unilateral × bilateral (pp. PDF 43–51)" },
      { f: "FUNC", ref: "cap. 4 — tab. 4.1–4.11 (pp. PDF 55–59)" },
      { f: "FUNC", ref: "caps. 10–11 — Program Design (pp. PDF 119–131)" },
      { f: "BWANAT", ref: "cap. 5 (planos) e cap. 10 (equilíbrio estrutural)" },
      { f: "NSCA", ref: "cap. 17 — instabilidade e treino unilateral (pp. 1096–1101)" },
      { f: "NEWANAT", ref: "Scaling Guide (pp. PDF 73–80)" },
    ],
  },

  // ───────────────────────────── CORE ─────────────────────────────
  {
    id: "m-core-principios",
    titulo: "Core: anatomia, estabilização e força",
    genero: "todos",
    tipo: "core",
    grupo: "Core",
    resumo:
      "O core não tem definição única: do cilindro lombopélvico (transverso, multífido, diafragma, assoalho pélvico) aos músculos que ligam tronco, cinturas e quadris. Treina-se em duas frentes — estabilidade (resistir a extensão, flexão lateral e rotação) e força dinâmica (flexão, rotação) — nos três planos. Para dor lombar, o valor está em endurance, controle e progressão sem dor; para o desempenho, exercícios livres em pé ativam o core tanto ou mais que os isolados.",
    tags: ["core", "transverso do abdome", "multífido", "diafragma", "assoalho pélvico", "reto abdominal", "oblíquos", "eretores da espinha", "quadrado lombar", "estabilização", "anti-extensão", "anti-rotação", "anti-flexão lateral", "dor lombar", "coluna neutra", "bracing", "pressão intra-abdominal"],
    secoes: [
      {
        t: "Definição e anatomia",
        itens: [
          "Não há definição consensual; a NSCA adota o esqueleto axial e todos os tecidos moles com inserção proximal nele, incluindo cinturas pélvica e escapular (NSCA cap. 17).",
          "Core interno: multífido (posterior), transverso do abdome (anterior e lateral), diafragma (teto) e assoalho pélvico (base) — contraem-se antes e durante o movimento dos membros e geram pressão intra-abdominal (BWANAT cap. 5).",
          "Core externo: reto abdominal, oblíquos interno e externo, eretores da espinha, glúteo máximo, latíssimo do dorso, quadrado lombar e psoas — produzem e resistem ao movimento (BWANAT cap. 5).",
          "Transverso: a camada mais profunda, comprime as vísceras, funciona como 'cinta natural'; hoje se entende que trabalha coordenado com o core profundo e o diafragma, não isolado (CORE50; NEWANAT).",
          "Oblíquos na rotação: oblíquo externo de um lado + interno do lado oposto (NEWANAT).",
          "Fáscia toracolombar: transmite força entre metades superior e inferior; tensionada por latíssimo e glúteo, gera torque extensor que ajuda a impedir a flexão lombar (BWANAT cap. 6).",
        ],
        figs: ["BWANAT p. 77", "BWANAT p. 78", "NEWANAT p. 120"],
      },
      {
        t: "Funções: transferir força e controlar o movimento",
        itens: [
          "A força passa entre membros inferiores e superiores pelo core, que modula rigidez e tempo; core fraco 'vaza' energia (BWANAT cap. 5).",
          "Na corrida a lombar tende a estender e a pelve a antevertir; nas rotações (rebater, arremessar) quadris e torácica devem ser móveis para poupar a lombar (BWANAT cap. 5).",
          "A lombar precisa resistir à extensão nos esportes de colisão (BWANAT cap. 5).",
          "Postura: eretores fortes previnem cifose torácica; abdominais fortes previnem hiperlordose e anteversão excessiva (BWANAT cap. 5).",
          "Aumentar a estabilidade do core associa-se a melhor equilíbrio, velocidade de arremesso/golpe e salto (NSCA cap. 17).",
        ],
      },
      {
        t: "Estabilização × força: as quatro direções",
        tabela: {
          cab: ["Função", "O que resiste/produz", "Exemplos"],
          linhas: [
            ["Anti-extensão", "Resiste à extensão lombar e à anteversão", "Prancha, RKC, rollout, body saw, dead bug (FUNC tab. 4.8; BWANAT cap. 5)"],
            ["Anti-flexão lateral", "Resiste à inclinação lateral", "Prancha lateral, suitcase carry (FUNC tab. 4.11)"],
            ["Anti-rotação", "Resiste à rotação do tronco", "Bird dog, prancha com alcance, press antirrotação, chop/lift (FUNC tab. 4.10)"],
            ["Anti-flexão / carregar", "Mantém o tronco ereto sob carga", "Farmer walk, goblet carry, carregamento acima da cabeça (FUNC tab. 4.9)"],
            ["Força dinâmica — flexão", "Flexão do tronco/pelve", "Abdominal (crunch), reverso, elevação de pernas na barra (BWANAT cap. 5)"],
            ["Força dinâmica — rotação e lateral", "Rotação e flexão lateral", "Bicicleta, windshield wiper, abdominal lateral (BWANAT caps. 5 e 10)"],
          ],
        },
        texto:
          "Exercícios dinâmicos isolam músculos e ensinam a produzir e reduzir força; os de estabilidade ensinam a resistir ao movimento e acionam a unidade interna — ambos são necessários (BWANAT cap. 5). Contreras pede equilíbrio entre core linear, lateral e rotacional (BWANAT cap. 10).",
      },
      {
        t: "Coluna neutra, bracing e respiração",
        itens: [
          "Encontrar a coluna neutra deitado, sentado e em pé (arquear e retificar até achar o meio confortável) e mantê-la enquanto os membros se movem (CORE50).",
          "Estágios da estabilização: 1) aprender a contrair os músculos profundos; 2) endurance desses músculos; 3) desafiar com movimentos dos braços; 4) seguir desafiando — de posições apoiadas (supino, prono, quatro apoios, em pé) ao movimento dinâmico (CORE50).",
          "Contração isométrica do transverso: puxar o umbigo em direção à coluna sem mover a coluna, respirando livremente (NEWANAT).",
          "Respiração: expirar na fase concêntrica e inspirar na excêntrica; com cargas ≥80% da contração voluntária máxima ou até a falha, a manobra de Valsalva pode ser inevitável e aumenta a estabilidade da coluna (NSCA cap. 17).",
          "Em isometrias, não prender a respiração; quem tem doença cardiovascular deve evitar exercícios estáticos (CORE50).",
          "Técnica: torácica e quadris móveis, lombar com pouco movimento — no abdominal, a maior parte do movimento vem da torácica (BWANAT cap. 5).",
        ],
      },
      {
        t: "Core e dor lombar",
        itens: [
          "O treino de core nasceu da reabilitação lombar ('estabilização lombar dinâmica'), com bons resultados em doença discal, facetária e desequilíbrios musculares (CORE50).",
          "Desequilíbrio muscular, mecânica ruim e idade são fatores associados à dor lombar; certos tipos de dor podem ser prevenidos ou revertidos com fortalecimento do core (CORE50).",
          "Dor lombar persistente e intensa deve ser avaliada por médico — pode ser referida de órgão (CORE50).",
          "Prancha e semelhantes trabalham a endurance estabilizadora e podem reduzir a dor lombar ligada à má estabilidade do tronco (NEWANAT).",
          "Exercícios de core isolados beneficiam destreinados e pessoas em recuperação de lesão; superfícies instáveis reduziram dor lombar em reabilitação (NSCA cap. 17).",
          "Equilíbrio de forças lombopélvico: eretores + flexores do quadril antevertem; glúteos + abdominais retrovertem. Glúteo fraco favorece anteversão e hiperlordose (BWANAT cap. 8).",
          "Prioridade: endurance > força máxima do core; regra das 2 horas — se a dor piora por mais de 2 h após o treino, reduzir (CORE50).",
        ],
      },
      {
        t: "Erros comuns",
        itens: [
          "Reduzir o core a abdominais e extensões lombares, sem músculos profundos, laterais e controle postural (CORE50).",
          "Prancha com quadril caído ou em 'V' invertido, cabeça estendida, glúteos relaxados (BWANAT cap. 5).",
          "Abdominal com flexão lombar excessiva e 100 repetições rápidas em vez de controle e excêntrica (BWANAT cap. 5).",
          "Acreditar que abdominais reduzem gordura local (FUNC cap. 3).",
          "Subir para bola/rolo antes de ter equilíbrio — não é necessário para um bom core (CORE50; NSCA cap. 17).",
          "Treinar core com distração (música, conversa) na fase de aprendizagem motora (CORE50).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Valor do treino de core isolado",
        texto: "Knopf (50+) coloca o core isolado como pilar diário de saúde lombar e postura. A NSCA reconhece benefício em destreinados e na reabilitação, mas afirma que há forte evidência de que exercícios livres em pé (agachamento, terra, push press) transferem mais para o desempenho e ativam o core de forma semelhante ou maior que os exercícios isolados.",
        fontes: ["CORE50", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Instabilidade",
        texto: "CORE50 (não é necessária; só com equilíbrio adequado), FUNC e NSCA (força reduzida, útil na reabilitação) concordam em não usar superfícies instáveis como base do treino de core em pessoas saudáveis.",
        fontes: ["CORE50", "FUNC", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Força × endurance",
        texto: "Knopf prioriza endurance do core e não 'músculos fortes demais'; Contreras inclui exercícios de força dinâmica avançados (dragon flag, elevação de pernas, windshield wiper) para atletas. A diferença reflete o público (50+ e coluna × atletas).",
        fontes: ["CORE50", "BWANAT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Ativação profunda → endurance → movimentos de membros com tronco estável → cargas, alavancas e planos maiores (CORE50).",
        "Apoiado (supino/prono) → quatro apoios → prancha → em pé com carga (CORE50; FUNC).",
      ],
      seguranca: [
        "Dor lombar persistente, déficit neurológico ou dor noturna: avaliação médica antes de treinar (CORE50).",
        "Hipertensão: evitar isometrias prolongadas e não prender a respiração (CORE50).",
        "Regra das 2 horas: dor maior que antes, 2 h depois, = volume excessivo (CORE50).",
      ],
      pode: [
        "Treinar core diariamente em volume baixo, alternando parede anterior e posterior (CORE50).",
        "Usar o core isolado na reabilitação e em destreinados (NSCA cap. 17).",
      ],
      naoPode: [
        "Forçar rotação ou flexão lombar repetida em quem tem dor que piora com esses movimentos.",
        "Basear o treino de atletas apenas em exercícios de core isolados (NSCA cap. 17).",
      ],
    },
    fontes: [
      { f: "BWANAT", ref: "cap. 5 — Core (pp. PDF 76–79); cap. 6 (fáscia toracolombar); cap. 8 (glúteos e pelve); cap. 10" },
      { f: "CORE50", ref: "Part 1 — Overview (pp. PDF 11–40)" },
      { f: "NSCA", ref: "cap. 17 — Core Stability and Balance Training Methods (pp. 1096–1101); General Guidelines (pp. 1090–1093)" },
      { f: "NEWANAT", ref: "Abdominals, Stabilization, and Balance (pp. PDF 120–144)" },
      { f: "FUNC", ref: "cap. 3 e tab. 4.8–4.11" },
    ],
  },

  {
    id: "m-core-exercicios",
    titulo: "Exercícios e programas de core por nível",
    genero: "todos",
    tipo: "core",
    grupo: "Core",
    resumo:
      "Biblioteca prática — prancha e variações, prancha lateral, dead bug, bird dog, press antirrotação, rollout, abdominais e elevação de pernas — com doses e progressões. Programas: sequência de estabilização abdominal em 5 níveis (Vella/Sahrmann), programas de 4 níveis para 50+ (Knopf: 5–6 exercícios, 10 repetições ou 30 s) e inserção do core nas sessões de força (Contreras).",
    tags: ["prancha", "prancha RKC", "prancha lateral", "dead bug", "bird dog", "Pallof", "press antirrotação", "rollout", "body saw", "hollow body", "abdominal", "abdominal reverso", "elevação de pernas", "superman", "ponte", "diástase", "50+"],
    secoes: [
      {
        t: "Prancha e variações (anti-extensão)",
        itens: [
          "Prancha frontal: apoio em antebraços e pés, cotovelos sob os ombros, corpo em linha, olhar para o chão, quadríceps e glúteos contraídos (retroversão) — sem quadril caído nem em 'V' (BWANAT cap. 5).",
          "Dose: 30 s a 3 min conforme o nível (BWANAT cap. 5); Vella começa com 10 s e progride a 60 s (NEWANAT).",
          "Progressões: pés elevados; prancha com retroversão e alavanca longa (cotovelos à frente); prancha RKC — glúteos máximos, retroversão e 'puxar' cotovelos e pés um para o outro (BWANAT cap. 5).",
          "Dinâmicas: body saw com deslizadores; rollout ajoelhado → rollout em pé (um dos mais difíceis) (BWANAT cap. 5; FUNC tab. 4.8).",
          "Hollow body: isometria em flexão lombar e retroversão por 30 s, ajustando a altura de braços e pernas (BWANAT cap. 5).",
          "Na NSCA, sustentar a prancha o maior tempo possível é usado como teste de endurance do core (NSCA, tabela de testes, p. 747).",
        ],
        figs: ["BWANAT p. 93", "BWANAT p. 95", "BWBLUE p. 278", "NEWANAT p. 141"],
      },
      {
        t: "Prancha lateral e carregamentos (anti-flexão lateral)",
        itens: [
          "Prancha lateral: antebraço e um pé, pernas sobrepostas, corpo em linha, glúteos contraídos; 15–60 s conforme a força (BWANAT cap. 5). Vella: 5 s progredindo a 30 s; versão mais fácil com joelhos fletidos (NEWANAT).",
          "Músculos: oblíquos, glúteo médio e quadrado lombar (BWANAT cap. 5).",
          "Erros: inclinar para frente/trás, torcer o tronco, flexionar o quadril (BWANAT cap. 5).",
          "Progressão: joelhos → pés → escalonada → perna de cima elevada → suitcase carry (FUNC tab. 4.11).",
          "Carregamento unilateral (suitcase, acima da cabeça) pode estabilizar lateralmente a coluna melhor que inclinações laterais com halter ou prancha lateral; manter coluna neutra e vertical durante a marcha (NSCA cap. 17).",
        ],
        figs: ["BWANAT p. 96", "BWBLUE p. 290", "NEWANAT p. 143", "CORE50 p. 103"],
      },
      {
        t: "Dead bug, bird dog e anti-rotação",
        itens: [
          "Dead bug: decúbito dorsal, quadris e joelhos a 90°, abdome levemente contraído; estender braço e perna opostos sem deixar a lombar estender nem o tronco rodar; a amplitude ajusta a dificuldade (BWANAT cap. 5).",
          "Sequência equivalente para iniciantes: deslizamento de perna, elevação de joelho, toque de calcanhar e extensão de perna mantendo a coluna neutra (NEWANAT; CORE50).",
          "Bird dog: quatro apoios, coluna neutra, estender braço e perna opostos sem rodar a pelve; segurar 1–3 s; progride com banco (base estreita) ou remada unilateral com halter (CORE50; BWBLUE cap. 7; FUNC tab. 4.5).",
          "Press antirrotação (Pallof) com elástico ou cabo: isometria → press; progressão de posição ajoelhado → semiajoelhado → semiajoelhado em linha → em pé → base escalonada (FUNC tab. 4.10).",
          "Chop e lift diagonais e bear crawl lateral são as variações complexas de anti-rotação (FUNC tab. 4.10).",
        ],
        figs: ["BWANAT p. 85", "BWANAT p. 217", "BWBLUE p. 274", "CORE50 p. 110"],
      },
      {
        t: "Abdominais e flexores (força dinâmica)",
        itens: [
          "Abdominal (crunch): flexão do tronco até ~30°, movimento predominantemente torácico, pausa no topo e descida lenta (BWANAT cap. 5).",
          "Abdominal reverso (retroversão, quadris saindo do chão) recruta mais o reto inferior e os oblíquos; abdominal lateral até ~30° de flexão lateral (BWANAT cap. 5).",
          "Abdominal com joelhos fletidos (sit-up): flexionar quadris e torácica, pouca flexão lombar, ênfase na excêntrica — não '100 repetições rápidas' (BWANAT cap. 5).",
          "Elevação de pernas na barra (joelhos fletidos → estendidos), L-sit e dragon flag são avançados; manter lombar neutra (BWANAT cap. 5).",
          "Bicicleta e windshield wiper treinam rotação (BWANAT caps. 5 e 10).",
          "Extensores: superman e elevações em decúbito ventral, ponte de glúteo/elevação pélvica (BWANAT caps. 5 e 8; CORE50).",
        ],
        figs: ["BWANAT p. 80", "BWANAT p. 108", "NEWANAT p. 151", "NEWANAT p. 157"],
      },
      {
        t: "Programa de estabilização abdominal (5 níveis — Vella, adaptado de Sahrmann)",
        tabela: {
          cab: ["Nível", "Exercício", "Critério para avançar"],
          linhas: [
            ["1", "Isolamento abdominal: decúbito dorsal, joelhos fletidos, umbigo para a coluna sem mover a coluna, respirando", "20 repetições de cada lado sem desconforto nem movimento lombar (vale para todos os níveis)"],
            ["2", "Deslizar uma perna até estender no solo", "idem"],
            ["3", "Elevar um joelho até a vertical do quadril (perna paralela ao solo)", "idem"],
            ["4", "Partindo de 90/90, tocar um calcanhar no chão mantendo 90° no joelho", "idem"],
            ["5", "Partindo de 90/90, estender a perna com o pé a 30–60 cm do solo; depois somar flexão de ombro oposta", "—"],
          ],
        },
        texto:
          "Indicado também na diástase dos retos no pós-parto, quando a maioria dos abdominais gera pressão intra-abdominal excessiva; após cesariana, iniciar com a incisão cicatrizada e liberação médica (NEWANAT).",
        figs: ["NEWANAT p. 130", "NEWANAT p. 134"],
      },
      {
        t: "Programas por nível para 50+ (Knopf)",
        itens: [
          "Estrutura: aquecer ≥10 min (aeróbio leve ou banho morno), escolher 5–6 exercícios do nível e mantê-los por várias semanas; depois trocar ou avançar (CORE50).",
          "Dose por nível: iniciante 10 repetições ou 30 s; intermediário 15 ou 45 s; avançado 20 ou 1 min; superavançado conforme tolerância (CORE50).",
          "Nível 1: domínio dos movimentos e músculos profundos; nível 2: exercícios dinâmicos compostos (e rolo); nível 3: elementos complexos; nível 4: muito avançado, com exercício em dupla (CORE50).",
          "Ordem de aprendizagem: série supina (parede anterior) → prona → quatro apoios → prancha; depois rolo, bola e em pé (CORE50).",
          "Após um exercício da parede anterior, fazer um da posterior (CORE50).",
          "A maioria se beneficia só dos níveis 1–2 diários (CORE50).",
          "Cautelas do autor: prancha e prancha lateral não para hipertensos ou com problema no ombro; abdominais com rotação não se a rotação piora a dor; extensões em prono interromper se houver desconforto lombar; pontes com volume moderado pelo risco de cãibra em posteriores (CORE50).",
        ],
        figs: ["CORE50 p. 57", "CORE50 p. 81", "CORE50 p. 95", "CORE50 p. 101"],
      },
      {
        t: "Core nas sessões de força",
        itens: [
          "Contreras coloca 2 séries de core no fim das sessões — abdominal ou elevação de pernas no corpo todo; abdominal + prancha lateral (ou rollout + windshield wiper) em bi-set no dia de membros inferiores (BWANAT cap. 10).",
          "Balancear linear (crunch, sit-up, prancha), lateral (prancha lateral, elevação oblíqua) e rotacional (windshield wiper, bicicleta) ao longo da semana (BWANAT cap. 10).",
          "Kolowich inclui um exercício de core por sessão de força (bicicleta, prancha, abdominal duplo) (BWBLUE cap. 8).",
          "No modelo funcional, a estabilidade do core entra como categoria obrigatória da sessão (3 × 20 s ou 3 × 10 s nos modelos escolares) (FUNC cap. 10).",
          "Intervalo: exercícios simples de core (crunch, bird dog) pedem pouco descanso (BWANAT cap. 10).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Tempo de prancha",
        texto: "Doses compatíveis: Vella 10→60 s (frontal) e 5→30 s (lateral); Knopf 30 s/45 s/1 min por nível; Contreras 30 s–3 min (frontal) e 15–60 s (lateral). A qualidade (retroversão, glúteos, alinhamento) pesa mais que o tempo — Contreras nota tremor em 15 s na prancha bem feita.",
        fontes: ["NEWANAT", "CORE50", "BWANAT"],
      },
      {
        tipo: "diverge",
        tema: "Prancha lateral × carregamento unilateral",
        texto: "FUNC e BWANAT usam a prancha lateral como base da anti-flexão lateral; a NSCA sugere que carregamentos unilaterais (suitcase, acima da cabeça) estabilizam lateralmente a coluna melhor que a prancha lateral e as inclinações com halter.",
        fontes: ["NSCA", "FUNC", "BWANAT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Isométrico curto → isométrico longo → membros em movimento (dead bug, bird dog) → alavanca maior (alavanca longa, rollout) → carga e carregamentos.",
        "Ajoelhado → semiajoelhado → em pé → base escalonada no press antirrotação (FUNC tab. 4.10).",
        "Avançar de nível na estabilização abdominal ao completar 20 repetições por lado sem movimento lombar (NEWANAT).",
      ],
      seguranca: [
        "Não prender a respiração em isometrias; hipertensos evitam pranchas longas (CORE50).",
        "Interromper extensões em prono ao primeiro desconforto lombar (CORE50).",
        "Pós-parto/diástase: começar pela sequência de estabilização; cesariana só com cicatrização e liberação (NEWANAT).",
      ],
      pode: [
        "Fazer 5–6 exercícios de core diariamente em volume baixo (CORE50).",
        "Usar o fim da sessão de força para 2 séries de core (BWANAT cap. 10).",
      ],
      naoPode: [
        "Fazer rollout em pé, dragon flag ou windshield wiper sem dominar prancha e rollout ajoelhado.",
        "Usar abdominais repetidos e rápidos com flexão lombar como base do treino.",
      ],
    },
    fontes: [
      { f: "BWANAT", ref: "cap. 5 — exercícios de core (pp. PDF 80–110); cap. 8 (bird dog, p. PDF 217); cap. 10" },
      { f: "BWBLUE", ref: "cap. 7 — Core Exercises (pp. PDF 265–300); cap. 8" },
      { f: "CORE50", ref: "Parts 2–3 — programas e exercícios (pp. PDF 42–113)" },
      { f: "NEWANAT", ref: "Abdominal Stabilization Program, Plank, Side Abdominal, Crunches, Hanging Leg Raises (pp. PDF 130–160)" },
      { f: "FUNC", ref: "tab. 4.8–4.11; cap. 10" },
      { f: "NSCA", ref: "cap. 17 — core e carregamentos (pp. 1096–1101, 1127–1128); testes (p. 747)" },
    ],
  },
];
