/* ============ THEME ============ */
function toggleTheme(){
  const html = document.documentElement;
  const dark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', dark ? 'light' : 'dark');
  document.getElementById('theme-btn').textContent = dark ? '☾' : '☀';
  const sw = document.getElementById('dark-switch');
  if(sw) sw.classList.toggle('on', !dark);
  buildChapterRing();
  buildAuthRing();
}

/* ============ AUTH ============ */
function switchAuthTab(which){
  document.getElementById('tab-login').classList.toggle('active', which==='login');
  document.getElementById('tab-signup').classList.toggle('active', which==='signup');
  document.getElementById('form-login').classList.toggle('hidden', which!=='login');
  document.getElementById('form-signup').classList.toggle('hidden', which!=='signup');
  document.getElementById('form-reset').classList.toggle('hidden', which!=='reset');
}
function enterApp(){
  document.getElementById('view-auth').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  showToast('Xoş gəldin, Aygün!','success');
}
function logout(){
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('view-auth').classList.remove('hidden');
}

/* ============ NAV ============ */
function switchView(name){
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active', b.dataset.view===name));
  document.querySelectorAll('#app-shell .view').forEach(v=>v.classList.add('hidden'));
  document.getElementById('view-'+name).classList.remove('hidden');
}

/* ============ TOASTS ============ */
function showToast(msg,type='success'){
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast '+type;
  t.innerHTML = (type==='error' ? '⚠ ' : '✓ ') + msg;
  c.appendChild(t);
  setTimeout(()=>{ t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(()=>t.remove(),300); }, 3400);
}
function toggleNotif(){ showToast('Audio hazırdır: "Qumdakı İzlər" — Fəsil 3','success'); }

/* ============ LIBRARY DATA ============ */
const books = [
  {title:"Qumdakı İzlər", author:"Elçin Əfəndiyev", color:"#1F5C56", progress:48, status:"listening", bookmark:true},
  {title:"Əli və Nino", author:"Qurban Səid", color:"#8A4B3B", progress:100, status:"finished", bookmark:false},
  {title:"Kitabi-Dədə Qorqud", author:"Ənənəvi Dastan", color:"#3A4E7A", progress:12, status:"listening", bookmark:true},
  {title:"Gilqameş Dastanı", author:"Anonim", color:"#6B4A8A", progress:0, status:"new", bookmark:false},
  {title:"Şuşa Xatirələri", author:"Bəxtiyar Vahabzadə", color:"#B9873A", progress:75, status:"listening", bookmark:false},
  {title:"Yarımçıq Əlyazma", author:"Kamal Abdulla", color:"#2C6F68", progress:100, status:"finished", bookmark:true},
];

function renderContinue(){
  const row = document.getElementById('continue-row');
  row.innerHTML = books.filter(b=>b.progress>0 && b.progress<100).map(b=>`
    <div class="continue-card">
      <div class="cover-mini" style="background:${b.color};"></div>
      <div class="meta">
        <div class="b-title">${b.title}</div>
        <div class="b-time">${Math.round(b.progress*8.7/100)}s. ${Math.round((b.progress*8.7/100 % 1)*60)}dəq qalıb</div>
        <div class="mini-progress"><span style="width:${b.progress}%;"></span></div>
      </div>
    </div>`).join('');
}

function renderGrid(filter='all', query=''){
  const grid = document.getElementById('book-grid');
  let list = books;
  if(filter==='listening') list = list.filter(b=>b.status==='listening');
  if(filter==='finished') list = list.filter(b=>b.status==='finished');
  if(filter==='bookmarked') list = list.filter(b=>b.bookmark);
  if(query) list = list.filter(b=>b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase()));

  grid.innerHTML = list.map((b,i)=>`
    <div class="book-card">
      <div class="cover" style="background:${b.color};">
        <button class="book-menu" onclick="toggleMenu(event,${i})">⋮</button>
        <svg class="prog-ring" width="30" height="30" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="3"/>
          <circle cx="18" cy="18" r="15" fill="none" stroke="#D9A44A" stroke-width="3"
            stroke-dasharray="${2*Math.PI*15}" stroke-dashoffset="${2*Math.PI*15*(1-b.progress/100)}"
            stroke-linecap="round" transform="rotate(-90 18 18)"/>
        </svg>
        <div class="cover-title">${b.title}</div>
        <div class="dropdown hidden" id="menu-${i}">
          <button onclick="showToast('Kitabın adı dəyişdirildi','success')">Adını dəyiş</button>
          <button onclick="showToast('Bookmarklara əlavə edildi','success')">Bookmark et</button>
          <button class="danger" onclick="showToast('Kitab silindi','error')">Sil</button>
        </div>
      </div>
      <div class="book-info">
        <div class="b-title">${b.title}</div>
        <div class="b-author">${b.author}</div>
      </div>
    </div>`).join('');
}
function toggleMenu(e,i){
  e.stopPropagation();
  document.querySelectorAll('.dropdown').forEach(d=>{ if(d.id!=='menu-'+i) d.classList.add('hidden'); });
  document.getElementById('menu-'+i).classList.toggle('hidden');
}
document.addEventListener('click', ()=>document.querySelectorAll('.dropdown').forEach(d=>d.classList.add('hidden')));

