import type { TemaRegiao } from "../types";

// Aba Ortopedia — grupo Artroplastia (parte 4): AUJ/APF, ATJ primária, complicações e revisão.
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.

export const JOELHO_ORTO_4: TemaRegiao[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "j-auj-pf",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Artroplastia",
    titulo: "Artroplastia unicompartimental e patelofemoral",
    resumo:
      "A AUJ trata a artrose (ou osteonecrose) restrita a um compartimento tibiofemoral, preservando os dois cruzados; a artroplastia patelofemoral (APF) substitui só a articulação patelofemoral. O resultado depende mais da seleção do paciente e de não hipercorrigir o eixo do que do implante. É o tema com maior divergência entre escolas: critérios clássicos de Kozinn-Scott × critérios de Oxford, plataforma fixa × móvel, e o peso da artrose patelofemoral.",
    tags: [
      "AUJ", "unicompartimental", "Oxford", "plataforma móvel", "plataforma fixa", "AUJ lateral",
      "artroplastia patelofemoral", "APF", "bicompartimental", "robótica", "conversão para ATJ",
      "artrose anteromedial", "osteonecrose",
    ],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Artroplastia parcial do joelho (APJ) = AUJ medial ou lateral, APF ou combinação (bicompartimental). ATJ continua sendo o padrão de comparação (INSALL cap. 125).",
          "Pelos critérios estritos de Insall, só cerca de 6% dos joelhos seriam candidatos à AUJ; Laskin encontrou menos de 12% com doença de um só compartimento (KEITH caps. 2 e 13).",
          "AUJ lateral é rara: menos de 1% de todas as artroplastias de joelho, segundo Scott (KEITH cap. 13).",
          "Artrose patelofemoral isolada: até 24% das mulheres e 11% dos homens acima de 55 anos com artrose sintomática do joelho (McAlindon; KEITH cap. 20; INSALL cap. 126). Em estudo radiográfico, 9,2% de 206 joelhos acima de 40 anos (KEITH cap. 20).",
          "Indicação principal da AUJ medial (escola de Oxford): artrose anteromedial (AAM) com LCA funcional e osteonecrose espontânea do côndilo/platô medial (KEITH cap. 3).",
          "AUJ não deve ser vista como procedimento temporário até a ATJ; em pacientes bem selecionados, a sobrevida em 10 anos pode se aproximar da ATJ (KEITH cap. 10; INSALL cap. 127).",
        ],
      },
      {
        t: "Fisiopatologia da artrose anteromedial (base da seleção)",
        itens: [
          "Com LCA íntegro, o rolamento femoral posterior é preservado: a erosão fica na parte anterior e central do platô medial e na face distal do côndilo; a cartilagem posterior do platô e do côndilo continua de espessura total.",
          "A perda de cerca de 5 mm de cartilagem (fêmur + tíbia) gera cerca de 5° de varo; depois disso, cada milímetro de osso erodido acrescenta cerca de 1° (KEITH cap. 3).",
          "Como a cartilagem em flexão está preservada, o varo corrige espontaneamente a 90° e com estresse em valgo a 20° de flexão; o LCM mantém comprimento normal. A cápsula posterior encurtada explica o pequeno flexo.",
          "Quando o LCA falha, a doença passa a posteromedial: subluxação posterior do fêmur, desgaste posterior do platô, varo também em flexão e encurtamento estrutural do LCM — aí a AUJ perde a indicação (KEITH cap. 3; MASTER cap. 27).",
          "Perfil radiográfico prediz o LCA: platô posterior preservado correlacionou-se com LCA íntegro em 95%; erosão posterior, com LCA ausente ou muito lesado em 100% (Keyes; KEITH cap. 3).",
        ],
        figs: ["KEITH Fig. 3–1", "KEITH Fig. 3–3"],
      },
      {
        t: "Seleção do paciente: clássica × Oxford × atual",
        tabela: {
          cab: ["Critério", "Clássico (Kozinn-Scott 1989 / Tria)", "Oxford (plataforma móvel)", "Outras posições"],
          linhas: [
            ["Idade", "Acima de 60 anos", "Não é contraindicação", "Indicação expandida a jovens e ativos, sobretudo com robótica (MASTER cap. 28)"],
            ["Peso / IMC", "Até 82 kg (Kozinn-Scott); IMC > 33 ou > 225 lb relativa (Tria)", "Sem diferença de sobrevida em 10 anos por faixas de IMC, inclusive ≥ 35", "Plataforma fixa com IMC > 32 teve mais falhas (Berend, implantes antigos)"],
            ["Atividade", "Não indicar a ativos/trabalho pesado", "Tegner ≥ 5 com escores melhores e menos falhas", "—"],
            ["Patelofemoral", "Osso exposto na PF contraindica", "Pode ser ignorada, exceto sulco/perda óssea da faceta lateral", "Perda total da cartilagem PF contraindica (Argenson, INSALL cap. 127); maioria considera osso-osso PF contraindicação (MASTER cap. 26)"],
            ["Condrocalcinose", "Contraindicação relativa", "Sem diferença de resultado (13% da coorte)", "Contraindica a APF (KEITH cap. 20)"],
            ["LCA", "Frouxidão clínica contraindica; ausência só na RM não, se o joelho for estável", "Precisa estar funcionalmente íntegro", "Relativa na fixa, maior risco de luxação do inserto na móvel (INSALL cap. 129); não absoluta se o desgaste for anterior (MASTER cap. 28)"],
            ["Deformidade", "Varo ≤ 5° corrigível a neutro; valgo até 10° corrigindo a 5°; ≤ 10° em qualquer plano, sem translocação tibial", "Varo corrigível (a 20° de flexão)", "Deformidade fixa = LCM encurtado = contraindicação (MASTER cap. 27)"],
            ["ADM", "Mínimo 5–105°; flexo > 5° não corrige", "—", "Flexão idealmente > 120° e flexo mínimo (INSALL cap. 129)"],
          ],
        },
        itens: [
          "Contraindicações para todas as escolas: artrite inflamatória (sinovite pan-articular), infecção ativa, doença sintomática no compartimento oposto, instabilidade ligamentar franca, deformidade fixa que exigiria liberação de colateral (a AUJ não admite liberação de LCM) (KEITH cap. 2; INSALL caps. 125 e 127).",
          "Oxford: aplicando os critérios de Kozinn-Scott, cerca de 70% dos seus pacientes seriam excluídos, sem diferença de função ou de falha; sobrevida de 96% em 12 anos nos dois grupos (KEITH cap. 3).",
          "OTA prévia: sobrevida em 10 anos de 66% × 96% na AAM primária (Rees); a AUJ hipercorrige um eixo já corrigido fora da articulação. Oxford a considera contraindicação e prefere ATJ (KEITH cap. 3).",
          "Osteonecrose: primária (espontânea) tem bom resultado com AUJ; secundária (corticoide) teve sobrevida pior em 7 anos na série da Mayo (MASTER caps. 26 e 28). Na osteonecrose, escavar toda a lesão até osso sadio e não aprofundar demais a fresagem do côndilo com cratera (KEITH cap. 3).",
          "Dor em repouso e noturna exige investigar infecção e doença inflamatória; VHS e PCR elevadas obrigam a excluir infecção (KEITH cap. 2).",
        ],
      },
      {
        t: "Diagnóstico e planejamento por imagem",
        itens: [
          "História: o paciente deve apontar a dor na interlinha do compartimento doente (“teste de um dedo”); dor difusa ou “não me toque” afasta a indicação. Sensibilidade e especificidade do teste não foram definidas (INSALL cap. 125; KEITH cap. 2).",
          "Exame: marcha (impulso lateral em varo = translocação tibial, contraindicação relativa), ADM, correção passiva da deformidade, gaveta anterior/Lachman, dor na interlinha do lado oposto e na PF.",
          "RX: AP com carga, PA com carga a 45° de flexão (Rosenberg/Schuss), perfil (padrão de desgaste anterior × posterior, inclinação tibial para templating), axial de patela e panorâmica de membros inferiores (OPTEC proc. 35; KEITH cap. 13).",
          "Radiografias em estresse a 20° de flexão: varo confirma perda cartilaginosa de espessura total (osso-osso) no compartimento medial; valgo confirma cartilagem de espessura total no lateral — exigência para a AUJ medial (KEITH cap. 3). Argenson relatou melhor sobrevida após adotar estresse sistemático (MASTER cap. 29).",
          "Sem osso-osso confirmado (RX, estresse ou Rosenberg), Oxford não indica AUJ porque o resultado é imprevisível; RM/TC/cintilografia não ajudaram a confirmar a perda de espessura total (KEITH cap. 3). RM é útil quando há dúvida sobre o LCA (INSALL cap. 127).",
          "APF: TC ou RM axial para geometria troclear (orientação, profundidade, offset anterior, altura dos côndilos medial e lateral) e para a patela (Wiberg, espessura); Insall-Salvati para altura patelar (MASTER cap. 30).",
        ],
        figs: ["KEITH Fig. 2–1", "KEITH Fig. 2–3", "MASTER Fig. 28-1", "MASTER Fig. 30-2"],
      },
      {
        t: "Plataforma fixa × plataforma móvel",
        itens: [
          "Móvel (Oxford): componente femoral esférico e platô plano com inserto totalmente congruente; desgaste muito baixo (0,01 mm/ano) e sobrevida acima de 92% em 20 anos em séries de longo prazo (KEITH cap. 11).",
          "Oxford fase 3: sobrevida em 10 anos de 90–97% em séries de vários centros, a maioria em torno de 94–95% (INSALL cap. 130, Tab. 130.3).",
          "Complicação exclusiva da móvel: luxação do inserto — no registro britânico (NJR), 1,2 revisão por luxação/subluxação a cada 1.000 componentes-ano (INSALL cap. 130). Prevenção: espaços iguais, não “encher” o joelho, retirar osteófitos que impactam o inserto, LCA íntegro.",
          "Fixa: não depende de LCA íntegro da mesma forma e tolera melhor pequenos desequilíbrios; preocupações com tíbia toda em polietileno em idosos com muita ressecção tibial e inclinação aumentada (colapso medial) (KEITH cap. 24).",
          "Tíbia toda em polietileno: 11% de subsidência em 2,5 anos numa série com grande ressecção medial; usar o maior componente apoiado na cortical medial, do córtex medial ao LCA (KEITH cap. 24). Componente com base metálica distribui carga de forma mais difusa (KEITH cap. 26).",
          "Para a escola de Oxford, a congruência do inserto e o fêmur “embutido” tornam o implante mais tolerante à doença PF do que fêmures polirradiais de plataforma fixa (KEITH cap. 16).",
        ],
      },
      {
        t: "AUJ lateral: particularidades",
        itens: [
          "Indicação: artrose lateral isolada, não inflamatória, ligamentos íntegros, valgo passivamente corrigível. Contraindicações: doença medial ou PF avançada, valgo fixo ou > 10°, flexão < 90°, flexo > 10°, insuficiência do LCA (KEITH cap. 13; MASTER cap. 29).",
          "Com artrose PF associada à artrose lateral, a PF deve ser substituída — em geral, ATJ (INSALL cap. 125).",
          "Via: paralateral com artrotomia parapatelar lateral, liberando pouco do trato iliotibial em Gerdy (KEITH cap. 13); outros preferem via medial para não complicar uma futura conversão (Sah e Scott).",
          "Mecanismo de parafuso (screw-home): conferir a rotação do corte tibial em flexão e em extensão; o componente femoral tende a ficar lateralizado se não for centrado — colocar o guia de broca no meio do côndilo ou levemente lateral (KEITH cap. 13; MASTER cap. 29).",
          "Ressecção tibial mínima (1–2 mm abaixo do defeito) e espaço em flexão pelo menos 2 mm maior que o de extensão, reproduzindo a frouxidão lateral fisiológica em flexão sem hipercorrigir (MASTER cap. 29).",
          "Resultados de séries antigas e médias foram comparáveis aos da AUJ medial quando a seleção foi rigorosa (Ashraf; Pennington — KEITH cap. 13).",
        ],
        figs: ["KEITH Fig. 13–1", "KEITH Fig. 13–2", "MASTER Fig. 29-17"],
      },
      {
        t: "AUJ com reconstrução do LCA; bicompartimental; robótica",
        itens: [
          "AUJ + LCA: indicada no jovem com lesão traumática prévia do LCA e artrose medial secundária (desgaste central/posterior). Se predomina dor: tempo único; se predomina instabilidade: reconstruir o LCA primeiro e fazer a AUJ depois, se a dor persistir. Oxford relata mais de 50 casos com sobrevida semelhante à AAM com LCA íntegro (KEITH cap. 3).",
          "Argenson também obtém bom alívio da dor e estabilidade com LCA + AUJ, mas com ADM mais limitada que a AUJ isolada; sem LCA no paciente sedentário, aceita plataforma fixa com inclinação tibial ≤ 7° (INSALL cap. 127).",
          "Bicompartimental monobloco (medial + PF, preservando os dois cruzados): retira cerca de 50% menos osso que a ATJ; compartimento lateral sintomático e artrite inflamatória contraindicam (KEITH cap. 22).",
          "Monobloco × modular: o monobloco obriga a um meio-termo entre posição troclear e condilar; uma série de 42 casos teve 12% de revisões e 25% de dor anterior em curto prazo. A versão modular (AUJ + APF independentes) permite tamanho e alinhamento próprios de cada componente, mas os resultados ainda são de curto prazo (KEITH cap. 23).",
          "Metade de 470 joelhos artrósicos avaliados tinha doença medial + PF poupando o lateral (KEITH cap. 23) — população-alvo da bicompartimental.",
          "Robótica na AUJ: planejamento prévio do alinhamento e da ressecção, fresagem limitada a zonas de corte, menos outliers. Sobrevida livre de revisão de 98,8% em 2,5 anos (909 joelhos, 92% satisfeitos) e 97% em 2 anos (432 joelhos, falha mais comum = soltura asséptica) (MASTER cap. 28; KEITH cap. 14). Seguimento ainda curto.",
        ],
      },
      {
        t: "Artroplastia patelofemoral (APF)",
        itens: [
          "Indicação: artrose PF isolada em estágio final (primária, pós-traumática ou condromalácia avançada), com dor exclusivamente anterior e falha do tratamento conservador. Displasia troclear e leve inclinação/subluxação patelar não contraindicam (KEITH cap. 20; INSALL cap. 126).",
          "Contraindicações: qualquer artrose tibiofemoral ou condromalácia avançada nos compartimentos, artrite inflamatória, condrocalcinose tibiofemoral, instabilidade/mau alinhamento patelar não corrigido, patela baixa, mau alinhamento tibiofemoral, flexo > 10° ou perda de ADM > 10°, obesidade grave, dor psicogênica/síndrome dolorosa regional complexa (MASTER cap. 30; KEITH cap. 20).",
          "Dor à palpação da interlinha medial ou lateral sugere doença condral difusa, mesmo com RX quase normal, e contraindica a APF isolada (INSALL cap. 126).",
          "Insuficiência do LCA ou do LCP não contraindica, mas pode-se reconstruí-los para proteger a cartilagem tibiofemoral (INSALL cap. 126).",
          "Tríade de Leslie e Bentley que prediz lesão cartilaginosa PF: atrofia de quadríceps > 2 cm, derrame crônico e crepitação retropatelar (KEITH cap. 20).",
          "APF não corrige eixo nem rotação — o mau alinhamento precisa ser tratado antes ou no mesmo ato (KEITH cap. 20).",
          "Inlay × onlay: componentes trocleares inlay (embutidos na tróclea nativa) têm mais aprisionamento, subluxação e dor anterior; os onlay, que substituem toda a superfície anterior e ficam perpendiculares ao eixo AP do fêmur, reduziram muito as complicações PF. A causa principal de falha passou a ser a progressão da artrose tibiofemoral (INSALL cap. 126).",
          "Patelectomia como alternativa: reduz a potência de extensão em 25–60%, com falha de até 45% e aumento das forças tibiofemorais (KEITH cap. 20); MASTER cap. 30 a considera mutilante, preferindo, se for o caso, a facetectomia lateral.",
          "Resultados: 80–90% bons/excelentes em curto e médio prazo (INSALL cap. 126); sobrevida de até 98% em média de 17 anos em pacientes selecionados, e conversão para ATJ com resultado semelhante ao da ATJ primária, sem aumentos nem constrição (KEITH cap. 20).",
          "Perfil ideal: 55–60 anos, mas idosos de 60–85 anos também são bons candidatos (KEITH cap. 20). Fortalecer o quadríceps já no pré-operatório.",
        ],
        figs: ["INSALL Fig. 126.8", "INSALL Fig. 126.9", "MASTER Fig. 30-5"],
      },
      {
        t: "Técnica cirúrgica da AUJ medial — passo a passo",
        itens: [
          "1. Garrote alto; deixar a caixa de ATJ disponível e o consentimento para conversão (KEITH cap. 13; OPTEC proc. 35).",
          "2. Via parapatelar medial curta, sem everter a patela (deixá-la reduzida ajuda a orientar os componentes) (MASTER cap. 26). Cuidado com a via mínima: “é mais fácil abrir a porta do que olhar pelo buraco da fechadura” (KEITH cap. 9).",
          "3. Inspeção obrigatória antes de cortar: LCA (gancho), compartimento lateral e PF. LCA não funcional ou artrose lateral de espessura total → converter para ATJ (KEITH cap. 11; INSALL cap. 127).",
          "4. Retirar osteófitos do intercôndilo (evita o efeito “Maria Antonieta”, a guilhotina do LCA) e da borda medial do côndilo, liberando o LCM sem soltá-lo — não há liberação de LCM na AUJ (INSALL cap. 127; KEITH cap. 11).",
          "5. Corte tibial conservador, reproduzindo a inclinação nativa medida no perfil; no guia extramedular, cada 5 mm de deslocamento distal da barra aumenta a inclinação em cerca de 1° (OPTEC proc. 35). Corte vertical junto ao LCA sem lesá-lo. Proteger o LCM com afastador.",
          "6. Componente tibial: o maior possível, cobrindo de anterior a posterior e apoiado na cortical, sem saliência medial (MASTER cap. 26; KEITH cap. 24).",
          "7. Fêmur: corte distal e posterior protegendo LCM, LCA e cápsula posterior; não flexionar o componente por alavanca no guia de broca (OPTEC proc. 35). Oxford: técnica “fêmur primeiro” e guia 2+ para não ressecar tíbia demais (MASTER cap. 27).",
          "8. Equilíbrio: espaços simétricos de cerca de 2 mm em flexão e em extensão; 3 mm em flexão é aceitável. Flexão apertada → recortar a tíbia com mais inclinação (guia de 5° em vez de 3°) (MASTER cap. 26). Medir sem afastadores no espaço.",
          "9. Eixo final em leve varo mecânico: a haste de alinhamento deve passar um pouco lateral à cabeça femoral; se passar pelo centro, há hipercorreção — retirar mais do espaço em extensão (MASTER cap. 26).",
          "10. Cimentação: componente tibial apoiado primeiro posteriormente para expulsar o cimento para a frente; remover todo excesso posterior; joelho em extensão, nunca em hiperextensão, durante a cura (evita descolamento posterior da tíbia). Cimento com antibiótico em imunossuprimidos, diabéticos, cirurgia ou infecção prévia (OPTEC proc. 35; MASTER cap. 26).",
          "11. Plataforma móvel: inserto deve ficar cerca de 2 mm afastado da parede do componente tibial; testar estabilidade do inserto em toda a ADM (MASTER cap. 27).",
        ],
        figs: ["INSALL Fig. 127.6", "MASTER Fig. 26-28", "OPTEC Fig. 35.11"],
      },
      {
        t: "Complicações e modos de falha",
        itens: [
          "Progressão da artrose lateral: quase sempre por hipercorreção para valgo. Numa série, 83% evoluíram com colapso do espaço lateral; quando o eixo ficou neutro ou em leve varo mecânico, só 18% (KEITH cap. 24).",
          "Hipocorreção acentuada também falha: carga excessiva no polietileno e desgaste (MASTER cap. 26).",
          "Colapso/subsidência tibial medial: excesso de ressecção (entre 6 e 11 mm abaixo da superfície a tíbia é até 80% esponjosa), componente pequeno sem apoio cortical, fratura do platô por pinos (KEITH cap. 24).",
          "Soltura asséptica: técnica de cimentação e desenho (KEITH caps. 9 e 24).",
          "Desgaste do polietileno com ou sem soltura e progressão da artrose são os modos de falha tardia mais comuns nos desenhos contemporâneos (KEITH cap. 25).",
          "Falhas precoces: má seleção, infecção, colapso tibial medial, instabilidade ou mau posicionamento (KEITH cap. 25).",
          "Plataforma móvel: luxação do inserto (às vezes migrado para a bolsa suprapatelar) (INSALL cap. 130).",
          "Radiolucência: linhas finas, estáveis, com margem esclerótica são fisiológicas e não indicam soltura; radiolucência espessa (> 2 mm), mal definida e progressiva sugere infecção ou soltura (INSALL cap. 130).",
          "AUJ dolorosa: dor pode melhorar até 2 anos após a cirurgia; aspirar para hemartrose, infecção e cristais; checar saliência mediolateral do componente. O limiar para revisar AUJ dolorosa costuma ser mais baixo que o da ATJ, mas revisar sem causa definida é arriscado (KEITH cap. 26).",
          "Registros: revisão mais alta que a ATJ — duas vezes no registro norueguês, mais de 10% em 10 anos (contra 5% da ATJ) e 8,9% em 5 anos no australiano (KEITH cap. 25).",
        ],
        figs: ["KEITH Fig. 24–5", "KEITH Fig. 24–9", "INSALL Fig. 130.24", "INSALL Fig. 130.26"],
      },
      {
        t: "Conversão para ATJ",
        itens: [
          "Falhas tardias (desgaste, progressão da artrose) em geral convertem para ATJ primária CR ou PS, sem constrição adicional (KEITH cap. 25).",
          "Colapso tibial medial ou ressecção tibial excessiva geram defeitos maiores: preparar hastes, aumentos metálicos, enxerto e implante mais constrito. Na série de Aleto (32 conversões), o colapso medial respondeu por 47% das falhas; 87% eram tíbias todas em polietileno e 7 de 15 falharam antes de 16 meses, exigindo reconstrução complexa (KEITH cap. 25).",
          "Plataforma móvel com causa mecânica (progressão, soltura, luxação recorrente) e sem grande perda óssea: conversão simples (INSALL cap. 130).",
          "Luxação isolada do inserto móvel pode ser tratada com troca do inserto; Argenson trocou o polietileno desgastado de AUJ fixa por via mínima com bom resultado (INSALL caps. 127 e 130).",
          "APF → ATJ: resultado semelhante ao da ATJ primária (KEITH cap. 20).",
        ],
        figs: ["KEITH Fig. 25–4"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Contraindicações clássicas da AUJ",
        texto:
          "Kozinn-Scott e Tria excluem menores de 60 anos, pesados (82 kg / IMC > 33), ativos, osso exposto na PF e condrocalcinose. O grupo de Oxford considera essas contraindicações “desnecessárias” para a plataforma móvel: sem diferença de sobrevida por idade, IMC, atividade, condrocalcinose ou PF. MASTER (cap. 27) também não considera idade e obesidade contraindicações. Os critérios clássicos vieram de implantes fixos antigos; o restante da literatura ainda é dividido.",
        fontes: ["KEITH", "MASTER", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Artrose patelofemoral e AUJ medial",
        texto:
          "Oxford ignora a PF, exceto sulco e perda óssea da faceta lateral; Beard não viu pior resultado com osso exposto na PF. Argenson (INSALL cap. 127) considera perda total da cartilagem PF contraindicação, e MASTER (cap. 26) diz que a maioria pensa assim. INSALL cap. 125 conciliam: faceta medial pode ser ignorada; faceta lateral geralmente pede substituição; na AUJ lateral, PF doente pede ATJ.",
        fontes: ["KEITH", "INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "LCA deficiente",
        texto:
          "Tria: ausência na RM não contraindica se o exame for estável. Oxford: LCA precisa ser funcional; no jovem com lesão prévia, reconstrução do LCA + AUJ. INSALL cap. 129: contraindicação relativa na plataforma fixa (reduzir a inclinação tibial para neutro), mas maior risco de luxação na móvel. MASTER cap. 28: não absoluta se o desgaste for anterior no perfil. Argenson: plataforma fixa no sedentário, com inclinação ≤ 7°.",
        fontes: ["KEITH", "INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Via de acesso na AUJ lateral",
        texto:
          "KEITH (cap. 13) usa via parapatelar lateral sem dificuldade em conversões futuras; Sah e Scott preferem via medial justamente para facilitar uma eventual ATJ.",
        fontes: ["KEITH"],
      },
      {
        tipo: "diverge",
        tema: "Soltura asséptica: série de criadores × registros",
        texto:
          "Na Oxford fase 3, soltura asséptica respondeu por 0,2% das reoperações na série dos criadores e 3,6% no NJR; dor inexplicada 0,7% × 1,9%. INSALL cap. 130 atribui parte da diferença à leitura errada de radiolucências fisiológicas como soltura, levando a revisões desnecessárias.",
        fontes: ["INSALL", "KEITH"],
      },
      {
        tipo: "concorda",
        tema: "Não hipercorrigir o eixo",
        texto:
          "Todas as fontes recomendam deixar o membro em leve varo mecânico na AUJ medial (e sem hipercorrigir o valgo na lateral): a hipercorreção sobrecarrega o compartimento oposto e é a principal causa de progressão da artrose; hipocorreção acentuada desgasta o polietileno. A AUJ não corrige desequilíbrio ligamentar nem deformidade óssea.",
        fontes: ["MASTER", "KEITH", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "APF: instabilidade e doença tibiofemoral",
        texto:
          "Instabilidade ou mau alinhamento patelar não corrigido e qualquer artrose tibiofemoral contraindicam a APF; displasia troclear com componente onlay não contraindica. A progressão tibiofemoral é a principal causa de conversão.",
        fontes: ["KEITH", "MASTER", "INSALL"],
      },
    ],
    manejo: [
      "Pergunte onde dói (um dedo), se piora em escadas/agachamento (PF) ou na marcha (tibiofemoral), dor noturna, falseio, cirurgia prévia (OTA, menisco, LCA).",
      "Examine: deformidade e se corrige (varo a 20° de flexão), flexo e flexão máxima, Lachman/gaveta, dor na interlinha oposta, crepitação e trajetória patelar, impulso lateral na marcha.",
      "Peça AP com carga, PA a 45° (Rosenberg), perfil, axial de patela e panorâmica; em candidato a AUJ, radiografias em estresse em varo e valgo.",
      "Confirme osso-osso no compartimento doente e cartilagem preservada no oposto; sem osso-osso, não opere com AUJ — insista no conservador.",
      "Perfil: platô posterior preservado sugere LCA íntegro; erosão posterior = doença posteromedial → ATJ (ou LCA + AUJ no jovem).",
      "APF: só se a dor for exclusivamente anterior, com artrose PF em estágio final e sem dor na interlinha; peça TC/RM para tróclea e trate instabilidade antes.",
      "Contraindique AUJ/APF em artrite inflamatória, deformidade fixa, OTA prévia (Oxford), dor difusa ou expectativa irreal.",
      "Explique que a decisão final é intraoperatória (LCA, compartimento oposto, PF) e obtenha consentimento para ATJ.",
      "Pós-operatório: reavaliar com RX em 6 semanas e 1 ano; radiolucência fina estável não é soltura. Dor persistente: aspirar e esperar — a dor pode melhorar até 2 anos.",
    ],
    orientacoes: {
      conservador: [
        "Antes da AUJ/APF esgotar: anti-inflamatórios, fisioterapia, órtese de descarga, infiltração com corticoide ou viscossuplementação e perda de peso (OPTEC proc. 35).",
        "Na artrose PF: fisioterapia para mecânica patelofemoral, anti-inflamatório, infiltração, perda de peso e adaptação de atividades (KEITH cap. 20).",
      ],
      posop: [
        "Carga conforme tolerância desde o primeiro dia; internação curta (uma noite) ou alta precoce nos protocolos de recuperação rápida (OPTEC proc. 35; KEITH caps. 11 e 28).",
        "Analgesia multimodal e profilaxia de TEV estratificada por risco; a AUJ parece ter menor risco de TEV que a ATJ (KEITH cap. 29).",
        "Retorno ambulatorial com RX em cerca de 6 semanas; dor residual pode regredir até 2 anos (KEITH cap. 26).",
      ],
      fisioterapia: [
        "Isometria de quadríceps e elevação da perna estendida desde o pós-operatório imediato.",
        "Ganho precoce de extensão completa e flexão progressiva; marcha com apoio até controle do quadríceps.",
        "APF: priorizar fortalecimento do quadríceps (inclusive no pré-operatório), pois a insuficiência quadricipital é comum (KEITH cap. 20).",
      ],
      pode: [
        "Caminhar, bicicleta, natação e atividades recreativas de baixo impacto.",
        "Na série de Oxford, pacientes muito ativos (Tegner ≥ 5) tiveram bons escores e poucas falhas (KEITH cap. 3).",
      ],
      naoPode: [
        "Ganho de peso — aumenta a carga no implante e no compartimento remanescente.",
        "Ajoelhar e agachamentos profundos repetidos no início, sobretudo após APF.",
        "Ignorar dor nova no compartimento oposto ou derrame persistente: procurar reavaliação.",
      ],
    },
    fontes: [
      { f: "KEITH", ref: "caps. 2, 3, 9, 10, 11, 13, 14, 16, 20, 22, 23, 24, 25, 26, 28, 29" },
      { f: "MASTER", ref: "caps. 26 (AUJ fixa), 27 (AUJ móvel), 28 (AUJ robótica), 29 (AUJ lateral), 30 (APF)" },
      { f: "OPTEC", ref: "procs. 35 (AUJ) e 36 (APF)" },
      { f: "INSALL", ref: "caps. 125, 126, 127, 129, 130" },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "j-atj",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Artroplastia",
    titulo: "Artroplastia total do joelho: planejamento, alinhamento, balanceamento e técnica",
    resumo:
      "A ATJ é o padrão-ouro para a artrose tricompartimental e inflamatória. O sucesso depende de eixo, rotação dos componentes e espaços em flexão e extensão equilibrados. Quase todas as escolhas técnicas — retenção × substituição do LCP, recapeamento patelar, cimentada × não cimentada, alinhamento mecânico × cinemático, balanceamento de espaços × ressecção mensurada — têm defensores e dados divergentes.",
    tags: [
      "ATJ", "artroplastia total do joelho", "LCP", "posteroestabilizada", "mancal móvel", "recapeamento patelar",
      "cimentada", "não cimentada", "alinhamento cinemático", "balanceamento de espaços", "ressecção mensurada",
      "varo", "valgo", "flexo", "navegação", "robótica", "ácido tranexâmico", "garrote", "dreno", "TEV",
      "flexão média",
    ],
    secoes: [
      {
        t: "Indicação e avaliação pré-operatória",
        itens: [
          "Melhor indicação: artrose tricompartimental ou com componente inflamatório, após falha do tratamento conservador (INSALL cap. 125).",
          "Por ser eletiva, a ATJ não tem indicação absoluta; contraindicações absolutas são infecção ativa e incapacidade clínica de tolerar a cirurgia (ESSENT cap. 7).",
          "Infecção prévia no joelho: excluir infecção atual com hemograma, PCR, VHS e aspiração (ESSENT cap. 7).",
          "Idade: jovens têm resultados comparáveis, mas maior chance de revisão ao longo da vida; idosos têm mais complicações agudas, com resultado global semelhante — pesa mais o estado de saúde que a idade (ESSENT cap. 7).",
          "Diabetes aumenta o risco de infecção da ferida; demência ou falta de adesão à reabilitação podem contraindicar (ESSENT cap. 7).",
          "Otimização: controle glicêmico pré e pós-operatório; banho com antisséptico na véspera (BASICS cap. 4).",
          "Bilateral simultânea: mais complicações cardiopulmonares, confusão e transfusão; limitar a pacientes mais jovens (< 70 anos) sem doença cardiopulmonar. Se estagiada, intervalo de 3 a 6 meses teve menos desvantagens (ESSENT cap. 14).",
        ],
      },
      {
        t: "Planejamento radiográfico e anatomia do alinhamento",
        itens: [
          "RX: AP com carga, perfil, axial de patela e panorâmica dos membros inferiores com carga (eixo mecânico, ângulo de valgo distal do fêmur, arqueamento, deformidade extra-articular, material de síntese) (BASICS cap. 14; MASTER cap. 8).",
          "Interlinha natural: em média, tíbia proximal em 3° de varo e fêmur distal em 3° de valgo em relação aos eixos mecânicos (cerca de 87°); a filosofia clássica converte ambos para 90° (INSALL cap. 148).",
          "Meta clássica: eixo mecânico femorotibial global em 0 ± 3°; desvios associaram-se a desgaste, soltura e colapso (INSALL caps. 148 e 155).",
          "Corte femoral distal: em geral 5–6° de valgo anatômico no joelho varo e 3–4° no valgo, para não hipocorrigir (MASTER cap. 7).",
          "Rotação femoral: eixo transepicondilar, linha de Whiteside (perpendicular ao transepicondilar) e eixo condilar posterior; o transepicondilar costuma ficar 3–5° em rotação externa em relação ao condilar posterior, mas a relação varia entre pacientes — um guia fixo de 3° nem sempre basta (MASTER cap. 6).",
          "No valgo com côndilo lateral hipoplásico ou erosão posterior, referenciar só pelos côndilos posteriores leva a rotação interna do componente femoral (INSALL cap. 152).",
          "Guia intramedular femoral: entrada um pouco medial ao centro e anterior à origem do LCP; canal largo, arqueamento, sequela de fratura ou haste de ATQ pedem guia extramedular ou navegação. Furo de entrada maior (12,7 mm para haste de 8 mm) eliminou alterações gasométricas de embolia gordurosa (ESSENT cap. 14).",
          "Tíbia: guias intra e extramedulares dão alinhamento satisfatório; no extramedular, centrar sobre o tálus (não no meio dos maléolos) para evitar varo; até 66% dos valgos têm arqueamento tibial que engana o guia (ESSENT cap. 14).",
        ],
        figs: ["INSALL Fig. 148.1", "INSALL Fig. 148.2", "MASTER Fig. 6-5", "ESSENT Fig. 14-2", "ESSENT Fig. 14-3"],
      },
      {
        t: "Implantes: LCP, mancal, constrição e fixação",
        tabela: {
          cab: ["Opção", "A favor", "Contra / cuidado"],
          linhas: [
            ["Retenção do LCP (CR)", "Preserva osso intercondilar; teoricamente rolamento posterior e propriocepção; Berend a usa em quase todos os casos, inclusive AR (MASTER cap. 11)", "LCP tenso ou contraído dificulta a correção de deformidade; rolamento paradoxal anterior na flexão profunda; ruptura tardia, sobretudo na AR"],
            ["Substituição do LCP (PS, came-poste)", "Cinemática mais consistente; facilita equilíbrio em deformidade e flexo; indicada após patelectomia, com instabilidade posterior e na revisão; Dennis a usa em quase todos os casos (MASTER cap. 12)", "Mais osso retirado na caixa; desgaste do poste com hiperextensão (impacto a partir de ~10°); luxação sobre o poste se o espaço em flexão ficar frouxo"],
            ["Ultracongruente / anteroestabilizada", "Alternativa sem caixa quando o LCP é sacrificado ou após patelectomia (MASTER cap. 11)", "Poucos dados nas fontes"],
            ["Mancal móvel", "Menor tensão de contato e possível compensação de pequena má rotação tibial", "Sem superioridade funcional nem de sobrevida a longo prazo; mais luxação/subluxação do inserto, sobretudo em deformidade grave (reoperação de 10% em joelhos muito deformados com LCS — ESSENT cap. 14)"],
            ["Constrição em varo-valgo (CCK)", "Ligamento colateral insuficiente, liberação extensa, idoso com valgo grave (sem liberar)", "Mais tensão na interface; exige haste em geral"],
            ["Cimentada", "Padrão-ouro: sobrevida de 94–96% em 10–12 anos mesmo em < 55 anos (INSALL cap. 143)", "Interface osso-cimento pode deteriorar no jovem ativo (pouca evidência clínica)"],
            ["Não cimentada", "Potencial de fixação biológica duradoura no jovem; menor tempo cirúrgico", "Registros mostram taxa de falha um pouco maior; desenhos antigos falharam (parafusos com osteólise em mais de 30% em alguns, patela metálica) (INSALL cap. 144)"],
          ],
        },
        itens: [
          "Sobrevida: CR × PS não influenciou a revisão acumulada num registro comunitário de 14 anos; desenhos não cimentados e AUJ aumentaram o risco de revisão de forma independente (Gioe; ESSENT cap. 14).",
          "Varo pré-operatório > 15° com CR: menos ADM, mais dor, radiolucência e revisão (Laskin; ESSENT cap. 14).",
          "PS é contraindicada com insuficiência importante de colateral (precisa de constrição em varo-valgo) (MASTER cap. 12).",
          "Cimento com antibiótico na ATJ primária: em geral não adicionado (HANDBOOK cap. 6); recomendado em dose baixa (< 2 g por 40 g de cimento) só em pacientes de alto risco (INSALL cap. 172; OPTEC proc. 35).",
          "Temperatura na interface osso-cimento in vivo de 53–65 °C (coagulação do colágeno ósseo a partir de 70 °C) (HANDBOOK cap. 6).",
        ],
        figs: ["ESSENT Fig. 14-1", "MASTER Fig. 11-1", "MASTER Fig. 12-1"],
      },
      {
        t: "Patela: recapear sempre, nunca ou seletivamente",
        itens: [
          "A favor do recapeamento: ensaios com menos dor anterior e melhor subida de escadas; metanálise com redução de 13,8% do risco de dor anterior (Pakos); preferível na AR (ESSENT cap. 14).",
          "A favor de não recapear: equivalência em 10 anos em bilaterais randomizados; marcha e escadas sem diferença; no estudo britânico KAT (1.715 pacientes, 5 anos), sem efeito na função, revisão ou qualidade de vida (ESSENT cap. 14; INSALL cap. 145).",
          "Dos ensaios revisados no INSALL cap. 145, 11 não mostraram diferença clínica, 5 favoreceram recapear e 2 favoreceram não recapear. Em bilaterais, a preferência do paciente se divide (ex.: 35% pelo lado recapeado, 18% pelo não recapeado, 47% sem preferência).",
          "Registros: uso de recapeamento muito variável — cerca de 85% nos EUA, 77% na Dinamarca (2016) e 3% na Noruega (2016). Em registro de Minnesota, revisão por causa exclusivamente patelar de 0,8% com recapeamento × 4,8% sem (INSALL cap. 145).",
          "Seletivo: recapear se doença PF evidente, mau trajeto, idade > 60 anos, artrite inflamatória; considerar peso/altura e dor anterior pré-operatória (ESSENT cap. 14).",
          "Técnica: espessura patelar média de 22–24 mm; restaurar (ou reduzir 1–2 mm) a espessura composta — reduzir abaixo da nativa baixou a liberação lateral de 55% para 12%; aumentar a espessura em 10% eleva muito a força PF acima de 70° de flexão. Osso residual mínimo de 12 mm (alguns buscam 15 mm); abaixo de 11 mm a deformação superficial cresce exponencialmente (INSALL cap. 145).",
          "Medializar o componente patelar e lateralizar fêmur e tíbia sem saliência; teste “sem polegar” (no thumb) antes de fechar; preservar a artéria genicular superolateral se fizer liberação lateral (MASTER cap. 6; INSALL cap. 145).",
        ],
        figs: ["INSALL Fig. 145.27", "INSALL Fig. 145.34", "ESSENT Fig. 14-4", "ESSENT Fig. 14-5"],
      },
      {
        t: "Alinhamento mecânico × cinemático",
        itens: [
          "Mecânico neutro: cortes perpendiculares aos eixos mecânicos; o fêmur recebe rotação externa para fechar o espaço em flexão. Resseca mais do côndilo medial distal e do platô lateral, muda o nível e a obliquidade da interlinha e pode tensionar de forma anormal colaterais e LCP (MASTER cap. 8; INSALL cap. 148).",
          "Varo constitucional: para alguns pacientes o neutro é anormal e exigiria liberação medial; o cirurgião escolhe entre neutro “não fisiológico” e restaurar a anatomia aceitando varo mecânico (Bellemans; INSALL cap. 148).",
          "Cinemático: ressecções iguais (descontando cartilagem e osso perdidos) para recolocar a interlinha pré-artrósica; tíbia em leve varo, fêmur sem rotação externa adicional. Pode ser feito com instrumentos manuais, guias personalizados ou navegação (MASTER cap. 8).",
          "Contraindicações ao cinemático: insuficiência de colaterais, deformidade grave que exige implante estabilizado, flexo importante com liberação extensa, grande perda óssea com haste (MASTER cap. 8).",
          "No cinemático, panorâmica com carga é muito recomendada; medir ângulo femoral distal lateral e ângulo tibial proximal medial; espaços com os componentes de prova dentro de 1–2 mm (MASTER cap. 8).",
          "Atenção: retirar grandes osteófitos femorais posteriores pode afrouxar o joelho em flexão depois de equilibrado (MASTER cap. 8).",
        ],
        figs: ["MASTER Fig. 8-1", "MASTER Fig. 8-4", "MASTER Tabela 8-1"],
      },
      {
        t: "Balanceamento de espaços × ressecção mensurada",
        itens: [
          "Ressecção mensurada: retirar a mesma espessura que o implante repõe; rotação femoral por referências ósseas (transepicondilar, Whiteside, condilar posterior, “sinal do piano de cauda” no corte anterior, corte posterior medial mais espesso que o lateral) (MASTER cap. 6).",
          "Referência posterior garante espaço em flexão constante, mas arrisca entalhe (notching) do córtex anterior — os autores aumentam um tamanho; referência anterior reduz o entalhe mas varia o espaço em flexão (MASTER cap. 6).",
          "Balanceamento de espaços: corte tibial a 90°, equilíbrio em extensão e depois rotação femoral paralela à tíbia com os ligamentos tensionados, criando espaço em flexão retangular (MASTER cap. 7).",
          "Armadilha do balanceamento de espaços: um corte tibial em varo leva a menos liberação medial e componente femoral em rotação interna; colateral frouxo distorce a rotação (MASTER cap. 7; INSALL cap. 152).",
          "Em estudo citado no INSALL cap. 152, nenhum joelho com balanceamento de espaços teve levantamento condilar > 1 mm, contra 25 no grupo de ressecção mensurada; levantamento de 1–1,5 mm associa-se a mais desgaste.",
          "Muitos cirurgiões combinam as duas técnicas; conhecer ambas é útil (MASTER cap. 6).",
          "Tíbia: maior componente sem saliência, rotação com o centro no limite entre os terços medial e médio da tuberosidade anterior da tíbia (MASTER cap. 6).",
        ],
        figs: ["MASTER Fig. 6-6", "MASTER Fig. 6-8E", "ESSENT Fig. 11-12"],
      },
      {
        t: "Correção de deformidades",
        itens: [
          "Varo: contratura de LCM, cápsula posteromedial, pata de ganso e semimembranoso; o LCL só alonga tardiamente. Sequência: retirar osteófitos mediais (desfazem o efeito de arco sobre o LCM) e liberar subperiostealmente o LCM profundo; se necessário, semimembranoso e cápsula posteromedial, depois LCM superficial e pata de ganso. Alternativas: perfurações com agulha (pie-crusting) do LCM; reduzir o platô medial e lateralizar a tíbia (MASTER caps. 7 e 13; HANDBOOK cap. 3).",
          "Valgo: contratura de trato iliotibial, bíceps, LCL, poplíteo e cápsula posterolateral; o LCM pode estar alongado. Retirar osteófitos e fazer múltiplas perfurações (pie-crusting) de trato iliotibial, retináculo lateral e LCL de dentro para fora, preservando o poplíteo, até espaço retangular com abertura lateral elástica de 2–3 mm (MASTER caps. 7 e 13).",
          "No valgo, não aprofundar a lâmina mais de 1 cm na região posterolateral: o nervo fibular comum fica em média a 1,49 cm da borda óssea (MASTER cap. 13). Valgo grave: liberar o poplíteo/LCL do epicôndilo ou osteotomia do epicôndilo lateral; liberação excessiva causa instabilidade rotatória e em flexão → implante com constrição em varo-valgo (MASTER cap. 13).",
          "Escola de Insall (HANDBOOK cap. 4): começar seccionando transversalmente a cápsula posterolateral e o ligamento arqueado logo abaixo do poplíteo; em idosos de baixa demanda, prótese condilar constrita sem liberações para evitar paralisia fibular e instabilidade.",
          "Liberação lateral da patela no valgo é frequente (62–100% em séries citadas) (HANDBOOK cap. 4).",
          "Flexo: osteófitos posteriores e cápsula posterior retraída. Retirar osteófitos posteriores (laminador no compartimento oposto a 90°), liberar a cápsula posterior e, se ainda apertado em extensão, ressecar alguns milímetros a mais de fêmur distal — isso eleva a interlinha (HANDBOOK cap. 5; MASTER cap. 23). Acima de 50° de flexo os colaterais estão sempre envolvidos (HANDBOOK cap. 5).",
          "Recurvato: risco de recidiva por insuficiência posterior; avaliar causa neuromuscular; casos de quadríceps fraco/poliomielite podem exigir dobradiça rotatória com batente de hiperextensão (MASTER caps. 14 e 25).",
          "Nunca terminar a cirurgia com componentes não constritos num joelho desequilibrado (MASTER cap. 13).",
        ],
        figs: ["MASTER Fig. 13-1", "MASTER Fig. 13-2", "MASTER Fig. 13-8", "MASTER Fig. 13-14", "MASTER Fig. 13-16", "MASTER Fig. 7-3"],
      },
      {
        t: "Deformidade extra-articular e casos complexos",
        itens: [
          "Causas: OTA hipercorrigida, consolidação viciosa de fratura, deformidade congênita ou metabólica. Em geral os ligamentos estão normais; a deformidade está fora da articulação (ESSENT cap. 21).",
          "Deformidade extra-articular ≥ 10° no plano coronal ou ≥ 20° no sagital pode gerar desequilíbrio complexo dos colaterais se corrigida só com cortes e liberações; considerar osteotomia corretiva simultânea ou estagiada (fixada com placa ou haste bloqueada) (ESSENT cap. 21). Alguns autores recomendam osteotomia acima de 15° (ESSENT cap. 21).",
          "Cicatrizes: incisões oblíquas ou posteriores de meniscectomia antigas e incisões transversais a 90° (patelectomia, OTA) podem ser ignoradas; usar a incisão longitudinal mais lateral utilizável (ESSENT cap. 21; INSALL cap. 170).",
          "ATJ após OTA e ATJ no joelho rígido/anquilosado: planejamento próprio, exposição estendida frequente (BASICS caps. 27 e 28; MASTER cap. 16).",
          "Navegação é útil com material de síntese, deformidade femoral, canal obstruído e obesos (MASTER cap. 10).",
        ],
      },
      {
        t: "Navegação, guias personalizados e robótica",
        itens: [
          "Navegação reduz outliers do eixo mecânico: em ensaio de um cirurgião, eixo fora de ± 3° em 9,2% navegados × 21,6% convencionais; componentes dentro de 3° em 90,8% × 76,2% (MASTER cap. 10). Em outro estudo, 28% fora de 3° na técnica convencional e nenhum no navegado (INSALL cap. 159).",
          "Registro australiano (2003–2012): a navegação reduziu a revisão global e por soltura/osteólise em pacientes com menos de 65 anos (de Steiger; MASTER cap. 10). Registro nacional também mostrou menos soltura e osteólise (INSALL cap. 159).",
          "Ainda se discute se custo, curva de aprendizado e tempo cirúrgico se traduzem em função e sobrevida melhores (ESSENT cap. 14).",
          "Guias personalizados (por TC ou RM): menos instrumentos e tempo de sala, alinhamento consistente e menos outliers (MASTER cap. 9). Diferença > 3° na rotação femoral caiu de 22,9% (convencional) para 2,2% com guias (INSALL cap. 159).",
          "Mesmo com navegação, a rotação femoral pode errar mais de 5° nas mãos de vários cirurgiões (INSALL cap. 159).",
          "Robótica na ATJ: os capítulos do INSALL (162) estão só com título nesta edição; os dados de robótica nas fontes referem-se à AUJ (ver tema de AUJ).",
        ],
      },
      {
        t: "Vias de acesso",
        itens: [
          "Parapatelar medial: padrão, exposição máxima e extensível; se a eversão da patela for difícil, estender a artrotomia proximalmente (MASTER caps. 1 e 6).",
          "Midvastus: divulsão do vasto medial a partir do polo superomedial; corte afiado limitado a 4,5 cm da borda patelar (ramos do nervo femoral); usada em cerca de 80% dos casos de uma das escolas, com incisão de 7,5–12 cm. Contraindicações relativas: homens musculosos, IMC > 40, deformidade coronal grave (MASTER cap. 2).",
          "Liberação lateral: 3% com midvastus × 50% com parapatelar (Engh); em randomizado, 4% × 45%. Outros ensaios não acharam diferença funcional (MASTER cap. 2; ESSENT cap. 14).",
          "Subvastus: preserva todo o quadríceps; tradicionalmente evitado em obesos e musculosos; a versão “mini-subvastus” não everte a patela (MASTER cap. 3).",
          "Minimamente invasiva: recuperação inicial mais rápida, que desaparece por volta de 3 meses; em uma série, 4 de 30 incisões pequenas tiveram tíbia em varo (< 87°) (ESSENT cap. 14).",
        ],
        figs: ["MASTER Fig. 2-2", "ESSENT Fig. 9-1", "ESSENT Fig. 9-6"],
      },
      {
        t: "Técnica cirúrgica — passo a passo (ressecção mensurada, PS)",
        itens: [
          "1. Antibiótico profilático até 1 h antes da incisão (até 2 h para vancomicina); dose dobrada de cefazolina acima de 80 kg; garrote alto (BASICS caps. 4 e 16).",
          "2. Incisão mediana, artrotomia parapatelar medial; liberar o LCM profundo conforme a deformidade; excisar parte do coxim adiposo.",
          "3. Fêmur distal: furo de entrada um pouco medial e acima do intercôndilo (fazer notchplasty se osteófitos encobrirem a referência), irrigar o canal, guia intramedular; corte distal no valgo planejado (MASTER cap. 6).",
          "4. Tíbia: corte perpendicular ao eixo mecânico no coronal, inclinação conforme o implante; guia centrado proximalmente (desvio rotacional do guia gera corte em varo/valgo) (MASTER cap. 6).",
          "5. Rotação e tamanho femoral com todas as referências; corte anterior primeiro e conferir o piano de cauda; cortes posteriores e chanfros; caixa se PS (MASTER cap. 6).",
          "6. Retirar meniscos, osteófitos posteriores e corpos livres; equilibrar espaços em extensão e em flexão (ver deformidades). Espaço em extensão apertado gera flexo pós-operatório ou instabilidade compensatória em flexão (MASTER cap. 6).",
          "7. Tíbia: maior componente sem saliência, rotação pela tuberosidade; prova com componentes, ADM completa, estabilidade em 0°, 30° e 90° e trajetória patelar (MASTER cap. 6).",
          "8. Patela: medir espessura, ressecar para restaurar a espessura composta, componente medializado (INSALL cap. 145).",
          "9. Cimentação: lavagem pulsátil, osso seco, cimento pressurizado; tíbia e fêmur podem ser cimentados em dois tempos (HANDBOOK cap. 6; BASICS cap. 20).",
          "10. Injeção periarticular, fechamento em flexão, curativo sem compressão sobre a cabeça da fíbula (MASTER cap. 38; INSALL cap. 169).",
          "Pérolas: lateralizar fêmur e tíbia sem saliência e medializar a patela; checar internamente a rotação femoral por várias referências; evitar flexão excessiva do componente femoral e inclinação tibial excessiva no PS (impacto anterior do poste) (MASTER caps. 6 e 23).",
        ],
        figs: ["MASTER Fig. 6-2", "MASTER Fig. 6-5", "BASICS cap. 20 (fotos de cimentação)"],
      },
      {
        t: "Perioperatório: dor, sangramento, TEV e antibiótico",
        itens: [
          "Ácido tranexâmico: em revisão de 15 ensaios, reduziu a perda total em 487 mL (127 mL intraoperatória, 245 mL pós) e a necessidade de transfusão em 56%; seguro, sem aumento de eventos adversos. Selante de fibrina também reduziu perdas (BASICS cap. 2).",
          "Hemoglobina pré-operatória é o melhor preditor de transfusão; tratar anemia (ferro) antes. Eritropoetina reduz transfusão, mas o custo é inaceitável (BASICS cap. 2; KEITH cap. 30).",
          "Garrote: reduz perda intraoperatória, mas não necessariamente a total. Pressão de 250–300 mmHg se a cirurgia durar menos de 2 h; acima de 2 h, desinsuflar 10 min e repetir a cada hora (BASICS caps. 2 e 16). Com anestesia peridural contínua, limitar a 320 mmHg e evitar compressão da perna para não lesar o nervo fibular (INSALL cap. 169).",
          "Dreno: vários estudos não mostram benefício e alguns mostram dano (perde o efeito de tamponamento, aumenta sangramento); sem diferença em infecção nem em ADM (BASICS cap. 3). MASTER cap. 2 evita drenos salvo sangramento incomum.",
          "Analgesia: injeção periarticular por peso (ropivacaína, epinefrina, cetorolaco, morfina em 120 mL) permitiu mobilização e alta mais rápidas que bloqueios periféricos, com dor semelhante; evitar injetar epinefrina no subcutâneo (necrose de pele) (MASTER cap. 38).",
          "TEV: sem profilaxia, TVP em cerca de 50% das ATJ unilaterais e 75% das bilaterais (INSALL cap. 169). ACCP 2012 (citada em BASICS cap. 1): profilaxia farmacológica ou compressão pneumática por 10–14 dias, podendo estender a 35; HBPM preferida, iniciada 12 h antes ou depois. AAOS: estratificar risco, aceitar AAS em quem não tem risco elevado de embolia, evitar HBPM se risco de sangramento; compressão mecânica e mobilização precoce para todos (KEITH cap. 29).",
          "Antibiótico: cefazolina ou cefuroxima; clindamicina ou vancomicina em alérgicos; vancomicina se colonização por MRSA ou surto; não manter mais de 24 h; redose intraoperatória (cefazolina a cada 2–5 h) (BASICS cap. 4).",
          "Febre pós-operatória com sinais de alerta: início após o 3º dia, > 39 °C, duração de vários dias (BASICS cap. 1).",
        ],
      },
      {
        t: "Instabilidade em flexão média",
        itens: [
          "Definição (Victor): instabilidade coronal e sagital entre 15° e 60° de flexão, apesar de espaços em flexão e em extensão iguais (INSALL cap. 154).",
          "Causa principal: elevação da interlinha — p. ex., ressecar mais fêmur distal para compensar espaço em extensão apertado, ou instrumento apoiado num côndilo erodido. Em cadáver, elevar a interlinha em 2 e 4 mm (com espaços em 0° e 90° mantidos iguais por poli mais espesso) gerou instabilidade em flexão média (INSALL cap. 154).",
          "Prevenção: restaurar o nível da interlinha medial distal e posterior; tratar flexo com liberação posterior e osteófitos antes de ressecar mais fêmur; evitar componente femoral pequeno (sobe a interlinha em flexão) (INSALL caps. 152 e 154; HANDBOOK cap. 8).",
          "Testar estabilidade a 30° nas provas, não só em 0° e 90° (INSALL cap. 173).",
        ],
        figs: ["INSALL Fig. 154.1"],
      },
      {
        t: "Resultados",
        itens: [
          "Sobrevida da ordem de 95% em 15 anos e mais de 90% em 10–15 anos em séries citadas (ESSENT caps. 15 e 16).",
          "ATJ cimentada PS: bons/excelentes em 98% de 1.200 joelhos (Scuderi); sucesso de 95% em 14 anos (Ranawat) (INSALL cap. 143).",
          "Mesmo assim, a satisfação é inferior à da ATQ — um dos motivos do interesse em alinhamento anatômico e em artroplastias parciais (INSALL cap. 148).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Retenção × substituição do LCP",
        texto:
          "Berend (MASTER cap. 11) indica CR em praticamente todas as ATJ primárias, inclusive AR e deformidades graves; Dennis (MASTER cap. 12) usa PS em praticamente todas, citando rolamento paradoxal, ruptura tardia do LCP na AR e após patelectomia. ESSENT (cap. 14) não vê diferença clínica, radiográfica nem de sobrevida, mas lembra que equilibrar deformidades é mais difícil retendo o LCP.",
        fontes: ["MASTER", "ESSENT"],
      },
      {
        tipo: "diverge",
        tema: "Recapeamento patelar",
        texto:
          "ESSENT (cap. 14) traz ensaios e metanálise a favor (menos dor anterior) e ensaios equivalentes; indica recapear seletivamente (PF evidente, mau trajeto, > 60 anos, inflamatória) e sempre na AR. INSALL (cap. 145): a maioria dos ensaios não mostra diferença; registros variam de 3% (Noruega) a cerca de 85% (EUA), e em Minnesota a revisão por causa patelar foi maior sem recapeamento. Os capítulos “sempre” e “nunca” do INSALL (146 e 147) estão só com título.",
        fontes: ["ESSENT", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Cimentada × não cimentada",
        texto:
          "INSALL cap. 143 mantém a cimentada como padrão-ouro, com sobrevida de 94–96% em 10–12 anos abaixo de 55 anos. INSALL cap. 144 e HANDBOOK cap. 7 defendem a não cimentada no jovem pela fixação biológica, mas registros mostram falha um pouco maior e desenhos antigos falharam. ESSENT (cap. 14) cita registro em que os não cimentados tiveram revisão acumulada de 34,1% × 15,5% dos cimentados em 14 anos.",
        fontes: ["INSALL", "HANDBOOK", "ESSENT"],
      },
      {
        tipo: "diverge",
        tema: "Alinhamento mecânico × cinemático",
        texto:
          "INSALL (cap. 148) registra o consenso de 0 ± 3° como alvo, mas questiona o neutro no varo constitucional. MASTER (cap. 8) defende o cinemático para qualquer candidato ao mecânico, exceto colaterais insuficientes, deformidade grave, flexo grande ou perda óssea com haste. Os capítulos do INSALL sobre cinemático (160) estão só com título; não há dados de longo prazo nas fontes.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Balanceamento de espaços × ressecção mensurada",
        texto:
          "Defensores do balanceamento de espaços relatam melhor rotação femoral e menos levantamento condilar; os da ressecção mensurada confiam mais nas referências ósseas, sobretudo porque colateral frouxo ou corte tibial errado distorcem a rotação no balanceamento. MASTER (cap. 6) e INSALL (cap. 153) recomendam conhecer e combinar as duas.",
        fontes: ["MASTER", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Sequência de liberação no valgo",
        texto:
          "MASTER (cap. 13) usa pie-crusting de dentro para fora (trato iliotibial, retináculo, LCL) preservando o poplíteo, e osteotomia do epicôndilo lateral no valgo grave. HANDBOOK (cap. 4, escola de Insall) começa pela secção transversa da cápsula posterolateral/arqueado e usa prótese constrita sem liberação em idosos de baixa demanda. INSALL (cap. 173) observa que liberações sequenciais clássicas tendem à liberação excessiva.",
        fontes: ["MASTER", "HANDBOOK", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Mancal móvel",
        texto:
          "Vantagem teórica de menor tensão de contato e desgaste; ESSENT (cap. 14) e BASICS (cap. 24) mostram boa sobrevida em séries, mas sem superioridade de função ou sobrevida a longo prazo e com mais problemas do inserto, sobretudo em deformidade grave.",
        fontes: ["ESSENT", "BASICS"],
      },
      {
        tipo: "diverge",
        tema: "Dreno, garrote e via de acesso",
        texto:
          "Dreno: BASICS (cap. 3) conclui que não traz benefício e pode prejudicar; parte dos cirurgiões ainda o usa por crença em menos hematoma e infecção, sem confirmação em metanálise. Garrote: reduz sangramento intraoperatório, não necessariamente o total. Midvastus × parapatelar: menos liberação lateral e recuperação inicial melhor em alguns ensaios, sem diferença em outros nem a longo prazo.",
        fontes: ["BASICS", "MASTER", "ESSENT"],
      },
      {
        tipo: "diverge",
        tema: "Profilaxia de TEV",
        texto:
          "ACCP (como citada em BASICS cap. 1) trata todos como alto risco e prefere HBPM por 10–35 dias; AAOS (KEITH cap. 29) estratifica risco de embolia e de sangramento e aceita AAS isolado nos de risco usual. As fontes são de 2008–2015: diretrizes posteriores ampliaram o uso de AAS e de anticoagulantes orais diretos — verifique o protocolo vigente do serviço.",
        fontes: ["BASICS", "KEITH", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Ácido tranexâmico",
        texto:
          "As fontes que abordam o tema concordam que o ácido tranexâmico reduz perda sanguínea e transfusão sem aumentar eventos adversos; compõe o protocolo multimodal com otimização da hemoglobina pré-operatória.",
        fontes: ["BASICS", "KEITH"],
      },
    ],
    manejo: [
      "Confirme artrose avançada sintomática (RX com carga) e falha do conservador por tempo suficiente; dor desproporcional ao RX → investigar quadril, coluna e expectativas.",
      "Examine: deformidade e se corrige, flexo, flexão máxima, estabilidade dos colaterais e do LCP, aparelho extensor, pele e cicatrizes, pulsos e nervos.",
      "Peça AP com carga, perfil, axial de patela e panorâmica; TC/RM só em deformidade complexa, guias personalizados ou suspeita de osteonecrose.",
      "Otimize: glicemia, anemia (ferro), tabagismo, peso, focos infecciosos (dentes, pele, urina); suspenda ou ajuste imunossupressores com o reumatologista.",
      "Planeje: eixo, cortes, tamanho, necessidade de constrição (colateral insuficiente, valgo grave), haste ou aumento (defeito), via estendida (rigidez, patela baixa).",
      "Deformidade extra-articular ≥ 10° coronal ou ≥ 20° sagital: discutir osteotomia associada; material de síntese: navegação ou guia extramedular.",
      "Infecção prévia no joelho: PCR, VHS e aspiração antes de indicar.",
      "Combine com o paciente: expectativa de alívio da dor, tempo de recuperação (meses), atividades permitidas e risco de insatisfação.",
      "Reavalie em 2 e 6 semanas (ferida, ADM, TEV) e em 3 meses; flexão parada entre 6 e 12 semanas → considerar manipulação sob anestesia.",
    ],
    orientacoes: {
      conservador: [
        "Perda de peso, fortalecimento de quadríceps e glúteos, analgésicos/anti-inflamatórios, órtese, bengala, infiltração; ATJ quando a dor limita a vida apesar disso.",
        "Reabilitação pré-operatória (orientações de marcha, transferências, exercícios) acelera a independência após a cirurgia (ESSENT cap. 23).",
      ],
      posop: [
        "Fase I (internação): mobilização e fisioterapia no mesmo dia nos protocolos multimodais; controle de dor, edema, ADM e quadríceps (ESSENT cap. 23).",
        "Fase II (domiciliar) e III (ambulatorial) até recuperar a função prévia (ESSENT cap. 23).",
        "Com analgesia multimodal e injeção periarticular, a maioria tem alta em uma a duas noites; alta no mesmo dia em casos selecionados (MASTER cap. 38).",
        "Carga total conforme tolerância com implantes cimentados (ESSENT cap. 23).",
        "Profilaxia de TEV pelo protocolo do serviço (mínimo 10–14 dias, até 35 em risco maior — BASICS cap. 1); compressão mecânica e deambulação precoce.",
      ],
      fisioterapia: [
        "Metas de flexão: cerca de 65° para a fase de balanço, 90° para atividades diárias e escadas, 105° para levantar de cadeira baixa (ESSENT cap. 23).",
        "Movimento passivo contínuo (CPM): estudos contraditórios, sem benefício a longo prazo; não substitui a fisioterapia ativa (ESSENT cap. 23).",
        "Isometria de quadríceps, elevação da perna estendida, extensão completa desde o início (evitar coxim sob o joelho), cadeia cinética fechada progressiva.",
      ],
      pode: [
        "Caminhada, bicicleta ergométrica, natação, hidroginástica, golfe e dança.",
        "Dirigir quando tiver controle do membro e sem opioides (em geral após algumas semanas; perna esquerda antes).",
      ],
      naoPode: [
        "Esportes de impacto e de contato (corrida, saltos, futebol) — aumentam desgaste e risco de soltura.",
        "Travesseiro sob o joelho para dormir (favorece flexo).",
        "Procedimentos dentários ou invasivos sem avisar que tem prótese; ignorar febre, vermelhidão ou secreção na ferida.",
      ],
    },
    fontes: [
      { f: "MASTER", ref: "caps. 1, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 23, 25, 38" },
      { f: "INSALL", ref: "caps. 125, 143, 144, 145, 148, 149, 152, 153, 154, 155, 159, 169, 172 (vários capítulos em inglês, 141, 146, 147, 156–158, 160–165, só com título)" },
      { f: "ESSENT", ref: "caps. 7, 9, 11, 14, 15, 16, 21, 23" },
      { f: "BASICS", ref: "caps. 1, 2, 3, 4, 14, 16, 19, 20, 21, 24, 26, 27, 28" },
      { f: "HANDBOOK", ref: "caps. 1–7" },
      { f: "KEITH", ref: "caps. 29 e 30 (TEV e sangramento)" },
      { f: "OPTEC", ref: "procs. 35 e 37–42" },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "j-atj-complicacoes-revisao",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Artroplastia",
    titulo: "Complicações e revisão da artroplastia total do joelho",
    resumo:
      "As falhas precoces da ATJ são dominadas por infecção, instabilidade, soltura e rigidez; as tardias, por desgaste, osteólise e soltura. Toda ATJ dolorosa é infectada até prova em contrário. A revisão segue princípios fixos: exposição segura, retirada com mínima perda óssea, plataforma tibial, estabilidade em flexão e depois em extensão, defeitos tratados por zonas e constrição mínima suficiente.",
    tags: [
      "revisão", "infecção periprotética", "IPP", "DAIR", "dois tempos", "espaçador", "soltura asséptica",
      "osteólise", "AORI", "cones", "mangas", "aumentos", "hastes", "constrição", "dobradiça rotatória",
      "rigidez", "artrofibrose", "instabilidade", "aparelho extensor", "revisão patelar", "acesso estendido",
    ],
    secoes: [
      {
        t: "Epidemiologia e modos de falha",
        itens: [
          "Estima-se que 8,2% das ATJ serão revisadas; revisão abaixo de 3% nos primeiros 2 anos (Heck) (ESSENT cap. 16).",
          "Falhas precoces: em Fehring (revisões em até 5 anos), infecção 38%, instabilidade 27%, soltura 13%, PF 8%, desgaste/osteólise 7%; em Sharkey (até 2 anos), infecção 25,4%, instabilidade 21,2%, soltura 16,9%, artrofibrose 16,9%, mau alinhamento 11,9%, desgaste 11,8% (ESSENT cap. 15).",
          "Infecção: 0,39% na primária e 0,97% na revisão numa série de 6.489 artroplastias; taxa ideal próxima de 1% (ESSENT cap. 15).",
          "Avaliação da ATJ dolorosa: dor ligada à atividade sugere causa mecânica (soltura, falha de componente, PF); dor contínua sugere infecção ou síndrome dolorosa regional complexa; excluir dor referida (quadril, coluna) (ESSENT cap. 16).",
          "Queixa de “instabilidade” não fecha diagnóstico: falseio pode vir de dor, flexo, fraqueza de quadríceps, quadril, radiculopatia ou luxação patelar (INSALL cap. 173).",
        ],
      },
      {
        t: "Rigidez e artrofibrose",
        itens: [
          "Fatores do paciente: flexão pré-operatória baixa (principal preditor, sobretudo < 75°), obesidade, cirurgia prévia, jovem, tabagismo, diabetes (MASTER cap. 23).",
          "Erros que limitam a extensão: espaço em extensão apertado, osteófitos posteriores, cápsula posterior não liberada, componente femoral em flexão ou inclinação tibial excessiva no PS (impacto do poste) (MASTER cap. 23).",
          "Erros que limitam a flexão: espaço em flexão apertado, componente grande ou posteriorizado, tíbia com inclinação anterior, osteófitos posteriores (osteófito > 6,48 mm limitou a flexão a 105° em modelo), perda de offset condilar posterior (perder 3 mm reduziu 7–10° de flexão), interlinha elevada, PF “cheia” (cada 2 mm de espessura patelar a mais custou cerca de 3° de flexão), fêmur em rotação interna (média de 4,7° no grupo com artrofibrose) (MASTER cap. 23).",
          "Investigar sempre infecção (PCR, VHS, aspiração) antes de rotular artrofibrose (MASTER cap. 23).",
          "Conduta: fisioterapia intensa nas primeiras 6 semanas; manipulação sob anestesia entre 6 e 12 semanas — após 12 semanas a eficácia cai muito. Antes, checar osteopenia e entalhe femoral anterior (risco de fratura). Riscos: fratura, ruptura tendínea, deiscência e hematoma (MASTER cap. 23).",
          "Rigidez tardia com causa mecânica (componente mal posicionado ou grande): revisão dos componentes, não apenas artrólise (MASTER cap. 23).",
        ],
        figs: ["MASTER Fig. 23-4", "MASTER Fig. 23-10"],
      },
      {
        t: "Instabilidade",
        tabela: {
          cab: ["Tipo", "Causa típica", "Conduta"],
          linhas: [
            ["Extensão simétrica", "Ressecção excessiva de fêmur distal (desigualdade de espaços)", "Não resolver com poli mais espesso (aperta a flexão e eleva a interlinha); aumentar fêmur distal (aumentos) na revisão (INSALL cap. 173)"],
            ["Extensão assimétrica (mais comum)", "Deformidade não corrigida ou liberação excessiva; lesão do LCM", "Rebalancear; avançar LCL se liberação medial não basta; constrição em varo-valgo se colateral insuficiente; reparar LCM lesado e proteger com órtese (INSALL cap. 173)"],
            ["Flexão", "Espaço em flexão maior que o de extensão (fêmur pequeno, inclinação excessiva, LCP rompido no CR); dor anterior e derrame recorrente", "Revisão para igualar espaços (fêmur maior/aumentos posteriores) e PS ou constrição; gaveta a 90° sentado ajuda no diagnóstico (INSALL cap. 173; HANDBOOK cap. 8)"],
            ["Flexão média", "Elevação da interlinha", "Restaurar a interlinha (ver tema de ATJ) (INSALL cap. 154)"],
            ["Recurvato", "Fraqueza de quadríceps, doença neuromuscular, insuficiência posterior", "Dobradiça rotatória com batente de hiperextensão (MASTER cap. 25)"],
            ["Global", "Perda de colaterais e do equilíbrio em flexão e extensão", "Dobradiça rotatória (MASTER cap. 25)"],
          ],
        },
        itens: [
          "Troca isolada do polietileno por um mais espesso tem alta taxa de falha; exceção é quando o próprio desgaste do inserto aumentou o espaço em flexão (INSALL cap. 173).",
          "Examinar varo/valgo e AP em extensão, 30° e 90°; o grau de frouxidão considerado patológico não está definido (INSALL cap. 173).",
          "Correção completa de valgo grave arrisca estiramento do nervo fibular; subcorreção intencional com implante constrito em varo-valgo é aceitável (INSALL cap. 173).",
        ],
        figs: ["INSALL Fig. 173.3"],
      },
      {
        t: "Complicações patelares e do aparelho extensor",
        itens: [
          "Fatores de dor anterior e mau trajeto: componentes em rotação interna (causa iatrogênica mais comum de mau trajeto), PF “cheia”, ressecção assimétrica, patela baixa (INSALL caps. 145 e 175).",
          "Necrose avascular, fratura patelar e ressalto patelar (clunk) foram menos frequentes com desenhos femorais com tróclea anatômica e assimétrica (INSALL cap. 145).",
          "Ruptura do aparelho extensor após ATJ: 1–12% de incidência relatada; tendão patelar 0,17–1,4%; fatores de risco: AR, diabetes, insuficiência renal crônica, várias cirurgias, artrofibrose, realinhamento ou OTA prévia (MASTER cap. 35).",
          "Reparo primário sem reforço vai mal: reruptura de 40% e complicações em 55% (Dobbs) (MASTER cap. 35).",
          "Aloenxerto do aparelho extensor (tendão calcâneo ou aparelho extensor completo): tensionar ao máximo com o joelho em extensão total (técnica de Nazarian-Booth); o enxerto frouxo (técnica original de Emerson) deteriorou com o tempo. Imobilização em extensão por 6 semanas é obrigatória (MASTER cap. 34).",
          "Tela sintética (Marlex): fixada na tíbia com cimento e parafuso de esponjosa de 40–60 mm, também tensionada em extensão; alternativa ao aloenxerto (MASTER cap. 35).",
          "Fratura patelar periprotética: ver tema de trauma (ESSENT cap. 17; INSALL cap. 176).",
        ],
        figs: ["MASTER Fig. 34-4", "MASTER Fig. 34-8", "MASTER Fig. 35-8"],
      },
      {
        t: "Infecção periprotética (IPP): diagnóstico",
        itens: [
          "Critérios MSIS citados nas fontes: (1) fístula comunicando com a prótese, ou (2) patógeno isolado em duas culturas, ou (3) quatro de seis critérios menores: VHS e PCR séricas elevadas; leucócitos sinoviais elevados; % de neutrófilos sinoviais elevada; pus intra-articular; um cultivo positivo; mais de 5 neutrófilos por campo de grande aumento em 5 campos na histologia (INSALL cap. 172; BASICS cap. 4; MASTER cap. 24).",
          "Toda ATJ dolorosa: PCR, VHS e aspiração (celularidade, diferencial, cultura aeróbia e anaeróbia) (INSALL cap. 172; MASTER cap. 24).",
          "Infecção hematogênica aguda pode ter contagens semelhantes à artrite séptica nativa (neutrófilos > 90%, > 50.000 células/μL); a crônica tem valores muito menores — Mayo usa leucócitos sinoviais > 1.700 ou neutrófilos > 65% para IPP crônica tardia sem artropatia inflamatória (INSALL cap. 172; MASTER cap. 24).",
          "No pós-operatório recente, VHS e PCR são inespecíficas; a aspiração confirma. A PCR normaliza em cerca de 21 dias após a cirurgia (INSALL cap. 172).",
          "Biomarcadores sinoviais (alfa-defensina, esterase leucocitária e outros) ganharam espaço; a alfa-defensina mostrou resultados consistentes entre microrganismos (INSALL cap. 172).",
          "RX: radiolucências, osteopenia, osteólise focal e neoformação periosteal sugerem infecção (INSALL cap. 172).",
          "Classificação temporal: pós-operatória precoce (< 4 semanas), hematogênica aguda, crônica tardia (> 4 semanas ou sintomas > 4 semanas) e culturas intraoperatórias positivas inesperadas (MASTER cap. 24).",
        ],
        figs: ["INSALL Fig. 172.1"],
      },
      {
        t: "IPP: tratamento (DAIR, dois tempos, espaçadores)",
        itens: [
          "Supressão antibiótica isolada só se a cirurgia for inviável, germe pouco virulento e sensível a antibiótico oral bem tolerado e prótese fixa; baixa taxa de sucesso (INSALL cap. 172).",
          "DAIR (desbridamento aberto, troca do polietileno, retenção dos componentes): sintomas há menos de 4 semanas, gram-positivo sensível, sem drenagem prolongada ou fístula, sem soltura. Melhor resultado com menos tempo desde a ATJ, VHS menor, germe sensível e troca do polietileno; alguns só tentam com infecção < 30 dias. Depois, em geral 6 semanas de antibiótico venoso dirigido (INSALL cap. 172; MASTER cap. 24).",
          "Infecção crônica: reimplante em dois tempos — retirada de todos os componentes e cimento, desbridamento radical, espaçador com cimento e antibiótico, antibiótico sistêmico (cerca de 6 semanas) e reimplante quando a infecção parecer erradicada (ferida, sintomas, queda de VHS/PCR, eventual aspiração) (INSALL cap. 172; MASTER cap. 24; HANDBOOK cap. 11).",
          "Sucesso do dois tempos: 85–95% (93,5% em 46 joelhos com 5 anos de seguimento) (INSALL cap. 172).",
          "Espaçador: pelo menos 3,6 g de tobramicina e 1 g de vancomicina por embalagem de cimento; até 12 g de antibiótico por embalagem foram usados com segurança. Estático (bloco + cavilhas intramedulares; estender à bolsa suprapatelar) × articulado (mantém ADM, facilita exposição no reimplante, carga parcial de 50%) (INSALL cap. 172; MASTER cap. 24).",
          "No reimplante, fixar com cimento com antibiótico em dose baixa reduziu reinfecção (Hanssen e Osmon) (INSALL cap. 172).",
          "Transfusão alogênica em 88% dos dois tempos; eritropoetina evitou transfusão em 52% (INSALL cap. 172).",
          "Salvamento: artrodese (haste intramedular longa) ou amputação quando o reimplante não é possível (MASTER cap. 36; INSALL cap. 172).",
        ],
        figs: ["INSALL Fig. 172.3", "MASTER Fig. 24-1"],
      },
      {
        t: "Soltura asséptica, desgaste e osteólise",
        itens: [
          "Desgaste do polietileno (oxidação, esterilização em ar, espessura baixa, travamento ruim) gera partículas → osteólise e soltura; mau alinhamento aumenta cisalhamento e tensão no implante (ESSENT cap. 20).",
          "Osteólise ao redor de parafusos tibiais em mais de 30% em alguns desenhos não cimentados antigos; 8% de soltura tibial e 12% de osteólise nos furos em 11 anos numa série (INSALL cap. 144).",
          "Investigar: RX seriados (radiolucência progressiva), TC para extensão da osteólise, sempre excluir infecção; cintilografia com índio negativa ajuda a afastar infecção (ESSENT cap. 16).",
          "Revisão de componente fixo e bem alinhado só por desgaste: troca do polietileno + enxerto da osteólise é opção se o travamento estiver íntegro; mau alinhamento ou soltura → revisão completa (ESSENT cap. 20; INSALL cap. 171).",
        ],
        figs: ["ESSENT Fig. 20-1", "ESSENT Fig. 20-4"],
      },
      {
        t: "Defeitos ósseos: classificação AORI e opções",
        tabela: {
          cab: ["AORI (Engh)", "Definição", "Opções"],
          linhas: [
            ["Tipo 1 (F1/T1)", "Metáfise íntegra; defeito pequeno (< 5 mm), sem migração; interlinha normal", "Cimento, enxerto particulado; componente primário pode bastar"],
            ["Tipo 2A / 2B (F2/T2)", "Metáfise lesada, perda de esponjosa em um (A) ou dois (B) côndilos/platôs; interlinha precisa ser reconstruída; osteólise femoral não passa dos epicôndilos", "Aumentos metálicos, cones metafisários porosos (defeitos não contidos até 20 mm), mangas, enxerto impactado; hastes"],
            ["Tipo 3 (F3/T3)", "Metáfise deficiente, perda de grande parte do côndilo/platô; pode haver desinserção de colateral ou do tendão patelar", "Cones grandes, aloenxerto estrutural, composto aloenxerto-prótese, endoprótese segmentar; constrição/dobradiça"],
          ],
        },
        itens: [
          "Cimento + parafusos: defeitos contidos de até 5 mm (alguns usam em maiores); em primárias com defeitos tibiais mediais grandes (9 ± 5 mm) não houve soltura em 6,1 anos, apesar de radiolucência progressiva em 27% (Ritter) (INSALL cap. 174).",
          "Aumentos modulares + hastes em defeitos tipo 2: sobrevida de 92% aos 11 anos; linhas radiolúcidas não progressivas em 14%, sem impacto (INSALL cap. 174).",
          "Aloenxerto estrutural (em geral cabeça femoral): defeitos > 1,5 cm de profundidade, além do que os blocos metálicos cobrem. Prós: restaura estoque ósseo. Contras: reabsorção, colapso, não união. Sobrevida do enxerto de 72% em 10 anos (Clatworthy); livre de revisão de 76% em 10 anos (Mayo); Engh e Ammeen: 4 falhas em 46 casos em 95 meses, sem colapso (INSALL cap. 174; MASTER cap. 22).",
          "Enxerto impactado: compactar o aloenxerto morselizado ao redor de uma fresa/haste de prova e implantar com haste; útil em defeitos contidos (INSALL cap. 174).",
          "Cones metafisários porosos (tântalo ou titânio): para AORI 2 e 3, desenhados para evitar a não união e a reabsorção do aloenxerto; primeira escolha na maioria dos casos para a escola da Mayo (MASTER cap. 21; INSALL cap. 174).",
          "Mangas: encaixam sobre a haste e preenchem a metáfise; servem a alguns tipos 1 e 2A menores (MASTER cap. 21).",
          "Hastes: descarregam a área reconstruída; cimentadas ou press-fit; necessárias em quase toda reconstrução com aumentos, enxerto ou cones (INSALL cap. 174; HANDBOOK cap. 9).",
          "Na avaliação, distância epicôndilo–componente e altura patelar mostram se a interlinha foi restaurada (HANDBOOK cap. 9).",
        ],
        figs: ["MASTER Tabela 21-1", "MASTER Fig. 21-2", "MASTER Fig. 21-3", "MASTER Fig. 21-7", "HANDBOOK Fig. 9.2", "HANDBOOK Fig. 9.3"],
      },
      {
        t: "Níveis de constrição",
        itens: [
          "CR → PS → ultracongruente → constrição em varo-valgo sem dobradiça (CCK) → dobradiça rotatória. Usar a menor constrição que estabilize o joelho (HANDBOOK cap. 10; MASTER cap. 18).",
          "CCK: colateral insuficiente parcial, liberação extensa, espaço em flexão um pouco maior, valgo grave em idoso sem liberar (MASTER caps. 13 e 18; HANDBOOK cap. 4).",
          "Dobradiça rotatória na revisão: perda de LCM e/ou LCL, perda óssea AORI 2 ou 3 com perda das inserções ligamentares, espaço em flexão muito maior que o de extensão, recurvato/instabilidade global; na primária: doença neuromuscular com joelho em recurvato, desmontagem de artrodese, AR grave com colaterais incompetentes, sequela de fratura/pseudartrose supracondiliana (MASTER cap. 25).",
          "Mais constrição transfere mais tensão para a interface: usar hastes e boa fixação metafisária (HANDBOOK cap. 10; MASTER cap. 25).",
        ],
      },
      {
        t: "Exposição e acessos estendidos",
        itens: [
          "Pele: a irrigação vem sobretudo do lado medial; usar a incisão prévia mais lateral utilizável; cruzar incisões oblíquas com ângulo maior que 60°; dissecar na fáscia profunda e com retalhos estreitos. Necrose sobre a patela/tuberosidade: retalho do gastrocnêmio medial (INSALL cap. 170; MASTER cap. 37).",
          "Sequência: parapatelar medial, liberação do LCM profundo e da tíbia medial (rotação externa da tíbia), sinovectomia e limpeza das goteiras; só depois técnicas estendidas (MASTER cap. 5).",
          "Inversão da patela (Fehring): alternativa à eversão em revisão (MASTER cap. 4).",
          "Corte do quadríceps (quadriceps snip, Insall): extensão proximal oblíqua a 45° pelo tendão do quadríceps; o corte oblíquo permite fechamento lado a lado, o transverso não — risco de falha e déficit de extensão. Resultados equivalentes à via padrão, sem mudar a reabilitação (INSALL cap. 170; MASTER cap. 5).",
          "Osteotomia da tuberosidade anterior da tíbia (TAT): rigidez/anquilose grave, patela baixa, haste tibial longa cimentada a retirar, cirurgias em série (dois tempos), valgo irredutível. Estender a incisão 8–10 cm distal à tuberosidade; medir o comprimento planejado no RX; fixar com parafusos bicorticais, fios de cerclagem ou fios inabsorvíveis grossos — biomecânica semelhante. Consolidação de 91–100% nas séries; mediana de 15 semanas para consolidação radiográfica em 87 casos (MASTER cap. 5).",
          "V-Y do quadríceps (turndown): reserva para casos extremos; mais déficit de extensão (INSALL cap. 170).",
        ],
        figs: ["INSALL Fig. 170.1", "MASTER Fig. 5-1"],
      },
      {
        t: "Técnica de revisão — passo a passo",
        itens: [
          "1. Antes: excluir infecção (PCR, VHS, aspiração); identificar o modo de falha — revisar sem causa definida dá maus resultados. Obter nota cirúrgica e etiquetas dos implantes (ESSENT cap. 16; HANDBOOK cap. 8).",
          "2. Planejar a retirada: osteótomos finos e flexíveis nas interfaces implante-cimento, serra oscilante/Gigli, brocas de alta rotação para cortar metal, instrumentos para coluna de cimento e para hastes, extratores universais. Osteótomos em alavanca esmagam osso — usar com cuidado (MASTER cap. 19).",
          "3. Retirar o polietileno primeiro (ganha espaço), depois fêmur e tíbia soltando todas as interfaces antes de extrair (MASTER cap. 19).",
          "4. Três passos de Vince: (1) refazer a plataforma tibial (comum aos espaços em flexão e extensão); (2) estabilizar a flexão — tamanho e rotação do fêmur (aumentos posteriores, haste com offset); (3) estabilizar a extensão — posição proximodistal do fêmur (aumentos distais) para igualar ao espaço em flexão e restaurar a interlinha (HANDBOOK cap. 8).",
          "5. Interlinha: cerca de 1 cm distal ao polo inferior da patela em extensão e relação com epicôndilos; fêmur menor tende a elevar a interlinha (HANDBOOK caps. 8 e 9).",
          "6. Defeitos tratados por zonas (epífise, metáfise, diáfise): aumentos e cones/mangas na metáfise e hastes na diáfise (MASTER cap. 21).",
          "7. Escolher a menor constrição estável; provas com estabilidade em 0°, 30° e 90° e trajetória patelar (INSALL cap. 173).",
          "8. Revisão patelar conforme o estado do componente e do osso (ver abaixo).",
        ],
        figs: ["HANDBOOK Fig. 8.1", "HANDBOOK Fig. 8.2", "MASTER Fig. 19-1"],
      },
      {
        t: "Revisão patelar e retirada do componente",
        itens: [
          "Componente patelar bem fixo, sem desgaste e compatível pode ser mantido; trocar se mal posicionado, com ressecção assimétrica, PF cheia ou incompatível com o novo fêmur (INSALL cap. 175).",
          "Na retirada, serrar na interface implante-osso; os pinos podem ficar e ser recobertos pelo novo componente na revisão asséptica (INSALL cap. 175).",
          "Osso residual: 10–12 mm uniformes são adequados para onlay todo em polietileno; componente biconvexo aceita até cerca de 5 mm de osso central (relatado sucesso até com 2 mm), mas abaixo de 6 mm há mais fratura e falha (INSALL cap. 175).",
          "Perda óssea grave (cerca de 10% das revisões; < 8–10 mm é contraindicação à nova prótese para a maioria): pateloplastia de ressecção, enxerto ósseo, aumento em metal poroso; patelectomia é condenada pelos maus resultados (INSALL cap. 175).",
        ],
      },
      {
        t: "Outras complicações locais",
        itens: [
          "Paralisia do nervo fibular comum: correção de valgo grave e flexo, curativos apertados, peridural contínua com garrote. Ao diagnosticar, retirar talas/curativo e fletir o joelho; recuperação completa mais provável se a paralisia for incompleta (Asp e Rand: 26 paralisias em 8.998 artroplastias) (INSALL cap. 169).",
          "Ferida: cada dia de drenagem persistente aumentou em 42% o risco de infecção; reoperação em 30 dias eleva risco de infecção profunda (KEITH cap. 29). Drenagem persistente → reabordar cedo (MASTER cap. 37).",
          "TEV: TVP de panturrilha e proximal tratadas com anticoagulação; embolia gordurosa com hipoxemia e trombocitopenia (INSALL cap. 169).",
          "Fratura periprotética (fêmur, tíbia, patela): ver tema de trauma (MASTER cap. 33; HANDBOOK caps. 14–15; ESSENT cap. 18).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Critérios diagnósticos de IPP",
        texto:
          "As fontes (2006–2019) usam os critérios MSIS de 2011 / consenso de 2013 e pontos de corte variáveis do líquido sinovial (Mayo: > 1.700 células ou > 65% de neutrófilos na crônica). Hoje se usam critérios mais recentes com pontuação ponderada (consenso internacional de 2018) e a definição da EBJIS (2021), que incluem biomarcadores sinoviais. Use as fontes para os princípios e confira os pontos de corte nos critérios vigentes.",
        fontes: ["INSALL", "BASICS", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Revisão em um × dois tempos",
        texto:
          "As fontes tratam o reimplante em dois tempos como padrão para a infecção crônica (85–95% de sucesso) e não detalham a troca em um tempo. Atualmente a troca em um tempo é aceita em casos selecionados (germe identificado e sensível, partes moles boas, hospedeiro favorável), sobretudo em centros europeus; não há números sobre ela nestas fontes.",
        fontes: ["INSALL", "MASTER", "HANDBOOK"],
      },
      {
        tipo: "diverge",
        tema: "Espaçador estático × articulado",
        texto:
          "O estático (com cavilhas e extensão à bolsa suprapatelar) dá estabilidade em perdas ósseas e partes moles ruins, mas causa rigidez e perda óssea; o articulado mantém ADM, permite carga parcial e facilita o reimplante. INSALL cap. 172 e MASTER cap. 24 descrevem ambos sem declarar superioridade.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Aloenxerto estrutural × cones porosos",
        texto:
          "Engh e Ammeen recomendam aloenxerto estrutural para grandes defeitos tibiais (poucas falhas e sem colapso); outros autores relatam reabsorção e não união com sobrevida de 72–76% em 10 anos. A escola da Mayo (MASTER cap. 21) prefere cones metafisários porosos na maioria dos defeitos AORI 2 e 3; os dados dos cones nas fontes são de curto e médio prazo.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "concorda",
        tema: "Troca isolada do polietileno na instabilidade",
        texto:
          "Trocar só o inserto por um mais espesso tem alta falha na instabilidade (a ressecção excessiva de fêmur distal não se corrige com poli mais espesso); a revisão deve igualar os espaços e restaurar a interlinha. Exceção: instabilidade causada pelo próprio desgaste do inserto.",
        fontes: ["INSALL", "HANDBOOK"],
      },
      {
        tipo: "concorda",
        tema: "Aparelho extensor após ATJ",
        texto:
          "Reparo primário isolado falha com frequência após ATJ; a reconstrução com aloenxerto ou tela, tensionada em extensão total e protegida por imobilização, é a regra.",
        fontes: ["MASTER", "HANDBOOK", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Manipulação sob anestesia",
        texto:
          "Indicada quando a flexão não progride entre 6 e 12 semanas; depois de 12 semanas a eficácia cai. Antes, excluir infecção e causa mecânica.",
        fontes: ["MASTER", "INSALL"],
      },
    ],
    manejo: [
      "Pergunte: quando a dor começou (sempre doeu × doeu depois de um período bom), tipo (mecânica × contínua/noturna), febre, problemas de ferida, antibióticos recentes, falseio.",
      "Examine: ferida, fístula, derrame, calor; ADM e extensão ativa (déficit = aparelho extensor); estabilidade em 0°, 30° e 90° e gaveta a 90° sentado; trajetória patelar; quadril e coluna.",
      "Peça RX atuais e compare com os antigos (radiolucência progressiva, migração, osteólise, alinhamento, tamanho e rotação); panorâmica; TC para rotação e osteólise.",
      "Peça PCR e VHS em toda ATJ dolorosa; se alteradas ou suspeita clínica, aspire (celularidade, diferencial, cultura; biomarcador se disponível). Suspenda antibiótico 2 semanas antes de aspirar, se possível.",
      "Infecção com menos de 4 semanas (pós-operatória ou hematogênica), prótese fixa e germe sensível → DAIR com troca do polietileno, urgente. Crônica → dois tempos (ou um tempo em centro experiente, caso selecionado).",
      "Rigidez com 6–12 semanas → manipulação sob anestesia; depois disso, procure causa mecânica.",
      "Não revise sem causa definida; dor inexplicada com exames normais → observar, tratar dor referida e reavaliar.",
      "Encaminhe a centro de revisão: perda óssea AORI 2–3, colateral insuficiente, ruptura do aparelho extensor, infecção crônica, cobertura cutânea ruim.",
    ],
    orientacoes: {
      conservador: [
        "Supressão antibiótica crônica apenas se a cirurgia for inviável, com germe sensível a antibiótico oral bem tolerado e prótese fixa (INSALL cap. 172).",
        "Instabilidade leve sem desgaste: fortalecimento e órtese; dor anterior sem causa mecânica: fisioterapia PF.",
      ],
      posop: [
        "DAIR: antibiótico venoso dirigido em geral por 6 semanas, controle seriado de PCR/VHS (MASTER cap. 24).",
        "Dois tempos: espaçador articulado permite ADM e carga parcial de 50%; estático exige proteção; reimplante após sinais de erradicação (ferida, sintomas, PCR/VHS em queda) (INSALL cap. 172).",
        "Reconstrução do aparelho extensor: imobilização em extensão por 6 semanas, depois ganho de flexão gradual (MASTER cap. 34).",
        "TAT: proteger a extensão ativa conforme a fixação; consolidação radiográfica em média de 15 semanas (MASTER cap. 5).",
        "Revisão com hastes, cones e aumentos bem fixos: carga conforme tolerância na maioria; com aloenxerto estrutural ou osteotomia, carga protegida até a consolidação.",
      ],
      fisioterapia: [
        "Após manipulação: ADM ativa e passiva intensiva imediata, com analgesia regional.",
        "Após revisão: isometria de quadríceps, elevação da perna estendida (exceto com reconstrução do aparelho extensor recente), extensão completa precoce, marcha com apoio.",
      ],
      pode: [
        "Caminhar, bicicleta e água após liberação; atividades de baixo impacto.",
      ],
      naoPode: [
        "Esportes de impacto após revisão, sobretudo com dobradiça ou aloenxerto.",
        "Flexão ativa contra resistência nas primeiras semanas após reconstrução do aparelho extensor ou TAT.",
        "Interromper antibiótico por conta própria; ignorar febre, secreção ou piora da dor.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "caps. 144, 145, 169, 170, 171, 172, 173, 174, 175 (176–177 remetidos ao trauma)" },
      { f: "MASTER", ref: "caps. 4, 5, 18, 19, 20, 21, 22, 23, 24, 25, 33, 34, 35, 36, 37" },
      { f: "HANDBOOK", ref: "caps. 8, 9, 10, 11, 12, 13" },
      { f: "ESSENT", ref: "caps. 15, 16, 17, 18, 19, 20, 22" },
      { f: "BASICS", ref: "cap. 4 (prevenção de IPP, critérios do consenso)" },
      { f: "KEITH", ref: "cap. 29 (ferida e risco de infecção)" },
    ],
  },
];
