/* Interface dos algoritmos. Extraído de algoritmos.html sem alteração de comportamento. */
// ─── STATE ───
let currentRegion = 'geral';
let currentAlg = null;
let history = [];
let currentNode = null;

// ─── RENDER REGIONS ───
function showRegion(r, btn) {
  currentRegion = r;
  document.querySelectorAll('.rbtn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const region = REGIONS[r];
  const algs = Object.entries(ALGS).filter(([,a]) => a.region === r);
  const content = document.getElementById('content');
  content.className = region.cls;
  content.innerHTML = `
    <div class="rh" style="">
      <span class="rh-icon">${region.icon}</span>
      <h2>${region.label}</h2>
      <span class="rh-count">${algs.length} algoritmo${algs.length!==1?'s':''}</span>
    </div>
    <div class="alg-grid">
      ${algs.map(([id,a]) => `
        <div class="acard ${region.cls}" onclick="openAlg('${id}')">
          <div class="cn">${a.num}</div>
          <div class="ct">${a.icon} ${a.title}</div>
          <div class="cs">${a.src}</div>
          <div class="ctags">${(a.tags||[]).map(t => tagBadge(t)).join('')}</div>
        </div>`).join('')}
    </div>`;
}

function tagBadge(t) {
  const map = {c:['tag-c','Conservador'], s:['tag-s','Cirúrgico'], sm:['tag-sm','Grande Porte'], e:['tag-e','Emergência'], p:['tag-p','Pediatria']};
  const [cls,lbl] = map[t] || ['tag-c',t];
  return `<span class="tag ${cls}">${lbl}</span>`;
}

// ─── OPEN ALGORITHM ───
function openAlg(id) {
  const a = ALGS[id];
  if (!a) return;
  currentAlg = id;
  history = [];
  const region = REGIONS[a.region];
  document.getElementById('mod').className = region.cls;
  document.getElementById('mhd-icon').textContent = a.icon;
  document.getElementById('mhd-title').textContent = a.title;
  document.getElementById('mhd-src').textContent = a.src + ' · ' + a.num;
  document.getElementById('ov').classList.remove('hidden');
  goToNode(a.start);
}

function closeModal() {
  document.getElementById('ov').classList.add('hidden');
  currentAlg = null;
  history = [];
}

function restartAlg() {
  if (!currentAlg) return;
  history = [];
  goToNode(ALGS[currentAlg].start);
}

function goBack() {
  if (history.length < 2) return;
  history.pop();
  const prev = history.pop();
  goToNode(prev);
}

function goToNode(nodeId) {
  const a = ALGS[currentAlg];
  if (!a || !a.nodes[nodeId]) return;
  history.push(nodeId);
  currentNode = nodeId;
  const node = a.nodes[nodeId];
  updateProgress();
  renderNode(node, nodeId);
  document.getElementById('btn-back').disabled = history.length < 2;
}

function updateProgress() {
  const a = ALGS[currentAlg];
  const total = Object.keys(a.nodes).length;
  const visited = history.length;
  const pct = Math.min(100, Math.round((visited / total) * 100));
  document.getElementById('pfill').style.width = pct + '%';
  document.getElementById('ptxt').textContent = `Passo ${visited}`;
  document.getElementById('mft-info').textContent = `${visited}/${total} nós`;
}

function renderNode(node, nodeId) {
  const body = document.getElementById('mbody');
  // breadcrumbs
  const a = ALGS[currentAlg];
  const bcHTML = history.slice(0, -1).map((id, i) => {
    const n = a.nodes[id];
    const lbl = n.text ? n.text.substring(0, 40) + (n.text.length > 40 ? '…' : '') : id;
    return `<span class="bc" title="${n.text||''}">${lbl}</span>`;
  }).join('<span style="color:#8C9AB0;font-size:9px">›</span>');
  const curLbl = node.text ? node.text.substring(0, 40) + (node.text.length > 40 ? '…' : '') : nodeId;
  const breadcrumbs = (bcHTML ? bcHTML + '<span style="color:#8C9AB0;font-size:9px">›</span>' : '') +
    `<span class="bc cur">${curLbl}</span>`;

  if (node.type === 'r') {
    body.innerHTML = `
      <div class="breadcrumbs">${breadcrumbs}</div>
      <div class="rn ${node.cls}">
        <div class="rn-badge">${clsBadge(node.cls)}</div>
        <div class="rn-title">${node.title}</div>
        <div class="rn-txt">${node.txt}</div>
        ${node.details ? `<div class="rn-details">${node.details.map(([l,v]) =>
          `<div class="rn-di"><span class="dil">${l}</span><span>${v}</span></div>`).join('')}</div>` : ''}
      </div>
      <div style="text-align:center;margin-top:8px">
        <button class="btn btn-sec" onclick="restartAlg()">↺ Recomeçar do início</button>
      </div>`;
    return;
  }

  if (node.type === 'multi') {
    body.innerHTML = `
      <div class="breadcrumbs">${breadcrumbs}</div>
      <div class="nq">
        <div class="nq-lbl">Selecione uma opção</div>
        <div class="nq-txt">${node.text}</div>
        ${node.ctx ? `<div class="nq-ctx">${node.ctx}</div>` : ''}
      </div>
      <div class="opts">
        ${node.options.map((opt, i) => `
          <button class="opt" onclick="goToNode('${opt.next}')">
            <span class="opt-ico">${['①','②','③','④'][i]||'•'}</span>
            <div>
              <div class="opt-lbl">${opt.label}</div>
              ${opt.desc ? `<div class="opt-dsc">${opt.desc}</div>` : ''}
            </div>
          </button>`).join('')}
      </div>`;
    return;
  }

  // type === 'q' (yes/no decision)
  body.innerHTML = `
    <div class="breadcrumbs">${breadcrumbs}</div>
    <div class="nq">
      <div class="nq-lbl">Decisão Clínica</div>
      <div class="nq-txt">${node.text}</div>
      ${node.ctx ? `<div class="nq-ctx">${node.ctx}</div>` : ''}
    </div>
    <div class="opts two">
      <button class="opt yes" onclick="goToNode('${node.yes}')">
        <span class="opt-ico">✓</span>
        <div>
          <div class="opt-lbl">Sim</div>
          <div class="opt-dsc">Critério presente</div>
        </div>
      </button>
      <button class="opt no" onclick="goToNode('${node.no}')">
        <span class="opt-ico">✗</span>
        <div>
          <div class="opt-lbl">Não</div>
          <div class="opt-dsc">Critério ausente</div>
        </div>
      </button>
    </div>`;
}

function clsBadge(cls) {
  const map = {
    conservative: '🌿 Conservador',
    surgical: '🔧 Cirúrgico',
    'surgical-major': '⚕️ Grande Porte',
    emergency: '🚨 Emergência'
  };
  return map[cls] || cls;
}

// ─── INIT ───
showRegion('geral', document.querySelector('.rbtn[data-r="geral"]'));
