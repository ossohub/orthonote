import type { TemaAnat, TesteExame } from "../types";

// Coluna cervical/torácica ("cervical") e lombar/sacroilíaca ("toracolombar").
// Texto em palavras próprias; números só das fontes citadas em `fontes`/`fontesTexto`.
// figs: "<FONTE> p. <página do PDF>"; rótulo = letra citada no texto.

const NMSK9 = "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 9 (Clinical Anatomy of the Back), pp. 180–206";
const REIDER8 = "Reider — The Orthopaedic Physical Examination, 2ª ed. (2005), cap. 8 (Cervical and Thoracic Spine), pp. 297–333";
const REIDER9 = "Reider — The Orthopaedic Physical Examination, 2ª ed. (2005), cap. 9 (Lumbar Spine), pp. 335–360";
const AIDS = "O'Brien — Aids to the Examination of the Peripheral Nervous System, 6ª ed. (2023), Figs. 1–97 e tabelas pp. 64–66";
const NETTEREX3 = "Cleland, Koppenhaver & Su — Netter's Orthopaedic Clinical Examination, 3ª ed. (2016), cap. 3 (Cervical Spine), pp. 69–146";
const NETTEREX4 = "Cleland, Koppenhaver & Su — Netter's Orthopaedic Clinical Examination, 3ª ed. (2016), cap. 4 (Thoracolumbar Spine), pp. 147–220";
const NETTEREX5 = "Cleland, Koppenhaver & Su — Netter's Orthopaedic Clinical Examination, 3ª ed. (2016), cap. 5 (Sacroiliac Region), pp. 221–270";
const MIN3T = "Malanga & Nadler — The 3-Minute Musculoskeletal & Peripheral Nerve Exam (2009), caps. 3 e 7 (reflexos; tabelas de radiculopatia)";

