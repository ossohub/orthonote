/* Lógica e textos do visualizador 3D. Extraído de visualizador-3d.html sem alteração. */
const INFO={
  quadril:{nome:"Osso do quadril",lat:"Os coxae · FMA16586",txt:"Ílio, ísquio e púbis fundidos no acetábulo. Gire para a vista lateral para ver a fossa acetabular e a incisura isquiática maior.",cls:[
    {sistema:"Letournel-Judet — 5 Padrões Elementares (acetábulo)",itens:["Parede posterior: mais comum — trauma de dashboard","Coluna posterior: traço da grande incisura ciática até o acetábulo","Parede anterior: trauma em RE + extensão ou trauma direto anterior","Coluna anterior: atravessa a superfície articular anterior","Transversa: divide o hemipélvis em segmento ilio (superior) e isquiopúbico (inferior)"]},
    {sistema:"Letournel-Judet — 5 Padrões Associados (acetábulo)",itens:["Transversa + parede posterior (a mais comum das associadas)","T-shape (transversa com ramo descendente)","Coluna posterior + parede posterior","Ambas as colunas (floating acetabulum — sem suporte ilíaco): congruência secundária possível","Hemicoluna anterior + hemitransversa posterior"]},
    {sistema:"Young & Burgess (mecanismo — pelve)",itens:["LC I: fratura ramos ipsilateral (oblíqua) + sacro lateral comprimido — estável","LC II: +crescent fracture (ilíaco) ou impactação posterior — parcialmente instável","LC III: LC + abertura contralateral (wind-swept pelvis) — muito instável","APC I: abertura sínfise <2,5 cm (ligamentos sacroilíacos anteriores intactos) — estável","APC II: abertura >2,5 cm (ligamentos posteriores stretching mas intactos) — rotatoriamente instável","APC III: ruptura de todos os ligamentos (abertura em livro completa) — instável rotacional e vertical","VS (Vertical Shear): fratura vertical anterior + posterior (ruptura completa) — vertical e rotatoriamente instável"]},
    {sistema:"Tile / AO (estabilidade — pelve)",itens:["A1: fratura sem interrupção do anel (avulsão tuberosidade isquiática, crista ilíaca)","A2: anel levemente deslocado mas estável (ramos púbicos)","A3: fratura sacral transversa (abaixo de S2) — não interrompe anel posterior","B1: abertura em livro / rotatoriamente instável — ligamentos posteriores intactos (= APC II)","B2: compressão lateral — LC II/III","C1: unilateral, rotatória + verticalmente instável (sacro/sacroilíaca/ilíaco)","C2: bilateral (1 B + 1 C)","C3: bilateral tipo C — mais grave"]}
  ]},
  femur:{nome:"Fêmur",lat:"Femur · FMA24474",txt:"Cabeça, colo, trocânteres, diáfise com a linha áspera posterior e côndilos distais. Na vista posterior aparecem a crista intertrocantérica e a fossa intercondilar.",cls:[
    {sistema:"Garden (deslocamento — colo femoral)",itens:["I: valgo impactado (trabeculado cefálico em valgo) — estável","II: não deslocada (trabeculado normal, paralelo) — estável","III: deslocada parcialmente (trabeculado parcialmente alinhado)","IV: deslocada completamente (trabeculado perpendicular) — maior risco NAO","* Clinicamente: Garden I–II (não deslocada), III–IV (deslocada) — suficiente para decisão"]},
    {sistema:"Pauwels (ângulo de cisalhamento — colo femoral)",itens:["Tipo I: <30° — compressão axial favorável, melhor prognóstico","Tipo II: 30–50° — misto (compressão + cisalhamento)","Tipo III: >50° — predomina cisalhamento, maior risco de falha de fixação e NAO"]},
    {sistema:"Evans / Jensen (estabilidade — intertrocantérica)",itens:["Tipo I: 2 fragmentos não deslocada (estável)","Tipo II: 2 fragmentos deslocada (estável após redução)","Tipo III: 3 fragmentos — corno posteromedial separado (instável)","Tipo IV: 4 fragmentos — corno posteromedial + trocânter maior separados","Tipo V: reversa oblíqua — fratura de alto risco"]},
    {sistema:"AO/OTA (31-A intertrocantérica / 31-B colo)",itens:["31-B1: colo subcapital, pouco deslocamento","31-B2: transcervical","31-B3: basicervical (mais instável)","31-A1: intertrocantérica simples, 2 fragmentos","31-A2: complicada — fragmento posteromedial ≥2 (instável)","31-A3: reversa oblíqua / transtrocantérica — alta instabilidade"]},
    {sistema:"Vancouver (periprotética — ATQ)",itens:["AG: trocânter maior — avulsão do abdutor","AL: trocânter menor — avulsão do iliopsoas","B1: diáfise femoral, implante estável e bem fixado — RAFI","B2: diáfise femoral, implante solto (haste cimentada) — revisão com haste de revisão","B3: diáfise femoral, implante solto + estoque ósseo inadequado — revisão complexa","C: distal à ponta da haste — tratar como fratura diafisária comum"]}
  ]},
  patela:{nome:"Patela",lat:"Patella · FMA24486",txt:"Maior sesamoide do corpo. Isole o osso e olhe por trás para ver as facetas articulares medial e lateral.",cls:[
    {sistema:"AO/OTA (34 — fraturas da patela)",itens:["34-A: extra-articular (avulsão do polo)","34-B: articular parcial (fratura vertical sagital — rara)","34-C: articular completa — C1 transversa simples, C2 transversa + fragmento, C3 estrelada/cominutiva","Padrões clínicos: transversa (mais comum — trauma indireto), estrelada/cominutiva (trauma direto — painel do carro), polo superior/inferior (avulsão)"]},
    {sistema:"Wiberg (morfologia — relevante para condromalácia e lesões)",itens:["Tipo I: facetas medial e lateral simétricas e côncavas (~25%)","Tipo II: faceta medial menor, convexa ou plana (~50%) — mais comum","Tipo III: faceta medial muito pequena, convexa — maior pressão lateral","Tipo IV (Baumgartl): faceta medial quase ausente (odd patella) — raro"]}
  ]},
  tibia:{nome:"Tíbia",lat:"Tibia · FMA24477",txt:"Platô com eminência intercondilar, tuberosidade anterior, diáfise triangular e maléolo medial com o pilão distal.",cls:[
    {sistema:"Schatzker (planalto tibial — padrão internacional)",itens:["I: cizalhamento lateral puro (lateral wedge) — jovens, osso rígido","II: cizalhamento + afundamento lateral — mais comum em idosos","III: afundamento lateral puro (sem fratura da cortical)","IV: medial puro (alta energia — luxação periférica)","V: bicondilares (ambas as colunas separadas)","VI: disjunção meta-diafisária (linha trans-condiliana separando metáfise da diáfise)"]},
    {sistema:"AO/OTA (41-B/C — planalto tibial)",itens:["B1: articular parcial, cizalhamento puro","B2: articular parcial, afundamento puro","B3: articular parcial, cizalhamento + afundamento","C1: articular completa, metáfise simples","C2: articular completa, metáfise cominutiva","C3: articular completa, diáfise cominutiva"]},
    {sistema:"Gustilo-Anderson (fraturas expostas — tíbia diafisária)",itens:["I: ferida <1 cm, limpa, sem contaminação significativa","II: ferida >1 cm sem perda tecidual extensa, lesão moderada de partes moles","IIIA: extenso comprometimento de partes moles mas cobertura óssea adequada pelo retalho local","IIIB: exposição óssea com perda de partes moles — necessita retalho miocutâneo","IIIC: lesão arterial associada que necessita reparo vascular"]},
    {sistema:"Rüedi-Allgöwer / AO (pilão tibial — 43)",itens:["Tipo I (43-B): fratura articular sem deslocamento","Tipo II (43-C1): deslocamento articular sem cominuição significativa","Tipo III (43-C2/C3): cominuição articular e metafisária — prognóstico mais reservado","Sequência clássica: fixação do peroné, enxerto ósseo medial, placa medial — ORIF tardio 10–14 dias"]}
  ]},
  fibula:{nome:"Fíbula",lat:"Fibula · FMA24480",txt:"Cabeça, colo (relação com o nervo fibular comum), diáfise e maléolo lateral, referência das classificações do tornozelo.",cls:[
    {sistema:"Weber / Danis-Weber (nível da fratura fibular — guia cirúrgico)",itens:["Weber A: abaixo da sindesmose (avulsão do maléolo lateral) — ligamento sindesmal intacto, estável","Weber B: no nível da sindesmose (fratura oblíqua fíbula) — sindesmose pode ou não estar lesada","Weber C: acima da sindesmose (fratura alta da fíbula) — sindesmose rota, instável"]},
    {sistema:"Lauge-Hansen (mecanismo + sequência de lesão)",itens:["SA (Supinação-Adução): E1 fratura transversa maléolo lateral; E2 + fratura vertical maléolo medial","SE (Supinação-Eversão): mais comum (40–75%); E1 ligamento anterior; E2 fratura oblíqua fíbula (= Weber B); E3 ligamento posterior; E4 maléolo medial","PA (Pronação-Abdução): E1 maléolo medial; E2 ligamentos posteriores; E3 fratura transversa / cominutiva fíbula acima da sindesmose","PE (Pronação-Eversão / Maisonneuve): E1 maléolo medial; E2 ligamentos posteriores; E3 fratura espiral alta da fíbula — proximal (Maisonneuve)"]},
    {sistema:"AO/OTA (44 — tornozelo)",itens:["44-A: fratura infrassindesmal (= Weber A)","44-B: transsindesmal (= Weber B)","44-C: suprassindesmal (= Weber C)","Sufixo 1/2/3: uni, bi ou trimaleolar"]}
  ]}
,
  coluna:{nome:"Coluna Vertebral",lat:"Columna vertebralis · C1–L5",txt:"Trinta e três vértebras organizadas em segmentos cervical, torácico, lombar, sacral e coccígeo. Suporte axial do corpo, proteção da medula espinhal e transmissão de carga aos membros inferiores.",cls:[
    {sistema:"Fraturas Cervicais por Nível (C1–C7)",itens:["Jefferson (C1): burst do atlas — Regra de Spence: deslocamento bilateral >7 mm = lesão do ligamento transverso","Odontóide (C2) Anderson & D'Alonzo: Tipo I (ápice — estável), Tipo II (base do colo — maior risco de não-união), Tipo III (corpo do áxis)","Hangman (C2) Effendi: Tipo I (não deslocada), Tipo II (angulada >3 mm), Tipo IIa (angulada sem deslocamento anterior), Tipo III (luxação facetária bilateral)","C3–C7 burst: compressão axial + retropulsão — risco neurológico direto","Fratura-luxação teardrop: fragmento anteroinferior + lesão ligamentar grave, alto risco de lesão medular"]},
    {sistema:"AOSpine Cervical (2015)",itens:["A: compressão (A0 contusão a A4 burst completo)","B: distração com falha das bandas de tensão (B1 ósseo posterior, B2 ligamentar posterior, B3 anterior pelo disco)","C: translação/rotação em qualquer plano — maior instabilidade","Grau neurológico N0–N4 + M1 (discoligamentoso), M2 (espondilose), M3 (densidade óssea)"]},
    {sistema:"AO Magerl — Toracolombar (histórica)",itens:["Tipo A (compressão): A1 cunha, A2 separação, A3 burst — padrão mais frequente","Tipo B (distração): B1 ligamentar posterior, B2 óssea posterior (Fratura de Chance), B3 anterior pelo disco","Tipo C (translação/rotação): alto risco neurológico, maior instabilidade do sistema"]},
    {sistema:"TLICS — Escala de Classificação e Gravidade Toracolombar",itens:["Morfologia: compressão +1 / burst +2 / translação-rotação +3 / distração +4","Complexo ligamentar posterior (PLC): intacto 0 / suspeito +2 / roto +3","Neurológico: intacto 0 / radiculopatia +2 / medular incompleto ou cauda equina +3 / completo +2","Decisão: ≤3 → conservador; 4 → individualizado; ≥5 → cirurgia"]}
  ]},
  ms:{nome:"Membro Superior",lat:"Membrum superius · ombro, braço, antebraço",txt:"Complexo funcional que une escápula, úmero, rádio, ulna e mão. Permite amplitude máxima de movimento para preensão e manipulação. As fraturas do segmento proximal, articular e distal são as mais frequentes.",cls:[
    {sistema:"Neer — Úmero Proximal (4 partes)",itens:["Tipo I: não deslocada (<1 cm / <45°) — 80% das fraturas, tratamento conservador","Tipo II: 2 partes (colo anatômico, cirúrgico, troquíter ou troquim isolado)","Tipo III: 3 partes com colo cirúrgico mais fragmento deslocado","Tipo IV: 4 partes — risco de necrose avascular 10–34%; artroplastia em idosos","Fratura-luxação: fragmento articular deslocado do arco coracoidal"]},
    {sistema:"Mason — Cabeça do Rádio",itens:["Tipo I: não deslocada (<2 mm), sem bloqueio — tratamento conservador","Tipo II: fratura parcial deslocada (≥2 mm) — RAFI se >30% superfície articular","Tipo III: cominutiva completa — excisão ou artroplastia da cabeça radial","Tipo IV (Johnston): qualquer Tipo + luxação do cotovelo (Terrible Triad)"]},
    {sistema:"Regan-Morrey — Coronóide",itens:["Tipo I: ponta da coronóide (<25% da altura) — instabilidade moderada","Tipo II: ≤50% da altura da coronóide — reparo recomendado","Tipo III: >50% — instabilidade grave, reparo obrigatório"]},
    {sistema:"AO/OTA 23 — Rádio Distal",itens:["23-A: extra-articular (A1 ulnar isolada, A2 rádio simples, A3 rádio cominutiva)","23-B: intra-articular parcial (B1 sagital, B2 dorsal — Barton, B3 volar — Barton volar / Die-punch)","23-C: intra-articular completa (C1 simples/simples, C2 simples/multi, C3 multi/multi)","Instabilidade: desvio dorsal >20°, encurtamento >3 mm, cominuição dorsal, lesão ulnar associada"]}
  ]},
  mao:{nome:"Mão",lat:"Manus · metacarpos e falanges",txt:"Vinte e sete ossos — 8 cárpicos, 5 metacarpais e 14 falanges — que permitem preensão fina e de força. Lesões traumáticas requerem avaliação de alinhamento rotacional e estabilidade articular.",cls:[
    {sistema:"Fraturas dos Metacarpais",itens:["Boxer's fracture (5º metacarpal): fratura do colo com angulação palmar — aceita até 40° no 5º, 30° no 4º","Bennett (AO 2-B1): intra-articular do 1º metacarpal — fragmento volar fixo + subluxação radial pelo abdutor longo polegar","Rolando (AO 2-C): cominutiva intra-articular do 1º metacarpal — pior prognóstico, RAFI ou tração","Diafisária espiral: risco de rotação — avaliar alinhamento ungueal com dedos fletidos a 90°"]},
    {sistema:"Fraturas das Falanges",itens:["Falange proximal espiral: risco de rotação e sobreposição digital — tração axial ± RAFI","IFP (falange média): fratura-luxação volar — instabilidade se >30–40% da superfície articular posterior","Lesão de Stener (polegar — LCU): avulsão do ligamento colateral ulnar com interposição do adutor — cirurgia obrigatória","Falange distal crush: tratamento conservador; reparo do leito ungueal se laceração presente"]},
    {sistema:"Escafoide — Herbert / Russe",itens:["Herbert A1/A2 estáveis (tubérculo e fratura de colo não deslocada) — imobilização","Herbert B1–B4 instáveis: oblíqua distal, transversa do colo (70%), proximal, fratura-luxação trans-escafoperilunada","Russe: horizontal oblíqua (estável), transversal, vertical oblíqua (instável — maior risco de AVN)","AVN do polo proximal: risco >30% nas fraturas proximais; RNM para diagnóstico precoce"]}
  ]},
  pe:{nome:"Pé",lat:"Pes · tálus, calcâneo, tarso, metatarsos",txt:"O pé transmite carga e absorve impacto através de 26 ossos organizados em arcos longitudinal e transverso. Fraturas do calcâneo, tálus e Lisfranc têm o maior impacto funcional a longo prazo.",cls:[
    {sistema:"Essex-Lopresti — Calcâneo (1952)",itens:["Língua (tongue-type): extensão linear posterior à tuberosidade — prognóstico cirúrgico mais favorável","Afundamento do tálamo (joint-depression): fragmento articular central deprimido — padrão mais comum (75%)","Ângulo de Böhler: normal 25–40°; <20° sugere envolvimento articular subtalar","Extra-articular (25%): tubérculo, apófise anterior, sustentáculo do tálus — geralmente conservador"]},
    {sistema:"Sanders TC — Calcâneo",itens:["Tipo I: não deslocada (qualquer número de fragmentos) — tratamento conservador","Tipo II: 2 fragmentos da faceta posterior (IIA lateral, IIB central, IIC medial) — RAFI","Tipo III: 3 fragmentos com afundamento central (IIIAB, IIIAC, IIIBC) — RAFI","Tipo IV: cominutiva (≥4 fragmentos) — RAFI complexa ou artrodese subtalar primária"]},
    {sistema:"Hawkins — Colo do Tálus",itens:["Tipo I: não deslocada — AVN <10%; imobilização sem carga","Tipo II: subluxação subtalar — AVN 20–50%; RAFI urgente","Tipo III: luxação subtalar + tíbio-talar — AVN 20–100%; emergência cirúrgica","Tipo IV (Canale & Kelly): + luxação talonavicular — AVN quase universal","Sinal de Hawkins (6ª semana): banda subcondral de reabsorção = vascularização preservada (bom prognóstico)"]},
    {sistema:"Lisfranc — Articulação Tarso-Metatársica",itens:["Homolateral: todos os raios deslocam no mesmo sentido (frequentemente lateral)","Divergente: 1º raio medial + 2–5 laterais — alta instabilidade, lesão ligamentar grave","Isolada: 1 ou 2 raios — mais fácil de passar despercebida","Critério cirúrgico: diástase ≥2 mm entre base 1º–2º metatarsal em carga — RAFI ou artrodese primária"]}
  ]}
};

