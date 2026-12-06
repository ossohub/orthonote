import type { TemaRegiao } from "../types";

// Aba TRAUMA do ombro — clavícula, AC, EC, luxação glenoumeral, úmero proximal,
// escápula/glenoide e trauma pediátrico do ombro.
// Texto em palavras próprias; números apenas quando presentes na fonte citada.

export const OC_TRAUMA_OMBRO: TemaRegiao[] = [
  // ───────────────────────────── 1. CLAVÍCULA ─────────────────────────────
  {
    id: "oc-fx-clavicula",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Ombro — fraturas",
    titulo: "Fraturas da clavícula",
    resumo:
      "A ideia de que \"toda clavícula consolida bem\" caiu: nas fraturas diafisárias desviadas, o tratamento conservador tem pseudartrose bem maior que o historicamente aceito. Desvio completo, encurtamento, cominuição, sexo feminino e idade orientam o risco. Terço distal com o conoide desinserido do fragmento medial é instável e tende à pseudartrose; terço medial raramente desvia, mas o desvio posterior é uma emergência potencial.",
    tags: ["clavícula", "Allman", "Robinson", "Neer", "pseudartrose", "placa superior", "placa anteroinferior", "haste elástica", "placa gancho", "coracoclavicular", "ombro flutuante"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Distribuição por Allman (2.035 fraturas, Nordqvist/Petersson): grupo I (terço médio) 76%, mediana de idade 13 anos; grupo II (terço distal) 21%, mediana 47 anos; grupo III (terço medial) 3%, mediana 59 anos (ROCKMAT cap. 8).",
          "No adulto jovem, o esporte responde por grande parte das fraturas (45% em série norte-americana citada no SPRSH cap. 10).",
          "Mecanismo mais comum: queda ou impacto direto sobre o ombro (compressão axial); o terço médio é a zona de transição, mais fina e sem inserções musculares protetoras.",
          "Deformidade típica do desvio: fragmento medial elevado e posteriorizado pelo esternocleidomastóideo; fragmento lateral desce e medializa (peso do membro, peitoral maior, deltoide) — ombro \"caído\" e encurtado.",
          "Politrauma com trauma torácico: fixação precoce da clavícula vem sendo usada; associou-se a menor tempo em UTI (SPRSH cap. 10).",
        ],
      },
      {
        t: "Anatomia aplicada e riscos cirúrgicos",
        itens: [
          "Superfície superior subcutânea, coberta apenas pelo platisma nos dois terços mediais; os nervos supraclaviculares correm logo abaixo do platisma.",
          "Nervo supraclavicular: em geral dois ramos maiores; ramo intermédio em cerca de 49%. O ramo médio é o mais exposto na fratura diafisária e na fixação — neuroma e dormência infraclavicular; pode ficar aprisionado no calo (ROCKMAT cap. 8).",
          "Veia subclávia a uma média de 4,8 mm da face inferior da clavícula medial; a trajetória perigosa de broca é no terço central — brocar de superior para inferior sem protetor é o mecanismo de lesão vascular iatrogênica, com relatos de pseudoaneurisma e óbito (ROCKMAT cap. 8).",
          "Plexo braquial e vasos subclávios passam entre a clavícula e a primeira costela: fragmento lateral deprimido reduz esse espaço (compressão tardia, síndrome do desfiladeiro por calo exuberante).",
          "A clavícula é o único elo ósseo entre o tronco e a cintura escapular; encurtamento leva à protração escapular, mudança da orientação glenoidal e escápula alada recíproca (SPRSH cap. 10).",
        ],
        figs: ["ROCKMAT Fig. 8-1"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Sistema", "Grupos", "Uso prático"],
          linhas: [
            ["Allman", "I terço médio; II terço distal; III terço medial", "Localização; base das demais"],
            ["Neer (terço distal, grupo II)", "Tipo I: ligamentos CC íntegros, estável. Tipo IIA: conoide e trapezoide no fragmento distal, fragmento medial solto. Tipo IIB: conoide roto, trapezoide no fragmento distal. Tipo III: articular na AC, sem lesão ligamentar. Tipo IV: criança — \"pseudoluxação\" AC, CC presos ao periósteo. Tipo V: CC presos a um fragmento intermediário cominuído", "Tipos II e V = conoide desconectado do fragmento medial → instáveis, alto risco de pseudartrose"],
            ["Robinson (1.000 fraturas)", "1 medial (quinto medial), 2 diafisária (três quintos centrais), 3 lateral (quinto lateral); A = desvio menor que 100%, B = desvio maior que 100%; tipo 2B subdividido em simples/cunha (2B1) e cominutiva/segmentar (2B2); tipos 1 e 3 subdivididos por extensão articular", "Única classificação validada que correlaciona tipo e evolução; base do índice prognóstico de pseudartrose"],
            ["Throckmorton e Kuhn (terço medial)", "Cinco padrões: transversa e oblíqua extra-articulares, oblíqua intra-articular, cominutiva, avulsão", "22% das fraturas mediais da série só apareceram na TC"],
          ],
        },
        figs: ["ROCKMAT Fig. 8-13", "ROCKMAT Fig. 8-14", "ROCKMAT Fig. 8-16", "ROCKMAT Fig. 8-18", "SPRSH Fig. 10.1"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "História: mecanismo, mão dominante, profissão (carga/acima da cabeça), esporte e nível, tabagismo, expectativa de retorno.",
          "Exame: pele sob tensão (\"tenting\" = ameaça de exposição), encurtamento clínico (incisura esternal → AC, comparando os lados), exame neurológico e vascular do membro, lesões associadas (EC, AC, úmero proximal, escápula, tórax).",
          "RX: AP e AP com inclinação cefálica (15° a 45°). Zanca (10°–15° cefálico) tira a sobreposição torácica no terço lateral; axial de Velpeau para clavícula mostra o desvio no plano axial (comentário de Lenza, ROCKMAT cap. 8).",
          "O encurtamento medido na AP subestima o real: o traço é oblíquo ao feixe e a deformidade é em três planos (encurta, angula inferiormente e roda medialmente) (ROCKMAT Fig. 8-30).",
          "Terço distal duvidoso: radiografia em adução cruzada (cotovelo puxado para a linha média) acentua a desinserção do conoide — aumento do desvio e do espaço CC e o fragmento distal passando por baixo do medial indicam instabilidade rotatória medial.",
          "TC: terço medial e lesões da EC (incluir as duas EC e metade de cada clavícula), fraturas segmentares, articulares e planejamento de osteotomia; com contraste se houver suspeita vascular (SPRSH cap. 10). Incidência serendipity (40° cefálico, centrada no manúbrio) para terço medial.",
        ],
        figs: ["ROCKMAT Fig. 8-30", "ROCKMAT Fig. 8-85", "ROCKMAT Fig. 8-96"],
      },
      {
        t: "Risco de pseudartrose (terço médio)",
        itens: [
          "Historicamente 0,9% a 4% no conservador; estudos mais recentes apontam 15% a 25% nas desviadas (ROCKMAT cap. 8).",
          "Meta-análise de 1975–2005 (diafisárias desviadas): 15,1% de pseudartrose no conservador × 2,2% no operado (SPRSH cap. 10).",
          "Fatores (revisão sistemática): desvio (RR 2,3), cominuição (RR 1,4), sexo feminino (RR 1,4) e idade avançada; o SPRSH acrescenta encurtamento acima de 2 cm, desvio completo e tabagismo.",
          "Índice prognóstico de Robinson: combina desvio, sexo feminino, cominuição e idade. Exemplos da fonte: mulher de 60 anos, desviada e cominuída → cerca de 75% sem consolidação em 12 semanas e 45% em 24 semanas; homem de 20 anos, desviada não cominuída → 40% em 12 semanas e 7,5% em 24 semanas (SPRSH cap. 10).",
          "Redução fechada sem crepitação sugere interposição de partes moles → maior risco de pseudartrose (ROCKMAT cap. 8).",
        ],
        figs: ["SPRSH Fig. 10.2"],
      },
      {
        t: "Decisão terapêutica — terço médio",
        itens: [
          "Sem desvio (Robinson 2A): tipoia simples para conforto e RX de controle; consolida com boa função.",
          "Tipoia × oito: função igual, tipoia mais confortável; o oito teve mais pseudartrose em um estudo (SPRSH). Nenhuma das duas reduz a fratura — a tipoia é só analgésica.",
          "Indicações clássicas de cirurgia: exposta, pele ameaçada, lesão neurovascular, ombro flutuante com escápula instável, politrauma que precisa mobilizar o membro.",
          "Indicações \"de alta energia\" adotadas mais recentemente: encurtamento acima de 20 mm, desvio completo (sem contato cortical) e cominuição grave (ROCKMAT cap. 8, comentário de Lenza).",
          "Ensaio canadense (COTS): cirurgia com melhor resultado funcional e menos pseudartrose, mas 31% de complicações e 18% de queixas de irritação pelo implante; em 1.350 fixações, 24,6% reoperaram ao menos uma vez (ROCKMAT cap. 8).",
          "Ensaio multicêntrico do Reino Unido (200 pacientes): a vantagem funcional do grupo operado veio sobretudo de evitar a pseudartrose; entre os que consolidaram, pouca diferença — os autores não sustentam fixação primária rotineira (SPRSH cap. 10; ROCKMAT cap. 8).",
          "Na prática: decisão individual e compartilhada. Atleta jovem, arremessador ou trabalhador braçal com desvio completo, encurtamento acima de 2 cm ou fratura segmentar tende a se beneficiar de fixação precoce (recuperação mais previsível).",
        ],
      },
      {
        t: "Técnica cirúrgica — terço médio",
        itens: [
          "Placa superior: biomecanicamente vantajosa e com pouca desinserção; mais proeminente. Parafuso de compressão para cunha (2B1/2B2).",
          "Placa anteroinferior: menos proeminência e menos retirada; parafusos direcionados de anterior para posterior, longe da veia subclávia. Ensaio de placa superior × anteroinferior por MIPO (37 pacientes) sem diferença em consolidação ou Constant (ROCKMAT cap. 8).",
          "Placas pré-moldadas anatômicas com parafusos bloqueados reduzem a proeminência; mesmo assim, a irritação pelo implante é a principal causa de reoperação (retirada em 50% a 100% em algumas séries — ROCKMAT cap. 8).",
          "Proteger os ramos do supraclavicular (incisão oblíqua ou paralela, abaixo da clavícula); protetor de broca e brocagem controlada no terço central.",
          "Haste intramedular: incisões menores, menos desperiostização, preserva os supraclaviculares. A haste elástica de titânio não trava (menos controle de comprimento e rotação) — reservar para fratura simples, longitudinalmente estável (2B1), atletas e adolescentes; retirada com 3–6 meses (SPRSH cap. 10). Em 95 fraturas com haste elástica: 56% precisaram de redução aberta, 2% de pseudartrose, 8% de consolidação viciosa e 4% de migração (ROCKMAT cap. 8).",
          "Pinos lisos rígidos históricos migraram para o tórax — evitar.",
          "ROCKMAT: preferência dos autores pela fixação intramedular (dispositivo híbrido com bloqueio) pelo menor risco de complicação maior; placa obrigatória na pseudartrose com perda óssea (enxerto intercalar, eventualmente dupla placa).",
        ],
        figs: ["SPRSH Fig. 10.3", "SPRSH Fig. 10.4"],
      },
      {
        t: "Terço distal (lateral)",
        itens: [
          "Cerca de um quarto das fraturas da clavícula; mais em idosos e mulheres, queda simples (SPRSH cap. 10).",
          "O que decide é o conoide: preso ao fragmento medial → desvio pequeno, tipoia; desinserido (Neer II/V) → fragmento medial sobe, fragmento lateral desce com a escápula → alto risco de pseudartrose.",
          "Quatro forças deslocam o tipo II: peso do membro, peitoral maior/menor e grande dorsal, rotação escapular e trapézio puxando o fragmento medial para cima e para trás.",
          "Conservador nas desviadas: pseudartrose em cerca de um terço, mas só um terço destas é sintomática (Robinson, citado no SPRSH) — opção razoável em idoso de baixa demanda.",
          "Opções cirúrgicas: fixação CC (botões/suturas, parafuso CC), placa lateral pré-moldada (com ou sem reforço CC), placa gancho, fios com banda de tensão.",
          "Fixação CC com bom apoio no coracoide resiste a cerca de 750–1.000 N, próximo do complexo ligamentar nativo; a placa gancho, cerca de 460 N (ROCKMAT cap. 8).",
          "Revisão citada no ROCKMAT: 22% de complicações no grupo operado; placa gancho com risco de complicação maior 11 vezes o da fixação intramedular e 24 vezes o das âncoras. Complicações da placa gancho: fratura periimplante medial, erosão do acrômio, luxação do gancho — retirar assim que consolidar.",
          "Pós-operatório com parafuso CC (ROCKMAT): tipoia até controle de 4 semanas; depois AVD com restrição de 5 lb e sem uso repetido acima do ombro; retirada do parafuso sob anestesia local com 8–12 semanas; sem esporte de contato por 6 semanas após.",
          "Dispositivos de poliéster podem causar osteólise da clavícula distal; âncoras/botões transcoracoides podem fraturar o coracoide.",
        ],
        figs: ["ROCKMAT Fig. 8-86", "ROCKMAT Fig. 8-87", "ROCKMAT Fig. 8-95", "SPRSH Fig. 10.5"],
      },
      {
        t: "Terço medial",
        itens: [
          "5% a 6% das fraturas; ligamentos costoclaviculares fortes → raramente desviam. No jovem até cerca de 25 anos, costuma ser lesão fisária (ver tema da EC).",
          "Sem desvio ou desvio anterior: tipoia, analgesia e mobilização precoce.",
          "Desvio posterior com compressão de estruturas mediastinais: redução urgente em ambiente com cirurgia vascular/torácica disponível; desviadas instáveis podem exigir RAFI (SPRSH cap. 10).",
          "Luxação panclavicular (\"clavícula flutuante\"): ruptura simultânea dos ligamentos da EC e AC/CC — entidade distinta.",
        ],
      },
      {
        t: "Complicações",
        itens: [
          "Pseudartrose: dor, estalido, fraqueza e restrição. Hipertrófica = falta de estabilidade → placa rígida em compressão; atrófica = falta de biologia → placa + decorticação de Judet, abertura do canal e/ou enxerto (SPRSH cap. 10). Bons índices de consolidação após placa.",
          "Consolidação viciosa: antes tida como só estética; hoje associada a dor, fadiga precoce, fraqueza (sobretudo acima da cabeça), discinesia escapular e, raramente, compressão neurovascular. Tratamento: reabilitação primeiro; persistindo, osteotomia no plano original da fratura guiada por TC e placa em compressão.",
          "Irritação pelo implante e retirada: a causa mais comum de reoperação após placa.",
          "Infecção: 0% a 18% nas séries operadas citadas por Lenza; refratura após retirada, cicatriz hipertrófica, SDRC e sintomas transitórios do plexo também descritos (ROCKMAT cap. 8).",
          "Neurovascular: lesão iatrogênica da subclávia (rara, grave), neuroma do supraclavicular, compressão tardia do plexo pelo calo.",
          "Ombro flutuante (clavícula + colo da escápula): a maioria não é verdadeiramente instável; fixar a clavícula costuma bastar quando indicado (ver tema da escápula).",
        ],
        figs: ["ROCKMAT Fig. 8-44"],
      },
      {
        t: "Atleta",
        itens: [
          "Atletas toleram mal pseudartrose e consolidação viciosa — fratura desviada, encurtada ou segmentar no atleta de arremesso/contato: considerar fixação precoce.",
          "Após placa: retorno ao treino em 3–6 semanas e à competição em 6–12 semanas na maioria (SPRSH cap. 10).",
          "Haste elástica é atraente no atleta pela consolidação rápida por calo e menor cicatriz, com retirada posterior do implante.",
          "Retorno ao contato com placa in situ é possível, mas a refratura nas extremidades da placa e após a retirada deve ser discutida.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Placa × haste intramedular",
        texto:
          "Os autores do ROCKMAT (cap. 8) preferem fixação intramedular (dispositivo híbrido com bloqueio) para a maioria das fraturas, por menor risco de complicação maior. O comentarista internacional do mesmo capítulo prefere placa superior pela facilidade técnica, e o SPRSH (cap. 10) usa placa como padrão, reservando a haste elástica para fraturas simples e estáveis (2B1) em atletas e adolescentes.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Fixação primária das diafisárias desviadas",
        texto:
          "Os ensaios mostram menos pseudartrose com placa, mas a vantagem funcional vem principalmente de evitar a pseudartrose e há reoperação frequente pelo implante. ROCKMAT cita editorial sugerindo excesso de cirurgia; SPRSH opera o atleta jovem com encurtamento acima de 2 cm. Consenso: decisão individual, com o paciente.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Tipoia × imobilização em oito",
        texto:
          "Inquérito nos EUA: 94% usam tipoia simples; inquérito alemão: 88% preferem o oito (ROCKMAT cap. 8). SPRSH: função igual, tipoia mais confortável e o oito com mais pseudartrose. Nenhum reduz a fratura.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Terço distal instável",
        texto:
          "ROCKMAT e SPRSH concordam: o conoide desinserido do fragmento medial define a instabilidade e o risco de pseudartrose; a placa gancho funciona, mas tem mais complicações e precisa ser retirada.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Perguntar: mecanismo, lado dominante, profissão/esporte, tabagismo e expectativa de retorno.",
      "Examinar pele (tenting), encurtamento clínico comparativo, pulsos e plexo braquial; procurar lesão de AC, EC, escápula e tórax.",
      "RX AP + inclinação cefálica (Zanca no terço lateral); adução cruzada se dúvida sobre o conoide; TC no terço medial ou articular.",
      "Classificar: localização (Allman/Robinson), desvio (maior ou menor que 100%), cominuição, encurtamento; estimar risco de pseudartrose (Robinson).",
      "Sem desvio: tipoia de conforto, RX em 2 e 6 semanas.",
      "Diafisária desviada: discutir conservador × fixação; indicar cirurgia na exposta, pele ameaçada, neurovascular, ombro flutuante instável e, de forma relativa, encurtamento acima de 2 cm, desvio completo, cominuição em paciente ativo.",
      "Terço distal com conoide desinserido: fixação (CC ± placa) no ativo; conservador aceitável no idoso de baixa demanda.",
      "Terço medial com desvio posterior: TC com contraste e redução em centro com cirurgia torácica.",
      "Conservador sem calo e com dor após 3–6 meses: TC e planejar placa (com enxerto se atrófica).",
    ],
    orientacoes: {
      conservador: [
        "Tipoia simples só para conforto; retirar quando a dor permitir (em geral 2–4 semanas).",
        "Pendulares e movimento ativo do cotovelo, punho e mão desde o início.",
        "Evitar carga e elevação acima do ombro até consolidação clínica; contato/impacto só após consolidação radiográfica.",
        "Avisar que o calo forma saliência visível que diminui com meses.",
      ],
      posop: [
        "Tipoia de conforto; pendulares desde o pós-operatório imediato; registrar exame neurovascular (SPRSH cap. 10).",
        "ADM ativa-assistida progressiva nas primeiras semanas; sem carga até sinais de consolidação.",
        "Retorno ao treino em 3–6 semanas e à competição em 6–12 semanas na maioria dos atletas após placa (SPRSH cap. 10).",
        "Terço distal com parafuso CC: retirada do parafuso com 8–12 semanas; sem contato por 6 semanas depois (ROCKMAT cap. 8).",
      ],
      fisioterapia: [
        "Controle escapular desde cedo (retração, depressão) — o encurtamento favorece protração.",
        "Fortalecimento do manguito e periescapulares após consolidação inicial.",
        "No atleta: progressão para pliometria e gesto esportivo após consolidação.",
      ],
      pode: [
        "Usar a mão para tarefas leves à altura da cintura.",
        "Tirar a tipoia em casa quando a dor permitir.",
      ],
      naoPode: [
        "Levantar peso ou fazer força acima do ombro antes da liberação.",
        "Voltar a esporte de contato antes da consolidação comprovada.",
        "Fumar — aumenta o risco de pseudartrose.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 8 — Fractures of the Clavicle" },
      { f: "SPRSH", ref: "cap. 10 — Clavicle Fractures" },
    ],
  },

  // ───────────────────────────── 2. LUXAÇÃO AC ─────────────────────────────
  {
    id: "oc-luxacao-ac",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Ombro — luxações",
    titulo: "Luxação acromioclavicular aguda",
    resumo:
      "Lesão comum no esporte de contato, graduada de I a VI (Rockwood), mas com baixa concordância entre observadores. Tipos I–II são conservadores; IV, V e VI, em regra, cirúrgicos; o tipo III é o eterno debate — tendência atual a tratar de início sem cirurgia e reavaliar em 3–6 semanas (ISAKOS IIIA estável × IIIB instável). Na cirurgia, o objetivo é reconstrução anatômica CC + AC + fáscia deltotrapezial, forte o bastante para reabilitação precoce.",
    tags: ["acromioclavicular", "AC", "Rockwood", "ISAKOS IIIA IIIB", "Zanca", "coracoclavicular", "botão cortical", "placa gancho", "Weaver-Dunn", "enxerto"],
    secoes: [
      {
        t: "Conceitos-chave e biomecânica",
        itens: [
          "Estabilizadores estáticos: ligamentos AC (superior o mais forte, depois o posterior) → estabilidade horizontal (anteroposterior); ligamentos CC (trapezoide e conoide) → estabilidade vertical; fáscia deltotrapezial e cápsula → ambas. Dinâmicos: deltoide e trapézio (SPRSH cap. 8).",
          "Inserções na face inferior da clavícula: trapezoide a cerca de 14,7 mm e conoide a cerca de 32,1 mm da extremidade lateral (posterior); complexo CC com resistência acima de 800 N (SPRSH cap. 8).",
          "Ligamentos AC respondem por 90% da resistência à carga posterior; o trapezoide é o principal restritor à carga axial. Na ressecção da clavícula distal, preservar o ligamento AC superior (cerca de 50% da resistência anteroposterior) e o posterior (mais 25%).",
          "A clavícula roda 40°–50° posteriormente na elevação, só cerca de 8° na AC — fixar rigidamente a AC (pinos, parafuso CC permanente) bloqueia esse acoplamento e tende a falhar ou limitar a função.",
          "Lesão AC é um distúrbio escapular: no tipo III crônico, discinesia em 71% e síndrome SICK em 58% em uma série (Gumina, SPRSH cap. 8); ROCKMAT cita SICK em 11,7% e 2,9% em séries de tipo III.",
          "Mecanismo: queda sobre a ponta do ombro com braço aduzido; o acrômio/escápula é empurrado para baixo e para a frente; rompem-se em sequência ligamentos AC, CC e depois a fáscia deltotrapezial. A deformidade é a queda da escápula, não a subida da clavícula.",
        ],
        figs: ["SPRSH Fig. 8.1", "SPRSH Fig. 8.2", "ROCKMAT Fig. 9-49"],
      },
      {
        t: "Classificação de Rockwood (e ISAKOS)",
        tabela: {
          cab: ["Tipo", "Lesão", "Imagem/clínica", "Conduta habitual"],
          linhas: [
            ["I", "Entorse AC; CC íntegros", "RX normal; dor local", "Conservador"],
            ["II", "AC rotos; CC íntegros (entorse)", "Subluxação AC; espaço CC normal ou pouco aumentado", "Conservador"],
            ["III", "AC e CC rotos", "AC sem contato; espaço CC aumentado 25%–100%; redutível com elevação do cotovelo", "Conservador inicial; cirurgia seletiva (ver ISAKOS)"],
            ["IIIA (ISAKOS)", "Tipo III funcionalmente estável", "Sem cavalgamento na adução cruzada; sem discinesia persistente em 3–6 semanas", "Manter conservador"],
            ["IIIB (ISAKOS)", "Tipo III funcionalmente instável", "Clavícula cavalga o acrômio na adução cruzada; dor, fraqueza do manguito, perda de elevação, discinesia persistente", "Considerar reconstrução"],
            ["IV", "AC e CC rotos; clavícula posterior, dentro/através do trapézio", "Melhor visto no axial; índice de Vaisman (largura AC bilateral no Zanca ≥ 60% maior) sugere tipo IV", "Cirúrgico"],
            ["V", "Como III + desinserção extensa de deltoide e trapézio", "Espaço CC 100%–300% maior; não reduz com encolher o ombro", "Cirúrgico"],
            ["VI", "Clavícula subacromial (VIa) ou subcoracoide (VIb)", "Alta energia, lesões associadas, parestesias", "Cirúrgico (VIa); VIb raramente conservador"],
          ],
        },
        itens: [
          "Confiabilidade inter e intraobservador do Rockwood é baixa, mesmo com TC 3D; em estudo com RM, 34,2% foram reclassificados como menos graves e 11,4% como mais graves (ROCKMAT cap. 9). Não decidir só pelo grau.",
          "Lesão AC completa com espaço CC normal → suspeitar fratura da base do coracoide (Stryker notch, axilar ou TC).",
          "Funk prefere descrever a lesão como \"travada\" (clavícula cavalgando o acrômio, limita a excursão escapular — tende a IIIB) ou \"solta\" (instável mas facilmente redutível — tende a IIIA).",
        ],
        figs: ["ROCKMAT Fig. 9-41", "ROCKMAT Fig. 9-42", "ROCKMAT Fig. 9-105", "SPRSH Fig. 8.3"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Exame: deformidade com ombro \"caído\"; tríade de dor à palpação da AC, dor na adução cruzada e alívio com anestésico local. Teste de Paxinos (pressão do polegar na face posterior da AC).",
          "Testar instabilidade vertical e horizontal da clavícula lateral, comparando com o lado normal; tipo III costuma reduzir com força superior sob o cotovelo; redução com o encolher dos ombros sugere fáscia deltotrapezial íntegra (III, não V).",
          "Exame neurovascular (lesão de plexo é rara) e procurar lesões intra-articulares associadas (SLAP, manguito) se a dor não evoluir como esperado.",
          "RX: Zanca (10°–15° cefálico, cerca de 50% da penetração habitual), bilateral no mesmo filme para comparação; axilar (desvio posterior — tipo IV) e perfil escapular (desvio superior).",
          "Espaço CC normal de 1,1 a 1,3 cm; aumento acima de 25% em relação ao lado normal indica lesão CC completa (SPRSH cap. 8).",
          "Radiografia de estresse com peso: 81% dos membros da ASES não a recomendam de rotina e só 9% mudaram a conduta com ela (ROCKMAT cap. 9). Adução cruzada é a incidência útil para IIIA × IIIB após 3–6 semanas.",
          "TC mostra melhor o desvio ósseo estático; RM avalia partes moles, mas não há evidência suficiente para uso rotineiro (SPRSH cap. 8).",
        ],
        figs: ["ROCKMAT Fig. 9-29", "ROCKMAT Fig. 9-30", "ROCKMAT Fig. 9-31", "SPRSH Fig. 8.6"],
      },
      {
        t: "Decisão terapêutica",
        itens: [
          "I e II: tipoia de conforto, gelo, analgesia, movimento conforme dor. Mesmo assim, sintomas residuais são comuns: em seguimento de 10 anos, mais da metade com sintomas e escores menores (ROCKMAT cap. 9); tipos I e II com 25% de cirurgia em 2 anos em uma série (SPRSH cap. 8).",
          "III: revisão de 1.172 pacientes com 88% de bons resultados no conservador, sem diferença em relação ao operado (SPRSH cap. 8); meta-análises não demonstram superioridade da cirurgia (ROCKMAT cap. 9).",
          "Protocolo de Funk: lesão aguda (menos de 1 semana) → tipoia e reabilitação; cirurgia de imediato só se clavícula \"abotoada\" no trapézio com dor intensa, atleta de arremesso, lesão neurovascular ou exposta. Revisão em 3 semanas: evoluindo bem → seguir; não está lidando bem → reconstrução precoce. Revisão em 3 meses: assintomático → alta; falha → estabilização.",
          "Grupos tradicionalmente candidatos a cirurgia no tipo III: trabalhador braçal pesado, 25 anos ou menos, atleta e uso frequente acima da cabeça — mas sem prova de que se beneficiem mais (ROCKMAT cap. 9).",
          "Atleta: no estudo de Cox, sintomas aos 6 meses em 36% (tipo I), 48% (II) e 69% (III); 30% dos atletas de arremesso não voltaram ao mesmo nível (SPRSH cap. 8).",
          "IV, V e VI: cirúrgicos (deslocamento e lesão de partes moles extensos). No tipo V, Verhaven relatou quase 30% de resultados regulares ou ruins mesmo operando.",
          "Cirurgia precoce × tardia: revisão sistemática sugere vantagem do precoce em função e qualidade da redução, mas com evidência de baixo nível (ROCKMAT cap. 9).",
        ],
      },
      {
        t: "Técnicas cirúrgicas",
        itens: [
          "Princípio atual: reconstrução anatômica dos ligamentos CC (nos pontos isométricos do conoide e trapezoide), reparo/plicatura da cápsula AC e da fáscia deltotrapezial, construção forte e não rígida que permita reabilitação precoce sem retirada rotineira.",
          "Fixação CC com botões corticais (suture button): mais forte que cerclagem, permite rotação, artroscopia possível; séries posteriores mostraram perda de redução por falha do fio, migração do botão e alargamento de túnel — evolução para múltiplos botões e fitas (SPRSH cap. 8).",
          "Reconstrução com enxerto livre (semitendíneo, grácil, extensor dos dedos) — ACCR: carga de falha semelhante ao CC nativo e menos translação anteroposterior que o Weaver-Dunn; a fixação do enxerto é o ponto fraco.",
          "Túneis: diâmetro mínimo, distância de 20–25 mm entre eles e o mais lateral a 10–15 mm da borda lateral; túnel medializado prediz perda precoce de redução (ROCKMAT cap. 9).",
          "Complicações dos túneis: fratura da clavícula e do coracoide. Em 27 pacientes, complicações em 80% com túnel no coracoide × 35% com laçada ao redor do coracoide; revisão/complicação em 8 de 31 (25,8%) em série de ACCR (ROCKMAT cap. 9).",
          "Placa gancho: redução rígida indireta, sem reconstruir o CC; exige retirada. Em cadáver, violou a bursa subacromial em 87% e tocou o supraespinal em 60%; complicações: impacto, lesão do manguito, osteólise/fratura do acrômio, fratura medial à placa, cicatriz hipertrófica (até 63%). Retirada em 10–13 semanas evitou osteólise acromial em uma série (ROCKMAT cap. 9).",
          "Weaver-Dunn (ressecção da clavícula distal + transferência do ligamento coracoacromial): o ligamento coracoacromial reproduz só 25% da carga máxima do complexo CC — falha e recidiva frequentes; hoje reservado a casos crônicos combinado com reforço.",
          "Parafuso CC de Bosworth: falha técnica em 32% em uma série; exige retirada. Pinos transarticulares: risco de quebra e migração (relato de migração para o pulmão) — evitar.",
          "Ligamentos sintéticos (LARS e similares): gerações antigas com osteólise da clavícula e erosão do coracoide; preferência de Funk pela LARS com laçada extra em oito sob o coracoide, 2% de perda de redução em 2 anos (SPRSH cap. 8).",
          "Não ressecar a clavícula distal na lesão instável sem estabilizar — os resultados pioram.",
        ],
        figs: ["ROCKMAT Fig. 9-56", "ROCKMAT Fig. 9-66", "ROCKMAT Fig. 9-74", "ROCKMAT Fig. 9-77", "ROCKMAT Fig. 9-79", "SPRSH Fig. 8.7", "SPRSH Fig. 8.8"],
      },
      {
        t: "Complicações",
        itens: [
          "Perda de redução: a mais frequente; definições variam e taxas relatadas vão de 6% a 100% (ROCKMAT cap. 9). Fatores: túneis mal posicionados, obesidade, membro pesado e musculoso, não adesão às restrições.",
          "Fratura iatrogênica do coracoide (difícil de salvar — placa gancho e fixação separada) ou da clavícula (RAFI).",
          "Artrose AC pós-traumática: mais comum após tratamento cirúrgico e quando a AC fica incongruente; mais frequente após fixação AC que após fixação CC (10 anos). Osteólise e artrose em até 70% após tipo II em algumas séries (ROCKMAT cap. 9).",
          "Ossificação CC: mais frequente após cirurgia, raramente relevante.",
          "Discinesia escapular persistente; lesão neurovascular subclávia na brocagem (conhecer ângulos e profundidades seguros).",
          "Salvamento de falha: reconstrução biológica com tendão (semitendíneo, tibial anterior) com laçada ao redor do coracoide, eventualmente com fixação rígida temporária.",
        ],
        figs: ["ROCKMAT Fig. 9-69", "ROCKMAT Fig. 9-71", "ROCKMAT Fig. 9-73"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Placa gancho",
        texto:
          "O autor do cap. 9 do ROCKMAT usa, desde 2004, placa gancho associada a suturas CC não absorvíveis nos tipos III a V. O SPRSH (cap. 8) considera a placa gancho pior tolerada e com resultados inferiores à fixação CC em meta-análises, preferindo reconstrução anatômica CC com ligamento sintético e reparo AC/deltotrapezial. Prática atual predominante: fixação/reconstrução CC anatômica; placa gancho como opção de salvamento ou em fratura associada do coracoide.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Tipo III: conservador inicial",
        texto:
          "Ambas as fontes indicam tratamento conservador inicial no tipo III e reavaliação em 3–6 semanas (ISAKOS IIIA/IIIB); o ROCKMAT cita De Carli: os resultados não sustentam cirurgia de rotina no tipo III. O critério radiográfico ISAKOS (cavalgamento na adução cruzada) ainda carece de validação, segundo o próprio SPRSH.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Grau como critério de cirurgia",
        texto:
          "A tradição (ROCKMAT) usa o grau radiográfico (IV, V, VI cirúrgicos). O SPRSH, pela baixa reprodutibilidade, não usa o grau como determinante principal e decide pela resposta clínica nas primeiras semanas (\"coper\" × \"não coper\"), exceto em atleta de arremesso, lesão neurovascular, exposta ou clavícula abotoada no trapézio.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Perguntar: mecanismo, lado dominante, esporte (arremesso? contato?), trabalho braçal, expectativa.",
      "Examinar: deformidade, pele, redutibilidade com elevação do cotovelo, instabilidade horizontal, Paxinos, adução cruzada, exame neurovascular e do manguito.",
      "RX: Zanca bilateral, axilar (tipo IV) e perfil escapular; medir espaço CC comparado ao lado normal; se AC completa com CC normal, procurar fratura do coracoide.",
      "Classificar (Rockwood) sabendo da baixa concordância.",
      "I, II e III: tipoia de conforto, gelo, analgesia, fisioterapia escapular precoce.",
      "Cirurgia imediata: IV, V, VI, exposta, neurovascular, clavícula abotoada no trapézio com dor intensa; considerar no atleta de arremesso.",
      "Reavaliar III em 3–6 semanas: dor, fraqueza, perda de elevação, discinesia e cavalgamento na adução cruzada (IIIB) → oferecer reconstrução anatômica.",
      "Retorno a contato e carga pesada no conservador: em geral 6–12 semanas, conforme sintomas.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia larga (apoia o cotovelo) só para conforto; abandonar quando a dor permitir — em geral em cerca de 1 semana (SPRSH cap. 8); ROCKMAT: 1–2 semanas no tipo III, com hidroterapia para acelerar o movimento.",
        "Fortalecimento depois de ADM completa e sem dor local.",
        "Esporte de contato e carga pesada: 6–12 semanas conforme sintomas (SPRSH); ROCKMAT evita força e contato por 12 semanas no tipo III.",
        "Avisar: desconforto local com atividade pode durar até 6 meses; a saliência estética geralmente persiste.",
      ],
      posop: [
        "Fase 1: estabilidade do core e controle escapular, propriocepção sem carga abaixo de 90°, ADM ativa conforme conforto, sem resistência (SPRSH cap. 8).",
        "Fase 2: resistência leve progressiva; reabilitação específica do esporte, pliometria e perturbação.",
        "Fase 3: estabilidade escapular e glenoumeral, controle articular e fortalecimento progressivo.",
        "Progressão por marcos, não por calendário. Retorno ao esporte em 3–4 meses no contato e 6–9 meses no arremesso (SPRSH cap. 8).",
        "Placa gancho: retirada após cerca de 12–16 semanas (ROCKMAT, tipo IV) ou assim que possível para evitar osteólise acromial.",
      ],
      fisioterapia: [
        "Programa em 4 fases de Gladstone no conservador: dor e ADM protegida + isometria → isotônicos → força, potência, resistência e controle neuromuscular → gesto esportivo.",
        "Estabilização escapular dinâmica é o centro (o problema é escapular).",
        "Exercícios esportivos específicos desde cedo, supervisionados (bola no rúgbi, piscina no nadador).",
      ],
      pode: [
        "Usar o braço para atividades leves abaixo do ombro desde cedo.",
        "Gelo e analgesia simples nos primeiros dias.",
      ],
      naoPode: [
        "Carregar peso com o braço pendente nas primeiras semanas após reconstrução (traciona a escápula para baixo).",
        "Supino e treino pesado de força antes da liberação.",
        "Contato/colisão antes de ADM completa, força simétrica e ausência de dor.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 9 — Disorders of the Acromioclavicular Joint" },
      { f: "SPRSH", ref: "cap. 8 — Acromioclavicular Joint Injuries" },
    ],
  },

  // ───────────────────────────── 3. LUXAÇÃO EC ─────────────────────────────
  {
    id: "oc-luxacao-ec",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Ombro — luxações",
    titulo: "Luxação esternoclavicular aguda e lesão fisária medial da clavícula",
    resumo:
      "Lesão rara (menos de 1% das lesões do membro superior), de alta energia, fácil de passar despercebida no politrauma. A anterior é benigna e geralmente tratada por \"negligência habilidosa\"; a posterior é emergência potencial — mais de 30% evoluem com compressão mediastinal. TC (angio-TC se houver suspeita vascular) é obrigatória. Abaixo dos 25 anos, muitas \"luxações\" são descolamentos fisários da clavícula medial, que remodelam.",
    tags: ["esternoclavicular", "EC", "luxação posterior", "fise medial da clavícula", "angio-TC", "serendipity", "redução fechada", "cirurgião torácico", "reconstrução em oito"],
    secoes: [
      {
        t: "Anatomia aplicada",
        itens: [
          "Única articulação verdadeira entre membro superior e esqueleto axial; superfícies incongruentes, estabilidade dada por partes moles.",
          "Estabilizadores estáticos intrínsecos: cápsula com ligamentos EC anterior e posterior (principais na estabilidade anteroposterior) e disco intra-articular (resiste à medialização). Extrínsecos: interclavicular (resiste à queda do ombro) e costoclavicular (restrição à elevação; preservar ou reconstruir na ressecção da clavícula medial). Dinâmicos: subclávio, esternocleidomastóideo e peitoral maior (SPRSH cap. 9).",
          "Atrás da EC: grandes vasos (tronco braquiocefálico, veias braquiocefálicas, subclávias), traqueia, esôfago, plexo braquial e pulmão, separados da cápsula apenas pelos músculos esterno-hióideo e esternotireóideo.",
          "Epífise medial: a última a ossificar e a fundir — ossifica entre os 18 e 20 anos e funde por volta dos 23–25 anos; em cadáveres, fusão completa até os 31 anos (ROCKMAT cap. 10). A fise é mais fraca que os ligamentos: abaixo dos 25 anos, suspeitar sempre de lesão fisária.",
          "A força necessária para luxar posteriormente é cerca de 50% maior que para anteriormente (SPRSH cap. 9).",
        ],
        figs: ["SPRSH Fig. 9.1", "ROCKMAT Fig. 10-11"],
      },
      {
        t: "Mecanismo e classificação",
        itens: [
          "Em geral força indireta sobre o ombro transmitida pela clavícula: escápula protraída (impacto posterolateral) → luxação posterior; escápula retraída (impacto anterolateral) → anterior. Golpe direto na clavícula medial pode empurrá-la para trás (SPRSH cap. 9).",
          "Adolescentes com lesão posterior (meta-análise de 140 casos, idade média cerca de 15 anos): 71% no esporte (futebol americano, rúgbi, luta).",
          "Gravidade: entorse (tipo 1), subluxação (tipo 2), luxação (tipo 3); direção anterior × posterior; aguda, recidivante ou crônica (inveterada).",
          "Classificação de Stanmore para instabilidade EC: tipo I estrutural traumática (inclui lesão fisária), tipo II estrutural atraumática (frouxidão — Marfan, Ehlers-Danlos —, artrite, infecção, consolidação viciosa da clavícula) e tipo III padrão muscular anormal (peitoral maior hiperativo); os pacientes \"migram\" entre os polos.",
          "Em imaturos, luxação verdadeira sem lesão fisária também ocorre — um estudo encontrou as duas formas com prevalência semelhante (ROCKMAT cap. 10).",
        ],
        figs: ["SPRSH Fig. 9.3", "SPRSH Fig. 9.4"],
      },
      {
        t: "Diagnóstico — sinais de alarme",
        itens: [
          "Anterior: proeminência dura da clavícula medial. Posterior: depressão lateral ao esterno e perda do contorno da clavícula — o edema dos primeiros dias pode mascarar.",
          "Posterior com compressão mediastinal em mais de 30%: dispneia (14%), disfagia (22,5%), congestão venosa/edema do membro ipsilateral (14%); também rouquidão e tosse. Complicações descritas: hematoma mediastinal, laceração vascular com óbito, AVC, pneumomediastino, hemopneumotórax e tromboembolismo venoso (0,72%–2,90%) (SPRSH cap. 9).",
          "Exame neurovascular completo do membro e do pescoço; procurar pneumotórax e fraturas de costela associadas.",
          "RX: serendipity (tubo inclinado 40° cefálico, centrado no manúbrio): clavícula acima da linha da contralateral = anterior; abaixo = posterior. Heinig também descrito. Ambas são difíceis de interpretar.",
          "TC: exame de escolha — incluir as duas EC e a metade medial das duas clavículas; diferencia luxação de lesão fisária; reconstrução 3D ajuda no planejamento. Angio-TC na luxação posterior, com urgência se houver qualquer sinal mediastinal.",
          "RM: melhor para ligamentos, disco e cartilagem; útil no jovem para distinguir luxação de lesão fisária (ROCKMAT cap. 10).",
        ],
        figs: ["ROCKMAT Fig. 10-19", "ROCKMAT Fig. 10-31", "ROCKMAT Fig. 10-36", "SPRSH Fig. 9.6"],
      },
      {
        t: "Conduta — luxação anterior",
        itens: [
          "Entorse e subluxação: AINE, gelo, tipoia 4–6 semanas para conforto; evitar reinjúria e contato por cerca de 3 meses ou até ausência de sintomas. Nenhuma órtese protege a EC no retorno ao contato.",
          "Luxação aguda (até 48 h): pode-se tentar redução fechada sob sedação/anestesia — coxim entre as escápulas, pressão posterior sobre a clavícula medial, tração lateral se necessário; tipoia em rotação interna por 4 semanas (SPRSH cap. 9). Reluxa em mais de 50%.",
          "ROCKMAT: no adulto, \"negligência habilidosa\" — aceita a deformidade, menos problemática que os riscos da fixação; no imaturo, tenta redução fechada.",
          "A maioria melhora em 3–6 meses com fisioterapia. Cirurgia (reconstrução em oito com enxerto) só para sintomas persistentes por pelo menos 6 meses após excluir padrão muscular anormal.",
          "Inquérito (212 cirurgiões): a maioria não faria redução aberta aguda após falha da fechada; 60% tratariam de forma conservadora a luxação anterior crônica sintomática (ROCKMAT cap. 10).",
        ],
      },
      {
        t: "Conduta — luxação posterior",
        itens: [
          "Emergência ortopédica: avaliar vias aéreas, deglutição e circulação; angio-TC; avisar cirurgião vascular/torácico.",
          "Redução fechada em centro cirúrgico, sob anestesia geral, com equipe torácica imediatamente disponível e consentimento para redução aberta no mesmo ato.",
          "Janela: idealmente até 48 h. Sucesso de cerca de 56% quando tentada nas primeiras 48 h e 31% entre o 2º e o 5º dia (SPRSH cap. 9); excepcionalmente bem-sucedida até o 10º dia (ROCKMAT). Após 48 h, aderências aumentam o risco de lesão de estruturas posteriores; tecidos cicatrizam na face posterior da clavícula em 1–2 semanas.",
          "Técnica de abdução-tração: coxim de 7–10 cm entre as escápulas, tração no braço abduzido alinhada à clavícula com contratração, levando o braço em extensão; redução com estalo audível e em geral estável. Alternativa: tração em adução (Buckerfield e Castle). Se falhar: preparar a pele e tracionar a clavícula medial anteriormente com pinça de campo (Backhaus) ou pinça de redução pontiaguda.",
          "Pós-redução: TC no dia seguinte (fluoroscopia é enganosa); imobilizador em oito acolchoado, ombros retraídos, 4–6 semanas; esporte evitado por 3–6 meses.",
          "Falha da redução fechada no adulto ou no imaturo com luxação ou lesão fisária sintomática → redução aberta. Em imaturo com lesão fisária assintomática e sem compressão na TC, a redução aberta não é obrigatória (seguimento clínico e por TC) (algoritmo do ROCKMAT).",
          "Lesão posterior inveterada: risco de síndrome do desfiladeiro, erosão da subclávia, lesão do ducto torácico e fístula traqueoesofágica — considerar redução aberta e estabilização, sobretudo no jovem, com angio-TC e cirurgião cardiotorácico presente.",
        ],
        figs: ["ROCKMAT Fig. 10-32", "ROCKMAT Fig. 10-33", "ROCKMAT Fig. 10-35"],
      },
      {
        t: "Técnica aberta e estabilização",
        itens: [
          "Decúbito dorsal, coxins entre as escápulas, membro livre para tração. Incisão paralela à borda superior dos 5–7 cm mediais da clavícula, descendo sobre o esterno; preservar a cápsula anterior para o fechamento.",
          "Reduzir com tração/contratração e pinça na clavícula medial; elevador rombo como alavanca se preciso. Afastador curvo atrás da clavícula ao brocar.",
          "Reparo agudo: cápsula posterior e disco com sutura contínua ancorada, passada por túneis na clavícula (ROCKMAT cap. 10).",
          "Reconstrução: enxerto (semitendíneo, grácil, palmar longo, esternocleidomastóideo ou aloenxerto) em oito por túneis de 3,2 mm no manúbrio e na clavícula — biomecanicamente superior às outras técnicas; fios de alta resistência como reforço (SPRSH cap. 9).",
          "Ressecção da clavícula medial (cerca de 1 cm) só com costoclavicular íntegro ou reconstruído — ressecar com ligamentos rotos piora a instabilidade.",
          "Nunca usar fios de Kirschner ou pinos de Steinmann atravessando a EC: migração para coração, artéria pulmonar, subclávia, tronco braquiocefálico e aorta; os autores do ROCKMAT conhecem oito óbitos e quatro quase-óbitos.",
          "Padrão muscular anormal associado: tratar antes da cirurgia (biofeedback); toxina botulínica no peitoral maior para proteger a reconstrução nos 3 primeiros meses (SPRSH cap. 9).",
        ],
        figs: ["ROCKMAT Fig. 10-37", "ROCKMAT Fig. 10-39", "ROCKMAT Fig. 10-40", "SPRSH Fig. 9.7"],
      },
      {
        t: "Lesão fisária medial da clavícula",
        itens: [
          "Até cerca de 25 anos, muitas \"luxações\" são descolamentos fisários (Salter-Harris I ou II); a epífise fina permanece com o manúbrio e a metáfise se desloca. TC confirma; RM ajuda.",
          "A maioria é sem desvio ou pouco desviada e raramente entra na articulação: tipoia (SPRSH cap. 9).",
          "Anterior desviada: redução fechada e imobilizador em oito por 3–4 semanas, mesmo se estável; consolida rápido e remodela (ROCKMAT cap. 10). Anterior ou posterior que chega após 7 dias: tratamento sintomático, com remodelação conforme a idade.",
          "Posterior desviada: alguns recomendam redução fechada até 7 dias; aberta reservada a sintomas compressivos mediastinais (SPRSH cap. 9). Reduzida, costuma ser estável — em geral dispensa fios.",
          "Mais de 50% das lesões significativamente desviadas tratadas sem redução evoluem com desconforto persistente (SPRSH cap. 9).",
        ],
        figs: ["SPRSH Fig. 9.8", "ROCKMAT Fig. 10-20"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Idade de fusão da fise medial",
        texto:
          "ROCKMAT (cap. 10): ossificação aos 18–20 anos e fusão por volta dos 23–25 anos, com fusão completa podendo ocorrer só aos 31 anos; algoritmo usa 23 anos como corte de imaturidade. SPRSH (cap. 9): fechamento entre 25 e 31 anos e suspeição de lesão fisária abaixo dos 25 anos. Na prática, considerar lesão fisária até cerca de 25 anos e confirmar por TC/RM.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Redução fechada da luxação anterior aguda",
        texto:
          "SPRSH tenta redução fechada nas primeiras 48 h, aceitando reluxação em mais de 50%; ROCKMAT raramente tenta no adulto (\"negligência habilidosa\") e reserva a tentativa ao imaturo. Ambos concordam em não reconstruir de forma primária a luxação anterior.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Luxação posterior",
        texto:
          "As duas fontes tratam a luxação posterior como emergência: angio-TC, redução em centro cirúrgico com cirurgião torácico/vascular disponível, plano de redução aberta no mesmo ato, e proibição de pinos transarticulares.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Suspeitar em todo trauma de alta energia no ombro/tórax; abaixo de 25 anos, pensar em lesão fisária.",
      "Perguntar e examinar: dispneia, disfagia, rouquidão, tosse, edema/congestão venosa do braço, pulsos e plexo.",
      "Pedir TC das duas EC e metade medial das clavículas; angio-TC se posterior.",
      "Anterior: tipoia, analgesia, gelo; aceitar a deformidade no adulto; fisioterapia; reavaliar em 3–6 meses.",
      "Posterior: encaminhar como emergência; redução fechada em centro cirúrgico até 48 h com cirurgião torácico disponível; consentir redução aberta.",
      "Após redução: TC de controle no dia seguinte e imobilizador em oito por 4–6 semanas.",
      "Lesão fisária anterior: conservador (remodela); posterior com compressão: reduzir.",
      "Nunca fixar a EC com fios ou pinos transarticulares.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia ou imobilizador por 4–6 semanas para conforto e proteção (entorse/subluxação).",
        "Evitar reinjúria e contato por cerca de 3 meses ou até ausência de sintomas.",
        "Explicar que a saliência da luxação anterior não reduzida costuma ser bem tolerada.",
      ],
      posop: [
        "Imobilizador em oito acolchoado, com ombros retraídos, por 4–6 semanas após redução fechada ou aberta (ROCKMAT cap. 10).",
        "TC de controle no dia seguinte à redução fechada.",
        "Sem esporte por pelo menos 3–6 meses (SPRSH cap. 9).",
        "Sem carga e sem elevação forçada acima do ombro enquanto imobilizado.",
      ],
      fisioterapia: [
        "Controle escapular e postura (evitar protração).",
        "Reeducação de padrão muscular (peitoral maior) com biofeedback na instabilidade com componente muscular.",
        "Fortalecimento progressivo após a fase de proteção; retorno ao esporte só sem dor e com força simétrica.",
      ],
      pode: [
        "Usar mão e cotovelo para atividades leves.",
        "Retirar o imobilizador para higiene com os ombros mantidos para trás.",
      ],
      naoPode: [
        "Ignorar falta de ar, dificuldade para engolir, rouquidão ou inchaço do braço — procurar emergência.",
        "Voltar a contato antes da liberação.",
        "Carregar peso com o membro nas primeiras semanas.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 10 — Disorders of the Sternoclavicular Joint" },
      { f: "SPRSH", ref: "cap. 9 — The Sternoclavicular Joint" },
    ],
  },

  // ───────────────────────── 4. LUXAÇÃO GLENOUMERAL AGUDA ─────────────────────────
  {
    id: "oc-luxacao-glenoumeral",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Ombro — luxações",
    titulo: "Luxação glenoumeral aguda e fratura-luxação",
    resumo:
      "O ombro responde por cerca de 45% das luxações, quase 85% delas anteriores. No pronto-socorro, as prioridades são radiografar antes de reduzir (fratura do colo sem desvio pode desviar na manobra), documentar nervo axilar e pulso, reduzir com delicadeza e confirmar com axilar. A idade muda o problema: no jovem, recidiva (lesão de Bankart); acima dos 40 anos, lesão do manguito e fratura do tubérculo maior. A luxação posterior é diagnosticada tarde em mais de 60% dos casos.",
    tags: ["luxação do ombro", "luxação anterior", "luxação posterior bloqueada", "nervo axilar", "Stimson", "lidocaína intra-articular", "tubérculo maior", "manguito rotador", "Hill-Sachs reverso", "McLaughlin"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Ombro: cerca de 45% de todas as luxações; quase 85% são anteriores, subcoracoides na maioria (ROCKMAT cap. 13).",
          "Faixa de 15 a 29 anos concentra quase metade das luxações atendidas na emergência.",
          "Posterior: incidência de cerca de 2% (1,1 por 100.000/ano), subacromial em quase todos os casos; diagnóstico perdido em mais de 60% (79% na série de Rowe e Zarins). Associada a convulsão, eletrochoque e trauma de alta energia.",
          "Inferior (luxatio erecta) e intratorácica são raras; a inferior associa-se mais a lesão vascular.",
          "No contato (rúgbi), a luxação/instabilidade é a lesão do ombro que mais afasta o atleta — média de 81 dias (SPRSH cap. 3).",
        ],
      },
      {
        t: "Anatomia aplicada — nervo axilar e artéria",
        itens: [
          "Nervo axilar: sai do fascículo posterior, cruza a face anterior do subescapular, angula para trás junto à cápsula inferior e sai pelo espaço quadrangular. Na luxação anterior, o subescapular empurrado para a frente traciona o nervo, preso acima pelo plexo e abaixo pelo colo do úmero.",
          "Artéria axilar: dividida pelo peitoral menor em três partes; lesões mais comuns na 2ª (avulsão do tronco toracoacromial) e na 3ª (avulsão das circunflexas e subescapular ou ruptura total). O peitoral menor atua como fulcro quando a cabeça luxada empurra a artéria (ROCKMAT cap. 13).",
          "Lesão vascular: mais em idosos (vasos rígidos), na luxação inferior e na redução de luxação antiga confundida com aguda. Calvet (1941): 64 de 91 reduções tardias, mortalidade de 50%.",
        ],
        figs: ["ROCKMAT Fig. 13-11", "ROCKMAT Fig. 13-112"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Anterior: braço em leve abdução e rotação externa, perda do contorno do deltoide, acrômio proeminente, cabeça palpável anteriormente.",
          "Posterior (sinais clássicos): rotação externa bloqueada (frequentemente abaixo de 0°), elevação limitada (frequentemente abaixo de 90°) e proeminência posterior do ombro; o braço fica na posição da tipoia, o que engana. Diagnóstico tardio é confundido com capsulite adesiva.",
          "Exame neurológico antes e depois da redução, dos cinco nervos principais; nervo axilar pela contração do deltoide — a sensibilidade na \"insígnia regimental\" pode estar normal mesmo com neuropatia axilar.",
          "Pulso, hematoma em expansão, frieza, cianose: suspeita de lesão arterial → Doppler/angiografia; compressão digital da artéria axilar sobre a 1ª costela controla o sangramento temporariamente.",
          "RX antes de reduzir: AP no plano da escápula, perfil escapular (Y) e axilar. Se o braço não abduz: axilar de Velpeau (paciente reclina sobre o chassi, com tipoia) ou axilar de trauma com o braço sobre cunha. West Point e Stryker mostram Bankart ósseo e Hill-Sachs.",
          "Procurar fratura sem desvio do colo cirúrgico no pré-redução: pode desviar durante a manobra.",
          "TC: fratura da glenoide, do tubérculo maior (desvio posterior difícil na RX — sinal do tubérculo vazio) e defeito da cabeça (Hill-Sachs reverso na posterior).",
          "Após 40 anos, deslocamento grande (subglenoide) ou dor/fraqueza persistente em 3 semanas: US ou RM para o manguito.",
        ],
        figs: ["ROCKMAT Fig. 13-77", "ROCKMAT Fig. 13-90", "ROCKMAT Fig. 13-91", "ROCKMAT Fig. 13-92", "ROCKMAT Fig. 13-109", "ROCKMAT Fig. 13-114"],
      },
      {
        t: "Lesões associadas",
        itens: [
          "Nervo: incidência de até 33% nas séries clínicas e até 45% com eletroneuromiografia prospectiva; axilar é o mais afetado (até um terço das primeiras luxações anteriores), e o risco cresce com a idade, o tempo luxado e a energia. Quase sempre neuropraxia por tração (recuperação em cerca de 6 semanas); axonotmese regenera cerca de 1 polegada por mês. ENMG só após 3–4 semanas; sem recuperação em 3 meses, prognóstico pior (ROCKMAT cap. 13).",
          "Manguito rotador: frequência sobe com a idade — acima de 30% após os 40 anos e acima de 80% após os 60 (ROCKMAT cap. 13). Fraqueza do manguito é muitas vezes atribuída erroneamente à lesão do axilar; acima de 40 anos com dor/fraqueza em 3 semanas, 11 de 13 tinham ruptura (Sonnabend).",
          "Neviaser: 37 pacientes acima de 40 anos com ruptura do manguito não diagnosticada; 11 evoluíram com instabilidade anterior recidivante por ruptura do subescapular e da cápsula anterior, sem Bankart. Jovem lesa a frente (Bankart); idoso lesa atrás (manguito, tubérculo maior).",
          "Fratura do tubérculo maior: três vezes mais frequente acima de 30 anos (23% × 8%); associa-se a menor taxa de recidiva.",
          "Bankart ósseo, Hill-Sachs, fratura do coracoide e interposição de partes moles (subescapular, cabo longo do bíceps, manguito) que impede a redução.",
          "Posterior: fraturas da borda posterior da glenoide e do úmero proximal são comuns; impactação anteromedial da cabeça (Hill-Sachs reverso) aumenta enquanto a luxação permanece. Em 16 luxações posteriores, 12 tinham fratura cominutiva do úmero proximal e em 8 a luxação foi inicialmente despercebida.",
        ],
        figs: ["ROCKMAT Fig. 13-6", "ROCKMAT Fig. 13-107", "ROCKMAT Fig. 13-113"],
      },
      {
        t: "Redução — luxação anterior",
        itens: [
          "Reduzir cedo e com suavidade, após radiografias. Analgesia proporcional à energia, tempo luxado, número de episódios e relaxamento do paciente.",
          "Sedação/opioide + relaxante: só por acesso venoso, com material de via aérea à mão — a dose que relaxa o ombro luxado pode deprimir a respiração depois da redução.",
          "Lidocaína intra-articular (preferência dos autores do ROCKMAT): 20 mL de lidocaína 1% sem vasoconstritor, agulha 18G a 2 cm abaixo da borda lateral do acrômio, logo atrás da cabeça luxada, em direção à glenoide; aspirar hemartrose, confirmar fluxo livre; esperar 15 minutos. Menos tempo, pessoal e custo que a sedação venosa, sem risco respiratório.",
          "Stimson (preferência do autor sênior): decúbito ventral na beira da maca com tração pendente (peso do braço ou peso preso ao punho); pode levar minutos; associar rotação suave ou empurrar a cabeça pela axila; manipulação escapular durante o Stimson ajuda. Nunca deixar o paciente sedado sozinho nessa posição.",
          "Tração-contratração: lençol no tórax segurado por auxiliar; cotovelo a 90° (relaxa o feixe neurovascular), tração contínua no eixo do braço, com rotação suave.",
          "Spaso: supino, braço ao lado, tração longitudinal levando à flexão anterior com momento de rotação externa. Milch: abdução e rotação externa com o polegar empurrando a cabeça.",
          "Kocher (alavanca): risco de lesão de partes moles, vasos, plexo e fratura do colo — evitar forças rotacionais.",
          "Sem redução suave → centro cirúrgico com anestesia geral e relaxamento muscular. Não insistir no pronto-socorro.",
          "Depois: RX AP e perfil no plano da escápula, exame dos cinco nervos, pulso, sopro, hematoma; força isométrica de rotação externa e abdução (manguito). Aspirar hemartrose alivia a dor.",
        ],
        figs: ["ROCKMAT Fig. 13-115", "ROCKMAT Fig. 13-116", "ROCKMAT Fig. 13-117", "ROCKMAT Fig. 13-118"],
      },
      {
        t: "Luxação posterior e luxação inveterada",
        itens: [
          "Posterior aguda: em geral exige anestesia geral com relaxamento. Tração axial; se a cabeça estiver travada na borda, rotação interna suave para alongar a cápsula posterior e tração lateral no úmero proximal para desimpactar; depois rotação externa (ROCKMAT cap. 13).",
          "Hawkins (41 luxações posteriores bloqueadas): intervalo médio até o diagnóstico de 1 ano; redução fechada funcionou em 6 de 12 tentativas.",
          "Estável após redução: gesso/órtese \"aperto de mão\" em rotação neutra e leve extensão por 3 semanas, com isometria de rotação externa e deltoide; depois fortalecimento vigoroso dos rotadores; atividade vigorosa só após 3 meses.",
          "Indicações cirúrgicas na posterior: fratura desviada do tubérculo menor, fratura significativa da borda posterior da glenoide, luxação irredutível, exposta ou redução instável.",
          "Defeito anteromedial da cabeça: McLaughlin (subescapular no defeito) ou Neer (tubérculo menor com o subescapular) para defeitos de 20%–40%; acima de 40% ou luxação com mais de 6 meses → prótese; no jovem, aloenxerto/minirressuperficialização; no idoso ou sem manguito, artroplastia reversa.",
          "Redução aberta da posterior bloqueada: via deltopeitoral; o cabo longo do bíceps guia até o tubérculo menor; liberar o subescapular (osteotomia do tubérculo menor ou incisão), tracionar a cabeça lateralmente e erguê-la sobre a glenoide.",
          "Anterior inveterada (dias a semanas, mais em idosos, demência, etilismo): redução fechada só sob anestesia geral, com tração mínima e sem alavanca; acima de 1 semana a cabeça costuma estar impactada. Em 61 luxações crônicas, a fechada funcionou em 20 de 40, e em apenas 1 caso com mais de 4 semanas (Schulz).",
          "Redução aberta da anterior inveterada: liberar subescapular e cápsula no tubérculo menor, rotação externa e tração lateral para desimpactar, rotação interna sob visão; defeito posterolateral acima de 40% ou colapso da cabeça → prótese; perda óssea grave → artroplastia reversa com enxerto. Aceitar a luxação é opção quando o risco supera o benefício.",
        ],
        figs: ["ROCKMAT Fig. 13-67", "ROCKMAT Fig. 13-69", "ROCKMAT Fig. 13-119", "ROCKMAT Fig. 13-120"],
      },
      {
        t: "Fratura-luxação — tubérculo maior, glenoide e colo",
        itens: [
          "Tubérculo maior: geralmente reduz junto com a cabeça. Se ficar desviado (subacromial ou posterior pelo manguito), considerar redução anatômica e fixação com reparo da fenda do manguito; consolidar desviado posteriormente equivale a uma lesão do manguito somada a bloqueio ósseo da rotação externa (ROCKMAT cap. 13). Critérios de desvio: ver tema do úmero proximal.",
          "Borda da glenoide: fixação aberta ou artroscópica se houver incongruência articular ou arco glenoidal efetivo insuficiente.",
          "Fratura do colo cirúrgico associada (inclusive iatrogênica durante a manobra): tratar como fratura-luxação do úmero proximal — redução sob anestesia e fixação ou artroplastia (ver tema próprio).",
          "Interposição (subescapular, bíceps, manguito) e subluxação persistente na axilar pós-redução: redução aberta.",
        ],
        figs: ["ROCKMAT Fig. 13-106", "ROCKMAT Fig. 13-108", "ROCKMAT Fig. 13-110", "ROCKMAT Fig. 13-111"],
      },
      {
        t: "Após a redução — recidiva e encaminhamento",
        itens: [
          "Recidiva depende sobretudo da idade: abaixo de 20 anos até 90% em várias séries; acima de 40, 10%–15%. Hovelius (prospectivo): 33% (abaixo de 20 anos), 25% (20–30), 10% (30–40). A maioria recidiva em 2 anos e 95% em 5 anos (ROCKMAT cap. 13).",
          "Adolescentes: recidiva de 76,7% em seguimento médio de cerca de 8 anos; ombro estável em 59% com 1 ano e 38% com 2 anos.",
          "Tipo e duração da imobilização (tipoia × Velpeau; 0 × 4 semanas) pouco alteram a recidiva; imobilização em rotação externa (Itoi) permanece controversa.",
          "Cirurgia precoce no jovem atleta: Arciero — recidiva de 80% no conservador × 14% no reparo precoce.",
          "Atleta de contato no meio da temporada: reabilitação acelerada (imobilização de 0 a 7 dias) e retorno com órtese limitadora quando dor mínima, sensação de estabilidade, ADM e força quase normais e gesto esportivo normal; 27 de 30 voltaram, mas 41% recidivaram (Buss); outra série, 75% (SPRSH cap. 3). Cirurgia afasta 4–6 meses.",
          "Posterior: recidiva de 17,7% no primeiro ano; maior risco abaixo de 40 anos, luxação em convulsão e grande defeito da cabeça.",
          "Investigação e tratamento da instabilidade recidivante (perda óssea glenoidal, trilha glenoidal, Bankart, Latarjet, remplissage): ver tema de instabilidade glenoumeral na aba Ortopedia.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Limiar do defeito da cabeça na luxação posterior para artroplastia",
        texto:
          "O próprio cap. 13 do ROCKMAT traz dois cortes: em um trecho, prótese se o defeito anteromedial passa de 30% da superfície articular; no método preferido dos autores, transferência do tubérculo menor para 20%–40% e prótese acima de 40% ou luxação com mais de 6 meses. Decidir pelo tamanho na TC, pela estabilidade intraoperatória, pela idade e pela qualidade óssea.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Imobilização após a primeira luxação",
        texto:
          "ROCKMAT cita estudos sem efeito do tipo ou duração da imobilização, outros com menos recidiva acima de 3 semanas, e a rotação externa de Itoi não confirmada por estudos posteriores. Os autores limitam flexão a 100° e rotação externa a 20° por 3 semanas no jovem; o SPRSH, no atleta em temporada, usa imobilização mínima (0–7 dias). Consenso atual: imobilização curta para conforto; a decisão relevante é cirurgia precoce × conservador no jovem de alto risco.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Idoso com luxação e fraqueza",
        texto:
          "Fraqueza após luxação acima dos 40 anos deve ser investigada para ruptura do manguito (US/RM) e não atribuída automaticamente ao nervo axilar; o reparo precoce costuma estar indicado (ROCKMAT cap. 13).",
        fontes: ["ROCKMAT"],
      },
    ],
    manejo: [
      "Perguntar: mecanismo, convulsão/choque elétrico (posterior), episódios prévios, tempo luxado, idade, esporte e mão dominante.",
      "Examinar e registrar antes da redução: deltoide (axilar), cinco nervos, pulso radial, hematoma axilar.",
      "RX AP no plano da escápula + Y + axilar (ou Velpeau); procurar fratura do colo e do tubérculo maior antes de manipular.",
      "Analgesia: lidocaína intra-articular 20 mL a 1% (esperar 15 min) ou sedação venosa com monitorização.",
      "Reduzir com Stimson, tração-contratração ou Spaso; sem sucesso suave → centro cirúrgico.",
      "Reavaliar nervos, pulso e manguito; RX pós-redução com axilar; TC se fratura.",
      "Tipoia de conforto; jovem: limitar rotação externa e flexão por cerca de 3 semanas; idoso: mobilizar cedo.",
      "Retorno em 3 semanas: acima de 40 anos com dor/fraqueza → US/RM do manguito; déficit do axilar persistente → ENMG; abaixo de 25 anos e/ou atleta de contato → RM/artro-RM e discutir estabilização precoce.",
      "Luxação posterior: suspeitar sempre que a rotação externa estiver bloqueada; TC e redução sob anestesia geral.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia por curto período para conforto; no jovem, evitar rotação externa acima de 20° e flexão acima de 100° por 3 semanas, com isometria de manguito e deltoide; estender o cotovelo várias vezes ao dia (ROCKMAT cap. 13).",
        "Acima de 30 anos, encurtar a imobilização (rigidez é mais provável).",
        "Às 3 semanas: fortalecimento do manguito com elástico/pesos e estabilizadores escapulares; natação a partir de 6 semanas.",
        "Esporte e trabalho acima da cabeça só com força rotadora normal, elevação quase completa e confiança no ombro — em geral por volta de 3 meses.",
        "Posterior estável: órtese em rotação neutra por 3 semanas, depois fortalecimento; atividade vigorosa após 3 meses.",
      ],
      fisioterapia: [
        "Isometria precoce de manguito e deltoide; fortalecimento progressivo de rotadores e periescapulares.",
        "Propriocepção e controle neuromuscular antes do gesto esportivo.",
        "Atleta em temporada: reabilitação acelerada desde o dia 1; retorno com órtese limitadora quando cumprir os critérios funcionais (SPRSH cap. 3).",
        "Lesão do axilar: manter ADM passiva e eletroestimulação conforme serviço até a reinervação; reavaliar com ENMG se sem melhora.",
      ],
      pode: [
        "Usar a mão e o cotovelo livremente.",
        "Movimentos ativos abaixo do ombro, à frente do corpo, nas primeiras semanas.",
      ],
      naoPode: [
        "Abdução com rotação externa (posição de arremesso) nas primeiras semanas após luxação anterior.",
        "Rotação interna e adução forçadas com o braço à frente após luxação posterior.",
        "Voltar a esporte de contato ou arremesso sem liberação.",
        "Tentar reduzir sozinho ou com força excessiva episódios recidivantes — procurar atendimento.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 13 — Glenohumeral Instability (luxação aguda, lesões associadas, redução, luxação posterior e inveterada)" },
      { f: "SPRSH", ref: "cap. 3 — Shoulder Injuries in Contact Athletes" },
    ],
  },

  // ───────────────────────────── 5. ÚMERO PROXIMAL ─────────────────────────────
  {
    id: "oc-fx-umero-proximal",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Ombro — fraturas",
    titulo: "Fraturas do úmero proximal",
    resumo:
      "Cerca de 80% são sem desvio ou com desvio mínimo e vão bem com tipoia e movimento precoce. Nas desviadas, a decisão depende mais do paciente (idade fisiológica, osso, demanda, adesão) que do desenho da fratura: osteossíntese (placa bloqueada ou haste) no jovem; conservador, hemiartroplastia ou artroplastia reversa no idoso. O tubérculo maior é a peça que manda no resultado — mal posicionado, equivale a uma lesão maciça do manguito.",
    tags: ["úmero proximal", "Neer", "AO/OTA 11", "Hertel", "calcar", "placa bloqueada", "haste intramedular", "hemiartroplastia", "artroplastia reversa", "tubérculo maior", "necrose avascular", "Boileau", "tríade infeliz"],
    secoes: [
      {
        t: "Anatomia aplicada",
        itens: [
          "Quatro partes (Codman): cabeça, tubérculo maior, tubérculo menor e diáfise. Colo anatômico = junção cabeça-tubérculos (fratura aqui tem pior prognóstico vascular); colo cirúrgico = região metadiafisária abaixo dos tubérculos.",
          "Forças deformantes: supraespinal, infraespinal e redondo menor levam o tubérculo maior para cima e para trás; subescapular leva o tubérculo menor medialmente; peitoral maior (com grande dorsal e redondo maior) medializa a diáfise.",
          "Irrigação: circunflexas anterior e posterior (3ª parte da axilar). O ramo ascendente da circunflexa anterior corre lateral à CLB e entra na cabeça na junção sulco bicipital–tubérculo maior (artéria arqueada de Laing); estudo quantitativo atribui cerca de 64% do fluxo da cabeça à circunflexa posterior — o que ajuda a explicar a necrose menos frequente que o esperado (ROCKMAT cap. 6).",
          "Lesão vascular em 5%–6%, em geral da axilar na altura do colo cirúrgico, mais acima dos 50 anos; forte associação com lesão do plexo.",
          "Nervo axilar: o mais lesado, sobretudo na fratura-luxação anterior; a cerca de 1,7 cm (0,7 a 4,0 cm) do colo cirúrgico e 6,1 cm do topo do úmero. Supraescapular é o segundo. Diáfise medializada pode lesar ramos terminais do plexo (axilar em 15 de 100 lesões infraclaviculares com fratura do úmero proximal — Hems e Mahmood).",
          "Lesão nervosa em quase 33% das fraturas-luxações e em quase 50% dos pacientes acima de 50 anos com fratura-luxação anterior (ROCKMAT cap. 6).",
        ],
        figs: ["ROCKMAT Fig. 6-1", "ROCKMAT Fig. 6-2", "ROCKMAT Fig. 6-3"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Sistema", "Conteúdo", "Uso prático"],
          linhas: [
            ["Neer", "Parte desviada = separação acima de 1 cm ou angulação acima de 45°. Sem desvio mínimo; 2, 3 ou 4 partes; fraturas-luxações (anterior/posterior); impressão e cisão da cabeça (head-split) graduadas pela superfície acometida", "Mais usada; base fisiopatológica (tração muscular). Concordância interobservador limitada, sem melhora comprovada com TC"],
            ["AO/OTA (11)", "Versão clássica: A extra-articular unifocal (tubérculo ou metáfise), B extra-articular bifocal, C articular (colo anatômico), com grupos por impactação, desvio e luxação", "Pesquisa e registro; reprodutibilidade inferior à de Codman-Hertel"],
            ["Codman-Hertel (LEGO)", "12 padrões pelos planos de fratura entre as quatro partes + preditores de isquemia", "Maior concordância interobservador em estudo comparativo (Majed, citado no ROCKMAT)"],
            ["Valgo-impactada em 4 partes", "Cabeça impactada em valgo com dobradiça periosteal medial íntegra; tubérculos abertos lateralmente", "Necrose de 5%–10% × 20%–30% na 4 partes clássica (ROCKMAT cap. 6)"],
          ],
        },
        itens: [
          "Tubérculo maior isolado: o limiar de 1 cm de Neer é alto demais — McLaughlin: 5 mm já podem gerar impacto e disfunção do manguito; Park sugere fixar a partir de 3 mm em trabalhador braçal e atleta. Desvio superior é pior tolerado que o posterior (ROCKMAT cap. 6).",
          "Boileau: \"80% das fraturas não precisam de cirurgia\"; a principal razão para operar é o tubérculo maior, não a cabeça.",
        ],
        figs: ["ROCKMAT Fig. 6-6", "ROCKMAT Fig. 6-7", "ROCKMAT Fig. 6-18", "ROCKMAT Fig. 6-21"],
      },
      {
        t: "Critérios de Hertel e necrose da cabeça",
        itens: [
          "Preditores de isquemia da cabeça: extensão metafisária posteromedial curta (calcar menor que 8 mm), dobradiça medial rompida e fratura do colo anatômico; juntos, valor preditivo positivo de 97% para isquemia intraoperatória. Desvio pesou menos (ROCKMAT cap. 6).",
          "Isquemia inicial não é sentença: das 10 cabeças isquêmicas, só 2 colapsaram (revascularização possível); 4 de 30 bem perfundidas evoluíram com necrose (Bastian e Hertel).",
          "Campochiaro: necrose de 3,4% em 267 fraturas fixadas com placa — critérios importantes no planejamento, mas insuficientes; avaliar o calcar na TC 3D.",
          "Boileau: necrose isolada com tubérculos bem consolidados resolve-se bem com hemiartroplastia; o problema grave é o tubérculo maior migrado.",
        ],
        figs: ["ROCKMAT Fig. 6-3"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "História: idade, dominância, profissão, demanda prévia, demência, capacidade de reabilitar, câncer (fratura patológica), convulsão/choque (fratura-luxação posterior). Queda da própria altura sobre a mão no idoso; alta energia no jovem.",
          "Exame: equimose extensa (desce pelo braço e tórax), braço em rotação interna junto ao abdome; exame do plexo, nervo axilar e pulsos registrado.",
          "RX: série de trauma — AP verdadeiro (plano da escápula), perfil escapular e axilar (Velpeau se dor). Sem axilar não se exclui luxação.",
          "TC: fraturas complexas, fratura-luxação, cisão da cabeça, desvio do tubérculo (sobretudo posterior) e avaliação do calcar; não rotineira — Boileau alerta que a TC pode induzir excesso de tratamento.",
          "ENMG entre 3 e 6 semanas se não houver recuperação clínica; exploração em 3–6 meses se denervação completa sem melhora (ROCKMAT cap. 6).",
        ],
        figs: ["ROCKMAT Fig. 6-8", "ROCKMAT Fig. 6-10"],
      },
      {
        t: "Conservador — quem e como",
        itens: [
          "Sem desvio/desvio mínimo (a grande maioria): tipoia com coxim axilar; mão, punho e cotovelo ativos desde o início; pendulares e passivo/ativo-assistido a partir de 7–10 dias. Atrasar o movimento além de 2 semanas piora ADM, dor e função (ROCKMAT cap. 6).",
          "Desmame da tipoia entre 3 e 6 semanas; AVD a partir de 6 semanas; fortalecimento quando houver consolidação progressiva e ADM em torno de 75%–80% do lado oposto. RX biplanares seriados para detectar desvio.",
          "Colo cirúrgico: no idoso, contato ósseo pode bastar; no ativo, desvio menor que 50% do diâmetro e angulação menor que 45° podem ser tolerados. Varo, valgo, cominuição e desvio de 100% são instáveis. Ensaio PROFHER (231 pacientes, média de 66 anos, fraturas desviadas envolvendo o colo cirúrgico): sem diferença no Oxford Shoulder Score em 2 anos entre operar e não operar (ROCKMAT cap. 6).",
          "Três partes no idoso: Olerud (60 pacientes, média de 74 anos) — placa com ganhos marginais (elevação 120° × 111°; Constant 61 × 58) e 30% de reoperação; Zyto — sem diferença funcional entre banda de tensão e conservador.",
          "Quatro partes: conservador só para o paciente clinicamente inapto ou de baixíssima demanda (Olerud: hemiartroplastia melhorou qualidade de vida e dor, sem diferença de Constant ou ADM).",
          "Tubérculo maior sem desvio/mínimo: tipoia 1–2 semanas, passivo com 7–10 dias abaixo da horizontal até 4 semanas, ativo com 6 semanas. Na fratura-luxação, o tubérculo migrou em 26% dos pacientes abaixo de 70 anos e o desvio foi 5,6 vezes mais provável que sem luxação — vigiar com RX precoces (ROCKMAT cap. 6).",
        ],
        figs: ["ROCKMAT Fig. 6-11", "ROCKMAT Fig. 6-16"],
      },
      {
        t: "Placa bloqueada — técnica",
        itens: [
          "Via deltopeitoral (estendida); preservar a cefálica e a origem do deltoide; liberar 1–2 cm superiores do peitoral maior se preciso. Transdeltoide superior (incisão anterolateral, split até 4–5 cm do acrômio) para tubérculo maior isolado.",
          "Reparar tubérculos com fios inabsoríveis nº 5 na junção tendão-osso (manguito), usados como tração e depois passados nos orifícios da placa — a sutura no manguito neutraliza a tração muscular que o parafuso não segura no osso osteoporótico.",
          "Na valgo-impactada, desimpactar a cabeça com elevador e restaurar o calcar medial. Fios de 1,6 mm provisórios.",
          "Placa anterolateral, lateral ao sulco bicipital (proteger a artéria arqueada), pelo menos 8 mm abaixo do topo do tubérculo maior (evitar impacto).",
          "Parafuso de compressão no orifício oval primeiro; depois parafusos bloqueados na cabeça. Medir por sondagem, medidor e fluoroscopia em dois planos e reduzir 5 mm do comprimento final — sobretudo na valgo-impactada, que tende a assentar (ROCKMAT cap. 6). Evitar o quadrante anterossuperior (menor resistência ao arrancamento). Parafusos no calcar (inferomediais) sustentam a cabeça contra o varo.",
          "Pelo menos três parafusos na diáfise. Defeito metafisário: enxerto ou substituto; enxerto fibular intramedular (aloenxerto) aumenta carga de falha e rigidez e previne colapso em varo — série de 17 casos com consolidação de todos (Matassi).",
          "Fixação percutânea com fios (fechada até 7–10 dias, osso bom, pouca cominuição): preserva a vascularização, mas exige curva de aprendizado; fios retirados em 4–6 semanas; riscos ao axilar, radial, CLB e circunflexa anterior.",
        ],
        figs: ["ROCKMAT Fig. 6-29", "ROCKMAT Fig. 6-30", "ROCKMAT Fig. 6-31", "ROCKMAT Fig. 6-32", "ROCKMAT Fig. 6-35"],
      },
      {
        t: "Haste intramedular",
        itens: [
          "Boa para duas partes do colo cirúrgico e para fratura segmentar com extensão diafisária ou partes moles comprometidas; haste com travamento angular estável deu consolidação confiável (Hatzidakis).",
          "Limites: cominuição metafisária importante e envolvimento da cabeça. Pseudartroses após haste tendem a ser mais refratárias; infecção em 1%–2%; dor e impacto por haste proeminente; fratura iatrogênica na inserção.",
          "Boileau prefere haste reta curta, com travamento estático, percutânea (via de Neviaser para deformidade em varo; anterior à AC para valgo): travar distal primeiro, \"back-slap\" retrógrado para comprimir com o braço em rotação neutra, depois parafusos proximais. Hastes retas não lesam a área de inserção do supraespinal como as curvas antigas.",
        ],
        figs: ["ROCKMAT Fig. 6-17", "ROCKMAT Fig. 6-59"],
      },
      {
        t: "Hemiartroplastia × artroplastia reversa na fratura",
        itens: [
          "Hemiartroplastia: resultado depende da consolidação e da posição dos tubérculos e da altura/versão do implante; melhor em homens e abaixo de 75 anos (Boileau). Complicações mais comuns: problemas do tubérculo maior (pseudartrose, consolidação viciosa, reabsorção), infecção, ossificação heterotópica, erosão glenoidal.",
          "Artroplastia reversa: elevação funcional independentemente dos tubérculos; ainda assim, consolidar o tubérculo maior melhora rotação externa e satisfação. Evita a erosão glenoidal da hemiartroplastia.",
          "Comparações citadas no ROCKMAT: Sebastia-Forcada (62 pacientes randomizados) — Constant 56,1 × 40,0 e elevação 120° × 80° a favor da reversa; 19,4% das hemi revisadas para reversa por migração superior. Cuff e Pupello — consolidação dos tubérculos 83% (reversa) × 61% (hemi), elevação 139° × 100°. Revisões sistemáticas: reversa com mais elevação e menos rotação externa; Ferrel (1.346 pacientes) — mais complicações (9,6%) mas menos revisão com reversa, ASES e Constant semelhantes.",
          "Técnica (reversa/hemi): altura pelo calcar medial íntegro e pela inserção do peitoral maior, gabarito de fratura; enxerto da cabeça nos tubérculos; amarrar primeiro as suturas horizontais (tubérculo-implante e tubérculo-tubérculo), depois as verticais (tubérculo-diáfise) para não hiper-reduzir.",
          "Estabilidade da reversa no intraoperatório: sem separação à tração neutra, tendão conjunto tenso, abertura de no máximo 2–3 mm em rotação externa com braço aduzido, estável em rotação máxima.",
          "Algoritmo do ROCKMAT para 3 e 4 partes desviadas: inapto → conservador; jovem com osso bom → RAFI; idoso fisiologicamente jovem com osso bom → hemiartroplastia (ou RAFI); idoso com osso ruim → reversa. Boileau: haste abaixo de 60 anos, hemiartroplastia abaixo de 70 nos muito desviados, reversa com reinserção do tubérculo maior acima de 70 anos.",
        ],
        figs: ["ROCKMAT Fig. 6-22", "ROCKMAT Fig. 6-43", "ROCKMAT Fig. 6-48"],
      },
      {
        t: "Fratura-luxação",
        itens: [
          "Redução sob anestesia; não insistir em manobras repetidas (aumentam ossificação heterotópica — Neer: 12% em 3 e 4 partes, maior com manipulações repetidas e redução após 7 dias).",
          "Quatro partes com luxação: resultados de RAFI ruins, mas ainda padrão no jovem de alta demanda; acima de 65 anos, artroplastia (ROCKMAT cap. 6).",
          "Tubérculo maior + luxação anterior: costuma reduzir junto; persistindo desvio, fixar (aberta ou artroscópica, tratando Bankart associado). Tubérculo menor associa-se a luxação posterior e lesão labial posterior (Boileau).",
          "Impressão e cisão da cabeça: tratamento conforme a superfície acometida (ver luxação glenoumeral posterior).",
        ],
        figs: ["ROCKMAT Fig. 6-9", "ROCKMAT Fig. 6-24"],
      },
      {
        t: "Complicações",
        itens: [
          "Placa bloqueada: complicações em cerca de 21% (Ong, 63 pacientes), com menor elevação nos que complicaram; placa alta e parafusos longos → perfuração e Constant menor; pseudartrose de 5,5% atribuída à rigidez (Clavert).",
          "Jost (121 revisões após placa): em média três complicações por paciente; parafuso intra-articular em 57%, levando a destruição glenoidal secundária em 33%; mais da metade terminou em artroplastia.",
          "Perda de redução em varo e cutout: calcar não restaurado, parafusos curtos no calcar, osso osteoporótico — prevenir com redução do calcar, parafusos inferomediais, suturas no manguito e, se necessário, enxerto fibular.",
          "Necrose avascular: 20%–30% nas 4 partes clássicas e 5%–10% nas valgo-impactadas; percutânea com taxas menores a curto prazo, mas maiores em seguimento intermediário multicêntrico.",
          "Tríade infeliz após placa bloqueada (Boileau): migração proximal/posterior do tubérculo maior + necrose + erosão glenoidal por parafusos — de difícil solução mesmo com reversa (falta de rotação externa).",
          "Pseudartrose do colo cirúrgico: placa bloqueada + enxerto autólogo do ilíaco; enxerto fibular intercalar se o calcar estiver comprometido; prótese se a cabeça estiver reabsorvida/cavitada. Reversa para pseudartrose: 41% de complicações e 28% de revisão, luxação em 34%, ligada à ressecção dos tubérculos (Raiss).",
          "Rigidez, ossificação heterotópica, infecção, lesão do axilar.",
        ],
        figs: ["ROCKMAT Fig. 6-56", "ROCKMAT Fig. 6-58", "ROCKMAT Fig. 6-61"],
      },
      {
        t: "Sequelas — classificação de Boileau",
        tabela: {
          cab: ["Tipo", "Sequela", "Implicação na artroplastia"],
          linhas: [
            ["1", "Colapso/necrose da cabeça sem consolidação viciosa dos tubérculos", "Sem osteotomia do tubérculo maior → bons resultados (prótese anatômica possível)"],
            ["2", "Luxação ou fratura-luxação inveterada (bloqueada)", "Sem osteotomia → bons resultados"],
            ["3", "Pseudartrose do colo cirúrgico", "Resultados regulares/ruins; hoje tende à reversa ou osteossíntese com enxerto"],
            ["4", "Consolidação viciosa grave dos tubérculos", "Exige osteotomia do tubérculo maior na anatômica → resultados ruins; reversa evita a osteotomia"],
          ],
        },
        itens: [
          "No estudo multicêntrico de 71 pacientes, o fator mais importante para o resultado foi a necessidade de osteotomia do tubérculo maior: todos que precisaram (tipos 3 e 4) tiveram resultados regulares ou ruins, com elevação ativa até cerca de 90° (ROCKMAT cap. 6).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Placa bloqueada × haste no colo cirúrgico e 3 partes",
        texto:
          "Os autores do cap. 6 preferem placa bloqueada pela via deltopeitoral; Boileau, no comentário do mesmo capítulo, prefere haste reta curta travada percutânea para colo cirúrgico e para 3 e 4 partes abaixo de 60 anos, e atribui à placa a \"tríade infeliz\". Sem consenso sobre o melhor implante (Cochrane citado no ROCKMAT).",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Operar ou não as desviadas do idoso",
        texto:
          "PROFHER, Olerud e Zyto (citados no ROCKMAT) mostram benefício pequeno ou nulo da cirurgia em idosos, com reoperações frequentes; o capítulo ainda indica cirurgia para a maioria das 4 partes. Prática atual: conservador é opção legítima no idoso de baixa demanda; reversa quando operar.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Hemiartroplastia × reversa",
        texto:
          "O ROCKMAT (2017) ainda coloca a hemiartroplastia no algoritmo para o idoso fisiologicamente jovem com osso bom. Desde então, a reversa tornou-se a artroplastia de escolha para fratura no idoso na maioria dos centros, ficando a hemiartroplastia restrita a pacientes mais jovens com tubérculos reconstruíveis e manguito íntegro. Os dados do próprio capítulo (função melhor e menos revisão com reversa) apontam nessa direção.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Tubérculo maior: quanto desvio aceitar",
        texto:
          "Neer define desvio como acima de 1 cm; McLaughlin considera 5 mm relevante; Park, 3 mm em atleta e trabalhador braçal; Boileau opera acima de 5 mm, preferindo artroscopia (ROCKMAT cap. 6).",
        fontes: ["ROCKMAT"],
      },
    ],
    manejo: [
      "Perguntar: idade, dominância, demanda e função prévias, demência, comorbidades, osteoporose, convulsão/choque elétrico.",
      "Examinar plexo, nervo axilar e pulsos; registrar.",
      "Série de trauma: AP verdadeiro + Y + axilar (Velpeau). TC se 3–4 partes, fratura-luxação, cisão da cabeça ou dúvida no tubérculo.",
      "Classificar (Neer) e aplicar Hertel (calcar, dobradiça medial, colo anatômico).",
      "Sem desvio/mínimo: tipoia, pendulares com 7–10 dias, RX em 1, 2 e 6 semanas.",
      "Tubérculo maior desviado acima de 5 mm (3 mm no atleta/braçal), sobretudo superior: fixar.",
      "Desviadas no jovem/ativo com osso bom: placa bloqueada com suturas no manguito e calcar restaurado, ou haste.",
      "Desviadas 3–4 partes no idoso: conservador se baixa demanda; reversa com reinserção dos tubérculos se operar.",
      "Fratura-luxação: redução sob anestesia, uma tentativa; preparar fixação ou artroplastia.",
      "No pós-operatório, conferir na fluoroscopia/RX parafusos aquém da cartilagem em dois planos.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia para conforto com coxim axilar; mão, punho e cotovelo ativos desde o primeiro dia.",
        "Pendulares e passivo/ativo-assistido a partir de 7–10 dias; não atrasar o movimento além de 2 semanas.",
        "Desmame da tipoia entre 3 e 6 semanas; AVD com 6 semanas; fortalecimento após consolidação progressiva e ADM próxima de 75%–80% do outro lado (ROCKMAT cap. 6).",
        "Ganhos de ADM esperados entre 3 e 8 semanas; recuperação total pode levar meses.",
      ],
      posop: [
        "Fixação percutânea: fios retirados com 4–6 semanas; ativo-assistido depois; fortalecimento com 10–12 semanas.",
        "Hemiartroplastia: pendulares e passivo protegido; com 6 semanas, RX dos tubérculos — consolidando, passivo em todos os planos e isometria submáxima.",
        "Reversa: tipoia em abdução por 4 semanas; pendulares e rotação externa passiva em adução só após 2 semanas (hematoma); com tubérculos reparados, mesmo protocolo da hemi; fortalecimento de deltoide e manguito com 10–12 semanas após consolidação dos tubérculos (ROCKMAT cap. 6).",
        "Placa/haste: movimento passivo precoce conforme estabilidade da montagem; ativo após sinais de consolidação.",
      ],
      fisioterapia: [
        "Prioridade: evitar rigidez — o maior inimigo nas fraturas tratadas sem cirurgia e nas fraturas do tubérculo.",
        "Progressão: passivo → ativo-assistido (bastão, polia) → ativo → fortalecimento de manguito, deltoide e periescapulares.",
        "Na reversa: foco no deltoide e na escápula; rotação externa ativa depende do tubérculo maior consolidado.",
      ],
      pode: [
        "Usar mão e cotovelo para tarefas leves (comer, escrever) desde o início.",
        "Retirar a tipoia para higiene e exercícios orientados.",
      ],
      naoPode: [
        "Carregar peso ou apoiar o corpo no braço (levantar da cadeira empurrando) antes da consolidação.",
        "Elevar ativamente o braço contra resistência nas primeiras 6 semanas após reparo dos tubérculos.",
        "Ignorar dor nova, perda de movimento ou estalido — pode ser perda de redução ou parafuso articular.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 6 — Fractures of the Proximal Humerus (inclui comentários de P. Boileau e F. Matsen)" },
    ],
  },

  // ───────────────────────── 6. ESCÁPULA E GLENOIDE ─────────────────────────
  {
    id: "oc-fx-escapula-glenoide",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Ombro — fraturas",
    titulo: "Fraturas da escápula e da glenoide",
    resumo:
      "Cerca de 1% das fraturas, quase sempre por alta energia e acompanhadas de lesões graves (80%–90%). Mais de 90% têm desvio insignificante e consolidam bem sem cirurgia. A indicação cirúrgica vem de três situações: glenoide articular com degrau/instabilidade, colo da glenoide/corpo com desvio que desorganiza o ombro (translação, angulação, ângulo glenopolar) e dupla ruptura do complexo suspensor superior do ombro (CSSO), da qual o \"ombro flutuante\" é só um exemplo.",
    tags: ["escápula", "glenoide", "Ideberg", "Goss", "AO/OTA escápula", "ângulo glenopolar", "ombro flutuante", "CSSO", "Judet", "coracoide", "acrômio", "dissociação escapulotorácica"],
    secoes: [
      {
        t: "Epidemiologia e lesões associadas",
        itens: [
          "Distribuição: corpo e espinha cerca de 70%; processo glenoidal cerca de 15% (cavidade cerca de 10%, colo cerca de 5%); acrômio cerca de 8%; coracoide cerca de 7% (ROCKMAT cap. 7).",
          "Média de 3,9 lesões adicionais: costelas 25%–45%, clavícula 15%–40%, pulmão 15%–55% (hemopneumotórax, contusão), úmero 12%, plexo/nervos periféricos 5%–10%, crânio cerca de 25%, lesão vascular maior 11%; 2% morrem. Síndrome compartimental já foi descrita.",
          "Estudos divergem se a fratura da escápula marca maior mortalidade (Stephens: não; Veysi: escores de gravidade maiores).",
          "Muitas são achados na radiografia de tórax do politraumatizado — procurar ativamente.",
        ],
        figs: ["ROCKMAT Fig. 7-2", "ROCKMAT Fig. 7-3"],
      },
      {
        t: "Anatomia aplicada e o complexo suspensor superior (CSSO)",
        itens: [
          "CSSO (Goss): anel ósseo-ligamentar formado por glenoide, coracoide, ligamentos CC, clavícula distal, AC e acrômio, com dois pilares (clavícula medial e junção corpo–espinha). Uma ruptura isolada é estável; duas rupturas (\"dupla ruptura\") criam instabilidade com risco de consolidação viciosa, pseudartrose, ombro caído e impacto.",
          "Colo da glenoide: estabilidade primária óssea (junção com o corpo), secundária pela ligação ao pilar clavícula–AC–acrômio via coracoide/ligamentos CC e coracoacromial, terciária pelo manguito.",
          "Colo cirúrgico (medial ao coracoide) só desvia se o suporte secundário também romper; colo anatômico (lateral ao coracoide) é inerentemente instável (tríceps traciona o fragmento).",
          "Fratura que sai do colo inferior e atravessa o corpo para a borda medial ou superior não é fratura do colo verdadeira — tratar como fratura do corpo (\"falso colo\"). TC esclarece.",
          "Pilar lateral (borda lateral–colo) é a coluna que transmite carga da glenoide ao corpo; Bartoníček descreve dois pilares (espinhal e lateral) e prioriza restaurar sua continuidade.",
          "Osso bom para fixação: colo da glenoide, borda lateral, acrômio/espinha e coracoide; borda medial fina (aceita placa bloqueada).",
          "Nervo supraescapular: risco nas fraturas que atingem a incisura supraescapular ou espinoglenoidal (paresia do infraespinal) e na dissecção do Judet.",
        ],
        figs: ["ROCKMAT Fig. 7-9", "ROCKMAT Fig. 7-10", "ROCKMAT Fig. 7-27", "ROCKMAT Fig. 7-37", "ROCKMAT Fig. 7-38", "ROCKMAT Fig. 7-57"],
      },
      {
        t: "Classificação da cavidade glenoidal (Ideberg-Goss)",
        tabela: {
          cab: ["Tipo", "Padrão", "Indicação cirúrgica (ROCKMAT cap. 7)"],
          linhas: [
            ["Ia / Ib", "Borda anterior / posterior", "Subluxação persistente da cabeça ou instabilidade após redução; DePalma: instável se desvio ≥10 mm e ≥1/4 da glenoide anterior ou ≥1/3 posterior"],
            ["II", "Transversa/oblíqua saindo pela borda lateral (fragmento inferior)", "Degrau ≥5 mm ou fragmento inferior levando a cabeça (não concêntrica)"],
            ["III", "Sai pela borda superior (perto da incisura supraescapular), fragmento superior com coracoide", "Degrau ≥5 mm com fragmento superior lateralizado ou dupla ruptura do CSSO desviada; atenção neurovascular"],
            ["IV", "Transversa atravessando a escápula até a borda medial", "Degrau ≥5 mm com fragmento superior lateralizado ou grande separação entre segmentos"],
            ["Va / Vb / Vc", "Combinações de II+IV, III+IV, II+III+IV", "Mesmos critérios de II, III e IV"],
            ["VI", "Cominuição (mais de dois fragmentos articulares)", "Cirurgia contraindicada (Goss) — expor desestabiliza mais"],
          ],
        },
        itens: [
          "Profundidade máxima da cartilagem glenoidal cerca de 5 mm: degrau acima disso expõe osso subcondral — base do limiar de 5 mm (Soslowsky).",
          "Bartoníček (305 fraturas, 109 operadas): indicação forte se fragmento envolve 25%–30% da área circular inferior, degrau/afastamento de 3–4 mm ou instabilidade; divide glenoide em superior, borda anterior, borda posterior, inferior (a mais comum, quase sempre com fratura do corpo) e glenoide inteira.",
          "AO/OTA 2013–2014: F (segmento articular F0–F2), B (corpo, com bordas l, m, s) e P (processos); abrangente, mas pouco usada na prática (ROCKMAT cap. 7).",
        ],
        figs: ["ROCKMAT Fig. 7-16", "ROCKMAT Fig. 7-18", "ROCKMAT Fig. 7-19", "ROCKMAT Fig. 7-22", "ROCKMAT Fig. 7-24"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Clínica: braço aduzido e protegido; dor ao mover; avaliar tórax, pulsos e plexo — a energia é alta.",
          "RX: série de trauma da escápula — AP verdadeiro e perfil (Y) da escápula, axilar verdadeiro da glenoumeral; AP com carga (peso) se houver suspeita de ruptura do elo escapuloclavicular.",
          "TC com reconstrução 3D (subtraindo costelas e cabeça do úmero) é quase obrigatória para definir colo completo × falso colo, degrau articular, número de fragmentos e lesões associadas; Bartoníček faz TC de corpo inteiro e 3D em todas.",
          "Medidas de desvio (colo/corpo): translação mediolateral, angulação anteroposterior (perfil Y ou 3D) e ângulo glenopolar (AP).",
          "Paresia do infraespinal/supraespinal: pensar em lesão do supraescapular; ENMG.",
        ],
        figs: ["ROCKMAT Fig. 7-7", "ROCKMAT Fig. 7-8", "ROCKMAT Fig. 7-11", "ROCKMAT Fig. 7-28"],
      },
      {
        t: "Critérios de desvio significativo — colo e corpo",
        tabela: {
          cab: ["Situação", "Critério de desvio significativo (ROCKMAT cap. 7)"],
          linhas: [
            ["Colo da glenoide (Goss, tipo II)", "Translação mediolateral ≥1 cm; angulação AP ≥40°; ângulo glenopolar ≤20°"],
            ["Corpo / pilar lateral (Cole)", "Translação mediolateral ≥20 mm; angulação AP da borda lateral ≥45°; translação ≥15 mm + angulação ≥30°; ângulo glenopolar ≤20°"],
          ],
        },
        itens: [
          "Mais de 90% das fraturas do colo são tipo I (desvio insignificante): conservador, bom a excelente resultado.",
          "Corpo e espinha: consolidam quase sempre; a mobilidade escapulotorácica compensa deformidade residual. Cirurgia rara: desvio extremo, espícula lateral entrando na glenoumeral, penetração intratorácica, ou para ajudar a reduzir fratura glenoidal associada.",
        ],
      },
      {
        t: "Ombro flutuante e duplas rupturas do CSSO",
        itens: [
          "Ombro flutuante = fratura do colo da glenoide + fratura da diáfise da clavícula ipsilateral; é apenas uma das possíveis duplas rupturas.",
          "Isoladamente, cada fratura costuma ter pouco desvio; juntas, uma pode permitir grande desvio da outra. Em cadáver (Williams), o segmento glenoidal só ficou instável após secção adicional dos ligamentos coracoacromial e AC.",
          "Resultados publicados mistos: Herscovici (9 casos) recomendou fixar a clavícula; Edwards, Egol, Ramos e outros com bons resultados no conservador. Conclusão do ROCKMAT: a simples presença das duas fraturas não exige cirurgia; quanto maior o desvio, maior a indicação.",
          "Se operar: fixar o lado mais fácil (em geral a clavícula) costuma reduzir indiretamente o outro; se não reduzir, fixar os dois. Pasapula e Labler: fixar só a clavícula pode não reduzir o colo quando há lesões associadas (ex.: fratura do coracoide).",
          "Bartoníček: fixa primeiro a escápula e só depois clavícula/AC — reduzir a clavícula não reduziu as fraturas escapulares na sua experiência; considera erro chamar de ombro flutuante a fratura infraespinhosa do corpo + clavícula.",
          "Colo + base do coracoide: alto risco de desvio significativo; fixar o colo, o coracoide costuma consolidar sozinho.",
        ],
        figs: ["ROCKMAT Fig. 7-39"],
      },
      {
        t: "Coracoide e acrômio",
        itens: [
          "Coracoide (três tipos): ponta (avulsão pelo tendão conjunto — conservador; fixar em atleta/braçal), entre os ligamentos CC e coracoacromial (fragmento maior, mais irritação tardia) e base (a mais comum; isolada, conservador; parte de dupla ruptura → considerar fixação). Ogawa tipo I (na base, junto à inserção dos ligamentos CC) = dissociação escapuloclavicular, frequentemente cirúrgica.",
          "Luxação AC completa com espaço CC normal → suspeitar fratura da base do coracoide (ver tema da AC).",
          "Acrômio: a maioria sem desvio → conservador. Fixar se o fragmento descer pelo deltoide e estreitar o espaço subacromial (Kuhn) ou se for parte de dupla ruptura. Ogawa: tipo I (lateral à incisura espinoglenoidal) mais associado a dupla ruptura e cirurgia; tipo II desce até a incisura.",
          "Técnica: banda de tensão nas fraturas distais do acrômio, placa nas proximais/espinha. Não confundir com os acromiale. Pseudartrose sintomática: fixar e enxertar; só excisar fragmento pequeno.",
          "Fratura do acrômio após artroplastia reversa e por estresse na artropatia do manguito: entidade distinta (ver temas de artroplastia).",
        ],
        figs: ["ROCKMAT Fig. 7-33", "ROCKMAT Fig. 7-34", "ROCKMAT Fig. 7-51"],
      },
      {
        t: "Técnica cirúrgica",
        itens: [
          "Vias: anterior (deltopeitoral, às vezes só pelo intervalo rotador) para borda anterior e parte das fraturas superiores; posterior para borda posterior, maioria das fraturas da fossa e colo; superior (associada à posterior) para fragmento superior ou glenoidal difícil de controlar.",
          "Judet extensa: decúbito lateral, desinserir deltoide posterior e infraespinal da origem e rebater de medial para lateral — acesso às bordas lateral e medial e à espinha; proteger o feixe supraescapular; ligar a circunflexa da escápula. Judet modificada (intervalo infraespinal–redondo menor) para glenoide posterior e articulação; intervalos deltoide posterior–trapézio (espinha) e infraespinal–romboides (borda medial). Mobilizar o infraespinal aumenta dor e atrasa a reabilitação (Bartoníček).",
          "Minimamente invasiva para fraturas recentes (menos de 10 dias) com padrão simples (dois pontos de saída) — Gauger e Cole.",
          "Ordem: borda lateral/pilar do colo primeiro (reorienta a glenoide), depois medial e superior; placa de compressão na borda lateral (reconstrução moldada se pega o colo inferior), reconstrução/bloqueada na borda medial.",
          "Glenoide: parafusos canulados de compressão para borda e fossa; placa de reconstrução moldada para colo; fios de Kirschner só se dobrados na entrada (migração). Rigidez absoluta é desejável mas não indispensável.",
          "Fixação artroscópica (borda anterior/Ia, tipo III com parafusos canulados): menos dissecção e tratamento de lesões labrais/manguito associadas — séries pequenas com bons resultados (ROCKMAT cap. 7).",
        ],
        figs: ["ROCKMAT Fig. 7-29", "ROCKMAT Fig. 7-30", "ROCKMAT Fig. 7-52", "ROCKMAT Fig. 7-53", "ROCKMAT Fig. 7-54", "ROCKMAT Fig. 7-58", "ROCKMAT Fig. 7-59", "ROCKMAT Fig. 7-60", "ROCKMAT Fig. 7-63"],
      },
      {
        t: "Complicações e outras lesões",
        itens: [
          "Pseudartrose rara; consolidação viciosa do corpo geralmente bem tolerada (raramente crepitação escapulotorácica dolorosa → ressecção da proeminência).",
          "Glenoide: artrose pós-traumática e instabilidade (borda) se degrau/fragmento não tratados; colo com translação importante → dor e disfunção pela mecânica alterada.",
          "Cirúrgicas: infecção, lesão neurovascular, perda de fixação, quebra de placa com mobilização ativa precoce, paresia do infraespinal (supraescapular), parafuso intra-articular, rigidez por reabilitação mal conduzida.",
          "Dissociação escapulotorácica: trauma violento com edema maciço, lesão vascular (subclávia/axilar) e de plexo; escápula lateralizada na radiografia de tórax. Quase sempre há ruptura do elo esternoclavicular–clavícula–acromial (mais comumente fratura da clavícula): tratar a lesão vascular e estabilizar esse elo (sem metal na EC). Prognóstico depende do plexo.",
        ],
        figs: ["ROCKMAT Fig. 7-45"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ombro flutuante: operar ou não",
        texto:
          "A literatura revisada no ROCKMAT vai de fixação rotineira da clavícula (Herscovici, Rikli) a conservador com bons resultados (Edwards, Egol, Ramos, DeFranco). O cap. 7 conclui que não há critério estabelecido de desvio inaceitável e que muitos vão bem sem cirurgia; Bartoníček fixa primeiro a escápula, e outros fixam primeiro a clavícula esperando redução indireta.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Limiar articular da glenoide",
        texto:
          "Goss usa degrau ≥5 mm (espessura da cartilagem) e DePalma ≥1/4 anterior ou ≥1/3 posterior com desvio ≥10 mm para a borda; Bartoníček opera com 3–4 mm de degrau/afastamento ou fragmento de 25%–30% da área circular. A literatura de instabilidade mais recente usa a perda óssea glenoidal (trilha glenoidal) para a borda anterior.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Cominuição articular (tipo VI)",
        texto:
          "Goss considera a cirurgia contraindicada no tipo VI; Bartoníček e séries mais recentes com TC 3D tratam cirurgicamente fraturas da glenoide inteira e inferior complexas. Individualizar pelo tamanho dos fragmentos e experiência.",
        fontes: ["ROCKMAT"],
      },
    ],
    manejo: [
      "Tratar como politrauma: tórax (pneumotórax, contusão), crânio, vasos e plexo antes da escápula.",
      "RX: AP e Y da escápula + axilar; AP com carga se suspeita de lesão do elo clavicular.",
      "TC com 3D: colo verdadeiro × falso colo, degrau articular, ângulo glenopolar, lesões do CSSO.",
      "Classificar: região (corpo, colo, cavidade — Ideberg-Goss —, acrômio, coracoide) e procurar segunda ruptura do CSSO.",
      "Conservador (maioria): tipoia e faixa; gelo 48 h; pendulares cedo; protegido até 6 semanas; RX seriados.",
      "Cirurgia: glenoide com degrau ≥5 mm (3–4 mm em centros especializados) ou cabeça não concêntrica/instável; colo com translação ≥1 cm, angulação ≥40° ou ângulo glenopolar ≤20°; dupla ruptura com desvio inaceitável; acrômio deprimido.",
      "Paresia do infraespinal: ENMG (supraescapular).",
      "Planejar via (anterior, posterior/Judet, superior) e fixação pelo padrão na TC; encaminhar a centro com experiência.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia com faixa para conforto; imobilização absoluta curta (48 h, até 14 dias se necessário) e gelo nas primeiras 48 h (ROCKMAT cap. 7).",
        "Pendulares e movimentos circulares pendentes desde cedo; rotação externa até o neutro; alongamento progressivo depois.",
        "Proteção reduzida aos poucos até 6 semanas; então uso funcional livre e fortalecimento.",
        "Recuperação completa pode levar 6 meses a 1 ano.",
      ],
      posop: [
        "Tipoia e faixa 24–48 h; se fixação rígida, pendulares e rotação externa até o neutro (ROCKMAT cap. 7).",
        "Semanas 3–6: ADM progressiva em todas as direções (flexão, rotação interna nas costas, rotação externa), meta de ADM completa às 6 semanas; uso ativo só com o peso do braço — sentado nas semanas 3–4, em pé dentro de casa nas 5–6.",
        "Com 6 semanas: retirar proteção, remover fios que cruzam ossos móveis; fortalecimento progressivo. Uso leve até 12 semanas; esforço pesado e esporte só após 3–6 meses.",
        "Fixação não rígida: proteger 7–14 dias (tipoia, órtese de abdução ou, raramente, tração olecraniana) antes de iniciar a fisioterapia.",
        "Bartoníček: passivo/CPM a partir do 2º dia; ativo após 3–4 semanas; rigidez importante às 6 semanas → considerar manipulação sob anestesia.",
      ],
      fisioterapia: [
        "Foco em ADM glenoumeral e escapulotorácica; depois manguito, periescapulares e deltoide.",
        "Atenção ao infraespinal após Judet (dor, fraqueza).",
        "Seguimento clínico e radiográfico a cada 1–2 semanas no início para detectar desvio.",
      ],
      pode: [
        "Usar mão e cotovelo; movimentar o ombro dentro do protocolo.",
        "Respirar fundo e tossir (fisioterapia respiratória se houver fraturas de costela).",
      ],
      naoPode: [
        "Carregar peso ou fazer força com o braço antes de 12 semanas após cirurgia.",
        "Esporte ou trabalho pesado antes de 3–6 meses.",
        "Mobilização ativa forçada precoce após fixação (risco de quebra da placa).",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 7 — Fractures of the Scapula (inclui comentário de J. Bartoníček)" },
      { f: "ROCKMAT", ref: "cap. 9 — Disorders of the Acromioclavicular Joint (fratura do coracoide com luxação AC)" },
    ],
  },

  // ───────────────────────── 7. TRAUMA PEDIÁTRICO DO OMBRO ─────────────────────────
  {
    id: "oc-trauma-pediatrico-ombro",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Pediátrico",
    titulo: "Trauma do ombro na criança e no adolescente",
    resumo:
      "A fise proximal do úmero responde por cerca de 80% do crescimento do úmero e fecha tarde (14–17 anos nas meninas, 16–18 nos meninos): o potencial de remodelação é enorme e quase tudo é conservador. A idade dita o desvio aceitável (Beaty). Na clavícula, a bainha periosteal espessa explica a cura e a remodelação; as \"luxações\" AC e EC na criança são, na maioria, descolamentos fisários. Luxação glenoumeral no adolescente recidiva muito.",
    tags: ["pediátrico", "fise proximal do úmero", "Salter-Harris", "Neer-Horwitz", "Beaty", "remodelação", "clavícula na criança", "pseudoluxação AC", "lesão fisária medial", "luxação no adolescente", "maus-tratos"],
    secoes: [
      {
        t: "Crescimento e anatomia aplicada",
        itens: [
          "Úmero proximal: centros da cabeça (presente ao nascer), tubérculo maior (1–3 anos) e menor (até 5 anos) fundem-se aos 5–7 anos; a fise fecha aos 14–17 anos nas meninas e 16–18 nos meninos (ROCKMAT cap. 12).",
          "A fise proximal dá cerca de 80% do crescimento do úmero e cerca de 40% do membro superior; menos de 75% desse crescimento ocorre antes dos 2 anos e mais de 85% até os 8 anos.",
          "Retroversão umeral: média de 65° na criança pequena, aproximando-se do adulto (cerca de 26°) por volta dos 11 anos.",
          "Fise em forma de tenda com ápice posteromedial; periósteo grosso posteromedial e fino anterolateral — o fragmento metafisário perfura o periósteo anterolateral (e a CLB pode interpor-se). Grande parte da fise é extracapsular.",
          "Clavícula: 80% do crescimento pela fise medial; epífise lateral forma-se e funde por volta dos 18–19 anos; medial ossifica aos 18–20 e funde aos 23–25 anos. Bainha periosteal espessa na clavícula lateral, à qual se prendem os ligamentos CC e AC.",
          "Escápula: múltiplos centros (corpo, 2–5 no acrômio, 2 no coracoide, 1 na glenoide) — não confundir com fratura (os acromiale, centros do coracoide).",
        ],
        figs: ["ROCKMAT Fig. 12-30"],
      },
      {
        t: "Fratura do úmero proximal — epidemiologia e classificação",
        itens: [
          "Cerca de 5% das fraturas pediátricas; fise proximal = 2%–7% das lesões fisárias. Abaixo de 5 anos predomina Salter-Harris I; 5–11 anos, metafisária; acima de 11 anos, Salter-Harris II. Tipos III–V são muito raros.",
          "Mecanismos: tocotraumatismo (distocia de ombro; hiperextensão e rotação externa), quedas, esporte e trânsito; estresse repetitivo (epifisiólise em ginastas e arremessadores); fratura patológica (cisto ósseo simples, cisto aneurismático).",
          "Considerar maus-tratos quando o mecanismo não explica a lesão ou há múltiplas lesões.",
          "Neer-Horwitz (desvio fisário): I menor que 5 mm; II de 5 mm até 1/3 da largura da diáfise; III até 2/3; IV mais de 2/3.",
        ],
        figs: ["ROCKMAT Fig. 12-3", "ROCKMAT Fig. 12-4", "ROCKMAT Fig. 12-5", "ROCKMAT Fig. 12-2"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Lactente: pseudoparalisia, Moro assimétrico — diferencial com paralisia obstétrica do plexo, fratura de clavícula, luxação e infecção (artrite séptica/osteomielite).",
          "RX no recém-nascido pouco ajuda (epífise cartilaginosa): AP comparativo de tórax e membros; relação metáfise–escápula–acrômio alterada (sinal da epífise que \"desaparece\" no descolamento posterior). US é rápido e útil, inclusive para guiar redução; RM/TC para lesões perdidas ao nascer.",
          "Criança maior: braço em rotação interna; luxação/fratura-luxação posterior → rotação externa dolorosa e limitada; fratura do tubérculo menor → rotação interna ativa fraca e rotação externa passiva excessiva; luxatio erecta pode vir com fratura do tubérculo maior.",
          "RX: AP verdadeiro + axilar (Velpeau/West Point se dor); Y como alternativa.",
          "Clavícula no recém-nascido: bordas difíceis de palpar pelo edema, cabeça girada para o lado da fratura, Moro assimétrico; US detecta fraturas ocultas e lesões da EC.",
        ],
        figs: ["ROCKMAT Fig. 12-6"],
      },
      {
        t: "Úmero proximal — desvio aceitável e tratamento",
        tabela: {
          cab: ["Idade", "Angulação aceitável", "Desvio aceitável"],
          linhas: [
            ["Menos de 5 anos", "70°", "100%"],
            ["5–12 anos", "40°–70°", "—"],
            ["Mais de 12 anos", "40°", "50%"],
          ],
        },
        itens: [
          "Tabela de Beaty (ROCKMAT cap. 12). Literatura recente: até 60°–70° abaixo de 10–11 anos; acima de 11–12 anos, menos de 20°–40° e 50% de desvio.",
          "Recém-nascido: imobilizar prendendo a manga à camisa ou faixa elástica; redução só nas muito desviadas, suave, sem anestesia formal, guiada por US; consolida em 2–3 semanas.",
          "Criança maior dentro dos limites: tala coaptação + faixa elástica; com 10–14 dias, imobilizador de ombro ou gesso pendente (preferência dos autores).",
          "Redução: tração suave com abdução, rotação externa e flexão (Neer-Horwitz: 90° de flexão, abdução e rotação externa). Bloqueios: periósteo, cápsula e CLB (interposta em até 10%). Fraturas muito desviadas no mais velho são instáveis — perda de redução comum sem fixação.",
          "Cirurgia (fora dos limites, irreduzível, segmentar, ombro flutuante, articular desviada, exposta, fratura-luxação, lesão neurovascular): redução fechada e pinos percutâneos laterais de baixo para cima pela metáfise, evitando o axilar (lateral/anterior); pinos com ponta rosqueada (de fixador externo) param antes do subcondral; 2–3 pinos. A partir de 13 anos, enterrar os pinos ou montar barra (consolidação em 4–6 semanas). Hastes elásticas retrógradas são alternativa. Via deltopeitoral se irredutível.",
          "Tubérculo menor (avulsão do subescapular): mínimo desvio → conservador; vários autores preferem fixar (suturas; parafuso se fragmento grande; artroscopia). Tubérculo maior desviado no adolescente: fixar e reparar o manguito.",
          "Fratura-luxação: rara; tratar como no adulto, com redução aberta urgente e estabilização para reduzir risco de necrose.",
        ],
        figs: ["ROCKMAT Fig. 12-7", "ROCKMAT Fig. 12-8", "ROCKMAT Fig. 12-9", "ROCKMAT Fig. 12-10", "ROCKMAT Fig. 12-11"],
      },
      {
        t: "Úmero proximal — complicações",
        itens: [
          "Úmero varo: após trauma, infecção ou doenças metabólicas/hematológicas no lactente; consolidação viciosa em varo com tubérculo maior acima da superfície articular (lesão fisária ou pouco crescimento restante) → impacto subacromial e bloqueio da abdução → osteotomia valgizante (caso de 32° de varo corrigido com lâmina, ROCKMAT Fig. 12-13).",
          "Parada de crescimento: rara e geralmente sem repercussão funcional.",
          "Perda de ADM (mais após cirurgia), cicatriz hipertrófica (via axilar é alternativa estética), necrose rara e bem tolerada, subluxação glenoumeral transitória.",
        ],
        figs: ["ROCKMAT Fig. 12-12", "ROCKMAT Fig. 12-13"],
      },
      {
        t: "Clavícula na criança",
        itens: [
          "8%–15,5% das fraturas pediátricas, pico entre 10 e 19 anos; terço médio 76%–85%, lateral 10%–21% (aumenta com a idade), medial 1%–5%. Osso mais fraturado no parto (risco maior com peso acima de 4.500 g, comprimento acima de 52 cm e distocia, mas a maioria ocorre em partos normais).",
          "Lesões associadas raras mas graves: subclávia/axilar, pseudoaneurisma, fístula, plexo; alta energia → pulmão e costelas.",
          "Parto: imobilizar 10–14 dias se desconfortável. Diáfise na criança: tipoia ou oito com resultados igualmente excelentes; oito apertado demais → edema, compressão axilar e neuropatia do plexo; tipoia pode migrar para o pescoço (risco de enforcamento) — orientar.",
          "Remodelação: angulação remodela, encurtamento pouco; a capacidade cai após os 9 anos nas meninas e 12 nos meninos (ROCKMAT cap. 8).",
          "Cirurgia (absoluta): exposta, pele ameaçada irredutível, lesão vascular, compressão mediastinal, possível comprometimento do plexo; ombro flutuante desviado frequentemente. Relativa no adolescente: encurtamento acima de 1,5–2,0 cm, desvio completo, cominuição — controversa. Placa e parafusos; evitar fios de Kirschner lisos percutâneos (migração).",
          "Lateral (Dameron-Rockwood, tipos I–VI, análogo à AC): quase sempre Salter-Harris I/II com o periósteo e os ligamentos CC íntegros — \"pseudoluxação\" AC; I–III conservador (tipoia ou oito) com remodelação; IV–VI desviados: maioria recomenda redução aberta, recolocando a clavícula na bainha periosteal e reparando o periósteo. Luxação AC verdadeira é rara e ocorre no adolescente (tratar como adulto).",
          "Medial: metade são descolamentos fisários (Salter-Harris I/II), metade luxações verdadeiras; anterior mais comum, remodela — redução opcional (tração com ombro abduzido a 90° e pressão posterior; oito por 3–4 semanas). Posterior: investigar via aérea, mediastino e vasos; redução sob anestesia geral com cirurgião torácico disponível; pinça de campo se fechada falhar; aberta se falhar ou exposta, com suturas inabsorvíveis (ver tema da EC).",
        ],
        figs: ["ROCKMAT Fig. 12-22", "ROCKMAT Fig. 12-23", "ROCKMAT Fig. 12-24", "ROCKMAT Fig. 12-25", "ROCKMAT Fig. 12-27", "ROCKMAT Fig. 12-28", "ROCKMAT Fig. 12-29", "ROCKMAT Fig. 8-15", "ROCKMAT Fig. 8-17", "ROCKMAT Fig. 8-25"],
      },
      {
        t: "Escápula na criança",
        itens: [
          "Rara e quase sempre por alta energia — lesões associadas são a regra. Sem trauma claro, excluir maus-tratos (ROCKMAT cap. 12).",
          "Corpo: conservador com tipoia na maioria (musculatura envolve e estabiliza); considerar cirurgia em desvio muito grande.",
          "Colo: sem desvio → conservador; desvio significativo associa-se a perda de ADM e instabilidade. Ombro flutuante pouco desviado → conservador; desvio/ruptura ligamentar → considerar cirurgia.",
          "Coracoide e acrômio isolados: geralmente sem desvio, tipoia e movimento precoce; fixar se desvio com estreitamento subacromial ou dupla ruptura do CSSO (coracoide desviado costuma vir com lesão AC/clavícula lateral).",
          "Borda da glenoide sem instabilidade: tipoia; com instabilidade: fixar (via anterior ou posterior conforme a borda).",
          "Dissociação escapulotorácica com lesão neurovascular grave = amputação fechada do quarto superior.",
        ],
        figs: ["ROCKMAT Fig. 12-36", "ROCKMAT Fig. 12-38"],
      },
      {
        t: "Luxação glenoumeral no imaturo e no adolescente",
        itens: [
          "Primeira luxação: redução fechada, imobilização curta e fisioterapia supervisionada — a maioria volta à atividade plena (ROCKMAT cap. 12).",
          "Recidiva alta: 76,7% em adolescentes com seguimento médio de cerca de 8 anos; ombro estável em 59% com 1 ano, 38% com 2, 21% com 5 e 7% com 10 anos (ROCKMAT cap. 13). Mais recidiva com frouxidão ligamentar, múltiplos episódios e Hill-Sachs.",
          "Cirurgia: Bankart ósseo significativo, recidiva, falha do conservador, esporte competitivo acima da cabeça. Artroscopia com bom retorno (87% voltaram ao esporte competitivo), mas a recidiva pós-estabilização é maior que no adulto.",
          "Antes do fechamento da fise, pensar em fratura fisária (Salter-Harris) antes de diagnosticar luxação; fratura do tubérculo menor associa-se a luxação posterior.",
          "Instabilidade multidirecional atraumática: fortalecimento prolongado; cirurgia com cautela.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Limites de desvio no úmero proximal",
        texto:
          "A tabela de Beaty aceita 40° acima de 12 anos; trabalhos mais recentes citados no ROCKMAT aceitam 60°–70° até 10–11 anos, mas só 20°–40° e 50% de desvio acima de 11–12 anos. Decidir pelo crescimento restante (fise fecha 14–17 anos nas meninas, 16–18 nos meninos), não só pela idade.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Fixação da clavícula no adolescente",
        texto:
          "Alguns autores estenderam ao adolescente as indicações do adulto (encurtamento acima de 1,5–2,0 cm, desvio completo, cominuição); o editor do cap. 12 do ROCKMAT considera a evidência insuficiente e inquéritos mostram controvérsia. A remodelação do encurtamento é limitada após cerca de 12 anos nos meninos e 9 nas meninas (ROCKMAT cap. 8).",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "Lesões fisárias da clavícula",
        texto:
          "ROCKMAT (caps. 8, 10 e 12) e SPRSH (cap. 9) concordam: em imaturos e adultos jovens, as \"luxações\" AC e EC são frequentemente descolamentos fisários com bainha periosteal e ligamentos preservados, que consolidam e remodelam — conservador na maioria; reduzir os desvios posteriores mediais com suporte torácico.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Perguntar: mecanismo compatível com a lesão? Idade, mão dominante, esporte, episódios prévios. Sem mecanismo claro ou múltiplas lesões → avaliar maus-tratos.",
      "Recém-nascido sem mexer o braço: examinar clavícula, úmero e Moro; US/RX comparativo; diferenciar de paralisia obstétrica e infecção.",
      "Criança maior: exame neurovascular (axilar, plexo), RX AP verdadeiro + axilar.",
      "Úmero proximal: classificar (Salter-Harris, Neer-Horwitz) e comparar com os limites de Beaty para a idade.",
      "Dentro dos limites: tala/imobilizador ou gesso pendente; RX em 1–2 semanas.",
      "Fora dos limites no mais velho, irredutível ou com lesão associada: redução sob anestesia + pinos percutâneos rosqueados (ou hastes elásticas).",
      "Clavícula: tipoia na maioria; operar exposta, pele ameaçada, lesão vascular/mediastinal; discutir no adolescente muito encurtado.",
      "Clavícula medial com desvio posterior: TC/angio-TC e redução com cirurgião torácico disponível.",
      "Primeira luxação no adolescente: reduzir, imobilização curta, fisioterapia; RM se atleta ou Bankart ósseo; orientar alto risco de recidiva.",
    ],
    orientacoes: {
      conservador: [
        "Recém-nascido: manga presa à camisa ou faixa por 10–14 dias (clavícula) ou 2–3 semanas (úmero); sem reabilitação formal.",
        "Úmero proximal: tala e faixa 10–14 dias, depois imobilizador ou gesso pendente; fisárias estabilizam em 2–3 semanas — pendulares e ADM suave; ativo com 6 semanas; metafisárias consolidam em 4–6 semanas (ROCKMAT cap. 12).",
        "Clavícula: tipoia ou oito (sem apertar demais); controle semanal de pele e circulação no início.",
        "Explicar aos pais a saliência do calo e a remodelação nos meses seguintes.",
      ],
      posop: [
        "Pinos percutâneos: imobilizador por 2–3 semanas; retirada dos pinos com a consolidação (4–6 semanas nos mais velhos).",
        "Após retirada: ADM progressiva e depois fortalecimento de deltoide, manguito e periescapulares.",
      ],
      fisioterapia: [
        "Crianças pequenas raramente precisam de fisioterapia formal — brincar devolve o movimento.",
        "Adolescente: ADM → fortalecimento de manguito, deltoide e escápula → gesto esportivo.",
        "Luxação: fortalecimento de manguito e deltoide e controle escapular como primeira linha.",
      ],
      pode: [
        "Usar a mão para desenhar, comer e escrever.",
        "Voltar à escola com a imobilização.",
      ],
      naoPode: [
        "Esportes de contato, ginástica e escalada antes da consolidação e da liberação.",
        "Apertar o oito a ponto de causar formigamento ou mão inchada — afrouxar e avisar.",
        "Deixar a tipoia correr para o pescoço (risco de enforcamento em crianças pequenas).",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 12 — Fractures, Dislocations, and Acquired Problems of the Shoulder in Children" },
      { f: "ROCKMAT", ref: "cap. 8 — Fractures of the Clavicle (remodelação e lesões distais na criança)" },
      { f: "ROCKMAT", ref: "cap. 13 — Glenohumeral Instability (recidiva no adolescente)" },
      { f: "SPRSH", ref: "cap. 9 — The Sternoclavicular Joint (lesão fisária medial)" },
    ],
  },
];
