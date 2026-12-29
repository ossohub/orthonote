import type { Nota, Topico } from "./types";

// Revisão com Read & Wade — Sports Injuries: A Unique Guide to Self-Diagnosis
// and Rehabilitation (3ª ed., 2009). Mesmo conceito: concorda / diverge / acrescenta.
// Texto resumido com palavras próprias.

export const NOTAS_READ: Record<string, Nota[]> = {
  "r-principios": [
    { fonte: "READ", tipo: "diverge", texto: "É mais conservador com a dor durante o exercício: parar quando a dor aparece e só continuar se ela some em 20–30 segundos. O site aceita dor até 3–4/10 que volte ao basal em 24 h — os dois modelos usam a resposta no dia seguinte como guia." },
    { fonte: "READ", tipo: "acrescenta", texto: "Regras práticas pela manhã seguinte: dor que sumiu → carga adequada; pior ao acordar mas melhora até o meio-dia → no limite, reduzir ~10%; pior por 24–48 h → passou muito do limite, descansar e recomeçar com ~50% menos. Nunca aumentar volume e intensidade ao mesmo tempo (primeiro distância, depois velocidade). Ver 'Escadas de retorno graduado'." },
  ],
  "r-agudo": [
    { fonte: "READ", tipo: "diverge", texto: "Usa RICE (repouso, gelo, compressão e elevação) com gelo úmido por 5–10 min e sugere anti-inflamatório se a dor aparecer horas depois. O site segue o PEACE & LOVE, que evita anti-inflamatórios nos primeiros dias e prioriza carga precoce." },
    { fonte: "READ", tipo: "concorda", texto: "Compressão e elevação para o edema e procurar avaliação médica quando houver dúvida diagnóstica ou dor que não melhora em poucos dias." },
  ],
  "f-modalidades": [
    { fonte: "READ", tipo: "diverge", texto: "Recomenda gelo úmido por apenas 5–10 min e nunca mais de 10 min direto na pele — tempo menor que os 10–20 min citados aqui. Também afirma que laser e ultrassom terapêutico não aceleram a cicatrização (concorda com a evidência fraca citada)." },
  ],
  "f-flexibilidade": [
    { fonte: "READ", tipo: "concorda", texto: "Não há evidência de que alongar previna lesões; o alongamento serve como parte do aquecimento e para amplitude." },
    { fonte: "READ", tipo: "diverge", texto: "Orienta alongamento estático de 10–20 s antes do exercício. O site prefere aquecimento dinâmico antes e estático de 15–30 s depois do treino ou em sessão separada." },
  ],
  "l-concussao": [
    { fonte: "READ", tipo: "acrescenta", texto: "Perguntas de Maddocks na beira do campo: contra quem estamos jogando, em que tempo/período estamos, quem marcou por último, contra quem jogamos na rodada anterior e se vencemos. Não responder corretamente indica concussão — hoje essas perguntas fazem parte do SCAT6." },
  ],
  "l-punho-mao": [
    { fonte: "READ", tipo: "acrescenta", texto: "Punho do tenista: dor no dorso do punho (abaixo do 2º–3º metacarpo) ao estender, ligada à empunhadura 'western' no forehand — trocar para semi-western. Punho do ginasta (handstand wrist): dor dorsal ao apoiar com o punho em extensão — fazer apoios com mãos fechadas ou sobre um calço e progredir aos poucos. Punho do remador/canoísta: tenossinovite de De Quervain." },
    { fonte: "READ", tipo: "concorda", texto: "Polegar do esquiador: dor na base do polegar ao forçar para fora; incapacidade de segurar um copo exige avaliação médica." },
  ],
  "l-epicondilite": [
    { fonte: "READ", tipo: "acrescenta", texto: "Correções técnicas no tênis/badminton: empunhadura muito apertada (polegar e indicador) trava o punho e sobrecarrega o cotovelo — usar cabo mais grosso, segurar com 3º–5º dedos e evitar ficar de frente no smash. Revisar técnica com o treinador." },
  ],
  "l-cotovelo-medial": [
    { fonte: "READ", tipo: "acrescenta", texto: "No arremessador, a extensão brusca do cotovelo mantendo o punho armado sobrecarrega o olécrano e o tríceps; certos tipos de arremesso pioram o compartimento lateral (radioumeral) — reduzir o uso do gesto que provoca dor." },
  ],
  "l-manguito": [
    { fonte: "READ", tipo: "acrescenta", texto: "Em esportes de raquete, o arco doloroso costuma vir de golpes com o ombro 'solto' ou do smash batido muito atrás da cabeça: reduzir a potência, usar mais o punho e corrigir a posição dos pés." },
  ],
  "l-isquios": [
    { fonte: "READ", tipo: "acrescenta", texto: "Esportes com explosões após longos períodos parados (ex.: beisebol, críquete) concentram lesões de isquiotibiais e adutores — aquecimento completo antes de cada entrada em jogo." },
  ],
  "l-aquiles": [
    { fonte: "READ", tipo: "acrescenta", texto: "A aba alta do calcanhar de alguns tênis (o 'protetor de Aquiles') pode comprimir o tendão e causar dor e espessamento — inclusive em quem usa tênis esportivo no dia a dia. Elevação do calcanhar e retorno só após completar as etapas de reabilitação." },
  ],
  "r-fratura": [
    { fonte: "READ", tipo: "acrescenta", texto: "Clavícula: consolidação estimada em 6–8 semanas; manter mobilidade da mão e do ombro e condicionamento (bicicleta, corrida) enquanto consolida. O livro libera a equitação com 6 flexões de braço e a moto com 10: servem como teste de força, mas não bastam. Antes de atividade com risco de queda, confirmar consolidação no exame e no RX." },
  ],
  "f-proprio": [
    { fonte: "READ", tipo: "concorda", texto: "Prancha de equilíbrio (wobble board) como recurso para reabilitar tornozelo e prevenir recidiva." },
  ],
  "l-entorse-tornozelo": [
    { fonte: "READ", tipo: "concorda", texto: "Retorno progressivo com exercícios de equilíbrio e etapas de corrida, sem pular fases." },
  ],
  "r-lca": [
    { fonte: "READ", tipo: "concorda", texto: "Retorno em etapas graduais; perda de ritmo/coordenação na execução indica que o atleta ainda não está pronto para avançar." },
  ],
};

