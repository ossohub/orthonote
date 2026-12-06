import type { Nota, Topico } from "./types";

// Revisão com Brukner & Khan — Clinical Sports Medicine (6ª ed.).
// Mesmo conceito: concorda / diverge / acrescenta. Texto com palavras próprias.

export const NOTAS_BRUKNER: Record<string, Nota[]> = {
  "f-rpe": [
    { fonte: "BRUKNER", tipo: "diverge", texto: "O livro afirma que ainda não há relação causal comprovada entre carga de treino e lesão, e que a razão aguda:crônica (ACWR) recebeu críticas metodológicas fortes e questionamentos sobre o próprio conceito. Por isso a faixa 0,8–1,3 e o alerta acima de 1,5 devem ser tratados só como sinal de atenção, nunca como regra. Sobre as janelas, o livro cita exemplos de 3–9 dias (aguda) e 14–28 dias (crônica), e não fixa 7 e 28 dias." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Outras formas de análise: monotonia (carga média diária dividida pelo desvio-padrão) e strain (carga semanal × monotonia). Bem-estar diário em escala de 1 a 5 (humor, sono, estresse, dor muscular) complementa o RPE. Recomenda acompanhar carga externa e interna juntas, porque descompasso entre elas aponta erro de treino." },
  ],
  "f-modalidades": [
    { fonte: "BRUKNER", tipo: "diverge", texto: "Para ondas de choque, o livro vê benefício clínico limitado em tendinopatia patelar e no manguito calcificado, e nenhum ganho extra somado ao exercício no tendão de Aquiles. Em síndrome do trocanter, ondas de choque e PRP foram melhores que placebo só no curto prazo. A lista de indicações do site é mais ampla que essa evidência; o exercício continua sendo o eixo." },
    { fonte: "BRUKNER", tipo: "concorda", texto: "Ultrassom terapêutico sem efeito clinicamente relevante e TENS com benefício de curto prazo para dor — ambos em linha com o que o site já diz." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Crioterapia: imersão em água fria de 10–20 min. Para recuperação em menos de 48 h o resfriamento tende a ser preferido; quando o objetivo é adaptação de longo prazo, a ressalva sobre hipertrofia continua valendo." },
  ],
  "n-recuperacao": [
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Sono e cochilo: o livro indica cochilo entre 13h e 16h, de 20 a 90 min, quando falta sono à noite. Também alerta que a cafeína atrasada afeta o sono noturno e destaca a regularidade dos horários de dormir e acordar como parte do monitoramento." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Compressão: evidência limitada, com sugestão de pressão em torno de 15–20 mmHg na coxa e na panturrilha. Imersão de contraste (frio e quente) parece reduzir dor muscular tardia, mas não há consenso sobre o melhor método de recuperação." },
  ],
  "n-hidratacao": [
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Reidratação após o treino: repor 125–150% do volume perdido em suor e urina, porque as perdas continuam depois do exercício. O livro também cita um índice de hidratação de bebidas, que compara produtos pelo volume de urina produzido." },
  ],
  "r-agudo": [
    { fonte: "BRUKNER", tipo: "concorda", texto: "Imobilização completa só por um período curto, para proteger o tecido; imobilização prolongada atrapalha a cicatrização. Isso bate com o PEACE & LOVE e com a carga precoce adotados pelo site." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Analgesia: paracetamol de 1 g a cada 4–6 h, com máximo de 4 g por dia em adultos e acima de 12 anos. O livro não o classifica como anti-inflamatório, embora cite efeito anti-inflamatório potencial. AINEs não são eficazes em rupturas musculares agudas e não devem ser indicados de rotina." },
  ],
  "l-lesao-muscular": [
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Na lesão muscular aguda, o livro diz que AINEs não são eficazes e não podem ser recomendados de rotina. Estudos em animais e em células sugerem que eles atrapalham a regeneração muscular e o ganho de massa com o treino. Para miosite ossificante, o uso regular de indometacina por mais de 7 dias é citado como prática comum, sem força de evidência." },
  ],
  "l-entorse-tornozelo": [
    { fonte: "BRUKNER", tipo: "diverge", texto: "Para entorse grave, o livro cita um ensaio multicêntrico com 584 pacientes: 10 dias de bota gessada abaixo do joelho recuperaram mais rápido que bandagem compressiva, órtese tipo Air-Stirrup ou bota. O site diz que a órtese semirrígida supera o gesso nos graus I–II; isso não conflita nos graus leves, mas nas entorses graves a imobilização curta pode ser a melhor opção." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "O risco de nova entorse é cerca de sete vezes maior no ano seguinte à primeira. Em um estudo clássico de 1973, a fita reduziu a recidiva em 71%. Órteses tipo tornozeleira têm evidência moderada para prevenir recidiva." },
  ],
  "l-menisco": [
    { fonte: "BRUKNER", tipo: "concorda", texto: "Um painel de especialistas citado no livro concluiu que cerca de 70% concordam que fisioterapia e cirurgia não são superiores entre si na lesão degenerativa, o que confirma a conduta do site. Também concluiu que lesão reparável deve, em regra, ser reparada." },
    { fonte: "BRUKNER", tipo: "diverge", texto: "Todo o painel concordou que dor ou derrame persistente por mais de 3 meses, apesar do tratamento, justificaria cirurgia; a literatura posterior questionou essa indicação absoluta. Além disso, só metade dos especialistas viu o bloqueio mecânico como indicação cirúrgica por si só." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "No reparo, o livro protege carga e flexão por cerca de 6 semanas, com flexão limitada a cerca de 90° nesse período, e só depois libera amplitude completa." },
  ],
  "r-lca": [
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "O livro cita 6–9 meses após a cirurgia como janela em que o retorno já foi feito com segurança, e lembra que o enxerto continua amadurecendo por 1–2 anos. Isso reforça o cuidado com o marco de 9 meses do site: o critério deve ser clínico e funcional, não só o tempo." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Em um estudo, 37% dos atletas com LCA não voltaram ao esporte, e 65% deles citaram motivos psicológicos, sobretudo medo de nova lesão. A prontidão psicológica deve entrar nos critérios de liberação, não só a força e os saltos." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Força do enxerto: cerca de 50% da resistência final em 2 meses e cerca de 80% em 4–6 meses. Isso justifica a cautela com carga pesada e impacto nos primeiros meses." },
  ],
  "r-isquios": [
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Após o retorno, a recidiva de isquiotibiais é maior nas primeiras semanas: o livro cita cerca de 15% nas 4 primeiras semanas de volta à competição, em um exemplo de jogador jovem. Atletas com LCA prévio têm cerca de o dobro do risco de lesão de isquiotibiais, então o controle de carga deve ser mais rigoroso nesse período." },
  ],
  "r-principios": [
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Decisão de retorno: o livro trata o retorno como um continuum e recomenda decisão compartilhada com o atleta, incluindo expectativas e preferências que os testes não mostram. Critérios baseados em teste são preferidos a critérios baseados só em tempo. A avaliação cobre cinco domínios: clínico, função física, habilidades do esporte, carga de treino e prontidão psicológica." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Dor é o critério mais usado, mas o livro recomenda complementar com ferramentas validadas. Recaídas são esperadas e não significam fracasso. Na fase aguda, as metas devem ser de uma dimensão (ex.: extensão completa antes de andar sem apoio), e o exercício ativo é a base." },
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Mesmo liberado, o risco de nova lesão continua elevado por semanas a meses. Em um exemplo do livro, a semana do retorno concentra mais lesões em futebol australiano. Por isso a prevenção segue depois da liberação." },
  ],
  "r-capsulite": [
    { fonte: "BRUKNER", tipo: "diverge", texto: "O livro não recomenda ondas de choque, laser nem ultrassom para ombro congelado, por evidência de baixa qualidade. O site cita calor e analgesia na fase irritável, o que não contradiz essa posição, mas os recursos físicos não devem ser o centro do tratamento." },
  ],
  "r-aquiles": [
    { fonte: "BRUKNER", tipo: "acrescenta", texto: "Para tendinopatia do Aquiles, a evidência consistente mostra que adjuntos, incluindo ondas de choque, não são mais eficazes que o exercício isolado. O programa de carga progressiva continua sendo o tratamento principal." },
  ],
};