export const TEMAS_COLUNA: TemaAnat[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. OSTEOLOGIA CERVICAL E TORÁCICA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-cervical-osteologia",
    regiao: "cervical",
    grupo: "Anatomia",
    titulo: "Coluna cervical e torácica: osteologia, articulações, ligamentos e discos",
    resumo: "C1–C2 são atípicas e concentram rotação e flexoextensão; C3–C7 têm uncinados, forames transversos e forames intervertebrais estreitos. A torácica é rígida pelas costelas. A raiz cervical sai acima da vértebra de mesmo número — a hérnia C5–C6 comprime C6.",
    tags: ["atlas", "áxis", "dens", "ligamento transverso", "alares", "uncovertebral", "Luschka", "forame transverso", "artéria vertebral", "tubérculo carotídeo", "vértebra proeminente", "faceta", "disco", "LLP", "ligamento amarelo", "nucal", "três colunas"],
    secoes: [
      {
        t: "Vértebras C3–C7",
        itens: [
          "Corpo pequeno (pouca carga); bordas laterais elevadas — processos uncinados — que formam com o corpo de cima as articulações uncovertebrais (de Luschka). Osteófitos uncovertebrais são a principal causa de estenose foraminal na espondilose (Fig. 1).",
          "Processo transverso com forame transverso (C1–C6) para artéria e veias vertebrais; tubérculos anterior e posterior separados pelo sulco do nervo espinal. Tubérculo anterior de C6 = tubérculo carotídeo (de Chassaignac), palpável e referência para bloqueios.",
          "Processos espinhosos de C3–C6 bífidos; C7 longo e não bífido (vértebra proeminente).",
          "Facetas cervicais baixas quase horizontais, tornando-se coronais em direção à torácica; os uncinados limitam rotação e translação lateral (Fig. 2).",
        ],
        figs: ["NETTERMSK p. 189 | 1", "NETTERMSK p. 189 | 2"],
      },
      {
        t: "Atlas, áxis e ligamentos craniocervicais",
        itens: [
          "Atlas (C1): sem corpo; massas laterais com facetas superiores (côndilos occipitais) e inferiores (C2); arco anterior com faceta para o dente; arco posterior com sulco da artéria vertebral (Fig. 1).",
          "Áxis (C2): dente (odontoide) = corpo de C1 fundido a C2; sem disco entre C1 e C2.",
          "Atlantoccipital: grande parte da flexoextensão cervical (cerca de 50% entre occipital e C1); atlantoaxial: cerca de 50% da rotação (REIDER cap. 8).",
          "Ligamento transverso do atlas (parte do cruciforme): segura o dente contra o arco anterior — sua ruptura ou a fratura do dente tipos II/III permite translação anterior de C1 e compressão medular (teste: ef-cervical-sharp-purser). Alares (dente → côndilos) limitam rotação; apical; membrana tectória = continuação do LLP (Fig. 2).",
          "Fraturas: Jefferson (arcos de C1 por carga axial), dente tipos I–III, enforcado (pars de C2 por hiperextensão) (Fig. 3).",
        ],
        figs: ["NETTERMSK p. 190 | 1", "NETTERMSK p. 200 | 2", "NETTERMSK p. 194 | 3"],
      },
      {
        t: "Coluna torácica",
        itens: [
          "Hemifacetas costais (T1–T10) — a cabeça da costela cavalga o disco; facetas costais transversas (ausentes em T11–T12). Articulações costovertebrais e costotransversárias + esterno = pouca mobilidade (Fig. 1).",
          "Facetas coronais: permitem rotação e inclinação, pouca flexoextensão. A transição toracolombar (T11–L2), onde a caixa termina, concentra as fraturas.",
          "Espinhosos longos e inclinados (T4–T9). A “regra dos três” para relacionar espinhoso e corpo é imprecisa; a regra de Geelhoed (espinhoso no plano do transverso da vértebra de baixo) é alternativa (NETTERMSK CC 9.2).",
        ],
        figs: ["NETTERMSK p. 191 | 1"],
      },
      {
        t: "Disco, ligamentos e relação disco–raiz",
        itens: [
          "Disco: núcleo pulposo (proteoglicanos, resquício da notocorda) + anel fibroso em lamelas cruzadas; placa terminal de cartilagem hialina — via de nutrição por difusão (disco avascular) (Fig. 1).",
          "LLA largo e forte, tenso na extensão; LLP estreito e fino — desvia a hérnia para posterolateral, sobre a raiz (Fig. 2). Ligamentos amarelos (elásticos; hipertrofia → estenose posterior), interespinhosos e supraespinhoso/nucal limitam a flexão.",
          "Cervical: 8 raízes e 7 vértebras; a raiz sai ACIMA da vértebra de mesmo número (C6 entre C5 e C6), C8 entre C7 e T1; daí para baixo sai abaixo. Na cervical, a hérnia posterolateral comprime a raiz que sai no nível (C5–C6 → C6) (Fig. 3).",
          "Forames cervicais e torácicos altos estreitos; inclinação lateral e extensão fecham o forame do lado côncavo — base do Spurling.",
        ],
        figs: ["NETTERMSK p. 196 | 1", "NETTERMSK p. 197 | 2", "AIDS p. 14 | 3"],
      },
      {
        t: "Pontos de referência palpáveis",
        itens: [
          "Posterior: protuberância occipital externa (ínio), linha nucal superior, espinhoso de C2 (primeiro palpável abaixo do occipital), espinhosos até C7/T1, trapézio e massa paravertebral (Fig. 1). C7 move-se na flexão do pescoço; T1 não — distingue a vértebra proeminente (NETTERMSK CC 9.2).",
          "Anterior: hioide (cerca de C3), cartilagem tireoide (C4–C5), cricoide (C6), tubérculo carotídeo (C6), esternocleidomastóideo e fossa supraclavicular (Fig. 2; Fig. 3).",
          "Palpar com o pescoço relaxado (decúbito dorsal facilita); no trauma, sem mobilizar.",
        ],
        figs: ["REIDER p. 306 | 1", "REIDER p. 311 | 2", "REIDER p. 319 | 3"],
      },
      {
        t: "Estabilidade — três colunas",
        itens: [
          "Anterior: metade anterior do corpo + LLA; média: metade posterior do corpo + LLP + pedículos; posterior: lâminas, facetas, espinhosos e complexo ligamentar posterior.",
          "Lesão de uma coluna = estável; duas ou três = instável, risco neurológico (NETTERMSK CC 9.1) (Fig. 1).",
        ],
        figs: ["NETTERMSK p. 194 | 1"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-cervical-osteologia" },
    fontesTexto: [NMSK9, REIDER8, AIDS],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. OSTEOLOGIA LOMBAR, SACRO E SACROILÍACA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-lombar-osteologia",
    regiao: "toracolombar",
    grupo: "Anatomia",
    titulo: "Coluna lombar, sacro e sacroilíaca: osteologia, articulações, ligamentos e discos",
    resumo: "Corpos grandes, facetas sagitais (limitam rotação), pars interarticular vulnerável à extensão. Forames altos: a raiz sai no alto do forame e a hérnia posterolateral comprime a raiz de baixo (L4–L5 → L5). Medula termina em L2 no adulto; abaixo, cauda equina.",
    tags: ["lombar", "pars interarticular", "espondilólise", "espondilolistese", "processo mamilar", "sacro", "sacroilíaca", "ligamento iliolombar", "cauda equina", "cone medular", "hérnia discal", "crista ilíaca", "EIPS"],
    secoes: [
      {
        t: "Vértebras lombares",
        itens: [
          "Corpos grandes (carga), pedículos curtos e grossos, processos transversos longos e planos (na verdade costelas atrofiadas + processo acessório), espinhosos quadrados (Fig. 1).",
          "Processo mamilar (sobre o articular superior) e acessório: inserções do multífido e referências para o ponto de entrada do parafuso pedicular.",
          "Pars interarticular (istmo) entre facetas superior e inferior: fratura de estresse em extensão repetida = espondilólise; bilateral pode evoluir para espondilolistese — “cachorro escocês” com coleira ou decapitado na oblíqua (Fig. 2). Teste: ef-lombar-hiperextensao-monopodal.",
          "Facetas sagitais na lombar alta, mais coronais em L5–S1: limitam rotação; tropismo facetário favorece degeneração assimétrica (Fig. 3).",
        ],
        figs: ["NETTERMSK p. 191 | 1", "NETTERMSK p. 194 | 2", "NETTERMSK p. 199 | 3"],
      },
      {
        t: "Disco lombar e relação com a raiz",
        itens: [
          "Na flexão o núcleo migra para posterior; o LLP fino desvia a hérnia para posterolateral (Fig. 1).",
          "Forame lombar alto: a raiz ocupa a parte superior e o disco a inferior. Hérnia posterolateral poupa a raiz que sai no nível e comprime a que desce para o forame seguinte: L4–L5 → L5; L5–S1 → S1. Hérnia foraminal/extraforaminal pega a raiz do próprio nível (L4–L5 → L4) (NETTERMSK CC 9.9) (Fig. 2).",
          "Regra prática: listado o disco (C4–C5, L2–L3, L5–S1), a raiz afetada pela hérnia típica é a do nível inferior (C5, L3, S1).",
          "Hérnia mediana volumosa comprime várias raízes da cauda equina (síndrome da cauda equina — emergência).",
        ],
        figs: ["NETTERMSK p. 197 | 1", "NETTERMSK p. 212 | 2"],
      },
      {
        t: "Ligamentos",
        itens: [
          "LLA (resiste à extensão), LLP, amarelo, interespinhoso, supraespinhoso, intertransversário (Fig. 1).",
          "Iliolombar: transverso de L5 (às vezes L4) à crista ilíaca — principal estabilizador lombossacro; avulsão do transverso de L5 é marcador de fratura pélvica instável.",
          "Fáscia toracolombar: ancora grande dorsal, oblíquo interno e transverso do abdome ao redor dos paravertebrais (Fig. 2).",
        ],
        figs: ["NETTERMSK p. 199 | 1", "NETTERMSK p. 201 | 2"],
      },
      {
        t: "Sacro, cóccix e sacroilíaca",
        itens: [
          "Sacro: 5 vértebras fundidas; promontório; asas; forames sacrais anteriores (ramos ventrais) e posteriores; cristas mediana, intermédia e lateral; hiato sacral entre os cornos (via peridural caudal) (Fig. 1).",
          "Sacroilíaca: face auricular; sinovial na parte anterior, sindesmose (ligamento interósseo) posterior. Ligamentos sacroilíacos anterior, interósseo (o mais forte) e posterior; sacrotuberal e sacroespinal estabilizam contra a nutação (Fig. 2; Fig. 3).",
          "Movimento pequeno (nutação/contranutação); dor sacroilíaca diagnosticada por provocação (cluster de Laslett — ef-lombar-si-cluster-laslett), não por testes de mobilidade.",
          "Inervação por ramos dorsais de L5–S3 (laterais) e ventrais — dor referida à nádega e coxa lateral, raramente abaixo do joelho.",
        ],
        figs: ["NETTERMSK p. 192 | 1", "NETTEREX p. 237 | 2", "NETTEREX p. 238 | 3"],
      },
      {
        t: "Pontos de referência palpáveis",
        itens: [
          "Topo das cristas ilíacas: espinhoso de L4 (interespaço L4–L5) — referência para punção e para contar níveis (Fig. 1).",
          "EIPS (fossetas de Vênus): nível de S2; S3 no início da fenda glútea (NETTERMSK CC 9.2).",
          "Degrau palpável entre espinhosos sugere espondilolistese (Fig. 2).",
          "Cone medular no adulto em geral em L2 (NETTERMSK cap. 9) — lesões abaixo afetam raízes (neurônio motor inferior), não medula.",
        ],
        figs: ["REIDER p. 352 | 1", "REIDER p. 346 | 2"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-lombar-osteologia" },
    fontesTexto: [NMSK9, REIDER9, NETTEREX5],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. MÚSCULOS CERVICAIS E DORSAIS ALTOS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-cervical-musculos",
    regiao: "cervical",
    grupo: "Anatomia",
    titulo: "Músculos do pescoço e do dorso alto: origem, inserção, ação, inervação e vascularização",
    resumo: "Camadas: extrínsecos do membro superior (trapézio, levantador, romboides), esplênios, eretor/transversoespinais (ramos dorsais segmentares) e suboccipitais; anteriormente ECM, escalenos e pré-vertebrais. O plexo braquial passa entre escaleno anterior e médio.",
    tags: ["trapézio", "nervo acessório", "levantador da escápula", "romboides", "esplênio", "semiespinal", "suboccipitais", "esternocleidomastóideo", "escalenos", "longo do pescoço", "ramos dorsais"],
    secoes: [
      {
        t: "Tabela",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Trapézio", "Linha nucal superior, protuberância occipital, ligamento nucal, espinhosos C7–T12", "Clavícula lateral, acrômio, espinha da escápula", "Superior eleva; médio retrai; inferior deprime; roda a escápula para cima", "N. acessório (XI); sensitivo C3–C4", "A. cervical transversa (tronco tireocervical) e ramos da carótida externa"],
            ["Levantador da escápula", "Transversos C1–C4", "Ângulo superior da escápula", "Eleva e roda para baixo a escápula; inclina o pescoço", "N. dorsal da escápula (C5) e ramos de C3–C4", "A. dorsal da escápula"],
            ["Romboides maior e menor", "Espinhosos C7–T5", "Borda medial da escápula", "Retraem e rodam para baixo a escápula", "N. dorsal da escápula (C4–C5)", "A. dorsal da escápula"],
            ["Esplênio da cabeça/do pescoço", "Ligamento nucal, espinhosos C7–T6", "Mastoide e linha nucal superior / transversos C1–C3", "Estende; roda e inclina para o mesmo lado", "Ramos dorsais cervicais do nível", "Ramos da carótida externa (occipital) e cervical transversa"],
            ["Semiespinal da cabeça", "Transversos torácicos altos e articulares cervicais baixos", "Entre as linhas nucais", "Principal extensor da cabeça", "Ramos dorsais cervicais", "Ramos da carótida externa e cervical profunda"],
            ["Suboccipitais (retos posteriores maior/menor, oblíquos)", "C1 e C2 (tubérculo posterior, espinhoso, transverso)", "Linha nucal inferior / transverso de C1", "Extensão fina e rotação atlantoaxial; propriocepção", "N. suboccipital (ramo dorsal C1)", "A. vertebral e ramos da carótida externa"],
            ["Esternocleidomastóideo", "Manúbrio (cabeça esternal) e clavícula medial", "Mastoide", "Unilateral: inclina para o mesmo lado e roda a face para o oposto; bilateral: flete (ou estende se a cabeça está atrás do eixo)", "N. acessório (XI); sensitivo C3–C4", "Aa. occipital, tireóidea superior (carótida externa) e supraescapular"],
            ["Escalenos anterior, médio, posterior", "Transversos C3–C7", "1.ª costela (anterior: tubérculo escaleno; médio: atrás do sulco da subclávia); 2.ª costela (posterior)", "Inclinam o pescoço; elevam 1.ª–2.ª costelas na inspiração", "Ramos ventrais C3–C8", "Aa. cervical ascendente e tireóidea inferior (tronco tireocervical)"],
            ["Longo do pescoço / longo da cabeça", "Corpos e transversos C3–T3", "Corpos C1–C4, tubérculo anterior de C1, base do occipital", "Flexão profunda do pescoço e da cabeça; estabilização anterior", "Ramos ventrais C1–C6", "Aa. tireóidea inferior e cervical ascendente; vertebral"],
          ],
        },
      },
      {
        t: "Função clínica",
        itens: [
          "Lesão do n. acessório (biópsia/linfadenectomia no triângulo posterior): ombro caído, escápula alada lateral, fraqueza da elevação acima de 90°. Teste o trapézio pela elevação dos ombros contra resistência e pela retração (Fig. 1).",
          "Romboides (n. dorsal da escápula, C5): palpe a contração com a mão na cintura empurrando o cotovelo para trás (Fig. 2).",
          "ECM paralisado: cabeça inclina para o lado oposto e a face roda para o lado fraco (NETTERMSK cap. 12). Torcicolo muscular congênito: o inverso, com ECM fibrosado.",
          "Força cervical global: flexão, extensão e inclinação contra resistência da mão do examinador (Fig. 3). Cabeça caída (dropped head) = fraqueza extensora — miopatia, ELA, miastenia.",
          "Escalenos: o plexo braquial e a a. subclávia passam entre o anterior e o médio (desfiladeiro torácico); o n. frênico desce sobre o escaleno anterior — risco em bloqueio interescalênico.",
          "Paravertebrais e suboccipitais: espasmo e cefaleia tensional/cervicogênica; o n. occipital maior (ramo dorsal C2) passa abaixo do oblíquo inferior.",
        ],
        figs: ["AIDS p. 15 | 1", "AIDS p. 19 | 2", "REIDER p. 320 | 3"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-cervical-musculos" },
    fontesTexto: [NMSK9, "Ward — Netter's Integrated Musculoskeletal System (2022), cap. 12, pp. 336–342", AIDS, REIDER8],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. MÚSCULOS LOMBARES E DO TRONCO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-lombar-musculos",
    regiao: "toracolombar",
    grupo: "Anatomia",
    titulo: "Músculos da coluna lombar e do tronco: origem, inserção, ação, inervação e vascularização",
    resumo: "Intrínsecos (eretor da espinha, multífido, rotadores) recebem ramos dorsais segmentares e artérias segmentares posteriores; o “espartilho” anterior/lateral (transverso, oblíquos, reto, quadrado lombar, psoas) recebe ramos ventrais. O multífido é a base estável da coluna lombar.",
    tags: ["eretor da espinha", "iliocostal", "longuíssimo", "espinal", "multífido", "rotadores", "quadrado lombar", "psoas", "transverso do abdome", "reto abdominal", "fáscia toracolombar", "estabilização"],
    secoes: [
      {
        t: "Tabela",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Eretor da espinha — iliocostal", "Sacro, crista ilíaca, transversos L4–L5 (lombar); costelas (torácico/cervical)", "Ângulos costais; transversos C4–C7", "Bilateral: estende; unilateral: inclina e roda para o mesmo lado", "Ramos dorsais do nível", "Artérias segmentares posteriores (intercostais, lombares)"],
            ["Eretor da espinha — longuíssimo", "Transversos lombares e torácicos, sacro", "Transversos torácicos e cervicais, costelas, mastoide", "Extensão e inclinação ipsilateral", "Ramos dorsais", "Segmentares posteriores"],
            ["Eretor da espinha — espinal", "Espinhosos T10–L2 / ligamento nucal", "Espinhosos T1–T8 / C2–C7", "Extensão", "Ramos dorsais", "Segmentares posteriores"],
            ["Multífido", "Sacro posterior, crista ilíaca, processos mamilares e transversos", "Espinhosos 2–4 níveis acima", "Estabilização segmentar; extensão; roda para o lado oposto", "Ramo medial do ramo dorsal (segmentar)", "Lombares e sacrais laterais (segmentares posteriores)"],
            ["Rotadores, interespinais, intertransversários", "Transversos / espinhosos / transversos", "Espinhoso 1–2 acima / espinhoso acima / transverso acima", "Estabilização e propriocepção segmentar", "Ramos dorsais (intertransversários lombares também ventrais)", "Segmentares posteriores"],
            ["Quadrado lombar", "Crista ilíaca posterior, ligamento iliolombar", "12.ª costela, transversos L1–L4", "Inclinação ipsilateral; fixa a 12.ª costela; extensão fraca", "N. subcostal (T12) e ramos ventrais L1–L4", "Aa. iliolombar, subcostal e lombares"],
            ["Psoas maior", "Corpos e discos T12–L5, transversos lombares", "Trocânter menor (com o ilíaco)", "Flexão do quadril; estabiliza/flete a lombar", "Ramos ventrais L1–L3", "Aa. lombares segmentares, iliolombar, circunflexa ilíaca profunda, circunflexa femoral medial"],
            ["Transverso do abdome", "Fáscia toracolombar, crista ilíaca, cartilagens costais 7–12, ligamento inguinal", "Linha alba, púbis (tendão conjunto)", "Aumenta a pressão intra-abdominal; tensiona a fáscia toracolombar (estabilização)", "Ramos ventrais T7–L1 (intercostais, ílio-hipogástrico, ilioinguinal)", "Aa. intercostais inferiores, subcostal, epigástricas, circunflexa ilíaca profunda"],
            ["Reto do abdome", "Púbis e sínfise", "Cartilagens costais 5–7, xifoide", "Flexão do tronco", "Intercostais T6–T11 e subcostal T12", "Aa. epigástricas superior (torácica interna) e inferior (ilíaca externa)"],
          ],
        },
      },
      {
        t: "Função clínica",
        itens: [
          "Iliopsoas (L1–L3, n. femoral): flexão do quadril sentado contra resistência — principal miótomo de L1–L2 (Fig. 1). Abscesso do psoas e hematoma retroperitoneal dão quadril em flexão antálgica e dor à extensão.",
          "Glúteo médio (L4–L5–S1, n. glúteo superior): fraqueza na radiculopatia L5 — Trendelenburg e marcha em balanço (Fig. 2). Teste-o sempre que suspeitar de L5: diferencia raiz de lesão do fibular (que poupa o glúteo médio).",
          "Reto do abdome e eretores: meio abdominal com joelhos fletidos e extensão ativa em prono avaliam a força do tronco (Fig. 3; Fig. 4). Assimetria do umbigo = sinal de Beevor (ef-cervical-beevor).",
          "Multífido atrofiado e com infiltração gordurosa na lombalgia crônica; transverso do abdome e multífido formam o “espartilho” dinâmico — base da reabilitação de estabilização (NETTEREX cap. 4).",
          "Quadrado lombar em espasmo: inclinação lateral antálgica e dor lombar lateral; diferencie de desvio (list) por hérnia.",
        ],
        figs: ["AIDS p. 58 | 1", "AIDS p. 59 | 2", "REIDER p. 355 | 3", "REIDER p. 355 | 4"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-lombar-musculos" },
    fontesTexto: [NMSK9, "Ward — Netter's Integrated Musculoskeletal System (2022), cap. 11, p. 285, e cap. 12, p. 354", AIDS, REIDER9],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. NEURO — MEMBRO SUPERIOR
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-cervical-neuro",
    regiao: "cervical",
    grupo: "Neurológico",
    titulo: "Raízes cervicais: miótomos, dermátomos, reflexos do membro superior, medula e vasos",
    resumo: "Exame segmentar C4–T1: uma área sensitiva-chave, um movimento-chave e um reflexo por raiz. Reflexos e força do braço (bíceps) são os achados mais úteis na radiculopatia; hiper-reflexia, Hoffmann e marcha alterada apontam para mielopatia.",
    tags: ["dermátomo", "miótomo", "reflexo bicipital", "braquiorradial", "tricipital", "C5", "C6", "C7", "C8", "T1", "mielopatia", "neurônio motor superior", "artéria vertebral", "artéria espinal anterior"],
    secoes: [
      {
        t: "Raiz, nervo espinal e medula",
        itens: [
          "Raízes ventral (motora) e dorsal (sensitiva, com gânglio no forame) formam o nervo espinal, que se divide em ramo dorsal (pele e músculos profundos do dorso, segmentar) e ventral (plexos cervical e braquial) (Fig. 1).",
          "Compressão no forame (hérnia posterolateral, osteófito uncovertebral) = radiculopatia (neurônio motor inferior): dor em dermátomo, fraqueza do miótomo, hiporreflexia no nível.",
          "Compressão central (hérnia mediana, barras discais, ligamento amarelo, OLLP) = mielopatia: tratos corticoespinais (hiper-reflexia abaixo, Babinski, Hoffmann, espasticidade), cordões posteriores (perda de propriocepção, marcha atáxica, Lhermitte) e espinotalâmicos (Fig. 2).",
          "Primeiro movimento abaixo da lesão: espasticidade, clônus e Babinski = neurônio motor superior; atrofia e fasciculação = inferior (Fig. 3).",
        ],
        figs: ["NETTERMSK p. 211 | 1", "NETTEREX p. 132 | 2", "MIN3 p. 222 | 3"],
      },
      {
        t: "Tabela segmentar do membro superior",
        tabela: {
          cab: ["Raiz (disco típico)", "Área sensitiva-chave", "Movimento/músculo-teste", "Reflexo", "Fig. AIDS"],
          linhas: [
            ["C4 (C3–C4)", "Ombro superior/base do pescoço", "Elevação dos ombros (trapézio, com XI)", "—", "Fig. 2–3"],
            ["C5 (C4–C5)", "Face lateral do braço (região do deltoide)", "Abdução do ombro (deltoide); flexão do cotovelo", "Bicipital (C5–C6)", "Fig. 23–24"],
            ["C6 (C5–C6)", "Antebraço radial, polegar e indicador", "Flexão do cotovelo (bíceps, braquiorradial); extensão radial do punho (ERLC)", "Braquiorradial (estilorradial)", "Fig. 20, 29, 30"],
            ["C7 (C6–C7)", "Dedo médio, dorso da mão", "Extensão do cotovelo (tríceps), extensão dos dedos, flexão do punho", "Tricipital", "Fig. 28, 33"],
            ["C8 (C7–T1)", "Dedo mínimo, borda ulnar da mão e do antebraço distal", "Flexão dos dedos (FPL, FDP do indicador e do mínimo)", "Flexores dos dedos", "Fig. 42, 43, 52"],
            ["T1 (T1–T2)", "Face medial do braço/antebraço proximal, axila", "Abdução dos dedos (1.º interósseo dorsal, abdutor curto do polegar)", "—", "Fig. 44, 55"],
          ],
        },
      },
      {
        t: "Miótomos — como testar (C5–C6)",
        itens: [
          "C5: abdução do braço a cerca de 60° contra resistência — deltoide (Fig. 1).",
          "C5–C6: flexão do cotovelo com antebraço supinado — bíceps; observe e palpe o ventre (Fig. 2).",
          "C6: extensão do punho em desvio radial — extensor radial longo do carpo (Fig. 3).",
          "C5–C6: flexão do cotovelo com antebraço neutro — braquiorradial (Fig. 4).",
        ],
        figs: ["AIDS p. 27 | 1", "AIDS p. 25 | 2", "AIDS p. 30 | 3", "AIDS p. 31 | 4"],
      },
      {
        t: "Miótomos — como testar (C7–T1)",
        itens: [
          "C7: extensão do cotovelo a partir de flexão parcial — tríceps (Fig. 1).",
          "C7: extensão das MCF com IF relaxadas — extensor dos dedos (n. interósseo posterior) (Fig. 2).",
          "C8: flexão da IFD do indicador contra resistência — FDP I–II (n. interósseo anterior) (Fig. 3).",
          "T1: abdução do indicador contra resistência — 1.º interósseo dorsal (ulnar) (Fig. 4). Na dúvida entre raiz C8/T1 e nervo, compare ulnar (interósseos) e mediano (abdutor curto do polegar): ambos fracos = raiz/tronco inferior.",
        ],
        figs: ["AIDS p. 30 | 1", "AIDS p. 33 | 2", "AIDS p. 39 | 3", "AIDS p. 47 | 4"],
      },
      {
        t: "Dermátomos",
        itens: [
          "Teste toque leve e dor (alfinete) na área-chave de cada raiz, comparando com o lado oposto; vibração e propriocepção para os cordões posteriores (Fig. 1; Fig. 2).",
          "Há grande sobreposição entre dermátomos vizinhos e diferença entre mapas (Foerster × Keegan-Garrett): perda sensitiva isolada localiza mal o nível (Fig. 3; Fig. 4).",
          "Sensibilidade e força da mão isoladas são pouco úteis para radiculopatia; reflexos e força dos músculos do braço (especialmente bíceps) são os mais úteis (NETTEREX cap. 3, resumo).",
        ],
        figs: ["AIDS p. 70 | 1", "AIDS p. 71 | 2", "REIDER p. 325 | 3", "REIDER p. 326 | 4"],
      },
      {
        t: "Reflexos",
        itens: [
          "Bicipital (C5): polegar do examinador sobre o tendão do bíceps, cotovelo semifletido, martelo sobre o polegar (Fig. 1).",
          "Braquiorradial (C6): percussão do tendão perto do estiloide radial, antebraço neutro (Fig. 2). Flexão dos dedos em vez da flexão do cotovelo = supinador invertido (ef-cervical-supinador-invertido).",
          "Tricipital (C7): braço apoiado, cotovelo a 90°, percussão do tendão acima do olécrano (Fig. 3).",
          "Graduação 0 (ausente) a 4+ (clônus); compare os lados e use reforço de Jendrassik se hipoativos. Difusão do reflexo a outros níveis indica hiper-reflexia (MIN3 cap. 7). Pesquise Hoffmann (ef-cervical-hoffmann).",
        ],
        figs: ["REIDER p. 330 | 1", "REIDER p. 331 | 2", "REIDER p. 331 | 3"],
      },
      {
        t: "Vasos da coluna cervical e da medula",
        itens: [
          "A. vertebral (subclávia): entra em geral no forame transverso de C6, sobe até C1, contorna a massa lateral no sulco do arco posterior (triângulo suboccipital) e perfura a membrana atlantoccipital posterior. Riscos: fratura com acometimento do forame transverso, luxação facetária, parafuso de massa lateral/transarticular C1–C2, manipulação (Fig. 1).",
          "Medula: uma a. espinal anterior (dos dois vertebrais) supre os dois terços anteriores (corno anterior, corticoespinal) e duas posteriores suprem os cordões posteriores; reforço por artérias radiculares/medulares segmentares (Fig. 2).",
          "Plexo venoso vertebral (Batson) sem válvulas, comunicando cavidades e epidural: via de metástase de próstata, mama e pulmão (Fig. 3).",
        ],
        figs: ["NETTERMSK p. 199 | 1", "NETTERMSK p. 213 | 2", "NETTERMSK p. 214 | 3"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-cervical-neuro" },
    fontesTexto: [AIDS, REIDER8, NETTEREX3, MIN3T, NMSK9],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. NEURO — MEMBRO INFERIOR
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-lombar-neuro",
    regiao: "toracolombar",
    grupo: "Neurológico",
    titulo: "Raízes lombossacras: miótomos, dermátomos, reflexos do membro inferior, cauda equina e vasos",
    resumo: "Exame segmentar L1–S1 (+ S2–S4 no períneo). Alteração de reflexo e fraqueza sugerem radiculopatia, sobretudo L3–L4; somadas a SLR positivo, ela é muito provável. Anestesia em sela, retenção urinária e déficit bilateral = cauda equina.",
    tags: ["dermátomo", "miótomo", "reflexo patelar", "aquileu", "isquiotibial medial", "L2", "L3", "L4", "L5", "S1", "cauda equina", "cone medular", "estenose", "artéria de Adamkiewicz"],
    secoes: [
      {
        t: "Tabela segmentar do membro inferior",
        tabela: {
          cab: ["Raiz (disco típico)", "Área sensitiva-chave", "Movimento/músculo-teste", "Reflexo", "Fig. AIDS"],
          linhas: [
            ["L1–L2 (L1–L2)", "Virilha e coxa anterior proximal", "Flexão do quadril (iliopsoas)", "Cremastérico (L1)", "Fig. 72"],
            ["L3 (L2–L3)", "Coxa anterior distal até a face medial do joelho", "Extensão do joelho (quadríceps); adução do quadril", "Patelar (parcial); adutor", "Fig. 73, 74"],
            ["L4 (L3–L4)", "Face medial da perna e maléolo medial", "Dorsiflexão do tornozelo (tibial anterior); inversão (tibial posterior)", "Patelar", "Fig. 82, 85"],
            ["L5 (L4–L5)", "Face lateral da perna, dorso do pé e 1.º espaço interdigital", "Extensão do hálux (ELH), extensão dos dedos, abdução do quadril (glúteo médio)", "Isquiotibial medial; tibial posterior", "Fig. 75, 86, 87"],
            ["S1 (L5–S1)", "Borda lateral do pé, planta e calcanhar", "Flexão plantar (gastrocnêmio-sóleo), eversão (fibulares), extensão do quadril (glúteo máximo)", "Aquileu", "Fig. 77, 80, 89"],
            ["S2–S4", "Períneo/sela, face posterior da coxa (S2)", "Esfíncter anal; músculos intrínsecos do pé (S1–S2)", "Anal superficial, bulbocavernoso", "Fig. 84, 95"],
          ],
        },
        figs: ["NETTEREX p. 180"],
      },
      {
        t: "Miótomos — como testar",
        itens: [
          "L1–L2: flexão do quadril sentado contra resistência — iliopsoas (Fig. 1). L3: extensão do joelho — quadríceps; teste também levantar-se de cócoras/de uma cadeira com um só membro.",
          "L4: dorsiflexão e inversão do tornozelo — tibial anterior; marcha nos calcanhares (Fig. 2).",
          "L5: extensão do hálux contra resistência — ELH; abdução do quadril em decúbito lateral (glúteo médio) (Fig. 3).",
          "S1: flexão plantar — 10 elevações unipodais nos dedos detectam fraqueza leve que o teste manual não pega; eversão (fibulares) (Fig. 4).",
        ],
        figs: ["REIDER p. 359 | 1", "AIDS p. 64 | 2", "AIDS p. 66 | 3", "REIDER p. 361 | 4"],
      },
      {
        t: "Dermátomos e reflexos",
        itens: [
          "Áreas-chave: medial da perna (L4), dorso do pé/1.º espaço (L5), borda lateral do pé (S1); sobreposição grande entre mapas (Fig. 1; Fig. 2).",
          "Patelar (L4; L3 contribui): sentado com a perna pendente; reforço de Jendrassik se hipoativo (Fig. 3).",
          "Isquiotibial medial e tibial posterior (L5): úteis porque L5 não tem reflexo clássico (Fig. 3).",
          "Aquileu (S1): ajoelhado na cadeira ou com o pé em leve dorsiflexão; reforço se necessário (Fig. 4).",
        ],
        figs: ["AIDS p. 72 | 1", "REIDER p. 357 | 2", "REIDER p. 362 | 3", "REIDER p. 363 | 4"],
      },
      {
        t: "Valor diagnóstico do exame neurológico",
        itens: [
          "Fraqueza ao teste manual e, mais ainda, reflexo diminuído sugerem radiculopatia lombar, sobretudo em L3–L4; sensibilidade (vibração, alfinete) isolada é pouco útil. Reflexo + força + sensibilidade alterados com SLR positivo: LR+ 6,0 (NETTEREX p. 148).",
          "Estenose lombar: déficit de vibração no 1.º metatarso — sens 0,53, esp 0,81, LR+ 2,8; alfinete diminuído — sens 0,47, esp 0,81, LR+ 2,5; fraqueza — LR+ 2,1; aquileu ausente — LR+ 2,1 (NETTEREX p. 172). Romberg alterado: sens 0,39, esp 0,91, LR+ 4,3 (NETTEREX p. 200).",
        ],
      },
      {
        t: "Cauda equina, cone e vasos",
        itens: [
          "Cone medular no adulto em geral em L2; abaixo, raízes da cauda equina no saco dural (NETTERMSK cap. 9). Lesão do cone: mistura de sinais de neurônio motor superior e inferior, disfunção esfincteriana precoce; cauda equina: neurônio motor inferior, assimétrica, dor radicular.",
          "Síndrome da cauda equina: hipoestesia em sela, retenção (ou incontinência) urinária, perda do tônus anal, déficit bilateral — exame perineal e retal obrigatório na suspeita; emergência cirúrgica (Fig. 1).",
          "Irrigação: aa. lombares segmentares (aorta), iliolombar e sacrais laterais/mediana. A. radicular magna (de Adamkiewicz), em geral à esquerda na torácica baixa/lombar alta, reforça a espinal anterior — lesão (cirurgia toracoabdominal, ligadura segmentar) causa isquemia medular (Fig. 2).",
          "Plexo venoso epidural (Batson) sem válvulas — sangramento na descompressão e via de metástase (Fig. 3).",
        ],
        figs: ["NETTEREX p. 180 | 1", "NETTERMSK p. 213 | 2", "NETTERMSK p. 214 | 3"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-lombar-neuro" },
    fontesTexto: [AIDS, REIDER9, NETTEREX4, MIN3T, NMSK9],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 7. EXAME SISTEMÁTICO — CERVICAL E TORÁCICA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-cervical-exame",
    regiao: "cervical",
    grupo: "Exame sistemático",
    titulo: "Exame sistemático da coluna cervical e torácica",
    resumo: "Sequência: sinais de alerta → inspeção → palpação → ADM → força → neurológico (raiz e medula) → testes especiais conforme a suspeita (radiculopatia, mielopatia, instabilidade, espondiloartrite). No trauma, regra canadense antes de mobilizar.",
    tags: ["exame cervical", "sinais de alerta", "regra canadense", "ADM cervical", "radiculopatia", "mielopatia", "cluster de Wainner", "cluster de Cook", "torcicolo", "escoliose"],
    secoes: [
      {
        t: "Sinais de alerta (bandeiras vermelhas)",
        itens: [
          "Trauma: aplique a regra canadense (C-spine rule) antes de mobilizar/radiografar — sensibilidade perfeita (LR− 0,00), superior aos critérios NEXUS (NETTEREX p. 70).",
          "Mielopatia: mãos desajeitadas (abotoar, escrever), marcha instável, Lhermitte, hiper-reflexia, Hoffmann/Babinski, clônus — investigar com RM.",
          "Infecção/tumor: febre, perda de peso, dor noturna/em repouso, câncer prévio, imunossupressão, uso de drogas IV.",
          "Instabilidade craniocervical: artrite reumatoide, Down, trauma — sintomas na flexão, sinais medulares (ef-cervical-sharp-purser).",
          "Sintomas vertebrobasilares com movimento cervical (tontura, diplopia, disartria, disfagia, queda súbita): não manipular; investigar dissecção.",
        ],
      },
      {
        t: "Inspeção e palpação",
        itens: [
          "Postura da cabeça (anteriorização, inclinação — torcicolo), assimetria do trapézio, atrofia (supraespinal/infraespinal, interósseos), escápula alada, cicatrizes (Fig. 1).",
          "Escoliose e gibosidade costal no teste de inclinação anterior (Adams) (Fig. 2); cifose torácica (Scheuermann, espondilite, fraturas osteoporóticas) no perfil (Fig. 3).",
          "Palpe espinhosos, facetas (1–2 cm laterais), paravertebrais, trapézio e levantador; anteriormente ECM, escalenos, fossa supraclavicular (massas, costela cervical) e linfonodos (Fig. 4).",
        ],
        figs: ["REIDER p. 307 | 1", "REIDER p. 308 | 2", "REIDER p. 309 | 3", "REIDER p. 317 | 4"],
      },
      {
        t: "Amplitude de movimento",
        itens: [
          "Flexão: queixo toca (ou quase) o esterno — registre a distância queixo-esterno (Fig. 1).",
          "Extensão: face paralela ao teto; parte é occipitocervical e torácica.",
          "Rotação: cerca de 60° para cada lado (até perto de 90° em alguns); metade ocorre em C1–C2 (Fig. 2). Rotação ipsilateral < 60° integra o cluster de Wainner.",
          "Inclinação lateral: orelha quase toca o ombro com leve elevação do ombro (Fig. 3).",
          "Torácica: pouca flexoextensão; avalie sentado com encosto reto. Expansão torácica (ef-cervical-expansao-toracica) (REIDER cap. 8).",
          "Dor no meio do arco ou hesitação = instabilidade/discopatia; dor no fim do arco = facetária/muscular. Medir ADM é confiável, mas de utilidade diagnóstica desconhecida (NETTEREX cap. 3).",
        ],
        figs: ["REIDER p. 313 | 1", "REIDER p. 314 | 2", "REIDER p. 314 | 3"],
      },
      {
        t: "Força e neurológico",
        itens: [
          "Força cervical: flexão, extensão e inclinação contra resistência (Fig. 1). Força dos membros pela tabela segmentar (MRC 0–5).",
          "Raiz: área sensitiva-chave, miótomo e reflexo de C5 a T1 (tema an-cervical-neuro) (Fig. 2; Fig. 3).",
          "Medula: reflexos dos quatro membros, Hoffmann, supinador invertido, Babinski, clônus, marcha (pé ante pé, Romberg), reflexos abdominais, Beevor (Fig. 4).",
        ],
        figs: ["REIDER p. 320 | 1", "REIDER p. 326 | 2", "REIDER p. 327 | 3", "REIDER p. 332 | 4"],
      },
      {
        t: "Testes especiais por suspeita",
        itens: [
          "Radiculopatia: Spurling (ef-cervical-spurling), distração (ef-cervical-distracao), compressão axial (ef-cervical-compressao-axial), ULTT1/2a/2b/3 (ef-cervical-ultt1, ef-cervical-ultt2-mediano, ef-cervical-ultt2-radial, ef-cervical-ultt3), abdução do ombro (ef-cervical-abducao-ombro), arm squeeze (ef-cervical-arm-squeeze). Cluster de Wainner: ULTT A + Spurling A + distração + rotação < 60° — 3 de 4 positivos LR+ 6,1; 4 de 4 LR+ 30,3 (NETTEREX p. 129).",
          "Mielopatia: Hoffmann (ef-cervical-hoffmann), supinador invertido (ef-cervical-supinador-invertido), Babinski (ef-cervical-babinski), clônus (ef-cervical-clonus), Lhermitte (ef-cervical-lhermitte). Cluster de Cook: 1 de 5 negativo exclui (LR− 0,18); 3 de 5 confirma (LR+ 30,9) (NETTEREX p. 128).",
          "Instabilidade C1–C2: Sharp-Purser (ef-cervical-sharp-purser).",
          "Torácica/medula torácica: reflexos abdominais (ef-cervical-reflexo-abdominal), Beevor (ef-cervical-beevor).",
          "Espondiloartrite: expansão torácica (ef-cervical-expansao-toracica), Schober (ef-cervical-schober).",
          "Diagnóstico diferencial no membro superior: ombro (manguito, impacto), desfiladeiro torácico, túnel do carpo/cubital — teste-os antes de atribuir a dor à raiz.",
        ],
        figs: ["REIDER p. 339", "NETTEREX p. 122"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-cervical-exame" },
    fontesTexto: [REIDER8, NETTEREX3, AIDS],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 8. EXAME SISTEMÁTICO — LOMBAR E SACROILÍACA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-lombar-exame",
    regiao: "toracolombar",
    grupo: "Exame sistemático",
    titulo: "Exame sistemático da coluna lombar e da sacroilíaca",
    resumo: "Sinais de alerta → inspeção em pé e marcha (calcanhar/ponta) → ADM → palpação → neurológico L1–S1 e períneo → tensão neural → sacroilíaca e quadril → sinais não orgânicos. A idade orienta o diagnóstico mais provável.",
    tags: ["exame lombar", "lombociatalgia", "sinais de alerta", "cauda equina", "ADM lombar", "Schober", "SLR", "slump", "sacroilíaca", "Laslett", "Waddell", "estenose", "espondilolistese"],
    secoes: [
      {
        t: "Sinais de alerta e orientação pela história",
        itens: [
          "Cauda equina: sintomas urinários/intestinais, anestesia em sela, déficit bilateral ou progressivo — emergência.",
          "Infecção: imunossupressão, drogas IV, febre. Tumor: câncer prévio (metástase), perda de peso, dor noturna. Fratura: trauma, osteoporose, corticoide.",
          "Idade: < 20 anos — infecção, tumor, espondilolistese mais prováveis; 20–50 — hérnia discal, espondilolistese; > 50 — estenose, espondilolistese degenerativa, hérnia (REIDER Quadro 9-1).",
          "Claudicação neurogênica (dor nas pernas ao andar, alívio sentado/fletido, bicicleta tolerada) sugere estenose; início súbito com dor unilateral irradiada sugere hérnia.",
        ],
      },
      {
        t: "Inspeção e marcha",
        itens: [
          "Desvio lateral antálgico (list) — o tronco se afasta ou se aproxima da hérnia conforme sua relação com a raiz (Fig. 1).",
          "Escoliose, degrau de espondilolistese, retificação da lordose (espasmo, espondilite) ou hiperlordose (Fig. 2).",
          "Marcha nos calcanhares (L4–L5) e nas pontas (S1) — triagem rápida de força (Fig. 3).",
        ],
        figs: ["REIDER p. 345 | 1", "REIDER p. 346 | 2", "REIDER p. 348 | 3"],
      },
      {
        t: "Amplitude de movimento",
        itens: [
          "Flexão: cerca de 80°–90° (tronco × vertical); dedos a cerca de 10 cm do chão em média — grande variação e influência do quadril. Observe a inversão da lordose ou meça o Schober (ef-cervical-schober) (Fig. 1).",
          "Extensão: cerca de 20°–30°; dor e limitação na estenose e na doença facetária (Fig. 2).",
          "Inclinação lateral: cerca de 20°–30°, com a pelve estabilizada (Fig. 3). Rotação: cerca de 30°–40° para cada lado (REIDER cap. 9).",
          "Dor na flexão que irradia para a perna sugere hérnia; dor na extensão, estenose/facetas/espondilólise. Centralização com movimentos repetidos: dor discogênica (LR+ 6,9) (NETTEREX cap. 4).",
        ],
        figs: ["REIDER p. 348 | 1", "REIDER p. 350 | 2", "REIDER p. 351 | 3"],
      },
      {
        t: "Palpação",
        itens: [
          "Espinhosos (degrau, dor focal — fratura, infecção), paravertebrais em inclinação lateral (espasmo), cristas ilíacas (nível L4–L5), EIPS (S2), sacroilíacas, incisura isquiática (ciático) e trocânter maior (bursite) (Fig. 1; Fig. 2).",
        ],
        figs: ["REIDER p. 351 | 1", "REIDER p. 352 | 2"],
      },
      {
        t: "Neurológico",
        itens: [
          "Miótomos, dermátomos e reflexos de L1 a S1 (tema an-lombar-neuro) (Fig. 1; Fig. 2).",
          "Períneo e reflexo anal na suspeita de cauda equina; Babinski e clônus para excluir origem medular (estenose torácica/cervical associada).",
          "Pulsos distais: claudicação vascular × neurogênica.",
        ],
        figs: ["REIDER p. 357 | 1", "REIDER p. 360 | 2"],
      },
      {
        t: "Testes especiais por suspeita",
        itens: [
          "Hérnia/radiculopatia L5–S1: SLR (ef-lombar-elevacao-perna-reta), Lasègue sensibilizado/Bragard (ef-lombar-lasegue), Lasègue cruzado (ef-lombar-lasegue-cruzado), bowstring (ef-lombar-bowstring), slump (ef-lombar-slump), Valsalva (ef-lombar-valsalva). Use SLR/slump para excluir (sensíveis) e o cruzado para confirmar (específico).",
          "Raízes altas (L2–L4): estiramento femoral (ef-lombar-estiramento-femoral).",
          "Espondilólise/instabilidade: hiperextensão monopodal (ef-lombar-hiperextensao-monopodal), instabilidade em prono (ef-lombar-instabilidade-prono), extensão lombar passiva (ef-lombar-extensao-passiva).",
          "Espondiloartrite: Schober (ef-cervical-schober), expansão torácica (ef-cervical-expansao-toracica).",
          "Sacroilíaca: distração (ef-lombar-si-distracao), thigh thrust (ef-lombar-si-thigh-thrust), compressão (ef-lombar-si-compressao), sacral thrust (ef-lombar-si-sacral-thrust), Gaenslen (ef-quadril-gaenslen) — interprete pelo cluster de Laslett (ef-lombar-si-cluster-laslett): ≥ 2 de 4 positivos LR+ 4,0, LR− 0,16 (NETTEREX p. 262).",
          "Quadril sempre: rotação interna dolorosa, FABER/FADIR — coxartrose e impacto imitam lombociatalgia.",
          "Não orgânicos: Waddell (ef-lombar-waddell; ef-cervical-waddell-sensibilidade, ef-cervical-waddell-simulacao, ef-cervical-waddell-distracao).",
        ],
        figs: ["REIDER p. 364", "NETTEREX p. 258"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-lombar-exame" },
    fontesTexto: [REIDER9, NETTEREX4, NETTEREX5, AIDS, "Lawry — Systematic Musculoskeletal Examinations (2012), cap. 7, pp. 286–287"],
  },
];

/** Testes desta(s) região(ões): mesmo id do Reider (ef-...) substitui o original; ids novos entram como novos. */
export const TESTES_COLUNA: TesteExame[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // CERVICAL — RADICULOPATIA
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "ef-cervical-spurling",
    regiao: "cervical",
    grupo: "Radiculopatia cervical",
    nome: "Teste de Spurling (compressão foraminal)",
    resumo: "Fecha o forame intervertebral do lado suspeito e carrega axialmente: reproduz dor radicular na hérnia discal posterolateral ou na estenose foraminal.",
    tecnica: "Paciente sentado. O examinador, atrás dele, estende o pescoço e o inclina/roda para o lado sintomático; em seguida aplica compressão axial gradual com as mãos sobrepostas no topo da cabeça (Fig. A). Variantes estudadas: só inclinação lateral + carga (Spurling A) ou extensão + inclinação/rotação + carga (Spurling B) (Fig. B). Sentado, também pode ser feito com a mão espalmada e percussão leve sobre a outra mão (Fig. C).",
    positivo: "Dor ou parestesia que irradia para o membro superior, de preferência abaixo do cotovelo e em território dermatomal. Dor só cervical ou no trapézio não conta como positivo radicular (indica dor facetária/muscular).",
    negativo: "Sem irradiação para o membro; dor local isolada.",
    alerta: "Não faça na suspeita de instabilidade, fratura, artrite reumatoide com acometimento C1–C2 ou insuficiência vertebrobasilar. Pare ao primeiro sintoma — não é preciso força máxima.",
    acuracia: "Alta especificidade, sensibilidade variável conforme técnica e referência. Spurling A (inclinação + 7 kg): sens 0,50, esp 0,86, LR+ 3,5, LR− 0,58 (ENMG; Wainner). Spurling B: sens 0,50, esp 0,74, LR+ 1,9. Extensão + rotação + compressão (radiculopatia por TC): sens 0,95, esp 0,94, LR+ 15,8. Extensão + inclinação + carga (hérnia mole por RM): sens 0,93, esp 0,95, LR+ 18,6. Por ENMG em população mista: sens 0,30, esp 0,93, LR+ 4,29 (NETTEREX pp. 113–114). Faz parte do cluster de Wainner (ver Distração cervical).",
    figs: [
      { ref: "REIDER p. 339", rotulo: "A" },
      { ref: "NETTEREX p. 122", rotulo: "B" },
      { ref: "CLINTEST p. 36", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 330–331" },
      { f: "NETTEREX", ref: "cap. 3, pp. 112–114" },
      { f: "CLINTEST", ref: "cap. 1, p. 18" },
      { f: "COOK", ref: "cap. 4, p. 115" },
    ],
  },
  {
    id: "ef-cervical-compressao-axial",
    regiao: "cervical",
    grupo: "Radiculopatia cervical",
    nome: "Compressão axial (com contraprova de distração)",
    resumo: "Carga axial em posição neutra: reproduz dor de origem compressiva (disco, forame, faceta); a distração em seguida deve aliviar.",
    tecnica: "Paciente sentado, coluna cervical neutra. Examinador atrás, mãos sobre o vértex, aplica carga axial lenta e progressiva (Fig. A, parte esquerda). Como contraprova, eleva a cabeça segurando sob o occipital e a mandíbula, tirando a carga (Fig. A, parte direita; ver também o teste de distração cervical).",
    positivo: "A carga reproduz ou piora a dor habitual — radicular (irradiada em dermátomo), pseudorradicular (difusa, não dermatomal) ou só axial — e a distração alivia. Sugere compressão cervical (hérnia, estenose foraminal, artrose facetária).",
    negativo: "Sem mudança dos sintomas com carga nem com alívio de carga.",
    alerta: "Contraindicado na suspeita de fratura ou instabilidade. Dor axial pura com a carga é inespecífica; o dado útil é a irradiação para o membro.",
    figs: [{ ref: "REIDER p. 338", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, p. 330" },
      { f: "CLINTEST", ref: "cap. 1, pp. 24–26" },
    ],
  },
  {
    id: "ef-cervical-distracao",
    regiao: "cervical",
    grupo: "Radiculopatia cervical",
    nome: "Distração cervical (tração manual)",
    resumo: "Abre os forames e descomprime a raiz: alívio da dor radicular com a tração favorece radiculopatia.",
    tecnica: "Mais reprodutível em decúbito dorsal: o examinador segura sob o queixo e o occipital, flete levemente o pescoço e traciona no eixo (Fig. B, parte superior). Sentado: examinador atrás, mãos sob a mandíbula/maxila e polegares no occipital, eleva a cabeça (Fig. A; Fig. B, parte inferior; Fig. C). Pergunte pelos sintomas do braço antes e durante a tração.",
    positivo: "Redução ou desaparecimento da dor/parestesia irradiada durante a tração.",
    negativo: "Sintomas inalterados. Piora da dor com a tração sugere origem ligamentar/muscular ou facetária, não radicular.",
    alerta: "Evite na instabilidade (artrite reumatoide, Down, trauma) e na suspeita de lesão ligamentar alta.",
    acuracia: "Confiabilidade interexaminador boa: κ 0,88 (decúbito dorsal, Wainner); tração sentado κ 0,56 (NETTEREX p. 115). Isolado, é teste para confirmar (bom quando positivo). Cluster de Wainner (ULTT A, Spurling A, distração, rotação cervical ipsilateral < 60°): 4/4 positivos — esp 0,99, LR+ 30,3; 3/4 — sens 0,39, esp 0,94, LR+ 6,1; 2/4 — LR+ 0,88 (NETTEREX p. 129; COOK p. 121).",
    figs: [
      { ref: "REIDER p. 338", rotulo: "A" },
      { ref: "NETTEREX p. 124", rotulo: "B" },
      { ref: "CLINTEST p. 37", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, p. 330" },
      { f: "NETTEREX", ref: "cap. 3, pp. 115 e 129" },
      { f: "CLINTEST", ref: "cap. 1, p. 19" },
      { f: "COOK", ref: "cap. 4, pp. 117 e 121" },
    ],
  },
  {
    id: "ef-cervical-abducao-ombro",
    regiao: "cervical",
    grupo: "Radiculopatia cervical",
    nome: "Teste de abdução do ombro (sinal de Bakody / alívio por abdução)",
    resumo: "Colocar a mão sobre a cabeça reduz a tensão da raiz C5–C6/C6–C7 e alivia a dor radicular — o inverso do que ocorre na doença do ombro.",
    tecnica: "Paciente sentado. Pede-se que apoie a mão (ou o antebraço) do lado sintomático sobre o topo da cabeça e mantenha a posição por alguns segundos (Fig. A; Fig. B).",
    positivo: "Alívio ou desaparecimento da dor irradiada no braço. Sugere compressão radicular (hérnia discal ou osteófito foraminal), em geral C5–C6.",
    negativo: "Sem alívio. Piora da dor nessa posição sugere doença do ombro (manguito, impacto) ou síndrome do desfiladeiro.",
    acuracia: "Confiabilidade baixa: κ 0,20 (Wainner); κ 0,21 (direita) e 0,40 (esquerda) em pacientes de mielografia (NETTEREX p. 117). Útil como dado de apoio, não isolado.",
    figs: [
      { ref: "NETTEREX p. 126", rotulo: "A" },
      { ref: "CLINTEST p. 40", rotulo: "B" },
    ],
    fontes: [
      { f: "NETTEREX", ref: "cap. 3, p. 117" },
      { f: "CLINTEST", ref: "cap. 1, p. 24" },
      { f: "LAWRY", ref: "cap. 6, p. 229" },
    ],
  },
  {
    id: "ef-cervical-arm-squeeze",
    regiao: "cervical",
    grupo: "Radiculopatia cervical",
    nome: "Teste de compressão do braço (arm squeeze)",
    resumo: "Distingue dor de raiz cervical de dor do ombro: a compressão do terço médio do braço dói mais que a palpação da AC e do espaço subacromial na radiculopatia.",
    tecnica: "Com o paciente sentado, o examinador abraça o terço médio do braço com o polegar sobre o tríceps e os dedos sobre o bíceps e comprime com força moderada (Fig. A). Compara a dor com a da pressão sobre a AC e a região subacromial.",
    positivo: "Dor no terço médio do braço pelo menos 3 pontos maior na escala visual analógica que na AC/região subacromial.",
    negativo: "Dor igual ou maior na AC/subacromial — favorece origem no ombro.",
    acuracia: "Estudo único, de alta qualidade metodológica, em radiculopatia C5–T1 versus lesão do manguito: sens 0,96, esp 0,96, LR+ 24, LR− 0,04; confiabilidade κ 0,81–0,87 (NETTEREX p. 122). Ainda sem validação ampla.",
    figs: [{ ref: "NETTEREX p. 131", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 3, p. 122" }],
  },
  {
    id: "ef-cervical-ultt1",
    regiao: "cervical",
    grupo: "Radiculopatia cervical — tensão neural",
    nome: "ULTT1 — teste de tensão do membro superior, viés mediano (Elvey)",
    resumo: "Equivalente do Lasègue no membro superior: tensiona sequencialmente o plexo braquial e o nervo mediano (raízes C5–C7). Ótimo para excluir radiculopatia quando negativo.",
    tecnica: "Decúbito dorsal, relaxado. O examinador bloqueia a cintura escapular (evita elevação) e abduz o ombro a cerca de 110° no plano coronal (Fig. A, etapas A–B). Mantendo, supina o antebraço e estende punho e dedos (etapa C), roda externamente o ombro (etapa D) e estende lentamente o cotovelo (etapa E). Por fim, inclina o pescoço para o lado contralateral (sensibiliza) e depois para o lado testado (dessensibiliza) (etapas F–H). Reavalie os sintomas a cada etapa e compare com o outro lado (Fig. B).",
    positivo: "Reprodução da dor radicular familiar, em geral abaixo do cotovelo (C5: deltoide/braço lateral; C6: antebraço radial, polegar e indicador; C7: dorso da mão e dedo médio); diferença > 10° de extensão do cotovelo entre os lados; ou sintomas que pioram com a inclinação contralateral e aliviam com a ipsilateral.",
    negativo: "Só sensação de estiramento simétrica na fossa cubital/antebraço, sem dor familiar e sem modificação pela inclinação cervical.",
    alerta: "Teste muito sensível e pouco específico: o positivo também ocorre em compressões periféricas (túnel do carpo, desfiladeiro). Interprete junto com Spurling, distração e rotação.",
    acuracia: "ULTT A (viés mediano) para radiculopatia por ENMG: sens 0,97, esp 0,22, LR+ 1,3, LR− 0,12; confiabilidade κ 0,76 (NETTEREX pp. 118–120). Negativo torna radiculopatia improvável.",
    figs: [
      { ref: "REIDER p. 335", rotulo: "A" },
      { ref: "NETTEREX p. 128", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 326–327" },
      { f: "NETTEREX", ref: "cap. 3, pp. 118–120" },
      { f: "COOK", ref: "cap. 4, p. 118" },
      { f: "CLINTEST", ref: "cap. 1, pp. 21–23" },
    ],
  },
  {
    id: "ef-cervical-ultt2-mediano",
    regiao: "cervical",
    grupo: "Radiculopatia cervical — tensão neural",
    nome: "ULTT2a — tensão do membro superior com depressão escapular, viés mediano",
    resumo: "Variante com depressão da cintura escapular e abdução pequena; tensiona o mediano (C6–C7) partindo do ombro.",
    tecnica: "Decúbito dorsal, escápula do lado testado projetada além da borda da maca. O examinador apoia a coxa sobre o ombro do paciente e o deprime de forma controlada (Fig. A, etapas A–B). Mantendo a depressão, estende o cotovelo (C), roda externamente todo o membro (D), estende punho, dedos e polegar (E) e, se necessário, abduz o ombro (F).",
    positivo: "Reprodução da dor radicular familiar no território do mediano (antebraço anterior, polegar, indicador e médio). Sugere irritação de C6–C7 com predomínio do mediano.",
    negativo: "Sem dor familiar; só tensão simétrica.",
    alerta: "Mesmas limitações do ULTT1: sensível, pouco específico; compressões do mediano no punho/cotovelo dão falso-positivo.",
    figs: [{ ref: "REIDER p. 336", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 327–328" },
      { f: "NETTEREX", ref: "cap. 3, p. 118" },
    ],
  },
  {
    id: "ef-cervical-ultt2-radial",
    regiao: "cervical",
    grupo: "Radiculopatia cervical — tensão neural",
    nome: "ULTT2b — tensão do membro superior, viés radial",
    resumo: "Rotação interna do ombro + flexão de punho e dedos tensiona o nervo radial (C6–C7).",
    tecnica: "Mesma posição inicial do ULTT2a (depressão escapular com a coxa e cotovelo estendido) (Fig. A, etapa A). Com as duas mãos, o examinador roda internamente todo o membro e prona o antebraço (B) e então flexiona punho, polegar e dedos, com leve desvio ulnar (C). Sensibilize com inclinação cervical contralateral.",
    positivo: "Dor radicular familiar no território radial (dorso do antebraço, tabaqueira, dorso do polegar). Sugere irritação de C6–C7 com predomínio radial.",
    negativo: "Sem dor familiar.",
    alerta: "Dor no epicôndilo lateral com essa manobra pode ser epicondilite ou compressão do NIP — confirme com palpação e testes locais.",
    acuracia: "ULTT B (viés radial; ombro a 30° de abdução) para radiculopatia por ENMG: sens 0,72, esp 0,33, LR+ 1,1, LR− 0,85; confiabilidade κ 0,83 (NETTEREX pp. 118–120). Pouco útil isolado.",
    figs: [{ ref: "REIDER p. 337", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 327–328" },
      { f: "NETTEREX", ref: "cap. 3, pp. 118–120" },
    ],
  },
  {
    id: "ef-cervical-ultt3",
    regiao: "cervical",
    grupo: "Radiculopatia cervical — tensão neural",
    nome: "ULTT3 — tensão do membro superior, viés ulnar",
    resumo: "Flexão máxima do cotovelo + extensão do punho + abdução tensiona o nervo ulnar e as raízes C8–T1.",
    tecnica: "Decúbito dorsal. Com o cotovelo fletido do paciente apoiado na pelve do examinador, este segura os dedos e bloqueia o ombro contra a maca (Fig. A, etapa A). Estende o punho e supina o antebraço (B), flete o cotovelo ao máximo (C), deprime o ombro (D) e o roda externamente e abduz, levando a mão em direção à orelha (E–F; continuação na Fig. B).",
    positivo: "Dor/parestesia até o 4.º e 5.º dedos (C8) ou para a axila e face medial do braço (T1). Sugere irritação de C8–T1 ou do nervo ulnar.",
    negativo: "Sem dor familiar.",
    alerta: "Diferencie de compressão do ulnar no cotovelo (Tinel e flexão do cotovelo) e de síndrome do desfiladeiro.",
    figs: [
      { ref: "REIDER p. 337", rotulo: "A" },
      { ref: "REIDER p. 338", rotulo: "B" },
    ],
    fontes: [{ f: "REIDER", ref: "cap. 8, pp. 328–329" }],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CERVICAL — MIELOPATIA / NEURÔNIO MOTOR SUPERIOR
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "ef-cervical-hoffmann",
    regiao: "cervical",
    grupo: "Mielopatia cervical",
    nome: "Sinal de Hoffmann",
    resumo: "Reflexo patológico do membro superior (equivalente do Babinski na mão): sinal de liberação piramidal em mielopatia cervical.",
    tecnica: "Mão relaxada, palma para baixo, punho em leve extensão. O examinador segura a falange média do dedo médio e, com o polegar, faz um “peteleco” brusco na unha, flexionando a falange distal e soltando-a (Fig. A). Repita algumas vezes e compare com o outro lado.",
    positivo: "Flexão-adução involuntária do polegar e flexão do indicador (e às vezes dos demais dedos) a cada estímulo. Unilateral ou assimétrico tem mais valor.",
    negativo: "Nenhum movimento do polegar e do indicador.",
    alerta: "Pode estar presente bilateralmente e simétrico em pessoas hiper-reflexas sem doença. Hoffmann negativo não exclui mielopatia — sozinho não serve de triagem.",
    acuracia: "Para mielopatia cervical (RM): sens 0,44, esp 0,75, LR+ 1,8, LR− 0,70; confiabilidade κ 0,76 (NETTEREX pp. 124–125). Cluster de Cook (marcha alterada, Hoffmann +, supinador invertido +, Babinski +, idade > 45): 1 de 5 — sens 0,94, LR− 0,18 (exclui); 3 de 5 — esp 0,99, LR+ 30,9 (confirma) (NETTEREX p. 128).",
    figs: [{ ref: "MIN3 p. 157", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 3, pp. 124–128" },
      { f: "MIN3", ref: "cap. 3, p. 138" },
      { f: "LAWRY", ref: "cap. 6, p. 229" },
      { f: "COOK", ref: "cap. 2, p. 21" },
    ],
  },
  {
    id: "ef-cervical-supinador-invertido",
    regiao: "cervical",
    grupo: "Mielopatia cervical",
    nome: "Sinal do supinador (braquiorradial) invertido",
    resumo: "Ao percutir o tendão do braquiorradial, em vez da flexão do cotovelo surgem flexão dos dedos ou extensão do cotovelo: lesão em C5–C6 com liberação dos níveis abaixo.",
    tecnica: "Paciente sentado, antebraço levemente pronado e relaxado sobre o antebraço do examinador. Percutir o tendão do braquiorradial perto do processo estiloide do rádio, como no reflexo estilorradial (Fig. A).",
    positivo: "Flexão dos dedos e/ou leve extensão do cotovelo, com reflexo braquiorradial diminuído ou ausente. Indica lesão no nível C5–C6 (hiporreflexia no nível) com hiper-reflexia abaixo — típico da mielopatia espondilótica.",
    negativo: "Flexão do cotovelo (e supinação) normal, sem flexão dos dedos.",
    acuracia: "Para mielopatia cervical (RM): sens 0,61, esp 0,78, LR+ 2,8, LR− 0,50; confiabilidade κ 0,52 (NETTEREX pp. 124–126). Integra o cluster de Cook (ver Hoffmann).",
    figs: [{ ref: "NETTEREX p. 135", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 3, pp. 124–128" }],
  },
  {
    id: "ef-cervical-lhermitte",
    regiao: "cervical",
    grupo: "Mielopatia cervical",
    nome: "Sinal de Lhermitte",
    resumo: "Choque elétrico ao longo da coluna e dos membros com a flexão do pescoço: sofrimento dos cordões posteriores (estenose cervical, esclerose múltipla, tumor).",
    tecnica: "Paciente sentado (ou em pé). Pede-se flexão máxima do pescoço, com ênfase na cervical baixa, podendo associar flexão do tronco (Fig. A; Fig. B). Alguns examinadores testam também a extensão.",
    positivo: "Sensação de choque/formigamento súbito descendo pela linha média da coluna e, às vezes, para os quatro membros ou o tronco durante a flexão. Sugere compressão medular (estenose cervical) ou lesão desmielinizante.",
    negativo: "Sem parestesias; só dor ou repuxo cervical posterior.",
    alerta: "Não force a flexão em trauma agudo ou instabilidade. Também positivo em esclerose múltipla e mielopatia por radiação ou déficit de B12 — não é específico de compressão.",
    figs: [
      { ref: "REIDER p. 339", rotulo: "A" },
      { ref: "CLINTEST p. 48", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 331–332" },
      { f: "CLINTEST", ref: "cap. 1, p. 30" },
      { f: "COOK", ref: "cap. 2, p. 22" },
    ],
  },
  {
    id: "ef-cervical-babinski",
    regiao: "cervical",
    grupo: "Mielopatia cervical",
    nome: "Reflexo cutâneo-plantar / sinal de Babinski",
    resumo: "Extensão do hálux ao estímulo plantar: sinal de lesão do neurônio motor superior (mielopatia cervical ou torácica, lesão encefálica).",
    tecnica: "Paciente sentado com os pés pendentes ou em decúbito dorsal, pé relaxado em posição neutra. Com objeto rombo (cabo do martelo), risca-se lentamente a borda lateral da planta do calcanhar até a base do 5.º metatarso e, em seguida, em direção medial pela linha das cabeças metatarsais (Fig. A; Fig. B).",
    positivo: "Extensão (dorsiflexão) lenta do hálux, frequentemente com abertura em leque dos demais dedos (Fig. A, parte C). Indica lesão piramidal acima do nível lombar.",
    negativo: "Flexão plantar dos dedos (resposta flexora normal) ou ausência de resposta.",
    alerta: "Normal em menores de cerca de 1 ano. Retirada voluntária do pé (sensibilidade plantar) não é Babinski — observe o primeiro movimento do hálux.",
    acuracia: "Para mielopatia cervical: sens 0,33, esp 0,92, LR+ 4,0, LR− 0,70 (NETTEREX p. 127). Pouco sensível, mas útil quando positivo; integra o cluster de Cook.",
    figs: [
      { ref: "REIDER p. 332", rotulo: "A" },
      { ref: "MIN3 p. 155", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, p. 324" },
      { f: "NETTEREX", ref: "cap. 3, p. 127" },
      { f: "MIN3", ref: "cap. 3, p. 136" },
    ],
  },
  {
    id: "ef-cervical-clonus",
    regiao: "cervical",
    grupo: "Mielopatia cervical",
    nome: "Clônus de tornozelo",
    resumo: "Contrações rítmicas sustentadas após estiramento brusco do tríceps sural: hiper-reflexia por lesão do neurônio motor superior.",
    tecnica: "Paciente sentado com o pé fora do chão (ou deitado com o joelho levemente fletido). O examinador apoia a perna com uma mão e, com a outra no antepé, faz dorsiflexão rápida e firme, mantendo a pressão (Fig. A).",
    positivo: "Batimentos rítmicos involuntários entre flexão plantar e dorsiflexão que persistem (mais de 2–3 batimentos; sustentado é inequívoco). Sugere compressão medular ou outra lesão piramidal.",
    negativo: "Nenhum batimento ou 1–2 batimentos que cessam (pode ocorrer em pessoas ansiosas, simétrico).",
    acuracia: "Para mielopatia cervical: sens 0,11, esp 0,96, LR+ 2,7 (NETTEREX p. 127). Muito específico, pouco sensível.",
    figs: [{ ref: "REIDER p. 333", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 324–325" },
      { f: "NETTEREX", ref: "cap. 3, p. 127" },
    ],
  },
  {
    id: "ef-cervical-reflexo-abdominal",
    regiao: "cervical",
    grupo: "Coluna torácica — neurológico",
    nome: "Reflexos cutâneo-abdominais",
    resumo: "Triagem de lesão medular torácica e de neurônio motor superior; assimetria tem mais valor que ausência bilateral.",
    tecnica: "Decúbito dorsal, abdome exposto e relaxado. Com o cabo do martelo, risca-se a pele de fora para dentro em direção à cicatriz umbilical nos quatro quadrantes (posições de 2, 4, 8 e 10 horas) (Fig. A; setas na parte B indicam a direção). Superiores T8–T10, inferiores T10–T12.",
    positivo: "Ausência ou diminuição unilateral do desvio do umbigo em direção ao quadrante estimulado. Sugere lesão medular (ou radicular torácica) do lado do reflexo diminuído; ausência associada a hiper-reflexia nos membros reforça lesão do neurônio motor superior.",
    negativo: "Umbigo desvia simetricamente para cada quadrante estimulado.",
    alerta: "Frequentemente ausentes bilateralmente em obesos, multíparas e após cirurgia abdominal — valorize a assimetria. Na escoliose idiopática juvenil, reflexo abdominal assimétrico é indicação de RM (siringomielia, Chiari).",
    figs: [{ ref: "REIDER p. 333", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 8, pp. 325–326" }],
  },
  {
    id: "ef-cervical-beevor",
    regiao: "cervical",
    grupo: "Coluna torácica — neurológico",
    nome: "Sinal de Beevor",
    resumo: "Migração do umbigo durante a flexão do tronco por fraqueza segmentar do reto abdominal (raízes T10–T12).",
    tecnica: "Decúbito dorsal, joelhos fletidos e mãos atrás da cabeça. Pede-se que eleve a cabeça e os ombros (meio abdominal) enquanto o examinador observa a cicatriz umbilical (Fig. A).",
    positivo: "O umbigo desloca-se (em geral para cima) em direção à porção mais forte do reto abdominal. Desvio cranial indica fraqueza da porção infraumbilical — lesão em T10–T12 (medular ou radicular); desvio lateral indica fraqueza unilateral do lado oposto ao desvio.",
    negativo: "Umbigo permanece centrado.",
    alerta: "Descrito também em distrofia fascioescapuloumeral e outras miopatias; não localiza a causa, apenas o nível.",
    figs: [{ ref: "REIDER p. 330", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 321–322" },
      { f: "COOK", ref: "cap. 2, p. 47" },
    ],
  },
  {
    id: "ef-cervical-expansao-toracica",
    regiao: "cervical",
    grupo: "Espondiloartrite",
    nome: "Expansão torácica",
    resumo: "Mede a mobilidade costovertebral; reduzida na espondilite anquilosante com acometimento torácico.",
    tecnica: "Fita métrica ao redor do tórax na linha dos mamilos (4.º espaço intercostal). Mede-se a circunferência em expiração máxima (Fig. A, parte A) e em inspiração máxima (Fig. A, parte B) (Fig. B).",
    positivo: "Diferença menor que 2,5 cm (normal em torno de 5 cm). Sugere restrição costovertebral — espondilite anquilosante, se o contexto clínico combinar.",
    negativo: "Diferença próxima de 5 cm.",
    alerta: "Mais difícil de medir em mulheres e em obesos. Também reduzida em DPOC, dor torácica e fraturas costais.",
    acuracia: "Expansão < 2,5 cm para espondilite anquilosante (critérios de Nova York + radiografia): sens 0,91, esp 0,99, LR− 0,09; com corte < 7 cm: sens 0,63, esp 0,53, LR+ 1,34 (NETTEREX p. 204).",
    figs: [
      { ref: "REIDER p. 316", rotulo: "A" },
      { ref: "CLINTEST p. 28", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, p. 307" },
      { f: "NETTEREX", ref: "cap. 4, p. 204" },
      { f: "CLINTEST", ref: "cap. 1, p. 10" },
    ],
  },
  {
    id: "ef-cervical-sharp-purser",
    regiao: "cervical",
    grupo: "Instabilidade craniocervical",
    nome: "Teste de Sharp-Purser (instabilidade atlantoaxial)",
    resumo: "Redução, com pressão posterior na testa, da subluxação anterior de C1 sobre C2 — instabilidade atlantoaxial (artrite reumatoide, Down, trauma do ligamento transverso).",
    tecnica: "Paciente sentado, pescoço em semiflexão. O examinador apoia a palma de uma mão na testa e o indicador da outra sobre o processo espinhoso de C2, e empurra a cabeça para trás suavemente (Fig. A).",
    positivo: "Sensação de deslizamento posterior da cabeça em relação a C2 (às vezes com “clunk”) e alívio de sintomas que surgem na flexão (parestesias, tontura). Indica instabilidade atlantoaxial anterior.",
    negativo: "Sem deslizamento perceptível.",
    alerta: "Faça com cuidado máximo e só se necessário; com sintomas neurológicos ou trauma recente, prefira imagem dinâmica supervisionada. Não force a flexão.",
    acuracia: "Em 123 pacientes com artrite reumatoide (referência: intervalo atlanto-odontoide > 3 mm em radiografias dinâmicas): sens 0,69, esp 0,96, LR+ 17,25, LR− 0,32 (NETTEREX p. 121).",
    figs: [{ ref: "NETTEREX p. 130", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 3, p. 121" },
      { f: "COOK", ref: "cap. 4, pp. 122–125" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LOMBAR — RADICULOPATIA / TENSÃO NEURAL
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "ef-lombar-elevacao-perna-reta",
    regiao: "toracolombar",
    grupo: "Radiculopatia lombar — tensão neural",
    nome: "Elevação da perna estendida (Lasègue / SLR)",
    resumo: "Tensiona as raízes L5 e S1 (ciático) entre cerca de 30° e 70° de flexão do quadril: teste de triagem mais sensível para hérnia discal lombar baixa.",
    tecnica: "Decúbito dorsal, cabeça e pelve apoiadas, joelho em extensão completa e tornozelo neutro. O examinador eleva passivamente o membro pelo calcanhar até a flexão máxima do quadril ou até o paciente referir a dor (Fig. A; Fig. C). Registre o ângulo em que a dor aparece e o tipo/trajeto da dor; repita no outro lado. Sensibilizações: dorsiflexão do tornozelo (Lasègue/Bragard) e flexão cervical (Fig. B, parte inferior).",
    positivo: "Dor irradiada, em choque ou queimação, pela face posterior da coxa até abaixo do joelho, reproduzindo a ciatalgia, entre cerca de 30° e 60–70°. Sugere compressão de L5 ou S1 (hérnia L4–L5 ou L5–S1).",
    negativo: "Elevação acima de 70° sem dor radicular; dor só na coxa posterior por encurtamento dos isquiotibiais (simétrica, em estiramento, sem irradiação abaixo do joelho).",
    alerta: "Dor lombar isolada não é positivo radicular. Acima de 70° a raiz já não se alonga e a dor vem de quadril/sacroilíaca/isquiotibiais. Muito sensível e pouco específico: positivo isolado não confirma hérnia.",
    acuracia: "Metanálise de Deville (10 estudos, hérnia vista na cirurgia): sens 0,91, esp 0,26, LR+ 1,23, LR− 0,35; Cochrane (9 estudos): sens 0,92, esp 0,28, LR+ 1,3, LR− 0,29. Em atenção primária com RM (Majlesi, 75 pacientes): sens 0,52, esp 0,89, LR+ 4,73, LR− 0,54. Confiabilidade κ 0,68 para dor dermatomal típica (NETTEREX pp. 191–192). Com alteração de reflexo, força e sensibilidade, radiculopatia é muito provável (LR+ 6,0) (NETTEREX p. 148).",
    figs: [
      { ref: "REIDER p. 364", rotulo: "A" },
      { ref: "NETTEREX p. 200", rotulo: "B" },
      { ref: "CLINTEST p. 73", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 9, pp. 355–356" },
      { f: "NETTEREX", ref: "cap. 4, pp. 148 e 191–192" },
      { f: "CLINTEST", ref: "cap. 1, p. 56" },
    ],
  },
  {
    id: "ef-lombar-lasegue",
    regiao: "toracolombar",
    grupo: "Radiculopatia lombar — tensão neural",
    nome: "Lasègue sensibilizado por dorsiflexão (Bragard)",
    resumo: "Ao SLR positivo, recua-se até sumir a dor e acrescenta-se dorsiflexão do tornozelo: a volta da dor confirma origem neural, não muscular.",
    tecnica: "Faça a elevação da perna estendida até a dor ciática. Abaixe o membro alguns graus até a dor ceder e, mantendo essa flexão do quadril, dorsiflexione passivamente o tornozelo (Fig. A; Fig. B). Pode-se também estender o hálux.",
    positivo: "A dorsiflexão reproduz ou piora a dor radicular. Reforça tensão/compressão da raiz L5–S1 (hérnia discal).",
    negativo: "Dorsiflexão sem efeito sobre a dor — a dor do SLR provavelmente vinha de isquiotibiais ou outra estrutura não neural.",
    alerta: "Nomenclatura varia: no Brasil “Lasègue” costuma designar o próprio SLR; a sensibilização com dorsiflexão é o sinal de Bragard.",
    figs: [
      { ref: "REIDER p. 364", rotulo: "A" },
      { ref: "CLINTEST p. 77", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 9, p. 356" },
      { f: "CLINTEST", ref: "cap. 1, p. 59" },
    ],
  },
  {
    id: "ef-lombar-lasegue-cruzado",
    regiao: "toracolombar",
    grupo: "Radiculopatia lombar — tensão neural",
    nome: "Lasègue cruzado (elevação da perna sã)",
    resumo: "Elevar a perna assintomática reproduz a ciatalgia do lado oposto: sinal específico de hérnia grande, axilar ou extrusa.",
    tecnica: "Decúbito dorsal. Realiza-se a elevação da perna estendida exatamente como no SLR (Fig. A), mas no membro não acometido, perguntando pela dor no membro sintomático.",
    positivo: "Reprodução da dor irradiada no membro acometido (contralateral ao elevado). Sugere hérnia discal volumosa, frequentemente medial à raiz (axilar) ou sequestrada.",
    negativo: "Sem dor no membro sintomático; dor só lombar ou na coxa elevada.",
    alerta: "Pouco sensível: negativo não exclui hérnia. Positivo, porém, tem bom valor confirmatório — combine com o SLR ipsilateral (sensível) para triar e confirmar.",
    acuracia: "Metanálise de Deville (5 estudos, hérnia na cirurgia): sens 0,29, esp 0,88, LR+ 2,42, LR− 0,81; Cochrane 2011: sens 0,28, esp 0,90, LR+ 2,8, LR− 0,80 (NETTEREX p. 193).",
    figs: [{ ref: "REIDER p. 364", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 4, p. 193" },
      { f: "REIDER", ref: "cap. 9, pp. 341 e 355–356" },
    ],
  },
  {
    id: "ef-lombar-bowstring",
    regiao: "toracolombar",
    grupo: "Radiculopatia lombar — tensão neural",
    nome: "Sinal da corda de arco (bowstring / Cram)",
    resumo: "Confirma origem neural do SLR: com o joelho fletido para aliviar, a pressão sobre o nervo tibial na fossa poplítea traz a dor de volta.",
    tecnica: "Faça o SLR até reproduzir a dor radicular (Fig. A, parte A). Flexione o joelho até cerca de 90°, o que costuma aliviar. Com a coxa mantida em flexão, pressione com os dedos a fossa poplítea sobre o nervo tibial/ciático (Fig. A, parte B).",
    positivo: "A pressão poplítea reproduz a dor irradiada. Reforça compressão radicular lombar (L5–S1).",
    negativo: "Pressão poplítea sem dor irradiada (só desconforto local).",
    figs: [{ ref: "REIDER p. 365", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 9, p. 357" }],
  },
  {
    id: "ef-lombar-slump",
    regiao: "toracolombar",
    grupo: "Radiculopatia lombar — tensão neural",
    nome: "Teste de slump (tensão neural sentado)",
    resumo: "Tensiona todo o neuroeixo em sequência (tronco, pescoço, joelho, tornozelo); mais sensível que o SLR, com bom equilíbrio sensibilidade/especificidade.",
    tecnica: "Sentado na borda da maca, mãos para trás, coluna ereta e olhar à frente (Fig. A, etapa A). O paciente “desaba” em flexão toracolombar mantendo o olhar à frente (B); o examinador pode sobrepor leve pressão sobre os ombros. Acrescenta-se flexão cervical completa (C), extensão ativa de um joelho (D) e dorsiflexão do tornozelo (E). Por fim, solta-se a flexão cervical (F): se a dor diminuir, a origem é neural (Fig. B; Fig. C).",
    positivo: "Reprodução da dor radicular familiar em algum ponto da sequência, que alivia ao estender o pescoço. Sugere tensão/compressão da raiz (hérnia discal).",
    negativo: "Só sensação de estiramento posterior simétrica, que não muda com o pescoço; ou ausência de sintomas.",
    alerta: "Desconforto torácico na flexão cervical e repuxo posterior do joelho são normais. Compare com o outro lado e valorize a resposta à dessensibilização cervical.",
    acuracia: "Majlesi (75 pacientes, hérnia/protrusão em RM): sens 0,84, esp 0,83, LR+ 4,94, LR− 0,19 — no mesmo estudo o SLR teve sens 0,52 (NETTEREX pp. 194–196).",
    figs: [
      { ref: "REIDER p. 366", rotulo: "A" },
      { ref: "NETTEREX p. 203", rotulo: "B" },
      { ref: "CLINTEST p. 72", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 9, pp. 357–358" },
      { f: "NETTEREX", ref: "cap. 4, pp. 194–196" },
      { f: "CLINTEST", ref: "cap. 1, p. 55" },
    ],
  },
  {
    id: "ef-lombar-estiramento-femoral",
    regiao: "toracolombar",
    grupo: "Radiculopatia lombar — tensão neural",
    nome: "Estiramento do nervo femoral (Wasserman / Lasègue invertido)",
    resumo: "Equivalente do SLR para as raízes lombares altas (L2–L4): extensão do quadril com joelho fletido em decúbito ventral.",
    tecnica: "Decúbito ventral, pelve estabilizada com uma mão sobre a crista ilíaca/EIPS (evita a hiperlordose compensatória). Fletir o joelho a 90° ou mais e estender passivamente o quadril, elevando a coxa da maca (Fig. A; Fig. B). Variante: flexão máxima do joelho sem extensão do quadril (Fig. C).",
    positivo: "Dor irradiada para a face anterior da coxa (L2–L3) ou anteromedial da perna (L4). Sugere compressão de L2, L3 ou L4 — hérnia alta ou foraminal/extraforaminal L3–L4/L4–L5.",
    negativo: "Só repuxo do reto femoral na coxa anterior, simétrico.",
    alerta: "Encurtamento do reto femoral e doença do quadril (coxartrose, patologia do iliopsoas) dão dor anterior com essa manobra — faça o teste com e sem flexão do joelho. A versão com o membro contralateral (dor cruzada) sugere hérnia lateral alta.",
    figs: [
      { ref: "REIDER p. 367", rotulo: "A" },
      { ref: "CLINTEST p. 82", rotulo: "B" },
      { ref: "CLINTEST p. 83", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 9, p. 357" },
      { f: "CLINTEST", ref: "cap. 1, pp. 65–66" },
      { f: "COOK", ref: "cap. 10, pp. 305–306" },
    ],
  },
  {
    id: "ef-lombar-valsalva",
    regiao: "toracolombar",
    grupo: "Radiculopatia lombar — tensão neural",
    nome: "Manobra de Valsalva",
    resumo: "Aumento da pressão intratecal (e epidural) agrava dor de origem intracanal — hérnia, tumor, estenose.",
    tecnica: "Paciente sentado, inspira, fecha a glote e faz força para baixo como para evacuar, por alguns segundos (Fig. A; Fig. B). Alternativas: tosse ou espirro.",
    positivo: "Piora ou reprodução da dor lombar irradiada (ou cervical/braquial na versão cervical). Sugere lesão ocupando espaço no canal (hérnia discal, tumor).",
    negativo: "Sem alteração dos sintomas.",
    alerta: "Evite em cardiopatas, hipertensos graves e com risco de síncope. Teste específico, mas pouco sensível — não serve de triagem.",
    figs: [
      { ref: "REIDER p. 368", rotulo: "A" },
      { ref: "CLINTEST p. 36", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 9, p. 359" },
      { f: "CLINTEST", ref: "cap. 1, p. 18" },
      { f: "COOK", ref: "cap. 4, p. 116" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LOMBAR — ESPONDILÓLISE, INSTABILIDADE, ESPONDILOARTRITE
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "ef-lombar-hiperextensao-monopodal",
    regiao: "toracolombar",
    grupo: "Espondilólise e instabilidade",
    nome: "Hiperextensão em apoio monopodal (stork test)",
    resumo: "Extensão lombar com carga em um só membro concentra estresse na pars do mesmo lado: dor sugere espondilólise unilateral.",
    tecnica: "Em pé sobre um membro (o outro com o quadril e joelho fletidos ou à frente), o paciente estende a coluna o máximo possível, com o examinador protegendo de queda (Fig. A; Fig. B). Repete com o outro membro.",
    positivo: "Dor lombar baixa na hiperextensão, maior com apoio do lado sintomático. Sugere espondilólise (fratura de estresse da pars) do lado de apoio — comum em adolescentes atletas (ginástica, futebol, saltos).",
    negativo: "Sem dor ou dor simétrica leve.",
    alerta: "Também dói na artrose facetária e na estenose. Não diferencia lise aguda de antiga — imagem é necessária.",
    figs: [
      { ref: "REIDER p. 367", rotulo: "A" },
      { ref: "CLINTEST p. 50", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 9, pp. 357–358" },
      { f: "CLINTEST", ref: "cap. 1, p. 33" },
      { f: "COOK", ref: "cap. 10, p. 313" },
    ],
  },
  {
    id: "ef-lombar-instabilidade-prono",
    regiao: "toracolombar",
    grupo: "Espondilólise e instabilidade",
    nome: "Teste de instabilidade em prono",
    resumo: "Dor à pressão posteroanterior que desaparece quando os paravertebrais se contraem: sugere instabilidade segmentar com controle muscular eficaz (candidato a estabilização).",
    tecnica: "Paciente em prono com o tronco na maca e os pés no chão (quadris fletidos na borda). O examinador aplica pressão posteroanterior (pisiforme) sobre os processos espinhosos lombares e registra a dor (Fig. A). Em seguida, o paciente eleva os pés do chão (contração dos extensores) e a pressão é repetida no mesmo nível.",
    positivo: "Dor provocada na primeira fase que diminui ou desaparece com os pés elevados.",
    negativo: "Sem dor à pressão, ou dor que persiste igual nas duas fases.",
    alerta: "Teste de classificação para tratamento (subgrupo de estabilização), não de diagnóstico radiológico de instabilidade.",
    acuracia: "Confiabilidade κ 0,87 (Hicks) e κ 0,28 (Fritz) (NETTEREX p. 198). Integra o subgrupo de estabilização da classificação baseada em tratamento (idade < 40, SLR médio > 91°, movimento aberrante, prono positivo) (NETTEREX p. 206).",
    figs: [{ ref: "NETTEREX p. 208", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 4, pp. 198–199 e 206" },
      { f: "COOK", ref: "cap. 10, p. 314" },
    ],
  },
  {
    id: "ef-lombar-extensao-passiva",
    regiao: "toracolombar",
    grupo: "Espondilólise e instabilidade",
    nome: "Teste de extensão lombar passiva",
    resumo: "Elevar as duas pernas estendidas em prono e tracioná-las reproduz dor na instabilidade lombar radiológica.",
    tecnica: "Paciente em prono. O examinador eleva os dois membros inferiores juntos, joelhos estendidos, até cerca de 30 cm da maca, tracionando-os suavemente (Fig. A).",
    positivo: "Dor lombar forte, “como se a coluna fosse sair do lugar”, que alivia ao abaixar as pernas.",
    negativo: "Sem dor ou só desconforto leve.",
    acuracia: "Revisão sistemática 2011, 122 pacientes (média 68,9 anos; translação ≥ 5 mm em radiografias dinâmicas): sens 0,84, esp 0,90, LR+ 8,8, LR− 0,20 (NETTEREX p. 201).",
    figs: [{ ref: "NETTEREX p. 211", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 4, pp. 201–202" }],
  },
  {
    id: "ef-cervical-schober",
    regiao: "toracolombar",
    grupo: "Espondiloartrite",
    nome: "Schober modificado",
    resumo: "Quantifica a flexão lombar real (distração da pele sobre os processos espinhosos), descontando a flexão dos quadris; reduzida na espondilite anquilosante.",
    tecnica: "Em pé, coluna ereta: marcar a junção lombossacra (linha entre as EIPS/fossetas de Vênus, nível de S2) e pontos 10 cm acima e 5 cm abaixo (Fig. A, parte A; Fig. B). Pedir flexão máxima do tronco com joelhos estendidos e medir de novo a distância entre as marcas (Fig. A, parte B).",
    positivo: "Aumento pequeno da distância entre as marcas (normal: cerca de 6 cm; Netter usa corte < 4 cm). Sugere rigidez lombar — espondilite anquilosante, especialmente com cifose e expansão torácica reduzida.",
    negativo: "Aumento próximo de 6 cm ou mais.",
    alerta: "Distância dedo-chão mede sobretudo a flexão do quadril e a elasticidade dos isquiotibiais; o Schober é o dado lombar. Reduzido também em dor aguda, artrodese e idosos.",
    acuracia: "Schober < 4 cm para espondilite anquilosante: sens 0,30, esp 0,86, LR+ 2,14, LR− 0,81. Confiabilidade interexaminador ICC 0,77–0,79 (NETTEREX pp. 173 e 204).",
    figs: [
      { ref: "REIDER p. 316", rotulo: "A" },
      { ref: "CLINTEST p. 24", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 306–307" },
      { f: "NETTEREX", ref: "cap. 4, pp. 173 e 204" },
      { f: "CLINTEST", ref: "cap. 1, p. 7" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SACROILÍACA — PROVOCAÇÃO DE DOR (cluster de Laslett)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "ef-lombar-si-distracao",
    regiao: "toracolombar",
    grupo: "Sacroilíaca",
    nome: "Distração (abertura) da sacroilíaca",
    resumo: "Pressão posterolateral sobre as duas EIAS abre a sacroilíaca anterior e tensiona os ligamentos anteriores.",
    tecnica: "Decúbito dorsal (travesseiro sob os joelhos). O examinador cruza os braços e apoia as palmas nas faces mediais das duas EIAS, empurrando posterior e lateralmente por alguns segundos, repetindo se necessário (Fig. A). Use apoio acolchoado — a pressão sobre a EIAS incomoda.",
    positivo: "Reprodução da dor habitual na região sacroilíaca/glútea.",
    negativo: "Sem dor ou apenas dor local na EIAS pela pressão da mão.",
    acuracia: "Laslett (48 pacientes; referência: alívio ≥ 80% com bloqueio intra-articular): sens 0,60, esp 0,81, LR+ 3,20, LR− 0,49 (NETTEREX p. 250). Melhor usado no cluster.",
    figs: [{ ref: "NETTEREX p. 258", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 5, p. 250" }],
  },
  {
    id: "ef-lombar-si-thigh-thrust",
    regiao: "toracolombar",
    grupo: "Sacroilíaca",
    nome: "Thigh thrust (cisalhamento posterior / provocação pélvica posterior)",
    resumo: "Força axial pelo fêmur com o quadril fletido a 90° cisalha o ilíaco posteriormente sobre o sacro: o teste isolado mais sensível para dor sacroilíaca.",
    tecnica: "Decúbito dorsal; o quadril do lado testado é fletido a 90° e levemente aduzido, joelho fletido. O examinador coloca uma mão sob o sacro (estabiliza) e, com a outra/antebraço sobre o joelho, empurra ao longo do eixo do fêmur, em direção à maca (Fig. A).",
    positivo: "Dor familiar na nádega/região sacroilíaca do lado testado.",
    negativo: "Sem dor, ou dor na virilha/quadril (pense em patologia do quadril).",
    alerta: "Doença do quadril (impacto, artrose) e lombar podem doer com a manobra — localize a dor.",
    acuracia: "Laslett (bloqueio ≥ 80%): sens 0,88, esp 0,69, LR+ 2,8, LR− 0,18; estimativa conjunta de dois estudos (revisão 2009): sens 0,91, esp 0,66, LR+ 2,68, LR− 0,14 (NETTEREX pp. 243–244).",
    figs: [{ ref: "NETTEREX p. 251", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 5, pp. 243–244" }],
  },
  {
    id: "ef-lombar-si-compressao",
    regiao: "toracolombar",
    grupo: "Sacroilíaca",
    nome: "Compressão da sacroilíaca (aproximação)",
    resumo: "Compressão lateral da pelve em decúbito lateral fecha a sacroilíaca anterior e tensiona os ligamentos posteriores.",
    tecnica: "Decúbito lateral, lado sintomático para cima, quadris fletidos cerca de 45° e joelhos cerca de 90°. O examinador apoia as mãos sobre a crista ilíaca anterior e empurra verticalmente em direção à maca (Fig. A; Fig. B).",
    positivo: "Reprodução da dor sacroilíaca familiar.",
    negativo: "Sem dor ou dor só no trocânter/lateral (pense em bursite trocantérica).",
    acuracia: "Laslett (bloqueio ≥ 80%): sens 0,69, esp 0,69, LR+ 2,20, LR− 0,46; estimativa conjunta (revisão 2009): sens 0,63, esp 0,63, LR+ 1,70 (NETTEREX pp. 245–246).",
    figs: [
      { ref: "NETTEREX p. 253", rotulo: "A" },
      { ref: "CLINTEST p. 66", rotulo: "B" },
    ],
    fontes: [
      { f: "NETTEREX", ref: "cap. 5, pp. 245–246" },
      { f: "CLINTEST", ref: "cap. 1, p. 49" },
    ],
  },
  {
    id: "ef-lombar-si-sacral-thrust",
    regiao: "toracolombar",
    grupo: "Sacroilíaca",
    nome: "Sacral thrust (pressão sacral)",
    resumo: "Pressão vertical no centro do sacro, em prono, cisalha o sacro anteriormente em relação aos dois ilíacos.",
    tecnica: "Paciente em prono. O examinador apoia a região hipotenar sobre o centro do sacro (abaixo de S1, não no cóccix) e reforça com a outra mão, aplicando pressão vertical firme, repetida (Fig. A).",
    positivo: "Reprodução da dor familiar sobre uma ou ambas as sacroilíacas.",
    negativo: "Sem dor; dor lombar alta ou só local no sacro.",
    acuracia: "Laslett (bloqueio ≥ 80%): sens 0,63, esp 0,75, LR+ 2,5, LR− 0,50 (NETTEREX p. 248).",
    figs: [{ ref: "NETTEREX p. 255", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 5, pp. 247–248" }],
  },
  {
    id: "ef-lombar-si-cluster-laslett",
    regiao: "toracolombar",
    grupo: "Sacroilíaca",
    nome: "Cluster de Laslett (provocação sacroilíaca)",
    resumo: "Combinação de testes de provocação: é o melhor dado clínico para dor de origem sacroilíaca — individualmente os testes são fracos.",
    tecnica: "Aplique, nesta ordem, distração (Fig. A), thigh thrust (Fig. B), compressão (Fig. C) e sacral thrust (Fig. D); se 0 ou 1 positivo, acrescente Gaenslen bilateral. Antes, faça movimentos lombares repetidos (avaliação tipo McKenzie): se a dor centraliza, a origem é discal e o cluster não se aplica.",
    positivo: "≥ 2 de 4 testes (distração, thigh thrust, compressão, sacral thrust) ou ≥ 3 de 5 (incluindo Gaenslen) reproduzindo a dor familiar.",
    negativo: "Nenhum teste positivo: dor sacroilíaca é improvável (LR− baixo).",
    alerta: "Distração e thigh thrust são os mais informativos; se ambos forem negativos, a probabilidade cai muito. A referência é o bloqueio anestésico, não a imagem.",
    acuracia: "2 de 4 (distração, thigh thrust, sacral thrust, compressão): sens 0,88, esp 0,78, LR+ 4,0, LR− 0,16. 3 de 5 (+ Gaenslen): sens 0,91, esp 0,78, LR+ 4,16, LR− 0,12. Estimativa conjunta de 4 estudos (revisão 2009): sens 0,85, esp 0,76, LR+ 3,54, LR− 0,20 (NETTEREX p. 262). Após exame de McKenzie para excluir dor discal, o cluster atinge LR+ 6,97 (NETTEREX p. 224).",
    figs: [
      { ref: "NETTEREX p. 258", rotulo: "A" },
      { ref: "NETTEREX p. 251", rotulo: "B" },
      { ref: "NETTEREX p. 253", rotulo: "C" },
      { ref: "NETTEREX p. 255", rotulo: "D" },
    ],
    fontes: [{ f: "NETTEREX", ref: "cap. 5, pp. 224 e 262" }],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SINAIS NÃO ORGÂNICOS (WADDELL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "ef-lombar-waddell",
    regiao: "toracolombar",
    grupo: "Sinais não orgânicos (Waddell)",
    nome: "Sinais de Waddell — as cinco categorias",
    resumo: "Conjunto de achados não anatômicos que sinalizam componente comportamental/sofrimento psicológico na dor lombar; não diagnosticam simulação.",
    tecnica: "Pesquise as cinco categorias durante o exame de rotina: (1) sensibilidade superficial ou não anatômica (Fig. A, parte esquerda); (2) simulação — carga axial leve no vértex ou rotação em bloco de ombros e pelve (Fig. A, centro); (3) distração — SLR sentado distraído versus SLR deitado (Fig. A, parte direita); (4) distúrbios regionais — fraqueza em “cede-cede” e alteração sensitiva não dermatomal; (5) reação exagerada — caretas, tremor, gemidos, colapso, desproporcionais.",
    positivo: "Três ou mais das cinco categorias positivas.",
    negativo: "Zero a duas categorias — um sinal isolado não tem significado.",
    alerta: "Não é teste de simulação nem exclui doença orgânica (podem coexistir). Use como alerta para fatores psicossociais (bandeiras amarelas) e para cautela com indicação cirúrgica; reação exagerada é a categoria mais sujeita a viés cultural.",
    figs: [{ ref: "REIDER p. 340", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 331–333" },
      { f: "LAWRY", ref: "cap. 7, pp. 286–287" },
      { f: "MIN3", ref: "cap. 7, p. 215" },
    ],
  },
  {
    id: "ef-cervical-waddell-sensibilidade",
    regiao: "toracolombar",
    grupo: "Sinais não orgânicos (Waddell)",
    nome: "Waddell 1 — sensibilidade não anatômica",
    resumo: "Dor desproporcional ao toque leve ou em área que não corresponde a nenhuma estrutura.",
    tecnica: "Durante a palpação, belisque/role levemente a pele lombar e palpe estruturas profundas, observando se a dor referida tem distribuição anatômica plausível (Fig. A).",
    positivo: "Dor intensa a toque superficial leve em área ampla, ou dor profunda difusa que se estende ao tórax, sacro ou pelve sem padrão anatômico.",
    negativo: "Sensibilidade localizada sobre estruturas identificáveis (processo espinhoso, faceta, sacroilíaca, musculatura).",
    alerta: "Vale só como parte do conjunto de cinco categorias (ver Sinais de Waddell).",
    figs: [{ ref: "REIDER p. 340", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 331–332" },
      { f: "LAWRY", ref: "cap. 7, p. 287" },
    ],
  },
  {
    id: "ef-cervical-waddell-simulacao",
    regiao: "toracolombar",
    grupo: "Sinais não orgânicos (Waddell)",
    nome: "Waddell 2 — simulação (rotação em bloco e carga axial)",
    resumo: "Manobras que parecem estressar a coluna lombar, mas não o fazem, provocando dor lombar.",
    tecnica: "Em pé, o examinador roda passivamente ombros e pelve juntos, em bloco, mantendo-os no mesmo plano — sem rodar a coluna (Fig. A). Variante: pressão vertical leve com as mãos sobre o vértex (carga axial).",
    positivo: "Relato de dor lombar com a rotação em bloco ou com a carga leve no vértex.",
    negativo: "Sem dor lombar (dor cervical com a carga axial não conta).",
    alerta: "Vale só como parte do conjunto de cinco categorias.",
    figs: [{ ref: "REIDER p. 340", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 8, pp. 332–333" },
      { f: "LAWRY", ref: "cap. 7, p. 287" },
    ],
  },
  {
    id: "ef-cervical-waddell-distracao",
    regiao: "toracolombar",
    grupo: "Sinais não orgânicos (Waddell)",
    nome: "Waddell 3 — distração (SLR sentado × deitado)",
    resumo: "O SLR sentado (extensão do joelho com o quadril fletido a 90°) tensiona o ciático tanto quanto o SLR deitado; resposta discrepante sugere componente não orgânico.",
    tecnica: "Faça o SLR em decúbito dorsal e anote o ângulo e a resposta. Depois, com o paciente sentado e distraído (por exemplo, “examinando o joelho” ou o reflexo plantar), estenda o joelho do mesmo lado (Fig. A; Fig. B).",
    positivo: "Dor forte com o SLR deitado em ângulo baixo, mas extensão completa do joelho sentado sem dor e sem inclinar o tronco para trás.",
    negativo: "Respostas concordantes — dor (e retroversão do tronco) também sentado.",
    alerta: "O paciente com radiculopatia verdadeira inclina o tronco para trás (sinal do tripé) ao estender o joelho sentado — isso é positivo orgânico, não discrepância.",
    figs: [
      { ref: "REIDER p. 340", rotulo: "A" },
      { ref: "CLINTEST p. 76", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 8, p. 333" },
      { f: "CLINTEST", ref: "cap. 1, p. 58" },
    ],
  },
];