export const NOVOS_READ: Topico[] = [
  {
    id: "r-escada", titulo: "Escadas de retorno graduado e regras da dor", area: "reabilitacao", grupo: "Geral",
    tags: ["escada", "training ladder", "retorno à corrida", "dor no dia seguinte", "progressão", "ritmo"],
    resumo: "Subir degrau por degrau: manter o condicionamento sem estressar a lesão e depois recuperar força, ritmo e gesto esportivo.",
    secoes: [
      { t: "Regras de progressão", itens: ["Fazer cada degrau corretamente; se perder o ritmo ou compensar, ficar no mesmo degrau ou voltar um.", "Dor que some em até 20–30 s permite continuar; se persistir, parar, esperar 24 h e recomeçar do início.", "Avaliar na manhã seguinte: sem dor → manter/avançar; dor que melhora até o meio-dia → reduzir ~10%; dor por 24–48 h → descansar e recomeçar com ~50% menos.", "Nunca aumentar duas variáveis juntas: primeiro distância/repetições, depois velocidade/carga.", "Na sessão seguinte, os degraus já vencidos viram aquecimento (menos repetições)."] },
      { t: "Progressão de corrida (cada degrau = 6 × 100 m)", itens: ["Trote de passos curtos → passos um pouco maiores → meia velocidade → três quartos → velocidade total, sem alongar a passada além do normal e sem saltitar.", "Depois: acelerar 25 m, correr forte 50 m e desacelerar devagar 25 m → mesma série com parada brusca (só para esportes de para-e-arranca; corredores ficam na parada lenta) → saídas cada vez mais rápidas → vai-e-volta de 20 m, 10 vezes → jogo leve.", "Para não mancar, contar em voz alta de 1 a 9 durante a corrida (contar '1, 2' realça a assimetria). Elevação do joelho e do calcanhar devem ter a mesma altura dos dois lados.", "Alongar entre as repetições de 100 m. Parar se a dor durar mais de 20–30 s ou se o ritmo se perder."] },
      { t: "Testes de passagem entre escadas", itens: ["Panturrilha e Aquiles: 50 saltitos na perna lesionada sem dor libera a corrida (é teste, não treino).", "Isquiotibiais: andar e subir escada sem dor libera a corrida.", "Joelho: correr 100 m em velocidade sem dor libera a escada do joelho."] },
      { t: "Escada do joelho", itens: ["Corrida em linha reta com passos laterais: curtos e lentos → curtos e rápidos → amplos e lentos → amplos e rápidos (100 m cada).", "Vai-e-volta de 20 m, 10 vezes.", "Triplo salto (saltito, passada e salto), 5 vezes saindo de cada pé, medindo a distância.", "Saltos em profundidade: descer de um degrau de 15–20 cm e saltar sobre uma barra 5 cm abaixo do máximo, 10 vezes, com ritmo; começar com os dois pés e passar a um; subir o degrau aos poucos, até 40 cm.", "Chute (futebol): bater de lado a 2 m da parede → a 6 m → com parceiro, afastando aos poucos; depois chute com a bola na mão e chute forte do chão."] },
      { t: "Manter o condicionamento (escada inferior)", itens: ["Bicicleta: marcha leve, conversando com leve ofego, para resistência; marcha pesada, sem conseguir falar, para tiros. Joelho sempre alinhado sobre o 1º–2º dedo.", "Água: corrida na parte funda com colete, passadas longas puxando com os isquiotibiais. Evitar nado peito em lesão de joelho e de lombar; em lesão cervical, snorkel para não girar a cabeça.", "Remo: costas retas e as duas pernas empurrando igual; não inclinar para trás no fim se houver dor lombar.", "Corrida no lugar com os pés a 2,5–5 cm do chão, alternando ritmo lento e rápido em blocos de 3–5 min, com pausas de 3 min.", "Membro superior: escadas de raquete e arremesso com parceiro, 5 min por nível, repetindo os níveis anteriores (ver 'Lesões técnicas por modalidade esportiva')."] },
    ],
    fases: [
      { nome: "Degraus 1–2 — proteger e recuperar o comprimento", tempo: "primeiras 24–48 h", objetivos: ["Controlar dor e inchaço", "Evitar que a cicatriz encurte o músculo"], exercicios: ["Proteção, compressão e elevação (ver 'Manejo agudo')", "Alongamento suave, sem balanço, até sentir o início da dor; manter 15–20 s e aumentar devagar"], criterios: ["Dor em repouso controlada"] },
      { nome: "Degraus 3–5 — isométricos (regra dos 7)", objetivos: ["Ativar o músculo sem movimento"], exercicios: ["Contrair 7 s, soltar 7 s, 7 repetições, 7 vezes ao dia (mínimo 3)", "Primeiro com o músculo encurtado, depois em comprimento médio e por fim alongado"], criterios: ["Contração forte sem dor nos três comprimentos"] },
      { nome: "Degraus 6–8 — carga", objetivos: ["Recuperar força em toda a amplitude"], exercicios: ["Peso leve (que não dói) de um extremo ao outro da amplitude, 2–3 min seguidos", "Subir a carga só até o ponto em que ainda não dói", "Na perna, preferir cadeia fechada: equilíbrio numa perna e descer o corpo dobrando o joelho, com o joelho sobre o pé"], criterios: ["Carga progressiva sem dor e sem piora no dia seguinte"] },
      { nome: "Degraus 9–11 — gesto técnico e potência", objetivos: ["Devolver ritmo, técnica e velocidade"], exercicios: ["Gesto do esporte devagar (correr, nadar, arremessar, bater) → cerca de metade do esforço → esforço máximo no treino", "Pliometria: saltitos, saltos horizontais e saltos em profundidade baixos"], criterios: ["Sem perda de ritmo ou de equilíbrio em nenhum nível"] },
      { nome: "Topo — retorno à competição", objetivos: ["Jogo completo"], exercicios: ["Primeiro jogo leve, contra adversário fraco → nível normal", "Manter a escada inferior (condicionamento) como parte do treino"], criterios: ["Liberação pela equipe de saúde"] },
    ],
    notas: [
      { fonte: "READ", tipo: "diverge", texto: "O modelo do livro manda parar diante de dor que dura mais que alguns segundos; outras referências deste site toleram dor leve (até 3–4/10) se não piorar no dia seguinte. Use o critério mais conservador em lesões ósseas e no início da reabilitação." },
      { fonte: "READ", tipo: "diverge", texto: "A escada geral põe o alongamento até a dor logo depois das primeiras 24–48 h. Na lesão muscular aguda o site prefere só mover pela amplitude livre e evitar alongamento passivo forçado por pelo menos 72 h (idealmente 7–10 dias), para não reabrir a lesão (ver 'Lesão de isquiotibiais')." },
      { fonte: "READ", tipo: "acrescenta", texto: "O livro libera os saltos em profundidade quando o atleta já corre 100 m em velocidade sem dor, mas usa caixa baixa (15–20 cm, no máximo 40 cm). O pré-requisito de força do site (agachar ~1,5x o peso) vale para a pliometria intensa, com quedas mais altas." },
    ],
    ver: ["r-principios", "r-agudo", "r-isquios", "r-aquiles", "r-lca", "f-aerobio", "f-pliometria", "b-modalidades"],
    fontes: ["READ", "REHAB"],
  },
  {
    id: "b-modalidades", titulo: "Lesões técnicas por modalidade esportiva", area: "biomecanica", grupo: "Gestos esportivos",
    tags: ["tênis", "badminton", "beisebol", "golfe", "corrida", "natação", "remo", "canoagem", "ginástica", "musculação", "técnica"],
    resumo: "Muitas lesões vêm de erros de técnica, de equipamento ou de excesso de volume — corrigir a causa é parte do tratamento.",
    secoes: [
      { t: "Raquete (tênis, badminton, squash)", itens: ["Epicondilalgia lateral: empunhadura apertada, cabo fino, golpe de frente no smash.", "Punho dorsal doloroso: empunhadura 'western' no forehand.", "Arco doloroso no ombro: smash muito atrás da cabeça ou ombro 'solto'.", "Afundos mal executados: lombar, isquiotibiais e Aquiles; deslocamento lateral exagerado: adutores."] },
      { t: "Arremesso (beisebol, críquete, handebol)", itens: ["Cotovelo do arremessador: extensão brusca com punho armado (olécrano, tríceps) e estresse em valgo (ligamento colateral ulnar).", "Sprints após longos períodos parados: isquiotibiais e virilha."] },
      { t: "Corrida e atletismo", itens: ["Aumento brusco de volume, calçado inadequado e superfície dura: canelite, fraturas por estresse, tendinopatias.", "Aba alta do calcanhar do tênis comprimindo o Aquiles."] },
      { t: "Remo e canoagem", itens: ["Punho do remador: tenossinovite de De Quervain pelo desvio repetido do punho.", "Lombar e costelas: volume alto com técnica de tronco inadequada."] },
      { t: "Natação", itens: ["Ombro do nadador por volume e desequilíbrio muscular; joelho no nado peito (estresse medial da pernada)."] },
      { t: "Ginástica e musculação", itens: ["Punho do ginasta: apoio repetido com o punho em extensão máxima.", "Lombar e ombro na musculação: carga excessiva com técnica ruim e progressão rápida."] },
      { t: "Golfe", itens: ["Epicondilalgia medial (cotovelo de golfista) e dor lombar por rotação repetida do tronco."] },
    ],
    ver: ["b-arremesso", "b-corrida", "l-epicondilite", "l-punho-mao"],
    fontes: ["READ", "SPBIO"],
  },
];
