import type { TemaMusc } from "./types";

// Aba Musculação — Alongamento/flexibilidade, 50+ e idosos, iniciantes.
// Texto em palavras próprias; números apenas quando presentes nas fontes citadas.
// Figuras: "<FONTE> p. <página do PDF>" (página da ilustração do exercício).

export const MUSC_FLEX_IDOSOS: TemaMusc[] = [
  // ───────────────────────────── FLEXIBILIDADE ─────────────────────────────
  {
    id: "m-flex-principios",
    genero: "todos",
    tipo: "flexibilidade",
    grupo: "Flexibilidade",
    titulo: "Alongamento e flexibilidade: tipos, efeitos e prescrição",
    resumo:
      "Flexibilidade é a amplitude de movimento (ADM) em torno de uma articulação; mobilidade é usar essa ADM com controle motor, força e equilíbrio. Alongamento estático e FNP são os métodos que mais aumentam a ADM estática; o dinâmico é o preferido no aquecimento. A frequência semanal pesa mais que a duração de cada sessão, e o alongamento isolado não tem relação consistente com prevenção de lesão.",
    tags: ["alongamento", "flexibilidade", "mobilidade", "alongamento estático", "alongamento dinâmico", "balístico", "FNP", "manter-relaxar", "contrair-relaxar", "reflexo miotático", "órgão tendinoso de Golgi", "aquecimento", "RAMP", "volta à calma"],
    secoes: [
      {
        t: "Conceitos",
        itens: [
          "Flexibilidade estática: ADM possível em movimento passivo, sem ação muscular voluntária (gravidade, parceiro ou aparelho geram a força). Flexibilidade dinâmica: ADM disponível em movimento ativo; costuma ser maior que a estática (NSCA cap. 15).",
          "ADM normal não garante movimento normal: a transferência direta da flexibilidade estática para o desempenho não é demonstrável. Por isso a NSCA prefere o termo mobilidade — ADM usada com controle, coordenação, equilíbrio e força (NSCA cap. 15).",
          "Objetivo é a flexibilidade ótima para a atividade, não a máxima: o atleta mais flexível nem sempre é o melhor, e tanto a rigidez quanto a hiperflexibilidade (p. ex., frouxidão em esportes de contato) aumentam o risco de lesão (NSCA cap. 15).",
          "Flexibilidade é uma das quatro qualidades físicas básicas, ao lado de força, resistência e velocidade; 'alongar' é o meio, 'flexibilidade' é a qualidade (STRETCH pp. 9–10).",
        ],
      },
      {
        t: "Fatores que determinam a flexibilidade",
        tabela: {
          cab: ["Fator", "Comentário"],
          linhas: [
            ["Estrutura articular", "Esferoides (quadril, ombro) têm a maior ADM; punho (elipsóidea) menos; joelho (gínglimo modificado), menos ainda. Não modificável."],
            ["Idade e sexo", "Jovens mais flexíveis que idosos; mulheres mais que homens. No idoso há fibrose (tecido conjuntivo substitui fibras), ligada à inatividade — e é treinável."],
            ["Músculo e tecido conjuntivo", "Músculo, unidade musculotendínea, tendão, ligamento, fáscia, cápsula e pele limitam a ADM; o alongamento explora a plasticidade (ganho de comprimento) desses tecidos."],
            ["Tolerância ao alongamento", "Quem tem mais ADM tolera mais desconforto; o treino regular aumenta essa tolerância e permite novos ganhos."],
            ["Controle neural", "A ADM depende tanto de aferências/eferências do sistema nervoso quanto da estrutura."],
            ["Treino resistido", "Programa completo, em ADM total, pode aumentar a flexibilidade; carga alta em ADM curta pode reduzi-la. Trabalhar agonista e antagonista."],
            ["Volume muscular", "Hipertrofia acentuada pode limitar a ADM (p. ex., bíceps e deltoide grandes dificultam alongar o tríceps)."],
            ["Nível de atividade", "Ativos são mais flexíveis, mas o tipo de atividade importa: só exercícios em ADM completa mantêm ou aumentam a flexibilidade."],
          ],
        },
        texto: "Resumo dos fatores da NSCA cap. 15.",
      },
      {
        t: "Mecanismo: reflexos e inibição",
        itens: [
          "Fuso muscular (paralelo às fibras) detecta variação de comprimento; estiramento rápido dispara o reflexo miotático, com contração do músculo alongado — limita a ADM e é o problema do alongamento com balanço (NSCA cap. 15; STRETCH p. 12).",
          "Alongamento lento e sustentado não dispara o reflexo; após alguns segundos a tensão cede parcialmente — sinal de execução correta (STRETCH p. 13).",
          "Órgão tendinoso de Golgi responde à tensão e relaxa o músculo: inibição autógena (contrair o músculo-alvo antes de alongá-lo) e inibição recíproca (contrair o antagonista durante o alongamento) — base da FNP (NSCA cap. 15).",
          "Não é só músculo: ligamentos, fáscias, cápsula e tendões também são tracionados; além do limite de resistência há lesão (entorse) (STRETCH p. 13).",
          "O ganho agudo de ADM é transitório: máximo logo após a sessão, durando de 3 min a 24 h; ganho duradouro exige programa regular, com melhora já em 2 a 8 semanas (NSCA cap. 15).",
        ],
      },
      {
        t: "Tipos de alongamento",
        tabela: {
          cab: ["Tipo", "Como é", "Prós", "Contras / quando usar"],
          linhas: [
            ["Estático ativo", "O próprio indivíduo leva ao fim da ADM com outros grupos musculares e sustenta (ex.: sentar e alcançar)", "Simples, seguro, sem reflexo de estiramento", "Difícil manter tensão adequada em algumas regiões"],
            ["Estático passivo", "Parceiro, aparelho ou gravidade sustentam a posição", "Permite chegar mais longe com o músculo relaxado", "Parceiro precisa de técnica; nunca forçar além do limite"],
            ["Dinâmico (guiado)", "Movimento ativo, controlado, em ADM ampla, com amplitude e velocidade crescentes; reproduz gestos do esporte", "Específico; mantém a temperatura; preferido no aquecimento", "Menos eficaz que estático/FNP para ADM estática"],
            ["Balístico", "Balanço/insistência no fim da ADM usando inércia", "Pode ser tão eficaz quanto o estático para ADM (NSCA)", "Dispara reflexo miotático; risco maior, sobretudo com lesão prévia; STRETCH desaconselha"],
            ["FNP", "Pré-alongamento + contração (isométrica ou concêntrica) do músculo-alvo e/ou do antagonista + novo alongamento", "Grande ganho de ADM", "Exige parceiro e técnica; reservado a quem já tem experiência"],
          ],
        },
        texto: "Classificação: estático, dinâmico e pré-contração (FNP) (NSCA cap. 15; STRETCH pp. 11–12).",
      },
      {
        t: "Como fazer — estático",
        itens: [
          "Levar lentamente até o ponto de resistência/desconforto leve — nunca dor — e manter sem movimento (NSCA cap. 15).",
          "Duração recomendada: 15 a 30 s por alongamento; 30 s têm suporte, com retorno decrescente acima disso (NSCA cap. 15).",
          "STRETCH: manter cerca de 10 a 20 s e repetir cada exercício 3 a 6 vezes; no estático passivo, ~20 s de manutenção, pausa de 20 a 30 s (alongando o antagonista no intervalo) e 3 a 4 repetições (STRETCH pp. 11, 14).",
          "Dor × desconforto: dor é aguda, insuportável e não cede ao relaxar a postura; desconforto é sensação de puxão que melhora com concentração (STRETCH p. 11).",
          "Respiração lenta e rítmica, expirando ao aprofundar; corpo sem tensão excessiva; concentração na região alongada (STRETCH pp. 10, 13).",
          "Monitorar perda de sensibilidade ou dor irradiada — estruturas neurais e vasculares também são alongadas (NSCA cap. 15).",
        ],
        figs: ["STRETCH p. 138"],
      },
      {
        t: "Como fazer — FNP (exemplo: isquiotibiais com parceiro)",
        tabela: {
          cab: ["Técnica", "Sequência (NSCA)", "Mecanismo"],
          linhas: [
            ["Manter-relaxar", "Pré-alongamento passivo 10 s → isometria dos isquiotibiais contra o parceiro 6 s → relaxa e alongamento passivo 30 s", "Inibição autógena"],
            ["Contrair-relaxar", "Pré-alongamento 10 s → extensão concêntrica do quadril contra resistência em toda a ADM → relaxa e alongamento passivo 30 s", "Inibição autógena"],
            ["Manter-relaxar com contração do agonista", "Igual ao manter-relaxar; na fase final o atleta contrai o quadríceps/flexores do quadril e avança na nova ADM", "Inibição recíproca + autógena — a mais eficaz"],
          ],
        },
        itens: [
          "Contrações estáticas de ~3 a 6 s a no máximo 20% da contração voluntária máxima; a 1ª repetição dá o maior ganho; 1 a 2 sessões/semana (NSCA cap. 15).",
          "Versão do STRETCH: alongar até desconforto → isometria do músculo alongado 6 a 8 s → relaxar 2 a 3 s sem mudar a postura → avançar alguns graus e manter 10 s → repetir mais 1 ou 2 vezes (STRETCH p. 12).",
        ],
      },
      {
        t: "Antes ou depois do treino?",
        itens: [
          "Sempre aquecer antes de alongar. STRETCH: 5 a 10 min de aeróbio leve, 2 a 3 min de mobilidade articular da região e adjacências e, se possível, alguns movimentos resistidos do músculo-alvo; sauna/calor passivo não substitui (STRETCH p. 10).",
          "Dois modelos: aquecimento → alongamento → atividade → alongamento; ou aquecimento → alongamento (a sessão é o próprio alongamento). Exceção sem aquecimento: alongar para desfazer rigidez de postura prolongada no trabalho (STRETCH pp. 13–14).",
          "No aquecimento, o estático é controverso: há estudos com queda de força, potência, velocidade e resistência de força; revisão de Kay e Blazevich não vê prejuízo com estímulos curtos — só acima de 60 s; Simic e cols. veem menos prejuízo abaixo de 45 s, mas ainda presente. Decidir por risco–benefício; seguir com atividade mais intensa atenua o efeito (NSCA cap. 15).",
          "Esportes de grande ADM (ginástica, artes marciais) podem exigir mais tempo de mobilização e algum estático no aquecimento; para a maioria, o dinâmico em padrões de movimento é o preferido (NSCA cap. 15).",
          "Aquecimento RAMP: elevar (temperatura, FC, fluxo, com gestos do esporte) → ativar e mobilizar (agachamento, afundo, padrões-chave) → potencializar (intensidade crescente até a da sessão). Aquecimentos de treino duram tipicamente 10 a 20 min (NSCA cap. 15).",
          "Pós-treino: alongar em 5 a 10 min após a sessão, com tecidos aquecidos; efeito sobre ganho de ADM e dor muscular é inconsistente. Sessão separada de flexibilidade, precedida de aquecimento geral, serve quando se precisa de mais ADM ou como recuperação no dia seguinte à competição (NSCA cap. 15).",
        ],
      },
      {
        t: "Prescrição: frequência, volume e intensidade",
        tabela: {
          cab: ["Variável", "NSCA", "STRETCH"],
          linhas: [
            ["Duração por alongamento estático", "15–30 s (30 s com retorno decrescente acima)", "~10–20 s; passivo ~20 s"],
            ["Repetições por exercício", "—", "3–6 (passivo: 3–4, pausa 20–30 s)"],
            ["Frequência para manter", "Frequência pesa mais que duração da sessão; tempo total diário importa", "3–7×/semana, ~15 min"],
            ["Frequência para melhorar", "Programa dedicado; ganho em 2–8 semanas", "5–6×/semana, 15–30 min (3–4×/semana de 20 min pode bastar)"],
            ["FNP", "1–2×/semana; 1 sessão/semana pode ser ótima", "Só para experientes"],
            ["Intensidade", "Desconforto leve; intensidades maiores sem benefício adicional", "Exigente, acima do cotidiano, sem dor"],
          ],
        },
        itens: [
          "Alongar quase todos os grupos em cada sessão, diferente da musculação dividida; se faltar tempo, dividir o corpo em duas metades em dias alternados (STRETCH pp. 14, 18).",
          "Começar pelas regiões mais rígidas; trocar exercícios a cada semana para evitar monotonia (STRETCH pp. 14, 18).",
          "Sedentário: primeiro ganhar alguma força e depois alongar, sem abandonar o treino de força (STRETCH p. 10).",
        ],
      },
      {
        t: "Flexibilidade, lesão e desempenho",
        itens: [
          "Não há relação consistente entre alongamento e prevenção de lesão; o foco do aquecimento deve ser desempenho e padrões de movimento (NSCA cap. 15).",
          "Excesso de treino de flexibilidade pode reduzir outras qualidades, como força; flexível não significa risco 'muito menor' de lesão, salvo em esportes que exigem ADM extrema (STRETCH p. 14).",
          "Ganhar ADM só faz sentido junto com força nessa ADM: aplicar força numa ADM maior aumenta o impulso e pode ser o elo que falta no treino de potência (NSCA cap. 15).",
          "Gestação: reduzir amplitude, séries e tempo; não ir ao limite articular (frouxidão hormonal); evitar decúbito ventral após o 1º trimestre e compressão do útero; levantar-se devagar do chão (STRETCH pp. 16–17).",
          "Lesões menores, pós-operatório e pós-imobilização: alongamento junto com força é indispensável, conforme prescrição do especialista; lesão de um segmento não impede alongar os demais (STRETCH p. 18).",
        ],
      },
      {
        t: "Erros comuns",
        itens: [
          "Confundir alongar com aquecer — o correto é aquecer e depois alongar (STRETCH p. 10).",
          "Balançar para 'chegar mais longe' — ativa o reflexo miotático e piora o ganho (STRETCH pp. 12–13; NSCA cap. 15).",
          "Alongar um músculo que está contraído para manter a postura (ex.: em pé, joelhos estendidos, tentar tocar o chão) — o clássico 'tocar a ponta dos pés' é ineficaz (STRETCH pp. 13, 138).",
          "Buscar 'alcançar o pé' em vez de alongar o músculo-alvo: arredondar a coluna ou fletir os joelhos para compensar (STRETCH p. 139).",
          "Alongar distraído (conversa, TV) — perde-se o ponto ótimo ou ultrapassa-se o limite (STRETCH p. 13).",
        ],
      },
      {
        t: "Avaliação simples de mobilidade",
        itens: [
          "Testes de quadril e ombro (as articulações mais móveis): aquecer antes, 3 tentativas, vale a melhor; não testar cansado ou lesionado (STRETCH p. 221).",
          "Ombro — alcance das mãos atrás das costas: um braço por cima da cabeça, outro por trás do tronco, medir a distância entre as pontas dos dedos (STRETCH p. 226).",
          "Ombro — bastão: com pegada pronada, passar o bastão da frente para trás por cima da cabeça, estreitando a pegada a cada tentativa; registra-se a largura da pegada menos a largura dos ombros (STRETCH p. 225).",
        ],
        figs: ["STRETCH p. 225", "STRETCH p. 226"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Alongamento dinâmico no aquecimento",
        texto: "STRETCH reserva o dinâmico a modalidades como artes marciais e dança e a praticantes treinados, não a iniciantes. A NSCA o coloca como método preferido no aquecimento da maioria dos esportes, desde que controlado e com amplitude progressiva.",
        fontes: ["STRETCH", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Alongamento balístico",
        texto: "STRETCH considera o balístico potencialmente lesivo e a evitar. A NSCA reconhece eficácia semelhante ao estático para ganho de ADM e admite seu uso com preparação adequada, com cuidado redobrado se houver lesão prévia.",
        fontes: ["STRETCH", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Tempo de manutenção do estático",
        texto: "As faixas se sobrepõem: 10–20 s repetidos 3–6 vezes (STRETCH) e 15–30 s com retorno decrescente acima de 30 s (NSCA). CORE50 propõe meta de 60 s em um alongamento de posteriores sentado para 50+, acima do que a NSCA considera necessário.",
        fontes: ["STRETCH", "NSCA", "CORE50"],
      },
      {
        tipo: "concorda",
        tema: "Aquecer antes de alongar",
        texto: "As duas fontes exigem atividade geral prévia para elevar a temperatura muscular antes de qualquer sessão de alongamento.",
        fontes: ["STRETCH", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Começar com estático (ativo/passivo) em todas as regiões; FNP só após domínio técnico e com parceiro treinado.",
        "Aumentar primeiro a frequência semanal, depois o tempo por sessão.",
        "Se o objetivo é melhorar ADM, passar de 3×/semana para 5–6×/semana (STRETCH).",
      ],
      seguranca: [
        "Desconforto leve, nunca dor; parar se houver parestesia ou dor irradiada.",
        "Com parceiro: combinar antes o exercício, o limite e um sinal para parar; movimentos sempre lentos.",
        "Coluna cervical: só estático, nunca balístico.",
      ],
      pode: [
        "Estático curto (<45–60 s) no aquecimento se seguido de atividade mais intensa.",
        "Estático e FNP após o treino ou em sessão própria.",
        "Alongar durante pausas no trabalho para aliviar rigidez postural.",
      ],
      naoPode: [
        "Alongar a frio para ganhar ADM.",
        "Balançar no fim da amplitude, sobretudo com lesão prévia.",
        "Forçar a articulação além do limite para 'ganhar' amplitude.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 15 (aquecimento e flexibilidade)" },
      { f: "STRETCH", ref: "pp. 9–18 (teoria), 138–139, 221–226 (testes)" },
      { f: "CORE50", ref: "pp. 200–201" },
    ],
  },

  {
    id: "m-flex-superiores",
    genero: "todos",
    tipo: "flexibilidade",
    grupo: "Flexibilidade",
    titulo: "Alongamentos de membros superiores, pescoço e tronco",
    resumo:
      "Seleção dos alongamentos estáticos mais úteis para peitoral, dorsais, ombro (deltoide e manguito), pescoço, braço, antebraço e tronco, com músculos-alvo, execução e cuidados. Regra geral: aquecer antes, tensão de desconforto leve, sem balanço, e o músculo alongado deve estar relaxado — nunca sustentando a postura.",
    tags: ["alongamento", "peitoral", "grande dorsal", "deltoide", "manguito rotador", "trapézio", "cervical", "bíceps", "tríceps", "flexores do punho", "extensores do punho", "oblíquos", "eretores da espinha", "gato", "escritório"],
    secoes: [
      {
        t: "Peitoral",
        itens: [
          "Rotação de tronco com braço fixo — alvo: peitoral maior; secundários: deltoide anterior, bíceps, coracobraquial, subescapular, peitoral menor. Como: de lado para a parede, braço abduzido à altura do ombro, palma apoiada, cotovelo levemente fletido; relaxar o peitoral e girar o tronco para o lado oposto. Mão mais alta enfatiza fibras inferiores; mais baixa, as superiores. Cuidado: não 'empurrar' a parede (STRETCH pp. 21–22).",
          "Canto de parede — alvo: ambos os peitorais maiores e deltoides anteriores. Como: braços em cruz (abdução de 90°) apoiados nas paredes; aproximar o corpo inteiro do canto com passos curtos. Erro: deixar os pés parados e 'cair' com o tronco — o peitoral contrai para segurar a postura (STRETCH pp. 23–24).",
          "Hiperextensão dos ombros com bastão — alvo: peitoral maior, subescapular, deltoide anterior. Como: em pé, bastão atrás do corpo com pegada pronada; elevar os braços em extensão até sentir o peitoral. Útil para aquecer ou soltar rigidez; ganho de ADM limitado sem parceiro (STRETCH pp. 27–28).",
        ],
        figs: ["STRETCH p. 21", "STRETCH p. 23", "STRETCH p. 27"],
      },
      {
        t: "Costas (grande dorsal, redondo maior, eretores)",
        itens: [
          "Suspensão na barra — alvo: grande dorsal, redondo maior. Como: pegada pronada, pés fora do chão, sem tensão. Pegada mais aberta enfatiza a porção lateral; supinada, o bíceps. Descomprime a coluna pela gravidade; cuidado ao acrescentar carga (cinto) — a coluna tolera carga axial, não tração intensa (STRETCH pp. 43–44).",
          "Inclinação lateral segurando uma barra vertical — alvo: grande dorsal, redondo maior, oblíquos, quadrado lombar (secundários: glúteo médio, TFL). Como: pés junto à barra, mãos acima da cabeça, deixar o corpo cair para o lado oposto. Cruzar a perna mais distante por trás enfatiza glúteo médio/TFL. Erro: girar o tronco de frente para a barra (STRETCH pp. 45–46).",
          "Prece em quatro apoios — alvo: grande dorsal, peitoral maior (secundários: redondo maior, glúteo máximo). Como: ajoelhado sobre colchonete, mãos à frente além da cabeça, cotovelos estendidos; levar o quadril para baixo e para trás, peito em direção às coxas (STRETCH pp. 49–50).",
          "Extensão dos braços à frente com dedos entrelaçados — alvo: romboides e musculatura paravertebral torácica. Como: em pé, joelhos e quadril levemente fletidos, palmas para fora; curvar as costas 'empurrando' com as palmas e afastando as escápulas. O estiramento deve ser sentido entre as escápulas, não nos braços (STRETCH pp. 57–58).",
        ],
        figs: ["STRETCH p. 43", "STRETCH p. 45", "STRETCH p. 49", "STRETCH p. 57"],
      },
      {
        t: "Ombro (deltoide e manguito)",
        itens: [
          "Adução horizontal do braço — alvo: deltoide posterior (secundários: romboides, tríceps, infraespinal, redondos). Como: em pé ou sentado, braço fletido à frente; a outra mão empurra o cotovelo contra o peito. Braço mais alto desloca a ênfase para fibras inferiores e redondo menor; mais baixo, para fibras superiores e supraespinal. Cuidado em luxação recidivante (STRETCH pp. 61–62).",
          "Mãos entrelaçadas atrás das costas — alvo: rotadores externos e internos, tríceps. Como: um braço por cima da cabeça, outro por baixo, tentar unir os dedos; quem não alcança usa corda com nós ou ajuda de parceiro nos cotovelos. Alternar o braço de cima a cada repetição; serve também de teste de mobilidade (STRETCH pp. 63–64).",
          "Rotação externa em decúbito no banco — alvo: subescapular (secundários: cabeça longa do bíceps, deltoide anterior). Como: braço para fora do banco, abdução de 90° e cotovelo a 90°; rodar externamente deixando a gravidade alongar. Pode-se segurar halter de 1 a 4 kg; descida sempre controlada. Variação em rotação interna alonga infraespinal — não deixar o ombro sair do banco (STRETCH pp. 71–72).",
        ],
        figs: ["STRETCH p. 61", "STRETCH p. 63", "STRETCH p. 71"],
      },
      {
        t: "Pescoço",
        itens: [
          "Adução do braço por trás das costas com inclinação da cabeça — alvo: trapézio, esternocleidomastóideo, levantador da escápula, escalenos. Como: diante do espelho, uma mão puxa o outro braço por trás das costas, cabeça inclina levemente para o lado da tração. Sem inclinar a cabeça, a ênfase passa ao ombro (STRETCH pp. 73–74).",
          "Inclinação lateral da cabeça — alvo: trapézio superior, ECM (secundários: escalenos, esplênios, levantador da escápula). Como: deixar a cabeça cair para um lado e aprofundar poucos graus com a mão do mesmo lado. Girar a face para o ombro alongado desloca a ênfase para a região posterior (STRETCH pp. 75–76).",
          "Flexão da cabeça — alvo: semiespinal, esplênios, extensores cervicais, trapézio. Como: sentado, mãos sobrepostas na região occipital; apenas o peso dos braços. Para focar os pequenos extensores suboccipitais, fazer o movimento na base do crânio com o queixo junto ao pescoço (STRETCH pp. 77–78).",
          "Rotação da cabeça assistida — alvo: ECM, esplênio, pequenos rotadores cervicais. Como: uma mão no queixo, a outra empurra o cotovelo para girar; mantém a musculatura cervical relaxada (STRETCH pp. 81–82).",
          "Regra da região: só estático, lento e controlado; nunca balístico nem 'girar de um lado para o outro'; manipulações rápidas só por profissional habilitado (STRETCH p. 82).",
        ],
        figs: ["STRETCH p. 73", "STRETCH p. 75", "STRETCH p. 77", "STRETCH p. 81"],
      },
      {
        t: "Braço: bíceps e tríceps",
        itens: [
          "Extensão passiva no banco Scott — alvo: bíceps braquial, braquiorradial (secundário: braquial). Como: barra leve com pegada supinada, cotovelos apoiados, deixar estender até o máximo; sair levantando do banco, não flexionando o cotovelo com a carga. Não usar halteres (perde-se a supinação) nem carga alta — risco para olécrano, cápsula, artéria braquial e ligamentos (STRETCH pp. 97–98).",
          "Hiperflexão do cotovelo por cima da cabeça — alvo: tríceps braquial (secundários: grande dorsal, redondo maior, ancôneo). Como: cotovelo fletido ao máximo, ombro fletido; a outra mão empurra o cotovelo para trás. Erros: apoiar o braço na cabeça forçando a cervical; deixar o cotovelo estender ao empurrar (STRETCH pp. 99–100).",
        ],
        figs: ["STRETCH p. 97", "STRETCH p. 99"],
      },
      {
        t: "Antebraço e mão",
        itens: [
          "Extensão dos braços à frente com dedos entrelaçados — alvo: flexores dos dedos (profundo, superficial, flexor longo do polegar), flexores do punho. Como: palmas viradas para fora, estender os cotovelos à frente. Indicado a quem usa intensamente as mãos (informática, construção) (STRETCH pp. 106–107).",
          "Mãos espalmadas na parede, dedos para baixo — alvo: flexores dos dedos e do punho. Cotovelos estendidos alongam toda a face anterior; semifletidos focam os pequenos flexores da mão. Aumenta-se a intensidade subindo as mãos na parede; variações em quatro apoios ou sentado com mãos atrás do corpo (STRETCH pp. 108–109).",
          "Flexão do punho com cotovelo estendido — alvo: extensores dos dedos e radiais do carpo. Como: braço ao longo do corpo, cotovelo estendido, flexionar forte o punho; rodar medialmente braço e antebraço intensifica. Ideal nas pausas do computador (STRETCH pp. 112–113).",
        ],
        figs: ["STRETCH p. 106", "STRETCH p. 108", "STRETCH p. 112"],
      },
      {
        t: "Tronco: abdome, flancos e coluna",
        itens: [
          "Elevação do tronco sobre os cotovelos — alvo: reto do abdome (secundários: oblíquos, transverso). Como: decúbito ventral, apoiar nos antebraços com tensão suave no abdome. Não buscar progredir nessa postura; a variação sobre as mãos (estender os cotovelos) hiperestende a lombar e é desaconselhada pelo autor (STRETCH pp. 192–193).",
          "Inclinação lateral segurando uma coluna — alvo: oblíquos, grande dorsal, quadrado lombar. Como: corpo encostado lateralmente no apoio, mão distante segura acima da cabeça, a próxima na altura da cintura; deixar cair lateralmente, arqueando o flanco. A gravidade basta (STRETCH pp. 196–197).",
          "Rotação do quadril em decúbito dorsal — alvo: oblíquos, glúteo máximo e médio, rotadores do quadril. Como: joelho semifletido levado ao lado oposto com a mão contralateral; ombro do outro lado e mão livre no chão; olhar para o lado oposto. Joelho estendido passa a envolver os isquiotibiais (STRETCH pp. 200–201).",
          "Gato — alvo: reto do abdome e eretores da espinha (mobilidade da coluna). Como: em quatro apoios, contrair o abdome arredondando a coluna e depois relaxar invertendo a curvatura; expirar ao contrair. Sempre sobre superfície acolchoada (STRETCH pp. 210–211).",
          "Extensão em decúbito dorsal sobre apoio lombar — alvo: reto do abdome, oblíquos, grande dorsal. Como: toalha ou colchonete enrolado sob a lombar, braços estendidos acima da cabeça. Indicado para dor postural da coluna, idosos e pessoas com dificuldade de movimento; apoio nem alto/duro demais nem baixo demais (STRETCH pp. 218–219).",
        ],
        figs: ["STRETCH p. 192", "STRETCH p. 196", "STRETCH p. 200", "STRETCH p. 210"],
      },
    ],
    orientacoes: {
      seguranca: [
        "Instabilidade glenoumeral ou luxação recidivante: evitar posições extremas de abdução + rotação externa e adução horizontal forçada (STRETCH p. 62).",
        "Cervical: sem balanço, sem rotação rápida; cefaleia ou tontura ao tracionar a cabeça → trocar por exercícios sem força das mãos (STRETCH pp. 56, 82).",
        "Extensão lombar sobre as mãos: evitar se houver dor facetária ou espondilolistese; preferir apoio nos cotovelos (STRETCH p. 192).",
      ],
      pode: [
        "Peitoral no canto e flexão de punho nas pausas do trabalho.",
        "Suspensão na barra para descomprimir a coluna, sem carga extra.",
      ],
      naoPode: [
        "Alongar o bíceps com halteres ou carga alta no banco Scott.",
        "Usar a cabeça como alavanca no alongamento de tríceps.",
      ],
    },
    fontes: [
      { f: "STRETCH", ref: "pp. 21–28 (peitoral), 43–58 (costas), 61–82 (ombro e pescoço), 97–100 (braço), 106–113 (antebraço), 192–219 (tronco)" },
    ],
  },

  {
    id: "m-flex-inferiores",
    genero: "todos",
    tipo: "flexibilidade",
    grupo: "Flexibilidade",
    titulo: "Alongamentos de quadril e membros inferiores",
    resumo:
      "Alongamentos estáticos de quadríceps, iliopsoas, isquiotibiais, tríceps sural, tibial anterior, glúteos, abdutores e adutores, com músculos-alvo, execução e cuidados. Ponto-chave da região: o músculo alongado não pode estar sustentando o equilíbrio — usar apoio ou posições sentadas/deitadas.",
    tags: ["alongamento", "quadríceps", "reto femoral", "iliopsoas", "isquiotibiais", "gastrocnêmio", "sóleo", "tibial anterior", "glúteo", "piriforme", "TFL", "adutores", "borboleta", "tornozelo"],
    secoes: [
      {
        t: "Quadríceps e iliopsoas",
        itens: [
          "Flexão do joelho em pé — alvo: quadríceps (secundário: iliopsoas). Como: apoiado para equilibrar, segurar o dorso do pé com a mão do mesmo lado e levar o calcanhar ao glúteo; sem fletir o quadril nem inclinar o tronco. Estender levemente o quadril alonga o reto femoral (biarticular); levar o joelho à frente tira tensão do reto e enfatiza os vastos. Variação deitado de lado (STRETCH pp. 132–133).",
          "Ajoelhado puxando o tornozelo — alvo: iliopsoas e reto femoral. Como: pé da frente firme com o joelho sobre ele (não à frente), joelho de trás no chão acolchoado; puxar o tornozelo de trás ao glúteo e levar a pelve para baixo e para frente. Sem segurar o pé, o foco fica no iliopsoas (STRETCH pp. 134–135).",
          "Passada ('stride') — alvo: iliopsoas (secundários: reto femoral, adutores, pectíneo). Como: passo largo à frente, pé de trás no chão, fletir o joelho de trás e baixar a pelve verticalmente; joelho da frente sobre o pé, nunca além dele; mãos na perna da frente ou num banco. Para o autor, o melhor exercício isolado para iliopsoas (STRETCH pp. 152–153).",
        ],
        figs: ["STRETCH p. 132", "STRETCH p. 134", "STRETCH p. 152"],
      },
      {
        t: "Isquiotibiais",
        itens: [
          "Flexão do quadril com joelho estendido, calcanhar apoiado à frente — alvo: isquiotibiais (secundários: grácil, sartório, poplíteo; gastrocnêmio/sóleo se dorsiflexão). Como: perna de apoio levemente fletida sustenta o peso; a outra estendida com o calcanhar à frente; coluna e cabeça alinhadas. Variação com o calcanhar sobre apoio na altura da cintura; apoios baixos obrigam a inclinar demais (STRETCH pp. 136–137).",
          "Sentado, joelhos estendidos — alvo: isquiotibiais, gastrocnêmio, sóleo. Como: fletir no quadril até a tensão posterior da coxa, sem o componente de equilíbrio. Erros: arredondar a coluna e fletir os joelhos para 'descer mais'. O objetivo não é tocar os pés (STRETCH pp. 138–139).",
          "Evitar: em pé, pernas cruzadas ou juntas, tentar tocar o chão — o músculo alongado precisa contrair para equilibrar, e balançar agrava pelo reflexo miotático (STRETCH p. 138).",
        ],
        figs: ["STRETCH p. 136", "STRETCH p. 138"],
      },
      {
        t: "Panturrilha e perna",
        itens: [
          "Gastrocnêmio no degrau — alvo: gastrocnêmio e sóleo. Como: em pé sobre um degrau, joelhos estendidos, apoiar só a metade anterior do pé e deixar o corpo descer suavemente. Nunca fletir o joelho nem balançar; não apoiar só os dedos; tênis com aderência é melhor que descalço; o peso corporal basta (STRETCH pp. 140–141).",
          "Sóleo com joelho semifletido — alvo: sóleo. Como: segurando um apoio, perna de trás com joelho semifletido e toda a planta no chão; ajustar a tensão aproximando o joelho da parede sem tirar o calcanhar (STRETCH pp. 144–145).",
          "Tibial anterior — alvo: tibial anterior, extensores longos dos dedos e do hálux. Como: sentado, perna cruzada sobre a outra, puxar a borda medial do pé em flexão plantar com a mão cobrindo pé e dedos. Variação: sentar sobre os calcanhares (toalha dobrada sob os pés, não sob os tornozelos). Útil para corredores com dor na região tibial (STRETCH pp. 148–149).",
          "Mobilização do tornozelo — alvo: fibulares e tibiais. Como: sentado, levar o pé a cada posição de tensão e sustentar alguns segundos antes de mudar — não apenas fazer circundução (STRETCH pp. 178–179).",
        ],
        figs: ["STRETCH p. 140", "STRETCH p. 144", "STRETCH p. 148", "STRETCH p. 178"],
      },
      {
        t: "Glúteos e rotadores do quadril",
        itens: [
          "Joelho ao peito em decúbito dorsal — alvo: glúteo máximo do lado fletido (secundários: glúteos médio e mínimo; iliopsoas da perna estendida). Como: abraçar a perna fletida contra o peito, a outra estendida no chão; se a perna de baixo subir, prender o pé (STRETCH pp. 154–155).",
          "Rotação do quadril deitado — alvo: glúteo máximo e médio (secundários: oblíquos, piriforme, gêmeos, obturadores). Como: perna fletida levada ao lado oposto com a mão contralateral, braço livre todo no chão, olhar para o lado oposto para não girar o tronco (STRETCH pp. 156–157).",
          "Flexão com rotação interna do quadril, sentado — alvo: glúteos máximo e médio (secundários: piriforme, isquiotibiais). Como: costas na parede, cruzar uma perna sobre a outra estendida e abraçá-la em direção ao tronco. Abraçar o joelho, não puxar o pé (tensão no joelho); não fletir o tronco nem tirar as costas da parede (STRETCH pp. 160–161).",
          "Adução da perna cruzada por trás, em pé — alvo: TFL e fibras superficiais do glúteo máximo. Como: de lado para um espaldar, cruzar a perna próxima ao apoio por trás da outra e descer o corpo levando-a em mais adução; tronco firme e vertical (STRETCH pp. 158–159).",
        ],
        figs: ["STRETCH p. 154", "STRETCH p. 156", "STRETCH p. 158", "STRETCH p. 160"],
      },
      {
        t: "Adutores",
        itens: [
          "Abdução sentado, joelhos estendidos — alvo: adutores magno, longo e curto (secundários: grácil, iliopsoas, isquiotibiais). Como: costas na parede (iniciantes), abrir as pernas com joelhos estendidos e calcanhares no chão. Se os isquiotibiais limitarem, fletir levemente os joelhos; variação com flexão do tronco à frente pelo quadril, não pela coluna (STRETCH pp. 164–165).",
          "Borboleta — alvo: adutores sem participação dos isquiotibiais. Como: sentado, costas na parede, plantas dos pés unidas, calcanhares perto da pelve, levar os joelhos ao chão. Proibido 'bater as asas' (balanço). Variação deitado com parceiro pressionando os joelhos gradualmente, sem descolar a lombar (STRETCH pp. 170–171).",
        ],
        figs: ["STRETCH p. 164", "STRETCH p. 170"],
      },
      {
        t: "Relevância por esporte",
        itens: [
          "Iliopsoas: decisivo na flexão do quadril (chute no futebol, corrida, artes marciais) e estabilizador da lombar e do quadril (STRETCH p. 127).",
          "Futebol: além do quadríceps, iliopsoas e adutores merecem atenção — negligenciá-los leva a queixas da lombar ao púbis (STRETCH p. 187).",
          "Corrida: tibial anterior e tríceps sural (STRETCH pp. 141, 149).",
          "Joelho em rotação com flexão é a base de lesões ligamentares em futebol, esqui, tênis e artes marciais — evitar posturas de rotação forçada do joelho nos alongamentos (STRETCH pp. 149, 161).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "concorda",
        tema: "Sentar-e-alcançar como alongamento estático",
        texto: "NSCA usa o sentado tocando os tornozelos como exemplo de estático (10–30 s, até desconforto leve). STRETCH aprova a versão sentada, mas condena a versão em pé com tentativa de tocar o chão e qualquer balanço.",
        fontes: ["NSCA", "STRETCH"],
      },
    ],
    orientacoes: {
      seguranca: [
        "Sempre com apoio para equilíbrio nos alongamentos em pé.",
        "Sentar sobre os calcanhares com os pés afastados (entre os pés) roda o joelho — evitar (STRETCH p. 149).",
        "Joelho da frente nunca além do pé nas passadas.",
      ],
      pode: [
        "Iliopsoas em passada e gastrocnêmio/sóleo após corrida.",
        "Borboleta e abdução sentado com as costas na parede.",
      ],
      naoPode: [
        "Balançar na borboleta ou no sentar-e-alcançar.",
        "Puxar o pé em vez do joelho nos alongamentos de glúteo.",
        "Acrescentar carga externa no alongamento de panturrilha no degrau.",
      ],
    },
    fontes: [
      { f: "STRETCH", ref: "pp. 127, 132–179, 187" },
      { f: "NSCA", ref: "cap. 15" },
    ],
  },
  {
    id: "m-flex-rotinas",
    genero: "todos",
    tipo: "flexibilidade",
    grupo: "Flexibilidade",
    titulo: "Rotinas de alongamento por objetivo e esporte",
    resumo:
      "Como montar rotinas de alongamento a partir da lógica do STRETCH e da NSCA: aquecimento dinâmico antes do treino, estático/FNP depois ou em sessão própria, pausas curtas no trabalho e ênfase nas regiões que cada esporte exige. Combinações em palavras próprias, não cópia de programas.",
    tags: ["rotina de alongamento", "aquecimento", "volta à calma", "pós-treino", "escritório", "pausa ativa", "corrida", "futebol", "tênis", "golfe", "artes marciais", "dança", "assimetria"],
    secoes: [
      {
        t: "Princípios para montar qualquer rotina",
        itens: [
          "Estrutura: aquecimento geral (5–10 min) → mobilidade articular da região (2–3 min) → alongamentos (STRETCH p. 10).",
          "Alongar quase todos os grupos em cada sessão; começar pelas regiões mais rígidas e terminar pelas mais flexíveis (STRETCH pp. 14, 18).",
          "Entre séries de um músculo, alongar o antagonista (ex.: isquiotibiais no intervalo do quadríceps) para ganhar tempo (STRETCH p. 14).",
          "Trocar exercícios a cada semana; sem tempo, dividir o corpo em duas metades em dias alternados (STRETCH p. 14).",
          "Dose de referência: 3–4×/semana com ~20 min já dá resultado em semanas; para melhorar, 5–6×/semana, 15–30 min (STRETCH pp. 14, 18). Na NSCA, 15–30 s por alongamento e frequência acima de duração (NSCA cap. 15).",
        ],
      },
      {
        t: "Rotina 1 — aquecimento antes do treino de força ou esporte",
        tabela: {
          cab: ["Fase", "Conteúdo", "Observação"],
          linhas: [
            ["Elevar", "Atividade leve que já imite o gesto do treino (trote, deslocamentos, ciclismo leve)", "Eleva temperatura, FC e fluxo"],
            ["Ativar e mobilizar", "Padrões dinâmicos: agachamento com alcance acima da cabeça, afundo com inclinação lateral, marcha com perna estendida, rastejar 'spiderman'", "Amplitude e velocidade crescentes, sempre controladas"],
            ["Potencializar", "Saltos baixos, arremesso de medicine ball, séries de aproximação do 1º exercício com carga crescente", "Mais importante quanto maior a demanda de velocidade/potência"],
            ["Estático (opcional)", "Curto, só nas regiões que exigem ADM extrema", "Evitar >60 s; seguir com atividade intensa"],
          ],
        },
        texto: "Lógica do protocolo RAMP (NSCA cap. 15). Para a maioria dos esportes, o dinâmico substitui o estático longo no aquecimento.",
      },
      {
        t: "Rotina 2 — volta à calma após musculação",
        itens: [
          "Dentro de 5–10 min do fim da sessão, com os tecidos ainda aquecidos (NSCA cap. 15).",
          "Escolher 1 alongamento por grupo treinado: dia de membros superiores → peitoral no canto, adução horizontal do ombro, tríceps por cima da cabeça, flexores do punho na parede; dia de membros inferiores → quadríceps em pé, passada para iliopsoas, isquiotibiais sentado, panturrilha no degrau, borboleta (STRETCH).",
          "Manter cada um 15–30 s, 2–4 repetições, sem balanço (NSCA cap. 15; STRETCH p. 14).",
          "Efeito sobre dor muscular tardia é incerto; o objetivo é manter/ganhar ADM (NSCA cap. 15).",
        ],
        figs: ["STRETCH p. 23", "STRETCH p. 99", "STRETCH p. 152", "STRETCH p. 170"],
      },
      {
        t: "Rotina 3 — pausa no escritório / postura prolongada",
        itens: [
          "Única situação em que se alonga sem aquecimento prévio: desfazer rigidez de posturas prolongadas — é mais mobilidade que treino de flexibilidade (STRETCH p. 14).",
          "Interromper o trabalho por alguns minutos várias vezes ao dia (STRETCH p. 15).",
          "Sequência sugerida (sentado ou em pé): inclinação lateral e flexão da cabeça → adução horizontal do ombro → extensão dos braços à frente arredondando as costas (romboides) → flexão do punho com cotovelo estendido e flexores na parede → em pé, quadríceps com apoio e passada curta para iliopsoas (STRETCH pp. 57, 61, 75–78, 108–113, 132, 152).",
          "Intensidade baixa: o objetivo é aliviar tensão, não progredir ADM.",
        ],
        figs: ["STRETCH p. 75", "STRETCH p. 57", "STRETCH p. 112"],
      },
      {
        t: "Rotina 4 — sessão dedicada a ganhar flexibilidade",
        itens: [
          "Aquecimento geral completo antes; pode ser usada como recuperação no dia seguinte a uma competição (NSCA cap. 15).",
          "Corpo inteiro, regiões rígidas primeiro; estático passivo ~20 s com pausa de 20–30 s, 3–4 repetições; com parceiro experiente, acrescentar FNP 1–2×/semana (STRETCH pp. 11–12; NSCA cap. 15).",
          "Ambiente aquecido, calmo, roupa que cubra o corpo; concentração na região alongada (STRETCH pp. 13, 15).",
        ],
      },
      {
        t: "Ênfase por esporte",
        tabela: {
          cab: ["Esporte / atividade", "Regiões prioritárias", "Comentário"],
          linhas: [
            ["Corrida", "Tríceps sural (gastrocnêmio e sóleo), tibial anterior, iliopsoas, isquiotibiais", "Tibial anterior ajuda a prevenir/aliviar dor na região tibial (STRETCH pp. 141–149)"],
            ["Futebol", "Iliopsoas, adutores, quadríceps, isquiotibiais", "Iliopsoas e adutores costumam ser negligenciados; queixas da lombar ao púbis (STRETCH pp. 127, 187)"],
            ["Arremesso, raquete, luta (beisebol, dardo, tênis, squash, boxe)", "Peitoral, deltoide anterior, rotadores do ombro", "Rotação de tronco com braço fixo reproduz a cadeia do arremesso (STRETCH p. 22)"],
            ["Esportes assimétricos (tênis, golfe, arremesso de peso, dardo, esgrima)", "Lado dominante × não dominante", "Pode exigir trabalho específico e assimétrico para compensar (STRETCH p. 74)"],
            ["Ginástica, artes marciais, dança", "Corpo inteiro, ADM extrema", "Mais tempo de mobilização e algum estático no aquecimento; dinâmico controlado (NSCA cap. 15; STRETCH p. 12)"],
            ["Força/potência (velocista, arremessador)", "Somente a ADM exigida pelo gesto", "Excesso de flexibilidade pode prejudicar força (STRETCH p. 14; NSCA cap. 15)"],
          ],
        },
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Estático antes da atividade",
        texto: "STRETCH propõe o modelo aquecimento → alongamento → atividade → alongamento, sem restringir o estático pré-atividade. A NSCA trata o estático no aquecimento como controverso, prefere o dinâmico e limita o estático a estímulos curtos seguidos de atividade intensa.",
        fontes: ["STRETCH", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Começar com 3×/semana e passar a 5–6×/semana se o objetivo for ganhar ADM.",
        "Introduzir FNP só depois de dominar o estático.",
      ],
      seguranca: [
        "Escritório: intensidade baixa, sem forçar a cervical.",
        "Antes de esportes de potência, evitar estático longo.",
      ],
      pode: ["Alongar o antagonista nos intervalos das séries.", "Usar a sessão de alongamento como recuperação ativa."],
      naoPode: ["Substituir o aquecimento por alongamento estático.", "Usar a mesma rotina sem variar por meses."],
    },
    fontes: [
      { f: "STRETCH", ref: "pp. 10–18, 22, 74, 127, 141–153, 187" },
      { f: "NSCA", ref: "cap. 15 (RAMP, programação do alongamento)" },
    ],
  },

  // ───────────────────────────── 50+ E IDOSOS ─────────────────────────────
  {
    id: "m-idosos-forca",
    genero: "todos",
    tipo: "idosos",
    grupo: "50+ e idosos",
    titulo: "Treino de força no idoso: sarcopenia, benefícios e prescrição",
    resumo:
      "Sarcopenia, perda de potência e osteoporose aumentam quedas, fraturas e dependência; o treino resistido progressivo é a única modalidade que aumenta força, potência e massa muscular no idoso. Começar leve (1 série de 8–12 a 40–50% 1RM) e progredir para 2–3 séries de 6–12 a 70–85% 1RM, 2–3×/semana, com potência e equilíbrio associados e sem Valsalva.",
    tags: ["idoso", "50+", "sarcopenia", "dinapenia", "osteoporose", "osteopenia", "quedas", "potência", "equilíbrio", "Valsalva", "densidade mineral óssea", "AVD", "exercise snacking"],
    secoes: [
      {
        t: "O que muda com a idade",
        itens: [
          "Sarcopenia: distúrbio muscular progressivo e generalizado associado a quedas, fraturas, incapacidade e mortalidade. A partir dos 30 anos caem área de secção e densidade muscular, a complacência tendínea diminui e aumenta a gordura intramuscular — mais acentuado nas mulheres (NSCA cap. 7).",
          "Atrofia ligada à inatividade e à desnervação seletiva das fibras tipo II. A potência cai mais rápido que a força — e é ela que garante subir escadas e andar com segurança (NSCA cap. 7).",
          "Em um levantamento, 40% das mulheres de 55–64 anos, 45% das de 65–74 e 65% das de 75–84 não conseguiam levantar cerca de 4,5 kg (NSCA cap. 7).",
          "Osso: osteopenia = DMO entre −1 e −2,5 DP do adulto jovem; osteoporose = abaixo de −2,5 DP; risco maior de fratura de quadril, coluna e punho na queda (NSCA cap. 7).",
          "Neuromuscular: menor força/potência, tempo de reação e equilíbrio; o idoso compensa com mais cocontração, o que reduz torque útil; menor potência de impulsão na marcha (NSCA cap. 7).",
          "No levantamento de peso competitivo, o desempenho cai cerca de 1% a 1,5% ao ano até ~70 anos e mais rápido depois (NSCA cap. 7).",
        ],
      },
      {
        t: "Efeitos do envelhecimento × do treino resistido",
        tabela: {
          cab: ["Variável", "Envelhecimento", "Treino resistido"],
          linhas: [
            ["Força, potência, resistência muscular", "↓", "↑"],
            ["Massa e tamanho das fibras", "↓", "↑"],
            ["Capacidade metabólica e taxa metabólica de repouso", "↓", "↑"],
            ["Gordura corporal", "↑", "↓"],
            ["Densidade mineral óssea", "↓", "↑"],
            ["Função física", "↓", "↑"],
          ],
        },
        texto: "Resumo da tabela de adaptações ao envelhecimento e ao treino (NSCA cap. 7).",
      },
      {
        t: "Benefícios demonstrados",
        itens: [
          "A capacidade de adaptação não muda com a idade. Idosos sedentários mais que dobraram a força de extensores e triplicaram a de flexores do joelho em 12 semanas; nonagenários (87–96 anos) ganharam força em 8 semanas (NSCA cap. 7).",
          "Metanálise com mais de 800 idosos de 75–97 anos: aumento de força e hipertrofia. Em termos relativos, homens e mulheres respondem de forma semelhante (NSCA cap. 7).",
          "Melhora de velocidade de marcha, subida de escadas, equilíbrio e atividade espontânea; força associa-se a menor risco cardiovascular, de diabetes tipo 2, de mortalidade por câncer e por todas as causas (NSCA cap. 7).",
          "Osso: metanálise com 1.130 participantes (~70 anos) mostrou ganho de força e de DMO do fêmur/quadril, favorecendo volume menor e carga externa maior; ≥2 sessões/semana de treino em alta velocidade aumentam DMO, mas o ganho se perde com >6 meses de interrupção (NSCA cap. 7).",
          "Destreino: parte das adaptações se perde em 12 semanas, mas é recuperada com o retorno — o treino é compromisso para a vida (NSCA cap. 7).",
          "Fontes populares citam ainda menos dor e rigidez, melhor humor, sono, imunidade e controle metabólico (SENIOR pp. 14–17).",
        ],
      },
      {
        t: "Avaliação antes de começar",
        itens: [
          "Questionário de história clínica e fatores de risco; liberação médica em casos selecionados (reabilitação cardíaca, sobreviventes de câncer). Cardiopatia, hipertensão, artrite, osteoporose e diabetes devem ser avaliadas por profissional de saúde (NSCA cap. 7).",
          "Avaliação basal, idealmente teste de força no próprio equipamento do treino; testes de RM são confiáveis no idoso com protocolo adequado (NSCA cap. 7).",
          "Sinais para parar e reavaliar: dor ou edema articular, palpitações, tontura ou dor torácica (SENIOR pp. 18–19).",
          "Verificar se a pessoa consegue descer e subir do chão com segurança antes de exercícios no solo (CORE50 pp. 34–38).",
        ],
      },
      {
        t: "Prescrição",
        tabela: {
          cab: ["Variável", "Início", "Meta / progressão"],
          linhas: [
            ["Séries × repetições", "1 série de 8–12", "2–3 séries de 6–12, 1–2 exercícios multiarticulares por grupo"],
            ["Intensidade", "40–50% 1RM", "60–80% → 70–85% 1RM, conforme tolerância"],
            ["Frequência", "2–3×/semana", "2–3×/semana; 48–72 h entre sessões"],
            ["Potência (após base geral)", "—", "1–3 séries de 6–10 rep a 40–60% 1RM, concêntrica rápida"],
            ["Equipamento", "Máquinas se houver déficit de equilíbrio", "Pesos livres e multiarticulares em pé, medicine ball, equilíbrio avançado"],
          ],
        },
        itens: [
          "Fonte de todos os números da tabela: NSCA cap. 7.",
          "Série única basta para força de membros superiores; múltiplas séries dão mais ganho em membros inferiores (NSCA cap. 7).",
          "Há relação dose–resposta: intensidades mais altas dão mais força máxima que moderadas ou baixas (NSCA cap. 7).",
          "Potência em alta velocidade dá mais ganho de potência com força semelhante ao treino lento; pliometria de baixa intensidade supervisionada é opção (NSCA cap. 7).",
          "Variar volume e intensidade ao longo do ano para evitar sobretreinamento (NSCA cap. 7).",
          "Dose mínima eficaz: ≤60 min/sessão, 2×/semana; 'exercise snacking' (vários blocos <10 min) e treino em casa também produzem adaptação, embora supervisão seja preferível (NSCA cap. 7).",
        ],
      },
      {
        t: "Quedas: força não basta",
        itens: [
          "Treino resistido isolado não reduz risco de quedas: precisa vir junto de equilíbrio e flexibilidade, em programa multidimensional, progressivo e frequente (NSCA cap. 7).",
          "Incluir equilíbrio, estabilização dinâmica, propriocepção e pliometria de baixa intensidade para melhorar a reação ao solo (NSCA cap. 7).",
          "Aeróbio também deve fazer parte; força e aeróbio podem ser treinados juntos (NSCA cap. 7).",
          "Prioridade funcional: grupos usados em carregar peso e subir escadas; exercícios de tibial anterior, glúteo médio e passo/degrau são úteis contra marcha arrastada e instabilidade lateral (NSCA cap. 7; SENIOR pp. 36, 78, 107).",
        ],
      },
      {
        t: "Osteoporose e saúde óssea",
        itens: [
          "Estímulo osteogênico exige especificidade (carregar a região de interesse), carga e velocidade suficientes, multiarticulares que passem força pela coluna e quadril, sobrecarga progressiva e variação; máquinas monoarticulares devem ser limitadas. Agachamento foi superior ao leg press para DMO do trocânter (NSCA cap. 5).",
          "Com carga/velocidade adequadas, cerca de 30–35 repetições de carga por sessão bastam para o estímulo ósseo (NSCA cap. 5).",
          "Na osteoporose estabelecida, programas de base doméstica priorizam coluna neutra e evitam flexão e rotação excessivas da coluna para reduzir risco de fratura vertebral por compressão (SENIOR p. 20).",
          "O ganho ósseo só se mantém enquanto o treino continua (NSCA cap. 7).",
        ],
      },
      {
        t: "Segurança",
        itens: [
          "Aquecer 5–10 min (aeróbio leve/moderado e calistenia); alongamento estático antes, depois ou ambos (NSCA cap. 7).",
          "Evitar manobra de Valsalva — eleva abruptamente PA sistólica e diastólica; sobretudo em coronariopatia, hipertensão não controlada, marca-passo/CDI (NSCA cap. 7).",
          "Toda a ADM sem dor; carga que não sobrecarregue excessivamente o sistema musculoesquelético; técnica antes de carga (NSCA cap. 7).",
          "Lesões vêm de programas mal desenhados: pouco intervalo entre séries/exercícios, exercícios tecnicamente difíceis demais ou aumento brusco da carga (NSCA cap. 7).",
          "Nutrição: proteína adequada é essencial para hipertrofia no idoso; dieta + treino dá mais hipertrofia que treino isolado (NSCA cap. 7).",
          "Dor muscular tardia em 24–48 h é esperada; dor que persiste além de alguns dias pede repouso e reavaliação (SENIOR p. 18).",
        ],
      },
      {
        t: "Mitos a desfazer",
        itens: [
          "'Machuca' — falso, se o programa for técnico, individualizado e supervisionado por profissional qualificado (NSCA cap. 7).",
          "'Não serve para quem tem doença cardiovascular ou osteoarticular' — falso: adapta-se com volume/intensidade menores, ADM reduzida, sem Valsalva e exercícios simplificados (NSCA cap. 7).",
          "'Toma muito tempo' / 'precisa de academia' — falso: 2×/semana e treino em casa já funcionam (NSCA cap. 7; SENIOR p. 14).",
          "'Vai ficar musculoso demais' / 'só pode peso leve' — falso: ganha-se força sem grande volume; carga maior é segura com progressão gradual (NSCA cap. 7; SENIOR p. 14).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Intensidade-alvo",
        texto: "NSCA orienta progredir até 70–85% 1RM (6–12 rep) e destaca carga alta para força e osso. SENIOR mantém 8–12 repetições com objetos domésticos e halteres leves, progredindo por peso, tempo de contração e equilíbrio — estímulo provavelmente abaixo do necessário para DMO.",
        fontes: ["NSCA", "SENIOR"],
      },
      {
        tipo: "diverge",
        tema: "Flexão e rotação de tronco",
        texto: "SENIOR declara seus exercícios seguros na osteoporose por evitar flexão e rotação excessivas da coluna. CORE50 inclui abdominal com rotação e torções sem citar osteoporose, apenas cautela em dor lombar e hipertensão. Em osteoporose, preferir a abordagem de coluna neutra.",
        fontes: ["SENIOR", "CORE50"],
      },
      {
        tipo: "concorda",
        tema: "Frequência e progressão",
        texto: "NSCA (2–3×/semana, início leve) e SENIOR (consistência antes de intensidade nas 2–4 primeiras semanas, 2–3 séries de 8–12 com 30–60 s de intervalo) convergem.",
        fontes: ["NSCA", "SENIOR"],
      },
    ],
    orientacoes: {
      progressao: [
        "1 série leve (40–50% 1RM) → 2–3 séries a 60–80% → 70–85% 1RM em multiarticulares (NSCA).",
        "Só depois da base geral acrescentar potência (40–60% 1RM, concêntrica rápida).",
        "Máquinas → pesos livres em pé → equilíbrio avançado.",
      ],
      seguranca: [
        "Sem Valsalva; expirar no esforço.",
        "48–72 h entre sessões no início.",
        "Osteoporose: coluna neutra, sem flexão/rotação carregadas do tronco.",
      ],
      pode: [
        "Agachamento, levantamento terra com técnica, subir degrau, carregar peso (farmer's walk).",
        "Treino em casa com elástico e halteres quando não houver academia.",
      ],
      naoPode: [
        "Começar com carga alta sem fase de adaptação.",
        "Contar só com força para prevenir quedas, sem equilíbrio.",
        "Treinar com dor articular, dor torácica, tontura ou palpitação.",
      ],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 7 (idosos); cap. 5 (adaptação óssea)" },
      { f: "SENIOR", ref: "pp. 13–21" },
      { f: "CORE50", ref: "pp. 34–38" },
    ],
  },
  {
    id: "m-idosos-exercicios",
    genero: "todos",
    tipo: "idosos",
    grupo: "50+ e idosos",
    titulo: "Exercícios e rotinas curtas para 50+ e idosos",
    resumo:
      "Repertório prático para 50+: exercícios sentados, em pé com apoio, com halter leve ou objetos domésticos, de equilíbrio, de potência e de core em coluna neutra. As rotinas de 10 minutos do SENIOR combinam 4 exercícios (2–3 séries de 8–12, 30–60 s de intervalo); o core segue progressão em 4 níveis (CORE50).",
    tags: ["idoso", "50+", "exercícios sentados", "cadeira", "equilíbrio", "elástico", "halter leve", "farmer's walk", "subir degrau", "core 50+", "coluna neutra", "rotina de 10 minutos", "quedas"],
    secoes: [
      {
        t: "Padrão de dose (SENIOR)",
        itens: [
          "Quase todos os exercícios: 8–12 repetições, 2–3 séries, 30–60 s de intervalo; isometrias como 'a cegonha' 10–15 s × 2–3; farmer's walk 15–20 passos por série (SENIOR pp. 25–111).",
          "Aquecimento de 5 min (marchar no lugar, subir escadas) e volta à calma de 5 min (caminhada lenta, alongamento leve) (SENIOR pp. 19–20).",
          "Nas 2–4 primeiras semanas, consistência antes de intensidade; cargas leves e técnica (SENIOR p. 17).",
          "Cada exercício tem versão fácil (apoio, menor amplitude, sem carga) e difícil (carga, pausa isométrica de 2–5 s, sem apoio, unilateral) (SENIOR p. 18).",
          "Carga improvisada: garrafas de água, galão, latas, mochila com livros, cesto de roupa (SENIOR p. 14).",
        ],
      },
      {
        t: "Membros inferiores em pé (com apoio)",
        itens: [
          "Agachamento — pés na largura dos ombros, quadril para trás como para sentar, peso nos calcanhares; fácil: sentar e levantar da cadeira; difícil: segurar peso junto ao peito ou pausar embaixo (SENIOR pp. 24–26).",
          "Agachamento na parede (wall sit) — costas na parede, pés ~30 cm à frente, descer até coxas paralelas e subir; dor no joelho → afastar os pés (SENIOR pp. 32–34).",
          "Elevação de panturrilha — de frente para a parede, mãos apoiadas; difícil: unilateral ou com pausa (SENIOR pp. 30–31).",
          "Elevação dos dedos (tibial anterior) — costas na parede, pés à frente, elevar os dedos e manter 5 s; combate a marcha arrastada (SENIOR pp. 77–78).",
          "Abdução e extensão de quadril em pé, flexão de joelho em pé (mesa flexora sem aparelho) — com a mão na parede, tronco ereto, sem balanço da perna (SENIOR pp. 35–41, 79–80).",
          "Afundo à frente, para trás e lateral — joelho da frente sobre o tornozelo; afundo para trás é mais estável; fácil: menor profundidade ou apoio (SENIOR pp. 44–47, 95–96).",
          "Subir degrau — na escada com corrimão, 8–10 por perna; usar a coxa, não impulso dos dedos (SENIOR pp. 105–107).",
          "Levantamento terra com cesto de roupa e dobradiça de quadril com cabo de vassoura nas costas — ensinam a pegar objetos do chão com coluna neutra (SENIOR pp. 50–51, 75–76).",
        ],
        figs: ["SENIOR p. 24", "SENIOR p. 32", "SENIOR p. 50", "SENIOR p. 105"],
      },
      {
        t: "Membros superiores sentado (halter leve ou garrafa)",
        itens: [
          "Desenvolvimento, elevação lateral e elevação frontal — sentado, coluna ereta, core ativado, até a altura do ombro (laterais/frontais) (SENIOR pp. 52–53, 58–59, 66–67).",
          "Rosca bíceps, tríceps francês sentado e tríceps coice com apoio — cotovelos junto ao corpo; histórico de lesão no ombro/cotovelo → reduzir amplitude no francês (SENIOR pp. 54–55, 70–71, 83–84).",
          "Encolhimento, círculos com os braços e rotação externa com adução das escápulas — postura, ombro e manguito (SENIOR pp. 56–57, 60–61, 64–65).",
          "Crucifixo invertido sentado (inclinado pelo quadril) e remada unilateral apoiada — dorsais e romboides contra a cifose postural (SENIOR pp. 72–74, 87–88).",
          "Flexão de braço na parede e mergulho na cadeira com braços — empurrar portas e levantar da cadeira (SENIOR pp. 81–82, 85–86).",
        ],
        figs: ["SENIOR p. 66", "SENIOR p. 72", "SENIOR p. 85", "SENIOR p. 87"],
      },
      {
        t: "Equilíbrio e potência",
        itens: [
          "A cegonha — de lado para a parede, empurrar o joelho fletido contra a parede 10–15 s; glúteo médio e core; difícil: 20–30 s ou caneleira (SENIOR pp. 27–29).",
          "Levantamento terra unilateral — dobradiça sobre uma perna, braços à frente; equilíbrio, posteriores e glúteo (SENIOR pp. 48–49).",
          "Círculos de quadril em pé e elevação de joelhos com apoio — mobilidade e controle unipodal (SENIOR pp. 42–43, 89–90).",
          "Escalador apoiado no balcão — velocidade de reação dos membros inferiores para recuperar o equilíbrio (SENIOR pp. 37–38).",
          "Potência: soco com halter leve e 'agachar e levantar' (pegar peso do chão e levar ao ombro rapidamente) — o mais rápido possível com segurança (SENIOR pp. 108–111).",
          "Farmer's walk — carregar peso nas duas mãos por 15–20 passos; força de preensão, tronco e marcha com carga (SENIOR pp. 102–104).",
        ],
        figs: ["SENIOR p. 27", "SENIOR p. 48", "SENIOR p. 102", "SENIOR p. 108"],
      },
      {
        t: "Core 50+ em coluna neutra (CORE50)",
        itens: [
          "Base: achar a coluna neutra em pé, deitado, sentado e em quatro apoios (orelha–ombro–quadril–tornozelo alinhados); aprender a descer e subir do chão em bloco (quatro apoios → sentar de lado → decúbito lateral → rolar) (CORE50 pp. 29–36).",
          "4 estágios: contrair músculos profundos → resistência deles → desafiar com movimentos dos braços → desafiar continuamente (CORE50 p. 25).",
          "Série em decúbito dorsal (começar por ela): posição fundamental com respiração diafragmática e 'braced', deslizar o calcanhar, tocar o calcanhar, inseto morto, ponte (elevação pélvica) (CORE50 pp. 57–90; SENIOR pp. 62–63, 97–100).",
          "Série em decúbito ventral e quatro apoios: elevação de braço, de perna e cruzada; braço e perna opostos (perdigueiro) com tronco imóvel (CORE50 pp. 91–113).",
          "Lateral: prancha lateral sobre joelho e antebraço; concha (clamshell) (CORE50 pp. 103–106; SENIOR pp. 93–94).",
          "Dose: iniciante 10 rep ou 30 s; intermediário 15 rep ou 45 s; avançado 20 rep ou 1 min; escolher 5–6 exercícios por várias semanas, após ≥10 min de aquecimento (CORE50 pp. 44–54).",
          "Rolo, bola e exercícios em pé sobre rolo são opcionais e avançados — só com equilíbrio comprovado; não são necessários para boa estabilidade (CORE50 pp. 38–45).",
        ],
        figs: ["CORE50 p. 30", "CORE50 p. 57", "CORE50 p. 104", "CORE50 p. 110"],
      },
      {
        t: "Rotinas de 10 minutos (lógica do SENIOR)",
        tabela: {
          cab: ["Objetivo", "Combinação de 4 exercícios", "Por quê"],
          linhas: [
            ["Corpo todo", "Desenvolvimento, agachamento, crucifixo invertido, panturrilha", "Alterna superior e inferior; multiarticulares"],
            ["Equilíbrio / quedas", "Terra unilateral, elevação dos dedos, elevação de joelho deitado, círculos de quadril", "Unipodal, tornozelo e propriocepção"],
            ["Osso", "Cegonha, subir degrau, farmer's walk, desenvolvimento", "Carga axial e impacto leve"],
            ["Postura", "Crucifixo invertido, adução escapular com rotação externa, flexão na parede, elevação frontal", "Dorso alto e escápulas"],
            ["Lombar", "Dobradiça de quadril, círculos de quadril, inseto morto, deslizar calcanhar", "Coluna neutra e core profundo"],
            ["Quadril dolorido", "Abdução em pé, extensão em pé, concha, afundo lateral", "Glúteo médio/máximo"],
            ["Joelho dolorido", "Cegonha, concha, agachamento, elevação lateral deitado", "Controle do quadril antes do joelho"],
            ["Potência", "Soco, escalador, agachar e levantar, subir degrau", "Velocidade de movimento"],
          ],
        },
        itens: [
          "Cada linha resume a lógica de uma rotina do livro (25 no total, 4 exercícios cada, 2–3 séries de 8–12 com 30–60 s de intervalo); depois de dominar os exercícios, montar a própria rotina com 4 favoritos (SENIOR pp. 20–21, 116–167).",
          "Útil como 'exercise snacking' — blocos curtos ao longo do dia, aceitos pela NSCA como dose eficaz para função básica (NSCA cap. 7).",
        ],
        figs: ["SENIOR p. 37", "SENIOR p. 62"],
      },
      {
        t: "Regras de segurança específicas",
        itens: [
          "Regra das 2 horas: se a dor estiver maior 2 h após o exercício do que antes, reduzir (CORE50 pp. 26, 38).",
          "Evitar exercícios de core logo ao acordar (pressão discal maior pela manhã, segundo o autor) (CORE50 p. 26).",
          "Não prender a respiração em isometrias; cardiopatas devem evitar exercícios estáticos; prancha e prancha lateral contraindicadas em hipertensão ou problema no ombro (CORE50 pp. 27, 101–103).",
          "Superfície antiderrapante, calçado firme, cadeira estável com encosto; usar o mínimo de apoio necessário nos exercícios de equilíbrio (SENIOR pp. 103, 121–123).",
          "Parestesia → procurar profissional de saúde (CORE50 p. 38).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Frequência do core",
        texto: "CORE50 recomenda core diário (ou frente e trás em dias alternados), com foco em resistência. NSCA, para treino resistido no idoso, recomenda 2–3×/semana com 48–72 h de recuperação; a diferença se explica pela baixa intensidade do core de estabilização.",
        fontes: ["CORE50", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Joelho à frente da ponta do pé",
        texto: "SENIOR orienta que o joelho não ultrapasse os dedos no agachamento. A NSCA não impõe essa regra de forma geral; no idoso com dor, reduzir amplitude é a adaptação proposta pelas duas.",
        fontes: ["SENIOR", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Versão fácil → padrão → difícil (carga, pausa de 2–5 s, sem apoio, unilateral) (SENIOR).",
        "Core: decúbito dorsal → ventral/quatro apoios → lateral/prancha → instável (CORE50).",
        "Aumentar a velocidade nos exercícios de potência só com técnica estável.",
      ],
      seguranca: [
        "Liberação médica antes de começar; parar com dor torácica, tontura, palpitação ou dor/edema articular.",
        "Osteoporose: evitar abdominais com flexão e torções; preferir inseto morto, deslizar calcanhar, perdigueiro.",
      ],
      pode: ["Treinar em casa com objetos do dia a dia.", "Fazer 2–3 rotinas curtas por dia."],
      naoPode: ["Exercícios em rolo/bola sem equilíbrio suficiente.", "Prancha em hipertenso não controlado."],
    },
    fontes: [
      { f: "SENIOR", ref: "pp. 14–111 (exercícios), 116–167 (rotinas)" },
      { f: "CORE50", ref: "pp. 25–54 (programas), 57–113 (exercícios)" },
      { f: "NSCA", ref: "cap. 7" },
    ],
  },

  // ───────────────────────────── INICIANTES ─────────────────────────────
  {
    id: "m-iniciante",
    genero: "todos",
    tipo: "fundamentos",
    grupo: "Iniciantes",
    titulo: "Primeiros 3 meses: como começar na musculação",
    resumo:
      "Nos primeiros meses o ganho de força é sobretudo neural (aprendizagem motora); hipertrofia evidente aparece depois de ~10 semanas. Iniciante: 2–3 sessões/semana de corpo todo, 1–3 séries por exercício multiarticular, 8–12 repetições (hipertrofia) com técnica antes de carga, e progressão conservadora pela regra 2 por 2.",
    tags: ["iniciante", "primeiros meses", "adaptação neural", "corpo todo", "frequência", "progressão", "regra 2 por 2", "dor muscular tardia", "DOMS", "técnica", "respiração", "Valsalva", "aquecimento"],
    secoes: [
      {
        t: "Fisiologia das primeiras semanas",
        itens: [
          "Adaptações neurais (aprendizagem motora, coordenação, recrutamento) predominam no início, sem hipertrofia substancial; após ~10 semanas a hipertrofia passa a contribuir mais para força e potência (NSCA cap. 5).",
          "Não treinados ativam apenas parte da musculadura em esforço máximo (um estudo: 71%) — daí o ganho rápido de força inicial (NSCA cap. 5).",
          "Educação cruzada: treinar um membro aumenta a força do contralateral (média ~8%, até 22% em 4–12 semanas), mecanismo central (NSCA cap. 5).",
        ],
      },
      {
        t: "Estrutura recomendada",
        tabela: {
          cab: ["Variável", "Iniciante (NSCA)"],
          linhas: [
            ["Frequência", "2–3 sessões/semana; ≥1 e ≤3 dias de descanso entre sessões do mesmo grupo"],
            ["Organização", "Corpo todo; em 2×/semana, espaçar (seg/qui ou ter/sex)"],
            ["Séries", "1–3 por exercício principal; acrescentar séries com a adaptação"],
            ["Repetições — hipertrofia", "8–12"],
            ["Repetições — resistência muscular", "12–15"],
            ["Repetições — força", "≤6 (após domínio técnico)"],
            ["Ordem", "Alternar empurrar e puxar — ideal para iniciante ou quem retorna"],
          ],
        },
        texto: "Divisões por grupo muscular (split) são opção de intermediários e avançados; com volume igual, split e corpo todo dão a mesma hipertrofia e força (NSCA cap. 18).",
      },
      {
        t: "Exemplo de sessão de corpo todo",
        itens: [
          "Aquecimento geral 5–10 min (bicicleta, caminhada, escada) + 1–2 séries leves de aproximação do 1º exercício (BBBEG p. 15).",
          "Bloco principal alternando padrões: agachamento (ou leg press) → supino/flexão de braço → levantamento terra romeno com halteres → remada → desenvolvimento → prancha.",
          "1–3 séries de 8–12, terminando cada série com repetições em reserva; volta à calma com alongamentos leves (NSCA cap. 18; WOMEN p. 17).",
          "Técnica: coluna neutra, core ativado ('umbigo para dentro'), expirar na fase concêntrica e inspirar na excêntrica — prender o ar eleva a PA e pode causar tontura ou síncope (W90 p. 21; WOMEN p. 19).",
        ],
        figs: ["SENIOR p. 24", "SENIOR p. 50"],
      },
      {
        t: "Progressão",
        itens: [
          "Regra 2 por 2: se completar 2 ou mais repetições acima da meta na última série em 2 sessões seguidas, aumentar a carga na sessão seguinte (NSCA cap. 18).",
          "Limitação: pode induzir treino até a falha e não considera técnica; não aumentar carga se a técnica ainda varia (NSCA cap. 18).",
          "Incrementos para os mais fracos/menos treinados (≈3 séries de 5–10): membros superiores 1–2 kg, inferiores 2–4 kg; ou 2,5–10% relativos (NSCA cap. 18).",
          "Variar uma variável por vez (séries, repetições, tempo, intervalo ou carga) (WOMEN p. 166).",
          "Registrar cargas, séries, repetições e intervalos em diário de treino (BBBEG p. 87; WOMEN p. 21).",
        ],
      },
      {
        t: "Dor muscular tardia (DOMS)",
        itens: [
          "Surge 24–48 h após o treino, sobretudo nas primeiras sessões; é resposta normal de adaptação (WOMEN p. 17; W90 p. 15; SENIOR p. 18).",
          "Não é medida de bom treino: o objetivo não é sair dolorido de toda sessão (WOMEN p. 18).",
          "Diferenciar de lesão: dor que melhora em poucos dias × dor articular, localizada ou persistente (SENIOR p. 18).",
          "Crioterapia reduz sintomas, mas o uso rotineiro não é recomendado por poder prejudicar a síntese proteica (NSCA cap. 23).",
          "Dar 1–2 dias de recuperação ao mesmo grupo muscular; ao menos 1 dia de descanso completo por semana (WOMEN pp. 17, 166).",
        ],
      },
      {
        t: "Erros comuns do iniciante",
        itens: [
          "Começar com volume ou dias demais — gera expectativas irreais e desistência; começar com menos dias e acrescentar (WOMEN p. 15).",
          "Pular aquecimento e volta à calma (WOMEN pp. 16–17, 20).",
          "Aumentar carga à custa da técnica.",
          "Treinar até a falha em todas as séries — não é necessário para adaptação (NSCA cap. 18).",
          "Treinar doente ou exausto (BBBEG p. 13).",
        ],
      },
      {
        t: "Quando procurar avaliação antes",
        itens: [
          "Cardiopatia, dor torácica, tontura/síncope, problema ósseo ou articular que piore com atividade, uso de anti-hipertensivo ou medicação cardíaca, gestação (W90 p. 10).",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Volume inicial",
        texto: "W90 propõe já nas semanas 1–3 de 3 a 5 séries com carga leve e 8–15 repetições (semana 1: 3×12–15 em sessões de 10–15 min). NSCA recomenda 1–3 séries para iniciantes, acrescentando séries com a adaptação.",
        fontes: ["W90", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Divisão de treino no iniciante",
        texto: "BBBEG recomenda desde o início divisão por grupos (costas-bíceps, pernas-abdome, peito-tríceps), cada grupo 1×/semana, 3 séries × 3 exercícios. NSCA indica corpo todo 2–3×/semana para iniciantes e não mais que 3 dias sem estimular o mesmo grupo.",
        fontes: ["BBBEG", "NSCA"],
      },
      {
        tipo: "diverge",
        tema: "Falha muscular",
        texto: "W90 e BBBEG estimulam treinar perto da falha (W90: aumentar a carga se couberem mais 4 repetições na 8ª; BBBEG: série principal 'o máximo de repetições'). NSCA considera a falha desnecessária e prefere manter repetições em reserva.",
        fontes: ["W90", "BBBEG", "NSCA"],
      },
      {
        tipo: "concorda",
        tema: "Frequência mínima",
        texto: "WOMEN (mínimo 2×/semana, ideal ≥3) e NSCA (2–3×/semana para iniciantes) convergem.",
        fontes: ["WOMEN", "NSCA"],
      },
    ],
    orientacoes: {
      progressao: [
        "Meses 1–3: técnica e regularidade; corpo todo 2–3×/semana; 1 → 3 séries.",
        "Carga pela regra 2 por 2, com técnica estável.",
        "Após 3 meses, considerar 3–4×/semana e divisão superior/inferior (NSCA: intermediário 3–4×/semana).",
      ],
      seguranca: [
        "Expirar no esforço; evitar Valsalva prolongada.",
        "Parceiro/auxílio em cargas próximas do máximo; não soltar os pesos.",
      ],
      pode: ["Máquinas e halteres para aprender os padrões.", "Treino em casa com peso corporal e elástico."],
      naoPode: ["Começar com split de 5–6 dias.", "Ignorar dor articular persistente."],
    },
    fontes: [
      { f: "NSCA", ref: "cap. 5 (adaptações neurais), cap. 18 (programação: tabelas 18.4, 18.12, 18.13), cap. 23 (crioterapia)" },
      { f: "W90", ref: "pp. 10, 15–23, 31–38" },
      { f: "BBBEG", ref: "pp. 7–20, 87" },
      { f: "WOMEN", ref: "pp. 15–21, 165–168" },
      { f: "SENIOR", ref: "p. 18" },
    ],
  },
];
