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
];
