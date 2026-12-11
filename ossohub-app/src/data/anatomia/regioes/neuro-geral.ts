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
  // ─────────────────────────────────────────────────────────────────────────────
  // 7. SEQUÊNCIA DO EXAME MUSCULOESQUELÉTICO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-geral-sequencia",
    regiao: "geral",
    grupo: "Exame sistemático",
    titulo: "Sequência do exame musculoesquelético: inspeção, palpação, ADM, força, neurológico, testes especiais",
    resumo:
      "Roteiro fixo para qualquer articulação: olhar, palpar, mover (ativo e passivo), testar força, fazer o exame neurológico e só então os testes especiais e a função. Comparar com o lado são, examinar a articulação acima e abaixo e conhecer a ADM normal de cada articulação.",
    tags: ["sequência do exame", "inspeção", "palpação", "ADM", "amplitude de movimento", "goniometria", "sensação final", "end-feel", "força", "teste de quebra", "testes especiais", "entorse", "graduação ligamentar", "ADM normal"],
    secoes: [
      {
        t: "Estrutura",
        itens: [
          "Olhar → palpar → mover (ativo, depois passivo) → testes especiais → função (OXFORD p. 381). Mesma ordem em MIN3: inspeção, palpação, ADM e por fim testes especiais e manobras provocativas (MIN3 p. 25).",
          "Versão detalhada (MSKHAND p. 50): observação; movimentos fisiológicos ativos e passivos; testes de integridade articular; testes musculares (força, controle, comprimento); testes neurológicos (integridade e neurossensibilidade); testes especiais (vasculares, partes moles); palpação; movimentos acessórios.",
          "Examine a articulação acima e a abaixo da queixa (ex.: cotovelo → ombro e punho) (OXFORD p. 381).",
          "A história gera as hipóteses; o exame confirma ou refuta — e quase todo diagnóstico musculoesquelético depende de achado objetivo (LAWRY p. 15).",
          "Escolha a profundidade pelo contexto: rastreio rápido, exame geral (pesquisa de sinovite em várias articulações) ou exame regional com testes especiais (LAWRY p. 16).",
        ],
        figs: ["MSKHAND p. 50", "OXFORD p. 381"],
      },
      {
        t: "Inspeção",
        itens: [
          "Comece pela observação informal desde a entrada: como se move, se evita mover, se parece com dor, se muda de posição o tempo todo; órteses e auxílios de marcha e se estão bem usados (MSKHAND p. 50).",
          "Postura de frente, de lado e de costas; volume e simetria musculares, atrofia, fasciculação, deformidade, alinhamento, edema e lesões de pele (SEIDEL p. 543; MSKHAND p. 50).",
          "Simetria bilateral não é absoluta: o antebraço dominante de quem pratica esporte de raquete ou trabalho braçal é maior (SEIDEL p. 543).",
        ],
      },
      {
        t: "Palpação",
        itens: [
          "Palpe ossos, articulações, tendões e músculos; deixe por último as articulações inflamadas ou dolorosas (SEIDEL p. 543; OXFORD p. 385).",
          "Procure calor, dor à pressão, aumento de volume, crepitação, espessamento sinovial e resistência ao movimento (SEIDEL p. 543).",
          "Dor à palpação isolada é subjetiva; precisa de achado objetivo (edema, calor, sinovite) que a corrobore (LAWRY p. 41).",
        ],
      },
      {
        t: "Amplitude de movimento (ADM)",
        itens: [
          "Ativa antes da passiva. Limitação só ativa → músculo ou tendão; ativa e passiva limitadas → problema intrínseco da articulação (OXFORD p. 381).",
          "A passiva costuma exceder a ativa em cerca de 5°; discrepância maior sugere fraqueza verdadeira ou lesão articular (SEIDEL p. 543).",
          "Estabilize o segmento proximal; sem isso o paciente substitui com movimento de outras articulações (ex.: hiperestender a coluna para ‘ganhar’ flexão do ombro) (SHULTZ p. 100). Use goniômetro com o eixo sobre o eixo articular e confira os braços antes de ler (SHULTZ p. 100; SEIDEL p. 543) (Fig. A).",
          "Sobrepressão no fim do arco: se a resistência é normal e não reproduz sintomas, a articulação está ‘liberada’ (MSKHAND p. 60).",
          "Sensação final (end-feel) normal: aproximação de partes moles (flexão do joelho), capsular/firme (rotações do ombro e do quadril), osso com osso (extensão do cotovelo). Anormal: vazia (dor intensa — fratura, inflamação aguda, neoplasia), elástica com rebote (menisco bloqueando a extensão) e espasmo (MSKHAND p. 61).",
        ],
        figs: ["SEIDEL p. 543 | A", "MSKHAND p. 61"],
      },
      {
        t: "ADM normal por articulação",
        tabela: {
          cab: ["Articulação", "Movimento", "ADM normal", "Fonte"],
          linhas: [
            ["Coluna cervical", "Flexão / extensão", "0–45° / 0–45°", "MIN3 p. 29"],
            ["Coluna cervical", "Rotação / inclinação lateral", "0–70° / 0–40°", "MIN3 p. 29"],
            ["Ombro", "Flexão / extensão", "0–180° / 0–45°", "MIN3 p. 29"],
            ["Ombro", "Abdução / adução", "0–170° / 0–45°", "MIN3 p. 29"],
            ["Ombro", "Rotação externa / interna", "0–90° / 0–90°", "MIN3 p. 29"],
            ["Cotovelo", "Flexão / extensão", "0–150° / 0–10°", "MIN3 p. 45"],
            ["Antebraço (cotovelo a 90°)", "Supinação / pronação", "0–80° / 0–70°", "MIN3 p. 45"],
            ["Punho", "Flexão / extensão", "0–80° / 0–70°", "MIN3 p. 54"],
            ["Punho", "Desvio radial / ulnar", "0–20° / 0–30°", "MIN3 p. 54"],
            ["Dedos", "Flexão MCF / IFP / IFD", "0–90° / 0–100° / 0–80°", "MIN3 p. 54"],
            ["Coluna toracolombar", "Flexão", "0–110° ou tocar os pés", "MIN3 p. 66"],
            ["Coluna lombar", "Extensão / rotação", "0–30° / 0–20°", "MIN3 p. 66"],
            ["Coluna toracolombar", "Inclinação lateral", "≈30° para cada lado", "MIN3 p. 67"],
            ["Quadril", "Flexão / extensão", "0–125° / 0–30°", "MIN3 p. 68–69"],
            ["Quadril", "Rotação interna / externa", "0–40° / 0–60°", "MIN3 p. 67–68"],
            ["Joelho", "Flexão / extensão", "0–140° / 0–10°", "MIN3 p. 85"],
            ["Tornozelo", "Flexão plantar / dorsiflexão", "0–45° / 0–20°", "MIN3 p. 97"],
            ["Tornozelo/pé", "Inversão / eversão", "Comparar com o lado oposto", "MIN3 p. 97"],
          ],
        },
        itens: [
          "A ADM média varia com idade, sexo e outros fatores; a coluna toracolombar do idoso pode ser limitada por cifose ou lordose (MIN3 p. 25). Compare sempre com o lado são.",
        ],
        figs: ["MIN3 p. 29", "MIN3 p. 45", "MIN3 p. 54", "MIN3 p. 85"],
      },
      {
        t: "Força e exame neurológico",
        itens: [
          "Gradue pela escala MRC (ver tema “Exame neurológico periférico”). Teste de quebra: posição intermediária, estabilização proximal, resistência crescente em 3–5 s (SHULTZ p. 112) (Fig. A).",
          "Forte e doloroso = lesão musculotendínea; fraco e indolor = nervo ou ruptura completa (SHULTZ p. 112).",
          "Neurológico do segmento: miótomos, dermátomos e reflexos da região (ver “Dermátomos, miótomos e reflexos”). Nunca encerre um exame de coluna ou de membro com déficit sem ele.",
        ],
        figs: ["SHULTZ p. 112 | A"],
      },
      {
        t: "Testes especiais e testes ligamentares",
        itens: [
          "Faça primeiro no lado não acometido: relaxa o paciente e mostra o ‘normal’ dele, já que a frouxidão varia entre pessoas (SHULTZ p. 105).",
          "Explique antes, estabilize o segmento proximal e aplique a força com firmeza, sem agravar a lesão (SHULTZ p. 105).",
          "Graduação da entorse pelo teste de estresse: grau I — dor e sensação final firme, sem frouxidão; grau II — algum deslocamento, dor importante e final inicialmente frouxo que firma; grau III — final aberto (sem parada) (SHULTZ p. 104).",
          "Escolha os testes pela hipótese e pela acurácia (LR+ alto para confirmar, LR− baixo para excluir) — ver tema “Como interpretar a acurácia dos testes”.",
        ],
        figs: ["SHULTZ p. 104"],
      },
      {
        t: "Lista de verificação (por articulação)",
        itens: [
          "1) Inspecionar tamanho, contorno, pele. 2) Palpar pele, músculos, saliências ósseas e cápsula. 3) ADM ativa; passiva se a ativa estiver limitada. 4) Testar músculos. 5) Orientar e promover saúde (JARVIS p. 1292).",
          "Registre de forma padronizada; no rastreio: MMSS, MMII, coluna e marcha — ‘normais’ ou cada achado (deformidade, aumento de volume, atrofia, ADM em graus) (LAWRY p. 38).",
        ],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-geral-sequencia" },
    fontesTexto: [
      "Lawry — Systematic Musculoskeletal Examinations (McGraw-Hill, 2012), caps. 1–3",
      "Miller, Heckert & Davis — The 3-Minute Musculoskeletal & Peripheral Nerve Exam (2009), cap. 1, pp. 6–78",
      "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries, 4ª ed. (2016), caps. 6–7, pp. 82–95",
      "Petty & Ryder — Musculoskeletal Examination and Assessment, 5ª ed., cap. 3, pp. 37–48",
      "Ball et al. — Seidel's Guide to Physical Examination, 9ª ed. (2019), cap. 22, p. 533",
      "Jarvis — Physical Examination and Health Assessment, 4ª ed. canadense, cap. 24 (lista de verificação)",
      "Thomas & Monaghan — Oxford Handbook of Clinical Examination and Practical Skills, 2ª ed., cap. 10, pp. 362–366",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 8. RASTREIO RÁPIDO (GALS / 3 MINUTOS)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-geral-gals",
    regiao: "geral",
    grupo: "Exame sistemático",
    titulo: "Rastreio rápido do aparelho locomotor (GALS e exame de 3 minutos)",
    resumo:
      "GALS (marcha, membros superiores, membros inferiores, coluna) e o exame de rastreio musculoesquelético de Lawry, feito em 3 a 4 minutos, detectam rapidamente qual articulação ou região merece exame detalhado. Servem para o paciente sem queixa localizada, para o pré-participação esportiva e para o politraumatizado estável.",
    tags: ["GALS", "rastreio", "triagem", "exame de 3 minutos", "screening", "marcha", "sinal da prece", "compressão das metacarpofalângicas", "pré-participação"],
    secoes: [
      {
        t: "Quando usar",
        itens: [
          "GALS: rastreio de anormalidade na ausência de sintomas e para decidir quais articulações examinar em detalhe (OXFORD p. 381–382).",
          "Exame de rastreio musculoesquelético (SMSE) de Lawry: componente musculoesquelético do exame clínico completo ou do pré-participação esportiva; leva cerca de 3 a 4 minutos com prática. O exame geral (pesquisa de sinovite) leva 6 a 8 minutos (LAWRY p. 16).",
          "Achado anormal no rastreio → exame regional completo daquela articulação.",
        ],
        figs: ["LAWRY p. 16"],
      },
      {
        t: "GALS — componentes",
        itens: [
          "G — Marcha: andar, virar e voltar. Esperado: movimento simétrico e suave, balanço dos braços, sem inclinação pélvica, passo normal, capacidade de iniciar, parar e virar rápido (OXFORD p. 382).",
          "A — Braços (sentado): inspecionar atrofia e deformidade de ombros, cotovelos, punhos e dedos; comprimir transversalmente as 2ª–5ª metacarpofalângicas (dor sugere sinovite); abdução acima da cabeça; mãos na nuca (rotação externa) e na região lombar (rotação interna); extensão do cotovelo; sinal da prece e da prece invertida (extensão e flexão do punho); preensão de força (fechar o punho escondendo as unhas) e de precisão (polpas no polegar) (OXFORD p. 382).",
          "L — Pernas (deitado): inspecionar joelho, tornozelo e pé e atrofia do quadríceps; comprimir transversalmente os metatarsos; flexão de quadril e joelho ativa e passiva; rotação interna do quadril; pesquisa de derrame no joelho (onda e choque patelar); dorsiflexão e flexão plantar do tornozelo (OXFORD p. 382).",
          "S — Coluna (em pé): de costas, escoliose, volume paravertebral, glúteo e ombros, nível das cristas ilíacas; de lado, cifose torácica e lordoses; palpar o ponto médio do supraespinal; flexão lombar (tocar os pés; Schober); inclinação lateral cervical (orelha no ombro) (OXFORD p. 382).",
          "Valores de referência de ADM: use a tabela do tema “Sequência do exame musculoesquelético” (MIN3).",
        ],
        figs: ["OXFORD p. 382"],
      },
      {
        t: "Exame de rastreio de Lawry (SMSE) — sequência",
        itens: [
          "Sentado — membros superiores: dorso e palma das mãos; abrir os dedos e fechar o punho; inspecionar os punhos fechados em supinação e pronação; extensão e flexão do punho; flexão e extensão do cotovelo; deltoides; flexão do ombro (braços à frente e acima da cabeça); rotação interna (mãos nas costas) e externa (mãos atrás da cabeça) (LAWRY p. 23 e 37) (Fig. A).",
          "Deitado — membros inferiores: flexão do quadril (coxa ao tórax); com quadril e joelho a 90°, levar o tornozelo medialmente (rotação externa) e lateralmente (rotação interna); quadríceps; flexão e extensão dos joelhos; dorsiflexão e flexão plantar; mediopé, dedos e planta (LAWRY p. 23 e 37).",
          "Em pé — alinhamento de joelhos, panturrilhas, calcanhares e pés por trás; coluna cervical (flexão, extensão, rotação, inclinação lateral); toracolombar (inclinação lateral, flexão, extensão) — na flexão, observar de trás para rastrear escoliose (LAWRY p. 23 e 35).",
          "Marcha: claudicação, ritmo irregular, assimetria; fases de apoio e balanço (LAWRY p. 23 e 36).",
          "Registro: ‘MS: rastreio de MMSS, MMII, coluna e marcha normal’ ou listar deformidade, aumento de volume, atrofia e ADM alterada (LAWRY p. 38).",
        ],
        figs: ["LAWRY p. 37 | A", "LAWRY p. 38"],
      },
      {
        t: "Armadilhas",
        itens: [
          "Rastreio normal não exclui lesão localizada se há queixa focal: nesse caso faça o exame regional (LAWRY p. 16).",
          "Na criança e no adolescente, acrescente o teste de inclinação anterior (Adams) e o exame de 14 pontos do pré-participação esportiva (PEDEXAM p. 289–290).",
          "Faça a pesquisa de sinovite (compressão das MCF e MTF) sempre — é a forma mais rápida de não perder artrite inflamatória (OXFORD p. 382).",
        ],
        figs: ["PEDEXAM p. 290"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-geral-gals" },
    fontesTexto: [
      "Thomas & Monaghan — Oxford Handbook of Clinical Examination and Practical Skills, 2ª ed., cap. 10, pp. 362–363 (GALS modificado, a partir de Doherty et al., 1992)",
      "Lawry — Systematic Musculoskeletal Examinations (McGraw-Hill, 2012), cap. 2 (Screening Musculoskeletal Examination)",
      "Miller, Heckert & Davis — The 3-Minute Musculoskeletal & Peripheral Nerve Exam (2009), Introdução e cap. 1",
      "Duderstadt — Pediatric Physical Examination, 2ª ed. (2014), cap. 18, pp. 277–278",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 9. ACURÁCIA DOS TESTES
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-geral-acuracia",
    regiao: "geral",
    grupo: "Princípios",
    titulo: "Como interpretar a acurácia dos testes: sensibilidade, especificidade, razões de verossimilhança",
    resumo:
      "Nenhum teste confirma ou exclui com certeza; ele muda a probabilidade. Sensibilidade e especificidade descrevem o teste; razões de verossimilhança (LR) dizem quanto o resultado muda a probabilidade no seu paciente. Confiabilidade (kappa, ICC) e qualidade do estudo (QUADAS) vêm antes de tudo.",
    tags: ["acurácia", "sensibilidade", "especificidade", "razão de verossimilhança", "LR+", "LR−", "valor preditivo", "SnNout", "SpPin", "nomograma de Fagan", "probabilidade pré-teste", "kappa", "ICC", "QUADAS", "QAREL", "confiabilidade"],
    secoes: [
      {
        t: "Confiabilidade antes da acurácia",
        itens: [
          "Um teste só serve se for reprodutível. Intraexaminador: o mesmo examinador repete o resultado; interexaminador: examinadores diferentes concordam (NETTEREX p. 11).",
          "Kappa (κ) para resultados categóricos (positivo/negativo): concordância além do acaso. ICC para dados contínuos (ex.: ADM) (NETTEREX p. 11).",
          "Uma leitura usada no NETTEREX (Shrout): < 0,10 sem confiabilidade; 0,11–0,40 leve; 0,41–0,60 razoável; 0,61–0,80 moderada; > 0,81 substancial (NETTEREX p. 12).",
        ],
      },
      {
        t: "Tabela 2×2",
        tabela: {
          cab: ["", "Doença presente (padrão de referência +)", "Doença ausente (padrão de referência −)", "Medida na linha"],
          linhas: [
            ["Teste +", "a — verdadeiro positivo", "b — falso positivo", "VPP = a/(a+b)"],
            ["Teste −", "c — falso negativo", "d — verdadeiro negativo", "VPN = d/(c+d)"],
            ["Medida na coluna", "Sensibilidade = a/(a+c)", "Especificidade = d/(b+d)", "Acurácia global = (a+d)/(a+b+c+d)"],
          ],
        },
        itens: [
          "O padrão de referência (artroscopia, cirurgia, RM, eletroneuromiografia) e a população estudada determinam os números — sempre confira ambos (NETTEREX p. 12).",
          "Valores preditivos e acurácia global dependem da prevalência; por isso o NETTEREX não os relata (NETTEREX p. 13).",
          "Exemplo do livro (teste de crank × artroscopia): 10 de 12 lesões detectadas (sens. 83%) e 3 de 3 sem lesão negativos (esp. 100%) — amostra pequena, intervalo de confiança largo (NETTEREX p. 17).",
        ],
        figs: ["NETTEREX p. 13"],
      },
      {
        t: "Sensibilidade e especificidade",
        itens: [
          "Sensibilidade: proporção de doentes com teste positivo (taxa de verdadeiros positivos). Teste muito sensível e negativo exclui — SnNout (NETTEREX p. 13) (Fig. A).",
          "Especificidade: proporção de não doentes com teste negativo. Teste muito específico e positivo confirma — SpPin (NETTEREX p. 14) (Fig. B).",
          "Poucos testes clínicos têm as duas altas; e nenhuma delas diz, sozinha, quanto a probabilidade muda no paciente (NETTEREX p. 15).",
          "COOK resume: testes de alta sensibilidade servem de rastreio para excluir quando negativos (COOK p. 16).",
        ],
        figs: ["NETTEREX p. 14 | A", "NETTEREX p. 15 | B"],
      },
      {
        t: "Razões de verossimilhança (LR)",
        itens: [
          "LR+ = sensibilidade / (1 − especificidade). LR− = (1 − sensibilidade) / especificidade (NETTEREX p. 15).",
          "LR+ > 1 aumenta e LR− < 1 diminui a chance de doença; LR = 1 não muda nada (NETTEREX p. 15).",
          "Quando o estudo só traz sensibilidade e especificidade, as LR podem ser calculadas; com especificidade de 100% a LR+ é indefinida (‘infinita’) (NETTEREX p. 15; COOK p. 17).",
        ],
        tabela: {
          cab: ["LR+", "LR−", "Efeito na probabilidade"],
          linhas: [
            ["> 10", "< 0,1", "Grande, muitas vezes conclusivo"],
            ["5 a 10", "0,1 a 0,2", "Moderado"],
            ["2 a 5", "0,2 a 0,5", "Pequeno, às vezes importante"],
            ["1 a 2", "0,5 a 1,0", "Mínimo, raramente importante"],
          ],
        },
        figs: ["NETTEREX p. 16"],
      },
      {
        t: "Da probabilidade pré-teste à pós-teste",
        itens: [
          "Estime a probabilidade pré-teste (prevalência no seu cenário + história + exame já feito). Aplique a LR do resultado no nomograma de Fagan (Fig. A) ou pela conta: odds pré = p/(1−p); odds pós = odds pré × LR; p pós = odds pós/(1+odds pós).",
          "Exemplo do NETTEREX: pré-teste 42% e LR+ 4,2 → pós-teste 71% (NETTEREX p. 18).",
          "Limiar de tratamento: o objetivo do exame não é a certeza, mas levar a probabilidade além do ponto em que se decide tratar (ou abaixo do ponto em que se descarta) (NETTEREX p. 11 e 19) (Fig. B).",
          "Testes em sequência: a pós-teste de um vira a pré-teste do seguinte — desde que sejam razoavelmente independentes.",
        ],
        figs: ["NETTEREX p. 18 | A", "NETTEREX p. 19 | B"],
      },
      {
        t: "Qualidade dos estudos",
        itens: [
          "QUADAS: 14 critérios para julgar estudos de acurácia; uso qualitativo, para identificar fraquezas (NETTEREX p. 19). No NETTEREX, verde = boa qualidade; amarelo = interpretar com cautela; vermelho = cautela forte (NETTEREX p. 19).",
          "QAREL: 11 itens para estudos de confiabilidade (NETTEREX p. 19).",
          "COOK: estudos antigos usavam 7 de 14 ‘sim’ no QUADAS como corte de boa qualidade; os autores consideram 10 ou mais ‘sim’ inequívocos como marca de estudo bem desenhado (COOK p. 15).",
          "Desconfie de estudos que comparam doentes graves com voluntários saudáveis (viés de espectro): especificidade e LR+ saem infladas.",
        ],
        figs: ["COOK p. 15"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-geral-acuracia" },
    fontesTexto: [
      "Cleland, Koppenhaver & Su — Netter's Orthopaedic Clinical Examination: An Evidence-Based Approach, 3ª ed. (2016), cap. 1, pp. 1–11",
      "Cook & Hegedus — Orthopedic Physical Examination Tests: An Evidence-Based Approach, 2ª ed. (2013), cap. 1, pp. 3–5",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 10. EXAME ORTOPÉDICO DA CRIANÇA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-crianca-exame",
    regiao: "pediatria",
    grupo: "Criança",
    titulo: "Exame ortopédico da criança: abordagem, marcos e marcha",
    resumo:
      "Na criança o exame começa antes de tocar: observe brincar, andar e correr. Examine da cabeça aos pés (disrafismo, manchas café com leite, hemi-hipertrofia), conheça os marcos motores e a evolução fisiológica do alinhamento (varo → valgo) e das torções antes de rotular uma variação normal como doença.",
    tags: ["criança", "pediatria", "marcos do desenvolvimento", "marcha", "genu varum", "genu valgum", "ângulo tibiofemoral", "teste de cobertura", "pés planos", "andar na ponta dos pés", "frouxidão ligamentar", "Beighton", "Gowers", "café com leite", "disrafismo"],
    secoes: [
      {
        t: "Abordagem",
        itens: [
          "Ambiente amplo e calmo; converse com os pais sem pressa; explique o que será feito (CHILD p. 18–19).",
          "Comece sem tocar: observe a criança entrando, andando, correndo, subindo na cadeira — coordenação e uso dos membros. Na PC hemiplégica o membro superior afetado não balança e fica fletido ao correr (CHILD p. 19).",
          "Examine sempre na presença dos pais; respeite a privacidade (cubra genitais; adolescente com avental) (CHILD p. 19; PEDEXAM p. 278).",
          "Evite as palavras ‘dor’ e ‘machucar’; deixe o mais doloroso para o fim; se a criança não colabora, examine no colo dos pais, durante a mamada ou o sono — e não presuma achados de um exame incompleto (CHILD p. 20).",
          "Use goniômetro e fita métrica sempre; não estime deformidade angular e discrepância ‘a olho’ (CHILD p. 20).",
          "Lactente só de fralda; criança só de roupa íntima — meias e sapatos escondem achados (PEDEXAM p. 278).",
        ],
      },
      {
        t: "Da cabeça aos pés",
        itens: [
          "Deformidade progressiva do pé pode ser disrafismo espinal: procure tufo de pelos, cicatriz, aumento de volume ou apêndice cutâneo na linha média do dorso (CHILD p. 20–21) (Fig. A).",
          "Manchas café com leite: seis ou mais com > 5 mm antes da puberdade ou > 15 mm depois sugerem neurofibromatose; mancha única grande, de borda irregular, que não cruza a linha média sugere McCune–Albright (CHILD p. 23).",
          "Hemi-hipertrofia exige rastreio de tumor embrionário (Wilms, hepatoblastoma) (CHILD p. 23).",
          "Hematomas em nádegas, pescoço, face e lóbulo da orelha, e fraturas de costela posterior, escápula, esterno, processos espinhosos e lesões metafisárias levantam suspeita de maus-tratos (PEDEXAM p. 278 e 281).",
          "Frouxidão ligamentar: critérios de Wynne-Davies (3 de 5 pares) ou escore de Beighton (CHILD p. 32).",
        ],
        figs: ["CHILD p. 21 | A", "CHILD p. 23"],
      },
      {
        t: "Marcos motores",
        tabela: {
          cab: ["Marco", "Idade esperada", "Sinal de alerta"],
          linhas: [
            ["Controle cervical", "3–6 meses", "Mau controle da cabeça sentado aos 4–6 meses"],
            ["Sentar", "6–9 meses", "Não senta aos 9 meses"],
            ["Engatinhar", "9 meses", "—"],
            ["Ficar em pé e andar com apoio", "10–12 meses", "—"],
            ["Andar", "12–18 meses", "Não anda sozinho aos 18 meses"],
            ["Dominância manual", "Ambidestro até 18 meses–3 anos", "Mão dominante antes de 18 meses (PC, lesão do plexo braquial do outro lado)"],
          ],
        },
        itens: [
          "Idades: CHILD p. 197 (corrigir para prematuridade). Sinais de alerta: PEDEXAM p. 40 e CHILD p. 26. Reflexos primitivos que persistem após 6 meses também são alerta (PEDEXAM p. 40).",
          "Pais costumam acertar quando acham que o filho está atrasado — investigue (PEDEXAM p. 40).",
        ],
        figs: ["CHILD p. 197", "PEDEXAM p. 40"],
      },
      {
        t: "Alinhamento dos membros inferiores com a idade",
        itens: [
          "Ângulo tibiofemoral: cerca de 15° de varo ao nascer → 0° por volta de 18–20 meses → cerca de 10° de valgo aos 3 anos → estabiliza em 6–7° de valgo aos 8–10 anos (Salenius e Vankka; CHILD p. 30) (Fig. A). Há variação étnica no momento do pico de valgo (CHILD p. 30).",
          "Genu varum fisiológico até 2½–3 anos; genu valgum fisiológico até cerca de 7 anos (PEDEXAM p. 281–282).",
          "Distâncias em pé: intermaleolar < 8 cm e intercondilar < 6 cm são consideradas normais (CHILD p. 30). Em obesos as coxas se tocam antes e falseiam a medida.",
          "Teste de cobertura (cover-up) para o varo: criança em decúbito dorsal, cubra a perna abaixo do terço proximal da tíbia; se o eixo femoral e o da tíbia visível formam valgo, o arqueamento é diafisário (fisiológico); ausência de valgo na criança que anda é patológica (ex.: Blount) (CHILD p. 30–31) (Fig. B).",
        ],
        figs: ["CHILD p. 30 | A", "CHILD p. 31 | B"],
      },
      {
        t: "Marcha",
        itens: [
          "Local iluminado, espaço para andar livremente; membros inferiores expostos das cristas ilíacas para baixo; examinador sentado ou ajoelhado, olhos na altura das cristas ilíacas; observar de frente, de lado e de costas; pedir para correr; se usa auxílio, examinar com e sem ele (CHILD p. 38).",
          "Vídeos gravados em casa pelos pais ajudam quando a criança não colabora (CHILD p. 38).",
          "Parâmetros: comprimento do passo e da passada, cadência, velocidade e ângulo de progressão do pé (CHILD p. 37).",
          "Marcha em rotação interna (in-toeing): ângulo de progressão negativo; em geral benigna e melhora com a idade se bilateral, simétrica e indolor; investigar anteversão femoral, torção tibial interna, consolidação viciosa e metatarso aduto (CHILD p. 38).",
          "Marcha na ponta dos pés: afastar diplegia espástica leve, paraparesia espástica hereditária, encurtamento do tendão do calcâneo; unilateral → pensar em discrepância de comprimento (CHILD p. 38).",
          "Pé plano: quase todos nascem com pé plano; o arco adulto forma-se até os 10 anos; flexível e indolor é variante normal (CHILD p. 38). O arco reaparece na ponta dos pés no pé plano flexível (PEDEXAM p. 283).",
          "Sinal de Gowers: para levantar do chão a criança vira de bruços e ‘sobe’ apoiando as mãos nas pernas — fraqueza proximal, ex.: distrofia de Duchenne (PEDEXAM p. 282).",
        ],
        figs: ["CHILD p. 37", "PEDEXAM p. 283"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-crianca-exame" },
    fontesTexto: [
      "Gopinathan (org.) — Clinical Orthopedic Examination of a Child (2021), caps. 1–3 e 13, pp. 1–21 e 180",
      "Duderstadt — Pediatric Physical Examination: An Illustrated Handbook, 2ª ed. (2014), caps. 3 e 18, pp. 26–29 e 264–271",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 11. QUADRIL DA CRIANÇA (DDQ)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-crianca-quadril",
    regiao: "pediatria",
    grupo: "Criança",
    titulo: "Quadril da criança: Ortolani, Barlow, Galeazzi, limitação da abdução",
    resumo:
      "Rastreio clínico da displasia do desenvolvimento do quadril (DDQ) em todo recém-nascido e até a criança andar com marcha normal. Ortolani reduz um quadril luxado; Barlow luxa um quadril instável; depois de algumas semanas, a limitação da abdução e o Galeazzi passam a ser os sinais mais úteis.",
    tags: ["DDQ", "displasia do desenvolvimento do quadril", "Ortolani", "Barlow", "Galeazzi", "Allis", "limitação da abdução", "Klisic", "Tönnis", "pregas glúteas", "Trendelenburg", "Ludloff", "recém-nascido"],
    secoes: [
      {
        t: "Quem examinar e até quando",
        itens: [
          "Todos os recém-nascidos devem ter os quadris examinados; ultrassonografia universal não é recomendada; repetir o exame até a criança andar com marcha estabelecida e registrar os achados (PEDEXAM p. 285).",
          "Fatores de risco: apresentação pélvica, sexo feminino, história familiar, exame positivo (PEDEXAM p. 284); também primiparidade e outras anomalias congênitas (PEDEXAM p. 286).",
          "Com fatores de risco a incidência é de 1% a 10%; 60% a 80% dos quadris com exame positivo no berçário estabilizam em 2 a 8 semanas (PEDEXAM p. 284).",
          "Peso a longo prazo: 9% das artroplastias primárias de quadril — e até 29% das feitas antes dos 60 anos — são por DDQ (PEDEXAM p. 284).",
        ],
      },
      {
        t: "Manobras de instabilidade (recém-nascido e lactente jovem)",
        itens: [
          "Ortolani (redução): quadris e joelhos fletidos a 90°, polegares na face medial da coxa e dedos no trocânter maior; abduzir e empurrar o trocânter para a frente — ‘ressalto’ de redução (clunk) = quadril luxado e redutível (CHILD p. 132–133; teste ef-pediatria-ortolani) (Fig. A).",
          "Barlow (provocação): quadril em adução, pressão axial posterior (para trás e para fora) com o polegar; o quadril que sai e volta é instável — luxável, não luxado (CHILD p. 133; teste ef-pediatria-barlow) (Fig. B).",
          "Examine um quadril de cada vez, estabilizando a pelve e o outro fêmur. Barlow vale até cerca de 6 meses e não deve ser repetido muitas vezes (risco à cartilagem da cabeça femoral) (CHILD p. 133).",
          "Estalido ‘seco’ sem luxação é comum nos primeiros dias e desaparece; estalido que irradia do joelho costuma ser normal (CLINTEST p. 206; PEDEXAM p. 284).",
          "Graus de Tönnis pelo exame: I — instável sem ressalto; II — luxável, reduz com abdução (com ressalto); III — luxa e reduz; IV — luxado irredutível (acetábulo vazio, cabeça palpável atrás, abdução muito limitada) (CLINTEST p. 206).",
          "Em lactente um pouco maior, alternativa: Ludloff–Hohmann — com quadril fletido e abduzido o joelho normalmente flete pela tensão dos isquiotibiais; joelho que estende totalmente sugere quadril instável (CLINTEST p. 206).",
        ],
        figs: ["CHILD p. 133 | A", "CHILD p. 134 | B", "CLINTEST p. 205", "PEDEXAM p. 284"],
      },
      {
        t: "Sinais do quadril luxado estabelecido",
        itens: [
          "Limitação da abdução: sinal confiável; abduzir os dois quadris ao mesmo tempo, criança em superfície firme — redução visível do lado afetado (CHILD p. 118–119) (Fig. A). Comparar sempre; na luxação bilateral a limitação é simétrica.",
          "Galeazzi (Allis): quadris e joelhos fletidos a 90°, pés na mesa — joelho mais baixo do lado luxado (fêmur aparentemente curto) (CHILD p. 126–127; CLINTEST p. 206; teste ef-pediatria-galeazzi) (Fig. B). Falso negativo na luxação bilateral (CLINTEST p. 207).",
          "Pregas da coxa: assimetria deve ser anotada, mas correlaciona-se pouco com doença do quadril (PEDEXAM p. 285).",
          "Klisic: dedo médio no trocânter maior e indicador na EIAS; a linha entre eles aponta para a cicatriz umbilical; no quadril luxado (trocânter alto) passa abaixo do umbigo, entre umbigo e púbis (CHILD p. 133–134) (Fig. C).",
          "Na criança que anda: claudicação indolor (unilateral) ou marcha anserina (bilateral); Trendelenburg positivo (CHILD p. 95; PEDEXAM p. 285).",
        ],
        figs: ["CHILD p. 119 | A", "CHILD p. 127 | B", "CHILD p. 134 | C"],
      },
      {
        t: "Quadril da criança maior: lembrar",
        itens: [
          "Perthes: 4–8 anos, mais em meninos, claudicação que piora ao fim do dia. Escorregamento epifisário: 12–15 anos em meninos e 11–13 em meninas, claudicação dolorosa súbita ou progressiva; na criança mais nova, pensar em endocrinopatia (CHILD p. 95).",
          "ADM indolor praticamente afasta artrite séptica (CHILD p. 118).",
          "Rotação do quadril em decúbito ventral para estimar a anteversão — ver tema dos pés, eixos e torções.",
        ],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-crianca-quadril" },
    fontesTexto: [
      "Gopinathan (org.) — Clinical Orthopedic Examination of a Child (2021), cap. 9 (Examination of Hip Joint in a Child), pp. 95–117",
      "Duderstadt — Pediatric Physical Examination: An Illustrated Handbook, 2ª ed. (2014), cap. 18, pp. 272–274",
      "Buckup — Clinical Tests for the Musculoskeletal System, 2ª ed. (Thieme, 2008), cap. 5, pp. 188–190",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 12. PÉS, EIXOS E COLUNA NA CRIANÇA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-crianca-pes-coluna",
    regiao: "pediatria",
    grupo: "Criança",
    titulo: "Pés, eixos dos membros e coluna na criança: pé torto, metatarso aduto, torções, Adams",
    resumo:
      "Perfil torcional (ângulo de progressão do pé, rotação do quadril, ângulo coxa-pé), avaliação do pé torto congênito e do metatarso aduto, teste de Silfverskiöld e rastreio da escoliose pelo teste de inclinação anterior de Adams — com os valores normais por idade.",
    tags: ["pé torto congênito", "metatarso aduto", "bissetriz do calcanhar", "perfil torcional", "ângulo coxa-pé", "ângulo de progressão do pé", "anteversão femoral", "torção tibial", "Staheli", "Silfverskiöld", "Adams", "escoliose", "escoliômetro", "gibosidade", "Craig"],
    secoes: [
      {
        t: "Perfil torcional (Staheli)",
        itens: [
          "Ângulo de progressão do pé (marcha): normal para fora, média de 6° (−5° a +15°) entre 1 e 3 anos e 4° (−2° a +12°) acima de 4 anos (CHILD p. 31–32) (Fig. A).",
          "Rotação do quadril em decúbito ventral (estima a anteversão): lactente — RI média 40° (10°–60°) e RE 70° (45°–90°); aos 10 anos — RI 50° (25°–65°) e RE 45° (25°–65°). RI > 70° aos 10 anos indica torção femoral aumentada (CHILD p. 27).",
          "Anteversão femoral média: 40° aos 3–12 meses; 31° aos 2 anos; queda de 1–2° por ano dos 3 aos 10 anos; cerca de 20° aos 10–14 anos; cerca de 16° aos 16 anos (CHILD p. 28). Clinicamente estimada pelo teste de Craig (CHILD p. 27 e 203).",
          "Ângulo coxa-pé (decúbito ventral, joelho a 90°): lactente — média −5° (−30° a +20°), ou seja, torção interna; a mudança para externa ocorre sobretudo entre 1 e 5 anos; aos 8–10 anos +10° (−5° a +30°) (CHILD p. 32) (Fig. B).",
          "Eixo transmaleolar: média 25° (0°–45°); o maléolo lateral fica cerca de 25° posterior ao medial por volta dos 8 anos (CHILD p. 31 e 204). Útil quando o pé é deformado e o ângulo coxa-pé não é confiável.",
          "Critérios de Staheli para osteotomia na anteversão: > 8 anos, deformidade com prejuízo estético e funcional significativo, anteversão > 50°, RI > 85° e RE < 10° (CHILD p. 28).",
        ],
        figs: ["CHILD p. 32 | A", "CHILD p. 203 | B", "CHILD p. 28"],
      },
      {
        t: "Pé torto congênito",
        itens: [
          "Inspeção: borda lateral curva, equino (vista lateral), varo do retropé (vista posterior), aduto (vista plantar) (CHILD p. 172) (Fig. A).",
          "Palpe a cabeça do tálus: a partir do maléolo lateral, deslize o polegar para baixo e em direção ao dorso (não para a planta) (CHILD p. 172).",
          "Pé torto complexo: pé curto, hálux estendido, dorso edemaciado e prega transversa medial a lateral na planta (CHILD p. 172).",
          "No recém-nascido, dorsiflexão limitada ou retropé fixo e adução do antepé são anormais e podem indicar pé torto (PEDEXAM p. 282).",
          "Bilateral ou associado a outras deformidades → pense em artrogripose, disrafismo ou síndrome; examine a coluna (CHILD p. 157–158) (Fig. B).",
        ],
        figs: ["CHILD p. 172 | A", "CHILD p. 158 | B"],
      },
      {
        t: "Metatarso aduto",
        itens: [
          "Método da bissetriz do calcanhar: a linha que divide o calcanhar ao meio normalmente passa entre o 2º e o 3º dedos; quanto mais lateral, maior o aduto (CHILD p. 171; figura em p. 203) (Fig. A).",
          "Flexibilidade: rígido — o antepé não abduz passivamente até retificar a borda lateral; parcialmente flexível — retifica; flexível — abduz além da borda reta (CHILD p. 171).",
          "Com o lactente em decúbito dorsal e joelhos a 90°, observe o ângulo coxa-pé e se o antepé passa da linha média (PEDEXAM p. 282–283) (Fig. B). Pé rígido requer avaliação; leve e flexível, alongamento passivo (PEDEXAM p. 282).",
        ],
        figs: ["CHILD p. 203 | A", "PEDEXAM p. 283 | B"],
      },
      {
        t: "Equino e Silfverskiöld",
        itens: [
          "O tornozelo deve ter ao menos 10° de dorsiflexão com o joelho estendido e a subtalar neutra (CHILD p. 171).",
          "Silfverskiöld: com a subtalar alinhada (polegar na face plantar medial da talonavicular), medir a dorsiflexão com o joelho fletido e depois estendido. 10° só com o joelho fletido = contratura isolada do gastrocnêmio; sem 10° nas duas posições = contratura do tríceps sural (CHILD p. 171) (Fig. A).",
          "Meça pela borda plantar lateral, não pela medial — pronação ou supinação do antepé falseiam o ângulo (CHILD p. 171).",
          "No pé cavo, isole o retropé (esconda o antepé com a mão) para avaliar o equino (CHILD p. 171–172).",
        ],
        figs: ["CHILD p. 171 | A"],
      },
      {
        t: "Coluna: inspeção e teste de inclinação anterior (Adams)",
        itens: [
          "Inspeção de costas: simetria dos ombros, proeminência das escápulas e das costelas, cintura e cristas ilíacas; cabeça alinhada sobre o sacro (PEDEXAM p. 288) (Fig. A). Procure tufos de pelos, fossetas, seio sacral e hemangiomas na linha média (PEDEXAM p. 288).",
          "Adams: inclinar-se à frente com joelhos estendidos e braços pendentes; observar de trás e de lado; a gibosidade costal aparece do lado convexo da curva (CHILD p. 185; teste ef-pediatria-adams) (Fig. B).",
          "Curva que some ou diminui na flexão = escoliose não estrutural (postural ou por discrepância de membros); curva que persiste com a mesma rotação = estrutural (CHILD p. 185–186; CLINTEST p. 45).",
          "Escoliômetro no ápice da curva durante a flexão: rotação de 5° a 7° deve ser investigada (PEDEXAM p. 285 e 289).",
          "Escoliose por discrepância de comprimento desaparece sentado ou com calço; a estrutural persiste (CHILD p. 127).",
          "Cifose: no teste em quatro apoios com braços estendidos à frente, a cifose flexível corrige e a fixa permanece (CLINTEST p. 45).",
        ],
        figs: ["PEDEXAM p. 288 | A", "CHILD p. 186 | B", "CLINTEST p. 45"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-crianca-pes-coluna" },
    fontesTexto: [
      "Gopinathan (org.) — Clinical Orthopedic Examination of a Child (2021), caps. 2, 11, 12 e 13, pp. 9–15, 140–155, 168–169 e 185–187",
      "Duderstadt — Pediatric Physical Examination: An Illustrated Handbook, 2ª ed. (2014), cap. 18, pp. 269–277",
      "Buckup — Clinical Tests for the Musculoskeletal System, 2ª ed. (Thieme, 2008), cap. 1, pp. 27–28",
    ],
  },

];

/** Testes desta(s) região(ões): mesmo id do Reider (ef-...) substitui o original; ids novos entram como novos. */
export const TESTES_NEURO_GERAL: TesteExame[] = [
  {
    id: "ef-pediatria-ortolani",
    regiao: "pediatria",
    grupo: "Quadril da criança (DDQ)",
    nome: "Manobra de Ortolani",
    resumo: "Reduz um quadril luxado no recém-nascido e no lactente jovem; o ‘ressalto’ de entrada da cabeça femoral no acetábulo é o achado positivo.",
    tecnica: "Lactente em decúbito dorsal, relaxado, em superfície firme. Examine um quadril de cada vez, estabilizando a pelve e o fêmur oposto. Quadril e joelho fletidos a 90°, quadril em leve rotação interna; o joelho fica na palma da mão, o polegar na face medial da coxa e os dedos indicador/médio sobre o trocânter maior (Fig. A; Fig. C). A partir da adução, abduza e rode externamente a coxa enquanto os dedos empurram o trocânter maior para a frente e medialmente (Fig. A). Na sequência combinada de Barlow e Ortolani, a fase de redução parte da abdução sob compressão axial mantida (Fig. B, parte c). Repita do outro lado.",
    positivo: "Ressalto palpável (às vezes audível) de redução quando a cabeça femoral ultrapassa o lábio acetabular e volta ao acetábulo, com liberação da abdução antes limitada (Fig. A). Indica quadril luxado e redutível (Tönnis grau II–III).",
    negativo: "Abdução completa e simétrica, sem ressalto. Estalido ‘seco’, sem sensação de deslocamento, é comum nos primeiros dias de vida e desaparece; estalido que vem do joelho costuma ser normal.",
    alerta: "Perde sensibilidade após as primeiras semanas, quando a contratura dos adutores impede a redução: no lactente maior, valorize a limitação da abdução e o Galeazzi. Luxação irredutível (Tönnis IV) dá Ortolani negativo com abdução muito limitada. Manobra suave — nunca forçar.",
    figs: [
      { ref: "CHILD p. 133", rotulo: "A" },
      { ref: "CLINTEST p. 205", rotulo: "B" },
      { ref: "PEDEXAM p. 284", rotulo: "C" },
    ],
    fontes: [
      { f: "CHILD", ref: "cap. 9, pp. 115–116 (PDF pp. 132–133)" },
      { f: "CLINTEST", ref: "cap. 5, pp. 188–189 (PDF pp. 205–206)" },
      { f: "PEDEXAM", ref: "cap. 18, pp. 272–273 (PDF pp. 284–285)" },
    ],
  },
  {
    id: "ef-pediatria-barlow",
    regiao: "pediatria",
    grupo: "Quadril da criança (DDQ)",
    nome: "Manobra de Barlow",
    resumo: "Teste de provocação: tenta luxar um quadril reduzido porém instável no recém-nascido e no lactente até cerca de 6 meses.",
    tecnica: "Lactente em decúbito dorsal; examinador aos pés. Quadril fletido a 90° e joelho fletido; a outra mão estabiliza a pelve e o fêmur oposto. Dedo médio sobre o trocânter maior e polegar na face medial da coxa, junto ao trocânter menor (Fig. A). Com a coxa em adução, aplique com o polegar pressão axial para trás e para fora, como se empurrasse a cabeça sobre o lábio posterior do acetábulo (Fig. A; Fig. C). Na sequência descrita por Buckup, a coxa parte da adução extrema com compressão axial e é levada à abdução, sentindo a mudança de direção da força entre dedos e polegar (Fig. B, partes a e b). Solte a pressão e observe se o quadril volta.",
    positivo: "A cabeça femoral sai sobre o lábio posterior com ressalto e volta ao soltar a pressão: quadril instável, luxável mas não luxado (Fig. A).",
    negativo: "Nenhum deslocamento perceptível sob pressão axial em adução; a cabeça permanece centrada.",
    alerta: "Não repetir muitas vezes nem com força: pode lesar a cartilagem da cabeça femoral. Útil até cerca de 6 meses. Barlow positivo no berçário frequentemente estabiliza em 2 a 8 semanas — exige reexame e seguimento, não apenas o registro.",
    figs: [
      { ref: "CHILD p. 134", rotulo: "A" },
      { ref: "CLINTEST p. 205", rotulo: "B" },
      { ref: "PEDEXAM p. 284", rotulo: "C" },
    ],
    fontes: [
      { f: "CHILD", ref: "cap. 9, p. 116 (PDF pp. 133–134)" },
      { f: "CLINTEST", ref: "cap. 5, pp. 188–189 (PDF pp. 205–206)" },
      { f: "PEDEXAM", ref: "cap. 18, p. 272 (PDF p. 284)" },
    ],
  },
  {
    id: "ef-pediatria-galeazzi",
    regiao: "pediatria",
    grupo: "Quadril da criança (DDQ)",
    nome: "Teste de Galeazzi (sinal de Allis)",
    resumo: "Compara a altura dos joelhos com quadris e joelhos fletidos: sinal de encurtamento aparente da coxa na luxação unilateral do quadril e triagem de discrepância de comprimento.",
    tecnica: "Criança em decúbito dorsal em mesa firme, pelve nivelada. Flexione quadris e joelhos a 90°, com os pés juntos e apoiados na mesa, maléolos alinhados (Fig. A). Olhe os joelhos pela extremidade da mesa (altura) e pelo lado (quanto cada joelho se projeta à frente) (Fig. B).",
    positivo: "Joelho mais baixo de um lado (Fig. A). No quadril luxado o fêmur tem o mesmo comprimento, mas a coxa parece curta porque a cabeça está deslocada para cima e para trás. Fora da DDQ, joelho mais alto sugere tíbia mais longa daquele lado ou mais curta do outro; joelho mais anterior sugere fêmur mais longo daquele lado (Fig. B, parte a = perna curta; parte b = coxa curta).",
    negativo: "Joelhos na mesma altura e no mesmo plano anteroposterior.",
    alerta: "Falso negativo na luxação bilateral (simétrica). Pelve rodada ou pés desalinhados falseiam o resultado. Para separar fêmur de tíbia, complete com a criança em decúbito ventral e joelhos a 90° (altura das plantas).",
    figs: [
      { ref: "CHILD p. 127", rotulo: "A" },
      { ref: "CLINTEST p. 207", rotulo: "B" },
    ],
    fontes: [
      { f: "CHILD", ref: "cap. 9, pp. 109–110 (PDF pp. 126–127)" },
      { f: "CLINTEST", ref: "cap. 5, pp. 189–190 (PDF pp. 206–207)" },
      { f: "PEDEXAM", ref: "cap. 18, p. 273, Tabela 18-2 (PDF p. 285)" },
    ],
  },
  {
    id: "ef-pediatria-adams",
    regiao: "pediatria",
    grupo: "Coluna da criança",
    nome: "Teste de inclinação anterior de Adams",
    resumo: "Rastreio de escoliose: a flexão do tronco evidencia a rotação vertebral como gibosidade costal ou lombar e separa curva estrutural de postural.",
    tecnica: "Criança ou adolescente descalço, com roupa que exponha o dorso (meninas de roupa íntima e avental). Primeiro inspecione de pé, por trás: ombros, escápulas, cintura e cristas ilíacas (Fig. C, parte a). Peça que se incline para a frente com joelhos estendidos, pés afastados na largura dos ombros e braços pendentes ou mãos juntas ‘em mergulho’ (Fig. A; Fig. C, parte b). Observe por trás e de lado, olhando ao longo do dorso. Se disponível, apoie o escoliômetro no ápice da gibosidade para medir o ângulo de rotação do tronco (Fig. A).",
    positivo: "Assimetria do dorso na flexão — gibosidade costal do lado convexo da curva torácica ou proeminência paravertebral lombar — que persiste com a mesma rotação: escoliose estrutural (Fig. B). Rotação de 5° a 7° no escoliômetro deve ser investigada (radiografia/encaminhamento).",
    negativo: "Dorso simétrico na flexão. Curva vista em pé que desaparece ou diminui na flexão = escoliose não estrutural (postural ou por discrepância de membros) (Fig. B, partes a e b).",
    alerta: "Antes de concluir, compense a discrepância de membros (calço) ou examine sentado: a curva secundária desaparece. Procure sinais de disrafismo e manchas café com leite. A acurácia foi estudada (Côté et al., 1998, citado em COOK), mas os valores não puderam ser lidos na fonte disponível — não use o teste isolado para excluir curva pequena.",
    figs: [
      { ref: "PEDEXAM p. 288", rotulo: "A" },
      { ref: "CHILD p. 186", rotulo: "B" },
      { ref: "CLINTEST p. 44", rotulo: "C" },
    ],
    fontes: [
      { f: "PEDEXAM", ref: "cap. 18, pp. 273 e 276–277 (PDF pp. 285, 288–289)" },
      { f: "CHILD", ref: "cap. 12, pp. 168–169 (PDF pp. 185–186)" },
      { f: "CLINTEST", ref: "cap. 1, pp. 27–28 (PDF pp. 44–45)" },
      { f: "COOK", ref: "cap. 9, p. 290 (PDF p. 302)" },
    ],
  },
];
