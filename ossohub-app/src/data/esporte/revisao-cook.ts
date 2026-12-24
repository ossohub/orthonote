import type { Nota, Topico } from "./types";

// Revisão com Cook & Hegedus — Orthopedic Physical Examination Tests: An
// Evidence-Based Approach (2ª ed., 2013). Foco: acurácia dos testes clínicos
// (sensibilidade, especificidade, razões de verossimilhança) e escore de
// utilidade do próprio livro. Texto resumido com palavras próprias.

export const NOTAS_COOK: Record<string, Nota[]> = {
  "l-lca": [
    { fonte: "COOK", tipo: "concorda", texto: "Lachman como o teste mais sensível e pivot shift como o mais específico batem com o livro. O Lachman é o teste da região com evidência mais forte (escore de utilidade 1) e melhora a probabilidade de lesão de moderada para grande." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Entre os estudos citados, o Lachman tem sensibilidade de 63–96% e especificidade de 60–100%, com LR+ de 2,2 a 11,3. O pivot shift tem sensibilidade muito variável (6–93%) e especificidade de 89–100%; quando positivo, ajuda a confirmar lesão (LR+ de 10,3 em um estudo). Use o Lachman para triagem e o pivot para confirmar." },
  ],
  "l-lcm": [
    { fonte: "COOK", tipo: "concorda", texto: "O livro confirma a leitura do site: estresse em valgo positivo a 30° aponta para o LCM; positivo só a 0° sugere LCA, LPC ou cápsula. A regra de localização é a mesma." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Os estudos citados dão sensibilidade de 78–94% para o estresse em valgo, e o livro acha que um teste negativo pode ajudar a descartar lesão do LCM. A qualidade metodológica é baixa a moderada (QUADAS de 6 a 11 em 14), então isso ainda é fraco." },
  ],
  "l-menisco": [
    { fonte: "COOK", tipo: "acrescenta", texto: "McMurray: sensibilidade de 37–67% e especificidade de 69–94%, conforme o estudo; escore de utilidade 2 (evidência moderada). Positivo ajuda a confirmar lesão meniscal; negativo não descarta." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Thessaly a 20°: os primeiros estudos (desenho caso-controle) deram LR+ de 23 a 30, mas um estudo com desenho mais forte mostrou acurácia bem menor, e o próprio livro questiona os números iniciais. O livro desconfia dos números iniciais; o teste é promissor, mas menos preciso do que costuma parecer." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Apley: nos estudos combinados (sensibilidade de 13–16%, LR+ de 0,8 a 1,3) o teste pouco ajuda. O livro vê algum valor só como teste de confirmação quando positivo, com um estudo mostrando sensibilidade de 41%." },
  ],
  "l-pfp": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Teste de apreensão patelar (Fairbank): sensibilidade baixa (7–37%) e especificidade de 70–92%, com escore de utilidade 2. O livro o indica como teste de instabilidade patelofemoral, não como teste de dor patelofemoral comum; um positivo ajuda a confirmar (LR+ até 2,3)." },
  ],
  "l-aquiles": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Teste de Thompson: sensibilidade de apenas 40% em um estudo, e o próprio livro diz que o histórico do paciente é indispensável. Um Thompson negativo não exclui ruptura; positivo com história compatível sustenta o diagnóstico." },
  ],
  "l-entorse-tornozelo": [
    { fonte: "COOK", tipo: "concorda", texto: "As regras de Ottawa são usadas para decidir o raio X com sensibilidade alta (cerca de 98% na metanálise citada), o que concorda com o uso do site para pedir imagem quando há critério positivo." },
    { fonte: "COOK", tipo: "acrescenta", texto: "A especificidade das regras de Ottawa é baixa (cerca de 32%; LR- de 0,07), então servem para descartar fratura, não para confirmar. O diapasão aplicado sobre o maléolo aumentou a especificidade em um estudo (de 62% para 95%), com qualidade metodológica baixa." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Teste de inclinação talar: sensibilidade de 67% e especificidade de 75% (LR+ 2,7; LR- 0,44; escore 2). O livro espera que ele esteja positivo após entorse, então serve como apoio ao exame, não como diagnóstico isolado." },
  ],
  "l-manguito": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Painel de impacto (Hawkins, Neer e arco doloroso): mesmo com bons números em alguns estudos, o livro diz que esses testes são fracos isolados e que o diagnóstico de impacto não orienta prognóstico nem tratamento. O livro chama de 'cluster' a combinação de testes e mostra que combinar costuma ser mais útil do que um teste isolado (ver tópico de testes do ombro)." },
  ],
  "l-ombro-instab": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Teste de apreensão óssea (abdução e rotação externa de cerca de 45° com cotovelo a 90°): escore 2, com habilidade diagnóstica moderada para suspeitar de lesão de Bankart ou Hill-Sachs. Não substitui a imagem, mas orienta a RM ou a artro-RM." },
  ],
  "l-epicondilite": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Os testes de Cozen, do teste resistido do 3º dedo e o teste passivo do cotovelo não têm nenhum estudo de acurácia citado no livro (escore '?'). O diagnóstico é clínico, sem número que sustente um teste isolado." },
  ],
  "r-capsulite": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Cluster de 'redução global de movimento': sensibilidade de 100% e especificidade de 95% em um estudo de qualidade baixa (QUADAS 5 de 14). O livro acha que faz sentido clínico, sobretudo nos estágios 2 e 3, mas a evidência é fraca (escore 3)." },
  ],
  "r-lombar": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Teste de centralização (movimentos repetidos de extensão até a dor recuar para a linha média): escore 1 no livro. Sensibilidade de 40% e especificidade de 94% (LR+ 6,7) em um estudo, e de 92% e 64% (LR- 0,12) em outro; o livro associa o achado à dor de origem discal." },
  ],
  "a-lombar": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Elevação da perna estendida: sensibilidade alta em vários estudos (52–98%), mas especificidade baixa a moderada (10–89%). Positivo com sinais compatíveis ajuda; negativo não descarta hérnia. A técnica varia entre estudos (tradicionalmente com o pé em dorsiflexão)." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Elevação da perna contralateral: sensibilidade baixa (23–43%) e especificidade alta (88–100%). Serve para confirmar radiculopatia quando positivo; o livro não recomenda usá-lo como triagem." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Slump: sensibilidade de 83–84% e especificidade de 55–83%, com LR+ de 1,8 a 4,9 e LR- de 0,19 a 0,32 (escore 2). Positivo com sinais de tensão neural é útil; negativo não exclui." },
  ],
  "r-tunel-carpo": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Teste de Phalen (flexão de punho por 60 s): sensibilidade muito variável entre estudos (10–87%). Em um estudo (Seror), sensibilidade de 62% e especificidade de 90%. Muitos estudos usaram eletroneuromiografia como referência, então o positivo clínico não substitui o exame de condução." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Parestesia noturna: em um estudo, sensibilidade de 96% e especificidade de 100% (LR- 0,04). Regra de Wainner (5 critérios): 2 ou mais positivos dão sensibilidade de 98% e especificidade de 14%; 3 ou mais, 98% e 54%; 4 ou mais, 77% e 83%." },
    { fonte: "COOK", tipo: "acrescenta", texto: "Compressão do carpo por 30 s: em um estudo, sensibilidade de 89% e especificidade de 96% (LR+ 22). Teste de flick: sensibilidade de 93% e especificidade de 96% em um estudo pequeno e de qualidade baixa (QUADAS 6), então é apoio, não confirmação." },
  ],
  "a-quadril": [
    { fonte: "COOK", tipo: "concorda", texto: "O livro confirma a leitura do site para o FABER: dor anterior ou lateral na cápsula sugere quadril, e dor posterior sugere disfunção sacroilíaca. A sensibilidade relatada varia de 41% a 99% e a especificidade é pouco estudada." },
  ],
  "l-pubalgia": [
    { fonte: "COOK", tipo: "acrescenta", texto: "FADDIR (flexão, adução e rotação interna): sensibilidade de 88–100% em vários estudos, mas a especificidade não foi estabelecida, porque quase todos incluíram pacientes com impacto ou lesão labral já conhecidos. Serve para pensar em causa de quadril, não para diagnosticar pubalgia." },
  ],
  "l-iliotibial": [
    { fonte: "COOK", tipo: "acrescenta", texto: "Teste de Ober: é muito usado, mas o livro não encontrou estudo de acurácia, só de confiabilidade (goniômetro, ICC de cerca de 0,90–0,94). Fixar a pelve com nível e comparar os dois lados melhora a reprodutibilidade." },
  ],
  "l-lombar-atleta": [
    { fonte: "COOK", tipo: "diverge", texto: "O livro descreve o Stork standing test no bloco de instabilidade radiográfica da coluna lombar, não como teste de espondilólise. Confirme a indicação antes de apresentá-lo como diagnóstico da lesão; a extensão unipodal segue como exame de apoio." },
  ],
};