const ORDER=["quadril","femur","patela","tibia","fibula"];
const REGIONS=["coluna","ms","mao","pe"];
const RLABELS={coluna:"Coluna vertebral",ms:"Membro superior",mao:"Mão",pe:"Pé"};
function renderRegions(){
  const re=$("#regions");if(!re)return;re.innerHTML="";
  REGIONS.forEach(k=>{
    const b=document.createElement("button");b.type="button";b.textContent=RLABELS[k];
    if(k===selected)b.className="on";
    b.onclick=()=>select(k===selected?null:k);re.appendChild(b);
  });
}
const $=s=>document.querySelector(s);
const stage=$("#stage"), list=$("#bones"), card=$("#card");
let selected=null, isolate=false;
const meshes={};

function b64u16(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Uint16Array(u.buffer);}

function renderCard(){
  if(!selected){
    card.innerHTML='<h2>Toque em um osso</h2><p>Cada osso abre um cartão com a descrição anatômica e os principais sistemas de classificação de fraturas. No site, cada sistema leva à página completa de referência.</p>';
    $("#hudName").textContent="—";return;
  }
  const i=INFO[selected];
  const clsHtml=i.cls.map(c=>'<div class="cls-item"><details><summary>'+c.sistema+'</summary><ul>'+c.itens.map(it=>'<li>'+it+'</li>').join("")+'</ul></details></div>').join("");
  const _b=DATA.bones[selected]||(typeof DATA_EXTRA!=="undefined"?DATA_EXTRA[selected]:null);
  const _m=_b?'<dl class="dl"><dt>Altura</dt><dd>'+_b.ext[1]+' mm</dd><dt>Largura × prof.</dt><dd>'+_b.ext[0]+' × '+_b.ext[2]+' mm</dd><dt>Malha</dt><dd>'+(meshes[selected].geometry.index.count/3).toLocaleString("pt-BR")+' triângulos</dd></dl>':'';
  card.innerHTML='<div><h2>'+i.nome+'</h2><span class="lat">'+i.lat+'</span></div><p>'+i.txt+'</p>'+_m+
    '<div><p class="label">Classificações</p><div class="cls-list">'+clsHtml+'</div></div>';
  $("#hudName").textContent=i.nome;
}

