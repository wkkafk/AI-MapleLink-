const merchantsUrl = 'merchants.json';
let merchants = [];

async function loadMerchants(){
  const res = await fetch(merchantsUrl);
  merchants = await res.json();
  renderMerchantList();
}

function renderMerchantList(filter=''){
  const list = document.getElementById('merchantList');
  list.innerHTML = '';
  const filtered = merchants.filter(m => {
    if(!filter) return true;
    const f = filter.toLowerCase();
    return m.name.toLowerCase().includes(f) || m.category.toLowerCase().includes(f) || m.description.toLowerCase().includes(f) || (m.tags && m.tags.join(' ').toLowerCase().includes(f));
  });
  filtered.forEach(m => {
    const tpl = document.getElementById('cardTpl');
    const node = tpl.content.cloneNode(true);
    node.querySelector('.thumb').src = m.image || 'images/placeholder.jpg';
    node.querySelector('.m-name').textContent = m.name;
    node.querySelector('.m-desc').textContent = m.description;
    node.querySelector('.m-meta').textContent = m.category + ' · ' + m.address;
    node.querySelector('.viewBtn').addEventListener('click', ()=> openDetail(m));
    node.querySelector('.callBtn').addEventListener('click', ()=> alert('拨号：' + (m.phone || '无')));
    list.appendChild(node);
  });
}

function openDetail(m){
  document.getElementById('detailName').textContent = m.name;
  document.getElementById('detailCategory').textContent = '类别：' + m.category;
  document.getElementById('detailAddress').textContent = '地址：' + m.address;
  document.getElementById('detailDesc').textContent = m.description;
  document.getElementById('detailPhone').textContent = '电话：' + (m.phone || '无');
  document.getElementById('detailModal').classList.remove('hidden');
}

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'closeModal') {
        document.getElementById('detailModal').classList.add('hidden');
    }
});

// Tabs
document.querySelectorAll('.tab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    renderMerchantList(cat);
  });
});

// Search / Ask AI - calls backend /api/chat
document.getElementById('askAiBtn').addEventListener('click', ()=>{
  const q = document.getElementById('searchInput').value.trim();
  if(!q) return alert('请输入问题或关键词');
  chatAsk(q);
});

document.getElementById('sendChat').addEventListener('click', ()=>{
  const q = document.getElementById('chatInput').value.trim();
  if(!q) return;
  addChatMessage(q,'user');
  setTimeout(()=> chatAsk(q), 600);
  document.getElementById('chatInput').value = '';
});

function addChatMessage(text, who='ai'){
  const box = document.getElementById('chatBox');
  const el = document.createElement('div');
  el.classList.add('msg', who==='user' ? 'user' : 'ai');
  el.textContent = text;
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
}

async function chatAsk(query){
  addChatMessage('正在生成回答...', 'ai');
  try{
    const res = await fetch('/api/chat', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({message: query})
    });
    const data = await res.json();
    addChatMessage(data.reply || '（AI 暂时无法回答）','ai');
  }catch(err){
    console.error(err);
    addChatMessage('无法连接AI服务器，请稍后重试。','ai');
  }
}

// Add merchant form (writes to localStorage for demo)
document.getElementById('addMerchantForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = {};
  for(const [k,v] of fd.entries()) obj[k]=v;
  obj.id = Date.now();
  obj.image = 'images/placeholder.jpg';
  merchants.unshift(obj);
  localStorage.setItem('ai_maple_merchants', JSON.stringify(merchants));
  renderMerchantList();
  alert('已提交（演示用，本地保存）');
  e.target.reset();
});

// Load merchants: check localStorage first
async function init(){
  const stored = localStorage.getItem('ai_maple_merchants');
  if(stored){
    merchants = JSON.parse(stored);
    renderMerchantList();
  } else {
    await loadMerchants();
  }
}

init();
