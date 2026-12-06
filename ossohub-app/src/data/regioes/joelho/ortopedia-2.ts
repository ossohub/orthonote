import type { TemaRegiao } from "../types";

// Aba Ortopedia — grupo Ligamentos: LCA, LCP, lado medial (LCM/CPM) e lado lateral (LCL/CPL).
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.

export const JOELHO_ORTO_2: TemaRegiao[] = [
  // ───────────────────────────── LCA ─────────────────────────────
  {
    id: "j-lca",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Ligamentos",
    titulo: "Lesão do ligamento cruzado anterior",
    resumo:
      "Lesão ligamentar mais comum do joelho, em geral por desaceleração e giro sem contato. A decisão cirúrgica depende da instabilidade sintomática e da demanda, não da idade; o resultado depende sobretudo da posição anatômica dos túneis, do reconhecimento de lesões associadas (CPL, LCM, meniscos) e de reabilitação com extensão completa precoce.",
    tags: ["LCA", "ligamento cruzado anterior", "reconstrução", "enxerto", "pivot shift", "Lachman", "revisão", "túnel", "LAL", "OTA"],
    secoes: [
      {
        t: "Conceitos-chave e história natural",
        itens: [
          "Lesão ligamentar mais frequente do joelho; estimativa de 129.000–200.000 reconstruções/ano nos EUA e 400.000 no mundo (INSALL cap. 46).",
          "Mulheres têm 4–8× mais lesões do LCA que homens no mesmo esporte; fatores implicados: incisura intercondilar estreita, maior inclinação do platô tibial lateral, frouxidão, controle neuromuscular e fatores hormonais. Treino neuromuscular reduz risco, sobretudo abaixo de 18 anos (INSALL cap. 46).",
          "Conservador funciona em parte dos pacientes de menor demanda, mas esportes com parada e giro têm a pior taxa de retorno; séries antigas mostram nova lesão frequente e queda do nível esportivo (INSALL cap. 46).",
          "Atraso da reconstrução aumenta a lesão secundária: no registro norueguês a chance de lesão condral sobe ~1% por mês entre lesão e cirurgia; >12 meses foi preditor independente de lesão articular relevante (INSALL cap. 46).",
          "O enxerto passa por ligamentização: necrose (0–4 sem), revascularização/proliferação (4–12 sem) e remodelação (3–6 meses); mais lenta em aloenxerto e flexores. Bloco ósseo do OTPO incorpora em 6–12 sem (INSALL cap. 53).",
          "O LCA rompido praticamente não cicatriza: cotos banhados em líquido sinovial, sem coágulo de fibrina estável entre as extremidades (plasmina degrada a fibrina) (INSALL cap. 36).",
        ],
      },
      {
        t: "Anatomia aplicada e biomecânica",
        itens: [
          "Dois feixes: anteromedial (AM, tenso em flexão) e posterolateral (PL, tenso em extensão); comprimento ~33 mm e diâmetro ~11 mm (OPTEC proc. 19).",
          "Pegada femoral na parede posteromedial do côndilo femoral lateral, posterior à crista intercondilar lateral (crista do residente); feixes separados pela crista bifurcada (OPTEC proc. 19).",
          "Pegada tibial entre as eminências, junto ao corno anterior do menisco lateral; centro ~7 mm anterior à borda anterior do LCP com o joelho a 90° (INSALL cap. 46; OPTEC proc. 19).",
          "LAL (ligamento anterolateral) age em sinergia com o LCA contra a rotação interna; sua contribuição cresce acima de ~35° de flexão, enquanto a do LCA diminui (INSALL cap. 45).",
          "Com LCA insuficiente, o CPL passa a ser contensor secundário importante da translação anterior nos primeiros 40° de flexão — por isso CPL não tratado faz o enxerto falhar (INSALL cap. 45).",
          "Inclinação tibial posterior aumentada aumenta a translação anterior e se associa a mais lesão do LCA e a falha precoce do enxerto (INSALL caps. 54 e 56).",
        ],
        figs: ["OPTEC Fig. 19.4"],
      },
      {
        t: "Lesões associadas",
        itens: [
          "Edema ósseo (contusão óssea) em 50–60% das lesões: região média-lateral do côndilo femoral lateral e posterior do platô tibial lateral (OPTEC proc. 19).",
          "Fratura de Segond (avulsão capsular anterolateral do platô lateral) = sinal de lesão do LCA; frequentemente com lesão meniscal (OPTEC proc. 19; MRIK cap. cruzados).",
          "Contusão no platô tibial posteromedial quase sempre acompanha lesão periférica (meniscocapsular) do corno posterior do menisco medial — procurar lesão em rampa (MRIK cap. cruzados).",
          "Mecanismo com salto e IMC/peso maiores associam-se a mais lesão meniscal e intra-articular (INSALL cap. 46).",
          "Tríade: LCA + LCM + menisco medial. Hiperextensão é o mecanismo mais comum de LCA + CPL (MRIK cap. cruzados).",
          "Diferenciais que imitam LCA: luxação aguda da patela; alça de balde bloqueada (pseudo-ponto final no Lachman e bloqueio de extensão) (OPTEC proc. 19).",
        ],
      },
      {
        t: "Diagnóstico clínico",
        itens: [
          "História: desaceleração/giro, estalo, dor e derrame rápido (hemartrose); depois, falseio e derrames recorrentes. Pergunta útil na suspeita de falha: 'você confia no joelho?' (INSALL cap. 46; OPTEC proc. 20).",
          "Lachman (20–30° de flexão, comparar lados, registrar o ponto final): teste mais sensível — 94% em meta-análise (INSALL cap. 46).",
          "Pivot shift: o mais específico (98%); difícil no consultório pela dor; positivo sob anestesia é o melhor marcador da perda de estabilidade rotacional (INSALL cap. 46; OPTEC proc. 19). Gradue 0–3 (0 ausente; 1 deslizamento; 2 ressalto; 3 subluxação grosseira com impacto) (INSALL cap. 59).",
          "Gaveta anterior a 90°: específica, porém com falso-negativos (ATLASARTRO cap. 3). Com LCP roto a tíbia parte posteriorizada e simula falso Lachman/gaveta — sempre verificar o ponto de partida (INSALL cap. 60).",
          "Sempre: estresse em varo/valgo a 0° e 30°, dial a 30°/90° (CPL), gaveta posterior. CPL não reconhecido é causa clássica de falha (OPTEC proc. 19; ATLASARTRO cap. 3).",
          "Ruptura parcial: se não houver instabilidade relevante, evolução costuma ser boa; cerca de um quarto evolui com pivot shift positivo (ATLASARTRO cap. 3).",
        ],
        figs: ["OPTEC Fig. 19.1", "INSALL Fig. 46.1"],
      },
      {
        t: "Imagem",
        itens: [
          "RX: PA com carga em flexão (artrose, intercôndilo), perfil (derrame; em revisão, perfil em hiperextensão para impacto do enxerto), axial de patela (artrose femoropatelar contraindica OTPO), panorâmica de membros inferiores se dúvida de alinhamento (OPTEC proc. 19).",
          "RM — sinais primários: descontinuidade, aspecto amorfo de alto sinal, fibras que não acompanham a linha de Blumensaat. Sensibilidade 92–96% e especificidade 89–99%; plano coronal oblíquo paralelo ao LCA ajuda (MRIK cap. cruzados).",
          "RM — sinais secundários: contusões de pivot shift, translação anterior da tíbia, descobrimento do corno posterior do menisco lateral, LCP encurvado, sulco femoral lateral profundo; ausência não exclui ruptura (MRIK cap. cruzados).",
          "Ruptura parcial é difícil na RM (feixe AM o mais envolvido); degeneração mucoide ('talo de aipo') e cisto intraligamentar simulam lesão com LCA íntegro (MRIK cap. cruzados).",
          "Crônico: intercôndilo vazio, LCA horizontalizado ou aderido ao LCP (MRIK cap. cruzados).",
          "Pós-operatório: enxerto ao longo da linha de Blumensaat; túnel tibial abrindo posterior a ela; no coronal, enxerto <75° em relação ao platô. Sinal do enxerto aumenta após ~3 meses (ligamentização) e volta a homogêneo em 12–18 meses — não confundir com ruptura (MRIK cap. cruzados).",
        ],
        figs: ["OPTEC Fig. 19.3", "MRIK Fig. 13 (cap. cruzados)"],
      },
      {
        t: "Indicação e momento da cirurgia",
        itens: [
          "Indicar por instabilidade sintomática + nível de atividade/estilo de vida; idade isolada não contraindica (bons resultados relatados acima de 40 anos) (INSALL cap. 46; OPTEC proc. 19).",
          "Paciente sedentário ou disposto a modificar atividade: conservador supervisionado é opção (INSALL cap. 46; ATLASARTRO cap. 3).",
          "Contraindicações/armadilhas: artrose avançada, instabilidade multiligamentar não abordada, adesão ruim à reabilitação (OPTEC proc. 19).",
          "Momento: a condição do joelho pesa mais que o número de dias — sem derrame, bom controle do quadríceps e ADM completa incluindo hiperextensão. Meta-análise com técnica moderna e reabilitação acelerada: possível já em 1 semana sem mais rigidez (INSALL cap. 46).",
          "Alça de balde deslocada que bloqueia extensão é exceção: abordar cedo se o plano é reparar (OPTEC proc. 19).",
          "Com LCM associado: deixar o LCM cicatrizar em órtese (4–6 semanas) antes do LCA; com CPL agudo (<3 semanas), reparar/reconstruir o CPL junto ou em estágios (INSALL cap. 50; ATLASARTRO cap. 5).",
        ],
      },
      {
        t: "Escolha do enxerto",
        tabela: {
          cab: ["Enxerto", "Vantagens", "Desvantagens / cuidados"],
          linhas: [
            [
              "OTPO autólogo (terço central do tendão patelar)",
              "Consolidação osso-osso mais rápida; fixação na linha articular; mais estável em testes formais; referência histórica. Registros escandinavos: revisão em 5 anos 2,8% vs 4,2% dos flexores; registro norueguês: flexores com o dobro do risco de revisão em 4 anos.",
              "Dor anterior/ao ajoelhar; fratura de patela; ruptura do tendão patelar (maioria nos primeiros 10 meses); ramo infrapatelar do nervo safeno. Contraindicar em doença femoropatelar, tendinopatia patelar, fise aberta, Osgood-Schlatter ativo. Risco de descompasso enxerto-túnel.",
            ],
            [
              "Flexores (semitendíneo ± grácil, quádruplo)",
              "Menos dor anterior; incisão menor; enxerto quádruplo com alta carga de falha (4.090 N vs 2.160 N do LCA nativo em estudo citado).",
              "Infecção mais frequente (1,44% vs 0,49% OTPO em série de 3.126); fraqueza na flexão profunda e rotação interna; alargamento de túnel; amputação prematura por vínculas não liberadas; perturbação sensitiva do safeno frequente. Diâmetro <8 mm associa-se a mais falha — considerar triplicar o semitendíneo ou suplementar.",
            ],
            [
              "Quadricipital (com ou sem bloco patelar)",
              "Sem descompasso enxerto-túnel; enxerto robusto e de grande diâmetro; menos dor anterior e menos alteração sensitiva que o OTPO.",
              "Fechamento do defeito (ferida, extravasamento); comprimento limitado pelo afilamento proximal e pelo tamanho do paciente; dados biomecânicos conflitantes.",
            ],
            [
              "Aloenxerto (OTPO, Aquiles, tibial anterior)",
              "Sem morbidade do sítio doador; diâmetro maior possível; cirurgia mais curta. Útil em revisão, multiligamentar e paciente mais velho.",
              "Falha significativamente maior em jovens (<25 anos); custo; incorporação mais lenta; risco remoto de transmissão. Irradiação/processamento químico enfraquecem o enxerto (irradiação >1,8 Mrad associou-se a mais revisão). Na coorte MOON, nova ruptura com aloenxerto teve OR 5,2 vs OTPO autólogo.",
            ],
          ],
        },
        itens: [
          "Diretriz de uma das fontes: autoenxerto abaixo de 35 anos; aloenxerto acima de 35 e na maioria das lesões multiligamentares; usar apenas aloenxerto não irradiado (INSALL cap. 50).",
          "Ensaio citado com OTPO irradiado (2,5 Mrad): falha 34,4% vs 6,1% no autoenxerto e 8,8% no aloenxerto não irradiado (INSALL cap. 50).",
          "Meta-análises de OTPO vs flexores: diferenças pequenas — um pouco mais de frouxidão artrométrica e mais pivot residual com flexores, mais dor ao ajoelhar com OTPO; o tipo de enxerto pode não ser o principal determinante do resultado (INSALL cap. 46).",
          "Tendão quadricipital: avaliar espessura na RM sagital 3 cm acima do polo superior da patela; retirada de espessura total se tendão <6 mm (INSALL cap. 49).",
          "Pré-condicionar o enxerto reduz o relaxamento de tensão em até 50% (OPTEC proc. 18); sem ciclagem a força no enxerto pode cair ~30% logo após a fixação (INSALL cap. 53).",
          "Enxerto contaminado (caiu no chão): lavagem pulsátil com clorexidina — 2% de culturas positivas vs 58% sem tratamento (OPTEC proc. 18; INSALL cap. 53).",
        ],
      },
      {
        t: "Fixação",
        itens: [
          "Abertura (parafuso de interferência, perto da linha articular) × suspensória (botão cortical): suspensória tem boa rigidez e serve com parede posterior rota, mas fixação distante associa-se a alargamento de túnel (efeitos 'bungee' e 'limpador de para-brisa'); confirmar o botão por fluoroscopia (OPTEC proc. 18; INSALL cap. 48).",
          "Metáfise tibial é menos densa: usar parafuso de maior diâmetro na tíbia; mulheres e idosos podem precisar de fixação tibial suplementar (grampo, parafuso-arruela) (OPTEC proc. 18; INSALL cap. 48).",
          "Túnel 0,5–1 mm maior que o enxerto de partes moles melhora a fixação (INSALL cap. 48).",
          "Parafusos bioabsorvíveis: cistos, sinovite, quebra e reabsorção sem formação óssea relatados; PEEK permite ver a interface na RM (INSALL cap. 48). Botões de alça ajustável podem alongar sob carga cíclica (INSALL cap. 53).",
          "Fixar a tíbia com o joelho entre 0° e 30°, após ciclar o joelho com tração no enxerto; fixar em flexão excessiva tira a extensão terminal (OPTEC proc. 19).",
        ],
      },
      {
        t: "Posição dos túneis e técnica",
        itens: [
          "Mau posicionamento do túnel é a principal causa de falha; o erro mais comum é o túnel femoral anterior — tensão excessiva, perda de flexão e alongamento do enxerto. Túnel tibial anterior causa impacto no teto, perda de extensão e ruptura (OPTEC proc. 19; INSALL caps. 46 e 54).",
          "Túnel femoral vertical (11h/13h, típico do transtibial) controla a gaveta, mas deixa instabilidade rotacional — Lachman normal com pivot positivo (INSALL caps. 48 e 52; OPTEC proc. 20).",
          "Fêmur: tendência atual para posição mais baixa/horizontal na parede lateral do intercôndilo (~10h30 no joelho direito), com 1–2 mm de parede posterior; escolher guia de offset 1–2 mm maior que o raio do túnel (OPTEC proc. 19).",
          "Tíbia: guia a 50–55° para partes moles; para OTPO, ângulo = comprimento intertendíneo (mm) + 7° para evitar descompasso; referências: linha da borda posterior do corno anterior do menisco lateral, encosta da eminência medial, ~7 mm anterior ao LCP; entrada externa a meio caminho entre a TAT e a borda posteromedial da tíbia (OPTEC proc. 19).",
          "Alvos radiográficos (perfil): centro do túnel femoral a 86% do comprimento da linha de Blumensaat (de anterior para posterior); centro do túnel tibial a 48% do platô; no AP, túnel tibial a 47% da largura do platô a partir do córtex medial (INSALL cap. 48).",
          "Portal anteromedial (perfuração femoral independente): pegada anatômica sem depender do túnel tibial; exige hiperflexão (~120°) para alongar o túnel e proteger a parede posterior; portal baixo evita lesar o côndilo medial; marcar a pegada a 90° (a visão distorce em hiperflexão); brocas flexíveis permitem perfurar a 90°. Túnel mais horizontal fica mais curto (OPTEC proc. 19; INSALL caps. 48 e 52).",
          "Transtibial: túnel tibial primeiro, guia femoral de offset pelo túnel; profundidade do pino ~35 mm e túnel ~30 mm para não violar o córtex posterior (INSALL cap. 46). Quando o transtibial não alcança a pegada, converter para portal AM no mesmo ato (INSALL cap. 52).",
          "Alternativas: duas incisões (fora-dentro; boa divergência de túneis, útil em revisão) e tudo-dentro (soquetes retrógrados, suspensão ajustável nos dois lados; menos dor em ensaio, sem diferença de escores) (OPTEC proc. 19; INSALL cap. 46).",
          "Banda dupla: túnel PL femoral pelo portal acessório; passar o PL primeiro; fixar PL em extensão total e AM a ~60° (OPTEC proc. 19). Contraindicações: pegada tibial <14 mm, artrose grau ≥3, fise aberta, multiligamentar (preferir banda única); relativas: intercôndilo estreito, contusão grave do côndilo lateral (INSALL cap. 51).",
          "Reconstrução seletiva de um feixe (aumento) e preservação do remanescente quando um feixe está íntegro (OPTEC proc. 19; ATLASARTRO cap. 3).",
        ],
        figs: ["OPTEC Fig. 19.6", "OPTEC Fig. 19.8", "OPTEC Fig. 19.9", "OPTEC Fig. 19.11", "INSALL Fig. 46.4", "INSALL Fig. 48.3"],
      },
      {
        t: "Procedimentos extra-articulares laterais",
        itens: [
          "Considerar na instabilidade rotacional persistente, pivot shift grau 3 e na revisão com túneis anatômicos (OPTEC proc. 20).",
          "Reconstrução do LAL descrita com grácil ou semitendíneo: fixação femoral no epicôndilo lateral, passagem sob a banda iliotibial e fixação tibial entre o tubérculo de Gerdy e a cabeça da fíbula (OPTEC proc. 20).",
          "Aumento extra-articular (técnica de Bolonha): estreitamento articular progressivo só nos pacientes com cirurgia meniscal medial associada (ATLASARTRO cap. 3).",
          "Historicamente, o reforço extra-articular com banda iliotibial foi muito usado nas reconstruções abertas (INSALL cap. 46).",
        ],
        figs: ["OPTEC Fig. 20.10"],
      },
      {
        t: "Complicações",
        itens: [
          "Rigidez: a complicação mais comum (4–35%). Fatores: derrame/ADM limitada no pré-operatório, cirurgia em joelho inflamado, túnel femoral anterior, túnel tibial anterior ou intercondiloplastia insuficiente (impacto), reparo do LCM concomitante, imobilização. Perda de extensão é pior que a de flexão; contratura >10° prejudica a marcha e sobrecarrega a femoropatelar; flexão <125° atrapalha AVD (INSALL caps. 46 e 53).",
          "Manejo da rigidez: fisioterapia e órtese dinâmica; manipulação sob anestesia mais eficaz nas primeiras 6 semanas; depois, liberação artroscópica/ressecção de lesão de ciclope (1–10% dos casos); se causa é túnel mal posto, revisar (INSALL caps. 46 e 53; OPTEC proc. 19; MRIK cap. cruzados).",
          "Infecção: 0,48–0,6%; maior com flexores; tratamento com lavagem e desbridamento artroscópico imediatos + antibiótico, geralmente mantendo o enxerto se estável (INSALL cap. 53; ATLASARTRO cap. 3).",
          "Violação da parede posterior do fêmur: interferência deixa de funcionar — usar fixação suspensória/poste lateral; evitar com visão clara e sem passar de ~30 mm de profundidade (INSALL cap. 46; OPTEC proc. 19).",
          "Fratura de patela na retirada: cortes não mais profundos que 8 mm e serra a ~45°; se ocorrer, fixar rigidamente (dois parafusos) e enxertar (INSALL cap. 46; OPTEC proc. 18).",
          "Dor anterior: correlaciona-se com contratura em flexão e fraqueza do quadríceps; programa que garante hiperextensão completa reduz a queixa (INSALL caps. 46 e 53).",
          "Falha tardia do enxerto em 5–10% dos que retornam ao nível prévio; em ~5 anos, risco de ~6% de nova ruptura do enxerto e ~6% de ruptura do LCA contralateral em uma série (INSALL cap. 53).",
          "Alargamento de túnel: mais com flexores (área +100% no fêmur e +74% na tíbia em 1 ano numa série; OTPO reduziu), fixação suspensória, bioabsorvível e aloenxerto; sem impacto clínico comprovado, mas complica a revisão (INSALL caps. 48, 53 e 55; MRIK cap. cruzados).",
        ],
      },
      {
        t: "Falha e revisão — um × dois tempos",
        itens: [
          "Identificar a causa antes de operar: técnica (túnel, tensão, fixação), novo trauma, lesão não tratada (CPL, LCM residual), mau alinhamento/inclinação tibial, falha biológica, infecção (OPTEC proc. 20; INSALL cap. 54).",
          "Indicação: instabilidade (não dor) que limita a vida; resultados inferiores ao primário — taxa de falha maior e menor retorno ao esporte; avisar o paciente (OPTEC proc. 20).",
          "Investigação: perfil em hiperextensão (prolongamento do túnel tibial deve cair posterior à linha de Blumensaat), RX com estresse se suspeita de lesão colateral, panorâmica (osteotomia?), TC para osteólise, RM, exames de infecção/punção (OPTEC proc. 20; INSALL cap. 55).",
          "Primária transtibial costuma deixar fêmur anterior/alto e tíbia posterior — túnel tibial posterior é o mais problemático em joelhos pequenos (INSALL cap. 55).",
          "Um tempo: osso adequado e túneis prévios não interferem (muito mal postos são contornados; anatômicos são reaproveitados) ou defeitos pequenos/moderados preenchidos no ato (enxerto ósseo, cavilhas, parafusos empilhados) (INSALL cap. 55; OPTEC proc. 20).",
          "Dois tempos — quatro indicações: perda óssea que compromete a fixação, artrofibrose que exige cirurgia, infecção ativa, mau alinhamento grave a corrigir. Alargamento de túnel é a causa mais comum (INSALL cap. 55).",
          "Primeiro tempo: retirar implantes e enxerto, desbridar a esclerose, enxertar; reavaliar com RX/TC em 12–16 semanas (INSALL cap. 55); segundo tempo após consolidação, em 4–6 meses (OPTEC proc. 20).",
          "Enxerto: autoenxerto sempre que possível (falha menor que aloenxerto/híbrido); não reutilizar sítio já colhido; aumentar diâmetro com flexores contralaterais ou enxerto de 5–6 fios. Aloenxerto tibial anterior em <25 anos teve revisões inaceitavelmente altas (OPTEC proc. 20; INSALL cap. 54).",
          "Fixação dupla nos dois lados; fluoroscopia liberal; ter 'planos A, B, C e D' e instrumental de retirada (OPTEC proc. 20).",
          "Três ou mais revisões: risco de nova ruptura 25,8× maior (OPTEC proc. 20).",
        ],
        figs: ["OPTEC Fig. 20.1", "OPTEC Fig. 20.3", "INSALL Fig. 53.5", "INSALL Fig. 54.4", "INSALL Fig. 55.3"],
      },
      {
        t: "Osteotomia no joelho com insuficiência do LCA",
        itens: [
          "Indicações (instabilidade + alinhamento): frouxidão lateral/posterolateral com varo ± impulso lateral; insuficiência de cruzado com varo; frouxidão combinada com varo; falhas repetidas de reconstrução (INSALL cap. 56).",
          "Joelho em triplo varo: varo ósseo + abertura lateral + hiperextensão/rotação externa em varo-recurvato (INSALL cap. 56).",
          "Desgaste do platô medial posterior no LCA crônico resulta da subluxação anterior crônica; com a artrose, a queixa muda de instabilidade para dor — distinguir instabilidade verdadeira de 'pseudoinstabilidade' (INSALL cap. 56).",
          "Plano sagital: na insuficiência do LCA, reduzir a inclinação tibial; na do LCP, aumentá-la (INSALL cap. 56).",
          "Paciente mais velho/menos ativo com sobrecarga medial: OTA isolada e LCA depois se persistir instabilidade; jovem instável com varo: OTA + LCA. LCA isolado sobre varo tende a falhar (INSALL cap. 56).",
          "Técnica preferida de uma fonte: cunha de abertura medial (correção precisa, sem osteotomia da fíbula, permite controlar a inclinação); fechar a cunha anteriormente com o joelho hiperestendido; alvo da linha de carga logo lateral à espinha tibial lateral (~62% da largura), sem hipercorreção no jovem; fazer a osteotomia antes dos túneis e perfurar o túnel tibial acima do traço (INSALL cap. 56).",
          "Pós-operatório da OTA + LCA nessa fonte: carga de toque e ADM 0–90° por 6 semanas (INSALL cap. 56).",
        ],
        figs: ["INSALL Fig. 56.1", "INSALL Fig. 56.11"],
      },
      {
        t: "Reabilitação, órteses e retorno ao esporte",
        texto:
          "Os capítulos do Insall sobre reabilitação (57) e órteses (58) não estão no volume impresso; o conteúdo abaixo vem do OPTEC e dos capítulos técnicos do Insall.",
        itens: [
          "Extensão completa é a prioridade desde a sala de recuperação (travesseiro sob o calcanhar, nunca sob o joelho); crioterapia para o derrame (OPTEC proc. 19).",
          "Carga conforme tolerância se não houve reparo meniscal; muletas 1–2 semanas até marcha sem claudicação; fisioterapia a partir do 2º–3º dia; fortalecimento em cadeia fechada; evitar arco curto de quadríceps de 0–30° no início (OPTEC proc. 19).",
          "Excêntricos a partir de ~3 semanas melhoram o tônus de quadríceps e flexores (OPTEC proc. 19). Com flexores: sem resistência aos flexores por pelo menos 6 semanas; estiramento dos flexores é comum em 6–8 semanas (INSALL cap. 48; OPTEC proc. 18).",
          "Corrida/saltos geralmente liberados entre 4 e 6 meses; atividade em progressão a partir de 12 semanas (OPTEC proc. 19).",
          "Critérios de retorno: ADM completa e indolor, Lachman estável e força de quadríceps ≥85% do lado sadio (OPTEC proc. 19); outra fonte exige 90% no isocinético (INSALL cap. 46). Programa de prevenção (força, pliometria, agilidade) por 30 dias seguidos antes do retorno (INSALL cap. 48).",
          "Revisão: atrasar ~2 meses a corrida e o retorno ao esporte (OPTEC proc. 20).",
          "Órtese: uso pós-operatório e no retorno ainda é debatido (OPTEC proc. 19).",
        ],
      },
      {
        t: "LCA no esqueleto imaturo (ver tema pediátrico)",
        itens: [
          "No imaturo, a inserção tibial é mais fraca que o ligamento — avulsão da espinha (eminência) tibial é mais comum que ruptura intrassubstancial (MRIK cap. cruzados).",
          "Opções: túneis transfisários convencionais ou técnicas de preservação fisária (todo-epifisária, extra-articular sobre o topo com banda iliotibial), ambas com poucas complicações de crescimento (INSALL cap. 46; OPTEC proc. 21).",
          "Revisão citada (935 pacientes, mediana 13 anos): discrepância de comprimento ou desvio de eixo em 1,8% e nova ruptura em 4,8% (ATLASARTRO cap. 3).",
          "Detalhamento no tema pediátrico da aba Ortopedia.",
        ],
      },
      {
        t: "Resultados e artrose",
        itens: [
          "Revisão sistemática de longo prazo: ~1 em 9 operados terá nova ruptura ou falha clínica (INSALL cap. 46).",
          "Artrose radiográfica em 10 anos: 0–13% nas lesões isoladas e 21–48% com lesão meniscal/condral associada; meniscectomia é o principal fator de risco; perda de extensão também se associa a mais artrose (INSALL caps. 46, 53 e 56).",
          "Fatores de pior resultado relatados: mulheres (mais pivot residual e mais ruptura contralateral), ganho de peso, lesão condral, aloenxerto (INSALL caps. 46 e 50).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Perfuração femoral: transtibial × portal anteromedial",
        texto:
          "O capítulo de indicações do Insall descreve técnica transtibial com guia a 55° e túnel a 10h–10h30 (joelho direito). Os capítulos de flexores e de portal AM, e o OPTEC, defendem perfuração independente pelo portal AM porque o transtibial tende a túnel vertical com instabilidade rotacional; o capítulo 52 admite que o transtibial bem executado alcança a pegada e propõe converter para portal AM quando não alcança.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Banda dupla × banda única",
        texto:
          "O Insall (cap. 51) relata melhor estabilidade rotacional com banda dupla sem diferença nos escores subjetivos; o cap. 46 cita meta-análises discordantes, custo maior e equivalência quando a banda única é colocada mais horizontal; o OPTEC cita estudo em cadáver sem diferença na translação anterior nem no pivot simulado entre banda única anatômica e dupla.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Enxerto de preferência",
        texto:
          "Cada capítulo do Insall defende seu enxerto: OTPO como padrão de excelência (cap. 46), flexores quádruplos com portal AM (cap. 48), quadricipital (cap. 49) e escolha por idade com aloenxerto não irradiado acima de 35 anos (cap. 50). O OPTEC considera a escolha regional/individual e não recomenda aloenxerto em jovens (<25 anos).",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Tendão quadricipital: espessura total × parcial",
        texto:
          "O OPTEC afirma que a retirada de espessura total é melhor que a parcial. O Insall (cap. 49) prefere espessura parcial e só retira espessura total se o tendão tiver <6 mm, sem diferença funcional entre as duas.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Órtese no pós-operatório",
        texto:
          "O Insall (cap. 46) usa órtese articulada e muletas até passar o bloqueio femoral (~24 h) e depois conforme conforto, com MPC domiciliar; o cap. 48 libera carga e movimento imediatos sem órtese; o OPTEC considera o uso de órtese ainda debatido.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Prazo e critério de retorno ao esporte",
        texto:
          "OPTEC: em geral ≥6 meses (OTPO antes de flexores/aloenxerto), com quadríceps ≥85% do lado sadio. Insall cap. 46: quadríceps a 90% no isocinético; cap. 48: retorno em 5–6 meses após programa de prevenção; cap. 49: 7–9 meses após teste funcional.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Momento da reconstrução",
        texto:
          "As fontes concordam que o joelho deve estar sem derrame, com ADM completa (sobretudo extensão) e quadríceps ativo antes da cirurgia; o número exato de dias importa menos. O Atlas relata reconstrução habitual entre 4 e 8 semanas; o Insall admite cirurgia já na 1ª semana com reabilitação acelerada.",
        fontes: ["INSALL", "OPTEC", "ATLASARTRO"],
      },
      {
        tipo: "diverge",
        tema: "Limite de osteólise para revisão em dois tempos",
        texto:
          "OPTEC: dois tempos se osteólise do túnel >14 mm (14–15 mm) ou se o novo túnel cair dentro do antigo. Insall cap. 55: >15 mm; cap. 54: alargamento >100% da largura original ou ~16–20 mm.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Inclinação tibial na osteotomia do joelho com insuficiência do LCA",
        texto:
          "O Insall cap. 56 (e a biomecânica que cita) manda reduzir a inclinação tibial no joelho com insuficiência do LCA e aumentá-la na do LCP. O cap. 45, na tradução, diz que no joelho com deficiência de LCA a inclinação 'deve ser aumentada' — contraditório com o cap. 56 e provavelmente erro de tradução (LCA por LCP). Seguir o cap. 56.",
        fontes: ["INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Infecção maior com flexores e conduta no enxerto contaminado",
        texto:
          "Insall e Atlas concordam que o autoenxerto de flexores tem mais infecção que OTPO e aloenxerto, e que o tratamento é lavagem/desbridamento artroscópico precoce com antibiótico, mantendo o enxerto se viável. Insall e OPTEC concordam em lavar o enxerto contaminado com clorexidina.",
        fontes: ["INSALL", "ATLASARTRO", "OPTEC"],
      },
    ],
    manejo: [
      "Perguntar mecanismo (giro/desaceleração, estalo, derrame em horas), falseios, esporte e nível de atividade, cirurgia prévia.",
      "Examinar comparando lados: Lachman (ponto final), pivot shift se tolerado, gaveta posterior (ponto de partida), varo/valgo a 0° e 30°, dial a 30°/90°, bloqueio de extensão, marcha (impulso em varo).",
      "Pedir RX (AP/PA com carga em flexão, perfil, axial) e RM; panorâmica se varo, cirurgia prévia ou suspeita de CPL crônico.",
      "Agudo com derrame: gelo, carga conforme dor, recuperar extensão completa e quadríceps antes de qualquer cirurgia; alça de balde bloqueada é urgência relativa.",
      "Decidir com o paciente: instável e ativo (esporte de pivô, trabalho exigente) → reconstrução; baixa demanda e disposto a modificar atividade → reabilitação supervisionada e reavaliar.",
      "Escolher enxerto por idade, esporte, joelho femoropatelar, fise e preferência; evitar aloenxerto em jovem; com LCM grau III, órtese e reconstruir o LCA depois que o valgo estabilizar.",
      "Planejar procedimento lateral extra-articular em pivot grau 3, hiperfrouxidão ou revisão; corrigir varo/inclinação excessiva antes ou junto (OTA).",
      "No pós-operatório, cobrar extensão completa em 2 semanas; se perda de movimento em 6 semanas, considerar manipulação/artrólise.",
      "Falha: investigar causa (túneis no RX/TC, alinhamento, CPL, infecção) antes de indicar revisão; osteólise >14–15 mm → dois tempos.",
      "Liberar esporte só com critérios objetivos (ADM, estabilidade, força ≥85–90%, testes funcionais), em geral após 6 meses.",
    ],
    orientacoes: {
      conservador: [
        "Fisioterapia focada em quadríceps, flexores e controle neuromuscular; recuperar ADM completa.",
        "Evitar esportes com giro, mudança brusca de direção e saltos até decidir o tratamento — cada falseio arrisca menisco e cartilagem.",
        "Retornar se houver falseios ou derrames repetidos: indicam necessidade de reconstrução.",
      ],
      posop: [
        "Dia 0–2 semanas: extensão completa (calcanhar apoiado, nunca travesseiro sob o joelho), gelo, carga conforme tolerância (salvo reparo meniscal), muletas até andar sem mancar.",
        "2–6 semanas: ganho progressivo de flexão, isometria de quadríceps, cadeia cinética fechada; excêntricos a partir de ~3 semanas.",
        "6–12 semanas: propriocepção, bicicleta, leg press; corrida em linha reta pode começar perto de 3 meses conforme a fonte.",
        "3–6 meses: corrida, agilidade, pliometria progressiva; esporte de pivô em geral após 6 meses com critérios cumpridos (revisão: +2 meses).",
      ],
      fisioterapia: [
        "Prioridade: extensão completa e controle do quadríceps (isometria, elevação da perna estendida).",
        "Cadeia fechada no início; cadeia aberta de quadríceps em arco limitado e progressivo (evitar 0–30° com carga no início).",
        "Flexores: sem resistência por pelo menos 6 semanas quando forem o enxerto.",
        "Fase final: saltos uni e bipodais com técnica de aterrissagem, mudanças de direção e programa de prevenção de lesão.",
      ],
      pode: [
        "Apoiar o pé e caminhar com muletas logo após a cirurgia (se não houve reparo meniscal).",
        "Bicicleta ergométrica quando a flexão permitir.",
        "Natação sem pernada de peito e corrida em linha reta quando liberado.",
      ],
      naoPode: [
        "Dormir ou ficar com travesseiro sob o joelho.",
        "Esporte com giro, salto ou contato antes da liberação formal.",
        "Agachamento profundo com carga e cadeira extensora com peso na fase inicial.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 36 (cicatrização do LCA)" },
      { f: "INSALL", ref: "cap. 45 (biomecânica do CPL e do LAL)" },
      { f: "INSALL", ref: "cap. 46, pp. 943–976 (indicações, princípios e resultados)" },
      { f: "INSALL", ref: "cap. 48, pp. 998–1026 (flexores)" },
      { f: "INSALL", ref: "cap. 49, pp. 1027–1036 (quadricipital)" },
      { f: "INSALL", ref: "cap. 50, pp. 1037–1060 (aloenxerto)" },
      { f: "INSALL", ref: "cap. 51, pp. 1061–1076 (banda dupla)" },
      { f: "INSALL", ref: "cap. 52, pp. 1077–1087 (portal anteromedial)" },
      { f: "INSALL", ref: "cap. 53, pp. 1088–1105 (complicações)" },
      { f: "INSALL", ref: "caps. 54–55, pp. 1106–1163 (revisão; um × dois tempos)" },
      { f: "INSALL", ref: "cap. 56, pp. 1164–1188 (osteotomia)" },
      { f: "INSALL", ref: "caps. 59–60 (gradação do pivot; falso-positivo pelo LCP)" },
      { f: "OPTEC", ref: "proc. 18 (escolha de enxerto e fixação)" },
      { f: "OPTEC", ref: "proc. 19 (reconstrução primária)" },
      { f: "OPTEC", ref: "proc. 20 (revisão; LAL)" },
      { f: "OPTEC", ref: "proc. 21 (LCA pediátrico, só citado)" },
      { f: "ATLASARTRO", ref: "cap. 3 (LCA) e cap. 5 (multiligamentar)" },
      { f: "MRIK", ref: "cap. RM dos ligamentos cruzados" },
    ],
  },

  // ───────────────────────────── LCP ─────────────────────────────
  {
    id: "j-lcp",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Ligamentos",
    titulo: "Lesão do ligamento cruzado posterior",
    resumo:
      "Menos frequente que a do LCA, muitas vezes com queixa vaga e pouco derrame; a lesão isolada costuma ser tratada sem cirurgia, mas a combinada (sobretudo com CPL) exige reconstrução. A medida objetiva da translação posterior (RX com estresse) orienta a decisão, e a cirurgia tem como risco maior a lesão neurovascular poplítea.",
    tags: ["LCP", "ligamento cruzado posterior", "gaveta posterior", "inlay", "transtibial", "duplo feixe", "killer turn", "RX com estresse"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Proporção entre as lesões ligamentares do joelho varia conforme a fonte: 3–16% das lesões de partes moles (INSALL cap. 60), 5–20% (MRIK cap. cruzados), 5–37% (ATLASARTRO cap. 5).",
          "Mecanismos: queda sobre o joelho fletido com o pé em flexão plantar, hiperflexão, golpe no painel (alta energia), hiperextensão (INSALL cap. 59; MRIK cap. cruzados). Lesões de trânsito produzem mais deslocamento posterior no RX com estresse que as esportivas (INSALL cap. 59).",
          "Local: substância média em ~76%, depois avulsões femorais e tibiais (MRIK cap. cruzados).",
          "O padrão multiligamentar mais comum é LCA + LCP + CPL; grau III raramente é isolado (INSALL cap. 60).",
          "Queixa típica: instabilidade vaga, dificuldade para descer escadas e rampas, desacelerar; menos derrame que no LCA (OPTEC proc. 22; INSALL cap. 60).",
        ],
      },
      {
        t: "Anatomia aplicada",
        itens: [
          "Comprimento 32–38 mm; origem no côndilo femoral medial ~1 cm proximal à superfície articular; inserção tibial em sulco posterior ~1–1,5 cm distal à borda do platô; intra-articular mas extrassinovial (INSALL cap. 60).",
          "Feixe anterolateral (AL, maior, tenso em flexão) e posteromedial (PM, menor, tenso em extensão); fáceis de separar no fêmur, difíceis na tíbia (INSALL cap. 60; OPTEC proc. 22).",
          "Cobertura sinovial e vascularização (artéria genicular média) dão maior potencial de cicatrização que o LCA (OPTEC proc. 22; INSALL cap. 62).",
          "Ligamentos meniscofemorais: Humphrey (anterior) e Wrisberg (posterior); 82–93% dos joelhos têm pelo menos um. Contribuem com 28% da resistência à gaveta posterior a 90° no joelho intacto e 70% no joelho com LCP deficiente — preservá-los ajuda (INSALL cap. 62).",
          "Artéria poplítea a ~7 mm do LCP (média 7,6 mm axial e 7,2 mm sagital entre 0 e 100°) — variação individual (INSALL cap. 59).",
          "LCF e complexo poplíteo são contensores secundários da translação posterior; CPL é crítico em extensão e baixa flexão (INSALL cap. 45).",
        ],
        figs: ["OPTEC Fig. 22.5", "OPTEC Fig. 22.6"],
      },
      {
        t: "História natural",
        itens: [
          "A subluxação posterior aumenta a pressão no compartimento medial e na femoropatelar; efeito comparável ao de uma meniscectomia medial; pior no joelho varo, sem menisco medial e no atleta pesado (INSALL cap. 59).",
          "Instabilidade crônica: 49% de defeitos condrais e 36% de lesões meniscais em uma série; 48% com lesão moderada a grave do côndilo femoral medial na reconstrução em outra; 90% com dor após 4 anos em tratados sem cirurgia em outra (INSALL cap. 56).",
          "História natural ainda pouco definida — base da controvérsia sobre operar a lesão isolada (INSALL cap. 59; OPTEC proc. 22).",
        ],
      },
      {
        t: "Diagnóstico clínico",
        itens: [
          "Gaveta posterior a 90°: teste de escolha (90% sensível, 99% específico em uma fonte). Antes, verificar o ponto de partida — normalmente o platô fica ~1 cm anterior aos côndilos femorais; polegares na interlinha anterior dão o retorno tátil (INSALL caps. 42 e 60).",
          "Posteriorização (sag) e teste ativo do quadríceps a 90° (paciente desliza o pé; a tíbia posteriorizada anterioriza) (INSALL cap. 42; OPTEC proc. 22).",
          "Dial a 30° e 90° (assimetria nos dois = LCP + CPL); varo a 0° e 30° (abertura = LCP + CPL); valgo a 0° e 30° (abertura = LCP + LCM) (OPTEC proc. 22).",
          "Pivot shift reverso e recurvato-rotação externa: muito específicos (0,98) mas pouco sensíveis (OPTEC proc. 22).",
          "Marcha: impulso em varo sugere LCP + CPL; hiperextensão na fase de apoio exige reeducação da marcha antes da reconstrução, senão o enxerto falha (OPTEC proc. 22; INSALL cap. 59).",
          "Gaveta posterior grau 3 (>12 mm lado a lado) = LCP + CPL (OPTEC proc. 24).",
        ],
        figs: ["OPTEC Fig. 22.1", "OPTEC Fig. 22.2", "INSALL Fig. 59.18", "INSALL Fig. 60.1"],
      },
      {
        t: "Graduação da gaveta posterior",
        tabela: {
          cab: ["Grau", "Insall (cap. 60)", "OPTEC (proc. 22)", "Interpretação prática"],
          linhas: [
            ["I", "até 5 mm de translação posterior", "<8 mm — lesão parcial", "LCP parcialmente funcional"],
            ["II", "6–10 mm", "8–12 mm — ruptura completa do LCP", "LCP completo, secundários preservados"],
            ["III", ">10 mm", "LCP + CPL", "Procurar lesão associada (CPL, LCM, LCA)"],
          ],
        },
        texto:
          "O Insall (cap. 59) chama de arbitrária a divisão em 10 mm, mas a usa como guia; >8 mm no RX com estresse indica ruptura completa.",
      },
      {
        t: "Imagem e RX com estresse",
        itens: [
          "RX: perfil (relação tíbia-fêmur), PA com carga em flexão, axial (artrose femoropatelar no crônico); procurar avulsão tibial do LCP, Segond, avulsão da cabeça da fíbula, estreitamento lateral. Um RX reduzido não exclui luxação prévia. Panorâmica se varo (OPTEC proc. 22; INSALL cap. 59).",
          "RX com estresse posterior: o método mais preciso e reprodutível; o artrômetro subestima a translação em vários milímetros (INSALL cap. 59).",
          "Técnicas: Telos com 15 daN comparando os dois lados (OPTEC proc. 22); força de 89 N na tíbia a 90° (INSALL cap. 59); ajoelhado unipodal — barato, objetivo e reprodutível (OPTEC proc. 22; INSALL cap. 45).",
          "Leitura: aumento >8 mm = ruptura completa do LCP (INSALL cap. 59); >12 mm = LCP + CPL (OPTEC proc. 24; INSALL cap. 45).",
          "RM: ~100% sensível na ruptura aguda (INSALL cap. 60); parcial × completa só se distingue com descontinuidade franca (MRIK cap. cruzados). LCP crônico pode cicatrizar alongado e parecer contínuo na RM — usar RX com estresse (OPTEC proc. 22).",
          "Pistas de lesão associada: com LCA íntegro, edema medial sugere LCP + CPL e edema lateral sugere LCP + LCM (OPTEC proc. 22); fratura da borda anteromedial do platô e sinal arqueado (avulsão da estiloide da fíbula) associam-se a LCP + CPL; Segond reverso associa-se a LCP e lesão do menisco medial (MRIK caps. cruzados e CPL).",
        ],
        figs: ["OPTEC Fig. 22.3", "INSALL Fig. 59.21"],
      },
      {
        t: "Tratamento conservador por grau",
        itens: [
          "Graus I e II isolados: geralmente sem cirurgia — controlar inflamação, recuperar ADM e fortalecer quadríceps para contrapor a subluxação posterior; retorno em 3–6 semanas conforme gravidade (INSALL cap. 60).",
          "Lesão aguda isolada (vista nas primeiras 2 semanas), protocolo de uma fonte: órtese em extensão (ou gesso cilíndrico bivalvado) por 4 semanas com 25% de carga; RX para checar subluxação posterior; ADM 0–90° supervisionada com força anterior na tíbia a partir de 2 semanas; dormir com órtese; em 4 semanas 50% de carga; desmame em 5–6 semanas (INSALL cap. 59).",
          "Mesmo rupturas completas podem cicatrizar com função parcial (resíduo de poucos milímetros); acompanhar com RX com estresse em 6 meses e nos anos seguintes (INSALL cap. 59).",
          "Órteses de LCP com coxim posterior e força anterior na tíbia são úteis na marcha; a imobilização deve empurrar a tíbia levemente para frente (INSALL cap. 59; ATLASARTRO cap. 5).",
          "Crônico sem cirurgia: evitar agachamento e flexão profunda com carga; acompanhamento regular; RM com sequências de cartilagem a cada 1–2 anos; avisar que alguma artrose tende a surgir (INSALL cap. 59).",
          "Sedentário com ruptura completa (~10 mm) não é candidato cirúrgico — apenas acompanhamento (INSALL cap. 59).",
        ],
      },
      {
        t: "Indicações cirúrgicas",
        itens: [
          "Avulsão óssea (geralmente tibial): reparo — fragmento grande com parafuso; pequeno com fios, banda de tensão ou sutura transóssea (OPTEC proc. 22; INSALL cap. 60).",
          "Lesão multiligamentar; LCP com CPL ou LCM grau ≥II ou LCA (INSALL cap. 60; OPTEC proc. 22).",
          "Lesão aguda grau III (INSALL cap. 60); OPTEC indica também grau II agudo e grau II com lesão de raiz meniscal reparável.",
          "Crônica grau II/III sintomática apesar de reabilitação, sem artrose avançada: dor/instabilidade e ≥10 mm de aumento da translação posterior a 90° (INSALL caps. 59, 60 e 62).",
          "Atleta/trabalhador pesado com ruptura completa visto tardiamente: reconstruir antes que os secundários se alonguem (INSALL cap. 59).",
          "Joelho crônico com varo: osteotomia primeiro — OTA de cunha de abertura medial aumentando a inclinação tibial; partes moles como segunda linha se persistir instabilidade (INSALL caps. 56 e 59).",
          "Contraindicações/armadilhas: artrose avançada, lesão do aparelho extensor; resultado do crônico com artrose é pior que do agudo (OPTEC proc. 22; INSALL cap. 59).",
        ],
      },
      {
        t: "Técnicas cirúrgicas",
        itens: [
          "Leito tibial (inlay) aberto: decúbito lateral; incisão horizontal na prega poplítea; intervalo entre cabeça medial do gastrocnêmio e semimembranoso, rebatendo o gastrocnêmio lateralmente (protege o feixe); abrir o poplíteo; leito entre as eminências posteriores; fixar o bloco com parafusos bicorticais posteroanteriores. Evita a 'curva assassina' (killer turn) (OPTEC proc. 22; INSALL cap. 60).",
          "Transtibial: pino de anteromedial (junto ao tendão patelar) até a face posterior, com guia protetor, portal posteromedial se necessário e fluoroscopia; alvo levemente lateral ao centro da pegada no AP e na junção dos terços médio e posterior da faceta no perfil. Atenuar a curva assassina pondo o bloco ósseo na abertura proximal do túnel e arredondando a borda com grosa (OPTEC proc. 22).",
          "Joelho a ~70° de flexão, palpação intermitente da fossa poplítea/panturrilha e controle da pressão do fluido durante o preparo tibial (INSALL cap. 59). Incisão posteromedial de segurança com o dedo do cirurgião protegendo o feixe ao avançar a broca (INSALL cap. 61).",
          "Fêmur, feixe AL: centro 6–8 mm posterior à margem articular do ponto do arco medial e 7–8 mm abaixo do ponto troclear; feixe PM inferior e posterior a ele (OPTEC proc. 22). Fora-dentro (pela região do VMO ou subvasto) ou dentro-fora; dentro-fora dá ângulo de curvatura mais suave (OPTEC proc. 22).",
          "Banda dupla: melhor controle da translação posterior em laboratório e na clínica, com risco de restringir demais em alguns ângulos; passar o PM primeiro (OPTEC proc. 22; INSALL cap. 60). Técnica de Fanelli: duplo feixe transtibial com aloenxertos (Aquiles no AL, tibial no PM), tensão no LCP com o joelho em extensão e fixação a 70–90° (INSALL cap. 61).",
          "Totalmente interna (all-inside): preferida por uma fonte, com bloco ósseo do enxerto colocado na inserção tibial posterior (simula o inlay sem acesso posterior) e um ou dois túneis femorais; inlay aberto fica para avulsões e revisões (INSALL cap. 59).",
          "Preservação do remanescente (portal posteromedial): mantém mecanorreceptores e LMF; em comparação citada, estabilidade semelhante, porém melhor atividade/retorno com preservação (INSALL cap. 62).",
          "Reparo da lesão em 'descascamento' (peel-off) femoral: reinserir por túneis nos pontos dos dois feixes (OPTEC proc. 22).",
          "Enxerto: isolado — autoenxerto quadricipital com bloco patelar, aloenxerto de Aquiles ou OTPO; multiligamentar — aloenxerto; evitar aloenxerto de partes moles de grande diâmetro no túnel tibial (incorporação lenta) (INSALL cap. 59). Auto e aloenxerto têm resultados semelhantes; autoenxerto com mais infecção e morbidade do sítio doador (OPTEC proc. 22).",
          "Multiligamentar: reconstruir LCP primeiro, depois LCA, CPL e lado medial (INSALL cap. 61). Fixar sempre com dupla fixação e conferir com artroscopia e fluoroscopia (OPTEC proc. 22).",
        ],
        figs: ["OPTEC Fig. 22.12", "OPTEC Fig. 22.13", "OPTEC Fig. 22.19", "OPTEC Fig. 22.20", "OPTEC Fig. 22.21", "OPTEC Fig. 22.26"],
      },
      {
        t: "Complicações",
        itens: [
          "Lesão neurovascular poplítea: a mais temida. Prevenção: mobilizar e afastar completamente a cabeça medial do gastrocnêmio no inlay (pinos de Steinmann como afastadores), guias protetores, fluoroscopia, não deixar o pino passar da ponta do guia, cuidado com a broca saindo pelo córtex posterior; revisão tem risco maior pela fibrose (INSALL caps. 59 e 60; OPTEC proc. 22).",
          "Frouxidão posterior residual: a complicação mais comum — tensão inadequada, lesões associadas não tratadas, reabilitação agressiva; o inlay mostrou menos frouxidão residual que o transtibial (INSALL cap. 60).",
          "Osteonecrose do côndilo femoral medial: túnel femoral muito próximo da superfície articular; iniciar ~10 mm posterior à margem articular (INSALL cap. 60).",
          "Síndrome compartimental por extravasamento do fluido artroscópico na lesão multiligamentar: incisão de drenagem no início e vigilância da perna (INSALL cap. 60; OPTEC proc. 24).",
          "Infecção (banco ABOS 2003–2009: reconstrução do LCP com a maior taxa de complicação entre procedimentos artroscópicos, 20,1%), artrofibrose (lise/manipulação se precoce), dor no sítio doador (INSALL cap. 60).",
          "Posicionamento: proteger contralateral e pontos de pressão no decúbito lateral (fibular comum, maléolo, plexo braquial, ulnar); evitar suporte de coxa prolongado (efeito torniquete) (OPTEC proc. 22).",
        ],
      },
      {
        t: "Reabilitação — proteger contra a translação posterior",
        itens: [
          "Princípio: quadríceps livre e precoce; evitar flexores em cadeia aberta (puxam a tíbia para trás) — por pelo menos 3 meses em uma fonte (INSALL cap. 60; OPTEC proc. 22).",
          "Órtese em extensão nas primeiras semanas; ADM passiva 0–90° em decúbito ventral ou lateral com terapeuta (OPTEC proc. 22; INSALL cap. 60).",
          "OPTEC: 0–6 sem extensão em órtese, carga parcial, ADM passiva 0–90° → completa; 6–12 sem desmame de muletas, órtese limitando flexão; 13–18 sem progressão da flexão; 19–24 sem treino específico; 25–36 sem retirada da órtese, trote e retorno.",
          "Insall cap. 60: órtese travada em 0° por 2 semanas, 50% de carga por 4–6 semanas, ADM 0–90° em pronação desde o 1º dia; cadeia fechada a partir de 8 semanas; esteira em 10–12 semanas; esporte em 6–12 meses.",
          "A reabilitação do LCP é mais longa que a do LCA; incorporação do enxerto é considerada ~2× mais lenta (OPTEC proc. 22).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Graduação da gaveta posterior",
        texto:
          "Insall (cap. 60): grau I até 5 mm, II 6–10 mm, III >10 mm. OPTEC: grau I <8 mm (parcial), II 8–12 mm (LCP completo), III = LCP + CPL (>12 mm). Ao registrar, especificar o critério usado.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Lesão isolada aguda: operar ou proteger",
        texto:
          "OPTEC lista grau II agudo (e grau III) entre as indicações cirúrgicas, embora admita controvérsia no grau II. Insall cap. 59 protege a lesão completa isolada por 4–6 semanas e reconstrói só atleta visto tarde ou crônico sintomático; cap. 60 opera grau III agudo e trata graus I–II sem cirurgia.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Inlay × transtibial × totalmente interna",
        texto:
          "Insall cap. 60 defende o inlay aberto (evita a curva assassina, menos frouxidão residual). Cap. 59 prefere técnica totalmente interna com bloco ósseo na inserção posterior e deixa o inlay para avulsão e revisão. Cap. 61 relata bons resultados com transtibial de duplo feixe. OPTEC mantém a controvérsia e cita estudo biomecânico sem vantagem de uma técnica sobre a outra.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Banda única × dupla",
        texto:
          "OPTEC e Insall cap. 60: dupla banda reduz a translação posterior, mas pode restringir demais. Insall cap. 59 prefere dois túneis femorais (pegada oval). Insall cap. 62: com reconstrução do CPL associada, a banda dupla não superou a banda única transtibial com preservação do remanescente.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Prazos de reabilitação e retorno",
        texto:
          "OPTEC: trote e retorno entre 25 e 36 semanas. Insall cap. 60: 6–12 meses. Cap. 61: sem carga 3 semanas em extensão, órtese até 10 semanas e retorno após 12 meses. Cap. 62: carga de toque 4 semanas, órtese até 8 semanas e esporte com salto/giro após 6 meses.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Tratar o CPL junto com o LCP",
        texto:
          "Todas as fontes concordam que CPL não diagnosticado é causa de falha da reconstrução do LCP e que varo deve ser corrigido (osteotomia) antes ou junto da reconstrução.",
        fontes: ["OPTEC", "INSALL", "MRIK"],
      },
    ],
    manejo: [
      "Perguntar mecanismo (painel, queda sobre o joelho fletido, hiperextensão), queixa de descer escadas/rampas, sintomas femoropatelares e mediais.",
      "Antes da gaveta, conferir o ponto de partida (platô ~1 cm à frente dos côndilos); fazer sag, quadríceps ativo, dial 30°/90°, varo/valgo a 0°/30°, observar marcha (varo, hiperextensão).",
      "Pedir RX (perfil, PA em flexão, axial) e RX com estresse posterior bilateral; RM para lesões associadas; panorâmica se varo.",
      "Avulsão óssea deslocada: fixar. Multiligamentar ou >12 mm no estresse: investigar CPL/LCM e planejar reconstrução combinada (idealmente em 2–3 semanas).",
      "Isolado agudo: órtese em extensão com apoio posterior da tíbia por ~4 semanas, quadríceps livre, sem flexores; RX com estresse de controle.",
      "Crônico sintomático, ≥10 mm, sem artrose avançada: reconstrução; se varo, OTA de abertura medial (aumentando a inclinação) primeiro.",
      "Paciente sedentário ou com artrose estabelecida: reabilitação, evitar flexão profunda com carga, acompanhar cartilagem.",
      "Reavaliar com RX com estresse em 6 meses; liberar esporte só com força e controle recuperados.",
    ],
    orientacoes: {
      conservador: [
        "Usar a órtese como orientado (inclusive para dormir nas primeiras semanas, se prescrito).",
        "Fortalecer quadríceps diariamente; não fazer exercícios de flexores com peso.",
        "Evitar agachamento profundo, ajoelhar e descer rampas com carga na fase inicial.",
      ],
      posop: [
        "0–6 semanas: órtese em extensão, carga parcial com muletas, ADM passiva 0–90° com terapeuta (de bruços ou de lado).",
        "6–12 semanas: desmame de muletas e progressão da carga; flexão progressiva ainda com órtese.",
        "3–6 meses: cadeia fechada, esteira/trote em linha reta conforme a fonte; sem flexores com resistência até ~3 meses.",
        "6–12 meses: treino esportivo e retorno com força e controle recuperados.",
      ],
      fisioterapia: [
        "Quadríceps (isometria, elevação da perna estendida) desde o 1º dia.",
        "ADM passiva com apoio posterior da tíbia para evitar a posteriorização pela gravidade.",
        "Evitar cadeia aberta de flexores no início; introduzir tardiamente e com carga leve.",
      ],
      pode: [
        "Caminhar com muletas e órtese conforme carga liberada.",
        "Bicicleta ergométrica quando a flexão permitir (fase intermediária).",
      ],
      naoPode: [
        "Deixar a perna pendurada fletida sem apoio sob a panturrilha nas primeiras semanas.",
        "Exercícios de flexores com peso antes da liberação.",
        "Agachamento profundo e esporte antes da liberação.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 42 (exame: gaveta posterior, quadríceps ativo)" },
      { f: "INSALL", ref: "cap. 45 (estresse >12 mm; contensores)" },
      { f: "INSALL", ref: "cap. 56 (osteotomia no LCP crônico)" },
      { f: "INSALL", ref: "cap. 59, pp. 1191–1284 (decisão e tratamento)" },
      { f: "INSALL", ref: "cap. 60, pp. 1285–1308 (leito tibial)" },
      { f: "INSALL", ref: "cap. 61, pp. 1309–1330 (duplo feixe transtibial)" },
      { f: "INSALL", ref: "cap. 62, pp. 1331–1352 (preservação do remanescente)" },
      { f: "OPTEC", ref: "proc. 22 (reparo e reconstrução do LCP)" },
      { f: "OPTEC", ref: "proc. 24 (gaveta grau 3; síndrome compartimental)" },
      { f: "ATLASARTRO", ref: "cap. 5 (multiligamentar; LCP)" },
      { f: "MRIK", ref: "caps. RM dos ligamentos cruzados e canto posterolateral" },
    ],
  },

  // ─────────────────────── Lado medial: LCM e CPM ───────────────────────
  {
    id: "j-lcm-cpm",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Ligamentos",
    titulo: "Lesões mediais: LCM e canto posteromedial",
    resumo:
      "Lesão ligamentar mais comum do joelho; a lesão isolada do LCM cicatriza bem com órtese e reabilitação, inclusive muitas de grau III. Cirurgia fica para avulsão distal deslocada (tipo Stener), avulsão óssea, abertura em extensão total/CPM, lesão multiligamentar e frouxidão crônica; com LCA associado, deixar o LCM cicatrizar e reconstruir o LCA depois.",
    tags: ["LCM", "ligamento colateral medial", "canto posteromedial", "CPM", "LOP", "ligamento oblíquo posterior", "valgo", "Pellegrini-Stieda", "Stener"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Lesão ligamentar mais frequente do joelho (MRIK cap. LCM/CPM).",
          "Mecanismo: valgo com joelho fletido, com ou sem contato; mecanismos rotacionais geralmente lesam vários ligamentos (INSALL cap. 44).",
          "Cicatrização robusta: vascularização, grande superfície, posição extra-articular e estabilizadores secundários; na ausência de lesão do LCA, quase sempre cicatriza. Lesões nas inserções cicatrizam mais devagar que na substância média (modelo animal) (INSALL cap. 44).",
          "LCA intacto ajuda o LCM a cicatrizar e vice-versa; perda do LCA reduz a cicatrização do LCM tratado sem cirurgia (INSALL cap. 44).",
          "Lesão de grau III do LCM tem lesão ligamentar combinada em ~80% (Fetto) (INSALL cap. 44).",
        ],
      },
      {
        t: "Anatomia aplicada",
        itens: [
          "Três camadas: I fáscia do sartório (grácil e semitendíneo entre I e II; nervo e veia safena correm na fáscia sartorial posteriormente); II LCM superficial; III LCM profundo (espessamento capsular ligado ao menisco: meniscofemoral e meniscotibial) (OPTEC proc. 23; MRIK cap. LCM/CPM).",
          "LCM superficial: origem logo posterior (e proximal) ao epicôndilo medial; inserção tibial distal a 5–7 cm da interlinha (OPTEC proc. 23); parte anterior tensa em flexão, posterior tensa em extensão. LCM profundo tenso em flexão (OPTEC proc. 23).",
          "LOP (ligamento oblíquo posterior): espessamento capsular posterior ao LCM, extensão do braço capsular do semimembranoso; estabilidade rotacional posteromedial (OPTEC proc. 23).",
          "Canto posteromedial: LOP, inserções do semimembranoso, corno posterior do menisco medial, cápsula posteromedial e ligamento poplíteo oblíquo; contém a rotação interna e o valgo em extensão (MRIK cap. LCM/CPM; INSALL cap. 44).",
          "O LCM superficial também é contensor primário da rotação externa (Griffith): na lesão medial a tíbia gira com o platô medial indo para frente (anteromedial); na lateral, desloca-se posterolateralmente (INSALL cap. 44).",
        ],
        figs: ["OPTEC Fig. 23.5", "OPTEC Fig. 23.6"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Grau", "Abertura em valgo a 30° (vs lado sadio)", "RM", "Conduta usual isolada"],
          linhas: [
            ["I", "<5 mm", "Entorse: líquido ao redor do LCM, fibras contínuas", "Órtese/proteção e reabilitação funcional"],
            ["II", "5–10 mm", "Ruptura parcial", "Órtese e reabilitação"],
            ["III", ">10 mm (completa)", "Descontinuidade completa do LCM superficial (pode incluir o profundo)", "Maioria conservador; operar exceções"],
          ],
        },
        itens: [
          "Abertura também em extensão total = lesão do LOP/CPM e, em geral, de cruzado (INSALL cap. 44; OPTEC proc. 23).",
          "Registrar a qualidade do ponto final (INSALL cap. 44).",
          "A gradação clássica da RM considera só a banda superficial; falta sistema validado para LCM profundo e LOP (MRIK cap. LCM/CPM).",
        ],
      },
      {
        t: "Diagnóstico clínico",
        itens: [
          "Inspeção: derrame volumoso (hemartrose) sugere lesão intra-articular associada; o isolado tende a dar edema localizado (INSALL cap. 44).",
          "Palpar o ponto de dor máxima ao longo do ligamento para localizar a zona (fêmur, substância média, tíbia) (OPTEC proc. 23; INSALL cap. 44).",
          "Valgo a 30° (diagnóstico e grau) e a 0° (sem abertura no isolado baixo grau; abertura = alto grau com cruzado/CPM) (OPTEC proc. 23).",
          "Slocum: gaveta anterior com pé a 15° de rotação externa vs neutro; maior translação do platô medial = lesão medial/posteromedial (instabilidade rotatória anteromedial) (OPTEC proc. 23).",
          "Avaliar sempre cruzados e lado lateral; travesseiro sob o joelho aumenta a tolerância no agudo; exame sob anestesia muitas vezes necessário no multiligamentar (INSALL cap. 44).",
          "LCM não tratado gera anteriorização do platô medial que pode ser confundida com insuficiência do LCA (ATLASARTRO cap. 3).",
        ],
        figs: ["OPTEC Fig. 23.1"],
      },
      {
        t: "Imagem",
        itens: [
          "RX geralmente normal; procurar fratura, avulsão óssea e mau alinhamento sugestivo de multiligamentar. Pellegrini-Stieda: calcificação junto ao epicôndilo medial = lesão femoral crônica (OPTEC proc. 23; INSALL cap. 44).",
          "Crônico: RX com carga, Rosenberg e panorâmica de membros inferiores (alinhamento define opções) (INSALL cap. 44).",
          "RX com estresse em valgo: documenta grau e direção; assimetria >4 mm faz considerar cirurgia; no imaturo diferencia lesão ligamentar de fisária (OPTEC proc. 23).",
          "RM: local (femoral, substância média, tibial), grau, deslocamento (lesão tibial com interposição da pata de ganso, tipo lesão de Stener do polegar), contusão contragolpe lateral, menisco medial e cruzados. Sensibilidade 94% e especificidade 99% na lesão isolada; 88% e 84% quando duas ou mais estruturas lesadas (INSALL cap. 44; OPTEC proc. 23).",
          "Microfraturas trabeculares em 45% das lesões isoladas do LCM, todas resolvidas em 2–4 meses (INSALL cap. 44).",
          "Armadilhas na RM: bursite do LCM, líquido reativo da artrose (com extrusão meniscal), cisto meniscal entre as camadas, celulite superficial à fáscia (MRIK cap. LCM/CPM).",
          "Artroscopia: valgo abre facilmente o compartimento medial (drive-through); o menisco fica preso ao lado não lesado — localiza a lesão (OPTEC proc. 23).",
        ],
        figs: ["OPTEC Fig. 23.2", "OPTEC Fig. 23.3", "OPTEC Fig. 23.4", "OPTEC Fig. 23.7", "MRIK Fig. 8 (cap. LCM/CPM)"],
      },
      {
        t: "Lesões agudas: tratamento conservador com órtese",
        itens: [
          "Graus I e II: boa função, estabilidade normal ou quase normal e sem aumento de artrose em 10 anos — desde que excluída lesão do LCA (INSALL cap. 44).",
          "Grau III isolado: 95% bons/excelentes em atletas tratados sem cirurgia, retorno médio ao contato em 9,2 semanas; em outra série 22 de 24 voltaram em média 34 dias (INSALL cap. 44).",
          "Atletas que não completam a reabilitação costumam ter lesão não reconhecida do LCA ou do menisco medial — reexaminar (INSALL cap. 44).",
          "Protocolo de uma fonte: órtese em extensão nas primeiras 2–4 semanas, depois articulada por mais ~6 semanas (ou até o fim da temporada); carga imediata e ADM ativa/passiva logo que tolerar; quadríceps e flexores desde o início (INSALL cap. 44).",
          "Retorno: valgo estável de 0–30°, ADM completa e reabilitação esportiva concluída; tipicamente 4–6 semanas (INSALL cap. 44).",
          "Órteses profiláticas reduzem a carga no LCM em laboratório e a incidência em alguns grupos de jogadores de linha no futebol americano, sem reduzir a gravidade e com algum custo de desempenho (INSALL cap. 44).",
        ],
      },
      {
        t: "Indicações de reparo ou reconstrução",
        itens: [
          "Avulsão distal (tibial) deslocada com interposição da pata de ganso (lesão tipo Stener) (OPTEC proc. 23; INSALL cap. 44).",
          "Lesões agudas de alto grau com ligamento encarcerado na articulação ou comunicação com o líquido sinovial (tibiais) (OPTEC proc. 23).",
          "Grande avulsão óssea no RX (INSALL cap. 44).",
          "Lesão multiligamentar; LCM com luxação da patela quando se planeja reparar o LPFM (OPTEC proc. 23).",
          "Frouxidão crônica em valgo após falha da órtese; frouxidão em valgo persistente (sobretudo em extensão) após o LCM ter tido tempo de cicatrizar em lesão LCA + LCM (OPTEC proc. 23; INSALL cap. 44).",
          "Lesões tibiais tendem a pedir reparo agudo; femorais e de substância média, conservador inicial (OPTEC proc. 23, citando Wilson).",
        ],
      },
      {
        t: "Lesões combinadas com LCA",
        itens: [
          "Estratégia mais aceita: órtese articulada para o LCM cicatrizar, recuperar ADM e reconstruir só o LCA; vários estudos sem diferença de frouxidão, retorno e força em relação ao LCA isolado (INSALL cap. 44; OPTEC proc. 23).",
          "Alternativa do OPTEC: abordar o LCA cedo e manter órtese articulada com ADM agressiva no pós-operatório.",
          "Reconstrução combinada LCA + LCM se persistir frouxidão em valgo após a cicatrização, ou se LCA crônico com frouxidão em valgo residual (INSALL cap. 44).",
          "Tratamento cirúrgico das estruturas mediais em LCA + LCM aumentou perda de flexão e dor femoropatelar em uma série (INSALL cap. 44). Reparo do LCM concomitante é fator de rigidez após LCA (INSALL cap. 53).",
          "Frouxidão medial persistente sobrecarrega e faz falhar o enxerto do LCA (OPTEC proc. 23; ATLASARTRO cap. 3).",
          "Na reconstrução do LCA após lesão combinada, manter órtese como no LCM isolado por cerca de 3 meses no total (INSALL cap. 44).",
          "Multiligamentar (LCA/LCP/LCM): sem consenso entre reparo e reconstrução; reconstruir/reparar tudo precocemente aumenta artrofibrose. Uma conduta: reconstruir os cruzados após recuperar ADM e então avaliar o LCM (INSALL cap. 44); outra: órtese 4–6 semanas e LCA/LCP depois que o LCM cicatrizar (INSALL cap. 61; ATLASARTRO cap. 5).",
        ],
      },
      {
        t: "Técnicas",
        itens: [
          "Acesso: incisão longitudinal de 8–10 cm na interlinha, levemente posterior à linha média (reta em extensão, curva em flexão); abrir/rebater a fáscia sartorial; incisão logo posterior ao LCM superficial expõe LOP e LCM profundo; avulsão distal pode ser abordada pela incisão de retirada de flexores (OPTEC proc. 23).",
          "Em lesão combinada, fixar o cruzado de um lado, tratar o LCM e só então completar a fixação do cruzado; LCM geralmente por último (OPTEC proc. 23).",
          "Reparo agudo: âncoras para coronários/LCM profundo primeiro; depois LCM superficial anatômico; LOP imbricado em 'jaquetão' (pants-over-vest) sobre o LCM. Tensionar LCM superficial a 30° com leve varo; profundo e LOP em extensão total. Testar ADM completa ao final (OPTEC proc. 23).",
          "Reforço: reparo tênue no agudo ou lesão crônica pede reconstrução do LCM superficial (OPTEC proc. 23).",
          "Bosworth modificado: semitendíneo mantido inserido distalmente, ponto femoral testado quanto à isometria (envolver o pino e levar o joelho por toda a ADM; mudar o pino se houver excursão), fixação com parafuso e arruela dentada a ~30° com leve varo (OPTEC proc. 23; INSALL cap. 44).",
          "Anatômica: LCM superficial do ponto posterior ao epicôndilo à inserção distal (~6 cm abaixo da interlinha) e LOP com segundo enxerto (fêmur posterior e proximal ao LCMs; tíbia posteromedial junto ao braço direto do semimembranoso). Enxerto passa profundo ao LPFM e à pata de ganso (OPTEC proc. 23).",
          "Técnica de uma fonte: banda única anatômica com semitendíneo (± grácil), túnel tibial 4–6 cm abaixo da interlinha, túnel femoral proximal e posterior ao epicôndilo, fixação a 30° com estresse em varo, e imbricação do LOP com o joelho a no máximo 10–15° de flexão (evitar contratura) (INSALL cap. 44).",
          "Conferência radiográfica do ponto femoral no perfil pela interseção da linha cortical posterior com a linha de Blumensaat; fluoroscopia ajuda (INSALL cap. 44; OPTEC proc. 23).",
        ],
        figs: ["OPTEC Fig. 23.8", "OPTEC Fig. 23.9", "OPTEC Fig. 23.10", "OPTEC Fig. 23.11"],
      },
      {
        t: "Complicações",
        itens: [
          "Perda de movimento é frequente após cirurgia medial (OPTEC proc. 23); artrofibrose aumenta quando tudo é reparado/reconstruído no agudo (INSALL cap. 44).",
          "Nervo e veia safena na fáscia sartorial; ramo infrapatelar no acesso (OPTEC proc. 23).",
          "Frouxidão residual leve (grau I) comum após reconstrução, sobretudo multiligamentar (OPTEC proc. 23).",
        ],
      },
      {
        t: "Resultados",
        itens: [
          "A maioria das lesões do LCM, inclusive muitas de grau III, evolui bem sem cirurgia; lesões graves e crônicas operadas também têm bons resultados (OPTEC proc. 23).",
          "Técnicas de reconstrução (Bosworth modificado, banda dupla, triangular, anatômica LCMs + LOP) têm resultados clínicos semelhantes (INSALL cap. 44).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Tipo de imobilização no tratamento conservador",
        texto:
          "Insall cap. 44: órtese em extensão 2–4 semanas e depois articulada, com carga e movimento precoces. Atlas: órtese rígida por 4–6 semanas. Insall cap. 59, no multiligamentar tratado sem cirurgia: gesso cilíndrico, porque a órtese articulada não mantém a interlinha medial fechada; bivalvar em 7–10 dias e ADM 0–90° em 'posição de quatro'.",
        fontes: ["INSALL", "ATLASARTRO"],
      },
      {
        tipo: "diverge",
        tema: "Ângulo de tensionamento do LOP/CPM",
        texto:
          "OPTEC tensiona LCM profundo e LOP com o joelho em extensão total. Insall cap. 44 faz a imbricação do LOP com o joelho a 10–15° de flexão, no máximo, para evitar contratura em flexão.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Órtese no pós-operatório",
        texto:
          "OPTEC: órtese articulada desde o início, sem limitar a extensão terminal, carga protegida 0–3 semanas e carga conforme tolerância em 6–12 semanas. Insall cap. 44: 2 semanas de carga em órtese de extensão total e órtese em extensão até 6 semanas.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "LCA + LCM: tratar o LCM sem cirurgia e reconstruir o LCA",
        texto:
          "Insall (caps. 44, 50 e 61), OPTEC e Atlas concordam: órtese para o LCM cicatrizar (4–6 semanas) e reconstrução do LCA após recuperar ADM; reconstruir o LCM só se a frouxidão em valgo persistir.",
        fontes: ["INSALL", "OPTEC", "ATLASARTRO"],
      },
      {
        tipo: "concorda",
        tema: "Lesão tipo Stener exige cirurgia",
        texto:
          "OPTEC e Insall concordam que a avulsão distal do LCM deslocada superficialmente à pata de ganso não cicatriza na posição e deve ser reparada.",
        fontes: ["OPTEC", "INSALL"],
      },
    ],
    manejo: [
      "Perguntar mecanismo (valgo direto, giro), estalo, derrame imediato (pensar em cruzado), falseio.",
      "Palpar o trajeto do LCM para localizar a lesão; valgo a 30° (grau) e a 0° (CPM/cruzado); Slocum; sempre Lachman, gaveta posterior e lado lateral.",
      "RX (AP, perfil, axial) para avulsão óssea e Pellegrini-Stieda; RM se grau III, suspeita de lesão associada ou dúvida de lesão tibial deslocada.",
      "Isolado graus I–III sem Stener: órtese (extensão 2–4 semanas, depois articulada), carga e ADM precoces, quadríceps desde o início.",
      "Indicar cirurgia: Stener/interposição da pata de ganso, avulsão óssea grande, abertura em extensão total com cruzado lesado, multiligamentar, frouxidão crônica.",
      "LCA + LCM: órtese 4–6 semanas até estabilizar o valgo e recuperar a ADM; então reconstruir o LCA; associar LCM se valgo persistir.",
      "Reavaliar em 2–4 semanas (dor, valgo, ADM); RX com estresse se dúvida no crônico (>4 mm de assimetria pesa a favor de cirurgia).",
      "Liberar esporte com valgo estável de 0–30°, ADM completa e reabilitação funcional concluída.",
    ],
    orientacoes: {
      conservador: [
        "Usar a órtese o tempo todo nas primeiras semanas, inclusive para andar; carga conforme dor.",
        "Movimentar o joelho desde cedo (dentro da órtese articulada) e fortalecer quadríceps.",
        "Evitar estresse em valgo (mudança de direção, pernada de peito na natação, chutes com a face interna do pé) até liberação.",
      ],
      posop: [
        "0–3 semanas: órtese articulada (ou em extensão, conforme o cirurgião), carga protegida, isometria.",
        "3–6 semanas: órtese destravada, ADM ativa-assistida, cadeia cinética fechada.",
        "6–12 semanas: carga conforme tolerância, órtese só para atividades; caminhada, elíptico e bicicleta.",
        "Após 12 semanas: trote e treino esportivo; retorno com quadríceps >80% e testes funcionais adequados.",
      ],
      fisioterapia: [
        "Controle de dor e edema; ADM precoce para evitar rigidez (risco maior após cirurgia medial).",
        "Fortalecimento de quadríceps e flexores desde o início; propriocepção progressiva.",
        "Treino esportivo com mudanças de direção só após valgo estável no exame.",
      ],
      pode: [
        "Andar com a órtese e carga conforme dor.",
        "Bicicleta ergométrica e caminhada quando liberadas.",
      ],
      naoPode: [
        "Retirar a órtese para esporte ou atividade de risco antes da liberação.",
        "Nado peito e chutes com a parte interna do pé durante a cicatrização.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 11, pp. 412–435 (anatomia medial — referência de base)" },
      { f: "INSALL", ref: "cap. 44, pp. 877–896 (lesões mediais agudas e crônicas)" },
      { f: "INSALL", ref: "caps. 50, 53, 59 e 61 (LCM em lesões combinadas)" },
      { f: "OPTEC", ref: "proc. 23 (reparo e reconstrução do LCM)" },
      { f: "ATLASARTRO", ref: "cap. 3 (LCM e falha do LCA) e cap. 5 (multiligamentar)" },
      { f: "MRIK", ref: "cap. LCM e canto posteromedial" },
    ],
  },

  // ─────────────────────── Lado lateral: LCL e CPL ───────────────────────
  {
    id: "j-lcl-cpl",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Ligamentos",
    titulo: "Lesões laterais: LCL e canto posterolateral",
    resumo:
      "Lesão quase sempre associada a cruzado (LCA ou LCP) e frequentemente esquecida — causa clássica de falha das reconstruções. Graus I–II isolados vão bem com imobilização; grau III pede cirurgia precoce, com reconstrução (não só reparo) e correção prévia do varo no crônico. O nervo fibular comum está em risco no trauma e na cirurgia.",
    tags: ["CPL", "canto posterolateral", "LCL", "LCF", "ligamento colateral fibular", "poplíteo", "dial test", "varo", "nervo fibular comum", "LaPrade"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Mecanismos: golpe na face anteromedial do joelho, hiperextensão sem contato, varo; só 40% relacionados ao esporte — trânsito, quedas e alta energia respondem por boa parte (INSALL cap. 45).",
          "Geralmente associada a ruptura do LCA ou do LCP; desarranjo intra-articular importante em 95% (INSALL cap. 45; MRIK cap. CPL).",
          "Lesão do nervo fibular comum em até cerca de um terço das lesões do CPL (INSALL cap. 45).",
          "Ruptura capsular extensa deixa o derrame escoar para as partes moles: pouco derrame, lesão subestimada no primeiro exame (MRIK cap. CPL).",
          "CPL não reconhecido faz falhar o enxerto do LCA ou do LCP; no crônico pode surgir joelho varo (OPTEC proc. 24; INSALL cap. 45).",
        ],
      },
      {
        t: "Anatomia funcional resumida",
        itens: [
          "LCF (LCL): contensor primário do varo; inserção femoral em pequena depressão ~1,4 mm proximal e 3,1 mm posterior ao epicôndilo lateral; inserção fibular ~8,2 mm posterior à margem anterior da cabeça da fíbula e 28,4 mm distal à ponta da estiloide; comprimento médio 69,6 mm (INSALL cap. 45).",
          "Tendão poplíteo: origem femoral anterior e distal ao LCF, ~18,5 mm de distância entre as duas inserções; corre profundo ao LCF e entra no hiato poplíteo (INSALL cap. 45; OPTEC proc. 24).",
          "Ligamento poplíteo-fibular: da junção miotendínea do poplíteo à cabeça da fíbula; estabilizador mais importante contra rotação externa (MRIK cap. CPL).",
          "LCF + complexo poplíteo = contensores primários da rotação externa da tíbia, máxima por volta de 30–40° de flexão; secundários da translação posterior (sobretudo em extensão) — por isso LCP + CPL é especialmente instável em rotação externa (INSALL cap. 45).",
          "Superficiais: banda iliotibial, bíceps femoral (cabeças longa e curta), nervo fibular comum logo abaixo do bíceps contornando o colo da fíbula. Profundos: LCF, poplíteo, poplíteo-fibular, cápsula e espessamentos (fabelofibular, arqueado) (OPTEC proc. 24; INSALL cap. 45).",
        ],
        figs: ["INSALL Fig. 45.1", "OPTEC Fig. 24.9"],
      },
      {
        t: "Diagnóstico clínico",
        itens: [
          "Sintomas: dor lateral, instabilidade em extensão quase completa, dificuldade em escadas e piso irregular; parestesia no território fibular ou pé caído (INSALL cap. 45).",
          "Exame neurovascular registrado: pulsos, força de dorsiflexão, flexão plantar, inversão e eversão; sensibilidade do dorso do pé (fibular superficial) e do 1º espaço (fibular profundo) (INSALL cap. 45).",
          "Varo a 30° e a 0°: abre só a 30° = LCF isolado (± secundários); abre também em extensão = LCF/CPL + cruzado (OPTEC proc. 24; INSALL cap. 45).",
          "Dial a 30° e 90° (prono ou supino, comparar ângulo coxa-pé): assimetria só a 30° = CPL (pode haver LCA); a 30° e 90° = CPL + LCP. Supino exige estabilizar bem para não rodar pelo quadril. Pode falhar quando só um ou dois ligamentos estão lesados (OPTEC proc. 24; INSALL cap. 45).",
          "Gaveta posterolateral: força posterior com tíbia em rotação externa; platô lateral roda e posterioriza (OPTEC proc. 24; INSALL cap. 45).",
          "Pivot shift reverso: o platô lateral posteriorizado reduz ao estender (~35–40°); valor preditivo positivo 68% e negativo 89%, mas positivo em 35% dos joelhos normais — sempre comparar (INSALL cap. 45).",
          "Recurvato-rotação externa (levantar pelo hálux): identificou <10% das lesões do CPL numa série de 134; quando positivo, prevê LCA + CPL (INSALL cap. 45).",
          "Impulso em varo na marcha no crônico (OPTEC proc. 24; INSALL cap. 45).",
        ],
        figs: ["OPTEC Fig. 24.1", "OPTEC Fig. 24.2", "OPTEC Fig. 24.3", "OPTEC Fig. 24.4", "OPTEC Fig. 24.5", "INSALL Fig. 42.14"],
      },
      {
        t: "Imagem",
        itens: [
          "RX: normal com frequência no agudo; procurar sinal arqueado (avulsão da cabeça/estiloide da fíbula), Segond, avulsão da espinha tibial, fratura da borda anteromedial do platô (associada a LCP + CPL) (OPTEC proc. 24; INSALL cap. 45; MRIK cap. CPL).",
          "Panorâmica de membros inferiores em pé obrigatória no crônico: varo = eixo mecânico passando medial à espinha tibial medial (INSALL cap. 45).",
          "RX com estresse em varo (comparar com o lado sadio): em cadáver, secção do LCF aumentou a abertura em 2,7 mm e do CPL inteiro em 4,0 mm; >4 mm de diferença indica lesão do LCF/CPL (INSALL cap. 45; OPTEC proc. 24).",
          "RX com estresse posterior >12 mm: LCP + CPL (OPTEC proc. 24; INSALL cap. 45).",
          "RM (cortes coronais e sagitais; aparelho de alta qualidade): sensibilidade e especificidade >90% para banda iliotibial, bíceps, cápsula e LCF; 80–90% para origem do poplíteo e fabelofibular; poplíteo-fibular <80% (68,8% e 66,7%). A obliquidade das estruturas limita a RM — complementar com RX com estresse (INSALL cap. 45; OPTEC proc. 24).",
          "Artroscopia: drive-through lateral (abertura >10 mm em varo) sugere lesão do CPL; ver avulsão do poplíteo e lesões meniscocapsulares. Associações em grau III: LCA 63%, LCP 23%, menisco lateral 22% (OPTEC proc. 24; INSALL cap. 45).",
          "Luxação do joelho (≥3 ligamentos): excluir lesão da artéria poplítea (angio-TC) e do nervo fibular, mesmo com pulsos presentes (MRIK cap. CPL; ATLASARTRO cap. 5).",
        ],
        figs: ["OPTEC Fig. 24.6", "OPTEC Fig. 24.7", "OPTEC Fig. 24.8", "INSALL Fig. 45.12", "OPTEC Fig. 24.10"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Critério", "Achado", "Significado"],
          linhas: [
            ["Grau (abertura articular em varo)", "I <0,5 cm; II 0,5–1 cm; III >1 cm", "Gradação geral das lesões ligamentares (Insall cap. 42); grau III = ruptura completa"],
            ["Varo só a 30°", "Abre a 30°, fecha em extensão", "LCF isolado (± secundários do CPL)"],
            ["Dial só a 30°", "Rotação externa aumentada a 30°, não a 90°", "CPL (± LCA)"],
            ["Dial a 30° e 90°", "Aumento nos dois ângulos", "CPL + LCP"],
            ["Varo também a 0°", "Abertura em extensão total", "CPL + cruzado"],
            ["Gaveta posterior >12 mm / estresse posterior >12 mm", "Translação posterior grosseira", "LCP + CPL"],
          ],
        },
        texto:
          "Hughston descreve a instabilidade rotatória posterolateral: o platô lateral roda posterior ao côndilo femoral em torno de um LCP íntegro; com LCP roto, a instabilidade passa a ser posterior direta combinada (INSALL cap. 42).",
      },
      {
        t: "Tratamento: graus e momento",
        itens: [
          "Graus I e II: sem cirurgia — imobilizador ou órtese articulada travada em extensão por 3–6 semanas, carga plena em geral, flexão ativa e passiva em decúbito ventral para evitar rigidez; depois treino esportivo. Retorno sem dor, com ADM completa, força simétrica e varo estável; RX com estresse ajuda a documentar (INSALL cap. 45).",
          "Grau III: cirurgia, pela alta chance de instabilidade sintomática (INSALL cap. 45).",
          "Combinado com LCA ou LCP: tratar o CPL no mesmo tempo — CPL deficiente sobrecarrega o enxerto do cruzado (INSALL cap. 45; OPTEC proc. 24).",
          "Momento: cirurgia precoce (até 3 semanas) teve melhores resultados em revisão sistemática; reparo anatômico planejado idealmente em até 14 dias; nas lesões LCA/LCP/CPL, 2–3 semanas permitem vedação capsular para artroscopia e ainda reparo das estruturas laterais (INSALL caps. 45, 59 e 61; ATLASARTRO cap. 5).",
          "Lesão crônica: >3 meses (INSALL cap. 45).",
        ],
      },
      {
        t: "Reparo × reconstrução anatômica",
        itens: [
          "Reparo intrassubstancial do LCF e do poplíteo historicamente falha — não fazer. Reparáveis: coronário do menisco lateral, meniscofemorais/meniscotibiais, fascículos poplíteo-meniscais (sutura não absorvível, tensão em extensão) (INSALL cap. 45).",
          "Avulsões: reinserção com âncoras ou túnel ósseo na origem anatômica; bíceps/LCF da cabeça da fíbula por suturas transósseas ou parafuso grande com arruela, sem prender o nervo (OPTEC proc. 24; INSALL cap. 45).",
          "Falha do reparo: 37% vs 9% da reconstrução (Stannard); reparo agudo com cruzados em estágios 38% vs 9% com reconstrução simultânea robusta (Geeslin); outras séries ~40% de falha do reparo (INSALL cap. 45; OPTEC proc. 24).",
          "Por isso o OPTEC recomenda sempre reforçar o reparo com reconstrução.",
        ],
      },
      {
        t: "Técnicas",
        itens: [
          "Acesso lateral: incisão de ~15 cm anterior à cabeça da fíbula; identificar e proteger o nervo fibular comum (neurólise; no crônico ou na zona de lesão, achá-lo em tecido normal e seguir ao redor da cabeça da fíbula). Duas janelas: entre 2/3 anteriores e 1/3 posterior da banda iliotibial (inserção femoral do LCF) e entre a banda e o bíceps (poplíteo, poplíteo-fibular, LCF) (OPTEC proc. 24).",
          "Na lesão aguda multiligamentar, incisão/artrotomia de drenagem reduz o risco de síndrome compartimental pelo fluido artroscópico (OPTEC proc. 24).",
          "LCF isolado: reconstrução anatômica com semitendíneo autólogo; em cadáver restaurou varo e rotações a quase normal (INSALL cap. 45).",
          "Fibular + tibial (Larson em oito + bypass poplíteo de Müller): dois enxertos de partes moles ≥24 cm; túnel fibular anterolateral→posteromedial (5–6 mm para semitendíneo/tibial anterior; 4–4,5 mm para grácil); túnel tibial do tubérculo de Gerdy até ~1 cm medial e distal ao canto posterolateral do platô; ponto femoral entre LCF e poplíteo, com teste de isometria; fixação femoral com parafuso 6,5 mm e arruela dentada a ~30° de flexão, leve valgo e rotação neutra/leve interna (OPTEC proc. 24).",
          "Bicaudal modificada (Stannard): aloenxerto pelo túnel tibial posterior e pela fíbula, retornando a um parafuso no ponto isométrico do côndilo lateral; tensão a 40–60° (INSALL cap. 45).",
          "Anatômica (LaPrade): aloenxerto de Aquiles dividido (ou dois enxertos) reconstruindo LCF, poplíteo e poplíteo-fibular; túnel fibular 7 mm (do LCF ao poplíteo-fibular), túnel tibial 9 mm (de distal/medial a Gerdy ao sulco poplíteo posterior), dois túneis femorais de 9 mm × 20 mm nas inserções do LCF e do poplíteo (dirigidos anteromedialmente, evitando o túnel do LCA). Fixar o ramo fibular a 30° com rotação neutra e leve valgo; os dois ramos no túnel tibial a 60° com rotação neutra (OPTEC proc. 24; INSALL cap. 45).",
          "Tenodese do bíceps (Clancy): reconstrução não anatômica do LCF com tira do bíceps (INSALL cap. 45).",
          "Conferir pinos e parafusos com fluoroscopia/RX antes de fechar; garantir que o enxerto não contorne o nervo e que a arruela não prenda a banda iliotibial (OPTEC proc. 24).",
        ],
        figs: ["OPTEC Fig. 24.11", "OPTEC Fig. 24.13", "OPTEC Fig. 24.16", "OPTEC Fig. 24.17", "OPTEC Fig. 24.19", "INSALL Fig. 45.23"],
      },
      {
        t: "Alinhamento em varo e necessidade de OTA",
        itens: [
          "O LCF, o poplíteo e o poplíteo-fibular reconstruídos não toleram varo: no crônico com eixo mecânico medial à espinha tibial medial, osteotomia corretiva antes da reconstrução (INSALL cap. 45; OPTEC proc. 24).",
          "Preferência: OTA de cunha de abertura medial — teoricamente tensiona a cápsula posterior e permite correção biplanar (joelho em hiperextensão: aumentar a inclinação; contratura em flexão: reduzir) (INSALL cap. 45).",
          "Técnica descrita: pinos-guia paralelos à interlinha logo distais ao alargamento metafisário, inclinação sagital desejada pelos pinos, dobradiça lateral de ~1 cm preservada, abertura lenta (~5 min) para relaxar o córtex lateral, placa medial, enxerto e grampo anterior com joelho hiperestendido (INSALL cap. 45).",
          "Pós-OTA: imobilizador 8 semanas, carga progressiva a partir de 8 semanas e total aos 3 meses; não recomendada para fumantes (INSALL cap. 45).",
          "Após a OTA, 8 de 21 pacientes (38%) melhoraram o suficiente para dispensar a reconstrução; alta energia e cruzado associado tenderam a precisar do segundo tempo, feito em 6–9 meses se persistir instabilidade (INSALL cap. 45).",
          "Triplo varo (varo ósseo + abertura lateral + varo-recurvato) é indicação clássica de osteotomia no joelho com insuficiência ligamentar (INSALL cap. 56).",
        ],
        figs: ["INSALL Fig. 45.11", "INSALL Fig. 45.32"],
      },
      {
        t: "Complicações",
        itens: [
          "Nervo fibular comum: lesão traumática em até ~30%; risco iatrogênico na dissecção, no túnel fibular e na passagem do enxerto — dissecção cuidadosa e proteção durante todo o caso (INSALL cap. 45; OPTEC proc. 24).",
          "Falha do enxerto e recidiva do varo: minimizar com escolha do enxerto, túneis anatômicos, correção do alinhamento e tratamento do cruzado associado (INSALL cap. 45).",
          "Infecção e deiscência (avaliar pele antes); TVP — profilaxia a considerar (uma fonte usa AAS 325 mg/dia por 6 semanas) (INSALL cap. 45).",
          "Síndrome compartimental por extravasamento na lesão multiligamentar (OPTEC proc. 24).",
        ],
      },
      {
        t: "Pós-operatório e resultados",
        itens: [
          "Insall cap. 45: imobilizador 6 semanas e carga limitada por 6 semanas; isometria e elevação da perna estendida imediatas; ADM a partir de 1–2 semanas; cadeia fechada após 6 semanas; flexores limitados até 4 meses; treino específico aos 4 meses; retorno em geral entre 6 e 9 meses (às vezes 12).",
          "OPTEC: órtese articulada 0–90°, extensão completa a 90° até o fim da 2ª semana; carga de toque ou sem carga por 6 semanas; com LCP associado, seguir o protocolo do LCP.",
          "Reconstrução anatômica no agudo: diferença lado a lado no estresse em varo de 6,2 mm para 0,1 mm, com melhora dos escores subjetivos; no crônico, revisão sistemática com ~90% de sucesso (INSALL cap. 45).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ponto de corte do dial test",
        texto:
          "Insall cap. 45: aumento >10° de rotação externa em relação ao lado sadio sugere lesão do CPL. OPTEC: >15° indica lesão clinicamente significativa.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Imobilização no pós-operatório",
        texto:
          "Insall cap. 45: imobilizador por 6 semanas com ADM iniciada em 1–2 semanas. OPTEC: órtese articulada com ADM controlada 0–90° desde o início e carga de toque/sem carga por 6 semanas.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "Reconstrução supera o reparo isolado",
        texto:
          "OPTEC e Insall concordam: o reparo isolado do CPL falha em ~37–40% contra ~9% da reconstrução; reparar avulsões e reforçar com reconstrução.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Cirurgia precoce do CPL",
        texto:
          "Insall (caps. 45, 59 e 61) e Atlas concordam em operar o CPL grau III cedo (até 2–3 semanas), junto com os cruzados. O OPTEC ainda lista o momento (agudo × tardio) como controvérsia.",
        fontes: ["INSALL", "ATLASARTRO", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "Varo crônico: osteotomia antes da reconstrução",
        texto:
          "OPTEC e Insall (caps. 45, 56 e 59) concordam que o varo deve ser corrigido (OTA de abertura medial) antes ou junto da reconstrução do CPL/LCP, senão o enxerto falha.",
        fontes: ["OPTEC", "INSALL"],
      },
    ],
    manejo: [
      "Perguntar mecanismo (golpe anteromedial, hiperextensão, alta energia), instabilidade em extensão, parestesia ou pé caído.",
      "Exame neurovascular completo e registrado (pulsos, dorsiflexão/eversão, sensibilidade do dorso do pé e 1º espaço); suspeita de luxação → angio-TC.",
      "Varo a 0° e 30°, dial a 30° e 90°, gaveta posterolateral e posterior, pivot reverso e recurvato comparando com o outro joelho; observar impulso em varo.",
      "RX (sinal arqueado, Segond), RM com cortes coronais finos; RX com estresse em varo (>4 mm) e posterior (>12 mm = LCP + CPL) se RM duvidosa ou crônico.",
      "Graus I–II isolados: imobilização em extensão 3–6 semanas, carga plena, flexão em decúbito ventral; reavaliar com estresse antes do retorno.",
      "Grau III ou combinado com cruzado: programar cirurgia em até 2–3 semanas — reconstrução (reparar avulsões e reforçar) e cruzados no mesmo tempo.",
      "Crônico: panorâmica obrigatória; varo → OTA de abertura medial primeiro, reavaliar em 6–9 meses e reconstruir se ainda instável.",
      "Pé caído: órtese tornozelo-pé, documentar e acompanhar o nervo; encaminhar para avaliação neurológica conforme evolução.",
    ],
    orientacoes: {
      conservador: [
        "Usar imobilizador/órtese travada em extensão pelo período indicado; apoio do pé conforme orientado.",
        "Exercícios de flexão de bruços e de quadríceps diariamente para não enrijecer.",
        "Evitar giros, agachar e terreno irregular até liberação.",
      ],
      posop: [
        "0–6 semanas: imobilizador ou órtese articulada, carga mínima (toque) ou nenhuma, ADM 0–90° a partir de 1–2 semanas; isometria e elevação da perna estendida.",
        "6–12 semanas: carga progressiva, cadeia cinética fechada, bicicleta quando a flexão permitir.",
        "4 meses: treino esportivo específico; flexores com resistência só a partir de ~4 meses.",
        "6–9 (até 12) meses: retorno ao esporte com ADM normal, força simétrica e estabilidade.",
      ],
      fisioterapia: [
        "Proteger o enxerto de varo e rotação externa nas fases iniciais.",
        "Quadríceps desde o 1º dia; flexores limitados até ~4 meses.",
        "Propriocepção e treino de marcha (corrigir impulso em varo/hiperextensão).",
      ],
      pode: [
        "Exercícios isométricos e de quadríceps desde o início.",
        "Bicicleta ergométrica na fase intermediária.",
      ],
      naoPode: [
        "Apoiar peso total antes da liberação (em geral 6 semanas).",
        "Sentar de pernas cruzadas ou em 'posição de quatro' (varo + rotação externa) no início.",
        "Fumar no período da osteotomia/reconstrução (atrasa consolidação e cicatrização).",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 10, pp. 386–411 (anatomia lateral — referência de base)" },
      { f: "INSALL", ref: "cap. 42, pp. 838–875 (classificação; instabilidade rotatória posterolateral)" },
      { f: "INSALL", ref: "cap. 45, pp. 897–942 (LCF e compartimento posterolateral)" },
      { f: "INSALL", ref: "caps. 56, 59 e 61 (osteotomia; momento cirúrgico)" },
      { f: "OPTEC", ref: "proc. 24 (reparo e reconstrução do CPL)" },
      { f: "ATLASARTRO", ref: "cap. 5 (multiligamentar)" },
      { f: "MRIK", ref: "cap. canto posterolateral" },
    ],
  },
];