function setFilter(el){
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  const map = {'Hamısı':'all','Dinlənilir':'listening','Bitmiş':'finished','Bookmarklı':'bookmarked'};
  renderGrid(map[el.textContent]);
}
function filterBooks(q){ renderGrid('all', q); }

/* ============ UPLOAD SIMULATION ============ */
let uploadCount = 0;
function simulateUpload(){
  uploadCount++;
  const id = 'up-'+uploadCount;
  const stages = ["Yüklənir","Mətn çıxarılır","OCR analiz edilir","Fəsillərə bölünür","AI səs yaradılır","Hazırdır"];
  const list = document.getElementById('upload-list');
  const item = document.createElement('div');
  item.className = 'upload-item';
  item.id = id;
  item.innerHTML = `
    <div class="upload-item-top">
      <div class="file-ic">📕</div>
      <div>
        <div class="upload-item-name">Yeni_Kitab_${uploadCount}.pdf</div>
        <div class="upload-item-stage" id="${id}-stage">${stages[0]}...</div>
      </div>
      <div class="upload-item-status status-processing" id="${id}-pct">4%</div>
    </div>
    <div class="stage-steps" id="${id}-steps">${stages.map((_,i)=>`<div class="step-dot ${i===0?'active':''}"></div>`).join('')}</div>
    <div class="progress-track"><div class="progress-fill amber" id="${id}-bar" style="width:4%;"></div></div>
    <div class="upload-item-foot">
      <div class="voice-pick">Fayl ölçüsü: 4.2 MB / 200 MB ✓</div>
    </div>`;
  list.prepend(item);
  showToast('Yükləmə tamamlandı, çevrilmə başladı','success');

  let pct = 4, stageIdx = 0;
  const timer = setInterval(()=>{
    pct += Math.random()*9 + 4;
    if(pct >= (stageIdx+1)*(100/stages.length) && stageIdx < stages.length-1){
      stageIdx++;
      document.getElementById(id+'-stage').textContent = stages[stageIdx] + (stageIdx<stages.length-1 ? '...' : '');
      document.querySelectorAll('#'+id+'-steps .step-dot').forEach((d,i)=>{
        d.classList.toggle('done', i<stageIdx);
        d.classList.toggle('active', i===stageIdx);
      });
    }
    if(pct >= 100){
      pct = 100;
      clearInterval(timer);
      document.getElementById(id+'-pct').textContent = 'Hazırdır ✓';
      document.getElementById(id+'-pct').className = 'upload-item-status status-done';
      document.getElementById(id+'-bar').className = 'progress-fill';
      document.querySelectorAll('#'+id+'-steps .step-dot').forEach(d=>d.classList.add('done'));
      showToast('Audio hazırdır: Yeni_Kitab_'+uploadCount+'.pdf','success');
    } else {
      document.getElementById(id+'-pct').textContent = Math.floor(pct)+'%';
      document.getElementById(id+'-bar').style.width = pct+'%';
    }
  }, 700);
}
function simulateError(){
  showToast('Xəta: fayl formatı dəstəklənmir','error');
}

