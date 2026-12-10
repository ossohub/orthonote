import type { TemaMusc } from "./types";

// Aba Musculação — temas por gênero (Mulheres, Homens) e por tipo de treino
// (hipertrofia, força/potência, resistência, emagrecimento, plano de 90 dias).
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.
// Páginas em `fontes` e `figs` = página do PDF.

export const MUSC_GENERO_TIPOS: TemaMusc[] = [
  // ───────────────────────────── MULHERES ─────────────────────────────
  {
    id: "m-fem-fisiologia",
    genero: "feminino",
    tipo: "fundamentos",
    grupo: "Mulheres",
    titulo: "Treino de força na mulher: fisiologia, mitos e particularidades",
    resumo:
      "A mulher responde ao treino de força com ganhos relativos de força e hipertrofia semelhantes aos do homem; a diferença é sobretudo absoluta (massa magra, membro superior). Prioridades clínicas: preservar massa muscular e densidade óssea, prevenir lesões típicas (LCA, dor femoropatelar, fratura por estresse) e adaptar o treino a gestação e pós-parto. A evidência atual não sustenta modular a prescrição pela fase do ciclo menstrual.",
    tags: ["mulher", "diferenças entre sexos", "densidade óssea", "osteoporose", "ciclo menstrual", "estradiol", "testosterona", "gestação", "pós-parto", "assoalho pélvico", "incontinência", "LCA", "dor femoropatelar", "RED-S", "mito ficar musculosa"],
    secoes: [
      {
        t: "Por que treinar força — prioridades",
        itens: [
          "Benefícios documentados: mais força e potência, melhor composição corporal, menor taxa de lesão, prevenção de doenças degenerativas (osteoporose) e ganhos psicossociais (autoimagem, confiança) (NSCA cap. 8).",
          "Pico de massa óssea por volta dos 30 anos; fises fecham em geral até os 20. Nenhum dos dois aumenta o risco de lesão com treino intenso ou pliometria de alta carga (NSCA cap. 8).",
          "Sem treino resistido mantido, massa muscular e densidade óssea começam a cair em meados dos 30 anos, com aceleração por volta dos 50, sobretudo com a menopausa (NSCA cap. 8).",
          "Meta central de qualquer programa feminino: manter massa muscular e densidade mineral óssea — interessa ao desempenho e à saúde (NSCA cap. 8).",
          "Delavier: o treino resistido contrabalança efeitos da menopausa sobre osso e músculo e é ferramenta útil para remodelar o corpo após o parto (DELAFEM introdução).",
        ],
      },
      {
        t: "Diferenças fisiológicas que importam na prescrição",
        tabela: {
          cab: ["Domínio", "Mulher × homem", "Implicação prática"],
          linhas: [
            ["Composição corporal", "Em média mais gordura, menos músculo, menor densidade óssea; quadril proporcionalmente mais largo, ombros mais estreitos", "Ênfase em membros superiores e cintura escapular costuma ser a maior lacuna"],
            ["Força absoluta", "Menor, sobretudo no membro superior; membro inferior mais próximo do masculino", "Progredir carga em passos menores no membro superior"],
            ["Força relativa", "Semelhante ao homem quando normalizada pela massa magra; por peso corporal, MMII semelhante e MMSS um pouco menor", "Mesmos princípios de prescrição; individualizar"],
            ["Hipertrofia", "Ganho relativo de curto prazo (até 16 semanas) semelhante; ganho absoluto menor", "Volume e intensidade iguais aos do homem para o mesmo objetivo"],
            ["Fibras e metabolismo", "Mais fibras tipo I; mais oxidação de gordura; maior resistência à fadiga", "Tolera bem séries com intervalos mais curtos"],
            ["Potência", "Diferença relativa pequena no MMII, maior no MMSS; possível menor taxa de desenvolvimento de força", "Incluir trabalho de potência específico"],
          ],
        },
        itens: [
          "Fontes da tabela: NSCA cap. 8 (composição, força absoluta/relativa, hipertrofia, metabolismo, potência).",
          "Delavier relata que, com a mesma carga de trabalho, a mulher produz menos lactato e eleva menos a FC — por isso tolera intervalos menores entre séries (DELAFEM passo 13).",
        ],
        figs: ["DELAFEM p. 41", "DELAFEM p. 42"],
      },
      {
        t: "Hormônios e ciclo menstrual",
        itens: [
          "Testosterona: concentração muito menor que no homem e sem elevação aguda significativa após a sessão; com treino prolongado podem surgir pequenas elevações agudas. A variabilidade da testosterona de repouso entre mulheres ajuda a explicar a variabilidade de resposta absoluta (NSCA cap. 8).",
          "GH: repouso mais alto que no homem; após sessão aguda sobe 2 a 4 vezes. Maior resposta com alto trabalho total (cargas de 10RM), intervalos curtos (1 min), grandes grupos e protocolos com várias séries (NSCA cap. 8).",
          "Cortisol: resposta aguda atenuada em relação ao homem (NSCA cap. 8).",
          "Estradiol: efeito protetor sobre o músculo (menos dano, ação antioxidante e estabilizadora de membrana), favorece síntese sobre degradação proteica. Estradiol baixo (amenorreia) reduz massa e força — manter ciclo menstrual normal é parte do objetivo (NSCA cap. 8).",
          "Ciclo menstrual: as metanálises recentes não mostram relação sistemática entre fase do ciclo e desempenho em atletas treinadas; diferenças de força entre fases são mínimas. A NSCA não recomenda modificar a prescrição pela fase do ciclo; considerar sintomas (cólica, cefaleia) e sono caso a caso (NSCA cap. 8).",
          "Delavier, em sentido oposto, defende reduzir carga e suspender alongamento quando houver aumento súbito de frouxidão articular na fase pré-ovulatória, e cita o anticoncepcional oral como atenuador dessa flutuação (DELAFEM, Alongamento) — ver divergências.",
        ],
        figs: ["DELAFEM p. 31"],
      },
      {
        t: "Lesões e condições mais frequentes na mulher",
        itens: [
          "LCA: taxa relativa cerca de 2 vezes a do homem em esportes comparáveis (futebol, basquete, lacrosse). Fatores anatômicos (intercôndilo estreito, maior inclinação tibial, frouxidão), mas o principal seria déficit neuromuscular com valgo dinâmico na aterrissagem (NSCA cap. 8).",
          "Dor femoropatelar: mais de 2 vezes mais frequente; relação com mecânica do quadril desde antes da puberdade — trabalhar biomecânica do membro inferior, técnica e fraquezas (NSCA cap. 8).",
          "Lesão óssea por estresse: mais frequente na mulher; monitorar carga, sinais de deficiência energética relativa no esporte (RED-S) e vitamina D; manter exercícios osteogênicos (NSCA cap. 8).",
          "Disfunção do assoalho pélvico: incontinência urinária cerca de 5 vezes mais frequente em atletas mulheres que em homens e 2,7 vezes mais que em sedentárias; esportes de alto impacto e alta carga aumentam a incontinência de esforço. Ensinar ativação do assoalho pélvico e da parede abdominal; encaminhar a fisioterapia pélvica quando houver sintomas (NSCA cap. 8).",
          "Concussão (alguns esportes), sono insuficiente e saúde mental (ansiedade, depressão, transtornos alimentares, pressão estética) também têm peso maior na atleta (NSCA cap. 8).",
          "Cefaleia induzida pelo treino: mais comum na mulher; aquecimento lento e longo, começar por exercício isolado leve e deixar agachamento/levantamento terra para o fim da sessão (DELAFEM, Prevenção de lesões).",
        ],
      },
      {
        t: "Gestação e pós-parto",
        tabela: {
          cab: ["Período", "Mudanças relevantes", "Conduta no treino"],
          linhas: [
            ["1º trimestre", "Débito cardíaco +20%, ↑ volemia, ↑ frouxidão ligamentar, ↑ temperatura", "Manter nível e intensidade pré-gestação monitorando sinais; FC máxima chega antes — usar FC + PSE; iniciar exercícios de assoalho pélvico; agachamento com peso corporal e carregado"],
            ["2º trimestre", "Débito cardíaco +40%, desvio do centro de gravidade, mais perda de equilíbrio; supino reduz retorno venoso", "Evitar decúbito dorsal — usar inclinado, decúbito lateral ou em pé; manter assoalho pélvico"],
            ["3º trimestre", "↑ lordose lombar, ↑ volemia, neuropatias compressivas", "Ajustar pelo conforto e sintomas; evitar decúbito dorsal"],
            ["Pós-parto", "Disfunção do assoalho pélvico, incontinência; frouxidão ligamentar pode persistir até 5 meses", "Assoalho pélvico (Kegel) e estabilização do core desde o pós-parto imediato por 12–24 semanas; retorno gradual; cesárea pode exigir mais tempo para o abdome"],
          ],
        },
        itens: [
          "Diretrizes de diversas sociedades tratam o exercício na gestação saudável como de risco mínimo; as variáveis do programa partem do condicionamento pré-gestação. Treino resistido moderado melhora glicemia e uso de insulina e reduz fadiga (NSCA cap. 8).",
          "Exercício vigoroso e HIIT são bem tolerados por quem já treinava vigorosamente, mas recomenda-se cautela em ultrapassar 90% da FC máxima (NSCA cap. 8).",
        ],
      },
      {
        t: "Mitos frequentes",
        itens: [
          "‘Vou ficar musculosa’: ganho importante de massa exige treino específico e ingestão calórica alta por longo período; o ganho absoluto feminino é menor que o masculino (WOMEN cap. 9; NSCA cap. 8; MENFIT, mitos).",
          "‘Supino diminui o seio’: o treino de peitoral não transforma tecido mamário em músculo; redução de volume mamário decorre da perda de gordura corporal, como ocorreria só com aeróbio. Pacientes com prótese: considerar cargas menores/amplitude reduzida e orientação do cirurgião (WOMEN cap. 5).",
          "‘Gordura vira músculo’: são tecidos distintos; o que ocorre é perda de gordura com ganho muscular simultâneo (MENFIT, mitos).",
          "‘Basta yoga/alongamento’: são mais seguros, mas sozinhos não aumentam de forma relevante força, definição nem densidade óssea (DELAFEM, Prevenção de lesões).",
          "‘Perder gordura localizada’: WOMEN e Men's Fitness negam; Delavier defende efeito local pequeno — ver divergências.",
        ],
      },
      {
        t: "Recomendações práticas",
        itens: [
          "Rastreio pré-participação, programa anual periodizado com força, pliometria, velocidade/agilidade e flexibilidade (NSCA cap. 8).",
          "Ensinar e repetir mecânica de salto, aterrissagem, giro e corte; aquecimento geral dinâmico + específico com ativação da cadeia posterior; feedback durante a sessão (NSCA cap. 8).",
          "Cargas mais altas geram mais osteogênese — não restringir a mulher a cargas leves (NSCA cap. 8).",
          "Delavier cita síntese de colágeno tendíneo 50% menor na mulher após treino resistido e sugere intercalar sessões pesadas e leves para recuperação (DELAFEM passo 2).",
          "Individualização acima do sexo: a resposta ao treino varia muito independentemente do sexo (NSCA cap. 8).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ciclo menstrual e ajuste de carga",
        texto: "NSCA: metanálises não mostram relação sistemática entre fase do ciclo e desempenho; não recomenda modificar a prescrição pela fase. Delavier: frouxidão articular pré-ovulatória aumenta o risco — reduzir carga e suspender alongamento quando a frouxidão aumentar.",
        fontes: ["NSCA", "DELAFEM"],
      },
      {
        tipo: "diverge",
        tema: "Magnitude do risco de LCA",
        texto: "NSCA cita taxa relativa cerca de 2 vezes maior na mulher e atribui o principal peso ao déficit neuromuscular (valgo dinâmico). Delavier cita 3 vezes e atribui principalmente ao estrogênio.",
        fontes: ["NSCA", "DELAFEM"],
      },
      {
        tipo: "diverge",
        tema: "Redução localizada de gordura",
        texto: "WOMEN e Men's Fitness: impossível perder gordura de uma região específica treinando o músculo subjacente. Delavier: a contração aumenta o fluxo sanguíneo do tecido adiposo vizinho e acelera discretamente a liberação local de gordura (efeito pequeno, em meses).",
        fontes: ["WOMEN", "MENFIT", "DELAFEM"],
      },
      {
        tipo: "concorda",
        tema: "Hipertrofia feminina",
        texto: "NSCA e fontes populares concordam: a mulher hipertrofia com treino de alto volume ou alta intensidade, mas o ganho absoluto é menor; o medo de ‘ficar grande’ não se justifica com treino recreativo.",
        fontes: ["NSCA", "WOMEN", "MENFIT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Mesmas regras de progressão do homem; no membro superior, incrementos menores de carga.",
        "Gestante: partir do nível pré-gestação; reduzir conforme sintomas e trimestre.",
        "Pós-parto: assoalho pélvico e core por 12–24 semanas antes de alto impacto/alta carga (NSCA cap. 8).",
      ],
      seguranca: [
        "Encaminhar sinais de RED-S (amenorreia, fraturas por estresse, baixa ingestão) à equipe médica/nutricional.",
        "Incontinência aos esforços: fisioterapia pélvica antes de progredir impacto e carga.",
        "Gestante a partir do 2º trimestre: sem decúbito dorsal prolongado.",
      ],
      pode: [
        "Cargas altas e levantamentos básicos — inclusive para saúde óssea.",
        "Pliometria progressiva com técnica de aterrissagem (prevenção de LCA).",
        "Treinar em qualquer fase do ciclo, ajustando por sintomas.",
      ],
      naoPode: [
        "Restringir a mulher a ‘pesos leves para tonificar’ por medo de hipertrofia.",
        "Ultrapassar 90% da FC máxima na gestação sem mais evidência (cautela da NSCA).",
        "Ignorar perda urinária ou dor pélvica durante o treino.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 8 (Sex-related differences), pp. 438–462" },
      { f: "DELAFEM", ref: "introdução e parte I (passos 2 e 13; Prevenção de lesões; Alongamento), pp. 8–32; glúteos, pp. 41–43" },
      { f: "WOMEN", ref: "cap. 5 (peito), p. 81; cap. 9 (braços), p. 133" },
      { f: "MENFIT", ref: "The truth about training (mitos), pp. 10–11" },
    ],
  },
  {
    id: "m-fem-inferiores-gluteos",
    genero: "feminino",
    tipo: "hipertrofia",
    grupo: "Mulheres",
    titulo: "Glúteos e membros inferiores no treino feminino",
    resumo:
      "Glúteos e coxas costumam ser a prioridade estética e funcional da mulher, e a evidência apoia: o glúteo é motor do quadril em aceleração, e o controle do valgo protege joelho. O programa combina exercícios dominantes de quadril (levantamento terra, stiff, elevação pélvica, ponte), dominantes de joelho (agachamento, afundo, leg press) e isolados (extensão e abdução de quadril), com sobrecarga progressiva — peso corporal só serve no início.",
    tags: ["glúteos", "glúteo máximo", "glúteo médio", "elevação pélvica", "hip thrust", "ponte de glúteo", "agachamento", "afundo", "agachamento búlgaro", "stiff", "levantamento terra romeno", "abdução de quadril", "coice", "leg press", "dominante de quadril", "dominante de joelho", "valgo"],
    secoes: [
      {
        t: "Anatomia funcional aplicada",
        itens: [
          "Glúteo máximo: o maior e mais visível; extensor e rotador externo do quadril. Glúteo médio: lateral e superior, visível de lado e de trás; abdutor e estabilizador da pelve. Glúteo mínimo: profundo (DELAFEM, Glúteos).",
          "O glúteo trabalha pouco na marcha lenta e muito na corrida/aceleração, auxiliando os isquiotibiais (DELAFEM, Glúteos).",
          "Isquiotibiais (semimembranoso, semitendíneo, bíceps femoral): extensão do quadril e flexão do joelho. Glúteos e isquiotibiais fazem parte do core funcional (WOMEN cap. 3).",
          "A sensação de ‘posterior encurtado’ em quem fica muito sentado muitas vezes é isquiotibial alongado por báscula pélvica; priorizar mobilidade de quadril e ativação de glúteo em vez de alongar ainda mais o posterior (WOMEN cap. 3).",
          "Abdução de quadril tem limite ósseo individual (forma do acetábulo e colo femoral): não forçar além da amplitude natural (DELAFEM, abdução lateral).",
        ],
        figs: ["DELAFEM p. 64", "DELAFEM p. 65"],
      },
      {
        t: "Categorias de exercício",
        tabela: {
          cab: ["Categoria", "Exemplos", "Observações"],
          linhas: [
            ["Dominante de quadril", "Levantamento terra, terra romeno unilateral, stiff, elevação pélvica (hip thrust), ponte de glúteo, bom-dia", "Dobradiça do quadril, coluna neutra; sentir posterior e glúteo, não lombar"],
            ["Dominante de joelho", "Agachamento goblet/livre/sumô, afundo à frente/lateral, búlgaro, step-up, leg press", "Para glúteo: passo mais longo, tronco levemente à frente, pés altos no leg press"],
            ["Isolados de glúteo", "Extensão de quadril (coice) em 4 apoios, em pé, no cabo ou máquina; abdução lateral deitada, no cabo ou máquina", "Permitem carga progressiva sem demanda técnica alta; bons para iniciantes"],
            ["Unilaterais", "Ponte unilateral, terra romeno unilateral, búlgaro, step-up, ‘butt press’ unilateral", "Corrigem assimetria; cuidado com carga assimétrica na lombar dolorosa"],
          ],
        },
        itens: [
          "WOMEN organiza o membro inferior em dominantes de joelho × dominantes de quadril para equilibrar o programa (WOMEN, Programas).",
          "Delavier divide os exercícios de glúteo em quatro grupos — extensão de quadril, ponte, ‘butt press’ unilateral (na máquina de barra assistida) e abdução lateral — e lembra que agachamento, afundo e terra também trabalham glúteo, desde que se contraiam os glúteos durante todo o movimento (DELAFEM, Glúteos).",
        ],
        figs: ["DELAFEM p. 53", "DELAFEM p. 57", "DELAFEM p. 61", "WOMEN p. 45"],
      },
      {
        t: "Ênfases e ajustes técnicos",
        itens: [
          "Agachamento: base estreita desloca para vasto lateral e tensor da fáscia lata; base larga, para adutores, vasto medial e sartório; barra baixa no trapézio desloca foco para os glúteos; calço sob os calcanhares desloca para o quadríceps (BBANAT2 cap. 5).",
          "Leg press: pés altos na plataforma e empurrar pelos calcanhares = glúteos e isquiotibiais; pés baixos = quadríceps; encosto a 90° aumenta glúteo mas também o estresse lombar (BBANAT2 cap. 5).",
          "Afundo: passo curto = quadríceps; passo longo = glúteos e isquiotibiais; joelho a 90°; carga excessiva provoca dor patelar (BBANAT2 cap. 5; DELAFEM, Afundo).",
          "Stiff: joelhos levemente fletidos e rígidos, descer até alongar o posterior sem arredondar a coluna; base larga enfatiza isquiotibiais mediais; não é preciso subir em banco (BBANAT2 cap. 5).",
          "Ponte/elevação pélvica: pés afastados na largura do quadril, empurrar pelos calcanhares, segurar 1–2 s no topo; joelhos alinhados sobre os tornozelos (sem valgo); progride com halter/barra apoiada no quadril e depois com as escápulas no banco (WOMEN cap. 3; DELAFEM, Ponte).",
          "Extensão de quadril (coice): arredondar a lombar ‘ajuda a sentir’ o glúteo, mas põe a coluna em risco; a extensão é limitada pelo ligamento iliofemoral — subir além disso só desloca o movimento para a lombar (DELAFEM, Extensão de quadril).",
          "Abdução: posição da perna muda a região do glúteo trabalhada; joelhos que ‘tremem’ para dentro no agachamento/afundo indicam abdutores fracos — incluir abdução (DELAFEM, Abdução lateral).",
          "Tocar com a mão livre o glúteo trabalhado melhora a conexão mente-músculo (DELAFEM).",
        ],
        figs: ["BBANAT2 p. 166", "BBANAT2 p. 170", "BBANAT2 p. 174", "BBANAT2 p. 180"],
      },
      {
        t: "Volume, carga e repetições",
        itens: [
          "Peso corporal funciona no início, mas logo fica fácil; para tonificar/hipertrofiar o glúteo, Delavier recomenda ficar abaixo de 25 repetições, o que exige carga externa (caneleiras, cabo, máquinas) (DELAFEM, Glúteos).",
          "Séries por grupo prioritário (quadríceps, isquiotibiais, glúteos) segundo Delavier: iniciante 2–3; após alguns meses 3–4; após 6 meses 4–5 (DELAFEM passo 9).",
          "Programas do Delavier para membro inferior: iniciante, 2–4 séries de 20 repetições por exercício; avançado, 3–4 séries de 20–12 a 12–8 repetições; ênfase em inferiores com 4 sessões chega a 5–6 séries por exercício (DELAFEM, Programas).",
          "WOMEN usa 3–5 séries de 5–8 repetições, cadência ~3 s em cada fase e 1–2 min de intervalo, com halteres médios a pesados e barra (WOMEN, Programas).",
          "NSCA: hipertrofia semelhante com cargas leves ou pesadas quando as séries vão próximo à falha; cargas mais altas são mais eficientes e trazem ganho de força (NSCA cap. 18) — as duas abordagens acima são válidas.",
        ],
        tabela: {
          cab: ["Sessão-modelo (lógica)", "Exercícios", "Fonte"],
          linhas: [
            ["Dominante de quadril", "Step-up → levantamento terra → ponte unilateral → terra romeno unilateral", "WOMEN, Inferiores 1"],
            ["Dominante de joelho", "Goblet → afundo à frente → afundo lateral → agachamento com halter de um lado → goblet unilateral", "WOMEN, Inferiores 2"],
            ["Ênfase glúteo (academia)", "Leg press → stiff com halteres → ‘butt press’ unilateral → mesa flexora → abdominal", "DELAFEM, avançado 3×/sem"],
          ],
        },
      },
      {
        t: "Organização na semana",
        itens: [
          "Muitas mulheres priorizam inferiores e reduzem o tempo de superiores — é a combinação mais eficiente para progresso estético rápido; o programa deve refletir o objetivo (DELAFEM passo 6).",
          "Princípio da rotação: não começar sempre pelo mesmo grupo (ex.: sessão 1 começa por quadríceps, sessão 2 por isquiotibiais, sessão 3 por glúteos); grupo fraco vai primeiro (DELAFEM passo 6).",
          "Divisões do Delavier: 2×/sem — quadríceps+glúteos / glúteos+isquiotibiais; 3×/sem acrescenta sessão só de glúteo; 4×/sem alterna inferiores completos com superiores, mantendo algum glúteo ou isquiotibial nos dias de superiores (DELAFEM passo 7).",
          "Pelo menos 1–2 dias de recuperação por grupo muscular (WOMEN cap. 1).",
        ],
        figs: ["DELAFEM p. 335", "DELAFEM p. 345"],
      },
      {
        t: "Erros comuns",
        itens: [
          "Ficar indefinidamente no peso corporal com repetições cada vez mais altas (DELAFEM).",
          "Hiperextensão lombar na ponte/coice para ‘subir mais’ (DELAFEM; WOMEN).",
          "Valgo dinâmico no agachamento, afundo e step-up — corrigir com abdutores e técnica (DELAFEM; NSCA cap. 8).",
          "Arredondar a coluna no terra e no stiff para ganhar amplitude (WOMEN cap. 3; BBANAT2 cap. 5).",
          "Exercícios unilaterais pesados com lombar dolorosa (carga assimétrica) (DELAFEM).",
        ],
        figs: ["WOMEN p. 41", "WOMEN p. 62", "WOMEN p. 68"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Faixa de repetições para glúteo e coxas",
        texto: "Delavier usa principalmente 12–20 repetições (iniciantes 20) para ‘tonificar’; WOMEN usa 5–8 repetições com cargas médias a pesadas. NSCA: ambas produzem hipertrofia se próximas da falha; cargas altas são mais eficientes e somam força.",
        fontes: ["DELAFEM", "WOMEN", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Máquinas × pesos livres no início",
        texto: "Delavier prefere máquinas para iniciantes (aprendizado motor menor; em estudo de 12 semanas a força subiu o dobro com máquinas). Men's Fitness considera os pesos livres superiores por recrutarem estabilizadores; as máquinas seriam para aprendizado e isolamento.",
        fontes: ["DELAFEM", "MENFIT"],
      },
      {
        tipo: "diverge",
        tema: "Celulite e gordura localizada",
        texto: "Delavier: contrair os músculos sob o depósito (ex.: escada/simulador com glúteo contraído) acelera discretamente a liberação local de gordura. WOMEN: não existe perda localizada.",
        fontes: ["DELAFEM", "WOMEN"],
      },
    ],
    orientacoes: {
      progressao: [
        "Peso corporal → caneleira/elástico → cabo/máquina → halteres/barra.",
        "Bilateral estável (leg press, ponte) → unilateral (búlgaro, terra romeno unilateral).",
        "Aumentar primeiro séries nos grupos prioritários (DELAFEM passo 9).",
      ],
      seguranca: [
        "Coluna neutra em toda dobradiça de quadril; parar se a lombar ‘assumir’ o movimento.",
        "Afundo: carga excessiva sobrecarrega a patela (BBANAT2).",
        "Leg press com encosto a 90°: atenção à lombar.",
      ],
      pode: [
        "Elevação pélvica/ponte com carga alta.",
        "Abdução e extensão isoladas como complemento.",
        "Sessões só de inferiores 2–3×/sem quando o glúteo é prioridade.",
      ],
      naoPode: [
        "Forçar abdução além do limite ósseo.",
        "Usar só exercícios isolados de glúteo — eles trabalham uma pequena parte do músculo (DELAFEM).",
      ],
    },
    fontes: [
      { f: "DELAFEM", ref: "parte I passos 6, 7 e 9 (pp. 13–19); Glúteos (pp. 38–75); Quadríceps — agachamento e afundo (pp. 86–108); Programas (pp. 314–357)" },
      { f: "WOMEN", ref: "cap. 1 (pp. 13–24); cap. 3 Glúteos e posteriores (pp. 34–56); cap. 4 Quadríceps (pp. 57–80); Programas (pp. 165–179)" },
      { f: "BBANAT2", ref: "cap. 5 Pernas — agachamento, leg press, afundo, stiff (pp. 166–181)" },
      { f: "NSCA", ref: "cap. 8 (pp. 445–446); cap. 18 (pp. 1235–1236)" },
      { f: "MENFIT", ref: "mitos, p. 10" },
    ],
  },
  {
    id: "m-fem-programas",
    genero: "feminino",
    tipo: "hipertrofia",
    grupo: "Mulheres",
    titulo: "Programas de treino para mulheres: iniciante a avançado",
    resumo:
      "Duas lógicas de livros dirigidos à mulher: WOMEN organiza por padrões de movimento (empurrar/puxar horizontal e vertical; dominante de joelho/quadril) com 3–5 séries de 5–8 repetições e semanas de 3 a 5 dias; Delavier organiza por regiões e prioridades, começando com 1–2 sessões semanais de 20 repetições e progredindo para 3–4 sessões com 20 a 8 repetições, além de circuitos para emagrecimento. ‘Tonificar’ é, na prática, hipertrofia com menos gordura.",
    tags: ["programa feminino", "corpo todo", "superior/inferior", "divisão", "tonificação", "hipertrofia", "emagrecimento", "circuito", "frequência semanal", "iniciante", "avançado", "pirâmide", "padrões de movimento"],
    secoes: [
      {
        t: "Antes de montar: objetivo, frequência e duração",
        itens: [
          "Definir objetivo preciso e mensurável (ex.: perder X kg em 2 meses treinando 3×/sem) com motivação pessoal clara (WOMEN cap. 1; DELAFEM passo 1).",
          "WOMEN: mínimo de 2 dias/sem para ver mudança; ≥3 ideal; 4–5 para quem tolera. Com 4–5 sessões, 30–45 min cada; com 2–3 sessões, 60–90 min (WOMEN cap. 1).",
          "Delavier: 1 sessão/sem já gera progresso; 2 é bom mínimo; passar a 3 após 1–2 meses; 4 só após 3–6 meses de 3×/sem bem toleradas; não recomenda mais de 4 (DELAFEM passo 2).",
          "Duração (Delavier): iniciante 15–20 min; após 1–2 meses 20–30 min; após 6 meses 30–45 min; acima de 1 h sugere excesso de grupos, exercícios, séries ou descanso (DELAFEM passo 11).",
          "NSCA: iniciante 2–3 sessões/sem, intermediário 3–4, avançado 4–7; ≥1 e ≤3 dias entre sessões que estressam o mesmo grupo (NSCA cap. 18).",
        ],
      },
      {
        t: "Lógica do WOMEN (Weight Training for Women)",
        itens: [
          "Superiores divididos em empurrar horizontal, puxar horizontal, empurrar vertical e puxar vertical; inferiores em dominante de joelho e de quadril; mais core (WOMEN, Programas).",
          "Força: 3–5 séries de 5–8 repetições, ~3 s subindo e ~3 s descendo, 90 s a 2 min de intervalo (WOMEN, Programas).",
          "Pode-se fazer as séries de um exercício e passar ao seguinte (melhor para força) ou em bi-set alternando grupos (mais gasto energético) (WOMEN, Programas).",
          "Carga ‘média’ = sobrariam 3–5 repetições; ‘pesada’ = sobrariam 1–2 (WOMEN, Programas).",
          "Progressão semanal mudando uma variável por vez (séries, repetições, cadência, intervalo ou carga) (WOMEN, Programas).",
          "Cada sessão: aquecimento dinâmico 30–60 s por movimento → bloco principal → desaquecimento com alongamento estático 30–60 s (WOMEN, Programas).",
        ],
        tabela: {
          cab: ["Disponibilidade", "Estrutura semanal (resumo)"],
          linhas: [
            ["3 dias", "Superior + inferior + corpo todo, com aeróbio em 1–2 dias livres"],
            ["4 dias", "Superior / inferior / (aeróbio) / superior / inferior"],
            ["5 dias", "Corpo todo / ombros e core / inferior / costas e braços / (aeróbio) / inferior"],
          ],
        },
      },
      {
        t: "Lógica do Delavier (Women's Strength Training Anatomy Workouts)",
        itens: [
          "Seis regiões (pernas, abdome, costas, peito, braços, ombros); aproveitar o trabalho indireto: costas e peito já recrutam bíceps, tríceps e deltoides — braços sempre no fim ou omitidos (DELAFEM passo 6).",
          "Exercícios por região: iniciante, um exercício por grupo maior; após algumas semanas, um segundo para quadríceps, isquiotibiais e glúteos; mais exercícios só onde se quer remodelar (DELAFEM passo 8).",
          "Séries totais por categoria — iniciante: 2–3 (grupos prioritários: coxas e glúteos), 1–2 (complexos: costas, ombros, abdome), 1 (secundários: peito, braços, panturrilha); após alguns meses: 3–4 / 2–3 / 1–2; após 6 meses: 4–5 / 3–4 / 1–3 (DELAFEM passo 9).",
          "Repetições: para tonificar, 10–20 com carga mais pesada; para gastar calorias/gordura, 30–50 com carga leve; pirâmide crescente (ex.: 20 → 12–15 → 10) (DELAFEM passo 10).",
          "Cadência: 2–3 s para subir e pelo menos o mesmo para descer (DELAFEM passo 12).",
          "Intervalo: tonificar 30–45 s; queimar gordura 10–20 s, até chegar ao circuito (DELAFEM passo 13).",
          "Máquinas antes dos pesos livres para iniciantes; isolados primeiro se a coordenação é pobre (DELAFEM passos 17).",
          "Manter o mesmo programa enquanto houver progresso (iniciante); pausas de 1–2 semanas são aceitáveis; para manutenção, quem tem 20–35 anos mantém ganhos com 1 sessão/sem, idosos precisam de 2 (DELAFEM passos 18–20).",
        ],
        figs: ["DELAFEM p. 314", "DELAFEM p. 335"],
      },
      {
        t: "Progressão por nível (programas do Delavier)",
        tabela: {
          cab: ["Nível", "Frequência", "Estrutura", "Séries × repetições"],
          linhas: [
            ["Iniciante sem base atlética", "1×/sem", "Corpo todo (pernas, costas, ombros, abdome) ou só inferiores/superiores", "2–4 × 20; após algumas semanas acrescenta 1 exercício"],
            ["Iniciante com alguma base", "2×/sem", "Inferior e superior em dias separados, ou ambos no mesmo dia", "2–4 × 20 (depois 20–15)"],
            ["Avançado", "3×/sem", "Ênfase inferior, superior ou corpo todo; ou só inferiores/superiores", "3–4 × 20–12, 15–12 e 12–8 conforme exercício"],
            ["Avançado", "4×/sem", "Ênfase inferior ou superior", "4–6 séries; 15–8 repetições; ponte até 2 × 50–100"],
            ["Circuitos", "1×/sem → mais", "Corpo todo ou ênfase, mínimo de equipamento ou academia", "1–2 voltas → 2–3 voltas, 20–30 repetições, sem descanso"],
          ],
        },
        itens: [
          "Ao subir de nível, reduzir repetições para usar mais carga e aumentar volume (exercícios/séries) aos poucos (DELAFEM, Programas avançados).",
        ],
        figs: ["DELAFEM p. 345", "DELAFEM p. 349"],
      },
      {
        t: "Tonificação × hipertrofia × emagrecimento",
        itens: [
          "‘Tonificar’ não é uma adaptação fisiológica à parte: a força sobe primeiro (melhor recrutamento e coordenação) e a hipertrofia — que dá forma e firmeza — vem depois, com cargas progressivamente maiores (DELAFEM passo 20).",
          "NSCA: hipertrofia com 67–80% de 1RM e 8–12 repetições como referência, mas com ampla faixa de cargas eficaz quando próxima da falha; resistência muscular ≤67% e ≥12 repetições (NSCA cap. 18).",
          "Para emagrecer, Delavier recomenda dividir o tempo: 2/3 aeróbio e 1/3 musculação se a prioridade é perder gordura; 2/3 musculação para tonificar; metade-metade para os dois; magras podem dispensar aeróbio (DELAFEM, Aeróbio).",
          "WOMEN para emagrecer: circuitos de 3–4 exercícios em sequência, com menos pausas; para massa, um exercício por vez ou bi-set com descanso maior (WOMEN cap. 1).",
          "Nutrição: superávit calórico para ganhar massa, déficit para perder peso; refeição 2 h antes ou lanche 30 min antes; após o treino, cerca de 25 g de proteína + 25 g de carboidrato em 30–60 min — mas o total diário importa mais que o horário (WOMEN cap. 1).",
        ],
      },
      {
        t: "Monitorização",
        itens: [
          "Diário de treino com exercício, carga, séries, repetições e duração; comparar sessões de duração semelhante (DELAFEM, Caderno de treino).",
          "Fotos mensais são mais confiáveis que peso ou medidas para perceber mudança (DELAFEM passo 1).",
          "Regra de carga: fez mais repetições que o previsto → aumentar na próxima; fez menos → manter até ficar confortável. Após sessão excepcional, cuidado — a recuperação pode não estar completa (DELAFEM passo 16).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Intervalo entre séries",
        texto: "Delavier: 30–45 s para tonificar e 10–20 s para queimar gordura. NSCA (hipertrofia): 60–90 s em monoarticulares e 2–3 min em multiarticulares; intervalos de 3 min produziram mais hipertrofia que 1 min.",
        fontes: ["DELAFEM", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Frequência máxima",
        texto: "Delavier não recomenda mais de 4 sessões de musculação por semana. NSCA admite 4–7 sessões/sem para avançados (inclusive duas por dia).",
        fontes: ["DELAFEM", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Faixa de repetições de base",
        texto: "WOMEN prescreve 5–8 repetições em todos os programas; Delavier começa com 20 e desce até 8. NSCA classifica 5–8 entre força e hipertrofia e 20 como resistência muscular.",
        fontes: ["WOMEN", "DELAFEM", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Progressão de frequência",
        texto: "Delavier (1–2 → 3 → 4 sessões ao longo de meses) e NSCA (iniciante 2–3, intermediário 3–4) convergem em começar com poucas sessões e aumentar com a adaptação.",
        fontes: ["DELAFEM", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Iniciante: 1–2×/sem corpo todo ou inferior/superior, um exercício por grupo.",
        "Após 1–2 meses: 3×/sem, mais exercícios nos grupos prioritários, repetições caindo de 20 para 12–8.",
        "Após 3–6 meses de 3×/sem: 4×/sem com ênfase.",
        "Mudar uma variável por vez (WOMEN).",
      ],
      seguranca: [
        "Não treinar o mesmo grupo dois dias seguidos; ≥1 dia de folga por semana.",
        "Aquecimento específico com séries leves antes das séries de trabalho.",
      ],
      pode: [
        "Musculação + aeróbio no mesmo dia, em sessões separadas se preferir.",
        "Circuitos quando o tempo é curto ou o objetivo é emagrecer.",
      ],
      naoPode: [
        "Musculação duas vezes no mesmo dia (Delavier).",
        "Treinar mais de uma hora por sessão sem necessidade (Delavier).",
        "Compensar sessão perdida dobrando a seguinte (Delavier).",
      ],
    },
    fontes: [
      { f: "WOMEN", ref: "cap. 1 Planning your program (pp. 13–24); Workout programs (pp. 165–179)" },
      { f: "DELAFEM", ref: "parte I, 20 passos, aeróbio e caderno (pp. 10–36); parte III Programas (pp. 314–357)" },
      { f: "NSCA", ref: "cap. 18, tabelas 18.4, 18.11, 18.13, 18.15 (pp. 1212–1255)" },
    ],
  },
  // ───────────────────────────── HOMENS ─────────────────────────────
  {
    id: "m-masc-programas",
    genero: "masculino",
    tipo: "hipertrofia",
    grupo: "Homens",
    titulo: "Programas de hipertrofia para homens",
    resumo:
      "As fontes dirigidas ao público masculino usam divisões clássicas por grupos (costas/bíceps, pernas/abdome, peito/tríceps; ou pernas/ombros, peito/costas, pernas, superiores), um levantamento básico pesado no início da sessão e acessórios em bi-set na faixa de 8–12 repetições. A NSCA confirma que divisão e corpo todo dão a mesma hipertrofia com volume igualado — a divisão só ajuda a acumular mais volume por grupo. O homem tem maior hipertrofia absoluta, mas a lógica de prescrição é a mesma.",
    tags: ["homens", "divisão", "split", "ABC", "superior/inferior", "empurrar-puxar-pernas", "fisiculturismo", "bi-set", "repetições máximas", "volume", "costas e bíceps", "peito e tríceps", "testosterona"],
    secoes: [
      {
        t: "Base fisiológica",
        itens: [
          "Homens têm em média maior proporção de fibras tipo II, maior hipertrofia absoluta e ombros mais largos, que comportam mais massa e dão vantagem mecânica à cintura escapular (NSCA cap. 8).",
          "Hipertrofia é regulada principalmente pela deformação mecânica (via Akt/mTOR), independentemente da concentração hormonal; a resposta hormonal aguda é coadjuvante (NSCA cap. 5).",
          "A fibra tipo II hipertrofia mais que a tipo I; proporção de fibras rápidas pode determinar o potencial de ganho de massa (NSCA cap. 5).",
          "Ganho de força varia com o nível: cerca de 40% em destreinados, 20% em moderadamente treinados, 16% em treinados, 10% em avançados e 2% em elite (NSCA cap. 5).",
        ],
      },
      {
        t: "Divisões clássicas",
        tabela: {
          cab: ["Divisão", "Exemplo semanal", "Fonte"],
          linhas: [
            ["3 grupos, 1×/sem cada (iniciante)", "Seg costas+bíceps / Qua pernas+abdome / Sex peito+tríceps", "BBBEG variante 1"],
            ["3 grupos em rodízio", "Treino a cada 2 dias, 4–5 sessões em algumas semanas", "BBBEG variantes 3–4"],
            ["Superior/inferior 4×", "Inferior seg/qui, superior ter/sex", "NSCA tabela 18.6"],
            ["Empurrar/inferior/puxar 5×", "Peito-ombro-tríceps / inferior / costas-trapézio-bíceps", "NSCA tabela 18.6"],
            ["Peito-costas / inferior / ombros-braços 6×", "Ciclo de 3 dias repetido", "NSCA tabela 18.6"],
            ["4 sessões por grupo corporal", "Pernas+ombros / peito+costas / pernas / superiores, com 1 dia de folga entre elas", "MENFIT, Hollywood muscle"],
          ],
        },
        itens: [
          "Lógica do Levy (BBBEG): juntar um grupo grande e um pequeno que já trabalha como sinergista (peito+tríceps, costas+bíceps; abdome após pernas) (BBBEG, Plano de treino).",
          "NSCA: sem diferença de hipertrofia ou força entre divisão e corpo todo com volume igualado; a divisão permite mais volume por grupo e combina com a fase de fora de temporada (NSCA cap. 18).",
        ],
        figs: ["BBANAT2 p. 64", "BBANAT2 p. 104"],
      },
      {
        t: "Variáveis usadas nos programas masculinos",
        itens: [
          "Levy: 3 exercícios por grupo (±1) e 3 séries por exercício; séries de trabalho de 8–10 repetições; ao chegar a 10 repetições corretas, aumentar a carga na sessão seguinte; pirâmide de aquecimento (12 → 10 → série principal) (BBBEG, Repetições e séries).",
          "Men's Fitness (Hollywood muscle): levantamento principal com ‘4 + repetições máximas’ e 2 min de intervalo, acessórios de 8–12 repetições em bi-set, cadência 2010; repetir o bloco de 4 a 8 semanas (MENFIT, Build muscle).",
          "Protocolo de repetições máximas: 1ª série a ~60% de 1RM, +5% a cada série, última série de volta a 60% até a falha; na sessão seguinte, +5% em tudo (MENFIT, terminologia).",
          "Thibaudeau: um composto por sessão, 5 × 4–6 em bi-set com antagonista (20–30 s entre os dois, 2 min após), depois 30 repetições com 30% menos carga no menor tempo possível (MENFIT, Expert advice).",
          "Chaplin: aumentar o volume no máximo 1 série ou 1–2 repetições por exercício de uma sessão para a outra — dose mínima eficaz (MENFIT, Expert advice).",
          "Nutrição: 10–20% acima da manutenção para massa; ~10% para força (MENFIT, Hollywood muscle). Proteína 1,6–2,2 g/kg/dia e cerca de 500 kcal/dia extras para ganhar peso (NSCA cap. 11).",
        ],
        figs: ["MENFIT p. 57", "MENFIT p. 60"],
      },
      {
        t: "Ênfases por exercício",
        itens: [
          "Supino: pegada na largura dos ombros ou pouco maior; fechada enfatiza parte interna do peitoral e tríceps; aberta, parte externa; parar pouco antes do bloqueio mantém tensão no peitoral; lombar muito arqueada desloca para o peitoral inferior (BBANAT2 cap. 2).",
          "Barra fixa/puxada: quanto mais aberta a pegada, mais o foco vai para a porção lateral do grande dorsal (largura); pegada supinada fechada enfatiza extensão do ombro e dorsal inferior interno (BBANAT2 cap. 3).",
          "Levantamento terra: coluna neutra, barra junto ao corpo; versão com joelhos estendidos (stiff) desloca para glúteos e isquiotibiais (BBANAT2 cap. 3).",
          "Agachamento: base, posição dos pés e da barra mudam o foco entre quadríceps, adutores e glúteos (BBANAT2 cap. 5).",
          "Braços: Men's Fitness defende treino de corpo todo/empurrar-puxar com ênfase em bíceps e tríceps, em vez de séries intermináveis de rosca (MENFIT, Big arms).",
        ],
        figs: ["BBANAT2 p. 102", "BBANAT2 p. 112", "BBANAT2 p. 166"],
      },
      {
        t: "Condicionamento dentro do programa",
        itens: [
          "Levy: aeróbio logo após a musculação, no máximo 30 min; ou em dias de folga, até 45 min, 2–3×/sem (BBBEG, Plano de treino).",
          "Thibaudeau: trocar aeróbio contínuo por finalizadores ‘strongman’ (caminhada do fazendeiro, afundo andando, trenó) 5 × 1 min/1 min e 2 sessões de tiros por semana (MENFIT, Expert advice).",
          "NSCA: treino concorrente pode reduzir ganhos de girth, força máxima e sobretudo potência; aeróbio extenso não é necessário para recuperação em esportes de força (NSCA cap. 3).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Frequência por grupo muscular",
        texto: "Levy: cada grupo 1×/sem, treinado intensamente, basta. NSCA: entre sessões que estressam o mesmo grupo, pelo menos 1 e não mais que 3 dias de descanso; com volume igualado, frequência não muda a hipertrofia.",
        fontes: ["BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Papel dos hormônios",
        texto: "Men's Fitness e Levy atribuem o ganho a ‘liberar hormônios anabólicos’ (testosterona, GH) e dão dicas para elevar a testosterona. NSCA: a deformação mecânica ativa a síntese proteica independentemente da concentração hormonal.",
        fontes: ["MENFIT", "BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Aeróbio logo após a musculação",
        texto: "Levy recomenda aeróbio imediatamente após o treino por ‘queimar mais gordura’. NSCA alerta para a interferência do treino concorrente sobre força e potência.",
        fontes: ["BBBEG", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Faixa de repetições para hipertrofia",
        texto: "Levy (8–10), Men's Fitness (8–12 nos acessórios) e NSCA (8–12 a 67–80% de 1RM como referência) convergem.",
        fontes: ["BBBEG", "MENFIT", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Iniciante: 3 sessões/sem com folgas (MENFIT, mitos; BBBEG variante 1).",
        "Avançar para 4–6 sessões em divisão quando o volume por sessão ficar excessivo.",
        "Aumentar carga ao atingir o topo da faixa de repetições com técnica correta.",
      ],
      seguranca: [
        "Aquecimento geral 5–10 min + séries leves de aproximação (BBBEG).",
        "Ombro doloroso: rotação externa com elástico 2 × 20 antes do treino de superiores (BBBEG).",
        "Dor durante o exercício: parar; técnica perfeita em todas as repetições (MENFIT).",
      ],
      pode: [
        "Divisões por grupo ou superior/inferior — escolher pela disponibilidade.",
        "Bi-sets agonista/antagonista para poupar tempo.",
      ],
      naoPode: [
        "Aumentar volume bruscamente (ex.: de 3 × 5 para 10 × 5) (MENFIT).",
        "Treinar doente ou exausto (BBBEG).",
      ],
    },
    fontes: [
      { f: "MENFIT", ref: "mitos (pp. 10–11); Expert advice (pp. 16–21); Build muscle — terminologia, Hollywood muscle, Big arms (pp. 54–103)" },
      { f: "BBBEG", ref: "Before the training (pp. 7–20); nutrição e testosterona (pp. 68–83)" },
      { f: "BBANAT2", ref: "cap. 2 peito, cap. 3 costas, cap. 5 pernas (pp. 64–65, 102–113, 166–167)" },
      { f: "NSCA", ref: "cap. 3 (pp. 220–222); cap. 5 (pp. 299–304, 331); cap. 8 (pp. 440, 452, 459); cap. 11 (pp. 643–644); cap. 18 tabela 18.6 (pp. 1212–1214)" },
    ],
  },
  // ───────────────────────────── TIPOS DE TREINO ─────────────────────────────
  {
    id: "m-hipertrofia",
    genero: "todos",
    tipo: "hipertrofia",
    grupo: "Hipertrofia",
    titulo: "Hipertrofia: mecanismos e prescrição",
    resumo:
      "A hipertrofia resulta da soma de tensão mecânica (principal), estresse metabólico e dano muscular, que ativam a via Akt/mTOR e elevam a síntese proteica por até 48 h. Referência NSCA: 67–80% de 1RM, 8–12 repetições, 3–6 séries por exercício, 60–90 s (monoarticulares) a 2–3 min (multiarticulares) — mas cargas de 30% a 80% funcionam se a série chega perto da falha, e o volume total é o principal determinante.",
    tags: ["hipertrofia", "tensão mecânica", "estresse metabólico", "dano muscular", "mTOR", "volume", "falha", "RIR", "PSE", "intervalo", "frequência", "drop-set", "bi-set", "série composta", "pré-exaustão", "hiperplasia"],
    secoes: [
      {
        t: "Mecanismos",
        itens: [
          "Hipertrofia = aumento da área de secção transversa da fibra por acréscimo de actina e miosina e de miofibrilas (novos miofilamentos na periferia da miofibrila) (NSCA cap. 5).",
          "Tensão mecânica: a deformação da fibra ativa Akt/mTOR, AMPK e MAPK independentemente de hormônios; síntese proteica elevada por até 48 h após a sessão (NSCA cap. 5).",
          "Estresse metabólico: cargas baixas a moderadas, alto volume e intervalos curtos (estilo fisiculturismo) acumulam metabólitos e geram a maior resposta hormonal aguda (NSCA cap. 5).",
          "Dano muscular: máximo após a primeira sessão e desprezível após cerca de 10 semanas de treino regular; contribui via inflamação e remodelação (NSCA cap. 5).",
          "Aumento de área mensurável só após 3–4 semanas (9–12 sessões); ganho mais rápido no início e depois desacelera (NSCA cap. 5).",
          "Hiperplasia: demonstrada em animais, controversa em humanos; se existir, responde por pequena fração (talvez <10%) do ganho (NSCA cap. 5).",
          "Fibras tipo II crescem mais; com treino, IIx migra para IIa (em 8 semanas de 6–12RM, de ~18% para ~7% de IIx em homens e mulheres) (NSCA cap. 5).",
        ],
      },
      {
        t: "Prescrição — variáveis",
        tabela: {
          cab: ["Variável", "Referência", "Observação"],
          linhas: [
            ["Intensidade", "67–80% de 1RM, 8–12 repetições", "Cargas <60% ou >60% dão hipertrofia semelhante se até a falha; cargas altas recrutam mais unidades tipo II"],
            ["Séries", "Iniciante 1–3; intermediário/avançado ≥3; 3–6 por exercício", "Volume maior associa-se a mais hipertrofia"],
            ["Repetições por nível", "Iniciante 8–12; intermediário 6–12; avançado 3–12", "Com poucas repetições, muitas séries (ex.: 10 × 3)"],
            ["Intervalo", "Multiarticular 2–3 min; monoarticular 60–90 s", "3 min > 1 min em hipertrofia; intervalos mais longos permitem mais volume-carga"],
            ["Frequência", "Iniciante 2–3, intermediário 3–4, avançado 4–7 sessões/sem", "Com volume igualado, frequência por grupo não muda a hipertrofia"],
            ["Proximidade da falha", "RIR 2–3 / PSE 7–8 como faixas", "Falha não é necessária; quanto mais perto da falha, maior a fadiga nas 24 h seguintes"],
          ],
        },
        itens: ["Fonte da tabela: NSCA cap. 18 (tabelas 18.4, 18.11, 18.13, 18.15 e texto)."],
      },
      {
        t: "Progressão",
        itens: [
          "Regra 2-para-2: se o atleta faz 2 repetições acima do alvo na última série em duas sessões seguidas, aumentar a carga na próxima. Limitação: pode induzir treino até a falha e ignorar técnica (NSCA cap. 18).",
          "Incrementos sugeridos (≈3 × 5–10): mais fraco/menos treinado, superior 1–2 kg e inferior 2–4 kg; mais forte, superior 2–4+ kg e inferior 4–7+ kg; ou 2,5–10% relativos (NSCA cap. 18).",
          "Autorregulação: PSE/RIR funcionam melhor combinados a um método objetivo (%1RM); iniciantes estimam mal o esforço (NSCA cap. 18).",
          "Periodização: fase de hipertrofia/resistência de força com 50–75% de 1RM, 3–6 × 8–20, alto volume (NSCA cap. 22).",
          "Prática popular: ao fazer 10 repetições corretas, aumentar a carga (BBBEG); se na 8ª repetição ainda conseguiria mais 4, a carga está leve (W90 cap. 1).",
        ],
      },
      {
        t: "Métodos avançados",
        tabela: {
          cab: ["Método", "Como fazer", "Fonte"],
          linhas: [
            ["Bi-set (superséries) agonista/antagonista", "Dois exercícios de grupos opostos sem pausa (ex.: rosca → tríceps na polia)", "NSCA cap. 18; DELAFEM"],
            ["Série composta", "Dois exercícios do mesmo grupo em sequência (ex.: rosca com barra → rosca martelo)", "NSCA cap. 18"],
            ["Tri-set", "Três exercícios em sequência, pausa só após o terceiro", "MENFIT"],
            ["Drop-set", "Na falha, retirar cerca de 1/3 da carga e continuar; no máximo 2 reduções por série", "DELAFEM"],
            ["Pré-exaustão", "Isolado até a exaustão → multiarticular do mesmo grupo", "DELAFEM"],
            ["Pós-exaustão", "Multiarticular pesado → isolado do mesmo grupo", "DELAFEM"],
            ["Tensão contínua", "Não bloquear articulação no ponto de alívio (ex.: parar antes da extensão completa)", "DELAFEM; BBANAT2"],
            ["Séries pesadas curtas", "10 × 3 com carga alta em vez de 3 × 10 — não em todos os exercícios (sessões longas)", "NSCA cap. 18"],
            ["Repetições máximas em pirâmide", "60% → +5%/série → volta a 60% até a falha", "MENFIT"],
          ],
        },
        itens: [
          "Bi-sets e séries compostas são eficientes em tempo, porém mais exigentes — podem não servir para destreinados (NSCA cap. 18).",
        ],
        figs: ["BBANAT2 p. 122", "BBANAT2 p. 10"],
      },
      {
        t: "Erros comuns",
        itens: [
          "Treinar sempre até a falha ou usar dor tardia (DOMS) como termômetro do treino — o dano diminui com a adaptação e não é requisito (NSCA cap. 5 e 18).",
          "Muitas séries baixas de carga leve até a falha: risco aumentado de lesão (NSCA cap. 18).",
          "Encurtar intervalos em multiarticulares pesados, reduzindo o volume-carga (NSCA cap. 18).",
          "Trocar de exercício o tempo todo no início — o aprendizado motor atrasa o ganho (DELAFEM passo 18).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Dor tardia e falha como sinais de treino eficaz",
        texto: "W90: se a dor tardia diminui, o treino não está desafiador o suficiente, e é preciso chegar perto da falha. NSCA: o dano muscular torna-se desprezível após ~10 semanas e a falha não é necessária para maximizar hipertrofia.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Intervalos curtos para hipertrofia",
        texto: "Tradição do fisiculturismo e Delavier (30–45 s) privilegiam intervalos curtos. NSCA: intervalos de 3 min geraram mais hipertrofia que 1 min; sugere 2–3 min em multiarticulares.",
        fontes: ["DELAFEM", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Volume como principal motor",
        texto: "NSCA (3–6 séries por exercício; mais volume, mais hipertrofia) e Levy (3 exercícios × 3 séries por grupo) apontam o volume como eixo, com progressão de carga.",
        fontes: ["NSCA", "BBBEG"],
      },
    ],
    orientacoes: {
      progressao: [
        "Começar com 1–3 séries, subir para ≥3 conforme a adaptação.",
        "Progredir carga pela regra 2-para-2 ou por RIR.",
        "Métodos avançados só após base técnica e de volume.",
      ],
      seguranca: [
        "Falha concentrada em máquinas e exercícios seguros; evitar falha em agachamento/terra sem auxiliar.",
        "Intervalos maiores em exercícios de grande massa muscular.",
      ],
      pode: [
        "Ampla faixa de cargas (30–80% de 1RM) se próximo da falha.",
        "Divisão ou corpo todo, desde que o volume semanal seja equivalente.",
      ],
      naoPode: [
        "Usar dor tardia como critério de progresso.",
        "Treinar até a falha em todas as séries de forma rotineira.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 5 Adaptações ao treino anaeróbio (pp. 299–306); cap. 18 (pp. 1212–1255); cap. 22 (pp. 1595–1596)" },
      { f: "DELAFEM", ref: "Aumentando a intensidade (pp. 26–29); passo 18 (p. 25)" },
      { f: "MENFIT", ref: "terminologia (pp. 54–55)" },
      { f: "BBBEG", ref: "Repetições e séries (pp. 19–20)" },
      { f: "W90", ref: "cap. 1 (pp. 15–18)" },
      { f: "BBANAT2", ref: "Anatomic focus (pp. 10–11, 122)" },
    ],
  },
  {
    id: "m-forca-potencia",
    genero: "todos",
    tipo: "forca",
    grupo: "Força",
    titulo: "Força máxima e potência",
    resumo:
      "Força máxima exige cargas ≥85% de 1RM em ≤6 repetições nos exercícios básicos, ≥3 séries e 2–5 min de intervalo; potência usa cargas que maximizam velocidade (do peso corporal a ~30% em saltos e arremessos; 75–90% nos levantamentos olímpicos e derivados), com volume baixo e o exercício de potência sempre no início da sessão. A pliometria complementa, com 48–72 h entre sessões e pré-requisitos de força.",
    tags: ["força máxima", "potência", "1RM", "levantamentos básicos", "agachamento", "supino", "levantamento terra", "levantamento olímpico", "arremesso", "arranco", "power clean", "pliometria", "contatos", "intervalo longo", "periodização"],
    secoes: [
      {
        t: "Carga, repetições, séries e intervalo",
        tabela: {
          cab: ["Objetivo", "Carga", "Repetições", "Séries", "Intervalo"],
          linhas: [
            ["Força (exercícios básicos)", "≥85% de 1RM", "≤6", "Iniciante 1–3; intermediário/avançado ≥3", "2–5 min"],
            ["Potência — esforço múltiplo (olímpicos)", "75–85% de 1RM", "3–5", "3–5 (avançado até 6)", "2–5 min"],
            ["Potência — esforço único", "80–90%", "1–3", "1–3 (avançado 3–6)", "2–5 min"],
            ["Acessórios no bloco de força", "Até 8RM", "≥8", "1–3", "≈1 min se 12RM"],
          ],
        },
        itens: [
          "Fonte: NSCA cap. 18 (tabelas 18.11, 18.13 e 18.15). Exemplo: 1RM de 100 kg no supino → 4 repetições com ~90% (~91 kg).",
          "Meta-análise citada pela NSCA: cargas ≥80% de 1RM dão o maior ganho de força; ≤30% em tarefas balísticas, o maior ganho de salto vertical; 40–70%, o mais adequado para potência (NSCA cap. 18).",
          "Dose–resposta: cerca de 8 séries por grupo muscular com 85% de 1RM produziram o maior ganho de força (NSCA cap. 18).",
          "3 min de intervalo no agachamento deram mais força que 30 s (NSCA cap. 18).",
        ],
      },
      {
        t: "Potência: cargas ótimas",
        itens: [
          "Potência pico no agachamento com salto: 0% (peso corporal); atletas de potência treinados podem atingir o pico com 30–60% de 1RM do agachamento (NSCA cap. 5).",
          "Agachamento: pico a ~56% de 1RM; power clean: ~80%; arremesso de supino (bench throw): 46–62% (NSCA cap. 5).",
          "Agachamento e terra a 90% de 1RM geram até o dobro da potência do 1RM, pois a repetição é muito mais rápida (NSCA cap. 18).",
          "Derivados olímpicos (NSCA tabela 18.14): variações com recepção (clean/arranco do meio da coxa ou do joelho) 60–90% de 1RM, 2–5 repetições; puxadas sem recepção podem usar 80–140% de 1RM da variação com recepção; jump shrug 30–45%; push press 70–90%.",
          "Ordem: exercícios de potência primeiro, depois outros básicos, depois acessórios (NSCA cap. 18).",
          "Treino concorrente de endurance prejudica mais a potência e a taxa de desenvolvimento de força do que a força lenta (NSCA cap. 5).",
        ],
      },
      {
        t: "Levantamentos básicos — linhas gerais",
        itens: [
          "Agachamento: coluna neutra, cabeça alta; base e posição da barra mudam o foco muscular (BBANAT2 cap. 5).",
          "Levantamento terra: pés sob o quadril, pegada na largura dos ombros (mista impede rotação da barra), barra junto ao corpo, coluna nem arredondada nem hiperestendida (BBANAT2 cap. 3).",
          "Supino: pés firmes no chão, glúteos e ombros no banco, barra na linha dos mamilos (BBANAT2 cap. 2).",
          "Thibaudeau: para força ‘funcional’ com hipertrofia, 4–6 repetições; 1–3 repetições com carga máxima é o padrão de força máxima de velocistas e jogadores de rúgbi (MENFIT, Expert advice).",
          "WOMEN chama de ‘força’ 3–5 séries de 5–8 repetições com cadência lenta (~3 s cada fase) e 90 s–2 min (WOMEN, Programas).",
        ],
        figs: ["BBANAT2 p. 166", "BBANAT2 p. 112", "BBANAT2 p. 64", "MENFIT p. 57"],
      },
      {
        t: "Pliometria",
        tabela: {
          cab: ["Experiência", "Baixa intensidade", "Moderada", "Alta"],
          linhas: [
            ["Iniciante", "80–100 contatos", "até 40", "Não recomendada"],
            ["Intermediário", "100–120", "20–100", "até 20"],
            ["Avançado", "120–200", "20–120", "20–40"],
          ],
        },
        itens: [
          "Volume em contatos por sessão (NSCA tabela 19.6). Membro superior: 3–5 séries de 3–5 arremessos.",
          "Frequência 1–4 sessões/sem; 48–72 h entre sessões; não repetir volume moderado-alto no mesmo segmento em dias seguidos (NSCA cap. 19).",
          "Recuperação: 5–10 s entre repetições de salto em profundidade e 2–5 min entre séries (razão trabalho:pausa 1:5 a 1:10); fadiga pode reduzir o salto por até 72 h (NSCA cap. 19).",
          "Programas de 6–10 semanas; salto vertical melhora já em 4 semanas (NSCA cap. 19).",
          "Pré-requisitos de força (sugeridos por autores): saltos repetidos ≈ agachamento de 1× o peso corporal; saltos em profundidade com caixa ≤30 cm ≈ 1,5×; caixa >30 cm ≈ 2×. A antiga regra de 1,5× para qualquer pliometria foi flexibilizada — ensinar mecânica de aterrissagem a todos (NSCA cap. 19).",
        ],
      },
      {
        t: "Periodização",
        tabela: {
          cab: ["Fase", "Intensidade", "Volume"],
          linhas: [
            ["Hipertrofia/resistência de força", "50–75% de 1RM", "3–6 × 8–20"],
            ["Força básica", "80–95% de 1RM", "2–6 × 2–6"],
            ["Força/potência", "30–95% conforme exercício", "2–5 × 2–5"],
            ["Polimento (pico, 1–2 semanas)", "50% a ≥93%", "1–3 × 1–3"],
            ["Manutenção", "85–93%", "≈2–5 × 3–6"],
            ["Repouso ativo", "Recreativo", "1–4 semanas"],
          ],
        },
        itens: ["Fonte: NSCA cap. 22 (tabela 22.3)."],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "O que é ‘treino de força’",
        texto: "WOMEN e W90 chamam de força faixas de 5–8 ou 8–12 repetições; NSCA reserva força máxima para ≥85% de 1RM e ≤6 repetições.",
        fontes: ["WOMEN", "W90", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Faixa de força",
        texto: "Men's Fitness (1–3 para força máxima, 4–6 para força com massa) e NSCA (≤6 repetições) coincidem.",
        fontes: ["MENFIT", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Base de técnica e hipertrofia → força básica → potência (NSCA cap. 22).",
        "Pliometria: baixa → moderada → alta intensidade conforme experiência e força.",
      ],
      seguranca: [
        "Auxiliar (spotter) em supino e agachamento pesados.",
        "Técnica estável antes de aumentar carga, mesmo que a regra 2-para-2 indique.",
        "Saltos em profundidade só com base de força e técnica de aterrissagem.",
      ],
      pode: [
        "Combinar dias pesados e leves (cargas 10–15% diferentes) para treinar mais vezes.",
        "Usar 90% de 1RM em vez de 1RM para gerar mais potência.",
      ],
      naoPode: [
        "Colocar exercício de potência após os básicos fatigantes.",
        "Pliometria de alto volume em dias consecutivos.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 5 (pp. 331–332); cap. 18 (pp. 1215–1255, tabelas 18.11–18.15); cap. 19 (pp. 1276–1292); cap. 22 (pp. 1595–1599)" },
      { f: "BBANAT2", ref: "supino, terra, agachamento (pp. 64–65, 112–113, 166–167)" },
      { f: "MENFIT", ref: "Expert advice (pp. 16–17); Strongman (pp. 84–93)" },
      { f: "WOMEN", ref: "Programas (p. 166)" },
      { f: "W90", ref: "cap. 6 (p. 76)" },
    ],
  },
  {
    id: "m-resistencia-muscular",
    genero: "todos",
    tipo: "resistencia",
    grupo: "Resistência",
    titulo: "Resistência muscular e treino em circuito",
    resumo:
      "Resistência muscular localizada usa cargas ≤67% de 1RM, ≥12 repetições (até 25 no avançado), 2–3 séries por exercício e intervalos ≤30 s; o circuito encadeia exercícios alternando segmentos com pausa mínima. Gera adaptações oxidativas (mitocôndrias, capilares, tamponamento) e pode elevar o VO2máx, mas não é o melhor estímulo para força máxima.",
    tags: ["resistência muscular", "circuito", "repetições altas", "intervalo curto", "capilarização", "tamponamento", "VO2máx", "strongman", "complexo"],
    secoes: [
      {
        t: "Variáveis (NSCA)",
        tabela: {
          cab: ["Nível", "Repetições", "Séries", "Carga", "Intervalo"],
          linhas: [
            ["Iniciante", "12–15", "1–3", "≤67% de 1RM", "≤30 s"],
            ["Intermediário", "12–15", "≥3", "≤67% de 1RM", "≤30 s"],
            ["Avançado", "12–25", "≥3", "≤67% de 1RM", "≤30 s"],
          ],
        },
        itens: [
          "Volume-carga não fica tão alto porque as cargas são leves e geralmente se fazem 2–3 séries por exercício (NSCA cap. 18).",
          "Adaptações: transições de tipo de fibra, mais mitocôndrias e capilares, maior capacidade tamponante, resistência à fadiga e atividade enzimática (NSCA cap. 5).",
          "Circuito, HIIT e programas de alto volume com intervalos ≤30 s melhoram o VO2máx; em destreinados, treino pesado eleva o VO2máx em 5–8% (NSCA cap. 5).",
        ],
      },
      {
        t: "Como montar um circuito",
        itens: [
          "Alternar inferior/superior ou empurrar/puxar para que um segmento descanse enquanto o outro trabalha; com 20–30 s de pausa entre exercícios isso é o circuito clássico — bom para condicionamento, não ideal para força máxima (NSCA cap. 18).",
          "Delavier: 1 série por grupo e passar ao seguinte sem pausa; 1–2 voltas, 20–30 repetições, evoluindo para 2–3 voltas; começar com 1 sessão/sem e acrescentar dias quando a recuperação ficar rápida (DELAFEM, Circuitos).",
          "WOMEN: circuitos de 3–4 exercícios em sequência, uma série cada, com poucas pausas (WOMEN cap. 1).",
          "Men's Fitness (strongman): 6 exercícios de 30 s cada, 3 min entre voltas, 6 voltas, foco em técnica e repetições rápidas (MENFIT, Strongman).",
          "Complexos: um único implemento (halteres, barra, kettlebell) sem soltar entre os exercícios; descanso só ao fim da sequência (MENFIT, Lose fat).",
        ],
        tabela: {
          cab: ["Exemplo (lógica, mínimo de equipamento)", "Ordem"],
          linhas: [
            ["Delavier, corpo todo", "Afundo → remada com halter → crucifixo inverso inclinado → abdominal; depois acrescenta stiff"],
            ["Delavier, academia", "Agachamento → remada com halter → elevação lateral na máquina → abdominal na máquina"],
          ],
        },
        figs: ["DELAFEM p. 349", "DELAFEM p. 350", "MENFIT p. 91"],
      },
      {
        t: "Erros comuns e limites",
        itens: [
          "Esperar ganho máximo de força com circuito — intervalos curtos limitam a carga (NSCA cap. 18).",
          "Múltiplas séries leves até a falha: atenção ao risco de lesão (NSCA cap. 18).",
          "Repetições altas com técnica degradada; reduzir a carga antes de reduzir as repetições (DELAFEM passo 10).",
          "Circuito com carga leve gera menos consumo de O2 pós-exercício (EPOC) que treino pesado (NSCA cap. 3).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Número de repetições",
        texto: "Delavier sugere 30–50 repetições com cargas leves para gasto calórico e saúde cardiovascular; W90 cita 30–60 para atletas de endurance. NSCA define resistência muscular com 12–25 repetições.",
        fontes: ["DELAFEM", "W90", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Pausas mínimas",
        texto: "Delavier (10–20 s, depois só o tempo de troca), Men's Fitness e NSCA (≤30 s) concordam que o circuito depende de pausas muito curtas.",
        fontes: ["DELAFEM", "MENFIT", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Aumentar voltas e repetições antes de reduzir pausas.",
        "Subir de 1 para 2–3 sessões/sem conforme a recuperação.",
      ],
      seguranca: [
        "Exercícios de técnica simples no circuito; evitar levantamentos olímpicos sob fadiga.",
        "Exercícios de lombar após os que exigem tronco estável.",
      ],
      pode: ["Usar circuito como alternativa ao aeróbio quando falta tempo.", "Usar complexos como finalizador."],
      naoPode: ["Usar circuito como única ferramenta para força máxima."],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 3 (p. 212); cap. 5 (pp. 331–332); cap. 18 (pp. 1218, 1248–1255)" },
      { f: "DELAFEM", ref: "passos 10 e 13; Circuitos (pp. 19–22, 28–29, 349–357)" },
      { f: "WOMEN", ref: "cap. 1 (pp. 15–16)" },
      { f: "MENFIT", ref: "Lose fat (pp. 25–53); Strongman (pp. 84–93)" },
      { f: "W90", ref: "cap. 2 (p. 22)" },
    ],
  },
  {
    id: "m-emagrecimento",
    genero: "todos",
    tipo: "emagrecimento",
    grupo: "Condicionamento",
    titulo: "Musculação para emagrecimento e condicionamento",
    resumo:
      "Perder gordura depende de déficit calórico sustentável; a musculação preserva (ou aumenta) a massa magra durante o déficit e o aeróbio/HIIT amplia o gasto. NSCA: déficit moderado de ~500 kcal/dia com 1,8–2,7 g/kg/dia de proteína; o tipo de dieta importa menos que o total calórico e a adesão. Circuitos, complexos e HIIT são opções eficientes em tempo; o treino pesado gera mais EPOC que o circuito leve.",
    tags: ["emagrecimento", "perda de gordura", "déficit calórico", "proteína", "EPOC", "HIIT", "circuito", "complexo", "aeróbio", "treino concorrente", "composição corporal", "gordura localizada"],
    secoes: [
      {
        t: "Fisiologia do gasto",
        itens: [
          "Musculação aumenta massa magra, taxa metabólica e gasto no exercício e pode reduzir gordura corporal em até 9% (NSCA cap. 5).",
          "EPOC depende da intensidade: treino pesado (3 séries, 8 exercícios, 80–90% de 1RM até a exaustão) gera mais EPOC que circuito leve (4 × 15 a 50%, 8 exercícios). No aeróbio, os maiores EPOC vêm de intensidade >50–60% do VO2máx com >40 min, ou de tiros supramáximos (NSCA cap. 3).",
          "Efeito térmico dos alimentos ≈10–15% do gasto diário; taxa metabólica de repouso pela equação de Cunningham (500 + 22 × massa magra em kg) × fator de atividade (NSCA cap. 11).",
          "Delavier cita estudo em mulheres com sobrepeso: 72, 136 ou 194 min/sem de aeróbio por 6 meses perderam 1,4, 2,1 e 1,5 kg — haveria um teto de perda; em iniciantes, ~136 min/sem pareceu ótimo. Quem começa a se exercitar tende a reduzir a atividade diária, o que anula parte do gasto (DELAFEM, Aeróbio).",
        ],
      },
      {
        t: "Nutrição",
        itens: [
          "Qualquer dieta (baixo carboidrato ou baixa gordura) emagrece se houver déficit; total calórico e adesão são os fatores decisivos (NSCA cap. 11).",
          "Para manter músculo no déficit: 1,8–2,7 g/kg/dia de proteína (≈2,3–3,1 g/kg de massa magra) e déficit moderado de ~500 kcal/dia (NSCA cap. 11).",
          "Meta inicial no sobrepeso/obesidade: perder 10% do peso em 6 meses (NSCA cap. 11).",
          "Men's Fitness: 10–20% abaixo da manutenção para perder gordura; proteína de ‘no mínimo 2 g/kg’ e 20–25 g por refeição (MENFIT, Hollywood muscle; Nutrição).",
          "W90: na fase final, reduzir 200 kcal/dia e acrescentar aeróbio, mirando ~0,45 kg (1 lb) por semana (W90 cap. 7).",
          "Combinar dieta moderada e exercício moderado supera dieta muito restrita ou volume de exercício muito alto isolados (DELAFEM, Aeróbio).",
        ],
      },
      {
        t: "Formatos de treino",
        tabela: {
          cab: ["Formato", "Estrutura (lógica)", "Fonte"],
          linhas: [
            ["Musculação clássica pesada", "Multiarticulares, cargas altas — preserva massa magra e maximiza EPOC", "NSCA cap. 3"],
            ["Circuito", "Exercícios alternados, 20–30 repetições, pausa mínima", "DELAFEM; NSCA cap. 18"],
            ["Complexo", "Um implemento, 5–6 exercícios sem soltar; 2–3×/sem; progride de 2 × 8 para 3 × 10 reduzindo pausas em 4 semanas", "MENFIT, Lose fat"],
            ["HIIT", "Tiros curtos com pausas; deve acumular alguns minutos acima de 90% do VO2máx; eficiente em tempo", "NSCA cap. 3"],
            ["Intervalado na esteira/bike", "Ex.: 30 s de tiro / 90 s caminhando, 20 min, 2×/sem", "MENFIT, Hollywood muscle"],
            ["Aeróbio contínuo", "Baixa intensidade ≥30 min (mais gordura por minuto, menos calorias) ou alta intensidade ~20 min", "DELAFEM, Aeróbio"],
          ],
        },
        itens: [
          "Estudo citado pela NSCA: 4–6 tiros de 30 s a 250% do VO2pico deram adaptações equivalentes a 90–120 min contínuos a 65% em 6 sessões (NSCA cap. 3).",
          "Divisão do tempo (Delavier): prioridade perder gordura → 2/3 aeróbio e 1/3 musculação; tonificar e perder gordura → metade-metade (DELAFEM, Aeróbio).",
          "Aeróbio de membros inferiores antes do treino de pernas reduz a força transitoriamente; antes de treino de superiores não (DELAFEM, Aeróbio).",
          "Para joelho/quadril/lombar dolorosos, bicicleta é a opção menos traumática; escada/simulador recruta mais glúteo que esteira (DELAFEM, Aeróbio).",
        ],
        figs: ["MENFIT p. 27", "MENFIT p. 35", "DELAFEM p. 349"],
      },
      {
        t: "Treino concorrente (musculação + aeróbio)",
        itens: [
          "O aeróbio extenso pode reduzir ganhos de circunferência muscular, força máxima e sobretudo potência; em um estudo clássico a força do agachamento estabilizou e depois caiu nas últimas semanas (NSCA cap. 3).",
          "Mecanismos sugeridos: menor ativação voluntária rápida, glicogênio cronicamente baixo e transição para fibras lentas (NSCA cap. 3).",
          "Em corredores bem treinados, força + pliometria melhoraram o desempenho sem reduzir o VO2máx (NSCA cap. 3).",
          "Prática: separar as modalidades no dia ou na semana quando força/potência são prioridade; dose de aeróbio proporcional ao objetivo.",
        ],
      },
      {
        t: "Gordura localizada e celulite",
        itens: [
          "WOMEN e Men's Fitness: não há perda localizada; abdominais não ‘queimam’ a barriga, e a gordura abdominal costuma ser a última a sair (WOMEN cap. 5; MENFIT, mitos).",
          "Delavier: estrogênio e progesterona favorecem depósito na parte inferior do corpo; contrair o músculo sob o depósito aumenta o fluxo no tecido adiposo local (em estudo, +200% sobre o quadríceps ativo) e aceleraria discretamente a liberação de gordura — resultado em meses (DELAFEM, Glúteos).",
        ],
        figs: ["DELAFEM p. 41", "DELAFEM p. 42"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Aeróbio contínuo e cortisol",
        texto: "Men's Fitness afirma que aeróbio contínuo longo eleva o cortisol e favorece armazenamento de gordura, sendo pouco eficiente. NSCA não sustenta essa afirmação: aponta que o EPOC cresce com intensidade e duração e que o emagrecimento depende do déficit total.",
        fontes: ["MENFIT", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Contar calorias",
        texto: "Men's Fitness: a qualidade dos alimentos importa mais que contar calorias. NSCA: total calórico e adesão são os fatores que mais predizem perda de peso.",
        fontes: ["MENFIT", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Tamanho do déficit",
        texto: "W90 reduz apenas 200 kcal/dia mirando ~0,45 kg/semana; Men's Fitness, 10–20% abaixo da manutenção; NSCA, déficit moderado de ~500 kcal/dia.",
        fontes: ["W90", "MENFIT", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Musculação × aeróbio na perda de gordura",
        texto: "Delavier: aeróbio é mais eficaz para gordura (musculação 30% menos eficaz) e deve ocupar 2/3 do tempo. Men's Fitness: musculação é mais eficaz que o aeróbio e deve ser o núcleo. WOMEN: aeróbio contínuo de 1 h a 45–50% da FCmáx na ‘zona de queima’.",
        fontes: ["DELAFEM", "MENFIT", "WOMEN"],
      },
      {
        tipo: "concorda",
        tema: "Proteína elevada no déficit",
        texto: "NSCA (1,8–2,7 g/kg), W90 (2,2 g/kg) e Men's Fitness (≥2 g/kg) convergem para ingestão proteica alta.",
        fontes: ["NSCA", "W90", "MENFIT"],
      },
    ],
    orientacoes: {
      progressao: [
        "Começar com musculação 2–3×/sem + aeróbio moderado; acrescentar HIIT/complexos conforme a tolerância.",
        "Ajustar a dieta pelas reavaliações (peso, medidas, fotos, dobras).",
      ],
      seguranca: [
        "HIIT e complexos exigem técnica estável — não usar levantamentos complexos sob fadiga em iniciantes.",
        "Obesidade e dor articular: priorizar bicicleta, elíptico e máquinas.",
        "Déficit agressivo acelera perda de massa magra.",
      ],
      pode: ["Musculação pesada também no emagrecimento.", "Circuito em vez de aeróbio quando falta tempo."],
      naoPode: [
        "Prometer perda localizada de gordura.",
        "Reduzir a atividade diária espontânea ao começar a treinar (DELAFEM).",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 3 EPOC, HIIT, treino concorrente (pp. 212, 218–222); cap. 5 (pp. 331–332); cap. 11 (pp. 643–646)" },
      { f: "W90", ref: "cap. 1 e 3 (pp. 15–28); cap. 7 (pp. 99–100)" },
      { f: "BBBEG", ref: "cardio (pp. 7–8); nutrição (pp. 69–85)" },
      { f: "DELAFEM", ref: "Aeróbio (pp. 33–36); Glúteos — celulite (pp. 41–43); Circuitos (pp. 349–357)" },
      { f: "WOMEN", ref: "cap. 1 Role of cardio e dieta (pp. 21–23); cap. 5 (p. 81)" },
      { f: "MENFIT", ref: "mitos (pp. 10–11); Lose fat (pp. 25–53); Hollywood muscle (p. 56); Nutrição (pp. 155–156)" },
    ],
  },
  // ───────────────────────────── PROGRAMAS ─────────────────────────────
  {
    id: "m-plano-90-dias",
    genero: "todos",
    tipo: "hipertrofia",
    grupo: "Programas",
    titulo: "Plano de 90 dias: estrutura e progressão",
    resumo:
      "O plano de 90 dias (W90), dirigido a homens e mulheres e feito com equipamento doméstico, divide 12 semanas em 4 blocos de 3 semanas — preparação geral, força básica, força e potência, pico — com sessões curtas (10–15 min), repetições caindo de 12–15 para 1–8 e nutrição que começa em superávit e termina com leve déficit. A lógica reproduz, de forma simplificada, a periodização linear da NSCA.",
    tags: ["plano de 90 dias", "12 semanas", "periodização linear", "mesociclo", "fases", "treino em casa", "halteres", "pico", "1RM", "nutrição por fases", "repouso ativo"],
    secoes: [
      {
        t: "Estrutura em fases",
        tabela: {
          cab: ["Semanas", "Fase", "Séries × repetições", "Divisão típica"],
          linhas: [
            ["1–3", "Preparação geral: técnica, ‘memória muscular’, resistência de curto prazo", "3–5 séries leves de 8–15 (rotinas de 3 × 12–15)", "Inferior / superior / core (3 sessões + repetição opcional); semana 3 com empurrar e puxar"],
            ["4–6", "Força básica: carga moderada a pesada, densidade muscular", "3–5 × 8–12; aquecimento e desaquecimento ≥15", "Quadríceps-glúteo / peito-ombro-tríceps / posteriores-panturrilha / costas-bíceps; semana 6 com corpo todo"],
            ["7–9", "Força e potência: aumentar carga e aperfeiçoar técnica", "3–5 × 8–12 (rotinas das semanas 8–9 em 6–8)", "Divisão por grupos, 5–6 sessões/sem"],
            ["10–12", "Pico: menos repetições, mais carga", "Após 3–5 séries, reduzir de 8 a 2; buscar 1RM se houver auxiliar (rotinas 1–8)", "Divisão por grupos com dias de pernas opcionais"],
          ],
        },
        itens: [
          "Sessões curtas (10–15 min) com versões iniciante, intermediária (acrescenta exercício ou elástico) e avançada (acrescenta mais um exercício) (W90 caps. 4–7).",
          "Cadência de referência 3:1:1 (3 s excêntrica, 1 s isométrica, 1 s concêntrica); respirar — inspirar na descida, expirar no esforço (W90 cap. 2).",
          "Teste de intensidade: se na 8ª repetição ainda faria mais 4 sem ajuda, aumentar a carga (W90 cap. 1).",
          "Equipamento mínimo: colchonete, elásticos (faixas para quadril), luvas, bola suíça e três pares de halteres de 5 a 20 lb; depois banco estável (W90 cap. 1).",
        ],
      },
      {
        t: "Nutrição ao longo das fases",
        itens: [
          "Taxa metabólica basal média ~1.400 kcal (mulher) e ~1.800 kcal (homem); para ganhar massa, 2.200–2.400 kcal (mulher) e 2.600–2.800 kcal (homem); proteína de 2,2 g/kg/dia (W90 cap. 4).",
          "Porções pela mão: proteína do tamanho da palma; carboidrato na mão em concha; vegetais à vontade (W90 cap. 4).",
          "Reavaliação a cada bloco: perdeu peso sem querer → mais carboidrato e proteína; ganhou gordura → menos carboidrato nas refeições da tarde/noite e mais aeróbio (W90 cap. 5).",
          "Semanas 7–9: cortar gorduras saturadas, sal e açúcar mantendo as calorias; semanas 10–12: −200 kcal/dia + aeróbio, sem refeição livre; semana 12: macros 40/40/20 (proteína/carboidrato/gordura) e menos sódio (W90 caps. 6–7).",
          "Proteína após o treino com carboidrato rápido; hidratação contínua (W90 cap. 3).",
        ],
      },
      {
        t: "Avaliação e fim do programa",
        itens: [
          "Fotos, medidas em contração, peso e, se possível, dobras cutâneas (Jackson/Pollock) e evolução de força no início e a cada bloco (W90 caps. 1 e Wrapping up).",
          "Expectativa do livro: ganhos de força de 20–30% no início, equivalentes a cerca de 0,5–1 kg (1–2 lb) de massa magra (W90 cap. 1).",
          "Após as 12 semanas: 1–2 semanas sem atividade intensa, depois retorno com baixo volume e repetições altas; dieta da semana 1, 7–8 h de sono, mobilidade 10–15 min/dia (W90, Wrapping up).",
        ],
      },
      {
        t: "Leitura crítica à luz da NSCA",
        itens: [
          "A sequência hipertrofia → força básica → força/potência → pico → repouso ativo é a mesma do modelo periodizado da NSCA (50–75% / 3–6 × 8–20 → 80–95% / 2–6 × 2–6 → 2–5 × 2–5 → 1–3 × 1–3 → 1–4 semanas de repouso ativo) (NSCA cap. 22).",
          "Diferença central: no W90 a fase de ‘força’ segue em 8–12 repetições, faixa que a NSCA classifica como hipertrofia; força básica exige 80–95% de 1RM (NSCA caps. 18 e 22).",
          "Frequência inicial (3 sessões) está dentro da faixa de iniciante (2–3) da NSCA; as 5–6 sessões dos blocos finais correspondem ao perfil avançado (NSCA cap. 18).",
          "Proteína de 2,2 g/kg coincide com o teto da faixa da NSCA para ganho de massa (1,6–2,2) (NSCA cap. 11).",
          "Uso para o paciente/aluno: bom modelo de estrutura para iniciante em casa; adaptar cargas (halteres leves limitam a fase de pico) e supervisionar teste de 1RM.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Periodização linear em blocos",
        texto: "W90 (preparação → força básica → força/potência → pico → 1–2 semanas de pausa) segue a mesma lógica do modelo periodizado da NSCA, que prevê repouso ativo de 1–4 semanas.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Faixa de repetições da fase de força",
        texto: "W90 mantém 8–12 repetições nas fases de ‘força básica’ e ‘força e potência’; NSCA: força básica com 80–95% de 1RM e 2–6 repetições.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Déficit na fase final",
        texto: "W90: −200 kcal/dia para ~0,45 kg/semana. NSCA: déficit moderado de ~500 kcal/dia com proteína de 1,8–2,7 g/kg para perder gordura preservando músculo.",
        fontes: ["W90", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Respeitar a ordem dos blocos; não pular a preparação geral.",
        "Dentro de cada bloco, aumentar carga quando sobrarem repetições.",
      ],
      seguranca: [
        "Teste de 1RM só com auxiliar e técnica estável.",
        "Não segurar a respiração em esforço (risco em cardiopatas) (W90 cap. 2).",
        "Avaliação médica prévia em cardiopatas e outras condições listadas pelo livro.",
      ],
      pode: ["Executar em casa com halteres e elásticos.", "Repetir o ciclo após o repouso."],
      naoPode: ["Encadear ciclos sem a pausa de 1–2 semanas.", "Copiar a fase de pico sem base técnica."],
    },
    fontes: [
      { f: "W90", ref: "Introdução e caps. 1–3 (pp. 8–28); caps. 4–7 plano semanal (pp. 31–121); Wrapping up (pp. 252–253)" },
      { f: "NSCA", ref: "cap. 11 (p. 644); cap. 18 tabela 18.4 (p. 1213); cap. 22 tabela 22.3 (pp. 1595–1599)" },
    ],
  },
];
