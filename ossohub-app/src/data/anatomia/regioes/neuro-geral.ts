import type { TemaAnat, TesteExame } from "../types";

// Aba ANATOMIA E EXAME FÍSICO — Nervos periféricos (neuro), Princípios do exame (geral) e Criança (pediatria).
// Texto em palavras próprias; números somente das fontes citadas (página do PDF).
// Nas seções, "(Fig. A)" remete ao rótulo "A" em `figs`; "AIDS Fig. 23" é o número da figura no livro.

export const TEMAS_NEURO_GERAL: TemaAnat[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. PRINCÍPIOS DO EXAME NEUROLÓGICO PERIFÉRICO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-neuro-principios",
    regiao: "neuro",
    grupo: "Neurológico",
    titulo: "Exame neurológico periférico: força (MRC), sensibilidade, reflexos",
    resumo:
      "Roteiro para localizar a lesão — raiz, plexo, tronco nervoso ou neurônio motor superior — com inspeção, força graduada pela escala MRC, mapeamento sensitivo e reflexos. A escolha do movimento testado e a técnica (apoio proximal, alavanca equilibrada, sempre igual) pesam tanto quanto a nota atribuída.",
    tags: ["MRC", "força muscular", "escala de força", "sensibilidade", "reflexos", "reflexo profundo", "Jendrassik", "neurônio motor superior", "neurônio motor inferior", "teste de quebra", "break test", "vibração", "dois pontos"],
    secoes: [
      {
        t: "Objetivo e preparo",
        itens: [
          "Pergunta central: a lesão é de raiz, de plexo, de tronco nervoso periférico ou central (neurônio motor superior — NMS)? Cada hipótese prevê um padrão diferente de fraqueza, de perda sensitiva e de reflexos.",
          "Sala aquecida e silenciosa; explique ao paciente o que será feito e por quê — a cooperação é parte do exame (AIDS p. 11).",
          "Compare sempre com o lado contralateral e registre a técnica usada para que o reexame seja comparável.",
        ],
      },
      {
        t: "Inspeção motora e tônus",
        itens: [
          "Com o membro em repouso: postura anormal, atrofia e fasciculações (AIDS p. 11). Fasciculação aponta para lesão do neurônio motor inferior (NMI).",
          "Tônus: no adulto só ajuda a reconhecer lesão de NMS ou extrapiramidal (AIDS p. 11); na lesão de nervo periférico costuma ser normal ou reduzido (MIN3 p. 222).",
          "Atrofia pode ocorrer tanto no NMS quanto no NMI quando crônica; não discrimina sozinha (MIN3 p. 222).",
        ],
      },
      {
        t: "Força: qual movimento testar",
        itens: [
          "Um movimento articular costuma ser produzido por vários músculos, com raízes e nervos diferentes. O mesmo músculo pode agir como motor principal, fixador, antagonista ou sinergista — o flexor ulnar do carpo, por exemplo, fixa o pisiforme quando o abdutor do dedo mínimo contrai (AIDS p. 11).",
          "Prefira movimentos com: uma raiz principal, um reflexo associado fácil de obter, um único nervo periférico, um músculo que seja o efetor principal e que possa ser visto e palpado. No membro inferior isso raramente é possível (AIDS p. 11).",
          "A tabela de movimentos comumente testados (raiz, reflexo, nervo, músculo e se enfraquece no NMS) está no tema “Dermátomos, miótomos e reflexos” (AIDS p. 76).",
        ],
      },
      {
        t: "Força: técnica",
        itens: [
          "Apoie firmemente o segmento proximal à articulação testada, para que o paciente não precise fixar o membro com outros músculos (AIDS p. 11; exemplos nas AIDS Figs. 13, 20, 30 e 33) (Fig. A).",
          "Use alavanca tal que um paciente de força normal fique ‘empatado’ com o examinador — assim a fraqueza mínima aparece (AIDS Figs. 23 e 72) (Fig. B).",
          "Use sempre a mesma técnica em todos os pacientes: só assim se aprende a variação normal de força entre pessoas (AIDS p. 11).",
          "Teste de quebra (break test): articulação em posição neutra, intermediária; estabilize o segmento proximal; aumente a resistência gradualmente, em 3 a 5 segundos, até o máximo, em vez de um empurrão súbito (SHULTZ p. 112).",
          "Leitura do teste de quebra (SHULTZ p. 112): forte e indolor = normal; forte e doloroso = lesão musculotendínea; fraco e indolor = lesão nervosa ou ruptura completa da unidade musculotendínea; fraco e doloroso = lesão grave (fratura, instabilidade).",
        ],
        figs: ["AIDS p. 21 | A", "AIDS p. 27 | B"],
      },
      {
        t: "Escala MRC de força muscular",
        tabela: {
          cab: ["Grau", "Definição", "Observação"],
          linhas: [
            ["0", "Nenhuma contração", "Sem contração visível ou palpável"],
            ["1", "Esboço de contração", "Contração vista ou palpada, sem mover a articulação"],
            ["2", "Movimento completo sem a gravidade", "Testar no plano horizontal (gravidade eliminada)"],
            ["3", "Movimento contra a gravidade", "Sem resistência adicional"],
            ["4", "Movimento contra a gravidade e alguma resistência", "Grau mais heterogêneo; ver subdivisões abaixo"],
            ["5", "Força normal", "Vence resistência plena do examinador"],
          ],
        },
        itens: [
          "A escala não é linear; o grau 4 cobre faixa enorme. AIDS aceita 4−, 4 e 4+ para resistência leve, moderada e forte (AIDS p. 12). MIN3 propõe 4+/5 (fraqueza clara contra resistência) e 5−/5 (fraqueza mínima) (MIN3 p. 110).",
          "Visão contrária: os autores do OXFORD recomendam apenas números inteiros, por duvidarem da reprodutibilidade de 4+ e 4− (OXFORD p. 286). Escolha um critério e use-o sempre.",
          "Se a ADM está limitada por contratura, gradue sobre o arco disponível e registre a limitação; se a dor limita a força, anote (MIN3 p. 110).",
        ],
        figs: ["AIDS p. 12", "MIN3 p. 110", "OXFORD p. 286"],
      },
      {
        t: "Sensibilidade",
        itens: [
          "Peça ao paciente que contorne com o dedo a área alterada: se ela tem forma de território de nervo (ex.: cutâneo femoral lateral na meralgia parestésica — AIDS Fig. 61), mapeie com toque leve (algodão ou ponta do dedo) e dor (alfinete limpo; agulha corta a pele) (AIDS p. 12).",
          "Mapeie da área insensível para a normal; na hiperpatia, inverta o sentido (AIDS p. 12).",
          "Separe as modalidades: cordões posteriores ipsilaterais (toque leve, vibração, posição articular) × tratos espinotalâmicos cruzados (dor e temperatura) (AIDS p. 12).",
          "Vibração (diapasão de 128 Hz) é sensível para neuropatia desmielinizante (AIDS p. 12; MIN3 p. 183). Discriminação de dois pontos é quantificável, mas só confiável na face e nas polpas digitais (AIDS p. 12).",
          "Comece com estímulo no limiar normal ou abaixo e engrosse se necessário (AIDS p. 12). Propriocepção: segure o hálux pelas faces medial e lateral, não por cima e por baixo (MIN3 p. 184).",
          "Dermátomos se sobrepõem muito: secção de uma raiz pode dar área mínima de hipoestesia. A área de um nervo periférico é mais constante que a de uma raiz (AIDS p. 12). Alguns nervos variam muito entre pessoas (radial superficial — AIDS Fig. 27; cutâneo femoral lateral — Fig. 61; cutâneo femoral posterior — Fig. 64); o ulnar quase sempre divide o dedo anular (AIDS Fig. 48) (Fig. C).",
        ],
        figs: ["AIDS p. 43 | C", "MIN3 p. 182", "MIN3 p. 183"],
      },
      {
        t: "Reflexos profundos: graduação e técnica",
        tabela: {
          cab: ["Grau", "Resposta"],
          linhas: [
            ["0", "Ausente"],
            ["1+", "Hipoativo"],
            ["2+", "Normal"],
            ["3+", "Vivo, hiperativo, sem clônus"],
            ["4+", "Hiperativo com clônus (registrar nº de batidas ou ‘sustentado’)"],
          ],
        },
        itens: [
          "Paciente relaxado e bem posicionado; força mínima do martelo capaz de dar resposta máxima e reprodutível; compare com o lado oposto e com os demais reflexos (MIN3 p. 147).",
          "Procure difusão (overflow) para outro nível: ex.: ao pesquisar o bicipital, a extensão do punho junto com a flexão do cotovelo indica hiperreflexia (MIN3 p. 147).",
          "Manobra de Jendrassik (contração voluntária à distância) facilita reflexos difíceis (MIN3 p. 160).",
        ],
        figs: ["MIN3 p. 147", "MIN3 p. 148"],
      },
      {
        t: "Reflexos de rotina: nível e via eferente",
        tabela: {
          cab: ["Reflexo", "Nível de teste", "Via eferente", "Como obter", "Fonte"],
          linhas: [
            ["Bicipital", "C5", "C5, C6 — n. musculocutâneo", "Dedo do examinador sobre o tendão do bíceps; percutir o próprio dedo", "MIN3 p. 149"],
            ["Braquiorradial (estilorradial)", "C6", "C6 — n. radial", "Cotovelo em flexão moderada; percutir o tendão no terço distal do rádio", "MIN3 p. 149"],
            ["Tricipital", "C7", "— n. radial", "Braço abduzido, antebraço pendente; percutir o tendão acima do olécrano", "MIN3 p. 151"],
            ["Adutor", "L3", "L3 — n. obturatório", "Percutir os tendões adutores na face medial distal da coxa", "MIN3 p. 152"],
            ["Patelar", "L4", "L3, L4 — n. femoral", "Joelho em flexão moderada, perna pendente; percutir o ligamento da patela", "MIN3 p. 152"],
            ["Isquiotibial medial", "L5", "— n. isquiático", "Sentado; dedo sobre o tendão medial; percutir o dedo", "MIN3 p. 153"],
            ["Isquiotibial lateral", "S1", "— n. isquiático", "Sentado; dedo sobre o tendão do bíceps femoral", "MIN3 p. 154"],
            ["Aquileu", "S1 (S2)", "n. tibial — tríceps sural", "Flexão plantar reflexa ao percutir o tendão do calcâneo", "AIDS p. 76"],
          ],
        },
        itens: [
          "Sinais de liberação: Babinski (estímulo da borda lateral da planta em direção ao antepé), Chaddock (abaixo do maléolo lateral) e Hoffmann (flexão do polegar e indicador ao ‘peteleco’ na falange distal do médio) (MIN3 p. 155–157). Hoffmann pode existir em pessoas normais; a assimetria é que pesa (MIN3 p. 222).",
          "Reflexo cruzado dos adutores (adução contralateral ao percutir o patelar ou o adutor) = difusão, em geral por lesão do NMS (MIN3 p. 152).",
        ],
        figs: ["MIN3 p. 149", "MIN3 p. 152"],
      },
      {
        t: "NMS × NMI (lesão central × periférica)",
        tabela: {
          cab: ["Achado", "NMS (encéfalo/medula)", "NMI (raiz, plexo, nervo)"],
          linhas: [
            ["Reflexos", "Exaltados", "Diminuídos ou abolidos"],
            ["Tônus", "Normal ou aumentado; espasticidade", "Normal ou diminuído; sem espasticidade"],
            ["Distribuição da fraqueza", "Abaixo de um nível (bilateral) ou em padrão de homúnculo (unilateral)", "No território de uma raiz ou de um nervo; distal > proximal na polineuropatia"],
            ["Fasciculações", "Ausentes", "Podem existir"],
            ["Babinski / Hoffmann", "Podem estar presentes", "Ausentes"],
            ["Atrofia", "Pode surgir (crônica)", "Pode surgir (crônica)"],
          ],
        },
        itens: [
          "Abaixo de L2–L3 (cauda equina) a lesão da coluna produz padrão de NMI (MIN3 p. 222).",
          "Movimentos que fraquejam cedo no NMS: abdução do ombro, abdução dos dedos, flexão do quadril e dorsiflexão do tornozelo (marcados ‘++’ na tabela do AIDS p. 76).",
        ],
        figs: ["MIN3 p. 222", "AIDS p. 76"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-neuro-principios" },
    fontesTexto: [
      "O'Brien (Guarantors of Brain) — Aids to the Examination of the Peripheral Nervous System, 6ª ed. (2023), Introdução e tabela de movimentos, pp. 1–2 e 66",
      "Miller, Heckert & Davis — The 3-Minute Musculoskeletal & Peripheral Nerve Exam (2009), caps. 2–4 e 7, pp. 91, 128–141, 162–165, 199–203",
      "Thomas & Monaghan — Oxford Handbook of Clinical Examination and Practical Skills, 2ª ed., cap. 8, pp. 266–268",
      "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries, 4ª ed. (2016), cap. 7, p. 95",
      "Ball et al. — Seidel's Guide to Physical Examination, 9ª ed. (2019), cap. 22 (sistema musculoesquelético)",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. PLEXO BRAQUIAL
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-neuro-plexo-braquial",
    regiao: "neuro",
    grupo: "Neurológico",
    titulo: "Plexo braquial: anatomia, lesões e exame",
    resumo:
      "Raízes C5–T1 → troncos → divisões → fascículos → nervos terminais. Os ramos que saem antes dos troncos (dorsal da escápula, torácico longo) e dos troncos (supraescapular) são a chave para separar lesão de raiz, de tronco e de fascículo. Erb (C5–C6) e Klumpke (C8–T1) são os padrões clássicos.",
    tags: ["plexo braquial", "raízes", "troncos", "fascículos", "Erb", "Erb-Duchenne", "Klumpke", "Horner", "dorsal da escápula", "torácico longo", "supraescapular", "escápula alada", "plexo pré-fixado", "plexo pós-fixado"],
    secoes: [
      {
        t: "Organização",
        itens: [
          "Raízes: ramos ventrais de C5 a T1 (Fig. A). Variações: plexo pré-fixado (grande contribuição de C4, sem T1) e pós-fixado (sem C5, com T2) (NETTERMSK p. 255).",
          "Troncos: superior (C5–C6), médio (C7) e inferior (C8–T1), no trígono posterior do pescoço, entre os escalenos anterior e médio.",
          "Divisões: cada tronco dá divisão anterior e posterior atrás da clavícula. As posteriores formam o fascículo posterior (nervos dos extensores); as anteriores dos troncos superior e médio formam o fascículo lateral e a anterior do inferior forma o medial (nervos dos flexores) (NETTERMSK p. 256).",
          "Fascículos na axila, nomeados pela relação com a artéria axilar, envoltos com os vasos na bainha axilar (NETTERMSK p. 254).",
          "Nervos terminais: musculocutâneo (lateral), mediano (raízes lateral e medial), ulnar (medial), axilar e radial (posterior).",
        ],
        figs: ["NETTERMSK p. 255 | A", "AIDS p. 16"],
      },
      {
        t: "Ramos colaterais (localizam o nível)",
        tabela: {
          cab: ["Origem", "Nervo", "Raízes", "Músculo(s)", "Significado clínico"],
          linhas: [
            ["Raiz C5", "Dorsal da escápula", "C5 (C4)", "Romboides, levantador da escápula", "Romboides fracos = lesão na raiz (proximal ao tronco)"],
            ["Raízes C5–C7", "Torácico longo", "C5, C6, C7", "Serrátil anterior", "Escápula alada; fraqueza sugere lesão radicular/proximal"],
            ["Tronco superior", "Supraescapular", "C5, C6", "Supraespinal, infraespinal", "Comprometido na lesão do tronco superior; poupado se a lesão for no fascículo"],
            ["Tronco superior", "N. do subclávio", "C5, C6", "Subclávio", "Sem valor prático no exame"],
            ["Fascículo lateral", "Peitoral lateral", "C5, C6, C7", "Peitoral maior (cabeça clavicular)", "Separa lesão de fascículo lateral"],
            ["Fascículo medial", "Peitoral medial; cutâneos medial do braço e do antebraço", "C8, T1", "Peitorais; pele medial do braço/antebraço", "Hipoestesia medial do antebraço = lesão proximal ao ulnar"],
            ["Fascículo posterior", "Subescapulares; toracodorsal", "C5–C8", "Subescapular, redondo maior; latíssimo do dorso", "Fracos junto com deltoide e extensores = fascículo posterior"],
          ],
        },
        itens: [
          "Base: NETTERMSK p. 255–256 e AIDS Fig. 4. Raízes dos músculos conforme AIDS p. 64 e legendas das figuras (o latíssimo aparece como C6, C7 na tabela e C6, C7, C8 na legenda — AIDS p. 22 e p. 74).",
        ],
        figs: ["NETTERMSK p. 256", "AIDS p. 16", "AIDS p. 74"],
      },
      {
        t: "Padrões de lesão",
        itens: [
          "Tronco superior / C5–C6 (Erb-Duchenne): tração que afasta a cabeça do ombro — queda sobre o pescoço, parto com flexão lateral excessiva; também mochila pesada comprimindo o tronco superior. Fraqueza de abdução, rotação externa e flexão do cotovelo; braço em rotação interna e cotovelo estendido (‘gorjeta do garçom’) (NETTERMSK p. 264) (Fig. B).",
          "Tronco inferior / C8–T1 (Klumpke): abdução súbita e forçada do braço (agarrar-se ao cair; tração no parto). Quadro semelhante ao da lesão do fascículo medial: mão e antebraço; com frequência síndrome de Horner (NETTERMSK p. 264) (Fig. B).",
          "Fascículo posterior: axilar + radial (deltoide e extensores do braço, antebraço, punho e dedos), mais subescapulares e toracodorsal; hipoestesia lateral do ombro e dorso do braço, antebraço e mão (NETTERMSK p. 264).",
          "Fascículo lateral: musculocutâneo (flexão do cotovelo muito fraca) + parte do mediano (pronação e flexão do punho/dedos apenas enfraquecidas, porque o fascículo medial ainda supre parte); hipoestesia lateral do antebraço e polpas radiais (NETTERMSK p. 264).",
          "Fascículo medial: ulnar + raiz medial do mediano; hipoestesia C8–T1 (borda medial da mão, antebraço e braço) (NETTERMSK p. 264).",
          "Lesão de C4 pode acompanhar a do plexo superior e paralisar o frênico (NETTERMSK p. 264).",
        ],
        figs: ["NETTERMSK p. 264 | B"],
      },
      {
        t: "Território sensitivo das lesões do plexo",
        itens: [
          "Lesão completa (C5–T1): anestesia de quase todo o membro abaixo do ombro (AIDS Fig. 5) (Fig. C).",
          "Raízes superiores (C5, C6): faixa lateral do braço e do antebraço até o polegar (AIDS Fig. 6) (Fig. C).",
          "Raízes inferiores (C8, T1): borda medial da mão, antebraço e braço (AIDS Fig. 7) (Fig. D).",
        ],
        figs: ["AIDS p. 17 | C", "AIDS p. 18 | D"],
      },
      {
        t: "Exame dos músculos proximais (AIDS Figs. 2–16)",
        tabela: {
          cab: ["Músculo", "Nervo (raízes)", "Como testar", "Figura"],
          linhas: [
            ["Trapézio (fibras superiores)", "Acessório + C3, C4", "Elevar o ombro contra resistência; ver e palpar a parte superior", "AIDS p. 15"],
            ["Trapézio (fibras inferiores)", "Acessório + C3, C4", "Empurrar a parede com cotovelos estendidos; palpar fibras inferiores", "AIDS p. 15"],
            ["Romboides", "Dorsal da escápula (C4, C5)", "Mão apoiada na cintura; empurrar a palma para trás contra a mão do examinador; palpar ventres mediais à escápula", "AIDS p. 19"],
            ["Serrátil anterior", "Torácico longo (C5, C6, C7)", "Empurrar a parede; observar escápula alada", "AIDS p. 19"],
            ["Peitoral maior, cabeça clavicular", "Peitoral lateral (C5, C6)", "Braço acima da horizontal, empurrar para a frente", "AIDS p. 20"],
            ["Peitoral maior, cabeça esternocostal", "Peitorais lateral e medial (C6, C7, C8, T1)", "Aduzir o braço contra resistência", "AIDS p. 20"],
            ["Supraespinal", "Supraescapular (C5, C6)", "Abduzir o braço contra resistência; palpar a fossa supraespinal", "AIDS p. 21"],
            ["Infraespinal", "Supraescapular (C5, C6)", "Rotação externa com cotovelo a 90°, examinador apoia o cotovelo e impede abdução", "AIDS p. 21"],
            ["Latíssimo do dorso", "Toracodorsal (C6, C7, C8)", "Aduzir o braço horizontal contra resistência; ventre contrai também à tosse", "AIDS p. 22"],
            ["Redondo maior", "Subescapular (C5, C6, C7)", "Aduzir o braço elevado contra resistência", "AIDS p. 23"],
          ],
        },
        figs: ["AIDS p. 15", "AIDS p. 19", "AIDS p. 21", "AIDS p. 22"],
      },
      {
        t: "Roteiro de localização",
        itens: [
          "1) Mapeie fraqueza e sensibilidade por nervo terminal (ver tema dos nervos do membro superior). 2) Se mais de um nervo está acometido, procure o menor ponto comum: fascículo, tronco ou raiz. 3) Teste os ramos que saem antes desse ponto — romboides e serrátil (raízes), supra/infraespinal (tronco superior), peitoral e latíssimo (fascículos).",
          "Na diagrama do AIDS os músculos aparecem na ordem de inervação e mostram de onde saem os ramos motores e cutâneos — guia direto para o nível da lesão (AIDS p. 12; Fig. 4).",
          "Horner ipsilateral (ptose, miose) em lesão do plexo inferior sugere comprometimento proximal de T1 (NETTERMSK p. 264).",
        ],
        figs: ["AIDS p. 16"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-neuro-plexo-braquial" },
    fontesTexto: [
      "O'Brien (Guarantors of Brain) — Aids to the Examination of the Peripheral Nervous System, 6ª ed. (2023), Plexo braquial, Figs. 2–17, pp. 5–13 e 64",
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 10, pp. 246–256 (Figs. 10.17–10.19; correlação clínica 10.26)",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. NERVOS DO MEMBRO SUPERIOR
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-neuro-membro-superior",
    regiao: "neuro",
    grupo: "Neurológico",
    titulo: "Nervos do membro superior: musculocutâneo, axilar, radial, mediano e ulnar — músculos e territórios",
    resumo:
      "Para cada nervo terminal: músculos na ordem de inervação (proximal → distal), raízes e território sensitivo. A ordem permite localizar a lesão — o que está acima do ponto lesado fica preservado. Cada músculo tem o teste de força ilustrado no AIDS.",
    tags: ["musculocutâneo", "axilar", "radial", "interósseo posterior", "mediano", "interósseo anterior", "ulnar", "território sensitivo", "ordem de inervação", "mão caída", "garra ulnar", "teste de força"],
    secoes: [
      {
        t: "Como usar",
        itens: [
          "A ordem na tabela segue a de inervação (AIDS p. 64–65): se um músculo está fraco e o seguinte, mais proximal, está forte, a lesão está entre os dois ramos.",
          "Raízes: as principais vêm primeiro; o AIDS destaca em negrito a raiz dominante (AIDS p. 12).",
          "O flexor curto do polegar é com frequência inervado, todo ou em parte, pelo ulnar (AIDS p. 75) — não use isoladamente para o mediano.",
        ],
      },
      {
        t: "Nervo → músculos → raízes → território sensitivo",
        tabela: {
          cab: ["Nervo", "Músculos (ordem de inervação)", "Raízes", "Território sensitivo"],
          linhas: [
            ["Musculocutâneo (C5, C6, C7)", "Coracobraquial; bíceps braquial; braquial", "Bíceps C5, C6; braquial C5, C6, C7", "Face lateral do antebraço (n. cutâneo lateral do antebraço) — AIDS Fig. 19"],
            ["Axilar (C5, C6)", "Redondo menor; deltoide", "C5, C6", "Face lateral do ombro (cutâneo lateral superior do braço) — AIDS Fig. 22"],
            ["Radial (tronco)", "Tríceps (cabeças longa, lateral, medial); braquiorradial; extensor radial longo do carpo", "Tríceps C6, C7, C8; braquiorradial e ERLC C5, C6", "Lesão alta: dorso do braço, antebraço e dorso radial da mão — AIDS Fig. 26"],
            ["Interósseo posterior (radial profundo)", "Supinador; extensor ulnar do carpo; extensor dos dedos; abdutor longo do polegar; extensor longo do polegar; extensor curto do polegar; extensor do indicador", "Supinador C6, C7; demais C7, C8", "Sem território cutâneo; o ramo superficial do radial supre o dorso radial da mão (área variável) — AIDS Fig. 27"],
            ["Mediano (tronco)", "Pronador redondo; flexor radial do carpo; flexor superficial dos dedos; abdutor curto do polegar; flexor curto do polegar*; oponente do polegar; lumbricais I e II", "PR e FRC C6, C7; FSD C7, C8, T1; tenares e lumbricais C8, T1", "Face palmar dos três dedos e meio radiais e palma radial; no túnel do carpo o ramo palmar é poupado — AIDS Fig. 38 A/B"],
            ["Interósseo anterior (mediano)", "Pronador quadrado; flexor profundo dos dedos I e II; flexor longo do polegar", "C7, C8", "Sem território cutâneo"],
            ["Ulnar", "Flexor ulnar do carpo; flexor profundo dos dedos III e IV; hipotenares; adutor do polegar; flexor curto do polegar*; interósseos palmares e dorsais; lumbricais III e IV", "FUC e FPD III–IV C7, C8; intrínsecos C8, T1", "Dedo mínimo e metade ulnar do anular, palma e dorso ulnar; varia com o nível — AIDS Fig. 48 A/B/C"],
          ],
        },
        itens: [
          "* Flexor curto do polegar: mediano e/ou ulnar (AIDS p. 75). Fontes: AIDS p. 64–65 e diagramas dos nervos (Figs. 18, 21, 25, 37, 47); coracobraquial e redondo menor conforme MIN3 p. 168 e p. 170.",
          "O cutâneo medial do antebraço sai do fascículo medial, não do ulnar: hipoestesia da face medial do antebraço junto com déficit ulnar aponta lesão proximal ao cotovelo — plexo ou raiz C8–T1 (AIDS Fig. 49).",
        ],
        figs: ["AIDS p. 64", "AIDS p. 65", "MIN3 p. 167"],
      },
      {
        t: "Musculocutâneo e axilar",
        itens: [
          "Diagramas: musculocutâneo (AIDS Fig. 18) e axilar (AIDS Fig. 21), com ramos cutâneos (Fig. A).",
          "Bíceps: flexão do antebraço supinado contra resistência; ver e palpar o ventre (AIDS Fig. 20). Com o antebraço neutro, o braquiorradial (radial) assume — não confunda (AIDS Fig. 30).",
          "Deltoide: abdução contra resistência para fibras anteriores e médias (AIDS Fig. 23) e retração do braço abduzido para as posteriores (AIDS Fig. 24) (Fig. B).",
          "Território do axilar: face lateral do ombro (AIDS Fig. 22); do musculocutâneo: face lateral do antebraço (AIDS Fig. 19).",
          "Anatomia correlata: NETTERMSK Fig. 10.21 (musculocutâneo) e Fig. 10.19 (axilar e radial).",
        ],
        figs: ["AIDS p. 24 | A", "AIDS p. 27 | B", "NETTERMSK p. 259", "AIDS p. 26"],
      },
      {
        t: "Radial e interósseo posterior",
        itens: [
          "Diagrama do radial: ordem dos ramos e origem do cutâneo posterior do antebraço (AIDS Fig. 25) (Fig. A).",
          "Tronco: tríceps — extensão do cotovelo contra resistência (AIDS Fig. 28); braquiorradial — flexão com antebraço em posição neutra (Fig. 30); ERLC — extensão com desvio radial do punho (Fig. 29).",
          "Interósseo posterior: supinador com cotovelo estendido (Fig. 31); ECU — extensão com desvio ulnar (Fig. 32); extensor dos dedos — manter a extensão das MCF com a mão apoiada (Fig. 33) (Fig. B); ALP, ELP (extensão da IF do polegar) e ECP (extensão da MCF do polegar) (Figs. 34–36).",
          "Lesão do interósseo posterior: queda dos dedos sem queda do punho (ERLC preservado, o punho estende com desvio radial) e sem perda sensitiva.",
          "Lesão no sulco do radial (compressão contra a diáfise do úmero, ‘paralisia do sábado à noite’ — AIDS p. 3): mão caída; a sensibilidade alterada fica na área do ramo superficial (AIDS Fig. 27).",
          "Anatomia correlata: NETTERMSK Fig. 10.20 (radial no antebraço).",
        ],
        figs: ["AIDS p. 28 | A", "AIDS p. 33 | B", "AIDS p. 29", "NETTERMSK p. 257"],
      },
      {
        t: "Mediano e interósseo anterior",
        itens: [
          "Diagrama do mediano com ramos cutâneos (AIDS Fig. 37) (Fig. A).",
          "Pronador redondo — pronação contra resistência (Fig. 39); FRC — flexão com desvio radial (Fig. 40); FSD — flexão da IFP com a falange proximal fixa; não exclui ação do FPD (Fig. 41).",
          "Interósseo anterior: FPD do indicador — flexão da IFD com a média fixa (Fig. 42); FLP — flexão da IF do polegar com a proximal fixa (Fig. 43). Lesão isolada: pinça polegar-indicador sem flexão das falanges distais (‘sinal do O’), sem perda sensitiva.",
          "Tenares: abdutor curto do polegar — abdução perpendicular à palma; ver e palpar (Fig. 44) (Fig. B); oponente (Fig. 45); 1º lumbrical-interósseo (Fig. 46).",
          "Sensibilidade: lesão no antebraço inclui a palma radial; no túnel do carpo a palma é poupada porque o ramo palmar não passa pelo túnel (AIDS Fig. 38 A/B) (Fig. C).",
          "Anatomia correlata: NETTERMSK Fig. 10.23.",
        ],
        figs: ["AIDS p. 36 | A", "AIDS p. 40 | B", "AIDS p. 37 | C", "NETTERMSK p. 262"],
      },
      {
        t: "Ulnar",
        itens: [
          "Diagrama do ulnar com ramos cutâneos palmar e dorsal (AIDS Fig. 47) (Fig. A).",
          "FUC: ao abduzir o dedo mínimo, o tendão do FUC aparece porque fixa o pisiforme — se o FUC está íntegro o tendão aparece mesmo com o abdutor do mínimo paralisado (AIDS Fig. 50); teste direto: flexão com desvio ulnar do punho (Fig. 51).",
          "FPD III e IV: flexão da IFD com a falange média fixa (Fig. 52). Hipotênares (Figs. 53–54); 1º interósseo dorsal — abdução do indicador, ver e palpar o ventre (Fig. 55) (Fig. B); 2º interósseo palmar — adução do indicador (Fig. 56); adutor do polegar (Fig. 57).",
          "Nível pela sensibilidade (AIDS Fig. 48) (Fig. C): A — acima do ramo cutâneo dorsal (dorso e palma ulnar); B — entre o dorsal e o palmar (palma ulnar e dedos); C — abaixo do palmar (só dedos). Na lesão no canal de Guyon o dorso ulnar da mão é poupado.",
          "Anatomia correlata: NETTERMSK Fig. 10.22.",
        ],
        figs: ["AIDS p. 42 | A", "AIDS p. 47 | B", "AIDS p. 43 | C", "NETTERMSK p. 260"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-neuro-membro-superior" },
    fontesTexto: [
      "O'Brien (Guarantors of Brain) — Aids to the Examination of the Peripheral Nervous System, 6ª ed. (2023), Figs. 18–57 e tabelas de inervação, pp. 14–38 e 64–65",
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 10, Figs. 10.19–10.23, pp. 248–254",
      "Miller, Heckert & Davis — The 3-Minute Musculoskeletal & Peripheral Nerve Exam (2009), cap. 4, pp. 148–152",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. PLEXO LOMBOSSACRAL E NERVOS DO MEMBRO INFERIOR
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-neuro-plexo-lombossacral",
    regiao: "neuro",
    grupo: "Neurológico",
    titulo: "Plexo lombossacral e nervos do membro inferior",
    resumo:
      "Plexo lombar (femoral, obturatório, cutâneo femoral lateral) e sacral (glúteos superior e inferior, isquiático → tibial e fibular comum, cutâneo femoral posterior). Tabela nervo → músculos na ordem de inervação → raízes → território, com o teste de força de cada músculo no AIDS. Lembre: no membro inferior quase nenhum movimento depende de uma só raiz.",
    tags: ["plexo lombar", "plexo sacral", "femoral", "obturatório", "glúteo superior", "glúteo inferior", "isquiático", "tibial", "fibular comum", "fibular profundo", "fibular superficial", "sural", "safeno", "cutâneo femoral lateral", "pé caído"],
    secoes: [
      {
        t: "Organização",
        itens: [
          "Plexo lombar (ramos ventrais de L1–L4, dentro do psoas): ílio-hipogástrico, ilioinguinal, genitofemoral, cutâneo femoral lateral, femoral (L2–L4) e obturatório (L2–L4) (NETTERMSK Figs. 11.23–11.25) (Fig. A).",
          "Plexo sacral (L4–S3, tronco lombossacral + raízes sacrais, sobre o piriforme): glúteo superior, glúteo inferior, cutâneo femoral posterior e isquiático (NETTERMSK Fig. 11.23).",
          "O isquiático é, na verdade, dois nervos — tibial e fibular comum — em feixes separados até o piriforme (AIDS Fig. 60). Por isso uma lesão ‘do isquiático’ pode poupar parcialmente um dos componentes; o fibular costuma sofrer mais.",
          "Diagramas do AIDS com ordem de inervação: plexo (Fig. 58), face anterior (Fig. 59) e face posterior do membro (Fig. 60) (Fig. B).",
        ],
        figs: ["NETTERMSK p. 319 | A", "AIDS p. 49 | B", "AIDS p. 50", "AIDS p. 51"],
      },
      {
        t: "Nervo → músculos → raízes → território sensitivo",
        tabela: {
          cab: ["Nervo", "Músculos (ordem de inervação)", "Raízes", "Território sensitivo"],
          linhas: [
            ["Ramos de L1–L3 + femoral", "Iliopsoas", "L1, L2, L3", "—"],
            ["Femoral", "Quadríceps femoral (reto femoral, vastos lateral, intermédio e medial)", "L2, L3, L4", "Face anterior e medial da coxa; face medial da perna e do pé (safeno) — AIDS Fig. 62"],
            ["Obturatório", "Adutores longo e magno (parte)", "L2, L3, L4", "Face medial da coxa — AIDS Fig. 63"],
            ["Glúteo superior", "Glúteos médio e mínimo; tensor da fáscia lata", "L4, L5, S1", "—"],
            ["Glúteo inferior", "Glúteo máximo", "L5, S1, S2", "—"],
            ["Isquiático (coxa) → tibial", "Semitendíneo, bíceps femoral, semimembranáceo; gastrocnêmio e sóleo; tibial posterior; flexor longo dos dedos (e do hálux); intrínsecos da planta (abdutor do hálux, abdutor do mínimo, interósseos)", "Isquiotibiais L5, S1, S2; tríceps sural S1, S2; tibial posterior L4, L5; FLD L5, S1, S2; intrínsecos S1, S2", "Tronco do isquiático: quase toda a perna abaixo do joelho, exceto a face medial — AIDS Fig. 65; tibial: planta — Fig. 70; sural: borda lateral do pé — Fig. 69"],
            ["Isquiático → fibular profundo", "Tibial anterior; extensor longo dos dedos; extensor longo do hálux; extensor curto dos dedos", "TA L4, L5; ELD e ELH L5 (S1); ECD L5, S1", "Primeiro espaço interdigital dorsal — AIDS Fig. 68"],
            ["Isquiático → fibular superficial", "Fibulares longo e curto", "L5, S1", "Fibular comum acima do superficial: face lateral da perna e dorso do pé — AIDS Fig. 67"],
            ["Cutâneo femoral lateral", "— (sensitivo)", "L2, L3", "Face anterolateral da coxa (meralgia parestésica) — AIDS Fig. 61"],
            ["Cutâneo femoral posterior", "— (sensitivo)", "S1–S3", "Face posterior da coxa — AIDS Fig. 64"],
          ],
        },
        itens: [
          "Fontes: AIDS p. 65 (raízes dos músculos) e legendas das Figs. 72–89; a tabela traz ELD e ELH como L5 e as legendas como L5, S1 — por isso ‘L5 (S1)’. Raízes dos cutâneos (L2, L3 e S1–S3) conforme o diagrama do plexo (AIDS Fig. 58; NETTERMSK Fig. 11.23).",
          "Planta do pé: territórios dos plantares medial e lateral, sural e ramos calcâneos (AIDS Fig. 71).",
        ],
        figs: ["AIDS p. 65", "AIDS p. 57", "NETTERMSK p. 320", "NETTERMSK p. 321"],
      },
      {
        t: "Quadril e coxa: testes de força",
        itens: [
          "Iliopsoas: flexão da coxa contra resistência com quadril e joelho fletidos (AIDS Fig. 72) (Fig. A).",
          "Quadríceps: estender a perna contra resistência com quadril e joelho fletidos; para fraqueza discreta, partir do joelho totalmente fletido (AIDS Fig. 73) (Fig. A).",
          "Adutores: em decúbito dorsal, joelho estendido, aduzir contra resistência (Fig. 74). Glúteos médio e mínimo: rotação interna da coxa com quadril e joelho fletidos (Fig. 75) e abdução com o membro estendido (Fig. 76) (Fig. B).",
          "Glúteo máximo: em decúbito dorsal, joelho estendido, estender o quadril contra resistência (Fig. 77). Isquiotibiais: flexão do joelho em decúbito dorsal (Fig. 78) ou ventral, palpando bíceps lateralmente e semitendíneo medialmente (Fig. 79).",
        ],
        figs: ["AIDS p. 58 | A", "AIDS p. 60 | B", "AIDS p. 59", "AIDS p. 61"],
      },
      {
        t: "Perna e pé: testes de força",
        itens: [
          "Gastrocnêmio: flexão plantar com o joelho estendido; para fraqueza leve, apoio unipodal com elevação do calcanhar sustentada (AIDS Fig. 80). Sóleo: flexão plantar com joelho fletido (Fig. 81) (Fig. A).",
          "Tibial posterior: inversão contra resistência; tendão visível atrás do maléolo medial (Fig. 82). Flexores longos: flexão dos dedos (Fig. 83). Intrínsecos: ‘encher a concha’ da planta (Fig. 84).",
          "Tibial anterior: dorsiflexão contra resistência (Fig. 85) (Fig. B). ELD (Fig. 86), ELH — dorsiflexão da falange distal do hálux (Fig. 87), ECD — palpar o ventre no dorso lateral do pé (Fig. 88).",
          "Fibulares: eversão contra resistência; palpar os tendões curto (acima) e longo (abaixo) (Fig. 89) (Fig. C).",
          "Pé caído: fibular comum (dorsiflexão e eversão fracas; inversão preservada) × L5 (inversão e abdução do quadril também fracas, porque tibial posterior e glúteo médio recebem L5) — o tibial posterior e o glúteo médio separam as duas hipóteses (AIDS p. 65).",
        ],
        figs: ["AIDS p. 62 | A", "AIDS p. 64 | B", "AIDS p. 67 | C", "AIDS p. 63"],
      },
      {
        t: "Territórios sensitivos de valor localizatório",
        itens: [
          "Femoral × L4: o safeno (femoral) cobre a face medial da perna; hipoestesia medial com quadríceps e adutores fracos sugere raiz/plexo lombar, pois os adutores são do obturatório (AIDS Figs. 62–63).",
          "Fibular profundo: só o 1º espaço interdigital dorsal (AIDS Fig. 68) — útil na síndrome compartimental anterior.",
          "Isquiático + cutâneo femoral posterior (lesão na região glútea): soma a face posterior da coxa ao território do isquiático (AIDS Fig. 66).",
          "Sural: borda lateral do pé e do tornozelo (AIDS Fig. 69) (Fig. A).",
        ],
        figs: ["AIDS p. 56 | A", "AIDS p. 54", "AIDS p. 55", "NETTERMSK p. 324"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-neuro-plexo-lombossacral" },
    fontesTexto: [
      "O'Brien (Guarantors of Brain) — Aids to the Examination of the Peripheral Nervous System, 6ª ed. (2023), Plexo lombossacral e nervos do membro inferior, Figs. 58–89, pp. 39–57 e 65",
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 11, Figs. 11.23–11.28, pp. 311–317",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. DERMÁTOMOS, MIÓTOMOS E REFLEXOS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-neuro-dermatomos",
    regiao: "neuro",
    grupo: "Neurológico",
    titulo: "Dermátomos, miótomos e reflexos",
    resumo:
      "Como as raízes saem da coluna, onde testar cada dermátomo (pontos-chave), quais movimentos representam cada miótomo e que reflexo acompanha cada raiz. Os mapas de dermátomos são aproximados — as linhas axiais entre dermátomos não consecutivos são as fronteiras mais confiáveis.",
    tags: ["dermátomos", "miótomos", "reflexos", "raiz nervosa", "pontos-chave sensitivos", "radiculopatia", "hérnia de disco", "C5", "C6", "C7", "C8", "T1", "L4", "L5", "S1", "linha axial"],
    secoes: [
      {
        t: "Raízes e vértebras",
        itens: [
          "Na coluna cervical as raízes saem acima da vértebra de mesmo número e junto ao disco: a hérnia lateral C5–C6 comprime a raiz C6 (AIDS Fig. 1) (Fig. A).",
          "Há oito raízes cervicais e sete vértebras: abaixo de C7 cada raiz sai abaixo da vértebra de mesmo número (AIDS Fig. 1).",
          "Na lombar a raiz sai pelo forame livre do disco e é atingida pela protrusão lateral do disco situado acima da vértebra correspondente — ex.: a raiz L5 pela hérnia L4–L5 (AIDS Fig. 1).",
        ],
        figs: ["AIDS p. 14 | A"],
      },
      {
        t: "Dermátomos: como ler os mapas",
        itens: [
          "Há grande sobreposição entre dermátomos vizinhos; lesão de uma só raiz pode dar área pequena de hipoestesia. Já o herpes-zóster pode ser extenso por ocupar toda a área com alguma inervação daquela raiz (AIDS p. 12).",
          "Os mapas são um meio-termo; as linhas axiais grossas, que separam dermátomos não consecutivos, são as fronteiras mais confiáveis (AIDS p. 12).",
          "Membro superior: face anterior (AIDS Fig. 93) e posterior (Fig. 94) (Fig. B). Membro inferior: Fig. 95 (Fig. C). Corpo inteiro com nervos periféricos: Figs. 96–97.",
          "No Netter, os dermátomos aparecem segundo Keegan e Garrett, com zonas autônomas — áreas de inervação praticamente pura de uma raiz, melhores para teste clínico (NETTERMSK Figs. 10.17 e 11.21).",
        ],
        figs: ["AIDS p. 70 | B", "AIDS p. 72 | C", "NETTERMSK p. 254", "NETTERMSK p. 317"],
      },
      {
        t: "Pontos-chave para testar cada dermátomo",
        tabela: {
          cab: ["Raiz", "Ponto de teste", "Fonte"],
          linhas: [
            ["C4", "Topo da articulação acromioclavicular", "MIN3 p. 172"],
            ["C5", "Face lateral da fossa cubital", "MIN3 p. 172"],
            ["C6", "Dorso da falange proximal do polegar", "MIN3 p. 172"],
            ["C7", "Dorso da falange proximal do dedo médio", "MIN3 p. 172"],
            ["C8", "Dorso da falange proximal do dedo mínimo", "MIN3 p. 173"],
            ["T1", "Face medial (ulnar) da fossa cubital", "MIN3 p. 173"],
            ["L2", "Terço médio da face anterior da coxa", "MIN3 p. 179"],
            ["L3", "Côndilo femoral medial", "MIN3 p. 179"],
            ["L4", "Maléolo medial", "MIN3 p. 179"],
            ["L5", "Dorso do pé na 2ª articulação metatarsofalângica", "MIN3 p. 179"],
            ["S1", "Base do 5º dedo (na classificação ASIA usa-se a borda lateral do calcanhar)", "MIN3 p. 180"],
            ["S2", "Linha média da fossa poplítea", "MIN3 p. 180"],
          ],
        },
        figs: ["MIN3 p. 172", "MIN3 p. 179"],
      },
      {
        t: "Movimentos comumente testados (miótomos) — raiz, reflexo, nervo e músculo",
        tabela: {
          cab: ["Movimento", "Raiz", "Reflexo", "Nervo", "Músculo principal", "Fraco no NMS"],
          linhas: [
            ["Abdução do ombro", "C5", "—", "Axilar", "Deltoide", "++"],
            ["Flexão do cotovelo (supinado)", "C5, C6", "Bicipital", "Musculocutâneo", "Bíceps", "—"],
            ["Flexão do cotovelo (neutro)", "C6", "Braquiorradial", "Radial", "Braquiorradial", "—"],
            ["Extensão do cotovelo", "C7", "Tricipital", "Radial", "Tríceps", "+"],
            ["Extensão radial do punho", "C6", "—", "Radial", "Extensor radial longo do carpo", "+"],
            ["Extensão dos dedos", "C7", "—", "Interósseo posterior", "Extensor dos dedos", "+"],
            ["Flexão dos dedos", "C8", "Flexor dos dedos", "Interósseo anterior / ulnar / mediano", "FLP e FPD do indicador (IA); FPD anular e mínimo (ulnar); demais flexores (mediano)", "—"],
            ["Abdução dos dedos", "T1", "—", "Ulnar / mediano", "1º interósseo dorsal / abdutor curto do polegar", "++"],
            ["Flexão do quadril", "L1, L2", "—", "—", "Iliopsoas", "++"],
            ["Adução do quadril", "L2, L3", "Adutor", "Obturatório", "Adutores", "—"],
            ["Extensão do quadril", "L5, S1", "—", "Isquiático", "Glúteo máximo", "—"],
            ["Flexão do joelho", "S1", "—", "Isquiático", "Isquiotibiais", "+"],
            ["Extensão do joelho", "L3, L4", "Patelar", "Femoral", "Quadríceps", "—"],
            ["Dorsiflexão do tornozelo", "L4", "—", "Fibular profundo", "Tibial anterior", "++"],
            ["Eversão do tornozelo", "L5, S1", "—", "Fibular superficial", "Fibulares", "—"],
            ["Flexão plantar do tornozelo", "S1, S2", "Aquileu", "Tibial", "Gastrocnêmio e sóleo", "—"],
            ["Inversão do tornozelo", "L4, L5", "—", "Tibial", "Tibial posterior", "—"],
            ["Extensão do hálux", "L5", "Babinski (resposta)", "Fibular profundo", "Extensor longo do hálux", "—"],
          ],
        },
        itens: [
          "Tabela adaptada do AIDS p. 76: a coluna ‘Fraco no NMS’ marca os movimentos que enfraquecem de forma evidente nas lesões do neurônio motor superior (++ mais que +).",
          "Referências para o membro inferior no OXFORD: flexão do quadril L1–L3, extensão L5–S1, abdução L4–S1, adução L2–L4, flexão do joelho L5–S1, extensão L3–L4, dorsiflexão L4–L5, flexão plantar S1–S2 (OXFORD p. 287). Pequenas diferenças entre fontes são esperadas — a inervação real é plurissegmentar.",
        ],
        figs: ["AIDS p. 76", "OXFORD p. 286", "OXFORD p. 287"],
      },
      {
        t: "Síntese por raiz (radiculopatias mais comuns)",
        tabela: {
          cab: ["Raiz", "Força", "Reflexo", "Sensibilidade (ponto-chave)"],
          linhas: [
            ["C5", "Abdução do ombro (deltoide), flexão do cotovelo", "Bicipital", "Face lateral da fossa cubital"],
            ["C6", "Flexão do cotovelo em neutro, extensão radial do punho", "Braquiorradial (e bicipital)", "Polegar"],
            ["C7", "Extensão do cotovelo e dos dedos", "Tricipital", "Dedo médio"],
            ["C8", "Flexão dos dedos (FPD)", "—", "Dedo mínimo"],
            ["T1", "Abdução dos dedos", "—", "Face medial da fossa cubital"],
            ["L3", "Adução do quadril, extensão do joelho", "Adutor / patelar", "Côndilo femoral medial"],
            ["L4", "Dorsiflexão do tornozelo, extensão do joelho, inversão", "Patelar", "Maléolo medial"],
            ["L5", "Extensão do hálux, inversão, eversão, abdução do quadril", "Isquiotibial medial", "Dorso do pé (2ª MTF)"],
            ["S1", "Flexão plantar, eversão, flexão do joelho, extensão do quadril", "Aquileu / isquiotibial lateral", "Base do 5º dedo / borda lateral do calcanhar"],
          ],
        },
        itens: ["Montada a partir de AIDS p. 76 e MIN3 pp. 149–154, 172–180."],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-neuro-dermatomos" },
    fontesTexto: [
      "O'Brien (Guarantors of Brain) — Aids to the Examination of the Peripheral Nervous System, 6ª ed. (2023), Fig. 1, Dermátomos (Figs. 90–97) e tabela de movimentos, pp. 2, 4, 58–63 e 66",
      "Miller, Heckert & Davis — The 3-Minute Musculoskeletal & Peripheral Nerve Exam (2009), caps. 3 e 4, pp. 130–135, 153–154 e 160–161",
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), Figs. 10.17 e 11.21, pp. 246 e 309",
      "Thomas & Monaghan — Oxford Handbook of Clinical Examination and Practical Skills, 2ª ed., cap. 8, pp. 266–268",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. NEUROPATIAS COMPRESSIVAS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-neuro-compressivas",
    regiao: "neuro",
    grupo: "Neurológico",
    titulo: "Neuropatias compressivas e de encarceramento: onde e como examinar",
    resumo:
      "Duas famílias: encarceramento (nervo preso em túnel osteofibroso ou ao cruzar plano fascial) e compressão externa (nervo superficial entre pele e osso). Para cada sítio: o que testar na força, onde procurar a alteração sensitiva e quais testes provocativos usar — com a acurácia publicada.",
    tags: ["túnel do carpo", "túnel cubital", "canal de Guyon", "síndrome do pronador", "interósseo anterior", "interósseo posterior", "arcada de Frohse", "meralgia parestésica", "fibular comum", "túnel do tarso", "Tinel", "Phalen", "flexão do cotovelo", "compressão do carpo", "mononeuropatia"],
    secoes: [
      {
        t: "Conceito",
        itens: [
          "Encarceramento: o nervo passa por túnel osteofibroso ou atravessa plano fascial. Compressão: o nervo fica pouco protegido entre a pele e o osso e sofre pressão externa (AIDS p. 3).",
          "Os sítios aparecem marcados com seta vermelha nos diagramas dos nervos do AIDS (AIDS p. 3).",
          "Mononeuropatia pode ser a primeira manifestação de mononeurite múltipla, polineuropatia subjacente, vasculite, diabetes ou neuropatia hereditária com suscetibilidade à pressão — pense nisso quando o quadro for atípico ou recorrente (AIDS p. 3).",
        ],
        figs: ["AIDS p. 13"],
      },
      {
        t: "Mapa dos sítios",
        tabela: {
          cab: ["Nervo / sítio", "Mecanismo", "Força: o que testar (AIDS)", "Sensibilidade", "Provocação"],
          linhas: [
            ["Mediano — síndrome do pronador", "Encarceramento entre as cabeças do pronador redondo", "FSD, FPD do indicador, FLP, tenares (Figs. 41–45)", "Inclui palma radial (Fig. 38 A)", "Pressão sobre o pronador; pronação resistida"],
            ["Interósseo anterior", "Entre as cabeças do pronador, com o mediano ou isolado (considerar amiotrofia nevrálgica)", "FPD do indicador e FLP (Figs. 42–43)", "Sem perda", "—"],
            ["Mediano — túnel do carpo", "Sob o retináculo dos flexores", "Abdutor curto e oponente do polegar (Figs. 44–45)", "Polpas radiais; palma poupada (Fig. 38 B)", "Phalen, Tinel, compressão do carpo"],
            ["Ulnar — túnel cubital", "Entre as cabeças do FUC com o cotovelo em flexão máxima", "FPD III–IV, intrínsecos (Figs. 52–57)", "Inclui dorso ulnar (Fig. 48 A)", "Flexão do cotovelo, pressão, Tinel"],
            ["Ulnar — sulco epicondilar (‘paralisia ulnar tardia’)", "Compressão no sulco", "Como acima", "Como acima", "Tinel no sulco"],
            ["Ulnar — canal de Guyon", "Compressão, em geral por cisto sinovial", "Intrínsecos; FPD e FUC preservados", "Dorso ulnar poupado (Fig. 48 B/C)", "Pressão no canal"],
            ["Ulnar — ramo motor profundo", "Compressão no hâmulo do hamato", "Interósseos e adutor do polegar", "Sem perda", "—"],
            ["Interósseo posterior", "Entre as cabeças do supinador (arcada de Frohse)", "Extensores dos dedos e ECU; ERLC preservado (Figs. 32–36)", "Sem perda", "Compressão do supinador"],
            ["Radial — diáfise do úmero (‘sábado à noite’)", "Compressão contra a diáfise", "Extensores do punho e dedos; tríceps em geral poupado", "Ramo superficial (Fig. 27)", "—"],
            ["Radial superficial", "Compressão contra a borda lateral do rádio", "Sem déficit motor", "Dorso radial da mão (Fig. 27)", "Tinel"],
            ["Cutâneo femoral lateral (meralgia)", "Encarceramento no ligamento inguinal, medial à EIAS", "Sem déficit motor", "Face anterolateral da coxa (Fig. 61)", "Pressão medial à EIAS"],
            ["Isquiático / cutâneo femoral posterior", "Compressão onde entram na coxa, abaixo do glúteo máximo", "Isquiotibiais e toda a perna (Figs. 78–89)", "Figs. 64–66", "—"],
            ["Fibular comum", "Encarceramento na cabeça da fíbula (inserção do fibular longo) ou compressão contra ela", "Tibial anterior, ELH, fibulares (Figs. 85–89); tibial posterior preservado", "Face lateral da perna e dorso do pé (Fig. 67)", "Tinel no colo da fíbula"],
            ["Tibial — túnel do tarso", "Encarceramento sob o retináculo dos flexores", "Intrínsecos da planta (Fig. 84)", "Planta (Figs. 70–71)", "Tinel retromaleolar medial"],
          ],
        },
        itens: [
          "Sítios e mecanismos conforme AIDS p. 3; túnel do tarso conforme CLINTEST p. 301–302. Os números das figuras referem-se ao AIDS.",
          "Notalgia parestésica: ramos cutâneos dorsais de T2/T3–T6 presos ao atravessar os eretores da espinha (AIDS p. 3; Fig. 17).",
        ],
        figs: ["AIDS p. 13", "AIDS p. 37", "AIDS p. 43", "AIDS p. 55"],
      },
      {
        t: "Túnel do carpo: exame e acurácia",
        itens: [
          "Phalen: flexão máxima do punho por 60 s; positivo se surgem sintomas no território do mediano (Fig. A). Phalen invertido: extensão máxima (NETTEREX p. 596).",
          "Tinel: percussão sobre o mediano no punho; positivo com formigamento no território (Fig. B) (NETTEREX p. 593; CLINTEST p. 175).",
          "Compressão do carpo (Durkan): polegares sobre o ligamento transverso do carpo, até 30 s (NETTEREX p. 599).",
          "Phalen: sensibilidade 0,34 a 0,85 e especificidade 0,40 a 0,79 nos estudos com eletrodiagnóstico; no melhor estudo LR+ 4,0 e LR− 0,19 (NETTEREX p. 597). Uma variante com antebraços verticais e flexão por gravidade teve sens. 0,79, esp. 0,92, LR+ 9,88 (NETTEREX p. 598).",
          "Tinel: sensibilidade 0,23 a 0,90 e especificidade 0,58 a 0,91; LR+ entre 0,98 e 4,7 (NETTEREX p. 594–595). Confiabilidade interexaminador do Tinel κ 0,35 a 0,81; do Phalen κ 0,79 a 0,88 (NETTEREX p. 593 e 596).",
          "Compressão do carpo: sens. 0,64, esp. 0,30 em população de atenção primária (NETTEREX p. 599).",
          "Leitura prática: nenhum teste isolado confirma ou exclui; some sintomas noturnos, distribuição, atrofia tenar e fraqueza do abdutor curto do polegar antes de pedir eletroneuromiografia.",
        ],
        figs: ["NETTEREX p. 596 | A", "NETTEREX p. 593 | B", "CLINTEST p. 177", "NETTEREX p. 599"],
      },
      {
        t: "Túnel cubital: exame e acurácia",
        itens: [
          "Flexão do cotovelo: flexão máxima, antebraço supinado, punho neutro, 60 s; positivo com sintomas no território ulnar — sens. 0,75, esp. 0,99, LR+ 75, LR− 0,25 (NETTEREX p. 547; CLINTEST p. 152) (Fig. A).",
          "Pressão provocativa: cotovelo a 20° de flexão, pressão sobre o ulnar logo proximal ao túnel por 60 s — sens. 0,89, esp. 0,98, LR+ 44,5, LR− 0,11 (NETTEREX p. 547).",
          "Flexão + pressão combinadas: sens. 0,98, esp. 0,95, LR+ 19,6, LR− 0,02 — melhor para excluir (NETTEREX p. 547).",
          "Tinel proximal ao túnel cubital: sens. 0,70, esp. 0,98, LR+ 35, LR− 0,31 (NETTEREX p. 547) (Fig. B).",
          "Teste de rotação interna do ombro (ombro a 90° de abdução, rotação interna máxima e 10° de flexão; cotovelo a 90°; 10 s): sens. 0,80, esp. 1,00 (NETTEREX p. 547).",
          "Atenção: estudos pequenos, comparando doentes com assintomáticos — a especificidade tende a ficar superestimada.",
          "Força: FPD do anular e mínimo (AIDS Fig. 52) e 1º interósseo dorsal (Fig. 55); sinal de Froment para o adutor do polegar (CLINTEST p. 181).",
        ],
        figs: ["CLINTEST p. 152 | A", "NETTEREX p. 548 | B", "CLINTEST p. 181", "AIDS p. 45"],
      },
      {
        t: "Outros sítios: pontos de exame",
        itens: [
          "Interósseo posterior: compressão do supinador — dor/sintomas ao pressionar o ventre do supinador com supinação resistida (CLINTEST p. 153) (Fig. A). Procure queda dos dedos com punho que estende em desvio radial.",
          "Mediano no antebraço: diferencie de túnel do carpo pela alteração sensitiva na palma (AIDS Fig. 38 A) e pela fraqueza do FPD do indicador e FLP.",
          "Fibular comum: palpar e percutir o nervo no colo da fíbula; testar dorsiflexão, extensão do hálux e eversão, conferindo inversão (tibial posterior) preservada para afastar L5 (AIDS Figs. 82, 85, 89).",
          "Túnel do tarso: Tinel atrás do maléolo medial e teste do garrote (tourniquet) (CLINTEST p. 302) (Fig. B).",
          "Meralgia parestésica: área de hipoestesia anterolateral da coxa sem déficit motor nem alteração de reflexo (AIDS Fig. 61).",
        ],
        figs: ["CLINTEST p. 153 | A", "CLINTEST p. 302 | B", "AIDS p. 52"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-neuro-compressivas" },
    fontesTexto: [
      "O'Brien (Guarantors of Brain) — Aids to the Examination of the Peripheral Nervous System, 6ª ed. (2023), Neuropatias compressivas e de encarceramento, p. 3, e figuras dos nervos",
      "Cleland, Koppenhaver & Su — Netter's Orthopaedic Clinical Examination: An Evidence-Based Approach, 3ª ed. (2016), cap. 10, pp. 542–543, e cap. 11, pp. 589–595",
      "Buckup — Clinical Tests for the Musculoskeletal System, 2ª ed. (Thieme, 2008), caps. 3, 4 e 7, pp. 135–136, 158–164 e 284–285",
    ],
  },
];

/** Testes desta(s) região(ões): mesmo id do Reider (ef-...) substitui o original; ids novos entram como novos. */
export const TESTES_NEURO_GERAL: TesteExame[] = [];
