import type { TemaRegiao } from "../types";

// Aba Ortopedia — grupos Manguito rotador e Rigidez: dor subacromial e lesões do
// manguito, lesão maciça/irreparável, capsulite adesiva/ombro rígido e tendinite calcária.
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.

export const OC_OMBRO_2: TemaRegiao[] = [
  // ───────────────────────────── MANGUITO ROTADOR ─────────────────────────────
  {
    id: "oc-manguito",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Manguito rotador",
    titulo: "Dor subacromial e lesões do manguito rotador",
    resumo:
      "Espectro contínuo que vai da tendinopatia às lesões parciais, completas e à artropatia do manguito, fortemente ligado à idade e em grande parte assintomático. A decisão entre conservador e reparo pesa idade fisiológica, cronicidade (lesão aguda traumática × degenerativa), tamanho, retração, degeneração gordurosa e demanda; o reparo dá melhora clínica previsível, mas cerca de um quarto não cicatriza, e a acromioplastia de rotina perdeu espaço.",
    tags: ["manguito rotador", "impacto subacromial", "tendinopatia", "lesão parcial", "PASTA", "Ellman", "Goutallier", "Patte", "sinal da tangente", "reparo artroscópico", "dupla fileira", "transóssea equivalente", "subescapular", "acromioplastia", "re-ruptura"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Espectro: tendinopatia → lesão parcial → lesão completa → artropatia do manguito. 'Tendinite' é termo impróprio: há pouca inflamação nos casos crônicos; prefira tendinopatia/tendinose (ROCKMAT cap. 14).",
          "Prevalência cresce com a idade: estudos populacionais mostram lesão em cerca de 1/4 acima de 60 anos e 1/2 acima de 80 anos. Em dor unilateral, a média de idade foi 48,7 anos com manguitos íntegros, 58,7 com lesão unilateral e 67,8 com lesão bilateral (ROCKMAT cap. 14).",
          "Há predisposição hereditária (banco populacional de Utah: risco maior em parentes de 1º e 2º grau) e predisposição genética à progressão (ROCKMAT cap. 14).",
          "A dor não se correlaciona com o tamanho da lesão; lesões grandes podem ser assintomáticas. Fraqueza, rigidez, crepitação ou instabilidade podem ser a queixa principal (ROCKMAT cap. 14).",
          "Luxação glenoumeral traumática acima de 40 anos tem forte associação com lesão do manguito (ROCKMAT cap. 14).",
          "Estágios de Neer do impacto: I (<25 anos) edema e hemorragia reversíveis; II (25–40 anos) fibrose e tendinite, dor recorrente com atividade; III (>40 anos) esporões e rupturas (ROCKMAT cap. 14; EXAMSH cap. 4).",
          "Etiologia hoje vista como multifatorial: fatores intrínsecos (degeneração, hipovascularização) e extrínsecos (arco coracoacromial); as teorias intrínsecas ganharam peso (EXAMSH cap. 4; ROCKMAT cap. 14, comentário).",
        ],
      },
      {
        t: "Anatomia aplicada e biomecânica",
        itens: [
          "Os quatro tendões coalescem numa lâmina única antes da inserção; a função primária é comprimir e centrar a cabeça na glenoide (compressão na concavidade) (EXAMSH cap. 4).",
          "Pares de força: coronal (deltoide × manguito inferior) e axial (subescapular anterior × infraespinal/redondo menor posterior). Lesão que desequilibra o par axial perde o fulcro e limita a elevação ativa (EXAMSH cap. 4; SPRSH cap. 5).",
          "Cabo e crescente (ponte pênsil de Burkhart): o cabo espesso distribui a carga e protege o crescente, mais fino e avascular. Lesão no crescente com cabo íntegro pode manter função (ROCKMAT cap. 14).",
          "Início das lesões degenerativas: cerca de 15 mm posterior ao bíceps, no meio do crescente, propagando-se nos dois sentidos — e não na borda anterior do supraespinal como se pensava. Essa área pode corresponder ao infraespinal anterior (pegada do infraespinal maior que se supunha) (ROCKMAT cap. 14).",
          "Lesão que acomete o cabo anterior associa-se a mais degeneração muscular irreversível e retração (ROCKMAT cap. 14).",
          "Força máxima: supraespinal ~175 N × infraespinal >900 N; extensão posterior da lesão aumenta muito a carga no tendão remanescente e acelera a progressão (EXAMSH cap. 4).",
          "Êntese direta fibrocartilaginosa em quatro zonas (tendão → fibrocartilagem não mineralizada → mineralizada → osso), que não se recria após o reparo; tendões intrassinoviais não cicatrizam espontaneamente (ROCKMAT cap. 14).",
          "Morfologia acromial de Bigliani: I plano (17%), II curvo (43%), III ganchoso (40%) na série original (ROCKMAT cap. 14). Em outro estudo, mais da metade dos acrômios tipo III falhou no conservador (EXAMSH cap. 4).",
          "Os acromiale: 2–8% (ROCKMAT cap. 14) ou ~8%, bilateral em 1/3 (EXAMSH cap. 4). Não diagnosticar/tratar antes dos 25 anos (centros ainda podem fundir); relação com lesão do manguito é controversa (ROCKMAT cap. 14).",
          "A calcificação do ligamento coracoacromial imita 'esporão' na radiografia, mas fica dentro do ligamento e não necessariamente impacta o manguito (ROCKMAT cap. 14).",
          "Índice acromial (extensão lateral do acrômio) e inclinação acromial são estudados como fatores de risco, ainda sem conclusão (EXAMSH cap. 4).",
        ],
        figs: ["ROCKMAT Fig. 14-26", "ROCKMAT Fig. 14-27", "EXAMSH Fig. 4.2", "EXAMSH Fig. 4.11"],
      },
      {
        t: "Classificações",
        tabela: {
          cab: ["Sistema", "O que descreve", "Graus/estágios (resumo)"],
          linhas: [
            ["Ellman (parciais)", "Lado e profundidade", "Lado articular (A), bursal (B) ou intersticial; grau 1 <3 mm (< 1/4 da espessura), grau 2 3–6 mm (< 1/2), grau 3 >6 mm"],
            ["Snyder (artroscópica)", "Parcial articular (A), bursal (B) ou completa (C)", "0 normal; 1 desfiamento <1 cm; 2 1–2 cm; 3 2–3 cm; 4 lesão importante com retalho e >1 tendão"],
            ["DeOrio-Cofield (completas)", "Maior diâmetro anteroposterior", "Pequena <1 cm; média 1–3 cm; grande 3–5 cm; maciça >5 cm"],
            ["Ellman-Gartsman / Burkhart (forma)", "Configuração em 3D", "Crescente; U; L ou L invertido; maciça contraída. Burkhart: 1 crescente, 2 U/L, 3 maciça (larga no coronal e no sagital), 4 maciça com artrose"],
            ["Patte (retração, plano frontal)", "Posição do coto", "1 próximo à inserção; 2 no nível da cabeça umeral; 3 no nível da glenoide (também 6 segmentos sagitais)"],
            ["Goutallier (TC; adaptada à RM — Fuchs)", "Infiltração gordurosa", "0 normal; 1 estrias; 2 mais músculo que gordura; 3 igual; 4 mais gordura. Fuchs: 0–1 normal, 2, 3–4 avançada"],
            ["Sinal da tangente (Zanetti)", "Atrofia do supraespinal", "Linha da borda superior do coracoide à borda superior da espinha da escápula; ventre que não cruza a linha = atrofia significativa"],
            ["Razão de ocupação (Thomazeau)", "Área do ventre / fossa", "0,6–1,0 normal/leve; 0,4–0,6 moderada; <0,4 grave"],
            ["Lafosse (subescapular)", "Extensão da lesão", "I parcial do terço superior; II completa do terço superior; III completa dos 2/3 superiores; IV completa com cabeça centrada e gordura <50%; V completa com infiltração importante"],
          ],
        },
        itens: [
          "Concordância interobservador ruim para separar parciais maiores e menores que 50% (RM e artroscopia); muito melhor para separar parcial de completa (ROCKMAT cap. 14).",
          "Burkhart orienta a técnica: crescente → reparo tendão-osso; U/L → convergência de margens (ROCKMAT caps. 14 e 15).",
          "Patte teve a melhor concordância no grupo MOON; Goutallier é subjetiva, com baixa reprodutibilidade (ROCKMAT cap. 15).",
          "Harryman: 0 íntegro; IA parcial do supraespinal; IB completa só do supraespinal; II supra + parte do infra; III supra + infra + subescapular; IV artropatia (ROCKMAT cap. 14).",
        ],
        figs: ["ROCKMAT Fig. 14-32", "ROCKMAT Fig. 14-33", "ROCKMAT Fig. 14-34", "ROCKMAT Fig. 15-21", "ROCKMAT Fig. 15-22", "ROCKMAT Fig. 15-23", "ROCKMAT Fig. 15-26"],
      },
      {
        t: "História natural",
        itens: [
          "Cerca de 50% das lesões assintomáticas aumentam significativamente em mediana de 2,8 anos; o aumento de tamanho se associa ao surgimento de dor (ROCKMAT cap. 14).",
          "Risco de aumento por tipo: completas 61%, parciais 44%, manguitos íntegros 14% (ROCKMAT cap. 14).",
          "Sintomáticas tratadas sem cirurgia: progressão de 48% quando seguidas ≥18 meses × 19% com seguimento menor; 54% acima de 60 anos × 17% abaixo (Maman). Completas progridem mais que parciais (ROCKMAT cap. 14).",
          "Coorte MOON (>400 lesões completas atraumáticas): fisioterapia eficaz em 75% em 2 anos; a crença do paciente de que a fisioterapia ajudaria foi forte preditor de sucesso (ROCKMAT cap. 14).",
          "Ensaio com 5 anos (lesões ≤3 cm): reparo teve escores melhores que fisioterapia, talvez abaixo da relevância clínica; 37% das tratadas com fisioterapia aumentaram >5 mm (SPRSH cap. 5).",
          "Não há estudo mostrando que o reparo de lesão degenerativa dê vantagem estrutural ou funcional de longo prazo sobre o conservador; identificamos ombros em risco, mas não sabemos se a cirurgia evita a progressão (ROCKMAT cap. 14).",
          "Lesões grandes e retraídas podem tracionar o nervo supraescapular e contribuir para atrofia; o reparo pode aliviar essa tração (ROCKMAT cap. 14; SPRSH cap. 5).",
        ],
        figs: ["ROCKMAT Fig. 14-60", "ROCKMAT Fig. 14-61"],
      },
      {
        t: "Diagnóstico clínico — história e exame",
        itens: [
          "História: idade fisiológica e cronológica, trauma definido × início insidioso, dominância, ocupação e esporte, tabagismo, comorbidades, compensação trabalhista, tratamentos prévios. Dor irradiada abaixo do cotovelo, parestesias ou dor cervical → pensar em radiculopatia (ROCKMAT cap. 14).",
          "Inspeção: atrofia das fossas supra e infraespinal (luz por cima do paciente realça) indica lesão crônica (ROCKMAT cap. 14).",
          "Crepitação subacromial à mobilização passiva (polegar e dedos no acrômio): pergunte se reproduz a queixa, pois é comum em assintomáticos (ROCKMAT cap. 14).",
          "Palpação do defeito (Codman / teste de rent): girar a cabeça sob o dedo no canto anterior do acrômio; o defeito fica logo atrás do sulco bicipital e medial ao tubérculo maior. Sensibilidade >75% e especificidade próxima de 100% acima de 55 anos; 43% e 70% em mais jovens; outra série 91% e 75% (ROCKMAT cap. 14; EXAMSH cap. 4).",
          "Documentar ADM passiva e ativa: rigidez acompanha sobretudo lesões parciais; lesões completas grandes costumam manter ADM passiva com déficit ativo e de força (ROCKMAT cap. 14).",
          "Força isométrica seletiva: supraespinal (90° no plano da escápula, rotação interna leve), infraespinal (RE com braço ao lado), redondo menor (RE a 90° de abdução), subescapular (belly press ou lift-off) — permite estimar 1, 2 ou 3 tendões (ROCKMAT cap. 14).",
          "Fraqueza aparente do supraespinal depende da posição da escápula (Kibler); infiltração subacromial de anestésico ajuda a separar fraqueza por dor de fraqueza por defeito tendíneo (ROCKMAT cap. 14).",
          "Rotina neurológica: C5–T1, reflexos bicipital e tricipital, nervo axilar, torácico longo (escápula alada a 60° de elevação contra resistência) e acessório (encolher os ombros) (ROCKMAT cap. 14).",
        ],
        figs: ["ROCKMAT Fig. 14-42", "ROCKMAT Fig. 14-51", "ROCKMAT Fig. 14-54", "ROCKMAT Fig. 14-55", "EXAMSH Fig. 4.21"],
      },
      {
        t: "Manobras e acurácia",
        tabela: {
          cab: ["Manobra", "Alvo", "Acurácia (fonte)"],
          linhas: [
            ["Sinal de Neer", "Impacto subacromial", "Meta-análise: sensibilidade 72%, especificidade ~60%; estudos isolados com especificidade de 10% a 95% (EXAMSH cap. 4)"],
            ["Hawkins-Kennedy", "Impacto subacromial", "Semelhante ao Neer na meta-análise; estudos com sensibilidade 58–87% e especificidade 32–89% (EXAMSH cap. 4)"],
            ["Arco doloroso", "Impacto subacromial", "Menos sensível, mais específico: especificidade 67–81% na maioria dos estudos (EXAMSH cap. 4)"],
            ["Jobe (lata vazia) / lata cheia", "Lesão do supraespinal", "Lata vazia 76% / 71% (completas e parciais); lata cheia 83% / 53% (completas) (EXAMSH cap. 4)"],
            ["Queda do braço (drop arm)", "Lesão grande supra/infraespinal", "41% / 83%; para lesão posterossuperior completa 73% / 77% (EXAMSH cap. 4)"],
            ["Sinal do atraso em RE (ERLS)", "Lesão posterossuperior", "Supra + infraespinal: 97% / 93%; pouco útil para supraespinal isolado (EXAMSH cap. 4)"],
            ["Sinal do corneteiro (hornblower)", "Redondo menor", "100% / 93% (EXAMSH cap. 4)"],
            ["Belly press", "Subescapular", "86% / 91% em uma série; 28% / 99% em outra (EXAMSH cap. 4)"],
            ["Bear-hug", "Subescapular", "60% / 92% — o mais sensível dos testes do subescapular (EXAMSH cap. 4; ROCKMAT cap. 15)"],
          ],
        },
        itens: [
          "Combinar Neer + Hawkins (sensíveis) com arco doloroso (mais específico) melhora a acurácia para impacto (EXAMSH cap. 4).",
          "Jobe + queda do braço combinados melhoram a acurácia para o supraespinal (EXAMSH cap. 4).",
          "Subescapular: testes isolados são específicos, mas pouco sensíveis; até 40% das lesões passam despercebidas no exame; sensibilidade 81% quando ao menos um dos três (belly press, lift-off, bear-hug) é positivo. RE passiva aumentada sugere lesão do subescapular (ROCKMAT cap. 15; EXAMSH cap. 4).",
          "Impacto subcoracoide: intervalo coracoumeral ~10 mm sem lesão do subescapular × ~5 mm com lesão (EXAMSH cap. 4).",
          "Impacto interno (arremessador): dor posterior em abdução e RE máximas, relocação de Jobe positiva, GIRD frequente (SPRSH cap. 5).",
          "Não faça todas as manobras em todos: use-as para confirmar ou excluir hipóteses do diagnóstico diferencial (EXAMSH cap. 4).",
        ],
        figs: ["EXAMSH Fig. 4.14", "EXAMSH Fig. 4.26", "EXAMSH Fig. 4.28"],
      },
      {
        t: "Diagnóstico diferencial",
        itens: [
          "Capsulite adesiva: restrição passiva global com RX normal; lesões parciais também podem dar rigidez (ROCKMAT cap. 14).",
          "Artrose glenoumeral: história, exame e RX diferenciam (ROCKMAT cap. 14).",
          "Artrose AC: dor em adução cruzada e em contração forte do peitoral, dor localizada na AC; alívio com lidocaína seletiva (ROCKMAT cap. 14).",
          "Neuropatia supraescapular: fraqueza de elevação e RE sem perda sensitiva; cisto na incisura espinoglenoidal afeta só o infraespinal; ENMG localiza; RM sem defeito do manguito (ROCKMAT cap. 14).",
          "Radiculopatia C5–C6: dor à extensão cervical ou rotação para o lado afetado, dor no trapézio e irradiação, alterações de reflexo/sensibilidade; alterações degenerativas cervicais são comuns em assintomáticos (ROCKMAT cap. 14).",
          "Ressalto escapular: estalido ao mover a escápula sem movimento glenoumeral, em geral no ângulo superomedial (ROCKMAT cap. 14).",
          "Neurite braquial (Parsonage-Turner): dor intensa por semanas e fraqueza que aparece quando a dor cede (ROCKMAT cap. 14).",
        ],
      },
      {
        t: "Imagem",
        itens: [
          "RX: AP, AP verdadeiro (Grashey) em 30° de abdução — o deltoide ativo evidencia migração superior em lesões grandes crônicas —, perfil escapular (Y) para morfologia acromial e axilar (artrose, subluxação) (ROCKMAT cap. 14).",
          "AP com inclinação caudal de 30° mostra esporão anterior do acrômio e calcificação do ligamento coracoacromial (ROCKMAT cap. 4).",
          "RM: T1, DP e T2 com saturação de gordura nos três planos. Tendinopatia = sinal intermediário em T2; lesão = alto sinal. Acima de 60 anos, sinal intermediário é comum em assintomáticos (ROCKMAT cap. 14).",
          "Avaliar degeneração gordurosa e atrofia no T1 sagital oblíquo (cronicidade e reparabilidade). RM tem alta acurácia para lesões completas e utilidade menor para parciais (ROCKMAT cap. 14).",
          "Artro-RM melhora a detecção de parciais; incidência ABER ajuda nas lesões parciais em retalho (PASTA) e lesões labrais do atleta (ROCKMAT cap. 14; SPRSH cap. 5).",
          "Subescapular: cortes axiais; subluxação/luxação da CLB praticamente indica lesão do subescapular; RE durante o exame ajuda (ROCKMAT cap. 15).",
          "US (10–18 MHz): dinâmico, barato, acurácia semelhante à RM para lesões completas, mas dependente do operador; cuidado com anisotropia (hipoecogenicidade falsa se o feixe não estiver perpendicular). Útil no pós-operatório com âncoras (ROCKMAT cap. 14).",
          "Atletas arremessadores assintomáticos: lesões parciais na RM em 20–86% e completas em 0% — correlacione com a clínica (SPRSH cap. 5).",
        ],
        figs: ["ROCKMAT Fig. 14-57", "ROCKMAT Fig. 14-58", "ROCKMAT Fig. 14-59"],
      },
      {
        t: "Decisão terapêutica: conservador × reparo",
        tabela: {
          cab: ["Grupo", "Perfil", "Conduta"],
          linhas: [
            ["I — Reparo precoce", "Lesão aguda completa após trauma definido, sem infiltração gordurosa; subescapular agudo retraído ou crônico com instabilidade da CLB; lesão completa em paciente ativo <60–65 anos", "Cirurgia cedo; nas degenerativas pequenas, decisão individual e compartilhada"],
            ["II — Tentativa de conservador", "Tendinopatia crônica, parciais e completas sem urgência", "Reabilitação progressiva; parcial articular tolera conservador mais longo que a bursal"],
            ["III — Maximizar conservador", "Idosos (≥60 anos) com lesões grandes degenerativas", "Programa domiciliar dirigido; o reparo dificilmente cicatriza"],
          ],
        },
        itens: [
          "Idade é forte preditor de cicatrização; lesões grandes degenerativas acima de 60 anos raramente cicatrizam após reparo (ROCKMAT cap. 14).",
          "Qualquer piora aguda da função após trauma, mesmo leve, deve ser tratada como lesão traumática aguda e reparada cedo (ROCKMAT cap. 14, comentário).",
          "Parciais bursais doem mais e falham mais com conservador (associadas a abrasão subacromial); parciais articulares respondem bem à fisioterapia (ROCKMAT cap. 14). Bursais graus 1–2 falham mais com descompressão isolada (ROCKMAT cap. 15).",
          "Indicação cirúrgica da parcial: sintomas compatíveis + lesão documentada + falha do conservador (ROCKMAT cap. 15).",
          "Subescapular: lesões sintomáticas em geral pedem cirurgia, e cedo — a demora degrada tendão e músculo; parciais pequenas crônicas e pouco sintomáticas podem ficar no conservador (ROCKMAT cap. 15).",
          "Atleta: esgote o conservador; lesões completas em arremessadores de elite raramente voltam ao nível prévio (1 de 12 em série de lançadores profissionais) (SPRSH cap. 5).",
          "Recreativos ≥70 anos operados: melhora nos escores e 77% voltaram ao esporte em nível semelhante (SPRSH cap. 5).",
        ],
      },
      {
        t: "Tratamento conservador",
        itens: [
          "Fase I — dor: analgésico/AINE em dose baixa, repouso relativo, modificação de atividade, gelo ou calor (ROCKMAT cap. 14).",
          "Fase II — alongamento suave autoaplicado: elevação assistida, extensão, RI e RE, cápsula posterior (adução cruzada), pendulares; manter 20 s em cada repetição, sem dor (ROCKMAT cap. 14).",
          "Fase III — fortalecimento (só com ADM passiva confortável): deltoide, estabilizadores escapulares e manguito remanescente; 'press' progressivo em decúbito dorsal, inclinando o tronco a cada 20 repetições até a posição ortostática; faixas elásticas progressivas (ROCKMAT cap. 14).",
          "Fase IV — manutenção: exercícios 2–3×/semana por tempo indeterminado; orientar levantar com as duas mãos e cotovelo junto ao corpo, evitar trancos (ROCKMAT cap. 14).",
          "Infiltração subacromial de corticoide: pouca evidência de alta qualidade nas parciais, mas há benefício em alguns, sobretudo bursais; AINE tem efeito de curto prazo na bursite aguda, não na tendinopatia crônica (ROCKMAT caps. 14 e 15).",
          "Atleta/arremessador: alongamento da cápsula posterior (GIRD), estabilizadores escapulares (serrátil, trapézio), rotadores e treino de resistência; infiltração glenoumeral ajuda a separar dor articular de AC e subacromial (SPRSH cap. 5).",
        ],
        figs: ["ROCKMAT Fig. 14-63", "ROCKMAT Fig. 14-64"],
      },
      {
        t: "Acromioplastia — indicação discutida",
        itens: [
          "Neer indicava acromioplastia para lesões completas, bursite crônica e parciais; com a artroscopia o procedimento virou um dos mais comuns da ortopedia (ROCKMAT cap. 14).",
          "Estudos de alto nível: sem diferença de resultado com ou sem acromioplastia junto ao reparo; o entusiasmo diminuiu (ROCKMAT cap. 14).",
          "Indicação restrita dos autores: grande esporão anterior visível no perfil escapular + desfiamento evidente do ligamento coracoacromial (ROCKMAT cap. 14).",
          "Preservar o arco coracoacromial e a origem do deltoide; a seção do ligamento coracoacromial favorece escape anterossuperior se o manguito falhar (ROCKMAT caps. 14 e 16).",
          "Lesão maciça: rugosidade quase sempre está no lado umeral (tubérculo, bursa, bordas), não no arco (ROCKMAT cap. 14).",
          "Descompressão em atleta com impacto interno: resultados desfavoráveis em algumas séries (SPRSH cap. 5).",
        ],
      },
      {
        t: "Técnica de reparo",
        itens: [
          "Posição em cadeira de praia (conversão fácil, manipulação para o subescapular; atenção ao fluxo cerebral) ou decúbito lateral (tração; risco raro de lesão de plexo) (ROCKMAT caps. 14 e 15).",
          "Inventário intra-articular primeiro (ótica de 70° para o subescapular e sua pegada); tratar subescapular antes do posterossuperior pelo espaço anterior limitado (ROCKMAT cap. 14).",
          "Bursectomia completa para ver o padrão da lesão; preparar a pegada até sangramento puntiforme sem enfraquecer o osso (ROCKMAT cap. 14).",
          "Crescente: reparo direto tendão-osso (ex.: pontos em colchoeiro invertidos com âncora sem nó). U: convergência de margens lado a lado de medial para lateral antes de fixar no osso. L / L invertido: tracione para achar o folheto móvel, converta e fixe (ROCKMAT caps. 14 e 15).",
          "Fileira simples: 1–3 âncoras ~1 cm entre si junto à margem articular; funciona como 'solda em pontos' e não recobre toda a pegada (ROCKMAT cap. 15).",
          "Fileira dupla: âncoras mediais junto à cartilagem e laterais antes da queda do tubérculo; suturas mediais ~10–12 mm do bordo; deixe ponte óssea suficiente. A fileira simples deixou 52,7% da pegada descoberta em estudo citado (ROCKMAT cap. 15).",
          "Transóssea equivalente (suture bridge): fios das âncoras mediais cruzados até âncoras laterais, comprimindo o tendão na pegada; versão sem nó medial reduz estrangulamento e tempo, com dados ainda limitados (ROCKMAT caps. 14 e 15).",
          "Armadilha: passar fios muito mediais (perto da junção musculotendínea) → hipertensão, rigidez e falha (ROCKMAT cap. 14).",
          "Ângulo da âncora: 'ângulo do homem morto' ≤45° (Burkhart), embora estudos mostrem melhor arrancamento a 90° (ROCKMAT cap. 15). Âncoras de PLLA associadas a dor, sinovite e falha precoce (ROCKMAT cap. 14).",
          "Interface fio-tendão é o elo mais fraco; ponto de Mason-Allen modificado/'Mac stitch' é mais forte, mas meta-análise não mostrou diferença de re-ruptura entre configurações (ROCKMAT cap. 15).",
          "Mobilização: liberar aderências articulares (glenoide/lábio) e bursais; deslizamento do intervalo anterior (corta o ligamento coracoumeral contraído) e posterior (entre supra e infra) — cuidado com o nervo supraescapular na base da espinha (ROCKMAT caps. 14 e 15).",
          "Mini-aberto transósseo (Matsen): divisão do deltoide 3–4 cm na rafe anterolateral, três liberações sequenciais (interface umeroescapular → ligamento coracoumeral/intervalo → cápsula junto ao lábio), tendão em canaleta com nós sobre o tubérculo; testar até 140° de elevação e 40° de RE (ROCKMAT cap. 14).",
          "Artroscópico × mini-aberto: resultados semelhantes em revisões e ensaio randomizado (ROCKMAT cap. 15).",
        ],
        figs: ["ROCKMAT Fig. 14-80", "ROCKMAT Fig. 14-83", "ROCKMAT Fig. 14-84", "ROCKMAT Fig. 14-85", "ROCKMAT Fig. 15-27", "ROCKMAT Fig. 15-28"],
      },
      {
        t: "Lesões parciais: desbridamento × reparo",
        itens: [
          "Regra prática de uma fonte: <25% da espessura → desbridamento; 25–75% → reparo in situ (transtendíneo) se o tecido remanescente for bom, ou completar e reparar se degenerado; >75% → completar e reparar (ROCKMAT cap. 15).",
          "Outra fonte: desbridar <50% e reparar >50%; no arremessador o autor sênior desbrida até 75% porque o reparo devolve pior o atleta ao esporte (SPRSH cap. 5).",
          "Ellman I e II: desbridamento com bons resultados (ROCKMAT cap. 15). Articulares pequenas: desbridamento ± acromioplastia (ROCKMAT cap. 14).",
          "PASTA: reparo transtendíneo in situ tem menos afastamento e maior carga de falha em estudo biomecânico; 'takedown' e reparo teve 83% bons/excelentes em 51 pacientes — ambas válidas (ROCKMAT cap. 15).",
          "Técnica in situ: <15 mm anteroposterior → uma âncora de carga dupla através do tendão, junto à margem articular; >15 mm → duas âncoras em ponte; variante toda por dentro com braço abduzido (ROCKMAT cap. 14).",
          "Bursais: tratadas de forma mais agressiva com reparo (ROCKMAT cap. 15).",
          "Retorno ao esporte após desbridamento em arremessadores: 16–76% ao mesmo nível; em lançadores de elite 82% voltaram, mas só 55% ao mesmo nível ou acima (SPRSH cap. 5).",
        ],
        figs: ["ROCKMAT Fig. 14-82", "ROCKMAT Fig. 15-29"],
      },
      {
        t: "Lesões do subescapular",
        itens: [
          "Prevalência relatada 2,1–10,5% das lesões do manguito, provavelmente subestimada (ROCKMAT cap. 15).",
          "Não tratadas evoluem com dor, fraqueza, instabilidade anterior dinâmica e artrose (ROCKMAT cap. 15).",
          "Artroscopia: ótica de 70° e portal anterossuperolateral pelo intervalo; o 'sinal da vírgula' (complexo LGUS/ligamento coracoumeral e polia medial) marca a borda superolateral do tendão retraído (ROCKMAT cap. 14).",
          "Liberar aderências anteriores, superiores e posteriores; liberar o intervalo e, se houver impacto em RI, coracoplastia. Retraídos até a glenoide ou muito cicatrizados → via deltopeitoral (ROCKMAT cap. 15).",
          "Âncoras de inferior para superior; colchoeiros para avançar a parte inferior e ponto simples no topo (recria o LGUS) (ROCKMAT cap. 15).",
          "CLB: tenodese ou tenotomia junto ao reparo do subescapular melhora resultados; consenso se a CLB estiver lesionada ou instável (ROCKMAT caps. 14 e 15).",
          "Tenotomia × tenodese: sem superioridade clara; deformidade de Popeye em até 70% após tenotomia e cãibras/fadiga em até 40%; tenodese costuma ser preferida em jovens/atletas, com pouca evidência (ROCKMAT cap. 15).",
          "Resultado artroscópico: UCLA de 10,7 para 30,5 com 92% bons/excelentes (Burkhart); pior com lesão posterossuperior associada (ROCKMAT cap. 15).",
        ],
        figs: ["ROCKMAT Fig. 14-81", "ROCKMAT Fig. 15-30"],
      },
      {
        t: "Complicações, re-ruptura e fatores de cicatrização",
        itens: [
          "Revisão de 8.011 ombros (108 artigos): mais de 1/4 dos reparos não estavam íntegros em ~2 anos, sem melhora ao longo de três décadas; a falha associou-se a mais infiltração gordurosa, lesão maior, idade avançada — e, nessa revisão, a reparos em dupla fileira (ROCKMAT cap. 14).",
          "A melhora clínica média foi de 72% do máximo possível e ocorreu com ou sem integridade do reparo (ROCKMAT cap. 14). Cerca de metade dos re-rompidos ainda tem resultado 'bem-sucedido'; trabalhadores braçais são os mais sintomáticos (ROCKMAT cap. 14).",
          "Fileira simples × dupla: re-ruptura total 43% × 27% (p = 0,057) sem diferença funcional; outro estudo 22% (simples), 18% (dupla) e 11% (TOE), sem significância; ensaio com US: cicatrização 75% (simples) × 93% (suture bridge) (ROCKMAT cap. 15).",
          "Fatores do paciente: idade, tabagismo, diabetes, obesidade, tamanho/retração, infiltração gordurosa; baixa escolaridade e compensação trabalhista pioram o resultado (ROCKMAT cap. 14).",
          "Causas de dor persistente: rigidez/capsulite, CLB, AC, infecção, neuropatia (supraescapular, acessório), radiculopatia, defeito condral, impacto persistente, re-ruptura (ROCKMAT cap. 14).",
          "Investigação da falha: RX (migração, artrose, fratura de estresse do acrômio), RM ou US (melhor com artefato de âncora); procure febre, problemas de ferida (infecção) (ROCKMAT cap. 14).",
          "Revisão: primeiro conservador; >65 anos com lesão maciça não são candidatos a novo reparo. Elevação >90° prediz bom resultado; pseudoparalisia e artrose → artroplastia. Cerca de 50% das revisões estão íntegras em 1 ano (ROCKMAT cap. 14).",
          "PRP: evidência limitada e resultados conflitantes (ROCKMAT cap. 14, comentário).",
        ],
      },
      {
        t: "Reabilitação: imediata × tardia",
        itens: [
          "Ciência básica: tanto a retirada total da carga quanto a sobrecarga crônica prejudicam a cicatrização tendão-osso; carga controlada é o ideal (ROCKMAT cap. 14).",
          "Ensaios randomizados: terapia manual precoce sem limite → re-ruptura 23,3% × 8,8% no grupo limitado (Lee); passivo precoce × tardio: re-ruptura 12% × 18% sem diferença (Kim); passivo em 1 semana × imobilização por 6 semanas: cicatrização global 92%, ADM pior só aos 3 meses (Keener) (ROCKMAT cap. 14).",
          "Imobilização 4 × 8 semanas: rigidez 18% × 38%, sem diferença de re-ruptura (ROCKMAT cap. 14).",
          "Síntese: em jovens com lesão pequena/média, mobilização precoce dá função mais cedo sem aumentar re-ruptura; em risco (idoso, lesão grande, revisão), proteger mais tempo. Prefira exercícios autodirigidos aos manuais agressivos (ROCKMAT cap. 14).",
          "Rigidez pós-reparo se trata com alongamento ou liberação; a falha do reparo é mais difícil de salvar (ROCKMAT cap. 14). Liberação artroscópica só após 6 meses de rigidez persistente (ROCKMAT cap. 14, comentário).",
          "A recuperação leva 6–12 meses, com queda de força por volta dos 3 meses antes de melhorar — avise o paciente (ROCKMAT cap. 14, comentário).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Acromioplastia junto ao reparo",
        texto:
          "Os autores do Rockwood (cap. 14) não fazem acromioplastia de rotina — só com grande esporão anterior no perfil escapular e desfiamento do ligamento coracoacromial —, e o editor sênior prefere mini-aberto sem acromioplastia. O comentarista internacional (Levy) faz descompressão sempre que o manguito é reparável. No Funk et al., uma série de parciais teve SANE melhor com acromioplastia, enquanto outros autores recomendam evitá-la no impacto interno do atleta.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Fileira simples × dupla / transóssea equivalente",
        texto:
          "No Rockwood cap. 14, a grande revisão associou dupla fileira a mais falha de cicatrização. O cap. 15 relata menos re-ruptura com dupla fileira e TOE (cicatrização 93% × 75% em ensaio com US) e prefere TOE para lesões médias a maciças. O Funk et al. cita meta-análise de nível I: sem diferença clínica, re-ruptura maior com fileira simples. Todas concordam que não há ganho funcional claro.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Limite de profundidade para reparar a lesão parcial",
        texto:
          "Rockwood cap. 15: desbridar <25%, reparo in situ entre 25% e 75%, completar e reparar >75%. Funk et al.: limite usual de 50%, mas no arremessador o autor desbrida até 75%, pois o reparo tem pior retorno ao esporte.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Degeneração gordurosa avançada como contraindicação",
        texto:
          "O cap. 14 considera atrofia/infiltração importante sinal de cronicidade e de lesão pouco reparável. O comentarista (Levy) afirma que Goutallier alto não contraindica o reparo: o paciente melhora a dor, embora não recupere boa força.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Conservador nas lesões completas",
        texto:
          "O Rockwood destaca a coorte MOON (fisioterapia eficaz em 75% em 2 anos). O Funk et al. cita ensaio de 5 anos em que o reparo foi melhor que a fisioterapia (diferença talvez abaixo da relevância clínica) e 37% das lesões não operadas aumentaram >5 mm — argumento para reparo mais precoce no jovem ativo.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "diverge",
        tema: "Início da mobilização pós-reparo",
        texto:
          "Os autores do cap. 14 priorizam a cicatrização (protegem mais em pacientes de risco). Levy usa tipoia com coxim por 6 semanas, passivo imediato nas pequenas, em 3 semanas nas médias e em 6 semanas nas grandes, com fortalecimento a partir da 6ª semana. Funk et al. descrevem passivo até ~4 semanas, ativo assistido/ativo, fortalecimento em ~8 semanas e avançado em 12–16 semanas.",
        fontes: ["ROCKMAT", "SPRSH"],
      },
      {
        tipo: "concorda",
        tema: "Subescapular deve ser reparado cedo, com tratamento da CLB",
        texto:
          "Caps. 14 e 15 do Rockwood concordam: lesões sintomáticas do subescapular, sobretudo agudas e retraídas, devem ser reparadas cedo, e a CLB lesionada ou instável deve ser tenotomizada ou tenodesada no mesmo ato.",
        fontes: ["ROCKMAT"],
      },
    ],
    manejo: [
      "Perguntar trauma × início insidioso, idade, dominância, trabalho/esporte, dor noturna, tabagismo/diabetes, infiltrações e cirurgias prévias; triar sintomas cervicais.",
      "Examinar: atrofia das fossas, ADM passiva × ativa (rigidez sugere parcial ou capsulite), força isométrica de cada tendão, ERLS, hornblower, belly press/bear-hug, Neer/Hawkins/arco doloroso, AC e CLB.",
      "Pedir RX (AP, Grashey, perfil escapular, axilar); US ou RM se fraqueza, trauma, falha do conservador ou plano cirúrgico.",
      "Lesão aguda traumática com fraqueza em paciente ativo, ou subescapular agudo: RM rápida e reparo precoce (semanas).",
      "Tendinopatia, parcial e completa degenerativa: programa em 4 fases (dor → alongamento → fortalecimento → manutenção) por 6–12 semanas; infiltração subacromial se a dor impedir a reabilitação.",
      "Reavaliar: falha do conservador, lesão completa em <60–65 anos ativos, parcial bursal sintomática → indicar reparo; idoso com lesão grande e boa elevação → manter conservador.",
      "No planejamento, registrar tamanho, forma, retração (Patte), Goutallier e sinal da tangente; avisar sobre ~1/4 de não cicatrização e recuperação em 6–12 meses.",
      "Acromioplastia só com esporão anterior importante e lesão do ligamento coracoacromial; preservar o arco nas lesões grandes.",
      "Pós-operatório: tipoia ~6 semanas; passivo precoce nas pequenas/médias em jovens; proteger mais tempo idosos, lesões grandes e revisões.",
      "Dor persistente após reparo: excluir rigidez, CLB, AC, infecção e cervical antes de culpar a re-ruptura; >65 anos com maciça re-rompida → conservador ou artroplastia reversa, não novo reparo.",
    ],
    orientacoes: {
      conservador: [
        "Use analgésico/AINE por curto período e gelo ou calor para controlar a dor no início.",
        "Faça os alongamentos várias vezes ao dia até sentir tensão, sem dor, mantendo cerca de 20 segundos.",
        "Comece o fortalecimento só quando o movimento passivo estiver confortável; troque a faixa elástica apenas quando a atual ficar fácil e indolor.",
        "Depois da melhora, mantenha os exercícios 2–3 vezes por semana por tempo indeterminado.",
        "Levante peso com as duas mãos e com o cotovelo junto ao corpo; evite trancos e quedas.",
        "Volte antes se houver perda súbita de força após esforço ou queda (pode ser ruptura aguda, que é melhor operar cedo).",
      ],
      posop: [
        "0–6 semanas: tipoia (de preferência com coxim em leve abdução e rotação neutra); pendulares e passivo conforme o tamanho da lesão — imediato nas pequenas, mais tarde nas médias e grandes; sem uso ativo do braço operado.",
        "~4–8 semanas: ativo assistido e ativo, progredindo a elevação e a RE.",
        "~8–12 semanas: fortalecimento do manguito e dos estabilizadores escapulares.",
        "12–16 semanas em diante: fortalecimento avançado e reabilitação específica do esporte/trabalho; recuperação total em 6–12 meses.",
        "Subescapular reparado: limitar a RE passiva e a RI resistida no início, conforme o que foi seguro no intraoperatório.",
      ],
      fisioterapia: [
        "Priorizar ADM passiva sem sobrecarregar o reparo; exercícios autodirigidos são preferíveis a manipulações manuais agressivas.",
        "Fortalecer deltoide, manguito remanescente, serrátil anterior, trapézio e grande dorsal (press progressivo, flexão de braço na parede, elevação na cadeira).",
        "No atleta: alongar a cápsula posterior (GIRD), trabalhar resistência muscular, controle escapular e cadeia cinética; medir força isométrica de RI/RE para acompanhar a evolução.",
        "Avisar que pode haver piora da força por volta do 3º mês antes de melhorar.",
      ],
      pode: [
        "Usar a mão para tarefas leves à frente do corpo (comer, escrever) quando liberado.",
        "Caminhar e fazer bicicleta ergométrica sem apoio do braço operado nas primeiras semanas.",
        "Retomar atividades acima da cabeça de forma progressiva quando força e ADM estiverem quase normais.",
      ],
      naoPode: [
        "Levantar peso, empurrar ou puxar com o braço operado antes de liberado (em geral, 3 meses).",
        "Apoiar o peso do corpo no braço (levantar da cama ou da cadeira) nas primeiras semanas.",
        "Fazer fisioterapia manual agressiva sem limite no início — aumenta a re-ruptura.",
        "Voltar a esporte de arremesso ou de contato antes de completar a reabilitação específica.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 14 (The Rotator Cuff), incluindo comentários internacionais" },
      { f: "ROCKMAT", ref: "cap. 15 (Shoulder Arthroscopy — Arthroscopic Management of Rotator Cuff Disease)" },
      { f: "ROCKMAT", ref: "cap. 4 (Radiographic Evaluation of Shoulder Problems)" },
      { f: "ROCKMAT", ref: "cap. 16 (Glenohumeral Arthritis — escape anterossuperior)" },
      { f: "SPRSH", ref: "cap. 5 (Rotator Cuff Disorders in Athletes)" },
      { f: "SPRSH", ref: "cap. 13 (Principles of Sport-Specific Rehabilitation)" },
      { f: "EXAMSH", ref: "cap. 4 (Rotator Cuff Disorders)" },
    ],
  },

  // ───────────────────────────── LESÃO MACIÇA E IRREPARÁVEL ─────────────────────────────
  {
    id: "oc-manguito-irreparavel",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Manguito rotador",
    titulo: "Lesão maciça e irreparável do manguito",
    resumo:
      "'Irreparável' é alvo móvel: depende da retração, da degeneração gordurosa, da qualidade do tecido e da técnica de mobilização. A escolha entre desbridamento com tenotomia da CLB, reparo parcial, reconstrução da cápsula superior, transferências tendíneas e artroplastia reversa depende sobretudo da elevação ativa (pseudoparalisia ou não), da presença de artrose/escape anterossuperior, da integridade do subescapular e do redondo menor e da idade/demanda.",
    tags: ["lesão maciça", "irreparável", "pseudoparalisia", "escape anterossuperior", "artropatia do manguito", "Hamada", "reparo parcial", "reconstrução da cápsula superior", "grande dorsal", "trapézio inferior", "peitoral maior", "artroplastia reversa", "tenotomia da CLB"],
    secoes: [
      {
        t: "Definições",
        itens: [
          "Lesão maciça: >5 cm (DeOrio-Cofield) ou que envolve dois ou mais tendões; na classificação de Burkhart, maciça contraída e imóvel (tipo 3) ou com artrose (tipo 4) (ROCKMAT caps. 14 e 15).",
          "Irreparável: o tendão não chega à pegada sem tensão excessiva mesmo após liberações e deslizamentos de intervalo; tendões transferidos e a reversa resolveram parte dos casos, mas o termo é 'alvo móvel' (ROCKMAT cap. 15).",
          "Sinais de mau prognóstico do reparo: retração Patte 3, Goutallier avançado, sinal da tangente positivo, migração superior da cabeça no RX, lesão de vários tendões (ROCKMAT caps. 14 e 15).",
          "Pseudoparalisia: boa ADM passiva com incapacidade de elevar ativamente o braço (classicamente até 90°) apesar de deltoide íntegro (ROCKMAT cap. 16).",
          "Escape anterossuperior: a cabeça sobe e sai por baixo do arco ao tentar elevar o braço — piora com acromioplastia prévia e secção do ligamento coracoacromial (ROCKMAT cap. 16).",
          "Artropatia do manguito: lesão irreparável + artrose glenoumeral; o tubérculo se desgasta ('femoralização') e o arco/glenoide superior formam nova concavidade ('acetabularização') (ROCKMAT cap. 16).",
        ],
        figs: ["ROCKMAT Fig. 15-24", "ROCKMAT Fig. 16-96", "ROCKMAT Fig. 16-109"],
      },
      {
        t: "Biomecânica e fisiopatologia",
        itens: [
          "Enquanto o par de forças axial (subescapular × infraespinal/redondo menor) estiver equilibrado, o ombro pode manter fulcro e função mesmo com lesão grande do supraespinal ('lesão funcional') (EXAMSH cap. 4; SPRSH cap. 5).",
          "Com perda do manguito e da concavidade superior da glenoide, o deltoide passa a subir a cabeça em vez de abduzir (perda de centragem) (ROCKMAT cap. 16).",
          "O arco coracoacromial é o estabilizador secundário contra a subida da cabeça; preservá-lo é essencial (ROCKMAT cap. 16).",
          "Infraespinal com infiltração completa → migração superior; insuficiência do subescapular → instabilidade anterior (ROCKMAT cap. 16, comentário de Walch).",
          "Retração do supraespinal pode tracionar o nervo supraescapular e contribuir para a atrofia (ROCKMAT cap. 14).",
          "Os acromiale em 12% das lesões maciças e 31,5% das artropatias numa base de dados (ROCKMAT cap. 14, comentário).",
        ],
        figs: ["ROCKMAT Fig. 16-518", "ROCKMAT Fig. 16-520"],
      },
      {
        t: "Classificação da artropatia do manguito",
        tabela: {
          cab: ["Sistema", "Estágios/tipos (palavras próprias)", "Uso prático"],
          linhas: [
            ["Hamada (radiográfica)", "1: espaço acromioumeral preservado; 2: espaço acromioumeral reduzido; 3: acetabularização (face inferior do acrômio côncava); 4: estreitamento glenoumeral (4A sem, 4B com acetabularização); 5: colapso da cabeça umeral", "Estágios 1–3 = lesão maciça sem artrose (em geral não é indicação de artroplastia); 4–5 = discutir artroplastia"],
            ["Tipos do Rockwood (Matsen)", "Ia, Ib, IIa, IIb conforme centragem da cabeça, braço de alavanca do deltoide e contenção pelo arco", "Ajuda a separar artropatia 'compensada' (cabeça contida) da descompensada (escape)"],
          ],
        },
        itens: [
          "A classificação de Hamada-Fukuda não é descrita pelos autores do capítulo; o comentarista (Walch) a usa para separar lesão maciça sem artrose (1–3) de artropatia (4–5) (ROCKMAT cap. 16, comentário).",
          "Os limites numéricos do espaço acromioumeral de cada estágio não constam das fontes deste tema — consulte o artigo original.",
        ],
        figs: ["ROCKMAT Fig. 16-519", "ROCKMAT Fig. 16-100"],
      },
      {
        t: "Avaliação clínica e por imagem",
        itens: [
          "Medir elevação ativa × passiva (pseudoparalisia), procurar escape anterossuperior, testar deltoide, subescapular (belly press/bear-hug) e infraespinal/redondo menor (ERLS, hornblower) (ROCKMAT cap. 16; EXAMSH cap. 4).",
          "ERLS positivo para lesão supra + infraespinal (97% / 93%); hornblower para o redondo menor (100% / 93%) — o redondo menor ausente muda o plano (perda de RE após a reversa; considerar transferência do grande dorsal) (EXAMSH cap. 4; ROCKMAT cap. 16, comentário).",
          "Excluir rigidez e fraqueza por desuso: muitos pacientes encaminhados para reversa melhoram com programa de ADM e fortalecimento (ROCKMAT cap. 16).",
          "RX padronizado: migração superior, acetabularização, desgaste do tubérculo, artrose, erosão/fratura de estresse do acrômio (ROCKMAT caps. 14 e 16).",
          "RM ou TC: retração, Goutallier de cada músculo (inclusive redondo menor) e estado do subescapular (ROCKMAT cap. 16, comentário).",
          "Planejamento cirúrgico do idoso: avaliar risco de quedas, Parkinson/equilíbrio e suporte pós-alta (ROCKMAT cap. 16).",
        ],
      },
      {
        t: "Tratamento conservador",
        itens: [
          "Idosos com lesão maciça podem ter ombro confortável e funcional sem cirurgia; programa domiciliar dirigido pelo médico é eficaz e reprodutível (ROCKMAT cap. 14).",
          "Reabilitação do deltoide anterior (ex.: regime de Reading; 'press' progressivo em decúbito até a posição sentada) pode recuperar elevação mesmo no que parece pseudoparalisia (ROCKMAT caps. 14 e 16).",
          "Infiltração subacromial com anestésico e corticoide para controlar a dor e permitir a reabilitação (ROCKMAT cap. 14, comentário).",
          "Mesmo quando não bastam, os exercícios facilitam a cirurgia e a recuperação posteriores (ROCKMAT cap. 16).",
        ],
        figs: ["ROCKMAT Fig. 14-130", "ROCKMAT Fig. 16-151"],
      },
      {
        t: "Opções cirúrgicas",
        tabela: {
          cab: ["Opção", "Melhor indicação", "Pontos-chave e resultados (fonte)"],
          linhas: [
            ["Desbridamento / 'smooth and move' + tenotomia ou tenodese da CLB", "Dor, crepitação e rigidez com elevação preservada; paciente que quer evitar reabilitação longa", "Remove bursa, aderências, bordas desfiadas e saliências do tubérculo, preservando arco e deltoide; movimento ativo imediato. Não serve para pseudoparalisia, escape, artrose ou instabilidade (ROCKMAT cap. 14). Tenotomia da CLB como opção adicional ('escola francesa') (ROCKMAT cap. 14, comentário)"],
            ["Reparo parcial", "Elevação ativa preservada, infraespinal reparável", "Restabelecer o par de forças com convergência de margens e fixação do infraespinal; boas taxas de satisfação, mas re-ruptura 41,7% e 52% em séries; metade piora com o tempo em uma série (ROCKMAT cap. 14)"],
            ["Reconstrução da cápsula superior (RCS)", "Lesão posterossuperior irreparável sem artrose, subescapular íntegro", "Enxerto da glenoide superior ao tubérculo maior (fáscia lata — Mihata — ou derme acelular); restaura estabilidade superior em cadáver. Resultados clínicos limitados; só fica tenso com o braço aduzido (ROCKMAT cap. 14)"],
            ["Transferência do grande dorsal", "Lesão posterossuperior irreparável, déficit de RE, sem artrose, subescapular íntegro", "Satisfação 75–85%, falha ~10%; subescapular e redondo menor íntegros predizem bom resultado (ROCKMAT cap. 14). Comentarista: melhora RE, não a elevação (ROCKMAT cap. 14, comentário)"],
            ["Transferência do trapézio inferior", "Déficit de RE por lesão posterossuperior irreparável", "Exige aloenxerto (Aquiles) até o tubérculo; em cadáver restaurou melhor a cinemática que o grande dorsal; nervo acessório ~2 cm medial à borda medial da escápula; resultados clínicos pendentes na edição (ROCKMAT cap. 14)"],
            ["Transferência do peitoral maior", "Subescapular irreparável/deficiente", "Porção superior do peitoral maior (ou peitoral menor) para reconstruir o subescapular contraído e cicatrizado, sobretudo após falha de cirurgia de instabilidade (ROCKMAT cap. 13)"],
            ["Artroplastia reversa", "Pseudoparalisia, escape anterossuperior, artropatia; idoso com falha de reparo", "Estabilidade por compressão na concavidade e medialização do centro de rotação; via de salvamento após falha de reparo (ROCKMAT cap. 16)"],
            ["Hemiartroplastia com cabeça CTA (lateralizada)", "Artropatia com ≥90° de elevação ativa e sem escape, ativos ou com risco de queda", "Articula com o arco coracoacromial íntegro (ROCKMAT cap. 16); Walch não a utiliza (comentário)"],
          ],
        },
        itens: [
          "Espaçador subacromial (balão): não descrito nas fontes deste tema (ver divergências).",
          "Enxertos de interposição/'patch' (derme, xenoenxerto, tela sintética com PRP): xenoenxerto suíno teve reação inflamatória estéril; dúvida sobre durabilidade entre cabeça e acrômio (ROCKMAT cap. 14 e comentário).",
          "Lesões maciças tratadas com tentativa de reparo: falha de cicatrização em 60–90%, mas com melhora clínica — atribuída à remoção da bursa inflamada e ao alisamento da interface (ROCKMAT cap. 14).",
        ],
        figs: ["ROCKMAT Fig. 16-113", "ROCKMAT Fig. 16-521"],
      },
      {
        t: "Técnica — mobilização e reparo das lesões maciças",
        itens: [
          "Após bursectomia/descompressão, liberar o plano entre o tendão e o colo da glenoide com elevador; perto do nervo supraescapular use o cautério com cuidado (a contração muscular avisa a proximidade) (ROCKMAT cap. 15).",
          "Deslizamento anterior do intervalo: liberar o bordo anterior do supraespinal do intervalo e do ligamento coracoumeral, do lateral para o medial, com tração lateral por portal acessório (ROCKMAT cap. 15).",
          "Deslizamento posterior: incisar entre supra e infraespinal; a espinha da escápula serve de referência; cuidado com o nervo supraescapular (ROCKMAT caps. 14 e 15).",
          "Se não houver reparo completo, priorizar a fixação do manguito posterior (infraespinal) para restabelecer o par de forças (ROCKMAT cap. 14).",
          "Subescapular retraído: liberar do coracoide inferolateral, liberar o intervalo, coracoplastia se impacto; retraído até a glenoide → via aberta (ROCKMAT cap. 15).",
          "Transferência do grande dorsal (Gerber): desinserir do úmero, passar entre deltoide e rotadores externos e fixar no tubérculo maior (ROCKMAT cap. 14).",
          "Smooth and move: via mini-aberta na rafe do deltoide (evitar desinserção); reproduzir os movimentos que causavam crepitação, ressecar bursa, alisar bordas e tubérculo, liberar ligamento coracoumeral se contraído, preservar o arco; fechar o deltoide com segurança para movimento imediato (ROCKMAT cap. 14).",
        ],
        figs: ["ROCKMAT Fig. 14-115", "ROCKMAT Fig. 14-116"],
      },
      {
        t: "Indicações comparativas — como escolher",
        itens: [
          "Elevação ativa boa + dor: conservador → desbridamento/smooth and move ± tenotomia da CLB, ou reparo parcial se o infraespinal for reparável (ROCKMAT cap. 14; comentário de Walch no cap. 16).",
          "Déficit de RE ativa com subescapular íntegro e sem artrose, jovem/ativo: transferência do grande dorsal ou do trapézio inferior (ROCKMAT cap. 14).",
          "Jovem com lesão posterossuperior irreparável, sem artrose, sem pseudoparalisia: considerar RCS (evidência limitada na fonte) (ROCKMAT cap. 14).",
          "Pseudoparalisia ou escape anterossuperior, artropatia (Hamada 4–5), idoso: artroplastia reversa; se redondo menor ausente, discutir transferência do grande dorsal junto (ROCKMAT cap. 16 e comentário).",
          "Revisão de reparo falho: contraindicada com escape anterossuperior ou pseudoparalisia → reversa; em idosos a reversa é preferível à revisão do reparo (ROCKMAT cap. 14, comentário).",
          "Fatores que pioram qualquer opção: depressão, conflitos trabalhistas, deltoide lesado, múltiplas cirurgias prévias (ROCKMAT cap. 14).",
        ],
      },
      {
        t: "Complicações e pós-operatório",
        itens: [
          "Reparo parcial: tecido ruim → re-ruptura frequente; exige proteção por meses e atrasa a reabilitação (ROCKMAT cap. 14).",
          "Transferência do grande dorsal: tala em abdução por 6 semanas, depois abdução e RE ativas; fortalecimento a partir de 3 meses por 6–9 meses (ROCKMAT cap. 14).",
          "Trapézio inferior: risco ao nervo acessório na dissecção medial (ROCKMAT cap. 14).",
          "Smooth and move: passivo e ativo no mesmo dia (programa 140/40); esporte só após 3 meses e com força quase normal (ROCKMAT cap. 14).",
          "Reversa: risco de fratura do acrômio com implantes que distalizam muito o úmero; quedas no idoso (ROCKMAT cap. 16).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Transferência do grande dorsal",
        texto:
          "Os autores do Rockwood cap. 14 relatam satisfação de 75–85% e falha de ~10%, com resultado durável. O comentarista internacional (Levy) achou os resultados decepcionantes: ganho de RE sem ganho de elevação.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Artropatia com elevação ativa preservada: cabeça CTA × não operar a articulação",
        texto:
          "Matsen (cap. 16) indica hemiartroplastia com cabeça CTA lateralizada se elevação ativa ≥90° sem escape. Walch (comentário) não usa a cabeça CTA: com boa elevação ativa propõe reparo parcial + tratamento da CLB; com perda da elevação, reversa.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Reconstrução da cápsula superior — livro desatualizado",
        texto:
          "O Rockwood (2017) diz que os resultados clínicos da RCS são limitados e questiona a durabilidade do enxerto. Desde então surgiram séries clínicas de médio prazo (Mihata e outros) com melhora de dor, elevação e espaço acromioumeral em pacientes selecionados — jovens, sem artrose, com subescapular íntegro —, com resultados mais variáveis quando se usa derme acelular. Segue como opção para casos selecionados, sem consenso sobre superioridade frente às transferências.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Espaçador subacromial (balão) — ausente das fontes",
        texto:
          "Nenhuma das fontes deste tema descreve o balão subacromial. No conhecimento atual, um ensaio randomizado britânico não mostrou benefício do balão sobre o desbridamento artroscópico isolado; nos EUA a aprovação baseou-se em estudo comparativo com o reparo parcial. Use com cautela e apenas em casos selecionados.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "Reversa para pseudoparalisia e escape anterossuperior",
        texto:
          "Matsen (cap. 16), Walch (comentário) e Levy (comentário do cap. 14) concordam: pseudoparalisia e escape anterossuperior contraindicam a revisão do reparo e indicam artroplastia reversa, sobretudo no idoso.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "Preservar o arco coracoacromial",
        texto:
          "Caps. 14 e 16 do Rockwood concordam que acromioplastia e secção do ligamento coracoacromial em lesões grandes favorecem escape anterossuperior; o arco deve ser preservado.",
        fontes: ["ROCKMAT"],
      },
    ],
    manejo: [
      "Medir elevação ativa × passiva e procurar escape anterossuperior: define o caminho (preservada → poupar a articulação; pseudoparalisia → reversa).",
      "Testar subescapular (belly press, bear-hug), infraespinal (ERLS) e redondo menor (hornblower); deltoide íntegro?",
      "RX padronizado (migração, acetabularização, artrose = Hamada) e RM/TC (retração, Goutallier de cada músculo, sinal da tangente).",
      "Excluir rigidez, fraqueza por desuso, neuropatia supraescapular e radiculopatia antes de operar.",
      "Iniciar conservador: infiltração subacromial se dor limitante + reabilitação do deltoide anterior e estabilizadores por 3 meses.",
      "Dor com boa elevação, sem artrose: desbridamento/smooth and move + tenotomia/tenodese da CLB, ou reparo parcial do infraespinal.",
      "Jovem, sem artrose, com déficit de RE e subescapular íntegro: discutir transferência (grande dorsal ou trapézio inferior) ou RCS.",
      "Pseudoparalisia, escape ou artropatia (Hamada 4–5), idoso ou falha de reparo: artroplastia reversa (± grande dorsal se redondo menor ausente).",
      "Avaliar quedas, equilíbrio e suporte domiciliar antes de qualquer artroplastia no idoso.",
    ],
    orientacoes: {
      conservador: [
        "Faça diariamente o programa de deltoide: deitado, empurre o braço para o teto com bastão leve; ao conseguir 20 repetições, aumente a inclinação do tronco até fazer sentado e em pé.",
        "Mantenha alongamentos suaves para não enrijecer o ombro.",
        "Use analgésico e, se indicado, infiltração para conseguir fazer os exercícios.",
        "Evite carregar peso com o braço afastado do corpo e movimentos bruscos.",
        "Retorne se surgir perda súbita da elevação ou se o ombro 'subir' ao tentar levantar o braço.",
      ],
      posop: [
        "Desbridamento/smooth and move: movimento passivo e ativo no mesmo dia; esporte após 3 meses com força quase normal.",
        "Reparo parcial: proteção em tipoia ~6 semanas, passivo protegido, fortalecimento tardio — tecido frágil.",
        "Transferência do grande dorsal: tala em abdução 6 semanas; depois abdução e RE ativas; fortalecimento a partir de 3 meses, por 6–9 meses.",
        "Reversa: seguir protocolo de artroplastia (tema próprio), com ênfase no deltoide.",
      ],
      fisioterapia: [
        "Ênfase no deltoide anterior e nos estabilizadores escapulares; manguito remanescente quando possível.",
        "Após transferência tendínea: reeducação motora (aprender a usar o músculo transferido para RE).",
        "Progressão guiada pela dor; recuar para alongamentos se houver crise dolorosa.",
      ],
      pode: [
        "Atividades da vida diária com o braço junto ao corpo.",
        "Hidroterapia e exercícios em cadeia fechada quando liberados.",
      ],
      naoPode: [
        "Carregar peso com o braço estendido ou acima da cabeça.",
        "Apoiar o peso do corpo no braço operado nas primeiras semanas após transferência ou reparo.",
        "Insistir em repetir reparo que já falhou em idoso com pseudoparalisia.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 14 (The Rotator Cuff — reparo parcial, smooth and move, transferências, RCS, falha), incluindo comentários" },
      { f: "ROCKMAT", ref: "cap. 15 (Shoulder Arthroscopy — Advanced Arthroscopic Repairs: Massive Rotator Cuff Tears)" },
      { f: "ROCKMAT", ref: "cap. 16 (Glenohumeral Arthritis — artropatia do manguito, pseudoparalisia, escape; comentário de Walch)" },
      { f: "ROCKMAT", ref: "cap. 13 (Glenohumeral Instability — falha do subescapular e transferência do peitoral)" },
      { f: "SPRSH", ref: "cap. 5 (Rotator Cuff Disorders in Athletes — biomecânica dos pares de força)" },
      { f: "EXAMSH", ref: "cap. 4 (Rotator Cuff Disorders — ERLS, hornblower, subescapular)" },
    ],
  },

  // ───────────────────────────── CAPSULITE ADESIVA E OMBRO RÍGIDO ─────────────────────────────
  {
    id: "oc-capsulite-rigidez",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Rigidez",
    titulo: "Capsulite adesiva e ombro rígido",
    resumo:
      "Perda de ADM ativa e passiva por contratura capsular. Separe a capsulite idiopática (primária, inclusive no diabético), autolimitada mas com sintomas residuais em parte dos pacientes, da rigidez adquirida (pós-traumática e pós-operatória), que responde pior a manipulação e liberação. O tratamento é escalonado: analgesia, corticoide intra-articular na fase dolorosa, alongamento sem forçar e, nos refratários após ~6 meses, liberação capsular artroscópica (± manipulação).",
    tags: ["capsulite adesiva", "ombro congelado", "ombro rígido", "rigidez pós-operatória", "rigidez pós-traumática", "diabetes", "hidrodilatação", "corticoide intra-articular", "manipulação sob anestesia", "liberação capsular artroscópica", "intervalo rotador", "artropatia pós-capsulorrafia"],
    secoes: [
      {
        t: "Definição e classificação",
        itens: [
          "Ombro congelado (consenso da ASES): restrição funcional da ADM ativa e passiva com RX glenoumeral essencialmente normal, exceto possível osteopenia ou tendinite calcária (ROCKMAT cap. 15).",
          "Definição da AAOS (1992): condição de etiologia incerta com restrição importante da ADM ativa e passiva na ausência de doença intrínseca conhecida do ombro (ROCKMAT cap. 19).",
          "Rockwood cap. 19 divide em idiopática (ombro congelado — inclui o diabético) e adquirida (pós-traumática, pós-cirúrgica). Zuckerman subdividiu a secundária em intrínseca (manguito, bíceps), extrínseca e sistêmica, mas só 66% dos cirurgiões concordaram (ROCKMAT cap. 19).",
          "Rockwood cap. 15 usa capsulite primária × secundária (associada a lesão intrínseca/extrínseca ou cirurgia) × rigidez pós-operatória/iatrogênica (ROCKMAT cap. 15).",
          "Contraturas localizadas: posterior isolada (GIRD do arremessador; 7 de 11 casos refratários com lesão parcial do manguito em uma série) e anterior após reparos não anatômicos — esta leva à artropatia pós-capsulorrafia (ROCKMAT cap. 19).",
        ],
        figs: ["ROCKMAT Fig. 19-1", "ROCKMAT Fig. 19-3"],
      },
      {
        t: "Epidemiologia e fatores de risco",
        itens: [
          "Incidência estimada 2–5%; predomina em mulheres de 40 a 60 anos (ROCKMAT cap. 15). Rara antes dos 40, exceto no diabético insulinodependente desde a infância (ROCKMAT cap. 19).",
          "Diabetes: associação bem documentada; quanto mais tempo de insulina, maior o risco e maior a resistência a todos os tratamentos; insulinodependentes há >10 anos evoluem pior (ROCKMAT cap. 19).",
          "Outros: doença da tireoide, autoimunes (ROCKMAT cap. 15); Dupuytren (associação 18–52%), Parkinson, AVC/hemorragia subaracnóidea, cirurgia cardíaca, neoplasias; herdabilidade 42% (ROCKMAT cap. 19).",
          "Tumor de Pancoast e carcinoma brônquico podem imitar a fase inicial — investigar quando a história não fecha (ROCKMAT cap. 19).",
        ],
      },
      {
        t: "Fisiopatologia e anatomia aplicada",
        itens: [
          "Sinovite inflamatória seguida de fibrose capsular por desequilíbrio de citocinas (TGF-β, PDGF, IL-1β, TNF-α, VEGF); fibroblastos e miofibroblastos semelhantes ao Dupuytren (ROCKMAT caps. 15 e 19).",
          "Contratura mais marcada no intervalo rotador, ligamento coracoumeral e cápsula anterior até o recesso axilar (ROCKMAT cap. 15). Vimentina só na cápsula anterior: contratura anterior com fibroplasia global (ROCKMAT cap. 19).",
          "Regiões capsulares e limitação: intervalo/LCU-LGUS tensos em RE com braço ao lado; LGUM em RE a 45° de abdução; banda anterior do LGUI em RE a 90°; cápsula posterior em RI com braço ao lado e, em elevação, a tensão migra para inferior (ROCKMAT cap. 19).",
          "Cápsula posterior tensa causa translação anterossuperior obrigatória da cabeça na flexão → impacto (ROCKMAT cap. 19).",
          "Rigidez adquirida é sobretudo extracapsular (planos subacromial/subdeltoide, bíceps aderido ao sulco, aderências do subescapular ao tendão conjunto), podendo contrair a cápsula depois (ROCKMAT cap. 19).",
        ],
        figs: ["ROCKMAT Fig. 19-2", "ROCKMAT Fig. 19-4", "ROCKMAT Fig. 19-5"],
      },
      {
        t: "Fases e história natural",
        tabela: {
          cab: ["Fase (Reeves)", "Clínica", "Duração (fonte)"],
          linhas: [
            ["1 — Congelamento (dolorosa)", "Dor intensa, noturna; perda progressiva de movimento", "2–9 meses (ROCKMAT cap. 19)"],
            ["2 — Congelado", "Dor diminui; ADM muito limitada em todos os planos; maioria diagnosticada aqui", "3–12 meses, pode ser refratária e durar mais (ROCKMAT cap. 19)"],
            ["3 — Descongelamento", "Retorno lento da ADM; desconforto residual cede", "Meses a anos (ROCKMAT cap. 19)"],
          ],
        },
        itens: [
          "Estágios artroscópicos de Neviaser: 1 sinovite eritematosa leve; 2 sinovite aguda com aderências nas pregas dependentes; 3 maturação das aderências com menos sinovite; 4 aderências crônicas sem sinovite (ROCKMAT caps. 15 e 19).",
          "Curso total classicamente de 2 a 3 anos, em contínuo (ROCKMAT cap. 15).",
          "Resultados de longo prazo divergem: resolução em todos os 50 pacientes em 10 anos (Miller); dor/rigidez residual em até 50% (Shaffer, ~7 anos), com restrição objetiva em 30%; rigidez residual em >60% em 4 anos (Reeves); 59% normais e 94% dos residuais leves (Hand); 94% quase normais com 'negligência benigna' (Vastamäki) (ROCKMAT caps. 15 e 19).",
        ],
        figs: ["ROCKMAT Fig. 19-6"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Diagnóstico de exclusão, clínico. Critérios comumente usados: ombro doloroso e rígido há ≥4 semanas, dor que atrapalha AVD/trabalho, dor noturna, restrição dolorosa ativa e passiva (elevação no plano da escápula <100°, perda >50% da RE em relação ao lado oposto) e RX normal (ROCKMAT cap. 15).",
          "Sinal-chave: RE passiva com braço ao lado limitada (intervalo/ligamento coracoumeral); comparar sempre com o lado contralateral (ROCKMAT caps. 15 e 19).",
          "RX obrigatório para excluir artrose, tendinite calcária, luxação posterior e lesão do manguito; osteopenia pode aparecer (ROCKMAT caps. 15 e 19).",
          "RM (não rotineira): espessamento do ligamento coracoumeral e do intervalo, obliteração do triângulo de gordura subcoracoide, espessamento capsular e perda do recesso axilar; a restrição correlaciona-se com a redução do volume articular (ROCKMAT cap. 15). Artrografia: volume reduzido e recessos obliterados (ROCKMAT cap. 14).",
          "US: sensibilidade 91%, especificidade 100% e acurácia 92% em relação à artrografia em estudo citado (ROCKMAT cap. 19).",
          "Diferencial: lesão parcial do manguito (dá rigidez; 62% de parciais do supraespinal na artro-RM de capsulite estágio 2), artrose (instalação em anos, não semanas), tendinite calcária, luxação posterior inveterada, neoplasia, radiculopatia (ROCKMAT caps. 14, 15 e 19).",
        ],
        figs: ["ROCKMAT Fig. 15-44"],
      },
      {
        t: "Tratamento conservador",
        itens: [
          "Base do tratamento inicial pela natureza autolimitada: fisioterapia + programa domiciliar; alongamentos forçados são contraindicados nas fases iniciais (ROCKMAT caps. 15 e 19).",
          "Programa de Jackins (Univ. de Washington): 5×/dia, 8–10 repetições, após calor local; nada de fortalecimento (nem isometria) até a ADM ficar quase normal (ROCKMAT cap. 19).",
          "Fisioterapia supervisionada melhora dor e ADM em até 90% dos casos crônicos; mas em ensaio, 89% da 'negligência supervisionada' × 63% da fisioterapia intensiva chegaram a Constant >80 em 24 meses — fisioterapia agressiva na fase dolorosa pode piorar (ROCKMAT cap. 19).",
          "Corticoide intra-articular: alivia sobretudo a dor (fases 1 e 2, inflamatórias); combinação injeção + fisioterapia superou injeção isolada, fisioterapia isolada e placebo em ensaio com 93 pacientes (ROCKMAT caps. 15 e 19).",
          "Guiar a injeção por imagem: muitos médicos não acertam a articulação às cegas. Subacromial é alternativa razoável (sem diferença após 6 semanas em estudo). Não é inócuo: há relatos de sepse e mionecrose por clostrídio (ROCKMAT cap. 19).",
          "Hidrodilatação/distensão (brisement): ruptura capsular por volume (ex.: 30 mL com contraste, corticoide e lidocaína); duas sessões com 3 semanas de intervalo + exercícios melhoraram, a terceira não acrescentou; resultados × manipulação variáveis; melhor em restrição menos grave (ROCKMAT cap. 19). Rockwood cap. 15 não a usa de rotina.",
          "Corticoide oral: efeito de curto prazo; os autores não usam de rotina e preferem o intra-articular (ROCKMAT caps. 15 e 19). Hialuronato e enzimas: sem benefício convincente (ROCKMAT cap. 19).",
          "Capsulite secundária na fase dolorosa: fisioterapia costuma exacerbar; analgesia e alongamento suave até a dor ceder; não manipular agressivamente (ROCKMAT cap. 15).",
        ],
      },
      {
        t: "Manipulação sob anestesia (MUA)",
        itens: [
          "Indicação (Rockwood cap. 19): sem progresso após 4–6 meses de exercícios regulares, ou sem alívio após corticoide intra-articular + 3 meses de exercícios. Hoje superada pela liberação artroscópica na prática dos autores (ROCKMAT cap. 19).",
          "Contraindicações: fase inflamatória, MUA prévia falha, lesão do manguito, osteopenia importante, lesão neurológica, rigidez pós-cirúrgica (sobretudo pós-reparo do manguito), pós-traumática e diabetes insulinodependente de longa data (recidiva alta) (ROCKMAT cap. 19).",
          "Técnica: escápula estabilizada, alavanca curta (mão no terço proximal do braço); romper primeiro a cápsula inferior (flexão no plano sagital, depois abdução), depois RE em abdução (anteroinferior), RE a 45° (LGUM), RE em adução (anterior/LGUS), adução cruzada e RI em abdução (posterior); força de 'dois dedos' nas rotações. Se não ceder, converter para liberação (ROCKMAT caps. 15 e 19).",
          "Complicações: taxa global ~0,4% em revisão sistemática, a fratura do úmero proximal é a mais comum; luxação, lesões do manguito/lábio, lesão de plexo (ROCKMAT cap. 15). Risco cumulativo <1% (ROCKMAT cap. 19).",
          "Evidência: ensaio randomizado recente sem benefício da MUA sobre o controle até 1 ano; em outra série, melhora mantida por 15 anos (ROCKMAT cap. 15).",
        ],
      },
      {
        t: "Liberação capsular artroscópica",
        itens: [
          "Cirurgia necessária em <5% dos ombros congelados idiopáticos (ROCKMAT cap. 19). Indicação: bloqueio mecânico passivo persistente após ~6 meses de tratamento (ROCKMAT cap. 15).",
          "Vantagens: trata sinovite e CLB (tenotomia/tenodese se tendinopatia, lesão parcial, subluxação ou excursão restrita), libera de forma controlada e completa e permite reabilitação agressiva imediata (ROCKMAT caps. 15 e 19).",
          "Passos: portal posterior; anterior acima do subescapular; sinovectomia; liberação do intervalo (LGUS, ligamento coracoumeral) começando anterior e inferior ao bíceps até a borda superior do subescapular → a cabeça desce e a visualização melhora; LGUM; cápsula anterior e banda anterior do LGUI até 6 h, em camadas, preservando subescapular e lábio (ROCKMAT caps. 15 e 19).",
          "Nervo axilar: liberação inferior em camadas, sob visão direta, 'de fora para dentro', com braço em adução e RE (ROCKMAT cap. 15).",
          "Posterior: liberar se RI restrita (ótica no portal anterior; cápsula junto à glenoide até a banda posterior do LGUI e conectar as capsulotomias) (ROCKMAT cap. 19). O cap. 15 raramente precisa da liberação de 360°; estudo nível III sem benefício de acrescentar a posterior (ROCKMAT cap. 15).",
          "Subacromial: aderências finas no idiopático; densas no pós-traumático/pós-operatório — liberar com radiofrequência sem lesar o manguito; preservar o arco salvo esporão importante (ROCKMAT cap. 19).",
          "Ao final, manipulação suave e registro da ADM para o fisioterapeuta (ROCKMAT cap. 19).",
          "Complicações: ~0,6% em revisão sistemática (infecção superficial e plexopatia braquial as mais comuns) (ROCKMAT cap. 15).",
          "Resultados: em comparação nível III, artroscopia teve o dobro de chance de ficar sem dor em 2 anos que a MUA; ganhos mantidos em 7 anos (Le Lièvre e Murrell). Diabéticos melhoram, mas menos (Constant pior aos 6 meses, tendência a rigidez em 2 anos); vão bem se operados precocemente (ROCKMAT caps. 15 e 19).",
        ],
        figs: ["ROCKMAT Fig. 15-45", "ROCKMAT Fig. 15-46", "ROCKMAT Fig. 15-47", "ROCKMAT Fig. 15-48", "ROCKMAT Fig. 19-7", "ROCKMAT Fig. 19-8", "ROCKMAT Fig. 19-9", "ROCKMAT Fig. 19-10"],
      },
      {
        t: "Rigidez pós-traumática e pós-operatória",
        itens: [
          "Rigidez adquirida responde pior: após liberação artroscópica, o grupo pós-operatório teve menos alívio, satisfação e função (Holloway) e o pós-traumático o pior Constant, dor, ADM e sono (Gerber) (ROCKMAT cap. 15).",
          "Pós-instabilidade: rigidez em 2,7–15% após artroscopia do ombro; capsulorrafia anterior excessiva (ou fechamento de forame sublabral) → contratura em RI, translação posterior da cabeça e artrose pós-capsulorrafia. Se a RE ficar <60% do lado oposto após falha do conservador, a liberação artroscópica tem bons resultados (ROCKMAT cap. 15).",
          "Pós-fratura do úmero proximal: fisioterapia costuma resolver sem consolidação viciosa; após osteossíntese, rigidez por redução ruim, cicatriz subdeltoide e do subescapular; artrólise artroscópica (tenólise do subescapular, liberação do LGUM) antes de pensar em osteotomia ou artroplastia; o habitual é retirada do material com lise aberta das aderências (ROCKMAT cap. 15).",
          "Manguito: rigidez pré-operatória é comum; déficit total de ADM >70% do lado normal → metade precisou de liberação após o reparo (Tauro), que recomenda recuperar a ADM antes de reparar; RI 'mão nas costas' foi o único preditor de rigidez pós-reparo (Trenerry). Pós-reparo rígido: manipulação ou liberação, verificando se o tendão não foi mal reduzido (ROCKMAT cap. 15).",
          "Liberação aberta (cicatriz extracapsular densa, cirurgia aberta prévia, artroplastia): via deltopeitoral; plano subdeltoide a partir da inserção do deltoide; preservar o ligamento coracoacromial; cuidado com nervos axilar e musculocutâneo e ramos motores do subescapular. Não fazer MUA quando a aderência é subdeltoide (risco de fratura e ruptura do subescapular) (ROCKMAT cap. 19).",
          "Meta: ≥40° de RE (sem dados que definam esse número como necessário). Se não alcançado: medialização do subescapular (~1 cm → +15–20° de RE, menor risco de ruptura; preferida) ou alongamento em Z de Neer em tendão espesso (~2 cm → ~+40° de RE) (ROCKMAT cap. 19).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Manipulação antes ou depois da artroscopia",
        texto:
          "O Rockwood cap. 15 prefere manipular primeiro e depois fazer a artroscopia (facilita a entrada e reduz lesão condral). O cap. 19 evita manipular antes, pois a hemartrose e o extravasamento atrapalham a visão, e faz a manipulação suave só ao final da liberação.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Papel da MUA isolada",
        texto:
          "Cap. 19: MUA indicada após 4–6 meses de exercícios, mas superada pela liberação artroscópica; muitas contraindicações. Cap. 15: não faz MUA isolada de rotina; cita ensaio randomizado sem benefício até 1 ano e série com bons resultados por 15 anos.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Liberação posterior",
        texto:
          "Cap. 19 libera a cápsula posterior sempre que a RI está restrita; cap. 15 raramente faz 360° e cita estudo nível III sem benefício de acrescentar a liberação posterior.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "História natural",
        texto:
          "As séries citadas vão da resolução completa em todos os pacientes (Miller, 10 anos) e 94% quase normais (Vastamäki) a sintomas residuais em até 50% (Shaffer) e rigidez residual em >60% (Reeves). Na prática: a maioria melhora, mas parte fica com restrição leve — avise o paciente.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Hidrodilatação",
        texto:
          "O cap. 15 não usa hidrodilatação de rotina. O cap. 19 revisa resultados positivos (duas sessões com intervalo de 3 semanas), e o comentarista acha razoável a distensão guiada por US em diabéticos não insulinodependentes com elevação passiva acima de ~120°, preferindo liberação artroscópica nos insulinodependentes.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "Corticoide intra-articular + exercícios na fase dolorosa",
        texto:
          "Caps. 15 e 19 concordam: na fase inflamatória/dolorosa, corticoide intra-articular (de preferência guiado por imagem) associado a fisioterapia/exercícios domiciliares é o melhor primeiro passo; alongamento forçado deve ser evitado.",
        fontes: ["ROCKMAT"],
      },
    ],
    manejo: [
      "Confirmar perda passiva (sobretudo RE com braço ao lado) comparada ao lado oposto e excluir com RX artrose, calcificação e luxação posterior.",
      "Perguntar trauma, cirurgia, imobilização prévia (rigidez adquirida) e rastrear diabetes e tireoide.",
      "Explicar fases e duração (2–3 anos no total, com melhora na maioria) — reduz ansiedade e cirurgias desnecessárias.",
      "Fase dolorosa: analgesia + corticoide intra-articular guiado por imagem; exercícios suaves sem dor; suspender fisioterapia que piora a dor.",
      "Fase congelada: programa de alongamento domiciliar várias vezes ao dia, supervisão periódica; sem fortalecimento até a ADM quase normal.",
      "Considerar hidrodilatação (até 2 sessões) se progresso lento e restrição não muito grave.",
      "Refratário após ~6 meses com bloqueio mecânico: liberação capsular artroscópica (± manipulação suave); diabético insulinodependente → preferir liberação a MUA.",
      "Rigidez pós-reparo do manguito: esperar ~6 meses e excluir tendão mal reduzido antes de liberar; pós-instabilidade com RE <60% → liberação.",
      "Pós-liberação: fisioterapia no mesmo dia, 5×/semana nas 2 primeiras semanas, bloqueio/cateter interescalênico para analgesia.",
    ],
    orientacoes: {
      conservador: [
        "Aplique calor antes e faça os alongamentos 5 vezes ao dia, 8–10 repetições cada, até sentir tensão — nunca forçando com dor intensa.",
        "Não faça exercícios de força até o movimento voltar quase ao normal.",
        "Use analgésico/AINE para dormir e conseguir exercitar; a injeção no ombro ajuda na fase de muita dor.",
        "Se a fisioterapia piorar muito a dor, faça uma pausa curta e retome com menor intensidade.",
        "A doença melhora sozinha na maioria, mas pode levar 1–3 anos; pode sobrar uma restrição leve.",
        "Diabéticos: controle glicêmico e atenção — a resposta costuma ser mais lenta.",
      ],
      posop: [
        "Dia 0: movimento passivo com o fisioterapeuta na ADM obtida na cirurgia; bloqueio/cateter para analgesia (internação de ~48 h em alguns serviços).",
        "Semanas 0–2: fisioterapia 5×/semana + exercícios em casa várias vezes ao dia; hidroterapia se disponível.",
        "Semanas 2–4: 3–4×/semana; depois transição para programa domiciliar; movimento completo costuma voltar em ~3 meses.",
        "Após alongamento do subescapular: RE passiva cautelosa por 2 meses e sem RI resistida por 3 meses; só ADM nas primeiras 6 semanas.",
      ],
      fisioterapia: [
        "Alongamento progressivo nos planos limitados: elevação, RE com braço ao lado e em abdução, RI e adução cruzada.",
        "Mobilização articular (sobretudo para RI) pelo fisioterapeuta acelera o ganho.",
        "Não usar aparelho de movimento passivo contínuo (CPM) após liberação na prática dos autores do cap. 19.",
        "Fortalecimento (isometria primeiro) só quando a ADM estiver quase simétrica.",
      ],
      pode: [
        "Usar o braço nas atividades do dia a dia dentro do conforto.",
        "Caminhar, bicicleta e exercícios aeróbicos sem impacto no ombro.",
      ],
      naoPode: [
        "Alongamento forçado ou manipulação vigorosa na fase dolorosa.",
        "Musculação/fortalecimento antes de recuperar o movimento.",
        "Imobilizar o ombro por longos períodos (piora a rigidez).",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 19 (The Stiff Shoulder), incluindo comentário internacional" },
      { f: "ROCKMAT", ref: "cap. 15 (Shoulder Arthroscopy — Arthroscopic Treatment of Shoulder Stiffness)" },
      { f: "ROCKMAT", ref: "cap. 14 (The Rotator Cuff — diagnóstico diferencial)" },
    ],
  },

  // ───────────────────────────── TENDINITE CALCÁRIA ─────────────────────────────
  {
    id: "oc-tendinite-calcaria",
    regiao: "ombro-cotovelo",
    aba: "ortopedia",
    grupo: "Manguito rotador",
    titulo: "Tendinite calcária do manguito",
    resumo:
      "Deposição reativa e cíclica de hidroxiapatita no tendão (sobretudo supraespinal), seguida de reabsorção espontânea e cicatrização — doença autolimitada, com pico de dor na fase de reabsorção. Tratar primeiro com AINE, fisioterapia e infiltração subacromial; barbotagem guiada por US e ondas de choque são opções antes da cirurgia; ressecção artroscópica para dor intensa refratária após ~6 meses.",
    tags: ["tendinite calcária", "tendinopatia calcária", "hidroxiapatita", "Uhthoff", "Gärtner", "barbotagem", "lavagem guiada por US", "ondas de choque", "ressecção artroscópica", "supraespinal"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Prevalência relatada 2–20%, muitas vezes achado incidental em RX de tórax; em 925 ombros dolorosos, 6,8%, maior entre 31 e 60 anos (ROCKMAT cap. 15).",
          "Faixa típica 30–60 anos (ROCKMAT cap. 3). Afeta qualquer tendão, mas o manguito é o mais comum; supraespinal na 'zona crítica' em 70–83% (ROCKMAT cap. 15).",
          "Patogênese: metaplasia mediada por células — tenócitos viram condrócitos que induzem calcificação; depois células gigantes fagocitam o depósito e o tendão remodela (ROCKMAT cap. 15). Não é degeneração do tendão como na lesão do manguito.",
          "Dor da fase aguda (reabsorção) é tão intensa que lembra cólica renal: o paciente busca quarto escuro e quieto (ROCKMAT cap. 3).",
          "Pode associar-se a rigidez; a definição de ombro congelado admite a presença de calcificação no RX (ROCKMAT cap. 15).",
        ],
        figs: ["ROCKMAT Fig. 15-50"],
      },
      {
        t: "Fases de Uhthoff e classificação radiográfica",
        tabela: {
          cab: ["Fase (Uhthoff)", "O que acontece", "Clínica"],
          linhas: [
            ["Pré-calcificação", "Metaplasia fibrocartilaginosa do tendão", "Em geral assintomática"],
            ["Calcificação — formativa", "Depósito de cristais, aspecto de giz, denso e bem delimitado", "Dor leve ou ausente; achado incidental"],
            ["Calcificação — repouso", "Depósito estável, envolvido por fibrocartilagem", "Pouca dor; dor mecânica/impacto se volumoso"],
            ["Calcificação — reabsortiva", "Vascularização, macrófagos e células gigantes; material pastoso/'pasta de dente' que pode romper na bursa", "Dor aguda muito intensa ('cólica renal' do ombro), bursite"],
            ["Pós-calcificação", "Tecido de granulação remodela o tendão", "Melhora progressiva"],
          ],
        },
        itens: [
          "Classificação radiográfica de Gärtner (consagrada): tipo I denso, homogêneo e de bordas nítidas (formativa); tipo II misto (bordas nítidas com interior translúcido ou vice-versa); tipo III translúcido, nebuloso e mal delimitado (reabsorção, tende a sumir).",
          "As fontes não detalham fases nem classificações (o cap. 15 remete à literatura e cita Uhthoff e Loehr ao falar do pico de dor na fase reabsortiva); as descrições acima são as consagradas, sem números.",
        ],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Clínica: dor anterolateral; na fase aguda, dor intensa, noturna, com limitação dolorosa global e às vezes rigidez; na crônica, dor de impacto (ROCKMAT caps. 3 e 15).",
          "Exame: crepitação à mobilização passiva pode ocorrer como na lesão do manguito; testes de impacto positivos (ROCKMAT cap. 3; EXAMSH cap. 4).",
          "RX: AP em RI e RE + axilar localizam o depósito — visível em RE e ausente em RI = parte anterior do supraespinal; o axilar distingue infraespinal e subescapular (ROCKMAT cap. 4).",
          "RM: define tamanho do depósito, quanto do tendão está envolvido, bursite reativa e eventual extensão intraóssea — útil antes da cirurgia (ROCKMAT cap. 4).",
          "US: localiza e guia a barbotagem; intraoperatoriamente reduz o número de punções para achar o depósito (ROCKMAT cap. 15).",
          "Diferencial: lesão do manguito (pode coexistir; avaliar integridade antes de operar), capsulite adesiva, artrite microcristalina/gota, infecção na fase aguda (ROCKMAT caps. 3 e 15).",
        ],
        figs: ["ROCKMAT Fig. 4-52", "ROCKMAT Fig. 4-53"],
      },
      {
        t: "Tratamento conservador e minimamente invasivo",
        itens: [
          "Primeira linha: AINE, fisioterapia com foco em ADM e modificação de atividade; explicar a história natural e o pico esperado de dor na fase de reabsorção (ROCKMAT cap. 15).",
          "Infiltração subacromial de corticoide: barata e segura; melhora dor, ADM e função versus placebo em vários estudos; facilita a fisioterapia (ROCKMAT cap. 15).",
          "Barbotagem/lavagem guiada por US: em ensaio randomizado, barbotagem e infiltração subacromial melhoraram em 1 ano, mas a barbotagem teve escores clínicos e redução do depósito significativamente melhores (de Witte) (ROCKMAT cap. 15).",
          "Ondas de choque extracorpóreas: em ensaio contra barbotagem, ambos melhoraram e reduziram o depósito; a barbotagem aliviou mais a dor nos primeiros 6 meses (ROCKMAT cap. 15).",
          "Todas são seguras, mas não há comparação com placebo que prove eficácia além da história natural, por ser doença autolimitada (ROCKMAT cap. 15).",
        ],
      },
      {
        t: "Ressecção artroscópica",
        itens: [
          "Indicação: dor intensa, refratária, que limita a ADM após ~6 meses de conservador (ROCKMAT cap. 15).",
          "Artroscópica virou padrão-ouro; ensaio com 38 pacientes aberto × artroscópico teve resultados equivalentes em 17 meses (ROCKMAT cap. 15).",
          "Planejamento: RX ortogonais e RM; radioscopia (ou US) disponível se o depósito for difícil de achar (ROCKMAT cap. 15).",
          "Passos: diagnóstico glenoumeral (integridade do manguito; marcar com fio o local do depósito se visto pelo lado articular) → bursectomia → palpar com probe e agulha (material em 'açúcar de confeiteiro') → incisão longitudinal no tendão, no sentido das fibras, sem violar o lado articular → retirar com probe/pinça → shaver em oscilação com aspiração para fragmentos → radioscopia de controle (ROCKMAT cap. 15).",
          "Equilíbrio: retirar o máximo possível sem comprometer o tendão a ponto de exigir grande reparo (ROCKMAT cap. 15).",
          "Defeito resultante: parcial bursal pequeno → não reparar; completo ou que viola o cabo → reparar (pontos simples na fenda intratendínea; âncora em fileira simples se em U e acometendo a pegada) (ROCKMAT cap. 15).",
          "Descompressão subacromial: controversa; fazer só se houver sinais de impacto mecânico (desfiamento do acrômio ou do ligamento coracoacromial, osteófito) e depois de retirar o depósito e tratar o manguito (antes do edema e sangramento) (ROCKMAT cap. 15).",
          "Também tratável artroscopicamente em locais atípicos (ventre medial do supraespinal, subescapular, CLB) (ROCKMAT cap. 15).",
        ],
      },
      {
        t: "Evolução, resultados e complicações",
        itens: [
          "Em geral autolimitada, com dor baixa; mas pode ser intensa, prolongada e incapacitante (ROCKMAT cap. 15).",
          "Após ressecção artroscópica: melhora significativa de dor e função em 70 ombros com 6 anos de seguimento (Balke) (ROCKMAT cap. 15).",
          "Calcificação residual: em 63 pacientes, quem ficou com resíduo no US em 2 anos teve função satisfatória, mas menos alívio da dor (Porcellini); outros estudos não confirmaram (ROCKMAT cap. 15).",
          "Complicações pouco frequentes: infecção, rigidez, lesão neurovascular e, raramente, tendinite ossificante (tratada com nova ressecção) (ROCKMAT cap. 15).",
          "Capsulite secundária pode surgir após ressecção de calcificação (ROCKMAT cap. 15).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Remover todo o depósito?",
        texto:
          "Porcellini relatou menos alívio da dor com calcificação residual; outros estudos não encontraram diferença. Os autores do Rockwood cap. 15 buscam o máximo de remoção sem criar grande defeito tendíneo.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "diverge",
        tema: "Descompressão subacromial associada",
        texto:
          "A literatura é controversa: há consenso em descomprimir se houver sinais de impacto mecânico, mas Jacobs não viu diferença funcional entre quem recebeu ou não descompressão. Balke mostrou índice acromial semelhante ao do impacto, sem diferença em Bigliani, inclinação ou ângulo lateral do acrômio; os autores decidem caso a caso.",
        fontes: ["ROCKMAT"],
      },
      {
        tipo: "concorda",
        tema: "Barbotagem como melhor opção não cirúrgica",
        texto:
          "Os dois ensaios citados no Rockwood cap. 15 favorecem a barbotagem guiada por US: melhor que a infiltração subacromial em escores e redução do depósito, e mais alívio da dor que as ondas de choque nos primeiros 6 meses — embora faltem comparações com placebo.",
        fontes: ["ROCKMAT"],
      },
    ],
    manejo: [
      "Suspeitar diante de dor anterolateral súbita e intensa em adulto de 30–60 anos; RX AP em RI e RE + axilar.",
      "Classificar o depósito (denso e nítido = formativa; nebuloso = reabsorção, tende a resolver) e checar o manguito (US/RM) se houver fraqueza.",
      "Crise aguda: AINE, gelo, tipoia por poucos dias, infiltração subacromial de corticoide; explicar que a dor da reabsorção costuma ser o pico antes da melhora.",
      "Fase crônica: fisioterapia para ADM e controle escapular; evitar imobilização prolongada (risco de rigidez).",
      "Sem melhora em 6–12 semanas com depósito denso: barbotagem/lavagem guiada por US (preferida) ou ondas de choque.",
      "Dor intensa e refratária após ~6 meses: ressecção artroscópica com RM prévia e radioscopia disponível.",
      "Repetir RX no seguimento; depósito desaparecendo com melhora clínica = alta.",
    ],
    orientacoes: {
      conservador: [
        "Na crise: gelo, anti-inflamatório pelo período indicado e repouso relativo; a infiltração costuma aliviar bem.",
        "A dor muito forte pode indicar que a calcificação está sendo reabsorvida — em geral melhora depois.",
        "Movimente o ombro dentro do conforto todos os dias para não enrijecer.",
        "Retorne se a dor não ceder em algumas semanas ou se surgir perda de movimento.",
      ],
      posop: [
        "Sem reparo do manguito: tipoia só para conforto por poucos dias; movimento passivo e ativo assistido desde o início.",
        "Com reparo do defeito: seguir protocolo de reparo do manguito (proteção ~6 semanas).",
        "Dor pós-operatória pode durar algumas semanas; a melhora completa leva meses.",
      ],
      fisioterapia: [
        "ADM precoce para prevenir rigidez/capsulite secundária.",
        "Depois: fortalecimento do manguito e dos estabilizadores escapulares, alongamento da cápsula posterior se houver impacto.",
      ],
      pode: [
        "Atividades leves abaixo do nível do ombro na fase aguda.",
        "Retomar esporte quando ADM e força estiverem normais e sem dor.",
      ],
      naoPode: [
        "Imobilizar o ombro por semanas na crise (risco de rigidez).",
        "Repetir infiltrações de corticoide em excesso sem reavaliar o plano.",
        "Esforço repetitivo acima da cabeça durante a crise.",
      ],
    },
    fontes: [
      { f: "ROCKMAT", ref: "cap. 15 (Shoulder Arthroscopy — Calcific Tendinitis, no item de rigidez)" },
      { f: "ROCKMAT", ref: "cap. 4 (Radiographic Evaluation — Calcific Tendinitis)" },
      { f: "ROCKMAT", ref: "cap. 3 (Clinical Evaluation — dor do depósito agudo, faixa etária)" },
      { f: "EXAMSH", ref: "cap. 4 (Rotator Cuff Disorders — testes de impacto)" },
    ],
  },
];