export const NOVOS_COOK: Topico[] = [
  {
    id: "l-testes-ombro",
    titulo: "Testes clínicos do ombro: acurácia e como combinar",
    area: "lesoes",
    grupo: "Exame físico",
    tags: ["testes", "acurácia", "impacto", "cluster", "capsulite", "instabilidade"],
    resumo: "A maioria dos testes isolados do ombro tem evidência moderada ou fraca. Os resultados mais úteis vêm de combinações de testes (clusters).",
    secoes: [
      { t: "Como ler o escore de utilidade", itens: ["1 = evidência forte; 2 = evidência moderada; 3 = evidência mínima ou nenhuma; '?' = pouco pesquisado.", "É a opinião clínica dos autores, combinada com a qualidade dos estudos (QUADAS, de 0 a 14).", "Estudos com QUADAS de 10 ou mais são considerados de boa qualidade."] },
      { t: "Impacto e manguito", itens: ["Hawkins, Neer ou arco doloroso positivo: sozinhos são fracos para confirmar impacto.", "Painel de três ou mais testes de impacto positivos: melhora a acurácia nos estudos, mas ainda não define o tratamento.", "Ou seja, o cluster melhora a especificidade, mas os números vêm de poucos estudos."] },
      { t: "Capsulite adesiva", itens: ["Redução global de movimento: sensibilidade de 100% e especificidade de 95%, em estudo de qualidade baixa (QUADAS 5).", "Faz sentido clínico, mas a evidência é fraca; use como pista, não como confirmação."] },
      { t: "Instabilidade", itens: ["Teste de apreensão óssea (Bushnell): ajuda a suspeitar de lesão de Bankart ou Hill-Sachs (escore 2).", "Para a lesão de labrum e as rupturas, o livro também depende de combinações de testes."] },
      { t: "Manguito: sinais de queda (lag) e lift-off", itens: ["Lag de rotação externa (supra/infraespinal): cotovelo a 90°, braço a ~20° no plano da escápula, levar à rotação externa quase máxima (menos ~5°) e soltar o punho segurando o cotovelo. Se o braço volta para dentro, é positivo; anotar quantos graus caiu.", "Lag de rotação interna (subescapular): dorso da mão afastado da lombar, em rotação interna quase máxima; soltar o punho. Se a mão volta para as costas, é positivo.", "Lift-off de Gerber: tirar o dorso da mão da lombar. Não conseguir, ou compensar estendendo o cotovelo ou o ombro, sugere lesão do subescapular.", "Queda do braço (drop arm): não controla a descida a partir de ~90° de abdução. Positivo pesa a favor de ruptura; negativo não descarta (sensibilidade baixa).", "Os sinais de lag foram os mais específicos para ruptura no estudo original (Hertel 1996) e são mais úteis que os testes de dor."] },
      { t: "Lábio superior (SLAP) e cabeça longa do bíceps", itens: ["Há muitos testes (O'Brien, crank, deslizamento anterior, biceps load I e II, supinação resistida com rotação externa, provocação de dor de Mimori, Speed, Yergason): tantos testes indicam que nenhum é bom o bastante sozinho.", "O'Brien: dor na frente do ombro que melhora com a palma para cima sugere lábio; dor em cima da acromioclavicular sugere a articulação AC. Em estudo independente teve sensibilidade ~54% e especificidade ~31%: positivo pouco ajuda.", "Speed: sensibilidade alta (~90%) e especificidade muito baixa (~14%) no estudo citado; negativo ajuda mais que positivo.", "Na suspeita de SLAP em atleta de arremesso, somar história (dor ou estalo no gesto, braço 'morto'), 2–3 testes e artro-RM. A artroscopia é o padrão de referência."] },
      { t: "Instabilidade: frouxidão e translação", itens: ["Gaveta anterior/posterior e carga e deslocamento (load and shift): comparar com o outro lado; a translação pode ser graduada de 0 a 3.", "Sinal do sulco: tração para baixo com o braço solto ao lado do corpo; um degrau entre acrômio e cabeça umeral indica frouxidão inferior (pensar em instabilidade multidirecional).", "Apreensão e recolocação: o alívio da apreensão ao empurrar a cabeça umeral para trás é o achado útil; dor isolada pesa menos que a sensação de que o ombro vai sair."] },
      { t: "Como usar na prática", itens: ["Sensibilidade alta com resultado negativo ajuda a descartar; especificidade alta com resultado positivo ajuda a confirmar.", "Um teste isolado raramente resolve o caso: combine ao menos dois ou três testes e a história do paciente.", "A prevalência muda o valor do teste: num serviço de esporte, o achado tem mais peso do que na atenção primária."] },
    ],
    tabela: {
      cab: ["Teste ou painel (estudo)", "Sensibilidade", "Especificidade", "LR+", "LR-"],
      linhas: [
        ["Hawkins, Neer ou arco doloroso (1 estudo)", "84%", "76%", "3,5", "0,21"],
        ["3 ou mais testes de impacto positivos (1 estudo)", "75%", "74%", "2,9", "0,34"],
        ["Redução global de movimento, capsulite (QUADAS 5)", "100%", "95%", "NA", "NA"],
        ["Lag de rotação externa, ruptura supra/infraespinal (Hertel 1996, via SRIP)", "70%", "100%", "NA", "NA"],
        ["Lag de rotação interna, ruptura do subescapular (Hertel 1996, via SRIP)", "97%", "96%", "NA", "NA"],
        ["Lift-off, lesão do subescapular (via SRIP)", "62%", "100%", "NA", "NA"],
        ["Speed, bíceps (Bennett 1998, via SRIP)", "90%", "14%", "NA", "NA"],
        ["O'Brien, lesão labral (McFarland 2002, via SRIP)", "54%", "31%", "NA", "NA"],
      ],
    },
    ver: ["l-manguito", "r-ombro-dor", "r-capsulite", "l-ombro-instab", "l-acromioclavicular", "l-biceps-triceps"],
    fontes: ["COOK", "SRIP"],
  },
  {
    id: "l-testes-joelho",
    titulo: "Testes clínicos do joelho: acurácia",
    area: "lesoes",
    grupo: "Exame físico",
    tags: ["lachman", "pivot shift", "mcmurray", "thessaly", "apley", "valgo", "patelofemoral"],
    resumo: "Lachman e pivot shift têm a melhor base para o LCA; os testes de menisco são fracos isolados e o Thessaly tem números muito instáveis.",
    secoes: [
      { t: "LCA", itens: ["Lachman: escore 1 (evidência forte); sensibilidade de 63–96%, especificidade de 60–100%.", "Pivot shift: escore 2; alta especificidade e sensibilidade baixa e muito variável. Positivo ajuda a confirmar lesão.", "A combinação dos dois, com a história, cobre melhor o diagnóstico do que um teste sozinho."] },
      { t: "Menisco", itens: ["McMurray: escore 2; sensibilidade de 37–67%, especificidade de 69–94%. Positivo é mais útil que negativo.", "Thessaly a 20°: os números iniciais (caso-controle, LR+ de 23 a 30) não se repetiram com a mesma força. Um estudo de desenho mais forte mostrou LR+ de 1,3.", "Apley: nos estudos combinados, quase não muda a probabilidade (LR+ de 0,8 a 1,3)."] },
      { t: "Estresse em valgo (LCM)", itens: ["Positivo a 30° aponta para o LCM; positivo só a 0° sugere LCA, LPC ou cápsula.", "Sensibilidade de 78–94% nos estudos; negativo pode ajudar a descartar, mas a evidência é fraca."] },
      { t: "Patelofemoral", itens: ["Apreensão patelar: sensibilidade de 7–37%, especificidade de 70–92%. É teste de instabilidade, com positivo que ajuda a confirmar."] },
      { t: "Como usar na prática", itens: ["Para o LCA, Lachman primeiro e pivot shift para confirmar.", "Para o menisco, nenhum teste isolado exclui lesão; use a história mecânica, a RM e o exame completo.", "Os números dos estudos caso-controle devem ser lidos com cautela."] },
    ],
    tabela: {
      cab: ["Teste (estudo)", "Sensibilidade", "Especificidade", "LR+", "LR-"],
      linhas: [
        ["Lachman (Bomberg e McGinty)", "86%", "60%", "2,15", "0,23"],
        ["Lachman (Boerée e Ackroyd)", "63%", "90%", "6,3", "0,41"],
        ["Pivot shift (Boerée e Ackroyd)", "31%", "97%", "10,3", "0,71"],
        ["McMurray medial (Karachalios)", "48%", "94%", "8,0", "0,55"],
        ["McMurray medial (Akseki)", "67%", "69%", "2,2", "0,48"],
        ["Thessaly 20°, medial (Karachalios, caso-controle)", "89%", "97%", "29,7", "0,11"],
        ["Thessaly 20°, medial (Mirzatoloo)", "79%", "40%", "1,3", "0,51"],
        ["Apley, medial (Karachalios)", "41%", "93%", "5,9", "0,63"],
        ["Apley, combinado (Kurosaka)", "13%", "90%", "1,3", "0,97"],
        ["Apreensão patelar (Nijs)", "32%", "86%", "2,3", "0,79"],
      ],
    },
    ver: ["l-lca", "l-menisco", "l-lcm", "l-pfp"],
    fontes: ["COOK"],
  },
  {
    id: "l-testes-lombar",
    titulo: "Testes da coluna lombar: radiculopatia e dor discogênica",
    area: "lesoes",
    grupo: "Exame físico",
    tags: ["lasègue", "elevação da perna", "slump", "centralização", "hérnia", "radiculopatia"],
    resumo: "Os testes de tensão neural são sensíveis mas pouco específicos; o teste contralateral é específico, mas pouco sensível.",
    secoes: [
      { t: "Tensão neural", itens: ["Elevação da perna estendida: sensibilidade de 52–98%, especificidade de 10–89%. Negativo não exclui hérnia.", "Slump: sensibilidade de 83–84%, especificidade de 55–83%; LR- de 0,19 a 0,32.", "Os estudos variam na técnica (posição do pé, referência do positivo); compare com cuidado."] },
      { t: "Confirmação", itens: ["Elevação da perna contralateral: sensibilidade de 23–43% e especificidade de 88–100%. Positivo confirma radiculopatia; não serve como triagem.", "Em um estudo, LR+ de 14,3 (sensibilidade 43%, especificidade 97%)."] },
      { t: "Dor discogênica", itens: ["Centralização (movimentos repetidos de extensão): escore 1 no livro.", "Associada a dor de origem discal; sensibilidade e especificidade variam entre estudos (40–92% e 64–94%).", "Use para decidir a preferência direcional, não para diagnosticar hérnia."] },
      { t: "Como usar na prática", itens: ["Combine testes de tensão com a história e o exame neurológico.", "Um teste positivo com sinais neurológicos concordantes pesa mais do que um teste isolado."] },
    ],
    tabela: {
      cab: ["Teste (estudo)", "Sensibilidade", "Especificidade", "LR+", "LR-"],
      linhas: [
        ["Elevação da perna estendida (Vroomen)", "97%", "57%", "2,2", "0,05"],
        ["Elevação da perna estendida (Majlesi)", "52%", "89%", "4,7", "0,53"],
        ["Elevação da perna contralateral (Kerr)", "43%", "97%", "14,3", "0,59"],
        ["Slump (Majlesi)", "84%", "83%", "4,9", "0,19"],
        ["Centralização (Laslett)", "40%", "94%", "6,7", "0,63"],
        ["Centralização (Donelson)", "92%", "64%", "2,6", "0,12"],
      ],
    },
    ver: ["r-lombar", "a-lombar", "l-lombar-atleta"],
    fontes: ["COOK"],
  },
  {
    id: "a-acuracia-testes",
    titulo: "Acurácia dos testes: sensibilidade, especificidade e razão de verossimilhança",
    area: "anatomia",
    grupo: "Exame físico",
    tags: ["sensibilidade", "especificidade", "razão de verossimilhança", "bayes", "valor preditivo", "qualidade do estudo"],
    resumo: "Como ler os números que o livro usa para dizer se um teste ajuda a confirmar ou a descartar uma lesão.",
    secoes: [
      { t: "Os números básicos", itens: ["Tabela 2x2: teste positivo ou negativo × doença presente ou ausente (padrão de referência, muitas vezes a cirurgia).", "Sensibilidade (SN): entre os doentes, quantos dão positivo.", "Especificidade (SP): entre os sadios, quantos dão negativo."] },
      { t: "Razões de verossimilhança", itens: ["LR+ = SN / (1 − SP). LR- = (1 − SN) / SP.", "Atualizam a probabilidade antes do teste: probabilidade pré-teste × LR = probabilidade pós-teste (nomograma de Fagan).", "Por isso LR diz mais do que SN ou SP isolados para decidir o que fazer."] },
      { t: "Faixas que o livro usa (Jaeschke)", itens: ["LR+ acima de 10 ou LR- abaixo de 0,1: mudança grande da probabilidade.", "LR+ de 5 a 10: mudança moderada.", "LR perto de 1 quase não muda a decisão."] },
      { t: "Valor preditivo e prevalência", itens: ["Valor preditivo positivo = a / (a + b); valor preditivo negativo = d / (c + d).", "A acurácia depende da prevalência: num serviço de esporte, um teste para LCA acerta mais do que na atenção primária."] },
      { t: "Qualidade do estudo e escore de utilidade", itens: ["QUADAS: 14 itens; 10 ou mais 'sim' indicam estudo de boa qualidade.", "Escore de utilidade (1 a 3, ou '?') é a opinião dos autores sobre o valor clínico do teste.", "Muitos estudos incluem só pacientes já operados: a especificidade fica 'não estabelecida'."] },
    ],
    tabela: {
      cab: ["Faixa de LR", "Efeito sobre a probabilidade"],
      linhas: [
        ["LR+ acima de 10 ou LR- abaixo de 0,1", "Mudança grande"],
        ["LR+ de 5 a 10", "Mudança moderada"],
        ["LR perto de 1", "Quase nenhuma mudança"],
      ],
    },
    ver: ["l-lca", "l-menisco", "l-manguito"],
    fontes: ["COOK"],
  },
];
