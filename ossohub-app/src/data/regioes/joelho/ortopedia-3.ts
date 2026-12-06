import type { TemaRegiao } from "../types";

export const JOELHO_ORTO_3: TemaRegiao[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. PATELOFEMORAL
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "j-patelofemoral",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Patelofemoral",
    titulo: "Dor e instabilidade patelofemoral",
    resumo:
      "A instabilidade patelar objetiva quase sempre tem pelo menos um fator anatômico (displasia troclear, TA-GT aumentada, inclinação patelar, patela alta) somado à insuficiência do LPFM. O primeiro episódio é tratado em regra de forma conservadora; na luxação recorrente, a cirurgia é 'à la carte': reconstrução do LPFM e correção óssea de cada fator acima do limite.",
    tags: ["luxação da patela", "LPFM", "displasia troclear", "Dejour", "TA-GT", "patela alta", "osteotomia da TAT", "trocleoplastia", "Fulkerson", "Schöttle"],
    secoes: [
      {
        t: "Conceitos-chave e espectro clínico",
        itens: [
          "Luxação = perda total de contato entre patela e tróclea; subluxação = perda parcial.",
          "Grupos de H. Dejour: instabilidade patelar objetiva (≥1 luxação verdadeira; sempre há ao menos uma anomalia anatômica, exceto raras luxações puramente traumáticas); instabilidade patelar potencial (dor + anomalias, sem luxação prévia); síndrome da patela dolorosa (dor sem anomalia objetiva — em geral fora do espectro da instabilidade).",
          "O LPFM é o principal contentor de partes moles contra a translação lateral na flexão inicial (0–30°), quando ocorre a maioria das luxações sem contato; em flexão maior, quem contém é a congruência óssea troclear.",
          "Mesmo com anatomia desfavorável, a luxação raramente ocorre com LPFM competente — por isso a reconstrução do LPFM isolada estabiliza a maioria dos casos leves.",
          "Lesão condral é muito frequente: até 95% dos primeiros episódios e 96% dos recorrentes têm algum dano na cartilagem patelar (maioria fissuras, poucas lesões osteocondrais graves).",
        ],
      },
      {
        t: "Fatores anatômicos de instabilidade (H. Dejour, 1994)",
        tabela: {
          cab: ["Fator", "O que é", "Limite usado"],
          linhas: [
            ["Displasia troclear", "Tróclea rasa, plana ou convexa; perde a guia óssea. Fator mais associado (até 96% dos pacientes com instabilidade objetiva)", "Sinal do cruzamento em perfil verdadeiro (96% dos luxadores × 3% dos controles)"],
            ["TA-GT excessiva", "Resume o valgo e a torção (anteversão femoral, torção tibial externa) do aparelho extensor", "> 20 mm na TC (média normal 12 mm em extensão; 56% dos luxadores > 20 mm)"],
            ["Inclinação patelar", "Báscula lateral da patela em relação aos côndilos posteriores; resultado de tróclea, retináculo lateral tenso e contenção medial insuficiente", "> 20° na TC sem contração do quadríceps (83% dos luxadores na série original)"],
            ["Patela alta", "A patela engaja na tróclea mais tarde na flexão (normal ~20°), ampliando o arco 'livre'", "Caton-Deschamps > 1,2"],
          ],
        },
        itens: [
          "Fatores secundários: anteversão femoral aumentada, torção tibial externa, geno recurvato, geno valgo (> 10° é anormal) e ruptura do LPFM.",
          "Na tróclea displásica, o sulco fica em média 3,2 mm anterior à linha da cortical femoral anterior (normal 0,8 mm posterior) — efeito 'anti-Maquet', que aumenta a pressão PF.",
        ],
        figs: ["INSALL Fig. 65.13", "INSALL Fig. 65.14", "INSALL Fig. 65.38", "INSALL Fig. 65.40"],
      },
      {
        t: "Classificação da displasia troclear (D. Dejour)",
        texto:
          "Baseada no perfil verdadeiro (côndilos posteriores sobrepostos) com três sinais — sinal do cruzamento, esporão supratroclear e duplo contorno — confirmada em corte axial (TC/RM). É mais reprodutível que a classificação original em três graus; cruzamento e esporão são os sinais mais confiáveis.",
        tabela: {
          cab: ["Tipo", "Perfil", "Axial", "Implicação"],
          linhas: [
            ["A", "Só sinal do cruzamento", "Tróclea rasa, ainda côncava e simétrica", "Displasia leve; não se opera a tróclea (tratar os outros fatores)"],
            ["B", "Cruzamento + esporão", "Tróclea plana ou convexa", "Boa indicação de trocleoplastia de aprofundamento se instabilidade alta"],
            ["C", "Cruzamento + duplo contorno, sem esporão", "Faceta lateral convexa, medial hipoplásica", "Sem proeminência; elevação da faceta lateral é a opção citada (sem consenso)"],
            ["D", "Cruzamento + esporão + duplo contorno", "Padrão em 'penhasco' entre as facetas", "Melhor indicação de trocleoplastia de aprofundamento"],
          ],
        },
        itens: [
          "RM/TC: ângulo do sulco > 145–150° é anormal; esporão supratroclear > 3 mm é sinal de displasia (MRIK).",
          "O perfil pode subestimar a gravidade em relação à RM; o perfil precisa ser realmente verdadeiro (fluoroscopia ajuda).",
        ],
        figs: ["INSALL Fig. 65.14", "MRIK Fig. 3 (Patellofemoral Instability)", "MRIK Fig. 4 (Patellofemoral Instability)"],
      },
      {
        t: "Medidas de imagem que decidem a conduta",
        tabela: {
          cab: ["Medida", "Como", "Valores"],
          linhas: [
            ["Caton-Deschamps", "Polo inferior da superfície articular patelar → ângulo anterossuperior da tíbia ÷ comprimento da superfície articular", "≤ 0,6 baixa; > 1,2 alta (INSALL). Mais fácil e útil no planejamento da distalização"],
            ["Insall-Salvati", "Comprimento do tendão patelar ÷ maior diâmetro da patela", "Normal ≈ 1; < 0,8 baixa; > 1,2 alta. Pouco confiável após Osgood-Schlatter"],
            ["Blackburne-Peel", "Perpendicular do platô ao polo inferior da superfície articular ÷ comprimento articular", "Normal 0,8; < 0,5 baixa; > 1,0 alta. Exige boa sobreposição dos platôs"],
            ["TA-GT", "TC (ou RM) axial; perpendiculares à linha bicondilar posterior pelo fundo do sulco e pela TAT", "≤ 15 mm normal; 15–20 indeterminado; > 20 mm patológico (MRIK). Corrigir para 10–15 mm"],
            ["Inclinação patelar", "Eixo transverso da patela × linha bicondilar posterior, sem contração", "> 20° anormal"],
            ["Comprimento do tendão patelar", "RM sagital (mais confiável que RX)", "> 52 mm: considerar tenodese associada à distalização"],
          ],
        },
        itens: [
          "TA-GT na RM e na TC não são intercambiáveis (a RM tende a medir menos); cautela ao indicar osteotomia só pela RM, sobretudo com tróclea muito displásica (sulco difícil de definir).",
          "TA-GT varia com o tamanho do joelho e a altura do paciente: o índice TA-GT/distância entrada troclear–TAT > 0,23 é patológico e ajuda nos casos entre 15 e 20 mm ou joelhos muito pequenos/grandes.",
          "Caton-Deschamps e Blackburne-Peel mudam após transferência da TAT; Insall-Salvati não (MRIK).",
        ],
        figs: ["INSALL Fig. 65.19", "INSALL Fig. 65.20", "INSALL Fig. 65.39", "INSALL Fig. 65.52"],
      },
      {
        t: "Diagnóstico clínico e RM da luxação aguda",
        itens: [
          "História: quantificar episódios de luxação verdadeira (orientam o tratamento); diferenciar falseio reflexo por dor de instabilidade objetiva.",
          "Exame: deslizamento (glide) em quadrantes comparado ao contralateral — frouxidão do LPFM; teste de inclinação — retináculo lateral tenso; apreensão; sinal do J na extensão terminal (indica esporão supratroclear e/ou patela alta); ângulo Q; rotações do quadril.",
          "Excluir instabilidade medial (rara, em geral iatrogênica): tratá-la com reconstrução do LPFM piora o quadro.",
          "RX: AP com carga, perfil verdadeiro a 30°, axial a 30–45°.",
          "RM aguda: edema ósseo (contusão) da borda medial-inferior da patela + face anterolateral do côndilo lateral (mais anterior e proximal que no padrão do LCA); LPFM roto, geralmente na inserção femoral; derrame/hemartrose (nível líquido-líquido); fragmentos osteocondrais (origem mais comum: faceta medial da patela).",
          "Até 75% das luxações transitórias passam despercebidas no primeiro atendimento — o padrão de edema na RM é a 'impressão digital' do evento e regride em meses.",
        ],
        figs: ["MRIK Fig. 12 (Patellofemoral Instability)", "MRIK Fig. 21 (Anterior aspect)"],
      },
      {
        t: "História natural e primeiro episódio",
        itens: [
          "Redeslocamento após tratamento conservador: 15–44%, maior em quem já tinha episódios prévios. Fithian: 17% de nova luxação em 2–5 anos após o primeiro episódio × ~50% quando já havia instabilidade prévia.",
          "Sintomas residuais (dor/falseio) em 30–50% após luxação primária, mesmo sem nova luxação.",
          "Conservador: imobilização curta (gesso, tala ou órtese, 2–6 semanas — duração ideal não definida), artrocentese da hemartrose, recuperação do ADM e fortalecimento do quadríceps.",
          "Contraindicação principal ao conservador: fragmento osteocondral desviado (fixar ou remover). Alguns reparam o LPFM agudo se houver grande lesão medial ou patela subluxada com joelho contralateral normal.",
          "Cirurgia no primeiro episódio: algumas séries mostram menos redeslocamento, mas metanálises não provam superioridade; pode haver pior função e mais artrose.",
        ],
      },
      {
        t: "Luxação recorrente — decisão cirúrgica 'à la carte'",
        texto:
          "O objetivo principal é evitar nova luxação; o resultado para dor é menos previsível. Corrigir cada fator acima do limite, em geral combinando partes moles e osso.",
        tabela: {
          cab: ["Achado", "Procedimento"],
          linhas: [
            ["LPFM insuficiente (praticamente todos)", "Reconstrução do LPFM"],
            ["TA-GT > 20 mm", "Medialização / anteromedialização da TAT (alvo 10–15 mm)"],
            ["Patela alta (CD > 1,2)", "Distalização da TAT até índice normal ± tenodese se tendão > 52 mm"],
            ["Displasia B ou D com esporão e sinal do J", "Trocleoplastia de aprofundamento + LPFM"],
            ["Retináculo lateral tenso (teste de inclinação)", "Liberação ou alongamento lateral — nunca isolada para instabilidade"],
            ["Valgo > 10° / torção grave", "OFD varizante ou osteotomia derrotativa (fêmur intertrocantérica; tíbia proximal à TAT)"],
          ],
        },
        itens: [
          "Candidato ideal ao LPFM isolado (INSALL cap. 68): tróclea normal ou Dejour A; TA-GT < 20 mm; Caton-Deschamps < 1,2 (ou Insall-Salvati < 1,3); inclinação < 20° ou sem retração lateral com a patela reduzida.",
          "Reparo do LPFM: reservado para avulsão bem definida (patelar ou femoral), sobretudo se já houver artrotomia para lesão osteocondral; âncoras + sutura são muito mais resistentes que sutura isolada. A reconstrução com enxerto é mais confiável.",
        ],
      },
      {
        t: "Reconstrução do LPFM — anatomia e técnica",
        itens: [
          "Camada 2 medial (com o LCM superficial). Inserção femoral mais constante: sela entre epicôndilo medial e tubérculo adutor — LaPrade: 1,9 mm anterior e 3,8 mm distal ao tubérculo adutor. Referências práticas: 10 mm proximal e 2 mm posterior ao epicôndilo, ou 4 mm distal e 2 mm anterior ao tubérculo adutor.",
          "Ponto de Schöttle (perfil verdadeiro na fluoroscopia): círculo de ~5 mm tocando a linha da cortical posterior do fêmur, entre a perpendicular que passa pelo início do côndilo medial na cortical posterior e a que passa pelo ponto mais posterior da linha de Blumensaat.",
          "Inserção patelar no terço superior da borda medial: 27% ± 10% do comprimento a partir do polo superior (Nomura) ou ponto médio a 41,1% (LaPrade). Manter a fixação acima da linha média da superfície articular. O ponto patelar influencia menos o comportamento do enxerto que o femoral.",
          "Enxerto: grácil ou semitendíneo livre (o grácil tem rigidez mais próxima do LPFM nativo); alternativas: quadríceps pediculado na patela, adutor magno, aloenxerto.",
          "Fixação patelar: âncoras ou dois túneis curtos e oblíquos (sem diferença clínica entre eles em série do cap. 68). Evitar túnel transversal atravessando toda a patela (fratura transversal desviada) e evitar romper a cortical anterior.",
          "Trajeto do enxerto: abaixo do VMO e da fáscia profunda, superficial à cápsula.",
          "Tensão: o enxerto é rédea, não tirante — ~2 N bastam para restaurar contato e trajetória. A patela não deve ser puxada medialmente; apenas não deve passar da borda lateral da tróclea.",
          "Erro femoral proximal deixa o enxerto tenso na flexão (dor anteromedial, perda de flexão, sobrecarga da faceta medial); erro distal deixa-o tenso na extensão. OPTEC: 5 mm proximal ou 3 mm de excesso de tensão já aumentam a força no enxerto e a pressão PF medial.",
          "Fazer o realinhamento distal antes de tensionar o LPFM. Testar isometria girando o enxerto em volta do fio-guia em ADM completo antes da fixação.",
          "Esqueleto imaturo: a origem anatômica do LPFM é distal à fise femoral, mas a fise curva pode enganar no perfil — confirmar em AP; preferir âncoras, alça no adutor ou no LCM, sem túnel profundo perto da fise.",
        ],
        figs: ["INSALL Fig. 68.4", "INSALL Fig. 68.5", "OPTEC Fig. 32.16", "OPTEC Fig. 32.18"],
      },
      {
        t: "Realinhamento distal — osteotomia da TAT",
        itens: [
          "Medialização (Elmslie-Trillat): desloca a TAT medialmente sem posteriorizá-la; reduz TA-GT anormal para 10–15 mm. Quanto mais profunda a tróclea, maior o risco de hipermedialização (impacto na faceta medial e dor); em tróclea plana, a medialização é mais tolerada.",
          "Anteromedialização (Fulkerson): osteotomia oblíqua longa, afunilada distalmente (ápice a 5–7 cm da TAT), com dobradiça distal; quanto mais íngreme o plano, mais anteriorização. Fios-guia a ≤ 60° (OPTEC) para não violar a cortical posterior. Anteriorização de 12–15 mm sem enxerto; fixação com dois parafusos bicorticais. Proteger artéria tibial anterior e nervo fibular profundo ao perfurar a cortical lateral/posterior.",
          "Distalização: indicada só com patela alta — sem ela causa patela baixa sintomática. Bloco descolado por completo, dois parafusos perpendiculares à tíbia. A distalização já medializa 3–4 mm (torção tibial) — descontar no cálculo.",
          "Tenodese do tendão patelar (Neyret): âncoras ~29 mm distais ao platô quando o tendão mede > 52 mm.",
          "Abandonados: Hauser (posterioriza a TAT, aumenta a pressão PF, síndrome compartimental) e Maquet clássico (necrose cutânea em 8,8% com avanço > 2 cm). Roux-Goldthwait não é mais recomendado (inclinação lateral, mais artrose PF que a reconstrução do LPFM).",
          "Osteotomia da TAT é contraindicada com fise da tuberosidade aberta (recurvato, migração distal) — ver tema pediátrico.",
        ],
        figs: ["INSALL Fig. 65.63", "INSALL Fig. 65.67", "INSALL Fig. 66.13", "OPTEC Fig. 33.8"],
      },
      {
        t: "Realinhamento proximal",
        itens: [
          "Liberação lateral isolada: resultados ruins na instabilidade; reservar à síndrome de compressão lateral com retináculo claramente tenso, sem mau alinhamento. Sem retração lateral ela é contraindicada (risco de instabilidade medial iatrogênica, maior se associada a realinhamento distal). O alongamento lateral é preferido por muitos.",
          "Realinhamento proximal de Insall: quadricepsplastia — liberação lateral ampla + avanço lateral e distal do vasto medial sobre a patela (sobreposição usual 10–15 mm). O joelho deve fletir a 90° sem romper as suturas; tensão excessiva causa subluxação medial.",
          "Séries recentes do Insall proximal: redeslocamento de 22% e 27% de insatisfação (Efe); progressão de artrose PF associada à displasia troclear (Schüttler). O avanço do VMO vem sendo substituído pela reconstrução do LPFM.",
          "Plicaturas artroscópicas encurtam as contenções mediais mas não avançam o VMO; os autores do cap. 67 preferem a técnica aberta.",
        ],
      },
      {
        t: "Trocleoplastia",
        itens: [
          "Indicação precisa: luxação recorrente + displasia de alto grau (B ou D, com esporão), sobretudo com sinal do J, sem artrose estabelecida. Contraindicações: dor sem instabilidade, artrose PF, fise aberta. Tipo A não se opera.",
          "Aprofundamento do sulco (Masse/H. Dejour): remove osso esponjoso sob a tróclea, rebaixa o esporão até a cortical anterior e modela retalhos osteocondrais com sulco central mais profundo. Bereiter: retalho mais fino e maleável fixado com fita absorvível.",
          "Elevação da faceta lateral (Albee): cunha sob a faceta lateral com dobradiça medial; manter ≥ 5 mm de osso subcondral. Contém, mas aumenta a pressão PF (dor, artrose) — hoje raramente indicada.",
          "Ao lateralizar o sulco, a trocleoplastia reduz a TA-GT — ver divergência sobre quanto.",
          "Sempre associar reconstrução do LPFM (OPTEC). Pós-operatório: carga e ADM precoces para moldar a tróclea; se a flexão estacionar aos 3 meses, artrólise + manipulação (OPTEC).",
          "Resultados: redeslocamento de 0–2% (OPTEC). Revisão de Song (329 pacientes): 13,4% de complicações, a maioria por aumento de dor PF, depois déficit de ADM e reluxação. Série longa de Rouanet (técnica de Masse, 15,3 anos): 65% com artrose PF ≥ grau 2 de Iwano.",
        ],
        figs: ["INSALL Fig. 65.69", "INSALL Fig. 69.6", "OPTEC Fig. 34.2"],
      },
      {
        t: "Artrose patelofemoral e osteotomia da TAT",
        itens: [
          "A localização da lesão prediz o resultado da anteromedialização melhor que o grau de Outerbridge (Pidoriano): lesões distais e da faceta lateral, 87% bons/excelentes; faceta medial, 55%; lesões proximais ou difusas e trocleares centrais graves vão mal.",
          "Fulkerson (30 joelhos com dor PF, degeneração moderada e mau alinhamento): 93% bons/excelentes subjetivos; anteriorização média de 10,6 mm. Sucesso sustentado em 4–12 anos (Buuck e Fulkerson).",
          "A anteromedialização desloca carga para proximal — relativamente contraindicada com grande lesão condral patelar proximal (OPTEC).",
          "Articulação PF alinhada com degeneração grave: realinhamento distal não é indicado nem como último recurso; opções são anteriorização, artroplastia PF ou, raramente, patelectomia.",
          "Associação AMZ + procedimento de cartilagem (implante de condrócitos, aloenxerto) melhora resultados em jovens com lesão focal; microfratura patelar isolada vai mal (INSALL cap. 121).",
          "Artroplastia patelofemoral (detalhes em outro tema; INSALL cap. 126): contraindicada com dor na interlinha tibiofemoral; mau trajeto/ângulo Q excessivo exige realinhamento antes ou junto.",
        ],
      },
      {
        t: "Síndrome da dor patelofemoral (dor anterior sem instabilidade)",
        itens: [
          "Diagnóstico de exclusão; a relação entre achado de imagem (condropatia, mau alinhamento) e dor é inconsistente — muitos assintomáticos têm as mesmas alterações.",
          "Fontes de dor: retináculo lateral (fibrose, neuromas), retináculo medial, gordura de Hoffa, sinóvia e osso subcondral sobrecarregado; a cartilagem é aneural.",
          "Sobrecarga por aumento de frequência/intensidade esportiva é a causa mais comum: tratar com ajuste de carga e reabilitação. Incidência anual em militares de 3,8% (homens) e 6,5% (mulheres); pico na adolescência.",
        ],
      },
      {
        t: "Complicações",
        tabela: {
          cab: ["Procedimento", "Complicações principais", "Prevenção"],
          linhas: [
            ["Reconstrução do LPFM", "Perda de flexão (mais comum), dor anteromedial, fratura patelar, redeslocamento, lesão dos ramos infrapatelar/pré-patelar do safeno, material proeminente", "Ponto femoral anatômico com fluoroscopia, tensão mínima, sem túnel transversal, tratar fatores ósseos associados"],
            ["Osteotomia da TAT", "Fratura da tíbia proximal ou do bloco, pseudartrose (5,9% — cap. 121), necrose cutânea, síndrome compartimental, TVP, artrofibrose, parafuso doloroso", "Osteotomia afunilada com dobradiça distal, sem degrau distal, carga protegida, cuidado com cicatrizes prévias. Complicações graves ~3% nas técnicas modernas; maiores com descolamento completo"],
            ["Trocleoplastia", "Rigidez/artrofibrose, dor PF, necrose do retalho, incongruência patela–tróclea, hipo/hipercorreção", "Mobilização precoce, ≥ 5 mm de osso sob o retalho, indicação restrita"],
            ["Liberação lateral", "Instabilidade medial iatrogênica, hemartrose, lesão do vasto lateral", "Só com retináculo tenso; cauterizar bordas"],
          ],
        },
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Primeiro episódio de luxação",
        texto:
          "Insall (caps. 65, 68 e 119) e OPTEC concordam: tratamento inicial conservador, operando de imediato apenas fragmento osteocondral desviado, outra lesão cirúrgica ou ruptura grosseira do complexo LPFM-VMO. O cap. 119 abre a discussão de cirurgia precoce para atleta de alto nível com fatores de risco ou com instabilidade contralateral operada.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "Reparo × reconstrução do LPFM",
        texto: "Insall (caps. 68 e 119) e OPTEC preferem a reconstrução com enxerto na instabilidade recorrente; o reparo fica para avulsão bem localizada ou como parte de procedimento combinado.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Grau de flexão para fixar o enxerto do LPFM",
        texto:
          "Insall cap. 68: 30–45° (fixar em mais flexão amplifica erros de túnel). Insall cap. 119 (pediátrico): 20–30°, enxerto um pouco mais tenso em extensão que em flexão. OPTEC: fixação femoral com o joelho em extensão, reproduzindo a mesma translação lateral do lado normal. Em comum: tensão baixa e nunca tracionar a patela para medial.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Reabilitação após reconstrução do LPFM",
        texto:
          "OPTEC: órtese bloqueada em extensão por 1 semana, carga de toque no início, órtese até ~6 semanas, 120° de flexão em 4 semanas, retorno ao esporte em 4–5 meses. Insall cap. 68: órtese articulada 0–70° nas semanas 0–2 e 0–90° nas semanas 2–4, carga parcial de 50% nas 2 primeiras semanas; com enxerto em túneis + parafuso de interferência, os autores liberam ADM e carga totais conforme conforto. Retorno ao contato em 4–6 meses.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Carga após osteotomia da TAT",
        texto:
          "Insall cap. 65 (escola de Lyon): tala reta, carga total imediata, flexão limitada a 100° até 45 dias. Insall cap. 66 e OPTEC: carga total só após ~6 semanas com sinais de consolidação, porque houve fratura da tíbia proximal em 6 de 234 pacientes estimulados à carga total imediata após anteromedialização. Na dúvida (sobretudo AMZ e distalização com descolamento completo), proteger a carga.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Quanto a trocleoplastia reduz a TA-GT",
        texto:
          "Insall cap. 69: a lateralização do sulco reduz a TA-GT em 5–10 mm, de modo que a osteotomia da TAT nem sempre é necessária. OPTEC: só ~4 mm de correção; com TA-GT > 24 mm associar anteromedialização.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Limite de patela alta",
        texto:
          "Insall (caps. 65 e 68): Caton-Deschamps > 1,2 e Insall-Salvati > 1,2 (o cap. 68 aceita Insall-Salvati < 1,3 para LPFM isolado). MRIK: Caton-Deschamps > 1,1 e Insall-Salvati > 1,2 no RX ou > 1,3 na RM. Usar o mesmo índice no pré e no pós-operatório.",
        fontes: ["INSALL", "MRIK"],
      },
    ],
    manejo: [
      "Perguntar: número de luxações verdadeiras (com derrame/redução) × falseio por dor; idade, fise, esporte, lado contralateral, frouxidão generalizada.",
      "Examinar: deslizamento em quadrantes × contralateral, inclinação passiva, apreensão, sinal do J, ângulo Q, rotação do quadril e alinhamento em pé.",
      "Imagem: RX AP com carga, perfil verdadeiro a 30° (Dejour e Caton-Deschamps) e axial a 30–45°; RM no episódio agudo (lesão osteocondral, LPFM) e TC/RM para TA-GT e inclinação antes de operar.",
      "Fragmento osteocondral desviado ou corpo livre: operar (fixar/remover ± reparo do LPFM).",
      "Primeiro episódio sem fragmento: imobilização curta, punção da hemartrose se tensa, depois ADM e fortalecimento de quadríceps, glúteos e core.",
      "Recorrente: listar fatores acima do limite (Dejour B/D, TA-GT > 20 mm, CD > 1,2, inclinação > 20°) e montar a cirurgia combinada; LPFM isolado só se todos estiverem normais.",
      "Dor anterior sem instabilidade: não operar por imagem; reabilitação e ajuste de carga; osteotomia da TAT apenas para artrose PF focal distal/lateral com mau alinhamento documentado.",
      "Reavaliar em 6–12 semanas de reabilitação; encaminhar ao subespecialista casos com displasia alta, fise aberta ou falha cirúrgica.",
    ],
    orientacoes: {
      conservador: [
        "Fortalecimento de quadríceps (isometria, elevação da perna estendida), abdutores e rotadores externos do quadril e core.",
        "Exercícios em cadeia fechada em arco indolor; bandagem patelar pode reduzir a dor na fase inicial.",
        "Alongar trato iliotibial, isquiotibiais, gastrocnêmio e flexores do quadril; palmilha se houver pronação excessiva.",
        "Evitar repetir o mecanismo (pivô com pé fixo e joelho em valgo) até força e controle adequados.",
      ],
      posop: [
        "LPFM isolado: ver divergência — órtese articulada nas primeiras 2–4 semanas ou liberdade conforme conforto, conforme a fixação.",
        "Osteotomia da TAT: muletas e carga protegida até sinais de consolidação (~6 semanas); flexão limitada a ~90–100° no início.",
        "Trocleoplastia: carga parcial (50%) e muletas por 6 semanas, órtese 0–70° (semanas 0–2) e 0–90° (semanas 2–4), ADM precoce e agressivo (OPTEC).",
        "RX de controle com 6 semanas; corrida em linha reta a partir de ~12 semanas; retorno ao esporte entre 4 e 6 meses.",
      ],
      fisioterapia: [
        "Fase 1: controle de dor e edema, isometria de quadríceps, extensão completa, mobilização patelar.",
        "Cadeia cinética fechada a partir de 3–6 semanas; cadeia aberta controlada a partir de 3 meses (INSALL cap. 68).",
        "Propriocepção bipodal → monopodal após extensão completa; evitar carga no tornozelo/TAT em cadeia aberta após trocleoplastia.",
        "Liberação para o esporte com força, agilidade e confiança (sem apreensão).",
      ],
      pode: [
        "Bicicleta com pouca carga, natação sem pernada de peito, caminhada em plano.",
        "Agachamento parcial em arco indolor após a fase inicial.",
      ],
      naoPode: [
        "Pivô e esportes de contato antes da liberação (4–6 meses após cirurgia).",
        "Ajoelhar sobre a TAT operada nas primeiras semanas.",
        "Cadeia aberta com carga pesada precoce após osteotomia ou trocleoplastia.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 65 (Distúrbios da articulação patelofemoral)" },
      { f: "INSALL", ref: "cap. 66 (Realinhamento distal)" },
      { f: "INSALL", ref: "cap. 67 (Realinhamento proximal)" },
      { f: "INSALL", ref: "cap. 68 (Reparo e reconstrução do LPFM)" },
      { f: "INSALL", ref: "cap. 69 (Trocleoplastia de aprofundamento)" },
      { f: "INSALL", ref: "cap. 119 (Instabilidade patelar na criança)" },
      { f: "INSALL", ref: "cap. 121 (Osteotomias — OTT para artrose PF)" },
      { f: "INSALL", ref: "cap. 126 (Artroplastia patelofemoral — apenas citado)" },
      { f: "OPTEC", ref: "Procedures 28, 32, 33 e 34" },
      { f: "MRIK", ref: "Anterior aspect (luxação aguda) e Patellofemoral Instability" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. ARTROPATIAS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "j-artropatias",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Artrose e artropatias",
    titulo: "Artropatias do joelho: artrose, gota e outras cristalinas, artrite reumatoide, hemofilia e sinovite vilonodular pigmentada",
    resumo:
      "Todo joelho com derrame inflamatório merece punção com celularidade, pesquisa de cristais, Gram e cultura — cristal e infecção podem coexistir. A doença de base muda a cirurgia: artrite inflamatória contraindica osteotomia e AUJ, pede recapeamento patelar e cuidado com o LCP; hemofilia exige equipe e reposição de fator; SVNP pede sinovectomia completa.",
    tags: ["gota", "pseudogota", "DDPC", "condrocalcinose", "artrite reumatoide", "hemofilia", "SVNP", "sinovite", "artrocentese", "artrose"],
    secoes: [
      {
        t: "Abordagem do joelho com derrame",
        itens: [
          "Punção: aspecto, celularidade com diferencial, cristais em luz polarizada, Gram e cultura. Cristal presente não exclui sepse — tratar como séptico se o quadro sugerir.",
          "Sepse: tipicamente > 50.000 leucócitos/mm³ com ~90% de polimorfonucleares; contagens menores (ex.: 30.000 com 95% PMN) podem ser infecção — decisão clínica. Séptico confirmado → lavagem artroscópica ou aberta de urgência (ESSENT).",
          "Laboratório: VHS, PCR, hemograma, função renal, ácido úrico; FR e anti-CCP se poliartrite.",
          "Artrose: inflamação muito menos intensa; derrame mecânico. O alinhamento é o maior fator de progressão: varo aumenta o risco de progressão em mais de 4× e valgo em até 5×; o compartimento medial recebe 60–70% da carga e concentra até 75% da doença (INSALL cap. 72).",
          "Na artrose, lesões de medula óssea e sinovite na RM correlacionam-se com dor: 37% dos joelhos artrósicos dolorosos × 2% dos indolores tinham lesão medular (Felson).",
        ],
      },
      {
        t: "Gota — diagnóstico",
        itens: [
          "Urato de sódio precipita acima de ~6,8 mg/dL; só a minoria dos hiperuricêmicos tem gota — nunca diagnosticar só pela uricemia.",
          "Homens de 30–60 anos; mulheres raramente antes da menopausa (e mais em articulações já artrósicas). Gatilhos: álcool (cerveja), frutos do mar, vísceras, frutose, tiazídicos, cirurgia, trauma, internação, queda brusca do urato.",
          "Crise: dor intensa de início rápido (acorda o paciente), calor, rubor, derrame; pode haver febre. Joelho é o segundo sítio mais comum depois da 1ª MTF.",
          "Diagnóstico definitivo: cristais em agulha, birrefringência negativa (amarelos paralelos ao eixo do compensador). Cristal intracelular = crise ativa.",
          "O urato pode cair durante a crise: repetir 2–3 semanas após.",
          "RX: no início só aumento de partes moles; na doença tofácea, erosões em saca-bocado com bordas corticais pendentes. Ultrassom: sinal do duplo contorno.",
          "Procurar tofos (olécrano, Aquiles, interfalangianas) já na primeira consulta.",
        ],
        figs: ["INSALL Fig. 71.1", "INSALL Tab. 71.1"],
      },
      {
        t: "Gota — tratamento (com o reumatologista)",
        itens: [
          "Crise: AINE em dose plena (evitar com varfarina, insuficiência renal ou cardíaca, sangramento GI; cautela > 65 anos); colchicina 1,2 mg + 0,6 mg após 1 h, útil nas primeiras 36 h; ou corticoide oral (prednisona ~0,5 mg/kg por alguns dias), IM ou intra-articular — este só após drenar e excluir infecção.",
          "Indicação de hipouricemiante: ≥ 2 crises/ano, ou crise com tofos, litíase renal ou doença renal crônica.",
          "Alopurinol: iniciar 100 mg/dia (50 mg na DRC estágio 4–5), subir 100 mg a cada 2–4 semanas até o alvo (< 5,0 mg/dL com tofos); pode chegar a 800 mg/dia. Risco < 1% de síndrome DRESS (letal se não suspenso); testar HLA-B*5801 em asiáticos e afrodescendentes. Alternativas: febuxostate, uricosúricos, pegloticase (refratários).",
          "Profilaxia ao iniciar: colchicina 0,6 mg 1–2×/dia por pelo menos 6–12 meses após atingir o alvo (0,6 mg/dia se TFGe 30–50; dias alternados se 10–30; não usar < 10 mL/min).",
          "Ortopedista: a cirurgia pode precipitar crise no pós-operatório — lembrar no diagnóstico diferencial de derrame agudo pós-operatório.",
        ],
      },
      {
        t: "Pseudogota (DDPC) e outras cristalinas",
        itens: [
          "Pirofosfato de cálcio: joelho é o sítio mais comum (depois o punho); crises agudas semelhantes à gota, em geral menos inflamatórias.",
          "Cristais romboides, pequenos, birrefringência positiva — fáceis de perder na microscopia.",
          "Condrocalcinose: linha fina radiopaca paralela à cartilagem e nos meniscos; pode faltar na crise e aparecer em assintomáticos.",
          "Prevalência sobe com a idade: 10–15% entre 65 e 75 anos e 30–50% acima de 85 (ESSENT).",
          "Investigar hipomagnesemia, hipotireoidismo, hiperparatireoidismo e hemocromatose.",
          "Tratamento da crise igual à gota; colchicina em dose baixa como profilaxia se crises frequentes. Não há terapia que remova os depósitos.",
          "Fosfato básico de cálcio (hidroxiapatita): periartrite/peritendinite; cristais não birrefringentes, vistos com vermelho de alizarina; pode evoluir para artropatia destrutiva (ombro de Milwaukee).",
        ],
      },
      {
        t: "Artrite reumatoide e outras inflamatórias",
        itens: [
          "AR: a artrite inflamatória mais comum; FR com sensibilidade de ~80% — negativo não exclui. Sem tratamento, até 30% ficam incapacitados em 3 anos (ESSENT).",
          "Tratamento clínico (DMARDs, biológicos) estabiliza a doença; sinovectomia para sinovite refratária aos medicamentos.",
          "Artrite psoriásica: formas leves autolimitadas a formas destrutivas que levam à ATJ. LES: artrite raramente erosiva, raramente cirúrgica. Lyme: monoartrite subaguda do joelho, cura com antibiótico na maioria. Artrites virais: autolimitadas, não destroem a articulação.",
          "Contraindicam osteotomia (OTA/OFD) e AUJ: doença inflamatória envolve os ligamentos e todos os compartimentos (INSALL caps. 121 e 127; KEITH). Condrocalcinose leve, só radiográfica, é aceita para AUJ; a 'produtiva', com derrames cíclicos, não (INSALL cap. 127).",
        ],
      },
      {
        t: "Hemofilia",
        itens: [
          "Ligada ao X; hemofilia A (fator VIII, a mais comum) e B (fator IX); ~1 em 10.000 nascimentos. O joelho é a articulação mais acometida.",
          "Hemartroses repetidas → hemossiderina → sinovite hipertrófica, pannus e destruição da cartilagem → fibrose, rigidez e contratura em flexão.",
          "RX: aumento de partes moles; depois alargamento epifisário (hipervascularização), esclerose e cistos subcondrais, patela quadrada, perda de espaço e osteófitos. RM: sinovite extensa com hipossinal (hemossiderina).",
          "Diferencial da hemartrose: LCA, fratura intra-articular, menisco, lesão capsular.",
          "Artrocentese indicada se: articulação tensa e dolorosa sem melhora após 24 h de conservador, dor incontrolável, compromisso neurovascular, calor incomum (suspeita de sepse). Contraindicação relativa: inibidor; absoluta: infecção de pele no local. Após: tala e enfaixamento de Jones por 3–5 dias e isometria.",
          "Cirurgia (sinovectomia, ATJ): só em centro com hematologista e equipe de hemofilia, banco de sangue e laboratório de coagulação disponível a qualquer hora; internação 2–3 dias antes para avaliação e preparo; plano de reposição do fator pré, intra e pós-operatório definido pelo hematologista.",
          "ATJ na artropatia hemofílica: contratura em flexão e osso deformado são a regra; pacientes antigos podem ter hepatite e HIV por concentrados (maior risco de complicações).",
        ],
        figs: ["INSALL Fig. 76.1", "INSALL Fig. 76.2", "INSALL Fig. 76.3"],
      },
      {
        t: "Sinovite vilonodular pigmentada (tumor de células gigantes tenossinovial)",
        itens: [
          "Benigna, localmente agressiva e recidivante; joelho é o sítio mais comum; 30–40 anos; ~1,8 caso por milhão nos EUA.",
          "Formas localizada (nódulo, às vezes em Hoffa, pode travar) e difusa (toda a sinóvia).",
          "Clínica inespecífica: dor e derrame recorrentes, às vezes hemartrose 'sem trauma'; diagnóstico tardio é comum.",
          "RM é o exame de escolha: massa sinovial com hipossinal em T2 e artefato de florescimento ('blooming') em gradiente-eco pela hemossiderina.",
          "Tratamento: remover toda a sinóvia doente. Localizada → excisão/sinovectomia artroscópica. Difusa → sinovectomia total (artroscópica, aberta ou combinada anterior artroscópica + posterior aberta) ± radiossinoviortese/radioterapia; ATJ na destruição articular. Inibidores (imatinibe e afins) em casos selecionados.",
          "Recidiva varia muito entre séries (sem ensaios randomizados); a artroscopia tem menos complicações pós-operatórias.",
        ],
        figs: ["INSALL Fig. 76.4", "INSALL Fig. 76.6"],
      },
      {
        t: "Quando a artroplastia muda",
        tabela: {
          cab: ["Doença", "Particularidades na ATJ"],
          linhas: [
            ["Artrite reumatoide", "Recapear a patela sempre (INSALL cap. 124); osso osteopênico (cuidado na manipulação e nos cortes); LCP pode afrouxar tardiamente — instabilidade tardia em 2–15% com implante CR (INSALL cap. 173); maior risco de IPP; AUJ contraindicada"],
            ["AR com contratura em flexão", "Liberação de contratura importante com risco de paralisia do fibular (2 de 20 casos de Clayton — HANDBOOK); se surgir, fletir o joelho"],
            ["Corticoide crônico", "Dose de estresse perioperatória se ≥ 7,5 mg/dia de prednisona por ≥ 5 dias em algum momento do último ano, ou teste de ACTH (BASICS)"],
            ["Gota / DDPC", "Crise pós-operatória simula infecção — puncionar e pesquisar cristais; condrocalcinose leve não contraindica AUJ"],
            ["Hemofilia", "Reposição de fator guiada pelo hematologista; contratura em flexão; estoque ósseo deformado; sinovectomia ampla"],
            ["SVNP difusa", "Sinovectomia completa no mesmo ato; risco de recidiva sobre a prótese"],
          ],
        },
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Dose de colchicina na crise",
        texto:
          "Insall cap. 71 (baseado em ACR/FDA): esquema de dose baixa — 1,2 mg + 0,6 mg após 1 h, nas primeiras 36 h. ESSENT: 1 mg seguido de 0,5 mg por hora até alívio ou diarreia (esquema antigo, mais tóxico). O consenso atual segue o esquema de dose baixa.",
        fontes: ["INSALL", "ESSENT"],
      },
      {
        tipo: "diverge",
        tema: "Implante CR × PS na artrite reumatoide",
        texto:
          "MASTER (capítulo de ATJ com retenção do LCP): bons resultados de longo prazo com CR também na AR. MASTER (capítulo de ATJ posteroestabilizada) e INSALL cap. 173: atenuação/ruptura tardia do LCP na AR, com instabilidade posterior tardia (2–15% com CR) — muitos preferem PS.",
        fontes: ["MASTER", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "DDPC e artrose",
        texto:
          "Insall cap. 71 afirma que a pseudogota não é comum em articulações artrósicas; ESSENT diz que os depósitos de pirofosfato são achados frequentes em radiografias feitas para artrose. Na prática, condrocalcinose e artrose coexistem com frequência no idoso.",
        fontes: ["INSALL", "ESSENT"],
      },
      {
        tipo: "diverge",
        tema: "Medicações antirreumáticas e reposição de fator no perioperatório",
        texto:
          "As fontes não detalham: BASICS apenas pede uso perioperatório 'apropriado' de DMARDs e anti-TNF, e Insall cap. 76 declara a reposição de fator fora do escopo. Consenso atual (ACR/AAHKS): em geral manter metotrexato e DMARDs convencionais, suspender biológicos programando a cirurgia para o fim do intervalo de dose, e retomar após cicatrização sem infecção — sempre com o reumatologista. Na hemofilia, o hematologista define nível-alvo de fator e duração da cobertura.",
        fontes: ["BASICS", "INSALL"],
      },
    ],
    manejo: [
      "Derrame inflamatório agudo: puncionar sempre — celularidade, cristais, Gram e cultura; não infiltrar corticoide antes de excluir infecção.",
      "Perguntar: crises prévias, podagra, dieta/álcool, diuréticos, DRC, psoríase, outras articulações, sangramentos (hemofilia), trauma.",
      "Examinar: tofos, poliartrite, pele, ADM e contratura em flexão.",
      "Imagem: RX com carga (erosões, condrocalcinose, padrão artrósico); RM se hemartrose sem trauma ou massa (SVNP).",
      "Gota/DDPC: tratar a crise e encaminhar ao reumatologista para hipouricemiante quando indicado.",
      "AR: controle clínico com reumatologista; sinovectomia se sinovite refratária; ATJ com patela recapeada e cuidado com o LCP; não indicar OTA/AUJ.",
      "Hemofilia: hemartrose tensa → punção com cobertura de fator; qualquer cirurgia só em centro de referência.",
      "SVNP: sinovectomia completa e seguimento com RM pela recidiva.",
    ],
    orientacoes: {
      conservador: [
        "Gota: reduzir álcool (sobretudo cerveja), frutos do mar, vísceras e bebidas com frutose; manter a medicação redutora sem interromper nas crises.",
        "AR/inflamatórias: aderência ao tratamento reumatológico; exercícios de ADM e fortalecimento fora das crises.",
        "Hemofilia: profilaxia de fator conforme hematologista; fisioterapia para evitar contratura em flexão.",
      ],
      posop: [
        "Sinovectomia: ADM e carga precoces conforme tolerância, gelo e compressão; vigiar hemartrose.",
        "ATJ em AR: atenção à cicatrização (corticoide, biológicos) e a sinais de infecção.",
        "Hemofilia: reposição de fator mantida no pós-operatório e durante a fisioterapia, conforme hematologista.",
      ],
      fisioterapia: [
        "Isometria de quadríceps e elevação da perna estendida desde o início.",
        "Ganho de extensão completa (prioridade em hemofilia e AR com contratura).",
        "Evitar ADM passivo vigoroso em articulação inflamada (aumenta a inflamação).",
      ],
      pode: ["Atividade aeróbica de baixo impacto fora das crises.", "Gelo e repouso relativo na crise."],
      naoPode: [
        "Infiltrar corticoide sem excluir infecção.",
        "Interromper hipouricemiante durante a crise de gota.",
        "Procedimentos invasivos em hemofílico sem plano de reposição de fator.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 71 (Gota e outras artropatias cristalinas)" },
      { f: "INSALL", ref: "cap. 72 (Osteoartrite do joelho)" },
      { f: "INSALL", ref: "cap. 76 (Hemofilia e SVNP)" },
      { f: "INSALL", ref: "caps. 73–75 (online, em inglês — só título)" },
      { f: "INSALL", ref: "caps. 121, 124, 127 e 173 (contraindicações e ATJ na AR)" },
      { f: "ESSENT", ref: "cap. 3 (Arthritides)" },
      { f: "BASICS", ref: "capítulo de avaliação pré-operatória (corticoide) e capítulo de espondilite (DMARDs)" },
      { f: "HANDBOOK", ref: "cap. 5 (Flexion contracture in TKA)" },
      { f: "MASTER", ref: "capítulos de ATJ CR e PS (indicações)" },
      { f: "KEITH", ref: "capítulo de seleção do paciente para AUJ" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. ARTROSE — TRATAMENTO NÃO OPERATÓRIO
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "j-artrose-conservador",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Artrose e artropatias",
    titulo: "Tratamento não operatório da artrose do joelho",
    resumo:
      "A base é educação, exercício e perda de peso, que têm a melhor relação risco-benefício. Fármacos (AINE, tramadol) e infiltrações dão alívio de curto a médio prazo; a evidência para viscossuplementação, PRP e condroprotetores é conflitante entre diretrizes. A falha de um programa bem feito, com dor e limitação incompatíveis com a vida do paciente, leva à cirurgia.",
    tags: ["artrose", "gonartrose", "exercício", "perda de peso", "AINE", "infiltração", "corticoide", "ácido hialurônico", "viscossuplementação", "PRP", "órtese", "AAOS"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Doença de toda a articulação (cartilagem, osso subcondral, sinóvia, menisco), iniciada e mantida por sobrecarga mecânica, com componente inflamatório.",
          "Risco ao longo da vida de artrose sintomática do joelho: 44,7% (Johnston County); 60,5% nos obesos × 30,2% com IMC < 25.",
          "Prevalência radiográfica aos 45–49 anos: 13% (mulheres) e 8% (homens); acima de 80 anos: 55% e 22%.",
          "Mau alinhamento é o principal fator de progressão; lesão meniscal prévia e LCA roto aceleram a doença.",
          "Diretriz de referência no livro: AAOS 2013 (forte/moderada/inconclusiva); também citadas OARSI 2014 e ACR 2012.",
        ],
      },
      {
        t: "Medidas não farmacológicas",
        tabela: {
          cab: ["Medida", "O que a fonte mostra", "Força (AAOS 2013, salvo indicação)"],
          linhas: [
            ["Educação e autogerenciamento", "Reduz dor; contato telefônico regular melhora dor e função a baixo custo; pausas de ~30 min entre atividades com carga", "Forte (programas de autogerenciamento)"],
            ["Exercício (fortalecimento + aeróbico de baixo impacto)", "Fortalecimento de quadríceps e quadril melhora dor, força e função; hidroterapia conta como aeróbico de baixo impacto", "Forte"],
            ["Perda de peso", "Cada ~0,45 kg perdido tira ~1,4–1,8 kg de carga do joelho; OARSI: perder 5% do peso em 20 semanas. ADAPT: dieta + exercício foi melhor que cada um isolado", "Moderada (IMC ≥ 25)"],
            ["Órtese valgizante (descarga)", "Melhor que joelheira de neoprene em ensaio (Kirkley); baixa adesão (28% usam regularmente)", "Inconclusiva"],
            ["Palmilhas com cunha", "ACR 2012: recomendação condicional (cunha medial no joelho valgo; palmilha subtalar com cunha lateral no varo)", "—"],
            ["Bengala", "No lado oposto; reduz carga em ~50%; melhora dor e função em 2 meses", "—"],
            ["Bandagem patelar", "Alívio imediato e curto na artrose PF (bandagem medial)", "—"],
            ["TENS, ultrassom, interferencial", "Evidência fraca", "Inconclusiva"],
            ["Acupuntura", "Efeito some nos estudos cegos bem feitos", "Forte contra"],
          ],
        },
      },
      {
        t: "Fisioterapia — nuances",
        itens: [
          "Benefício claro nos estágios iniciais, sem efeitos adversos — vantagem maior no idoso, que tolera mal fármacos.",
          "Na artrose avançada a fisioterapia pode piorar a atividade da doença e retardar a cirurgia necessária: individualizar (Fehring).",
          "Músculo em repouso perde força rapidamente — evitar períodos longos de inatividade.",
          "Exercícios passivos de ADM podem aumentar a inflamação em articulação inflamada.",
        ],
      },
      {
        t: "Analgésicos e anti-inflamatórios",
        itens: [
          "AINE: recomendação forte da AAOS como primeira linha farmacológica. Ibuprofeno em dose analgésica (≤ 1.200 mg/dia) muitas vezes basta; subir para dose anti-inflamatória se necessário.",
          "Escolha por risco: sem risco GI e CV → AINE não seletivo; risco GI → coxibe ou AINE + IBP; risco CV → naproxeno (± IBP). Cuidado em idosos, hipertensos, cardiopatas e nefropatas.",
          "Tramadol: recomendação forte da AAOS; não causa sangramento GI nem lesão renal.",
          "Paracetamol: AAOS rebaixou de moderada (2008) para inconclusiva (2013); benefício pequeno, sem importância clínica em revisão de 13 ERCs; uso crônico associado a alteração de enzimas hepáticas. Máximo estudado 4 g/dia; reduzir na doença hepática/renal.",
          "Opioides fortes: Cochrane 2009 — pequeno benefício superado pelos efeitos adversos; reservar a quem não é candidato à cirurgia, com especialista em dor. Duloxetina: condicional pelo ACR.",
        ],
      },
      {
        t: "Infiltração com corticoide",
        itens: [
          "Benefício clinicamente importante em ~1 semana (redução de ~1/3 da dor na EVA); 2–3 semanas inconsistente; 4–24 semanas sem diferença do placebo (Cochrane 2015, 27 ensaios). AAOS 2013: inconclusiva.",
          "Triancinolona foi a mais estudada; hexacetonida de triancinolona tem a ação mais longa; não há superioridade comprovada entre preparações.",
          "Complicações: infecção rara (0,005–0,01%); crise inflamatória pós-injeção em 2–5% (autolimitada em 1–3 dias); hiperglicemia transitória (avisar o diabético); despigmentação cutânea em pele negra.",
          "Supressão do eixo hipotálamo-hipófise é transitória (normaliza em 3–6 dias); evitar injeções em várias articulações ou com intervalos curtos.",
          "Infiltração antes da ATJ: metanálises não mostram aumento de infecção superficial ou profunda — mas ver divergência sobre intervalo.",
        ],
      },
      {
        t: "Viscossuplementação e terapias biológicas",
        itens: [
          "Ácido hialurônico: metanálises mostram melhora moderada da dor entre 5 e 13 semanas; estudos de menor qualidade superestimam o efeito; não há diferença comprovada entre alto e baixo peso molecular, nem regime ideal.",
          "Reação inflamatória local é o efeito adverso mais comum (11% das injeções em um estudo, até 3 semanas).",
          "PRP: melhores resultados que o AH em jovens e artrose inicial, semelhante no idoso com doença avançada; dose única tão eficaz quanto duas na artrose inicial; formulações muito heterogêneas. AAOS 2013: inconclusiva.",
          "Glicosamina e condroitina: AAOS contra (21 estudos sem diferença do placebo); OARSI inconclusiva para glicosamina; estudo GAIT negativo.",
          "Células-tronco, toxina botulínica, proloterapia, moxabustão: evidência insuficiente para uso de rotina.",
        ],
      },
      {
        t: "Quando indicar cirurgia",
        itens: [
          "Falha de programa conservador adequado (exercício supervisionado, controle de peso, analgesia adequada) com dor e limitação incompatíveis com a vida do paciente.",
          "Escolha da cirurgia conforme padrão da doença: unicompartimental com mau alinhamento em jovem ativo → osteotomia (ver tema de osteotomias); unicompartimental em mais velho → AUJ; tricompartimental → ATJ.",
          "Órtese de descarga pode servir de 'teste' para prever resposta à osteotomia (OPTEC).",
          "Usar o período conservador para otimizar fatores de risco cirúrgico: peso, tabagismo, diabetes, dentes, pele.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Viscossuplementação",
        texto:
          "AAOS 2013 (Insall cap. 120): recomendação forte contra o AH intra-articular, por falta de eficácia. Revisão de 14 metanálises (Campbell, citada no mesmo capítulo) e KEITH: opção viável, com melhora de dor e função. OPTEC lista a viscossuplementação entre as opções antes da osteotomia.",
        fontes: ["INSALL", "KEITH", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Paracetamol e corticoide intra-articular",
        texto:
          "AAOS 2013: inconclusiva para ambos (Insall cap. 120). ACR 2012 (Insall cap. 72): recomendação condicional para paracetamol, tramadol e corticoide intra-articular.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Artroscopia (lavagem/desbridamento) na artrose",
        texto:
          "KEITH lista o desbridamento artroscópico entre as opções não protéticas para doença unicompartimental. O consenso atual (AAOS 2013, recomendação forte) é não fazer lavagem/desbridamento artroscópico quando o diagnóstico principal é artrose sintomática; a artroscopia fica para sintomas mecânicos verdadeiros (corpo livre, bloqueio).",
        fontes: ["KEITH"],
      },
      {
        tipo: "concorda",
        tema: "Exercício e perda de peso como base",
        texto: "Insall (caps. 72 e 120), AAOS, OARSI e ACR concordam: exercício e redução de peso no sobrepeso são a base de qualquer plano.",
        fontes: ["INSALL"],
      },
    ],
    manejo: [
      "Confirmar o diagnóstico: RX com carga (AP, perfil, axial e PA a 45° de flexão) e, se cogitar osteotomia, panorâmica dos membros inferiores.",
      "Excluir dor referida (quadril, coluna), artrite inflamatória e sintomas mecânicos verdadeiros.",
      "Educar: história natural, metas realistas, modificação de atividades e pausas.",
      "Prescrever fortalecimento de quadríceps e quadril + aeróbico de baixo impacto (bicicleta, água); meta de perda de 5% do peso em ~20 semanas se IMC ≥ 25.",
      "Analgesia: AINE (tópico/oral) pelo perfil de risco GI/CV/renal; tramadol se AINE contraindicado.",
      "Crise com derrame: punção ± corticoide intra-articular para janela de reabilitação (efeito curto).",
      "Considerar órtese de descarga, palmilha e bengala no lado oposto em doença unicompartimental.",
      "Reavaliar em 8–12 semanas; sem resposta e com dor limitante → discutir osteotomia, AUJ ou ATJ conforme padrão e idade.",
    ],
    orientacoes: {
      conservador: [
        "Exercício regular, 3–5 vezes por semana, de fortalecimento e flexibilidade.",
        "Várias atividades curtas em pé em vez de uma longa; pausas entre atividades com carga.",
        "Bengala na mão oposta ao joelho doente.",
        "Perda de peso com dieta + exercício (combinados funcionam melhor).",
      ],
      fisioterapia: [
        "Fortalecimento isométrico, isotônico ou resistido de quadríceps; abdutores do quadril.",
        "Alongamento e ADM para manter mobilidade.",
        "Hidroterapia e bicicleta como aeróbico de baixo impacto.",
        "Evitar ADM passivo vigoroso em fase de derrame/inflamação.",
      ],
      pode: ["Caminhada em plano, bicicleta, natação, hidroginástica, tai chi.", "Musculação orientada sem impacto."],
      naoPode: [
        "Corrida e saltos repetidos se pioram a dor.",
        "Uso crônico de AINE sem controle de função renal e risco GI/CV.",
        "Infiltrações de corticoide repetidas a intervalos curtos.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 120 (Tratamento não operatório da artrose)" },
      { f: "INSALL", ref: "cap. 72 (Osteoartrite — epidemiologia e recomendações ACR 2012)" },
      { f: "KEITH", ref: "cap. 8 (opções biológicas e preservação articular)" },
      { f: "OPTEC", ref: "Procedures 15 e 16 (opções antes da osteotomia)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. OSTEOTOMIAS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "j-osteotomias",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Artrose e artropatias",
    titulo: "Osteotomias ao redor do joelho",
    resumo:
      "A osteotomia desloca a linha de carga do compartimento doente para o saudável, preservando osso, propriocepção e atividade. O sucesso depende da seleção (artrose unicompartimental, ADM bom, ligamentos competentes, sem doença inflamatória) e da precisão do plano: origem da deformidade (fêmur × tíbia), ponto-alvo no platô, obliquidade da interlinha e inclinação tibial no joelho com insuficiência ligamentar.",
    tags: ["osteotomia tibial alta", "OTA", "OFD", "cunha de abertura", "cunha de fechamento", "Fujisawa", "Dugdale", "inclinação tibial", "slope", "osteotomia dupla", "varo", "valgo"],
    secoes: [
      {
        t: "Conceitos-chave e seleção do paciente",
        itens: [
          "Vantagens sobre a prótese: preserva osso e propriocepção, permite esporte (92,3% voltaram ao esporte prévio, em geral de menor impacto), custo menor; pode associar-se a procedimentos de cartilagem e menisco.",
          "Paciente ideal: dor na interlinha de um compartimento, ADM normal, deformidade não redutível, não fumante, ativo, sem obesidade, sem artrose inflamatória. Melhor resultado antes da exposição de osso subcondral.",
          "Contraindicações (INSALL cap. 121): lesão condral sintomática significativa no compartimento oposto ou PF, artrose tricompartimental, artrose inflamatória, ADM < 120° ou contratura em flexão > 5°, idade > 60 anos (relativa; ver divergência).",
          "OPTEC (OTA de abertura): deformidade > 15°, contratura > 15°, flexão < 90°, subluxação tibial > 1 cm, perda óssea medial > 3 mm, patela baixa, obesidade mórbida (preferir fechamento), artrose lateral, artrite inflamatória.",
          "Dor anterior predominante tende a não melhorar — e pode piorar — com correção coronal.",
          "Fatores de pior sobrevida da OTA: idade avançada, sexo feminino, lesão ligamentar associada, meniscectomia prévia; sobrevida média de 67% em 10 anos em base populacional (2.671 pacientes). KEITH acrescenta obesidade, doença lateral, ADM ruim e deformidade pré-operatória > 12°.",
          "Varo primário, duplo varo (com frouxidão lateral) e triplo varo (com recurvato e insuficiência do canto posterolateral) — Noyes: no duplo e triplo varo é preciso tratar também a insuficiência ligamentar.",
        ],
      },
      {
        t: "Planejamento",
        itens: [
          "Exames: panorâmica dos membros inferiores com carga (bipodal = deformidade óssea; monopodal = componente de partes moles — OPTEC), PA a 45° de flexão (Rosenberg/schuss), perfil (altura patelar e inclinação tibial), axial; RX em estresse varo/valgo para redutibilidade; RM para cartilagem, menisco e ligamentos; TC se suspeita de problema rotacional.",
          "Localizar a origem da deformidade: varo da artrose medial costuma ser tibial metafisário; valgo da artrose lateral costuma ser femoral (ou misto). A osteotomia deve ser feita onde está a deformidade, mantendo a interlinha próxima da horizontal.",
          "Ângulos articulares: o ângulo tibial proximal medial e o ângulo femoral distal lateral apontam a origem óssea; o ângulo de convergência da interlinha reflete o componente de partes moles/desgaste. As fontes deste tema não trazem valores normais desses ângulos — usar a referência do serviço.",
          "Varo constitucional (Levigne): eixo epifisário tibial a 90 ± 2° do platô lateral; o varo constitucional é o ângulo entre esse eixo e o eixo mecânico da tíbia (INSALL cap. 122).",
          "Cálculo de Dugdale: escolher o ponto-alvo no platô; traçar linhas do centro da cabeça femoral e do centro do tornozelo até esse ponto; o ângulo entre elas é a correção. Na cunha de abertura medial, ~1 mm de abertura por grau na cortical medial (só vale para tíbia de ~56 mm de largura — OPTEC).",
          "Ponto-alvo no varo artrósico: 62–62,5% da largura do platô a partir da medial (cap. 121, OPTEC) ou ponto de Fujisawa (30–40% da distância entre o centro e a borda lateral do platô — KEITH); para descarregar procedimento de cartilagem em joelho sem artrose, basta o centro do platô (OPTEC: se a correção for < 5°, a osteotomia talvez nem seja necessária).",
          "Ponto-alvo no valgo artrósico: 48–50% da largura do platô (cap. 121), espinha tibial medial ou ligeiramente no compartimento medial (OPTEC); normocorreção 0–2° de varo (cap. 122). Hipercorreção tradicionalmente desaconselhada na OFD.",
          "Medir alturas patelares antes: tanto abertura quanto fechamento podem causar patela baixa; com patela baixa prévia, cautela (ou preferir fechamento).",
        ],
        figs: ["INSALL Fig. 121.3", "INSALL Fig. 121.10", "INSALL Fig. 122.4", "KEITH Fig. 8-3", "OPTEC Fig. 15.1", "OPTEC Fig. 16.3"],
      },
      {
        t: "OTA: cunha de abertura medial × fechamento lateral",
        tabela: {
          cab: ["", "Abertura medial", "Fechamento lateral"],
          linhas: [
            ["Vantagens", "Sem dissecção lateral nem osteotomia da fíbula, sem risco ao nervo fibular; ajuste fino da correção coronal e sagital; combina com LCA na mesma incisão; mantém comprimento", "Carga mais precoce, menos pseudartrose, tende a reduzir a inclinação tibial e menos patela baixa; preferida em mais velho com artrose avançada, patela baixa ou frouxidão anterior crônica"],
            ["Desvantagens", "Aumenta a inclinação tibial sem querer, patela baixa, consolidação mais lenta (8–10 semanas), precisa de enxerto/cunha em correções maiores, alonga o membro (média 5,5 ± 4,4 mm), tensiona LCM e aparelho extensor", "Janela estreita para ajuste após retirar a cunha, perda óssea, invade o compartimento anterior, osteotomia da fíbula/tibiofibular proximal, encurta o membro (média 2,7 ± 4,0 mm), maior variabilidade de correção"],
            ["Complicações", "Fratura do platô lateral, lesão do LCM, irritação pelo implante (até 40%), perda de correção, pseudartrose", "Lesão do nervo fibular (déficit sensitivo em 4% — série holandesa), pseudartrose da fíbula, fratura da cortical medial, síndrome compartimental anterior"],
          ],
        },
        itens: [
          "Abertura: liberar fibras distais do LCM superficial (senão sobe a pressão medial); fio-guia da borda anteromedial, logo acima da TAT, em direção à ponta da cabeça da fíbula; parar a ~1 cm da cortical lateral (dobradiça). A ponta do osteótomo deve ficar onde a distância vertical ao platô lateral é 1,25× a distância horizontal à cortical lateral — reduz fratura do platô.",
          "Fechamento: dissecar e proteger o fibular comum 2–2,5 cm distal ao estiloide; corte ~2 cm abaixo da interlinha, terminando 1 cm da cortical medial; furo de alívio de 5 mm no ápice reduz fratura da cortical medial.",
          "Fixação: placa supera fixador externo; placas com espaçador falham menos que sem; TomoFix mantém estabilidade mesmo com fratura da dobradiça lateral (Stoffel). Cunha de PEEK: pouco perfil, mas rigidez insuficiente para correções > 12°.",
          "Osteotomia em cúpula: correções > 20°; acima da TAT, preserva a altura patelar e permite anteriorizar a TAT; em geral com fixador externo.",
          "Osteotomia oblíqua de abertura ao nível da TAT, dirigida a 2–3 cm abaixo da interlinha lateral, afeta menos a altura patelar e a inclinação (KEITH).",
          "Resultados comparáveis entre abertura e fechamento. Série holandesa de 412 pacientes: sobrevida em 10 anos de 90% (abertura) × 75% (fechamento), mas mais retirada de material (71% × 48%); ensaio de 6 anos: conversão para ATJ 8% (abertura) × 22% (fechamento). Abertura aumentou a inclinação em ~1° e o fechamento reduziu ~2,5° (Nerhus).",
        ],
        figs: ["INSALL Fig. 121.4", "INSALL Fig. 121.8", "OPTEC Fig. 15.5", "OPTEC Fig. 15.11"],
      },
      {
        t: "Osteotomia femoral distal (OFD)",
        itens: [
          "Indicação: valgo de origem femoral com artrose lateral isolada em jovem ativo. Preferir OFD a OTA varizante quando o valgo > 12–15° ou quando a obliquidade da interlinha passaria de 10° após osteotomia tibial.",
          "A OFD corrige o valgo em extensão, mas não em flexão — indicada para o joelho valgo em extensão. A OTA de fechamento medial é a única que age em flexão e extensão; reservada a valgo de origem mista ou tibial < 8° com interlinha final ≤ 10° (INSALL cap. 122).",
          "Contraindicações: doença inflamatória (inclusive AR), instabilidade ligamentar, valgo > 20°, subluxação tibial > 1 cm (absoluta para Puddu), artrose tricompartimental grave, osteonecrose do côndilo lateral, perda óssea. Artrose PF associada é controversa (a OFD medializa a TAT e pode aliviar o compartimento PF lateral).",
          "Cunha de abertura lateral: hoje preferida — um só corte, melhor controle, dobradiça medial de ~1 cm, placa lateral funciona como banda de tensão após a correção. Desvantagem: irritação do trato iliotibial pela placa, retardo de consolidação.",
          "Cunha de fechamento medial (McDermott, placa-lâmina de 90°): melhor em tabagistas e obesos (menos pseudartrose); via facilita conversão para ATJ; dois cortes.",
          "Resultados: sobrevida de 82% em 7 anos (Dewilde), 88% em 5 e 74% em 10 anos (Ekeland), 79% em 5 anos (Saithna). Fechamento medial: 87% em 10 anos (Wang e Hsu), com queda abrupta para 45% em 15 anos (Backstein).",
          "Complicações: intraoperatórias (fratura, ruptura da dobradiça, lesão neurovascular); menores (irritação do material, artrofibrose); maiores (TVP comparável à ATJ, infecção profunda, síndrome compartimental — maior nas tibiais —, pseudartrose, mais comum na abertura, perda de correção).",
          "OFD + procedimento de cartilagem/menisco: conversão para ATJ em 5 anos de 8% × 26% com OFD isolada (Cameron).",
        ],
        figs: ["INSALL Fig. 121.11", "INSALL Fig. 121.13", "INSALL Fig. 121.16", "INSALL Fig. 122.5", "OPTEC Fig. 16.12"],
      },
      {
        t: "Osteotomia dupla (fêmur + tíbia)",
        itens: [
          "Indicação 1: deformidade frontal grande (> 10°) em que a correção em um só nível deixaria a interlinha muito oblíqua (cisalhamento, falha precoce, problemas para ATJ futura).",
          "Indicação 2: artrose secundária a consolidação viciosa do fêmur — corrigir o fêmur (normocorreção, incluindo derrotação se torção > 15° com desvio frontal > 10°) e tratar a artrose na tíbia.",
          "Joelho varo com eixo mecânico < 165°: OFD de fechamento lateral + OTA de abertura medial (mantém comprimento; enxerto da cunha femoral preenche a tíbia).",
          "Joelho valgo com eixo > 190°: OFD de abertura lateral + OTA de fechamento medial (interlinha aceitável, baixo risco ao fibular).",
          "Mais retardo de consolidação e cálculo difícil; indicação rara. Navegação ajuda a combinar planos frontal e rotacional.",
        ],
        figs: ["INSALL Fig. 122.28", "INSALL Fig. 122.29"],
      },
      {
        t: "Osteotomia no joelho com insuficiência ligamentar e inclinação tibial",
        itens: [
          "Inclinação tibial posterior maior aumenta a translação anterior da tíbia — pior no joelho sem LCA (e associada a mais rupturas do LCA). No joelho sem LCP/CPL, aumentar a inclinação reduz a subluxação posterior estática.",
          "Sem LCA: reduzir ou não aumentar a inclinação — fechamento lateral reduz naturalmente; na abertura, corte de posterossuperior para anteroinferior e espaçador posterior (ou fechar a cunha anteriormente com o joelho em hiperextensão).",
          "Sem LCP/CPL e varo: OTA de abertura medial com espaçador mais anterior para aumentar a inclinação; partes moles como segunda linha se ainda instável.",
          "Inclinação sagital normal citada: 0–18° (INSALL cap. 121); preservá-la nas correções coronais isoladas.",
          "Varo + LCA crônico: OTA ± reconstrução do LCA no mesmo tempo. Mais velho ou pouco ativo com dor de sobrecarga → OTA isolada; reconstruir o LCA só se a instabilidade persistir. O varo sobrecarrega o enxerto do LCA (van de Pol).",
          "Revisão de OTA + LCA: melhora subjetiva, mas TVP em 7,7% (Li); Trojani: alívio da dor em 70% e volta ao esporte em 80%.",
          "Indicações de Coventry (históricas): joelho estável, ADM de pelo menos 15–100°, artrose medial, sintomas PF mínimos, < 65 anos.",
        ],
        figs: ["INSALL Fig. 56.2", "INSALL Fig. 56.11"],
      },
      {
        t: "Perspectiva europeia (INSALL cap. 122)",
        itens: [
          "Resultado funcional esperado: sem dor em 95%, 'esquece o joelho' em 80%, estável em 90%; extensão completa e flexão até 145°.",
          "Sobrevida de ~70% em 10 anos; revisão por progressão da artrose de 14–31% (quase sempre para ATJ); infecção < 0,5%.",
          "Indicação ideal até 70 anos (não 60), sem obesidade; contestáveis: artrose PF, flexão < 100° ou contratura, deformidade extra-articular, > 70 anos, mulher obesa.",
          "Artrose medial: hipercorreção para 3–6° de valgo (ângulo femorotibial mecânico de 183–186°). Abertura medial no jovem com pré-artrose ou artrose leve (estágios 1–2); fechamento lateral no mais velho, ativo, estágios 3–4, patela baixa ou frouxidão anterior crônica com desgaste posterior do platô.",
          "Varo constitucional sem artrose (> 8° bilateral): deixar 2–3° de varo residual.",
          "Artrose lateral: normocorreção 0–2° de varo; resultado menos reprodutível que no varo.",
          "Sem carga por 2 meses; 5 dias de internação; dirigir por volta de 75 dias; 4–6 meses para adaptar-se à nova biomecânica.",
        ],
      },
      {
        t: "Resultados, OTA × AUJ e conversão para ATJ",
        itens: [
          "Fechamento lateral: sobrevida de 95% em 5 anos e 60% em 15 anos (cap. 121). KEITH: 80–90% em 5 anos, caindo para 50–60% em 10 anos — a OTA adia, mas raramente evita, a ATJ.",
          "OTA × AUJ: resultados e sobrevida semelhantes em 10 anos (Spahn: 84,4% × 86,9% em 9–12 anos). OTA tem melhor custo-efetividade abaixo de 60 anos; AUJ acima de 60 (Smith). AUJ exige mais restrição de atividade; OTA dói mais no início.",
          "ATJ após OTA: mais tempo cirúrgico e rigidez; resultados de médio e longo prazo semelhantes à ATJ primária na maioria dos estudos. Após fechamento lateral: mais eversão difícil da patela, quadríceps snip, liberação lateral e osteotomia da TAT.",
          "ATJ após OFD: deformidade extra-articular em varo do fêmur — a guia intramedular pode colocar o componente em varo; ressecção distal maior pode afrouxar o lado lateral; prótese restrita foi necessária em 5 de 11 joelhos em uma série (Nelson), mas componentes padrão bastaram em outra (Kosashvili).",
          "Complicações gerais da OTA: 7–55% nas séries; caem com a curva de aprendizado (Amendola: de 15% para 8%). Erros de correção: hipocorreção é mais frequente que hipercorreção.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ponto-alvo da correção no varo",
        texto:
          "Insall cap. 121 e OPTEC: 62–62,5% da largura do platô a partir da medial (Dugdale). KEITH: ponto de Fujisawa, 30–40% lateral ao centro do platô. Insall cap. 122: 3–6° de valgo mecânico (183–186°). Insall cap. 56: no jovem com instabilidade, apenas neutralizar o eixo (logo lateral à espinha tibial), sem hipercorrigir. Para descarregar reparo de cartilagem sem artrose, OPTEC aceita o centro do platô.",
        fontes: ["INSALL", "OPTEC", "KEITH"],
      },
      {
        tipo: "diverge",
        tema: "Limite de idade",
        texto:
          "Insall cap. 121 e OPTEC: > 60 anos é contraindicação (relativa no OPTEC); nos EUA esses pacientes recebem AUJ/ATJ. Insall cap. 122 (Europa): indicação ideal até 70 anos, considerando atividade; fora dos EUA a OTA é feita rotineiramente em idosos ativos.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Carga após osteotomia",
        texto:
          "Insall cap. 122: sem carga por 2 meses. OPTEC (OTA de abertura): carga de toque 2 semanas e carga total em 4 semanas; OPTEC (OFD): 4–6 semanas sem carga, carga total sem órtese em 8–10 semanas, com carga mais precoce opcional nas placas bloqueadas. Insall cap. 56: carga de toque 6 semanas, liberar com consolidação no RX. Insall cap. 121: fechamento permite carga mais precoce.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Abertura × fechamento — qual preferir",
        texto:
          "Insall cap. 121 e OPTEC: abertura medial ganhou popularidade nos EUA (ajuste fino, sem risco ao fibular), com resultados equivalentes. Insall cap. 122: abertura no jovem com artrose inicial; fechamento no mais velho com artrose avançada, patela baixa ou LCA insuficiente — e o fechamento é a técnica de escolha na artrose secundária à frouxidão anterior crônica.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Procedimentos de cartilagem no mesmo tempo",
        texto:
          "Insall cap. 121: OTA/OFD combinadas a procedimentos de cartilagem ou menisco melhoram sobrevida e reduzem conversão para ATJ. Insall cap. 56: o autor não faz implante de condrócitos ou transplante de menisco no mesmo ato — estagia (osteotomia primeiro).",
        fontes: ["INSALL"],
      },
    ],
    manejo: [
      "Perguntar: localização da dor (interlinha medial/lateral × anterior), idade, atividade e expectativa, tabagismo, IMC, cirurgias prévias (meniscectomia, LCA).",
      "Examinar: alinhamento em pé e marcha (impulso em varo), ADM (≥ 120° e contratura ≤ 5° ideais), redutibilidade, estabilidade (LCA, LCP, CPL, LCM).",
      "Pedir: panorâmica com carga bipodal (e monopodal se suspeita de partes moles), Rosenberg/PA a 45°, perfil (altura patelar e inclinação), axial; RM se dúvida sobre cartilagem do lado oposto ou menisco.",
      "Localizar a deformidade (fêmur × tíbia) e simular a correção: se a interlinha final ficar > 10° oblíqua, pensar em OFD ou osteotomia dupla.",
      "Escolher alvo: varo artrósico 62% (ou Fujisawa); descarga de cartilagem → neutro; valgo → 48–50%/espinha medial.",
      "Ligamento insuficiente: planejar a inclinação tibial (reduzir no LCA, aumentar no LCP/CPL).",
      "Testar com órtese de descarga se houver dúvida sobre a resposta.",
      "Contraindicação (inflamatória, tricompartimental, ADM ruim) ou paciente mais velho pouco ativo → AUJ/ATJ.",
    ],
    orientacoes: {
      posop: [
        "OTA de abertura (OPTEC): órtese bloqueada em extensão; carga de toque 0–2 semanas, carga total até 4 semanas; órtese destravada para marcha entre 4 e 6 semanas; retirar órtese após 6 semanas se sem dor.",
        "OFD (OPTEC): 4–6 semanas sem carga, depois carga progressiva até total sem órtese em 8–10 semanas; ADM precoce.",
        "OTA + LCA (INSALL cap. 56): carga de toque e ADM 0–90° por 6 semanas; RX com 6 e 10 semanas antes de liberar carga e esporte.",
        "Profilaxia de TVP (OPTEC relata TVP de 15% após OTA de abertura).",
        "Retorno pleno às atividades entre 6 e 9 meses.",
      ],
      fisioterapia: [
        "Fase I: isometria de quadríceps, bombeamento do tornozelo, elevação da perna estendida com órtese, CPM até 90°.",
        "Fase II (4–6 semanas): bicicleta estacionária leve; sem cadeia fechada até o fim da fase.",
        "Fase III (6 semanas–3 meses): miniagachamento 0–45°, leg press 0–60°, extensão terminal em cadeia fechada, equilíbrio.",
        "Fase IV (3–9 meses): progressão de cadeia fechada, esteira, natação, retorno às atividades.",
      ],
      pode: ["Bicicleta, natação e caminhada após consolidação.", "Esportes de baixo impacto; impacto é possível mas não recomendado."],
      naoPode: [
        "Carga total antes do liberado pelo cirurgião (risco de perda de correção e fratura da dobradiça).",
        "Fumar (aumenta pseudartrose).",
        "Ajoelhar ou impacto antes da consolidação.",
      ],
      conservador: [
        "Antes de indicar: programa de exercícios, perda de peso e órtese de descarga (ver tema de tratamento não operatório).",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 56 (Osteotomia e joelho com deficiência de ligamento cruzado)" },
      { f: "INSALL", ref: "cap. 121 (Osteotomias do joelho)" },
      { f: "INSALL", ref: "cap. 122 (Osteotomia — perspectiva europeia)" },
      { f: "OPTEC", ref: "Procedure 15 (OTA de cunha de abertura) e Procedure 16 (OFD)" },
      { f: "KEITH", ref: "cap. 8 (OTA — ponto de Fujisawa e sobrevida)" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. PEDIÁTRICO
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "j-pediatrico",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Pediátrico",
    titulo: "Joelho pediátrico: menisco discoide, deformidades congênitas, OCD juvenil e LCA no esqueleto imaturo",
    resumo:
      "No joelho em crescimento, a decisão gira em torno da fise: menisco discoide sintomático é saucerizado e suturado, não ressecado; luxação congênita do joelho começa com redução fechada precoce; a OCD juvenil com fise aberta e lesão estável tende a cicatrizar sem cirurgia; e no LCA o atraso cirúrgico lesa menisco e cartilagem, por isso a técnica é escolhida pelo estágio de Tanner para poupar a fise.",
    tags: ["menisco discoide", "Watanabe", "saucerização", "luxação congênita do joelho", "luxação congênita da patela", "OCD juvenil", "LCA pediátrico", "fise", "Tanner", "instabilidade patelar na criança"],
    secoes: [
      {
        t: "Menisco lateral discoide — conceitos e classificação",
        itens: [
          "Incidência estimada de 3–5% (mais em asiáticos); quase sempre lateral; bilateral em ~20%. Variante anatômica congênita, mais espessa, menos vascular e com colágeno desorganizado.",
          "Watanabe (artroscópica): tipo I completo, tipo II incompleto (ambos com inserções periféricas), tipo III tipo Wrisberg (sem fixação capsular posterior, só o ligamento meniscofemoral posterior) — o clássico 'joelho que estala'.",
          "A instabilidade periférica é mais comum do que se pensava e pode ser anterior, média ou posterior; o corno anterior é o sítio mais frequente (Klingele). Por isso, classificações atuais (Jordan) usam forma (completo/incompleto), estabilidade, presença de lesão e sintomas.",
        ],
        tabela: {
          cab: ["Jordan", "Forma", "Lesão / sintomas"],
          linhas: [
            ["Estável", "Completo ou incompleto", "Com ou sem"],
            ["Instável com forma discoide", "Tipo Wrisberg", "Com ou sem"],
            ["Instável com forma normal", "Variante de Wrisberg", "Com ou sem"],
          ],
        },
        figs: ["INSALL Fig. 114.4"],
      },
      {
        t: "Menisco discoide — diagnóstico e conduta",
        itens: [
          "Estável sem lesão: em geral assintomático, achado de imagem. Instável: crianças menores e discoides completos; estalido indolor palpável perto da extensão; déficit de extensão ≥ 10° correlaciona-se com completo instável.",
          "Lesão associada (sobretudo clivagem horizontal, 58–98% dos sintomáticos): dor na interlinha, derrame, bloqueio, McMurray positivo — às vezes sem trauma.",
          "RX: interlinha lateral alargada, côndilo lateral achatado, platô lateral em taça, espinha hipoplásica, fíbula alta; sinal do 'corte do côndilo' na incidência de túnel.",
          "RM: continuidade entre os cornos em ≥ 3 cortes sagitais consecutivos, ou largura transversal > 15 mm ou > 20% da largura tibial. Alto valor preditivo positivo, mas baixa sensibilidade — RM negativa não exclui; artroscopia se suspeita forte.",
          "Assintomático sem lesão: não tratar (OPTEC). Sintomático: saucerização artroscópica, deixando borda periférica (ver divergência sobre a largura); ressecções maiores aumentam a chance de nova lesão. Depois, testar a estabilidade de todas as inserções.",
          "Instabilidade periférica: suturar — dentro-fora com incisão posterolateral (proteger o fibular) ou fora-dentro para o corno anterior; tudo-dentro pode ser inadequado pela instabilidade e pelo tamanho dos implantes no joelho pequeno.",
          "Meniscectomia total na criança: resultados ruins em longo prazo, com artrose precoce (Raber: 20 anos de seguimento).",
          "Bilateralidade: < 12 anos no primeiro tratamento → 4,6× mais chance de operar os dois joelhos; discoide instável → 8,4× mais chance de sintomas contralaterais. Avisar a família.",
        ],
        figs: ["INSALL Fig. 114.5", "INSALL Fig. 114.6", "OPTEC Fig. 6.5", "OPTEC Fig. 6.7"],
      },
      {
        t: "Luxação congênita do joelho",
        itens: [
          "Rara (~1% da frequência da displasia do quadril); diagnosticável no pré-natal. Joelho em hiperextensão com côndilos palpáveis na região posterior distal da coxa.",
          "Graus pelo perfil verdadeiro e pela flexão passiva: 1 — hiperextensão que flete e reduz com tração suave; 2 — subluxação, epífises em contato, não flete além de neutro; 3 — luxação irredutível, tíbia anterior, quadríceps curto e fibrótico.",
          "Associações: displasia do quadril ipsilateral (~70%) e pé torto (~50%). Bilateral = quase sempre sindrômico (Larsen, Ehlers-Danlos, Beals) ou neurológico (artrogripose, disrafismo); LCA frequentemente ausente. Unilateral = em geral posicional (teratológico), rígido, com LCA presente.",
          "Tratamento inicial: o mais cedo possível, manipulação suave e gesso seriado até > 90° de flexão, depois órtese removível; se houver displasia do quadril, o suspensório de Pavlik mantém a flexão do joelho e trata o quadril. Nunca manipular à força (lesão epifisária, fratura fisária da tíbia).",
          "Quadríceps muito contraído: bloqueio nervoso ou toxina botulínica no quadríceps + alongamento diário — até o grau 3 pode reduzir sem cirurgia. Tentar o não cirúrgico até ~12 meses.",
          "Cirurgia (falha, sindrômicos, diagnóstico tardio): redução aberta com encurtamento femoral (substituiu a plastia em V-Y do quadríceps), capsulorrafia e reconstrução do LCA no mesmo tempo ou estagiada nos sindrômicos.",
        ],
        figs: ["INSALL Fig. 113.1", "INSALL Fig. 113.2", "INSALL Fig. 113.6"],
      },
      {
        t: "Luxação congênita da patela",
        itens: [
          "Patela hipoplásica, luxada lateralmente e irredutível desde o nascimento (falha da rotação interna do miótomo do quadríceps no feto); variantes 'habitual/obrigatória' — reduzida em extensão, luxa em toda flexão.",
          "Achados: contratura em flexão (déficit de extensão), valgo, torção tibial externa, incisura intercondilar vazia, patela não palpável (fixa ao côndilo lateral; ossificação tardia além dos 3 anos). Associada a Down, Rubinstein-Taybi, unha-patela, artrogripose. US, TC ou RM quando a patela não ossificou.",
          "Tratamento cirúrgico: liberar retináculo lateral, vasto lateral e trato iliotibial (corrige flexão, valgo e rotação externa), alongar o quadríceps ou encurtar o fêmur se muito contraído, imbricar/avançar o vasto medial e medializar o tendão patelar sem lesar a apófise (Goldthwait no imaturo). Testar estabilidade em 45–60° de flexão.",
          "Imobilização de 6–8 semanas em leve flexão (ou ADM a partir de 2–3 semanas se imbricação competente). Recidiva de ~10% em 5 anos; complicações: luxação medial por excesso de avanço, paralisia do fibular.",
          "Síndrome de Down: instabilidade patelar em 5–8%; muitas vezes sem déficit funcional — operar só se houver incapacidade.",
        ],
        figs: ["INSALL Fig. 113.17", "INSALL Fig. 113.18"],
      },
      {
        t: "OCD juvenil (resumo — detalhes no tema de cartilagem/OCD)",
        itens: [
          "Juvenil = fise femoral distal aberta. Mais de 50% das lesões em fise aberta cicatrizam com tratamento não cirúrgico em 6–18 meses; com fise fechada a regra é cirurgia.",
          "Conservador: restrição de impacto por no mínimo 6 meses antes de declarar falha; cicatrização relevante raramente aparece antes de 3 meses. Lesão grande na RM e cistos predizem falha (Wall, Krause).",
          "Cirurgia: lesões instáveis, fise fechada/fechando ou estáveis que falharam no conservador — perfuração artroscópica nas estáveis; fixação nas instáveis; procedimentos restauradores se irreparável.",
          "Examinar e radiografar os dois joelhos (bilateralidade). Irregularidades de ossificação do côndilo em crianças pequenas simulam OCD.",
        ],
      },
      {
        t: "LCA no esqueleto imaturo — por que operar",
        itens: [
          "Tratamento não cirúrgico vai mal na lesão completa: instabilidade e novas lesões meniscais frequentes (ex.: Graf, 87,5% de novas lesões meniscais em 15 meses), baixa adesão das crianças à restrição esportiva.",
          "Atraso > 12 semanas associa-se a mais lesão do menisco medial e condral (Lawrence; Anderson e Anderson); atraso > 3 meses foi o maior preditor de lesão adicional em < 14 anos (Newman).",
          "Metanálise (Ramski): instabilidade após tratamento de 13,6% (cirúrgico) × 75% (não cirúrgico); lesão meniscal medial sintomática 12× mais provável sem cirurgia; retorno ao nível prévio 85,7% × 0%.",
          "Exceção: algoritmo de Moksnes — crianças ≤ 12 anos 'copers' podem esperar com acompanhamento rigoroso; 32% acabaram reconstruídas.",
          "Risco da cirurgia: distúrbio de crescimento. Metanálise de Frosch (935 pacientes): 1,8% de discrepância ou deformidade angular.",
        ],
      },
      {
        t: "Fise, Tanner e risco de distúrbio de crescimento",
        itens: [
          "Fise femoral distal ≈ 40% do comprimento do membro e tíbia proximal ≈ 27% (INSALL); fêmur distal cresce ~1,3 cm/ano, ~0,65 cm/ano nos 2 últimos anos.",
          "Pico de velocidade de crescimento: meninos 13,5 anos (13–15), em geral Tanner IV; meninas 11,5 anos (11–13); menarca ~1 ano após o pico.",
          "Fechamento completo da fise tibial aos 12 anos, femoral aos 13, ou ambas aos 14 (meninos) → discrepância estimada de ~3 cm.",
          "Mecanismos: área fisária destruída (limiar em animais entre 1% e 7%; túneis perpendiculares à fise destroem menos área que oblíquos), lesão do anel pericondral de LaCroix na posição sobre o topo (valgo/flexão femoral), lesão da fise tibial anterior (recurvato), tensão excessiva do enxerto (compressão — Hueter-Volkmann), osso ou material através da fise. A fise tibial é mais sensível que a femoral.",
          "Enxerto de partes moles no túnel provavelmente protege contra barra óssea; nunca deixar bloco ósseo ou parafuso cruzando a fise.",
        ],
      },
      {
        t: "LCA no imaturo — escolha da técnica pelo risco",
        tabela: {
          cab: ["Risco", "Tanner / idade", "Técnica recomendada (INSALL cap. 116)"],
          linhas: [
            ["Alto", "I–II (meninos < 12, meninas < 11 anos)", "Transepifisária total (sem cruzar fises) ou extrafisária com banda iliotibial (Kocher/MacIntosh modificada — enxerto mais fraco, não isométrico)"],
            ["Intermediário", "III inicial (meninos 13–16, meninas 12–14)", "Mesmos procedimentos que poupam a fise (ou túneis pequenos e verticais)"],
            ["Baixo", "III avançado / IV", "Transfisária com flexores quádruplos, suspensão femoral, fixação tibial distal à fise"],
            ["Maduro", "V (meninos > 16, meninas > 14)", "Técnica do adulto"],
          ],
        },
        itens: [
          "Kocher (IT extrafisária, 44 pacientes Tanner I–II): IKDC médio 96,7, crescimento médio de 21 cm no seguimento, distúrbio de crescimento mínimo, 2 falhas.",
          "Anderson (transepifisária, 12 pacientes): IKDC 96,5, crescimento de 16,5 cm sem discrepância relevante; em 76 pacientes, 4 rerrupturas.",
          "Posição sobre o topo: não perfurar (anel de LaCroix); enxerto não isométrico (alonga ~10 mm perto da extensão).",
          "Seguimento até a maturidade: RX e RM aos 6 meses e panorâmica com 1 ano para detectar distúrbio fisário (OPTEC). Evitar imobilização prolongada, sobretudo em flexão.",
        ],
        figs: ["OPTEC Fig. 21.18"],
      },
      {
        t: "Instabilidade patelar na criança e no adolescente",
        itens: [
          "Pico na segunda década; risco do primeiro evento de 29–43 por 100.000. Dois perfis (cap. 119): TONES — traumática, mais velho, osteocondral, anatomia normal, unilateral; LAACS — frouxidão, atraumática, anatomia anormal, crônica, contralateral, predomínio feminino, início precoce.",
          "Recidiva após conservador: 15–45%; dor anterior em 30–50%. Runow: 13% sem frouxidão/displasia × 74% com hipermobilidade + displasia.",
          "Primeiro episódio: conservador (sem consenso sobre imobilização; mobilização e exercício precoces em plano único), salvo fragmento osteocondral, outra lesão cirúrgica, ruptura palpável do complexo LPFM-VMO-adutor ou recidiva precoce. Discutir cirurgia precoce no LAACS com luxação contralateral e no atleta de alto nível.",
          "LPFM no imaturo: origem femoral distal à fise — confirmar em AP; usar âncoras, alça no adutor ou no LCM, ou tendão do quadríceps pediculado; sem túnel ou material rígido na fise. Técnica preferida no cap. 119: semitendíneo duplo com duas âncoras patelares e âncora femoral, tensão leve a 20–30°.",
          "Realinhamento distal no imaturo: só partes moles (Galeazzi, Roux-Goldthwait, transferência de hemitendão patelar) — 62–82% bons/excelentes, mas recidiva subestimada. Osteotomia da TAT só com idade óssea de 14–15 anos (meninos) ou 13–14 (meninas) para evitar recurvato.",
          "Marcadores extrapolados do adulto para procedimento distal: TA-GT > 15–20 mm, Caton > 1,2; distalizar se Caton > 1,4. A reconstrução do LPFM isolada funciona com displasia leve a moderada e pode até reduzir patela alta moderada; displasia significativa e patela alta predizem falha.",
          "Geno valgo ≥ 10° com crescimento restante: crescimento guiado (hemiepifisiodese temporária) após os 8 anos; ~0,7°/mês no fêmur e 0,3°/mês na tíbia.",
          "Trocleoplastia: contraindicada com fise aberta (INSALL cap. 69).",
        ],
        figs: ["INSALL Fig. 119.7", "INSALL Fig. 119.9", "INSALL Fig. 119.10"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Largura da borda após saucerização",
        texto: "Insall cap. 114: deixar borda periférica de 6–8 mm (ressecções que deixam mais de 8 mm aumentariam a recidiva de lesão). OPTEC: deixar pelo menos 1 cm de menisco normal.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Reconstrução transfisária em Tanner I–II",
        texto:
          "Insall cap. 116: no alto risco (Tanner I–II), técnica transepifisária total ou extrafisária com banda iliotibial; transfisária só em Tanner III avançado/IV. OPTEC cita Hui et al.: transfisária anatômica em 16 pacientes Tanner I–II sem distúrbio de crescimento em 2 anos — evidência curta e pequena.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Limiar de lesão fisária e contribuição das fises",
        texto:
          "Insall cap. 116: em animais, o limiar para distúrbio de crescimento fica entre 1% e 7% da área da fise; fêmur distal ~40% e tíbia proximal ~27% do comprimento do membro. OPTEC: até 6–7% da área pode ser lesada antes de distúrbio provável; fêmur distal 37% do membro e tíbia proximal 25%.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Pós-operatório da saucerização",
        texto: "Insall cap. 114: restringir carga e movimento após sutura do discoide, depois mobilização progressiva. OPTEC: após saucerização (sem sutura), carga conforme tolerância desde o 1º–2º dia e retorno ao esporte em 6–12 semanas. A diferença reflete a presença ou não de sutura.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "Não cruzar a fise da TAT",
        texto: "Insall (caps. 66, 113 e 119) concorda: no imaturo, realinhamento distal só de partes moles; osteotomia ou desinserção da TAT arrisca recurvato e migração distal da tuberosidade.",
        fontes: ["INSALL"],
      },
    ],
    manejo: [
      "Avaliar maturidade: idade, Tanner, idade óssea (RX de mão se dúvida) e estado das fises na RX do joelho.",
      "Estalo lateral ou bloqueio sem trauma em criança: pensar em discoide; RX (interlinha lateral larga) e RM; RM negativa não exclui.",
      "Discoide assintomático: observar. Sintomático: saucerização + sutura se instável; nunca meniscectomia total se evitável.",
      "Recém-nascido com joelho em hiperextensão: graduar (perfil + flexão passiva), examinar quadril e pés, iniciar gesso seriado/Pavlik precoce; encaminhar.",
      "Dor com fise aberta e lesão no côndilo: OCD juvenil — RM; estável → restrição de impacto ≥ 6 meses com RX seriados; instável → cirurgia.",
      "Lesão do LCA no imaturo: não adiar além de ~3 meses; escolher técnica pelo Tanner; seguir crescimento com panorâmica até a maturidade.",
      "Luxação de patela: RM para fragmento; classificar TONES × LAACS; conservador no primeiro episódio sem fragmento; LPFM sem tocar a fise e sem osteotomia da TAT antes da idade óssea adequada.",
      "Reavaliar a cada 3–6 meses enquanto houver crescimento; encaminhar casos congênitos e sindrômicos ao ortopedista pediátrico.",
    ],
    orientacoes: {
      conservador: [
        "OCD juvenil: suspender corrida, saltos e esportes de impacto por pelo menos 6 meses; atividades sem impacto liberadas.",
        "Instabilidade patelar: fortalecimento de quadríceps, glúteos e core; bandagem patelar na fase inicial; evitar o gesto da lesão.",
        "Luxação congênita do joelho: gesso seriado ou Pavlik com trocas regulares; nunca forçar a flexão.",
      ],
      posop: [
        "Saucerização isolada: carga conforme tolerância, ADM livre; sutura associada: carga e flexão restritas no início (crianças pequenas podem precisar de gesso por não aderirem às muletas).",
        "LCA no imaturo: protocolo semelhante ao do adulto, com proteção contra atividade precoce; evitar imobilização prolongada em flexão.",
        "Luxação congênita da patela: gesso em leve flexão por 6–8 semanas (ou ADM após 2–3 semanas se imbricação estável).",
        "Seguimento com panorâmica e RM conforme a técnica até a maturidade esquelética.",
      ],
      fisioterapia: [
        "Ganho de extensão completa e controle do quadríceps precoces.",
        "Discoide (OPTEC): semanas 0–3 extensão e isometria; 3–6 cadeia fechada e trote leve; 6–12 corrida, mudança de direção, retorno.",
        "Crianças precisam de menos fisioterapia supervisionada, mas de mais supervisão para não antecipar o esporte.",
      ],
      pode: ["Natação, bicicleta e atividades sem impacto durante o tratamento da OCD.", "Brincar livremente após liberação, respeitando dor."],
      naoPode: [
        "Esporte com pivô antes da liberação após LCA ou LPFM.",
        "Saltos e corrida na OCD em tratamento conservador.",
        "Imobilização longa em flexão após reconstrução do LCA.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 113 (Deformidades congênitas do joelho)" },
      { f: "INSALL", ref: "cap. 114 (Desordens do menisco — menisco discoide)" },
      { f: "INSALL", ref: "cap. 115 (Osteocondrite dissecante)" },
      { f: "INSALL", ref: "cap. 116 (Reconstrução do LCA em pacientes pediátricos)" },
      { f: "INSALL", ref: "cap. 119 (Instabilidade patelar)" },
      { f: "INSALL", ref: "caps. 66 e 69 (realinhamento distal e trocleoplastia no imaturo)" },
      { f: "INSALL", ref: "cap. 112 (online, em inglês — só título)" },
      { f: "OPTEC", ref: "Procedure 6 (Menisco discoide) e Procedure 21 (LCA pediátrico)" },
    ],
  },
];
