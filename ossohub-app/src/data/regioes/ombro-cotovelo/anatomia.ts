import type { TemaRegiao } from "../types";

// Aba ANATOMIA de Ombro e Cotovelo — conteúdo denso para o subespecialista.
// Texto em palavras próprias; números somente quando presentes nas fontes citadas.

export const OC_ANATOMIA: TemaRegiao[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. OSTEOLOGIA E ARTICULAÇÕES DO OMBRO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "oc-anat-ombro-osteo",
    regiao: "ombro-cotovelo",
    aba: "anatomia",
    grupo: "Ombro",
    titulo: "Osteologia e articulações do ombro",
    resumo:
      "O ombro distribui o movimento por três articulações sinoviais (glenoumeral, AC e EC) e pela interface escapulotorácica. A cabeça umeral grande sobre uma glenoide pequena dá amplitude à custa de estabilidade óssea. Versão, inclinação e offset variam muito entre indivíduos — base do planejamento de artroplastia, osteossíntese e estabilização.",
    tags: ["osteologia", "úmero proximal", "colo anatômico", "colo cirúrgico", "retroversão", "glenoide", "versão glenoidal", "acrômio", "Bigliani", "os acromiale", "clavícula", "AC", "EC", "escapulotorácica", "ritmo escapuloumeral"],
    secoes: [
      {
        t: "Visão geral",
        itens: [
          "Três articulações sinoviais — glenoumeral, acromioclavicular (AC) e esternoclavicular (EC) — mais a interface escapulotorácica, que não é articulação verdadeira (planos fasciais entre escápula e tórax).",
          "A EC é a única ligação óssea entre o membro superior e o esqueleto axial. AC e EC têm pouca congruência; o movimento da escápula é guiado sobretudo pelo contorno do tórax e pelos músculos.",
          "Cerca de um terço da elevação total ocorre na escapulotorácica e o restante na glenoumeral (ROCKMAT cap. 2). Dividir o movimento deixa cada grupo muscular na faixa ótima de comprimento-tensão e põe a glenoide sob o úmero para sustentar parte do peso do braço.",
          "Estabilidade = congruência óssea + ligamentos + músculos. No ombro o componente ósseo é o menor; por isso a perda óssea (glenoide ou cabeça) pesa tanto na instabilidade.",
        ],
        figs: ["ROCKMAT Fig. 1-72"],
      },
      {
        t: "Úmero proximal",
        itens: [
          "Superfície articular: cerca de um terço de esfera, voltada medial, superior e posteriormente. Dimensão vertical média de 48 mm (raio de 25 mm) e transversa de 45 mm (raio de 22 mm) (ROCKMAT cap. 1).",
          "Ângulo cabeça-diáfise: 130° a 150° (ROCKMAT cap. 1); cerca de 135° em média, menor nas cabeças pequenas e maior nas grandes; o tamanho da cabeça correlaciona-se com a altura do paciente (ROCKMAT cap. 2).",
          "Retroversão muito variável entre pessoas e entre os lados: média de 29,8° (10° a 55°) em uma série cadavérica; Boileau e Walch acharam de −6,7° a 47,5°. Implicação: na ATO, reproduzir a anatomia do paciente em vez de fixar 30° a 40° de forma arbitrária (ROCKMAT caps. 1 e 2).",
          "Offset da cabeça: centro medial em média 7 mm (4 a 12 mm) e posterior 2 mm (1 a 8 mm) em relação ao eixo diafisário (SPRSH cap. 1).",
          "Colo anatômico: faixa entre a cartilagem e a inserção de cápsula e tendões — cerca de 1 cm medial, anterior e posteriormente; praticamente inexistente em cima, onde o manguito insere-se colado à cartilagem.",
          "Colo cirúrgico: estreitamento abaixo dos tubérculos, local frequente de fratura.",
          "Tubérculo maior: facetas superior (supraespinal), média (supraespinal e infraespinal) e inferior (redondo menor). Fica em média 8 mm abaixo do topo da superfície articular — é essa diferença que faz o tendão 'abraçar' a cabeça e gerar força de centragem. Na consolidação em varo ou em cabeça baixa, esse efeito se perde.",
          "Tubérculo menor: inserção do subescapular; a crista que continua abaixo dele (lábio medial do sulco) recebe redondo maior e grande dorsal; o lábio lateral recebe o peitoral maior.",
          "Sulco intertubercular: cerca de 1 cm lateral à linha média do úmero; o eixo da cabeça cruza o tubérculo maior aproximadamente 9 mm posterior ao sulco (ROCKMAT cap. 2) — referência útil de versão na fratura e na artroplastia.",
          "Irrigação da cabeça: ramo ascendente anterolateral da artéria circunflexa umeral anterior, paralelo à borda lateral da CLB, entra no topo do sulco/junção com o tubérculo maior e termina como artéria arqueada; há anastomoses intraósseas com vasos posteromediais da circunflexa posterior — por isso a cabeça pode manter perfusão quando o fragmento cefálico leva extensão metafisária medial (ROCKMAT caps. 2 e 6).",
        ],
        figs: ["ROCKMAT Fig. 1-30", "ROCKMAT Fig. 1-31", "ROCKMAT Fig. 2-16", "ROCKMAT Fig. 2-17"],
      },
      {
        t: "Ossificação (armadilhas na criança e no adulto jovem)",
        itens: [
          "Úmero proximal: três centros — cabeça (4.º a 6.º mês; presente em 20% dos recém-nascidos), tubérculo maior (3.º ano) e menor (5.º ano). Os tubérculos fundem-se entre si no 5.º ano, com a cabeça no 7.º, e a epífise com a diáfise por volta dos 19 anos (ROCKMAT cap. 1).",
          "Acrômio: dois ou três centros que se fundem por volta dos 22 anos. Falha de fusão (os acromiale) — pré-, meso-, meta- e basi-acrômio; vista em 1,4% das radiografias, bilateral em 62%, com o defeito meso/meta-acrômio o mais comum. Ver na incidência axilar; não confundir com fratura (ROCKMAT caps. 1 e 2).",
          "Coracoide: centro na base (fusão por volta dos 15 anos) e centro inconstante na ponta, que pode não fundir e simular fratura.",
          "Clavícula medial: epífise só ossifica no fim da adolescência e pode fundir só aos 25 anos — na faixa etária do trauma de alta energia, a 'luxação EC' é muitas vezes descolamento epifisário (ROCKMAT cap. 2).",
        ],
        figs: ["ROCKMAT Fig. 1-29", "ROCKMAT Fig. 2-13", "ROCKMAT Fig. 2-14"],
      },
      {
        t: "Escápula e glenoide",
        itens: [
          "Lâmina fina, espessa nos ângulos superior e inferior, na borda lateral e nos processos (coracoide, espinha, acrômio, glenoide). Circulação de padrão metafisário — dissecção subperiosteal sangra mais que em diáfise.",
          "Duas incisuras: supraescapular (base do coracoide, sob o ligamento transverso superior) e espinoglenoidal (base da espinha, às vezes com ligamento transverso inferior). Ambas são pontos de compressão do nervo supraescapular.",
          "Glenoide em vírgula invertida/pera: estreita em cima, larga embaixo; a linha transversa entre as partes corresponde à antiga fise. Área central de cartilagem mais fina ('bare area') — não é lesão.",
          "Dimensões: altura média de 35 mm e largura de 25 mm (ROCKMAT cap. 1); revisão de séries: altura de 32,6 a 39 mm e largura de 23,6 mm (mulheres) a 28,3 mm (homens) (ROCKMAT cap. 2).",
          "Profundidade óssea: só 2,5 mm no sentido AP e 9 mm no SI; o lábio aumenta a profundidade em até 50% (SPRSH cap. 1; ROCKMAT cap. 1).",
          "Versão: média entre 2° de anteversão e 9° de retroversão nas séries; Saha achou 75% retrovertidas (média 7,4°) e 25% antevertidas (2° a 10°); Churchill: homens 1,9° vs mulheres 0,9° de retroversão, brancos 2,7° vs negros 0,2°. A retroversão aumenta com a artrose (ROCKMAT caps. 1 e 2; SPRSH cap. 1).",
          "Inclinação: superior de 3,6° a 5,3° (Churchill), sem diferença por sexo ou etnia (ROCKMAT cap. 2); SPRSH cita média de 5° (de 7° inferior a 15,8° superior).",
          "Relação cabeça/glenoide: superfície umeral cerca de três vezes a glenoidal (3,12:1 em homens; 2,9:1 em mulheres); em qualquer posição só até 30% da superfície umeral toca a glenoide. Razão de diâmetros glenoide/cabeça 0,75 no plano sagital e 0,6 no coronal (ROCKMAT cap. 1; SPRSH cap. 1).",
          "Congruência: Soslowsky mostrou raios de curvatura dentro de 2 mm em 88% e de 3 mm em todos — a instabilidade vem da pequena área glenoidal, não de incongruência (ROCKMAT cap. 1).",
          "Tubérculos supraglenoidal (CLB) e infraglenoidal (cabeça longa do tríceps).",
          "Plano da escápula: 20° a 30° anterior ao plano coronal. Exame e radiografia no plano da escápula deixam cápsula anterior e posterior igualmente frouxas (EXAMSH cap. 2).",
        ],
        figs: ["ROCKMAT Fig. 1-32", "ROCKMAT Fig. 1-33", "ROCKMAT Fig. 1-34", "ROCKMAT Fig. 2-9", "ROCKMAT Fig. 2-10", "ROCKMAT Fig. 2-11"],
      },
      {
        t: "Acrômio, coracoide e arco coracoacromial",
        itens: [
          "Espinha e acrômio: alavanca do deltoide; a espinha varia menos de 1,5 cm da média em qualquer dimensão. Ressecção de toda a espinha com o acrômio tem efeito funcional devastador (ROCKMAT cap. 2).",
          "Morfologia de Bigliani (perfil de saída do supraespinal): tipo I plano, II curvo, III em gancho — o III teve a maior correlação com lesão do manguito em cadáver. A transição entre tipos é contínua, com variação interobservador (ROCKMAT cap. 2).",
          "Outras medidas de 'espaço': inclinação de Aoki (pendente do acrômio em relação à linha acrômio posterior–ponta do coracoide) e inclinação lateral no plano coronal — quanto mais descendente, maior a prevalência de doença do manguito em RM (Banas) (ROCKMAT cap. 2).",
          "Intervalo acromioumeral na AP: 9 a 10 mm (6,6 a 13,8 mm em homens; 7,1 a 11,9 mm em mulheres) (ROCKMAT cap. 2).",
          "Ligamento coracoacromial: largo na base do coracoide, afunila e insere-se em boa parte da face inferior anterior do acrômio, podendo continuar até 2 cm posteriormente; após a 5.ª década são comuns esporões de tração (ROCKMAT cap. 2).",
          "O espaço de saída fecha em rotação interna e abre em rotação externa; carga com o braço (muletas, transferência em cadeira de rodas) também o reduz.",
          "Coracoide: nasce na base do colo da glenoide e curva-se lateralmente; origem de cabeça curta do bíceps e coracobraquial, inserção do peitoral menor e dos ligamentos CA, CH e CC. Barra/articulação coracoclavicular em até 1%. O intervalo coracoumeral é menor em flexão com rotação interna (impacto coracoide).",
        ],
        figs: ["ROCKMAT Fig. 2-12", "ROCKMAT Fig. 2-13"],
      },
      {
        t: "Clavícula",
        itens: [
          "Reta de frente, em 'S itálico' vista de cima: curva medial convexa anteriormente (raio maior) e lateral convexa posteriormente; arredondada no meio e medialmente, achatada na lateral.",
          "Inserções: trapézio (posterossuperior distal) e subclávio (face inferior do terço médio). Origens: deltoide anterior, peitoral maior (dois terços mediais), esternocleidomastóideo e pequena parte do esterno-hióideo.",
          "Impressões ligamentares: costoclavicular (medial, fossa romboide em 30%), tubérculo conoide e linha trapezoide (lateral).",
          "Rios et al.: da borda lateral da clavícula à borda medial da tuberosidade conoide cerca de 45 mm; ao centro da tuberosidade trapezoide cerca de 25 mm — referência para túneis na reconstrução AC (ROCKMAT cap. 2).",
          "Relações posteriores: veia e artéria subclávias e plexo braquial; a curva medial é referência para punção da subclávia. Na fratura, lesão neurovascular é rara e se concentra no desvio medial e na compressão sobre a 1.ª costela.",
        ],
        figs: ["ROCKMAT Fig. 2-6", "ROCKMAT Fig. 2-7"],
      },
      {
        t: "Articulação esternoclavicular",
        itens: [
          "Superfícies quase planas; extremidade clavicular maior que a faceta esternal e saliente para cima e para trás (fossa supraesternal). Estabilidade quase toda ligamentar.",
          "Disco intra-articular completo em 97% dos cadáveres, dividindo a articulação em dois compartimentos; fixa-se à 1.ª costela embaixo e à clavícula em cima. Elevação/depressão ocorre entre clavícula e disco; movimento AP e rotação, entre disco e esterno.",
          "Ligamento capsular posterior: o restritor mais forte à depressão da ponta lateral da clavícula (Bearn). Interclavicular: ausente ou impalpável em até 22%. Costoclavicular anterior resiste ao deslocamento lateral e o posterior ao medial; são o principal limite da elevação passiva (ROCKMAT cap. 2).",
          "Amplitude: elevação de 30° a 35°, AP cerca de 35° e rotação axial de 44° a 50°; a elevação EC ocorre sobretudo entre 30° e 90° de elevação do braço e a rotação após 70° a 80°. Artrodese EC limita a abdução a 90° (ROCKMAT cap. 2).",
          "Atrás: tronco braquiocefálico, junção jugulossubclávia, traqueia e esôfago — a luxação posterior pode ser emergência cirúrgica.",
          "Inervação: nervo do subclávio e supraclavicular medial. Irrigação: ramo clavicular da toracoacromial, torácica interna e supraescapular.",
        ],
        figs: ["ROCKMAT Fig. 2-3", "ROCKMAT Fig. 2-4", "ROCKMAT Fig. 2-5"],
      },
      {
        t: "Articulação acromioclavicular",
        itens: [
          "Disco incompleto, geralmente perfurado no centro; cápsula mais espessa em cima, na frente e atrás. Degeneração do disco e da cartilagem é a regra a partir da 4.ª década (DePalma).",
          "Rotação AC de cerca de 20°, nos primeiros 20° e nos últimos 40° de elevação; o conoide produz boa parte da rotação superior da clavícula na flexão. Em alguns indivíduos a fusão AC não reduz o movimento do ombro (ROCKMAT cap. 2).",
          "Estudo de secção seriada: ligamentos AC respondem por 90% da estabilidade AP e 91% da resistência à distração; conoide e trapezoide por 77% da resistência à translação superior da clavícula; trapezoide por 75% da resistência à compressão. Em pequenos deslocamentos o papel dos ligamentos AC é ainda maior (ROCKMAT cap. 2).",
          "Irrigação: ramo acromial (do deltoide da toracoacromial), com anastomoses com supraescapular e circunflexa posterior. Inervação: peitoral lateral, axilar e supraescapular.",
          "Ponta distal da clavícula não tem fise verdadeira.",
        ],
        figs: ["ROCKMAT Fig. 2-8", "SPRSH Fig. 1.7"],
      },
      {
        t: "Escapulotorácica e ritmo escapuloumeral",
        itens: [
          "Relação glenoumeral:escapulotorácica de cerca de 2:1 em média, maior nos graus iniciais e menor no fim do arco (Codman; SPRSH cap. 1).",
          "Medida com inclinômetro: a escápula contribuiu com 2,5% do movimento nos primeiros 30° de abdução e com 20,9% a 37,5% entre 30° e 90° (EXAMSH cap. 2).",
          "A elevação exige que a clavícula retraia, eleve e rode posteriormente no eixo longo — depende de AC e EC íntegras e indolores (EXAMSH cap. 2).",
          "Posição de repouso glenoumeral ('loose pack', maior translação e rotação): cerca de 39° de abdução no plano da escápula (Hsu; EXAMSH cap. 2) — posição para testar frouxidão.",
          "Paradoxo de Codman: chega-se ao topo da cabeça por flexão + rotação interna ou por abdução + rotação externa; a rotação externa na elevação também tira do caminho o ângulo cabeça-diáfise (ROCKMAT cap. 2; EXAMSH cap. 2).",
          "Alteração do ritmo (discinesia) predispõe a doença do ombro; no arremessador, fraqueza do serrátil anterior favorece tendinite do manguito e instabilidade atraumática (SPRSH cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 2-30", "EXAMSH Fig. 2.3", "EXAMSH Fig. 2.10", "SPRSH Fig. 1.9"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Versão da glenoide",
        texto: "Saha descreveu 75% de glenoides retrovertidas com média de 7,4°; séries mais recentes (Churchill) mostram média próxima da neutralidade (cerca de 1° a 2° de retroversão, faixa de anteversão leve a cerca de 10° de retroversão). Use a TC do próprio paciente e o lado contralateral, não um valor-padrão.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Inclinação da glenoide",
        texto: "O capítulo de anatomia do desenvolvimento do ROCKMAT descreve a porção superior da linha superoinferior angulada em média 15° medialmente em relação ao plano da escápula; o capítulo de anatomia macroscópica (Churchill) e o SPRSH trazem inclinação superior média de apenas 3,6° a 5° — diferença de método de medida. Na ARO e na ATO, a meta prática é evitar inclinação superior do componente.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Retroversão e inclinação do úmero",
        texto: "ROCKMAT: retroversão média de 29,8° (10° a 55°) e de −6,7° a 47,5° em modelo 3D; ângulo cabeça-diáfise de 130° a 150°. SPRSH (Robertson): retroversão média de 19° (9° a 31°) e 'inclinação' de 41° (34° a 47°), medida em relação a outro eixo (complemento do ângulo cabeça-diáfise). Valores dependem da referência (eixo transepicondilar × eixo do antebraço) — compare sempre com o mesmo método.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Acrômio tipo III e doença do manguito",
        texto: "Ambas as fontes associam o acrômio em gancho e a inclinação lateral descendente a maior prevalência de lesão do manguito, mas o ROCKMAT lembra que a forma do acrômio é em parte adquirida (tração do ligamento coracoacromial) e que a classificação tem variação interobservador.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Inspecione os dois ombros despidos, de costas: altura das escápulas, atrofia supra/infraespinal, saliência da EC e da AC.",
      "Palpe na ordem EC → clavícula → AC → acrômio → coracoide → tubérculo maior → sulco bicipital (gire o braço para sentir o sulco ~1 cm lateral à linha média).",
      "Meça ADM no plano da escápula e observe o ritmo escapuloumeral; nos primeiros 30° quase não deve haver movimento escapular.",
      "Radiografia: AP verdadeira da glenoide, perfil de escápula (saída do supraespinal: tipo de acrômio) e axilar (os acromiale, centragem da cabeça).",
      "Na fise aberta (até ~25 anos na clavícula medial; ~19 no úmero proximal) pense em descolamento epifisário antes de luxação.",
      "Antes de ATO/ARO: TC com medida de versão e inclinação da glenoide e da retroversão umeral do próprio paciente.",
      "Infiltração glenoumeral posterior: ponto 'mole' 2 a 3 cm abaixo e 1 a 2 cm medial ao canto posterolateral do acrômio, agulha em direção ao coracoide.",
      "Infiltração AC: palpe a interlinha (oblíqua de anterolateral para posteromedial no plano axial) e entre de cima, com agulha fina e pouco volume.",
    ],
    orientacoes: {
      pode: [
        "Faça: use o sulco bicipital e o eixo da cabeça (~9 mm posterior ao sulco) como referências de versão na fratura e na artroplastia.",
        "Faça: preserve o ramo ascendente da circunflexa anterior no topo do sulco e a dobradiça medial na osteossíntese do úmero proximal.",
        "Faça: na reconstrução AC, posicione os túneis claviculares pelas referências de ~45 mm (conoide) e ~25 mm (trapezoide) da borda lateral, conferindo na escopia.",
        "Faça: na luxação EC posterior, tenha cirurgião torácico/vascular disponível antes de reduzir.",
      ],
      naoPode: [
        "Evite: fixar a versão do componente umeral em valor arbitrário sem conferir a anatomia do paciente.",
        "Evite: consolidar o úmero proximal em varo ou com tubérculo maior alto — perde-se a centragem do supraespinal e cria-se impacto.",
        "Evite: dissecção subperiosteal ampla na escápula sem hemostasia preparada (padrão vascular metafisário).",
        "Evite: confundir os acromiale com fratura — ou ressecar grande fragmento meso-acromial, que leva origem do deltoide.",
      ],
      fisioterapia: [
        "Fortalecimento na amplitude média e no plano da escápula, onde a carga é perpendicular à glenoide; evitar carregar nos extremos de movimento nas fases iniciais.",
        "Treinar controle escapular (serrátil e trapézio inferior) antes de ganhar força do manguito acima de 90°.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 1 (Developmental Anatomy… Glenohumeral Joint), pp. 12–14 e comentários dos editores pp. 29–33" },
      { f: "ROCKMAT", ref: "cap. 2 (Gross Anatomy of the Shoulder), pp. 35–47" },
      { f: "ROCKMAT", ref: "cap. 6 (Fractures of the Proximal Humerus) — vascularização da cabeça" },
      { f: "SPRSH", ref: "cap. 1 (Clinical Anatomy and Biomechanics of the Sporting Shoulder)" },
      { f: "EXAMSH", ref: "cap. 2 (Range of Motion)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. ESTABILIZADORES DO OMBRO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "oc-anat-estabilizadores-ombro",
    regiao: "ombro-cotovelo",
    aba: "anatomia",
    grupo: "Ombro",
    titulo: "Estabilizadores do ombro: lábio, cápsula, ligamentos e manguito",
    resumo:
      "Os ligamentos glenoumerais ficam frouxos na amplitude média e só seguram nos extremos; no meio do arco a estabilidade depende de concavidade-compressão pelo manguito, da sucção do lábio e do equilíbrio escapular. Conhecer as variantes normais do lábio anterossuperior evita 'reparos' que tiram rotação externa. O complexo do ligamento glenoumeral inferior funciona como rede que sustenta a cabeça.",
    tags: ["lábio glenoidal", "forame sublabral", "complexo de Buford", "LGUS", "LGUM", "LGUI", "intervalo rotador", "ligamento coracoumeral", "cabo do manguito", "crescente", "concavidade-compressão", "âncora do bíceps", "polia bicipital", "AC", "CC", "trilha glenoidal"],
    secoes: [
      {
        t: "Princípios de estabilidade",
        itens: [
          "Estáticos: ósseos (cabeça e glenoide) e de partes moles (lábio, cápsula, ligamentos glenoumerais, intervalo rotador, pressão intra-articular negativa e adesão-coesão do líquido sinovial). Lábio + pressão negativa + adesão-coesão formam o 'efeito vácuo' (SPRSH cap. 1).",
          "Dinâmicos: manguito, CLB, músculos escapulotorácicos e propriocepção (mecanorreceptores concentrados na cápsula anterior e inferior) (SPRSH cap. 1).",
          "Ligamentos glenoumerais são frouxos na amplitude média e só restringem quando tensionados no fim do arco; diferentes do joelho e do cotovelo, que têm ligamentos isométricos (ROCKMAT cap. 1, comentário do editor).",
          "Concavidade-compressão: contração equilibrada de supraespinal, infraespinal e subescapular comprime a cabeça na concavidade glenoide-lábio. Força fraca não neutraliza uma força translacional; força forte centra a cabeça (ROCKMAT cap. 1).",
          "Equilíbrio escapuloumeral: a escápula reposiciona a glenoide sob a resultante de força do úmero — 'foca equilibrando a bola' (ROCKMAT cap. 1).",
          "Redução de 50% da força do manguito aumentou em quase 50% o deslocamento anterior da cabeça sob carga (Wuelker; SPRSH cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 1-74", "ROCKMAT Fig. 1-76", "ROCKMAT Fig. 1-77", "ROCKMAT Fig. 1-78", "ROCKMAT Fig. 1-79", "SPRSH Fig. 1.8"],
      },
      {
        t: "Lábio glenoidal",
        itens: [
          "Anel de tecido fibroso denso, triangular em corte; fibrocartilagem só numa estreita zona de transição na inserção óssea (Moseley e Overgaard). Varia de estrutura proeminente com borda livre a quase ausente (ROCKMAT cap. 1).",
          "Funções: aprofunda a glenoide em até 50%, aumenta área de contato e congruência, gera sucção ('êmbolo'), ancora CLB e ligamentos glenoumerais (ROCKMAT cap. 1; SPRSH cap. 1).",
          "Metade superior mais móvel; metade inferior firmemente presa à borda (SPRSH cap. 1). Em estudo cadavérico, inserção na superfície articular e no colo às 4 e às 6 horas (ROCKMAT cap. 1).",
          "Vascularização periférica (supraescapular, circunflexa da escápula, circunflexa umeral posterior) por vasos periosteais e capsulares; borda interna avascular, como no menisco (ROCKMAT cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 1-35", "ROCKMAT Fig. 1-68", "ROCKMAT Fig. 1-69"],
      },
      {
        t: "Variantes normais do lábio anterossuperior",
        itens: [
          "Recesso sublabral: espaço potencial sob a âncora do bíceps e o lábio anterossuperior (EXAMSH cap. 5).",
          "Forame sublabral: orifício entre o lábio anterossuperior e a cartilagem da glenoide anterior; visto em 12% dos pacientes em série artroscópica, geralmente com LGUM em cordão (ROCKMAT cap. 15G).",
          "Complexo de Buford: ausência do lábio anterossuperior + LGUM em cordão que nasce da base do bíceps; 1,5% em 200 pacientes (ROCKMAT cap. 15G).",
          "Em conjunto, as três variantes podem estar presentes em até 10% da população (Rao; EXAMSH cap. 5).",
          "Fixar qualquer delas produz perda importante de rotação externa e dor — não é lesão de Bankart nem SLAP (ROCKMAT caps. 15A e 15G; EXAMSH cap. 5; SPRSH cap. 1). Lábio 'meniscoide' também é variante (SPRSH cap. 1).",
          "Âncora do bíceps (Vangsness): tipo I toda posterior, II predominantemente posterior, III igual anterior e posterior, IV predominantemente anterior; em outra série, 83% eram posteriores ou de predomínio posterior (ROCKMAT cap. 15G).",
        ],
        figs: ["EXAMSH Fig. 5.4", "EXAMSH Fig. 5.5"],
      },
      {
        t: "Cápsula",
        itens: [
          "Área cerca de duas vezes a da cabeça; volume de 28 a 35 mL (maior em mulheres). Na capsulite adesiva aceita 5 mL ou menos; na instabilidade, mais (ROCKMAT cap. 1).",
          "Estende-se do colo da glenoide (às vezes do lábio) ao colo anatômico; recessos anterior e posterior; pode acompanhar a CLB no sulco.",
          "Três camadas de colágeno + sinovial; a camada média corre no sentido sagital, cruzando as outras. Espessura: LGUI > cápsula anterior > cápsula posterior (fina) (ROCKMAT cap. 1). Espessura média de 5 mm (SPRSH cap. 1).",
          "Os tendões do manguito fundem-se à cápsula em média por cerca de 2,5 cm antes da inserção, exceto embaixo (ROCKMAT cap. 1).",
          "Recessos anteriores de DePalma (variações da abertura da bolsa subescapular): tipo 1 (30,2%) acima do LGUM; 2 (2,0%) abaixo; 3 (40,6%) acima e abaixo; 4 (9,0%) grande recesso com LGUM ausente; 5 (5,1%) LGUM como duas pregas; 6 (11,4%) sem recessos. Cápsula de inserção medial = recessos maiores e cápsula anterior mais fraca (ROCKMAT cap. 1).",
          "Bolsa subescapular: entre tendão do subescapular e colo; comunica com a articulação entre LGUS e LGUM; abriga corpos livres e sinovite (ROCKMAT cap. 1).",
          "Irrigação centrípeta, horizontal, mais densa na frente e embaixo; zona hipovascular anterior perto da inserção umeral em 5 de 12 espécimes. Separar o manguito da cápsula ou incisões de base lateral cortam vasos perfurantes (ROCKMAT cap. 1).",
          "Inervação (lei de Hilton): axilar e supraescapular dominantes; contribuição de subescapulares, musculocutâneo e peitoral lateral (ROCKMAT cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 1-38", "ROCKMAT Fig. 1-51", "ROCKMAT Fig. 1-54", "ROCKMAT Fig. 1-62", "ROCKMAT Fig. 1-63", "ROCKMAT Fig. 1-70", "ROCKMAT Fig. 1-71"],
      },
      {
        t: "Ligamentos glenoumerais",
        tabela: {
          cab: ["Ligamento", "Origem → inserção", "Presença / variação", "Função principal"],
          linhas: [
            ["Superior (LGUS)", "Tubérculo supraglenoidal/lábio, junto ou anterior à CLB (ou com o LGUM) → fóvea logo acima do tubérculo menor; fibras para o assoalho do sulco e ligamento transverso", "97% (DePalma); 26% a 90% em outra série; de fio fino a faixa espessa", "Suspensão da cabeça com braço pendente (com LCU e manguito); pouco efeito em abdução; assoalho da polia bicipital"],
            ["Médio (LGUM)", "Lábio logo abaixo do LGUS ou colo → medial ao tubérculo menor, sob o subescapular", "O mais variável: bem formado em 68/96, mal definido em 16/96, ausente em 12/96 (DePalma); ausente em ~27% (outra série); 10% a 40% (SPRSH)", "Restritor secundário à translação anterior quando espesso, sobretudo se a banda anterior do LGUI falha"],
            ["Inferior — complexo (LGUI)", "Banda anterior (2–4 h) + recesso axilar + banda posterior (7–9 h) → arco de ~90° logo abaixo da cartilagem (inserção em colar ou em V)", "Bandas identificáveis histologicamente em todos os espécimes; anterior geralmente mais espessa e mais alta", "Principal restritor estático do ombro abduzido: em abdução + RE a banda anterior se abre em leque sob a cabeça; em RI, a posterior"],
            ["Coracoumeral (LCU)", "Base e borda lateral do coracoide (abaixo do CA) → tubérculo maior (parte ao menor), fundindo-se à cápsula e envolvendo o supraespinal", "Histologicamente muitas vezes só uma prega capsular em V; em 15% parte do peitoral menor cruza o coracoide no mesmo trajeto", "Suspensor no braço aduzido (relaxa em abdução); teto da polia; principal restritor à luxação da CLB"],
          ],
        },
        itens: [
          "LGUI como rede ('hammock'): lesão de um lado afeta o outro — base para entender instabilidade anterior e posterior (ROCKMAT cap. 1; SPRSH cap. 1).",
          "Em abdução, RE e extensão o LGUI desloca-se para a frente e restringe a translação anterior; em adução, flexão e RI, desloca-se para trás (SPRSH cap. 1).",
          "Lesão na inserção glenoidal é a mais comum, mas pode ser na substância ou umeral: HAGL relatada em até 10%, muitas vezes despercebida; estiramento capsular junto ao Bankart em até 28% das instabilidades recorrentes (SPRSH cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 1-36", "ROCKMAT Fig. 1-40", "ROCKMAT Fig. 1-41", "ROCKMAT Fig. 1-42", "ROCKMAT Fig. 1-43", "ROCKMAT Fig. 1-44", "ROCKMAT Fig. 1-47", "ROCKMAT Fig. 1-48", "ROCKMAT Fig. 1-60", "SPRSH Fig. 1.5", "SPRSH Fig. 1.6"],
      },
      {
        t: "Intervalo rotador e polia bicipital",
        itens: [
          "Triângulo de base medial (coracoide) e ápice lateral (sulco/CLB), entre a borda superior do subescapular e a anterior do supraespinal (SPRSH cap. 1).",
          "Conteúdo: LCU superficial, LGUS e (variavelmente) LGUM profundos, cápsula fina e CLB (ROCKMAT cap. 1; SPRSH cap. 1).",
          "Dinâmica: a área fecha em rotação interna e abre em rotação externa; maior em homens. Imbricação deve ser feita com o braço em neutro para não perder rotação nem tensionar de menos (ROCKMAT cap. 1).",
          "Insuficiência do intervalo = instabilidade inferior; aparece no sinal do sulco (SPRSH cap. 1).",
          "Polia bicipital: confluência de LGUS (assoalho), LCU (teto), com reforço do subescapular e do supraespinal; estabiliza a CLB na entrada do sulco, onde ela gira 35° a 40° sobre a margem articular (ROCKMAT caps. 1 e 2).",
          "Fibras profundas do subescapular passam sob a CLB e chegam ao assoalho do sulco até a inserção do supraespinal; fibras do supraespinal cruzam por cima — luxação da CLB praticamente só ocorre com lesão da polia ou do manguito (subescapular íntegro em só 2 de 46 luxações, Walch) (ROCKMAT cap. 2).",
          "Túnel bicipital (extra-articular): zona 1 = sulco ósseo (da margem articular à borda distal do subescapular; ~78% da CLB é visível na artroscopia); zona 2 = 'terra de ninguém' (até a borda proximal do peitoral maior), invisível tanto pela artroscopia quanto pela via subpeitoral; zona 3 = subpeitoral. Lesões ocultas extra-articulares em 47% dos casos crônicos sintomáticos (ROCKMAT cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 1-37", "ROCKMAT Fig. 1-61", "ROCKMAT Fig. 2-18"],
      },
      {
        t: "Manguito como estabilizador: cabo e crescente",
        itens: [
          "Na face profunda, fibras do LCU envolvem o supraespinal e formam um cabo curvo da borda anterior do supraespinal até o infraespinal — arco de base lateral ('ponte pênsil') visível ao artroscopista e mais espesso ao US (ROCKMAT cap. 2).",
          "Kask et al. dividiram o cabo (ligamento semicircular do úmero) em segmentos anterior (parte lateral do intervalo rotador), médio (sob o supraespinal, perpendicular às fibras) e posterior (sob o infraespinal, terminando entre infraespinal e redondo menor) (ROCKMAT cap. 2).",
          "O 'crescente' é a área mais fina do tendão, lateral ao cabo, até a inserção: rupturas restritas ao crescente com cabo e inserções do cabo preservados podem manter função (conceito da ponte pênsil).",
          "Supraespinal: fibras superficiais longitudinais e profundas oblíquas — as profundas seguram melhor a sutura; a metade anterior do músculo é mais potente e puxa por área tendínea menor (ROCKMAT cap. 2).",
          "Subescapular: estabilizador anterior em neutro, menos em abdução; infraespinal e redondo menor reduzem a tensão da banda anterior do LGUI em abdução + RE (SPRSH cap. 1).",
          "Infraespinal: em RI circunda a cabeça e segura a subluxação posterior; em abdução + RE puxa para trás e protege contra a anterior (ROCKMAT cap. 2).",
          "CLB: estabilizador secundário — anterior em RI e posterior em RE; em cadáver aumenta a estabilidade em RE. Papel maior quando manguito ou cápsula são deficientes (ROCKMAT cap. 2; SPRSH cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 2-15", "ROCKMAT Fig. 2-28"],
      },
      {
        t: "Perda óssea e trilha glenoidal",
        itens: [
          "Bankart ósseo passa a importar quando envolve mais de 20% do comprimento da glenoide (recidiva apesar de bom reparo de partes moles); acima de 50% a estabilidade cai mais de 30% (SPRSH cap. 1).",
          "Bigliani (Bankart ósseo): I fragmento avulsionado com cápsula; II fragmento medializado consolidado; III erosão (IIIA < 25%; IIIB > 25%). Fragmento livre costuma reabsorver em cerca de 1 ano (SPRSH cap. 1).",
          "Trilha glenoidal (glenoid track): faixa de contato da glenoide sobre a cabeça em abdução, extensão e RE máximas, com largura de 84% da largura da glenoide. Hill-Sachs dentro da trilha = on-track (não engata); que ultrapassa a margem medial = off-track (risco de engate) (SPRSH cap. 1).",
          "Equivalentes posteriores: Bankart reverso/POLPSA (pode evoluir para lesão de Bennett) e Hill-Sachs reverso (McLaughlin), que engata em adução, flexão e RI (SPRSH cap. 1).",
        ],
        figs: ["SPRSH Fig. 1.2", "SPRSH Fig. 1.3", "SPRSH Fig. 1.4"],
      },
      {
        t: "Estabilizadores da AC e ligamentos CC",
        itens: [
          "Ligamentos AC (capsulares, sobretudo superior e posterior): controle horizontal (AP) e da distração; agem como banda de tensão sobre o fulcro da própria articulação.",
          "Conoide (medial, tubérculo conoide) e trapezoide (lateral, linha trapezoide): controle vertical; o trapezoide também resiste à compressão AC (números no tema de osteologia) (ROCKMAT cap. 2).",
          "Na reconstrução, refazer só os CC deixa a instabilidade horizontal; associar reforço AC quando a lesão é instável no plano horizontal.",
          "Sistema AC (conoide, trapezoide e cápsula AC) impede translação superior excessiva da clavícula; luxações até tipo III de Rockwood podem precisar de cirurgia no atleta sintomático (SPRSH cap. 1).",
        ],
        figs: ["ROCKMAT Fig. 2-8", "SPRSH Fig. 1.7"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "LGUI como estabilizador principal",
        texto: "O capítulo de anatomia (O'Brien) trata o complexo do LGUI como principal estabilizador estático do ombro abduzido. No comentário do mesmo capítulo, Matsen ressalta que ligamentos só estabilizam quando tensos — na maior parte das posições funcionais a estabilidade vem da concavidade-compressão, e o manguito deve ser visto como 'compressor', não 'depressor' da cabeça. Ambas as visões são complementares: LGUI no fim do arco, manguito no meio.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Prevalência das variantes do lábio anterossuperior",
        texto: "ROCKMAT (série de Williams/Snyder): forame sublabral em 12% e complexo de Buford em 1,5%. EXAMSH (Rao): recesso, forame e Buford juntos em até 10% da população. A diferença reflete população e definição; o recado prático é o mesmo.",
        fontes: ["ROCKMAT", "EXAMSH"],
      },
      {
        tipo: "diverge",
        tema: "Ausência do LGUM",
        texto: "DePalma: ausente em 12 de 96 ombros; série do ROCKMAT: ~27%; SPRSH: 10% a 40% conforme o estudo. Não use a ausência do LGUM como sinal de lesão.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Não 'reparar' variantes normais",
        texto: "Todas as fontes alertam que fixar forame sublabral, Buford ou lábio meniscoide tira rotação externa e causa dor; diagnóstico artroscópico sistemático deve diferenciar variante de lesão.",
        fontes: ["ROCKMAT", "EXAMSH", "SPRSH"],
      },
    ],
    manejo: [
      "Teste a frouxidão no plano da escápula e na posição de repouso (~39° de abdução): gaveta anterior/posterior e sulco em RE e em RI (sulco que persiste em RE sugere intervalo rotador incompetente).",
      "Apreensão/recolocação em abdução + RE avalia a banda anterior do LGUI; carga posterior em adução + flexão + RI avalia a banda posterior.",
      "Hiperfrouxidão generalizada sem trauma: pense em cápsula redundante antes de lesão estrutural.",
      "Artro-RM: leia o lábio anterossuperior sabendo das variantes (forame, Buford) e procure HAGL na inserção umeral.",
      "TC 3D com face en face da glenoide quando houver luxações de repetição ou trauma de alta energia: quantifique perda óssea e classifique on/off-track.",
      "Artroscopia diagnóstica sistemática (glenoide, cabeça, lábio 360°, âncora do bíceps, polia, intervalo, LGUI, recesso axilar, inserção umeral) com documentação fotográfica.",
      "Na tenodese da CLB, lembre a zona 2 oculta: libere a bainha até a borda do peitoral maior ou faça a tenodese subpeitoral.",
    ],
    orientacoes: {
      pode: [
        "Faça: imbricação do intervalo rotador com o braço em rotação neutra.",
        "Faça: capsuloplastia com âncoras inferiores à linha das 3 horas para retensionar o LGUI; a cápsula posterior é fina — tracione com cuidado.",
        "Faça: preserve LGUS e LCU (polia) ao trabalhar no intervalo, salvo tenotomia/tenodese planejada da CLB.",
        "Faça: nas reconstruções AC, associe estabilização horizontal (AC) quando houver instabilidade AP.",
      ],
      naoPode: [
        "Evite: suturar forame sublabral ou complexo de Buford.",
        "Evite: imbricar o intervalo com o braço em rotação interna — perda definitiva de RE.",
        "Evite: liberar o manguito da cápsula de forma extensa (desvasculariza a cápsula).",
        "Evite: confundir a borda interna avascular do lábio com desinserção; teste com o probe a fixação periférica.",
      ],
      fisioterapia: [
        "Pós-estabilização: proteger a banda anterior do LGUI evitando abdução + RE máximas nas fases iniciais; progredir RE no plano da escápula.",
        "Ganho de estabilidade dinâmica: fortalecimento do manguito em amplitude média (concavidade-compressão) e reeducação escapular.",
        "Propriocepção: exercícios em cadeia fechada e de reposicionamento articular, sobretudo no atleta com instabilidade.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 1 (Developmental Anatomy… Glenohumeral Joint), pp. 14–33" },
      { f: "ROCKMAT", ref: "cap. 2 (Gross Anatomy of the Shoulder), pp. 39–40, 44–56" },
      { f: "ROCKMAT", ref: "cap. 15A (Shoulder Arthroscopy — General Principles), pp. 726–728" },
      { f: "ROCKMAT", ref: "cap. 15G (Biceps-Labral Complex Disease)" },
      { f: "SPRSH", ref: "cap. 1 (Clinical Anatomy and Biomechanics of the Sporting Shoulder)" },
      { f: "EXAMSH", ref: "cap. 5 (Disorders of the Long Head of the Biceps Tendon), pp. 110–111" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. MÚSCULOS DO OMBRO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "oc-anat-musculos-ombro",
    regiao: "ombro-cotovelo",
    aba: "anatomia",
    grupo: "Ombro",
    titulo: "Músculos do ombro: origem, inserção, ação, inervação e vascularização",
    resumo:
      "Quatro grupos: escapulotorácicos (posicionam a glenoide), glenoumerais (deltoide e manguito), multiarticulares (peitoral maior, grande dorsal, bíceps, tríceps) e músculos-referência. Arquitetura (penado × longitudinal), excursão e tensão relativa orientam as transferências tendíneas. Os pedículos neurovasculares entram longe da inserção — saber onde poupa nervos na dissecção.",
    tags: ["deltoide", "manguito rotador", "supraespinal", "infraespinal", "redondo menor", "subescapular", "redondo maior", "grande dorsal", "peitoral maior", "trapézio", "serrátil anterior", "romboides", "levantador da escápula", "bíceps", "tríceps", "transferência tendínea"],
    secoes: [
      {
        t: "Tabela-resumo",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Deltoide", "Terço lateral da clavícula (anterior), acrômio (médio), espinha da escápula (posterior)", "Tuberosidade deltoide — inserção longa em V (anterior ~70 mm, médio ~48 mm, posterior ~63 mm), a menos de 2 mm do peitoral maior", "Elevação em qualquer plano (anterior + médio no plano da escápula; posterior acima de 90°); 60% da força de abdução horizontal", "Axilar (C5–C6)", "Circunflexa umeral posterior (principal) + ramo deltoide da toracoacromial; veia cefálica drena o terço anterior"],
            ["Supraespinal", "Fossa supraespinal e fáscia", "Faceta superior do tubérculo maior (fibras ao menor com o LCU)", "Elevação (máxima eficiência ~30°), compressão e centragem da cabeça", "Supraescapular (C5, algum C6)", "Artéria supraescapular; dorsal da escápula na parte medial"],
            ["Infraespinal", "Fossa infraespinal, fáscia e espinha", "Faceta média do tubérculo maior", "Rotação externa (até 60% da força de RE); estabilizador posterior em RI, anterior em abdução + RE", "Supraescapular (C5–C6), via incisura espinoglenoidal", "Ramos da supraescapular; circunflexa da escápula dominante em 2/3 (Salmon)"],
            ["Redondo menor", "Terço médio da borda lateral da escápula e fáscia do infraespinal", "Faceta inferior do tubérculo maior (músculo até o osso)", "Rotação externa (até 45% da força de RE); estabilidade anterior", "Ramo posterior do axilar (C5–C6)", "Ramo da circunflexa umeral posterior (mais constante)"],
            ["Subescapular", "Fossa subescapular (multipenado)", "60% superiores: tendão no tubérculo menor; 40% inferiores: inserção carnosa abaixo dele, abraçando colo", "Rotação interna; estabilizador anterior passivo; depressor da cabeça (fibras inferiores)", "Subescapular superior (C5) — 50% superiores; inferior (C5–C6) — 20% inferiores; 30% intermediários variáveis", "Subescapular, circunflexa umeral anterior, 'subescapular superior' (Huelke); dorsal da escápula medialmente"],
            ["Redondo maior", "Face posterior do ângulo inferior / borda lateral", "Lábio medial do sulco, posterior ao grande dorsal (espiral de 180°)", "RI, adução e extensão — só contra resistência", "Subescapular inferior (C5–C6)", "Ramo da toracodorsal (às vezes direto da axilar)"],
            ["Grande dorsal", "Processos espinhosos T7–L5, sacro, crista ilíaca (± 3–4 últimas costelas e ângulo inferior)", "Assoalho e crista medial do sulco intertubercular (anterior ao redondo maior)", "RI (mais importante que o peitoral maior), adução, extensão; abaixa a escápula indiretamente", "Toracodorsal (C6–C7)", "Toracodorsal (+ perfurantes intercostais/lombares); hilo ~2 cm medial à borda, divide-se em ramos superomedial e inferolateral"],
            ["Peitoral maior", "Clavicular: metade a 2/3 mediais da clavícula. Esternocostal: manúbrio, esterno, costelas 2–4; porção inferior: esterno distal, costelas 5–6 e aponeurose do oblíquo externo", "Lábio lateral do sulco; fibras inferiores giram 180° e inserem-se mais alto", "Adução e RI; clavicular flexiona e aduz horizontalmente; esternocostal estende da flexão até neutro e abaixa a escápula", "Peitoral lateral (C5–C7) → clavicular; peitoral medial (C8–T1) → esternocostal", "Ramo deltoide da toracoacromial (clavicular); ramo peitoral (esternocostal); torácica interna, intercostais"],
            ["Peitoral menor", "Costelas 2–5", "Base medial do coracoide (fascículos aberrantes em 15%)", "Protração; depressão e rotação inferior da escápula", "Peitoral medial (C8–T1)", "Ramo peitoral da toracoacromial (inconstante), torácica lateral"],
            ["Trapézio", "Occipital, ligamento nucal, espinhosos C7–T12 (limite inferior T8 a L2)", "Terço distal da clavícula (superiores), acrômio e espinha; base da espinha (inferiores)", "Retração; fibras superiores elevam o ângulo lateral e participam de toda rotação superior", "Acessório (NC XI); sensitivo C2–C4", "Transversa do pescoço (base das transferências); dorsal da escápula dominante em 75% (Salmon)"],
            ["Romboides", "Menor: lig. nucal C7–T1; maior: T2–T5", "Borda medial: menor na base da espinha; maior dali ao ângulo inferior", "Retração e elevação da escápula", "Dorsal da escápula (C5)", "Dorsal da escápula, pela face profunda"],
            ["Levantador da escápula", "Tubérculos posteriores dos transversos C1–C3 (C4)", "Ângulo superior", "Eleva o ângulo superior; com o serrátil, rotação superior", "Ramos profundos C3–C4 ± dorsal da escápula", "Dorsal da escápula / transversa do pescoço"],
            ["Serrátil anterior", "Costelas 1–9 em três divisões (1–2; 2–4; 5–9)", "Ângulo superior; borda medial; ângulo inferior (divisão inferior = maior alavanca)", "Protração e rotação superior; mais ativo em flexão; impede a escápula alada", "Torácico longo (C5–C7)", "Torácica lateral; toracodorsal (até 50%); dorsal da escápula nas digitações superiores"],
            ["Bíceps braquial", "Longa: tubérculo supraglenoidal e lábio superior; curta: ponta do coracoide (com coracobraquial)", "Tuberosidade do rádio + lacerto fibroso na fáscia flexora", "Flexão e supinação do cotovelo; no ombro, estabilizador secundário", "Musculocutâneo (C5–C6)", "Artéria bicipital única da braquial (35%), múltiplos pequenos ramos (40%) ou misto"],
            ["Coracobraquial", "Coracoide, medial à cabeça curta", "Face anteromedial do terço médio do úmero", "Flexão e adução", "Musculocutâneo (C5–C6) + ramo direto do fascículo lateral", "Artéria única, geralmente da axilar"],
            ["Tríceps — cabeça longa", "Tubérculo infraglenoidal; fibras irradiam ao lábio (~2 cm) e reforçam a cápsula inferior", "Olécrano (com as outras cabeças)", "Extensão do cotovelo; adução do ombro contra resistência", "Radial (C6–C8)", "Profunda do braço, colateral ulnar superior; perto da origem, braquial e circunflexa posterior"],
          ],
        },
        figs: ["ROCKMAT Fig. 2-10", "ROCKMAT Fig. 2-11", "ROCKMAT Fig. 2-19", "ROCKMAT Fig. 2-21", "ROCKMAT Fig. 2-23", "ROCKMAT Fig. 2-26", "ROCKMAT Fig. 2-31", "ROCKMAT Fig. 2-32", "ROCKMAT Fig. 2-33", "ROCKMAT Fig. 2-35", "ROCKMAT Fig. 2-36"],
      },
      {
        t: "Arquitetura muscular e transferências (Herzberg)",
        tabela: {
          cab: ["Unidade", "Arranjo", "Excursão potencial (cm)", "Tensão relativa (%)"],
          linhas: [
            ["Supraespinal", "Penado", "6,7", "5,2"],
            ["Infraespinal", "Penado", "8,6", "9,7"],
            ["Redondo menor", "Longitudinal", "14,9", "4,3"],
            ["Subescapular", "Multipenado", "7,3", "14,5"],
            ["Redondo maior", "Longitudinal", "8,8", "2,6"],
            ["Deltoide médio (parte posterior)", "Multipenado", "9,0", "10,8"],
            ["Grande dorsal", "Longitudinal", "33,9", "5,9"],
            ["Peitoral maior esternal", "Longitudinal", "18,8", "5,4"],
            ["Trapézio inferior", "Longitudinal", "14,8", "2,7"],
            ["Serrátil anterior (parte inferior)", "Longitudinal", "17,6", "5,6"],
          ],
        },
        itens: [
          "Excursão = comprimento de fibra em repouso (sarcômeros em série); tensão relativa = área de secção fisiológica em percentual do grupo (ROCKMAT cap. 2, Tabelas 2-1 a 2-3).",
          "Grande dorsal e redondo maior têm conexões fasciais e podem ser transferidos juntos para dar rotação externa (ROCKMAT cap. 2).",
          "Paralisia do trapézio: transferência tripla de levantador da escápula e romboides (Eden-Lange) (ROCKMAT caps. 2 e 18).",
        ],
      },
      {
        t: "Deltoide — detalhes cirúrgicos",
        itens: [
          "Origem pobre em colágeno ao longo de toda a extensão — reinserção após desinserção é frágil; o terço médio, multipenado e rico em colágeno, é o mais sujeito a contratura (ROCKMAT cap. 2).",
          "Fáscia profunda densa; nervo axilar e vasos circunflexos posteriores correm do lado muscular dessa fáscia (ROCKMAT cap. 2).",
          "Menor braço de alavanca para elevação nos primeiros 30°, compensado pela proeminência do tubérculo maior; pode até deprimir a cabeça no início da elevação (Gagey) (ROCKMAT cap. 2).",
          "Paralisia do axilar: perda de cerca de 50% da força de elevação, às vezes com amplitude preservada (ROCKMAT cap. 2).",
          "Síndrome compartimental do deltoide: o terço médio, multipenado, funciona como vários compartimentos — exige múltiplas epimisiotomias (ROCKMAT cap. 2).",
        ],
      },
      {
        t: "Manguito — detalhes cirúrgicos",
        itens: [
          "Tendões trocam fascículos na profundidade e fundem-se à cápsula; a maior complexidade está no sulco bicipital e no intervalo (ROCKMAT cap. 2).",
          "Infraespinal tem rafe mediana coberta por faixa de gordura, facilmente confundida com o intervalo infraespinal–redondo menor (ROCKMAT cap. 2).",
          "Subescapular: os vasos circunflexos anteriores ('três irmãs') marcam o limite entre os 60% superiores tendíneos e os 40% inferiores carnosos (ROCKMAT cap. 2).",
          "Seis artérias irrigam o manguito: supraescapular, circunflexa anterior e posterior (100%), toracoacromial (76%), supraumeral (59%) e subescapular (38%) (ROCKMAT cap. 1).",
          "Zona hipovascular ('crítica') no supraespinal logo proximal à inserção em cerca de 2/3 dos ombros; também no infraespinal (37%) e no subescapular (7%); o enchimento vascular piora em adução (Rathbun e Macnab) (ROCKMAT cap. 1).",
          "Calcificação assintomática no supraespinal em até 2,5%; rupturas em 50% dos cadáveres acima de 77 anos (Grant e Smith) (ROCKMAT cap. 2).",
          "Supraespinal, infraespinal, subescapular e bíceps juntos contribuem com torque de elevação semelhante ao do deltoide (bloqueio seletivo do axilar) (ROCKMAT cap. 2).",
        ],
        figs: ["ROCKMAT Fig. 1-64", "ROCKMAT Fig. 1-65", "ROCKMAT Fig. 1-66", "ROCKMAT Fig. 1-67", "ROCKMAT Fig. 2-29"],
      },
      {
        t: "Escapulotorácicos e multiarticulares — detalhes",
        itens: [
          "Trapézio: o nervo acessório corre paralelo e medial à borda vertebral, sempre na metade medial do músculo (ROCKMAT cap. 2). Paralisia: escápula protraída e rodada para baixo; abdução coronal limitada a ~90°, flexão bem maior.",
          "Serrátil: o músculo do ombro que trabalha em maior percentual da sua capacidade em atividades sem carga; paralisia = escápula alada na flexão com perda de força (ROCKMAT cap. 2).",
          "Romboides: planos avasculares entre eles e o trapézio e na face profunda (só o feixe para os romboides) — bons planos de dissecção (ROCKMAT cap. 2).",
          "Peitoral maior: nervos peitorais entram bem medialmente; ficam seguros se a dissecção permanecer lateral ao peitoral menor e a menos de 8,5 cm da inserção umeral (Klepps) (ROCKMAT cap. 2).",
          "Perda do peitoral maior é bem tolerada no dia a dia; da porção esternocostal afeta sobretudo RI e depressão escapular — relevante no atleta (ROCKMAT cap. 2).",
          "CLB: perda reduz cerca de 20% da força de supinação e 8% da flexão do cotovelo (ROCKMAT cap. 2).",
          "Cabeça longa do tríceps: borda medial do espaço quadrangular e lateral do triangular — referência na via posterior.",
        ],
        figs: ["ROCKMAT Fig. 2-20", "ROCKMAT Fig. 2-22", "ROCKMAT Fig. 2-24"],
      },
      {
        t: "Exame funcional de cada músculo",
        itens: [
          "Sinais de 'lag' (Hertel): o examinador posiciona o músculo testado encurtado e o antagonista alongado; se o paciente não mantém, a posição se perde — RE lag (infraespinal), RI lag (subescapular), sinal do deltoide, Hornblower (redondo menor) (EXAMSH cap. 3).",
          "Supraespinal: Jobe 'empty can' (abdução de 90° no plano da escápula, polegar para baixo) ou 'full can' (polegar para cima). Kelly não achou diferença de EMG entre as posições; os autores preferem testar em rotação neutra para recrutar menos acessórios (EXAMSH cap. 3).",
          "Infraespinal/subescapular: RE e RI resistidas com braço ao lado e cotovelo a 90°; subescapular também por lift-off, belly-press e bear-hug (EXAMSH caps. 3 e 4).",
          "Redondo menor: muscular até o osso, inervado pelo axilar no espaço quadrangular; atrofia gordurosa isolada sugere compressão no espaço (EXAMSH cap. 3).",
          "Grande dorsal: em decúbito ventral, extensão + RI resistidas. Serrátil: flexão contra a parede ('wall push-up') — escápula alada. Trapézio superior: encolher os ombros contra resistência (EXAMSH cap. 3).",
          "Simulação de paralisia: o grande dorsal contrai ao tossir e não pode ser inibido voluntariamente (ROCKMAT cap. 18).",
        ],
        figs: ["EXAMSH Fig. 3.2", "EXAMSH Fig. 3.14", "EXAMSH Fig. 3.15", "EXAMSH Fig. 3.20", "EXAMSH Fig. 3.22"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Melhor posição para testar o supraespinal",
        texto: "Jobe propôs a 'empty can' com base em EMG; Blackburn mostrou ativação máxima em decúbito ventral, abdução de ~100° e RE máxima; Kelly não achou diferença entre empty can, full can e neutro. Na prática, full can ou neutro doem menos e recrutam menos acessórios.",
        fontes: ["EXAMSH"],
      },
      {
        tipo: "concorda",
        tema: "Grande dorsal como rotador interno",
        texto: "Scheving e Pauly: o grande dorsal é rotador interno mais importante que o peitoral maior em vários planos — citado nas duas fontes; relevante ao planejar transferências e ao interpretar fraqueza de RI.",
        fontes: ["ROCKMAT", "EXAMSH"],
      },
    ],
    manejo: [
      "Inspeção posterior: atrofia supra/infraespinal (espinha da escápula saliente), escápula alada (serrátil: borda medial afasta-se na flexão; trapézio: escápula baixa e lateralizada na abdução).",
      "Teste força de deltoide nas três porções e sensibilidade da face lateral (sem confiar nela para excluir lesão do axilar).",
      "Manguito: força em RE/RI com braço ao lado, sinais de lag e testes do subescapular (belly-press, bear-hug, lift-off).",
      "Exame neurológico de C5–T1 e coluna cervical (Spurling) — radiculopatia C5–C6 imita lesão do manguito.",
      "RM: avalie atrofia e infiltração gordurosa músculo a músculo (Goutallier) e o padrão de denervação (deltoide + redondo menor → axilar; supra + infra → supraescapular na incisura; só infra → espinoglenoidal).",
      "ENMG quando o padrão é de nervo, não de tendão.",
      "Planeje transferências pela excursão e tensão do doador (tabela de Herzberg) e pela anatomia do pedículo.",
    ],
    orientacoes: {
      pode: [
        "Faça: na via deltopeitoral, mantenha a dissecção lateral ao peitoral menor e a menos de 8,5 cm da inserção do peitoral maior.",
        "Faça: use os vasos circunflexos anteriores como marco entre a parte tendínea e a carnosa do subescapular (tenotomia, peel ou osteotomia do tubérculo menor).",
        "Faça: reinsira o deltoide com sutura transóssea — a origem tem pouco colágeno.",
        "Faça: na sutura do manguito, passe os pontos incluindo as fibras profundas oblíquas, que seguram melhor.",
      ],
      naoPode: [
        "Evite: confundir a rafe gordurosa do infraespinal com o intervalo infraespinal–redondo menor.",
        "Evite: dissecar medialmente entre peitoral maior e menor sem necessidade — nervos peitorais.",
        "Evite: desinserir o deltoide do acrômio sem plano de reparo robusto.",
        "Evite: incisões na metade medial do trapézio sem identificar o nervo acessório.",
      ],
      fisioterapia: [
        "Pós-reparo do manguito: proteger a inserção (sem RE forçada após reparo do subescapular; sem elevação ativa precoce após reparo do supraespinal), conforme o protocolo do cirurgião.",
        "Fortalecer serrátil e trapézio inferior para base escapular estável antes de carga do manguito.",
        "Após transferência tendínea: reeducação motora do músculo transferido para a nova função.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 1 (microvascularização do manguito), pp. 26–27" },
      { f: "ROCKMAT", ref: "cap. 2 (Gross Anatomy of the Shoulder — Muscles), pp. 47–63" },
      { f: "ROCKMAT", ref: "cap. 18 (Nerve Problems Related to the Shoulder), p. 1094" },
      { f: "EXAMSH", ref: "cap. 3 (Strength Testing), pp. 39–67" },
      { f: "SPRSH", ref: "cap. 1 (Rotator Cuff Muscles; Scapulothoracic Muscles)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. OSTEOLOGIA E ESTABILIZADORES DO COTOVELO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "oc-anat-cotovelo-osteo-lig",
    regiao: "ombro-cotovelo",
    aba: "anatomia",
    grupo: "Cotovelo",
    titulo: "Osteologia e estabilizadores do cotovelo",
    resumo:
      "Articulação trocogínglima com três articulações (umeroulnar, umerorradial e radioulnar proximal) numa só cápsula. A ulna em 'C' encaixada na tróclea antevertida dá estabilidade óssea; feixe anterior do LCU, LCUL e a articulação umeroulnar são os estabilizadores primários. Cargas no cotovelo chegam a múltiplos do peso na mão — princípio para fixação e artroplastia.",
    tags: ["úmero distal", "colunas", "tróclea", "capítulo", "olécrano", "coronoide", "tubérculo sublime", "cabeça do rádio", "zona segura", "ângulo de carregamento", "LCU", "feixe anterior", "LCUL", "ligamento anular", "membrana interóssea", "radioulnar proximal"],
    secoes: [
      {
        t: "Visão geral e amplitude",
        itens: [
          "Dois movimentos em eixos diferentes: flexoextensão (ulna sobre úmero) e pronossupinação (rádio em torno da ulna). Amplitude fisiológica: 145° de flexão, −10° de hiperextensão, 75° de pronação e 85° de supinação (ELBOW18 cap. 3).",
          "Arco funcional: flexoextensão de 30° a 130° e pronossupinação de 50°–0°–50° (ELBOW18 cap. 12).",
          "Os eixos de flexoextensão e pronossupinação não se cruzam num ponto e são apenas aproximadamente ortogonais (ELBOW18 cap. 3).",
        ],
      },
      {
        t: "Úmero distal",
        itens: [
          "Duas colunas (medial e lateral) unidas pela tróclea como 'tirante' de um triângulo; entre elas, fossas do olécrano (posterior) e coronoide e radial (anteriores). A coluna lateral termina no capítulo (anterior); a medial, no epicôndilo medial, sem cartilagem.",
          "Superfície articular rodada 30° para anterior em relação ao eixo do úmero (perfil), 5° a 7° de rotação interna em relação à linha epicondilar (axial) e 6° a 8° de valgo (frontal) (ELBOW18 cap. 3).",
          "Eixo de flexão: passa pelo centro do capítulo e pela face anteroinferior do epicôndilo medial; o centro de rotação não é fixo — desloca-se cerca de 2,5 mm mediolateral e 0,8 mm anteroposterior (ELBOW18 cap. 3). Referência para fixador articulado, túneis ligamentares e artroplastia.",
          "Placas: perpendicular (lateral posterior + medial na crista) ou paralela (nas duas cristas supracondilares) — ambas buscam fixar as duas colunas (ELBOW18 cap. 14).",
          "Consolidação típica após supracondiliana: varo, extensão e rotação interna; osteotomia considerada só com varo sintomático acima de 15° (AAOSCOT16 cap. 28).",
        ],
        figs: ["ELBOW18 Fig. 3.1"],
      },
      {
        t: "Ulna proximal: olécrano e coronoide",
        itens: [
          "Incisura troclear (sigmoide maior) em 'C', aberta 30° para posterior no perfil (casando com os 30° de anteversão da tróclea) e com 4° de valgo em relação à diáfise (ELBOW18 cap. 3).",
          "'Bare area' sem cartilagem na transição olécrano-coronoide: local da osteotomia em chevron do olécrano (ELBOW18 cap. 2).",
          "Olécrano: alavanca do tríceps, cujo braço de momento é de só ~2 cm — preservar estoque ósseo e fixar com segurança (ELBOW18 cap. 3). Ressecar 3 mm de osso anormal da ponta do olécrano melhora a extensão em cerca de 15° (ELBOW18 cap. 30).",
          "Coronoide: ponta, faceta anteromedial e base. Bloqueia a translação posterior da ulna; a cápsula anterior insere-se logo à frente da ponta. Fraturas em 2% a 15% das luxações (ELBOW18 cap. 12).",
          "Tubérculo sublime: na faceta anteromedial do coronoide, inserção do feixe anterior do LCU. Fratura da faceta anteromedial + lesão do LCL = instabilidade rotatória posteromedial em varo (ELBOW18 cap. 12).",
          "Crista do supinador (tubérculo): inserção do LCUL na face lateral da ulna.",
        ],
        figs: ["ELBOW18 Fig. 2.7", "ELBOW18 Fig. 2.14", "ELBOW18 Fig. 12.1"],
      },
      {
        t: "Cabeça do rádio e articulação radioulnar proximal",
        itens: [
          "Disco de ~3,5 mm de espessura, ovoide (diâmetro AP maior que o coronal); fóvea côncava articula com o capítulo e um arco de 250° da circunferência com a incisura radial da ulna (ELBOW18 cap. 13).",
          "Colo com angulação de cerca de 15° em direção oposta à tuberosidade (ELBOW18 cap. 3).",
          "Zona segura: parte da circunferência que não articula com a incisura radial (Smith e Hotchkiss). No intraoperatório, arco de cerca de 110° centrado no equador da cabeça, voltado lateralmente com o antebraço em rotação neutra (O'Driscoll) — onde vão placa e cabeças de parafuso (ELBOW18 cap. 13).",
          "A borda elíptica da cabeça fica posterior ao capítulo em supinação (resiste à luxação anterior pelo bíceps) e anterior em pronação (barreira à luxação posterior na queda). Prótese é circular e perde esse efeito — o ligamento anular precisa ser reparado com tensão (ELBOW18 cap. 3).",
          "Ligamento anular: permite rotação e impede migração proximal do rádio; ligamento quadrado limita a translação do rádio na pronossupinação (ELBOW18 caps. 13 e 22).",
          "O rádio transmite mais de 60% da carga do antebraço, sobretudo em extensão e pronação (ELBOW18 cap. 13).",
        ],
        figs: ["ELBOW18 Fig. 3.4", "ELBOW18 Fig. 3.5", "ELBOW18 Fig. 13.1", "ELBOW18 Fig. 13.2"],
      },
      {
        t: "Membrana interóssea (antebraço como unidade)",
        itens: [
          "Cinco componentes: corda oblíqua proximal (Weitbrecht), corda acessória dorsal oblíqua, banda central, banda acessória e feixe oblíquo distal (presente em 40%). Os dois proximais impedem a luxação anterior da cabeça do rádio (ELBOW18 cap. 22).",
          "Banda central: a parte mais importante — cerca de 17 mm de largura por 10,6 cm de comprimento, 84% colágeno, mais resistente que o resto da membrana; isométrica porque a inserção ulnar fica quase no eixo de rotação (ELBOW18 cap. 22).",
          "Lesão de membrana + ligamentos da RUD permite migração proximal do rádio (Essex-Lopresti); cada milímetro de encurtamento radial aumenta cerca de 10% a carga ulnar distal (Shepard) (ELBOW18 cap. 13).",
        ],
        figs: ["ELBOW18 Fig. 22.2", "ELBOW18 Fig. 22.3"],
      },
      {
        t: "Ângulo de carregamento",
        itens: [
          "Ângulo entre os eixos do úmero e da ulna em extensão completa: média de 10° a 15° (ELBOW18 cap. 3); 11° a 14° em homens e 13° a 16° em mulheres (ELBOW18 caps. 4 e 21).",
          "Diminui de forma linear com a flexão (o olécrano corre na tróclea como parafuso: valgo em extensão, varo em flexão) — mantém a mão longe do corpo para carregar e a aproxima da face para comer (ELBOW18 cap. 3).",
          "Medir clinicamente (ombro em RE, antebraço supinado, cotovelo estendido), não na radiografia; contratura em flexão impede a medida (ELBOW18 cap. 4).",
          "No arremessador pode chegar a 15° por adaptação e frouxidão do LCU (ELBOW18 cap. 34).",
          "Redução viciosa que altera o ângulo muda a distribuição de forças; desenhos de prótese que o ignoraram soltaram precocemente (ELBOW18 cap. 3).",
        ],
        figs: ["ELBOW18 Fig. 3.2", "ELBOW18 Fig. 21.1"],
      },
      {
        t: "Complexo ligamentar medial",
        itens: [
          "Três feixes: anterior, posterior e transverso (ELBOW18 caps. 2 e 34).",
          "Feixe anterior: da face anteroinferior do epicôndilo medial ao tubérculo sublime; principal restritor ao valgo. Tem banda anterior (restritor primário até 90° de flexão) e banda posterior (mais importante acima de 90°) (ELBOW18 cap. 34).",
          "A 90° de flexão o LCU responde por 55% da resistência ao estresse em valgo (Morrey e An; ELBOW18 cap. 34).",
          "Feixe posterior: em leque, do epicôndilo à margem medial da incisura troclear; restritor secundário acima de 90°; forma, com a cápsula, o assoalho do túnel cubital — liberado na artrólise para recuperar flexão (ELBOW18 caps. 2, 30 e 34).",
          "Feixe transverso: expansão distal sem papel na estabilidade (ELBOW18 cap. 2).",
          "O feixe anterior não é visível pela artroscopia; a abertura umeroulnar em valgo com antebraço pronado a 90° é menor que 1 mm na maioria dos cotovelos normais (ELBOW18 cap. 34).",
        ],
        figs: ["ELBOW18 Fig. 2.7"],
      },
      {
        t: "Complexo ligamentar lateral",
        itens: [
          "Origem no epicôndilo lateral, no ponto isométrico. Componentes: LCUL, ligamento colateral radial, colateral lateral acessório e ligamento anular (ELBOW18 cap. 2).",
          "LCUL: espessamento capsular do epicôndilo à crista do supinador; estabilizador lateral primário — sua insuficiência causa instabilidade rotatória posterolateral (IRPL).",
          "Colateral radial: funde-se ao anular, resiste ao varo e estabiliza o anular (ELBOW18 cap. 2).",
          "Alça dinâmica: a cabeça profunda do braquial (anterior, paralela ao LCUL) e o ancôneo (posterior, paralelo) protegem o LCUL contra a supinação forçada da ulna (Leonello) (ELBOW18 cap. 2).",
          "Na via de Kocher, o LCUL está logo sob o ECU — dissecção excessiva o lesa; na de Kaplan, o colateral radial fica à frente do cirurgião (ELBOW18 cap. 2).",
        ],
        figs: ["ELBOW18 Fig. 2.6", "ELBOW18 Fig. 2.12"],
      },
      {
        t: "Estabilizadores primários, secundários e dinâmicos",
        tabela: {
          cab: ["Nível", "Estruturas", "Observação prática"],
          linhas: [
            ["Primários", "Articulação umeroulnar (coronoide + olécrano), feixe anterior do LCU, LCUL", "Restaurar a umeroulnar é o 1.º passo em qualquer instabilidade complexa"],
            ["Secundários", "Cabeça do rádio, cápsula anterior e posterior, origens comuns flexora e extensora", "Cabeça do rádio é restritora secundária ao valgo (com o feixe anterior); ressecção na instabilidade complexa raramente indicada"],
            ["Dinâmicos", "Bíceps, braquial, ancôneo, tríceps", "Compressão articular pela musculatura; reabilitação precoce ativa protege a redução"],
          ],
        },
        itens: [
          "Classificação de O'Driscoll, retomada pelas fontes (ELBOW18 caps. 2, 3 e 12).",
          "Forças: o bíceps precisa de cerca de 7 vezes a carga na mão; as forças no cotovelo podem passar de 15 vezes a carga, máximas em extensão; extensão ativa da flexão exige até 20 vezes (braço de momento do tríceps ~2 cm) (ELBOW18 cap. 3).",
          "Em adução contra resistência (fechar uma porta) o LCU recebe tração de ~6 vezes a carga e a cabeça do rádio compressão de ~8 vezes. Sem cabeça do rádio, a faceta lateral do coronoide recebe carga maior com braço de alavanca pior (ELBOW18 cap. 3).",
          "Queda com cotovelo estendido: ~60% da carga passa pela radiocapitelar e ~40% pela umeroulnar (ELBOW18 cap. 3). Prótese de cabeça grossa demais descarrega o coronoide e lesa o capítulo.",
        ],
        figs: ["ELBOW18 Fig. 3.3", "ELBOW18 Fig. 3.6", "ELBOW18 Fig. 3.7", "ELBOW18 Fig. 3.8"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Estabilizadores primários do cotovelo",
        texto: "Os capítulos de anatomia, biomecânica e instabilidade complexa do ELBOW18 e o AAOSCOT16 concordam: umeroulnar, feixe anterior do LCU e LCUL são primários; cabeça do rádio, cápsula e origens musculares, secundários. O cap. 2 do ELBOW18 lista só os ligamentos como primários, mas reconhece o coronoide como restritor ósseo principal.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "concorda",
        tema: "Valores do ângulo de carregamento",
        texto: "Diferentes capítulos trazem faixas próximas (10°–15°; 11°–14° em homens e 13°–16° em mulheres; ~11° e ~13° no arremessador basal). O ponto comum: medir clinicamente e comparar com o lado oposto.",
        fontes: ["ELBOW18"],
      },
    ],
    manejo: [
      "Meça o ângulo de carregamento clinicamente e compare com o outro lado; documente contratura em flexão.",
      "Palpe o 'triângulo' epicôndilo lateral – cabeça do rádio – ponta do olécrano (derrame, local de punção) e gire o antebraço sentindo a cabeça do rádio.",
      "Teste o LCU: estresse em valgo a 20°–30° de flexão, milking e moving valgus (banda posterior do feixe anterior).",
      "Teste o lado lateral: pivot-shift lateral, gaveta rotatória posterolateral, levantar-se da cadeira com antebraço supinado, flexão de braço na parede.",
      "Radiografia AP e perfil verdadeiro (congruência umeroulnar, sinal do 'drop'); TC 3D se houver fratura de coronoide ou da cabeça do rádio (classifique a faceta anteromedial).",
      "Punho dolorido com fratura da cabeça do rádio: examine a RUD e a membrana (Essex-Lopresti) antes de ressecar a cabeça.",
      "Aspiração/infiltração: centro do triângulo lateral ('soft spot'), cotovelo a 90°.",
    ],
    orientacoes: {
      pode: [
        "Faça: placa e parafusos da cabeça do rádio dentro do arco de ~110° lateral com antebraço em neutro.",
        "Faça: na prótese da cabeça, repare o anular e o complexo lateral; confira altura (não deixar a prótese alta).",
        "Faça: na reconstrução do LCU, túneis ulnares anterior e posterior ao tubérculo sublime com ponte óssea de ~2 cm e túnel umeral na metade anterior do epicôndilo medial (ELBOW18 cap. 34).",
        "Faça: reinserir o LCUL no ponto isométrico do epicôndilo lateral.",
        "Faça: na fratura do coronoide, fixe a faceta anteromedial (tubérculo sublime), mesmo pequena, quando associada a lesão lateral.",
      ],
      naoPode: [
        "Evite: ressecar a cabeça do rádio em instabilidade complexa ou com lesão do LCU/membrana.",
        "Evite: dissecar posteriormente ao equador da cabeça do rádio na via de Kocher (LCUL).",
        "Evite: osteossíntese que altere o ângulo de carregamento ou a anteversão da tróclea.",
        "Evite: imobilização prolongada — o cotovelo é 'implacável' com rigidez.",
      ],
      fisioterapia: [
        "Mobilização ativa precoce dentro do arco estável; após lesão lateral, exercícios em pronação; após lesão medial, em supinação.",
        "Lesão ligamentar recente: evitar fim de arco e flexão acima de 90° no primeiro mês se o reparo for medial; isométricos nos primeiros dias (ELBOW18 cap. 11).",
        "Fortalecer os estabilizadores dinâmicos (flexo-pronadores no medial, ancôneo/braquial no lateral) antes de retornar ao esporte.",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 2 (Anatomy and Specimens), pp. 22–24" },
      { f: "ELBOW18", ref: "cap. 3 (Functional Anatomy and Biomechanic Models), pp. 29–34" },
      { f: "ELBOW18", ref: "cap. 4 (Clinical Examination and Scores)" },
      { f: "ELBOW18", ref: "cap. 11 (First Episode of Dislocation), cap. 12 (Complex Elbow Instability), cap. 13 (Radial Head Fracture), cap. 14 (Distal Humerus Fractures)" },
      { f: "ELBOW18", ref: "cap. 21 (Sequels in Children), cap. 22 (Essex-Lopresti), cap. 30 (Elbow Stiffness), cap. 34 (The Throwing Elbow)" },
      { f: "AAOSCOT16", ref: "cap. 28 (Malunion of the Distal Humerus)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. MÚSCULOS DO COTOVELO E ANTEBRAÇO PROXIMAL
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "oc-anat-musculos-cotovelo",
    regiao: "ombro-cotovelo",
    aba: "anatomia",
    grupo: "Cotovelo",
    titulo: "Músculos do cotovelo e antebraço proximal",
    resumo:
      "Flexores anteriores (bíceps, braquial, braquiorradial), extensores posteriores (tríceps, ancôneo), rotadores (pronador redondo, supinador, bíceps) e as massas flexo-pronadora (epicôndilo medial) e extensora (epicôndilo lateral). Além de mover, as massas musculares são estabilizadores secundários e dinâmicos e definem os intervalos das vias de acesso.",
    tags: ["bíceps distal", "lacerto fibroso", "braquial", "braquiorradial", "tríceps", "ancôneo", "pronador redondo", "supinador", "arcada de Frohse", "massa flexo-pronadora", "FCU", "ECRB", "ECU", "epicôndilo"],
    secoes: [
      {
        t: "Tabela-resumo",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Bíceps braquial", "Longa: tubérculo supraglenoidal/lábio; curta: ponta do coracoide", "Tuberosidade do rádio (cabeça curta mais distal; pegada na face ulnar da tuberosidade) + lacerto fibroso na fáscia flexora até a ulna", "Supinador potente (cotovelo fletido) e flexor do cotovelo", "Musculocutâneo (C5–C6)", "Ramos da artéria braquial"],
            ["Braquial", "Metade distal da face anterior do úmero", "Processo coronoide e tuberosidade da ulna; cápsula anterior", "Flexor puro do cotovelo (qualquer rotação); cabeça profunda ajuda a proteger o LCUL", "Musculocutâneo (C5–C6); parte lateral com contribuição do radial", "Braquial e recorrente radial"],
            ["Braquiorradial", "Crista supracondilar lateral (2/3 proximais)", "Estiloide do rádio", "Flexor do cotovelo em semipronação", "Radial (C5–C6)", "Recorrente radial"],
            ["Tríceps braquial", "Longa: tubérculo infraglenoidal; lateral: úmero posterior acima do sulco radial; medial: úmero posterior abaixo do sulco", "Olécrano (tendão com componentes superficial e profundo) e fáscia do antebraço", "Extensão do cotovelo — sobretudo a cabeça medial; longa aduz o ombro", "Radial (C6–C8)", "Profunda do braço, colaterais ulnares superior e média"],
            ["Ancôneo", "Face posterior do epicôndilo lateral", "Face lateral do olécrano e ulna proximal", "Extensor fraco e estabilizador lateral dinâmico (paralelo ao LCUL)", "Ramo do radial (C7–C8) que desce pela cabeça medial do tríceps", "Recorrente interóssea e colateral média"],
            ["Pronador redondo", "Cabeça umeral: epicôndilo medial/origem comum; cabeça ulnar: coronoide", "Face lateral do terço médio do rádio", "Pronação; flexão fraca", "Mediano (C6–C7) — passa entre as duas cabeças", "Recorrente ulnar anterior, ramos da braquial"],
            ["Supinador", "Epicôndilo lateral, LCL/anular, crista do supinador da ulna", "Envolve o terço proximal do rádio (faces anterior e lateral)", "Supinação (sobretudo com cotovelo estendido)", "Interósseo posterior (C6–C7), que passa entre as duas camadas", "Recorrente interóssea e recorrente radial"],
            ["Massa flexo-pronadora (PR, FRC, PL, FSD, FUC)", "Epicôndilo medial (origem comum); FSD também do coronoide/rádio; FUC com cabeças umeral e ulnar (olécrano)", "Punho, mão e dedos", "Flexão de punho e dedos, pronação; estabilizador dinâmico ao valgo", "Mediano (C6–C8) para PR, FRC, PL, FSD; ulnar (C7–T1) para FUC", "Recorrentes ulnares anterior e posterior"],
            ["Extensores do epicôndilo lateral (ERCC, ECD, EDM, EUC) + ERLC", "ERLC: crista supracondilar lateral; demais: tendão comum do epicôndilo lateral (ERCC na parte profunda e anterior)", "Metacarpos e dedos", "Extensão de punho e dedos; estabilizador secundário lateral", "Radial (ERLC, ERCC — C6–C7) e interósseo posterior (ECD, EDM, EUC — C7–C8)", "Recorrente radial e recorrente interóssea"],
          ],
        },
        figs: ["ELBOW18 Fig. 2.1", "ELBOW18 Fig. 2.3", "ELBOW18 Fig. 2.11"],
      },
      {
        t: "Bíceps distal e lacerto fibroso",
        itens: [
          "Duas cabeças continuam distintas até a inserção: a curta fica medial e insere-se mais distalmente na tuberosidade; o lacerto nasce sobretudo da cabeça longa, envolve os flexores e prende-se à ulna (AAOSCOT16 caps. 9 e 10).",
          "Lacerto íntegro mantém o tendão rompido perto da prega (incisão pequena); se rompido, o tendão retrai (AAOSCOT16 cap. 9).",
          "Pegada nativa na face mais ulnar da tuberosidade: pela via anterior única não se supina o bastante para perfurar com segurança na pegada; via dupla restaura a pegada, mas associa-se a sinostose radioulnar (AAOSCOT16 cap. 10).",
          "Via posterior (dupla incisão): com antebraço pronado, a tuberosidade alinha-se com a incisão e o NIP afasta-se cerca de 2 cm do campo (AAOSCOT16 cap. 9).",
          "Complicações nervosas do reparo: nervo cutâneo lateral do antebraço, radial superficial e NIP (paralisia do NIP ~3%, ligada à hipersupinação e a afastadores sobre o colo do rádio) (AAOSCOT16 cap. 9).",
        ],
        figs: ["AAOSCOT16 cap. 9 Fig. 4", "AAOSCOT16 cap. 9 Fig. 8"],
      },
      {
        t: "Braquial, tríceps e ancôneo",
        itens: [
          "Braquial: duas cabeças (Leonello); a profunda, de orientação radial, corre à frente e paralela ao LCUL; com o ancôneo atrás, forma uma alça muscular que protege o LCUL (ELBOW18 cap. 2).",
          "Na via over-the-top, as fibras do braquial são verticais e as do pronador oblíquas — a diferença de orientação mostra o intervalo; artéria braquial e mediano ficam logo atrás/medial ao braquial (ELBOW18 cap. 2).",
          "Tríceps: extensão quase toda pela cabeça medial, com pequena ajuda do ancôneo; o bíceps co-contrai com ~7% da tensão do tríceps (ELBOW18 cap. 3).",
          "Ancôneo: inervação pelo ramo do radial que atravessa a cabeça medial do tríceps; a osteotomia do olécrano o desnerva; na via triceps-on o intervalo ancôneo–tríceps deve ser preservado para manter seu pedículo (ELBOW18 cap. 2).",
        ],
        figs: ["ELBOW18 Fig. 2.9", "ELBOW18 Fig. 2.15"],
      },
      {
        t: "Origens epicondilares e túneis",
        itens: [
          "Lateral: tendão comum com ECU, ECD, ERCC (e ERLC na crista acima). Via de Kocher entre ancôneo e ECU; via de Kaplan pelo meio do tendão extensor comum; o supinador e o NIP ficam abaixo dos extensores (ELBOW18 cap. 2).",
          "Túnel radial: espaço de ~5 cm limitado pela umeroulnar e camada profunda do supinador (posterior), braquiorradial/braquial/ERCC (lateral), camada superficial do supinador (anterior) e bíceps (medial). Gargalo: arcada de Frohse, na borda proximal do supinador (ELBOW18 cap. 2).",
          "Medial: origem flexo-pronadora; FUC com cabeças umeral e ulnar unidas pelo ligamento de Osborne (teto do túnel cubital, ~4 mm de largura); ligamento arqueado mais distal e aponeurose flexo-pronadora profunda ~5 cm distal ao epicôndilo (ELBOW18 cap. 2).",
          "Pronador redondo: mediano entre as cabeças umeral e ulnar; o interósseo anterior nasce perto da cabeça profunda e da arcada do FSD (ELBOW18 cap. 2).",
          "Lacerto fibroso, cabeças do pronador e arcada do FSD são pontos clássicos de compressão do mediano.",
        ],
        figs: ["ELBOW18 Fig. 2.1", "ELBOW18 Fig. 2.2", "ELBOW18 Fig. 2.3"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Proteção do NIP no bíceps distal e na cabeça do rádio",
        texto: "AAOSCOT16 e ELBOW18 concordam que afastadores sobre o colo do rádio e a hipersupinação são o principal mecanismo de lesão do NIP; a pronação o afasta na via posterior/lateral, mas o ELBOW18 adverte que o ganho é menor do que se supunha (ver tema de nervos).",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
    ],
    manejo: [
      "Hook test do bíceps distal com cotovelo a 90° e supinação; observe o sinal de Popeye reverso; teste força de supinação comparativa.",
      "Dor no epicôndilo lateral: palpe a origem do ERCC (anterior e distal ao epicôndilo) e diferencie do túnel radial (dor ~5 cm distal, sobre o supinador).",
      "Dor medial: palpe a origem flexo-pronadora e o túnel cubital; Tinel e flexão do cotovelo para o ulnar.",
      "Força do tríceps contra a gravidade em decúbito ventral; defeito palpável no olécrano sugere ruptura.",
      "US dinâmico para bíceps distal, tríceps, origens epicondilares e subluxação do ulnar/tríceps (estalido).",
      "Infiltração epicondilar: mire a origem do ERCC, evite injeções repetidas (atrofia e despigmentação da pele) e o LCUL posteriormente.",
    ],
    orientacoes: {
      pode: [
        "Faça: na via posterior do bíceps distal, mantenha o antebraço pronado e abra o ECU/supinador sobre a tuberosidade.",
        "Faça: afastadores rombos e tração suave no braquiorradial na via anterior; identifique e proteja o cutâneo lateral do antebraço.",
        "Faça: na via over-the-top, use a diferença de orientação das fibras (braquial vertical × pronador oblíquo) para achar o intervalo.",
      ],
      naoPode: [
        "Evite: afastador em alavanca ao redor do colo do rádio (NIP).",
        "Evite: desnervar o ancôneo sem necessidade (osteotomia do olécrano) quando a via triceps-on resolver.",
        "Evite: liberar totalmente a origem extensora comum na epicondilite (o LCUL está logo abaixo e posterior).",
      ],
      fisioterapia: [
        "Pós-reparo do bíceps distal: proteger contra extensão terminal e supinação resistida no início; progressão de carga conforme o protocolo do cirurgião.",
        "Epicondilites: exercícios excêntricos/isométricos da musculatura de origem e correção de gesto.",
        "Fortalecimento da massa flexo-pronadora como estabilizador dinâmico do valgo no arremessador.",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 2 (Anatomy and Specimens), pp. 19–27" },
      { f: "ELBOW18", ref: "cap. 3 (Functional Anatomy and Biomechanic Models), p. 33" },
      { f: "AAOSCOT16", ref: "cap. 9 (Distal Biceps Tendon Repair and Reconstruction)" },
      { f: "AAOSCOT16", ref: "cap. 10 (Distal Biceps Tendinopathy)" },
      { f: "ROCKMAT", ref: "cap. 2 (bíceps e tríceps — origens proximais), pp. 62–63" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. NERVOS, VASOS E RISCOS NAS VIAS DE ACESSO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "oc-anat-neurovascular-vias",
    regiao: "ombro-cotovelo",
    aba: "anatomia",
    grupo: "Ombro",
    titulo: "Nervos, vasos e riscos nas vias de acesso do ombro e do cotovelo",
    resumo:
      "Mapa prático do que está em risco em cada via e portal: axilar, musculocutâneo e supraescapular no ombro; ulnar, radial/NIP e mediano no cotovelo. Distâncias de segurança vêm de estudos cadavéricos com grande variação individual e mudam com a posição do membro — servem de alerta, não de garantia.",
    tags: ["nervo axilar", "espaço quadrangular", "musculocutâneo", "supraescapular", "torácico longo", "acessório", "artéria axilar", "circunflexas", "via deltopeitoral", "via transdeltoide", "portais artroscópicos", "nervo ulnar", "NIP", "Kocher", "Kaplan", "osteotomia do olécrano", "Bryan-Morrey", "TRAP", "over-the-top", "Henry"],
    secoes: [
      {
        t: "Nervo axilar",
        itens: [
          "Ramo terminal do fascículo posterior (C5–C6); anterior ao subescapular, posterior à artéria axilar e lateral ao radial (ROCKMAT cap. 18).",
          "Cruza a borda inferolateral do subescapular 3 a 5 mm medial à junção musculotendínea, encostado na cápsula inferior, e entra no espaço quadrangular com a circunflexa umeral posterior (ROCKMAT cap. 2).",
          "Espaço quadrangular (visto de trás): redondo menor em cima, redondo maior embaixo, cabeça longa do tríceps medialmente, úmero lateralmente. O triangular, medial, contém a circunflexa da escápula (ROCKMAT cap. 2).",
          "Divide-se: ramo posterior (redondo menor, deltoide posterior e cutâneo lateral superior do braço) e anterior, que contorna o úmero sob o deltoide para os 2/3 anteriores (ROCKMAT caps. 2 e 18).",
          "Distância ao acrômio: média de 6,08 cm da borda anterior (mínimo 5,2 cm) (Cetik); entrada no deltoide a 6,8 cm (Stecco); 66,6 mm do meio do acrômio em neutro, caindo para 53,9 mm com 60° de abdução (Cheung) (ROCKMAT cap. 2). Ramo anterior entre 4 e 7 cm abaixo do canto anterolateral (ROCKMAT cap. 18).",
          "Localização intraoperatória pela via anterior: deslizar o indicador sobre o subescapular para baixo e 'enganchar' o nervo, palpando-o ao mesmo tempo sob o deltoide com a outra mão (tug test) (ROCKMAT cap. 18).",
          "Risco: luxação (complicação neurológica mais comum), fratura, capsulorrafia térmica (1% a 2%, geralmente transitória), liberação capsular inferior na capsulite, âncoras inferiores (ROCKMAT cap. 18).",
          "Sensibilidade lateral preservada não exclui lesão motora completa (ROCKMAT cap. 18).",
        ],
        figs: ["ROCKMAT Fig. 2-32", "ROCKMAT Fig. 2-42", "ROCKMAT Fig. 18-1"],
      },
      {
        t: "Musculocutâneo, supraescapular e outros nervos do ombro",
        itens: [
          "Musculocutâneo (C5–C7, fascículo lateral): entra no coracobraquial em média a 5,6 cm do coracoide (3,1 a 8,2 cm); ramos menores em média a 3,1 cm (mínimo 1,7 cm). Em 29% o tronco entra antes dos 5 cm e em 74% há algum ramo nos 5 cm proximais (Flatow). Chega ao bíceps a mais de 10 cm (ROCKMAT caps. 2 e 18).",
          "Musculocutâneo — prevenção: manter o tendão conjunto inserido funciona como 'amarra' contra afastamento medial excessivo; portais anteriores mediais ao coracoide e o portal das 5 horas chegam a 10 mm do nervo. Lesão pós-operatória: observar 3 a 4 semanas, ENMG, explorar até 6 meses se sem recuperação (ROCKMAT cap. 18).",
          "Supraescapular (tronco superior, ponto de Erb): passa sob o ligamento transverso superior (artéria por cima) e não se move em relação à incisura; ramo motor do supraespinal dentro de 1 cm da incisura; contorna a base da espinha e inerva o infraespinal (ROCKMAT cap. 2).",
          "Supraescapular — distâncias: 1,8 cm em média (mínimo 1,4 cm) do meio da borda glenoidal posterior na base da espinha (Bigliani); zona segura de 2,1 cm do tubérculo supraglenoidal até o nervo na incisura e 1,1 cm do meio da borda posterior (Gumina) (ROCKMAT cap. 2); pode estar a menos de 20 mm da borda da glenoide (ROCKMAT cap. 18).",
          "Subescapulares: ramos ficam pelo menos 1,5 cm mediais ao tendão conjunto e na face anterior do músculo — a borda anterior palpável da glenoide e a borda medial do tendão conjunto são marcos de segurança (Yung). O subescapular inferior nasce do axilar em 21% (ROCKMAT cap. 2).",
          "Torácico longo (C5–C7): passa sobre a 2.ª costela; estirado por depressão do ombro com inclinação contralateral do pescoço (ROCKMAT cap. 2).",
          "Acessório (NC XI): superficial no triângulo posterior do pescoço (maior risco); no trapézio, na metade medial (ROCKMAT cap. 2).",
          "Peitorais: seguros lateralmente ao peitoral menor e a menos de 8,5 cm da inserção umeral do peitoral maior (ROCKMAT cap. 2).",
        ],
        figs: ["ROCKMAT Fig. 2-39", "ROCKMAT Fig. 2-40", "ROCKMAT Fig. 2-43", "ROCKMAT Fig. 2-44"],
      },
      {
        t: "Vasos do ombro",
        itens: [
          "Artéria axilar: da borda lateral da 1.ª costela à borda inferior do grande dorsal; três partes em relação ao peitoral menor, com 1, 2 e 3 ramos: torácica superior; toracoacromial e torácica lateral; subescapular, circunflexas umerais posterior e anterior (ROCKMAT cap. 2).",
          "Toracoacromial: perfura a fáscia clavipeitoral; ramos peitoral, deltoide (no sulco deltopeitoral), acromial (AC e acrômio) e clavicular. Variante comum: origem proximal (≥ 1/3 dos cadáveres) (ROCKMAT cap. 2).",
          "Circunflexa anterior: corre na borda inferior do tendão do subescapular (marco tendão × músculo); um ramo cruza o subescapular e é encontrado na reconstrução anterior; o ramo ascendente anterolateral irriga a maior parte da cabeça (ROCKMAT cap. 2).",
          "Circunflexa posterior: com o axilar pelo espaço quadrangular; supre o deltoide; anastomoses com a anterior, a acromial e a profunda do braço (ROCKMAT cap. 2).",
          "Circulação colateral abundante: pulso distal pode estar presente com lesão da axilar — fluxo depende do raio à 4.ª potência. Lesões axilares/subclávias exigem reparo, não ligadura (ROCKMAT cap. 2).",
          "Veia cefálica: ausente em 4%; coberta por faixa de gordura constante no sulco deltopeitoral; drena sobretudo o deltoide — afastar lateralmente com ele (ROCKMAT cap. 2).",
        ],
        figs: ["ROCKMAT Fig. 2-47", "ROCKMAT Fig. 2-48", "ROCKMAT Fig. 2-49"],
      },
      {
        t: "Vias de acesso do ombro — o que está em risco",
        tabela: {
          cab: ["Via", "Intervalo / referência", "Em risco", "Como proteger"],
          linhas: [
            ["Deltopeitoral", "Coracoide → inserção do deltoide; veia cefálica (lateral) e faixa de gordura; fáscia clavipeitoral lateral ao tendão conjunto", "Musculocutâneo (afastamento medial), axilar (borda inferior do subescapular), circunflexa anterior, cefálica, nervos peitorais", "Não afastar o tendão conjunto com força; tug test do axilar; ligar 'três irmãs' sob visão; liberar a parte proximal da inserção do peitoral maior se precisar de exposição"],
            ["Anterolateral / transdeltoide", "Incisão oblíqua a partir do canto anterolateral do acrômio; abertura entre porções anterior e média", "Ramo anterior do axilar", "Abertura do deltoide até 4 a 5 cm do acrômio; ponto de reparo no ápice; abdução aproxima o nervo"],
            ["Posterior do ombro", "Entre infraespinal (supraescapular) e redondo menor (axilar)", "Supraescapular na base da espinha (~1,4–1,8 cm da borda posterior), axilar e circunflexa posterior no espaço quadrangular", "Não descer abaixo do redondo menor; cuidado com retração medial do infraespinal; não confundir rafe gordurosa do infraespinal com o intervalo"],
            ["Supraclavicular / incisura", "Trapézio — ponto de Erb", "Acessório, supraescapular, plexo", "Dissecção cuidadosa no triângulo posterior; nervo superficial"],
          ],
        },
        itens: [
          "Deltopeitoral é a via de trabalho para fraturas e artroplastia (extensível, sem desinserir o deltoide); a transdeltoide facilita fraturas do tubérculo maior desviadas posteriormente (ROCKMAT cap. 6).",
          "Placa por via minimamente invasiva: os dois parafusos distais da cabeça coincidem com o trajeto do axilar a ~6,8 cm do acrômio (Stecco) — evitar ou fazer incisão dedicada (ROCKMAT caps. 2 e 6).",
        ],
        figs: ["ROCKMAT Fig. 6-30"],
      },
      {
        t: "Portais artroscópicos do ombro",
        tabela: {
          cab: ["Portal", "Localização", "Uso", "Risco"],
          linhas: [
            ["Posterior", "2–3 cm abaixo e 1–2 cm medial ao canto posterolateral do acrômio ('soft spot'), em direção ao coracoide", "Óptica inicial; insuflar ~40 mL antes do trocarte", "~2 cm do supraescapular e do axilar"],
            ["Anterior", "Logo acima e lateral ao coracoide, pelo intervalo rotador", "Trabalho; no Bankart, dois anteriores (um alto e medial, outro baixo e lateral, logo acima do subescapular)", "Medial ao coracoide = plexo, musculocutâneo e axilar"],
            ["Médio-lateral", "2–3 cm abaixo da borda lateral do acrômio, no meio", "Descompressão, visão lateral do manguito", "Axilar ~5 cm abaixo da borda lateral"],
            ["Anterolateral", "2–3 cm abaixo do canto anterolateral", "Mobilização do manguito, âncoras", "Axilar"],
            ["Posterolateral", "~2 cm posterior e lateral ao canto posterolateral", "Rupturas maciças; âncoras posteriores da glenoide", "—"],
            ["Recesso axilar", "2–3 cm abaixo do canto posterolateral e 2 cm lateral ao posterior", "Corpos livres, âncoras posteroinferiores", "Considerado mais seguro para o axilar que outros posteroinferiores"],
            ["Transtendíneo lateral", "Logo abaixo da borda lateral do acrômio, ~1 cm acima do médio-lateral", "Âncoras da SLAP (ângulo correto na glenoide superior)", "—"],
            ["Neviaser", "'Soft spot' entre espinha, clavícula posterior e acrômio", "Passagem de suturas na âncora do bíceps", "Supraescapular"],
            ["5 horas (anteroinferior)", "Baixo, através do subescapular", "Âncoras anteroinferiores", "Musculocutâneo a até 10 mm"],
          ],
        },
        itens: [
          "Marcar acrômio, clavícula e coracoide antes de insuflar; usar agulha de fora para dentro; edema e abdução mudam a posição dos nervos (ROCKMAT cap. 15A).",
        ],
        figs: ["ROCKMAT Fig. 15-9", "ROCKMAT Fig. 15-10"],
      },
      {
        t: "Nervos do cotovelo",
        itens: [
          "Ulnar (C8–T1): posteromedial à braquial, atravessa o septo intermuscular medial em média 6 a 8 cm (5 a 11 cm) acima do epicôndilo medial; em ~40% passa sem cruzar o septo, mais distalmente. 'Arcada de Struthers' bem definida é rara — mas libere o que for denso até o septo (ELBOW18 cap. 2).",
          "Túnel cubital: teto = ligamento de Osborne; assoalho = feixes posterior e transverso do LCU + cápsula; saída na aponeurose flexo-pronadora ~5 cm distal. Primeiro ramo: sensitivo para a cápsula; depois, motor para o FUC — preservar ao abrir o FUC (ELBOW18 cap. 2).",
          "Cutâneo medial do antebraço: em 90% cruza distal ao epicôndilo, anterior ao ulnar — neuroma doloroso se seccionado (ELBOW18 cap. 2).",
          "Neuropatia ulnar após exposição do úmero distal: cerca de 40% (Worden e Ilyas) (ELBOW18 cap. 2).",
          "Radial: no sulco do úmero entre cabeças medial e lateral do tríceps, perfura o septo lateral e desce entre braquial e braquiorradial; divide-se em superficial e NIP na altura da radiocapitelar (ELBOW18 cap. 2).",
          "Radial — referências: cruza a linha médio-lateral do úmero a 1,4 a 1,7 vez a distância transepicondilar acima do epicôndilo lateral (Kamineni) — área 'absolutamente segura' até 1 vez essa distância; dista >20 mm da aponeurose do tríceps e ~12 mm da sua borda lateral no ápice (ELBOW18 cap. 2). Neuropatia radial após RAFI em ~12% (ELBOW18 cap. 2).",
          "NIP: junto à cápsula na cabeça do rádio, entra no supinador pela arcada de Frohse. Zona segura de 4,0 cm da radiocapitelar em supinação e 4,3 cm em pronação (Lawton); ~5 mm distal ao ápice da tuberosidade em pronação e 1 cm proximal em supinação (Hackl) (ELBOW18 cap. 2).",
          "Mediano: medial à braquial na prega; pode passar sob o ligamento de Struthers (~5 cm acima do epicôndilo medial, ~1% da população); depois lacerto fibroso, cabeças do pronador, arcada do FSD; dá o interósseo anterior (ELBOW18 cap. 2).",
          "Artéria braquial: medial ao tendão do bíceps, sob o lacerto; na via over-the-top fica logo medial ao braquial (ELBOW18 cap. 2).",
        ],
        figs: ["ELBOW18 Fig. 2.1", "ELBOW18 Fig. 2.2", "ELBOW18 Fig. 2.3", "ELBOW18 Fig. 2.4", "ELBOW18 Fig. 2.5"],
      },
      {
        t: "Vias de acesso do cotovelo",
        tabela: {
          cab: ["Via", "Intervalo / técnica", "Indicações", "Em risco / cuidados"],
          linhas: [
            ["Kocher (lateral)", "Incisão ~5 cm centrada no epicôndilo; entre ancôneo e ECU (fibras divergentes, perfurante arterial)", "Cabeça do rádio, capítulo, reparo do LCL; extensível", "LCUL logo sob o ECU (fique anterior ao equador da cabeça); distalmente até ~6 cm da cabeça com o supinador elevado protege o NIP"],
            ["Kaplan (lateral)", "Divisão do extensor comum (ECD); anular aberto no meio da cabeça", "Cabeça do rádio com LCL íntegro", "Colateral radial à frente; extensão distal só com antebraço pronado e afastadores suaves — NIP no supinador"],
            ["Posterior — osteotomia do olécrano", "Chevron na 'bare area'; olécrano rebatido com o tríceps", "Fratura articular complexa do úmero distal", "Desnerva o ancôneo; falha da síntese da osteotomia; ulnar identificado e protegido"],
            ["Posterior — paratricipital / triceps-on", "Janelas medial e lateral sem soltar o tríceps; preservar intervalo ancôneo–tríceps", "Fraturas extra-articulares e muitas articulares; ATC", "Reabilitação imediata; ulnar isolado (laço simples, sem pinças pesadas)"],
            ["Bryan-Morrey", "Tríceps elevado de medial para lateral em continuidade com o periósteo ulnar, rebatido sobre o epicôndilo lateral", "Coluna medial, ATC", "Não para coluna lateral com extensão proximal; reinserção transóssea com fio inabsorvível"],
            ["TRAP (O'Driscoll)", "Abrir entre ancôneo e ECU, elevar o ancôneo; tríceps liberado e rebatido como retalho em V de ápice distal", "Fraturas do úmero distal, pseudartrose, ATC", "Preservar o complexo lateral"],
            ["Triceps-splitting (Campbell)", "Divisão longitudinal do tríceps e do tendão; inserção elevada subperiostealmente com ancôneo e FUC", "Úmero distal, ATC", "Reparo transósseo cuidadoso do mecanismo extensor"],
            ["Medial — FUC split", "Ulnar identificado proximal ao epicôndilo, liberado; divisão entre as cabeças do FUC", "LCU, faceta anteromedial do coronoide/tubérculo sublime, tríade terrível", "Ramo motor do FUC; ulnar sempre visto antes"],
            ["Medial — over-the-top (Hotchkiss)", "Divide a massa flexo-pronadora e entra no plano do braquial (fibras verticais)", "Ponta do coronoide, cápsula anterior (rigidez), osteófitos coronoides", "Afastador medial ao braquial protege artéria e mediano; não mostra bem LCU nem tubérculo sublime (Huh)"],
            ["Anterior (Henry)", "Incisão em S na prega; entre braquiorradial e braquial", "Bíceps distal, cápsula anterior, NIP", "Cutâneo lateral do antebraço (superficial, entre braquial e bíceps); radial e bifurcação; vasos recorrentes radiais; mediano e braquial medial ao bíceps"],
          ],
        },
        itens: [
          "'A porta da frente do cotovelo é atrás' (O'Driscoll): a incisão posterior dá acesso aos três compartimentos; desvantagem são retalhos amplos (hematoma, necrose de borda) (ELBOW18 caps. 2 e 12).",
          "Incisão posterior levemente medial ou lateral à ponta do olécrano para não cair sobre a placa (ELBOW18 cap. 2).",
        ],
        figs: ["ELBOW18 Fig. 2.8", "ELBOW18 Fig. 2.9", "ELBOW18 Fig. 2.10", "ELBOW18 Fig. 2.11", "ELBOW18 Fig. 2.12", "ELBOW18 Fig. 2.13", "ELBOW18 Fig. 2.15"],
      },
      {
        t: "Artroscopia do cotovelo — portais e segurança",
        tabela: {
          cab: ["Portal", "Localização", "Risco / observação"],
          linhas: [
            ["Anterolateral", "Logo anterior à articulação radiocapitelar", "NIP em risco — criar antes de distender as partes moles"],
            ["Anterolateral proximal", "1–2 cm proximal e ~1 cm anterior ao epicôndilo lateral", "Mais longe do radial; bom para óptica ou afastador"],
            ["Anteromedial", "1–2 cm distal e anterior ao epicôndilo medial", "Contraindicado após transposição submuscular/intramuscular do ulnar"],
            ["Anteromedial proximal", "~2 cm proximal ao epicôndilo medial, anterior ao septo intermuscular", "Checar que o ulnar não subluxa"],
            ["Lateral direto ('soft spot')", "Centro do triângulo cabeça do rádio – epicôndilo lateral – olécrano", "Plica, cabeça do rádio, capítulo; via de insuflação"],
            ["Ulnar distal", "3–4 cm distal à radiocapitelar, ao longo da borda lateral da ulna", "Lesões posteriores do capítulo (OCD)"],
            ["Posterior direto", "2–3 cm proximal à ponta do olécrano, através do tríceps até o osso", "Trabalhar longe do ulnar"],
            ["Posterolateral", "Quase no nível da ponta do olécrano, na face posterolateral", "Grande margem de segurança; visualização"],
          ],
        },
        itens: [
          "Decúbito lateral com suporte; marcar epicôndilos, cabeça do rádio, olécrano, septos e trajeto do ulnar; checar subluxação do ulnar; insuflar 25 a 30 mL (AAOSCOT16 cap. 1).",
          "Cânulas sem fenestras; shaver sem aspiração (não puxar partes moles); osso antes da cápsula; evitar capsulectomia completa; suturar portais (fístula sinovial-cutânea) (AAOSCOT16 cap. 1).",
          "Lesão nervosa é mais frequente em artrite reumatoide, pós-trauma e contratura prévia (AAOSCOT16 cap. 1).",
          "Manter baixa pressão de infusão e usar afastadores por portais proximais para abrir espaço; o feixe posterior do LCU não é liberável por artroscopia — liberar/descomprimir o ulnar a céu aberto na artrólise (ELBOW18 caps. 16 e 30). Neurólise do ulnar recomendada quando se espera ganho de flexão acima de 30° (ELBOW18 cap. 30).",
        ],
        figs: ["AAOSCOT16 cap. 1 Fig. 2", "AAOSCOT16 cap. 1 Fig. 3", "AAOSCOT16 cap. 1 Fig. 4", "ELBOW18 Fig. 16.2"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Distância do nervo axilar ao acrômio",
        texto: "O capítulo de artroscopia usa ~5 cm abaixo da borda lateral; o de fraturas limita a abertura do deltoide a 4–5 cm; estudos cadavéricos mostram média de ~6 a 6,8 cm, com mínimo de 5,2 cm, e queda para ~5,4 cm com 60° de abdução. Use 4–5 cm como limite seguro e lembre que abdução e baixa estatura aproximam o nervo.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Nervo supraescapular e borda posterior da glenoide",
        texto: "Bigliani: 1,8 cm em média (mínimo 1,4 cm) do meio da borda posterior; Gumina: zona segura de só 1,1 cm desse ponto; cap. 18: pode estar a menos de 20 mm. Brocas e âncoras posteriores devem ser curtas e não apontar medialmente.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Musculocutâneo: a regra dos 5 a 8 cm",
        texto: "A regra clássica (entrada no coracobraquial a 5–8 cm do coracoide) não é confiável: em 29% o tronco e em 74% algum ramo entram nos 5 cm proximais (Flatow); ramos já a 1,7 cm. A proteção real é evitar afastamento medial forçado do tendão conjunto.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Pronação protege o NIP?",
        texto: "AAOSCOT16 (bíceps distal, via posterior): pronação afasta o NIP cerca de 2 cm. ELBOW18: Lawton mostrou zona segura de 4,0 cm em supinação vs 4,3 cm em pronação — ganho clinicamente irrelevante; os autores aconselham não confiar só na pronação e não colocar afastadores encostados no colo do rádio.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "Soltar ou preservar o tríceps",
        texto: "Na ATC, a via triceps-on teve menos ruptura/insuficiência do tríceps sem aumentar tempo cirúrgico (Dachs); na fratura do úmero distal, triceps-on e triceps-detaching consolidaram igualmente, com reabilitação mais rápida e mais ADM poupando o tríceps (Illical). A osteotomia do olécrano segue útil na fratura articular complexa, ao custo de desnervar o ancôneo e de complicações da síntese.",
        fontes: ["ELBOW18"],
      },
    ],
    manejo: [
      "Pré-operatório: documente função de axilar, musculocutâneo, radial, mediano e ulnar (motor e sensitivo) — e a subluxação do ulnar no cotovelo.",
      "Ombro: marque acrômio, clavícula e coracoide; nenhum portal medial ao coracoide; deltoide aberto no máximo 4–5 cm.",
      "Deltopeitoral: identifique o axilar pelo tug test antes de liberar a cápsula inferior ou o subescapular; tendão conjunto sem afastamento forçado.",
      "Cotovelo: em toda via medial ou posterior, ache o ulnar primeiro (proximal ao epicôndilo) e mantenha-o sob visão.",
      "Lateral: fique anterior ao equador da cabeça do rádio (LCUL) e sem afastador em volta do colo (NIP).",
      "Plano úmero distal lateral/fixador: área segura até 1 vez a distância transepicondilar acima do epicôndilo lateral; além disso, isole o radial.",
      "Pós-operatório com déficit novo: exame seriado; ENMG em 3–4 semanas se sem melhora; exploração precoce se suspeita de lesão por implante (âncora/parafuso) ou de secção.",
    ],
    orientacoes: {
      pode: [
        "Faça: portais de fora para dentro com agulha, sob visão, em ombro e cotovelo.",
        "Faça: no cotovelo, crie o portal anterolateral antes de a distensão distorcer os marcos.",
        "Faça: ligadura das circunflexas anteriores sob visão; preserve o ramo ascendente na fratura.",
        "Faça: transposição anterior do ulnar quando o implante medial ou a artrólise exigirem; libere o septo e estruturas densas.",
        "Faça: retire âncoras/parafusos mal posicionados e explore o nervo se o déficit aparecer logo após a cirurgia.",
      ],
      naoPode: [
        "Evite: portal medial ao coracoide e portais anteroinferiores baixos sem necessidade.",
        "Evite: brocas longas e direcionadas medialmente na glenoide posterior.",
        "Evite: aspiração no shaver dentro do cotovelo e capsulectomia anterior total sem ver o radial.",
        "Evite: pinças pesadas no ulnar — use laço vascular com nó simples.",
        "Evite: portais anteromediais após transposição submuscular do ulnar.",
      ],
      fisioterapia: [
        "Após lesão nervosa: manter ADM passiva para evitar rigidez enquanto o nervo recupera; órtese conforme o déficit.",
        "Mobilização precoce do cotovelo após vias que preservam o tríceps; após osteotomia do olécrano ou reinserção do tríceps, sem extensão ativa contra resistência até a consolidação/cicatrização.",
        "Dessensibilização e cuidado com cicatriz em lesões de nervos cutâneos (cutâneo medial e lateral do antebraço).",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 2 (Gross Anatomy of the Shoulder — Nerves, Blood Vessels), pp. 63–79" },
      { f: "ROCKMAT", ref: "cap. 6 (Fractures of the Proximal Humerus — vias de acesso)" },
      { f: "ROCKMAT", ref: "cap. 15A (Shoulder Arthroscopy — General Principles), pp. 726–728" },
      { f: "ROCKMAT", ref: "cap. 18 (Nerve Problems Related to the Shoulder), pp. 1094–1096, 1106" },
      { f: "ELBOW18", ref: "cap. 2 (Anatomy and Specimens), pp. 19–28" },
      { f: "ELBOW18", ref: "cap. 12 (Complex Elbow Instability), pp. 144–145; cap. 16 (Arthroscopic Treatment of Elbow Fractures); cap. 30 (Elbow Stiffness)" },
      { f: "AAOSCOT16", ref: "cap. 1 (Basic Elbow Arthroscopy)" },
      { f: "AAOSCOT16", ref: "cap. 9 (Distal Biceps Tendon Repair and Reconstruction)" },
    ],
  },
];