export const NOVOS_BRUKNER: Topico[] = [
  {
    id: "l-red-flags",
    titulo: "Sinais de alerta (red flags) no exame do atleta",
    area: "lesoes",
    grupo: "Exame e triagem",
    tags: ["red flags", "sinais de alerta", "think broad", "screen d'em", "tumor", "infecção", "trombose", "marfan"],
    resumo: "Condições graves ou sistêmicas que se disfarçam de lesão esportiva: pensar além do músculo e do tendão antes de tratar.",
    secoes: [
      { t: "Três atitudes", itens: ["Manter a mente aberta: não concluir em 30 segundos. Se algo parecer estranho e não for emergência, discutir com um colega mais experiente.", "Fazer anamnese detalhada e exame físico completo, sem atalhos.", "Voltar ao início quando a evolução não bate com o diagnóstico (ex.: contusão que não resolve)."] },
      { t: "Na história", itens: ["Sintomas gerais: febre (mesmo leve), sudorese noturna, perda de peso ou apetite, mal-estar, fadiga intensa, mialgia.", "Dor desproporcional à lesão, persistente ou noturna, sem história de atividade relacionada.", "Trauma sem relação com o esporte ou que piora sem causa mecânica.", "Em artrite aguda sem causa clara, perguntar sobre relação sexual desprotegida (gonococo)."] },
      { t: "No exame", itens: ["Ver: vermelhidão, edema anormal, alteração vascular.", "Palpar: calor, massa palpável, pulso diminuído, alteração neurológica.", "Mover: fraqueza inesperada, principalmente em pessoa até então saudável."] },
      { t: "Mnemônicos para lembrar", itens: ["THINK BROAD: trauma sem relação com o esporte; hereditário; infecção; neoplasia; continuar pensando e conversando com colegas; sangue e vasos (trombose, aprisionamento arterial, discrasia); dor referida ou síndrome de dor regional; outras causas endócrinas e granulomatosas; artrite reumatológica; distúrbios musculares.", "SCREEN D'EM (artrite inflamatória): pele (psoríase); colite ou Crohn; familiares com artrite; olhos (uveíte, irite, olho seco); rigidez matinal acima de 30 min; padrão noturno, alterações de unha, número de articulações; dactilite; entesite; alterações musculares, como CK elevada."] },
      { t: "Casos que o livro destaca", itens: ["Dor de panturrilha tratada como distensão por 10 dias, até se confirmar trombose.", "Dor no braço sem treino recente: pensar em trombose venosa axilar.", "Dor no quadril ou na coxa que parece fratura por estresse e é osteoide osteoma: dor noturna que melhora com aspirina.", "Artrite com febre: punção articular com Gram e cultura antes do antibiótico; estafilococo é a causa em mais da metade das artrites sépticas agudas. Suspeita de séptica = internação."] },
      { t: "Sinais de síndrome genética", itens: ["Marfan: atleta alto e muito flexível, com problemas de visão e história familiar de morte súbita; checar envergadura (acima de 1,05 × a altura), pectus e dedos longos.", "Ehlers-Danlos: frouxidão ligamentar que aumenta entorses e luxações.", "Hemocromatose: artropatia das 2ª e 3ª articulações metacarpofalângicas, com ferritina alta."] },
    ],
    ver: ["f-avaliacao-msk", "l-concussao", "l-lombar-atleta"],
    fontes: ["BRUKNER"],
  },
  {
    id: "f-agulhamento",
    titulo: "Agulhamento a seco e acupuntura",
    area: "fisioterapia",
    grupo: "Recursos",
    tags: ["agulhamento a seco", "dry needling", "acupuntura", "ponto-gatilho", "miofascial"],
    resumo: "Agulha fina em pontos-gatilho miofasciais, sem injetar nada. Evidência fraca e efeito placebo relevante: usar como complemento ao exercício.",
    secoes: [
      { t: "Conceito", itens: ["Agulhamento a seco: agulha fina sem substância, inserida em ponto-gatilho miofascial (banda tensa palpável).", "Acupuntura: mesma prática com base na medicina tradicional chinesa. Para o livro, os efeitos fisiológicos das duas são semelhantes."] },
      { t: "Técnica", itens: ["Inserir na banda tensa e deixar no lugar por alguns minutos. O livro cita de 10 a 30 min, sem consenso.", "Alternativa: entrar e sair do músculo com a agulha até provocar uma resposta de contração (twitch).", "Eletroestimulação nas agulhas é usada por alguns, mas não há parâmetros definidos nem evidência de ganho."] },
      { t: "Evidência", itens: ["Estudos numerosos, mas de qualidade e certeza baixas; a heterogeneidade é grande.", "O efeito placebo é importante, principalmente na acupuntura. O resultado depende também da experiência do profissional."] },
      { t: "Segurança", itens: ["Contraindicações: distúrbio de sangramento, infecção ativa, doença transmissível pelo sangue, alergia a metal, epilepsia não controlada e 3º trimestre da gestação.", "Risco de desmaio vasovagal, maior em quem tem fobia de agulha. Monitorar o atleta e retirar a agulha se ele ficar angustiado."] },
      { t: "Uso prático", itens: ["Dada a evidência fraca, faz sentido como complemento ao exercício e à terapia manual, não como tratamento isolado.", "Registrar a resposta a cada sessão e cortar o recurso se não houver melhora funcional."] },
    ],
    ver: ["f-modalidades", "l-epicondilite", "l-tend-patelar"],
    fontes: ["BRUKNER"],
  },
  {
    id: "f-taping-orteses",
    titulo: "Taping, bandagem e órteses no esporte",
    area: "fisioterapia",
    grupo: "Recursos",
    tags: ["taping", "fita", "bandagem", "órtese", "tornozeleira", "recidiva", "joelho"],
    resumo: "Fita e órteses dão proteção e alívio de curto prazo. O efeito tende a ser limitado e o suporte deve ser retirado aos poucos.",
    secoes: [
      { t: "Taping", itens: ["Alívio imediato de dor com taping individualizado, mas o benefício dura pouco; uso prolongado não é sustentado pela evidência.", "Ensinar o atleta a colocar a fita sozinho, para ganhar controle e evitar dependência.", "Quando a condição melhora, reduzir o suporte aos poucos, para não criar dependência de recurso passivo.", "Na dor patelofemoral, o efeito da fita cinesiológica é incerto: um ensaio mostrou resultado igual ao taping de McConnell e outros dois não acharam benefício."] },
      { t: "Tornozelo", itens: ["Após a primeira entorse, o risco de nova entorse no ano seguinte é cerca de sete vezes maior.", "Fita ou órtese de tornozelo reduzem a recidiva; em estudo clássico, a fita reduziu em 71%.", "Depois da entorse, órteses semirrígidas, órteses rígidas posteriores e bandagens têm resultados parecidos em dor, amplitude e retorno ao esporte."] },
      { t: "Joelho", itens: ["Órteses após reconstrução do LCA: o efeito funcional e a redução de recidiva não estão comprovados; alguns cirurgiões mantêm extensora até recuperar o quadríceps.", "Na osteoartrose, as opções são manga simples e órtese de descarga (unloader)."] },
      { t: "Imobilização e órteses", itens: ["Imobilização curta é o que protege o tecido; a imobilização prolongada atrapalha a cicatrização.", "Em entorses graves, 10 dias de bota gessada abaixo do joelho recuperaram mais rápido que bandagem compressiva, órtese tipo Air-Stirrup ou bota (ensaio com 584 pacientes)."] },
      { t: "Dica prática", itens: ["Usar hipoalergênico por baixo da fita de óxido de zinco quando o uso for longo.", "Pré-enfaixar sob a fita protege a pele, mas não altera a restrição de movimento."] },
    ],
    ver: ["l-entorse-tornozelo", "r-tornozelo", "l-pfp", "r-lca"],
    fontes: ["BRUKNER"],
  },
];
