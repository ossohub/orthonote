import type { TemaRegiao } from "../types";

// Aba Ortopedia — Avaliação; Menisco e cartilagem (parte 1).
// Texto em palavras próprias; números apenas quando presentes na fonte citada.

export const JOELHO_ORTO_1: TemaRegiao[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. EXAME CLÍNICO E IMAGEM
  // ─────────────────────────────────────────────────────────────
  {
    id: "j-exame-imagem",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Avaliação",
    titulo: "Exame clínico e imagem do joelho",
    resumo:
      "Roteiro do exame do joelho para o subespecialista: história dirigida, inspeção, ADM, derrame e manobras ligamentares, meniscais e patelofemorais com o que cada uma sugere. Em seguida, as incidências radiográficas e medidas que mudam conduta, as sequências e os achados de RM que importam, e quando pedir TC ou US. A imagem confirma a hipótese clínica; não a substitui.",
    tags: [
      "exame físico", "Lachman", "pivot shift", "gaveta posterior", "dial test", "McMurray", "Thessaly",
      "apreensão patelar", "Rosenberg", "Merchant", "panorâmica", "Insall-Salvati", "Caton-Deschamps",
      "RM", "edema ósseo", "TC", "ultrassonografia",
    ],
    secoes: [
      {
        t: "Anamnese dirigida",
        itens: [
          "Idade, demanda esportiva/profissional, lado dominante, cirurgias e infiltrações prévias (tipo, número, resposta), fisioterapia já feita.",
          "Mecanismo: entorse com pé fixo e pivô, contato direto, hiperextensão, valgo/varo forçado, sobrecarga repetitiva. Pergunte por estalo audível.",
          "Derrame: imediato (horas) sugere hemartrose — pense em LCA, fratura osteocondral ou luxação patelar; tardio (dia seguinte) é mais típico de lesão meniscal ou sinovite.",
          "Diferencie bloqueio verdadeiro (perda súbita de extensão, que destrava com manipulação — alça de balde, corpo livre) de pseudobloqueio por dor/derrame.",
          "Falseio: em pivô (instabilidade rotatória/LCA) versus ao descer escada ou agachar (patelofemoral, inibição do quadríceps).",
          "Localização da dor (anterior, medial, lateral, posterior; focal ou difusa), dor noturna/em repouso (pense em osteonecrose, tumor, infecção) e fatores de piora.",
          "Contexto médico-legal, afastamento do trabalho e ganho secundário influenciam a resposta ao tratamento.",
        ],
      },
      {
        t: "Inspeção, marcha e alinhamento",
        itens: [
          "Marcha: antálgica (fase de apoio curta), com joelho fletido (contratura em flexão), evitação do quadríceps, impulso (thrust) em varo na fase de apoio — sugere insuficiência do canto posterolateral (CPL) ou varo dinâmico.",
          "Alinhamento clínico em pé com goniômetro centrado na patela dá o eixo anatômico; o eixo mecânico só é medido na panorâmica com carga.",
          "Ângulo Q (EIAS–centro da patela–TAT), medido em pé com quadril e joelho estendidos; diminui quando o joelho flete (rotação interna da tíbia). Valores de referência variam entre as fontes (ver Divergências).",
          "Atrofia do quadríceps/vasto medial oblíquo: confirme com perimetria da coxa a distância fixa acima da patela, comparando com o lado oposto.",
          "Edema pré-patelar (bursite), cicatrizes, deformidade, obliquidade pélvica, discrepância de comprimento e pé (plano-valgo, cavo-varo).",
        ],
        figs: ["INSALL Fig. 3.1", "INSALL Fig. 3.3", "OPTEC Fig. 1.1"],
      },
      {
        t: "ADM e derrame",
        texto:
          "Registre extensão (0° = neutro; hiperextensão com sinal negativo) e flexão, ativa e passiva, comparando com o contralateral. A OPTEC cita 0–135° como arco normal. Déficit de extensão: bloqueio mecânico (alça de balde, corpo livre, ciclope), contratura ou fraqueza/insuficiência do aparelho extensor (déficit ativo com passivo normal). Déficit de flexão: derrame, dor ou contratura em extensão.",
        tabela: {
          cab: ["Grau (INSALL)", "Achado após ordenhar a bolsa suprapatelar"],
          linhas: [
            ["1", "Apenas onda líquida visível"],
            ["2", "Patela levemente elevada"],
            ["3", "Patela flutuante (rechaço)"],
            ["4", "Derrame tenso; não se consegue comprimir a patela contra a tróclea"],
          ],
        },
        figs: ["INSALL Fig. 3.6"],
      },
      {
        t: "Manobras ligamentares — o que cada uma indica",
        texto:
          "Gradue a abertura/translação e, principalmente, a qualidade do ponto final (firme × ausente). Sempre compare com o outro joelho: há frouxidão fisiológica.",
        tabela: {
          cab: ["Manobra", "Como", "Sugere"],
          linhas: [
            ["Lachman", "20–30° de flexão, tração anterior da tíbia com fêmur estabilizado", "Insuficiência do LCA (teste mais sensível no consultório); OPTEC gradua 1 (1–5 mm), 2 (6–10 mm), 3 (>10 mm)"],
            ["Gaveta anterior", "90° de flexão, rotação neutra", "LCA; falso-positivo se a tíbia estava posteriorizada (LCP) — reduza antes"],
            ["Pivot shift", "Extensão → flexão com valgo, rotação interna e carga axial; redução por volta de 30°", "Instabilidade rotatória anterolateral (LCA ± estruturas anterolaterais); Jakob: 1 deslize, 2 ressalto, 3 travamento. Difícil no joelho agudo sem anestesia"],
            ["Jerk / Losee", "Flexão → extensão com valgo e rotação (interna no jerk; externa→interna no Losee)", "Mesma instabilidade anterolateral"],
            ["Gaveta posterior", "90°, força posterior; referência é o degrau entre platô medial e côndilo medial", "LCP: grau 1 tíbia ainda anterior ao côndilo; 2 nivelada; 3 posterior ao côndilo (sugere lesão capsular/multiligamentar)"],
            ["Sag posterior / quadríceps ativo", "90° de flexão; contração do quadríceps com pé fixo", "Queda posterior da tíbia que se reduz com a contração = insuficiência do LCP"],
            ["Estresse em valgo", "0° e 30°", "Abertura só a 30° = LCM; abertura a 0° = LCM + cápsula posteromedial ± cruzados"],
            ["Estresse em varo", "0° e 30°", "Abertura só a 30° = LCL; abertura a 0° = LCL + CPL ± cruzados"],
            ["Dial test", "Prono ou supino, rotação externa a 30° e 90°, comparando lados", "Aumento só a 30° = CPL; só a 90° = LCP; em ambos = CPL + LCP; também pode refletir lesão medial"],
            ["Slocum", "Gaveta anterior a 90° com tíbia em rotação externa", "Aumento em relação à gaveta neutra = cápsula posteromedial"],
            ["Recurvato-rotação externa", "Elevação do membro pelo hálux, joelho estendido", "Hiperextensão com rotação externa = CPL"],
            ["Pivot shift reverso", "Flexão → extensão com rotação externa e valgo", "Redução súbita da tíbia lateral = CPL (comparar lados)"],
            ["Artrômetro (KT-1000/2000)", "Translação anterior a 30°", "Diferença lado a lado ≥3 mm é significativa (OPTEC)"],
          ],
        },
        figs: ["INSALL Fig. 3.18", "INSALL Fig. 3.22", "INSALL Fig. 3.26", "OPTEC Fig. 1.16"],
      },
      {
        t: "Manobras meniscais",
        itens: [
          "Dor à palpação da interlinha é o achado isolado mais útil; procure também cisto parameniscal (abaulamento na interlinha) e cisto poplíteo.",
          "McMurray: flexão máxima → extensão com rotação da tíbia (externa para o medial, interna para o lateral); estalo/dor na interlinha. Estalo logo no início da flexão sugere corno posterior.",
          "Thessaly: apoio monopodal a cerca de 20° de flexão girando o tronco; dor ou sensação de travamento na interlinha.",
          "Apley: compressão dolorosa e distração menos dolorosa sugerem menisco; se ambas doem igual, pense em superfície articular (artrose).",
          "Steinmann secundário: o ponto doloroso migra para trás com a flexão e para frente com a extensão = menisco; ponto fixo = lesão articular.",
          "Bragard: dor na interlinha medial aumenta com rotação externa + extensão (o menisco vem para frente, sob o dedo).",
          "Agachamento profundo/marcha de pato: carga nos cornos posteriores.",
          "Helfet: útil só no joelho bloqueado — a TAT não roda externamente na extensão terminal.",
          "Em criança/adolescente com dor no joelho, examine sempre o quadril.",
        ],
        figs: ["INSALL Fig. 3.14", "INSALL Fig. 3.15", "OPTEC Fig. 1.18"],
      },
      {
        t: "Exame patelofemoral",
        itens: [
          "Trajeto patelar ativo (sentado, flexão 90° → extensão): sinal do J = lateralização excessiva na extensão terminal (displasia, patela alta, insuficiência medial).",
          "Palpação das facetas, polos, retináculos e TAT com o joelho a ~30° (a patela só encaixa na tróclea após o início da flexão). Compressão patelar em extensão é pouco confiável (pinça sinóvia) e não é recomendada pelo INSALL.",
          "Dor à extensão resistida e ao semiagachamento = sobrecarga condral patelofemoral.",
          "Inclinação passiva em extensão: não chegar à horizontal = retináculo lateral tenso; correção exagerada (>15°, OPTEC) = retináculo frouxo ou liberação lateral prévia.",
          "Deslizamento em quadrantes a 20–30°: normal até 2 quadrantes; ≤1 medial = retináculo lateral tenso; ≥3 = restrições incompetentes.",
          "Apreensão a 20–30° com translação lateral: instabilidade lateral. Apreensão medial é rara e quase sempre iatrogênica (liberação lateral excessiva).",
          "Perfil rotacional em prono: rotação interna do quadril que excede a externa em mais de 30° é patológica (INSALL); ângulo coxa-pé. Anteversão femoral + torção tibial externa = mau alinhamento rotacional.",
        ],
        figs: ["INSALL Fig. 3.10", "INSALL Fig. 3.11", "INSALL Fig. 3.12", "INSALL Fig. 3.13"],
      },
      {
        t: "Exame regional complementar",
        itens: [
          "Quadril: ADM, dor na rotação interna/impacto, teste de Stinchfield — dor referida ao joelho é armadilha clássica.",
          "Coluna lombar: dor, déficit neurológico, Lasègue.",
          "Ângulo poplíteo (encurtamento de isquiotibiais) e teste de Ober (banda iliotibial tensa como causa de dor lateral).",
        ],
      },
      {
        t: "RX — incidências e o que procurar",
        tabela: {
          cab: ["Incidência", "Técnica essencial", "Para quê"],
          linhas: [
            ["AP com carga bilateral", "Em pé, joelhos estendidos", "Espaço articular (subestima o pinçamento), alinhamento femorotibial, Segond (avulsão lateral da tíbia → LCA), Pellegrini-Stieda (LCM crônico), alterações de Fairbank pós-meniscectomia"],
            ["PA em flexão com carga (Rosenberg)", "Em pé, ~45° de flexão, patelas no chassi, raio ~10° caudal", "Pinçamento da porção posterior dos côndilos, que o AP em extensão não mostra; mais sensível para artrose; mostra OCD e corpos livres"],
            ["Perfil a ~30°", "Decúbito lateral; ou perfil com raio horizontal no trauma", "Altura patelar, linha de Blumensaat, slope tibial, translação tibial, avulsão da espinha tibial; nível líquido-gordura = fratura intra-articular"],
            ["Axial (Merchant)", "Decúbito dorsal, ~45° de flexão, raio ~30° da horizontal", "Congruência, inclinação e subluxação patelar, ângulo do sulco, pinçamento patelofemoral, fraturas osteocondrais"],
            ["Túnel (intercondilar)", "~60° de flexão, raio perpendicular à tíbia", "OCD (face posterior/intercondilar dos côndilos), corpos livres, espinhas"],
            ["Oblíquas a 45°", "Rotação interna e externa", "Fraturas ocultas do platô, artrose tibiofibular"],
            ["Panorâmica com carga (quadril-tornozelo)", "Chassi longo, bilateral", "Eixo mecânico (centro da cabeça femoral → centro do tornozelo); normalmente passa pela porção interna do compartimento medial. Indispensável antes de osteotomia, reparo meniscal/condral e transplante"],
            ["Estresse", "Varo/valgo, gaveta; LCP ajoelhado", "Pouco usadas hoje; úteis para quantificar LCP e lesões fisárias instáveis"],
          ],
        },
        figs: ["INSALL Fig. 5.1", "INSALL Fig. 5.4", "INSALL Fig. 5.5", "INSALL Fig. 5.6", "INSALL Fig. 5.13", "OPTEC Fig. 1.19", "OPTEC Fig. 1.22"],
      },
      {
        t: "RX — medidas que mudam conduta",
        tabela: {
          cab: ["Medida", "Como medir", "Referência (fonte)"],
          linhas: [
            ["Insall-Salvati", "Comprimento do tendão patelar ÷ maior diagonal da patela (perfil)", "Normal ~1 (0,8–1,2); alta >1,2; baixa <0,8 (INSALL, OPTEC). Não muda após transferência da TAT; pouco confiável com sequela de Osgood-Schlatter"],
            ["Caton-Deschamps", "Distância da borda inferior da superfície articular da patela ao ângulo anterossuperior da tíbia ÷ comprimento da superfície articular", "Baixa ≤0,6; ponto de corte para alta varia entre fontes (ver Divergências). Muda após distalização da TAT — preferido para planejamento"],
            ["Blackburne-Peel", "Altura do polo inferior da superfície articular acima da tangente ao platô ÷ comprimento da superfície articular", "Normal ~0,8; baixa <0,5; alta >1,0 (INSALL cap. 65). Exige boa superposição dos platôs"],
            ["Ângulo do sulco", "Ápices dos côndilos ao fundo da tróclea (Merchant)", "Média 138° ± 6° (INSALL); sulco raso associado a luxação recorrente — corte varia (ver Divergências)"],
            ["Ângulo de congruência", "Entre a bissetriz do ângulo do sulco e a linha fundo do sulco–crista patelar (lateral = positivo)", "Média 6° ± 11° (INSALL); OPTEC considera anormal >+15°"],
            ["Inclinação patelar", "Eixo transverso da patela × horizontal/linha condilar", "Limite de 5° no estudo de Grelsamer, feito a 30° de flexão (INSALL)"],
            ["Eixo anatômico", "Diáfise femoral × diáfise tibial (AP)", "Normal 6–7° de valgo (INSALL)"],
            ["Distância TA-GT (TT-TG)", "TC ou RM axial sobrepondo TAT e fundo da tróclea", "≥20 mm é um dos fatores de Dejour para instabilidade (ATLASARTRO); difícil de medir com tróclea plana (MRIK)"],
          ],
        },
        figs: ["INSALL Fig. 5.2", "INSALL Fig. 5.11", "INSALL Fig. 65.19", "INSALL Fig. 65.20", "MRIK Fig. 6 (altura patelar)"],
      },
      {
        t: "RM — sequências e planos",
        itens: [
          "Planos axial, sagital e coronal; os oblíquos ajudam a seguir LCA e colaterais.",
          "DP FSE com e sem supressão de gordura: base para menisco, ligamentos, tendões e cartilagem.",
          "T2 com supressão de gordura ou STIR: edema ósseo (contusão), lesões musculotendíneas, cistos e líquido dentro de rupturas.",
          "T1: medula óssea, gordura, linhas de fratura, infartos ósseos; nível líquido-gordura na lipo-hemartrose.",
          "Sequências 3D FSE isotrópicas (SPACE/CUBE) permitem reformatar em qualquer plano; o INSALL relata desempenho comparável às 2D para menisco, com aquisição de cerca de 5 min.",
          "Com metal: protocolos de redução de artefato (MARS, MAVRIC/SEMAC), preferindo 1,5 T e STIR/Dixon.",
          "Mapeamento T2 e dGEMRIC avaliam a bioquímica da cartilagem — ainda uso em pesquisa.",
          "Artro-RM: menisco operado (ruptura residual × nova), corpos livres e planejamento de reparo condral.",
        ],
      },
      {
        t: "RM — achados típicos",
        tabela: {
          cab: ["Estrutura", "Achado", "Interpretação"],
          linhas: [
            ["Menisco — sinal", "Grau 1 (globular) e 2 (linear) sem tocar a superfície; grau 3 toca a superfície articular", "Só o grau 3 é ruptura; 1–2 = vascularização na criança ou degeneração no adulto (INSALL cap. 7)"],
            ["Menisco — regra dos dois cortes", "Alteração visível em ≥2 imagens", "Aumenta o valor preditivo positivo; em um corte só, a chance de lesão real cai bastante"],
            ["Alça de balde", "Duplo LCP, fragmento na incisura, duplo corno anterior, menisco invertido, ausência da ‘gravata-borboleta’ em dois cortes sagitais consecutivos", "Fragmento deslocado; mais frequente no medial; urgência relativa (bloqueio)"],
            ["Raiz meniscal", "Fenda líquida no coronal, defeito vertical (truncamento), menisco ‘fantasma’ no sagital, ruptura radial a ≤1 cm da inserção", "Perda da tensão circunferencial; associa-se a extrusão — medial >3 mm é anormal (MRIK, INSALL)"],
            ["Separação meniscocapsular", "Líquido entre menisco e cápsula, menisco deslocado em relação à tíbia, margem periférica irregular", "Não confundir com recessos normais do corno posterior medial"],
            ["Instabilidade meniscal (Vande Berg)", "Fragmento deslocado, lesão ≥~10 mm, mais de um plano de ruptura, líquido dentro da lesão", "Sinais muito específicos, pouco sensíveis — a sondagem artroscópica decide"],
            ["Cartilagem", "Defeito em DP/T2 com supressão; edema subcondral focal ‘em chama’", "Edema subcondral focal deve motivar busca ativa de lesão condral sobrejacente"],
            ["Edema ósseo — pivô", "Côndilo lateral (sulco terminal) + platô tibial posterolateral", "Ruptura do LCA; procurar lesão do CPL e corno posterior do menisco medial (contusão medial posterior em parte dos casos)"],
            ["Edema ósseo — painel", "Tíbia anterior + face posterior da patela", "LCP e cápsula posterior"],
            ["Edema ósseo — hiperextensão", "Contusões ‘em beijo’ anteriores (tíbia e fêmur)", "LCA e/ou LCP, CPL"],
            ["Edema ósseo — valgo (clipe)", "Côndilo lateral (impacto) + foco menor no côndilo medial (avulsão do LCM)", "LCM ± LCA ± menisco medial"],
            ["Edema ósseo — luxação patelar", "Face medial da patela + face lateral não articular do côndilo lateral", "LPFM/retináculo medial; procurar fratura osteocondral e corpo livre"],
          ],
        },
        figs: ["INSALL Fig. 7.17", "INSALL Fig. 7.21", "INSALL Fig. 8.1", "INSALL Fig. 8.3", "MRIK Fig. 32 (extrusão meniscal)"],
      },
      {
        t: "RM — acurácia e armadilhas",
        itens: [
          "Metanálise citada no INSALL: sensibilidade/especificidade de 93%/88% para o menisco medial e 79%/96% para o lateral.",
          "Mais perdidas: lesões periféricas longitudinais do corno posterior do menisco lateral, sobretudo com ruptura do LCA; lesões pequenas (≤1/3 do menisco).",
          "Falso-positivos: rupturas longitudinais na junção meniscocapsular, cicatrização espontânea quando a artroscopia é tardia, ligamentos meniscofemorais, recesso poplíteo, ângulo mágico.",
          "Achado incidental é comum: no INSALL, lesões meniscais na RM em 13% dos voluntários assintomáticos <45 anos e 36% dos >45 anos. RM confirma suspeita clínica; não é triagem.",
          "Degeneração intrassubstância (sinal 1–2) sem chegar à superfície não é indicação cirúrgica (OPTEC).",
        ],
      },
      {
        t: "TC e ultrassonografia — quando pedir",
        itens: [
          "TC: fraturas complexas (platô), consolidação, corpos livres, planejamento de artroplastia/revisão, perfil rotacional e TA-GT; fragmentos de OCD e lesões osteocondrais.",
          "TC em vários graus de flexão: subluxação patelar transitória que o Merchant a 45° pode não mostrar.",
          "Artro-TC: quando a RM é contraindicada (marca-passo incompatível, claustrofobia) para menisco e cartilagem.",
          "Escanometria por TC para eixo mecânico não é recomendada pelos autores do INSALL: sem carga, ignora frouxidão ligamentar e irradia mais.",
          "US: fossa poplítea (cisto de Baker, aneurisma da poplítea), aparelho extensor (tendinopatia, ruptura, bursite pré-patelar), cistos parameniscais e punção/infiltração guiada. Depende do operador; não avalia bem estruturas intra-articulares profundas.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Ponto de corte do índice de Caton-Deschamps para patela alta",
        texto:
          "O INSALL (cap. 65) e o ATLASARTRO usam >1,2 (baixa ≤0,6); a OPTEC usa >1,3 (normal ~1,0; baixa <0,6); o MRIK cita corte >1,1. Informe o valor medido e o critério adotado no laudo/planejamento.",
        fontes: ["INSALL", "ATLASARTRO", "OPTEC", "MRIK"],
      },
      {
        tipo: "diverge",
        tema: "Ângulo do sulco e congruência",
        texto:
          "INSALL (cap. 5): média 138° ± 6°, com sulco >144° associado a luxação recorrente; congruência média 6° ± 11°. OPTEC: sulco >150° sugere displasia troclear e congruência >+15° é anormal.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Valores de referência do ângulo Q e da perimetria",
        texto:
          "INSALL: ângulo Q médio 14° ± 3° (homens) e 17° ± 3° (mulheres), excessivo >20°; perimetria 10 cm acima da patela. OPTEC: 10–15° (homens) e 15–18° (mulheres), <10° a 90° de flexão; perimetria 15 cm acima do polo proximal. Use sempre a mesma distância no seguimento.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "PA em flexão com carga para pinçamento",
        texto:
          "INSALL e OPTEC concordam que a incidência de Rosenberg detecta pinçamento posterior que o AP em extensão subestima; deve integrar a rotina do joelho doloroso do adulto.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "RM confirma, não substitui o exame",
        texto:
          "INSALL (caps. 3 e 37), OPTEC e ATLASARTRO insistem: lesões meniscais e condrais incidentais são frequentes; a indicação cirúrgica nasce da concordância entre história, exame e imagem.",
        fontes: ["INSALL", "OPTEC", "ATLASARTRO"],
      },
    ],
    manejo: [
      "Pergunte mecanismo, derrame (imediato × tardio), bloqueio verdadeiro × pseudobloqueio e falseio em pivô.",
      "Examine marcha, alinhamento, ADM ativa/passiva, derrame e atrofia; compare sempre com o outro lado.",
      "Faça bateria ligamentar (Lachman, pivot, gaveta posterior, varo/valgo a 0° e 30°, dial) e meniscal (interlinha, McMurray, Thessaly).",
      "Inclua patelofemoral (J, inclinação, quadrantes, apreensão), quadril e coluna.",
      "RX de rotina: AP com carga bilateral, PA a 45° com carga (Rosenberg), perfil a 30° e Merchant.",
      "Peça panorâmica com carga se houver desalinhamento clínico ou plano de cirurgia preservadora (osteotomia, reparo meniscal/condral, transplante).",
      "RM quando o exame sugerir lesão estrutural tratável ou quando o quadro não fecha; ela confirma a hipótese, não a cria.",
      "TC para fratura complexa, corpo livre, TA-GT/perfil rotacional; US para fossa poplítea, aparelho extensor e procedimentos guiados.",
      "Joelho bloqueado, hemartrose aguda com instabilidade ou suspeita de luxação/lesão multiligamentar: priorize a investigação e o encaminhamento ao subespecialista.",
    ],
    orientacoes: {
      conservador: [
        "Enquanto aguarda exames: gelo, compressão, elevação e analgésico conforme necessidade.",
        "Muletas com carga conforme tolerância se houver derrame importante ou dor à carga.",
      ],
      fisioterapia: [
        "Isometria de quadríceps e elevação da perna estendida desde o início para evitar inibição muscular.",
        "Recuperar extensão completa é prioridade, desde que não haja bloqueio mecânico.",
      ],
      pode: [
        "Caminhar e pedalar sem carga se não houver dor nem falseio.",
        "Fazer RX em pé com carga — as incidências com apoio são as que mostram o pinçamento real.",
      ],
      naoPode: [
        "Voltar a esportes com pivô, salto ou mudança de direção com derrame ou falseio antes do diagnóstico.",
        "Forçar a extensão de um joelho bloqueado.",
        "Fazer RM sem checar marca-passo, clipes ou outros dispositivos incompatíveis.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 3 (Exame clínico), pp. PDF 177–208" },
      { f: "INSALL", ref: "cap. 5 (Técnicas de imagem), pp. PDF 211–258" },
      { f: "INSALL", ref: "cap. 7 (Imagem do menisco), pp. PDF 260–302" },
      { f: "INSALL", ref: "cap. 8 (Imagem dos cruzados — padrões de contusão óssea)" },
      { f: "INSALL", ref: "cap. 9 (Imagem da sinóvia e cartilagem), pp. PDF 359–385" },
      { f: "INSALL", ref: "cap. 37 (achados incidentais na RM)" },
      { f: "INSALL", ref: "cap. 65 (altura patelar)" },
      { f: "OPTEC", ref: "Procedure 1 — Knee Examination and Imaging" },
      { f: "OPTEC", ref: "Procedure 5 — indicações (degeneração intrassubstância)" },
      { f: "MRIK", ref: "capítulos de menisco (extrusão, separação meniscocapsular) e patelofemoral (altura patelar, TT-TG)" },
      { f: "ATLASARTRO", ref: "capítulos de lesão meniscal e instabilidade patelofemoral" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 2. MENISCO
  // ─────────────────────────────────────────────────────────────
  {
    id: "j-menisco",
    regiao: "joelho",
    aba: "ortopedia",
    grupo: "Menisco e cartilagem",
    titulo: "Lesões meniscais: meniscectomia, reparo e transplante",
    resumo:
      "O menisco distribui carga por tensão circunferencial; perder sua continuidade (raiz, radial completa, ressecção segmentar) equivale funcionalmente a meniscectomia total. Repare sempre que a lesão, o tecido, a vascularização e o paciente permitirem; resseque só o instável e irreparável; reserve o transplante para o joelho sintomático sem menisco, estável e alinhado. Lesão degenerativa sem sintoma mecânico verdadeiro é tratada primeiro sem cirurgia.",
    tags: [
      "menisco", "meniscectomia", "reparo meniscal", "dentro-fora", "fora-dentro", "tudo-dentro",
      "raiz meniscal", "lesão em rampa", "alça de balde", "lesão degenerativa", "extrusão meniscal",
      "transplante de menisco", "aloenxerto", "CMI", "Actifit", "menisco discoide", "cisto parameniscal",
    ],
    secoes: [
      {
        t: "Conceitos-chave e biomecânica",
        itens: [
          "Fibras circunferenciais convertem carga axial em tensão de aro (hoop stress), ancorada nas raízes; fibras radiais resistem ao cisalhamento e à separação longitudinal.",
          "INSALL (cap. 36): o menisco medial transmite cerca de 50% da carga do compartimento medial e o lateral cerca de 70% do lateral; ao menos 50% da carga em extensão passa pelos meniscos, chegando a ~85% a 90° de flexão; a meniscectomia reduz a área de contato em ~50%.",
          "INSALL (cap. 37): ressecar 10% do menisco pode elevar a pressão de contato em até 65%; a meniscectomia total, em até 235%. Relação aproximadamente linear entre volume ressecado e pressão.",
          "O compartimento lateral (superfícies convexas) tolera pior a perda meniscal: a meniscectomia lateral evolui pior e mais rápido, especialmente no atleta de impacto.",
          "Corno posterior do menisco medial é estabilizador secundário da translação anterior; no joelho com LCA deficiente, sofre mais e protege menos.",
          "Ruptura radial completa ou desinserção de raiz anula a tensão de aro → extrusão e sobrecarga semelhantes à meniscectomia total.",
        ],
      },
      {
        t: "Vascularização e zonas de cicatrização",
        itens: [
          "Plexo perimeniscal das geniculadas medial, lateral e média; penetração periférica de 10–30% da largura no medial e 10–25% no lateral (INSALL caps. 36 e 39).",
          "Zonas: vermelha-vermelha (terço periférico), vermelha-branca (terço médio), branca-branca (terço interno, avascular).",
          "INSALL (cap. 37): lesão até ~3 mm da junção meniscossinovial é considerada vascular e reparável; além de ~5 mm, em geral avascular.",
          "Região do hiato poplíteo é relativamente hipovascular no menisco lateral posterior.",
          "No adolescente o menisco é mais vascularizado e cicatriza melhor; a vascularização regride até a maturidade esquelética.",
        ],
        figs: ["INSALL Fig. 36.15", "INSALL Fig. 36.16", "INSALL Fig. 37.2"],
      },
      {
        t: "Classificação e padrões de lesão",
        tabela: {
          cab: ["Padrão", "Características", "Tendência de conduta"],
          linhas: [
            ["Longitudinal vertical periférica", "Paralela às fibras circunferenciais, zona V-V/V-B; típica do jovem com LCA", "Reparo"],
            ["Alça de balde", "Longitudinal extensa com fragmento central deslocado para a incisura; mais frequente no medial (INSALL: ~7×); bloqueia extensão", "Reduzir e reparar se tecido bom; ressecar se degenerada/deformada"],
            ["Radial", "Perpendicular às fibras, a partir da borda livre; se chega à periferia, rompe a tensão de aro", "Pequena na borda: regularização; completa/extensa: reparo (lado a lado)"],
            ["Horizontal (clivagem)", "Divide em folhetos superior e inferior; padrão degenerativo; associa-se a cisto parameniscal", "Conservador primeiro; se cirurgia, ressecar o folheto pior ou reparar a periférica no jovem"],
            ["Flap / oblíqua (bico de papagaio)", "Aba instável que pode virar para o recesso ou sob o menisco", "Ressecção da aba até borda estável; procure o fragmento virado (Gillquist)"],
            ["Complexa / degenerativa", "Múltiplos planos, tecido amolecido; idosos, artrose", "Conservador; artroscopia só com sintoma mecânico verdadeiro e falha"],
            ["Raiz", "Avulsão ou radial a ≤1 cm da inserção tibial; posterior medial na meia-idade/idoso; posterior lateral associada ao LCA", "Reparo transtibial quando indicado; senão, tratamento da artrose/sintomas"],
            ["Rampa", "Lesão do corno posterior do menisco medial na junção meniscocapsular/menisco-tibial, associada ao LCA", "Procure ativamente (via intercôndilo, ótica de 70°); estável e pequena pode ficar; instável: sutura"],
            ["Separação meniscocapsular", "Desinserção periférica; mais medial; no lateral, nos fascículos poplíteo-meniscais", "Reparo"],
          ],
        },
        texto:
          "Classifique também por zona vascular, comprimento, estabilidade à sondagem, cronicidade e lesões associadas. INSALL (cap. 37): lesões meniscais acompanham 16–82% das rupturas agudas do LCA e até 96% das crônicas; no agudo predomina o lateral, no crônico o medial.",
        figs: ["INSALL Fig. 37.3", "OPTEC Fig. 5.1", "INSALL Fig. 7.17", "INSALL Fig. 7.21"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Clínica: dor localizada na interlinha, McMurray/Thessaly/Apley positivos, derrame tardio; bloqueio de extensão sugere alça de balde (ou discoide instável na criança).",
          "RX com carga (AP, Rosenberg, perfil, Merchant) antes da RM: o pinçamento muda a indicação. Panorâmica se houver desalinhamento ou plano de reparo/transplante.",
          "RM: só sinal grau 3 é ruptura; regra dos dois cortes; sinais de alça de balde, raiz e extrusão (medial >3 mm, MRIK).",
          "Rampa e periferia do corno posterior lateral são pouco vistas na RM; a confirmação é artroscópica.",
          "INSALL (cap. 37): na RM, lesão meniscal em 13% dos assintomáticos <45 anos e 36% dos >45 anos; em joelhos com artrose radiográfica, mais de 60% têm lesão independentemente de sintomas. Trate o paciente, não o laudo.",
        ],
      },
      {
        t: "Decisão: conservador × meniscectomia × reparo",
        tabela: {
          cab: ["Fator", "Favorece reparo", "Favorece meniscectomia parcial / conservador"],
          linhas: [
            ["Padrão", "Longitudinal vertical, alça de balde redutível, radial que atinge a zona V-B, horizontal periférica, raiz, rampa", "Complexa, degenerativa, flap/bico de papagaio, horizontal degenerativa"],
            ["Zona", "Vermelha-vermelha e vermelha-branca", "Branca-branca"],
            ["Comprimento", "INSALL (cap. 37): 1–4 cm", "OPTEC: <10 mm é contraindicação relativa ao reparo (lesão estável pode ser deixada)"],
            ["Cronicidade", "Aguda (<3 semanas, INSALL cap. 37; melhores resultados <6 semanas, cap. 39)", "Crônica com deformação plástica ou calcificação"],
            ["Tecido", "Bom, sem degeneração", "Friável, degenerado"],
            ["Paciente", "Jovem/fisiologicamente jovem, ativo, aderente à reabilitação longa", "Idade fisiológica >40–50 anos (OPTEC), baixa adesão, artrose"],
            ["Joelho", "Estável ou com LCA reconstruído no mesmo tempo; alinhado", "Artrose degenerativa estabelecida (contraindicação absoluta ao reparo, OPTEC)"],
          ],
        },
        itens: [
          "Lesão degenerativa sem sintoma mecânico: fisioterapia, perda de peso, analgesia e modificação de atividade primeiro. O INSALL (cap. 37) cita ensaios em que a meniscectomia artroscópica não superou o tratamento não cirúrgico nas lesões degenerativas, mesmo sem artrose.",
          "Artrose moderada/grave com lesão degenerativa e sintoma insidioso: alívio mínimo com meniscectomia (OPTEC).",
          "Reparo e ressecção não se excluem: resseque a parte central inviável e repare a periférica.",
          "Tenha sempre material de reparo na sala: a decisão final é artroscópica, após sondar e reduzir a lesão.",
          "Lesão estável pequena no corno posterior lateral (inclusive ao lado do hiato poplíteo) pode ser deixada ou apenas estimulada (raspagem/trepanação) durante a reconstrução do LCA (ATLASARTRO).",
        ],
      },
      {
        t: "Meniscectomia parcial — técnica, pérolas e armadilhas",
        itens: [
          "Exame sob anestesia e artroscopia sistemática (bolsa, goteiras, patelofemoral, incisura, compartimentos); sondar superfícies superior e inferior — abas sob o menisco passam despercebidas.",
          "Visão de Gillquist (ótica entre LCP e côndilo medial, ou modificada) e ótica de 70° para corno posterior, raiz e rampa.",
          "Princípios: retirar todo fragmento móvel que passe para o centro; deixar transição suave sem degraus abruptos; não precisa ficar ‘perfeito’ (o menisco remodela); sondar repetidamente; proteger a junção meniscocapsular e a borda periférica; na dúvida, deixar mais.",
          "Saca-bocados: medial com ponta angulada para cima, lateral com reto; shaver para regularizar e aspirar fragmentos.",
          "Compartimento medial apertado: perfuração percutânea múltipla (pie crusting) fora-dentro do LCM com leve valgo; evite forçar valgo (lesão iatrogênica do LCM e da cartilagem).",
          "Alça de balde irreparável: soltar primeiro a inserção posterior (tesoura de baixo perfil), depois quase toda a anterior, prender com pinça e retirar em bloco com torção; ampliar o portal se preciso.",
          "Horizontal: ressecar o folheto de pior qualidade e preservar o outro com sua inserção capsular.",
          "Cisto parameniscal: tratar a lesão até borda estável e descomprimir o trajeto por dentro (sonda/shaver) ou com agulha fora-dentro; cisto grande multiloculado → excisão aberta. Cisto poplíteo: tratar a lesão intra-articular (válvula).",
          "OPTEC: ressecções segmentares acima de 60–75% da largura radial do corno posterior/corpo prejudicam muito a transmissão de carga; ressecção radial completa ou de raiz equivale a meniscectomia subtotal.",
        ],
        figs: ["INSALL Fig. 37.8", "INSALL Fig. 37.12", "INSALL Fig. 37.13", "OPTEC Fig. 5.10", "OPTEC Fig. 5.11", "OPTEC Fig. 5.13"],
      },
      {
        t: "Reparo — preparo e técnicas",
        tabela: {
          cab: ["Técnica", "Melhor para", "Pontos técnicos", "Riscos"],
          linhas: [
            ["Dentro-fora", "Corno posterior e corpo; alça de balde; padrão-ouro biomecânico", "Cânulas por zona; suturas verticais em colchoeiro alternando faces superior/inferior a cada 3–5 mm, de posterior para anterior; captura das agulhas por incisão acessória com afastador poplíteo", "Ramo infrapatelar do safeno e safeno (medial); nervo fibular comum (lateral); exige assistente treinado"],
            ["Fora-dentro", "Corno anterior e metade anterior do corpo; joelhos pequenos/crianças", "Duas agulhas 18G (dupla agulha ou shuttle de PDS); nó sobre a cápsula por pequena incisão", "Pouco útil e mais arriscado no corno posterior"],
            ["Tudo-dentro", "Corno posterior e corpo, sem incisão acessória", "Dispositivos de 4ª geração com sutura ajustável; medir a distância até a cápsula; espaçamento 3–5 mm; INSALL: profundidade de 12–13 mm costuma ser segura", "Artéria poplítea no corno posterior lateral (use portal contralateral, curva afastada da fossa); implante proeminente; dispositivos rígidos de 3ª geração abandonados"],
            ["Tudo-dentro só sutura", "Radial, horizontal, hiato poplíteo, raiz", "Passadores de sutura sem atravessar a cápsula", "Curva de aprendizado"],
          ],
        },
        itens: [
          "Preparo do leito: raspar margens e sinóvia perimeniscal, trepanar com agulha 18G radialmente, retirar bordas fibrosas inviáveis.",
          "Acessos para dentro-fora — posteromedial: incisão vertical atrás do LCM (1/3 acima e 2/3 abaixo da interlinha), abrir a fáscia do sartório, intervalo entre semimembranoso e LCM, afastar a cabeça medial do gastrocnêmio; posterolateral: atrás do LCL, intervalo entre trato iliotibial e bíceps, afastar a cabeça lateral do gastrocnêmio, nervo fibular comum atrás do bíceps.",
          "Com reconstrução do LCA: passar as suturas meniscais antes do enxerto e amarrar depois.",
          "Biologia: coágulo de fibrina, PRP ou microfratura do intercôndilo no reparo isolado (sem túneis do LCA) — evidência limitada.",
          "Não fixe no tendão poplíteo nem no colateral; não tensione suturas posteriores em flexão; evite sobretensionar (corta o menisco).",
        ],
        figs: ["OPTEC Fig. 7.1", "OPTEC Fig. 7.2", "OPTEC Fig. 7.8", "OPTEC Fig. 7.11", "OPTEC Fig. 8.4", "OPTEC Fig. 8.6"],
      },
      {
        t: "Reparo da raiz meniscal",
        itens: [
          "Desconfie quando o menisco está frouxo/extruso sem lesão evidente; inspecione com ótica de 70° e visão pelo intercôndilo.",
          "Critérios do INSALL (cap. 37) para reparo da raiz posterior: idade <50 anos, sem artrose significativa (abaixo de Outerbridge 3), sem pinçamento nem desalinhamento. Fora disso, ressecção/tratamento da artrose.",
          "OPTEC: tende a falhar em obesos, com artrose ou desalinhamento importante — corrija o eixo ou não indique.",
          "Técnica transtibial: liberar e desbridar a raiz cicatrizada fora do lugar; decorticar a pegada até osso sangrante; guia de LCA no centro da pegada, fio-guia (3,2 mm) e túnel; duas suturas de alta resistência (Mason-Allen modificado ou colchoeiro) passadas com passador; puxar pelo túnel e fixar sobre botão/poste com a raiz reduzida.",
          "Pequena plastia da incisura abaixo do LCA/LCP pode ser necessária para acesso. Reparo não anatômico mantém a sobrecarga e acelera a artrose.",
          "INSALL (cap. 37): avulsão da raiz posteromedial associa-se a cerca de 3 mm de extrusão, e essa extrusão a maior perda condral e osteófitos.",
        ],
        figs: ["OPTEC Fig. 8.9", "OPTEC Fig. 8.11", "OPTEC Fig. 8.12", "INSALL Fig. 37.11"],
      },
      {
        t: "Transplante de aloenxerto meniscal e substitutos",
        itens: [
          "Candidato ideal (Veltri, citado no INSALL cap. 40): esqueleticamente maduro, <50 anos (idade fisiológica pesa mais), meniscectomia total/subtotal sintomática, joelho estável ou estabilização simultânea, sem desalinhamento ou com correção, artrose mínima. Melhores resultados com Outerbridge I–II.",
          "Esgote o tratamento não cirúrgico antes; algumas séries pedem 6 meses de falha. Transplante profilático no jovem assintomático é indicação relativa (ATLASARTRO).",
          "Contraindicações: artrose avançada (ATLASARTRO sugere ICRS >3), desalinhamento não corrigido, instabilidade, artropatia inflamatória.",
          "Preservação (INSALL cap. 40): fresco (dias; logística difícil, pouco usado), criopreservado, fresco-congelado (mais usado) e liofilizado; óxido de etileno foi abandonado por falhas e sinovite.",
          "Dimensionamento: RX (método de Pollard) ou RM; o tamanho certo e a fixação anatômica dos cornos são os fatores mais importantes.",
          "Fixação óssea transmite carga melhor que só partes moles. Lateral: ponte óssea em canaleta (cornos muito próximos, ≤1 cm). Medial: plugues ósseos independentes (cornos >1 cm); canaleta medial pode lesar a inserção tibial do LCA.",
          "Manter borda periférica nativa de ~1 mm para fixação periférica (dentro-fora) e evitar extrusão (OPTEC).",
          "Corrigir o eixo com OTA (varo) ou OFD (valgo) — no mesmo tempo ou estagiado — e tratar lesão condral associada.",
          "Resultados de longo prazo: alívio de dor e função, mas encolhimento do enxerto e progressão degenerativa; pouca evidência de que restaure a função meniscal (INSALL cap. 40).",
          "Substitutos (INSALL cap. 41): implante meniscal de colágeno (CMI, colágeno tipo I bovino) e Actifit (poliuretano) para deficiência parcial após meniscectomia. Exigem borda periférica íntegra e raízes estáveis. Contraindicados com desalinhamento ou instabilidade não corrigidos, lesão condral alta não tratada, meniscectomia total/subtotal, pinçamento moderado/grave e IMC elevado.",
        ],
        figs: ["OPTEC Fig. 9.5", "OPTEC Fig. 9.6", "OPTEC Fig. 9.11", "OPTEC Fig. 9.12"],
      },
      {
        t: "Menisco discoide (resumo — ver tema pediátrico)",
        itens: [
          "Variante: menisco lateral em 1,5–15,5% e medial em 0,1–0,3% (INSALL cap. 7).",
          "RM: largura do corpo >15 mm no coronal ou continuidade dos cornos em mais de dois cortes sagitais consecutivos de 5 mm (INSALL; OPTEC usa três ou mais).",
          "Watanabe: completo, incompleto e variante de Wrisberg (sem inserção tibial posterior; instável, pode bloquear a extensão). Estabilidade periférica (Klingele) define reparo.",
          "Assintomático: observar. Sintomático/rompido: saucerização deixando borda de ~1 cm (OPTEC) e sutura se instável. Meniscectomia total do discoide evolui para artrose lateral.",
        ],
        figs: ["OPTEC Fig. 6.2", "OPTEC Fig. 6.5", "INSALL Fig. 7.22"],
      },
      {
        t: "Complicações — prevenção e manejo",
        itens: [
          "Neurovasculares: ramo infrapatelar do safeno (portais e acesso medial), nervo fibular comum (acesso lateral), artéria poplítea (tudo-dentro no corno posterior lateral). Prevenção: afastador poplíteo, portal contralateral, limitador de profundidade.",
          "Lesão condral iatrogênica por instrumento ou ótica em compartimento fechado.",
          "Ressecção excessiva (perda de tensão de aro) ou insuficiente (aba residual dolorosa, propagação).",
          "Falha do reparo: dor na interlinha, derrame e novo bloqueio; reavaliar com artro-RM.",
          "Cisto recidivado quando a lesão associada não foi tratada.",
          "Osteonecrose pós-artroscopia (dor medial que piora após meniscectomia) — ver tema de osteonecrose.",
          "Raras: infecção, TVP/TEP, síndrome compartimental (extravasamento). INSALL: risco maior em ASA >3, diabetes e pneumopatas.",
        ],
      },
      {
        t: "Resultados e prognóstico",
        itens: [
          "Meniscectomia: artrose proporcional ao volume ressecado. INSALL (cap. 36) cita risco relativo de 14 para artrose 21 anos após meniscectomia (Roos). INSALL (cap. 37): borda remanescente <50% evolui com mais alterações radiográficas aos 12 anos; LCA deficiente piora o resultado.",
          "Fatores de pior prognóstico após meniscectomia (OPTEC): lesão degenerativa, ressecção extensa/total, menisco lateral, lesão condral, IMC alto, sexo feminino.",
          "Retorno rápido: INSALL (cap. 37) cita 82% de retorno ao trabalho sedentário em 1 semana.",
          "Reparo: falha clínica em torno de 17% (dentro-fora) e 19% (tudo-dentro) em revisão sistemática (INSALL cap. 38); fora-dentro com cicatrização de 84–100% em séries. OPTEC cita falha de até 25%. Medial costuma falhar mais que lateral; lesões degenerativas e LCA não tratado pioram.",
          "Transplante: sobrevida de 78% em 5 anos e 69% em 10 anos numa série combinada com aloenxerto osteocondral (INSALL cap. 40).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Carga e flexão após reparo meniscal",
        texto:
          "OPTEC: órtese travada em extensão para marcha, carga <50% no 1º mês, carga total até 6 semanas e flexão limitada a 90° por 4–6 semanas — mas reconhece variação de carga total em extensão a nenhuma carga. INSALL (cap. 38): carga parcial conforme tolerância com órtese travada, ou toque por 2–4 semanas; protocolos acelerados × conservadores não mostraram diferença de falha (9–19%). INSALL (cap. 39): carga em extensão comprime a lesão longitudinal, mas é contraindicada no reparo radial e de raiz. Ajuste ao padrão da lesão.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Dentro-fora × tudo-dentro",
        texto:
          "INSALL (cap. 38): revisão sistemática sem diferença clínica entre os métodos (mais queixas neurológicas no dentro-fora, mais complicações de implante no tudo-dentro), mas um estudo comparativo mostrou cicatrização bem menor com um dispositivo tudo-dentro antigo. OPTEC registra a controvérsia: custo e risco de implante favorecem dentro-fora; estética e dispensa de assistente/incisão favorecem tudo-dentro.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Posição do joelho ao amarrar suturas dentro-fora",
        texto:
          "OPTEC: amarrar de posterior para anterior próximo da extensão completa. INSALL (cap. 38): amarrar com o joelho a cerca de 20° de flexão. Em ambos, nunca tensionar suturas posteriores em flexão profunda.",
        fontes: ["OPTEC", "INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Lesão degenerativa: conservador primeiro",
        texto:
          "INSALL (cap. 37), OPTEC e ATLASARTRO concordam: lesão degenerativa sem sintoma mecânico verdadeiro deve ser tratada sem cirurgia inicialmente; artroscopia em joelho artrósico traz pouco benefício.",
        fontes: ["INSALL", "OPTEC", "ATLASARTRO"],
      },
      {
        tipo: "concorda",
        tema: "Fixação óssea no transplante",
        texto:
          "INSALL (cap. 40) e OPTEC: ponte óssea em canaleta no lateral e plugues ósseos no medial; dimensionamento e posição anatômica dos cornos são determinantes; corrigir eixo e instabilidade.",
        fontes: ["INSALL", "OPTEC"],
      },
    ],
    manejo: [
      "Pergunte mecanismo, idade, demanda e se há bloqueio verdadeiro; examine interlinha, McMurray, Thessaly e ligamentos.",
      "RX com carga (AP, Rosenberg, perfil, Merchant) antes de decidir; panorâmica se desalinhado ou se pensa em reparo de raiz/transplante.",
      "RM para confirmar padrão, zona, raiz, extrusão e lesões associadas (LCA, cartilagem).",
      "Joelho bloqueado (alça de balde) no jovem: artroscopia precoce com intenção de reparo.",
      "Lesão traumática reparável no jovem ativo: operar cedo (idealmente nas primeiras semanas) e tratar LCA no mesmo tempo.",
      "Lesão degenerativa no adulto/idoso: fisioterapia, perda de peso, analgesia por 6–12 semanas; artroscopia só se sintoma mecânico persistente sem artrose avançada.",
      "Raiz posterior medial: reparo se <50 anos, sem artrose relevante e alinhado; senão, tratar como artrose.",
      "Pós-meniscectomia com dor no compartimento e pinçamento, joelho estável e alinhado: discutir transplante; se desalinhado, osteotomia primeiro/junto.",
      "Dor que piora semanas após meniscectomia em > 50 anos: pedir RM para afastar osteonecrose/fratura por insuficiência.",
    ],
    orientacoes: {
      conservador: [
        "Lesão degenerativa: fortalecimento de quadríceps e glúteos, bicicleta, perda de peso, analgésico/AINE em ciclos curtos.",
        "Evitar agachamento profundo e torções com carga enquanto houver dor.",
        "Reavaliar em 6–12 semanas; sintoma mecânico verdadeiro ou falha muda a conduta.",
      ],
      posop: [
        "Meniscectomia parcial (OPTEC): exercícios em casa em 1–2 dias; 0–3 semanas — extensão completa, isometria, elevação da perna estendida, muletas até marcha sem claudicação; 3–6 semanas — cadeia cinética fechada, resistência, trote em linha reta; 6–12 semanas — fortalecimento avançado e treino específico; retorno ao esporte sem derrame, ADM completa e força ≥90% do outro lado.",
        "Reparo meniscal/raiz (OPTEC): 0–1 mês — órtese travada em extensão para marcha, ADM 0–90° após a 1ª semana, carga <50% com muletas, sem isquiotibiais ativos; 1–2 meses — progressão para carga total até 6 semanas, retirada da órtese com marcha sem claudicação, flexão >90° só após 6 semanas; 2–3 meses — miniagachamento, leg press leve, bicicleta, propriocepção; 3–4 meses — trote em terreno plano sem giro; 4–6 meses — agilidade, pliometria e retorno gradual.",
        "Critérios de retorno ao esporte após reparo (OPTEC): sem derrame nem atrofia, força de quadríceps e isquiotibiais ≥90%, salto unipodal e vertical ≥90%, corrida em 8 sem claudicação, agachar e levantar do agachamento completo.",
        "Transplante e CMI: carga protegida e órtese por cerca de 6 semanas; fisioterapia até ~6 meses (INSALL cap. 41; ATLASARTRO).",
      ],
      fisioterapia: [
        "Prioridade inicial: extensão completa simétrica, controle do derrame e ativação do quadríceps.",
        "Após reparo: evitar flexão profunda com carga e isquiotibiais ativos contra resistência nas primeiras semanas.",
        "Força do quadríceps após meniscectomia se correlaciona com menos dor e melhor função (OPTEC) — não suspenda cedo.",
      ],
      pode: [
        "Após meniscectomia: carga conforme tolerância desde o início, bicicleta e caminhada.",
        "Após reparo: elevação da perna estendida, isometria e mobilização patelar desde o primeiro dia.",
      ],
      naoPode: [
        "Após reparo: agachar, ajoelhar, girar sobre o joelho ou correr antes do prazo (3–4 meses para trote).",
        "Após reparo radial/raiz: carga plena precoce em flexão.",
        "Voltar a esporte de pivô com derrame, atrofia ou força <90%.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 7 (Imagem do menisco), pp. PDF 260–302" },
      { f: "INSALL", ref: "cap. 36 (Cicatrização dos ligamentos e meniscos), pp. PDF 679–723" },
      { f: "INSALL", ref: "cap. 37 (Ressecção meniscal artroscópica), pp. PDF 724–740" },
      { f: "INSALL", ref: "cap. 38 (Reparo dentro-fora), pp. PDF 741–763" },
      { f: "INSALL", ref: "cap. 39 (Reparo tudo-dentro), pp. PDF 764–780" },
      { f: "INSALL", ref: "cap. 40 (Transplante de aloenxerto de menisco), pp. PDF 781–813" },
      { f: "INSALL", ref: "cap. 41 (Substitutos meniscais), pp. PDF 814–837" },
      { f: "OPTEC", ref: "Procedures 5, 6, 7, 8 e 9 (meniscectomia, discoide, dentro-fora/fora-dentro, tudo-dentro/raiz, transplante)" },
      { f: "MRIK", ref: "capítulo de menisco (raiz, extrusão, separação meniscocapsular)" },
      { f: "ATLASARTRO", ref: "capítulo The Menisci (lesões, meniscectomia, reparo, transplante)" },
    ],
  },
];
