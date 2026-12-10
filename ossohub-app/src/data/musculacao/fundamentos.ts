import type { TemaMusc } from "./types";

// Aba Musculação — Fundamentos: princípios e variáveis, avaliação, periodização,
// divisões de treino, aquecimento, técnica dos básicos, segurança e recuperação/nutrição.
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.
// NSCA = Haff & Triplett (eds.), Essentials of Strength Training and Conditioning, 5ª ed.

export const MUSC_FUNDAMENTOS: TemaMusc[] = [
  // ───────────────────────────── PRINCÍPIOS ─────────────────────────────
  {
    id: "m-principios-variaveis",
    titulo: "Princípios do treino e variáveis agudas",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Princípios",
    resumo:
      "Todo programa de musculação se apoia em especificidade, sobrecarga progressiva, variação, individualidade e reversibilidade. Na prática, o que se manipula são as variáveis agudas — escolha e ordem dos exercícios, carga, volume, intervalo, frequência e velocidade — e a NSCA dá faixas de %1RM, repetições, séries e intervalo para cada objetivo (força, potência, hipertrofia e resistência muscular).",
    tags: ["princípios do treinamento", "sobrecarga progressiva", "especificidade", "SAID", "variação", "reversibilidade", "individualidade", "variáveis agudas", "%1RM", "repetições", "séries", "intervalo", "frequência", "cadência", "continuum de RM", "NSCA"],
    secoes: [
      {
        t: "Princípios que regem a adaptação",
        itens: [
          "Especificidade (SAID — adaptação específica à demanda imposta): o ganho reflete os músculos, o tipo de ação (concêntrica, excêntrica, isométrica), a velocidade e o padrão de movimento treinados. Não exige copiar o gesto esportivo: o agachamento transfere para o salto vertical por compartilhar padrão (flexão e extensão de quadril e joelho) e musculatura (NSCA cap. 18).",
          "Sobrecarga: estímulo acima do habitual (carga, séries, repetições, frequência, exercícios, intervalos). Reduzir uma variável também pode ser sobrecarga — baixar a carga permite mais velocidade; cortar volume mantendo a intensidade numa semana de descarga (deload) pode revelar o ganho de desempenho (NSCA cap. 18, fig. 18.1).",
          "Progressão: a sobrecarga tem de ser sistemática e gradual, conforme o nível. Aumentar volume tende a favorecer hipertrofia; aumentar intensidade, força (NSCA cap. 18).",
          "Variação: alterar volume, intensidade, configuração das séries, intervalos e exercícios reduz monotonia e fadiga; combinar dias pesados e leves melhora força máxima e produção rápida de força mais do que uma só faixa de carga (NSCA cap. 18).",
          "Reversibilidade: adaptação some quando o estímulo é retirado ou insuficiente; o platô também surge com programa monótono (NSCA cap. 18). A força costuma se manter por até 4 semanas de inatividade; em levantadores treinados, 14 dias sem treino quase não alteraram 1RM de supino (−1,7%) e agachamento (−0,9%) (NSCA cap. 5).",
          "Individualidade: genética, história, estilo de vida e ambiente definem ponto de partida e ritmo de progressão; não existe programa perfeito universal, existe o adequado àquele indivíduo (NEWANAT, Princípios do treinamento; NSCA cap. 18).",
          "Iniciantes respondem mais rápido; com o tempo os ganhos encolhem e passa a ser necessário periodizar (NEWANAT, Princípios do treinamento).",
        ],
      },
      {
        t: "Variáveis agudas do programa (passos da NSCA)",
        itens: [
          "1. Análise de necessidades: exigências do esporte/objetivo, histórico de lesão e nível de treino (NSCA cap. 18).",
          "2. Escolha dos exercícios: de potência (arranco, arremesso e derivados), estruturais/básicos multiarticulares (agachamento, supino, levantamento terra) e assistenciais (monoarticulares) (NSCA cap. 18).",
          "3. Frequência: iniciante 2–3 sessões/semana; intermediário 3–4; avançado 4–7 (pode haver mais de uma sessão/dia). Pelo menos 1 e no máximo 3 dias de descanso entre sessões que estressam o mesmo grupo (NSCA cap. 18, tab. 18.4).",
          "4. Ordem: potência → básicos (os mais exigentes primeiro) → assistenciais; ou alternar inferior/superior, ou empurrar/puxar (NSCA cap. 18).",
          "5. Carga e repetições: definidas pelo objetivo (tabela abaixo) e pelo método — %1RM, RM-alvo, PSE/RIR ou set-repetition best (NSCA cap. 18).",
          "6. Volume (séries × repetições; volume-carga = séries × repetições × carga): 1–2 séries para o iniciante, somando séries à medida que tolera (NSCA cap. 18).",
          "7. Intervalo: proporcional à carga e à massa muscular envolvida, não só ao objetivo — um básico a 4RM pode pedir 4 min, enquanto uma elevação lateral a 12RM no mesmo treino pede cerca de 1 min (NSCA cap. 18).",
          "Velocidade/cadência: repetições lentas e controladas favorecem amplitude completa; nos exercícios de potência acelere a barra ao máximo mantendo o controle (NSCA cap. 16). W90 usa cadência 3:1:1 (3 s excêntrica, 1 s isometria, 1 s concêntrica) nos treinos de hipertrofia (W90 cap. 2).",
          "Falha muscular: treinar à falha de rotina não é necessário para hipertrofia, força ou potência; quanto mais perto da falha, maior a fadiga nas 24 h seguintes (NSCA cap. 18).",
        ],
      },
      {
        t: "Relação carga × repetições (%1RM)",
        texto:
          "Estimativa média para uma série única; varia com o exercício e o indivíduo. Treinados podem exceder as repetições previstas (sobretudo em membros inferiores), máquinas permitem mais repetições que pesos livres e a precisão cai abaixo de 75% 1RM e acima de 10 repetições (NSCA cap. 18, tab. 18.8).",
        tabela: {
          cab: ["%1RM", "Repetições possíveis", "%1RM", "Repetições possíveis"],
          linhas: [
            ["100", "1", "83", "7"],
            ["95", "2", "80", "8"],
            ["93", "3", "77", "9"],
            ["90", "4", "75", "10"],
            ["87", "5", "70", "11"],
            ["85", "6", "67", "12"],
            ["—", "—", "65", "15"],
          ],
        },
      },
      {
        t: "Prescrição por objetivo (NSCA)",
        texto:
          "Faixas para exercícios básicos (estruturais). Assistenciais não devem ser mais pesados que 8RM. Séries não incluem aquecimento (NSCA cap. 18, tab. 18.11, 18.13 e 18.15).",
        tabela: {
          cab: ["Objetivo", "Carga (%1RM)", "Repetições", "Séries (iniciante / interm.–avançado)", "Intervalo"],
          linhas: [
            ["Força", "≥ 85", "≤ 6", "1–3 / ≥ 3", "2–5 min"],
            ["Potência — esforço único (ex.: arremesso de peso)", "80–90", "1–2", "3–5 (atleta treinado)", "2–5 min"],
            ["Potência — esforços múltiplos (ex.: vôlei, basquete)", "75–85", "3–5", "3–5 (atleta treinado)", "2–5 min"],
            ["Hipertrofia", "67–80", "6–12 (iniciante 8–12; avançado 3–12)", "1–3 / ≥ 3 (comum 3–6 por exercício)", "2–3 min multiarticular; 60–90 s monoarticular"],
            ["Resistência muscular", "≤ 67", "≥ 12 (avançado até 25)", "1–3 / ≥ 3 (comum 2–3)", "≤ 30 s"],
          ],
        },
      },
      {
        t: "Nuances do continuum de RM",
        itens: [
          "Hipertrofia acontece numa faixa ampla de cargas: protocolos à falha com ~30–50% 1RM (25–35 repetições) e com ~70–80% 1RM (8–12 repetições) geraram hipertrofia semelhante em 8 semanas; meta-análise sem diferença entre <60% e >60% 1RM à falha (NSCA cap. 18).",
          "Cargas altas recrutam mais unidades motoras de alto limiar e somam ganho neural — por isso são mais eficientes para quem também busca força; cuidado ao prescrever várias séries leves à falha (NSCA cap. 18).",
          "Hipertrofia com carga alta exige reorganizar o volume (ex.: 10 séries de 3 repetições no lugar de 3 × 10); não use isso em todos os exercícios, pois a sessão fica longa (NSCA cap. 18).",
          "Potência: a carga fica abaixo do que a tabela %1RM sugere para aquele número de repetições, porque a técnica e a velocidade caem antes da falha; limite de ~5 repetições por série (NSCA cap. 18).",
          "Peak de potência: em exercícios não olímpicos (salto com carga, arremesso de barra no supino) costuma ocorrer entre o peso corporal e 30% 1RM; nos derivados do levantamento olímpico, entre ~60% e 80% 1RM nas variações com recepção (NSCA cap. 18).",
          "Dose-resposta para força: cerca de 8 séries por grupo muscular com 85% 1RM deram os maiores ganhos de força (NSCA cap. 18).",
          "Séries múltiplas superam a série única a partir dos primeiros meses e sobretudo em intermediários e avançados; a série única é aceitável no início do treino (NSCA cap. 18).",
        ],
        figs: ["NSCA p. 1237"],
      },
      {
        t: "Progressão de carga",
        itens: [
          "Regra 2 por 2: se o praticante faz 2 ou mais repetições além da meta na última série em 2 sessões seguidas, aumente a carga na sessão seguinte. Serve bem ao iniciante, mas pode levar à falha frequente e ignora técnica e fase do treino (NSCA cap. 18).",
          "Incrementos sugeridos (programas de ~3 séries de 5–10 repetições): mais fraco/menos treinado — superiores 1–2 kg, inferiores 2–4 kg; mais forte/treinado — superiores 2–4+ kg, inferiores 4–7+ kg. Alternativa relativa: 2,5–10% (NSCA cap. 18, tab. 18.12).",
          "Dia pesado × leve: o dia leve usa ~80% das cargas do dia pesado, com o mesmo número de repetições — mesmo que o praticante consiga mais, não deve fazê-las (NSCA cap. 18).",
          "Set-repetition best (SRB): carga prescrita em faixas de 5% da melhor marca para aquele esquema de séries × repetições (ex.: semana 1 a 85–90%, semana 2 a 90–95%); o dia pesado fica ~10–15% acima do leve (NSCA cap. 18).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Repetições para resistência muscular",
        texto:
          "W90 fala em 30 a 60 repetições ou mais para quem busca resistência; a NSCA prescreve ≥ 12 repetições (12–15, até 25 no avançado) com carga ≤ 67% 1RM e intervalos ≤ 30 s.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Faixa de hipertrofia",
        texto:
          "W90 (8–12 repetições na fase de construção muscular) e BBBEG (8–10 repetições na série de trabalho; abaixo de 8 'vira força', acima de 10 'vira resistência') ficam dentro da faixa clássica da NSCA (67–80% 1RM, 8–12 repetições). A NSCA, porém, ressalta que cargas mais leves à falha também hipertrofiam — a divisão rígida de BBBEG é simplificação.",
        fontes: ["W90", "BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Proximidade da falha",
        texto:
          "W90 orienta chegar perto da falha para 'avisar' o corpo de que precisa se adaptar e usa drop-sets 'à falha'; a NSCA afirma que treinar à falha de rotina não é necessário e aumenta a fadiga das 24 h seguintes, preferindo RIR (ex.: 1–2 repetições em reserva no dia pesado).",
        fontes: ["W90", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Comece com 1–2 séries por exercício e 2–3 sessões/semana; some séries antes de subir muito a carga.",
        "Aumente carga quando a meta de repetições for superada com técnica estável (regra 2 por 2 ou RIR).",
        "Alterne dias pesados e leves para treinar com mais frequência sem acumular fadiga.",
      ],
      seguranca: [
        "Assistenciais (monoarticulares) não devem ficar mais pesados que 8RM, mesmo em programa de força.",
        "Evite falha muscular sistemática, sobretudo em multiarticulares pesados.",
      ],
      pode: [
        "Usar cargas leves (até ~30% 1RM) para hipertrofia quando há restrição articular, desde que a série vá perto da falha.",
        "Usar PSE/RIR para ajustar a carga do dia (autorregulação).",
      ],
      naoPode: [
        "Aplicar a tabela %1RM como regra exata para todos os exercícios.",
        "Repetir o mesmo programa por meses sem variação e esperar progresso contínuo.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 18 (Program Design for Resistance Training), tab. 18.4, 18.8, 18.11–18.15; cap. 16; cap. 5 (destreinamento)" },
      { f: "NEWANAT", ref: "Parte 1 — Training Concepts and Principles (pp. 48–57 do PDF)" },
      { f: "W90", ref: "caps. 1–2 (pp. 15–23 do PDF)" },
      { f: "BBBEG", ref: "Before the training — Number of reps / How many sets (pp. 19–20 do PDF)" },
    ],
  },

  {
    id: "m-avaliacao-testes",
    titulo: "Avaliação: 1RM, testes de RM, RIR e PSE",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Princípios",
    resumo:
      "Antes de prescrever: triagem de saúde, histórico e testes que dão a carga de trabalho. O 1RM direto é o padrão, mas o teste de 3–10RM com estimativa e o teste pela repetição-alvo são alternativas seguras; PSE e RIR permitem ajustar a carga do dia. Testes de campo (flexão, abdominal parcial, supino YMCA, sentar e alcançar, dobras cutâneas) completam o perfil.",
    tags: ["avaliação", "anamnese", "triagem", "1RM", "teste de RM", "xRM", "estimativa de 1RM", "RIR", "PSE", "RPE", "set-repetition best", "flexão de braço", "abdominal parcial", "supino YMCA", "sentar e alcançar", "dobras cutâneas", "bioimpedância", "IMC", "VBT"],
    secoes: [
      {
        t: "Anamnese e triagem",
        itens: [
          "Todo praticante deve ter liberação pré-participação antes de treinar; a NSCA trata triagem e liberação médica como pré-requisito de acesso à sala de musculação (NSCA caps. 13 e 26).",
          "Esforços máximos (1RM, corridas máximas) podem revelar ou agravar cardiopatia oculta (isquemia, arritmia), e a triagem padrão nem sempre a detecta (NSCA cap. 13).",
          "Sinais que pedem encaminhamento médico se persistirem: pressão, dor ou desconforto torácico; prostração; tontura ou pré-síncope; confusão; cefaleia; pele muito avermelhada ou fria e pegajosa; pulso irregular; dor óssea ou articular; visão turva; náusea; dispneia, taquicardia ou fraqueza desproporcionais ao esforço ou que não cedem ao repouso. Perda de consciência, mesmo isolada, exige atendimento imediato (NSCA cap. 13).",
          "Registrar: objetivo, nível e histórico de treino, lesões prévias, medicações e restrições; classificar o nível de treino (iniciante, intermediário, avançado) orienta frequência e volume (NSCA cap. 18).",
          "Linha de base simples para quem treina por estética: fotos padronizadas (mesmo local, horário e roupa, de preferência pela manhã), perímetros e força registrada no diário de treino (W90 cap. 1; BBBEG — Workout diary).",
        ],
      },
      {
        t: "Organização da bateria de testes",
        itens: [
          "Ordem lógica: 1) não fatigantes (estatura, massa, flexibilidade, dobras, perímetros, salto vertical); 2) agilidade; 3) força e potência máximas (1RM); 4) velocidade; 5) resistência muscular localizada (flexão, abdominal parcial, supino YMCA); 6) capacidade anaeróbia; 7) capacidade aeróbia (NSCA cap. 13).",
          "Intervalo entre tentativas: ≥ 2 min quando longe do máximo e ≥ 3 min quando perto; entre testes de uma bateria de resistência, ≥ 5 min (NSCA cap. 13).",
          "Aquecimento geral seguido de específico melhora a reprodutibilidade; faça os testes no mesmo horário do dia e, se possível, em ambiente interno; uma sessão de familiarização 1–3 dias antes ajuda quem nunca testou (NSCA cap. 13).",
        ],
      },
      {
        t: "Teste de 1RM direto (protocolo NSCA)",
        itens: [
          "1) Aquecimento leve que permita 5–10 repetições folgadas; 1 min de intervalo.",
          "2) Carga para 3–5 repetições: + 4–9 kg ou 5–10% (superiores) / + 14–18 kg ou 10–20% (inferiores); 2 min de intervalo.",
          "3) Carga quase máxima conservadora para 2–3 repetições, com o mesmo acréscimo; 2–4 min de intervalo.",
          "4) Novo acréscimo e tentativa de 1RM. Se passou: 2–4 min e novo acréscimo. Se falhou: 2–4 min e reduza 2–4 kg ou 2,5–5% (superiores) / 7–9 kg ou 5–10% (inferiores).",
          "Meta: achar o 1RM em 3–5 tentativas, com técnica correta. Use percentuais em vez de quilos fixos para praticantes fracos — saltos de 9–14 kg servem a quem agacha 225 kg, não a quem agacha 45 kg (NSCA cap. 18, fig. 18.8).",
          "Exercícios adequados ao 1RM: básicos multiarticulares em praticante com técnica estável. Assistenciais e exercícios que dependem de musculatura estabilizadora fraca (a lombar fadiga e a técnica se perde) não são bons candidatos (NSCA cap. 18).",
        ],
        figs: ["NSCA p. 1228"],
      },
      {
        t: "1RM estimado e teste pela repetição-alvo",
        itens: [
          "Teste de 3RM ou 5RM com estimativa do 1RM é opção segura para quase todos que dominam a técnica; quanto mais repetições no teste, maior a tendência a superestimar o 1RM (NSCA cap. 18).",
          "Exemplo da tabela de estimativa: 10RM = 75% 1RM; quem faz 10RM com 75 kg tem 1RM estimado de ~100 kg (NSCA cap. 18, tab. 18.9).",
          "Equações de predição são mais precisas quanto mais pesado o xRM e quando o praticante já treina com cargas altas há alguns meses (NSCA cap. 18).",
          "No teste de 10RM, os incrementos entre tentativas são ~metade dos usados no 1RM; o avaliador experiente acha o xRM em 3–5 séries (NSCA cap. 18).",
          "Teste pela repetição-alvo: escolha quantas repetições o exercício terá no programa (ex.: 6) e teste diretamente o 6RM — dispensa cálculo. Para assistenciais, teste e prescreva a partir de 8RM ou mais (NSCA cap. 18).",
          "Mesmo com as limitações das tabelas, prescrever por % de um 1RM testado é mais preciso que estimar o 1RM a partir de carga submáxima (NSCA cap. 18).",
        ],
      },
      {
        t: "PSE, RIR e autorregulação",
        texto:
          "PSE (escala 1–10) e RIR (repetições que ainda caberiam na série) permitem ajustar a carga do dia. As estimativas de RIR ficam mais precisas perto da falha; prescreva em faixas (ex.: PSE 7–8 ou RIR 2–3) e, de preferência, combine com um método objetivo (%1RM) para definir a carga inicial. Iniciantes têm dificuldade em julgar esforço máximo — limite a autonomia até dominarem a escala (NSCA cap. 18).",
        tabela: {
          cab: ["Esforço", "PSE", "RIR", "% do melhor esquema (SRB)"],
          linhas: [
            ["Máximo", "10", "0", "100"],
            ["Muito pesado", "9", "1", "95–99"],
            ["Pesado", "8", "2", "90–94"],
            ["Moderado-pesado", "7", "3", "85–89"],
            ["Moderado", "5–6", "4", "80–84"],
            ["Leve-moderado", "5", "5", "75–79"],
            ["Leve", "4–5", "5–6", "70–74"],
            ["Muito leve", "3–4", "—", "< 70"],
          ],
        },
      },
      {
        t: "Testes de campo de resistência muscular",
        itens: [
          "Abdominal parcial (curl-up): decúbito dorsal, joelhos a 90°, deslizar os dedos até a fita (12 cm abaixo de 45 anos; 8 cm a partir de 45) no ritmo do metrônomo a 40 bpm (20 por minuto), até 75 repetições ou perda do ritmo (NSCA cap. 14).",
          "Flexão de braço: padrão (peito toca o punho do avaliador) ou modificada com joelhos a 90°; repetições sem a posição final não contam; tabelas por idade e sexo (NSCA cap. 14).",
          "Supino YMCA: 36 kg para homens e 16 kg para mulheres, metrônomo a 60 bpm (30 repetições/min), até não acompanhar o ritmo (NSCA cap. 14).",
          "Velocidade da barra (VBT): força absoluta corresponde a 80–100% 1RM e < 0,50 m/s em membros inferiores (< 0,40 m/s em superiores); força-velocidade a 40–60% 1RM (NSCA cap. 14, tab. 14.13).",
        ],
      },
      {
        t: "Flexibilidade e composição corporal",
        itens: [
          "Sentar e alcançar: avalia em conjunto a flexibilidade da coluna lombar e dos isquiotibiais; mais reprodutível com aquecimento e alongamento padronizados; registra-se a melhor de 3 tentativas (NSCA cap. 14).",
          "Dobras cutâneas: com avaliador treinado, é o método mais válido e reprodutível acessível ao profissional (r = 0,99), preferível aos perímetros. Medir em pele seca, antes do exercício, leitura 1–2 s após soltar o adipômetro; repetir os sítios e aceitar diferença ≤ 10% (NSCA cap. 14).",
          "Bioimpedância e perímetros completam a avaliação; DXA e pletismografia são alternativas mais precisas (NSCA caps. 11 e 14).",
          "IMC mede excesso de peso, não de gordura: superestima gordura em musculosos e subestima em idosos com pouca massa magra — use outro método em atletas (NSCA cap. 11).",
        ],
      },
      {
        t: "Populações específicas",
        itens: [
          "Crianças e adolescentes: 1RM e testes isométricos máximos mostraram-se seguros com aquecimento adequado, progressão individual da carga e supervisão técnica próxima; salto vertical/horizontal e preensão manual correlacionam-se com o 1RM e são alternativas (NSCA cap. 7).",
          "Idosos: evitar Valsalva durante o teste; a avaliação de força é possível seguindo as diretrizes (NSCA cap. 7).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "1RM em adolescentes",
        texto:
          "FOUND (nadadores) afirma que jovens nunca devem tentar 1RM e recomenda testar 2RM ou 3RM em nadadores de 14–18 anos; a NSCA considera o 1RM seguro em crianças e adolescentes quando há aquecimento, progressão individual da carga e supervisão técnica.",
        fontes: ["FOUND", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Uso da PSE",
        texto:
          "FOUND usa PSE de 1–10 para prescrever intensidade em jovens (faixa 4–8 ao longo da temporada) e recuar quando a técnica se perde; coerente com a NSCA, que recomenda PSE/RIR em faixas e limitar a autonomia de quem não sabe julgar o esforço máximo.",
        fontes: ["FOUND", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Como julgar se a carga está leve",
        texto:
          "W90 sugere aumentar a carga quando o praticante, na 8ª repetição, ainda faria mais 4 (≈ RIR 4) e usa a redução da dor muscular tardia (DOMS) como sinal de treino fácil; a NSCA não usa DOMS como indicador e prescreve RIR por faixas conforme a fase.",
        fontes: ["W90", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Iniciante: teste por repetição-alvo ou 10RM; avance para 3–5RM e depois 1RM conforme a técnica se consolida.",
        "Retestar ao fim de cada mesociclo para recalcular as cargas.",
      ],
      seguranca: [
        "Interromper o teste e encaminhar diante de dor torácica, tontura, confusão, dispneia desproporcional ou síncope.",
        "1RM com barra sobre as costas ou sobre o rosto sempre com auxiliares ou dentro do rack de segurança.",
      ],
      pode: [
        "Usar 3–5RM com estimativa em quem não deve fazer 1RM.",
        "Testar flexão, abdominal parcial e supino YMCA em grupos grandes, com metrônomo.",
      ],
      naoPode: [
        "Testar 1RM em exercício de técnica instável ou em monoarticulares.",
        "Comparar testes feitos em horários, superfícies ou protocolos diferentes.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 13 (seleção e aplicação de testes); cap. 14 (testes 1RM, flexão, abdominal parcial, YMCA, sentar e alcançar, dobras, tab. 14.13); cap. 18 (fig. 18.8, tab. 18.8–18.10); cap. 7; cap. 11; cap. 26" },
      { f: "FOUND", ref: "cap. 4 (Strength Training Across Ages, pp. 36–39 do PDF)" },
      { f: "W90", ref: "cap. 1 (pp. 15–18 do PDF)" },
      { f: "BBBEG", ref: "Workout diary (p. 87 do PDF)" },
    ],
  },

  // ───────────────────────────── PLANEJAMENTO ─────────────────────────────
  {
    id: "m-periodizacao",
    titulo: "Periodização: linear, ondulatória e em blocos",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Planejamento",
    resumo:
      "Periodizar é organizar o treino em ciclos (macro, meso e micro) que passam do volume alto e intensidade baixa para volume baixo e intensidade alta, com semanas de descarga para dissipar a fadiga. A NSCA rejeita o rótulo 'linear' — o modelo tradicional já ondula dentro das semanas — e mostra que ondulatória diária e tradicional têm evidência mista; o essencial é variar de forma planejada.",
    tags: ["periodização", "macrociclo", "mesociclo", "microciclo", "periodização linear", "periodização tradicional", "periodização ondulatória", "ondulatória diária", "DUP", "blocos", "modelo sequencial", "deload", "semana de descarga", "polimento", "fase de hipertrofia", "força básica", "força/potência", "repouso ativo"],
    secoes: [
      {
        t: "Estrutura dos ciclos",
        tabela: {
          cab: ["Ciclo", "Duração", "O que é"],
          linhas: [
            ["Plano plurianual", "2–4 anos", "Planos anuais encadeados (o mais comum é o quadrienal)."],
            ["Plano anual", "1 ano", "Um ou mais macrociclos; períodos preparatório, competitivo e de transição."],
            ["Macrociclo", "Meses a 1 ano", "Contém os períodos preparatório, competitivo e de transição."],
            ["Mesociclo (bloco)", "2–6 semanas (mais comum 4)", "Microciclos encadeados com um foco."],
            ["Microciclo", "Alguns dias a 2 semanas (mais comum 7 dias)", "Conjunto de sessões; onde se distribuem dias pesados e leves."],
            ["Sessão", "Horas", "Se houver > 30 min de pausa entre blocos, conta como mais de uma sessão."],
          ],
        },
        texto: "Fonte: NSCA cap. 22, tab. 22.2.",
      },
      {
        t: "Fundamentos fisiológicos",
        itens: [
          "Síndrome geral de adaptação e teoria estímulo–fadiga–recuperação–adaptação: o estímulo gera fadiga, a recuperação permite a supercompensação; sem recuperação, há estagnação ou queda (NSCA cap. 22).",
          "Paradigma aptidão–fadiga: o treino produz aptidão e fadiga ao mesmo tempo; o desempenho só aparece quando a fadiga cai — por isso a semana de descarga (NSCA caps. 18 e 22, fig. 18.1).",
          "O avançado treina mais perto do seu teto e tem janela de adaptação menor: precisa de mais variação, volume e intensidade; a carga que estimula um iniciante é, no máximo, de manutenção para o avançado (NSCA cap. 22).",
        ],
        figs: ["NSCA p. 1190"],
      },
      {
        t: "Fases do modelo tradicional (resistido)",
        tabela: {
          cab: ["Fase", "Ênfase", "Intensidade", "Volume"],
          linhas: [
            ["Preparatória geral", "Hipertrofia / resistência de força", "50–75% 1RM", "3–6 séries × 8–20 repetições"],
            ["Preparatória específica", "Força básica", "80–95% 1RM", "2–6 séries × 2–6 repetições"],
            ["1ª transição (pré-competitiva)", "Força/potência", "87–95% 1RM (básicos); 30–85% 1RM (potência)", "2–5 séries × 2–5 repetições"],
            ["Competitivo — pico", "Polimento", "50% a ≥ 93% 1RM", "1–3 séries × 1–3 repetições, por 1–2 semanas"],
            ["Competitivo — manutenção", "Manter força e potência", "85–93% 1RM", "~2–5 séries × 3–6 repetições"],
            ["2ª transição (repouso ativo)", "Recuperação física e mental", "Recreativa", "Baixa; 1–4 semanas, não mais que 4"],
          ],
        },
        texto: "Séries-alvo de exercícios básicos, sem aquecimento (NSCA cap. 22, tab. 22.3).",
      },
      {
        t: "'Linear' (tradicional) × ondulatória",
        itens: [
          "No modelo tradicional, intensidade sobe e volume desce ao longo das semanas; na prática há ondulação dentro do microciclo (ex.: 4 × 6 a 85% 1RM no 1º dia, 75% no 2º, 65% no 3º — mesmas repetições, volume-carga diferente). Por isso a NSCA considera errado chamá-lo de 'linear' (NSCA cap. 22).",
          "Ondulatória diária (DUP): muda carga, volume e foco dentro da semana — ex.: 4 séries de 6RM (força) na terça, 3 de 10RM (hipertrofia) na quinta, 5 de 3RM (potência) no sábado (NSCA cap. 22).",
          "Evidência dividida: alguns estudos favorecem a ondulatória, outros não mostram diferença e outros favorecem a tradicional. Críticos apontam que o volume-carga alto da DUP aumenta fadiga periférica e pode reduzir a prontidão em atletas de nível alto (NSCA cap. 22).",
          "O iniciante tolera mal grandes oscilações de volume e intensidade; o modelo de Matveyev (volume alto → intensidade alta, de forma gradual) é o indicado para ele (NSCA cap. 22).",
        ],
        figs: ["NSCA p. 1594"],
      },
      {
        t: "Modelos paralelo, sequencial (blocos) e de ênfase",
        itens: [
          "Paralelo (concorrente): treina todas as capacidades ao mesmo tempo; bom para iniciantes e jovens, mas exige aumentar a carga total continuamente e tende a exceder a tolerância de intermediários e avançados (NSCA cap. 22).",
          "Sequencial (blocos): concentra uma ou poucas capacidades por mesociclo, em ordem lógica (ex.: hipertrofia → força básica → força/potência); indicado para quem precisa de estímulo mais forte que o paralelo permite (NSCA cap. 22).",
          "Ênfase: treina várias capacidades ao mesmo tempo, mas muda a prioridade de forma sequencial — em geral a cada 2 semanas (NSCA cap. 22).",
          "O bloco anterior serve de ponto de partida: as cargas mais altas de um bloco de força geral (ex.: 3 × 6) podem ser as iniciais do bloco de força absoluta (ex.: 3 × 3) (NSCA cap. 18).",
        ],
        figs: ["NSCA p. 1590"],
      },
      {
        t: "Semana de descarga (deload)",
        itens: [
          "Pausas de 1 semana entre fases longas (≈ 3 semanas) para 'descarregar' antes da fase seguinte; a redução de intensidade e volume é vista como forma de diminuir o risco de supertreinamento (NSCA cap. 22).",
          "Em temporadas longas, mesociclos de 3–4 semanas com descarga no último microciclo, antes dos compromissos mais importantes (NSCA cap. 22).",
          "Forma típica: cortar o volume e manter (ou subir) a intensidade; o ganho se manifesta só depois da descarga (NSCA cap. 18, fig. 18.1).",
          "Repouso ativo prolongado (> 4 semanas) exige fase preparatória mais longa depois (NSCA cap. 22).",
        ],
      },
      {
        t: "Exemplos de 12 semanas",
        itens: [
          "Sequencial (montado com as faixas da NSCA, mesociclos de 4 semanas com 3 de carga + 1 de descarga): semanas 1–3 hipertrofia a 50–75% 1RM, 3–6 × 8–20; semana 4 descarga; semanas 5–7 força básica a 80–95% 1RM, 2–6 × 2–6; semana 8 descarga; semanas 9–11 força/potência, 2–5 × 2–5 (básicos 87–95%; potência conforme o exercício); semana 12 descarga e reteste (NSCA cap. 22, tab. 22.2 e 22.3).",
          "Ondulatória diária (mesmas 12 semanas, 3 sessões/semana): força 4 × 6RM / hipertrofia 3 × 10RM / potência 5 × 3RM, retestando e recalculando as cargas a cada 4 semanas (NSCA cap. 22; reteste: NSCA cap. 18).",
          "Programa popular de 12 semanas para hipertrofia (W90): semanas 1–3 preparação geral (3–5 séries, carga leve, 8–15 repetições; sessões começam com 3 × 12–15); semanas 4–6 força básica (3–5 séries, carga moderada a pesada, 8–12); semanas 7–9 força e potência (3–5 × 8–12, com dias de 6–8); semanas 10–12 pico (repetições caindo de 8 para 2, buscando o 1RM se houver auxiliar). Avaliação ao fim de cada bloco (W90 caps. 4–7).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Semana de descarga",
        texto:
          "O plano de 12 semanas do W90 progride sem semana de descarga programada (apenas dias de descanso); a NSCA coloca microciclos de descarga ao fim dos mesociclos (≈ a cada 3–4 semanas) para dissipar a fadiga.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Sequência volume → intensidade",
        texto:
          "W90 segue a mesma lógica do modelo tradicional da NSCA (preparação com mais repetições → força básica → força/potência → pico com 1–3 repetições), ainda que com faixas de repetição mais altas nas fases intermediárias.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Periodização para quem estagnou",
        texto:
          "NEWANAT recomenda periodizar quando os ganhos do iniciante desaceleram (platô natural), alinhado à NSCA, que reserva modelos mais variados para intermediários e avançados.",
        fontes: ["NEWANAT", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Iniciante: progressão gradual de volume para intensidade, sem grandes oscilações semanais.",
        "Intermediário/avançado: blocos de 3–4 semanas com foco definido e descarga no fim; reteste antes do bloco seguinte.",
      ],
      seguranca: [
        "Aumentos de volume > 30% de uma vez elevam o risco de supertreinamento (NSCA cap. 24).",
        "Monitorar desempenho, sono e humor nas semanas de carga mais alta.",
      ],
      pode: [
        "Combinar ondulação diária dentro de um bloco com ênfase sequencial ao longo dos meses.",
      ],
      naoPode: [
        "Estender o pico por várias semanas — o desempenho cai por perda de aptidão ou fadiga.",
        "Ficar mais de 4 semanas em repouso ativo sem motivo (lesão).",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 22 (Periodization), tab. 22.2–22.3, fig. 22.5–22.6; cap. 18 (fig. 18.1, SRB); cap. 24" },
      { f: "W90", ref: "caps. 4–7 (Weeks 1–12, pp. 31–124 do PDF)" },
      { f: "NEWANAT", ref: "Parte 1 — Periodization (p. 54 do PDF)" },
    ],
  },

  {
    id: "m-divisoes-treino",
    titulo: "Divisões de treino e frequência",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Planejamento",
    resumo:
      "Corpo todo, superior/inferior, ABC e empurrar-puxar-pernas são formas de distribuir o mesmo volume semanal. Com volume igualado, divisão e corpo todo dão a mesma hipertrofia e força; a divisão permite acumular mais volume por grupo e serve ao intermediário e avançado. A ordem dos exercícios e métodos como bi-set, drop-set e pirâmide têm indicação própria.",
    tags: ["divisão de treino", "split", "corpo todo", "full body", "superior/inferior", "ABC", "empurrar-puxar-pernas", "push pull legs", "frequência por grupo", "volume semanal", "ordem dos exercícios", "bi-set", "supersérie", "série composta", "drop-set", "pirâmide", "circuito", "cluster"],
    secoes: [
      {
        t: "Frequência conforme nível e época",
        tabela: {
          cab: ["Situação", "Sessões por semana"],
          linhas: [
            ["Iniciante", "2–3"],
            ["Intermediário", "3–4"],
            ["Avançado", "4–7 (pode haver mais de uma por dia)"],
            ["Atleta — fora de temporada", "4–6"],
            ["Atleta — pré-temporada", "3–4"],
            ["Atleta — em temporada", "1–3"],
            ["Atleta — pós-temporada (repouso ativo)", "0–3"],
          ],
        },
        texto:
          "Regra geral: entre sessões que estressam o mesmo grupo, ao menos 1 e no máximo 3 dias de descanso. Duas sessões de corpo todo devem ser espaçadas (seg/qui ou ter/sex), não seg/qua. Com pouco tempo, dividir o volume semanal em várias sessões curtas ('microdosing') é alternativa (NSCA cap. 18, tab. 18.4 e 18.7).",
      },
      {
        t: "Modelos de divisão (exemplos da NSCA)",
        tabela: {
          cab: ["Divisão", "Semana-modelo", "Frequência", "Quando usar"],
          linhas: [
            ["Corpo todo, empurrar/puxar", "Seg pesado-empurrar, Qua pesado-puxar, Sex leve-misto", "3×/sem", "Iniciante, pouco tempo, atleta em temporada"],
            ["Corpo todo, 4 dias", "Seg pesado-empurrar, Qua pesado-puxar, Qui leve-empurrar, Sáb leve-puxar", "4×/sem", "Intermediário que quer mais frequência sem dividir"],
            ["Superior/inferior", "Seg e Qui inferiores; Ter e Sex superiores", "4×/sem (2× por grupo)", "Intermediário; 2–3 dias entre sessões do mesmo segmento"],
            ["ABC (≈ empurrar-pernas-puxar)", "A peito-ombro-tríceps; B inferiores; C costas-trapézio-bíceps; em rodízio", "5–6×/sem conforme o dia de início", "Intermediário/avançado, fase de hipertrofia"],
            ["ABC peito+costas / pernas / ombros+braços", "Em rodízio, um dia de folga na semana", "6×/sem", "Avançado com alta tolerância ao volume"],
          ],
        },
        texto:
          "Com volume igualado não há diferença de hipertrofia ou força entre divisão e corpo todo; a divisão permite mais volume-carga por grupo, útil fora de temporada/fase de hipertrofia. Em pré-temporada e temporada, prefira menos volume e sessões de corpo todo (NSCA cap. 18, tab. 18.5–18.6).",
      },
      {
        t: "Frequência e volume por grupo muscular",
        itens: [
          "Com o volume igualado, frequências mais altas ou mais baixas por grupo dão hipertrofia semelhante; a frequência é ferramenta para distribuir volume e fadiga (NSCA cap. 18).",
          "Recuperação difere: superiores se recuperam mais rápido que inferiores, monoarticulares mais rápido que multiarticulares; treinar à falha e volume-carga alto alongam a recuperação — daí powerlifters fazerem só um treino muito pesado de agachamento ou terra por semana (NSCA cap. 18).",
          "Para força: ~8 séries por grupo muscular com 85% 1RM mostraram os maiores ganhos (NSCA cap. 18).",
          "Proposta popular de hipertrofia: 3 exercícios × 3 séries por grupo (≈ 9 séries), cada grupo 1×/semana, combinando um grande e um pequeno no mesmo dia — peito+tríceps, costas+bíceps, pernas+abdome (BBBEG — The training plan / How many sets).",
          "W90 sugere treinar 2×/semana a região que se quer priorizar (W90 cap. 7).",
        ],
      },
      {
        t: "Ordem dos exercícios",
        itens: [
          "Potência → básicos multiarticulares (os mais exigentes primeiro) → assistenciais: os primeiros exercícios da sessão têm maiores ganhos de força, e os últimos sofrem com a fadiga acumulada (NSCA cap. 18).",
          "Alternar inferior/superior: dá recuperação entre exercícios e encurta a sessão; comece pelos inferiores (mais massa e carga absoluta). Feito com 20–30 s de intervalo vira treino em circuito — pouco eficaz para força máxima (NSCA cap. 18).",
          "Alternar empurrar/puxar: evita que o mesmo músculo trabalhe em sequência (ex.: barra fixa, remada sentada e rosca martelo seguidas fadigam o bíceps e derrubam as repetições). Ideal para iniciantes e retorno ao treino; nos inferiores cuide para não fatigar os eretores da coluna em dois exercícios seguidos (NSCA cap. 18).",
        ],
      },
      {
        t: "Métodos de organização das séries",
        tabela: {
          cab: ["Método", "Como é", "Indicação / cuidado"],
          linhas: [
            ["Supersérie agonista-antagonista (NSCA: superset)", "Dois exercícios de músculos opostos sem pausa (ex.: rosca direta → tríceps corda)", "Economiza tempo, pouca perda de desempenho (NSCA cap. 18)"],
            ["Série composta / bi-set do mesmo grupo (NSCA: compound set)", "Dois exercícios do mesmo grupo sem pausa (ex.: rosca direta → rosca martelo)", "Aumenta o estresse local; para hipertrofia (NSCA cap. 18)"],
            ["Drop-set", "Ao terminar a série, troca imediata para carga mais leve e nova série até a falha; pode reduzir 3–4 vezes", "Proposto para intermediários/avançados no W90 (W90 cap. 5); a NSCA não o descreve e desaconselha falha sistemática"],
            ["Pirâmide crescente", "Séries de carga crescente e repetições decrescentes (ex.: 12 leve → 10 média → série principal no máximo de repetições)", "Funciona como aproximação para a série de trabalho (BBBEG — Warm up). Em reabilitação, DeLorme usa 3 × 10 a 50%, 75% e 100% do 10RM; Oxford é o inverso (NSCA cap. 23)"],
            ["Circuito", "Alternância de exercícios com intervalos ≤ 30 s", "Resistência muscular e algum ganho de VO2máx; não otimiza força máxima (NSCA caps. 5 e 18)"],
            ["Cluster", "Série fracionada com pausas intrasérie (15–40 s)", "Mantém velocidade e potência por mais repetições (NSCA caps. 17 e 18)"],
          ],
        },
      },
      {
        t: "Como escolher",
        itens: [
          "Iniciante (2–3 dias): corpo todo, alternando empurrar/puxar e inferior/superior, 1–3 séries por exercício (NSCA cap. 18).",
          "Intermediário (3–4 dias): superior/inferior ou corpo todo pesado/leve (NSCA cap. 18).",
          "Avançado em hipertrofia (5–6 dias): ABC ou empurrar-puxar-pernas, com volume maior por grupo e semanas de descarga (NSCA caps. 18 e 22).",
          "Atleta em temporada: 1–3 sessões de corpo todo, volume reduzido; treino pesado em dia de condicionamento leve e vice-versa (NSCA cap. 18).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Frequência por grupo muscular",
        texto:
          "BBBEG treina cada grupo 1×/semana, argumentando que treino mais frequente impede a regeneração e pode até reduzir massa; a NSCA recomenda no máximo 3 dias de descanso entre sessões do mesmo grupo e mostra que, com volume igualado, a frequência não muda a hipertrofia — ou seja, 1×/semana é possível, mas não superior.",
        fontes: ["BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Nome 'superset'",
        texto:
          "W90 chama de superset qualquer par de exercícios sem pausa; na NSCA, superset é agonista-antagonista e 'compound set' é do mesmo grupo. No Brasil, 'bi-set' costuma designar o par sem pausa (geralmente do mesmo grupo) — confirme o sentido ao ler prescrições.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Cardio depois da musculação",
        texto:
          "BBBEG recomenda cardio logo após a musculação (no máximo 30 min) ou em dias de folga (até 45 min, 2–3×/semana) 'para queimar mais gordura'; a NSCA descreve interferência do aeróbio feito em sequência sobre ganhos de força e sugere ingerir proteína/carboidrato entre as sessões quando combinadas.",
        fontes: ["BBBEG", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Passe de corpo todo para superior/inferior quando o volume necessário não couber em 3 sessões.",
        "Ao dividir, mantenha 2 estímulos por grupo/semana sempre que a agenda permitir.",
      ],
      seguranca: [
        "Evite dois exercícios seguidos que fatiguem os eretores da coluna (ex.: terra e remada curvada).",
        "Drop-sets e séries à falha: uso pontual, em monoarticulares ou máquinas.",
      ],
      pode: [
        "Usar supersérie agonista-antagonista para encurtar a sessão sem perder desempenho.",
      ],
      naoPode: [
        "Concentrar duas sessões de corpo todo em dias consecutivos e deixar 4–5 dias sem estímulo.",
        "Usar circuito como base de um programa de força máxima.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 18 (tab. 18.4–18.7; ordem, superset/compound set); caps. 5, 17, 22, 23" },
      { f: "BBBEG", ref: "The training plan e variantes 1–4; How many sets (pp. 7–12 e 20 do PDF)" },
      { f: "W90", ref: "caps. 5 e 7 (drop-set p. 57, superset p. 72 do PDF)" },
    ],
  },

  // ───────────────────────────── SESSÃO ─────────────────────────────
  {
    id: "m-aquecimento",
    titulo: "Aquecimento, séries de aproximação e volta à calma",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Sessão",
    resumo:
      "O aquecimento ativo eleva temperatura muscular e central, melhora a condução neural e a taxa de desenvolvimento de força; mais de 80% dos estudos mostram ganho de desempenho. A estrutura moderna é o RAMP (elevar, ativar e mobilizar, potencializar), terminando nas séries de aproximação do primeiro exercício. Alongamento estático longo antes do treino pode reduzir força; a volta à calma serve mais à transição do que à prevenção de dor tardia.",
    tags: ["aquecimento", "RAMP", "aquecimento geral", "aquecimento específico", "séries de aproximação", "alongamento dinâmico", "alongamento estático", "PAPE", "potencialização pós-ativação", "volta à calma", "desaquecimento", "rolo de liberação", "mobilidade"],
    secoes: [
      {
        t: "Por que aquecer",
        itens: [
          "Efeitos dependentes de temperatura: músculo e núcleo mais quentes, função neural melhor, menor viscosidade e ruptura de ligações transitórias do tecido conjuntivo (NSCA cap. 15).",
          "Efeitos não térmicos: mais fluxo sanguíneo muscular, consumo basal de O2 elevado e potencialização pós-ativação (NSCA cap. 15).",
          "Resultado: contração e relaxamento mais rápidos de agonistas e antagonistas, melhor taxa de desenvolvimento de força e tempo de reação, mais força em velocidade alta, liberação de O2 facilitada (efeito Bohr) e preparo psicológico (NSCA cap. 15; NEWANAT — Pre-Training Warm-Up).",
          "Mais de 80% dos estudos publicados mostram efeito positivo no desempenho; a proteção contra lesão é provável, mas não comprovada — temperatura muscular maior aumenta a resistência à ruptura (NSCA cap. 15).",
          "Aquecimento ativo é preferível ao passivo (calor externo), pois atinge efeitos térmicos e não térmicos (NSCA cap. 15).",
        ],
      },
      {
        t: "Estrutura RAMP",
        itens: [
          "Elevar (Raise): atividade de baixa intensidade que já ensaie os padrões do treino — em vez de esteira genérica, agachamentos livres antes do agachamento pesado, flexões antes do supino (NSCA cap. 15; NEWANAT — Pre-Training Warm-Up).",
          "Ativar e mobilizar: ativar os grupos-chave e levar as articulações pela amplitude que o treino exigirá — avanços multidirecionais, rotações de tronco, agachar, empurrar, puxar, girar, trabalhando os três planos (NEWANAT — Pre-Training Warm-Up).",
          "Potencializar: subir a intensidade até a do treino com o mesmo exercício em carga menor e velocidade maior; é aqui que entram as séries de aproximação (NSCA cap. 15; NEWANAT — Pre-Training Warm-Up).",
          "Duração: em geral 10–20 min (sessões comuns no extremo menor); terminar no máximo 15 min antes da atividade principal, pois o efeito se dissipa (NSCA cap. 15). NEWANAT sugere fase dinâmica de 6–8 min dentro da sessão, ou 5–10 min no mínimo (NEWANAT — Workout structure / Pre-Training Warm-Up).",
          "Quanto mais intensa a parte principal e mais treinado o praticante, mais longo o aquecimento (NEWANAT — Pre-Training Warm-Up).",
        ],
        figs: ["NEWANAT p. 90", "NEWANAT p. 94", "NEWANAT p. 98"],
      },
      {
        t: "Aquecimento geral × específico",
        itens: [
          "Geral: ~5 min de atividade aeróbia leve (trote, corda, bicicleta) para elevar FC, fluxo e temperatura (NSCA cap. 15). BBBEG usa 5–10 min de bicicleta, corrida ou escada em intensidade leve a moderada; antes de pernas, 10–15 min de transport ou esteira (BBBEG — Warm up / Squats).",
          "Específico: movimentos que reproduzem o gesto do treino, com ensaio técnico; o modelo tradicional colocava alongamento estático entre as duas fases, hoje substituído por alongamento dinâmico (NSCA cap. 15).",
          "Ombro: aquecer com cargas leves antes de supino e desenvolvimento (NSCA cap. 2); BBBEG sugere rotações externas e desenvolvimento com elástico de baixa resistência para quem tem dor no ombro (BBBEG — Warming up with the resistance band).",
        ],
      },
      {
        t: "Séries de aproximação",
        itens: [
          "Modelo NSCA (do protocolo de 1RM, adaptável ao treino): 5–10 repetições leves, 1 min; carga para 3–5 repetições (+5–10% nos superiores, +10–20% nos inferiores), 2 min; carga para 2–3 repetições, 2–4 min; então as séries de trabalho (NSCA cap. 18, fig. 18.8).",
          "Antes de teste de resistência no supino: 5–10 repetições com carga leve a moderada (NSCA cap. 14).",
          "Pirâmide de BBBEG: 2 séries mais leves antes da principal (ex.: 12 repetições com ~35% da carga de trabalho, 10 com ~60%, depois a série principal) (BBBEG — Warm up).",
          "W90: séries de aquecimento e de volta à calma sempre com repetições altas (≥ 15) (W90 cap. 5).",
          "Aproximação não é série de trabalho: as tabelas de volume da NSCA não contam séries de aquecimento; evite fadiga — excesso de aproximação compromete o teste ou o treino (NSCA cap. 18).",
        ],
      },
      {
        t: "Alongamento no aquecimento",
        itens: [
          "Alongamento estático antes do treino pode reduzir força, potência, velocidade, tempo de reação e resistência de força (NSCA cap. 15; NEWANAT — Pre-Training Warm-Up).",
          "Revisão citada pela NSCA: estáticos curtos não prejudicam, a menos que mantidos por > 60 s; outra mostra que mesmo < 45 s deixam pequeno déficit. Se usar estático (esportes de grande amplitude, como ginástica e lutas), faça depois atividade mais intensa para anular o efeito (NSCA cap. 15).",
          "Alongamento dinâmico/mobilizador é o mais funcional; balístico é mais avançado e de maior risco, reservado a experientes (NEWANAT — Pre-Training Warm-Up).",
          "Rolo de liberação: ~1 min antes de esforço de potência melhorou o desempenho, enquanto 5 min o reduziram (FOUND cap. 9).",
          "PAPE (potencialização pós-ativação): esforço curto e intenso pode melhorar o desempenho imediato, mas também gera fadiga — a resposta é individual (NSCA cap. 15).",
        ],
      },
      {
        t: "Volta à calma",
        itens: [
          "Permite a transição fisiológica ao repouso; após esforços que elevam muito a FC, não sentar nem deitar — movimento leve e alongamento suave aceleram a recuperação (NSCA cap. 13; NEWANAT — Post-Training Cool-Down).",
          "Antigamente se atribuía ao desaquecimento a prevenção de lesões e de dor muscular tardia; estudos recentes não confirmam (NEWANAT — Post-Training Cool-Down).",
          "Proposta prática: 5–10 min com alongamentos estáticos dos grupos trabalhados e relaxamento; estático de 15–30 s (30 s com melhor relação benefício/tempo) na intensidade de desconforto leve, nunca dor (NEWANAT — Post-Training Cool-Down; NSCA cap. 15).",
          "Esteira ou ergômetro: 3–5 min reduzindo a velocidade para evitar represamento venoso nos membros inferiores (NSCA cap. 21).",
        ],
        figs: ["NEWANAT p. 427"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Aquecimento com carga crescente",
        texto:
          "BBBEG (pirâmide com 2 séries leves antes da principal + aquecimento geral de 5–10 min) e W90 (aquecimento com repetições altas) coincidem com a NSCA na lógica geral → específico e na progressão de carga até a série de trabalho.",
        fontes: ["BBBEG", "W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Alongamento entre séries",
        texto:
          "W90 recomenda alongar entre séries (inclusive isquiotibiais) para 'prevenir lesão' e 'modelar o ventre muscular'; a NSCA não encontra ligação consistente entre alongamento e prevenção de lesão e alerta que estático prolongado reduz força na sequência.",
        fontes: ["W90", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Treino comum: 10 min RAMP + 2–3 séries de aproximação no primeiro multiarticular.",
        "Exercícios seguintes do mesmo segmento: 1 série de aproximação basta.",
      ],
      seguranca: [
        "Aquecimento longo e específico antes de 1RM e de cargas máximas.",
        "Aquecer bem o ombro antes de supino e desenvolvimento.",
      ],
      pode: [
        "Usar rolo de liberação por ~1 min por região antes do treino.",
        "Alongamento estático curto seguido de atividade dinâmica em quem precisa de amplitude.",
      ],
      naoPode: [
        "Começar direto pela carga de trabalho.",
        "Alongamento estático > 60 s por grupo antes de força ou potência.",
        "Encerrar o aquecimento mais de 15 min antes da parte principal.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 15 (Performance Preparation — Warm-Up; stretching); cap. 18 (fig. 18.8); caps. 2, 13, 14, 21" },
      { f: "NEWANAT", ref: "Parte 1 — Basic Workout Structure (p. 74); Pre-Training Warm-Up (pp. 82–100); Post-Training Cool-Down (pp. 425–428 do PDF)" },
      { f: "BBBEG", ref: "Warm up; Warming up with the resistance band (pp. 15–18 do PDF)" },
      { f: "W90", ref: "cap. 5 (p. 52 do PDF)" },
      { f: "FOUND", ref: "cap. 9 (Recovery, p. 68 do PDF)" },
    ],
  },

  // ───────────────────────────── TÉCNICA ─────────────────────────────
  {
    id: "m-tecnica-basicos",
    titulo: "Técnica dos levantamentos básicos",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Técnica",
    resumo:
      "Agachamento, levantamento terra, supino, desenvolvimento e remada curvada compartilham fundamentos: pegada correta, base estável, coluna neutra, amplitude completa, expiração no ponto de maior dificuldade e Valsalva breve apenas em treinados com carga alta. Cinto só nas séries próximas do máximo em exercícios que carregam a coluna; exercícios sobre o rosto, nas costas ou acima da cabeça exigem auxiliar.",
    tags: ["técnica", "agachamento", "agachamento livre", "levantamento terra", "supino reto", "desenvolvimento", "remada curvada", "pegada pronada", "pegada supinada", "pegada alternada", "pegada gancho", "cinco pontos de contato", "manobra de Valsalva", "respiração", "cinto", "auxílio", "spotting", "coluna neutra"],
    secoes: [
      {
        t: "Pegadas e base",
        itens: [
          "Pronada (palmas para baixo), supinada (palmas para cima), neutra (como num aperto de mão), alternada (uma de cada) e gancho (polegar sob indicador e médio, para exercícios de potência). Polegar envolvendo a barra = pegada fechada; sem envolver = aberta/falsa (NSCA cap. 16).",
          "Largura: na maioria dos exercícios, mãos na largura dos ombros, barra equilibrada (NSCA cap. 16).",
          "Em pé: pés um pouco além da largura do quadril, calcanhar e antepé no chão (NSCA cap. 16).",
          "Deitado ou sentado no banco — 5 pontos de contato: cabeça, ombros e parte alta das costas, glúteos, pé direito e pé esquerdo (NSCA cap. 16).",
          "Máquinas: alinhar o eixo da articulação com o eixo da máquina (ex.: joelho alinhado na cadeira extensora) (NSCA cap. 16).",
        ],
        figs: ["NSCA p. 950"],
      },
      {
        t: "Respiração, Valsalva e cinto",
        itens: [
          "Regra geral: expirar ao passar pelo ponto de maior dificuldade (logo após a transição excêntrica→concêntrica) e inspirar na fase menos exigente (NSCA cap. 16).",
          "Valsalva (expiração contra a glote fechada) aumenta a rigidez do tronco, protege o alinhamento vertebral e reduz a compressão discal; útil a treinados em exercícios estruturais pesados. Riscos: tontura, desorientação, pressão arterial muito alta e síncope — a apneia deve durar só 1–2 s; a PA pode triplicar (NSCA cap. 16).",
          "Pressão intra-abdominal pode ser gerada sem fechar a glote (contraindo diafragma e abdome com a via aérea aberta) — forma mais segura para a maioria (NSCA cap. 2).",
          "Cinto: nas séries próximas do máximo em exercícios que estressam a lombar (agachamento, terra). Dispensável em exercícios que não carregam a lombar (rosca, puxada) e em séries leves; uso constante priva o abdome de estímulo (NSCA caps. 2 e 16).",
          "Joelheiras pesadas: ajudam por efeito mola (≈ 110 N a mais no agachamento), não há evidência de que previnam lesão e há relato de lesão de pele e condromalácia — limitar às séries mais pesadas (NSCA cap. 2).",
        ],
      },
      {
        t: "Agachamento livre (barra nas costas)",
        itens: [
          "Barra baixa (sobre o deltoide posterior, no meio do trapézio, pegada mais larga) ou alta (acima do deltoide posterior, na base do pescoço, pegada pouco além dos ombros); cotovelos elevados formando 'prateleira', peito aberto (NSCA cap. 16).",
          "Pés na largura dos ombros ou mais, pontas levemente para fora (NSCA cap. 16).",
          "Descida: quadril e joelho flexionam juntos com ângulo tronco–solo quase constante; calcanhares no chão e joelhos alinhados com os pés; profundidade até a coxa paralela ao solo, ou até o tronco começar a arredondar ou o calcanhar subir (NSCA cap. 16).",
          "Subida: estender quadril e joelho na mesma velocidade, sem inclinar mais o tronco nem arredondar as costas (NSCA cap. 16).",
          "Erros: calcanhar subindo, tronco caindo à frente, coluna arredondando, joelhos entrando (adução) ou abrindo (abdução) (NSCA cap. 16).",
          "Auxílio: dois auxiliares, um em cada ponta da barra, ou rack com barras de segurança na altura certa (NSCA cap. 16).",
        ],
        figs: ["NSCA p. 1010", "NEWANAT p. 183"],
      },
      {
        t: "Levantamento terra",
        itens: [
          "Pés entre a largura do quadril e dos ombros, barra ~3 cm à frente da tíbia sobre o antepé; pegada pronada fechada pouco além dos ombros, por fora dos joelhos — alternada se a carga não permitir (NSCA cap. 16).",
          "Posição inicial: quadril abaixo dos ombros, coluna neutra ou levemente estendida, escápulas deprimidas e retraídas, peito aberto, ombros sobre ou um pouco à frente da barra, calcanhares no chão (NSCA cap. 16).",
          "Subida: estender joelho e quadril mantendo o ângulo do tronco — o quadril não sobe antes dos ombros; barra raspando a tíbia; passada a linha dos joelhos, levar o quadril à frente até ficar ereto (NSCA cap. 16).",
          "Descida controlada com coluna neutra (NSCA cap. 16).",
          "Erros: barra se afastando do corpo; não completar o bloqueio final (NSCA cap. 16).",
        ],
        figs: ["NSCA p. 1038", "NEWANAT p. 209"],
      },
      {
        t: "Supino reto com barra",
        itens: [
          "5 pontos de contato; olhos abaixo da barra no suporte; pegada pronada fechada pouco além da largura dos ombros (NSCA cap. 16).",
          "Descer até tocar o peito na altura dos mamilos, punhos firmes e antebraços perpendiculares ao solo e paralelos entre si; subir levemente para trás até a extensão completa (NSCA cap. 16).",
          "Não arquear a lombar nem levantar o peito para buscar a barra (NSCA cap. 16).",
          "Erros: quicar a barra no peito, tirar o quadril do banco, pegada sem polegar (NSCA cap. 16).",
          "Auxiliar na cabeceira, pegada alternada por dentro das mãos do praticante, mãos perto mas sem tocar a barra; com halteres, segurar o antebraço junto ao punho, nunca o cotovelo (NSCA cap. 16).",
        ],
        figs: ["NSCA p. 991", "NEWANAT p. 310", "NEWANAT p. 311"],
      },
      {
        t: "Desenvolvimento com barra",
        itens: [
          "Sentado (banco vertical, 5 pontos de contato) ou em pé; pegada pronada pouco além dos ombros (NSCA cap. 16; NEWANAT — Barbell standing shoulder press).",
          "Descer até tocar clavículas e deltoides anteriores, estendendo levemente o pescoço para a barra passar à frente do rosto; subir até a extensão completa dos cotovelos (NSCA cap. 16).",
          "Punhos firmes, antebraços paralelos; não arquear a lombar nem sair do banco — hiperlordose é o erro mais comum (NSCA cap. 16).",
          "Em pé: escápulas deprimidas, abdome contraído, calcanhares no chão; depois de dominar a técnica, pode-se aumentar a velocidade para ênfase em potência (NEWANAT — Barbell standing shoulder press).",
        ],
        figs: ["NSCA p. 1051"],
      },
      {
        t: "Remada curvada com barra",
        itens: [
          "Tirar a barra do chão como no terra; pegada pronada mais larga que os ombros (NSCA cap. 16).",
          "Pés na largura dos ombros, joelhos levemente flexionados, tronco inclinado um pouco acima da horizontal, coluna neutra, olhar um pouco à frente dos pés (NSCA cap. 16).",
          "Puxar até tocar a parte baixa do peito ou alta do abdome, sem dar tranco com o tronco; descer mantendo tronco e joelhos fixos (NSCA cap. 16).",
          "Erros: tranco/extensão do tronco, travar joelhos, ficar na ponta dos pés, arredondar a parte alta das costas (NSCA cap. 16).",
        ],
        figs: ["NSCA p. 970", "NEWANAT p. 342"],
      },
      {
        t: "Amplitude, velocidade e auxílio (spotting)",
        itens: [
          "Amplitude completa maximiza o efeito do exercício e mantém a flexibilidade; repetições lentas e controladas facilitam alcançá-la. Exceções: a coluna não deve fletir no agachamento (NSCA cap. 16).",
          "Precisam de auxiliar: exercícios acima da cabeça, com barra nas costas ou à frente dos ombros e sobre o rosto (supino, tríceps testa) — de preferência dentro do rack com as barras de segurança. O auxiliar deve ser pelo menos tão forte e alto quanto o praticante (NSCA cap. 16).",
          "Exercícios de potência (arremesso, arranco) não se auxiliam: ensine a soltar a barra — à frente, empurrar e largar; atrás, soltar e saltar à frente (NSCA cap. 16).",
          "Combinar antes: número de repetições, como será a retirada da barra e o sinal de 'pega'. O auxiliar só ajuda o suficiente para vencer o ponto difícil; o praticante acompanha a barra até ela ser recolocada (NSCA cap. 16).",
          "Um auxiliar é preferível se der conta da carga; mais auxiliares aumentam o risco de erro de sincronia (NSCA cap. 16).",
        ],
        figs: ["NSCA p. 959"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Profundidade do agachamento e joelhos à frente dos pés",
        texto:
          "NEWANAT orienta parar por volta de 90° de flexão do joelho, antes da coxa paralela, e não deixar o joelho passar a linha dos dedos; W90 e BBBEG também dizem que os joelhos não devem ultrapassar os dedos. A NSCA desce até a coxa paralela (limitada por arredondamento do tronco ou calcanhar saindo do chão), exige apenas joelhos alinhados com os pés e afirma que agachamento profundo com carga não está necessariamente associado a lesão lombar.",
        fontes: ["NEWANAT", "W90", "BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Prender a respiração",
        texto:
          "W90 manda nunca prender a respiração (risco de síncope, hemorragia retiniana); a NSCA concorda para a maioria, mas admite Valsalva de 1–2 s em treinados nos exercícios estruturais pesados para proteger a coluna.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Fase da inspiração no terra e na remada",
        texto:
          "NEWANAT sugere inspirar na subida do levantamento terra (para aumentar a pressão intra-abdominal) e na fase de puxada da remada; a NSCA orienta expirar ao passar pelo ponto difícil da fase concêntrica e inspirar na excêntrica, ou breve Valsalva em treinados.",
        fontes: ["NEWANAT", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Curvatura lombar",
        texto:
          "W90 diz 'nunca arqueie as costas'; a NSCA recomenda manter a lordose lombar fisiológica (levemente arqueada/neutra), condenando apenas o arredondamento e a hiperextensão extrema.",
        fontes: ["W90", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Dominar a técnica com carga leve antes de aumentar peso (NEWANAT; NSCA).",
        "Progressão de variantes: agachamento livre → goblet/frontal → agachamento com barra nas costas.",
      ],
      seguranca: [
        "Rack com barras de segurança em agachamento, supino e desenvolvimento quando treinar sem auxiliar.",
        "Valsalva curto (1–2 s) e só em treinados; evitar em hipertensos e idosos.",
        "Cinto apenas em séries próximas do máximo.",
      ],
      pode: [
        "Agachar até a coxa paralela se o tronco não arredonda e o calcanhar fica no chão.",
        "Usar pegada alternada no terra com carga alta.",
      ],
      naoPode: [
        "Quicar a barra no peito ou tirar o quadril do banco no supino.",
        "Arredondar a coluna no terra e na remada curvada.",
        "Auxiliar exercícios de potência.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 16 (Exercise Technique for Free Weight and Machine Training: fundamentos, auxílio, checklists de remada curvada, supino, agachamento, terra, desenvolvimento); cap. 2 (Joint Biomechanics)" },
      { f: "NEWANAT", ref: "Back squat (pp. 180–184), Barbell standing shoulder press (pp. 195–198), Dead lift (pp. 206–210), Barbell bench press (pp. 309–313), Barbell bent-over rows (pp. 340–343 do PDF)" },
      { f: "W90", ref: "cap. 2 (Breathing, Proper Form; pp. 21–22 do PDF)" },
      { f: "BBBEG", ref: "Squats (pp. 38–39 do PDF)" },
    ],
  },

  // ───────────────────────────── SEGURANÇA ─────────────────────────────
  {
    id: "m-seguranca-lesoes",
    titulo: "Segurança e lesões na musculação",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Segurança",
    resumo:
      "A musculação tem uma das menores taxas de lesão entre atividades físicas (~4 por 1.000 h). As regiões mais vulneráveis são a lombar (disco L4–L5/L5–S1), o ombro (impacto, tendinopatia do manguito) e o joelho (tendinopatia patelar por carga mal progredida). A prevenção passa por técnica, progressão, recuperação e reconhecimento de sinais de alarme — incluindo rabdomiólise e supertreinamento.",
    tags: ["lesões", "segurança", "lombalgia", "hérnia de disco", "ombro", "impacto", "manguito rotador", "tendinopatia patelar", "estiramento", "rabdomiólise", "supertreinamento", "overtraining", "overreaching", "sinais de alerta", "retorno ao treino", "cicatrização", "dor muscular tardia"],
    secoes: [
      {
        t: "Risco em perspectiva",
        itens: [
          "Taxa de lesão: maior nos esportes coletivos, intermediária na corrida e aeróbica, menor em ciclismo, caminhada e musculação (≈ 4 lesões por 1.000 h). Em jogadores universitários de futebol americano: 0,35 lesão ligada à musculação por 100 atletas por temporada (NSCA cap. 2).",
          "Strongman (virada de pneu, yoke, pedras) tem taxas maiores que levantamento olímpico, powerlifting e fisiculturismo (NSCA cap. 17).",
          "Causas de lesão por sobrecarga: erros de programa (volume excessivo), superfície inadequada, técnica e controle motor ruins, flexibilidade reduzida, desalinhamento (NSCA cap. 23). Descuido e desatenção na sala de musculação também são causa frequente (FOUND cap. 4).",
        ],
      },
      {
        t: "Lesões por região e mecanismos",
        tabela: {
          cab: ["Região", "Mecanismo", "Prevenção"],
          linhas: [
            ["Coluna lombar", "85–90% das hérnias em L4–L5 ou L5–S1; tronco inclinado com carga gera grande torque, e os eretores (braço de alavanca ~5 cm) exercem forças > 10 vezes a carga; coluna fletida comprime a porção anterior do disco", "Coluna neutra (lordose fisiológica); pressão intra-abdominal; cinto só no quase-máximo; progressão gradual da força do tronco (NSCA cap. 2)"],
            ["Ombro", "Grande mobilidade e pouca congruência; estruturas se impactam → tendinite e degeneração; cargas altas podem romper ligamentos, músculos e tendões; risco maior em supino e desenvolvimento", "Aquecer com cargas leves; programa equilibrado em todos os movimentos do ombro (NSCA cap. 2)"],
            ["Joelho", "Patela e tendão patelar sob forças repetidas; tendinite decorre de volume e intensidade sem progressão, não do exercício em si", "Progressão adequada de carga, volume e recuperação; joelheiras só nas séries mais pesadas (NSCA cap. 2)"],
            ["Cotovelo e punho", "Raras na musculação (relatos de ruptura do tendão do tríceps e do bíceps distal); preocupação maior com a fise em jovens", "Técnica e supervisão; evitar levantamentos acima da cabeça sem supervisão em jovens (NSCA cap. 2)"],
            ["Músculo", "Estiramento por trauma indireto: grau 1 (contração forte e dolorosa), grau 2 (fraca e dolorosa), grau 3 (ruptura completa, fraca e indolor)", "Aquecimento, progressão; tratamento conforme o grau (NSCA cap. 23)"],
          ],
        },
      },
      {
        t: "Prevenção na sala de musculação",
        itens: [
          "Liberação pré-participação, orientação sobre uso de equipamentos e auxílio, supervisão (NSCA cap. 26).",
          "Técnica antes de carga; amplitude e coluna neutra; auxiliar ou rack nos exercícios de risco (NSCA caps. 2 e 16).",
          "Progressão: aumentos de volume > 30% elevam o risco de supertreinamento; evitar falha sistemática (NSCA cap. 24).",
          "Cuidado com exercícios de força fora do rack (avanço, subida no banco) com carga alta — apenas treinados, com auxiliar experiente (NSCA cap. 16).",
          "Em jovens, a lesão de fise relatada ocorreu com levantamentos pesados acima da cabeça sem supervisão; nenhum estudo prospectivo que seguiu as diretrizes registrou fratura de fise (NSCA cap. 7).",
          "Treinando sozinho em casa: levantar só o que controla e manter o telefone ao alcance (W90 cap. 4).",
        ],
      },
      {
        t: "Sinais de alerta para interromper",
        itens: [
          "Cardiovasculares: dor, pressão ou desconforto no peito, tontura, confusão, palidez fria e pegajosa, pulso irregular, dispneia ou taquicardia desproporcionais; perda de consciência = atendimento imediato (NSCA cap. 13).",
          "Rabdomiólise: dor e fraqueza musculares intensas, urina escura (cor de refrigerante de cola), edema e dor à palpação, náusea, vômito, confusão. Conduta: parar, deitar, hidratar, monitorar e encaminhar com urgência. Prevenção: não impor volume, intensidade ou duração excessivos ou não habituais (NSCA cap. 23).",
          "Musculoesqueléticos: dor articular ou óssea persistente; sensação de pinçamento ou queimação durante alongamento ou liberação — parar (NSCA cap. 13; FOUND cap. 9).",
          "Calor: evitar esforço extremo com calor e umidade altos; risco maior de doença por calor quando desidratado (NSCA caps. 10 e 13).",
        ],
      },
      {
        t: "Supertreinamento (overtraining)",
        itens: [
          "Sobrecarga funcional (functional overreaching): queda transitória de desempenho recuperada em dias a semanas, com supercompensação — estratégia deliberada de muitos treinadores (NSCA cap. 24).",
          "Sobrecarga não funcional: fadiga maior, recuperação mais longa e nenhum ganho — só volta ao basal (NSCA cap. 24).",
          "Síndrome de supertreinamento: queda de desempenho de longo prazo, com ou sem sinais fisiológicos e psicológicos, cuja recuperação leva semanas a meses. Compartilha sintomas com depressão e com a deficiência energética relativa no esporte (RED-S) (NSCA cap. 24).",
          "Marcadores sensíveis e precoces (≈ 1 semana): potência e velocidade no resistido, cinética do salto, autoconfiança; o 1RM é dos últimos a cair (NSCA cap. 24, tab. 24.1).",
          "Evitar: dias de descanso, sessões não excessivamente longas, aumentos de volume ≤ 30%, periodização e variação, evitar falha excessiva, coordenar com outros estressores, sono, dieta adequada (energia, proteína, glicogênio, líquidos), monitorar carga interna e externa (NSCA cap. 24).",
          "Tratamento: reduzir ou suspender o treino é obrigatório — é a estratégia com evidência mais forte, junto com polimento e sono de qualidade (NSCA cap. 24, tab. 24.4).",
        ],
      },
      {
        t: "Retorno após lesão",
        itens: [
          "Fases da cicatrização: inflamatória (dor, edema, rubor; em geral até 72 h após lesão aguda), reparo fibroblástico (de ~72 h até 2 meses; colágeno tipo III desorganizado e mais fraco) e maturação–remodelação (pode começar em poucas semanas e durar meses a anos; colágeno tipo I alinhado pela carga) (NSCA cap. 23, tab. 23.1).",
          "Edema inibe a ativação muscular e leva a fraqueza e atrofia — controle do edema e movimento indolor na fase aguda (NSCA cap. 23).",
          "Crioterapia: indicada na fase inflamatória aguda (estratégia POLICE); 15 min bastam. Após o exercício reduz sintomas de dor tardia, mas pode diminuir IGF e síntese proteica, prejudicando a adaptação (NSCA cap. 23).",
          "Progressão por critérios (amplitude, força comparada ao lado não lesado, movimento indolor), não por datas fixas; o profissional de força trabalha com a equipe médica e registra a evolução (NSCA cap. 23).",
          "O tecido remodelado não fica tão forte quanto o original — progressão de carga é parte da cicatrização (NSCA cap. 23).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Dor muscular tardia como objetivo",
        texto:
          "W90 descreve a DOMS como sinal de que o músculo foi 'danificado' e vai crescer e trata a sua ausência como sinal de treino fácil; a NSCA trata dano muscular excessivo como risco (rabdomiólise em volume/intensidade não habituais) e não usa DOMS para dosar o treino.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Técnica como principal prevenção",
        texto:
          "W90 (lesão muda o corpo para sempre; nunca iniciar exercício sem conhecer a técnica), NEWANAT (forma correta antes de progredir) e FOUND (técnica ruim é a principal causa de lesão em jovens e adultos) coincidem com a NSCA.",
        fontes: ["W90", "NEWANAT", "FOUND", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Treinar doente ou cansado",
        texto:
          "BBBEG aconselha adiar o treino se doente ou muito cansado, mas nunca adiar duas vezes seguidas 'para não estagnar'; a NSCA não impõe esse limite e coloca a redução do treino como obrigatória diante de sinais de supertreinamento.",
        fontes: ["BBBEG", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Volume semanal sobe de forma gradual (≤ 30% de uma vez) e com semanas de descarga.",
        "Após lesão, progredir por critérios funcionais e de dor.",
      ],
      seguranca: [
        "Parar e encaminhar diante de dor torácica, síncope, dispneia desproporcional ou urina escura com dor muscular intensa.",
        "Iniciantes e quem volta de pausa: evitar sessões longas, à falha e com volume alto (risco de rabdomiólise).",
      ],
      pode: [
        "Manter treino de segmentos não lesados durante a reabilitação.",
        "Usar crioterapia na fase aguda de uma lesão.",
      ],
      naoPode: [
        "Treinar 'com dor' articular persistente.",
        "Usar gelo de rotina após todo treino quando o objetivo é hipertrofia.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 2 (Joint Biomechanics: Concerns in Resistance Training); cap. 13 (Health and Safety); cap. 23 (Rehabilitation, Reconditioning, and Medical Issues, tab. 23.1); cap. 24 (Overreaching, Overtraining, and Recovery, tab. 24.1 e 24.4); caps. 7, 16, 17, 26" },
      { f: "W90", ref: "caps. 1 e 4 (pp. 15–18 e 36–38 do PDF)" },
      { f: "FOUND", ref: "caps. 4, 8 e 9 (pp. 36, 62–68 do PDF)" },
      { f: "NEWANAT", ref: "Parte 1 — Progressive Overload (p. 53 do PDF)" },
      { f: "BBBEG", ref: "Training on an empty stomach (p. 13 do PDF)" },
    ],
  },

  // ───────────────────────────── RECUPERAÇÃO ─────────────────────────────
  {
    id: "m-recuperacao-nutricao",
    titulo: "Recuperação, sono e nutrição para quem treina",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Recuperação",
    resumo:
      "A adaptação acontece no intervalo entre as sessões: sono, energia e proteína suficientes valem mais que qualquer recurso de recuperação. A NSCA recomenda 1,4–2,0 g/kg/dia de proteína para quem treina força (1,6–2,2 para ganhar massa; 1,8–2,7 em déficit calórico), 20–40 g por refeição a cada 3–4 h e hidratação para perder menos de 2% do peso. Creatina é o suplemento com melhor evidência; cafeína é ergogênica a 3–9 mg/kg.",
    tags: ["recuperação", "sono", "nutrição", "proteína", "g/kg", "leucina", "carboidrato", "janela anabólica", "timing", "hidratação", "desidratação", "creatina", "cafeína", "beta-alanina", "bicarbonato", "HMB", "whey", "ganho de massa", "perda de gordura", "rolo de liberação", "massagem"],
    secoes: [
      {
        t: "Recuperação: o que tem evidência",
        tabela: {
          cab: ["Estratégia", "Força da evidência (NSCA)"],
          linhas: [
            ["Ajustar o programa (menos volume, frequência ou intensidade; pausa)", "Muito forte"],
            ["Polimento (taper)", "Forte"],
            ["Sono de qualidade", "Forte"],
            ["Carboidrato", "Promissora"],
            ["Intervenções de atenção plena (mindfulness)", "Promissora"],
            ["Rolo vibratório, liberação miofascial, roupas de compressão, hidratação", "Possível"],
            ["Proteína, BCAA, nitratos, glutamina, vitaminas", "Possível"],
            ["Massagem", "Inconclusiva"],
            ["Repouso no leito", "Bom para lesão, ruim para condicionamento"],
          ],
        },
        texto: "Recuperação de supertreinamento/overreaching (NSCA cap. 24, tab. 24.4).",
      },
      {
        t: "Sono e recuperação ativa",
        itens: [
          "Sono curto é fator de risco reconhecido para lesão; muitos atletas dormem menos que o adequado para a idade, e < 7 h/noite é compatível com privação de sono (NSCA cap. 8).",
          "W90 pede pelo menos 8 h por noite (W90 cap. 7); BBBEG lembra que a falta de sono reduz a testosterona (BBBEG — Testosterone levels).",
          "Recuperação em três níveis: primária (alimentação, hidratação, sono, saúde mental), secundária (fisioterapeuta, massoterapeuta, psicólogo) e terciária (autoliberação, alongamento, meditação) (FOUND cap. 9).",
          "Respiração diafragmática reduz cortisol e favorece a melatonina; 5–30 min de alongamento ou rolo antes de dormir e ao acordar ajudam o praticante propenso a lesões (FOUND caps. 8–9).",
          "Recuperação ativa nos dias de folga: caminhada rápida ou bicicleta leve (W90 cap. 4).",
        ],
      },
      {
        t: "Proteína",
        tabela: {
          cab: ["Situação", "Proteína (g/kg/dia)"],
          linhas: [
            ["Atletas em geral (conforme o esporte)", "1,2–2,0"],
            ["Força e velocidade (inclusive com componente aeróbio)", "1,4–2,0"],
            ["Ganho de massa (superávit calórico)", "1,6–2,2"],
            ["Perda de gordura preservando massa magra (déficit ~500 kcal/dia)", "1,8–2,7 (≈ 2,3–3,1 g/kg de massa magra)"],
          ],
        },
        texto:
          "Por refeição: 20–40 g a cada 3–4 h (adultos ≥ 20–30 g de proteína rica em leucina). Após o treino: jovens ≥ 20–50 g de proteína de alta qualidade com 2–3 g de leucina; idosos ≥ 40 g. Ingestões de até 2,8 g/kg não alteraram a função renal em atletas, mas excesso desloca carboidrato e gordura da dieta (NSCA caps. 10 e 11).",
      },
      {
        t: "Timing, energia e carboidrato",
        itens: [
          "O treino resistido aumenta a sensibilidade muscular aos aminoácidos por 24–48 h; a refeição tem efeito anabólico de ~3–5 h — distribuir proteína ao longo do dia importa mais que a 'janela' (NSCA cap. 11).",
          "Treino em jejum (manhã ou > 3 h sem refeição proteica): proteína em até 30 min após a sessão. Treino alimentado: a janela é bem mais longa (NSCA cap. 11).",
          "Força/velocidade: 5–6 g/kg/dia de carboidrato nos períodos de treino mais intenso; 30–100 g de carboidrato após exercício que causa dano muscular reduzem a degradação proteica (NSCA cap. 11).",
          "Ganho de massa: aumentar calorias, frequência de refeições e alimentos densos; com 15–25% das calorias como proteína, ~45% do excedente virou massa magra, contra 95% virando gordura com 5% de proteína (NSCA cap. 11).",
          "Perda de gordura: dietas pobres em carboidrato ou em gordura funcionam igualmente se houver déficit; adesão e total calórico são o que prediz sucesso; meta inicial em sobrepeso/obesidade: 10% do peso em 6 meses (NSCA cap. 11).",
          "Exercício aeróbio seguido de musculação: proteína/carboidrato entre as duas sessões reduzem a degradação muscular (NSCA cap. 11).",
        ],
      },
      {
        t: "Hidratação",
        itens: [
          "Começar hidratado e perder < 2% do peso corporal durante o exercício; repor eletrólitos (NSCA cap. 10).",
          "Pesar antes e depois para individualizar; sede não é guia confiável em quem sua muito ou treina no calor (NSCA cap. 10).",
          "Atividade prolongada no calor: bebida com 460–690 mg de sódio/L, 78–195 mg de potássio/L e 5–10% de carboidrato; líquidos a 10–15 °C (NSCA cap. 10).",
          "Reidratação rápida (< 12 h até a próxima sessão): ~1,5 L de líquido com eletrólitos por kg de peso perdido (NSCA cap. 10).",
          "Beber só água em grande volume em esforços longos pode causar hiponatremia (NSCA cap. 10).",
        ],
      },
      {
        t: "Suplementos com evidência (NSCA)",
        tabela: {
          cab: ["Suplemento", "Efeito", "Uso"],
          linhas: [
            ["Creatina monoidratada", "↑ força máxima, potência, massa magra e sprint em treinados e não treinados; nenhum outro suplemento tem o mesmo nível de evidência; ganho de 0,5–1,8 kg em semanas a meses", "Carga 20–25 g/dia (ou 0,3 g/kg) por 5 dias, depois 2 g/dia (0,03 g/kg); sem carga, a saturação leva ~30 dias. Sem disfunção renal em até 5 anos; desconforto GI ocasional na fase de carga"],
            ["Cafeína", "Ergogênica em endurance, ↓ percepção de esforço, ↑ alerta; efeito em força/potência menos claro", "3–9 mg/kg ~60 min antes; sem benefício extra ≥ 9 mg/kg, onde aumentam os efeitos adversos (ansiedade, insônia, tremor, arritmia)"],
            ["β-alanina", "Útil em esforços de alta intensidade > 60 s, repetidos; não melhora força máxima", "—"],
            ["Bicarbonato de sódio", "Melhora desempenho de alta intensidade", "Desconforto gastrointestinal frequente"],
            ["HMB", "Mais eficaz em treinados com programa intenso e volumoso", "—"],
            ["Aminoácidos essenciais / leucina", "Estimulam síntese proteica", "Dentro da meta proteica"],
            ["Arginina", "Não aumenta óxido nítrico nem fluxo em saudáveis", "Não recomendada"],
          ],
        },
        texto: "Resumo do cap. 12 da NSCA. Atenção a contaminação e substâncias proibidas em produtos não certificados (NSCA cap. 12).",
      },
      {
        t: "O que W90 e BBBEG propõem",
        itens: [
          "W90: mão como medida da porção (proteína do tamanho e espessura da palma; carboidrato na mão em concha; vegetais à vontade); 2.200–2.400 kcal para mulheres e 2.600–2.800 kcal para homens ao ganhar massa; 2,2 g/kg de proteína 'para força máxima'; refeição 30–60 min antes do treino; refeição pós-treino em até 20 min; na fase final, −200 kcal/dia para perder ~0,45 kg/semana (W90 caps. 3–7).",
          "W90 cita como suplementos úteis whey/proteína em pó, glutamina, BCAA, creatina e multivitamínico, introduzidos um de cada vez (W90 cap. 3).",
          "BBBEG: dieta rica em proteína; ~30 g de proteína em pó após o treino e antes de dormir; carboidratos complexos e menos açúcar refinado; considera a dieta equilibrada suficiente e o suplemento opcional; sugere comprar produtos de fabricante confiável (BBBEG — Nutrition / Supplements).",
          "BBBEG: evitar comer nas 2 h antes do treino e evitar cafeína pré-treino, salvo cansaço (BBBEG — Training on an empty stomach).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Janela pós-treino",
        texto:
          "W90 exige a refeição pós-treino em até 20 min; a NSCA restringe a janela curta (30 min) a quem treinou em jejum e considera a distribuição diária da proteína mais importante.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Meta de proteína",
        texto:
          "Os 2,2 g/kg do W90 coincidem com o teto da faixa da NSCA para ganho de massa (1,6–2,2 g/kg); os ~30 g por dose de BBBEG ficam dentro dos 20–40 g por refeição da NSCA.",
        fontes: ["W90", "BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Cafeína antes do treino",
        texto:
          "BBBEG recomenda evitar cafeína antes do treino (seria 'uma sobrecarga'); a NSCA a classifica como ergogênica em 3–9 mg/kg cerca de 60 min antes, com efeitos adversos acima de 9 mg/kg.",
        fontes: ["BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Eficácia da creatina",
        texto:
          "BBBEG diz que a creatina 'funcionaria em uma a cada duas pessoas' e destaca retenção hídrica; a NSCA a considera o suplemento de maior evidência para força, potência e massa magra, com ganho de peso majoritariamente de massa livre de gordura.",
        fontes: ["BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Glutamina e BCAA",
        texto:
          "W90 lista glutamina e BCAA entre suplementos que melhoram a recuperação; a NSCA classifica ambos apenas como 'possíveis' e prioriza atingir a meta proteica total.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "'Coma o que quiser + proteína em pó'",
        texto:
          "BBBEG defende comer livremente e complementar com proteína em pó após o treino e ao deitar; a NSCA recomenda individualizar com nutricionista esportivo e mostra melhor ganho de massa magra com aconselhamento dietético.",
        fontes: ["BBBEG", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Ganho de massa: superávit modesto + 1,6–2,2 g/kg de proteína; reavaliar composição corporal a cada bloco.",
        "Perda de gordura: déficit ~500 kcal/dia, proteína 1,8–2,7 g/kg e manutenção do treino de força.",
      ],
      seguranca: [
        "Cafeína: não passar de 9 mg/kg; cuidado com energéticos combinados a outros estimulantes.",
        "Suplementos sem certificação podem conter substâncias proibidas.",
        "Encaminhar a nutricionista quando houver suspeita de RED-S ou transtorno alimentar.",
      ],
      pode: [
        "Usar creatina sem fase de carga: a saturação muscular chega em ~30 dias em vez de 5 (NSCA cap. 12).",
        "Distribuir proteína em 4–5 refeições de 20–40 g.",
      ],
      naoPode: [
        "Contar com suplementos para compensar sono curto ou dieta inadequada.",
        "Repor grandes perdas de suor só com água em esforço prolongado.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 10 (Basic Nutritional Factors: proteína, hidratação); cap. 11 (Nutrition Strategies: timing, ganho de massa, perda de gordura, tab. 11.3); cap. 12 (Performance-Enhancing Substances: creatina, cafeína, resumo); cap. 24 (tab. 24.4); cap. 8 (sono)" },
      { f: "W90", ref: "cap. 3 (pp. 25–28) e planos nutricionais dos caps. 4–7 (pp. 32–35, 53, 100 do PDF)" },
      { f: "BBBEG", ref: "Training on an empty stomach (p. 13); Nutrition (p. 69); Supplements (pp. 76–79); Testosterone levels (pp. 80–83 do PDF)" },
      { f: "FOUND", ref: "caps. 8–9 (Injuries, Recovery; pp. 64–68 do PDF)" },
    ],
  },
];