function renderList(){
  list.innerHTML="";
  ORDER.forEach(k=>{
    const li=document.createElement("li");
    const hidden=meshes[k]&&meshes[k].userData.hidden;
    li.className=(k===selected?"on ":"")+(hidden?"off":"");
    li.innerHTML='<button type="button" class="pick" id="pick-'+k+'"><span>'+INFO[k].nome+'</span><small>'+DATA.bones[k].ext[1]+' mm</small></button><button type="button" class="eye" id="eye-'+k+'" aria-pressed="'+(!hidden)+'">'+(hidden?"mostrar":"ocultar")+'</button>';
    li.querySelector(".pick").onclick=()=>select(k===selected?null:k);
    li.querySelector(".eye").onclick=()=>{meshes[k].userData.hidden=!meshes[k].userData.hidden;apply();};
    list.appendChild(li);
  });
}

let THREE_OK=typeof THREE!=="undefined"&&THREE.OrbitControls;
let renderer,scene,camera,controls,center,radius,needs=true;
const BONE=0xE7DCC4,SEL=0xE6A93F;

function apply(){
  ORDER.forEach(k=>{
    const m=meshes[k];if(!m)return;
    const sel=k===selected;
    m.visible=!m.userData.hidden&&(!isolate||!selected||sel);
    m.material.color.setHex(sel?SEL:BONE);
    m.material.opacity=(selected&&!sel&&!isolate)?0.38:1;
    m.material.transparent=m.material.opacity<1;
    m.material.depthWrite=!m.material.transparent;
    m.renderOrder=sel?0:1;
  });
  if(typeof DATA_EXTRA!=="undefined"&&typeof REGIONS!=="undefined"){
    const isReg=REGIONS.includes(selected);
    if(isReg)ORDER.forEach(k=>{const m=meshes[k];if(m)m.visible=false;});
    REGIONS.forEach(k=>{
      const m=meshes[k];if(!m)return;
      m.visible=(k===selected);
      m.material.color.setHex(SEL);
      m.material.opacity=1;m.material.transparent=false;m.material.depthWrite=true;
    });
  }
  $("#b-iso").setAttribute("aria-pressed",isolate);
  renderList();renderRegions();renderCard();needs=true;
}
function select(k){
  selected=k;
  if(k&&meshes[k]){meshes[k].userData.hidden=false;}
  apply();
  if(k&&meshes[k])focusOn(meshes[k],isolate);else if(THREE_OK)focusAll();
}
function focusOn(mesh,tight){
  const bb=new THREE.Box3().setFromObject(mesh),c=bb.getCenter(new THREE.Vector3()),r=bb.getSize(new THREE.Vector3()).length()/2;
  moveCam(c,tight?r:Math.max(r,radius*0.55));
}
function focusAll(){moveCam(center,radius);}
function moveCam(c,r,dir){
  const d=dir||camera.position.clone().sub(controls.target).normalize();
  const fov=camera.fov*Math.PI/180,asp=camera.aspect;
  const dist=r/Math.sin(Math.min(fov,2*Math.atan(Math.tan(fov/2)*asp))/2)*1.05;
  controls.target.copy(c);camera.position.copy(c).addScaledVector(d,dist);
  camera.near=dist/100;camera.far=dist*20;camera.updateProjectionMatrix();controls.update();needs=true;
}
const VIEWS={ant:[0,0,1],post:[0,0,-1],lat:[-1,0,0],med:[1,0,0]};