/* ============ CHAPTER RING (signature element) ============ */
function drawRing(el, size, chapters, currentChapter, progressInChapter, coverColor){
  const r = size/2 - 10;
  const cx = size/2, cy = size/2;
  const segAngle = 360/chapters;
  const gap = 3;
  let svg = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${r-22}" fill="${coverColor}"/>`;
  svg += `<text x="${cx}" y="${cy+6}" text-anchor="middle" font-family="Fraunces, serif" font-size="15" fill="#fff" font-weight="600">${currentChapter}/${chapters}</text>`;
  for(let i=0;i<chapters;i++){
    const start = i*segAngle + gap/2 - 90;
    const end = (i+1)*segAngle - gap/2 - 90;
    const isPast = i < currentChapter-1;
    const isCurrent = i === currentChapter-1;
    const largeArc = (end-start) > 180 ? 1 : 0;
    const x1 = cx + r*Math.cos(start*Math.PI/180), y1 = cy + r*Math.sin(start*Math.PI/180);
    const x2 = cx + r*Math.cos(end*Math.PI/180), y2 = cy + r*Math.sin(end*Math.PI/180);
    let color = 'var(--line)';
    if(isPast) color = 'var(--teal)';
    if(isCurrent) color = 'var(--amber)';
    svg += `<path d="M${x1} ${y1} A${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}" stroke="${color}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  // current chapter progress overlay (thinner inner arc)
  const r2 = r - 10;
  const curStart = (currentChapter-1)*segAngle + gap/2 - 90;
  const curFull = segAngle - gap;
  const curEnd = curStart + curFull*(progressInChapter/100);
  const x1b = cx + r2*Math.cos(curStart*Math.PI/180), y1b = cy + r2*Math.sin(curStart*Math.PI/180);
  const x2b = cx + r2*Math.cos(curEnd*Math.PI/180), y2b = cy + r2*Math.sin(curEnd*Math.PI/180);
  const largeArc2 = (curEnd-curStart) > 180 ? 1 : 0;
  svg += `<path d="M${x1b} ${y1b} A${r2} ${r2} 0 ${largeArc2} 1 ${x2b} ${y2b}" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.85"/>`;
  svg += `</svg>`;
  el.innerHTML = svg;
}
function buildChapterRing(){
  const el = document.getElementById('chapter-ring-holder');
  if(el) drawRing(el, 260, 14, 3, 48, '#1F5C56');
}
function buildAuthRing(){
  const el = document.getElementById('auth-ring-holder');
  if(el) drawRing(el, 130, 14, 6, 60, '#D9A44A');
}

/* ============ PLAYER ============ */
function buildWaveform(){
  const wf = document.getElementById('waveform');
  if(!wf) return;
  let bars = '';
  for(let i=0;i<80;i++){
    const h = 15 + Math.abs(Math.sin(i*0.4))*45 + Math.random()*10;
    const played = i < 32 ? 'played' : '';
    bars += `<div class="bar ${played}" style="height:${h}%;"></div>`;
  }
  wf.innerHTML = bars;
}
function buildSyncText(){
  const el = document.getElementById('sync-text');
  const text = "Səhər tezdən çölə çıxanda hava hələ sərin idi. Uzaqdan gələn quş səsləri şəhərin oyanmaqda olduğunu xəbər verirdi. O, addımlarını yavaşlatdı və ətrafındakı işıqlara baxdı.".split(' ');
  el.innerHTML = text.map((w,i)=>`<span class="w ${i===14?'current':''}">${w}</span>`).join(' ');
}
function togglePlay(){
  const btn = document.getElementById('play-btn');
  const playing = btn.textContent === '▶';
  btn.textContent = playing ? '❚❚' : '▶';
}
function skip(sec){ showToast((sec>0?'+':'')+sec+' saniyə', 'success'); }
function setSpeed(el,val){
  document.querySelectorAll('.speed-btn').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  showToast('Sürət: '+val+'×','success');
}
function scrubWave(e){
  const rect = e.currentTarget.getBoundingClientRect();
  const pct = (e.clientX-rect.left)/rect.width;
  document.querySelectorAll('#waveform .bar').forEach((b,i,arr)=>{
    b.classList.toggle('played', i < pct*arr.length);
  });
}
function setSyncMode(el){
  document.querySelectorAll('.toggle-pill button').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('sync-text').classList.toggle('hidden', el.textContent.includes('Yalnız'));
}
function addBookmark(){ showToast('Bookmark əlavə edildi — Fəsil 3, 04:12','success'); }
function addNote(){ showToast('Qeyd əlavə edildi','success'); }

const bottomPanels = {
  chapters: [
    ["01","Səhərin başlanğıcı — 04:20"],["02","Şəhərin küçələri — 12:45"],["03 ●","Qumdakı izlər — 08:45"],["04","Dənizin səsi — 15:10"]
  ],
  bookmarks: [
    ["3","Fəsil 3, 04:12 — vacib məqam"],["7","Fəsil 7, 22:03 — sevimli sitat"]
  ],
  notes: [
    ["3","\"Bu abzas kitabın əsas mövzusunu açır\""],["9","\"Yenidən oxumaq lazımdır\""]
  ]
};
function renderBottomPanel(kind){
  const el = document.getElementById('bottom-panel');
  el.innerHTML = bottomPanels[kind].map(r=>`<div class="list-row"><span class="tag">${r[0]}</span><span class="${kind==='notes'?'note-text':''}">${r[1]}</span></div>`).join('');
}
function setBottomTab(el,kind){
  document.querySelectorAll('.bottom-tab').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  renderBottomPanel(kind);
}
function setFont(el,size){
  document.querySelectorAll('.settings-card .speed-btn').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  document.documentElement.style.fontSize = size==='sm'?'14px':size==='lg'?'18px':'16px';
}

/* ============ INIT ============ */
renderContinue();
renderGrid();
buildChapterRing();
buildAuthRing();
buildWaveform();
buildSyncText();
renderBottomPanel('chapters');
