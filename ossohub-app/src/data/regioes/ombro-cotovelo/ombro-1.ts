import type { TemaRegiao } from "../types";

// Aba Ortopedia — Ombro (parte 1): avaliação, instabilidade e lesões labrais, esporte.
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.

export const OC_OMBRO_1: TemaRegiao[] = [
  // ───────────────────────── EXAME CLÍNICO E IMAGEM ─────────────────────────
  {
    id: "oc-exame-imagem-ombro",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Avaliação",
    titulo: "Exame clínico e imagem do ombro",
    resumo:
      "O exame do ombro rende quando é dirigido: idade, mecanismo e padrão da dor estreitam o diagnóstico diferencial, e os testes provocativos servem para confirmar ou afastar hipóteses, não para serem feitos todos em todo paciente. Nenhum teste isolado é suficiente; combinações de testes e a imagem certa (RX em incidências específicas, TC 3D para perda óssea, artro-RM para lábio) fecham o diagnóstico.",
    tags: ["exame físico", "testes especiais", "acurácia", "Neer", "Hawkins", "Jobe", "lag sign", "belly-press", "O'Brien", "apreensão", "Jerk", "Kim", "RX", "West Point", "Stryker", "Zanca", "artro-RM", "TC 3D", "ultrassom"],
    secoes: [
      {
        t: "Anamnese dirigida",
        itens: [
          "Idade orienta o diferencial: <30 anos — instabilidade, lesão SLAP/labral, tendinopatia da CLB, lesão AC; 30–60 anos — manguito rotador, capsulite adesiva, tendinite calcária, gota; >60 anos — artrose e fraturas; >70 anos — artropatia do manguito. Necrose avascular, infecção e artrite inflamatória não têm faixa etária (ROCKMAT cap. 3).",
          "Luxação no jovem lesa lábio/âncora do bíceps; no idoso, lesa o manguito — sempre testar o manguito após luxação acima dos 40 anos (ROCKMAT caps. 3 e 13).",
          "Caracterizar a dor: intensidade, caráter, início, localização, irradiação, fatores de piora/alívio e resposta a infiltrações prévias (ROCKMAT cap. 3).",
          "Dor noturna contínua, que obriga a dormir sentado, sugere ruptura do manguito; dor noturna posicional (acorda ao deitar sobre o ombro e volta a dormir) sugere rigidez/perda de rotação interna ou AC (ROCKMAT cap. 3).",
          "Dor de origem no ombro raramente passa do cotovelo; dor que sobe para a base da orelha, região escapular, piora ao virar a cabeça ou ao dirigir, ou com parestesia dermatomérica no antebraço/mão, aponta para coluna cervical (ROCKMAT cap. 3).",
          "Fraqueza sem dor é quase sempre neurológica; rigidez quase sempre vem acompanhada de dor (ROCKMAT cap. 3).",
          "Teste anestésico: 5 mL de lidocaína 1% no espaço subacromial com alívio imediato confirma origem subacromial e prediz resposta ao tratamento; o mesmo raciocínio vale para AC, intra-articular e bainha da CLB. Se a dor some mas a ADM não volta, pensar em capsulite (ROCKMAT caps. 3 e 17).",
        ],
      },
      {
        t: "Inspeção, ADM e força",
        itens: [
          "Inspeção comparativa por trás: atrofia supra/infraespinal (manguito crônico ou neuropatia supraescapular), escápula alada, ombro caído no arremessador, deformidade AC, 'Popeye' (ruptura da CLB), perda da prega axilar anterior (peitoral maior) (EXAMSH caps. 3, 5 e 9; SPRSH cap. 12).",
          "ADM ativa e passiva comparadas: perda ativa com passiva preservada = fraqueza/ruptura ou dor; perda ativa e passiva = capsulite, artrose ou luxação posterior inveterada (ROCKMAT cap. 3; EXAMSH cap. 2).",
          "Elevação máxima medida no plano da escápula e com o úmero em rotação externa, para evitar o contato do tubérculo maior com o acrômio (EXAMSH cap. 2).",
          "Rotações a 90° de abdução com a escápula estabilizada; sem estabilizar, a escapulotorácica contamina a medida (GIRD) (ROCKMAT cap. 20; EXAMSH cap. 2).",
          "Força graduada de 0 a 5; testar abdução, RE e RI a 0° e 90°. Aumento da RE passiva com o braço ao lado sugere ruptura do subescapular (EXAMSH caps. 3 e 4).",
        ],
      },
      {
        t: "Testes para impacto subacromial e manguito",
        tabela: {
          cab: ["Teste", "Como e o que significa", "Acurácia (EXAMSH)"],
          linhas: [
            ["Neer", "Elevação passiva máxima com a escápula estabilizada; dor = impacto subacromial", "Meta-análise: sensibilidade 72%, especificidade ~60%; estudos individuais muito variáveis (especificidade de 10% a 95%)"],
            ["Hawkins–Kennedy", "Abdução de 90° no plano da escápula, cotovelo a 90°, RI máxima; dor anterior = impacto", "Acurácia global semelhante à do Neer; especificidade baixa em vários estudos"],
            ["Arco doloroso", "Abdução resistida no plano da escápula (20–30° à frente do plano coronal), cotovelo estendido; dor = impacto", "Pouco sensível, especificidade moderada (67–81% em estudos citados); acrescentar ao Neer e ao Hawkins melhora a acurácia"],
            ["Jobe (lata vazia / lata cheia)", "90° de abdução no plano da escápula, polegar para baixo (vazia) ou para cima (cheia, menos dor); fraqueza assimétrica = supraespinal", "Sensível (cerca de 76–87%), pouco específico; a lata cheia separa melhor fraqueza de dor"],
            ["Sinal do braço caído (drop arm)", "Não sustenta o braço abduzido = ruptura grande supra/infraespinal", "Mais específico (77–83%) que sensível (41–73%); combinar com o Jobe"],
            ["Lag de rotação externa", "Braço ao lado, cotovelo a 90°, RE passiva de 20–30°; não sustenta = lag", "Ruptura posterossuperior (supra + infra): sensibilidade 97% e especificidade 93%; menos útil no supraespinal isolado"],
            ["Hornblower (drop sign)", "90° de abdução e RE máxima; o braço cai em RI = redondo menor", "Redondo menor: sensibilidade 100% e especificidade 93% (Walch)"],
            ["Belly-press, lift-off, bear-hug", "Força do subescapular; cotovelo cai para trás (belly-press), mão não se afasta das costas (lift-off), cotovelo cai (bear-hug)", "Específicos, sensibilidade variável; com ao menos um dos três positivo, sensibilidade de 81% para ruptura do subescapular"],
          ],
        },
        itens: [
          "Regra da EXAMSH: fazer os testes que confirmam ou afastam o diferencial levantado na história — fazer todos em todos os pacientes não ajuda, porque a acurácia de cada manobra é muito variável (EXAMSH cap. 4).",
          "Lift-off exige RI passiva suficiente para levar a mão às costas; em ombro doloroso/rígido, preferir belly-press ou bear-hug (EXAMSH cap. 4).",
        ],
        figs: ["EXAMSH Fig. 4.14", "EXAMSH Fig. 4.15", "EXAMSH Fig. 4.25", "EXAMSH Fig. 4.32"],
      },
      {
        t: "Testes para CLB e lesão SLAP",
        tabela: {
          cab: ["Teste", "Achado", "Acurácia (EXAMSH)"],
          linhas: [
            ["Palpação do sulco bicipital", "Dor localizada no sulco", "Lesão parcial da CLB: sensibilidade 53% e especificidade 54% — só documenta dor"],
            ["Speed", "Flexão de 90°, cotovelo estendido, supinação, resistência para baixo; dor no sulco", "Mais específico que sensível; combinar com história e outros achados"],
            ["Yergason", "Cotovelo a 90° ao lado, supinação resistida; dor no sulco", "Especificidade maior que sensibilidade"],
            ["Bear-hug (para CLB)", "Ver acima", "Tendinopatia da CLB: sensibilidade 79% e especificidade 60%"],
            ["O'Brien (compressão ativa)", "90° de flexão, 10° de adução, polegar para baixo: dor profunda que alivia com a palma para cima", "Original 100%/99% nunca reproduzido; estudos independentes muito inferiores. Dor no topo do ombro aponta para AC; estalido não conta como positivo"],
            ["Deslizamento anterior (anterior slide)", "Mãos na cintura, carga axial anterossuperior", "Schlecter: sensibilidade 21% e especificidade 98%; com o teste de distração passiva, 70% e 90%"],
            ["Crank", "Elevação, carga axial e rotação", "Resultados discordantes (83%/100% em arremessadores com artro-RM; 46%/56% em >45 anos com artroscopia)"],
            ["Biceps load II", "Abdução de 120°, RE máxima, flexão resistida do cotovelo; dor aumenta", "Kim: 90%/97%; não reproduzido por outros"],
            ["Supinação resistida em RE", "Abdução de 90°, cotovelo a 65–70°, supinação resistida enquanto se roda externamente", "Arremessadores: sensibilidade 82,8% e especificidade 81,8% (mecanismo de peel-back)"],
            ["Cisalhamento labral dinâmico modificado", "Abdução-RE com movimento entre 120° e 60° de abdução", "Sensibilidade 72% e especificidade 98% — o melhor do estudo, ainda sem confirmação"],
          ],
        },
        itens: [
          "Sintomas mecânicos (estalido, travamento) não são sensíveis nem específicos para lesão SLAP; não há dado de história que a confirme (EXAMSH cap. 5).",
          "Ampulheta da CLB (hourglass, Boileau): perda de 10–20° de flexão passiva + dor no sulco, quase sempre com ruptura do manguito; o exame não foi validado e a imagem segue importante (EXAMSH cap. 5).",
        ],
        figs: ["EXAMSH Fig. 5.15", "EXAMSH Fig. 5.24", "EXAMSH Fig. 5.26", "EXAMSH Fig. 5.31", "EXAMSH Fig. 5.32"],
      },
      {
        t: "Testes de instabilidade e frouxidão",
        tabela: {
          cab: ["Teste", "Achado", "Acurácia (EXAMSH)"],
          linhas: [
            ["Apreensão anterior", "Abdução de 90° e RE progressiva; considerar positiva a apreensão, não a dor", "Sensibilidade e especificidade de 70–90% na maioria dos estudos; a dor isolada derruba a especificidade"],
            ["Recolocação (Jobe)", "Força posterior na cabeça alivia a apreensão", "Considerando alívio da apreensão: sensibilidade 68% e especificidade 100% (Speer)"],
            ["Liberação súbita (release/surpresa)", "Retirar de súbito a força posterior; volta a apreensão", "92%/89% em série retrospectiva; em outro estudo, especificidade 99%, sensibilidade 64%, VPP 98%. Os três testes positivos são muito preditivos de instabilidade anterior traumática"],
            ["Gaveta anterior", "Translação anterior assimétrica ou apreensão", "Sensibilidade 58,3% e especificidade 92,7%"],
            ["Hiperabdução (Gagey)", "Escápula fixa; abdução passiva >105° antes de a escápula rodar = frouxidão do LGUI", "Sensibilidade 66,7% e especificidade 89,0%"],
            ["Jerk", "Braço a 90° de flexão em RI, carga axial e adução: ressalto/dor posterior", "Sensibilidade 73% e especificidade 98% para lesão labral posterior"],
            ["Kim", "Carga axial com flexão de 90° para 135° e adução: dor posterior súbita", "Sensibilidade 80% e especificidade 94%; mais sensível para lesão posteroinferior. Jerk + Kim: sensibilidade ~97%"],
            ["Sulco (sulcus)", "Tração inferior com braço ao lado; grau I <1 cm, II 1–2 cm, III >2 cm", "Mede frouxidão, não instabilidade. Sulco >2 cm que persiste em RE = intervalo rotador frouxo"],
          ],
        },
        itens: [
          "Frouxidão é translação assintomática; instabilidade é translação com sintoma. A 'regra dos 2 cm' do sulco, sem reprodução de sintoma, leva ao excesso de diagnóstico de instabilidade multidirecional (EXAMSH cap. 6).",
          "Apreensão positiva após primeiro episódio não prediz, por si, nova luxação (EXAMSH cap. 6).",
          "Carga e deslocamento (load-and-shift) e gavetas: comparar sempre com o lado sadio; ponto final não se correlaciona com doença específica (EXAMSH cap. 6).",
        ],
        figs: ["EXAMSH Fig. 6.35", "EXAMSH Fig. 6.37", "EXAMSH Fig. 6.41"],
      },
      {
        t: "Testes para AC e escápula",
        itens: [
          "Adução cruzada: sensibilidade 77%, especificidade 79% e VPN 98% em pacientes submetidos a ressecção da clavícula distal (Chronopoulos); evitar interpretar em lesão do subescapular (dor por impacto subcoracoide) (EXAMSH cap. 7).",
          "O'Brien para AC: dor no topo do ombro; no estudo original 100%/96,6%, mas independente 41%/95% (EXAMSH cap. 7).",
          "Paxinos (compressão da clavícula para trás e do acrômio para frente): sensibilidade 82% e especificidade 50%; cintilografia positiva aumenta a probabilidade pós-teste (EXAMSH cap. 7).",
          "Combinar os testes de AC e confirmar com infiltração anestésica na articulação (EXAMSH cap. 7; ROCKMAT cap. 3).",
          "Escápula: teste de discinesia com peso (presente/ausente) e classificação 'sim/não' — melhor confiabilidade que a classificação antiga em três tipos; observar na flexão. Teste de assistência escapular (alivia arco doloroso) e de retração escapular (aumenta força do supraespinal/alivia dor labral) indicam reabilitação escapular precoce (SPRSH cap. 4; EXAMSH cap. 9).",
        ],
      },
      {
        t: "Radiografias: incidências",
        tabela: {
          cab: ["Incidência", "Técnica", "Para que serve"],
          linhas: [
            ["AP verdadeiro (Grashey)", "Raio a 45° de medial para lateral (ou paciente rodado), paralelo à glenoide; em RI e RE", "Glenoide de perfil, espaço articular visível; sobreposição cabeça-glenoide = luxação. Fratura da glenoide inferior que o AP do tórax esconde"],
            ["Perfil axilar", "Raio na axila, braço abduzido", "Luxação anterior/posterior, rebordo da glenoide, artrose, desgaste posterior; obrigatório no trauma. Não serve para medir versão (variação de até 27°)"],
            ["Perfil escapular (Y)", "Perfil verdadeiro da escápula", "Cabeça no centro do Y; deslocamento do tubérculo maior. Não mostra fratura do rebordo"],
            ["Axilar de Velpeau / trauma", "Paciente inclinado 20–30° para trás com tipoia; ou supino", "Substitui o axilar quando não se consegue abduzir"],
            ["Desfiladeiro (outlet, Neer)", "Perfil escapular com 10° de inclinação caudal", "Forma do acrômio (Bigliani I plano, II curvo, III gancho — baixa reprodutibilidade) e esporão"],
            ["Inclinação caudal de 30°", "AP com raio 30° caudal", "Esporão anterior do acrômio; mais fácil e confiável que o outlet para o esporão"],
            ["West Point", "Decúbito ventral, ombro elevado ~8 cm, raio na axila com 25° de inclinação", "Rebordo anteroinferior da glenoide (Bankart ósseo, calcificação). Defeito de 21% aparece como ~18%"],
            ["Apical oblíqua (Garth)", "AP verdadeiro com 45° caudal; pode ser feita com tipoia", "Rebordo anteroinferior e posterossuperior, Hill-Sachs; boa no agudo"],
            ["Stryker (incisura)", "Supino, mão sobre a cabeça, raio 10° cefálico centrado no coracoide", "Hill-Sachs: positiva em 70% vs 48% do AP em RI; provavelmente a mais eficaz"],
            ["Zanca", "AP da AC com 10–15° cefálico e metade da quilovoltagem", "AC sem sobreposição da espinha da escápula: artrose, osteólise, fraturas"],
          ],
        },
        itens: [
          "Série trauma: AP verdadeiro em RI e RE + axilar (ou perfil escapular / axilar modificado / TC) (ROCKMAT cap. 4).",
          "Para instabilidade anterior: AP verdadeiro, West Point e apical oblíqua; para recidiva, apical oblíqua (erosão da glenoide) + Stryker (Hill-Sachs) + artro-RM/artro-TC (lábio). Uma série combinada confirmou instabilidade anterior com 95% de acurácia (ROCKMAT cap. 4).",
          "Distância acromioumeral: estreitamento sugere ruptura crônica do manguito (ascensão da cabeça) (ROCKMAT cap. 4; EXAMSH cap. 4).",
          "Índice acromial, ângulo acromial lateral e ângulo crítico do ombro (inclinação da glenoide + extensão lateral do acrômio) associaram-se a ruptura degenerativa do manguito; a inclinação do acrômio de Bigliani não foi preditiva. Ângulo crítico maior sobrecarrega o supraespinal (ROCKMAT cap. 14).",
        ],
        figs: ["ROCKMAT Fig. 4-2", "ROCKMAT Fig. 4-4", "ROCKMAT Fig. 4-8", "ROCKMAT Fig. 4-10", "ROCKMAT Fig. 4-12", "ROCKMAT Fig. 4-15", "ROCKMAT Fig. 4-31", "ROCKMAT Fig. 4-41"],
      },
      {
        t: "TC e cálculo de perda óssea",
        itens: [
          "TC (sobretudo 3D com subtração da cabeça) mostra orientação, largura e profundidade do Hill-Sachs e quantifica a glenoide — é o exame que muda a decisão cirúrgica (ROCKMAT cap. 4; SPRSH cap. 7).",
          "Métodos de perda glenoidal (SPRSH cap. 7): círculo de melhor ajuste na glenoide inferior em vista en face (perda linear em mm ou em área); método PICO (círculo da glenoide contralateral sobreposto); método da área nua (distâncias do centro aos rebordos anterior e posterior).",
          "Referência numérica: 20% de perda anteroinferior equivale a ~2,5 mm faltando a partir do centro (raio de ~10 mm), deixando glenoide de ~22,5 mm de diâmetro (ROCKMAT cap. 13).",
          "Perda significativa: ≥25% da largura da glenoide ou 19–21% do comprimento (SPRSH cap. 7); outros usam >20% do diâmetro (ROCKMAT cap. 13). Ver tema de instabilidade anterior.",
          "Trilha glenoidal (glenoid track): a margem medial fica a ~83% da largura da glenoide in vivo (84% em cadáver); subtrai-se o defeito glenoidal e compara-se com o intervalo do Hill-Sachs (largura do Hill-Sachs + ponte óssea até a inserção do manguito) (SPRSH cap. 7; ROCKMAT cap. 13).",
          "Versão da glenoide: medir na TC (linha do eixo da escápula e linha entre os rebordos); normal de 0° a 7° de retroversão; aumenta com desgaste posterior (ROCKMAT cap. 4).",
        ],
        figs: ["SPRSH Fig. 7.2", "ROCKMAT Fig. 4-16", "ROCKMAT Fig. 4-26", "ROCKMAT Fig. 13-26", "ROCKMAT Fig. 13-27"],
      },
      {
        t: "RM, artro-RM e ultrassom",
        itens: [
          "RM sem contraste para lesão labral anterior: sensibilidade de 44% a 100% e especificidade de 68% a 95% — RM 'normal' não afasta instabilidade sintomática (ROCKMAT cap. 4).",
          "Artro-RM: diferencia Bankart, Perthes (pode parecer normal no crônico), ALPSA (resinovializada, oculta) e HAGL; a posição ABER (abdução-RE) aumenta a sensibilidade para lesão anteroinferior (ROCKMAT cap. 4).",
          "SLAP na artro-RM: sensibilidade 84–92% e especificidade 82–91% — padrão-ouro da imagem. Sinais: contraste dentro do lábio superior com desvio superior de ~5 mm e cisto paralabral (ROCKMAT cap. 4).",
          "Após cirurgia de instabilidade: artro-RM supera a RM na recidiva labral (sensibilidade 100% vs 71%) (ROCKMAT caps. 4 e 13).",
          "Manguito: RM é acurada para ruptura completa grande, menos para ruptura <1 cm e para separar tendinose de ruptura parcial; ABER ajuda na lesão parcial articular (ROCKMAT cap. 4).",
          "Polia da CLB na artro-RM: borda superior do subescapular espessada ou mal definida, contraste anterior ao subescapular acima do coracoide; luxação/subluxação da CLB vista em RM (ROCKMAT cap. 17).",
          "Ultrassom: no estudo de Mack, sensibilidade 91%, especificidade 100% e acurácia 94% para ruptura do manguito; método de triagem eficaz, operador-dependente; ótimo para CLB, bursa e infiltração guiada (ROCKMAT cap. 4).",
          "Peitoral maior: a RM padrão do ombro não alcança a inserção — pedir sequências dedicadas do tórax/braço (ver tema próprio) (ROCKMAT cap. 20; SPRSH cap. 12).",
        ],
        figs: ["ROCKMAT Fig. 4-19", "ROCKMAT Fig. 4-22", "ROCKMAT Fig. 4-24"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Nenhum teste isolado basta",
        texto:
          "Warth & Millett insistem que testes provocativos servem para confirmar hipóteses da história e que combinações (Neer + Hawkins + arco doloroso; Jobe + braço caído; Jerk + Kim; apreensão + recolocação + surpresa) melhoram a acurácia. O Rockwood reforça o valor do teste anestésico para localizar a dor.",
        fontes: ["EXAMSH", "ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Teste de O'Brien",
        texto:
          "O estudo original relatou sensibilidade de 100% e especificidade de 99% para SLAP; a EXAMSH mostra que nenhum estudo independente reproduziu esses valores e que o teste também é positivo em doença AC. Usar só em combinação.",
        fontes: ["EXAMSH"],
      },
      {
        tipo: "diverge",
        tema: "Limite de perda óssea glenoidal significativa",
        texto:
          "Itoi (no Rockwood) dá 25–26% da largura como crítico, com zona cinzenta entre 17% e 25%; o capítulo de artroscopia do Rockwood e o algoritmo de Parsons usam 20%; o comentário editorial do Rockwood fala em ≥25% da largura ou >20% da área; Funk et al. aceitam 25% da largura ou 19–21% do comprimento. A literatura posterior a esses livros reconhece uma perda 'subcrítica', menor que esses limites, que já piora o resultado do Bankart em atleta de contato.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Ouvir a queixa principal (dor, instabilidade, rigidez, fraqueza) e situar idade, dominância, esporte/trabalho, mecanismo e episódios prévios.",
      "Separar ombro de cervical: irradiação abaixo do cotovelo, dor ao virar a cabeça, parestesia dermatomérica → examinar coluna (Spurling) antes de tudo.",
      "Inspecionar por trás com o tórax exposto: atrofias, escápula, AC, prega axilar, contorno do bíceps.",
      "Medir ADM ativa e passiva (elevação no plano da escápula, RE ao lado e a 90°, RI a 90° com escápula fixa) e força graduada comparando lados.",
      "Escolher 2–3 testes por hipótese e combiná-los: impacto (Neer, Hawkins, arco), supraespinal (Jobe, braço caído), infra/redondo menor (lag de RE, hornblower), subescapular (belly-press, bear-hug), instabilidade (apreensão, recolocação, surpresa; Jerk e Kim), CLB/SLAP, AC (adução cruzada + infiltração).",
      "Pedir RX dirigido: AP verdadeiro em RI/RE + axilar sempre; West Point/Garth e Stryker na instabilidade; outlet ou 30° caudal no impacto; Zanca na AC.",
      "Na dúvida de origem da dor, fazer teste anestésico (subacromial, AC, intra-articular).",
      "Instabilidade com suspeita de perda óssea, recidiva ou revisão: TC 3D com subtração da cabeça e cálculo da trilha glenoidal.",
      "Lesão labral/SLAP ou revisão: artro-RM (com ABER se possível); manguito: RM ou US conforme disponibilidade e experiência local.",
    ],
    orientacoes: {
      conservador: [
        "Até o diagnóstico ficar claro, evitar o gesto que provoca a dor (elevação acima da cabeça, arremesso, supino com carga).",
        "Analgesia simples e gelo nas crises; manter a mobilidade dentro do limite da dor para não enrijecer.",
      ],
      pode: [
        "Atividades do dia a dia abaixo da linha do ombro.",
        "Exercícios pendulares e de mobilidade sem dor enquanto aguarda os exames.",
      ],
      naoPode: [
        "Forçar o braço na posição que dá sensação de 'sair do lugar' (abdução com rotação externa) na suspeita de instabilidade.",
        "Repetir infiltrações sem diagnóstico definido.",
      ],
    },
    fontes: [
      { f: "EXAMSH", ref: "caps. 2, 3, 4, 5, 6, 7 e 9" },
      { f: "ROCKMAT", ref: "cap. 3 (Clinical Evaluation)" },
      { f: "ROCKMAT", ref: "cap. 4 (Radiographic Evaluation)" },
      { f: "ROCKMAT", ref: "caps. 13, 14, 17 e 20" },
      { f: "SPRSH", ref: "caps. 4, 7 e 12" },
    ],
  },

  // ───────────────────────── INSTABILIDADE ANTERIOR ─────────────────────────
  {
    id: "oc-instab-anterior",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Instabilidade e lesões labrais",
    titulo: "Instabilidade anterior do ombro",
    resumo:
      "A luxação anterior traumática no jovem recidiva com muita frequência porque as lesões (Bankart, Hill-Sachs) não cicatrizam em posição estável. A decisão se apoia em idade, esporte, número de episódios e, sobretudo, na perda óssea bipolar avaliada pela trilha glenoidal: lesão 'on-track' com pouca perda → Bankart artroscópico; 'off-track' → acrescentar remplissage ou bloqueio ósseo; perda glenoidal grande, revisão ou atleta de colisão → Latarjet ou enxerto ósseo.",
    tags: ["luxação anterior", "Bankart", "Hill-Sachs", "perda óssea glenoidal", "trilha glenoidal", "on-track", "off-track", "ISIS", "remplissage", "Latarjet", "HAGL", "ALPSA", "retorno ao esporte"],
    secoes: [
      {
        t: "Conceitos-chave e história natural",
        itens: [
          "Maior incidência de luxação no pronto-socorro entre 15 e 29 anos (quase metade dos casos) (ROCKMAT cap. 13).",
          "Idade é o principal fator de recidiva: abaixo de 20 anos até 90% em várias séries; acima de 40 anos, 10–15%. No estudo prospectivo de Hovelius: 33% (<20 anos), 25% (20–30) e 10% (30–40) (ROCKMAT cap. 13).",
          "Adolescentes (Robinson): ombro estável em 59% após 1 ano, 38% em 2, 21% em 5 e 7% em 10 anos; mediana de 10 meses até a recidiva. A maioria das recidivas ocorre em 2 anos e 95% em 5 anos (ROCKMAT cap. 13).",
          "Outros fatores: esporte (sobretudo contato/colisão), sexo masculino, trauma inicial pequeno (quanto mais fácil saiu, mais fácil volta), fratura da glenoide e Hill-Sachs grande. Fratura do tubérculo maior associada diminui a recidiva (ROCKMAT cap. 13).",
          "Hovelius (<40 anos, tratados sem cirurgia): mais da metade teve novo episódio; aos 25 anos de seguimento, mais da metade desenvolveu artrose (ROCKMAT cap. 13).",
          "Lesões bipolares (glenoide + Hill-Sachs) estão presentes em 81% dos luxadores recidivantes; perda glenoidal em 90% das glenoides de série com instabilidade recidivante (fragmento ~50%, erosão ~40%); Hill-Sachs em 65–93% (ROCKMAT cap. 13; SPRSH cap. 7).",
          "Após a luxação, há expressão anômala de genes do colágeno na cápsula — base para plicatura capsular associada ao reparo labral (ROCKMAT cap. 13).",
          "Paciente >40 anos: pensar em ruptura do manguito (dor entre os episódios, fraqueza) e em neuropraxia do axilar, que costuma recuperar; sem recuperação em 3 meses, prognóstico pior (ROCKMAT caps. 13 e 15).",
        ],
      },
      {
        t: "Anatomia aplicada e lesões",
        itens: [
          "Estabilidade por compressão na concavidade: lábio e cartilagem aprofundam a glenoide; ressecar cartilagem e lábio anteroinferior reduz a altura da glenoide em ~80% e a razão de estabilidade em ~65% naquela direção (ROCKMAT cap. 13).",
          "Ligamentos glenoumerais só atuam nos extremos do movimento; o LGUI anteroinferior é o principal restritor em abdução-RE (ROCKMAT cap. 13).",
          "Bankart: avulsão do complexo labroligamentar anteroinferior; Perthes: com periósteo íntegro; ALPSA: complexo cicatrizado medializado sobre o colo — precisa ser liberado e trazido ao rebordo (ROCKMAT caps. 4 e 15).",
          "HAGL (avulsão umeral dos ligamentos glenoumerais): 7,5–9,3% das séries; até 39% dos luxadores primários sem Bankart; causa de falha do Bankart; 11% de associação com perda óssea significativa. Bankart isolado num 'LGUI flutuante' falha (ROCKMAT cap. 15; SPRSH cap. 7).",
          "Glenoide em 'pera invertida' e Hill-Sachs 'engajante' (Burkhart e De Beer): recidiva de 67% após Bankart artroscópico com perda significativa vs 4% sem; em atleta de contato, 89% vs 6,5% (SPRSH caps. 3 e 7).",
          "Defeito anterior de apenas 3 mm já reduz o ângulo de estabilidade em mais de 25% (ROCKMAT cap. 13, comentário editorial).",
        ],
        figs: ["ROCKMAT Fig. 13-22", "ROCKMAT Fig. 13-26", "SPRSH Fig. 7.1"],
      },
      {
        t: "Trilha glenoidal: on-track × off-track",
        itens: [
          "Trilha glenoidal = zona de contato da glenoide na cabeça umeral ao longo do fim da amplitude posterior (abdução, RE e extensão horizontal) (ROCKMAT cap. 13).",
          "Cálculo: largura da trilha = 83% do diâmetro da glenoide intacta − largura do defeito glenoidal. Intervalo do Hill-Sachs (HSI) = largura do Hill-Sachs + ponte óssea até a inserção do manguito (SPRSH cap. 7; ROCKMAT cap. 13).",
          "HSI menor que a trilha = on-track (não engaja); HSI maior = off-track (engaja) (ROCKMAT cap. 13; SPRSH cap. 7).",
          "Só se deve chamar de engajante o Hill-Sachs que engaja depois do Bankart — antes do reparo, praticamente todos engajam; a nomenclatura on/off-track evita essa confusão (Itoi, ROCKMAT cap. 13).",
          "Na série de Itoi (100 recidivantes): 93% on-track (Bankart artroscópico); 7% off-track, todos tratados com Latarjet (ROCKMAT cap. 13).",
          "Na artroscopia: glenoide em pera invertida vista pelo portal anterossuperior; perda medida com sonda a partir da área nua (distância posterior − anterior); engajamento avaliado dinamicamente em abdução-RE (SPRSH cap. 7).",
        ],
        figs: ["SPRSH Fig. 7.3"],
      },
      {
        t: "Escore ISIS (Instability Severity Index Score)",
        tabela: {
          cab: ["Fator", "Pontos"],
          linhas: [
            ["Idade ≤20 anos na cirurgia", "2"],
            ["Esporte competitivo", "2"],
            ["Esporte de contato ou com elevação forçada", "1"],
            ["Hiperfrouxidão do ombro", "1"],
            ["Hill-Sachs visível no AP em RE", "2"],
            ["Perda do contorno esclerótico inferior da glenoide no AP", "2"],
          ],
        },
        itens: [
          "Criado a partir de falhas do Bankart artroscópico (14,5% de recidiva em 31 meses). Escore >6 pontos: recidiva de 70% após estabilização artroscópica — sugere-se Latarjet (Balg e Boileau, citados no ROCKMAT cap. 13).",
          "Validação independente inconsistente: em um estudo, nem ISIS nem WOSI pré-operatórios previram recidiva em 2 anos (ROCKMAT cap. 13).",
          "Outros fatores de falha do artroscópico: idade jovem no primeiro episódio, sexo masculino, intervalo >6 meses até a cirurgia e múltiplos episódios (ROCKMAT cap. 13).",
        ],
      },
      {
        t: "Primeiro episódio: conservador × estabilização precoce",
        itens: [
          "Estabilização após a primeira luxação é cirurgia preventiva: número necessário a tratar de 7,0 na população geral e 2,6 nos de alto risco — operar todos geraria 60–85% de cirurgias desnecessárias (Itoi, ROCKMAT cap. 13).",
          "Ensaio de Arciero (jovens atletas): reparo precoce reduziu a recidiva de 80% para 14% (ROCKMAT cap. 13). Na série do cap. 15, risco de recidiva sem cirurgia >75% em jovem com Bankart que volta a atividade de risco; com cirurgia, 11–12% (ROCKMAT cap. 15).",
          "Imobilização em RE (Itoi): melhor coaptação do Bankart na RM; recidiva de 30% (RI) vs 0% (RE) em 15,5 meses, resultado não reproduzido por outros (ROCKMAT caps. 13 e 20). Hovelius: tipoia não alterou o desfecho — muitos preferem mobilização precoce (SPRSH cap. 6).",
          "Atleta durante a temporada: reabilitação acelerada (imobilização de nenhum a 7 dias) e retorno com órtese que limita movimento quando cumpre os critérios; Buss: 27/30 voltaram, mas 41% tiveram recidiva; Bottoni: 75% de recidiva com conservador. Operar ao fim da temporada, ou antes se perda óssea >25% (SPRSH cap. 3; ROCKMAT cap. 20).",
          "Esportes de alto risco (futebol americano, caiaque em corredeira, escalada): considerar estabilização precoce (ROCKMAT cap. 20).",
        ],
        figs: ["SPRSH Fig. 3.8"],
      },
      {
        t: "Algoritmo cirúrgico pela perda óssea",
        tabela: {
          cab: ["Cenário", "Conduta sugerida"],
          linhas: [
            ["Perda glenoidal <20% e lesão on-track", "Bankart artroscópico (fileira simples ou dupla) ± reparo/plicatura posteroinferior"],
            ["Perda glenoidal <20% e lesão off-track", "Bankart artroscópico + remplissage; Latarjet preferível em arremessador ou atleta de colisão com alto risco"],
            ["Perda glenoidal >20–25% ou lesão bipolar grande", "Latarjet ou enxerto ósseo (crista ilíaca, aloenxerto distal da tíbia)"],
            ["HAGL, lesão capsular extensa, doença do colágeno, tecido ruim", "Estabilização aberta"],
            ["Revisão de cirurgia de partes moles", "Latarjet (sobretudo se perda óssea ou Hill-Sachs engajante); artroscópico só se unidirecional, traumático, perda <25%, Hill-Sachs <30% e sem esporte de contato"],
          ],
        },
        itens: [
          "Algoritmo do cap. 15 do Rockwood para atleta de alto risco e comentário de Itoi; Funk et al. (Di Giacomo): off-track com perda <25% → Bankart + remplissage; off-track com perda >25% → Latarjet (ROCKMAT caps. 13 e 15; SPRSH cap. 7).",
          "Mologne: militares com perda de 20–30% tratados por via artroscópica — 85% estáveis em 2–4 anos, resultado menos previsível na perda por erosão (ROCKMAT cap. 13).",
          "Alguns defendem Latarjet como cirurgia primária no atleta de contato mesmo sem perda óssea significativa (ROCKMAT cap. 20).",
        ],
      },
      {
        t: "Técnica: Bankart artroscópico",
        itens: [
          "Exame sob anestesia + artroscopia diagnóstica completa: manguito, lábio anterossuperior e posterior, Hill-Sachs, HAGL e perda óssea antes de se comprometer com o artroscópico (ROCKMAT cap. 15).",
          "Portal anteroinferior baixo e lateral (5h30 alcançável), testado com agulha; 2–3 cm entre os dois portais anteriores (ROCKMAT cap. 15).",
          "Mobilizar o complexo capsulolabral até as 6h (ver o subescapular por baixo); em ALPSA, liberar com elevador afiado vendo pelo portal anterossuperior/ótica de 70° (ROCKMAT cap. 15).",
          "Âncoras na face articular, ~2 mm para dentro da cartilagem — não no colo nem no rebordo; medializar desfaz o efeito de para-choque do lábio (ROCKMAT cap. 15).",
          "Laçar cápsula e lábio inferior a cada âncora para deslocar a cápsula para cima; nós sem atrito sobre a cartilagem (preferência por âncoras sem nó); reparo típico com três âncoras de inferior para superior (ROCKMAT cap. 15).",
          "Plicatura capsular com o braço a 30° de abdução e 30–40° de RE para não apertar demais (ROCKMAT cap. 15).",
          "Fatores de sucesso: portal baixo (5h), reparo da extensão superior da lesão e âncoras 2 mm na face articular (ROCKMAT cap. 15).",
          "Bankart ósseo agudo: técnica de dupla fileira com âncoras mediais 10–15 mm do rebordo, fixando o fragmento (ROCKMAT cap. 15).",
        ],
        figs: ["ROCKMAT Fig. 15-14", "ROCKMAT Fig. 15-15"],
      },
      {
        t: "Técnica: remplissage",
        itens: [
          "Tenodese capsular do infraespinal dentro do Hill-Sachs, com âncoras no leito cruento; amarração extra-articular por cima do tendão (ROCKMAT caps. 13 e 20).",
          "Não trata perda glenoidal (ROCKMAT cap. 13).",
          "Recidiva de ~4% em 6 anos com Bankart + remplissage (Wolf); 4,4% em 55 pacientes com Hill-Sachs engajante e perda <25% (ROCKMAT cap. 13; SPRSH cap. 7).",
          "Custo: perda média de ~8–10° de RE; numa revisão, 90% voltaram ao esporte e 68% ao mesmo nível; dor posterior e ruptura na junção musculotendínea do infraespinal descritas (ROCKMAT caps. 13 e 20).",
          "Alternativas para defeito umeral grande: aloenxerto osteocondral ou resurfacing parcial da cabeça (aloenxerto fresco; risco de infecção) (ROCKMAT cap. 13).",
        ],
        figs: ["ROCKMAT Fig. 20-47"],
      },
      {
        t: "Técnica: Latarjet e bloqueios ósseos",
        itens: [
          "Mecanismo triplo: efeito do enxerto (aumenta o arco da glenoide), efeito de alça (sling) do tendão conjunto em abdução-RE e reparo capsular. Se o coracoide fraturar, transferir mesmo assim os músculos para manter o efeito de alça (ROCKMAT cap. 13; SPRSH cap. 3).",
          "Indicações do autor (Parsons): falha de estabilização de partes moles, sobretudo com perda glenoidal e Hill-Sachs engajante; ou perda >20% do diâmetro sem cirurgia prévia (ROCKMAT cap. 13).",
          "Passos: via deltopeitoral; osteotomia do coracoide no 'joelho' com serra angulada; liberar o tendão conjunto até o primeiro ramo do nervo musculocutâneo; split do subescapular entre os 2/3 superiores e o 1/3 inferior com o braço em adução e 30° de RE; capsulotomia vertical rente à glenoide; decorticar o colo (ROCKMAT cap. 13).",
          "Fixação: dois parafusos de 4,0 mm parcialmente rosqueados, bicorticais, paralelos à face da glenoide (comprimento usual 30–36 mm), com arruela para reduzir a fratura do enxerto (ROCKMAT cap. 13).",
          "Posição: enxerto rente ou levemente medial à superfície articular, dentro de 1 cm do rebordo — nunca saliente lateralmente (artrose) nem muito medial (recidiva). Suturar o coto do ligamento coracoacromial à cápsula em 30° de RE (ROCKMAT cap. 13).",
          "Clássico × arco congruente: no arco congruente o enxerto é 30% mais largo, mas a superfície de fixação cai 30% (mais risco de fratura/falha) (ROCKMAT cap. 13).",
          "Proteger nervos axilar e musculocutâneo (alguns usam neuromonitorização); liberar traves fasciais mediais que podem comprimir o plexo após a transferência; palpar o axilar ao final (ROCKMAT cap. 13).",
          "Bristow (só a ponta): mais complicações relacionadas ao parafuso e união de apenas 50% em uma série; o Latarjet dá mais estabilidade pelo maior volume ósseo (ROCKMAT cap. 13).",
          "Enxerto livre (crista ilíaca, aloenxerto de tíbia distal), aberto ou artroscópico: alternativa em perdas grandes ou falha do Latarjet; Eden-Hybbinette antigo teve recidiva e artrose relevantes (ROCKMAT cap. 13; SPRSH cap. 7).",
        ],
        figs: ["ROCKMAT Fig. 13-193", "SPRSH Fig. 7.4", "SPRSH Fig. 7.5"],
      },
      {
        t: "Complicações e falhas",
        itens: [
          "Recidiva: principal causa de falha do Bankart — perda óssea não reconhecida, Hill-Sachs off-track, HAGL não tratado, poucas âncoras ou medializadas, hiperfrouxidão, retorno a esporte de colisão (ROCKMAT caps. 13 e 15; SPRSH cap. 7).",
          "Aberto × artroscópico: meta-análises sem diferença de falha; coorte militar de 3.854: 4,5% (artroscópico) vs 7,7% (aberto); ensaio randomizado: 23% vs 11% a favor do aberto (ROCKMAT caps. 13 e 15).",
          "Latarjet: risco de artrose maior acima de 40 anos e com enxerto lateralizado; complicações do parafuso, não união e lesão neurológica (axilar, musculocutâneo); complicação global de 7% em série de arco congruente (ROCKMAT caps. 13 e 20; SPRSH cap. 7).",
          "Rigidez e perda de RE: cirurgias não anatômicas (Putti-Platt) perdiam 12–20° de RE e geravam artrose de capsulorrafia; remplissage tira ~8–10° (ROCKMAT cap. 13).",
          "Revisão de Bristow/Latarjet mal posicionado é difícil: Rockwood e Young relataram reoperações múltiplas, inclusive artroplastia e artrodese (ROCKMAT cap. 13).",
        ],
      },
      {
        t: "Resultados e retorno ao esporte",
        itens: [
          "Bankart artroscópico com âncoras: 10% de recidiva em 46 meses em série consecutiva (Carreira); 87% dos atletas <25 anos voltaram ao esporte em 2 anos (Ozturk) (ROCKMAT caps. 13 e 15).",
          "Latarjet: revisão sistemática com recidiva de 0% a 8% e >90% de satisfação; 4,9% de recidiva com perda ≥25% ou Hill-Sachs engajante (Burkhart); comparação retrospectiva com o Bankart artroscópico: 10% vs 22% de recidiva em 4 anos (ROCKMAT caps. 13 e 20; SPRSH cap. 7).",
          "Arco congruente: 89% de retorno ao nível prévio e nenhuma recidiva em série de De Beer; Latarjet artroscópico: 1,6% de recidiva em ≥5 anos (Dumont) (SPRSH cap. 7).",
          "Bankart aberto + capsulorrafia em atletas de colisão: 3% de reluxação; jogadores de futebol americano voltaram em 89% (ROCKMAT cap. 13).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Cirurgia após o primeiro episódio",
        texto:
          "Itoi (Rockwood cap. 13) prefere esperar a segunda luxação e só operar no primeiro episódio o atleta de alto risco que precisa do ombro estável no menor tempo; o cap. 15 do Rockwood aconselha o jovem com Bankart e retorno a atividade de risco sobre recidiva >75% e oferece cirurgia; Funk et al. consideram a cirurgia no jovem atleta, mas chamam o tema de controverso.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Imobilização após a luxação",
        texto:
          "Itoi defende imobilização em RE (e em abdução-RE) pela melhor coaptação do Bankart; o cap. 20 do Rockwood lembra que o resultado não foi reproduzido; o editor de Funk et al. cita Hovelius (tipoia sem efeito) e prefere mobilização precoce com reabilitação.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Indicação do remplissage",
        texto:
          "O cap. 13 do Rockwood restringe o remplissage a defeitos umerais >30% da superfície articular; Itoi e o cap. 15 indicam pelo critério off-track com perda glenoidal abaixo do crítico; Funk et al. (Di Giacomo) indicam em off-track com perda <25%. Itoi prefere Latarjet a remplissage em arremessador e atleta de colisão.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Ponto de corte do ISIS",
        texto:
          "Balg e Boileau (citados no Rockwood) indicam Latarjet acima de 6 pontos; o próprio Rockwood cita validação que não previu recidiva. Estudos posteriores ao livro propõem cortes mais baixos para indicar bloqueio ósseo, especialmente em atletas de contato.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "Perda óssea define a técnica",
        texto:
          "Rockwood e Funk et al. concordam que perda glenoidal significativa e lesão off-track explicam a maioria das falhas do Bankart artroscópico e que o Latarjet (ou enxerto ósseo) é a resposta para perda grande e revisões.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Momento do retorno ao esporte",
        texto:
          "Rockwood cap. 15: retorno em geral entre 4 e 6 meses conforme esporte e posição; Funk et al.: esportes leves aos 3–4 meses e competição plena aos 6 meses.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Confirmar o episódio: luxação verdadeira (reduzida por terceiro) × subluxação; número de episódios, mecanismo, intervalo e se sai com gestos banais.",
      "Examinar: apreensão + recolocação + surpresa, sulco em RE e neutro, frouxidão generalizada, manguito (>40 anos) e nervo axilar (sensibilidade da face lateral e contração do deltoide).",
      "RX: AP verdadeiro, axilar e West Point/Garth; Stryker para Hill-Sachs.",
      "RM/artro-RM para lábio, HAGL e manguito; TC 3D se recidiva, revisão, Bankart ósseo, atleta de contato ou suspeita de perda óssea — calcular perda glenoidal e trilha glenoidal.",
      "Primeiro episódio sem perda óssea e baixa demanda: tipoia curta para conforto e reabilitação (manguito + escápula); orientar risco de recidiva por idade.",
      "Jovem com Bankart que volta a esporte de risco: discutir estabilização precoce; atleta em temporada: reabilitação acelerada + órtese e operar ao fim da temporada.",
      "Recidivante: on-track e perda <20% → Bankart artroscópico; off-track → + remplissage (ou Latarjet no arremessador/colisão); perda >20–25%, revisão ou ISIS alto → Latarjet.",
      "HAGL ou tecido ruim → via aberta; sempre registrar e tratar lesões associadas (SLAP, manguito, lábio posterior).",
      "Pós-operatório: tipoia 3–4 semanas (5–6 com plicatura), RE protegida, retorno ao esporte com critérios objetivos em 4–6 meses.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia apenas para conforto nos primeiros dias; começar pendulares e mobilidade ativa-assistida logo que a dor permitir.",
        "Fortalecer manguito, deltoide e estabilizadores da escápula com faixa elástica, progredindo para carga; explicar que cada nova luxação facilita a próxima.",
        "Evitar a posição de risco (abdução + RE + extensão), principalmente com carga e no fim do movimento.",
        "Retorno ao esporte (atleta em temporada) só com dor mínima, sensação subjetiva de estabilidade, ADM e força quase normais e gesto esportivo normal; órtese que limita o movimento quando possível.",
      ],
      posop: [
        "Bankart artroscópico: tipoia 3–4 semanas (5–6 se plicatura capsular); pendular e elevação passiva no plano da escápula até 45° desde o início; RE passiva até 0°; mobilidade de cotovelo, punho e mão imediata.",
        "Após retirar a tipoia: ganho ativo de ADM; alongamento terminal só após 8–10 semanas; fase 2 (6–12 semanas) para ADM completa.",
        "Fortalecimento quando a ADM estiver quase completa; retorno ao esporte em 4–6 meses conforme esporte, posição e nível.",
        "Latarjet: tipoia; exercícios passivos a partir de 1–2 semanas (RE passiva até 30°, elevação até 120°); tirar a tipoia em 4–6 semanas e iniciar ativo; fortalecimento a partir de 3 meses.",
      ],
      fisioterapia: [
        "Fases por critério, não só por tempo: cicatrização (isometria, ativo-assistido) → ADM completa → força e controle neuromuscular → gesto esportivo.",
        "Incluir cadeia cinética (quadril, tronco, escápula) e propriocepção; dinamometria manual para objetivar a força.",
        "Critérios de retorno: dor mínima, confiança no ombro, ADM e força quase normais, função e gesto esportivo normais.",
      ],
      pode: [
        "Atividades do dia a dia na frente do corpo e abaixo do ombro desde cedo.",
        "Bicicleta ergométrica e corrida leve com o braço protegido, conforme a fase.",
      ],
      naoPode: [
        "RE forçada e abdução-RE com carga antes da liberação (ex.: arremesso, supino profundo, crawl de natação).",
        "Esporte de contato/colisão antes de 4–6 meses e dos critérios objetivos.",
        "Dormir com o braço acima da cabeça nas primeiras semanas.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 13 (Glenohumeral Instability)" },
      { f: "ROCKMAT", ref: "cap. 15B (Arthroscopic Treatment of Shoulder Instability)" },
      { f: "ROCKMAT", ref: "cap. 4 (Radiographic Evaluation)" },
      { f: "ROCKMAT", ref: "cap. 20 (The Shoulder in Athletes)" },
      { f: "SPRSH", ref: "cap. 3 (Contact Athletes)" },
      { f: "SPRSH", ref: "cap. 6 (Labral Injuries)" },
      { f: "SPRSH", ref: "cap. 7 (Glenoid Bone Loss)" },
      { f: "SPRSH", ref: "cap. 13 (Sport-Specific Rehabilitation)" },
      { f: "EXAMSH", ref: "cap. 6 (Glenohumeral Instability)" },
    ],
  },

  // ──────────────── INSTABILIDADE POSTERIOR E MULTIDIRECIONAL ────────────────
  {
    id: "oc-instab-posterior-multi",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Instabilidade e lesões labrais",
    titulo: "Instabilidade posterior e multidirecional",
    resumo:
      "A instabilidade posterior é rara, apresenta-se mais como dor e subluxação recorrente em atletas que recebem carga com o braço em flexão, adução e RI (linha de futebol americano, rúgbi, levantamento) do que como luxação franca. A instabilidade multidirecional (IMD) é, em geral, atraumática, bilateral e ligada à hiperfrouxidão. Ambas começam por reabilitação prolongada; a cirurgia (reparo labral posterior, plicatura capsular, bloqueio ósseo ou osteotomia em casos selecionados) fica para falha do conservador.",
    tags: ["instabilidade posterior", "Bankart reverso", "lesão de Kim", "Jerk", "Kim", "retroversão glenoidal", "displasia glenoidal", "capsulorrafia posterior", "bloqueio ósseo posterior", "osteotomia da glenoide", "instabilidade multidirecional", "hiperfrouxidão", "intervalo rotador"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Instabilidade posterior responde por 2–4% de todas as luxações (ROCKMAT cap. 15).",
          "Luxação posterior aguda: convulsão, choque elétrico, trauma de alta energia; recidiva de 17,7% no primeiro ano após a luxação (ROCKMAT caps. 13 e 15).",
          "Forma mais comum no esporte: microtrauma repetido com carga posterior em flexão-adução-RI, gerando cisalhamento no lábio posterior (Bankart reverso) e queixa de dor e subluxação, não de luxação (ROCKMAT cap. 15).",
          "Instabilidade combinada é subestimada: em uma série, 40% das cirurgias de instabilidade tinham componente posterior associado ao anterior, e a RM falhou em detectá-lo (ROCKMAT cap. 13).",
          "Ombros com instabilidade posterior têm menor profundidade da glenoide posteroinferior por perda de altura óssea e condrolabral — explica falhas de reparos que não restauram a 'contenção condrolabral' (Kim, ROCKMAT cap. 13).",
          "Classificação clássica de Matsen: TUBS (traumática, unidirecional, Bankart, cirurgia) × AMBRI (atraumática, multidirecional, bilateral, reabilitação, capsulorrafia inferior/intervalo) (SPRSH cap. 6).",
          "IMD: subluxação ou luxação em duas ou mais direções; hiperfrouxidão como causa principal; inclui frouxidão congênita e microtrauma repetido em ombro suscetível (nadadores) (SPRSH cap. 6; ROCKMAT cap. 15).",
        ],
      },
      {
        t: "Fisiopatologia e anatomia aplicada",
        itens: [
          "Achados artroscópicos variáveis: 43% só com cápsula posterior frouxa (colo posterior muito visível), 57% com lesão labral parcial ou completa e 23% com as duas (Bradley, ROCKMAT cap. 15).",
          "Lesão labral posterior típica entre 6h e 10h no ombro direito (2h a 6h no esquerdo) (ROCKMAT cap. 15).",
          "Lesão de Kim: avulsão incompleta e oculta do lábio posteroinferior, com superfície aparentemente íntegra — o teste de Kim foi criado para detectá-la (EXAMSH cap. 6).",
          "Hill-Sachs reverso (impressão anteromedial da cabeça) na luxação posterior; em luxação inveterada, o rebordo posterior aprofunda o defeito e trava a cabeça (ROCKMAT caps. 13 e 15).",
          "Retroversão normal da glenoide: 0–7°; medir na TC, não no axilar (ROCKMAT cap. 4). Hipoplasia/displasia glenoidal pode coexistir com IMD e frouxidão generalizada (ROCKMAT cap. 13).",
          "Intervalo rotador (LGUS, LCU e cápsula) contribui para estabilidade inferior em RE; sulco que não diminui em RE sugere intervalo incompetente (EXAMSH cap. 6).",
        ],
      },
      {
        t: "Diagnóstico",
        itens: [
          "História: dor posterior, fadiga, estalido com o braço à frente (supino, bloqueio, flexões), luxação após convulsão; perguntar por componente voluntário e por frouxidão em outras articulações (ROCKMAT caps. 13 e 15).",
          "Jerk: braço a 90° de flexão e RI, carga axial e adução — ressalto posterior e redução com segundo ressalto; sensibilidade 73% e especificidade 98% (EXAMSH cap. 6).",
          "Kim: carga axial com o braço indo de 90° de abdução para flexão e elevação de até 45°; dor posterior súbita; sensibilidade 80% e especificidade 94%; mais sensível para lesão posteroinferior, enquanto o Jerk detecta melhor a posterior; juntos chegam a ~97% (EXAMSH cap. 6).",
          "Gaveta posterior e carga e deslocamento (load-and-shift) graduados pelos critérios de Hawkins modificados; push-pull (Matsen) para translação posterior (EXAMSH cap. 6).",
          "IMD: sulco ≥2+ e translação 2+ em mais de uma direção, com reprodução dos sintomas — sulco sem sintoma não é instabilidade (EXAMSH cap. 6; ROCKMAT cap. 15).",
          "Imagem: AP verdadeiro e axilar (luxação posterior travada, Hill-Sachs reverso, desgaste posterior); TC para versão, displasia e perda óssea posterior; artro-RM para lábio posterior, cápsula e HAGL reverso (ROCKMAT caps. 4 e 15).",
          "Distinguir instabilidade voluntária: padrão muscular aprendido (às vezes com componente psicológico) — reabilitação em equipe multidisciplinar, não cirurgia (SPRSH cap. 6; ROCKMAT cap. 13).",
        ],
        figs: ["EXAMSH Fig. 6.41", "ROCKMAT Fig. 15-18"],
      },
      {
        t: "Tratamento conservador",
        itens: [
          "Primeira linha para posterior e IMD: fortalecimento do manguito, deltoide e estabilizadores da escápula, propriocepção e controle neuromuscular (ROCKMAT caps. 13 e 15).",
          "Respondem à reabilitação ~80% das subluxações anteriores atraumáticas e ~90% das instabilidades posteriores (Burkhead e Rockwood, ROCKMAT cap. 13); 80% de 66 pacientes com subluxação atraumática (ROCKMAT cap. 15).",
          "IMD: manter o programa por 6 a 12 meses antes de pensar em cirurgia (ROCKMAT cap. 15).",
          "Posterior: Fronek — 63% de sucesso, melhor nos atraumáticos; reabilitação tende a falhar quando há trauma e lesão labral significativa (ROCKMAT cap. 15).",
          "Funk et al.: cirurgia na instabilidade posterior após 6 meses de conservador sem resposta ou dor intensa nas atividades diárias (SPRSH cap. 6).",
          "Pacientes com padrão muscular anômalo ou componente psicológico: centros especializados com cirurgião e fisioterapeuta (SPRSH cap. 6).",
        ],
      },
      {
        t: "Tratamento cirúrgico: instabilidade posterior",
        itens: [
          "Bankart reverso sem grande perda óssea: reparo artroscópico com âncoras ± plicatura capsular posterior, abordando lábio e cápsula no mesmo ato (ROCKMAT cap. 15).",
          "Técnica: ótica no portal anterossuperior (70°), portal posterior com cânula larga para o passador e portal acessório posterolateral; âncoras na face articular de inferior para superior (ROCKMAT cap. 15).",
          "Contraindicações relativas ao artroscópico: revisão, componente voluntário, frouxidão capsular 3+ posterior e inferior no exame sob anestesia, deficiência capsular ou óssea — considerar via aberta (ROCKMAT cap. 15).",
          "Capsulorrafia aberta posterior: split do deltoide entre o terço posterior e os dois terços anteriores, cuidado com o axilar; abordagem pelo infraespinal perto do tubérculo maior (ROCKMAT cap. 13).",
          "Bloqueio ósseo posterior (Servien: 21 pacientes, 6 anos): baixa recidiva e 71% de retorno ao nível esportivo; bloqueio saliente causa artrose grave (ROCKMAT cap. 13).",
          "Osteotomia de abertura posterior da glenoide (glenoplastia): para retroversão/displasia; em cadáver aumentou a profundidade posteroinferior de 3,8 para 7,0 mm e a razão de estabilidade de 0,47 para 0,81; riscos — fratura intra-articular, necrose do fragmento, anteriorização excessiva com instabilidade anterior e impacto coracoide (ROCKMAT cap. 13).",
          "Osteotomia derrotativa do úmero (RE): opção histórica descrita em séries pequenas (ROCKMAT cap. 13).",
          "Nervos em risco: axilar no espaço quadrangular e ramo do infraespinal na incisura espinoglenoidal (ROCKMAT cap. 13).",
        ],
        figs: ["ROCKMAT Fig. 13-194", "ROCKMAT Fig. 13-195", "ROCKMAT Fig. 13-196"],
      },
      {
        t: "Tratamento cirúrgico: instabilidade multidirecional",
        itens: [
          "Desvio capsular inferior aberto (Neer, modificado por Flatow): capsulotomia em T de base lateral, que permite tensionar em dois sentidos, reduzir o volume e proteger o axilar; reparar a capsulorrafia de acordo com o lado de maior instabilidade (ROCKMAT cap. 13).",
          "Plicatura artroscópica: resultados se aproximam aos da via aberta, com baixa recidiva e poucas complicações. Exame sob anestesia típico: 2+/3+ anterior, 2+ posterior e sulco 2+/3+; artroscopia com sinal do drive-through e cápsula ampla, geralmente com lábio íntegro (ROCKMAT cap. 15).",
          "Técnica: pregas capsulares com pontos em U e âncoras sem nó, começando anteroinferior; quanto maior a distância entre as passagens, maior a redução de volume (ROCKMAT cap. 15).",
          "Fechamento do intervalo rotador: sem evidência nível I no reparo anterior de rotina, mas indicado na IMD se o ombro continua frouxo (sobretudo inferior) após a plicatura; reduz flexão, RE e translação anterior do ombro aduzido (ROCKMAT cap. 15).",
          "Investigar doença do colágeno antes de operar; tecido de má qualidade favorece via aberta ou outras soluções (ROCKMAT cap. 15).",
        ],
        figs: ["ROCKMAT Fig. 13-187", "ROCKMAT Fig. 15-20"],
      },
      {
        t: "Complicações e resultados",
        itens: [
          "Principal falha do reparo posterior de partes moles: recidiva, porque a cápsula posterior é fina e se alonga se não houver estabilização dinâmica (compressão na concavidade) — reabilitação é parte da cirurgia (ROCKMAT cap. 13).",
          "Séries abertas antigas: recidiva de 72% (Hurley), falha de 30% com grampos e de 40% com desvio capsular posterior em atletas; parte das falhas virou instabilidade anterior — sinal de IMD não reconhecida (ROCKMAT cap. 13).",
          "Reparo apertado demais empurra a cabeça anteriormente e limita flexão, adução horizontal e RI (ROCKMAT cap. 13).",
          "Artroscópico posterior: 89% de retorno ao esporte em 91 atletas (Bradley); 93% em jogadores profissionais de futebol americano, 79% no mesmo nível; retorno de 80–90% na literatura (ROCKMAT cap. 15).",
          "Após falha do conservador, cirurgia aberta posterior teve 91% de sucesso em uma série (ROCKMAT cap. 15).",
          "Meta-análise: artroscópico superior ao aberto em recidiva, satisfação e retorno; arremessadores voltam menos ao nível prévio que atletas de contato (ROCKMAT cap. 20).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Via aberta × artroscópica na instabilidade posterior",
        texto:
          "O cap. 13 do Rockwood (autores clássicos) mantém técnica aberta preferencial para casos refratários; o cap. 15 e o cap. 20 do Rockwood preferem o artroscópico para Bankart posterior sem complicadores (menor morbidade, melhores resultados em meta-análise) e reservam a via aberta para revisão, componente voluntário e frouxidão 3+ posterior e inferior.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "Reabilitação primeiro",
        texto:
          "Rockwood e Funk et al. concordam que instabilidade posterior e IMD começam por reabilitação prolongada (6–12 meses na IMD; ao menos 6 meses na posterior) e que a cirurgia é para falha do conservador ou dor incapacitante.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Valor do sinal do sulco",
        texto:
          "Warth & Millett criticam a 'regra dos 2 cm': sulco sem reprodução de sintoma é frouxidão, não instabilidade inferior/IMD. O Rockwood (cap. 15) inclui o sulco ≥2+ entre os achados de IMD — usar sempre com a queixa do paciente.",
        fontes: ["EXAMSH", "ROCKMAT"],
      },
    ],
    manejo: [
      "Na dor posterior do atleta de bloqueio/supino ou na luxação após convulsão, pensar em instabilidade posterior e pedir axilar (luxação posterior travada passa despercebida no AP).",
      "Examinar Jerk e Kim (juntos), gaveta posterior, sulco em neutro e RE, frouxidão generalizada e o lado contralateral.",
      "Perguntar e observar componente voluntário; se presente, reabilitação multidisciplinar e não cirurgia.",
      "TC para versão/displasia e perda óssea posterior; artro-RM para lábio posterior, lesão de Kim e cápsula.",
      "Iniciar programa de reforço do manguito, deltoide e escápula com controle neuromuscular; reavaliar com 3 e 6 meses (IMD: até 6–12 meses).",
      "Falha com Bankart reverso e frouxidão leve a moderada → reparo artroscópico ± plicatura.",
      "IMD refratária → plicatura capsular (artroscópica ou desvio inferior aberto) ± fechamento do intervalo.",
      "Retroversão/displasia importante ou falha de partes moles → considerar bloqueio ósseo posterior ou osteotomia da glenoide em centro experiente.",
    ],
    orientacoes: {
      conservador: [
        "Exercícios diários de manguito (RE e RI com faixa), deltoide e escápula (remada, serrátil, trapézio inferior), progredindo devagar.",
        "Evitar posições que empurram o ombro para trás (flexões, supino profundo, bloqueio com braços estendidos) enquanto reabilita.",
        "Na IMD, persistir 6–12 meses — a melhora é lenta, mas a maioria responde.",
        "Não 'treinar' o ombro para sair do lugar; parar o gesto voluntário.",
      ],
      posop: [
        "Reparo labral posterior/plicatura: tipoia com o braço em ~30° de RE (rotação neutra/leve RE) por 4–6 semanas, mais tempo quanto maior a frouxidão; elevação ativa só após a 4ª semana.",
        "4–6 semanas: mobilidade passiva suave e RI sem dor; ativo-assistido e isometria de RI/RE.",
        "Fortalecimento progressivo após ADM quase completa; retorno ao esporte em geral de 4 a 6 meses, com critérios objetivos.",
        "IMD (plicatura): tipoia por 5–6 semanas; evitar alongamentos terminais precoces.",
      ],
      fisioterapia: [
        "Ênfase em controle neuromuscular e estabilizadores dinâmicos (compressão na concavidade), não em ganhar amplitude.",
        "Trabalho escapular e de cadeia cinética; propriocepção em cadeia fechada antes da aberta.",
      ],
      pode: [
        "Atividades abaixo da linha do ombro e na frente do corpo sem carga axial posterior.",
        "Natação leve (pernas) e exercícios aeróbicos sem carga nos braços nas fases iniciais.",
      ],
      naoPode: [
        "Carga axial com o braço em flexão, adução e RI (flexões de braço, supino, bloqueio) antes da liberação.",
        "Alongar a cápsula posterior agressivamente após plicatura posterior.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 13 (Glenohumeral Instability)" },
      { f: "ROCKMAT", ref: "cap. 15B (Arthroscopic Treatment of Shoulder Instability)" },
      { f: "ROCKMAT", ref: "caps. 4 e 20" },
      { f: "EXAMSH", ref: "cap. 6 (Glenohumeral Instability)" },
      { f: "SPRSH", ref: "cap. 6 (Labral Injuries)" },
    ],
  },

  // ──────────────────── LESÕES SLAP E CABEÇA LONGA DO BÍCEPS ────────────────────
  {
    id: "oc-slap-biceps",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Instabilidade e lesões labrais",
    titulo: "Lesões SLAP e da cabeça longa do bíceps",
    resumo:
      "A lesão SLAP isolada é pouco comum e de diagnóstico clínico difícil; quase sempre coexiste com doença do manguito, instabilidade ou GIRD. O tratamento começa por reabilitação; na falha, a idade e a demanda guiam a escolha: reparo do tipo II em jovem arremessador bem selecionado, tenodese da CLB a partir dos 35–40 anos ou em lesões degenerativas. A CLB adoece junto com polia, subescapular e manguito; tenotomia e tenodese aliviam a dor de forma semelhante, com mais deformidade de Popeye e cãibra após a tenotomia.",
    tags: ["SLAP", "Snyder", "Maffet", "peel-back", "cabeça longa do bíceps", "CLB", "tenodese", "tenotomia", "Popeye", "polia", "subluxação da CLB", "túnel bicipital", "hourglass"],
    secoes: [
      {
        t: "Conceitos-chave e anatomia aplicada",
        itens: [
          "Lesão SLAP descrita por Andrews em arremessadores e classificada por Snyder (1990): lesão do lábio superior de anterior para posterior junto à âncora da CLB (SPRSH cap. 6; ROCKMAT cap. 17).",
          "Origem da CLB variável: só no tubérculo supraglenoidal em 20%, no lábio posterossuperior em 48% e em ambos em 28% (Habermeyer, ROCKMAT cap. 17).",
          "Comprimento da origem até a margem articular de 25–36 mm e até a borda distal do subescapular de 52–63 mm (ROCKMAT cap. 15G).",
          "Túnel bicipital em três zonas: 1 — margem articular até a borda distal do subescapular; 2 — daí até a borda proximal do peitoral maior ('terra de ninguém', invisível na artroscopia e na via subpeitoral); 3 — região subpeitoral (ROCKMAT caps. 15G e 17).",
          "Polia da CLB: fibras do LGUS e do ligamento coracoumeral, com contribuições do subescapular e do supraespinal, envolvem a CLB na entrada do sulco (ROCKMAT caps. 15G e 17).",
          "Parede medial do sulco rasa (ângulo ≤30°) favorece a luxação da CLB (ROCKMAT cap. 17).",
          "Mecanismos: tração aguda (queda com o braço estendido, carga súbita), compressão, e peel-back no arremessador — em abdução-RE a CLB roda e descola a âncora posterior; GIRD e frouxidão anterior agravam (SPRSH caps. 2 e 6; EXAMSH cap. 5).",
        ],
        figs: ["ROCKMAT Fig. 17-3", "EXAMSH Fig. 5.30"],
      },
      {
        t: "Classificação das lesões SLAP",
        tabela: {
          cab: ["Tipo", "Descrição"],
          linhas: [
            ["I", "Desfiamento degenerativo do lábio superior; âncora firme"],
            ["II", "Âncora do bíceps e lábio superior destacados do tubérculo — instável. Morgan: IIA anterior, IIB posterior (típica do arremessador), IIC combinada"],
            ["III", "Alça de balde do lábio superior com âncora íntegra"],
            ["IV", "Alça de balde que se estende para dentro da CLB"],
            ["V (Maffet)", "Bankart que se estende para cima até a âncora"],
            ["VI (Maffet)", "Retalho instável do lábio + desinserção da âncora"],
            ["VII (Maffet)", "Desinserção da âncora que continua sob o LGUM"],
            ["VIII–X (Nord e Ryu)", "VIII: extensão posterior até a glenoide inferior; IX: desinserção circunferencial; X: SLAP com ponte de lábio normal e lesão posteroinferior"],
          ],
        },
        itens: [
          "Cuidado com variantes normais do lábio anterossuperior (forame sublabral, complexo de Buford) — não reparar (EXAMSH cap. 6).",
        ],
        figs: ["SPRSH Fig. 6.11", "ROCKMAT Fig. 15-61"],
      },
      {
        t: "Doença da CLB: classificação e lesões associadas",
        itens: [
          "Classificação de Habermeyer e Walch: I — origem (SLAP); II — lesões no intervalo (tendinite, ruptura isolada, subluxação); III — associadas a ruptura do manguito (tendinite, luxação, subluxação, ruptura) (ROCKMAT cap. 17).",
          "Subluxação (Walch): tipo I superior (ruptura do LGUS/LCU, subescapular íntegro); tipo II no sulco (ruptura das fibras superficiais do subescapular); tipo III por consolidação viciosa/pseudartrose do tubérculo menor (ROCKMAT cap. 17).",
          "Luxação: IA extra-articular com ruptura parcial do subescapular; IB extra-articular com subescapular íntegro (raro); II intra-articular com ruptura completa do subescapular (ROCKMAT cap. 17).",
          "Tendinite primária isolada da CLB é diagnóstico de exceção; a maioria é secundária a impacto e ruptura do manguito. Ruptura isolada da CLB é muito rara — quase sempre há ruptura do manguito (ROCKMAT cap. 17).",
          "Na série de reparos do manguito de Walch, instabilidade da CLB e lesões parciais/completas foram frequentes, mais nas rupturas >5 cm² (ROCKMAT cap. 17).",
          "Lesões juncionais: ruptura parcial, lesão da polia e condromalácia por efeito 'limpador de para-brisa' da CLB instável; ampulheta (hourglass) por CLB hipertrófica que não entra no sulco (ROCKMAT caps. 15G e 17; EXAMSH cap. 5).",
          "Lesões do túnel bicipital (zona 2): rupturas parciais, corpos livres, estenose — não vistas na artroscopia (ROCKMAT cap. 15G).",
        ],
        figs: ["ROCKMAT Fig. 17-24", "ROCKMAT Fig. 15-62"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Queixa típica do SLAP: dor profunda ao empurrar acima da cabeça e no arremesso (fase de armação tardia), perda de velocidade, 'braço morto'; sintomas mecânicos não são confiáveis (SPRSH cap. 6; EXAMSH cap. 5).",
          "Nenhum teste isolado é confiável para SLAP: usar combinação — O'Brien, deslizamento anterior + distração passiva (70%/90%), supinação resistida em RE (82,8%/81,8% em arremessadores), cisalhamento labral dinâmico modificado (72%/98%) (EXAMSH cap. 5).",
          "CLB: Speed e Yergason mais específicos que sensíveis; palpação do sulco (53%/54% para lesão parcial) só documenta dor; bear-hug 79%/60% para tendinopatia; lift-off 28%/89% para lesão parcial da CLB (EXAMSH cap. 5).",
          "Ruptura completa da CLB: Popeye, equimose, dor anterior que muitas vezes alivia após a ruptura (ROCKMAT cap. 17).",
          "Diferenciar impacto do coracoide: um terço das falhas de tenodese numa série deveu-se a impacto coracoide não diagnosticado — testar com infiltração subcoracoide (ROCKMAT cap. 17).",
          "Infiltração na bainha da CLB (de preferência guiada por US) confirma a origem da dor (ROCKMAT cap. 3).",
          "Imagem: artro-RM é o padrão para SLAP (sensibilidade 84–92%, especificidade 82–91%); sinais de polia na artro-RM; US para posição e espessura da CLB, luxação e ampulheta (ROCKMAT caps. 4 e 17; EXAMSH cap. 5).",
          "Teste de tração artroscópica mostra só 14–19 mm da CLB — boa parte da doença extra-articular fica escondida (ROCKMAT cap. 15G).",
        ],
        figs: ["EXAMSH Fig. 5.24", "EXAMSH Fig. 5.22", "ROCKMAT Fig. 17-32"],
      },
      {
        t: "Decisão terapêutica",
        tabela: {
          cab: ["Situação", "Conduta sugerida"],
          linhas: [
            ["SLAP tipo I", "Desbridamento do desfiamento, se operar"],
            ["SLAP tipo II em jovem atleta bem selecionado, falha da reabilitação", "Reparo com âncoras (indicação restrita)"],
            ["SLAP tipo II acima de ~35–40 anos, lesão degenerativa, ou com dor da CLB/túnel", "Tenodese da CLB (± desbridamento labral)"],
            ["SLAP tipo III", "Ressecar a alça; reparar se o lábio restante estiver instável"],
            ["SLAP tipo IV", "Tenotomia ou tenodese da CLB conforme a idade"],
            ["Tendinite da CLB refratária, subluxação/luxação, lesão parcial relevante, ampulheta", "Tenodese ou tenotomia, tratando polia, subescapular e manguito"],
            ["Ruptura completa da CLB em meia-idade/idoso", "Conservador (força de flexão quase normal, perda mínima de supinação)"],
            ["Falha de reparo SLAP", "Tenodese como resgate"],
          ],
        },
        itens: [
          "Todos os tipos de SLAP começam por reabilitação (escápula, GIRD, manguito); só a falha justifica cirurgia (SPRSH caps. 2 e 6).",
          "Reabilitação no arremessador: 67% voltaram ao esporte sem cirurgia (Edwards); outra série com 92% de retorno em média de 53 dias (SPRSH cap. 2).",
          "Habermeyer e Walch: tenodese só abaixo de 40 anos com tendinite isolada refratária; com impacto crônico, descompressão subacromial (ROCKMAT cap. 17).",
          "Lesão da polia/subluxação: tenodese ou tenotomia; alternativas antigas de recentrar a CLB (laço de supra e subescapular, tubularização de Walch) (ROCKMAT cap. 17).",
          "Técnicas que liberam a bainha extra-articular (tenodese subpeitoral, tenodese artroscópica com descompressão do túnel) tiveram um terço da taxa de falha das que não liberam (Sanders, ROCKMAT cap. 15G).",
        ],
      },
      {
        t: "Técnica cirúrgica: pérolas",
        itens: [
          "Reparo SLAP: avivar o colo superior, âncoras no tubérculo supraglenoidal posterior e/ou anterior à CLB conforme o subtipo (IIB pede âncora posterior); não apertar o lábio anterossuperior (perda de RE) nem reparar variantes normais (ROCKMAT cap. 15G; SPRSH cap. 6).",
          "Tenodese: suprapeitoral artroscópica ou subpeitoral aberta; fixação por parafuso de interferência, âncora ou botão — sem diferença de falha (dor no local ou Popeye) nem de escores entre parafuso e âncora (Millett) (ROCKMAT caps. 15G e 17).",
          "Restaurar a relação comprimento-tensão: tenodese frouxa leva a cansaço, desconforto, cãibra e Popeye; excesso de tensão aumenta forças de arrancamento (ROCKMAT cap. 15G).",
          "Fixações simples (âncora, sutura em partes moles) foram mais resistentes que keyhole e Hitchcock; o tendão é o elo fraco (ROCKMAT cap. 17).",
          "Avaliar sempre o espaço subacromial, o coracoide e o subescapular ao tratar a CLB — a doença raramente é isolada (ROCKMAT cap. 17).",
        ],
        figs: ["ROCKMAT Fig. 15-76", "ROCKMAT Fig. 17-45"],
      },
      {
        t: "Complicações e resultados",
        itens: [
          "Reparo SLAP tipo II: 83% de bons resultados em 506 pacientes, mas retorno ao esporte de 73% e de 63% em arremessadores; arremessadores profissionais: retorno de 40% (reabilitação) vs 48% (cirurgia) e ao desempenho prévio de 22% vs 7%; atletas de elite: 57% ao nível prévio (ROCKMAT caps. 15G e 20).",
          "Falha de 37% do reparo SLAP acima de 36 anos (risco relativo 3,45; Provencher) (ROCKMAT cap. 15G).",
          "Acima de 35 anos, tenodese teve mais satisfação e retorno mais rápido que o reparo (Denard); outro estudo mostrou resultados semelhantes (Ek) (ROCKMAT cap. 15G).",
          "Sucesso do reparo SLAP varia de 22% a 94% na literatura (SPRSH cap. 2).",
          "Tenotomia: técnica simples e resultados parecidos com a tenodese; série com 68% de bons resultados, 70% de Popeye e 38% de fadiga/desconforto; outra com 90% de retorno ao esporte; menor pico de torque de supinação que a tenodese (ROCKMAT cap. 15G).",
          "Tenodese subpeitoral para SLAP II/IV: ASES final de 88 e 90% de retorno em 40 meses (ROCKMAT cap. 15G).",
          "Ruptura proximal da CLB tratada sem cirurgia em meia-idade: retorno ao trabalho em ~4 semanas sem incapacidade residual relevante (ROCKMAT cap. 17).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Idade-limite para reparo SLAP",
        texto:
          "O cap. 15G do Rockwood usa o corte de 36 anos (falha de 37% acima disso) e mostra entusiasmo decrescente com o reparo; Habermeyer e Walch (cap. 17) limitam a tenodese a <40 anos na tendinite isolada; Funk et al. apenas dizem que o tipo II se repara 'com indicação restrita' e o tipo IV por idade, sem número.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Tenotomia × tenodese",
        texto:
          "O Rockwood cap. 15G mostra resultados funcionais semelhantes, com mais Popeye, cãibra e menor torque de supinação na tenotomia; um estudo não achou diferença de satisfação, deformidade ou cãibra entre jovens e idosos tenotomizados. A escolha fica com a demanda, a estética e a preferência do paciente.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "SLAP raramente é isolado",
        texto:
          "Funk et al., Rockwood e Warth & Millett concordam que a lesão SLAP vem com manguito, instabilidade ou GIRD, que o exame físico isolado é pouco confiável e que a reabilitação é o primeiro passo.",
        fontes: ["SPRSH", "ROCKMAT", "EXAMSH"],
      },
      {
        tipo: "diverge",
        tema: "Imobilização após reparo SLAP",
        texto:
          "Funk et al.: tipoia por 3–4 semanas e retorno pleno aos 6 meses; Rockwood cap. 20: tipoia por 6 semanas, fisioterapia a partir de 3 semanas, fortalecimento ativo de 8 a 12 semanas e arremesso progressivo a partir de 4 meses, com arremesso máximo do montinho aos 7 meses.",
        fontes: ["SPRSH", "ROCKMAT"],
      },
    ],
    manejo: [
      "Definir perfil: jovem arremessador × atleta de contato × adulto >35–40 anos com dor anterior e doença do manguito.",
      "Examinar escápula, GIRD/déficit de rotação total, manguito (inclusive subescapular) e instabilidade antes de atribuir a dor ao lábio.",
      "Combinar testes para SLAP (O'Brien, deslizamento anterior, supinação resistida em RE, cisalhamento labral) e para CLB (Speed, Yergason, palpação, bear-hug).",
      "Pedir artro-RM (SLAP, polia) e/ou US (CLB, subescapular); considerar infiltração guiada na bainha da CLB como teste.",
      "Iniciar 3–6 meses de reabilitação: escápula, alongamento posteroinferior (GIRD), manguito, cadeia cinética; ajuste do gesto.",
      "Falha no jovem arremessador com SLAP IIB/II típico → reparo, alertando sobre retorno incerto ao nível prévio.",
      "Acima de 35–40 anos, lesão degenerativa, dor de CLB ou falha de reparo → tenodese (subpeitoral ou artroscópica com liberação do túnel).",
      "Idoso de baixa demanda com CLB dolorosa → tenotomia, avisando sobre Popeye e cãibra; ruptura espontânea da CLB → conservador.",
    ],
    orientacoes: {
      conservador: [
        "Repouso relativo do arremesso e do esforço acima da cabeça por algumas semanas; gelo e analgésico.",
        "Alongamento posteroinferior diário (sleeper, adução horizontal) se houver GIRD; fortalecimento da escápula e do manguito.",
        "Retorno progressivo ao gesto com programa de arremesso por intervalos quando sem dor.",
        "Na ruptura da CLB tratada sem cirurgia: mobilidade livre e fortalecimento conforme a dor; a deformidade é estética.",
      ],
      posop: [
        "Reparo SLAP: tipoia por 3–6 semanas (conforme a fonte), saindo várias vezes ao dia para mobilidade passiva; evitar abdução-RE e flexão resistida do cotovelo nas primeiras semanas.",
        "Fisioterapia a partir de ~3 semanas; ADM completa por volta de 6 semanas; fortalecimento do bíceps após 8 semanas; ativo resistido de 8 a 12 semanas.",
        "Arremessador: programa de arremesso por intervalos em superfície plana aos 4 meses, velocidade plena aos 6 meses e esforço máximo do montinho aos 7 meses; esporte pleno em geral aos 6 meses.",
        "Tenodese: tipoia curta para conforto; mobilidade passiva/ativa do ombro precoce; evitar flexão resistida do cotovelo e supinação contra resistência nas primeiras semanas (prazo conforme a fixação e o cirurgião).",
      ],
      fisioterapia: [
        "Insistir em RI e alongamento da cápsula posterior após reparo SLAP; fortalecer estabilizadores da escápula.",
        "Integrar cadeia cinética (quadril, tronco) antes de retornar ao arremesso.",
      ],
      pode: [
        "Uso do braço para tarefas leves à frente do corpo após a fase de proteção.",
        "Treino de membros inferiores e tronco durante a reabilitação do ombro.",
      ],
      naoPode: [
        "Carregar peso com o cotovelo fletido e supinar contra resistência nas primeiras semanas após tenodese ou reparo (fortalecimento do bíceps só após ~8 semanas no reparo SLAP).",
        "Arremessar antes de cumprir as etapas do programa por intervalos.",
      ],
    },
    fontes: [
      { f: "EXAMSH", ref: "cap. 5 (Disorders of the Long Head of the Biceps Tendon)" },
      { f: "ROCKMAT", ref: "cap. 17 (The Biceps Tendon)" },
      { f: "ROCKMAT", ref: "cap. 15G (Arthroscopic Surgery for Biceps-Labral Complex Disease)" },
      { f: "ROCKMAT", ref: "caps. 3, 4 e 20" },
      { f: "SPRSH", ref: "cap. 2 (Overhead Athletes)" },
      { f: "SPRSH", ref: "cap. 6 (Labral Injuries)" },
    ],
  },

  // ──────────────── OMBRO DO ATLETA ARREMESSADOR E DE CONTATO ────────────────
  {
    id: "oc-atleta-arremesso",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Esporte",
    titulo: "Ombro do atleta arremessador e de contato",
    resumo:
      "No arremessador, o ombro é o elo que transmite a energia gerada pelas pernas e pelo tronco; falhas na cadeia cinética, discinesia escapular, GIRD com perda da rotação total e frouxidão anterior sobrecarregam lábio posterossuperior e manguito (impacto interno, SLAP por peel-back, lesão parcial articular). Na fase inicial há dor sem lesão estrutural e a reabilitação resolve a maioria; a cirurgia no arremessador tem retorno ao nível prévio limitado. No atleta de contato predominam luxação, lesão AC e rupturas musculares.",
    tags: ["arremessador", "cadeia cinética", "GIRD", "déficit de rotação total", "impacto interno", "discinesia escapular", "SICK", "peel-back", "lesão de Bennett", "Little League shoulder", "epifisiólise", "atleta de contato", "retorno ao esporte"],
    secoes: [
      {
        t: "Cadeia cinética e fases do arremesso",
        itens: [
          "Arremesso é uma cadeia de segmentos de proximal para distal: membros inferiores e tronco geram a maior parte da energia, a escápula é o elo central e o braço dá velocidade e precisão (SPRSH caps. 2, 4 e 13).",
          "Modelo matemático: 20% a menos de energia do tronco exige 33% mais velocidade nos segmentos distais para manter a mesma energia na bola (SPRSH cap. 2).",
          "Fases: preparação (wind-up), armação inicial e tardia (abdução e RE máxima), aceleração (RI rápida), desaceleração e acompanhamento (follow-through) (ROCKMAT cap. 20).",
          "Cotovelo abaixo do ombro ou atrás do plano da escápula na armação tardia (hiperangulação) aumenta o impacto interno — erro típico do arremessador imaturo (ROCKMAT cap. 20).",
          "Rigidez do quadril associa-se a lesão do ombro e a mecânica ruim (SPRSH cap. 2).",
          "Exigência articular alternada: tornozelo móvel, joelho estável, quadril móvel, lombar estável, torácica móvel, escápula estável, glenoumeral móvel (SPRSH cap. 13).",
          "Futebol americano (passe): mais tendinite da CLB e manguito por sobrecarga e mais rupturas do peitoral maior por trauma (ROCKMAT cap. 20).",
        ],
        figs: ["ROCKMAT Fig. 20-2", "ROCKMAT Fig. 20-6", "ROCKMAT Fig. 20-7", "SPRSH Fig. 2.6"],
      },
      {
        t: "Adaptações: GIRD e déficit de rotação total",
        itens: [
          "No arremessador, a 90° de abdução a RE aumenta cerca de 10° e a RI diminui na mesma proporção — arco total preservado, apenas deslocado (ROCKMAT cap. 20).",
          "Origem mista: retroversão umeral aumentada (óssea, adquirida no crescimento), frouxidão capsular anterior e contratura capsular/muscular posterior. Em adolescentes, o aumento do GIRD com a idade foi atribuído principalmente à retrotorção (ROCKMAT cap. 20).",
          "GIRD patológico: perda do arco total >20° em relação ao outro lado aumenta risco de lesão; Verna — arremessadores com GIRD >35° tiveram 60% de problemas que os tiraram do arremesso (ROCKMAT cap. 20).",
          "Wilk: GIRD quase dobra o risco de lesão do ombro; déficit de rotação total >5° aumentou o risco de lesão do ombro em 2,5× e do cotovelo em 2,6× (sobrecarga do LCU) (ROCKMAT cap. 20).",
          "SLAP tipo II em atletas acima da cabeça: GIRD grave em todos (média de 33°) (ROCKMAT cap. 20).",
          "Medir com o paciente em decúbito dorsal, 90° de abdução e escápula estabilizada, até a escápula começar a se mover (ROCKMAT cap. 20).",
          "Testes de tensão posterior (SPRSH): abdução combinada (com escápula fixa, o braço não encosta na cabeça) e flexão horizontal (com escápula fixa, a mão não alcança o ombro oposto). O teste de Hara reúne 11 exames da cadeia escapuloumeral (SPRSH cap. 2).",
        ],
        figs: ["ROCKMAT Fig. 20-17", "SPRSH Fig. 2.10", "SPRSH Fig. 2.11"],
      },
      {
        t: "Impacto interno, peel-back e lesão parcial do manguito",
        itens: [
          "Impacto interno (Walch): a 90° de abdução e 90° de RE, a face articular do manguito posterossuperior encosta no lábio posterossuperior — fisiológico no estático, patológico com hiperangulação e repetição (ROCKMAT cap. 20).",
          "Teorias: Jobe — microinstabilidade anterior por estiramento da cápsula; Burkhart e Morgan — contratura posteroinferior (GIRD) desloca o centro de rotação posterossuperiormente, permitindo hiper-RE e peel-back da âncora (SLAP IIB) (ROCKMAT cap. 20; SPRSH cap. 6).",
          "Frouxidão anterior excessiva aumenta o impacto interno forçado na armação tardia (SPRSH cap. 2).",
          "Lesão parcial articular do manguito + desfiamento labral também ocorre em não arremessadores (73,3% numa série) (ROCKMAT cap. 20).",
          "Teste de recolocação: dor posterior em abdução-RE que alivia com força posterior sugere impacto interno; acurácia discordante entre estudos (EXAMSH cap. 5).",
          "Quatro condições que se retroalimentam: função escapular anômala, tensão posterior, frouxidão capsular e desequilíbrio de força do manguito — tratar todas (SPRSH cap. 2).",
        ],
        figs: ["ROCKMAT Fig. 20-14", "ROCKMAT Fig. 20-15", "ROCKMAT Fig. 20-16", "EXAMSH Fig. 5.29"],
      },
      {
        t: "Discinesia escapular e escápula SICK",
        itens: [
          "Discinesia está presente em 67–100% das lesões do ombro; pode ser causa ou consequência — avaliar em todo atleta (SPRSH cap. 4).",
          "Causas: inibição/fadiga/desequilíbrio muscular (serrátil anterior e trapézio inferior fracos ou atrasados; trapézio superior hiperativo), encurtamento do peitoral menor e da cabeça curta do bíceps, dor glenoumeral; ósseas — consolidação viciosa ou pseudartrose da clavícula, lesão AC de alto grau, ressecção da clavícula distal >5 mm; neurológicas (torácico longo, acessório) são raras no arremessador (SPRSH cap. 4).",
          "Classificação: Kibler descreveu três padrões anormais (I — proeminência do ângulo inferior; II — da borda medial; III — elevação da borda superior/encolhimento) e um normal, mas a confiabilidade foi baixa; hoje se usa 'sim/não' (concordância 79%, kappa 0,41) ou o teste de discinesia com peso (kappa 0,48–0,61) (SPRSH cap. 4).",
          "Teste de deslizamento lateral da escápula não é confiável (aumentar o corte de 1,0 para 1,5 cm não melhorou) (EXAMSH cap. 9).",
          "SICK (Burkhart, Morgan, Kibler): malposição da escápula, proeminência da borda medial inferior, dor no coracoide e discinesia — forma extrema de discinesia; ombro dominante caído, escápula protraída, anteriorizada e em rotação superior (ROCKMAT cap. 20; EXAMSH cap. 9).",
          "Testes corretivos: assistência escapular (aumenta o arco sem dor) e retração escapular (melhora força do supraespinal/sintoma labral) — se positivos, reabilitação escapular precoce (SPRSH cap. 4; EXAMSH cap. 9).",
          "Desinserção muscular escapular (trapézio inferior e romboides) após tração aguda: dor intensa na borda medial e fraqueza de retração — diagnóstico frequentemente tardio (SPRSH cap. 4).",
          "Tratamento: fortalecimento e reeducação dos estabilizadores, cadeia fechada antes da aberta, alongamento do peitoral menor, integração da cadeia cinética; a SICK responde bem e o atleta volta ao nível prévio (ROCKMAT cap. 20; SPRSH cap. 4).",
        ],
        figs: ["ROCKMAT Fig. 20-13", "SPRSH Fig. 4.1", "SPRSH Fig. 4.2", "SPRSH Fig. 4.3", "EXAMSH Fig. 9.11"],
      },
      {
        t: "Lesão de Bennett",
        itens: [
          "Exostose/mineralização da glenoide posteroinferior por tração capsular repetida no arremesso (ROCKMAT cap. 20).",
          "Presente em 22% de arremessadores profissionais assintomáticos — não atribuir a dor ao osso sem procurar lesões associadas (ROCKMAT cap. 20).",
          "Clínica: dor posterior na armação tardia, aceleração ou acompanhamento; dor à palpação posteroinferior (ROCKMAT cap. 20).",
          "Conduta: conservador (repouso, alongamento posterior, fortalecimento, programa de arremesso). Falha → artroscopia tratando lesões associadas (lábio, manguito parcial, SLAP, Bankart) e ressecando a exostose se proeminente e dolorosa — pela lesão labral, se houver, ou por janela capsular (ROCKMAT cap. 20).",
        ],
        figs: ["ROCKMAT Fig. 20-40"],
      },
      {
        t: "Arremessador jovem: epifisiólise do úmero proximal (Little League shoulder)",
        itens: [
          "No esqueleto imaturo a fise é mais fraca que tendões e ligamentos; tração e torção repetidas causam epifisiólise do úmero proximal (SPRSH cap. 2; ROCKMAT cap. 12).",
          "Dor no úmero proximal durante o arremesso, dor à palpação da fise; RX (comparativo) ou US mostram alargamento da fise (SPRSH cap. 2; ROCKMAT cap. 12).",
          "Tratamento: suspender o arremesso (cerca de 3 meses nos casos ilustrados), repouso ativo e fisioterapia da cadeia cinética; consolida sem sequelas na maioria (SPRSH cap. 2; ROCKMAT cap. 12).",
          "Também descrita em ginastas; a retrotorção umeral do arremessador se forma nessa fase (ROCKMAT caps. 12 e 20).",
          "Prevenção é o tratamento principal no jovem: volume de arremesso controlado, técnica e preparo físico (SPRSH cap. 2).",
        ],
        figs: ["SPRSH Fig. 2.4", "ROCKMAT Fig. 12-1"],
      },
      {
        t: "Atleta de contato",
        itens: [
          "Lesões mais comuns: luxação glenoumeral, lesão AC, ruptura do manguito, SLAP, ruptura do peitoral maior e neuropraxias (stinger/burner) (SPRSH cap. 3; ROCKMAT cap. 20).",
          "Instabilidade na temporada: reabilitação acelerada e retorno com órtese se cumprir critérios; operar ao fim da temporada; bloqueio ósseo se perda óssea relevante — pequenas perdas já falham com Bankart artroscópico no contato (SPRSH cap. 3; ver tema de instabilidade anterior).",
          "Instabilidade posterior típica de linha (futebol americano), rúgbi e levantamento (ROCKMAT cap. 15).",
          "Lesão AC tipos I e II: conservador e retorno conforme conforto; tipo III controverso; tipos III a V podem começar pelo conservador no meio da temporada (SPRSH cap. 3).",
          "Reparo do manguito em jogadores de rúgbi de elite: 91,7% voltaram ao nível prévio em 4,8 meses (SPRSH cap. 3).",
          "Neuropraxia do plexo (stinger): retorno clínico com ADM cervical e do membro completa e indolor, sem parestesia, Spurling/compressão axial negativos e força normal; EMG alterada não contraindica; estenose foraminal cervical → desaconselhar contato (ROCKMAT cap. 20).",
        ],
        figs: ["SPRSH Fig. 3.8"],
      },
      {
        t: "Decisão terapêutica e cirurgia no arremessador",
        itens: [
          "Fase inicial (dor sem lesão estrutural): fisioterapia é o tratamento mais importante — corrigir escápula, tensão posterior, frouxidão anterior e desequilíbrio de força (SPRSH cap. 2).",
          "Alongamento posteroinferior: tenistas que alongaram diariamente tiveram 38% menos problemas; 90% dos arremessadores com GIRD sintomático >25° responderam ao programa em poucas semanas, com meta de GIRD <20° ou <10% da rotação total do lado não dominante (ROCKMAT cap. 20).",
          "Cirurgia só após falha da reabilitação bem feita, ou suspeita precoce de lesão mecânica importante, ou questão de calendário (ROCKMAT cap. 20).",
          "Manguito no arremessador: desbridamento de lesão parcial com retorno de 16–85%; reparo em profissionais com prognóstico ruim, embora série de Conway tenha 89% de retorno; uma série com fixação por âncora teve resultado pior que com sutura PDS (SPRSH cap. 2; ROCKMAT cap. 15H).",
          "SLAP no arremessador: ver tema próprio — retorno ao desempenho prévio baixo após reparo (ROCKMAT caps. 15G e 20).",
          "No exame sob anestesia e artroscopia do arremessador, lesão parcial do manguito acompanha o SLAP em ~27–31% (ROCKMAT cap. 15H).",
        ],
      },
      {
        t: "Prevenção e critérios de retorno",
        itens: [
          "Rastreamento da cadeia cinética: rotação torácica, extensão torácica, RI/RE do ombro, rotações do quadril, resistência e potência do tronco, potência e estabilidade unipodal (SPRSH cap. 13).",
          "Monitorar GIRD e rotação total ao longo da temporada; alongamento posterior e fortalecimento escapular como rotina (ROCKMAT cap. 20; SPRSH cap. 13).",
          "Corrigir a mecânica (cotovelo alto na armação, sem hiperangulação) (ROCKMAT cap. 20).",
          "Critérios de retorno (McCarty): dor mínima ou ausente, impressão subjetiva do paciente, ADM e força quase normais, função normal e gesto esportivo normal (SPRSH cap. 13; ROCKMAT cap. 15).",
          "Faltam critérios validados de retorno; usar medidas objetivas — dinamometria manual guia a reabilitação (SPRSH cap. 13).",
          "Reabilitação por estágios com critérios de entrada e saída, não apenas por tempo (SPRSH cap. 13).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Origem do impacto interno",
        texto:
          "Jobe atribui o impacto interno patológico à microinstabilidade anterior e indicava reconstrução capsulolabral anterior; Burkhart e Morgan atribuem à contratura posteroinferior (GIRD) com peel-back e tratam com alongamento posterior; o Rockwood cap. 20 conclui que há componentes ósseo (retroversão), capsular anterior e posterior. Funk et al. (Mihata) enfatizam a frouxidão anterior.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Reabilitação resolve a maioria",
        texto:
          "Rockwood e Funk et al. concordam que, no arremessador, a fase inicial é funcional e responde à reabilitação da cadeia cinética, escápula e GIRD, e que a cirurgia tem retorno ao nível prévio limitado.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Limite de GIRD aceitável",
        texto:
          "O Rockwood cita risco com perda de rotação total >20°, GIRD sintomático >25° e meta de <20° ou <10% da rotação total; Wilk já associa déficit de rotação total >5° a mais lesões. Funk et al. apenas afirmam que GIRD crescente se associa a mais risco, sem número.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Perguntar fase do arremesso em que dói, posição/esporte, volume, mudança de técnica e queda de velocidade/controle.",
      "Examinar toda a cadeia: quadril (rotações), tronco, coluna torácica, escápula (discinesia com peso, assistência e retração escapular), coracoide e peitoral menor.",
      "Medir RI e RE a 90° com escápula fixa nos dois lados; calcular GIRD e rotação total.",
      "Testar manguito, impacto interno (recolocação), SLAP e instabilidade; jovem com dor no úmero proximal → RX comparativo da fise.",
      "Fase inicial sem lesão estrutural: parar ou reduzir o arremesso, alongamento posteroinferior, reabilitação escapular e de cadeia cinética; revisar a técnica com o treinador.",
      "Imagem (artro-RM) se não melhora em 6–12 semanas de reabilitação bem feita ou sinais de lesão mecânica.",
      "Cirurgia apenas para lesão estrutural refratária, discutindo retorno incerto ao nível prévio.",
      "Liberar o retorno por critérios (dor, ADM, força com dinamometria, gesto) e por programa de arremesso por intervalos.",
    ],
    orientacoes: {
      conservador: [
        "Repouso relativo do arremesso (repouso ativo: manter pernas e tronco treinando).",
        "Alongamento posteroinferior diário (sleeper, adução horizontal) se houver GIRD.",
        "Fortalecimento de serrátil anterior, trapézio inferior e manguito; alongar peitoral menor.",
        "Retorno com programa de arremesso por intervalos, aumentando distância, volume e intensidade de forma gradual.",
        "Jovem com epifisiólise: sem arremessar até a fise normalizar e a dor sumir (em geral cerca de 3 meses).",
      ],
      posop: [
        "Seguir o protocolo do procedimento (Bankart, SLAP, manguito) e incluir desde cedo trabalho de escápula e de membros inferiores/tronco.",
        "Fase III: força avançada e pliometria; fase IV: programa de arremesso por intervalos.",
        "Após reparo SLAP: arremesso em superfície plana aos 4 meses, velocidade plena aos 6 e montinho com esforço máximo aos 7 meses.",
      ],
      fisioterapia: [
        "Reabilitação por estágios com critérios objetivos de passagem.",
        "Cadeia fechada antes da aberta para a escápula; controle neuromuscular e propriocepção.",
        "Dinamometria manual para RE/RI e relação entre elas; monitorar GIRD e rotação total.",
        "Treino de tronco, quadril e equilíbrio unipodal integrado ao gesto do esporte.",
      ],
      pode: [
        "Treino de membros inferiores, tronco e condicionamento aeróbico durante a pausa do arremesso.",
        "Arremessos curtos e leves na fase inicial do programa por intervalos, sem dor.",
      ],
      naoPode: [
        "Arremessar com dor ou além do volume planejado.",
        "Jovem: arremessar com dor no úmero proximal ou somar times/temporadas sem descanso.",
        "Voltar ao jogo de contato sem cumprir os critérios objetivos.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 20 (The Shoulder in Athletes)" },
      { f: "ROCKMAT", ref: "caps. 12, 15G e 15H" },
      { f: "SPRSH", ref: "cap. 2 (Overhead Athletes)" },
      { f: "SPRSH", ref: "cap. 3 (Contact Athletes)" },
      { f: "SPRSH", ref: "cap. 4 (Scapular Dyskinesis)" },
      { f: "SPRSH", ref: "cap. 13 (Sport-Specific Rehabilitation)" },
      { f: "EXAMSH", ref: "caps. 5 e 9" },
    ],
  },

  // ───────────────────────── RUPTURA DO PEITORAL MAIOR ─────────────────────────
  {
    id: "oc-ruptura-peitoral",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Esporte",
    titulo: "Ruptura do peitoral maior",
    resumo:
      "Lesão típica de homem jovem e musculoso, sobretudo na fase excêntrica do supino, com o braço estendido; frequentemente associada a anabolizantes. O diagnóstico é clínico (equimose, perda da prega axilar anterior, mamilo caído) e a RM com sequências dedicadas define local e retração. No ativo, o reparo cirúrgico precoce (idealmente nas primeiras semanas) dá os melhores resultados de força e estética; reparo tardio ou reconstrução com enxerto ainda vale a pena no paciente com déficit.",
    tags: ["peitoral maior", "supino", "avulsão tendínea", "anabolizante", "classificação de Tietjen", "ElMaraghy", "reparo", "enxerto", "reconstrução", "prega axilar"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Considerada rara (primeira descrição em 1822), mas com incidência crescente — mais de 260 casos publicados desde 2000 — ligada a musculação e esportes de força (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Quase exclusivamente em homens de 20 a 40 anos; das 365 rupturas revisadas até 2010, apenas 11 em mulheres (73–97 anos, quase todas institucionalizadas) (SPRSH cap. 12).",
          "Supino é o mecanismo mais comum (~30% dos casos; levantamento de peso em geral, 41%); também rúgbi, luta, jiu-jítsu, boxe, ginástica, snowboard, esqui e queda tentando se apoiar (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Fatores: anabolizantes (alteram o colágeno e aumentam a força muscular desproporcionalmente ao tendão); menor relação tendão/músculo no homem (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Idosos frágeis: subgrupo raro, em transferências manuais (SPRSH cap. 12).",
        ],
      },
      {
        t: "Anatomia aplicada e mecanismo",
        itens: [
          "Duas cabeças: clavicular (da clavícula) e esternocostal (esterno, costelas e aponeurose do oblíquo externo), esta maior e segmentada (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Tendão bilaminar inserido na borda lateral do sulco intertubercular; parte da cabeça esternocostal espirala, de modo que as fibras mais inferiores inserem mais proximalmente — formando o contorno arredondado da prega axilar anterior; as lâminas anterior e posterior medem em média 5,4 cm de comprimento (ROCKMAT cap. 20).",
          "Função: adução e RI potentes, com contribuição na flexão; dispensável no dia a dia, essencial para potência máxima no esporte (SPRSH cap. 12).",
          "Mecanismo do supino (Wolfe): barra no ponto mais baixo, ombro em ~30° de extensão, contração excêntrica — as fibras inferiores da cabeça esternal são as mais alongadas e rompem primeiro, seguindo em sequência previsível (ROCKMAT cap. 20; SPRSH cap. 12).",
        ],
        figs: ["SPRSH Fig. 12.1", "SPRSH Fig. 12.2"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Sistema", "Categorias"],
          linhas: [
            ["Tietjen (tradicional)", "Tipo 1 — contusão/entorse; tipo 2 — ruptura parcial; tipo 3 — ruptura completa, subdividida pelo local: ventre muscular, junção musculotendínea ou avulsão da inserção umeral"],
            ["ElMaraghy e Devereaux (abrangente)", "Inclui cronicidade, local, espessura e largura da lesão — fatores que mudam a decisão e o prognóstico"],
          ],
        },
        itens: [
          "Rupturas parciais são mais comuns que as completas e ocorrem sobretudo na junção musculotendínea; as completas, principalmente na interface tendão-osso (ROCKMAT cap. 20).",
          "Na prática, o que define a conduta: idade e demanda, cronicidade e local da lesão ao longo da unidade musculotendínea (SPRSH cap. 12).",
        ],
      },
      {
        t: "Diagnóstico",
        itens: [
          "História: estalo/'pop' e dor súbita em queimação no tórax/braço durante o esforço; o paciente costuma lembrar o momento exato (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Agudo: edema e equimose no braço e na parede torácica; ventre retraído medialmente, assimetria; defeito palpável que o edema pode mascarar (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Sinais característicos (agudo e crônico): mamilo caído, ventre muscular retraído medialmente e perda da prega axilar anterior — acentuam-se com abdução passiva ou adução resistida; comparar com o lado oposto (SPRSH cap. 12).",
          "Fraqueza de adução e RI; no crônico, a fraqueza predomina e o defeito palpável confirma (ROCKMAT cap. 20).",
          "Armadilha: lâmina fascial íntegra sobre ruptura na junção musculotendínea pode simular tendão contínuo — ausência de defeito palpável não afasta lesão (Zeman, ROCKMAT cap. 20).",
          "RX geralmente normal; perda da sombra do peitoral é sinal inconsistente (ROCKMAT cap. 20).",
          "US útil como complemento; RM é o exame de escolha: confirma, separa parcial de completa e aguda de crônica (hemorragia/edema × fibrose), mede retração e mostra porção íntegra (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Pedir RM com sequências dedicadas do tórax/braço, do espaço quadrangular à tuberosidade deltoide, em conjunto com radiologista musculoesquelético — a RM padrão do ombro não pega a inserção (SPRSH cap. 12; ROCKMAT cap. 20).",
        ],
        figs: ["SPRSH Fig. 12.3", "SPRSH Fig. 12.4", "ROCKMAT Fig. 20-53", "ROCKMAT Fig. 20-54", "ROCKMAT Fig. 20-55"],
      },
      {
        t: "Decisão terapêutica",
        itens: [
          "Cirurgia é o tratamento de escolha no indivíduo ativo: melhor chance de recuperar movimento, força e estética (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Conservador: idoso frágil/sedentário, comorbidades que impedem cirurgia, rupturas parciais selecionadas e lesões do ventre muscular (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Junção musculotendínea: muitos tratam sem cirurgia pela dificuldade de fixar no ventre, mas há reparo direto bem-sucedido ao coto tendíneo (ROCKMAT cap. 20).",
          "Momento: operar de forma aguda — retração já pode aparecer com 3 semanas; encaminhar cedo a cirurgião com experiência (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Crônico não contraindica: bons resultados mesmo anos depois, sobretudo com déficit funcional; pode exigir liberações fasciais mediais e enxerto (SPRSH cap. 12; ROCKMAT cap. 20).",
        ],
      },
      {
        t: "Técnica cirúrgica",
        itens: [
          "Incisão em prega cutânea sobre o sulco deltopeitoral/axila (cicatriz estética); identificar o coto, limpar e reinserir na borda lateral do sulco intertubercular (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Fixação: âncoras, botões corticais ou sutura transóssea — nenhuma superior em estudos biomecânicos (Sherman); os autores do SPRSH preferem âncoras (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Lesão com parte do tendão ainda inserida: reparo término-terminal reforçado com pontos no osso (Orava) (ROCKMAT cap. 20).",
          "Definir no intraoperatório a amplitude segura, que guiará a reabilitação (SPRSH cap. 12).",
          "Crônico sem reparo direto possível: liberações mediais e reconstrução com aloenxerto (Aquiles, fascia lata) ou autoenxerto (flexores do joelho, fascia lata, osso-tendão patelar-osso) (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Ruptura intramuscular (ventre) dá tecido ruim para sutura — expectativa de resultado imperfeito (ROCKMAT cap. 20).",
        ],
        figs: ["SPRSH Fig. 12.5"],
      },
      {
        t: "Resultados e prognóstico",
        itens: [
          "Meta-análise de 112 casos (Bak): 88% de resultados bons/excelentes com cirurgia vs 27% sem; resultado excelente mais frequente se operado nas primeiras 8 semanas (ROCKMAT cap. 20).",
          "Hanna: operados recuperaram 99% do torque e 97% do trabalho do lado sadio; não operados, 56% da força; só um não operado voltou à função plena (ROCKMAT cap. 20).",
          "Schepsis: satisfação de 96% (agudo operado), 93% (crônico operado) e 51% (conservador); força de adução 102%, 94% e 71% do lado sadio — sem diferença significativa entre agudo e crônico operados (ROCKMAT cap. 20).",
          "Reparo tardio (até 5,5 anos) ainda melhora a força, embora sem normalizar (Kretzler e Richardson) (ROCKMAT cap. 20).",
          "Não operados: fraqueza residual de adução e RI frequente; parciais podem ficar sem defeito estético, completas deixam deformidade permanente (SPRSH cap. 12; ROCKMAT cap. 20).",
          "Retorno ao esporte e atividade irrestrita em geral de 3 a 6 meses após o reparo (SPRSH cap. 12).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Reparo precoce no ativo",
        texto:
          "Funk et al. e Rockwood concordam que o reparo cirúrgico, de preferência nas primeiras semanas, é superior ao conservador no paciente ativo, que a RM deve ter sequências dedicadas e que o crônico ainda pode ser reparado/reconstruído com benefício.",
        fontes: ["SPRSH", "ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Prazo que define reparo 'precoce'",
        texto:
          "Funk et al. recomendam operar nas primeiras semanas (retração desde 3 semanas); Bak (citado no Rockwood) usa 8 semanas como limite para resultado excelente; Schepsis não achou diferença significativa entre agudo e crônico operados. A definição de lesão crônica varia na literatura.",
        fontes: ["SPRSH", "ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Lesão na junção musculotendínea",
        texto:
          "O Rockwood registra que muitos cirurgiões tratam sem cirurgia a lesão da junção musculotendínea pela fixação difícil, mas cita reparo direto bem-sucedido; Funk et al. indicam conservador em parciais e lesões de ventre e cirurgia nas completas do ativo, sem detalhar a junção.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
    ],
    manejo: [
      "Suspeitar em homem jovem com dor súbita no supino ou em queda/luta; perguntar por anabolizantes.",
      "Examinar com o tórax exposto, comparando lados: equimose, prega axilar anterior, mamilo, ventre retraído; acentuar com abdução passiva e adução resistida.",
      "Testar força de adução e RI; não confiar na ausência de defeito palpável.",
      "Pedir RM com protocolo dedicado ao peitoral (combinar com o radiologista); US se a RM demorar.",
      "Ativo com ruptura completa ou parcial relevante da inserção → encaminhar para reparo nas primeiras semanas.",
      "Idoso/baixa demanda, ruptura do ventre ou parcial sem déficit → tipoia, gelo, analgesia e reabilitação.",
      "Crônico com déficit funcional → reparo tardio ou reconstrução com enxerto; avisar que a força melhora, mas pode não normalizar.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia para conforto, gelo e analgesia nos primeiros dias.",
        "Exercícios passivos assim que tolerado, depois ativo-assistido e ativo ao longo de ~6 semanas.",
        "Exercícios resistidos a partir de 2–3 meses; atividade irrestrita entre 8 e 12 semanas, conforme a fonte.",
        "Avisar que pode ficar deformidade visível e alguma fraqueza de adução/RI na ruptura completa.",
      ],
      posop: [
        "Tipoia inicial; mão, punho e cotovelo ativos desde o primeiro dia.",
        "Mobilização precoce do ombro em cadeia fechada dentro da amplitude segura definida na cirurgia; evitar RE e abdução no início.",
        "Retirada progressiva da tipoia entre 3 e 6 semanas, passando para movimento ativo.",
        "Fortalecimento progressivo; retorno ao esporte e atividade irrestrita em geral entre 3 e 6 meses.",
      ],
      fisioterapia: [
        "Programa individualizado conforme o tipo de lesão, a qualidade do reparo e o paciente.",
        "Ganho de RE e abdução gradual, sem alongamento forçado nas primeiras semanas.",
        "Fortalecimento de adutores e rotadores internos só após a fase de proteção; reintroduzir supino com carga baixa e amplitude limitada.",
      ],
      pode: [
        "Uso do braço para tarefas leves à frente do corpo após a fase inicial.",
        "Treino de membros inferiores e aeróbico durante a reabilitação.",
      ],
      naoPode: [
        "Supino, crucifixo, paralelas e flexões com carga antes da liberação.",
        "Abdução e RE forçadas nas primeiras semanas após o reparo.",
        "Uso de anabolizantes (fator de risco para nova ruptura).",
      ],
    },
    fontes: [
      { f: "SPRSH", ref: "cap. 12 (Pectoralis Major Ruptures)" },
      { f: "ROCKMAT", ref: "cap. 20 (The Shoulder in Athletes — Rupture of the Pectoralis Major Tendon)" },
    ],
  },
];