function init(){
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.outputEncoding=THREE.sRGBEncoding;
  stage.insertBefore(renderer.domElement,stage.firstChild);
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(32,1,1,5000);
  scene.add(new THREE.HemisphereLight(0xE8F3F6,0x1A2A33,0.85));
  const key=new THREE.DirectionalLight(0xFFF4E0,0.9);camera.add(key);key.position.set(-0.6,0.8,1);camera.add(key.target);key.target.position.set(0,0,-1);scene.add(camera);
  const rim=new THREE.DirectionalLight(0x7FD4DE,0.35);rim.position.set(1,0.2,-1);scene.add(rim);

  const lo=DATA.lo,sp=DATA.span/65535,box=new THREE.Box3();
  ORDER.forEach(k=>{
    const q=b64u16(DATA.bones[k].p),pos=new Float32Array(q.length);
    for(let i=0;i<q.length;i+=3){pos[i]=lo[0]+q[i]*sp;pos[i+1]=lo[1]+q[i+1]*sp;pos[i+2]=lo[2]+q[i+2]*sp;}
    const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.BufferAttribute(pos,3));
    g.setIndex(new THREE.BufferAttribute(b64u16(DATA.bones[k].i),1));
    g.computeVertexNormals();
    const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:BONE,roughness:0.62,metalness:0.02}));
    m.name=k;m.userData.hidden=false;meshes[k]=m;scene.add(m);box.expandByObject(m);
  });
  if(typeof DATA_EXTRA!=="undefined")Object.entries(DATA_EXTRA).forEach(([rk,rd])=>{
    const rq=b64u16(rd.p),rlo=rd.lo,rsp=rd.span/65535,rpos=new Float32Array(rq.length);
    for(let i=0;i<rq.length;i+=3){rpos[i]=rlo[0]+rq[i]*rsp;rpos[i+1]=rlo[1]+rq[i+1]*rsp;rpos[i+2]=rlo[2]+rq[i+2]*rsp;}
    const rg=new THREE.BufferGeometry();
    rg.setAttribute("position",new THREE.BufferAttribute(rpos,3));
    rg.setIndex(new THREE.BufferAttribute(b64u16(rd.i),1));
    rg.computeVertexNormals();
    const rm=new THREE.Mesh(rg,new THREE.MeshStandardMaterial({color:BONE,roughness:0.62,metalness:0.02}));
    rm.name=rk;rm.userData.hidden=false;meshes[rk]=rm;scene.add(rm);rm.visible=false;
  });
  center=box.getCenter(new THREE.Vector3());radius=box.getSize(new THREE.Vector3()).length()/2;

  controls=new THREE.OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;controls.dampingFactor=0.12;controls.enablePan=true;controls.autoRotateSpeed=1.6;
  controls.addEventListener("change",()=>needs=true);
  resize();moveCam(center,radius,new THREE.Vector3(0.35,0.12,1).normalize());

  // seleção por toque (ignora arrastes)
  const ray=new THREE.Raycaster(),pt=new THREE.Vector2();let down=null;
  renderer.domElement.addEventListener("pointerdown",e=>{down=[e.clientX,e.clientY];});
  renderer.domElement.addEventListener("pointerup",e=>{
    if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6){down=null;return;}
    down=null;const r=renderer.domElement.getBoundingClientRect();
    pt.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));
    ray.setFromCamera(pt,camera);
    const hit=ray.intersectObjects(ORDER.map(k=>meshes[k]).filter(m=>m.visible),false)[0];
    select(hit?(hit.object.name===selected?null:hit.object.name):null);
  });

  document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{
    const v=VIEWS[b.dataset.view],t=selected&&meshes[selected];
    const bb=t?new THREE.Box3().setFromObject(t):null;
    moveCam(t?bb.getCenter(new THREE.Vector3()):center,t?Math.max(bb.getSize(new THREE.Vector3()).length()/2,isolate?0:radius*0.55):radius,new THREE.Vector3(v[0],v[1],v[2]));
  });
  $("#b-iso").onclick=()=>{isolate=!isolate;if(isolate&&!selected)selected="femur";apply();if(selected)focusOn(meshes[selected],isolate);};
  $("#b-spin").onclick=e=>{controls.autoRotate=!controls.autoRotate;e.currentTarget.setAttribute("aria-pressed",controls.autoRotate);needs=true;};

  new ResizeObserver(resize).observe(stage);
  (function loop(){requestAnimationFrame(loop);controls.update();if(needs||controls.autoRotate){renderer.render(scene,camera);needs=false;}})();
}
function resize(){
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();needs=true;
}

if(THREE_OK){
  try{init();selected="femur";apply();}
  catch(err){THREE_OK=false;stage.insertAdjacentHTML("beforeend",'<div class="fail">Não foi possível iniciar o WebGL neste navegador. Abra em Safari ou Chrome atualizados.</div>');renderList();renderCard();}
}else{
  stage.insertAdjacentHTML("beforeend",'<div class="fail">A biblioteca 3D não carregou. Verifique a conexão e recarregue a página.</div>');
  renderList();renderCard();
}
