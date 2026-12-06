import type { TemaRegiao } from "../types";

// Aba Ortopedia — Cotovelo: avaliação, tendões, instabilidade, OCD, rigidez,
// artrose/artroplastias e neuropatias. Texto em palavras próprias; números
// apenas quando presentes nas fontes citadas.

export const OC_COTOVELO: TemaRegiao[] = [
  // ───────────────────────── EXAME E IMAGEM ─────────────────────────
  {
    id: "oc-exame-imagem-cotovelo",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — avaliação",
    titulo: "Exame clínico e imagem do cotovelo",
    resumo:
      "O exame do cotovelo é guiado pela localização da queixa (medial, lateral, anterior, posterior) e por testes provocativos que precisam de posição correta para manter a acurácia. A imagem segue o tempo desde o trauma e a pergunta clínica: RX sempre; TC para osso, rigidez e coronoide; RM/artro-RM para ligamentos, cartilagem e tendões; US dinâmico para tendões, nervo ulnar e frouxidão sob estresse.",
    tags: ["exame físico", "cotovelo", "ângulo de carregamento", "moving valgus", "milking", "pivot shift lateral", "hook test", "túnel cubital", "artro-RM", "TC 3D", "ultrassom"],
    secoes: [
      {
        t: "Princípios e inspeção",
        itens: [
          "Sempre examinar coluna cervical (raízes C5–C7), ombro (atletas com insuficiência do LCU podem ter perda de rotação interna glenoumeral) e punho/radioulnar distal (membrana interóssea) (ELBOW18 cap. 4).",
          "Ângulo de carregamento: ombro em rotação externa, antebraço supinado, cotovelo em extensão máxima. Média de 11–14° em homens e 13–16° em mulheres; diminui linearmente com a flexão — não medir em contratura nem na radiografia (ELBOW18 cap. 4).",
          "'Soft spot' lateral (entre cabeça do rádio, epicôndilo lateral e olécrano) abaulado = derrame ou hemartrose (ELBOW18 cap. 4).",
          "Equimose medial/lateral sugere lesão ligamentar ou fratura de epicôndilo; despigmentação/atrofia lateral denuncia infiltrações repetidas de corticoide (ELBOW18 cap. 4).",
          "Equimose anterior com ventre do bíceps ascendido = ruptura distal do bíceps; aumento de volume posterior = avulsão do tríceps, fratura do olécrano ou bursite; nódulos reumatoides e tofos na borda subcutânea da ulna (ELBOW18 cap. 4).",
        ],
        figs: ["ELBOW18 Fig. 4.3"],
      },
      {
        t: "Palpação dirigida",
        itens: [
          "Epicôndilos e ponta do olécrano: epicondilite lateral/medial e tendinopatia do tríceps (ELBOW18 cap. 4).",
          "LCU (feixe anterior): dor a cerca de 2 cm distal ao epicôndilo medial, com o cotovelo a 30–60° — sensível (81–94%) porém pouco específica (22%) (ELBOW18 cap. 4).",
          "Nervo ulnar no sulco: Tinel comparado com o lado oposto — sensibilidade 54–70%, especificidade 53–99% (ELBOW18 cap. 4).",
          "Arcada de Fröhse (entrada do NIP no supinador): cerca de 2 cm anterior e 3 cm distal ao epicôndilo lateral (ELBOW18 cap. 4).",
          "Tendão distal do bíceps palpado em supinação máxima; não confundir o lacerto fibroso (medial) com o tendão (ELBOW18 cap. 4).",
        ],
        figs: ["ELBOW18 Fig. 4.5"],
      },
      {
        t: "Amplitude de movimento (ADM)",
        itens: [
          "Padronizar: paciente em pé, ombro fletido a 90°, antebraço supinado; braço em rotação interna leva a erro de medida da flexão (ELBOW18 cap. 4).",
          "Normal: 0° a 145–150° de flexão; pronação ~80° e supinação ~90° (cotovelo a 90° junto ao corpo) (ELBOW18 cap. 4).",
          "Arco funcional: 30° de extensão a 130° de flexão (ELBOW18 cap. 4).",
          "Derrame limita a extensão: a capacidade articular máxima ocorre por volta de 80° de flexão. Na contratura, registrar crepitação e tipo de batente (firme × mole) (ELBOW18 cap. 4).",
          "Hiperextensão sugere frouxidão ligamentar generalizada (ELBOW18 cap. 4).",
        ],
        figs: ["ELBOW18 Fig. 4.6", "ELBOW18 Fig. 4.7"],
      },
      {
        t: "Testes — lado medial",
        tabela: {
          cab: ["Teste", "Como fazer", "Interpretação"],
          linhas: [
            ["Moving valgus stress", "Flexão máxima, estresse em valgo constante e extensão rápida", "Positivo se reproduz a dor medial com máximo entre 70° e 120° (ângulo de cisalhamento). Sensibilidade 100% e especificidade 75% para lesão dolorosa do LCU no arremessador"],
            ["Milking (ordenha)", "Valgo a ~90° de flexão, antebraço supinado, palpando o LCU", "Testa sobretudo a banda posterior do feixe anterior. Variante: ombro aduzido, cotovelo a ~70°, tração no polegar"],
            ["Estresse em valgo", "~30° de flexão, ombro a 90° de abdução e RE máxima, antebraço pronado", "Difícil de interpretar (sens. 66%, esp. 60%). Pronação evita falso-positivo por IRPL. Em extensão total o olécrano estabiliza — instabilidade em extensão sugere lesão óssea. Melhor sob radioscopia"],
            ["Epicondilite medial", "Palpar epicôndilo medial; punho fechado, pronar e estender contra resistência", "Dor medial à flexão resistida do punho/pronação"],
          ],
        },
        texto: "Fonte da tabela: ELBOW18 cap. 4.",
        figs: ["ELBOW18 Fig. 4.10", "ELBOW18 Fig. 4.11", "ELBOW18 Fig. 4.13"],
      },
      {
        t: "Testes — nervo ulnar (túnel cubital)",
        itens: [
          "Tinel e teste de flexão do cotovelo são os únicos 'altamente recomendados' em revisão de literatura (ELBOW18 cap. 4).",
          "Flexão do cotovelo: flexão passiva máxima por 1–3 min, ombro neutro, antebraço supinado e punho estendido; positivo com parestesia no 4º–5º dedos (ELBOW18 cap. 4).",
          "Rotação interna do ombro: abdução 90°, RI máxima, flexão do ombro 10°, cotovelo a 90° — sintoma em até 10 s; versão com flexão do cotovelo + supinação + extensão do punho por 5 s (ELBOW18 cap. 4).",
          "Scratch collapse: perda transitória da resistência à rotação externa após 'arranhar' o trajeto do nervo (ELBOW18 cap. 4).",
          "Instabilidade do nervo / ressalto da cabeça medial do tríceps: palpar o nervo indo da flexão para a extensão contra resistência; sempre pesquisar subluxação associada (ELBOW18 cap. 4).",
        ],
        figs: ["ELBOW18 Fig. 4.14"],
      },
      {
        t: "Testes — lado lateral",
        tabela: {
          cab: ["Teste", "Como fazer", "Interpretação"],
          linhas: [
            ["Cozen", "Punho fechado, extensão do punho em pronação contra resistência", "Dor no epicôndilo lateral; dor e perda de força maiores com cotovelo estendido"],
            ["Chair test", "Levantar uma cadeira com o antebraço pronado", "Dor lateral = epicondilite lateral"],
            ["Maudsley", "Extensão resistida do dedo médio", "Avalia o ERCC; dor lateral"],
            ["Pivot shift lateral (O'Driscoll)", "Supino, braço acima da cabeça, antebraço supinado, valgo + carga axial, fletindo a partir da extensão", "Redução súbita da cabeça do rádio além de ~40° de flexão. Acordado costuma dar só apreensão. Específico, pouco sensível"],
            ["Gaveta rotatória posterolateral", "Cotovelo a 40°, antebraço supinado, força anteroposterior no rádio e ulna", "Mais sensível e menos específico que o pivot shift"],
            ["Chair/stand-up e push-up", "Levantar da cadeira apoiando com antebraços supinados; flexão de braços em supinação", "Apreensão ao estender. Sensibilidade 87,5% cada; combinados 100% — pouco específicos (dor radiocapitelar também positiva)"],
            ["Table-top relocation", "Push-up na borda da mesa; polegar sobre a cabeça do rádio e depois retirado", "Reprodução–alívio–reprodução reduz falso-positivo"],
            ["Plicas", "Flexão-pronação (anterolateral, 90–120°); extensão-supinação (posterolateral)", "Estalido doloroso reproduzido"],
          ],
        },
        texto: "Fonte da tabela: ELBOW18 cap. 4.",
        figs: ["ELBOW18 Fig. 4.15", "ELBOW18 Fig. 4.16"],
      },
      {
        t: "Testes — anterior e posterior",
        itens: [
          "Hook test: cotovelo fletido a 90° com supinação ativa máxima; o dedo do examinador entra pela borda lateral da fossa cubital e 'engancha' o tendão (~1 cm). Sensibilidade e especificidade de 100% (acima da RM). Feito em posição neutra ou pronação gera falso-positivo. Hook doloroso sugere lesão parcial (ELBOW18 cap. 4).",
          "Hook test + teste de pronação passiva + intervalo da prega bicipital: 100% de sensibilidade e especificidade combinados (ELBOW18 cap. 4).",
          "Intervalo da prega bicipital: distância prega antecubital–fim do ventre muscular >6 cm ou razão >1,2 em relação ao outro lado (sens. 96%, esp. 93%) (ELBOW18 cap. 4).",
          "Squeeze do bíceps (apertar o terço distal do braço, não o meio): ausência de supinação = ruptura; sensibilidade 96%. Lag sign de supinação também ajuda (ELBOW18 cap. 4).",
          "Bicipital aponeurosis flex test: lacerto íntegro palpável medialmente com punho fechado, supinado e fletido e cotovelo a ~75° (ELBOW18 cap. 4).",
          "Impacto posteromedial: dor posterior na extensão terminal forçada (sobrecarga em valgo-extensão) (ELBOW18 cap. 4).",
          "Tríceps: defeito palpável e fraqueza contra gravidade; teste de compressão do tríceps (análogo ao Thompson) com o paciente em prona (ELBOW18 cap. 4).",
        ],
        figs: ["ELBOW18 Fig. 4.17"],
      },
      {
        t: "Escores",
        itens: [
          "MEPI (Mayo): dor 45, movimento 20, estabilidade 10, função 25 pontos; >90 excelente, 75–89 bom, 60–74 regular, <60 ruim. Pouco adequado para atletas (ELBOW18 cap. 4).",
          "Oxford Elbow Score: 12 itens, três domínios; único escore específico validado com metodologia de alta qualidade em revisão sistemática (ELBOW18 cap. 4).",
          "ASES-E (paciente + médico), Liverpool (útil em ATC), PREE, DASH/QuickDASH; SPORTS para retorno ao esporte (ELBOW18 cap. 4).",
        ],
      },
      {
        t: "Radiografia",
        itens: [
          "AP com antebraço supinado e cotovelo estendido; perfil verdadeiro a 90° com polegar para cima — os três círculos concêntricos (sulco troclear, capítulo, tróclea) confirmam o perfil correto (ELBOW18 cap. 5).",
          "Oblíqua medial (pronação, rotação interna): coronoide e tróclea sem sobreposição. Oblíqua lateral (rotação externa): capítulo e cabeça do rádio (ELBOW18 cap. 5).",
          "Incidência da cabeça do rádio (raio ~45° caudocranial) para fraturas sutis; axial com cotovelo a ~110° para olécrano, côndilos e sulco ulnar (ELBOW18 cap. 5).",
          "Perfil: linha radiocapitelar deve cruzar o centro do capítulo; coxim gorduroso posterior visível ou anterior elevado = derrame articular (ELBOW18 cap. 7).",
          "Fratura do tubérculo sublime = sinal indireto de avulsão do LCU; pequenos fragmentos (ex.: inserção do ligamento anular) são vistos na TC e mal vistos no RX e na RM (ELBOW18 cap. 5).",
        ],
        figs: ["ELBOW18 Fig. 5.3", "ELBOW18 Fig. 5.6", "ELBOW18 Fig. 7.1"],
      },
      {
        t: "Imagem conforme o tempo do trauma",
        tabela: {
          cab: ["Fase", "Exames úteis"],
          linhas: [
            ["Aguda (<24 h)", "RX; TC se fratura/luxação complexa (coronoide, fragmentos de avulsão)"],
            ["Subaguda precoce (24–96 h)", "RM aproveita o efeito artrográfico do derrame pós-traumático; pode superestimar lesão"],
            ["Subaguda tardia (4–20 dias)", "Derrame já reabsorvido: artro-TC ou artro-RM; US dinâmico sob estresse em varo/valgo"],
            ["Crônica (>20 dias)", "Rigidez: TC primeiro. Cartilagem/sinovial: RM. Instabilidade grave: artro-RM"],
          ],
        },
        texto: "Fonte da tabela: ELBOW18 cap. 5 (abordagem individualizada, não fluxograma rígido).",
      },
      {
        t: "RM e artro-RM",
        itens: [
          "Planos coronal, sagital e axial do metáfise umeral até a tuberosidade do rádio; semiflexão (20–30°) ajuda a ver os colaterais. Posição FABS (flexão, abdução, supinação) para o tendão distal do bíceps, evitando artefato de ângulo mágico (ELBOW18 cap. 7).",
          "Artro-RM: 5–10 mL de gadolínio diluído, preferencialmente guiado por US; indicada em instabilidade recorrente, microinstabilidade do atleta e lesões parciais dos colaterais (ELBOW18 cap. 7).",
          "LCU: RM com sensibilidade de 100% para lesão completa, mas só 57% para parcial. Lesão parcial profunda distal = sinal do 'T' (contraste descendo ao longo do tubérculo sublime) — melhor na artro-RM (ELBOW18 cap. 7).",
          "LCUL é o principal estabilizador contra a subluxação rotatória posterolateral; pode lesar após cirurgia de epicondilite ou ressecção da cabeça do rádio (ELBOW18 cap. 7).",
          "Cartilagem fina (1–2 mm): nem artro-TC nem RM são confiáveis para condropatia difusa; já OCD e Panner são bem vistos — linha de alto sinal, cisto ou defeito sugerem instabilidade do fragmento (ELBOW18 cap. 7).",
          "Denervação muscular: edema após 5–7 dias, atrofia após ~3 semanas; compressão do nervo em si é mais bem estudada no US (ELBOW18 cap. 7).",
          "Epicondilite: RM não é para diagnóstico, mas para excluir outras causas na falha do conservador (ELBOW18 cap. 7).",
        ],
        figs: ["ELBOW18 Fig. 7.3", "ELBOW18 Fig. 7.4"],
      },
      {
        t: "TC/TC 3D e ultrassom",
        itens: [
          "TC/TC 3D: fragmentos do processo coronoide (incluindo faceta anteromedial), cabeça do rádio cominutiva, avulsões mínimas, osteófitos e corpos livres; primeiro exame no cotovelo rígido e para planejar liberação/artroplastia (ELBOW18 caps. 5 e 8).",
          "US dinâmico: tendões extensores e flexores comuns (espessamento, áreas hipoecoicas, calcificação), tendão distal do bíceps (lesão parcial × completa com retração), instabilidade/luxação do nervo ulnar na flexão e frouxidão do LCU sob estresse em valgo (ELBOW18 caps. 5 e 6).",
          "US é operador-dependente, barato e permite comparar com o lado oposto; é o exame de segunda linha após o RX nas tendinopatias (ELBOW18 cap. 5).",
        ],
        figs: ["ELBOW18 Fig. 6.36"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Hook test × RM na ruptura distal do bíceps",
        texto: "O exame clínico bem feito (hook test em supinação ativa) tem acurácia igual ou superior à RM para ruptura completa; a RM fica para dúvida, lesão parcial ou planejamento.",
        fontes: ["ELBOW18"],
      },
    ],
    manejo: [
      "Localize a queixa (medial, lateral, anterior, posterior) e pergunte por mecanismo, estalos, falseio e parestesias.",
      "Examine sempre coluna cervical, ombro e punho.",
      "Meça ângulo de carregamento e ADM com o paciente padronizado (ombro a 90°); registre batente e crepitação.",
      "Medial: palpação do LCU, moving valgus, milking, Tinel/flexão do cotovelo e estabilidade do nervo.",
      "Lateral: Cozen/chair; se dor difusa, pesquisar túnel radial; suspeita de IRPL → chair/push-up e pivot shift lateral.",
      "Anterior: hook test em supinação ativa e intervalo da prega bicipital.",
      "RX AP + perfil verdadeiro (+ oblíquas/cabeça do rádio conforme a suspeita).",
      "Peça TC para rigidez, osso e coronoide; artro-RM para LCU parcial/microinstabilidade; RM para OCD e tendões; US dinâmico para nervo ulnar e tendões.",
    ],
    orientacoes: {
      conservador: [
        "Exames de imagem não substituem o exame físico; RM normal não exclui lesão parcial do LCU.",
        "Repetir o exame após desinflamar quando dor impedir a manobra (ex.: pivot shift só com apreensão).",
      ],
      pode: [
        "Exame sob anestesia com radioscopia quando a instabilidade não for clara no consultório.",
        "US em consultório para tendões e nervo ulnar.",
      ],
      naoPode: [
        "Medir ângulo de carregamento em cotovelo com contratura em flexão ou em radiografia.",
        "Fazer hook test com o antebraço neutro ou pronado (falso-positivo).",
        "Testar valgo em extensão total (falso-negativo pelo encaixe do olécrano).",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 4 (Clinical Examination and Scores)" },
      { f: "ELBOW18", ref: "cap. 5 (Radiological Imaging)" },
      { f: "ELBOW18", ref: "cap. 6 (Ultrasonographic Evaluation)" },
      { f: "ELBOW18", ref: "cap. 7 (Magnetic Resonance)" },
      { f: "ELBOW18", ref: "cap. 8 (CT and 3D CT)" },
    ],
  },

  // ───────────────────────── EPICONDILITES ─────────────────────────
  {
    id: "oc-epicondilites",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — tendões",
    titulo: "Epicondilite lateral e medial",
    resumo:
      "Entesopatias degenerativas (tendinose angiofibroblástica) da origem do extensor radial curto do carpo (ERCC) e da massa flexopronadora, não inflamatórias e autolimitadas na maioria. O tratamento é conservador — modificação de atividade, órtese e fisioterapia —; corticoide alivia só a curto prazo e PRP tem evidência favorável, porém heterogênea. Cirurgia após 6–12 meses de falha, depois de excluir síndrome do túnel radial, IRPL e patologia intra-articular.",
    tags: ["epicondilite lateral", "epicondilite medial", "epicondilalgia", "cotovelo do tenista", "ERCC", "PRP", "corticoide", "ondas de choque", "túnel radial", "Nirschl"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Lateral ~6× mais frequente que a medial; início típico na meia-idade (AAOSCOT16 cap. 11). Prevalência anual de 1–2% na população; pico no início da 5ª década, sexo igual, mais comum em não atletas (ELBOW18 cap. 26).",
          "40–50% dos tenistas recreativos terão epicondilite lateral (backhand com uma mão). Obesidade e tabagismo são fatores de risco independentes (ELBOW18 cap. 26).",
          "Apesar do sufixo '-ite', não é inflamatória; a história natural é de resolução ao longo de meses (AAOSCOT16 cap. 11).",
          "Medial: massa flexopronadora (pronador redondo e flexor radial do carpo); neuropatia ulnar associada em até 50% (ELBOW18 cap. 26).",
        ],
      },
      {
        t: "Fisiopatologia",
        itens: [
          "Microrruptura na origem do ERCC (às vezes extensor comum dos dedos) com reparo imaturo: hiperplasia angiofibroblástica, colágeno desorganizado, depois fibrose/calcificação — tendinose (ELBOW18 cap. 26).",
          "O ERCC atrita contra a borda lateral do capítulo na extensão; a face profunda é pouco vascularizada. Ponto fraco a 5–10 mm da origem, onde se une à cápsula (ELBOW18 cap. 26).",
          "Instabilidade lateral (primária degenerativa ou secundária a corticoide/cirurgia) pode coexistir e piorar o resultado cirúrgico (ELBOW18 cap. 26).",
        ],
      },
      {
        t: "Diagnóstico e diferencial",
        itens: [
          "Dor à palpação logo anterior e distal ao epicôndilo lateral; dor à extensão resistida do punho e do dedo médio e à supinação com cotovelo estendido; Cozen, Mills, Maudsley e chair test (ELBOW18 caps. 4 e 26).",
          "Força de preensão reduzida ≥8% no lado afetado distinguiu o lado doente em 83% (ELBOW18 cap. 26).",
          "Síndrome do túnel radial (compressão do NIP): dor 4–6 cm distal ao epicôndilo e à supinação resistida com cotovelo a 90°; dor vaga em antebraço/punho. Coexiste com epicondilite em ~5% (ELBOW18 cap. 26). Muitos casos 'refratários' são, na verdade, túnel radial — a cirurgia no epicôndilo não resolve (AAOSCOT16 cap. 11).",
          "Outros diferenciais: plica radiocapitelar (estalido), condromalácia/artrose radiocapitelar, IRPL, radiculopatia cervical (ELBOW18 cap. 26).",
          "Medial: dor à flexão resistida do punho e pronação; testar valgo a 30° (LCU) e o nervo ulnar (Tinel, flexão, subluxação). Classificação: tipo I sem neuropatia; IIA sintomas ulnares sem déficit; IIB com déficit clínico/ENMG (ELBOW18 cap. 26).",
        ],
        figs: ["ELBOW18 Fig. 26.1", "ELBOW18 Fig. 26.2"],
      },
      {
        t: "Imagem",
        itens: [
          "RX geralmente normal; serve para excluir artrose e mostrar calcificação (ELBOW18 cap. 26).",
          "US: barato e específico, menos sensível — espessamento, áreas hipoecoicas, irregularidade cortical, calcificação (ELBOW18 cap. 26).",
          "RM: sinal intratendíneo aumentado em 92% dos pacientes e 16% dos controles; reservar para falha do conservador, suspeita de lesão ligamentar/cartilagem ou revisão (ELBOW18 cap. 26).",
        ],
      },
      {
        t: "Tratamento conservador — evidência",
        itens: [
          "Base: modificação de atividade (backhand com duas mãos, pegas), gelo, órtese, fisioterapia. Resolução com conservador em ~90% (ELBOW18 cap. 26).",
          "Ensaio com 185 pacientes: sucesso em 1 ano de 91% com fisioterapia e 69% com corticoide; observação também evoluiu bem — estudos nível I mostram resultados semelhantes entre observação, fisioterapia e corticoide a longo prazo (AAOSCOT16 cap. 11).",
          "Órteses: braçadeira de contraforça ou órtese de punho em extensão (cock-up); um ensaio mostrou melhor alívio subjetivo com a órtese de punho em 6 semanas (ELBOW18 cap. 26).",
          "AINE oral sem suporte; AINE tópico com alívio de curto prazo (ELBOW18 cap. 26).",
          "Fisioterapia: alongamento + fortalecimento; excêntrico é seguro, mas sem superioridade clara sobre alongamento isolado (ELBOW18 cap. 26).",
          "Corticoide: melhor alívio em ~4–6 semanas, sem vantagem em 1 ano; uso repetido causa atrofia de pele/subcutâneo e pode desestabilizar ligamentos laterais (IRPL) (AAOSCOT16 cap. 11; ELBOW18 cap. 26).",
          "PRP × corticoide (100 pacientes): PRP melhor em dor e taxa de sucesso em 1 e 2 anos (ELBOW18 cap. 26). Sangue total e PRP são ambos positivos, sem superioridade demonstrada de um sobre o outro (AAOSCOT16 cap. 11).",
          "Toxina botulínica: efeito moderado na dor, sem ganho de preensão; custo e fraqueza de preensão limitam o uso. Proloterapia (dextrose) com melhora em 16 semanas em estudo pequeno (AAOSCOT16 cap. 11).",
          "Novas técnicas guiadas por US (radiofrequência, microrressecção percutânea): séries retrospectivas pequenas, evidência limitada (AAOSCOT16 cap. 11).",
        ],
      },
      {
        t: "Ondas de choque (ESWT)",
        itens: [
          "AAOS: ondas de choque e ultrassom terapêutico equivalentes a placebo em ensaios randomizados (AAOSCOT16 cap. 11).",
          "ELBOW18: resultados conflitantes atribuídos à heterogeneidade de protocolos; sucesso relatado de 60–91% na lateral e só 27% na medial; indicada como opção antes da cirurgia em casos crônicos (>6 meses) refratários. Contraindicações absolutas poucas: tumor local, gestação na área tratada, hemofilia (ELBOW18 cap. 26).",
        ],
      },
      {
        t: "Indicação cirúrgica e técnicas",
        itens: [
          "Cirurgia após falha de 6–12 meses de conservador; 4–11% chegam à cirurgia (ELBOW18 cap. 26). Com ≥6 meses de falha, resposta de ~90% em pacientes selecionados (AAOSCOT16 cap. 11).",
          "Opções: liberação percutânea da origem extensora; desbridamento aberto (Nirschl) com ou sem reinserção do ERCC por âncora; liberação/desbridamento artroscópico (AAOSCOT16 cap. 11; ELBOW18 cap. 26).",
          "Aberto (lateral): incisão oblíqua de 4–5 cm centrada no epicôndilo; intervalo ERCL–extensor ulnar do carpo; abrir o ERCC longitudinalmente; ressecar tecido acinzentado e friável; escarificar o epicôndilo; não é necessário abrir a articulação (AAOSCOT16 cap. 11).",
          "Artroscópico: portal anteromedial para visualização, ressecção da cápsula e do ERCC até ver o ERCL e o extensor comum; não descer abaixo do 'equador' (linha média) da cabeça do rádio (risco ao LCUL e IRPL). Permite tratar patologia intra-articular (5–69% conforme série) (ELBOW18 cap. 26).",
          "Preferência dos autores italianos: artroscópica para jovens/atletas (recuperação rápida), aberta para trabalhadores braçais (ELBOW18 cap. 26).",
          "Medial: abrir a origem flexopronadora na metade anterior (entre pronador redondo e FRC), ressecar o nicho fibrótico, preservar o LCU; incisão curva posterior ao epicôndilo para expor/descomprimir ou transpor o nervo ulnar quando houver neuropatia (AAOSCOT16 cap. 11; ELBOW18 cap. 26).",
        ],
        figs: ["AAOSCOT16 Figura 4 (cap. 11)", "AAOSCOT16 Figura 5 (cap. 11)"],
      },
      {
        t: "Resultados e complicações",
        itens: [
          "Resultados bons/excelentes ~80% independentemente da técnica; falha 3–20% (ELBOW18 cap. 26).",
          "Aberto: 94,6% bons/excelentes em 158 pacientes a 9,8 anos; outra série com 84% bons/excelentes e 92% de ADM normal. Artroscópico: 87% de satisfação a 10 anos; comparações diretas aberto × artroscópico mostram resultados semelhantes (ELBOW18 cap. 26).",
          "Lesão do LCUL (não dissecar distal/inferior demais) → IRPL iatrogênica; neuroma do nervo cutâneo posterior do antebraço (autora secciona e resseca os ramos) (AAOSCOT16 cap. 11).",
          "Pele atrófica por corticoide: hiperestesia e cicatriz ruim; transposição do ancôneo como cobertura melhora resultado em comparação com desbridamento isolado (AAOSCOT16 cap. 11).",
          "Medial: lesão de ramos do nervo cutâneo medial do antebraço (AAOSCOT16 cap. 11).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ondas de choque",
        texto: "AAOSCOT16 considera ondas de choque equivalentes a placebo com base em ensaios randomizados; ELBOW18 defende a terapia como opção pré-cirúrgica em casos crônicos, atribuindo os resultados negativos a falhas metodológicas e à heterogeneidade de protocolos.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "PRP",
        texto: "ELBOW18 cita ensaio com PRP superior ao corticoide em 1 e 2 anos e o inclui no algoritmo antes das ondas de choque; AAOSCOT16 é mais cauteloso — produtos de sangue têm resultados positivos, sem superioridade do PRP sobre sangue total. Revisões posteriores seguem mostrando grande heterogeneidade de preparo e de desfechos.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "concorda",
        tema: "Corticoide",
        texto: "Ambos: alívio de curto prazo sem benefício em 1 ano; infiltrações repetidas atrofiam a pele e podem lesar o complexo ligamentar lateral.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
    ],
    manejo: [
      "Confirme a dor no ERCC (anterior e distal ao epicôndilo) e pesquise túnel radial (dor 4–6 cm distal), plica e IRPL.",
      "Na medial, examine o nervo ulnar e a estabilidade em valgo.",
      "RX simples; US se dúvida; RM só se refratário ou suspeita de lesão associada.",
      "Explique a história natural favorável; ajuste atividade e técnica esportiva.",
      "Órtese (contraforça ou punho em extensão) + fisioterapia com alongamento e fortalecimento progressivo/excêntrico.",
      "Corticoide no máximo para alívio pontual; evite repetir (atrofia, instabilidade).",
      "Refratário >3–6 meses: considere PRP/sangue autólogo (ou ondas de choque, evidência conflitante).",
      "Falha após 6–12 meses: cirurgia (aberta, artroscópica ou percutânea), tratando nervo ulnar na medial.",
    ],
    orientacoes: {
      conservador: [
        "Evitar pegar peso com o antebraço pronado e cotovelo estendido; carregar com a palma para cima.",
        "Braçadeira de contraforça ou órtese de punho durante atividades provocadoras.",
        "Alongamento dos epicondilianos 3–4 vezes ao dia; fortalecimento quando a dor ceder (ELBOW18 cap. 26).",
        "Avaliar e tratar ombro/escápula (discinesia frequentemente associada) (ELBOW18 cap. 26).",
      ],
      posop: [
        "AAOS: tala axilopalmar incluindo punho, cotovelo a 90°, por ~10 dias; depois mobilidade ativa e alongamento; fortalecimento a partir de 2 meses (AAOSCOT16 cap. 11).",
        "ELBOW18 (lateral): mobilização passiva desde o 3º dia; hidroterapia a partir do 35º; excêntricos a partir do 50º; elástico progressivo a partir do 60º; retorno à competição em ~90 dias com déficit de força ≤10% (ELBOW18 cap. 26).",
        "ELBOW18 (medial): órtese 0–15 dias; mobilização passiva 15–35 dias; piscina a partir do 35º; força com elástico a partir do 60º; gesto esportivo a partir do 90º (ELBOW18 cap. 26).",
      ],
      fisioterapia: [
        "Fortalecimento excêntrico dos extensores do punho; retorno do movimento sem carga.",
        "Exercícios escapulares e de manguito com elástico sem preensão forte (evitar dor no epicôndilo).",
        "Massagem transversa profunda e alongamento na epicondilite medial (ELBOW18 cap. 26).",
      ],
      pode: [
        "Manter atividades indolores; trocar para backhand com duas mãos.",
        "Gelo após esforço.",
      ],
      naoPode: [
        "Múltiplas infiltrações de corticoide.",
        "Retornar ao esporte com força claramente inferior ao lado oposto.",
        "Operar sem excluir síndrome do túnel radial.",
      ],
    },
    fontes: [
      { f: "AAOSCOT16", ref: "cap. 11 (Lateral and Medial Epicondylitis)" },
      { f: "ELBOW18", ref: "cap. 26 (Management of Epicondylitis and Epitrochleitis)" },
      { f: "ELBOW18", ref: "cap. 4 (Clinical Examination)" },
    ],
  },

  // ───────────────────────── TENDÕES DISTAIS ─────────────────────────
  {
    id: "oc-tendoes-distais",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — tendões",
    titulo: "Ruptura do tendão distal do bíceps e do tríceps",
    resumo:
      "A ruptura distal do bíceps ocorre por contração excêntrica em homens de meia-idade; sem reparo, perde-se em média ~40% da força de supinação e há fadiga. O reparo precoce (até 2–4 semanas) à pegada anatômica — por incisão única anterior ou por via posterior com divisão muscular — restaura a força; complicações neurológicas são mais comuns pela via anterior e a ossificação heterotópica/sinostose, pela preparação do rádio. A ruptura do tríceps é rara, frequentemente não diagnosticada, e é reparada quando completa ou >50%.",
    tags: ["bíceps distal", "hook test", "botão cortical", "âncora", "incisão única", "duas incisões", "sinostose radioulnar", "nervo cutâneo lateral do antebraço", "NIP", "tríceps", "aloenxerto de Aquiles", "flake sign"],
    secoes: [
      {
        t: "Bíceps distal — anatomia aplicada",
        itens: [
          "Tendão de ~4 cm com duas cabeças distintas que giram ~90° em rotação externa até a tuberosidade: a cabeça curta (ulnar no nível musculotendíneo) insere-se distal e é melhor flexora; a cabeça longa insere-se mais posterior/proximal e gera mais torque de supinação terminal (AAOSCOT16 cap. 9).",
          "Inserção na face posterior (ulnar) da tuberosidade; o centro da pegada fica 6–7 mm anterior ao ápice. A protuberância anterior à pegada funciona como 'came' de supinação (AAOSCOT16 cap. 9).",
          "Lacerto fibroso nasce sobretudo da cabeça longa e envolve a massa flexopronadora; íntegro, limita a retração e pode mascarar a ruptura (AAOSCOT16 caps. 9 e 10).",
          "Zona hipovascular de ~2 cm próxima à inserção; espaço radioulnar para o tendão cai cerca de 48% em pronação máxima — hipótese de impacto mecânico (AAOSCOT16 cap. 10; ELBOW18 cap. 27).",
        ],
        figs: ["AAOSCOT16 Figura 1 (cap. 9)", "AAOSCOT16 Figura 2 (cap. 9)"],
      },
      {
        t: "Bíceps distal — epidemiologia e diagnóstico",
        itens: [
          "Homens, lado dominante, 20–50 anos (AAOSCOT16) ou 30–70 anos (ELBOW18); incidência ~1,24/100.000/ano; tabagismo aumenta o risco 7,5×; anabolizantes e infiltração de corticoide predispõem (AAOSCOT16 cap. 9; ELBOW18 cap. 27).",
          "Mecanismo: carga excêntrica inesperada com cotovelo levemente fletido; estalo doloroso, equimose, Popeye reverso (mais evidente quando o lacerto também rompe) (AAOSCOT16 cap. 9).",
          "Hook test (90° de flexão, supinação isométrica máxima, enganchar pela borda lateral) — 100% sensível e específico; testar antes o lado são. RM no mesmo estudo: 92% de sensibilidade e 85% de especificidade (AAOSCOT16 cap. 9; ELBOW18 cap. 27).",
          "Lesão na junção musculotendínea: dor e equimose, mas o tendão é enganchável (hook negativo) (AAOSCOT16 cap. 9).",
          "RX exclui avulsão óssea da tuberosidade; US (operador-dependente) ou RM em FABS se dúvida, lesão parcial ou crônica (avaliar retração) (ELBOW18 cap. 27).",
          "Diferencial: bursite bicipitorradial, tendinopatia do bíceps, neuropatia do nervo cutâneo lateral do antebraço (ELBOW18 cap. 27).",
        ],
        figs: ["ELBOW18 Fig. 4.17"],
      },
      {
        t: "Bíceps distal — conservador × cirúrgico",
        itens: [
          "Sem reparo: perda média de ~40% (26–60%) da supinação e ~20% da flexão; fadiga por menor torque inicial (não por menor endurance) e recrutamento do tronco nas supinações (AAOSCOT16 cap. 9).",
          "Reparo restaura em média 98% da supinação em pronação, 90% em neutro e 74% em supinação, e ~95% da flexão (AAOSCOT16 cap. 9).",
          "Conservador aceitável em baixa demanda, alto risco anestésico, restrição grave de ADM, infecção ou partes moles ruins; muitos se adaptam (série com 16 pacientes: todos voltaram ao trabalho) (AAOSCOT16 cap. 9; ELBOW18 cap. 27).",
          "Decisão compartilhada: explicar ganho de força/endurance × risco de complicação (AAOSCOT16 cap. 9).",
          "Momento: agudo (até 2–4 semanas) é mais fácil e com menos complicações, pois o túnel bicipital está preservado; o atraso de 2–4 semanas dobra a taxa de complicação (AAOSCOT16 cap. 9).",
        ],
      },
      {
        t: "Bíceps distal — técnicas de reparo",
        itens: [
          "Incisão única anterior (Henry, antebraço em hipersupinação): intervalo pronador redondo–braquiorradial; proteger o nervo cutâneo lateral do antebraço (entre braquial e bíceps) e o ramo sensitivo do radial; ligar a 'leash of Henry' (artéria recorrente radial) para expor a tuberosidade (AAOSCOT16 cap. 9).",
          "Armadilha da via anterior: com brocas retas, a reinserção tende a ficar anterior à pegada (≈13 mm do ápice), perdendo o efeito de came — menor força em neutro e supinação (10–33%). Em cadáver, a inserção anterior chegou a transformar o bíceps em pronador a 60° de supinação (AAOSCOT16 cap. 9).",
          "Solução anterior: furar de frente para trás saindo posterior ao ápice e trazer o tendão em volta do ápice com passadores (AAOSCOT16 cap. 9).",
          "Via posterior com divisão muscular (duas incisões modificada): incisão de 3–4 cm, divisão do extensor ulnar do carpo com antebraço pronado (afasta o NIP ~2 cm do campo), supinador aberto só sobre a tuberosidade; não expor a ulna nem passar pelo ancôneo (sinostose) (AAOSCOT16 cap. 9).",
          "Fixação: botão cortical intramedular (dois botões, um para cada cabeça, broca a ~30° do eixo, confirmação radioscópica), canaleta (trough) posterior ao ápice, túnel ósseo, âncoras ou parafuso de interferência (AAOSCOT16 cap. 9; ELBOW18 cap. 27).",
          "Biomecânica: botão cortical teve a maior carga de falha em ensaio cíclico (≈440 N) contra âncoras (≈381 N), túnel ósseo (≈310 N) e parafuso de interferência (≈232 N); o parafuso teve menor deslocamento cíclico. Flexão simples a 90° impõe ~90 N ao tendão (ELBOW18 cap. 27).",
          "Restituir a rotação externa de 90°: cabeça curta distal, longa proximal/posterior; fios de cores diferentes ajudam (AAOSCOT16 cap. 9).",
          "Bloqueio regional com sedação para evitar contração violenta ao despertar (AAOSCOT16 cap. 9).",
          "Retirar todo o debris ósseo com irrigação/aspiração (ossificação heterotópica) (AAOSCOT16 cap. 9; ELBOW18 cap. 27).",
        ],
        figs: ["AAOSCOT16 Figura 4 (cap. 9)", "AAOSCOT16 Figura 10 (cap. 9)", "ELBOW18 Fig. 27.2"],
      },
      {
        t: "Bíceps distal — lesão crônica e reconstrução",
        itens: [
          "Crônica (>4 semanas): músculo rígido, tendão curto, túnel bicipital obliterado (AAOSCOT16 cap. 9).",
          "Reparo primário em flexão alta (>60°, até ~100°) geralmente possível, mesmo com apenas ~1 cm de tendão remanescente que aceite quatro pontos de Krackow, sem aumentar contratura ou rerruptura (AAOSCOT16 cap. 9).",
          "Se a junção musculotendínea não alcança ou o tendão é ruim: enxerto — palmar longo, flexor radial do carpo, fáscia lata, semitendíneo ou aloenxerto de Aquiles (preferido pelos autores, sem morbidade doadora) (AAOSCOT16 cap. 9).",
          "Técnica com Aquiles: três línguas do enxerto 'sanduichando' o músculo; tensionar para o braço repousar em ~80° de flexão, o que corrige o Popeye reverso (AAOSCOT16 cap. 9).",
          "Lacerto íntegro: o coto está mais distal, ligado à tuberosidade por pseudotendão — incisão maior contornando a prega lateralmente (AAOSCOT16 cap. 9).",
        ],
        figs: ["AAOSCOT16 Figura 12 (cap. 9)"],
      },
      {
        t: "Tendinopatia e lesão parcial do bíceps distal",
        itens: [
          "Dor anterior profunda, insidiosa; mais em mulheres mais velhas com diabetes, doença renal ou hipotireoidismo; pode haver bursite bicipitorradial com coleção e tuberosidade hipertrófica com impacto na rotação (AAOSCOT16 cap. 10).",
          "Hook test negativo, porém o tendão cede e dói; testar flexão/supinação com ombro fletido a 90° e cotovelo em flexão máxima acentua dor e fraqueza (AAOSCOT16 cap. 10).",
          "RM em FABS é a melhor; sensibilidade para lesão parcial bem menor que para completa (59% × 100%). US com 'janela do pronador' ajuda (AAOSCOT16 cap. 10).",
          "Tendinopatia: conservador (fisioterapia, modificação de atividade; AINE/corticoide só como alívio temporário). Lesão parcial >50% ou falha após ~6 meses: desinserção, desbridamento e reinserção anatômica (opinião dos autores), com ou sem endoscopia (AAOSCOT16 cap. 10).",
          "ELBOW18: lesão parcial costuma ficar assintomática em ~6 semanas; imobilizar 1 semana, órtese dinâmica 6–8 semanas; avisar risco de progressão para ruptura completa (ELBOW18 cap. 27).",
        ],
      },
      {
        t: "Bíceps distal — complicações",
        itens: [
          "Taxa global de complicações 16–40%; ~6% exigem revisão. Revisão sistemática (498 cotovelos): 24% de complicações — neuropraxia do nervo cutâneo lateral do antebraço 9,6%, ossificação heterotópica 4,4%, rigidez 3,2%, rerruptura 1,6%, sinostose 0,8%, infecção 0,6% (AAOSCOT16 cap. 9; ELBOW18 cap. 27).",
          "NIP: ~3%, sobretudo na via anterior (hipersupinação aproxima o nervo); evitar afastador de alavanca (Hohmann) no colo do rádio e dirigir o fio-guia do botão em sentido proximal/ulnar (AAOSCOT16 cap. 9).",
          "Nervo cutâneo lateral do antebraço: em estudo prospectivo, 40% de paresia na via anterior, bem menos na via posterior; limitar força/tempo de afastamento do braquiorradial (AAOSCOT16 cap. 9).",
          "Ossificação heterotópica: frequência semelhante nas duas vias; autores usam indometacina de liberação lenta 75 mg/dia como profilaxia (AAOSCOT16 cap. 9). Sinostose: associada à via posterior/preparo do rádio; ausente nas séries de incisão única na revisão citada (ELBOW18 cap. 27).",
          "Rerruptura ~2%, quase sempre nas 3 primeiras semanas; âncoras falham mais que outros métodos, em geral por trauma/não adesão (AAOSCOT16 cap. 9).",
          "Inserção anterior não é 'complicação' formal, mas compromete a supinação final (AAOSCOT16 cap. 9).",
        ],
      },
      {
        t: "Tríceps distal",
        itens: [
          "Rara (prevalência ~0,8% das lesões tendíneas em série clássica), porém RM mostra lesões em 3,8%; quase 50% das agudas não são diagnosticadas de início (ELBOW18 cap. 28).",
          "Mecanismos: queda com o braço estendido (carga excêntrica), trauma posterior direto, musculação. Predisponentes: anabolizantes, corticoide (inclusive infiltração por bursite olecraniana), osteodistrofia renal, hiperparatireoidismo, doenças do colágeno, diabetes tipo 1 (ELBOW18 cap. 28).",
          "Extensão ativa fraca pode persistir pela expansão lateral e pelo ancôneo íntegros — não exclui ruptura completa; teste de compressão do tríceps (ELBOW18 caps. 4 e 28; AAOSCOT16 cap. 8).",
          "RX em perfil: 'flake sign' (fragmento avulsionado do olécrano) é quase patognomônico; calcificação na inserção sugere degeneração (ELBOW18 cap. 28).",
          "RM/US: completa × parcial, superficial × profunda, retração (ELBOW18 cap. 28). Classificação de Giannicola por local, profundidade e extensão (ELBOW18 cap. 28).",
          "Indicação: completa ou >50% em pacientes ativos → reparo; parcial <50% e lesões do ventre → conservador (tala/órtese a ~30° de flexão por até 4 semanas, ganhando flexão aos poucos); debilitados podem ser tratados sem cirurgia mesmo se completa (AAOSCOT16 cap. 8).",
          "Pegada: largura média 19 mm e espessura 8 mm; inserção profunda da cabeça medial a ~16 mm da superfície articular posterior (AAOSCOT16 cap. 8).",
          "Técnicas: pontos de Krackow/Bunnell com túneis transósseos cruzados, âncoras (fileira simples/dupla) ou híbrida; suturar a lateral ao ancôneo; tensionar a 40–60° de flexão; não violar a superfície articular; identificar e proteger o nervo ulnar (AAOSCOT16 cap. 8).",
          "Crônica: rotação do ancôneo (intervalo de Kocher) se defeito pequeno; aloenxerto de Aquiles (com bloco de calcâneo se falta osso) ou semitendíneo; aloenxerto contraindicado com infecção (AAOSCOT16 cap. 8).",
          "Resultados: alta taxa de sucesso e baixa rerruptura (0–14% em atletas profissionais) (AAOSCOT16 cap. 8; ELBOW18 cap. 28).",
        ],
        figs: ["ELBOW18 Fig. 28.3", "ELBOW18 Fig. 28.5", "AAOSCOT16 Figura 10 (cap. 8)", "AAOSCOT16 Figura 11 (cap. 8)"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Via anterior × via posterior (duas incisões)",
        texto: "AAOSCOT16 (Schmidt) defende a via posterior com divisão muscular por permitir reinserção anatômica na pegada e melhor supinação em posição supinada, aceitando a lesão parcial do supinador; ELBOW18 prefere incisão única anterior com botão cortical e cita revisão sistemática sem diferença clínica entre uma e duas incisões, sem sinostose nas técnicas de incisão única.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "concorda",
        tema: "Momento do reparo",
        texto: "Ambos recomendam reparo precoce: após 3–4 semanas o túnel bicipital fica obliterado, a dissecção é mais difícil e as complicações aumentam; ainda assim, crônicos podem ser reparados em flexão alta ou reconstruídos com enxerto.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
    ],
    manejo: [
      "Suspeita de ruptura distal do bíceps: hook test em supinação ativa (comparar com o lado são) + intervalo da prega bicipital.",
      "RX para excluir avulsão óssea; US ou RM em FABS se hook duvidoso/doloroso (lesão parcial).",
      "Discuta ganho esperado (supinação, fadiga) e riscos; paciente ativo → cirurgia em até 2–3 semanas.",
      "Baixa demanda ou alto risco: conservador com tala curta e reabilitação; avisar da perda de supinação.",
      "Crônica: planejar reparo em flexão alta ou enxerto (Aquiles) e incisão estendida.",
      "Tríceps: palpar defeito, testar extensão contra gravidade, perfil procurando 'flake sign'; RM se dúvida.",
      "Tríceps completo ou >50% em ativo → reparo; <50% → órtese a 30° e reabilitação.",
      "Pós-operatório: proteger 2 semanas, ADM progressiva, sem carga até 6 semanas; profilaxia de ossificação heterotópica conforme a técnica.",
    ],
    orientacoes: {
      conservador: [
        "Bíceps: tala/órtese a 90° com antebraço neutro ou supinado por 1–3 semanas, analgesia, ADM ativa progressiva; isometria a partir da 4ª semana se assintomático (ELBOW18 cap. 27).",
        "Bíceps: focar no fortalecimento dos flexores e supinadores remanescentes (a fadiga não melhora com o tempo) (ELBOW18 cap. 27).",
        "Tríceps parcial: órtese a ~30° de flexão por até 4 semanas, aumentando a flexão progressivamente (AAOSCOT16 cap. 8).",
      ],
      posop: [
        "Bíceps (reparo anatômico, sem flexão alta): tala posterior em supinação por 2 semanas; 2–6 semanas ADM ativa e passiva até completa, sem levantar >2 kg e sem supinação forçada; após 6 semanas, fortalecimento gradual (AAOSCOT16 cap. 9).",
        "Bíceps (flexão alta ou aloenxerto): gesso 2 semanas + órtese termoplástica a 90° por mais 2–4 semanas (retirada 3×/dia por 15 min para ADM suave); órtese opcional na 4ª e suspensa na 6ª semana; força após 10 semanas (AAOSCOT16 cap. 9).",
        "Bíceps (ELBOW18): órtese a 90° por ~2 semanas; depois liberar extensão ~15–20°/semana — ADM completa em ~6 semanas; supinação ativo-assistida na 3ª e ativa na 4ª semana; isometria 6–8 semanas; isotônicos 8–10 semanas; atividade livre aos 5 meses (ELBOW18 cap. 27).",
        "Bíceps: retorno a trabalho pesado a partir de ~3 meses, conforme evolução (AAOSCOT16 cap. 9).",
        "Tríceps: tala a ~30° por 10–14 dias com elevação estrita nas primeiras 72 h; depois órtese 30–60° ou articulada; extensão passiva por gravidade e flexão ativa; ADM completa em 6–8 semanas; resistência após 10–12 semanas; força plena em 6–12 meses (AAOSCOT16 cap. 8).",
      ],
      fisioterapia: [
        "Mobilizar dedos, punho, ombro e escápula desde a 1ª semana (ELBOW18 cap. 27).",
        "Progressão: isometria → isotônico concêntrico → excêntrico → pliometria; core e propriocepção no atleta (ELBOW18 cap. 27).",
        "Evitar alongamento agressivo em pronação e extensão do ombro combinada à extensão do cotovelo nas primeiras semanas (ELBOW18 cap. 27).",
      ],
      pode: [
        "Uso leve da mão para atividades diárias desde cedo.",
        "Flexão ativa e extensão passiva por gravidade no tríceps após retirar a tala.",
      ],
      naoPode: [
        "Levantar peso ou fazer supinação contra resistência nas primeiras 6 semanas (bíceps).",
        "Extensão ativa contra resistência antes de ~10–12 semanas (tríceps).",
        "Musculação/anabolizantes e retorno agressivo precoce (causa clássica de rerruptura).",
      ],
    },
    fontes: [
      { f: "AAOSCOT16", ref: "cap. 8 (Triceps Tendon Repair)" },
      { f: "AAOSCOT16", ref: "cap. 9 (Distal Biceps Tendon Repair and Reconstruction)" },
      { f: "AAOSCOT16", ref: "cap. 10 (Distal Biceps Tendinopathy)" },
      { f: "ELBOW18", ref: "cap. 27 (Distal Biceps Brachii Injury)" },
      { f: "ELBOW18", ref: "cap. 28 (Triceps Ruptures)" },
      { f: "ELBOW18", ref: "cap. 4 (Clinical Examination)" },
    ],
  },

  // ───────────────────────── INSTABILIDADE CRÔNICA / ARREMESSADOR ─────────────────────────
  {
    id: "oc-instab-cotovelo",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — instabilidade",
    titulo: "Instabilidade crônica do cotovelo e cotovelo do arremessador",
    resumo:
      "No arremessador, o torque em valgo repetido atenua o feixe anterior do LCU e produz o espectro da sobrecarga em valgo-extensão: impacto posteromedial com osteófitos do olécrano, compressão radiocapitelar e neurite ulnar. O tratamento inicial é conservador; reconstrução do LCU (Jobe modificada, docking) quando o atleta quer voltar ao nível prévio. A IRPL é a forma mais comum de instabilidade recorrente pós-traumática e decorre da insuficiência do LCUL, tratada com reconstrução com enxerto livre; a instabilidade rotatória posteromedial exige fixar a faceta anteromedial do coronoide e reparar o LCL.",
    tags: ["LCU", "ligamento colateral ulnar", "Tommy John", "Jobe", "docking", "sobrecarga em valgo-extensão", "impacto posteromedial", "IRPL", "LCUL", "pivot shift lateral", "instabilidade rotatória posteromedial", "arremessador", "GIRD"],
    secoes: [
      {
        t: "Estabilizadores do cotovelo",
        itens: [
          "Primários: articulação ulnoumeral (coronoide e olécrano), feixe anterior do LCU e LCUL. Secundários: cabeça do rádio, cápsula, origens flexopronadora e extensora comuns (ELBOW18 cap. 10).",
          "Osso estabiliza nos extremos (<20° e >120°); no arco funcional do arremesso (20–120°) a estabilidade depende das partes moles, sobretudo do LCU (ELBOW18 cap. 34).",
          "Feixe anterior do LCU: do anteroinferior do epicôndilo medial ao tubérculo sublime. Banda anterior restringe valgo até 90°; banda posterior acima de ~60° (ELBOW18 cap. 34; AAOSCOT16 cap. 12).",
          "A 90° de flexão o LCU responde por 55% da resistência ao valgo; falha em 22,7–33 Nm, enquanto o arremesso gera picos de até ~64 Nm (alguns estudos ~120 Nm) — a massa flexopronadora compensa dinamicamente (ELBOW18 cap. 34).",
        ],
        figs: ["ELBOW18 Fig. 10.1", "ELBOW18 Fig. 34.1"],
      },
      {
        t: "Arremessador — fisiopatologia (sobrecarga em valgo-extensão)",
        itens: [
          "No fim do armar/aceleração: tração medial (LCU, flexopronadores, nervo ulnar, apófise do epicôndilo no jovem), compressão lateral (radiocapitelar — OCD, condromalácia) e cisalhamento posterior (olécrano contra a fossa posteromedial) (ELBOW18 cap. 34; AAOSCOT16 cap. 5).",
          "Extensão a mais de 2.300°/s na aceleração; >500 N na radiocapitelar no momento da soltura (ELBOW18 cap. 34).",
          "Insuficiência do LCU aumenta o contato posteromedial → condrose e osteófitos reativos: impacto posteromedial e instabilidade em valgo são o mesmo continuum (AAOSCOT16 cap. 5).",
          "Ombro adaptado: mais rotação externa e GIRD — déficit médio de 28,5° em arremessadores com insuficiência do LCU; tratar o ombro protege o cotovelo (ELBOW18 cap. 34).",
          "Fatores de risco: volume de arremessos (o mais forte), mecânica ruim (mão sob a bola, rotação tardia do braço, RE excessiva, flexão excessiva do cotovelo), velocidade alta, aquecimento/descanso insuficientes, combinação arremessador-receptor, maturação precoce (ELBOW18 cap. 34).",
        ],
      },
      {
        t: "Arremessador — diagnóstico",
        itens: [
          "Estalo agudo medial ao arremessar (geralmente agudização de atenuação crônica) ou dor medial crônica no armar tardio/aceleração com perda de velocidade, controle e resistência (AAOSCOT16 cap. 12; ELBOW18 cap. 34).",
          "Dor posteromedial na extensão terminal (logo após a soltura), perda de extensão com batente firme, bloqueios por corpos livres = impacto posteromedial (AAOSCOT16 cap. 5).",
          "Exame: dor no trajeto do LCU; moving valgus (100% sensível, 75% específico; dor entre 70° e 120°, máximo ~90°); milking; estresse em valgo a 20–30° (66%/60%). Ângulo de carregamento pode chegar a ~15° no arremessador (ELBOW18 caps. 4 e 34; AAOSCOT16 cap. 12).",
          "Impacto posteromedial: teste de impacto em extensão e arm bar test (ombro a 90° de flexão em RI máxima, mão no ombro do examinador, forçar extensão) (AAOSCOT16 cap. 5).",
          "Sempre examinar nervo ulnar (neurite, subluxação) e ombro (GIRD) (ELBOW18 cap. 34).",
          "RX (AP, perfil, oblíquas, axial): osteófitos posteromediais, corpos livres, calcificação do LCU, fratura do tubérculo sublime/epicôndilo. RX sob estresse a 25°: abertura >3 mm em relação ao outro lado sugere frouxidão — mas arremessadores assintomáticos já têm mais frouxidão no lado dominante (ELBOW18 cap. 34; AAOSCOT16 cap. 12).",
          "Artro-RM é o exame de escolha: sensibilidade 86% para lesão parcial e 95% para completa, especificidade 100%. RM sem contraste: 100% para completa, só 57% para parcial. Artro-TC para parcial: 86%/91%. US dinâmico sob estresse é adjuvante (ELBOW18 cap. 34).",
          "Achados de imagem no olécrano são comuns em assintomáticos (13 de 16 arremessadores profissionais sem queixa tinham sinais de impacto posteromedial na RM) — tratar o paciente, não a imagem (AAOSCOT16 cap. 5).",
        ],
        figs: ["AAOSCOT16 Figura 2 (cap. 5)", "ELBOW18 Fig. 4.10"],
      },
      {
        t: "Arremessador — tratamento conservador",
        itens: [
          "Primeira linha para quase todos. Repouso ativo de 6–12 semanas, sem valgo/arremesso por no mínimo 6 semanas; gelo, AINE curto, fisioterapia de mobilidade, força e resistência do punho/cotovelo, flexopronadores, core e flexibilidade; correção da mecânica (ELBOW18 cap. 34; AAOSCOT16 cap. 12).",
          "Programa de arremesso progressivo, por critérios (gestos resistidos indolores e valgo negativo), após 3–6 meses (ELBOW18 cap. 34).",
          "Retorno ao mesmo nível em ~42% dos arremessadores tratados sem cirurgia (média 24,5 semanas); em não arremessadores a recuperação é muito melhor (ELBOW18 cap. 34).",
          "PRP na lesão parcial do LCU: retorno de 88% ao nível prévio em ~12 semanas em uma série; evidência ainda preliminar (ELBOW18 cap. 34).",
          "Não usar analgésico/AINE para manter o atleta jogando; evitar corticoide (dano ligamentar e condral) (ELBOW18 cap. 34).",
          "Jovem com insuficiência do LCU: aconselhar sobre a carreira — em um estudo, nenhum arremessador reconstruído no ensino médio ou na faculdade chegou às ligas principais (AAOSCOT16 cap. 12).",
        ],
      },
      {
        t: "Reconstrução do LCU — indicação e técnicas",
        itens: [
          "Indicação: lesão completa do feixe anterior em atleta que quer voltar ao nível prévio, ou lesão parcial que falhou ao conservador adequado. Contraindicações: lesão assintomática ou incompleta, incapacidade de cumprir a reabilitação, artrose difusa avançada (AAOSCOT16 cap. 12; ELBOW18 cap. 34).",
          "Reparo primário só em avulsão aguda proximal ou distal (bons resultados em jovens selecionados); no arremessador predomina ligamento atenuado/rotura intrassubstancial → reconstrução (AAOSCOT16 cap. 12; ELBOW18 cap. 34).",
          "Enxerto: palmar longo (ausente em até 25%; 15–17 cm necessários), palmar contralateral, grácil; aloenxerto de isquiotibiais com 88% em nível igual ou superior em 116 atletas (ELBOW18 cap. 34).",
          "Jobe original: desinserção flexopronadora e transposição submuscular do ulnar — 63% de retorno e 31% de complicações. Divisão muscular no FUC reduziu a neuropatia ulnar de 20% para 6% (ELBOW18 cap. 34).",
          "Docking: túnel ulnar convergente anterior e posterior ao tubérculo sublime (ponte de ~1 cm); túnel umeral cego de ~15 mm na metade anterior do epicôndilo com dois furos de saída; tensionar em supinação, varo leve e ~60° de flexão; sem transposição de rotina — 90–92% excelentes (ELBOW18 cap. 34; AAOSCOT16 cap. 12).",
          "Variações: docking com enxerto triplo (95% excelentes), DANE TJ (parafuso de interferência na ulna), botão cortical; nenhuma superioridade biomecânica clara; todas são inferiores ao LCU nativo (ELBOW18 cap. 34).",
          "Transpor o ulnar (de preferência subcutâneo) se neurite, subluxação ou déficit pré-operatórios, ou se a posição do nervo impedir a exposição (AAOSCOT16 cap. 12; ELBOW18 cap. 34).",
          "Artroscopia associada só se houver patologia intra-articular (osteófitos posteromediais, condral, corpos livres) (AAOSCOT16 cap. 12).",
        ],
        figs: ["AAOSCOT16 Figura 4 (cap. 12)", "ELBOW18 Fig. 34.10"],
      },
      {
        t: "Reconstrução do LCU — resultados e complicações",
        itens: [
          "Maior série (Jobe modificada): 83% excelentes (610 de 733). Revisões: retorno ao esporte 68–92%; arremesso em ~4 meses e jogo em ~12 meses; pior com cirurgias prévias (ELBOW18 cap. 34).",
          "Complicação mais comum: neuropraxia ulnar — menor com docking modificado; ancorar o nervo com dreno (não pinça), nós no pilar supracondiliano ou anteriores ao septo (AAOSCOT16 cap. 12).",
          "Fratura dos túneis (respeitar ponte óssea; resgate com botão ou poste), frouxidão por tensão inadequada ou fluência do enxerto (pré-tensionar o enxerto) (AAOSCOT16 cap. 12).",
          "Modos de falha: docking/botão por falha da sutura; Jobe por fratura do túnel ulnar; parafuso de interferência por ruptura do enxerto (ELBOW18 cap. 34).",
        ],
      },
      {
        t: "Impacto posteromedial — descompressão",
        itens: [
          "Indicada quando o impacto posteromedial sintomático limita apesar do conservador e há testes provocativos positivos (AAOSCOT16 cap. 5).",
          "Não indicar com exame negativo, mesmo com osteófitos na imagem. Ressecção >3 mm do olécrano posteromedial aumenta a deformação do LCU; desbridamento isolado pode desmascarar insuficiência do LCU (25% dos profissionais desbridados precisaram de reconstrução depois) (AAOSCOT16 cap. 5; ELBOW18 cap. 34).",
          "Com insuficiência relevante do LCU (abertura ≥3 mm entre coronoide e tróclea medial sob valgo a 70° na artroscopia), tratar as duas coisas: ressecção mínima + reconstrução (AAOSCOT16 cap. 5).",
          "Técnica: decúbito lateral, diagnóstico anterior e depois compartimento posterior; ressecar só o osteófito (osteótomo na junção osteófito-olécrano normal + shaver); o nervo ulnar fica superficial à cápsula na goteira posteromedial — afastador curvo, desligar a aspiração perto do nervo, evitar cautério (AAOSCOT16 cap. 5).",
          "Via aberta posteromedial: prefira após transposição prévia do ulnar ou com ossificação heterotópica extensa (AAOSCOT16 cap. 5).",
          "Resultados: 85–95% de satisfação e 68–100% de retorno ao esporte; complicações ~1,6% em uma série (AAOSCOT16 cap. 5).",
        ],
        figs: ["AAOSCOT16 Figura 1 (cap. 5)", "AAOSCOT16 Figura 4 (cap. 5)"],
      },
      {
        t: "IRPL (instabilidade rotatória posterolateral)",
        itens: [
          "Na luxação, a lesão começa lateral e progride medial (círculo de Horii/O'Driscoll): o LCL quase sempre se rompe; a IRPL é a forma mais comum de instabilidade recorrente pós-traumática, por falha de cicatrização do LCUL (AAOSCOT16 cap. 13; ELBOW18 cap. 10).",
          "Outras causas: lesão iatrogênica do LCUL em cirurgia de epicondilite ou ressecção da cabeça do rádio, infiltrações de corticoide, Ehlers-Danlos, cúbito varo (malconsolidação supracondiliana) e déficit do coronoide (AAOSCOT16 cap. 13; ELBOW18 caps. 7 e 10).",
          "Quadro: dor lateral vaga, estalos, bloqueios e sensação de falseio na extensão com supinação e carga (levantar da cadeira, apoiar as mãos); luxação franca é rara (AAOSCOT16 cap. 13).",
          "Testes: pivot shift lateral (acordado geralmente só apreensão; sob anestesia, ressalto palpável), gaveta posterolateral, push-up no chão/cadeira em supinação, table-top relocation (AAOSCOT16 cap. 13; ELBOW18 cap. 4).",
          "Imagem: 'drop sign' (aumento da distância ulnoumeral no perfil) e subluxação posterior da cabeça do rádio; RM avalia LCUL e extensores (papel controverso na frouxidão crônica sem ruptura); TC 3D para fraturas associadas (AAOSCOT16 cap. 13).",
          "Tratamento: órtese e fisioterapia ajudam pouco nos sintomáticos; reconstrução com enxerto livre é mais previsível que o reparo na insuficiência crônica. Em idosos/inativos, cirurgia opcional (baixa cicatrização do enxerto, osteopenia) (AAOSCOT16 cap. 13).",
          "Contraindicações à reconstrução isolada: cúbito varo, déficit da cabeça do rádio ou do coronoide (corrigir o osso: osteotomia valgizante, enxerto do coronoide); fise aberta (túneis cruzam a fise) (AAOSCOT16 cap. 13; ELBOW18 cap. 10).",
          "Técnica (docking com grácil autólogo): intervalo de Kocher (faixa de gordura entre ancôneo e ulnar do carpo), elevar o ancôneo de distal para proximal; túneis ulnares convergentes na crista do supinador/nível do colo do rádio e 1–2 cm proximal (ponte ≥1 cm); túnel umeral de 15 mm no ponto isométrico (centro de rotação do capítulo) — ligeiramente anterior e proximal para o enxerto ficar tenso em extensão; amarrar com cotovelo a 90°, pronação total e leve valgo; tecido nativo interposto entre enxerto e cabeça do rádio (AAOSCOT16 cap. 13).",
          "Resultado: pequeno déficit de extensão é comum e aceitável (posição de maior instabilidade). Complicações: fratura de túnel ulnar, frouxidão tardia, morbidade doadora, perda de ADM (AAOSCOT16 cap. 13).",
        ],
        figs: ["AAOSCOT16 Figura 1 (cap. 13)", "AAOSCOT16 Figura 5 (cap. 13)", "ELBOW18 Fig. 4.15"],
      },
      {
        t: "Instabilidade rotatória posteromedial (IRPM)",
        itens: [
          "Mecanismo de varo + rotação posteromedial: fratura da faceta anteromedial do coronoide (O'Driscoll tipo 2) + lesão do LCL; costuma gerar incongruência ulnoumeral (subluxação) em vez de luxação franca (ELBOW18 caps. 10 e 12).",
          "TC 2D/3D é obrigatória para identificar o subtipo da faceta anteromedial (ELBOW18 caps. 8 e 12).",
          "Subtipo 1 (pequeno, da borda): reparar o LCL é mais importante que fixar o fragmento. Subtipos 2–3: redução anatômica e fixação da faceta anteromedial (placa de suporte medial) + reparo do LCL, pois o fragmento é o contraforte contra o varo (ELBOW18 cap. 12).",
          "Instabilidade persistente ou fixação precária: fixador externo articulado (ELBOW18 cap. 12).",
          "Pós-operatório: evitar varo e gravidade (não elevar o ombro em rotação interna), órtese articulada por até 6 semanas e extensão limitada a 30–40° nas primeiras 4 semanas (ELBOW18 cap. 12).",
          "Não tratada, evolui para artrose medial precoce por incongruência (ELBOW18 cap. 10).",
        ],
        figs: ["ELBOW18 Fig. 12.6"],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Descompressão posteromedial isolada",
        texto: "AAOSCOT16 e ELBOW18 concordam: não ressecar osteófitos posteromediais sem dor em extensão; não fazer desbridamento isolado com LCU insuficiente — ressecção mínima (≤3 mm) associada à reconstrução.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "Técnica de reconstrução do LCU",
        texto: "AAOSCOT16 (Faber) prefere docking com palmar longo de dupla fita e cita menor neuropraxia ulnar com docking modificado; ELBOW18 descreve Jobe, docking, DANE TJ e botão cortical sem superioridade biomecânica clara. Depois dessas publicações, o reparo com reforço por fita (internal brace) ganhou espaço em avulsões agudas proximais ou distais de atletas selecionados — técnica não abordada nas fontes.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
    ],
    manejo: [
      "Arremessador com dor medial: moving valgus, milking, palpação do LCU, nervo ulnar e GIRD.",
      "Dor posterior na extensão terminal: arm bar/impacto em extensão; procurar osteófito e corpos livres no RX/TC.",
      "Artro-RM para LCU (parcial × completa); RM sem contraste não exclui lesão parcial.",
      "LCU parcial/atenuado: repouso de arremesso ≥6 semanas, reabilitação de cadeia completa, corrigir mecânica; considerar PRP.",
      "Falha após 3–6 meses ou lesão completa em atleta de alto nível → reconstrução (docking/Jobe modificada).",
      "Impacto posteromedial: descomprimir só com exame positivo; ressecar só osteófito e checar LCU.",
      "Queixa lateral com falseio após luxação ou cirurgia de epicondilite: chair/push-up + pivot shift → IRPL → reconstrução do LCUL; corrigir varo/coronoide se presentes.",
      "Fratura da faceta anteromedial do coronoide: TC 3D, fixar faceta + reparar LCL.",
    ],
    orientacoes: {
      conservador: [
        "Sem arremesso/valgo por ≥6 semanas; fortalecer flexopronadores, manguito, escápula e core (ELBOW18 cap. 34).",
        "Programa de arremesso progressivo só com exame em valgo negativo e gestos resistidos indolores (ELBOW18 cap. 34).",
        "Respeitar limites de volume (contagem de arremessos e descanso) e evitar acumular arremessador + receptor (ELBOW18 cap. 34).",
      ],
      posop: [
        "LCU (AAOS): tala a 90° com antebraço supinado; 10–14 dias → órtese que bloqueia varo/valgo, flexoextensão de arco curto em supinação; rotação só com cotovelo >90°; órtese retirada em 6–8 semanas; força a partir de 12 semanas (AAOSCOT16 cap. 12).",
        "LCU (ELBOW18): tala 10 dias; força a partir de 4–6 semanas sem valgo até 4 meses; 4º mês arremessos leves de 9–12 m, 2–3×/semana; 5º mês ~18 m; 6º mês arremesso leve com movimento completo; 8º–9º mês montículo a ~70% da velocidade; competição com ~1 ano (ELBOW18 cap. 34).",
        "Descompressão posteromedial: tipoia 1 semana, flexoextensão ativa desde o 1º dia; força dos flexopronadores; arremesso progressivo a partir de ~6 semanas; competição em ~3–4 meses com ADM, força e exame normais (AAOSCOT16 cap. 5).",
        "LCUL: tala 1 semana a 90° em pronação total; órtese a 90° em pronação; ADM ativa/ativo-assistida em pronação desde a 1ª semana (4–6×/dia), extensão bloqueada em 30° e liberada até a 4ª semana; supinação em extensão só após 6 semanas; força ~12 semanas após ADM completa; atividades livres em 6–9 meses (AAOSCOT16 cap. 13).",
        "IRPM: órtese articulada até 6 semanas, extensão limitada a 30–40° nas 4 primeiras semanas, evitar varo e elevação do ombro em RI (ELBOW18 cap. 12).",
      ],
      fisioterapia: [
        "Tratar GIRD e discinesia escapular no arremessador (ELBOW18 cap. 34).",
        "LCUL/IRPL: exercícios com o braço junto ao corpo (evitar varo gravitacional com o ombro abduzido) (AAOSCOT16 cap. 13).",
        "Pliometria e controle neuromuscular antes de liberar o arremesso (AAOSCOT16 cap. 5).",
      ],
      pode: [
        "Treino de membros inferiores e core durante o repouso de arremesso.",
        "Atividades diárias com o cotovelo junto ao corpo na reabilitação do LCUL.",
      ],
      naoPode: [
        "Infiltrar corticoide no LCU.",
        "Usar analgésico para continuar arremessando.",
        "Varo com ombro abduzido nas primeiras semanas após reconstrução do LCUL; supinação com cotovelo estendido antes de 6 semanas.",
        "Valgo/arremesso antes de 4 meses após reconstrução do LCU.",
      ],
    },
    fontes: [
      { f: "AAOSCOT16", ref: "cap. 5 (Arthroscopic Posteromedial Decompression for Valgus Extension Overload)" },
      { f: "AAOSCOT16", ref: "cap. 12 (Management of MCL Insufficiency)" },
      { f: "AAOSCOT16", ref: "cap. 13 (Lateral Collateral Reconstruction With Free Tendon Graft)" },
      { f: "ELBOW18", ref: "cap. 34 (The Throwing Elbow)" },
      { f: "ELBOW18", ref: "cap. 10 (Elbow Dislocation and Instability Classification)" },
      { f: "ELBOW18", ref: "cap. 12 (Complex Elbow Instability)" },
      { f: "ELBOW18", ref: "cap. 4 (Clinical Examination)" },
    ],
  },

  // ───────────────────────── OCD DO CAPÍTULO / PANNER ─────────────────────────
  {
    id: "oc-ocd-capitulo",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — instabilidade",
    titulo: "Osteocondrite dissecante do capítulo e doença de Panner",
    resumo:
      "A OCD do capítulo é uma lesão focal do osso subcondral em adolescentes (11–17 anos) que sobrecarregam a radiocapitelar — arremessadores e ginastas. A estabilidade da lesão (fise aberta, achatamento/radiolucência apenas, ADM quase normal) define o conservador; lesões instáveis, com corpos livres ou que falham após ~6 meses vão para cirurgia: desbridamento/microfratura, fixação do fragmento ou enxerto osteocondral (preferível em defeitos grandes ou que envolvem a parede lateral). Panner é uma osteocondrose de todo o capítulo em crianças <10 anos, autolimitada.",
    tags: ["OCD", "osteocondrite dissecante", "capítulo", "Panner", "little league elbow", "ginasta", "Takahara", "Minami", "ICRS", "microfratura", "mosaicoplastia", "OAT", "fixação do fragmento"],
    secoes: [
      {
        t: "Conceitos-chave e fisiopatologia",
        itens: [
          "Lesão focal idiopática do osso subcondral que compromete a cartilagem e pode gerar corpos livres e artrose precoce; degeneração radiocapitelar em até 50% a longo prazo (ELBOW18 cap. 35).",
          "Adolescentes de 11–17 anos: beisebol (arremessador), ginástica, vôlei, polo aquático; lado dominante; bilateral em 5–20%. Rastreamento por US em 2.433 jogadores de 12–18 anos: prevalência de 3,4% (ELBOW18 cap. 35).",
          "Cargas: a radiocapitelar recebe ~60% da força axial; o valgo do arremesso e o apoio em extensão do ginasta concentram compressão/cisalhamento lateral. A cabeça do rádio é mais rígida que o capítulo (descompasso mecânico) (ELBOW18 cap. 35).",
          "Vascularização precária: entre 5 e 19 anos, apenas 1–2 vasos terminais posteriores irrigam o capítulo, sem círculo metafisário colateral (ELBOW18 cap. 35).",
          "Sequência: edema/hiperemia subcondral → tecido de granulação na interface → reabsorção e cura se o estímulo cessa; se persiste, colapso, separação e corpos livres (ELBOW18 cap. 35).",
        ],
      },
      {
        t: "Panner × OCD",
        tabela: {
          cab: ["", "Doença de Panner", "OCD do capítulo"],
          linhas: [
            ["Idade", "<10 anos (7–12)", "11–17 anos"],
            ["Extensão", "Todo o capítulo (osteocondrose, análoga a Legg-Calvé-Perthes)", "Focal, central ou anterolateral"],
            ["Relação com sobrecarga", "Sem associação clara com trauma repetitivo", "Microtrauma repetitivo + isquemia"],
            ["Imagem", "Achatamento, esclerose e fragmentação difusos", "Radiolucência focal, linha de demarcação, fragmento, corpos livres"],
            ["Evolução", "Autolimitada, reossifica sem sequelas", "Pode progredir; risco de artrose"],
            ["Tratamento", "Repouso e sintomáticos", "Conforme estabilidade (abaixo)"],
          ],
        },
        texto: "Fontes: ELBOW18 cap. 35; AAOSCOT16 cap. 2.",
      },
      {
        t: "Diagnóstico clínico",
        itens: [
          "Dor lateral insidiosa após o esporte, melhora com repouso; anos de sintomas até o diagnóstico. Depois: derrame, perda dos últimos graus de extensão (pronossupinação raramente afetada) e, com corpos livres, bloqueios, estalos e crepitação (ELBOW18 cap. 35; AAOSCOT16 cap. 2).",
          "Exame: ADM comparativa, derrame, dor radiocapitelar, estabilidade (LCU e IRPL). Teste de compressão radiocapitelar ativa: pronossupinação com cotovelo estendido sob contração muscular reproduz a dor (ELBOW18 cap. 35).",
          "Diferencial no 'little league elbow': apofisite do epicôndilo medial, distúrbio de crescimento do epicôndilo, osteocondrite da cabeça do rádio, apofisite do olécrano (ELBOW18 cap. 35).",
          "No período de repouso o exame pode ser normal (ELBOW18 cap. 35).",
        ],
      },
      {
        t: "Imagem",
        itens: [
          "RX AP, perfil e AP com cotovelo a 45° de flexão (expõe o capítulo anterior); comparar núcleos de ossificação com o lado oposto. Inicial pode ser normal; depois radiolucência e achatamento central/anterolateral com halo esclerótico; tardio: corpos livres, alargamento da cabeça do rádio, osteófitos (ELBOW18 cap. 35; AAOSCOT16 cap. 2).",
          "RM é essencial: lesão inicial hipointensa em T1 com T2 normal; tardia com alteração em T1 e T2. Anel de alto sinal ou cisto em T2 sob o fragmento = instabilidade; realce difuso na interface após gadolínio = tecido de granulação (instável) (ELBOW18 caps. 7 e 35).",
          "Pseudodefeito do capítulo (junção posteroinferior articular/não articular) não deve ser confundido com OCD, que é anterior (ELBOW18 cap. 35).",
          "TC: profundidade, tamanho e corpos livres. US: rastreamento de atletas assintomáticos (ELBOW18 cap. 35).",
          "Classificação por localização (Kosaka): central; lateral localizada (<33% da largura); lateral extensa (>33%) — a perda da parede lateral pesa na escolha cirúrgica (ELBOW18 cap. 35).",
        ],
        figs: ["AAOSCOT16 Figura 1 (cap. 2)", "ELBOW18 Fig. 35.2"],
      },
      {
        t: "Classificações",
        tabela: {
          cab: ["Sistema", "Graus"],
          linhas: [
            ["Takahara (clínico-radiográfico)", "Estável: fise aberta + achatamento/radiolucência localizada + ADM quase normal (bom prognóstico no conservador). Instável: fise fechada, fragmentação, ou perda de ADM ≥20°"],
            ["Minami / Iwase (RX)", "1: radiolucência cística; 2: linha de demarcação (2A sem esclerose, 2B com esclerose); 3: corpos livres"],
            ["Bradley-Petrie (RX+RM)", "1A: RX normal, T1 hipo/T2 normal; 1B: achatamento/esclerose, T2 hiper; 2–3 como Minami; 4: lesão bipolar (cabeça do rádio)"],
            ["ICRS (artroscópico)", "I: cartilagem íntegra amolecida; II: descontinuidade parcial estável ao palpador; III: descontinuidade completa in situ; IV: defeito vazio/corpo livre"],
            ["Baumgarten (artroscópico)", "1: cartilagem lisa e mole; 2: fibrilação/fissura; 3: osso exposto com fragmento fixo; 4: fragmento solto não desviado; 5: fragmento desviado/corpos livres"],
          ],
        },
        texto: "Fontes: AAOSCOT16 caps. 2 e 14; ELBOW18 cap. 35.",
      },
      {
        t: "Tratamento conservador",
        itens: [
          "Indicação: lesão estável (Takahara estável; Bradley-Petrie 1A/1B) sem sinais mecânicos (ELBOW18 cap. 35).",
          "Suspender o esporte e toda carga provocadora (3–6 semanas de eliminação total do estresse); retorno ao esporte não antes de 6 meses; alongamento e força após a dor ceder; órtese e analgésicos conforme necessário (ELBOW18 cap. 35).",
          "A fise aberta é o principal fator: cicatrização em ~70% com fise aberta × 9% com fise fechada em estudo prognóstico; em outra série, cura quase completa em 7/10 com fise aberta × 1/11 com fise fechada (AAOSCOT16 cap. 2).",
          "Quem não se afasta do esporte evolui pior (dor, imagem, corpos livres, cura) (AAOSCOT16 cap. 2).",
          "Iwase I/IIA: 25 de 30 com sinais radiográficos de cura em ~14 meses; resolução de sintomas em 16/17 com fise aberta × 11/22 com fise fechada. Estágio I: 90,5% de recuperação; estágio II: 52,5% (ELBOW18 cap. 35).",
          "RX não serve para decidir o retorno nas fases iniciais — usar RM e clínica (ELBOW18 cap. 35).",
        ],
      },
      {
        t: "Indicação cirúrgica e opções",
        itens: [
          "Cirurgia: lesão instável, corpo livre sintomático, sinais mecânicos, fise fechada sintomática, ou estável que falhou após ≥6 meses de conservador (AAOSCOT16 cap. 2; ELBOW18 cap. 35).",
          "Estável refratária com cartilagem íntegra: perfuração retrógrada trans-umeral com fios de Kirschner (guiada por artroscopia/radioscopia) ou fixação in situ (AAOSCOT16 cap. 2).",
          "Instável in situ com leito esponjoso saudável e fragmento grande: fixação (parafusos sem cabeça, pinos bioabsorvíveis, cavilhas ósseas, fios de pull-out, suturas), com ou sem enxerto ósseo; melhores resultados em mais jovens e lesões <8 mm de profundidade (AAOSCOT16 caps. 2 e 14; ELBOW18 cap. 35).",
          "Fragmento irrecuperável: remoção + desbridamento + microfratura/perfuração (fibrocartilagem) (AAOSCOT16 cap. 2).",
          "Enxerto osteocondral autólogo (OAT, plug único ou mosaicoplastia; doador: côndilo femoral lateral/tróclea superolateral ou cabeça de costela 5ª–6ª): lesões profundas, não contidas (perda da parede lateral), defeitos >1 cm² ou falha de cirurgia prévia (AAOSCOT16 cap. 14; ELBOW18 cap. 35).",
          "Artroscopia permite avaliar toda a articulação e retirar corpos livres; artrotomia (via de divisão do ancôneo em hiperflexão) para lesões grandes/OAT (AAOSCOT16 caps. 2 e 14).",
          "Osteotomias de descarga do capítulo foram descritas (AAOSCOT16 cap. 2).",
        ],
        figs: ["AAOSCOT16 Figura 2 (cap. 2)", "AAOSCOT16 Figura 3 (cap. 2)", "AAOSCOT16 Figura 4 (cap. 2)"],
      },
      {
        t: "Técnica — pérolas",
        itens: [
          "Artroscopia: portais posterolaterais + portal ulnar distal (visão 'de frente' do capítulo); flexionar o cotovelo para acessar lesões posteriores; dimensionar a lesão e o estado da cartilagem (AAOSCOT16 cap. 2).",
          "OAT: abordagem com divisão do ancôneo em hiperflexão para acesso ortogonal; preparar o receptor com fresa (remoção controlada) e não com punção; em fise aberta, não aprofundar além do necessário; plugue de 6–10 mm (mais comum 10 mm); se em dúvida, subir um tamanho (AAOSCOT16 caps. 2 e 14).",
          "Doador do joelho: borda superolateral da tróclea femoral (curvatura semelhante); proteger a fise femoral distal (AAOSCOT16 caps. 2 e 14).",
          "Plugue rente à cartilagem (proeminência ≤1 mm aceitável), impactado suavemente, sem afundar (AAOSCOT16 cap. 2).",
          "Capsulotomia cuidadosa em hiperflexão (cápsula colada ao capítulo); extensão distal limitada pelo ligamento anular; obesidade e flexão limitada dificultam o acesso — considerar via posterolateral (AAOSCOT16 cap. 14).",
          "Fise muito aberta pode impedir a profundidade mínima do plugue (risco fisário) (AAOSCOT16 cap. 14).",
        ],
      },
      {
        t: "Resultados e prognóstico",
        itens: [
          "Desbridamento/remoção de corpos livres: bom alívio a curto/médio prazo (84% sem dor em 13 meses em 106 pacientes), mas piora com o tempo: em 6 anos, 38% com bloqueios, mais da metade com dor e um terço com degeneração; piores em lesões grandes (ELBOW18 cap. 35).",
          "Microfratura (ICRS III–IV, ~98 mm²): melhora em todos e 8/10 de volta ao nível competitivo em ~5 meses (ELBOW18 cap. 35).",
          "Fixação/reconstrução da superfície → menos dor que a simples excisão do fragmento (AAOSCOT16 cap. 2; ELBOW18 cap. 35).",
          "OAT: alívio, consolidação e retorno ao esporte competitivo em >85–90% das séries; com técnicas que não substituem o osso (desbridamento, fixação, estimulação medular) cura/retorno de 40–80% (AAOSCOT16 cap. 14).",
          "Lesões avançadas na apresentação têm pior desfecho; sintomas residuais em cerca de metade dos casos tratados em séries antigas (AAOSCOT16 cap. 2).",
          "Morbidade do doador no joelho rara, mas relatada; enxerto frágil quando colocado na parede lateral (ELBOW18 cap. 35).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Fise aberta como principal fator prognóstico",
        texto: "AAOSCOT16 e ELBOW18 concordam que lesão estável com fise aberta e ADM preservada cicatriza com repouso esportivo, e que fise fechada ou fragmento instável raramente cura sem cirurgia.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "Fixar o fragmento × substituir com enxerto osteocondral",
        texto: "ELBOW18 relata boas séries de fixação (pinos, fios de pull-out, parafusos com enxerto), mas registra dúvidas sobre a real capacidade de cura do fragmento; AAOSCOT16 (Bae) favorece o OAT para lesões instáveis profundas/não contidas por oferecer cartilagem hialina viável, deixando a fixação para lesões in situ menores e mais jovens.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
    ],
    manejo: [
      "Adolescente arremessador/ginasta com dor lateral: ADM comparativa, dor radiocapitelar, teste de compressão radiocapitelar ativa.",
      "RX AP, perfil e AP a 45° de flexão; comparar com o lado oposto.",
      "RM para estadiar (anel/cisto em T2 = instável); TC se dúvida sobre corpos livres/profundidade.",
      "Classifique: fise aberta + lesão localizada + ADM quase normal = estável.",
      "Estável: suspender esporte e carga, reavaliar com RM; retorno não antes de ~6 meses.",
      "Instável, corpo livre ou falha em 6 meses: artroscopia — fixar se o fragmento for viável; senão desbridar/microfraturar.",
      "Defeito grande, profundo ou com perda da parede lateral: enxerto osteocondral (joelho ou costela).",
      "<10 anos com capítulo inteiro fragmentado: pense em Panner — repouso, prognóstico excelente.",
    ],
    orientacoes: {
      conservador: [
        "Interromper arremesso, apoio de peso nos membros superiores (ginástica) e esportes de impacto no braço (ELBOW18 cap. 35).",
        "Órtese/analgesia nas fases dolorosas; alongamento e fortalecimento só sem dor (ELBOW18 cap. 35).",
        "Retorno gradual ao esporte por fases após ~6 meses e cicatrização na RM (ELBOW18 caps. 35 e 36).",
      ],
      posop: [
        "Fixação/desbridamento (AAOS): ADM ativa e alongamento suaves em 3–4 semanas; fisioterapia formal se rigidez; nada de arremesso, musculação ou carga até sinais radiográficos de cura (AAOSCOT16 cap. 2).",
        "OAT (AAOS): gesso axilopalmar 2 semanas; ADM suave para flexoextensão completa até a 6ª semana; fisioterapia e força a partir de 6 semanas; esporte específico restrito por ~6 meses; retorno com dor ausente, ADM completa, força ≥90% do lado oposto e consolidação na imagem. Joelho doador: carga conforme tolerado (AAOSCOT16 cap. 14).",
        "Protocolo ELBOW18 (pós-cirurgia de OCD): dia 2 ADM passiva; dia 15 retirada de pontos e tala; dia 35 hidroterapia; dia 45 controle radiográfico; dia 60 cadeia aberta para escápula e cotovelo; dia 80 elástico; dia 90 cadeia fechada com carga; dia 100 carga progressiva nos membros superiores; ~7 meses treino específico e competição (ELBOW18 cap. 36).",
      ],
      fisioterapia: [
        "Controle escapular e core; progressão de cadeia aberta → fechada → carga corporal (ELBOW18 cap. 36).",
        "Ginástica: reintrodução gradual de apoios (parada de mãos, saltos sobre o aparelho) só nas fases finais (ELBOW18 cap. 36).",
      ],
      pode: [
        "Treino de membros inferiores e condicionamento aeróbico durante o afastamento.",
        "ADM ativa indolor do cotovelo.",
      ],
      naoPode: [
        "Arremessar ou fazer apoio em extensão antes da cura documentada.",
        "Basear o retorno apenas no RX simples.",
        "Insistir no esporte 'com dor' — acelera a progressão para fragmento instável.",
      ],
    },
    fontes: [
      { f: "AAOSCOT16", ref: "cap. 2 (Surgery for Osteochondritis Dissecans of the Capitellum)" },
      { f: "AAOSCOT16", ref: "cap. 14 (Osteochondral Graft Reconstruction for OCD of the Capitellum)" },
      { f: "ELBOW18", ref: "cap. 35 (OCD in Little League Players and Gymnast)" },
      { f: "ELBOW18", ref: "cap. 36 (Rehabilitation Plan After Elbow OCD Surgery)" },
      { f: "ELBOW18", ref: "cap. 7 (Magnetic Resonance)" },
    ],
  },

  // ───────────────────────── COTOVELO RÍGIDO / OSSIFICAÇÃO HETEROTÓPICA ─────────────────────────
  {
    id: "oc-rigidez-cotovelo",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — rigidez e artrose",
    titulo: "Cotovelo rígido e ossificação heterotópica",
    resumo:
      "O cotovelo enrijece com facilidade após trauma (articulação congruente, três articulações numa só cápsula, braquial colado à cápsula, miofibroblastos na cápsula anterior). Classifique em intrínseco, extrínseco ou misto e identifique o fator predominante (partes moles, artrose, ossificação heterotópica, consolidação viciosa). Conservador com órteses estáticas progressivas por 3–6 meses; liberação aberta ou artroscópica quando a perda interfere na função, com atenção especial ao nervo ulnar e profilaxia da ossificação heterotópica (AINE ou radioterapia).",
    tags: ["cotovelo rígido", "contratura", "artrólise", "liberação capsular", "artroscopia", "column procedure", "Outerbridge-Kashiwagi", "ossificação heterotópica", "Hastings-Graham", "órtese estática progressiva", "nervo ulnar", "indometacina", "radioterapia"],
    secoes: [
      {
        t: "Conceitos-chave e fisiopatologia",
        itens: [
          "Arco funcional (Morrey): 30–130° de flexoextensão e 50°/50° de pronossupinação. Cotovelo rígido: perda de extensão >30° e flexão <120°. Perder flexão terminal incapacita mais que perder o mesmo tanto de extensão (ELBOW18 cap. 30).",
          "Pouca compensação pelas articulações vizinhas → mal tolerado; mesmo perdas pequenas podem justificar tratamento em quem tem demanda específica (ELBOW18 cap. 30).",
          "Por que enrijece: congruência, três articulações numa única cavidade sinovial, cápsula e ligamentos intracapsulares próximos aos músculos; imobilização prolongada é fator de risco (AAOSCOT16 cap. 24).",
          "Cápsula pós-traumática espessa (de 0,5 mm para até 8 mm), com mais miofibroblastos e colágeno desorganizado, sobretudo anterior — por isso a contratura costuma ser em flexão (ELBOW18 cap. 30).",
          "Braquial: músculo largo, sem tendão nessa altura, direto sobre a cápsula; sangra e o hematoma favorece ossificação heterotópica e contratura (ELBOW18 cap. 30).",
          "Causas: trauma (a mais comum; inclui queimaduras, TCE, cirurgia), artrose, artrite inflamatória, hemofilia, congênitas (ELBOW18 cap. 30).",
        ],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Tipo", "Causas"],
          linhas: [
            ["Intrínseco", "Incongruência articular, lesão condral, corpos livres, osteófitos, impacto nas fossas (olécrano, coronoide, cabeça do rádio)"],
            ["Extrínseco", "Contratura capsular, retração musculotendínea, neuropatia ulnar, ossificação heterotópica, pele (queimadura)"],
            ["Misto", "Intrínseco que gera contratura secundária de cápsula, ligamentos e músculos"],
          ],
        },
        texto: "Classificação de Morrey (ELBOW18 cap. 30). Gravidade pelo arco: muito grave ≤30°; grave 31–60°; moderada 61–90°; leve >90° — quanto pior, mais difícil o ganho. ELBOW18 propõe a classificação SOD pelo fator predominante: partes moles → liberação (artroscópica ou column procedure); artrose → artrólise osteocapsular (artroscópica/aberta) ou Outerbridge-Kashiwagi; artrose grave em jovem → interposição biológica com fixador; >70 anos → ATC; ossificação heterotópica → ressecção; consolidação viciosa/pseudartrose → osteotomia/RAFI ou ATC (>70 anos).",
      },
      {
        t: "Avaliação",
        itens: [
          "História: mecanismo, fraturas, cirurgias, material de síntese, tempo de imobilização; impacto funcional real e motivação para reabilitação longa (ELBOW18 cap. 30).",
          "Dor no arco disponível é atípica na contratura simples (dor só nos extremos); se houver, procurar neuropatia ulnar, artrose avançada ou fatores psicossociais (catastrofização, depressão) (AAOSCOT16 cap. 24).",
          "Exame: ADM ativa e passiva com goniômetro (flexoextensão e pronossupinação), batente ósseo × partes moles, estabilidade, força (sem força o ganho não se mantém), pele/cicatrizes e nervo ulnar (Tinel, flexão) (ELBOW18 cap. 30; AAOSCOT16 cap. 24).",
          "Imagem: RX AP, perfil e duas oblíquas; TC 2D/3D (fundamental na ossificação heterotópica e para planejar osteófitos; modelos 3D ajudam); RM se suspeita sinovial/partes moles; radioscopia dinâmica distingue bloqueio ósseo de partes moles; ENMG se ulnar comprometido (ELBOW18 cap. 30; AAOSCOT16 cap. 24).",
        ],
      },
      {
        t: "Tratamento conservador",
        itens: [
          "Prevenção é o principal: tratar cedo a causa, imobilizar o mínimo (imobilização >1 semana já piora o resultado), reabilitação precisa e controle da dor (ELBOW18 caps. 30 e 31).",
          "Edema/inflamação: luva compressiva, gelo, elevação, mobilização ativa de antebraço, punho e mão, AINE; prednisona oral curta em casos difíceis; infiltração intra-articular de corticoide pode ajudar (AAOSCOT16 cap. 24).",
          "Órteses: estática progressiva (tensor/rosca — alterna tensão e relaxamento de carga) por períodos curtos, ajustada pelo paciente, geralmente preferida; dinâmica (mola/elástico, fluência de baixa carga) pode inflamar e ser abandonada. Ensaio randomizado e revisões: resultados semelhantes entre as duas (ELBOW18 cap. 43; AAOSCOT16 cap. 24).",
          "Órteses perdem eficácia nos últimos graus; associar fisioterapia (ELBOW18 cap. 43).",
          "Conservador por 3–6 meses antes de operar: contratura grave/moderada pode virar moderada/leve e ser tolerada, ou melhorar o resultado cirúrgico (ELBOW18 cap. 30).",
          "Exceção: parestesia ulnar na flexão que não cede com repouso → ENMG e neurólise precoce (ELBOW18 cap. 30).",
          "Rigidez intrínseca não melhora com alongamento passivo (ELBOW18 cap. 30).",
        ],
        figs: ["AAOSCOT16 Figura 1 (cap. 24)", "ELBOW18 Fig. 43.9"],
      },
      {
        t: "Indicação cirúrgica",
        itens: [
          "Contratura em flexão de pelo menos 25–30°, flexão <110–115°, ou ambas, após meses de alongamento bem feito (AAOSCOT16 cap. 24). Na prática: quando a rigidez residual interfere em trabalho/vida diária; dor e bloqueios reforçam a indicação (ELBOW18 cap. 30).",
          "Requisitos para liberação simples: cobertura cutânea adequada e articulação congruente com espaço ulnoumeral preservado, ao menos central (TC ajuda) (AAOSCOT16 cap. 24).",
          "Momento: aguardar ≥3–4 meses após o trauma e o platô de ganho (AAOSCOT16 cap. 24).",
          "Contraindicações: paciente incapaz ou sem disposição de reabilitar (especialmente adolescentes), articulação incongruente (piora a dor). Gravidade, número de cirurgias prévias e ossificação heterotópica pequena não contraindicam (AAOSCOT16 cap. 24).",
          "Avisar: recidiva é comum — até ~20% do arco ganho pode ser perdido depois (ELBOW18 cap. 30).",
        ],
      },
      {
        t: "Princípios técnicos da liberação",
        itens: [
          "Para ganhar flexão: liberar trancas posteriores (cápsula posterior, aderências do tríceps ao úmero) e remover impacto anterior (osteófitos do coronoide, tecido nas fossas coronoide e radial — precisa haver concavidade acima da tróclea e do capítulo) (AAOSCOT16 cap. 24).",
          "Para ganhar extensão: remover impacto posterior (ponta do olécrano, fossa olecraniana) e ressecar a cápsula anterior, soltando o braquial do úmero (AAOSCOT16 cap. 24).",
          "Ressecar 3 mm da ponta do olécrano anormal melhora a extensão em ~15°, se não houver outra causa (ELBOW18 cap. 30).",
          "Preservar o LCUL e o feixe anterior do LCU; se ainda faltar flexão, seccionar o feixe posterior do LCU (via a incisão do nervo ulnar) (ELBOW18 cap. 30).",
          "Capsulectomia × capsulotomia: pouca evidência de que ressecar seja melhor que apenas incisar (ELBOW18 cap. 30).",
        ],
        figs: ["AAOSCOT16 Figura 2 (cap. 24)"],
      },
      {
        t: "Liberação aberta — vias",
        itens: [
          "Lateral (column procedure): incisão sobre a crista supracondiliana até a ulna; posterior — refletir ancôneo e tríceps, tenólise, limpar fossa olecraniana, ressecar cápsula do 'soft spot' acima da borda proximal da cabeça do rádio sem lesar o LCL; anterior — intervalo ERCL (muscular) / ERCC (coberto por fáscia branca), soltar o braquial e ressecar a cápsula anterior. Vantagens: plano internervoso, acesso às três articulações. Desvantagem: não alcança o nervo ulnar (AAOSCOT16 cap. 24).",
          "Medial: expõe e protege/transpõe o nervo ulnar, libera a cápsula posteromedial e o feixe posterior do LCU; não acessa a radiocapitelar. Proteger ramos do nervo cutâneo medial do antebraço (AAOSCOT16 cap. 24).",
          "Combinada medial + lateral quando há neuropatia ulnar e patologia lateral; incisão posterior única dá acesso às duas colunas, mas aumenta seroma e compromete cirurgias futuras (AAOSCOT16 cap. 24; ELBOW18 cap. 30).",
          "Começar pelo lado lateral (músculo mais fino); ir ao medial se o arco ainda não for aceitável (ELBOW18 cap. 30).",
          "Ter fixador externo articulado disponível se a liberação desestabilizar (ligamentos ossificados/retraídos) (ELBOW18 cap. 30).",
        ],
        figs: ["AAOSCOT16 Figura 4 (cap. 24)", "AAOSCOT16 Figura 6 (cap. 24)", "ELBOW18 Fig. 30.2"],
      },
      {
        t: "Liberação artroscópica",
        itens: [
          "Decúbito lateral ou dorsal; distensão com 20–30 mL pelo soft spot; compartimento anterior (anteromedial para óptica, anterolateral para instrumentos), recriar o espaço, ressecar a cápsula; depois posterior (transtricipital e posterolateral) (ELBOW18 cap. 30).",
          "Sequência em cada compartimento: entrar → criar espaço (afastadores pelos portais acessórios, não aumentar pressão da bomba) → remover osso → capsulectomia (ELBOW18 cap. 30).",
          "Artrólise osteocapsular (artrose com interlinha preservada): soltar osteófitos com osteótomo antes da capsulectomia; o desbridamento com broca gera debris que favorecem ossificação (ELBOW18 cap. 30).",
          "Contraindicações relativas: cirurgia prévia com anatomia alterada, material de síntese, ossificação heterotópica que desloque nervos, transposição prévia do ulnar (expor e proteger o nervo antes do portal medial). Absoluta: falta de experiência — risco neurológico maior que em outras artroscopias de cotovelo (ELBOW18 cap. 30).",
          "Técnica mista possível: artroscopia anterior + abordagem aberta posterior limitada (ELBOW18 cap. 30).",
        ],
        figs: ["ELBOW18 Fig. 30.1"],
      },
      {
        t: "Nervo ulnar na liberação",
        itens: [
          "Neuropatia ulnar é a complicação mais comum após liberação; o ganho grande de flexão pode desencadear compressão/tração (AAOSCOT16 cap. 24).",
          "Liberar o nervo se houver neuropatia ou irritabilidade pré-operatória (Tinel, teste de flexão), em liberação de contratura em extensão relevante e, em geral, se a flexão pré-operatória for menor que ~90–100° (AAOSCOT16 cap. 24).",
          "ELBOW18: neurólise se houver compressão crônica ou, por precaução, quando se espera ganho >30°; transposição subcutânea raramente necessária (ELBOW18 cap. 30). O autor da AAOS hoje acrescenta descompressão in situ por via medial limitada na maioria das liberações laterais e, quando transpõe, faz transposição subcutânea sem acotovelamento proximal/distal (AAOSCOT16 cap. 24).",
        ],
      },
      {
        t: "Ossificação heterotópica (OH)",
        itens: [
          "Osso lamelar ectópico em partes moles após trauma, cirurgia, TCE ou queimadura; pode bloquear a flexoextensão ou formar sinostose radioulnar (ELBOW18 cap. 30).",
          "Hastings-Graham: classe I — OH radiográfica sem limitação; classe II — limitação subtotal (IIA flexoextensão, IIB pronossupinação, IIC ambos); classe III — anquilose (IIIA, IIIB, IIIC) (ELBOW18 cap. 30).",
          "Sinostose radioulnar proximal (Jupiter-Ring): na/distal à tuberosidade bicipital; envolvendo cabeça do rádio/radioulnar proximal; sinostose proximal propriamente dita. Viola-Hastings: anterior, posterior ou intra-articular (ELBOW18 cap. 30).",
          "TC pré-operatória obrigatória; geralmente via aberta (via anterior direta em alguns casos; fixador se a OH envolve os colaterais) (ELBOW18 cap. 30).",
          "Momento da ressecção: tradicionalmente após maturação, ~12 meses (6–18) do trauma; esperar demais aumenta contratura e atrofia — não há marcador confiável de maturação (ELBOW18 cap. 30).",
          "Profilaxia após ressecção (ELBOW18): AINE (indometacina 25 mg 3×/dia por 3–6 semanas, ou inibidor da COX-2) ou radioterapia (700–800 cGy em dose única, de 24 h antes a 48–72 h depois da cirurgia) — eficácia semelhante (ELBOW18 cap. 30).",
          "AAOS: AINE por algumas semanas após liberação também ajuda a controlar a inflamação durante a reabilitação (AAOSCOT16 cap. 24).",
        ],
        figs: ["ELBOW18 Fig. 30.5", "ELBOW18 Fig. 30.6", "ELBOW18 Fig. 30.7"],
      },
      {
        t: "Resultados",
        itens: [
          "Liberação lateral poupando o LCL (22 pacientes): arco ulnoumeral médio melhorou de forma importante, com melhora de dor e função; neuropatias sensitivas transitórias (AAOSCOT16 cap. 24).",
          "Column procedure (Mayo): ganho relevante do arco médio na maioria; complicações como hematoma e parestesia ulnar transitória; uma minoria perdeu movimento (AAOSCOT16 cap. 24).",
          "Resultados piores quanto mais grave a rigidez inicial e maiores as alterações anatômicas; recidiva parcial frequente (ELBOW18 cap. 30).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Órtese estática progressiva × dinâmica",
        texto: "AAOSCOT16 e ELBOW18 preferem a órtese estática progressiva ajustada pelo paciente, usada por períodos curtos; os estudos comparativos não mostram diferença significativa entre os dois tipos.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "Mobilização passiva contínua (CPM)",
        texto: "AAOSCOT16 (Cohen) usa CPM desde a sala de recuperação e 2×/dia por 3–4 semanas; ELBOW18 enfatiza imobilização em extensão por 12–24 h, mobilização passiva precoce pelo fisioterapeuta e órteses noturnas, sem colocar a CPM como padrão. A evidência para CPM no cotovelo é limitada.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "Momento da ressecção da ossificação heterotópica",
        texto: "ELBOW18 descreve o adiamento clássico para ~12 meses (6–18) até a maturação, mas reconhece que esperar demais piora contratura e atrofia. Séries mais recentes, fora das fontes, defendem ressecção mais precoce (por volta de 3–6 meses) com profilaxia, sem aumento claro de recidiva.",
        fontes: ["ELBOW18"],
      },
    ],
    manejo: [
      "Meça arco ativo e passivo (flexoextensão e pronossupinação), batente e força; compare com o arco funcional 30–130°.",
      "Examine o nervo ulnar (Tinel, teste de flexão, parestesias ao alongar).",
      "RX AP/perfil/oblíquas; TC 3D se OH, osteófitos ou consolidação viciosa.",
      "Classifique: intrínseco × extrínseco × misto e o fator predominante.",
      "Conservador 3–6 meses: controle do edema, fisioterapia, órtese estática progressiva (flexão e extensão alternadas).",
      "Parestesia ulnar progressiva durante a reabilitação → ENMG e neurólise sem esperar.",
      "Indicar liberação se o déficit persistir após o platô (≥3–4 meses do trauma) e o paciente for engajado; escolha aberta × artroscópica conforme anatomia, material e experiência.",
      "Planeje nervo ulnar (liberar se flexão pré-operatória <90–100° ou sintomas) e profilaxia de OH (AINE ou radioterapia).",
    ],
    orientacoes: {
      conservador: [
        "Evitar imobilização prolongada após trauma; trocar gesso por órtese removível o quanto antes (ELBOW18 cap. 31).",
        "Exercícios autoassistidos várias vezes ao dia; órtese estática progressiva ~30 min, 2–3×/dia, alternando flexão e extensão (AAOSCOT16 cap. 24).",
        "Mobilização passiva sem provocar dor intensa — a dor durante a mobilização sinaliza inflamação e risco de piora (ELBOW18 cap. 31).",
        "Órtese noturna em flexão ou extensão por até ~3 meses após o trauma (ELBOW18 cap. 31).",
      ],
      posop: [
        "AAOS: bloqueio regional prolongado; CPM desde a recuperação até a manhã seguinte; no 1º dia retirar dreno e curativo, iniciar alongamento ativo autoassistido, luva compressiva; CPM 2×/dia ~30 min por 3–4 semanas; alongamento em extensão com peso de ~1 kg sobre rolo 10–15 min várias vezes ao dia; órtese estática progressiva desde o início, ~30 min 2–3×/dia, mantida por meses; AINE por algumas semanas (AAOSCOT16 cap. 24).",
        "ELBOW18: drenos por ~48 h; imobilização em extensão com a mão elevada por 12–24 h; mobilização precoce (imobilização completa ≤3 dias); exercícios a cada 2 h a partir do 30º dia; órtese noturna sob medida remodelada semanalmente (ELBOW18 caps. 30 e 31).",
      ],
      fisioterapia: [
        "Sessões frequentes (≥2–3×/semana) nas primeiras semanas; intensidade guiada pela dor (ELBOW18 cap. 31).",
        "Trabalhar ombro, escápula, punho e mão; recuperar pronossupinação com o mesmo empenho (ELBOW18 caps. 31 e 43).",
        "Fortalecer só após recuperar o arco; força insuficiente impede manter o ganho (ELBOW18 cap. 30).",
      ],
      pode: [
        "Usar o membro nas atividades leves dentro do arco.",
        "Gelo e elevação após as sessões.",
      ],
      naoPode: [
        "Manipulação forçada sob anestesia ou mobilização passiva brusca e dolorosa.",
        "Operar sem compromisso do paciente com meses de reabilitação.",
        "Ignorar parestesias ulnares durante o ganho de flexão.",
      ],
    },
    fontes: [
      { f: "AAOSCOT16", ref: "cap. 24 (Open Capsular Release to Manage Elbow Contracture)" },
      { f: "ELBOW18", ref: "cap. 30 (Elbow Stiffness)" },
      { f: "ELBOW18", ref: "cap. 31 (Elbow Stiffness: Rehabilitation Management)" },
      { f: "ELBOW18", ref: "cap. 43 (Brace and Rehabilitation)" },
    ],
  },

  // ───────────────────────── ARTROSE E ARTROPLASTIAS ─────────────────────────
  {
    id: "oc-artrose-artroplastia-cotovelo",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — rigidez e artrose",
    titulo: "Artrose do cotovelo e artroplastias",
    resumo:
      "A artrose primária do cotovelo (homem trabalhador braçal) costuma poupar a interlinha e se manifesta por osteófitos que bloqueiam os extremos do movimento — trata-se com desbridamento artroscópico ou aberto (Outerbridge-Kashiwagi). Dor em todo o arco indica dano articular: em jovens e ativos, artroplastia de interposição; em idosos de baixa demanda, artroplastia total semiconstrita (ligada), com restrição de carga para sempre. Hemiartroplastia do úmero distal e artroplastia radiocapitelar têm indicações estreitas. A infecção da ATC é mais frequente que no quadril/joelho e geralmente exige revisão em dois tempos.",
    tags: ["artrose do cotovelo", "Outerbridge-Kashiwagi", "desbridamento artroscópico", "artrite reumatoide", "Larsen", "artroplastia de interposição", "ATC", "artroplastia total do cotovelo", "semiconstrita", "hemiartroplastia", "radiocapitelar", "infecção periprotética", "revisão"],
    secoes: [
      {
        t: "Artrose primária — conceitos",
        itens: [
          "Gênese multifatorial: sobrecarga (ferramentas vibratórias, arremesso), frouxidão leve, corpos livres, OCD prévia não reconhecida (ELBOW18 cap. 30).",
          "Padrão típico 'que poupa a interlinha': grandes osteófitos enchendo as fossas (coronoide, radial, olecraniana) e aumentando coronoide e olécrano ('orelhas de Mickey' no olécrano), com espaço ulnoumeral preservado. Corpos livres anteriores, posteriores e posterolaterais; ossificação nas inserções ligamentares (ELBOW18 cap. 30).",
          "Clínica: perda progressiva da ADM e dor nos extremos (impacto), pouca dor no meio do arco; procurar sintomas ulnares (ELBOW18 cap. 30; AAOSCOT16 cap. 4).",
          "Dor em todo o arco = dano da superfície articular → desbridamento de osteófitos tende a falhar; pensar em procedimento de superfície (AAOSCOT16 cap. 4).",
          "TC 2D/3D para mapear osteófitos e corpos livres (ELBOW18 cap. 30; AAOSCOT16 cap. 4).",
        ],
      },
      {
        t: "Artrose primária — tratamento",
        itens: [
          "Conservador primeiro (ganhos cirúrgicos são modestos e temporários): AINE, infiltração intra-articular de corticoide, modificação de atividade (AAOSCOT16 cap. 4).",
          "Desbridamento artroscópico (artroplastia ulnoumeral artroscópica): remover osteófitos do coronoide, ponta e bordas medial/lateral do olécrano, limpar fossas, retirar corpos livres e ressecar a cápsula (deixar a cápsula sobre a área do NIP); liberar o ulnar in situ quando indicado (AAOSCOT16 cap. 4; ELBOW18 cap. 30).",
          "Aberto e artroscópico dão ganhos semelhantes de ADM e dor e taxas de complicação semelhantes; o risco neurológico não some nem com cirurgião experiente — maior em anatomia pós-traumática ou cirurgia prévia (AAOSCOT16 cap. 4).",
          "Preferir via aberta: material de síntese bloqueando, transposição prévia do ulnar (submuscular → sempre aberta), OH, consolidação viciosa (AAOSCOT16 cap. 4).",
          "Outerbridge-Kashiwagi: via com divisão do tríceps, fenestração da fossa olecraniana para acessar o compartimento anterior e desbridar a ponta do coronoide em flexão; incisões laterais/mediais adicionais se necessário (ELBOW18 cap. 30).",
          "Interlinha destruída (grave): sem dor, não operar; >70 anos e baixa demanda → ATC; jovem braçal com superfícies incongruentes → interposição biológica (ELBOW18 cap. 30).",
          "Complicações: OH no local dos osteófitos (pode exigir nova cirurgia), dor persistente, lesão de nervos ulnar/mediano/radial (AAOSCOT16 cap. 4).",
        ],
        figs: ["AAOSCOT16 Figura 4 (cap. 4)", "ELBOW18 Fig. 30.3"],
      },
      {
        t: "Artrite reumatoide e inflamatórias",
        itens: [
          "Com biológicos e DMARDs, menos destruição e pacientes mais ativos — a demanda sobre o cotovelo aumentou (AAOSCOT16 cap. 30).",
          "Fases iniciais (Larsen 1–2): sinovectomia (artroscópica/aberta) quando o controle clínico falha; formas iniciais podem causar instabilidade recorrente (ELBOW18 caps. 10 e 30; AAOSCOT16 cap. 17).",
          "Larsen 3 (estreitamento sem grandes defeitos) → interposição é possível; Larsen 4 (grande defeito/erosão) → interposição não recomendada; ATC (AAOSCOT16 cap. 30).",
          "Historicamente a principal indicação da ATC; sobrevida do implante melhor nos reumatoides de baixa demanda do que em pós-traumáticos/artrose (AAOSCOT16 cap. 18).",
          "Suspender imunossupressores antes da cirurgia conforme orientação reumatológica; risco de ferida e infecção maior (AAOSCOT16 caps. 18 e 20).",
        ],
      },
      {
        t: "Artroplastia de interposição",
        itens: [
          "Para paciente saudável, ativo, com perda de cartilagem, rigidez e dor incapacitante que exigirá carga moderada (ATC não tolera levantar >7–9 kg nem garante durabilidade >10 anos) (AAOSCOT16 cap. 30).",
          "Ideal: membro superior forte, artrite inflamatória controlada (Larsen 2–3) ou pós-traumática com osso subcondral íntegro; perda óssea cavitária subcondral piora o resultado (AAOSCOT16 cap. 30).",
          "Não queima pontes: ATC é possível após interposição falha; o contrário não (AAOSCOT16 cap. 30).",
          "Técnica (ELBOW18): liberação completa do complexo lateral/extensores para separar as superfícies, remodelar, cobrir tróclea e incisura sigmoide com membrana (fáscia lata, tendão de Aquiles) e fixador externo articulado por ≥2 meses. Objetivo: articulação estável, sem dor, com ~50° de arco para mais alguns anos de trabalho (ELBOW18 cap. 30).",
          "Expectativa: quase nunca extensão completa, nunca um cotovelo 'normal'; dor pode persistir nos primeiros 6 meses ou voltar; conversa franca e, se possível, conversar com outros operados (AAOSCOT16 cap. 30).",
          "Carga em varo com o ombro abduzido destrói a interposição se houver insuficiência lateral ou erosão medial (AAOSCOT16 cap. 30).",
        ],
        figs: ["AAOSCOT16 Figura 1 (cap. 30)", "ELBOW18 Fig. 30.4"],
      },
      {
        t: "Artroplastia total (ATC) — indicações e escolha do implante",
        itens: [
          "Indicações: artrite inflamatória com dor e rigidez; fratura cominutiva baixa do úmero distal em idoso de baixa demanda; pseudartrose; instabilidade; artrose pós-traumática ou primária terminal em idoso de baixa demanda após falha de liberação/desbridamento (AAOSCOT16 cap. 18; ELBOW18 cap. 30).",
          "Ligada semiconstrita ('dobradiça frouxa', alguns graus de folga em varo/valgo): mais usada e previsível; não depende de ligamentos (AAOSCOT16 cap. 18).",
          "Não ligada: exige colaterais competentes, osso das inserções, tríceps e braquial íntegros e articulação radiocapitelar restaurada; mais instabilidade e complicações sem ganho de sobrevida — usar modelo conversível ou ter outro sistema na sala (AAOSCOT16 caps. 17 e 18).",
          "Contraindicações: infecção ativa ou nos últimos 2 anos (salvo culturas e marcadores negativos), cobertura cutânea ruim, paciente jovem/ativo ou não aderente às restrições; não ligada também com instabilidade grosseira, osso deficiente e tríceps/braquial insuficientes (AAOSCOT16 caps. 17 e 18).",
          "Autor da AAOS adia ATC em artrose primária/pós-traumática até ≥60 anos; registro norueguês: pós-traumáticos têm mais falha precoce, independentemente do implante (AAOSCOT16 caps. 17 e 18).",
          "Informar: implante pode não durar além de 10–20 anos, revisão é menos previsível, infecção mais frequente que em quadril, joelho e ombro (AAOSCOT16 cap. 18).",
        ],
      },
      {
        t: "ATC — técnica (pontos-chave)",
        itens: [
          "Nervo ulnar: descomprimir do terço médio do úmero até o FUC, excisar o septo e transpor anteriormente; checar estabilidade e ausência de acotovelamento ao final (AAOSCOT16 cap. 18).",
          "Tríceps: abordagens que preservam o tríceps (paratricipitais) ou que o refletem; reflexão é obrigatória em revisão (AAOSCOT16 cap. 18).",
          "Cabeça do rádio: ressecar só se houver artrose radioulnar proximal; posicionamento anatômico medial e flange anterior evitam impacto da cabeça retida (AAOSCOT16 cap. 18).",
          "Preservar as colunas supracondilianas (ressecção intercondilar enfraquece o úmero distal) (AAOSCOT16 cap. 18).",
          "Cimentação moderna: restritores de cimento (ou plugue de osso esponjoso na ulna), cimento de baixa viscosidade com antibiótico, pistola com bico fino na ulna, flange anterior rente à cortical (AAOSCOT16 cap. 18).",
          "Pré-operatório: cultura nasal para estafilococo (descolonizar), hemograma; antibiótico profilático por 24 h (AAOSCOT16 cap. 18).",
        ],
        figs: ["AAOSCOT16 Figura 5 (cap. 18)"],
      },
      {
        t: "ATC — restrições e complicações",
        itens: [
          "Restrição definitiva de carga: AAOS 3–4 kg; ELBOW18 ≤2 kg; evitar tênis, golfe e impacto; evitar estresse em varo (tirar algo pesado da geladeira com braço abduzido) (AAOSCOT16 caps. 17 e 18; ELBOW18 cap. 19).",
          "Complicações mais comuns: problemas de ferida (pele fina, hematoma) e neurite ulnar (AAOSCOT16 cap. 18).",
          "Afrouxamento asséptico: dor inicialmente aos esforços que se torna constante; migração do componente; perda óssea progressiva → revisão urgente antes da fratura periprotética. Revisão exige instrumental específico, janelas ósseas, enxerto impactado, struts, compostos aloenxerto-prótese ou implante sob medida; ressecção e artrodese funcionam mal (AAOSCOT16 cap. 19).",
          "Hemiartroplastia: desgaste da cartilagem ulnar; ATC não ligada: instabilidade/maltracking; ATC ligada: desgaste de buchas (o desenho atual busca reduzi-lo) (AAOSCOT16 caps. 15, 17 e 18).",
        ],
      },
      {
        t: "Hemiartroplastia do úmero distal",
        itens: [
          "Alternativa à RAFI e à ATC em fratura articular irreconstruível (cominuição bicolunar sem estabilidade para ADM precoce, capítulo/tróclea irreconstruíveis, cisalhamento coronal com fratura transversal baixa), falha de síntese, pseudartrose/consolidação viciosa articular irreconstruível, necrose da tróclea e tumores — especialmente em pacientes ativos (AAOSCOT16 cap. 15).",
          "Vantagens: sem pseudartrose/perda de fixação, sem desgaste de polietileno, sem restrição vitalícia de carga, menos afrouxamento (AAOSCOT16 cap. 15).",
          "Pré-requisitos: côndilos/colunas, coronoide e cabeça do rádio íntegros ou reparáveis; LCU e LCL íntegros ou reparáveis. Planejar com TC e RX contralateral para dimensionar o carretel (AAOSCOT16 cap. 15).",
          "Contraindicações: infecção, estoque ósseo insuficiente, cobertura ruim, fratura instável de cabeça do rádio/coronoide, incisura sigmoide não anatômica (deformidade em 'rabo de peixe'); relativa: cartilagem lesada da cabeça do rádio/incisura (AAOSCOT16 cap. 15).",
          "Resultados: séries pequenas; boa ADM e dor baixa no trauma; maus resultados na AR (rigidez, instabilidade). Desgaste da cartilagem ulnar comum e progressivo com o tempo, associado a mais dor (AAOSCOT16 cap. 15).",
        ],
        figs: ["AAOSCOT16 Figura 1 (cap. 15)"],
      },
      {
        t: "Artroplastia radiocapitelar",
        itens: [
          "Indicação rara: artrose radiocapitelar isolada quando a ressecção da cabeça do rádio seria insuficiente ou deixaria instabilidade; LCL incompetente ou Essex-Lopresti crônico (sempre associada à reconstrução do LCL ou da membrana interóssea); sequela de fratura do capítulo (AAOSCOT16 cap. 16).",
          "Contraindicações: lesão que se estende à ulnoumeral, infecção, ligamentos laterais irreparáveis, desalinhamento entre diáfise/cabeça do rádio e capítulo (AAOSCOT16 cap. 16).",
          "Dor nos extremos sugere osteófitos (desbridar); dor em repouso sugere sinovite (sinovectomia); dor em todo o arco = superfície lesada. Alternativas: desbridamento, sinovectomia, interposição de ancôneo, ressecção da cabeça do rádio ou do capítulo — ressecar só com colaterais íntegros (AAOSCOT16 cap. 16).",
          "Resultados: séries de 3 a 43 pacientes, seguimento até ~7 anos, MEPS majoritariamente bom/excelente; evidência fraca (AAOSCOT16 cap. 16).",
        ],
      },
      {
        t: "Infecção da ATC",
        itens: [
          "Incidência 3–11% (× 1–2% em quadril/joelho). Fatores: AR e imunossupressão, cirurgias prévias, pele ruim, diabetes, idade e comorbidades (AAOSCOT16 cap. 20).",
          "Diagnóstico difícil: nenhum teste definitivo; testes do quadril/joelho são menos acurados no cotovelo. S. epidermidis (45%), S. aureus sensível (24%) e Cutibacterium (P. acnes) frequentes; 10% com cultura negativa; incubar culturas ≥14 dias (idealmente ~3 semanas); sonicação do implante é mais sensível; histologia em congelação sensível só ~50% (AAOSCOT16 cap. 20).",
          "Critérios dos autores para operar: deiscência, drenagem ou fístula; PCR elevada após 3 semanas sem outra causa; aspirado com >25.000 células/mm³ ou >75% de neutrófilos; >5 neutrófilos/campo na histologia; cultura positiva (AAOSCOT16 cap. 20).",
          "Desbridamento com retenção do implante: aceitável só em infecção aguda (<3 semanas da cirurgia) ou hematogênica; reinfecção alta com S. epidermidis (AAOSCOT16 cap. 20).",
          "Padrão para infecção crônica: revisão em dois tempos — retirada de implante e cimento, desbridamento, espaçador com antibiótico, antibiótico; reimplante só com erradicação comprovada, estoque ósseo e partes moles adequados (AAOSCOT16 cap. 20).",
          "Clínica de infecção com culturas negativas: a literatura apoia dois tempos (AAOSCOT16 cap. 20).",
          "Alternativas: artroplastia de ressecção (idosos, baixa demanda, osso/partes moles ruins, alto risco de reinfecção), artrodese (raramente), supressão antibiótica crônica para quem não tolera cirurgia (AAOSCOT16 cap. 20).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Limite de carga após ATC",
        texto: "AAOSCOT16 recomenda restrição vitalícia de 3–4 kg (e reconhece que muitos não cumprem); ELBOW18 orienta não levantar mais de 2 kg. Ambos concordam em evitar esportes de impacto e cargas repetitivas.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
      {
        tipo: "diverge",
        tema: "ATC ligada × não ligada",
        texto: "Hastings (AAOSCOT16 cap. 18) considera que os implantes não ligados têm mais complicações sem ganho de sobrevida; King/O'Driscoll (AAOSCOT16 cap. 17) defendem a não ligada em pacientes mais jovens pelo potencial teórico de menos afrouxamento, com implante conversível disponível.",
        fontes: ["AAOSCOT16"],
      },
      {
        tipo: "concorda",
        tema: "Desbridamento aberto × artroscópico na artrose primária",
        texto: "Resultados semelhantes de ADM, dor e complicações; a escolha depende da anatomia, do material de síntese, do nervo ulnar e da experiência do cirurgião.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
    ],
    manejo: [
      "Defina onde dói: extremos do arco (osteófitos/impacto) × todo o arco (superfície destruída) × repouso (sinovite).",
      "RX + TC 3D; examine e documente o nervo ulnar.",
      "Comece com AINE, infiltração e adaptação de atividade.",
      "Artrose com interlinha preservada e bloqueio: desbridamento artroscópico ou aberto (OK), com neurólise ulnar se sintomas ou ganho grande de flexão.",
      "Interlinha destruída: jovem/ativo → interposição; idoso de baixa demanda → ATC semiconstrita.",
      "AR: controle reumatológico; sinovectomia nas fases iniciais; Larsen 4 → ATC.",
      "Antes da ATC: excluir infecção, descolonizar, planejar nervo ulnar e tríceps; explicar restrição vitalícia de carga.",
      "Dor nova numa ATC: PCR/VHS, aspiração, RX seriado; suspeita de infecção → abordagem cirúrgica (em geral dois tempos).",
    ],
    orientacoes: {
      conservador: [
        "Evitar cargas repetitivas e ferramentas vibratórias; manter o arco com alongamentos suaves.",
        "AINE por períodos curtos; infiltração para crises (AAOSCOT16 cap. 4).",
      ],
      posop: [
        "Desbridamento artroscópico (AAOS): alta no mesmo dia, uso nas AVDs; alongamento ativo autoassistido a partir do 2º dia; se arco ≥45° no 2º dia, órtese articulada estática progressiva; dor que impede exercícios → cateter e CPM por 48 h; manipulação sob anestesia só em 2–3 semanas se a evolução for lenta (raramente útil após 1 mês) (AAOSCOT16 cap. 4).",
        "ATC (AAOS): drenos ~48 h; ADM ativa a partir do 3º–5º dia se a ferida estiver seca; se o tríceps foi desinserido, extensão ativa só por gravidade e passiva, sem extensão contra resistência (levantar da cadeira) até 6 semanas; tala noturna em extensão; uso leve e fortalecimento a partir de 6 semanas (AAOSCOT16 cap. 18).",
        "ATC (ELBOW18): crioterapia e ADM autoassistida desde o 1º dia; órtese por 4–6 semanas; meta de ~100° de flexão na 1ª semana e +10°/semana; CPM 2×/dia por 20 min se usada; fase tardia a partir de 20–30 dias; reforço do tríceps progressivo a partir da 6ª–10ª semana (ELBOW18 cap. 19).",
        "Hemiartroplastia/interposição: seguir a proteção ligamentar do caso; interposição com fixador articulado por ≥2 meses (ELBOW18 cap. 30).",
      ],
      fisioterapia: [
        "Priorizar extensores (tríceps e ancôneo) como estabilizadores após ATC (ELBOW18 cap. 19).",
        "Propriocepção; evitar exercícios de força com cargas que gerem alavanca em varo/valgo (ELBOW18 cap. 19).",
      ],
      pode: [
        "AVDs leves, natação leve e caminhada após ATC consolidada.",
        "Carregar objetos leves junto ao corpo.",
      ],
      naoPode: [
        "Após ATC: levantar mais que o limite combinado (2–4 kg), tênis, golfe, martelar, apoiar o peso do corpo no braço.",
        "Infiltração na articulação com prótese.",
        "Retardar a investigação de ferida que drena após ATC.",
      ],
    },
    fontes: [
      { f: "AAOSCOT16", ref: "cap. 4 (Arthroscopic Management of Osteoarthritis of the Elbow)" },
      { f: "AAOSCOT16", ref: "cap. 15 (Distal Humeral Hemiarthroplasty)" },
      { f: "AAOSCOT16", ref: "cap. 16 (Radiocapitellar Prosthetic Arthroplasty)" },
      { f: "AAOSCOT16", ref: "cap. 17 (Unlinked Total Elbow Arthroplasty)" },
      { f: "AAOSCOT16", ref: "cap. 18 (Linked Total Elbow Arthroplasty)" },
      { f: "AAOSCOT16", ref: "cap. 19 (Revision TEA for Aseptic Loosening)" },
      { f: "AAOSCOT16", ref: "cap. 20 (Management of the Infected TEA)" },
      { f: "AAOSCOT16", ref: "cap. 30 (Interposition Arthroplasty for the Elbow)" },
      { f: "ELBOW18", ref: "cap. 19 (Rehabilitation After Elbow Prosthesis)" },
      { f: "ELBOW18", ref: "cap. 30 (Elbow Stiffness — artrose)" },
    ],
  },

  // ───────────────────────── NEUROPATIAS DO COTOVELO ─────────────────────────
  {
    id: "oc-nervo-ulnar",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Cotovelo — nervos",
    titulo: "Síndrome do túnel cubital e neuropatias do cotovelo",
    resumo:
      "A síndrome do túnel cubital é a segunda neuropatia compressiva mais comum do membro superior: parestesia no 4º–5º dedos e no dorso ulnar da mão, depois perda de força de preensão, Froment, atrofia e garra. Confirmar com ENMG. Descompressão in situ para compressões leves/moderadas com nervo estável; transposição anterior (subcutânea ou submuscular) se nervo instável, leito alterado, pós-trauma ou recidiva. No lado radial, distinguir síndrome do túnel radial (dor sem déficit) da síndrome do NIP (paresia dos extensores); no mediano, a síndrome do pronador.",
    tags: ["túnel cubital", "nervo ulnar", "Osborne", "McGowan", "descompressão in situ", "transposição anterior", "submuscular", "epicondilectomia medial", "subluxação do nervo ulnar", "túnel radial", "NIP", "arcada de Fröhse", "síndrome do pronador", "nervo mediano"],
    secoes: [
      {
        t: "Anatomia e pontos de compressão do nervo ulnar",
        itens: [
          "C8–T1, ramo terminal do fascículo medial; no braço passa posterior ao septo intermuscular medial e entra no sulco retroepicondiliano (ELBOW18 cap. 25).",
          "Túnel cubital: assoalho = cápsula posteromedial e feixe anterior/posterior do LCU; teto = ligamento de Osborne (do olécrano ao epicôndilo medial); distalmente, entre as duas cabeças do FUC e sob sua aponeurose profunda (ELBOW18 cap. 25).",
          "Pontos de compressão: septo intermuscular medial (e arcada de Struthers, quando presente), sulco do epicôndilo, ligamento de Osborne/músculo ancôneo epitroclear, aponeurose entre as cabeças do FUC (local mais comum: porção distal), e saída pela aponeurose flexopronadora profunda (ELBOW18 cap. 25; AAOSCOT16 cap. 22).",
          "A flexão reduz o espaço no túnel e traciona o nervo; osteófitos mediais comprimem por dentro (sintomas na hiperflexão com pronação) (ELBOW18 cap. 25).",
          "Fibras para intrínsecos e sensitivas são superficiais; as do FUC e FPD do 4º–5º são profundas — explica a relativa preservação do FUC/FPD na compressão no cotovelo (ELBOW18 cap. 25).",
          "Causas: idiopática (a maioria), cúbito valgo, nervo instável (luxa na flexão), Osborne espesso, ancôneo epitroclear, cabeça medial do tríceps proeminente (snapping triceps), artrose, trauma, instabilidade em valgo no atleta; diabetes, hipotireoidismo e insuficiência renal aumentam a vulnerabilidade (ELBOW18 cap. 25).",
          "Variação de Martin-Gruber (anastomose mediano–ulnar) em 14–34% (ELBOW18 cap. 25).",
        ],
        figs: ["ELBOW18 Fig. 25.1", "ELBOW18 Fig. 25.4"],
      },
      {
        t: "Quadro clínico e exame",
        itens: [
          "Início: parestesias no 4º–5º dedos, raramente noturnas, pouca dor. Hipoestesia no dorso ulnar da mão distingue lesão no cotovelo da compressão no canal de Guyon (o ramo dorsal sai 4–6 cm proximal ao pisiforme) (ELBOW18 cap. 25).",
          "Motor: perda da 'pega de força' (abrir pote, girar maçaneta), dedo mínimo abduzido (Wartenberg), Froment, atrofia do 1º interósseo dorsal e depois dos intrínsecos (poupa a eminência tenar), garra do 4º–5º (ELBOW18 cap. 25; AAOSCOT16 cap. 22).",
          "Quantificar sensibilidade com discriminação de dois pontos e monofilamentos de Semmes-Weinstein (AAOSCOT16 cap. 22).",
          "Provocativos: Tinel (sens. 54–70%, esp. 53–99%) e teste de flexão do cotovelo (1–3 min) são os mais recomendados; rotação interna do ombro e scratch collapse como complementos (ELBOW18 cap. 4).",
          "Sempre pesquisar subluxação do nervo e ressalto da cabeça medial do tríceps (palpar da flexão para a extensão contra resistência); duplo estalo = nervo + tríceps (ELBOW18 caps. 4 e 25).",
          "Pós-trauma: dor no trajeto e parestesias na flexão podem limitar a flexão a ~90° mesmo sem sinais distais (AAOSCOT16 cap. 22).",
          "Diferenciais: radiculopatia C8, desfiladeiro torácico, Guyon, siringomielia (ELBOW18 cap. 25).",
        ],
        figs: ["ELBOW18 Fig. 4.14"],
      },
      {
        t: "Classificação de gravidade e exames",
        tabela: {
          cab: ["Grau (McGowan)", "Achados"],
          linhas: [
            ["I — leve", "Parestesias intermitentes e hipoestesia leve; sem fraqueza objetiva"],
            ["II — moderado", "Fraqueza dos intrínsecos sem atrofia; alteração sensitiva mais consistente"],
            ["III — grave", "Atrofia e paralisia dos intrínsecos; perda importante da discriminação de dois pontos; pode haver garra"],
          ],
        },
        texto: "Classificação consagrada, não detalhada nas fontes; AAOSCOT16 cap. 22 lembra que, entre os vários sistemas, a marca da neuropatia avançada é atrofia + fraqueza + perda importante da discriminação de dois pontos. ENMG: velocidade de condução motora <40 m/s através do cotovelo confirma a compressão; localiza a lesão e quantifica a denervação (ELBOW18 cap. 25). US mostra espessamento/edema do nervo e luxação dinâmica; RM mostra edema muscular de denervação (ELBOW18 caps. 6 e 7). RX se suspeita de artrose, valgo ou sequela de fratura.",
        figs: ["ELBOW18 Fig. 6.36"],
      },
      {
        t: "Tratamento conservador",
        itens: [
          "Evitar flexão prolongada do cotovelo durante o dia e apoio direto sobre o sulco; órtese noturna em semiextensão; suspender exercícios de fortalecimento do tríceps (AAOSCOT16 cap. 22).",
          "Acalma o nervo, mas não há prova de que modifique a doença; deslizamento neural sem eficácia comprovada; gabapentina noturna em baixa dose às vezes usada na dor (off-label, sem evidência) (AAOSCOT16 cap. 22).",
          "Indicado em formas leves (grau I) e intermitentes; déficit motor, atrofia ou falha do conservador → cirurgia.",
        ],
      },
      {
        t: "Cirurgia — escolha da técnica",
        tabela: {
          cab: ["Técnica", "Quando", "Prós / contras"],
          linhas: [
            ["Descompressão in situ", "Compressão leve/moderada por Osborne, ancôneo epitroclear ou aponeurose do FUC, com nervo estável e leito normal", "Simples, preserva vascularização. Não indicada em recidiva ou deformidade anatômica. Liberar só o 'teto', sem soltar o nervo do assoalho (evita instabilidade)"],
            ["Transposição subcutânea", "Nervo instável/subluxante, leito alterado (artrose, sequela de fratura), após trauma/síntese; padrão ortopédico", "Fácil de reencontrar em reoperação; nervo mais superficial e sujeito a microtrauma e fibrose; menos complicações e, em alguns estudos, mais recidiva"],
            ["Transposição submuscular", "Neuropatia avançada (atrofia, fraqueza, 2PD >15 mm), pacientes muito magros, revisão após in situ ou subcutânea; padrão neurocirúrgico", "Nervo protegido e bem vascularizado; exige desinserir e reinserir a massa flexopronadora, imobilização (~20 dias) e risco de rigidez; contraindicada com instabilidade em valgo; contraindica relativamente o portal anteromedial em artroscopias futuras"],
            ["Epicondilectomia medial", "Alternativa à transposição quando há nervo subluxante ou compressão pelo epicôndilo", "Não abordada nas fontes; risco de lesar a origem do LCU se a ressecção for excessiva"],
          ],
        },
        texto: "Fontes: ELBOW18 cap. 25; AAOSCOT16 cap. 22.",
      },
      {
        t: "Técnica — pérolas",
        itens: [
          "Incisão: posterior ao epicôndilo se for transpor; anterior (em arco) se for só descomprimir, para a cicatriz não ficar sobre o nervo; proteger os ramos do nervo cutâneo medial do antebraço, que cruzam a fáscia distal ao epicôndilo (ELBOW18 cap. 25; AAOSCOT16 cap. 22).",
          "Em revisão, achar o nervo proximal à cicatriz e dissecar de proximal para distal (ELBOW18 cap. 25; AAOSCOT16 cap. 22).",
          "Preservar a vascularização: artéria colateral ulnar superior acompanha o nervo; a colateral ulnar inferior atravessa o septo ~25 mm proximal ao epicôndilo — manter os vasos longitudinais com o nervo na dissecção circunferencial (AAOSCOT16 cap. 22; ELBOW18 cap. 25).",
          "Abrir o Osborne e as duas cabeças do FUC com as fáscias superficial e profunda, ficando posterior ao nervo (os ramos para o FUC, 1 a 6, saem anteriormente) (ELBOW18 cap. 25).",
          "Na transposição: liberar ~15 cm, ressecar completamente o septo intermuscular medial (evita acotovelamento proximal) e abrir a aponeurose do FUC distal (acotovelamento distal); retalho de fáscia flexopronadora para o nervo não voltar na extensão (subcutânea) (ELBOW18 cap. 25; AAOSCOT16 cap. 22).",
          "Ao final, testar a estabilidade do nervo em flexão; se ainda subluxar após descompressão, transpor (AAOSCOT16 cap. 22).",
          "Snapping triceps: remodelar/reposicionar a cabeça medial do tríceps e tratar o nervo (transpor se continuar instável) (ELBOW18 cap. 25).",
        ],
        figs: ["AAOSCOT16 Figura 3 (cap. 22)", "ELBOW18 Fig. 25.5"],
      },
      {
        t: "Neuropatia ulnar pós-traumática e iatrogênica",
        itens: [
          "O nervo deve ser identificado e protegido em fraturas do úmero distal, coronoide e cirurgias mediais; não há consenso sobre transpor rotineiramente o nervo assintomático na fixação aguda; disfunção pré-operatória justifica transposição; em revisões (pseudartrose) a transposição é rotineira (AAOSCOT16 cap. 22).",
          "Déficit importante após cirurgia em que o nervo não foi visualizado por completo → considerar exploração imediata. Piora subaguda/crônica após trauma/cirurgia sem transposição → ENMG e cirurgia (AAOSCOT16 cap. 22).",
          "Contraindicação relativa: disfunção após cirurgia em que o nervo foi visto íntegro e transposto (provável contusão/tração/isquemia transitória) (AAOSCOT16 cap. 22).",
          "Neuropatia avançada e crônica (denervação, perda completa da 2PD): melhora limitada — dor melhora, intrínsecos e sensibilidade podem não voltar; melhor prognóstico se recente e paciente jovem. Trauma prévio aumenta insatisfação/reoperação após descompressão (AAOSCOT16 cap. 22).",
          "Sem solução local: transferência do nervo interósseo anterior para o ramo motor do ulnar ou transferências tendíneas contra a garra/para a pinça (AAOSCOT16 cap. 22).",
        ],
      },
      {
        t: "Nervo radial — túnel radial × síndrome do NIP",
        tabela: {
          cab: ["", "Síndrome do túnel radial", "Síndrome do NIP"],
          linhas: [
            ["Local", "Túnel radial mais proximal: borda do ERCC, vasos recorrentes radiais ('leash of Henry'), faixas fibrosas", "Arcada de Fröhse (2/3 dos casos; fibrosa em ~30% da população), interior do supinador; lipoma, sinovite, fibrose pós-cirurgia da cabeça do rádio"],
            ["Clínica", "Dor lateral/antebraço tipo cãibra, irradiada até o 3º dedo, sem déficit motor ou sensitivo; piora com atividade ('claudicação neural'; pilotos de moto)", "Paresia/paralisia da extensão MF dos dedos e do polegar; punho estende com desvio radial (ERCL/ERCC/braquiorradial preservados); dor variável; sem déficit sensitivo"],
            ["Exame", "Dor à palpação 4–6 cm distal ao epicôndilo (sobre o supinador), supinação resistida com cotovelo a 90°, extensão resistida do 3º dedo", "Força de extensores; diferencial com ruptura tendínea (paralisia parcial) e radiculopatia (sem alteração sensitiva aqui)"],
            ["ENMG", "Geralmente normal", "Confirma e mostra gravidade da denervação"],
            ["Relação com epicondilite", "Coexiste em ~5%; muitas 'epicondilites refratárias' são túnel radial", "—"],
          ],
        },
        texto: "Fontes: ELBOW18 caps. 4, 25 e 26; AAOSCOT16 cap. 11. Cirurgia: incisão em S anterolateral; achar o ramo sensitivo superficial e o tronco entre braquiorradial e braquial; liberar faixas, alças vasculares e borda do ERCC; no NIP, abrir a arcada de Fröhse e seguir até a trifurcação; manipular o NIP distal só se necessário (piora transitória da força) (ELBOW18 cap. 25).",
        figs: ["ELBOW18 Fig. 25.11", "ELBOW18 Fig. 25.12", "ELBOW18 Fig. 25.13"],
      },
      {
        t: "Nervo mediano — síndrome do pronador",
        itens: [
          "Locais: ligamento/arcada de Struthers (acima do cotovelo), lacerto fibroso hipertrófico, entre as cabeças do pronador redondo (mais comum) e arcada do flexor superficial dos dedos (ELBOW18 cap. 25).",
          "Pronação aperta o canal do pronador (de tubular para 'fita'); hipertrofia por esporte (ciclistas, tenistas) (ELBOW18 cap. 25).",
          "Clínica: dor vaga no antebraço proximal, parestesias nos três primeiros dedos com Phalen negativo, Tinel sobre o pronador; envolvimento do FPL e FPD do 2º–3º (teste do 'círculo'/OK) e do pronador quadrado — nunca presentes na síndrome do túnel do carpo (ELBOW18 cap. 25).",
          "Localização pela dor: pronação resistida com extensão do cotovelo → pronador; flexão resistida do FSD → arcada do FSD; flexão + supinação resistidas → lacerto fibroso. Pronador redondo comprometido sugere compressão mais proximal (Struthers/lacerto). ENMG pode ser normal nas formas moderadas (ELBOW18 cap. 25).",
          "Diferenciais: desfiladeiro torácico, radiculopatia C5–C6/C6–C7, siringomielia (ELBOW18 cap. 25).",
          "Cirurgia: incisão em Z volar, explorar do lacerto à arcada do FSD, seguir o NIA ~2 cm além da arcada; evitar desinserção parcial do pronador superficial (fibrose e recidiva) (ELBOW18 cap. 25).",
        ],
        figs: ["ELBOW18 Fig. 25.7", "ELBOW18 Fig. 25.10"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Transposição subcutânea × submuscular",
        texto: "ELBOW18 descreve a preferência ortopédica pela subcutânea e neurocirúrgica pela submuscular, citando menos complicações porém mais recidiva com a subcutânea; AAOSCOT16 (Calfee) usa subcutânea na maioria e submuscular em neuropatia avançada, pacientes magros e revisões.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "diverge",
        tema: "In situ × transposição no túnel cubital idiopático",
        texto: "As fontes reservam a descompressão in situ para casos leves/moderados com nervo estável. Ensaios randomizados e metanálises posteriores mostram resultados semelhantes entre in situ e transposição no túnel cubital idiopático, com menos complicações (infecção de ferida) na in situ — que hoje é a primeira escolha quando o nervo é estável, inclusive por via endoscópica.",
        fontes: ["ELBOW18", "AAOSCOT16"],
      },
      {
        tipo: "concorda",
        tema: "Túnel radial × epicondilite",
        texto: "AAOSCOT16 e ELBOW18 alertam que a síndrome do túnel radial imita a epicondilite lateral refratária; a dor é mais distal (sobre o supinador) e a cirurgia no epicôndilo não resolve.",
        fontes: ["AAOSCOT16", "ELBOW18"],
      },
    ],
    manejo: [
      "Parestesia no 4º–5º dedos: examine dorso ulnar da mão (cotovelo × Guyon), intrínsecos (Froment, 1º interósseo), Tinel e teste de flexão.",
      "Palpe a estabilidade do nervo e o tríceps medial da flexão para a extensão; procure cúbito valgo, artrose ou sequela de fratura (RX).",
      "Classifique a gravidade (leve × fraqueza × atrofia) e peça ENMG.",
      "Leve: órtese noturna em semiextensão, evitar flexão prolongada e apoio no cotovelo; reavaliar em 6–12 semanas.",
      "Déficit motor, atrofia ou falha: cirurgia — in situ se nervo estável e leito normal; transposição se instável, leito alterado ou revisão.",
      "Dor lateral sem déficit, mais distal que o epicôndilo: túnel radial. Paresia de extensores dos dedos: NIP — ENMG e imagem (lipoma).",
      "Parestesia nos três primeiros dedos com Phalen negativo e dor no antebraço proximal: síndrome do pronador.",
      "Após cirurgia de cotovelo com déficit ulnar novo e nervo não visualizado: explore cedo.",
    ],
    orientacoes: {
      conservador: [
        "Órtese noturna com cotovelo em ~30–45° de flexão (semiextensão); toalha enrolada no braço é alternativa caseira.",
        "Evitar apoiar o cotovelo na mesa/janela do carro e falar ao celular com o cotovelo dobrado por muito tempo.",
        "Suspender exercícios de tríceps e flexão sustentada do cotovelo (AAOSCOT16 cap. 22).",
      ],
      posop: [
        "AAOS: tala a 90° (se usada) até ~10 dias; retirar pontos e iniciar ADM ativa completa; após submuscular, evitar carga pesada e preensão forte por algumas semanas, com órtese removível de punho como lembrete; fisioterapia formal raramente necessária (AAOSCOT16 cap. 22).",
        "Submuscular: imobilização de cerca de 20 dias (risco de rigidez) (ELBOW18 cap. 25).",
        "NIP/túnel radial e pronador: mobilização precoce conforme a ferida; força progressiva após 3–4 semanas.",
      ],
      fisioterapia: [
        "ADM ativa precoce do cotovelo, punho e dedos; dessensibilização da cicatriz.",
        "Fortalecimento de intrínsecos e preensão quando houver reinervação.",
      ],
      pode: [
        "Uso leve da mão desde o pós-operatório imediato.",
        "Digitar e escrever com o cotovelo apoiado em extensão parcial.",
      ],
      naoPode: [
        "Flexão sustentada do cotovelo e pressão direta sobre o sulco ulnar.",
        "Transposição submuscular em cotovelo com instabilidade em valgo.",
        "Portal anteromedial às cegas em artroscopia após transposição prévia do ulnar.",
      ],
    },
    fontes: [
      { f: "ELBOW18", ref: "cap. 25 (Peripheral Nerve Entrapment Syndromes at the Elbow)" },
      { f: "ELBOW18", ref: "cap. 4 (Clinical Examination)" },
      { f: "ELBOW18", ref: "caps. 6 e 7 (US e RM)" },
      { f: "AAOSCOT16", ref: "cap. 22 (Ulnar Neuropathy)" },
      { f: "AAOSCOT16", ref: "cap. 11 (Lateral and Medial Epicondylitis — túnel radial)" },
      { f: "ELBOW18", ref: "cap. 26 (Epicondylitis — túnel radial)" },
    ],
  },
];
