import type { TemaRegiao } from "../types";

// Aba ANATOMIA do Joelho — conteúdo denso para o subespecialista.
// Texto em palavras próprias; números somente quando presentes nas fontes citadas.

export const JOELHO_ANATOMIA: TemaRegiao[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. OSTEOLOGIA E ARTICULAÇÕES
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "j-anat-osteologia",
    regiao: "joelho",
    aba: "anatomia",
    grupo: "Anatomia",
    titulo: "Osteologia e articulações do joelho",
    resumo:
      "Fêmur distal, tíbia proximal, patela e fíbula formam três compartimentos (medial, lateral e patelofemoral) e a articulação tibiofibular proximal. A incongruência óssea é compensada por meniscos, ligamentos e músculos. Eixos, ângulos e referências rotacionais descritos aqui são a base do planejamento de osteotomias e artroplastias.",
    tags: ["osteologia", "fêmur distal", "tíbia proximal", "patela", "fíbula", "eixo mecânico", "eixo transepicondilar", "slope tibial", "screw-home", "alinhamento"],
    secoes: [
      {
        t: "Visão geral",
        itens: [
          "Três ossos articulares (fêmur, tíbia, patela) e três compartimentos parcialmente separados: tibiofemoral medial, tibiofemoral lateral e patelofemoral.",
          "Articulação em dobradiça modificada, com pouca estabilidade intrínseca: seis graus de liberdade (três translações e três rotações), controlados por meniscos, cruzados, colaterais, cápsula e músculos.",
          "A fíbula não participa da articulação do joelho propriamente dita, mas ancora o LCL, o bíceps femoral e o complexo poplíteo — é peça-chave do canto posterolateral (CPL).",
        ],
      },
      {
        t: "Patela",
        itens: [
          "Maior sesamoide do corpo, oval, com ápice distal; envolvida anteriormente pelas fibras do tendão quadricipital, que continuam no tendão patelar.",
          "Superfície articular com sete facetas: medial e lateral divididas em terços verticais, mais a faceta ímpar (odd facet) na borda medial extrema. A faceta lateral ocupa cerca de dois terços da patela; a medial é menor e levemente convexa.",
          "Wiberg/Baumgartl: seis variantes morfológicas; tipos I e II são estáveis, os demais predispõem a subluxação lateral.",
          "Cartilagem mais espessa do corpo, até 6,5 mm.",
          "Contato patelofemoral nunca passa de cerca de um terço da superfície patelar: começa no polo distal entre 10° e 20° de flexão, migra proximal e lateralmente, é máximo perto de 45° e, a 90°, está na porção superior das facetas; em flexão profunda divide-se em áreas medial e lateral. A faceta ímpar só toca o fêmur em flexão extrema.",
          "Função: aumentar o braço de alavanca do aparelho extensor. Em extensão completa a patela ainda não toca a tróclea — a elevação da perna estendida não carrega a patelofemoral; a extensão contra resistência aumenta a força e reduz a área de contato.",
        ],
        figs: ["INSALL Fig. 1.4", "INSALL Fig. 1.5", "INSALL Fig. 1.6", "INSALL Fig. 1.7"],
      },
      {
        t: "Fêmur distal",
        itens: [
          "Côndilos assimétricos: o medial é maior e com curvatura mais simétrica; o lateral, visto de perfil, tem raio de curvatura que aumenta posteriormente e é ligeiramente mais curto na superfície tibial.",
          "O eixo longo do côndilo medial abre posteriormente cerca de 22°; o do lateral é mais sagital.",
          "Tróclea: crista lateral mais proeminente; o sulco (ponto mais profundo) fica lateral ao plano médio entre os côndilos — reproduzir essa lateralização é importante na mecânica patelofemoral da ATJ.",
          "Incisura intercondilar: largura média de 1,8 a 2,3 cm (estreita distalmente, alarga-se proximalmente); altura maior no meio (2,4 cm). Parede lateral = impressão de origem do LCA; parede medial = origem do LCP. Incisura estreita associa-se a maior risco de ruptura do LCA por impacto, não por LCA intrinsecamente menor.",
          "Face lateral: epicôndilo lateral (pequena proeminência, origem do LCL) e, distal e anterior a ele, o sulco do tendão poplíteo, logo proximal à margem articular.",
          "Face medial: tubérculo do adutor (inserção do adutor magno); anterior e distal a ele, o epicôndilo medial em forma de C com sulco central — o LCM superficial nasce do sulco, não da crista.",
          "Eixo transepicondilar (sulco do epicôndilo medial à proeminência do lateral): rodado externamente em relação à linha condilar posterior — em média 3,5° em homens e 1° em mulheres em joelhos normais; no joelho valgo artrósico pode chegar a 10°.",
          "Dimorfismo sexual e étnico: mulheres têm fêmur mais estreito no plano mediolateral para uma mesma dimensão anteroposterior (menor razão de aspecto); populações asiáticas mostram maior rotação externa natural do eixo transepicondilar.",
        ],
        figs: ["INSALL Fig. 1.8", "INSALL Fig. 1.9", "INSALL Fig. 1.10", "INSALL Fig. 1.11"],
      },
      {
        t: "Tíbia proximal",
        itens: [
          "Platô medial maior, quase plano, com margem posterior 'quadrada' no perfil; platô lateral mais estreito e convexo. Os meniscos tornam a incongruência mais aparente que real.",
          "Inclinação posterior de cerca de 10° em ambos os platôs em relação ao eixo da tíbia.",
          "Fossa intercondilar anterior (de anterior para posterior): corno anterior do menisco medial, LCA, corno anterior do menisco lateral.",
          "Tubérculos intercondilares medial e lateral (espinha tibial), separados por sulco; no perfil o medial projeta-se mais anteriormente. Não recebem ligamentos nem meniscos, mas atuam como batentes laterais contra os côndilos.",
          "Fossa intercondilar posterior: corno posterior do menisco lateral, depois do medial; o LCP insere-se na margem posterior, entre os côndilos, estendendo-se para a face posterior da tíbia.",
          "Tuberosidade anterior da tíbia (TAT): inserção do tendão patelar. Tubérculo de Gerdy, cerca de 2 a 3 cm lateral à TAT: inserção do trato iliotibial (TIT).",
        ],
        figs: ["INSALL Fig. 1.12", "INSALL Fig. 1.32"],
      },
      {
        t: "Fíbula proximal e articulação tibiofibular proximal",
        itens: [
          "Articulação sinovial (resto da cápsula embrionária do joelho), com ligamentos capsulares anterior e posterior reforçados; a distal é uma sindesmose.",
          "Faceta da cabeça fibular voltada superior e levemente anteromedialmente, articulando-se com a face posterolateral da metáfise tibial.",
          "Processo estiloide projeta-se da face posterolateral da cabeça; ponto de referência do CPL (inserções do ligamento popliteofibular, fabelofibular e braço capsular do bíceps). O LCL insere-se numa pequena depressão na face lateral da cabeça (detalhe no tema de estabilizadores laterais).",
          "A artéria tibial anterior cruza a membrana interóssea cerca de dois dedos abaixo da tibiofibular proximal; o nervo fibular comum contorna o colo da fíbula e se divide em superficial e profundo — zona de risco em fraturas, osteotomias da fíbula e cirurgias do CPL.",
        ],
      },
      {
        t: "Eixos e ângulos de referência (planejamento)",
        tabela: {
          cab: ["Parâmetro", "Referência", "Fonte / observação"],
          linhas: [
            ["Eixo mecânico do membro", "Centro da cabeça femoral ao centro do tornozelo; passa pelo centro do joelho ou logo medial a ele", "INSALL cap. 13; ESSENT cap. 5"],
            ["Eixo mecânico × vertical", "≈ 3° (eixo inclinado em relação à linha média do corpo)", "ESSENT cap. 11; BASICS cap. 19"],
            ["Ângulo do eixo mecânico (HKA) típico", "≈ 1,2° de varo, com cerca de 60% da carga no compartimento medial", "ESSENT cap. 5"],
            ["Ângulo femorotibial anatômico", "5° a 7° de valgo (≈ 6° na radiografia panorâmica)", "ESSENT cap. 5; INSALL cap. 5 (Fig. 5.13)"],
            ["Eixo anatômico × mecânico do fêmur", "5° a 8° (≈ 6° como valor usual); depende da largura da pelve e do offset", "INSALL cap. 13; ESSENT cap. 11; BASICS cap. 14"],
            ["Tíbia", "Eixos anatômico e mecânico praticamente coincidem", "ESSENT cap. 11; BASICS cap. 14"],
            ["Linha articular tibial", "≈ 3° de varo em relação ao eixo mecânico", "ESSENT cap. 11; BASICS cap. 19; HANDBOOK cap. 2"],
            ["Superfície articular femoral distal", "≈ 3° de valgo em relação à perpendicular ao eixo mecânico; ≈ 9° em relação à perpendicular ao eixo anatômico", "ESSENT cap. 11"],
            ["Côndilos posteriores × eixo transepicondilar", "Linha condilar posterior ≈ 3° em rotação interna (ER do TEA de 3,5° em homens e 1° em mulheres; até 10° no valgo)", "ESSENT cap. 11; INSALL cap. 1"],
            ["Slope tibial posterior nativo", "≈ 10° (ambos os platôs)", "INSALL cap. 1"],
            ["Variabilidade de medida do eixo mecânico", "1° a 3° entre medições", "INSALL cap. 13"],
          ],
        },
        itens: [
          "Na ATJ com guia intramedular, o ângulo de corte femoral distal costuma ficar entre 5° e 7°, medido na panorâmica com carga (BASICS cap. 19).",
          "Alvos clássicos de correção citados nas fontes: OTA para artrose medial com eixo mecânico final entre 3° e 6° de valgo (ESSENT cap. 5); OFD de abertura para valgo com alvo de 0° a 3° de varo (INSALL cap. 122); para proteger reparo de cartilagem, neutralizar o eixo pode bastar (OPTEC proc. 15).",
          "Linha de Whiteside (eixo AP troclear) é referência rotacional alternativa ao TEA e à linha condilar posterior (INSALL cap. 149).",
        ],
        figs: ["INSALL Fig. 5.13", "ESSENT Fig. 11-1", "HANDBOOK Fig. 2.1"],
      },
      {
        t: "Cinemática articular",
        itens: [
          "Em extensão completa, colaterais e cruzados estão tensos e os cornos anteriores dos meniscos ficam presos entre os côndilos.",
          "Início da flexão: o joelho 'destrava' com rotação externa do fêmur sobre a tíbia, atribuída ao poplíteo.",
          "Primeiros 30°: translação posterior do fêmur, mais acentuada lateralmente; depois, os côndilos giram sobre um ponto. Estudos dinâmicos mostram côndilo medial quase estático e rollback essencialmente lateral (pivô medial).",
          "Meniscos acompanham o fêmur para trás na flexão — o lateral mais que o medial.",
          "Extensão terminal: o compartimento lateral atinge a extensão primeiro; o fêmur gira internamente até o medial completar (mecanismo de screw-home), passivo e dependente da geometria. Em extensão completa a TAT fica lateral ao ponto médio da patela.",
          "O eixo de rotação axial passa pelo côndilo medial (estabilizado pelo LCM superficial); com o LCM roto, o eixo desloca-se lateralmente.",
        ],
        figs: ["INSALL Fig. 1.89"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Ângulo entre eixos anatômico e mecânico do fêmur",
        texto:
          "As fontes convergem para cerca de 6° (faixa de 5° a 8°) entre o eixo anatômico do fêmur e o eixo mecânico, e para cerca de 3° de varo da linha articular tibial. O INSALL lembra que a medida varia 1° a 3° entre observadores e que o valor individual muda com a largura da pelve e o offset — por isso a panorâmica com carga é preferível a um valor fixo.",
        fontes: ["INSALL", "ESSENT", "BASICS", "HANDBOOK"],
      },
      {
        tipo: "diverge",
        tema: "Rotação do eixo transepicondilar em relação à linha condilar posterior",
        texto:
          "O ESSENT adota 3° como valor de referência; o INSALL (cap. 1) traz valores menores em joelhos normais (3,5° em homens e 1° em mulheres) e até 10° no joelho valgo artrósico, além de diferenças étnicas. Na prática, a rotação femoral deve ser checada por mais de uma referência (TEA, linha de Whiteside, linha condilar posterior), principalmente no valgo com côndilo lateral hipoplásico.",
        fontes: ["INSALL", "ESSENT"],
      },
    ],
    manejo: [
      "No exame, palpe sistematicamente: polos e bordas da patela, TAT, tubérculo de Gerdy, cabeça e colo da fíbula, epicôndilos e linhas articulares — todos acessíveis na maioria dos pacientes (INSALL cap. 3).",
      "Avalie o alinhamento em pé (varo/valgo, impulso lateral ou medial na marcha) e diferencie deformidade articular de extra-articular.",
      "Rotina radiográfica com carga: AP, perfil, PA em 45° de flexão (Rosenberg) e axial de patela; acrescente panorâmica com carga sempre que houver deformidade, plano de osteotomia ou artroplastia.",
      "Na panorâmica, trace eixo mecânico, eixo anatômico do fêmur e linhas articulares; registre o ponto em que o eixo cruza o platô.",
      "No perfil verdadeiro, meça o slope tibial e procure o tubérculo do adutor (marcador do côndilo medial) e a margem posterior 'quadrada' do platô medial para distinguir os côndilos.",
      "Na suspeita de hipoplasia condilar lateral (valgo), use Rosenberg e TC/RM para planejar a rotação femoral.",
      "Ao infiltrar ou puncionar: o portal superolateral (patela empurrada lateralmente) evita a cartilagem patelar; lembre que em extensão a patela não toca a tróclea.",
      "Encaminhe para TC quando a anatomia rotacional (TA-GT, versões) for decisiva no plano cirúrgico.",
    ],
    orientacoes: {
      pode: [
        "Faça: confirme a referência rotacional femoral por pelo menos duas linhas (TEA e Whiteside, ou linha condilar posterior).",
        "Faça: planeje cortes e osteotomias sobre panorâmica com carga, não sobre radiografia curta.",
        "Faça: identifique o colo da fíbula e o trajeto do nervo fibular antes de qualquer gesto na fíbula proximal.",
      ],
      naoPode: [
        "Evite: aplicar um ângulo femoral distal fixo sem medir em fêmur com arqueamento ou deformidade extra-articular.",
        "Evite: confundir os côndilos no perfil — use o tubérculo do adutor e o formato do platô medial.",
        "Evite: ressecar o tubérculo intercondilar sem necessidade; ele contribui para a estabilidade mediolateral.",
      ],
      fisioterapia: [
        "Elevação da perna estendida com joelho em extensão completa ativa o quadríceps sem carga patelofemoral.",
        "Na dor patelofemoral, prefira arcos em que a área de contato é maior; evite extensão terminal contra resistência em cadeia aberta.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 1 (Anatomia), pp. PDF 89–96, 163–168" },
      { f: "INSALL", ref: "cap. 3 (Exame clínico)" },
      { f: "INSALL", ref: "cap. 5 (Técnicas de imagem, Fig. 5.13)" },
      { f: "INSALL", ref: "cap. 13 (Imagem da ATJ)" },
      { f: "INSALL", ref: "cap. 122 (Osteotomia — perspectiva europeia)" },
      { f: "INSALL", ref: "cap. 149 (Abordagens na ATJ)" },
      { f: "ESSENT", ref: "cap. 5 e cap. 11" },
      { f: "BASICS", ref: "cap. 14 e cap. 19" },
      { f: "HANDBOOK", ref: "cap. 2" },
      { f: "OPTEC", ref: "proc. 15 (OTA de cunha de abertura)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. MENISCOS E CRUZADOS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "j-anat-meniscos-cruzados",
    regiao: "joelho",
    aba: "anatomia",
    grupo: "Anatomia",
    titulo: "Meniscos e ligamentos cruzados",
    resumo:
      "Os meniscos transmitem carga, aumentam a congruência e estabilizam; dependem de raízes íntegras e só a periferia é vascularizada. LCA e LCP têm dois feixes funcionais com tensão recíproca ao longo do arco de movimento. Conhecer inserções e marcos ósseos é o que permite túneis anatômicos e reparos de raiz.",
    tags: ["menisco medial", "menisco lateral", "raiz meniscal", "ligamentos meniscofemorais", "Humphry", "Wrisberg", "LCA", "LCP", "feixe anteromedial", "feixe posterolateral", "túnel femoral", "túnel tibial", "zona vascular"],
    secoes: [
      {
        t: "Meniscos — estrutura e função",
        itens: [
          "Fibrocartilagem em crescente: colágeno ≈ 75% (tipo I ≈ 90% do colágeno total), fibras circunferenciais (absorvem carga compressiva como 'aros') e fibras radiais na superfície e camada média (rigidez e resistência à separação longitudinal).",
          "Funções: transmissão de carga, congruência, distribuição do líquido sinovial e proteção contra pinçamento de partes moles; o corno posterior do menisco medial funciona como calço contra a translação tibial anterior no joelho sem LCA (o lateral não).",
          "Meniscectomia total leva a alterações de Fairbank: osteófito condilar, achatamento do côndilo e estreitamento do espaço.",
          "RM: melhor no sagital; sinal graus I e II (não tocam a superfície) correspondem a envelhecimento; grau III (toca a superfície) = lesão verdadeira. Corno posterior medial maior que o anterior; cornos laterais de tamanho semelhante.",
        ],
        figs: ["INSALL Fig. 1.23", "INSALL Fig. 1.24", "INSALL Fig. 1.26", "INSALL Fig. 1.27"],
      },
      {
        t: "Menisco medial",
        itens: [
          "Quase semicircular (forma de C), cerca de 3,5 cm de comprimento, mais largo posteriormente.",
          "Raiz posterior firmemente fixada na fossa intercondilar posterior, logo anterior à inserção do LCP. Lesão da raiz desestabiliza o menisco, causa extrusão e reproduz biomecanicamente a meniscectomia total; o reparo restaura parte da função.",
          "Raiz anterior mais variável e por vezes frágil: na fossa intercondilar anterior, cerca de 7 mm anterior ao LCA (6–7 mm), em linha com o tubérculo medial.",
          "Ligamento intermeniscal transverso une os cornos anteriores (presente em 64% segundo ATLASARTRO; 44–58% na RM segundo MRIK) — na RM sagital pode simular lesão do corno anterior lateral.",
          "Periferia continuamente fixada à cápsula; no meio do corpo, preso ao fêmur e à tíbia pelo LCM profundo (porções meniscofemoral e meniscotibial — esta é o ligamento coronário).",
          "Recebe expansão capsular do semimembranáceo posteriormente — explica a tração dinâmica do corno posterior na flexão.",
          "Junção meniscocapsular posteromedial: local das lesões em rampa, frequentes com o LCA roto; inspecione pela via de Gillquist com ótica de 70°.",
        ],
        figs: ["INSALL Fig. 1.32", "INSALL Fig. 1.33", "INSALL Fig. 1.34", "OPTEC Fig. 2.12"],
      },
      {
        t: "Menisco lateral",
        itens: [
          "Quase circular, cobre maior área do platô; cornos anterior e posterior inseridos próximos entre si.",
          "Corno anterior: anterior ao tubérculo lateral, junto ao LCA (com o qual se mistura parcialmente) — referência para o túnel tibial do LCA.",
          "Corno posterior: posterior ao tubérculo lateral, anterior ao corno posterior medial.",
          "Hiato poplíteo: a fixação capsular é interrompida pelo tendão poplíteo, que envia fibras ao menisco; não há ligação ao LCL.",
          "Mais móvel que o medial: até cerca de 1 cm (INSALL); excursão média de 11,2 mm contra 5,2 mm do medial (ATLASARTRO). A mobilidade controlada pelo poplíteo e pelos meniscofemorais ajuda a explicar a menor incidência de lesões laterais.",
          "Fascículos popliteomeniscais (anteroinferior, posterossuperior, posteroinferior) prendem o corno posterior ao poplíteo; sua ruptura gera menisco lateral hipermóvel (corno posterior luxável além do meio do platô à sondagem).",
          "Menisco discoide lateral: prevalência relatada de até 16,6% (ATLASARTRO).",
        ],
        figs: ["INSALL Fig. 1.35", "INSALL Fig. 1.37", "INSALL Fig. 10.8"],
      },
      {
        t: "Ligamentos meniscofemorais",
        itens: [
          "Unem o corno posterior do menisco lateral à parede intercondilar do côndilo femoral medial, abraçando o LCP: Humphry passa anterior ao LCP; Wrisberg, posterior.",
          "Wrisberg é o mais constante; ambos juntos são raros. Na RM sagital: Wrisberg posterior e Humphry anterior ao LCP — não confundir com corpo livre ou fragmento.",
          "Existem também meniscofemorais a partir dos cornos anteriores, menos robustos.",
          "Junto com o poplíteo, guiam o menisco lateral na flexão; o significado clínico de sua lesão é pouco conhecido.",
        ],
        figs: ["INSALL Fig. 1.36"],
      },
      {
        t: "Vascularização e inervação dos meniscos",
        itens: [
          "Plexo capilar perimeniscal a partir das geniculares (predomínio das geniculares laterais superior e inferior); apenas cerca de 30% periféricos são vascularizados — zona de melhor indicação de reparo.",
          "Terço externo e cápsula perimeniscal recebem fibras nervosas (plexo poplíteo: nervo articular posterior do tibial e ramo do obturatório).",
          "Cornos posteriores recebem ramos da genicular média.",
        ],
        figs: ["INSALL Fig. 1.86"],
      },
      {
        t: "LCA — anatomia e marcos para túneis",
        itens: [
          "Intra-articular e extrassinovial; comprimento médio de 38 mm e largura de 11 mm; abre-se em leque cerca de 10 mm abaixo da origem femoral.",
          "Origem femoral: parede medial do côndilo lateral, bem posterior na incisura, em forma de segmento de círculo (borda anterior reta, posterior convexa); fica posterior à crista intercondilar lateral ('crista do residente'), e a crista bifurcada separa os feixes (OPTEC).",
          "Feixes nomeados pela inserção tibial: anteromedial (AM), origem proximal no fêmur (≈ 10h30 no relógio da incisura); posterolateral (PL), origem distal e mais horizontal (≈ 9h30).",
          "Inserção tibial: área ampla e deprimida, anterior e lateral ao tubérculo medial, mais robusta que a femoral, com expansão ao corno anterior do menisco lateral.",
          "Marcos para o túnel tibial (OPTEC): porção posteromedial da pegada; linha a partir da borda posterior do corno anterior do menisco lateral; subida da eminência medial; cerca de 7 mm anterior ao LCP. Ângulo do guia de 50° a 55° para enxertos de partes moles.",
          "Vascularização pela genicular média (plexo sinovial); praticamente nada entra pelas inserções ósseas. Inervação por ramos do nervo tibial, com mecanorreceptores — papel proprioceptivo.",
          "Resistência máxima à tração ≈ 1.725 ± 270 N, inferior às forças de pico do esporte — depende de estabilizadores dinâmicos.",
        ],
        figs: ["INSALL Fig. 1.47", "INSALL Fig. 1.49", "OPTEC Fig. 19.4", "OPTEC Fig. 19.8"],
      },
      {
        t: "LCA — função ao longo do arco",
        tabela: {
          cab: ["Posição", "Feixe AM", "Feixe PL", "Implicação clínica"],
          linhas: [
            ["Extensão", "Relativamente frouxo; paralelo ao PL", "Tenso", "Lachman (≈ 30°) mais sensível à falha do PL; PL importante na rotação"],
            ["Flexão", "Tenso — restrição primária à gaveta anterior", "Frouxo; cruza com o AM", "Gaveta anterior a 90° mais sensível à falha do AM"],
            ["Rotação", "—", "Resiste à rotação interna e externa", "Túnel femoral transtibial alto reconstrói só o AM: corrige translação, não a rotação"],
          ],
        },
        itens: [
          "O LCA responde por até 86% da resistência à translação tibial anterior.",
          "Bloqueia a hiperextensão; na extensão trava o côndilo lateral, e a hiperextensão só prossegue com rotação interna do fêmur.",
          "Comprimento dos feixes (ATLASARTRO): AM ≈ 34 mm, PL ≈ 22,5 mm.",
        ],
        figs: ["INSALL Fig. 1.50"],
      },
      {
        t: "LCP — anatomia, função e referências",
        itens: [
          "Origem na parte posterior da face lateral do côndilo medial, na incisura, em segmento de círculo horizontal; comprimento médio de 38 mm, largura de 13 mm; mais estreito no meio.",
          "Inserção tibial numa depressão posterior à superfície articular, estendendo-se cerca de 1 cm distalmente na face posterior da tíbia; envia expansão ao corno posterior do menisco lateral.",
          "Dois feixes inseparáveis: anterolateral (maior, tenso em flexão) e posteromedial (menor, tenso em extensão). Fácil distinguir no fêmur, difícil na tíbia.",
          "Quase duas vezes mais forte que o LCA; responde por cerca de 95% da restrição à translação posterior; mais tenso em flexão e com rotação interna.",
          "Trabalha com LCL e poplíteo: secção do LCP isolado aumenta a gaveta posterior em flexão; secção conjunta do CPL aumenta muito mais.",
          "Coberto por manga sinovial, exceto posteriormente (favorece cicatrização de lesões parciais); irrigação pela genicular média.",
          "Túnel tibial (OPTEC): fio-guia levemente lateral ao centro da pegada no AP e na junção dos terços médio e posterior da faceta do LCP no perfil, sob radioscopia; atenção à 'curva assassina' (killer turn) na saída posterior.",
          "Na RM: forma de taco de hóquei, sinal baixo homogêneo; meniscofemorais visíveis à frente (Humphry) e atrás (Wrisberg).",
        ],
        figs: ["INSALL Fig. 1.54", "INSALL Fig. 1.56", "OPTEC Fig. 22.18", "OPTEC Fig. 22.19"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Prevalência dos ligamentos meniscofemorais",
        texto:
          "INSALL (dissecções): um ou outro presente em 71% a 100% dos joelhos, Wrisberg mais constante. ATLASARTRO: Humphry em 50% e Wrisberg em 76%. MRIK: visíveis em até 30% dos indivíduos — refere-se à identificação na RM, que subestima o que existe na dissecção. Ausência na RM não exclui a estrutura.",
        fontes: ["INSALL", "ATLASARTRO", "MRIK"],
      },
      {
        tipo: "diverge",
        tema: "Ligamento intermeniscal transverso",
        texto: "ATLASARTRO relata presença em 64% dos indivíduos; MRIK, conexão dos cornos anteriores em 44% a 58% dos pacientes na RM.",
        fontes: ["ATLASARTRO", "MRIK"],
      },
      {
        tipo: "diverge",
        tema: "Plastia da incisura (notchplasty) na reconstrução do LCA",
        texto:
          "O INSALL (cap. 1) descreve a plastia da incisura como parte integrante da reconstrução do LCA. O OPTEC a trata como gesto frequente, sobretudo em técnicas transtibiais, e enfatiza mais a limpeza da parede lateral (remover a crista do residente e visualizar a posição over-the-top) que o alargamento ósseo. Com túneis anatômicos por portal medial, o alargamento rotineiro é menos defendido.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "Zona vascular e mobilidade meniscal",
        texto:
          "INSALL (vascularização restrita aos 30% periféricos) e ATLASARTRO (terços internos pouco vascularizados) concordam; ambos também concordam que o menisco lateral é bem mais móvel (até 1 cm; 11,2 × 5,2 mm) e que o corno anterior medial fica 6–7 mm anterior ao LCA.",
        fontes: ["INSALL", "ATLASARTRO"],
      },
    ],
    manejo: [
      "História: mecanismo (pivô sem contato sugere LCA; trauma anterior na tíbia fletida ou hiperextensão sugere LCP), estalido, derrame precoce (hemartrose), bloqueio verdadeiro (alça de balde).",
      "Exame meniscal: dor na interlinha que migra com a flexão (Steinmann), McMurray, Apley/Bohler; palpe a interlinha nos dois lados.",
      "Exame do LCA: Lachman a ~30° (sensível ao feixe PL), gaveta anterior a 90° (feixe AM), pivot shift (componente rotacional).",
      "Exame do LCP: degrau anterior da tíbia, gaveta posterior, teste ativo do quadríceps; sempre associe dial test e varo em 30° e extensão para não perder CPL.",
      "RM: avalie LCA em dois a três cortes sagitais oblíquos; procure extrusão meniscal (sinal indireto de lesão de raiz), meniscofemorais (não confundir com fragmento) e o intermeniscal (não confundir com lesão do corno anterior lateral).",
      "Lesão de raiz ou alça de balde em paciente jovem: discutir reparo cedo — raiz rota se comporta como meniscectomia total.",
      "Lesão na zona periférica vascular: priorize reparo; zona central avascular: ressecção econômica.",
      "Na artroscopia, use Gillquist modificado e ótica de 70° para ver rampa, raiz posterior medial e LCP.",
    ],
    orientacoes: {
      pode: [
        "Faça: preserve as raízes e a periferia meniscal em qualquer meniscectomia.",
        "Faça: posicione o túnel femoral do LCA na parede lateral posterior à crista intercondilar lateral, checando a posição over-the-top.",
        "Faça: use o corno anterior do menisco lateral, a eminência medial e o LCP como referências do túnel tibial.",
        "Faça: no LCP, controle radioscópico do fio-guia tibial e proteção posterior com guia ou cureta.",
      ],
      naoPode: [
        "Evite: lesar o corno anterior meniscal com portal baixo demais ou dissecção cortante.",
        "Evite: lesar raízes meniscais ou o LCP ao limpar a pegada do LCA.",
        "Evite: túnel femoral alto e vertical (só reconstrói o AM, deixa instabilidade rotacional).",
        "Evite: perfuração descontrolada da cortical tibial posterior no túnel do LCP — a artéria poplítea fica junto à cápsula.",
      ],
      fisioterapia: [
        "Ativação precoce do quadríceps e controle do derrame: derrames volumosos inibem o quadríceps por reflexo.",
        "Treino proprioceptivo e neuromuscular após lesão do LCA, já que parte da propriocepção vem do próprio ligamento.",
        "No joelho com LCP deficiente, privilegie o quadríceps, que se opõe à posteriorização da tíbia.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 1 (Anatomia), pp. PDF 103–128, 157–161" },
      { f: "INSALL", ref: "cap. 3 (Exame clínico)" },
      { f: "INSALL", ref: "cap. 10 (Suporte lateral — fascículos popliteomeniscais)" },
      { f: "INSALL", ref: "cap. 59 (LCP — vascularização)" },
      { f: "OPTEC", ref: "proc. 2 (Artroscopia diagnóstica)" },
      { f: "OPTEC", ref: "proc. 19 (Reconstrução primária do LCA)" },
      { f: "OPTEC", ref: "proc. 22 (Reparo e reconstrução do LCP)" },
      { f: "ATLASARTRO", ref: "cap. 1 (Setup e anatomia normal)" },
      { f: "MRIK", ref: "capítulo \"The Meniscus\"" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. ESTABILIZADORES MEDIAL E LATERAL
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "j-anat-medial-lateral",
    regiao: "joelho",
    aba: "anatomia",
    grupo: "Anatomia",
    titulo: "Estabilizadores medial e lateral",
    resumo:
      "O lado medial organiza-se em três camadas, com o LCM superficial como restrição primária ao valgo e o canto posteromedial (CPM) como freio rotacional. O lado lateral tem o LCL, o complexo poplíteo e o ligamento popliteofibular como núcleo do canto posterolateral (CPL). A função de cada estrutura muda com o ângulo de flexão — é isso que o exame em 0° e 30° explora.",
    tags: ["LCM superficial", "LCM profundo", "ligamento oblíquo posterior", "canto posteromedial", "semimembranáceo", "LCL", "poplíteo", "ligamento popliteofibular", "canto posterolateral", "trato iliotibial", "ligamento anterolateral", "camadas de Warren e Marshall", "Seebacher"],
    secoes: [
      {
        t: "Lado medial — as três camadas (Warren e Marshall)",
        tabela: {
          cab: ["Camada", "Conteúdo", "Pontos práticos"],
          linhas: [
            ["1 (superficial)", "Fáscia do sartório (fáscia crural); o sartório insere-se nessa fáscia, sem tendão distinto", "Grácil e semitendíneo correm entre as camadas 1 e 2 — plano de coleta dos flexores"],
            ["2", "LCM superficial (fibras paralelas anteriores e oblíquas posteriores); anteriormente se divide: parte vai ao retináculo, parte forma o LPFM", "O LCM superficial é exposto rebatendo a camada 1 por incisão posterior às fibras paralelas"],
            ["3 (profunda)", "Cápsula; espessa-se como LCM profundo (meniscofemoral e meniscotibial/coronário)", "Separável da camada 2, exceto junto à patela, onde é muito fina"],
          ],
        },
        itens: [
          "Posteriormente, as camadas 2 e 3 fundem-se para formar a cápsula posteromedial, reforçada pelo semimembranáceo.",
          "Cerca de 1 cm anterior ao LCM superficial, a camada 1 funde-se com a porção anterior da camada 2 e com o retináculo medial.",
        ],
        figs: ["INSALL Fig. 1.62", "INSALL Fig. 1.64", "INSALL Fig. 1.66", "INSALL Fig. 11.1"],
      },
      {
        t: "LCM superficial e profundo",
        itens: [
          "LCM superficial nasce do sulco do epicôndilo medial; fibras paralelas descem até a face medial da tíbia, inserção ampla imediatamente posterior à pata de ganso (INSALL cap. 1: em média 4,6 cm abaixo da superfície articular).",
          "Fibras paralelas: tensas de 0° a 90°, máximas entre 45° e 90°; em extensão relaxam e as posteriores se tensionam. A origem oval explica o deslizamento das fibras com a flexão.",
          "Restrição primária ao valgo em todos os ângulos, restrição à rotação externa e restrição fraca à translação anterior no joelho sem LCA. Seccionar as fibras paralelas aumenta a abertura em valgo e a rotação externa; seccionar cápsula, LCM profundo ou fibras oblíquas quase não altera a rotação.",
          "Com fibras paralelas íntegras, a abertura medial ao valgo é de 1–2 mm, máxima a 45°.",
          "Pico de tensão em valgo na extensão, junto à inserção femoral — explica a alta frequência de lesão proximal.",
          "LCM profundo: espessamento capsular curto do fêmur ao meio do menisco e à tíbia; estabilizador secundário fraco ao valgo. Anteriormente separado do superficial por uma bolsa; posteriormente funde-se a ele.",
          "RM: melhor no coronal, com axial complementar; laxidez do ligamento é sinal indireto de ruptura completa.",
        ],
        figs: ["INSALL Fig. 1.67", "INSALL Fig. 1.68", "INSALL Fig. 1.90", "INSALL Fig. 1.91"],
      },
      {
        t: "Canto posteromedial (CPM)",
        itens: [
          "Região entre a borda posterior das fibras longitudinais do LCM superficial e a borda medial do LCP. Cinco componentes: complexo do semimembranáceo, ligamento oblíquo posterior (LOP), ligamento poplíteo oblíquo (LPO), cápsula posteromedial e corno posterior do menisco medial.",
          "Semimembranáceo — cinco braços: direto (principal, no tubérculo posteromedial da tíbia), capsular, extensão ao LPO, anterior (refletido, sob o LCM superficial) e inferior (poplíteo, acima da inserção tibial do LCM). Na RM, o braço anterior em extensão pode dar artefato de ângulo mágico.",
          "LOP (de Winslow): borda anterior funde-se ao LCM superficial; três braços (superficial, tibial — o mais espesso e importante, capsular). Tenso em extensão, frouxo em flexão.",
          "LPO: expansão lateral do semimembranáceo cruzando a cápsula posterior até a região da fabela e cápsula posterolateral; limita a hiperextensão (papel contra o recurvato). A artéria poplítea repousa sobre ele.",
          "Funções do CPM: restringe rotação interna em todos os ângulos, rotação externa e translação anterior do platô medial; após lesão do LCM, o LOP assume carga em valgo e rotação externa. O corno posterior medial e o ligamento meniscotibial agem como 'freio'.",
          "Semimembranáceo é o principal estabilizador dinâmico do CPM; protege e traciona o corno posterior medial na flexão.",
          "Lesões do CPM não reconhecidas são causa de falha de enxertos de LCA e LCP.",
        ],
        figs: ["INSALL Fig. 1.69", "INSALL Fig. 11.3", "INSALL Fig. 11.12"],
      },
      {
        t: "Lado lateral — camadas (Seebacher) e trato iliotibial",
        itens: [
          "Camada 1: fáscia lata, TIT e bíceps femoral com sua expansão. Camada 2: retináculo do quadríceps (incompleto posteriormente). Camada 3: cápsula, com lâmina superficial (LCL e fabelofibular) e profunda (coronário e complexo arqueado); a genicular inferolateral corre entre as duas lâminas.",
          "TIT: espessamento da fáscia lata fixado ao septo intermuscular lateral e ao tubérculo de Gerdy (algumas fibras à TAT). Comporta-se como ligamento, não como tendão: a contração do tensor da fáscia lata e do glúteo máximo não se transmite à tíbia (Kaplan).",
          "Em extensão o TIT é estabilizador lateral importante; na flexão vai para trás e relaxa. Acima de cerca de 30° de flexão, o bíceps femoral passa a estabilizador lateral relevante.",
          "Retináculo lateral (Fulkerson): oblíquo superficial (do TIT à patela) e transverso profundo (banda epicondilopatelar, fibras transversas do TIT à patela e banda patelotibial); mais forte que o retináculo medial.",
        ],
        figs: ["INSALL Fig. 1.70", "INSALL Fig. 1.71", "INSALL Fig. 1.73", "INSALL Fig. 1.75"],
      },
      {
        t: "Canto posterolateral (CPL)",
        itens: [
          "Estruturas-chave: LCL (ligamento colateral fibular), tendão e músculo poplíteo, ligamento popliteofibular (LPF), cápsula posterolateral, ligamento fabelofibular e braço capsular da cabeça curta do bíceps.",
          "LCL: origem no epicôndilo lateral (posterior a ele, segundo INSALL cap. 10), trajeto posteroinferior, inserção numa pequena depressão na face lateral da cabeça da fíbula, misturando-se ao bíceps. Cordão; não se fixa ao menisco; superficial ao tendão poplíteo. Tenso em extensão e frouxo na flexão.",
          "Poplíteo: tendão intra-articular (dentro da cápsula, revestido de sinóvia), insere-se na metade proximal e quinto anterior do sulco poplíteo, anterior e distal ao LCL — distância entre as duas inserções femorais de 18,5 mm na ilustração de referência (OPTEC Fig. 24.9).",
          "LPF: da junção miotendínea do poplíteo à ponta e face medial do estiloide da fíbula; divisões anterior e posterior (posterior mais larga). Única estrutura ligamentar distinta que passa profunda à genicular inferolateral — marco útil.",
          "Bíceps femoral: tendão comum divide-se cerca de 1 cm acima da fíbula em braço direto (borda posterolateral da cabeça) e anterior (lateral ao LCL), com bursa constante entre braço anterior e LCL — via para achar o LCL na cirurgia.",
          "Ligamento fabelofibular: da fabela ao estiloide; a fabela óssea existe em 10–17% (até 21%) das pessoas (MRIK).",
          "Função conjunta (LCL, LCP e complexo poplíteo): resistir ao varo, à rotação externa da tíbia e à translação posterior; lesão gera instabilidade rotatória posterolateral.",
          "Lesões do CPL são frequentes em trauma agudo do joelho (até 21% na RM) e geralmente associadas a lesão de cruzado.",
        ],
        figs: ["INSALL Fig. 1.72", "INSALL Fig. 10.1", "INSALL Fig. 10.2", "OPTEC Fig. 24.9"],
      },
      {
        t: "Ligamento anterolateral (LAL)",
        itens: [
          "Espessamento distinto da camada 3; da região do epicôndilo lateral ao menisco lateral e à tíbia anterolateral, a meio caminho entre o tubérculo de Gerdy e a ponta da cabeça da fíbula.",
          "Tensiona-se na rotação interna, sobretudo acima de 30–35° de flexão.",
          "A fratura de Segond corresponde à avulsão óssea da inserção tibial do LAL (alguns autores incluem fibras posteriores do TIT no fragmento); forte associação com lesão do LCA.",
          "Identificação completa na RM 1,5 T é inconstante (11% a 72% em um estudo; 51% a 100% em outros); cortes coronais e reformatações oblíquas 3D ajudam.",
        ],
        figs: ["INSALL Fig. 1.71", "INSALL Fig. 10.10"],
      },
      {
        t: "Função conforme o ângulo de flexão",
        tabela: {
          cab: ["Ângulo / teste", "Estruturas principais", "Leitura clínica"],
          linhas: [
            ["Valgo em extensão", "LCM superficial + cápsula posteromedial/LOP (+ cruzados)", "Abertura em extensão = lesão do LCM associada a CPM e/ou cruzado"],
            ["Valgo a 30°", "LCM superficial isolado (cápsula relaxada)", "Abertura só a 30° = lesão isolada do LCM"],
            ["Varo em extensão", "LCL + cápsula posterolateral (+ cruzados)", "Abertura em extensão = LCL/CPL + cruzado"],
            ["Varo a 30°", "LCL isolado", "Abertura só a 30° = LCL isolado"],
            ["Dial test a 30°", "CPL", "> 15° de assimetria só a 30° = CPL isolado"],
            ["Dial test a 30° e 90°", "CPL + LCP", "Assimetria nos dois ângulos = lesão combinada"],
            ["Gaveta posterior grau 3", "LCP + CPL", "> 12 mm de diferença sugere lesão combinada"],
            ["Rotação interna a > 30°", "LAL, TIT", "Pivot shift residual após LCA pode envolver estruturas anterolaterais"],
          ],
        },
        figs: ["INSALL Fig. 3.16", "INSALL Fig. 3.17", "OPTEC Fig. 24.1", "OPTEC Fig. 24.2"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Origem femoral do ligamento oblíquo posterior",
        texto:
          "O INSALL cap. 1 descreve as fibras oblíquas posteriores do LCM superficial partindo do epicôndilo medial; o INSALL cap. 11 situa a origem do LOP no tubérculo do adutor. O cap. 11 ainda lembra que alguns autores consideram o LOP parte do LCM e outros o incluem na cápsula posteromedial. Na reconstrução, siga a referência da técnica escolhida e confirme com radioscopia.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Distância da inserção tibial do LCM superficial",
        texto:
          "INSALL cap. 1: em média 4,6 cm abaixo da superfície articular. INSALL cap. 170: inserção ampla cerca de 3 cm distal à linha articular. ESSENT: 'logo proximal à pata de ganso', enquanto o INSALL cap. 1 a coloca imediatamente posterior à inserção anserina. A inserção é ampla; trate esses valores como faixas.",
        fontes: ["INSALL", "ESSENT"],
      },
      {
        tipo: "diverge",
        tema: "Origem femoral do LAL",
        texto:
          "INSALL cap. 1 (Claes): origem na proeminência do epicôndilo lateral, imediatamente anterior à do LCL. INSALL cap. 10: posterior e proximal à fixação do LCL, reconhecendo que o ponto é debatido e que a expansão fascial anterior pode ter confundido estudos antigos.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Termo 'ligamento arqueado'",
        texto:
          "O INSALL cap. 1 ainda descreve o ligamento arqueado e suas variações (com e sem fabela). O INSALL cap. 10, com LaPrade, recomenda abandonar o termo: na maioria das descrições ele corresponde ao ligamento popliteofibular, ao fabelofibular ou ao braço capsular da cabeça curta do bíceps. Descreva cada estrutura pelo nome.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Estrutura mais importante do CPL",
        texto:
          "MRIK chama o ligamento popliteofibular de estabilizador isolado mais importante do CPL; o INSALL cap. 10 destaca o LCL e o complexo musculotendíneo poplíteo (que inclui o LPF) como os mais importantes. Na prática, a reconstrução anatômica trata LCL, poplíteo e LPF em conjunto.",
        fontes: ["MRIK", "INSALL"],
      },
    ],
    manejo: [
      "Pergunte pelo mecanismo: valgo puro (LCM), trauma anteromedial em extensão ou varo/hiperextensão (CPL), torção com pivô (LCA ± LAL).",
      "Palpe a origem (epicôndilo medial) e a inserção tibial do LCM; dor proximal é a mais comum.",
      "Faça varo e valgo em 0° e 30°; dial test em decúbito ventral a 30° e 90°; gaveta posterolateral, recurvato em rotação externa e pivot shift reverso; observe impulso em varo na marcha nos casos crônicos.",
      "Palpe o LCL com o joelho em 'figura 4' — cordão nítido entre epicôndilo e cabeça da fíbula.",
      "Verifique sempre a sensibilidade e a força do nervo fibular comum (dorsiflexão do tornozelo e do hálux) nas lesões laterais.",
      "Peça RM; nas lesões laterais duvidosas, use radiografia sob estresse (abertura lateral > 4 mm em relação ao outro lado sugere LCL/CPL).",
      "Nas lesões crônicas do CPL, peça panorâmica com carga: varo do membro pode exigir osteotomia antes ou junto da reconstrução.",
      "Lesão isolada do LCM costuma ser não cirúrgica; lesões multiligamentares e do CPL agudas devem ser encaminhadas cedo ao cirurgião de joelho.",
    ],
    orientacoes: {
      pode: [
        "Faça: na via lateral, identifique o nervo fibular comum em tecido normal, proximal à lesão, e acompanhe-o ao redor do colo da fíbula.",
        "Faça: use as duas janelas laterais (no terço posterior do TIT para o epicôndilo; entre TIT e bíceps para poplíteo, LPF e LCL).",
        "Faça: na liberação medial da ATJ, eleve LCM profundo e superficial subperiostealmente como envelope contínuo.",
        "Faça: um ponto de reparo no LCL ajuda a localizar sua inserção femoral.",
      ],
      naoPode: [
        "Evite: sair do plano subperiosteal ao elevar o LCM superficial — risco de transecção.",
        "Evite: lesar o LCM com a serra no corte tibial ou na ressecção do menisco medial.",
        "Evite: liberar demais a goteira lateral ou a cápsula posterolateral — o LCL e o nervo fibular ficam vulneráveis.",
        "Evite: aprisionar o nervo fibular ao reparar bíceps e LCL na cabeça da fíbula.",
      ],
      fisioterapia: [
        "Nas lesões do LCM tratadas sem cirurgia, ganho de ADM precoce com proteção contra valgo.",
        "Fortaleça isquiotibiais mediais (semimembranáceo) e bíceps como estabilizadores dinâmicos do CPM e do CPL.",
        "No CPL reconstruído, evite exercícios de isquiotibiais contra resistência na fase inicial, para não tracionar o reparo do bíceps.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 1 (Anatomia), pp. PDF 134–148, 164–167" },
      { f: "INSALL", ref: "cap. 3 (Exame clínico)" },
      { f: "INSALL", ref: "cap. 10 (Estruturas de suporte lateral)" },
      { f: "INSALL", ref: "cap. 11 (Estruturas de suporte medial e CPM)" },
      { f: "INSALL", ref: "cap. 170 (Acessos estendidos — anatomia regional)" },
      { f: "OPTEC", ref: "proc. 24 (Reparo e reconstrução do CPL)" },
      { f: "ESSENT", ref: "cap. 1 (Anatomia)" },
      { f: "MRIK", ref: "cap. Anatomy e cap. Posterolateral corner" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. APARELHO EXTENSOR E PATELOFEMORAL
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "j-anat-extensor",
    regiao: "joelho",
    aba: "anatomia",
    grupo: "Anatomia",
    titulo: "Aparelho extensor e articulação patelofemoral",
    resumo:
      "Quadríceps, tendão quadricipital, patela, tendão patelar e retináculos formam uma unidade cuja estabilidade depende de tecidos moles nos primeiros 30° e da tróclea a partir daí. O LPFM é a principal restrição à luxação lateral no início da flexão. Altura patelar, displasia troclear e TA-GT são os fatores anatômicos que mais pesam.",
    tags: ["quadríceps", "VMO", "tendão quadricipital", "tendão patelar", "retináculo medial", "retináculo lateral", "LPFM", "tróclea", "displasia troclear", "TA-GT", "Insall-Salvati", "ângulo Q", "cinemática patelar"],
    secoes: [
      {
        t: "Quadríceps e tendão quadricipital",
        itens: [
          "Quatro ventres (reto femoral, vasto lateral, vasto medial, vasto intermédio) e tendão comum. Reto femoral ≈ 15% da área de secção do grupo; torna-se tendão 5–8 cm acima do polo superior da patela.",
          "Tendão descrito como trilaminar: reto femoral (superficial), vastos medial e lateral (intermediária), vasto intermédio (profunda) — na prática, organização mais variável; na RM sagital pode parecer estriado.",
          "Reto e intermédio inserem-se quase perpendicularmente no polo superior; vasto medial em média a 50–55° (28–70°) e vasto lateral a ≈ 14° (6–45°) em relação ao eixo.",
          "Inserção tendínea do vasto medial em média a 50% do comprimento da patela; em ≈ 25% dos pacientes vai além de 60%. Por isso, artrotomia que se estende acima do meio da patela não é, a rigor, 'poupadora do quadríceps'.",
          "Espessura do tendão quadricipital ≈ 8 mm no polo superior; zona hipovascular a 1–2 cm do polo superior (INSALL cap. 177).",
          "Ação fisiológica principal: desacelerar a flexão do joelho no início do apoio (contração excêntrica); todos os ventres pelo nervo femoral.",
          "Músculo articular do joelho: do fêmur anterior à bolsa suprapatelar, impede que ela se invagine sob a patela.",
        ],
        figs: ["INSALL Fig. 1.57", "INSALL Fig. 1.58", "INSALL Fig. 1.59"],
      },
      {
        t: "Tendão patelar",
        itens: [
          "Do ápice e margens da patela à TAT; ≈ 5 cm (INSALL cap. 1) ou 35–55 mm (INSALL cap. 177); espessura 4–7 mm e largura 20–30 mm distalmente.",
          "Fibras superficiais contínuas com o tendão quadricipital pela face anterior da patela.",
          "Separado da sinóvia pelo coxim adiposo infrapatelar (de Hoffa), ricamente vascularizado pelas geniculares, e da tíbia por bolsa (infrapatelar profunda).",
          "Vascularização: arcos anastomóticos medial e lateral (geniculares inferiores, genicular descendente, recorrente tibial anterior), com duas zonas (retropatelar e supratuberositária) que se encontram no terço médio.",
          "RM: sinal intermediário junto às inserções pode ser normal; descontinuidade focal ou sinal alto indicam lesão.",
        ],
        figs: ["INSALL Fig. 1.61"],
      },
      {
        t: "Retináculos e LPFM",
        itens: [
          "Retináculo medial: complexo de ligamentos patelotibial, patelomeniscal e patelofemoral medial (LPFM), com expansão do vasto medial.",
          "LPFM (camada 2 medial): origem larga nos dois terços superiores da borda medial da patela, parcialmente aderido à face profunda do VMO; inserção femoral estreita, o que predispõe à lesão nesse ponto.",
          "Inserção femoral do LPFM: no INSALL cap. 12, posterior ao epicôndilo medial e distal ao tubérculo do adutor, com fibras transversas de um sulco ósseo entre ambos e fibras oblíquas da borda do LCM (Baldwin); no MRIK, entre o tubérculo do adutor e a origem do LCM.",
          "LPFM é a maior restrição de partes moles nos primeiros 20–30° de flexão, com 50% a 60% da força contra a luxação lateral; o patelomeniscal e fibras retinaculares contribuem com 10% a 20%.",
          "Lesado em ≈ 97% das luxações agudas da patela (INSALL cap. 12); 86% a 100% na RM (MRIK). Locais mais comuns: avulsão femoral e lesão junto à inserção femoral; também na patela.",
          "Retináculo lateral: oblíquo superficial e transverso profundo (banda epicondilopatelar, fibras transversas do TIT à patela, banda patelotibial); mais forte que o medial. Irrigado quase só pelas geniculares laterais.",
        ],
        figs: ["INSALL Fig. 1.65", "INSALL Fig. 1.73", "INSALL Fig. 12.1"],
      },
      {
        t: "Tróclea e cinemática patelar",
        itens: [
          "Até ≈ 30°, a patela depende de partes moles (LPFM, VMO); acima de 30°, a tróclea é a principal restrição ao deslocamento lateral.",
          "Encaixe patela-tróclea entre 10° e 30° de flexão (INSALL cap. 3; MRIK 0°–30°); em extensão completa, contato da crista mediana e faceta lateral com a vertente lateral do sulco.",
          "Ângulo Q médio 14° ± 3° em homens e 17° ± 3° em mulheres, medido em pé com quadril e joelho estendidos; acima de 20° é excessivo. Diminui com flexão (rotação interna da tíbia) e aumenta com anteversão femoral e torção tibial externa.",
          "Lábio lateral da tróclea, fibras horizontais do VMO e retináculo medial resistem à tendência valgizante.",
          "Sinal do J: lateralização excessiva em extensão completa, observada na subluxação lateral.",
        ],
        figs: ["INSALL Fig. 1.60", "INSALL Fig. 3.7", "INSALL Fig. 3.8"],
      },
      {
        t: "Medidas de imagem da instabilidade patelar",
        tabela: {
          cab: ["Medida", "Valor de referência na fonte", "Observação"],
          linhas: [
            ["Insall-Salvati (RX ou RM)", "> 1,3 = patela alta", "Validado na RM"],
            ["Profundidade do sulco troclear (3 cm acima da interlinha, RM)", "< 3 mm = displasia (S 100%, E 96%)", "Pfirrmann"],
            ["Proeminência troclear ventral (sagital)", "> 8 mm (S 75%, E 83%)", "—"],
            ["Razão faceta medial/lateral (3 cm acima)", "< 0,4 (S 100%, E 96%)", "Assimetria troclear"],
            ["Ângulo de inclinação troclear lateral (porção mais proximal)", "≤ 11° (S 93%, E 87%)", "Carrillon"],
            ["Lateralização patelar", "> 6 mm em relação ao côndilo lateral (S 75%, E 83%)", "—"],
            ["TA-GT (TT-TG)", "> 20 mm na luxação recorrente", "Dejour; TC ou RM em extensão"],
            ["Perfil verdadeiro", "Sinal do cruzamento, duplo contorno, esporão supratroclear", "Rotação < 5° já gera falso-positivo/negativo"],
          ],
        },
        itens: [
          "Displasia troclear em ≈ 96% dos pacientes com instabilidade patelar (INSALL cap. 12).",
          "Fatores de risco adicionais: morfologia patelar anormal, ângulo Q aumentado com TAT lateralizada, valgo, hipoplasia do vasto medial, hiperfrouxidão, rotação externa da tíbia, pronação subtalar e anteversão femoral aumentada.",
          "A axial a 30° subestima a displasia, mais evidente na tróclea proximal.",
        ],
        figs: ["INSALL Fig. 12.6"],
      },
      {
        t: "Vascularização da patela (aplicação cirúrgica)",
        itens: [
          "Anel peripatelar formado pelas geniculares, genicular descendente e recorrente tibial anterior; segundo Scapinelli, 9 a 12 artérias nutrientes entram principalmente pelo polo inferior e pelo terço médio da face anterior.",
          "A artrotomia medial interrompe os vasos mediais; liberação lateral, meniscectomia lateral (genicular inferolateral) e ressecção do coxim (recorrente tibial anterior) cortam o restante — risco de osteonecrose patelar quando os dois lados são violados.",
          "A genicular superolateral corre horizontalmente na extremidade distal do ventre do vasto lateral; na revisão, costuma estar 1–2 cm distal ao topo do componente femoral (MASTER cap. 4).",
        ],
        figs: ["INSALL Fig. 1.88", "INSALL Fig. 170.2"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Ponto de inserção femoral do LPFM",
        texto:
          "INSALL cap. 1 apresenta o ponto como controverso (logo distal ao tubérculo do adutor, porção anterior ou posterior do epicôndilo, ou o LCM). INSALL cap. 12 e MRIK convergem para a região entre o tubérculo do adutor e o epicôndilo medial/origem do LCM, posterior ao epicôndilo. Na reconstrução, confirme por radioscopia em perfil verdadeiro.",
        fontes: ["INSALL", "MRIK"],
      },
      {
        tipo: "concorda",
        tema: "LPFM na luxação aguda da patela",
        texto: "INSALL (≈ 97%) e MRIK (86–100% na RM) concordam que a luxação lateral aguda quase sempre lesa o LPFM/retináculo medial.",
        fontes: ["INSALL", "MRIK"],
      },
      {
        tipo: "concorda",
        tema: "Ângulo Q",
        texto: "INSALL cap. 1 (14° e 17°) e cap. 3 (14° ± 3° e 17° ± 3°, excessivo acima de 20°) trazem os mesmos valores médios por sexo.",
        fontes: ["INSALL"],
      },
    ],
    manejo: [
      "Inspecione o trofismo do VMO e meça a circunferência da coxa 10 cm acima da patela, comparando os lados.",
      "Meça o ângulo Q em pé, joelho estendido; observe o trajeto patelar (sinal do J).",
      "Avalie inclinação (não passar do neutro sugere retináculo lateral tenso), deslizamento a 20–30° (normal até dois quadrantes; menos de um quadrante medial = retináculo lateral tenso) e apreensão a 20–30°.",
      "Palpe facetas, retináculos, polos patelares e TAT; dor no polo inferior sugere tendinopatia patelar.",
      "Radiografias: perfil verdadeiro (displasia e altura), axial e AP; RM ou TC para TA-GT, profundidade troclear e lesões osteocondrais.",
      "Após primeira luxação, procure na RM edema ósseo na borda medial da patela e no côndilo lateral, lesão do LPFM (sítio) e fragmento osteocondral.",
      "Decida a abordagem pelos fatores anatômicos: LPFM isolado quando altura, tróclea e TA-GT são aceitáveis; corrija os demais quando alterados.",
      "Encaminhe ao cirurgião de joelho na presença de fragmento osteocondral ou instabilidade recorrente.",
    ],
    orientacoes: {
      pode: [
        "Faça: na artrotomia medial, deixe um pequeno coto de tendão no vasto intermédio/borda medial para o fechamento.",
        "Faça: subluxe a patela em vez de evertê-la sempre que possível.",
        "Faça: na liberação lateral, prefira a via intra-articular de distal para proximal, preservando a genicular superolateral.",
        "Faça: na reconstrução do LPFM, posicione o túnel femoral com controle radioscópico.",
      ],
      naoPode: [
        "Evite: artrotomia lateral e medial no mesmo joelho sem considerar a irrigação patelar.",
        "Evite: chamar de 'poupadora do quadríceps' uma artrotomia que sobe além do meio da patela.",
        "Evite: excisão rotineira do coxim de Hoffa sem necessidade (vascularização do tendão e dor anterior).",
      ],
      fisioterapia: [
        "Isometria de quadríceps e elevação da perna estendida com o joelho travado em extensão: ativam o quadríceps sem carga patelofemoral.",
        "Fortalecimento seletivo do VMO foi proposto para dor e subluxação patelofemoral.",
        "Prefira cadeia cinética fechada em arcos de maior área de contato; evite extensão terminal contra resistência em cadeia aberta na dor patelofemoral.",
        "Controle precoce do derrame para evitar inibição reflexa do quadríceps.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 1 (Anatomia), pp. PDF 89–91, 128–137, 144–147, 160–162" },
      { f: "INSALL", ref: "cap. 3 (Exame clínico)" },
      { f: "INSALL", ref: "cap. 12 (Imagem do mecanismo extensor)" },
      { f: "INSALL", ref: "cap. 170 (Acessos estendidos — irrigação patelar)" },
      { f: "INSALL", ref: "cap. 177 (Ruptura do mecanismo extensor após ATJ — anatomia)" },
      { f: "MRIK", ref: "cap. Patellofemoral joint (MPFL e luxação lateral)" },
      { f: "MASTER", ref: "cap. 4 (Inversão patelar na revisão)" },
      { f: "ESSENT", ref: "cap. 1 (Anatomia)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. MÚSCULOS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "j-anat-musculos",
    regiao: "joelho",
    aba: "anatomia",
    grupo: "Anatomia",
    titulo: "Músculos do joelho: origem, inserção, ação, inervação e vascularização",
    resumo:
      "Quadríceps estende e desacelera a flexão; isquiotibiais, grácil, sartório, gastrocnêmio, poplíteo e plantar fletem e rodam. Vários deles são também estabilizadores dinâmicos de cantos e meniscos. A tabela reúne o que as fontes do site trazem; lacunas estão sinalizadas.",
    tags: ["quadríceps", "isquiotibiais", "semimembranáceo", "semitendíneo", "grácil", "sartório", "bíceps femoral", "poplíteo", "gastrocnêmio", "plantar", "trato iliotibial", "pata de ganso", "artérias geniculares", "inervação"],
    secoes: [
      {
        t: "Tabela de músculos",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação no joelho", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Reto femoral", "Duas cabeças: direta (espinha ilíaca anteroinferior) e refletida (sulco acima do acetábulo)", "Camada superficial do tendão quadricipital; base da patela e, via tendão patelar, TAT", "Extensão; também flete o quadril", "N. femoral (L2–L4)", "Ventre: não detalhado nas fontes. Tendão quadricipital: ramos descendentes da a. circunflexa femoral lateral, a. genicular descendente e geniculares superiores"],
            ["Vasto lateral", "Faixa da porção proximal da linha intertrocantérica até a metade da linha áspera (lábio lateral)", "Camada intermediária do tendão, borda superolateral da patela e retináculo lateral; fibras a ≈ 14°", "Extensão", "N. femoral (L2–L4)", "Sistema da a. circunflexa femoral lateral (perfurantes do vasto lateral); a. genicular superolateral corre na borda distal do ventre"],
            ["Vasto medial (incl. VMO)", "Lábio medial da linha áspera; fibras distais (VMO) a partir do tendão do adutor magno; forma a parede lateral do canal dos adutores", "Borda medial da patela (em média até 50% do comprimento) e retináculo medial; VMO a 50–55°", "Extensão; VMO resiste à lateralização patelar", "N. femoral (L2–L4)", "Ramo articular da a. genicular descendente corre dentro do vasto medial e une-se à rede peripatelar"],
            ["Vasto intermédio", "Faces anterior e lateral da diáfise femoral; mistura-se em parte ao vasto medial", "Camada profunda do tendão; polo superior da patela", "Extensão", "N. femoral (L2–L4)", "Não detalhada nas fontes (ver tendão quadricipital)"],
            ["Sartório", "Espinha ilíaca anterossuperior", "Pata de ganso superficial: expansão larga que se funde à fáscia (camada 1 medial), cobrindo grácil e semitendíneo", "Flexão e rotação interna (fraco)", "N. femoral (raízes do femoral: L2–L4)", "Contribuições da a. femoral superficial e/ou da a. poplítea distalmente"],
            ["Grácil", "Ramo púbico inferior (e ramo do ísquio)", "Face medial da tíbia proximal (pata de ganso), proximal ao semitendíneo", "Flexão; rotação interna em semiflexão", "N. obturatório, ramo anterior (raízes não informadas nas fontes)", "Contribuições da a. femoral superficial e/ou da a. poplítea distalmente"],
            ["Semitendíneo", "Tuberosidade isquiática (impressão inferomedial, junto à cabeça longa do bíceps)", "Pata de ganso, logo distal ao grácil; conjunto com largura média de 20 mm, início ≈ 19 mm distal e 22,5 mm medial ao ápice da TAT", "Flexão; rotação interna", "Divisão tibial do n. isquiático (L5, S1–S2)", "Não detalhada nas fontes"],
            ["Semimembranáceo", "Tuberosidade isquiática (impressão superolateral)", "Cinco braços: direto (tubérculo posteromedial da tíbia), capsular, LPO, anterior (sob o LCM superficial) e inferior; também à cápsula sobre o menisco medial", "Flexão; rotação interna; estabilizador dinâmico do CPM; traciona o corno posterior medial", "Divisão tibial do n. isquiático (L5, S1–S2)", "Não detalhada nas fontes"],
            ["Bíceps femoral — cabeça longa", "Tuberosidade isquiática (com o semitendíneo)", "Cabeça da fíbula (braços direto e anterior), com expansões ao TIT, à tíbia e à fáscia da perna", "Flexão; rotação externa da tíbia; estabilizador lateral acima de ≈ 30°", "Divisão tibial do n. isquiático (L5, S1–S2)", "Não detalhada nas fontes"],
            ["Bíceps femoral — cabeça curta", "Lábio lateral da linha áspera, linha supracondilar lateral e septo intermuscular lateral", "Cabeça da fíbula lateral ao estiloide; braço capsular (borda distal = lig. fabelofibular); confluência com TIT na tíbia", "Flexão; rotação externa; reforço capsular posterolateral", "N. fibular comum (L5, S1–S2)", "Não detalhada nas fontes"],
            ["Poplíteo", "Face posterior da tíbia proximal à linha do sóleo (dois terços mediais da área triangular)", "Tendão (≈ 2,5 cm) no sulco do côndilo lateral, anterior e distal ao LCL; fibras ao menisco lateral e à fíbula (via LPF)", "Destrava o joelho (rotação externa do fêmur com pé fixo); controla o menisco lateral; estabilizador do CPL", "N. tibial, entrando pela face profunda (raízes não informadas nas fontes)", "Não detalhada nas fontes"],
            ["Gastrocnêmio — cabeça medial", "Superfície poplítea do fêmur e face posterior do côndilo medial (porção tendinosa junto ao LCM)", "Tendão calcâneo (com o sóleo)", "Flexão (secundária); flexão plantar", "N. tibial (S1–S2)", "A. sural medial (pedículo dominante; percorre 2–5 cm antes de entrar no músculo)"],
            ["Gastrocnêmio — cabeça lateral", "Face lateral do côndilo lateral (origem predominantemente muscular); pode conter a fabela", "Tendão calcâneo", "Flexão (secundária); flexão plantar; rotação externa", "N. tibial (S1–S2)", "A. sural lateral (pedículo dominante)"],
            ["Plantar", "Linha supracondilar lateral e ligamento poplíteo oblíquo", "Tendão longo e fino à borda medial do tendão calcâneo ou ao calcâneo", "Flexor fraco do joelho; flexão plantar", "N. tibial (raízes não informadas nas fontes)", "Não detalhada nas fontes; ausente em ≈ 7%"],
            ["Tensor da fáscia lata / trato iliotibial", "TFL: região da espinha ilíaca anterossuperior (anatomia clássica; não descrita nas fontes). TIT: fáscia lata, fixa ao septo intermuscular lateral", "Tubérculo de Gerdy (algumas fibras à TAT); retináculo lateral", "TIT funciona como ligamento lateral em extensão; não transmite à tíbia a contração do TFL (Kaplan)", "TFL: n. glúteo superior (anatomia clássica; raízes não informadas nas fontes)", "Não detalhada nas fontes"],
          ],
        },
        figs: ["INSALL Fig. 1.57", "INSALL Fig. 1.77", "INSALL Fig. 1.78", "MRIK Tab. músculos do joelho (cap. Anatomy)"],
      },
      {
        t: "Ações em conjunto",
        itens: [
          "Flexão: isquiotibiais e bíceps; secundariamente gastrocnêmio, poplíteo, grácil, sartório e plantar. Limitada pelo contato de partes moles posteriores.",
          "Extensão: quadríceps; a rotação terminal (screw-home) é passiva.",
          "Rotação ativa: apenas a rotação externa do fêmur que destrava o joelho (poplíteo). Sartório, grácil e isquiotibiais são rotadores fracos; rotadores laterais: bíceps, cabeça lateral do gastrocnêmio e plantar (MRIK).",
          "Estabilização dinâmica: semimembranáceo (CPM e corno posterior medial), bíceps (lado lateral em flexão), poplíteo (CPL e menisco lateral), VMO (patela).",
        ],
      },
      {
        t: "Pata de ganso",
        itens: [
          "Pata de ganso superficial: sartório (mais superficial, expansão que cobre os outros dois), grácil e semitendíneo, na face anteromedial da tíbia proximal; o semitendíneo insere-se logo distal ao grácil.",
          "Grácil e semitendíneo correm entre as camadas 1 e 2 mediais; à palpação com o joelho fletido, o grácil fica medial ao semitendíneo.",
          "Pata de ganso profunda: termo usado no MRIK para a inserção larga dos cinco braços do semimembranáceo no CPM.",
          "Bolsas: anserina entre os tendões e a tíbia; outra separa o LCM superficial dos tendões anserinos.",
          "Na coleta dos flexores: os tendões ficam sob a fáscia do sartório; o nervo safeno perfura a fáscia entre sartório e grácil e o ramo infrapatelar cruza a região — incisão e dissecção cuidadosas evitam neuroma e hipoestesia.",
          "Na ATJ e nas liberações mediais, a pata de ganso pode ser elevada com o LCM superficial como envelope; nos varos leves pode ser preservada.",
        ],
        figs: ["INSALL Fig. 1.63", "INSALL Fig. 1.44", "MRIK Fig. 3 (pes anserinus superficialis)"],
      },
      {
        t: "Anel arterial periarticular (artérias geniculares)",
        itens: [
          "A. genicular descendente (da femoral, antes do hiato dos adutores): ramo safeno (acompanha o nervo safeno e anastomosa-se com a genicular inferomedial), ramo articular (dentro do vasto medial, à rede peripatelar) e ramo profundo oblíquo (fêmur supracondilar).",
          "A. poplítea dá cinco ramos articulares: geniculares superomedial e superolateral (da face posterior, contornam o fêmur logo acima dos côndilos), média (da face anterior, perfura o LPO até cápsula, cruzados e cornos posteriores) e inferomedial e inferolateral (abaixo da interlinha).",
          "Superolateral: passa profunda ao tendão do bíceps e anastomosa-se com o ramo descendente da circunflexa femoral lateral. Superomedial: profunda ao semimembranáceo e ao semitendíneo, proximal à origem da cabeça medial do gastrocnêmio.",
          "Inferolateral: junto à interlinha lateral, profunda ao LCL, proximal à cabeça da fíbula, entre as lâminas da camada 3 — referência do CPL (o LPF passa profundo a ela, o LAL superficial).",
          "Inferomedial: cerca de dois dedos abaixo da interlinha medial, profunda ao LCM; segundo o INSALL cap. 59, passa sob a cabeça medial do gastrocnêmio a 2–3 mm da borda superior do poplíteo.",
          "Anastomose anterior: quatro geniculares, genicular descendente, ramo descendente da circunflexa femoral lateral e recorrentes da tibial anterior — liga a femoral à poplítea e à tibial anterior e forma o círculo peripatelar.",
          "A. surais (medial e lateral) saem perto da genicular média e irrigam as cabeças do gastrocnêmio e a pele.",
          "Meniscos: plexo perimeniscal com predomínio das geniculares laterais; só a periferia é irrigada.",
          "Pele anterior: irrigação predominantemente medial (a. safena e genicular descendente), em plexo logo acima da fáscia profunda.",
        ],
        figs: ["INSALL Fig. 1.83", "INSALL Fig. 1.84", "INSALL Fig. 1.85", "INSALL Fig. 1.87", "INSALL Fig. 1.88"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Inervação dos isquiotibiais e do bíceps",
        texto:
          "INSALL cap. 1, ESSENT cap. 1 e MRIK concordam: semitendíneo, semimembranáceo e cabeça longa do bíceps pela divisão tibial do isquiático; cabeça curta pelo fibular comum. O ESSENT é a única fonte do site que informa as raízes (L5, S1–S2); para o quadríceps, L2–L4, e para o gastrocnêmio, S1–S2.",
        fontes: ["INSALL", "ESSENT", "MRIK"],
      },
      {
        tipo: "diverge",
        tema: "Inserção do sartório",
        texto:
          "O INSALL cap. 1 afirma que o sartório não tem inserção distinta na tíbia e se funde à camada 1 medial. O MRIK descreve uma aponeurose larga que se insere na face medial do côndilo tibial medial, à frente do grácil e do semitendíneo. São descrições compatíveis (inserção aponeurótica difusa), mas importam na coleta de enxerto: o sartório raramente oferece tendão individualizado.",
        fontes: ["INSALL", "MRIK"],
      },
    ],
    manejo: [
      "Inspecione e meça o trofismo do quadríceps (10 cm acima da patela) e da panturrilha; compare os lados.",
      "Teste a força do quadríceps (extensão ativa completa; procure déficit de extensão ativa) e dos flexores em decúbito ventral.",
      "Palpe com o joelho fletido: tendão do bíceps lateral subcutâneo; medialmente, semitendíneo e, medial a ele, o grácil.",
      "Bursite anserina: dor focal na face anteromedial da tíbia proximal, abaixo da interlinha — diferencie de lesão meniscal medial e de fratura por insuficiência.",
      "Infiltração na bursa anserina: ponto doloroso distal à interlinha, sobre os tendões; agulha rasa, evitando o trajeto do ramo infrapatelar do safeno.",
      "Dor na fossa poplítea com massa: pense em cisto de Baker (bolsa entre semimembranáceo e cabeça medial do gastrocnêmio comunica com a articulação em ≈ 50% das pessoas).",
      "Avalie sempre pulsos distais e nervo fibular comum quando houver trauma lateral ou cirurgia prévia.",
    ],
    orientacoes: {
      pode: [
        "Faça: na coleta dos flexores, abra a fáscia do sartório e libere as bandas acessórias do semitendíneo antes de usar o extrator.",
        "Faça: preserve a a. genicular descendente e os ramos do safeno na região do tubérculo do adutor.",
        "Faça: lembre que o retalho de gastrocnêmio medial (a. sural medial) é a primeira opção para cobertura anteromedial.",
      ],
      naoPode: [
        "Evite: dissecção cortante longa dentro do vasto medial (risco de desnervação do VMO).",
        "Evite: lesar a genicular inferolateral na meniscectomia lateral ou na abordagem do CPL sem necessidade.",
        "Evite: confundir o tendão do grácil com o do semitendíneo na coleta (o grácil é proximal e medial).",
      ],
      fisioterapia: [
        "Isometria de quadríceps e elevação da perna estendida desde o pós-operatório imediato, com ênfase no VMO.",
        "Controle do derrame (crioterapia, compressão) para reduzir a inibição reflexa do quadríceps.",
        "Fortalecimento de isquiotibiais e glúteos como estabilizadores dinâmicos, sobretudo após LCA.",
        "Alongamento de isquiotibiais e do TIT nas síndromes de atrito e na dor patelofemoral com retináculo lateral tenso.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 1 (Anatomia), pp. PDF 128–151, 156–162, 168" },
      { f: "INSALL", ref: "cap. 59 (LCP — vasos posteromediais)" },
      { f: "INSALL", ref: "cap. 107 (A ferida problemática — retalhos)" },
      { f: "INSALL", ref: "cap. 122 (Osteotomia — via lateral do fêmur)" },
      { f: "INSALL", ref: "cap. 170 (Acessos estendidos)" },
      { f: "INSALL", ref: "cap. 177 (Mecanismo extensor — vascularização)" },
      { f: "ESSENT", ref: "cap. 1 (Anatomia — inervação com raízes)" },
      { f: "MRIK", ref: "cap. Anatomy (músculos, pata de ganso, fossa poplítea)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. FEIXE NEUROVASCULAR E VIAS DE ACESSO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "j-anat-neurovascular-vias",
    regiao: "joelho",
    aba: "anatomia",
    grupo: "Anatomia",
    titulo: "Feixe neurovascular e riscos nas vias de acesso",
    resumo:
      "A artéria poplítea é fixa no hiato dos adutores e na arcada do sóleo e fica rente à cápsula posterior — risco no trauma, na ATJ e nos túneis do LCP. O nervo fibular comum contorna o colo da fíbula e o ramo infrapatelar do safeno cruza toda incisão anterior. Para cada via há estruturas previsíveis em risco e gestos simples de proteção.",
    tags: ["artéria poplítea", "veia poplítea", "nervo tibial", "nervo fibular comum", "nervo safeno", "ramo infrapatelar", "parapatelar medial", "subvasto", "midvasto", "trivetor", "quadríceps-sparing", "parapatelar lateral", "via posteromedial", "via posterolateral", "portais artroscópicos", "snip do quadríceps", "osteotomia da TAT", "V-Y"],
    secoes: [
      {
        t: "Fossa poplítea e feixe principal",
        itens: [
          "Limites: bíceps lateralmente; semimembranáceo e pata de ganso medialmente; cabeças do gastrocnêmio distalmente. Assoalho: superfície poplítea do fêmur, cápsula posterior/LPO e fáscia do poplíteo.",
          "Ao nível da interlinha, de medial para lateral: tendões anserinos, semimembranáceo, cabeça medial do gastrocnêmio, artéria, veia e nervo tibial, cabeça lateral do gastrocnêmio, bíceps.",
          "A. poplítea: continuação da femoral superficial após o hiato dos adutores (junção dos terços médio e inferior do fêmur); proximalmente separada do fêmur por gordura; na interlinha, apoiada diretamente no LPO; termina na borda inferior do poplíteo em tibiais anterior e posterior.",
          "É fixa proximalmente no hiato dos adutores e distalmente na arcada fibrosa do sóleo — por isso se lesa por estiramento na luxação do joelho.",
          "Estruturas imediatamente anteriores à artéria, de proximal para distal: fêmur, LPO e corno posterior do menisco lateral (INSALL cap. 170); a artéria tende a ficar discretamente lateral à linha média.",
          "Variação: divisão alta da poplítea (≥ 2 cm acima da borda do poplíteo) em ≈ 5–7%, com tibial anterior passando à frente do poplíteo em quase metade desses (INSALL cap. 59); MRIK cita ≈ 4% de tibial anterior proximal ao poplíteo.",
          "V. poplítea: entre artéria e nervo ao longo de toda a fossa.",
          "N. tibial: nasce do isquiático no ápice da fossa, mais superficial; na interlinha fica posterior à artéria — menos exposto que ela, que está colada à cápsula. Dá o sural, ramos para gastrocnêmio, plantar, sóleo e poplíteo, e o nervo articular posterior.",
          "N. fibular comum: segue a borda medial do bíceps, passa entre o tendão do bíceps e a cabeça lateral do gastrocnêmio, atrás da cabeça da fíbula, contorna o colo e perfura o fibular longo (túnel fibroso), dividindo-se em superficial e profundo.",
        ],
        figs: ["INSALL Fig. 1.76", "INSALL Fig. 1.81", "INSALL Fig. 1.82", "INSALL Fig. 1.83", "INSALL Fig. 63.1"],
      },
      {
        t: "Lesão vascular e neurológica no joelho luxado",
        itens: [
          "Incidência de lesão vascular na luxação do joelho: 3% a 18%; lesão nervosa ≈ 25% (fibular comum em 5% a 40%).",
          "Luxação anterior tende a lesão da íntima por estiramento; posterior, a transecção — mas o risco arterial é semelhante e a luxação que reduziu sozinha tem o mesmo risco.",
          "Atraso na revascularização além de 8 horas elevou a amputação de 13% para 86% em um estudo.",
          "Avaliação: pulsos pedioso e tibial posterior + índice tornozelo-braquial (ITB). ITB < 0,9 → arteriografia/angio-TC; ITB > 0,9 com exame normal → observação seriada ou duplex. Exclua TVP com ultrassom antes de cirurgia.",
          "O fibular comum fica fixo ao redor da cabeça da fíbula — maior risco com IMC alto, fratura da cabeça da fíbula e lesão vascular associada; ENMG só é útil após 2–3 semanas.",
        ],
        figs: ["INSALL Fig. 63.2", "INSALL Fig. 63.4"],
      },
      {
        t: "Nervos superficiais e pele",
        itens: [
          "N. safeno: da divisão posterior do femoral, percorre o canal dos adutores e perfura a fáscia entre sartório e grácil. O ramo infrapatelar cruza o sartório até o plexo patelar (cápsula anteromedial, tendão patelar e pele anteromedial); o ramo sartorial desce com a veia safena magna.",
          "Lesão do ramo infrapatelar em incisões anteriores e anteromediais gera área de hipoestesia ou disestesia anterolateral na tíbia proximal, às vezes definitiva — avise o paciente.",
          "Plexo patelar: ramos cutâneos da coxa (lateral, intermédio, medial) e infrapatelar do safeno, à frente da patela e do tendão patelar.",
          "Pele: irrigação vem sobretudo do lado medial e corre num plexo logo acima da fáscia profunda — disseque até a fáscia e evite retalhos subcutâneos amplos. Com várias incisões longitudinais, use a mais lateral; incisões transversas podem ser cruzadas em ângulo reto; cruzamentos oblíquos devem ficar acima de 60°.",
          "Zonas críticas de necrose: pele sobre a patela (bursa pré-patelar quase avascular) e platô anteromedial (tecido fino sobre pata de ganso e LCM). Falha de pele medial: retalho de gastrocnêmio medial.",
        ],
        figs: ["INSALL Fig. 1.79", "INSALL Fig. 1.80", "INSALL Fig. 149.1", "INSALL Fig. 170.1"],
      },
      {
        t: "Vias anteriores para artroplastia — o que está em risco",
        tabela: {
          cab: ["Via", "Trajeto", "Em risco", "Como proteger"],
          linhas: [
            ["Parapatelar medial", "Borda medial do tendão quadricipital, contorna a patela, borda medial do tendão patelar até a face medial da TAT", "Vasos peripatelares mediais (patela), corno anterior do menisco medial e ligamento intermeniscal, inserção do tendão patelar (avulsão), ramo infrapatelar do safeno", "Subluxar em vez de everter; estender a incisão do quadríceps ou elevar o tendão patelar subperiostealmente em 'casca de banana'; liberação medial subperiosteal para rodar a tíbia externamente; nunca avulsionar o tendão"],
            ["Subvasto", "Incisão na fáscia da borda inferior do vasto medial até o septo intermuscular; descola-se o vasto do septo de forma romba", "Conteúdo do canal dos adutores, a. genicular descendente e ramos, artérias septais e n. safeno junto ao tubérculo do adutor", "Dissecção romba e limitada; identificar com clareza a borda inferior do VMO; evitar em patela baixa e pouca mobilidade patelar"],
            ["Midvasto", "Divide o vasto medial no sentido das fibras a partir do canto superomedial da patela", "Inervação distal do VMO (ramos do femoral); a. genicular descendente", "Divisão cortante limitada (MASTER: até 4,5 cm da borda medial da patela); depois, se preciso, separação romba até a membrana vastoadutora, não além"],
            ["Trivetor (trivector-retaining)", "Secciona as fibras do VMO 1,5–2 cm medial ao tendão quadricipital, com joelho a 90–110° de flexão; segue 1 cm medial à patela e ao tendão", "Massa do VMO e reparo; mesmas estruturas mediais", "Incisar com o quadríceps tenso (joelho fletido); fechamento cuidadoso das camadas"],
            ["Quadríceps-sparing", "Artrotomia curta medial (ou lateral no valgo) sem violar o tendão quadricipital; instrumental de corte lateral", "Posicionamento de componentes (mais radiografias discrepantes), pele sob tensão", "Seleção de pacientes; converter para via padrão se necessário; alongar a pele quando a extremidade toma forma de 'U'"],
            ["Parapatelar lateral", "Da borda lateral do tendão quadricipital pela margem lateral da patela até 3 cm distal à TAT; pode exigir osteotomia fina da TAT", "Vasos laterais da patela (genicular superolateral), fechamento do defeito retinacular", "Manter dobradiça periosteal medial e coxim adiposo para fechar o defeito lateral; deixar aberto como liberação se preciso. Indicada no valgo fixo; contraindicação relativa no varo fixo"],
          ],
        },
        itens: [
          "Em todas as vias anteriores: afastador posterior (Aufranc ou similar) atrás do platô ao cortar a tíbia, e afastador fino medial protegendo o LCM.",
          "Na ressecção do LCP, o ponto mais seguro é a origem femoral (anterior); o LCP fica logo à frente da cápsula posterior e do feixe.",
          "Liberação capsular posterior deve ser medial e lateral, nunca central, porque a artéria está na linha média e colada à cápsula.",
          "Excesso de cimento na face posterior da tíbia também pode lesar a poplítea (mecânica ou térmica).",
          "Complicação vascular na ATJ: 0,03% a 0,2% dos casos (INSALL cap. 169).",
          "Nervo fibular na ATJ: em risco no triângulo entre tendão poplíteo, superfície de corte tibial e fibras mais posteriores do TIT durante a liberação posterolateral; distância média do nervo ao canto posterolateral da tíbia de 13,5 mm (INSALL cap. 169). Maior risco na correção de valgo e flexo graves.",
        ],
        figs: ["INSALL Fig. 149.3", "INSALL Fig. 149.5", "INSALL Fig. 149.14", "INSALL Fig. 149.15", "MASTER Fig. 2-1", "MASTER Fig. 2-10"],
      },
      {
        t: "Vias posteriores e acessórias",
        tabela: {
          cab: ["Via", "Trajeto / intervalo", "Em risco", "Como proteger"],
          linhas: [
            ["Posteromedial (reparo meniscal dentro-fora)", "Incisão de 3–4 cm atrás do LCM, joelho a 90°, um terço acima e dois terços abaixo da interlinha; abre a fáscia do sartório; intervalo entre semimembranáceo e LCM; descola a cabeça medial do gastrocnêmio da cápsula", "N. safeno e ramo infrapatelar, veia safena, feixe poplíteo", "Afastador poplíteo anterior ao gastrocnêmio; dissecção superficial cuidadosa; não abrir a cápsula"],
            ["Posterolateral (reparo meniscal dentro-fora)", "Incisão de 3–4 cm atrás do LCL, joelho a 90°; intervalo entre TIT e bíceps; descola a cabeça lateral do gastrocnêmio", "N. fibular comum (posterior ao bíceps)", "Manter-se anterior ao bíceps; afastador anterior ao gastrocnêmio"],
            ["Lateral para o CPL", "Incisão longitudinal de 15 cm anterior à cabeça da fíbula; janelas no terço posterior do TIT e entre TIT e bíceps", "N. fibular comum; genicular inferolateral", "Neurólise e proteção do nervo desde o início, em tecido sadio; cuidado com âncoras perto da superfície articular"],
            ["Posterior / posteromedial para o LCP (inlay)", "Decúbito lateral; incisão transversa na prega poplítea (ou curvilínea); mobiliza e rebate a cabeça medial do gastrocnêmio lateralmente; divide-se o poplíteo para expor a faceta do LCP", "A. e v. poplíteas, n. tibial; genicular inferomedial sob a cabeça medial do gastrocnêmio; variações de divisão alta", "Mobilizar totalmente a cabeça medial do gastrocnêmio para afastar o feixe; fios de Kirschner como afastadores; foco frontal"],
            ["Túnel femoral do LCP fora-dentro", "Incisão junto ao polo superior da patela, através do VMO ou por via subvasto", "Ramos do n. safeno", "Atenção à incisão e ao plano"],
          ],
        },
        figs: ["OPTEC Fig. 7.1", "OPTEC Fig. 7.2", "OPTEC Fig. 22.5", "OPTEC Fig. 24.11"],
      },
      {
        t: "Portais artroscópicos",
        tabela: {
          cab: ["Portal", "Localização", "Em risco / armadilha"],
          linhas: [
            ["Anterolateral (ótica)", "Recesso lateral, ≈ 10 mm abaixo do polo inferior da patela, junto à borda lateral do tendão patelar; considerar a altura patelar", "Corno anterior do menisco lateral se baixo demais; cartilagem com inserção brusca"],
            ["Anteromedial (trabalho)", "Recesso medial, ≈ 10 mm acima da interlinha e 5–10 mm medial ao tendão patelar; localizar com agulha 18G", "Corno anterior do menisco medial; convergência com o portal lateral se na mesma altura"],
            ["Anteromedial acessório", "≈ 1–2 cm medial e um pouco abaixo do anteromedial (LCA)", "Côndilo medial (ao fresar), menisco medial"],
            ["Superomedial / superolateral", "Dois a três dedos acima do polo superior da patela, sob o tendão, joelho estendido", "Pouco risco; útil para fluxo e trajeto patelar"],
            ["Posteromedial", "Atrás da origem do LCM, sobre a interlinha posteromedial, sob visão (ótica pela incisura, sob o LCP)", "N. e veia safenos (evitar dissecção cortante)"],
            ["Posterolateral", "Em 'figura 4', agulha atrás do LCL e à frente do tendão do bíceps", "N. fibular comum, logo posterior ao bíceps"],
            ["Transpatelar", "≈ 1 cm abaixo da patela, dividindo o tendão longitudinalmente", "Dor anterior e encurtamento do tendão"],
          ],
        },
        itens: [
          "Anestésico com epinefrina nos portais reduz sangramento; direcione instrumentos para a incisura.",
          "Em portais posteriores, penetrar o septo posterior de lateral para medial afasta o instrumento da artéria poplítea (ATLASARTRO).",
          "Zona lateral 'E' de Bennett e Sisto (com fibular comum e cabeça longa do bíceps) é insegura; portal lateral com joelho a 90° facilita o trocarte (OPTEC).",
          "Suporte de perna apertado demais age como garrote em cirurgias longas; tornozelo, fibular e calcanhar bem acolchoados.",
        ],
        figs: ["OPTEC Fig. 2.5", "OPTEC Fig. 2.6", "ATLASARTRO Fig. 1.10"],
      },
      {
        t: "Acessos estendidos de revisão",
        itens: [
          "Sequência: artrotomia parapatelar medial + sinovectomia e excisão de cicatriz (bolsa suprapatelar, goteiras, retropatelar, recesso anterior da tíbia) + liberação medial subperiosteal resolve a maioria; só então um acesso estendido.",
          "Inversão patelar (MASTER cap. 4): exposição sem violar o aparelho extensor em ≈ 95% das revisões da série dos autores; fio profilático no tendão patelar em muitos casos.",
          "Snip do quadríceps (Insall): prolonga a artrotomia no ápice do tendão em 45°, de distal-medial para proximal-lateral, na direção das fibras do vasto lateral. Mantenha ligação do tendão ao vasto lateral; o corte oblíquo permite reparo lado a lado (corte transverso = reparo término-terminal, risco de falha e déficit de extensão). Reabilitação como na artrotomia padrão; resultados semelhantes aos da artrotomia medial.",
          "V-Y / turndown do quadríceps (Coonse-Adams modificado): segunda incisão a 45° do ápice em direção distal-lateral, cruzando o retináculo lateral; o retalho triangular é rebatido. Pode ser reparado no lugar ou avançado em V-Y para alongar quadríceps curto (mais flexão, risco de déficit de extensão). Mantenha distância da genicular superolateral (cortar perto da inserção do vasto lateral) e da genicular inferolateral.",
          "Osteotomia da TAT: com a parapatelar medial; útil em patela baixa grave, rigidez e haste tibial a remover. Corte de medial para lateral, preservando a fáscia/epimísio lateral como dobradiça; degrau (step-cut) proximal impede a migração; extremidade distal afilada; a haste tibial deve ultrapassar a osteotomia. Fixação preferida com fios de cerclagem por dentro do canal (parafusos bicorticais em grande parte abandonados).",
          "Complicações da TAT: fragmentação, migração proximal (déficit de extensão), pseudoartrose, fratura da tíbia, lesão de estruturas posteriores por fios ou parafusos, material proeminente (remoção em 4% a 13%).",
          "Osteotomia do epicôndilo medial (MASTER cap. 1): libera a origem dos colaterais e do adutor magno numa lasca óssea, melhorando o acesso posterior em contraturas.",
          "Resultados comparados: turndown com pior KSS, menor ADM e maior déficit de extensão (≈ 4,5°) que a via convencional; TAT com déficit menor (≈ 1,5°), mas maior insatisfação em uma série (Barrack, INSALL cap. 170).",
        ],
        figs: ["INSALL Fig. 149.8", "INSALL Fig. 170.5", "INSALL Fig. 170.7", "INSALL Fig. 170.10", "MASTER Fig. 5-2", "MASTER Fig. 5-3"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Dimensões da osteotomia da TAT",
        texto:
          "INSALL cap. 149: fragmento trapezoidal de 5–8 cm, 2 cm de largura proximal e 1,5 cm distal. INSALL cap. 170: ≈ 2 cm de largura, 1 cm de espessura e 8–10 cm de comprimento. MASTER cap. 5: 6–8 cm, 2 cm de largura, espessura de 1 cm proximal afinando para 0,5 cm distal; MASTER cap. 1: 7–10 cm. Ponto comum: fragmento longo o bastante para consolidar, afilado distalmente e com haste que o ultrapasse.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Pós-operatório da osteotomia da TAT",
        texto:
          "INSALL cap. 149: modificar a reabilitação com período de carga parcial. INSALL cap. 170 (técnica de Whiteside, cerclagem): flexão livre e carga total, com mínimas mudanças. MASTER cap. 5: carga conforme tolerância em órtese articulada travada em extensão para marcha, flexão ativa até 90° e nada de extensão ativa ou elevação da perna estendida por 6 semanas.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Via midvasto e desnervação do VMO",
        texto:
          "INSALL cap. 149: a divisão do músculo fica bem longe do pedículo neurovascular. MASTER cap. 2: EMG mostrou desnervação do VMO em 43% após midvasto (Parentis), sem diferença funcional, e recomenda limitar a divisão cortante a 4,5 cm da borda medial da patela; o INSALL também alerta contra dissecção cortante proximal na midvasto limitada.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Eversão × subluxação da patela",
        texto:
          "INSALL cap. 149 cita estudo randomizado sem benefício precoce ou intermediário da subluxação sobre a eversão na ATJ primária. INSALL cap. 170 recomenda fortemente não everter na revisão, porque a eversão de rotina aumenta a necessidade de acessos estendidos e a tensão na inserção do tendão patelar.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Altura do portal posteromedial",
        texto:
          "OPTEC: localizar com agulha cerca de três dedos acima da interlinha posteromedial e um dedo atrás da origem do LCM. ATLASARTRO: 1 cm acima da interlinha, atrás do LCM. Em ambos, a posição final deve ser guiada pela agulha sob visão artroscópica (transiluminação).",
        fontes: ["OPTEC", "ATLASARTRO"],
      },
      {
        tipo: "diverge",
        tema: "Posição da veia poplítea",
        texto:
          "INSALL cap. 1: a veia entra lateral à artéria, cruza superficialmente e fica medial na parte inferior da fossa, sempre entre artéria e nervo. MRIK: a artéria entra medial à veia e, distalmente, a veia vai ficando posterior à artéria. Ambas concordam que a veia fica entre a artéria e o nervo tibial — o nervo é o mais superficial.",
        fontes: ["INSALL", "MRIK"],
      },
    ],
    manejo: [
      "Em todo trauma de alta energia do joelho ou suspeita de luxação (mesmo reduzida): pulsos, enchimento capilar e ITB; ITB < 0,9 → angio-TC ou arteriografia imediata.",
      "Documente antes de qualquer procedimento a função do fibular comum (dorsiflexão do tornozelo e do hálux, sensibilidade do primeiro espaço) e do tibial (flexão plantar, sensibilidade plantar).",
      "Planeje a incisão sobre as cicatrizes prévias: use a única existente; se várias longitudinais, a mais lateral; cruze transversas a 90°.",
      "No pré-operatório de revisão, avalie rigidez, patela baixa e qualidade da pele — preveem necessidade de snip, V-Y ou osteotomia da TAT.",
      "Avise o paciente sobre a hipoestesia anterolateral pelo ramo infrapatelar do safeno em incisões anteriores.",
      "Pacientes com valgo e flexo graves: risco maior de paralisia do fibular após ATJ — pós-operatório com joelho levemente fletido e checagem neurológica seriada.",
      "Na punção ou infiltração, prefira o acesso superolateral ou os recessos anteriores; evite a fossa poplítea e a região do colo da fíbula.",
      "Na suspeita de pseudoaneurisma ou fístula após ATJ (hemartrose recorrente), peça avaliação vascular.",
    ],
    orientacoes: {
      pode: [
        "Faça: disseque até a fáscia profunda e mantenha retalhos espessos; mínima elevação subcutânea.",
        "Faça: afastador posterior atrás do platô em todo corte tibial e na ressecção dos côndilos posteriores.",
        "Faça: libere a cápsula posterior pelos lados, longe da linha média.",
        "Faça: proteja o tendão patelar (subluxação, liberação medial, rotação externa da tíbia, fio profilático na revisão).",
        "Faça: identifique e proteja o fibular comum na via lateral e o safeno na posteromedial.",
        "Faça: no snip, corte oblíquo a 45° preservando a ligação do vasto lateral.",
        "Faça: na osteotomia da TAT, degrau proximal, extremidade afilada e cerclagem dentro do canal.",
      ],
      naoPode: [
        "Evite: avulsionar o tendão patelar ao fletir com a patela evertida.",
        "Evite: dissecção romba excessiva perto do tubérculo do adutor na via subvasto (canal dos adutores).",
        "Evite: ressecção central da cápsula posterior ou do LCP junto à tíbia.",
        "Evite: deixar cimento extruído na face posterior da tíbia.",
        "Evite: afastadores errantes ou dissecção lateral agressiva no valgo grave (nervo fibular).",
        "Evite: fios de cerclagem extraósseos em torno da tíbia posterior (risco ao feixe da perna).",
        "Evite: artrotomia lateral em joelho com artrotomia medial prévia sem considerar a irrigação patelar.",
      ],
      fisioterapia: [
        "Após snip do quadríceps: reabilitação como na artrotomia padrão.",
        "Após V-Y/turndown: proteger o reparo — flexão até o limite sem tensão observado na cirurgia, marcha com auxílio até recuperar o quadríceps (até cerca de 6 semanas); alguns autores evitam extensão ativa por 6 semanas.",
        "Após osteotomia da TAT: seguir o protocolo do cirurgião (ver divergência) — sem extensão ativa contra resistência até consolidação inicial.",
        "Isometria de quadríceps e mobilização da patela precoces para prevenir artrofibrose; monitore sinais de compressão do fibular (órteses e enfaixamentos sobre o colo da fíbula).",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 1 (Anatomia), pp. PDF 148–163" },
      { f: "INSALL", ref: "cap. 59 (LCP — anatomia vascular posteromedial)" },
      { f: "INSALL", ref: "cap. 63 (O joelho deslocado)" },
      { f: "INSALL", ref: "cap. 149 (Abordagens cirúrgicas na ATJ)" },
      { f: "INSALL", ref: "cap. 169 (Complicações da ATJ — vasculares e nervo fibular)" },
      { f: "INSALL", ref: "cap. 170 (Acessos estendidos para revisão)" },
      { f: "MASTER", ref: "caps. 1, 2, 3, 4 e 5 (vias medial, midvasto, subvasto, inversão patelar, osteotomia da TAT)" },
      { f: "OPTEC", ref: "proc. 2 (Artroscopia diagnóstica — portais)" },
      { f: "OPTEC", ref: "proc. 7 (Reparo meniscal dentro-fora — vias acessórias)" },
      { f: "OPTEC", ref: "proc. 22 (LCP — via posterior e túneis)" },
      { f: "OPTEC", ref: "proc. 24 (CPL — via lateral)" },
      { f: "ATLASARTRO", ref: "cap. 1 (Portais e anatomia artroscópica)" },
      { f: "MRIK", ref: "cap. Anatomy (fossa poplítea)" },
    ],
  },
];
