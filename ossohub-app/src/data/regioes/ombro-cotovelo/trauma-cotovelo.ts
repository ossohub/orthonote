import type { TemaRegiao } from "../types";

// Aba TRAUMA do cotovelo — fraturas do úmero distal, cabeça do rádio, olécrano/coronoide e luxações.
// Texto em palavras próprias; números apenas quando presentes na fonte citada.

export const OC_TRAUMA_COTOVELO: TemaRegiao[] = [
  // ───────────────────────────── 1. ÚMERO DISTAL ─────────────────────────────
  {
    id: "oc-fx-umero-distal",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Cotovelo — fraturas",
    titulo: "Fraturas do úmero distal",
    resumo:
      "Bimodal: jovem com alta energia e mulher idosa osteoporótica com queda simples; quase sempre cirúrgicas. A chave é redução articular anatômica e compressão verdadeira na região supracondiliana com dupla placa pré-moldada, seguindo os princípios de O'Driscoll, para permitir mobilização imediata. No idoso com fratura irreconstruível, a artroplastia total primária é alternativa melhor que uma síntese precária.",
    tags: ["úmero distal", "AO/OTA 13", "Dubberley", "capítulo", "tróclea", "dupla placa", "O'Driscoll", "osteotomia do olécrano", "ATC", "hemiartroplastia", "nervo ulnar"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Representam 2% a 6% das fraturas do adulto e cerca de 10% das fraturas do cotovelo; incidência em torno de 6 por 100.000 por ano, em alta com o envelhecimento (ELBOW18 cap. 14).",
          "Em mulheres acima de 60 anos, a taxa dobrou entre 1970 e 1995 (12 → 28 por 100.000), com projeção de triplicar até 2030 (Palvanen; ELBOW18 cap. 17).",
          "No idoso, baixa qualidade óssea gera cominuição articular e das duas colunas — é o que torna a decisão síntese × prótese controversa.",
          "Tratamento quase sempre cirúrgico; há evidência razoável (grau B) para operar toda fratura desviada em paciente que tolera anestesia (Nauth; ELBOW18 cap. 18).",
          "Cada complicação (consolidação viciosa, pseudartrose, necrose) tem salvamento limitado: a primeira cirurgia precisa ser a melhor.",
        ],
      },
      {
        t: "Anatomia aplicada e biomecânica",
        itens: [
          "Úmero distal = triângulo de duas colunas (medial e lateral) unidas pela tróclea; a fixação precisa reconstruir o arco e comprimir as colunas na diáfise.",
          "Capítulo contribui pouco para a estabilidade ulnoumeral quando os demais estabilizadores estão íntegros; a tróclea inteira é necessária para cinemática normal (ELBOW18 cap. 15).",
          "Vascularização do capítulo e da coluna lateral chega por posterior — parafusos de anterior para posterior preservam esse aporte.",
          "Perda da translação anterior da superfície articular em relação à diáfise (deformidade residual comum após RAFI) limita a flexão e não se corrige com capsulectomia (Brouwer; ELBOW18 cap. 18).",
          "Nervo ulnar cruza a coluna medial e o túnel cubital, encostado nas placas mediais; nervo radial cruza a face posterolateral do terço distal — identificar se o traço sobe.",
        ],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Padrão (Sanchez-Sotelo; AO/OTA 13)", "Descrição", "Implicação"],
          linhas: [
            ["Supraintercondiliano (13-C)", "Atravessa as duas colunas e a superfície articular; gravidade varia com a cominuição articular e supracondiliana", "Padrão mais comum; dupla placa; osteotomia do olécrano nas formas complexas"],
            ["Cisalhamento do capítulo e da tróclea (13-B3)", "Fratura coronal da superfície articular, quase sempre com tróclea", "Parafusos sem cabeça AP; via conforme Dubberley"],
            ["Transcondiliano baixo (13-A)", "Extra-articular, sai na altura ou abaixo dos epicôndilos; típico da idosa", "Pouco osso distal — fixação difícil; candidato a ATC na osteoporose"],
            ["Articular parcial / unicolunar (13-B1, B2)", "Grande segmento articular com sua coluna, em geral num bloco; lateral > medial", "Placa de suporte na coluna; restaura a estabilidade diretamente"],
          ],
        },
        itens: [
          "AO/OTA distingue 27 subtipos (A extra-articular, B articular parcial, C articular completa), cada um com 9 padrões segundo localização e cominuição (ELBOW18 cap. 14).",
          "Dubberley (cisalhamento coronal): tipo 1 — capítulo com ou sem a crista lateral da tróclea; tipo 2 — capítulo e tróclea num só fragmento; tipo 3 — capítulo e tróclea separados. Subtipo A sem e B com cominuição posterior do côndilo (pior prognóstico e fixação mais difícil) (ELBOW18 caps. 12 e 15).",
          "Bryan-Morrey (capítulo): tipo 1 Hahn-Steinthal (grande fragmento com osso subcondral), tipo 2 Kocher-Lorenz (osteocondral fino), tipo 3 cominutivo; McKee acrescentou o tipo 4 (com tróclea).",
          "Fratura do capítulo “isolada” é rara: em quase 80% o traço estende-se à tróclea; lesão do LCL em até 40% e cabeça do rádio fraturada em 10% a 30% (ELBOW18 cap. 15).",
        ],
        figs: ["ELBOW18 Fig. 14.1", "ELBOW18 Fig. 14.2", "ELBOW18 Fig. 15.1", "ELBOW18 Fig. 15.7"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "História: energia, mão dominante, demanda funcional, comorbidades, osteoporose, artrite inflamatória, artrose prévia do cotovelo — definem síntese × prótese.",
          "Exame: pele (fratura exposta posterior é comum na alta energia), pulsos, e sobretudo o nervo ulnar antes de qualquer manipulação — registrar.",
          "RX AP e perfil (de preferência sob tração) — a radiografia subestima cominuição posterior e extensão troclear.",
          "Sinal do arco duplo no perfil: osso subcondral do capítulo e da crista lateral da tróclea desviados para cima — patognomônico de fratura capítulo-troclear (ELBOW18 cap. 15).",
          "TC com reconstrução 2D/3D: praticamente sempre — define padrão, via, estratégia de redução e chance de precisar de prótese; dispensável só em extra-articulares simples ou quando a ATC já está indicada (ELBOW18 cap. 14).",
          "Na TC das fraturas de cisalhamento procurar: extensão troclear, envolvimento das colunas e da tróclea posterior, impactação/cominuição posterior, cabeça do rádio e ulna proximal associadas.",
        ],
        figs: ["ELBOW18 Fig. 14.4"],
      },
      {
        t: "Decisão terapêutica",
        itens: [
          "Conservador (“saco de ossos”): exceção — paciente sem condição clínica ou com demanda muito baixa; tala/gesso braquiopalmar com tipoia por 4 a 6 semanas ou imobilização curta e mobilização precoce. Melhor resultado relatado: arco de cerca de 116° em idosos (ELBOW18 caps. 17 e 18).",
          "Conservador em fratura de cisalhamento desviada dá maus resultados de forma invariável (ELBOW18 cap. 15).",
          "RAFI: padrão no jovem e primeira escolha também no idoso sempre que a fixação estável for factível; indicada em 13-A (exceto A2.3), 13-B (exceto B1.3, B2.3 e B3 multifragmentar) e 13-C1 (ELBOW18 cap. 17).",
          "ATC: cominutivas (B1.3, B2.3, C2, C3) com osso ruim, baixa demanda, artrite reumatoide ou pseudartrose de A2.3 (ELBOW18 cap. 17). Os autores do cap. 17 indicam ATC: acima de 75 anos; artrite reumatoide em qualquer idade; expectativa de vida limitada; doença óssea; artrose do cotovelo acima de 60 anos.",
          "Hemiartroplastia distal do úmero (HDU): paciente mais jovem/ativo com fratura articular irreconstruível — exige colunas fixáveis, ligamentos colaterais competentes, coronoide e cabeça do rádio íntegros (ELBOW18 caps. 14 e 17; AAOSCOT16 cap. 15).",
          "Sempre ter a prótese disponível na sala ao tentar RAFI no idoso (ELBOW18 cap. 17).",
          "Fratura muito complexa além da experiência do cirurgião: considerar encaminhar a centro de cotovelo (ELBOW18 cap. 17).",
        ],
      },
      {
        t: "Vias de acesso",
        itens: [
          "Nenhuma via serve a todos os padrões; o ELBOW18 (cap. 14) usa nove: osteotomia do olécrano, poupando o tríceps (triceps-on/paratricipital), split do tríceps, TRAP, língua (tongue), Bryan-Morrey, Kocher, Hotchkiss e exposição posterolateral extensível.",
          "Osteotomia do olécrano (chevron, em V, com serra e osteótomo, apontando para a área nua da incisura): máxima exposição — padrão-ouro nas articulares complexas (C2–C3, tróclea posterior). Custo: fixar a osteotomia, risco de pseudartrose/material proeminente e incidência maior de ossificação heterotópica (Abrams; ELBOW18 cap. 18).",
          "Poupando o tríceps: extra-articulares simples (A2–A3) e C simples; converter para TRAP ou osteotomia se faltar visão. É também a via preferida para ATC na fratura, usando a janela dos fragmentos ressecados.",
          "Split do tríceps: supraintercondilianas simples; exposição articular limitada.",
          "No idoso em que a ATC é provável, evitar a osteotomia do olécrano: a ulna precisa estar íntegra para o componente ulnar — preferir via que preserve o olécrano.",
          "Cisalhamento do capítulo/tróclea: Dubberley 1 → Kocher preservando o LCUL; tipos 2 e 3 → exposição posterolateral extensível (Morrey) com subluxação em varo, flexão e supinação; com tróclea posterior ou epicôndilo medial → osteotomia do olécrano; fratura do epicôndilo lateral pode ser usada como “janela”, mantendo o LCL inserido (ELBOW18 cap. 15).",
        ],
        figs: ["ELBOW18 Fig. 14.6", "ELBOW18 Fig. 15.8", "ELBOW18 Fig. 17.1"],
      },
      {
        t: "Placas: paralelas × ortogonais",
        itens: [
          "Dupla placa (uma por coluna) é o padrão desde os anos 1980; placas anatômicas pré-moldadas (anos 2000) guiam a redução, dispensam moldagem, permitem compressão por furo oblongo e bloqueio distal (ELBOW18 cap. 14).",
          "Ortogonal (90-90, AO): placa lateral na face posterior da coluna lateral + placa medial na crista medial. Vantagem: parafusos posterolaterais capturam fragmentos coronais do capítulo. Limite: menos ancoragem distal e menos compressão supracondiliana.",
          "Paralela (O'Driscoll): placas sobre as duas cristas supracondilianas; na prática formam ângulo de 150° a 160° entre si. Permite parafusos longos que cruzam de uma coluna à outra e se entrelaçam (efeito de arco), com compressão supracondiliana.",
          "Biomecânica: de 12 estudos, 6 favoreceram as paralelas, 4 sem diferença, 1 favoreceu as ortogonais e 1 misto; 2 ensaios randomizados (Shin 2010, Lee 2014) sem diferença clínica (ELBOW18 cap. 14).",
          "Escolha por padrão de fratura e preferência: cisalhamento coronal → posterolateral (ortogonal) ajuda; cominuição distal, osteoporose e fratura baixa → paralelas tendem a dar mais estabilidade.",
        ],
        figs: ["ELBOW18 Fig. 14.7", "ELBOW18 Fig. 14.8", "ELBOW18 Fig. 14.9"],
      },
      {
        t: "Princípios de O'Driscoll (técnica baseada em princípios)",
        itens: [
          "Dois pilares: máxima fixação no fragmento distal e compressão verdadeira supracondiliana nas duas colunas.",
          "1) Todo parafuso distal passa por uma placa. 2) Cada parafuso pega um fragmento do lado oposto também fixado a placa. 3) Número adequado de parafusos no fragmento distal. 4) Cada parafuso o mais longo possível.",
          "5) Cada parafuso captura o maior número de fragmentos articulares. 6) Parafusos distais entrelaçados formam estrutura de ângulo fixo que une as colunas. 7) Placas aplicadas para comprimir as duas colunas na região supracondiliana. 8) Placas fortes e rígidas o bastante para não dobrar nem quebrar antes da consolidação.",
          "Na superfície articular cominutiva, usar parafuso de posição, não de compressão (lag) — comprimir estreita a tróclea e gera incongruência (ELBOW18 cap. 17).",
          "Cominuição metafisária grave: osteotomia de encurtamento supracondiliano para ganhar contato e compressão — até cerca de 2 cm com impacto biomecânico mínimo (Morrey; ELBOW18 cap. 17); alternativa é placa longa em ponte.",
          "Placas levemente subcontornadas + pinça + furo dinâmico dão a compressão supracondiliana.",
        ],
        figs: ["ELBOW18 Fig. 14.10"],
      },
      {
        t: "Fraturas de cisalhamento do capítulo e da tróclea — técnica",
        itens: [
          "Redução provisória com fios de Kirschner na margem do traço, sem atrapalhar os parafusos.",
          "Fixação: ao menos dois parafusos; preferência dos autores pela direção de anterior para posterior com parafusos sem cabeça, canulados, de passo variável, sepultados na cartilagem — fixação mais forte em fragmento fino e preserva a irrigação posterior. Biomecanicamente superior aos esponjosos de posterior para anterior (ELBOW18 caps. 12 e 15).",
          "De posterior para anterior: não lesa cartilagem, parafusos baratos e fáceis de retirar, mas inútil em fragmento fino e exige mais desinserção posterior.",
          "Coluna lateral envolvida: placa curta de suporte. Cominuição posterior (Dubberley B): ter à mão fios, pinos absorvíveis, placas anatômicas, fixador e enxerto.",
          "Impactação posterior deforma sobretudo a parte inferior e lateral do capítulo: use as bordas superior e medial do fragmento como referência de redução, não a inferior.",
          "Parafusos absorvíveis: evitam nova cirurgia para retirada (útil quando o implante foi posto com cotovelo luxado ou por osteotomia); custam pelo menos 3 vezes mais, comprimem menos em osso osteoporótico e podem dar reação inflamatória; reabsorção informada pelos fabricantes de 3 a 5 anos (ELBOW18 cap. 15).",
          "Necrose avascular clinicamente relevante é rara mesmo com fragmentos sem partes moles — tentar fixar em quase todos; excisão só para fragmento pequeno e irreconstruível do capítulo (nunca da tróclea).",
          "Cotovelo luxado ou com lesão dos dois colaterais associada à fratura de cisalhamento: tratar como instabilidade complexa — fixar e reparar o LCL sempre, testar estabilidade (ELBOW18 cap. 12).",
        ],
        figs: ["ELBOW18 Fig. 15.4", "ELBOW18 Fig. 15.5"],
      },
      {
        t: "Artroplastia na fratura do idoso",
        itens: [
          "ATC: via poupando o tríceps; nervo ulnar isolado até os ramos para o flexor ulnar do carpo; colaterais seccionados e reparados; fragmentos ressecados; luxação medial para não tracionar o ulnar; osteotomia da ponta do olécrano para alinhar a haste ulnar; ressecção parcial do coronoide se houver conflito com a aba anterior; componentes cimentados (ELBOW18 cap. 17).",
          "Na fratura, a ressecção dos côndilos raramente prejudica a função; a prono-supinação costuma ser recuperada quando não havia doença prévia das articulações radioulnares.",
          "Implante ligado (linked) semiconstrito é o padrão na fratura (ligamentos e osso deficientes). O não ligado exige colaterais, estoque ósseo e equilíbrio muscular, e instabiliza mais (ELBOW18 cap. 17).",
          "Sobrevida melhor quando ao menos um côndilo/coluna é preservado. Em jovens, obesos e pseudartroses, a ATC tem mais complicações e soltura precoce (AAOSCOT16 cap. 18).",
          "Comparações ATC × RAFI acima de 65 anos: Frankle — 90% de excelentes com ATC × 33% com RAFI em 24 mulheres, com menos tempo cirúrgico; McKee (ensaio randomizado, idade média de 77 anos) — melhora mais precoce e menos reoperação com ATC, mas sem diferença aos 2 anos (ELBOW18 cap. 17).",
          "ATC primária teve MEPS significativamente maior que ATC após falha da RAFI (Sivardeen; ELBOW18 cap. 17) — argumento contra “tentar fixar e converter depois” no idoso osteoporótico.",
          "HDU: em fratura aguda, pouco mais de 100 casos publicados até 2016 (ELBOW18 cap. 14). Revisão de 116 pacientes: bons/excelentes em 67% nas indicações por fratura × 53% nas demais; complicações em 27% × 32% (AAOSCOT16 cap. 15). Pode ser feita até 7 a 10 dias após o trauma. Riscos: desgaste da incisura sigmoide e da cabeça do rádio, IRPL, soltura; sistemas conversíveis permitem passar para ATC mantendo a haste.",
        ],
        figs: ["ELBOW18 Fig. 14.11", "ELBOW18 Fig. 17.4", "ELBOW18 Fig. 15.3"],
      },
      {
        t: "Manejo do nervo ulnar",
        itens: [
          "Identificar e proteger em toda via posterior; liberar cerca de 7–8 cm proximal e 5–6 cm distal ao epicôndilo medial, até os ramos do flexor ulnar do carpo (ELBOW18 cap. 17).",
          "Disfunção pré-operatória do ulnar → transposição anterior.",
          "Nervo assintomático: não há consenso sobre transpor ou deixar in situ (AAOSCOT16 cap. 22) — ver divergências. Na ATC, avaliar no fechamento e transpor para bolsa subcutânea se houver compressão (ELBOW18 cap. 17).",
          "Cirurgia de revisão (pseudartrose, retirada de material): transposição de rotina (AAOSCOT16 cap. 22).",
          "Neuropatia tardia por fibrose ou material: neurólise e transposição; submuscular nos casos avançados ou após falha da subcutânea (AAOSCOT16 cap. 22).",
        ],
      },
      {
        t: "Complicações",
        itens: [
          "Rigidez: a mais comum — até 25% das fraturas do úmero distal evoluem com rigidez (Kim; ELBOW18 cap. 18). Flexão é o movimento mais lento a recuperar. Força de flexo-extensão final em média de 75% do lado oposto (O'Driscoll).",
          "Ossificação heterotópica: maior risco no trauma de alta energia com grande hemartrose, trauma cranioencefálico associado, fratura C3 (correlacionada com presença e tamanho da OH) e via por osteotomia do olécrano (Abrams; ELBOW18 cap. 18). Se a ADM empaca, parar, avisar o cirurgião e radiografar antes de forçar.",
          "Pseudartrose: em geral supracondiliana; dor e instabilidade, quebra/soltura do material com efeito “limpador de para-brisa”. Fatores: múltiplas cirurgias, tabagismo, infecção, osso ruim. Toda pseudartrose deve ser investigada para infecção (AAOSCOT16 cap. 27).",
          "Tratamento da pseudartrose: RAFI com desbridamento, liberação capsular, neurólise/transposição do ulnar e enxerto autólogo; TC mede o fragmento distal (no AP ele aparece fletido). ATC é o único salvamento quando não há osso — resultados inferiores aos da ATC primária (AAOSCOT16 cap. 27).",
          "Neuropatia ulnar: pré, intra ou pós-operatória; transpor nas revisões.",
          "Falha de fixação e consolidação viciosa (perda da translação anterior da tróclea limita flexão).",
          "Osteotomia do olécrano: pseudartrose da osteotomia, material sintomático, retirada frequente.",
          "Fraturas de cisalhamento complexas: reoperação alta — 10 de 21 (Ring), 12 de 28 (Dubberley), 18 de 27 (Guitton), sobretudo por liberação de contratura e retirada de material; artrose leve a moderada esperada no médio prazo (ELBOW18 cap. 15).",
        ],
      },
      {
        t: "Resultados",
        itens: [
          "RAFI com placas paralelas bloqueadas (Sanchez-Sotelo, 34 pacientes consecutivos): nenhuma falha de material e uma pseudartrose (ELBOW18 cap. 17).",
          "Egol: 9% de falha nas tipo B e C com implantes bloqueados (ELBOW18 cap. 17).",
          "No idoso, RAFI tem resultados muito variáveis: de 100% bons/excelentes (Pereles, 12 pacientes) a 57% (Srinivasan, idade média 85 anos) (ELBOW18 cap. 17).",
          "Cisalhamento do capítulo: bons a excelentes nos casos sem extensão troclear e sem cominuição posterior; prognóstico pior com extensão para a tróclea, fragmentação e cominuição posterior (ELBOW18 cap. 15).",
          "Meta funcional: arco de 30° a 130° de flexo-extensão (Morrey), indolor.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Placas paralelas × ortogonais",
        texto:
          "O ELBOW18 (cap. 14) considera os resultados clínicos equivalentes e a escolha dependente do padrão, mas sustenta, por biomecânica e impressão clínica, as paralelas nas fraturas mais complexas. O cap. 17 do mesmo livro usa ortogonais com placas bloqueadas e destaca a placa posterolateral nas fraturas coronais. As placas posterolaterais com parafusos no plano coronal reduzem a diferença entre as filosofias.",
        fontes: ["ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "Transposição do nervo ulnar na fixação aguda",
        texto:
          "Os autores do ELBOW18 (cap. 17) liberam e protegem o nervo, mas não o transpõem de rotina. O AAOSCOT16 (cap. 22) registra que não há consenso, e o autor descomprime sempre e transpõe na maioria, exceto quando o nervo não toca o material e não está sob tensão. Ambos concordam em transpor se houver disfunção pré-operatória e nas revisões.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "diverge",
        tema: "RAFI × ATC primária no idoso",
        texto:
          "O cap. 17 do ELBOW18 mantém a RAFI como primeira escolha, com ATC para idosos com osso ruim, artrite ou acima de 75 anos; cita McKee (vantagem precoce da ATC que desaparece aos 2 anos) e Sivardeen (ATC após RAFI falha pior que ATC primária). O AAOSCOT16 (cap. 18) destaca resultados iniciais mais previsíveis da ATC, mas alerta para eventos adversos tardios e indica tentar a fixação sempre que possível. Decisão individual: qualidade óssea, cominuição, demanda e expectativa de vida.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "concorda",
        tema: "TC pré-operatória",
        texto:
          "ELBOW18 (caps. 14, 15 e 17) e AAOSCOT16 (caps. 15 e 27) concordam: a RX subestima a fratura; TC 2D/3D é rotina para escolher via, implante e prever a necessidade de prótese.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
    ],
    manejo: [
      "Perguntar: mecanismo, dominância, profissão/demanda, osteoporose, artrite reumatoide, artrose prévia, anticoagulantes, expectativa de vida.",
      "Examinar pele (exposta posterior), pulsos e nervos — o ulnar documentado antes de qualquer manobra.",
      "Tala axilopalmar a 90° em posição neutra; elevação e gelo.",
      "RX AP e perfil (e com tração se possível) + TC 2D/3D; procurar sinal do arco duplo e cominuição posterior.",
      "Classificar (AO/OTA; Dubberley se cisalhamento) e decidir: fixável → RAFI com dupla placa; idoso, osso ruim, C2/C3 ou transcondiliana baixa cominutiva → considerar ATC; jovem irreconstruível com colunas e ligamentos íntegros → HDU.",
      "Planejar a via pelo padrão; se a ATC for provável, preservar o olécrano. Prótese disponível na sala.",
      "Operar quando a pele permitir; no idoso, com a mesma prioridade de uma fratura do quadril.",
      "Pós-operatório: ADM ativa-assistida na primeira semana se a fixação for estável; RX com 2–3 e 6 semanas; ADM travada ou dolorosa → afastar OH e neuropatia ulnar.",
    ],
    orientacoes: {
      conservador: [
        "Só para quem não pode ser operado: tala/gesso braquiopalmar e tipoia por 4 a 6 semanas, ou imobilização curta seguida de mobilização ativa precoce (“saco de ossos”) (ELBOW18 caps. 17 e 18).",
        "Imobilização acima de 3 semanas aumenta muito o risco de rigidez (ELBOW18 cap. 18).",
        "Mão, punho e ombro ativos desde o primeiro dia.",
      ],
      posop: [
        "Fixação estável: órtese articulada a 80°–90° durante o dia por cerca de 3 semanas e tala noturna em extensão para proteger partes moles posteriores e o tríceps (ELBOW18 cap. 18).",
        "ADM ativa-assistida ou por gravidade na primeira semana, em arco indolor, com escápula estabilizada (decúbito dorsal ajuda).",
        "Via com osteotomia do olécrano, split ou Bryan-Morrey: flexão ativa-assistida, extensão só por gravidade e sem extensão contra resistência por 4 a 6 semanas (ELBOW18 cap. 18).",
        "Passiva e alongamento só após sinais de consolidação na RX (cerca de 4 a 6 semanas) e aval do cirurgião.",
        "Cisalhamento do capítulo: órtese termoplástica a 90°; ADM ativa-assistida nos primeiros dias; RX com 2 a 3 semanas; desmame da órtese com 3 a 4 semanas; ADM livre com 4 semanas; fortalecimento com 8 a 10 semanas (ELBOW18 cap. 15). Dubberley 3: repouso de 7 a 10 dias a 80°–90° com antebraço pronado, extensão limitada a −20° e sem supinação ativa por 4 semanas (ELBOW18 cap. 18).",
        "LCL reparado → exercícios com antebraço em pronação; LCM deficiente → supinação; ambos → neutro (“regra do polegar de Fonzie”: o polegar aponta para o ligamento mais forte) (ELBOW18 cap. 15).",
        "ATC ligada: tipoia por 30 dias (fora dela só para exercícios), órtese na rua até 45 dias; não levantar mais de 500 g nesse período; meta de 20° a 130° aos 45 dias; se a flexão não chegar a 120° aos 4 meses, considerar órteses estáticas/dinâmicas (ELBOW18 cap. 17).",
      ],
      fisioterapia: [
        "Prioridades: dor e edema (elevação, gelo, drenagem), ADM ativa precoce, depois passiva, depois força (ELBOW18 cap. 18).",
        "Fortalecimento de punho e dedos (estabilizadores dinâmicos) com 3 a 4 semanas; flexores/extensores do cotovelo, rotadores do antebraço e ombro com 8 a 12 semanas (ELBOW18 cap. 18).",
        "Alongamento de baixa carga e longa duração para os últimos graus; hidroterapia após cicatrização (cerca de 3 semanas).",
        "Maior ganho de ADM nos primeiros 6 meses — insistir nesse período; a flexão é a que mais demora.",
        "Mobilizações articulares (Maitland) só com fratura quase consolidada e cotovelo estável.",
      ],
      pode: [
        "Usar a mão para atividades leves (comer, lavar o rosto, vestir-se) dentro do arco liberado.",
        "Mover ombro, punho e dedos desde o primeiro dia.",
        "Após ATC: atividades leves da vida diária.",
      ],
      naoPode: [
        "Forçar o cotovelo ou fazer passivo vigoroso antes da consolidação.",
        "Fazer extensão contra resistência nas primeiras 4 a 6 semanas se o tríceps ou o olécrano foram abordados.",
        "Rotação externa ou interna excessiva do ombro nas primeiras 4 a 6 semanas (gera varo/valgo no cotovelo) (ELBOW18 cap. 18).",
        "Após ATC: levantar repetidamente mais de 2–2,5 kg ou carregar mais de 5–7 kg, nunca (ELBOW18 cap. 17).",
        "Ignorar formigamento no 4º e 5º dedos, febre, secreção ou perda de movimento — avisar.",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 14 (Distal Humerus Fractures: The Plating Technique)" },
      { f: "ELBOW18", ref: "cap. 15 (Capitellar and Trochlear Fracture: Treatment and Rehabilitation)" },
      { f: "ELBOW18", ref: "cap. 17 (Distal Humeral Fractures in Elderly Patients: Synthesis or Prosthesis)" },
      { f: "ELBOW18", ref: "cap. 18 (Articular Fractures: Treatment and Rehabilitation)" },
      { f: "ELBOW18", ref: "cap. 12 (Complex Elbow Instability — fraturas de cisalhamento com lesão ligamentar)" },
      { f: "AAOSCOT16", ref: "cap. 15 (Distal Humeral Hemiarthroplasty)" },
      { f: "AAOSCOT16", ref: "cap. 18 (Linked Total Elbow Arthroplasty)" },
      { f: "AAOSCOT16", ref: "cap. 22 (Ulnar Neuropathy)" },
      { f: "AAOSCOT16", ref: "cap. 27 (Nonunion of the Distal Humerus)" },
    ],
  },

  // ───────────────────────────── 2. CABEÇA E COLO DO RÁDIO ─────────────────────────────
  {
    id: "oc-fx-cabeca-radio",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Cotovelo — fraturas",
    titulo: "Fraturas da cabeça e do colo do rádio",
    resumo:
      "Fratura mais comum do cotovelo no adulto; a isolada e sem bloqueio vai bem com mobilização precoce. O que define o prognóstico são as lesões associadas — LCL, LCM, coronoide (tríade terrível) e membrana interóssea (Essex-Lopresti). Fixar se houver até três fragmentos e fixação confiável; caso contrário, prótese bem dimensionada (sem overstuffing) com reparo do LCL; ressecção isolada só com cotovelo e antebraço estáveis.",
    tags: ["cabeça do rádio", "colo do rádio", "Mason", "Broberg-Morrey", "zona segura", "prótese da cabeça do rádio", "overstuffing", "Essex-Lopresti", "tríade terrível", "NIP"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "A fratura mais comum do cotovelo no adulto: 1,7% a 5,4% de todas as fraturas do adulto; cerca de 85% em pessoas ativas de 20 a 60 anos (ELBOW18 cap. 13).",
          "Cerca de 33% das fraturas do cotovelo; desviadas isoladas são menos de 5% — nas demais há fratura, luxação ou lesão ligamentar associada (ELBOW18 cap. 12).",
          "Sem desvio ou com desvio mínimo: 40% a 50% de todas as fraturas da cabeça do rádio, consideradas estáveis (ELBOW18 cap. 13).",
          "Mecanismo: queda com a mão espalmada, cotovelo semifletido e antebraço pronado → impacto axial da cabeça contra o capítulo; valgo e supinação associados (mecanismo de IRPL) produzem as lesões ligamentares.",
        ],
      },
      {
        t: "Anatomia aplicada e biomecânica",
        itens: [
          "Cabeça oval, não circular (cerca de 2,5 cm no plano AP × 2,2 cm no coronal); 250° de sua circunferência articulam com a incisura radial (sigmoide menor) (ELBOW18 cap. 13).",
          "Zona segura: porção não articular, com cartilagem mais fina e acinzentada; arco de 110° centrado no equador da face lateral com o antebraço em rotação neutra; alternativamente, entre linhas traçadas a partir do tubérculo de Lister e do processo estiloide radial (ELBOW18 cap. 13).",
          "Estabilizador secundário ao valgo: com o LCM íntegro responde por cerca de 30% da resistência ao valgo, muito mais com o LCM lesado; também é contraforte anterior contra a luxação posterior em flexão e estabilizador primário longitudinal do antebraço (ELBOW18 caps. 12 e 13).",
          "O rádio transmite mais de 60% da carga do antebraço, máxima com cotovelo estendido e antebraço pronado (ELBOW18 cap. 13).",
          "Depressão de 2 mm ou angulação de 30° podem reduzir em 80% a estabilidade por concavidade-compressão radiocapitelar (Shukla; ELBOW18 cap. 12).",
          "Nervo interósseo posterior (NIP): repousa diretamente sobre o colo do rádio, muito próximo da cabeça (estudo cadavérico de Tornetta, ELBOW18 cap. 13); a pronação o afasta do campo.",
          "Ligamento anular e complexo colateral lateral estabilizam o rádio proximal; o anular impede a migração proximal pela tração do bíceps.",
        ],
        figs: ["ELBOW18 Fig. 13.1", "ELBOW18 Fig. 13.2", "ELBOW18 Fig. 13.4"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Mason modificada (Broberg-Morrey / Hotchkiss)", "Definição", "Conduta habitual"],
          linhas: [
            ["I", "Cabeça ou colo com desvio menor que 2 mm; ou fratura marginal; sem bloqueio mecânico", "Conservador com mobilização precoce"],
            ["II", "Desvio maior que 2 mm, sem cominuição grave, com ou sem bloqueio (Broberg-Morrey: fragmento de 30% ou mais da superfície)", "RAFI se bloqueio, fragmento grande ou lesões associadas; conservador se isolada sem bloqueio"],
            ["III", "Cominutiva da cabeça ou do colo", "Prótese na maioria; RAFI só se até três fragmentos e fixação estável"],
            ["IV (Johnston)", "Qualquer das anteriores com luxação do cotovelo", "Tratar como instabilidade complexa"],
          ],
        },
        itens: [
          "Lesões associadas mais comuns (Ring): luxação/subluxação do cotovelo; ruptura do LCM ou fratura do capítulo; tríade terrível; fratura-luxação transolecraniana posterior (Monteggia posterior); ruptura da membrana interóssea (Essex-Lopresti) (ELBOW18 cap. 13).",
        ],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Palpação dirigida: epicôndilo lateral (LCL), tubérculo sublime/epicôndilo medial (LCM), articulação radioulnar distal e antebraço (Essex-Lopresti).",
          "Bloqueio de rotação: aspirar a hemartrose e injetar anestésico local reduz a dor e permite testar ADM e estabilidade; Holdsworth não mostrou melhora do resultado final com o procedimento (ELBOW18 cap. 13).",
          "RX AP, perfil e oblíquas; incongruência radiocapitelar ou ulnoumeral sugere lesão ligamentar. Fragmento ósseo anterior que não é da cabeça pode ser coronoide — padrão mais instável (AAOSCOT16 cap. 25).",
          "Dor no punho/antebraço → RX do punho: variância ulnar positiva sugere dissociação longitudinal (AAOSCOT16 cap. 25).",
          "TC: número, tamanho e forma dos fragmentos, impactação, extensão ao colo e fraturas associadas — mas pode subestimar a fragmentação (AAOSCOT16 cap. 25).",
          "RM: colaterais, membrana interóssea, lesões condrais.",
          "Estabilidade sob radioscopia (anestesia): estresse em varo/valgo a 0°–30°, pivot-shift; com o antebraço pronado a 30° de flexão, fechamento de 2 mm do espaço radiocapitelar em valgo indica lesão da banda anterior do LCU (Bain; ELBOW18 cap. 13).",
        ],
        figs: ["ELBOW18 Fig. 13.3", "ELBOW18 Fig. 12.4"],
      },
      {
        t: "Decisão terapêutica",
        itens: [
          "Isolada, sem bloqueio e sem instabilidade (Mason I e II sem bloqueio): conservador com mobilização ativa precoce. Fraturas parciais desviadas em duas partes isoladas tiveram 85% a 95% de bons resultados com conservador (Akesson, Herbertsson; ELBOW18 cap. 13).",
          "Cautela se o fragmento envolver mais de um terço da superfície — pode desviar mais; RX de controle para flagrar desvio tardio. Alguns autores fixam toda fratura parcial desviada no jovem ativo.",
          "RAFI: fragmento de mais de um terço com bloqueio mecânico, sobretudo no jovem; e fraturas com lesões associadas desde que haja até três fragmentos articulares e fixação estável (Ring; ELBOW18 cap. 13).",
          "Prótese: cominutiva sem fixação estável; mais de três fragmentos; lesão complexa com mais de 30% do rebordo irreconstruível; instabilidade após ressecção; Essex-Lopresti; tríade terrível; fratura irreconstruível com lesão do LCM, da membrana interóssea ou luxação (ELBOW18 cap. 13).",
          "Contraindicações à prótese aguda: infecção ativa, lesão neurológica (ELBOW18 cap. 13); cotovelo colonizado ou partes moles ruins (AAOSCOT16 cap. 25).",
          "Excisão de fragmento: evitar se maior que 25% da cabeça. Fragmento posterior do capítulo (subluxação posterolateral) pode ser excisado se menor que cerca de um quarto do capítulo (ELBOW18 cap. 13).",
          "Ressecção da cabeça sem prótese: apenas com cotovelo e antebraço estáveis (testar varo, valgo e carga axial no intraoperatório); raramente indicada na instabilidade complexa (ELBOW18 caps. 12 e 13; AAOSCOT16 cap. 25).",
          "Fixação precária mas com instabilidade: até uma cabeça fixada de forma imperfeita serve de espaçador biológico até os ligamentos cicatrizarem (cerca de 4 semanas), podendo ser retirada depois (AAOSCOT16 cap. 25).",
        ],
      },
      {
        t: "Técnica: RAFI",
        itens: [
          "Decúbito dorsal, braço sobre o tórax ou mesa de mão; incisão lateral, ou posterior se precisar dos dois lados.",
          "Intervalo de Kocher (ancôneo/extensor ulnar do carpo) — extensível e expõe o LCL; ou Kaplan / split do extensor comum (Hotchkiss), mais anterior e mais longe do LCUL.",
          "Abrir anular e cápsula anteriores à linha média do capítulo, preservando a banda posterior (LCUL); ficar anterior ao equador da cabeça.",
          "Proteger o NIP: antebraço pronado, sem afastadores apertando colo e partes moles; se precisar expor o colo distalmente, desinserir o supinador da ulna e rebatê-lo.",
          "Preservar periósteo e partes moles dos fragmentos; manipular com fio fino; defeito esponjoso → enxerto do olécrano ou do epicôndilo lateral.",
          "Cabeça sem colo: miniparafusos (2,0 ou 2,7 mm) ou sem cabeça, sepultados, sem ultrapassar a cortical oposta. Colo: costuma estar impactado — elevar e enxertar; placa de baixo perfil só na zona segura.",
          "Fragmentos muito pequenos/osteocondrais: implantes absorvíveis e cola de fibrina.",
          "Radioscopia final: redução, estabilidade residual e ausência de conflito do material com a incisura radial e o capítulo em toda a rotação. Reparar anular e LCL com fio forte inabsorvível.",
          "Artroscopia: descrita para fraturas pouco desviadas; evidência de baixa qualidade (Yeoh; ELBOW18 cap. 13).",
        ],
        figs: ["ELBOW18 Fig. 13.4"],
      },
      {
        t: "Técnica: prótese da cabeça do rádio",
        itens: [
          "Desenhos: monopolar fixo, bipolar e monopolar “solto” (haste lisa, propositalmente sem fixação). Silicone abandonado (fragmentação, sinovite) (ELBOW18 cap. 13; AAOSCOT16 cap. 25).",
          "Ressecar no nível metafisário, proximal à tuberosidade bicipital, poupando anular e o máximo de colo; checar e cerclar previamente traço sem desvio no colo.",
          "Remontar os fragmentos na mesa para escolher o diâmetro; na dúvida, ficar um pouco menor em diâmetro e altura (ELBOW18 cap. 13).",
          "Altura: a superfície da cabeça nativa fica em média 0,9 mm distal à margem proximal da incisura radial (Doornberg); a prótese deve articular com a tróclea lateral cerca de 2 mm distal à ponta do coronoide; com o antebraço neutro, a borda proximal da incisura radial é a referência (van Riet) (ELBOW18 cap. 13).",
          "Alongar o colo cerca de 2,5 mm já altera a biomecânica radiocapitelar e o trilhamento ulnar (van Riet; ELBOW18 cap. 13).",
          "Overstuffing (prótese alta demais): rigidez, dor lateral, desgaste/erosão do capítulo — problema relativamente frequente. Prótese curta: instabilidade. Diâmetro grande: carga nas bordas da incisura; pequeno: carga pontual; diâmetro errado: efeito came no capítulo.",
          "Radioscopia: paralelismo do espaço ulnotroclear medial (alargamento lateral do espaço medial indica prótese longa) e variância ulnar no punho.",
          "Inserção difícil com LCL íntegro: alavanca sob o colo levando o rádio para anterior e lateral.",
          "Reparar o complexo colateral lateral no epicôndilo (túnel transósseo ou âncora) com cotovelo a cerca de 30° e antebraço pronado; LCM só se persistir instabilidade (ELBOW18 cap. 13).",
        ],
        figs: ["ELBOW18 Fig. 13.5", "ELBOW18 Fig. 13.6", "ELBOW18 Fig. 13.7"],
      },
      {
        t: "Essex-Lopresti (dissociação longitudinal)",
        itens: [
          "Lesão da cabeça do rádio + membrana interóssea + articulação radioulnar distal. Suspeitar em toda cabeça cominutiva por carga axial intensa (ELBOW18 cap. 22).",
          "Migração proximal imediata de mais de 5 mm com cabeça multifragmentada sugere lesão aguda completa e irreparável da membrana; migração progressiva após ressecção ou prótese dolorosa com instabilidade da radioulnar distal sugere lesão parcial que se completou (ELBOW18 cap. 22).",
          "Testes intraoperatórios: “pull test” do rádio — positivo com migração proximal de 3 mm ou mais (6 mm ou mais na instabilidade grosseira); “joystick” do rádio (tração lateral do colo com pinça, antebraço pronado) — valor preditivo positivo de 90% e negativo de 100% (ELBOW18 cap. 22).",
          "Agudo: nunca ressecar sem substituir; reconstruir/substituir a cabeça igualando o comprimento, conferir a radioulnar distal (fixar com dois fios paralelos em supinação por 3–4 semanas se instável) e reparar os colaterais; considerar reconstrução da banda central da membrana (ELBOW18 cap. 22).",
          "Migração proximal típica: cerca de 5 mm no agudo e 10 mm no crônico; no crônico, encurtamento da ulna antes ou junto da prótese (ELBOW18 cap. 22).",
        ],
        figs: ["ELBOW18 Fig. 22.8", "ELBOW18 Fig. 22.9"],
      },
      {
        t: "Complicações",
        itens: [
          "RAFI — precoces: fixação insuficiente, material mal posicionado (fora da zona segura → bloqueio de rotação), lesão do NIP. Tardias: material proeminente, rigidez com ou sem ossificação heterotópica, sinostose radioulnar proximal (ELBOW18 cap. 13).",
          "RAFI com mais de três fragmentos: pseudartrose, perda de fixação e rotação imprevisível (Ring: todos os Mason III com mais de três fragmentos tiveram resultado insatisfatório) (ELBOW18 cap. 13).",
          "Prótese: desgaste do capítulo (ligado a implante longo e/ou largo), overstuffing, soltura, radiolucência e stress shielding do colo — comum em cimentadas e press-fit, visível por volta de 1 ano, de significado clínico incerto (AAOSCOT16 cap. 25).",
          "Série de 37 instáveis agudos com prótese modular press-fit: 9 retiradas por soltura sintomática com média de 11 meses; hastes lisas mostram radiolucência na maioria, em geral sem dor (AAOSCOT16 cap. 25). Duckworth: 28% das próteses soltas aos 6 anos (ELBOW18 cap. 22).",
          "Fatores de risco para revisão: silicone e paciente mais jovem (AAOSCOT16 cap. 25).",
          "Bipolar: desmontagem da cúpula, subluxação posterolateral da cúpula, osteólise por debris (ELBOW18 cap. 13; AAOSCOT16 cap. 25).",
          "Ressecção: artrose radiográfica frequente, instabilidade em valgo, migração proximal do rádio, aumento do ângulo de carregamento, neuropatia ulnar (ELBOW18 caps. 12 e 13).",
          "Ossificação heterotópica: complicação mais frequente após prótese em várias séries (ELBOW18 cap. 13).",
        ],
      },
      {
        t: "Resultados",
        itens: [
          "RAFI (Ring, 56 pacientes Mason II–III): Mason II satisfatórios; Mason III com mais de três fragmentos insatisfatórios; seis pseudartroses dolorosas tratadas com ressecção (ELBOW18 cap. 13).",
          "Prótese metálica: Harrington, 80% bons/excelentes com seguimento médio de 12,1 anos, mas só 30% totalmente sem dor e alterações degenerativas do capítulo; Moro, 64% bons/excelentes, artrose em 20% e OH em 32%; Grewal, 24 Mason III — 12 excelentes, 4 bons, 6 regulares, 2 ruins (ELBOW18 cap. 13).",
          "Bipolar (Celli): 87,5% satisfatórios em 16 casos agudos; série maior de 39 agudos — 32 excelentes, 2 bons, 1 regular, 4 ruins (ELBOW18 cap. 13). Pirocarbono (Ricon, 28 Mason III): MEPS médio 92 com seguimento curto.",
          "Ressecção: resultados de longo prazo conflitantes — Herbertsson, regulares a bons em Mason II/III sem diferença entre ressecção primária e tardia; Ikeda, decepcionantes após ressecção precoce (ELBOW18 cap. 13).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ressecção da cabeça do rádio × prótese",
        texto:
          "O ELBOW18 (caps. 12 e 13) enfatiza artrose, instabilidade em valgo e longitudinal e neuropatia ulnar após a ressecção e reserva-a para fraturas isoladas sem instabilidade, raramente na instabilidade complexa. O AAOSCOT16 (cap. 25, Ring) lembra resultados de longo prazo surpreendentemente bons após ressecção, considera debatível o papel protetor da prótese quando não há instabilidade clara, e a aceita após luxação com fratura da cabeça desde que não haja fratura do coronoide. Ambos concordam: com instabilidade do cotovelo ou do antebraço, substituir.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "diverge",
        tema: "RAFI × prótese na cominutiva",
        texto:
          "No ELBOW18 (cap. 12), Al-Burdeni não encontrou diferença entre RAFI e prótese em fraturas pluri-fragmentares, enquanto outros preferem prótese, sobretudo acima de 65 anos. O AAOSCOT16 (cap. 25) recomenda, diante de cotovelo ou antebraço instável, “errar para o lado da prótese”. O limite prático mais citado é o de três fragmentos (Ring).",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "diverge",
        tema: "Profilaxia de ossificação heterotópica",
        texto:
          "No ELBOW18 há esquemas diferentes: cap. 13 — indometacina 25 mg duas vezes ao dia por 3 semanas, admitindo evidência fraca, e radioterapia de 700 cGy em até 72 horas reservada para após excisão de OH; cap. 12 — indometacina 100 mg/dia do 2º dia por 5 semanas em todas as instabilidades complexas. Não há esquema consensual nas fontes.",
        fontes: ["ELBOW18"],
      },
      {
        tipo: "concorda",
        tema: "Reparo do LCL e dimensionamento da prótese",
        texto:
          "ELBOW18 (caps. 12, 13 e 22) e AAOSCOT16 (cap. 25) concordam: reparar o LCL sempre que a cabeça for fixada ou substituída no contexto de instabilidade, e evitar prótese longa/larga — ficar no limite inferior de tamanho.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
    ],
    manejo: [
      "Palpar epicôndilo lateral, face medial, radioulnar distal e antebraço; testar rotação.",
      "RX AP, perfil e oblíquas do cotovelo; RX do punho se houver dor distal.",
      "Bloqueio de rotação duvidoso: aspirar hemartrose + anestésico e reavaliar.",
      "TC se desvio, cominuição, luxação ou dúvida sobre coronoide/capítulo.",
      "Isolada sem bloqueio: tipoia por cerca de 1 semana e mobilização ativa; RX de controle em 1–2 semanas para desvio tardio.",
      "Bloqueio, fragmento grande ou lesões associadas: RAFI se até três fragmentos; senão prótese — sempre com reparo do LCL e teste de estabilidade.",
      "Cominutiva com dor no punho: pensar em Essex-Lopresti — nunca ressecar sem substituir.",
      "Seguimento: rotação e extensão completas são as mais difíceis; investigar OH e conflito do material se a ADM estacionar.",
    ],
    orientacoes: {
      conservador: [
        "Tipoia com cotovelo a 90° por cerca de 1 semana, depois ADM ativa assim que dor e edema permitirem (ELBOW18 cap. 13).",
        "Passiva e alongamento após sinais de consolidação na RX; ADM quase completa costuma voltar em 4–5 semanas.",
        "Fortalecimento quando a dor estiver controlada e a ADM recuperada.",
      ],
      posop: [
        "RAFI de fratura simples: órtese a 90° limitando rotação e extensão por cerca de 3 semanas; ADM na primeira semana; flexo-extensão com antebraço neutro; prono-supinação com cotovelo a 90° (ELBOW18 cap. 13).",
        "Passiva só com cerca de 1 mês e calo inicial na RX; fortalecimento contra resistência por volta de 6 semanas.",
        "Fratura complexa: órtese articulada contínua por 3–4 semanas em arco seguro definido pelo cirurgião; LCL reparado → pronação; LCM lesado → supinação; ambos → neutro, por 4–6 semanas; extensão completa a partir da 4ª semana (ELBOW18 cap. 13).",
        "Coronoide associado: bloquear a extensão em 60° e liberar 10° por semana; últimos 30° proibidos por 4 semanas. Olécrano associado: evitar flexão além de 90° e extensão ativa por cerca de 4 semanas (ELBOW18 cap. 13).",
        "Prótese: repouso a 60° de flexão por 3 semanas antes da reabilitação (Gao, citado no ELBOW18 cap. 13); evitar supinação completa se o LCL foi reparado.",
        "Complexas: ativa-assistida com 10–14 dias; isometria do cotovelo com 4 semanas (6–8 se instável); resistência com 8–12 semanas; retorno às atividades em 3–4 meses (ELBOW18 cap. 13).",
      ],
      fisioterapia: [
        "Punho, ombro e escápula com isometria desde o pós-operatório imediato; antebraço só após 3–4 semanas.",
        "Flexor-pronador: estabilizador dinâmico do valgo — reforçar progressivamente, sem gerar carga excessiva na cabeça.",
        "Mobilizações articulares contraindicadas em cotovelo instável, após ressecção ou prótese (ELBOW18 cap. 13).",
        "Após ressecção: fortalecimento muscular é essencial para compensar a instabilidade em valgo e axial.",
      ],
      pode: [
        "Mover dedos, punho e ombro desde o início.",
        "Girar o antebraço com o cotovelo dobrado a 90°.",
        "Atividades leves dentro do arco liberado.",
      ],
      naoPode: [
        "Abduzir e rodar externamente o ombro com o cotovelo estendido nas primeiras semanas se o LCL foi reparado (varo no cotovelo).",
        "Forçar pronação/supinação passiva antes da consolidação.",
        "Carregar peso com o cotovelo estendido até liberação.",
        "Ignorar dor no punho ou no antebraço — avisar.",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 13 (Radial Head Fracture: Synthesis or Prosthetic Replacement)" },
      { f: "ELBOW18", ref: "cap. 12 (Complex Elbow Instability — fraturas da cabeça do rádio com lesão ligamentar)" },
      { f: "ELBOW18", ref: "cap. 22 (Essex-Lopresti Lesions)" },
      { f: "AAOSCOT16", ref: "cap. 25 (Radial Head Excision and Prosthetic Replacement)" },
    ],
  },

  // ───────────────────────────── 3. OLÉCRANO, ULNA PROXIMAL E CORONOIDE ─────────────────────────────
  {
    id: "oc-fx-olecrano-coronoide",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Cotovelo — fraturas",
    titulo: "Fraturas do olécrano, da ulna proximal e do coronoide",
    resumo:
      "A ulna proximal é o principal estabilizador ósseo do cotovelo: olécrano e coronoide formam a incisura troclear. Fratura simples do olécrano é problema de aparelho extensor (banda de tensão ou placa); fratura-luxação transolecraniana e Monteggia do adulto são problemas de estabilidade e exigem placa, reconstrução da incisura e tratamento das lesões associadas. No coronoide, o padrão do fragmento denuncia o mecanismo: ponta → IRPL/tríade terrível; faceta anteromedial → instabilidade posteromedial em varo; base → transolecraniana.",
    tags: ["olécrano", "ulna proximal", "coronoide", "Regan-Morrey", "O'Driscoll", "faceta anteromedial", "instabilidade posteromedial", "transolecraniana", "Monteggia", "Bado", "banda de tensão"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Estabilizadores primários do cotovelo: articulação ulnoumeral (olécrano e coronoide), banda anterior do LCM e LCUL; secundários: cabeça do rádio, cápsula e origens comuns flexo-pronadora e extensora (conceito de “fortaleza”, O'Driscoll; ELBOW18 cap. 10).",
          "Fratura do olécrano é sempre intra-articular (ELBOW18 cap. 18).",
          "Fraturas do coronoide: 2% a 15% das luxações do cotovelo; raramente isoladas (ELBOW18 cap. 12).",
          "Fraturas-luxações da ulna e do rádio proximais (transolecranianas e lesões tipo Monteggia): 2% a 5% das lesões do cotovelo (ELBOW18 cap. 12).",
          "Mecanismo × padrão (Rao; ELBOW18 cap. 18): queda com cotovelo entre 60° e 90° → olécrano com luxação anterior; entre 30° e 45° → base do coronoide em risco; mais estendido → ponta do coronoide.",
        ],
      },
      {
        t: "Anatomia aplicada e biomecânica",
        itens: [
          "Faceta anteromedial (FAM) do coronoide: projeta-se medialmente e cerca de 60% dela não tem suporte da metáfise ulnar — vulnerável ao varo (Doornberg e Ring; ELBOW18 cap. 12).",
          "Tubérculo sublime (base da FAM) recebe a banda anterior do LCM: fragmentos grandes da FAM/coronoide levam junto a inserção do LCM (ELBOW18 cap. 18).",
          "Coronoide recebe grande parte da carga axial entre 60° e 105° de flexão e resiste à tração posterior de bíceps, braquial e tríceps; contribui mais para a estabilidade em extensão (ELBOW18 cap. 18).",
          "O ângulo de cobertura umeral da incisura sigmoide maior varia muito entre indivíduos no plano sagital — em incisuras mais “rasas”, até fragmentos pequenos da ponta pesam mais na estabilidade (Giannicola; ELBOW18 cap. 12).",
          "Nervo ulnar cruza a face medial do coronoide sob o flexor ulnar do carpo — isolar em toda via medial.",
        ],
        figs: ["ELBOW18 Fig. 10.1"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Sistema", "Tipos", "Comentário"],
          linhas: [
            ["Mayo (olécrano)", "I sem desvio; II desviada e estável; III desviada com instabilidade ulnoumeral. A sem e B com cominuição", "Classificação consolidada; não detalhada nas fontes enviadas"],
            ["Regan-Morrey (coronoide)", "I ponta; II até metade da altura; III mais da metade", "Baseada no perfil; ignora a faceta anteromedial"],
            ["O'Driscoll (coronoide, TC)", "1 ponta; 2 faceta anteromedial — subtipo 1 rebordo AM, 2 rebordo + ponta, 3 rebordo + tubérculo sublime (com ou sem ponta); 3 base", "Liga padrão a mecanismo (ELBOW18 cap. 12)"],
            ["Bado (Monteggia)", "I luxação anterior da cabeça do rádio; II posterior; III lateral; IV anterior + fratura do rádio", "Classificação consolidada; no adulto predomina a variante posterior com fratura da cabeça do rádio"],
            ["PURCCS (Giannicola)", "Tipo de fratura ulnar (1–6) + A (luxação radioumeral sem luxação radioulnar proximal) / B (com luxação radioulnar proximal) + C (fratura do rádio) + D (radioulnar distal/membrana) + E (luxação ulnoumeral)", "Separa transolecraniana (A) de lesão tipo Monteggia (B) (ELBOW18 cap. 12)"],
          ],
        },
        itens: [
          "Associação padrão-mecanismo confirmada por TC (Mellema; ELBOW18 cap. 12): fragmento pequeno transverso da ponta ↔ IRPL e tríade terrível; fragmento basal grande ↔ fratura-luxação transolecraniana anterior/posterior; FAM ↔ instabilidade rotatória posteromedial em varo.",
          "PURCCS tipo A: transolecraniana anterior (Biga e Thomine) ou posterior rara (Marotte); anular e quadrado íntegros — lesão sobretudo óssea, em geral sem reconstrução de partes moles. Tipo B: anular e quadrado sempre lesados, LCL com frequência; pode instabilizar mesmo após a osteossíntese da ulna (ELBOW18 cap. 12).",
        ],
        figs: ["ELBOW18 Fig. 12.1", "ELBOW18 Fig. 12.9"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Exame: integridade do aparelho extensor (extensão ativa contra gravidade), pele posterior, nervo ulnar; examinar punho e ombro — lesões concomitantes em quase 20% das instabilidades complexas (ELBOW18 cap. 12).",
          "Dor no punho/antebraço → RX do punho e antebraço inteiro (Monteggia com lesão radioulnar distal, PURCCS D).",
          "RX AP e perfil verdadeiro: linha radiocapitelar no perfil (a cabeça do rádio deve apontar para o capítulo); incongruência ulnoumeral.",
          "Fragmento anterior pequeno no perfil pode ser coronoide e não cabeça do rádio — sinal de lesão instável (AAOSCOT16 cap. 25).",
          "TC 2D/3D obrigatória em toda instabilidade complexa: tamanho e padrão do coronoide (FAM só aparece bem na TC), cominuição da incisura, cabeça do rádio (ELBOW18 cap. 12).",
          "Lesões ósseas graves (transolecraniana, Monteggia): no PS só alinhamento provisório e tala — redução definitiva na cirurgia (ELBOW18 cap. 12).",
          "Radioscopia sob anestesia antes da cirurgia: concentricidade em flexo-extensão com várias rotações, estresse em varo e valgo a 0°–30° e pivot-shift (ELBOW18 cap. 12).",
        ],
      },
      {
        t: "Olécrano — decisão e técnica (base consolidada)",
        itens: [
          "Sem desvio e aparelho extensor competente: conservador com imobilização curta e mobilização protegida, evitando flexão forçada.",
          "Desviada transversa simples, sem cominuição: banda de tensão (dois fios paralelos + cerclagem em oito) — converte a tração do tríceps em compressão na superfície articular (ELBOW18 cap. 18).",
          "Cominutiva, oblíqua, com extensão distal ou com instabilidade: placa e parafusos; a banda de tensão não é adequada.",
          "Na cominuição da incisura, não comprimir: restaurar o contorno e a altura da incisura troclear (comprimir estreita a incisura e cria incongruência).",
          "Idoso de baixa demanda com fragmento proximal pequeno ou irreconstruível: excisão do fragmento e avanço do tríceps é alternativa; não indicada se sobrar menos de 50% da superfície articular para reconstrução (AAOSCOT16 cap. 29).",
          "Fios proeminentes e migração dos fios são a queixa mais comum após banda de tensão; retirada eletiva frequente.",
        ],
      },
      {
        t: "Fratura-luxação transolecraniana e Monteggia do adulto (base consolidada + ELBOW18)",
        itens: [
          "Transolecraniana (PURCCS A): o úmero distal “atravessa” a ulna; rádio e ulna se deslocam juntos, radioulnar proximal preservada. Tratamento: placa dorsal longa, reconstrução anatômica da incisura troclear e fixação do fragmento basal do coronoide (parafuso pela placa ou independente). Banda de tensão isolada é insuficiente.",
          "Monteggia do adulto (PURCCS B, “Monteggia-like”): fratura da ulna proximal/diáfise + luxação radioumeral e da radioulnar proximal; a variante posterior costuma vir com fratura da cabeça do rádio e do coronoide e com lesão do LCL.",
          "Princípio: comprimento, alinhamento e rotação da ulna anatômicos — a cabeça do rádio geralmente se reduz quando a ulna está correta. Se não reduzir, primeiro rever o alinhamento da ulna, depois procurar interposição (ligamento anular).",
          "Depois da ulna: coronoide, cabeça do rádio (fixar ou substituir — preservar a articulação radioumeral) e reparo do LCL; testar estabilidade na radioscopia (ELBOW18 cap. 12).",
          "Fratura da ulna com cabeça do rádio fraturada pode esconder subluxação ulnoumeral sutil e evoluir para luxação refratária (AAOSCOT16 cap. 26).",
          "Perguntas antes de planejar (PURCCS): quanto da ulna está lesada? Só a radioumeral ou também a radioulnar proximal? Rádio fraturado? Radioulnar distal/membrana? Luxação ulnoumeral? (ELBOW18 cap. 12).",
          "Série de 39 fraturas-luxações tratadas pelo algoritmo PURCCS: MEPS 91,2; DASH 14,9; m-ASES 83,9 (ELBOW18 cap. 12).",
        ],
        figs: ["ELBOW18 Fig. 12.10"],
      },
      {
        t: "Coronoide — decisão e técnica",
        itens: [
          "Ponta (O'Driscoll 1 / Regan-Morrey I) no contexto de IRPL/tríade: tratar junto da tríade — sutura transóssea (laço passando pela cápsula anterior) por via lateral após retirar os fragmentos da cabeça; fragmento maior → fios rosqueados ou parafusos (ELBOW18 cap. 12).",
          "Ponta isolada sem desvio (menos de 50% do coronoide): tipoia a 90° por 4 semanas, depois ADM (ELBOW18 cap. 18).",
          "FAM subtipo 1 (pequena): reparo do LCL isolado pode bastar (Pollock, biomecânico). Subtipos 2 e 3: redução anatômica e fixação da FAM + reparo do LCL — a faceta é contraforte contra o varo e garante congruência (Pollock; Park; ELBOW18 cap. 12).",
          "FAM não tratada, mesmo pequena, com LCL lesado: o espaço ulnoumeral lateral abre sob varo gravitacional, sobrecarrega a face medial incongruente e leva a artrose ulnoumeral medial precoce (ELBOW18 cap. 12).",
          "Se continuar instável após fixar a FAM e reparar o LCL: procurar lesão oculta do LCM (sobretudo no subtipo 2) (Park; ELBOW18 cap. 12); persistindo instabilidade ou fixação precária → fixador dinâmico articulado.",
          "Vias mediais: Hotchkiss “por cima” (split do flexor-pronador à frente do flexor ulnar do carpo) ou split do flexor ulnar do carpo; FAM grande → elevar toda a massa flexo-pronadora a partir da borda posteromedial da ulna; também possível pelo leito do nervo ulnar (AAOSCOT16 cap. 29). Isolar o ulnar antes.",
          "Implantes: fios finos rosqueados de posterior para anterior (técnica preferida de Giannicola, minimamente invasiva), parafusos, sutura transóssea, miniplacas de suporte pré-moldadas (exposição medial ampla ou cominuição) (ELBOW18 cap. 12).",
          "Coronoide insuficiente ou reabsorvido em casos tardios: enxerto com a cabeça do rádio ressecada moldada ao coronoide (AAOSCOT16 cap. 29).",
          "Base (O'Driscoll 3): faz parte da transolecraniana — fixar pela via posterior junto da ulna.",
          "Artroscopia: ponta do coronoide pode ser fixada por via artroscópica; FAM exige via aberta medial (AAOSCOT16 cap. 7).",
        ],
        figs: ["ELBOW18 Fig. 12.5", "ELBOW18 Fig. 12.6"],
      },
      {
        t: "Instabilidade rotatória posteromedial em varo",
        itens: [
          "Mecanismo: varo + carga axial com antebraço pronado (Sanchez-Sotelo) → fratura da FAM; se a força continua, o LCL rompe e o cotovelo subluxa ou luxa (ELBOW18 cap. 12).",
          "Frequentemente subestimada: RX quase normal, cabeça do rádio íntegra; a TC mostra a FAM.",
          "Abordagem escolhida pelo tamanho do fragmento e pela presença (inconstante) de lesão do LCL — diferente da IRPL, em que o LCL está sempre rompido e se começa pela via lateral (ELBOW18 cap. 12).",
          "Pós-operatório: proteger contra varo e gravidade; órtese articulada por 6 semanas se necessário; evitar elevar o ombro em rotação interna; limitar a extensão (30°–40°) nas primeiras 4 semanas para não carregar o coronoide anterior (ELBOW18 cap. 12).",
          "FAM não reconhecida é causa clássica de luxação refratária: cotovelo tende a luxar com abdução do ombro (carga em varo) (AAOSCOT16 cap. 26).",
        ],
      },
      {
        t: "Complicações",
        itens: [
          "Material sintomático (sobretudo banda de tensão) e necessidade de retirada.",
          "Rigidez e ossificação heterotópica; neuropatia ulnar.",
          "Perda de redução da ulna (Monteggia posterior com placa mal posicionada) e subluxação residual ulnoumeral/radiocapitelar.",
          "Instabilidade persistente por coronoide ou LCL não tratados → artrose precoce.",
          "Pseudartrose da ulna proximal (sem sinais de consolidação após meses, muitas vezes revelada por quebra ou soltura do material): dolorosa e instável. Pode ser estável e pouco sintomática por conexão fibrosa — operar só se houver sintomas ou desalinhamento (AAOSCOT16 cap. 29).",
          "Tratamento da pseudartrose: tratar infecção antes; fixar coronoide e ligamentos primeiro, depois placa na ulna (técnica push-pull ou fixador para recuperar comprimento e alinhamento), enxerto autólogo; placa de compressão dinâmica de contato limitado pode ser preferível à bloqueada (excesso de rigidez), salvo osso ruim; fixador articulado se a estabilidade ulnoumeral for precária. Séries pequenas, retrospectivas: consolidação na maioria, mas com perda de ADM; complicações — osso heterotópico, neuropatia ulnar, material sintomático (AAOSCOT16 cap. 29).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Base deste ponto",
        texto:
          "As fontes enviadas não trazem capítulo dedicado à fratura isolada do olécrano (classificação de Mayo, indicações e técnica de banda de tensão × placa) nem descrição detalhada da Monteggia do adulto pela classificação de Bado. Esses pontos foram escritos com o essencial consolidado, sem números. O ELBOW18 cobre a reabilitação por tipo de fixação (cap. 18) e as fraturas-luxações da ulna proximal pela classificação PURCCS (cap. 12); o AAOSCOT16 cobre a pseudartrose da ulna proximal (cap. 29) e o risco de luxação refratária (cap. 26).",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "diverge",
        tema: "Fixar ou não a ponta do coronoide",
        texto:
          "Alguns autores citados no ELBOW18 (cap. 12) dispensam a fixação de fragmentos pequenos; os autores do capítulo fixam sempre que possível, lembrando que a importância depende do ângulo de cobertura da incisura sigmoide. O AAOSCOT16 (cap. 26) afirma que fragmentos pequenos da ponta não exigem reparo, mas fragmentos grandes, sim. Ver também o tema da tríade terrível.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "concorda",
        tema: "Faceta anteromedial",
        texto:
          "ELBOW18 (caps. 12 e 18) e AAOSCOT16 (caps. 7 e 26) concordam: a fratura da faceta anteromedial associa-se a instabilidade em varo, precisa de TC para ser vista e, exceto a menor, exige fixação por via medial além do reparo do LCL.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
    ],
    manejo: [
      "Testar extensão ativa contra gravidade (aparelho extensor) e examinar punho, antebraço e nervo ulnar.",
      "RX AP e perfil verdadeiro do cotovelo; conferir a linha radiocapitelar; RX de antebraço e punho se houver dor distal.",
      "TC 2D/3D sempre que houver luxação, fratura do coronoide, cominuição ou fratura da cabeça do rádio.",
      "Classificar: olécrano isolado (Mayo) × transolecraniana × Monteggia-like (PURCCS A/B) × coronoide (O'Driscoll).",
      "Tala axilopalmar com alinhamento provisório; nas lesões ósseas graves não insistir na redução no PS.",
      "Olécrano transverso simples → banda de tensão; cominutivo/oblíquo/instável → placa; idoso frágil com fragmento pequeno → excisão e avanço do tríceps.",
      "FAM (exceto subtipo 1) → fixação medial + LCL; ponta no contexto de tríade → protocolo da tríade.",
      "Rever com RX semanais nas primeiras 3 semanas: incongruência ou “sinal da queda” → reavaliar e reoperar cedo.",
    ],
    orientacoes: {
      conservador: [
        "Olécrano sem desvio: imobilização curta e mobilização protegida, sem flexão forçada nem extensão contra resistência até consolidar.",
        "Coronoide da ponta sem desvio: tipoia a 90° por 4 semanas, depois ADM progressiva (ELBOW18 cap. 18).",
        "RX semanais nas primeiras semanas para flagrar desvio ou subluxação.",
      ],
      posop: [
        "Banda de tensão: extensão ativa cautelosa permitida — a tração do tríceps vira compressão articular (ELBOW18 cap. 18).",
        "Placa em fratura cominutiva: evitar extensão ativa; só mobilização passiva da extensão nas primeiras semanas (ELBOW18 cap. 18).",
        "Fixação frágil: flexão limitada a cerca de 100°, ganhando 10° por semana (ELBOW18 cap. 18).",
        "Excisão do fragmento e avanço do tríceps: imobilizar a 45° de extensão por 4 semanas, depois ganhar 10° de flexão por semana (ELBOW18 cap. 18).",
        "Coronoide fixado: órtese com extensão limitada a 40°–60° no início, liberando 10° por semana; tipoia por 4–6 semanas; prono-supinação segura com cotovelo a 90°; sem fortalecimento por 8–10 semanas; se o fragmento era maior que 50%, evitar varo (abdução do ombro) por ao menos 1 mês (ELBOW18 cap. 18).",
        "FAM: órtese articulada por 6 semanas se necessário, extensão limitada a 30°–40° nas primeiras 4 semanas, exercícios em decúbito dorsal com ombro a 90° (ELBOW18 cap. 12).",
        "Pseudartrose operada: tala posterior por 2 semanas; ADM ativa assim que possível (decúbito dorsal se houver dúvida de estabilidade); passiva suave com 4 semanas; fortalecimento só com consolidação radiográfica (AAOSCOT16 cap. 29).",
      ],
      fisioterapia: [
        "Exercícios de ADM em decúbito dorsal com ombro fletido a 90° (“overhead”): o tríceps passa a estabilizar e a gravidade comprime a articulação.",
        "Punho, mão e ombro desde o início, sem rotação extrema do ombro.",
        "Força de flexores/extensores do cotovelo só após consolidação e liberação.",
      ],
      pode: [
        "Mexer dedos, punho e ombro desde o primeiro dia.",
        "Girar o antebraço com o cotovelo dobrado a 90°.",
        "Atividades leves da vida diária dentro do arco liberado.",
      ],
      naoPode: [
        "Apoiar o peso do corpo no cotovelo ou fazer extensão contra resistência antes da liberação.",
        "Abduzir o braço com o cotovelo estendido (varo) após fixação da faceta anteromedial ou reparo do LCL.",
        "Forçar flexão além do limite liberado após fixação do olécrano.",
        "Ignorar sensação de “estalo/deslocamento” ou dor nova — avisar (sinal de subluxação).",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 10 (Elbow Dislocation and Instability Classification — estabilizadores)" },
      { f: "ELBOW18", ref: "cap. 12 (Complex Elbow Instability — coronoide, FAM, PURCCS)" },
      { f: "ELBOW18", ref: "cap. 18 (Articular Fractures — reabilitação de olécrano e coronoide)" },
      { f: "AAOSCOT16", ref: "cap. 7 (Arthroscopic Reduction and Internal Fixation of Elbow Fractures)" },
      { f: "AAOSCOT16", ref: "cap. 25 (Radial Head Excision and Prosthetic Replacement — fragmento coronoide no RX)" },
      { f: "AAOSCOT16", ref: "cap. 26 (Treatment of Refractory Elbow Dislocation)" },
      { f: "AAOSCOT16", ref: "cap. 29 (Nonunion of the Proximal Ulna)" },
    ],
  },

  // ───────────────────────────── 4. LUXAÇÃO DO COTOVELO / TRÍADE TERRÍVEL ─────────────────────────────
  {
    id: "oc-luxacao-cotovelo",
    regiao: "ombro-cotovelo",
    aba: "trauma",
    grupo: "Cotovelo — luxações",
    titulo: "Luxação do cotovelo simples e complexa (tríade terrível)",
    resumo:
      "A luxação simples (só partes moles) é quase sempre conservadora: redução sob sedação, teste de estabilidade e mobilização precoce em arco seguro, evitando imobilizar mais de 3 semanas. A tríade terrível (luxação + cabeça do rádio + coronoide) é cirúrgica e segue protocolo sistemático: coronoide/cápsula anterior, cabeça do rádio (fixar ou substituir), LCL; LCM e fixador articulado só se persistir instabilidade. O maior risco nas primeiras semanas é a subluxação não reconhecida.",
    tags: ["luxação do cotovelo", "luxação simples", "tríade terrível", "IRPL", "LCUL", "LCM", "fixador articulado", "sinal da queda", "luxação refratária", "rigidez"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Segunda articulação mais luxada no adulto (após o ombro) e a primeira na criança; 10% a 25% das lesões do cotovelo; idade média de 30 anos; homens 2 a 2,5 vezes mais (ELBOW18 cap. 11).",
          "Incidência da luxação simples: 2,65 por 100.000 pessoas-ano em Ontário (16 anos ou mais) e 5,21–6,1 por 100.000 em outros estudos; cerca de 40% no esporte (ELBOW18 cap. 11).",
          "Simples: só partes moles (pequenas avulsões admitidas) e estável em toda a ADM após a redução. Complexa: com fratura de cabeça do rádio, coronoide ou olécrano (ELBOW18 caps. 10 e 11).",
          "Direção: posterior/posterolateral em quase todas; anterior, medial, lateral e divergente são raras e de alta energia (ELBOW18 cap. 11).",
          "Instabilidade complexa: resultados insatisfatórios em 33% a 44% e revisão em 26% a 55% nas séries históricas — causa principal de falha é diagnóstico incompleto (ELBOW18 cap. 12).",
        ],
      },
      {
        t: "Mecanismo e fisiopatologia",
        itens: [
          "Queda com a mão espalmada: carga axial + valgo + supinação do antebraço (o corpo gira sobre a mão fixa) → mecanismo de IRPL (O'Driscoll) (ELBOW18 caps. 10 e 11).",
          "Círculo de Horii (O'Driscoll), de lateral para medial: estágio 1 — ruptura do LCUL (subluxação posterolateral); estágio 2 — cápsula anterior e posterior (luxação incompleta, coronoide “empoleirado” na tróclea); estágio 3A — tudo menos a banda anterior do LCM (pivô da luxação); 3B — LCM completo; 3C — desinserção de todas as partes moles do úmero distal, incluindo origens flexo-pronadora e extensora (ELBOW18 caps. 10 e 11).",
          "Há também mecanismo inverso, de medial para lateral, por compressão axial em valgo (ELBOW18 cap. 10).",
          "Tríade terrível (Hotchkiss, 1996): luxação posterior + fratura da cabeça do rádio + fratura do coronoide anterior; compressão e valgo fraturam coronoide e cabeça, a supinação arranca o LCL; o LCM está roto em cerca de 60% (ELBOW18 cap. 12).",
          "Nas instabilidades complexas, o LCL está lesado em 96% (lesão complexa em 57%), o LCM em cerca de 45% e a cápsula posterolateral em 66%; a lesão do LCL é quase sempre proximal (avulsão do epicôndilo) (Giannicola, 47 casos; ELBOW18 cap. 12).",
        ],
        figs: ["ELBOW18 Fig. 10.5", "ELBOW18 Fig. 11.1", "ELBOW18 Fig. 12.2"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Inspeção: antebraço encurtado, fletido, olécrano saliente; triângulo olécrano-epicôndilos desfeito comparado ao outro lado; equimose medial ou lateral sugere o lado lesado (ELBOW18 cap. 11).",
          "Neurovascular antes e depois da redução — lesão neurológica em cerca de 20%, sobretudo ulnar (ELBOW18 cap. 11). Mediano pode ficar encarcerado; artéria braquial pode sofrer espasmo, lesão intimal ou ruptura.",
          "Examinar punho e ombro (lesões associadas em quase 20% das instabilidades complexas) (ELBOW18 cap. 12).",
          "RX antes da redução (escolher a manobra, não desviar fraturas) e depois (congruência).",
          "Sinal da inclinação (“tilt”): abertura sutil do intervalo tróclea-incisura no perfil verdadeiro. Sinal da queda (“drop sign”): distância ulnoumeral maior que 4 mm no perfil sem estresse → instabilidade residual (ELBOW18 cap. 11).",
          "Radioscopia após redução: estresse em varo e valgo a 0°, 30°, 60° e 90° de flexão; pivot-shift; gaveta rotatória posterolateral (ELBOW18 cap. 11).",
          "Testes tardios para IRPL: pivot-shift lateral, gaveta posterolateral, “table-top relocation” (apreensão por volta de 40° de flexão), levantar da cadeira empurrando com os braços em supinação (ELBOW18 cap. 11).",
          "RM: sensibilidade de 60% (80% na artro-RM) e especificidade de 100% para lesões ligamentares na luxação (Schwartz); o LCUL é difícil de individualizar — a IRPL é diagnóstico clínico/sob anestesia (ELBOW18 cap. 11). TC: obrigatória na complexa; na simples, para afastar lesão óssea.",
        ],
        figs: ["ELBOW18 Fig. 11.2", "ELBOW18 Fig. 11.6", "ELBOW18 Fig. 11.7", "ELBOW18 Fig. 11.8", "ELBOW18 Fig. 11.9"],
      },
      {
        t: "Luxação simples — redução e decisão",
        itens: [
          "Redução: relaxamento muscular é a chave; sedação ou anestesia geral (menos tração, menos risco de fraturar o coronoide); corrigir primeiro o desvio medial/lateral, tração longitudinal em flexão com antebraço supinado e só então alavancar o olécrano; polegar empurrando o olécrano/coronoide sobre a tróclea. Evitar tentativas repetidas (lesão condral) (ELBOW18 cap. 11).",
          "Luxação anterior ou divergente: reduzir no centro cirúrgico, com relaxamento e radioscopia (ELBOW18 cap. 10).",
          "Irredutível: interposição de partes moles, cabeça do rádio presa na fáscia do antebraço ou fragmento osteocondral — cirurgia (ELBOW18 caps. 10 e 11).",
          "Após reduzir: levar por toda a ADM e anotar o ângulo em que reluxa. Estável em toda a ADM → órtese de conforto e mobilização. Instável em extensão → testar em pronação; se estabilizar, órtese articulada em pronação total; ainda instável → bloquear a extensão final da órtese (ELBOW18 cap. 11).",
          "Bloqueio de extensão reduzido semanalmente, buscando extensão completa entre 3 e 6 semanas; RX após a primeira semana (subluxação tardia) (ELBOW18 cap. 11).",
          "Imobilização por mais de 3 semanas associa-se a contratura em flexão fixa (Mehlhoff; ELBOW18 cap. 11).",
          "Cirurgia na simples: irredutível; incapacidade de manter congruência mesmo abaixo de 90° de flexão (desinserção completa — estágio 3C) (ELBOW18 cap. 10); fragmentos ou estruturas neurovasculares encarceradas; atleta de alto nível que não pode perder a temporada (ELBOW18 cap. 11).",
          "Técnica: reinserção direta das avulsões proximais (âncora ou transóssea; Bunnell ancorado ao epicôndilo); reparo artroscópico na IRPL aguda (sinal do “drive-through”); reconstrução com enxerto se o tecido for ruim; fixador articulado como alternativa (ELBOW18 cap. 11).",
        ],
        figs: ["ELBOW18 Fig. 11.5", "ELBOW18 Fig. 11.14", "ELBOW18 Fig. 11.15"],
      },
      {
        t: "Tríade terrível — protocolo cirúrgico sistemático",
        itens: [
          "Hoje cirúrgica na grande maioria; conservador só se, após redução, o cotovelo for estável e as fraturas pequenas e sem desvio (Chan, Guitton e Ring; ELBOW18 cap. 12).",
          "Via: incisão posterior global (acesso lateral e medial pela mesma pele) ou lateral com medial suplementar. Lateralmente, Kocher — muitas vezes a própria lesão do LCL e do extensor comum abre o caminho (ELBOW18 cap. 12; AAOSCOT16 cap. 25).",
          "1) Coronoide/cápsula anterior primeiro — por lateral, após retirar os fragmentos da cabeça: fragmento pequeno (Regan-Morrey I) → sutura transóssea com a cápsula anterior; fragmento fixável → fios rosqueados ou parafusos de posterior para anterior; se a cabeça for pouco fraturada e o coronoide mal visível → via medial (ELBOW18 cap. 12).",
          "2) Cabeça do rádio: fixar (até três fragmentos, fixação estável) ou substituir; ressecção sem prótese praticamente nunca na tríade (ELBOW18 caps. 12 e 13).",
          "3) Complexo colateral lateral: reparo sempre — âncora perpendicular à origem no epicôndilo com pontos Mason-Allen modificados; lesão intrassubstancial com sutura lado a lado; cápsula posterolateral e ancôneo reinseridos (ELBOW18 cap. 12).",
          "4) Testar na radioscopia: alguns autores aceitam estabilidade se o cotovelo estende até 45° sem luxar nem alargar (sem sinal da queda no sagital ou da cunha negativa no frontal); os autores do ELBOW18 querem extensão quase completa sem instabilidade (ELBOW18 cap. 12).",
          "5) LCM: reparar se persistir instabilidade após o reparo lateral, ou se a face medial já estiver exposta por outro motivo (ELBOW18 cap. 12).",
          "6) Fixador externo articulado: se continuar instável após o LCM, se a osteossíntese for instável ou o reparo ligamentar precário — permite mobilização precoce protegendo as reconstruções (ELBOW18 cap. 12).",
          "7) Se ao final as articulações ulnoumeral e radioumeral não estiverem congruentes, refazer todos os passos (ELBOW18 cap. 12).",
          "Fechamento: dreno intra-articular e subcutâneo; tala nas primeiras 48 horas em máxima extensão estável (evita sangramento anterior e contratura em flexão) (ELBOW18 cap. 12).",
        ],
        figs: ["ELBOW18 Fig. 12.3", "ELBOW18 Fig. 12.7", "ELBOW18 Fig. 12.8", "AAOSCOT16 cap. 7 Fig. 1"],
      },
      {
        t: "Instabilidade residual e luxação refratária",
        itens: [
          "Cotovelo de risco para reluxação: alta energia com grande desvio (úmero distal desnudado), fratura da faceta anteromedial do coronoide, tríade terrível, variantes de Monteggia com fratura da cabeça do rádio; fatores do paciente: obesidade (abdução do ombro gera varo; tala ineficaz) e politrauma (AAOSCOT16 cap. 26).",
          "As 3 primeiras semanas exigem vigilância: RX em perfil bem posicionado (perfil com o paciente em pé evita a posição em varo), radioscopia se necessário (AAOSCOT16 cap. 26).",
          "Sinais de luxação iminente: paciente relata “mudança de posição” ou dor mecânica nova; perda de alinhamento na RX (sinal da queda); trilhamento articular irregular (AAOSCOT16 cap. 26).",
          "Subluxação com fragmento pequeno da ponta e sem outra instabilidade óssea: às vezes basta mais flexão — tala termoplástica a cerca de 115° com congruência confirmada, protocolo overhead por 2–3 semanas e depois sentado (AAOSCOT16 cap. 26).",
          "Não resolvendo: reoperar cedo — reavaliar fraturas, enxertar/aumentar reparos, fixador articulado (eixo) ou estático, eventualmente pinagem transarticular. Adiar só aumenta a rigidez (AAOSCOT16 cap. 26).",
          "Órteses articuladas comerciais com bloqueio de extensão não garantem a redução (AAOSCOT16 cap. 26).",
          "Luxação refratária = cotovelo que repousa subluxado, irredutível incruentamente, em geral após 2–3 semanas — diferente da IRPL recorrente, em que o cotovelo está reduzido e subluxa de forma intermitente (AAOSCOT16 cap. 26).",
          "Após 2–3 semanas: não tentar redução fechada; liberação aberta, retirada de fibrose, reparo ligamentar/ósseo e fixador. Entre 6 e 12 semanas: capsulectomia ampla, liberar ulnar, mediano e radial, elevar o tríceps; coronoide medial ausente → aceitar contratura planejada em flexão de 30°–40° para ganhar arco estável de cerca de 100°. Após 6–12 meses a cartilagem raramente é viável → artroplastia de interposição ou ATC (AAOSCOT16 cap. 26).",
          "Idoso/frágil: ATC constrita pode ser a melhor solução — decidir antes de colocar fixador (infecção no trajeto dos pinos atrasa a ATC) (AAOSCOT16 cap. 26).",
        ],
        figs: ["AAOSCOT16 cap. 26 Fig. 3", "AAOSCOT16 cap. 26 Fig. 5"],
      },
      {
        t: "Complicações",
        itens: [
          "Rigidez (sobretudo perda de extensão): órtese e fisioterapia nos primeiros 6 meses; liberação capsular (aberta lateral ou artroscópica, com aderências posteriores e eventual descompressão do ulnar) se a limitação for de 30° ou mais (ELBOW18 cap. 11).",
          "Ossificação heterotópica nos colaterais e na cápsula anterior: fatores de risco — tempo entre trauma e cirurgia e dias de imobilização; profilaxia com AINE (indometacina) ou radioterapia (ELBOW18 cap. 11).",
          "Neuropatia ulnar aguda ou tardia (fibrose/ossificação no túnel cubital).",
          "Síndrome compartimental do antebraço, sobretudo com lesão vascular: medir pressões se houver suspeita; fasciotomia anterior com secção do lacerto fibroso (ELBOW18 cap. 11).",
          "Corpos livres osteocondrais (epicôndilo medial avulsionado ou fragmento articular) — fixar ou remover (ELBOW18 cap. 11).",
          "Instabilidade crônica (IRPL recorrente) e artrose pós-traumática.",
          "Tríade terrível (meta-análise de 312 casos, Chen): reoperação de 0% a 54,5% (média 22,4%) — material, rigidez, instabilidade e neuropatia ulnar; sem reoperação, OH em 12,5% e artrose em 11,2% (ELBOW18 cap. 12).",
        ],
      },
      {
        t: "Resultados e prognóstico",
        itens: [
          "Luxação simples: prognóstico em geral bom com tratamento funcional (ELBOW18 cap. 10).",
          "Tríade terrível: resultados funcionais geralmente satisfatórios — MEPS médio de 78 a 95, Broberg-Morrey de 76 a 90, DASH de 9 a 31 — mas complicações frequentes (Chen; ELBOW18 cap. 12).",
          "Instabilidade complexa operada (76 pacientes): 70% recuperaram arco funcional (extensão-flexão 30°–130°, prono-supinação 50°–50°) entre 3 e 6 meses e cerca de 80% ao fim do 1º ano; a flexão é a mais lenta (ELBOW18 cap. 12).",
          "Após 2 semanas de gesso, recuperar flexo-extensão passiva quase completa em 1 mês prediz bom resultado; se não, considerar cirurgia. No jovem atleta, esperar mais de 60 dias com ADM muito restrita é contraproducente (ELBOW18 cap. 11).",
        ],
        figs: ["ELBOW18 Fig. 12.12"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Fixação do coronoide pequeno na tríade",
        texto:
          "Os autores do ELBOW18 (cap. 12) fixam o coronoide sempre que possível — a relevância do fragmento pequeno depende do ângulo de cobertura da incisura sigmoide, muito variável. O AAOSCOT16 (cap. 26) afirma que fragmentos pequenos da ponta não precisam de reparo e que só os grandes pedem fixação; o caso ilustrativo do mesmo capítulo, porém, mostra subluxação pós-operatória para dentro do defeito de um coronoide não reparado.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "diverge",
        tema: "Critério de estabilidade intraoperatória",
        texto:
          "Alguns autores consideram suficiente o cotovelo que estende até 45° sem luxar nem alargar; o grupo de Giannicola (ELBOW18 cap. 12) exige extensão quase completa sem instabilidade antes de dispensar o reparo medial ou o fixador.",
        fontes: ["ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "Mobilização precoce × imobilização de 3–4 semanas",
        texto:
          "ELBOW18 (caps. 11 e 12) defende mobilização em poucos dias, com imobilização além de 3 semanas ligada à contratura. O mesmo cap. 12 reconhece que parte dos cirurgiões imobiliza 3–4 semanas após reconstruções complexas por medo de reluxação ou falha da síntese, aceitando rigidez extrínseca. O AAOSCOT16 (cap. 26) prioriza a vigilância da congruência nas 3 primeiras semanas e a flexão maior quando há subluxação.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "concorda",
        tema: "Posição do antebraço",
        texto:
          "ELBOW18 (caps. 11, 12, 13, 15 e 18) e AAOSCOT16 (cap. 26) concordam: LCL lesado ou reparado → pronação; LCM deficiente → supinação; ambos lesados → neutro; e exercícios em decúbito dorsal com ombro a 90° (overhead), que convertem a distração gravitacional em compressão.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
    ],
    manejo: [
      "Exame neurovascular (ulnar e mediano) e de punho e ombro antes de tudo; registrar.",
      "RX AP e perfil antes de reduzir; procurar cabeça do rádio, coronoide e olécrano.",
      "Reduzir sob sedação adequada, com antebraço supinado, corrigindo o desvio lateral e tracionando em flexão; uma tentativa bem feita, não várias.",
      "Após reduzir: testar a ADM e anotar o ângulo de reluxação; testar em pronação; RX pós-redução (sinal da queda).",
      "Simples e estável: órtese articulada, mobilização a partir do 3º dia, RX com 1 semana; extensão completa em 3–6 semanas.",
      "Qualquer fratura associada ou instabilidade: TC 2D/3D e planejar cirurgia (tríade → protocolo coronoide → cabeça → LCL → LCM/fixador se necessário).",
      "Revisões semanais nas 3 primeiras semanas com perfil verdadeiro; sinal da queda ou dor mecânica nova → agir já.",
      "Perda de extensão de 30° ou mais após 6 meses de reabilitação → discutir liberação.",
    ],
    orientacoes: {
      conservador: [
        "Órtese funcional/articulada em vez de gesso; mobilização passiva pelo terapeuta a partir do 3º–4º dia, recolocando a órtese ao fim da sessão (ELBOW18 cap. 11).",
        "Posição: pronação para lesão lateral (LCUL), supinação para lesão medial; se a posição extrema doer demais, posição intermediária (ELBOW18 cap. 11).",
        "Sem estímulo dos extremos de ADM nos primeiros 30 dias; flexão além de 90° pode tensionar o ligamento lesado (Bernas; ELBOW18 cap. 11).",
        "Destaques de reabilitação (ELBOW18 cap. 11): órtese por 15–20 dias; passiva a partir do 3º dia; exercícios autoassistidos e por gravidade no 10º dia; piscina no 35º; fortalecimento dos depressores da cabeça umeral no 45º; musculatura epicondiliana e epitroclear com 60–70 dias (excêntrico primeiro); gesto esportivo com cerca de 90 dias.",
        "Luxação anterior: evitar extensão completa nos primeiros 30 dias e enfatizar o fortalecimento dos flexores (bíceps) (ELBOW18 cap. 11).",
      ],
      posop: [
        "Instabilidade complexa: tala nas primeiras 48 horas; drenos retirados com 48 horas; órtese articulada por 45 dias; luva compressiva por 3–4 semanas (ELBOW18 cap. 12).",
        "Fixador articulado: travado em extensão por 48 horas, depois liberado; retirado com 6–7 semanas (ELBOW18 cap. 12).",
        "Fases (ELBOW18 cap. 12): aguda 0–6 semanas (até consolidar); subaguda 6–12 semanas; funcional após 3 meses.",
        "Passiva na primeira semana; ativa-assistida após a 1ª semana; ativa após a 2ª; nas primeiras 3–4 semanas exercícios em decúbito dorsal com o ombro fletido a 90° (overhead).",
        "Coronoide anterior reparado com sutura transóssea: extensão limitada a 30° nos primeiros 25 dias (ELBOW18 cap. 12).",
        "Antebraço por 4–6 semanas: pronação se o LCL está fraco; supinação se o LCM está deficiente ou não reparado; neutro se ambos reparados; rotação completa liberada a 90° de flexão (ELBOW18 cap. 12).",
        "Órtese retirada após a 6ª semana; alongamento, fortalecimento e exercícios funcionais após a 12ª semana e a consolidação; dirigir com 8–10 semanas (ELBOW18 cap. 12).",
        "Após reconstrução ligamentar isolada: órtese 2–3 semanas, passiva no 3º dia, ativa a 90° no 10º dia, piscina no 35º, depressores da cabeça umeral no 45º, epicondilianos excêntricos no 70º e concêntricos 3 semanas depois, propriocepção a partir do 80º dia (ELBOW18 cap. 11).",
      ],
      fisioterapia: [
        "Fisioterapia assistida frequente (os autores do ELBOW18 cap. 12 fazem 5 vezes por semana, 1 hora) e programa domiciliar de várias sessões diárias; manter por pelo menos 6 meses — é quando ocorre o maior ganho.",
        "Drenagem (desfiladeiro torácico superior) e mobilização escapular para reduzir edema e hematoma (ELBOW18 cap. 11).",
        "Ancôneo: contração prolongada contra resistência elástica leve em pronação — estabilizador dinâmico lateral.",
        "Fortalecimento sem varo/valgo; depois pliometria, excêntricos e gesto esportivo; core e escápula em paralelo.",
        "Mobilizações articulares (Maitland/Mulligan) proibidas no cotovelo instável.",
      ],
      pode: [
        "Mover dedos, punho e ombro desde o início.",
        "Exercícios deitado com o braço apontado para o teto (overhead), conforme ensinado.",
        "Girar o antebraço com o cotovelo a 90°.",
        "Dirigir a partir de 8–10 semanas nas lesões complexas, sem elevar e rodar internamente o ombro (ELBOW18 cap. 12).",
      ],
      naoPode: [
        "Abduzir e rodar internamente o ombro com o cotovelo estendido nas primeiras 4–6 semanas (varo sobre o LCL e a faceta anteromedial).",
        "Fazer exercícios sentado com o braço pendente nas primeiras semanas se houve instabilidade (a gravidade distrai a articulação).",
        "Forçar a extensão final antes da liberação; tirar a órtese fora dos exercícios.",
        "Ignorar estalo, sensação de “sair do lugar” ou dor nova — avisar no mesmo dia.",
        "Voltar a esporte de contato ou trabalho braçal antes da liberação (em geral não antes de 3 meses nas complexas).",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 10 (Elbow Dislocation and Instability Classification)" },
      { f: "ELBOW18", ref: "cap. 11 (First Episode of Dislocation and Simple Instability: Management and Rehabilitation)" },
      { f: "ELBOW18", ref: "cap. 12 (Complex Elbow Instability: Treatment and Rehabilitation)" },
      { f: "ELBOW18", ref: "cap. 13 (Radial Head Fracture — conduta na tríade)" },
      { f: "AAOSCOT16", ref: "cap. 7 (Arthroscopic Reduction and Internal Fixation of Elbow Fractures)" },
      { f: "AAOSCOT16", ref: "cap. 25 (Radial Head Excision and Prosthetic Replacement — via lateral na luxação)" },
      { f: "AAOSCOT16", ref: "cap. 26 (Treatment of Refractory Elbow Dislocation and Detection of the Elbow at Risk)" },
    ],
  },
];
