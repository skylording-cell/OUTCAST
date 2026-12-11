const cases = [
 {id:'new-wave',name:'NEW WAVE',type:'artist',label:'ARTIST CASE',desc:'Новая интернет-волна и андеграунд.',cost:500,tag:'FRESH SIGNAL',symbol:'NW',items:['Nettspend','OsamaSon','Che','prettifun','xaviersobased','fakemink','phreshboyswag','Lucy Bedroque','Yhapojj','Slayr','Nine Vicious','1oneam','Lazer Dim 700','Glokk40Spaz','Kuru','Lil Shine','skaiwater','Hardrock','untiljapan','tana']},
 {id:'trap-icons',name:'TRAP ROYALTY',type:'artist',label:'ARTIST CASE',desc:'Артисты, определившие звучание trap.',cost:700,tag:'ICON STATUS',symbol:'TR',items:['Playboi Carti','Lil Uzi Vert','Yeat','A$AP Rocky','21 Savage','Future','Young Thug','Travis Scott','Don Toliver','Lil Yachty','Gunna','Chief Keef','Drake','Metro Boomin','Tyler, The Creator','Kanye West','Trippie Redd','Juice WRLD','XXXTentacion','Ski Mask The Slump God']},
 {id:'opium',name:'OPIUM ARCHIVE',type:'artist',label:'ARTIST CASE',desc:'Тёмная эстетика и новая trap-сцена.',cost:650,tag:'DARK MATTER',symbol:'OP',items:['Playboi Carti','Ken Carson','Destroy Lonely','Homixide Gang','HXG','Lil Uzi Vert','Yeat','SoFaygo','Hardrock','OsamaSon','Nettspend']},
 {id:'cloud',name:'CLOUD ARCHIVE',type:'artist',label:'ARTIST CASE',desc:'Облачное звучание и интернет-классика.',cost:550,tag:'FLOATING POINT',symbol:'CL',items:['Yung Lean','Ecco2k','Bladee','Thaiboy Digital','Black Kray','Sickboyrari','Bones','Xavier Wulf','Wicca Phase Springs Eternal','Clams Casino','Corbin','Lil B','Lucki','Devon Hendryx','SMOKEDOPE2016']},
 {id:'electronic',name:'AFTERHOURS',type:'artist',label:'ARTIST CASE',desc:'Альтернативная электроника и клубный андеграунд.',cost:600,tag:'NIGHT TRANSMISSION',symbol:'AH',items:['Snow Strippers','The Hellp','Crystal Castles','SALEM','White Ring','CRIM3S','Sidewalks and Skeletons','Machine Girl','Pastel Ghost','Boy Harsher','TR/ST','Alice Glass','Burial','Evian Christ','HEALTH']},
 {id:'haunted',name:'HAUNTED ARCHIVE',type:'artist',label:'ARTIST CASE',desc:'Horrorcore, witch house и тёмные сцены.',cost:600,tag:'DARK COLLECTION',symbol:'HA',items:['Sematary','Ghost Mountain','Buckshot','Hackle','Turnabout','DJ Smokey','Black Kray','SALEM','Wicca Phase Springs Eternal','Chief Keef']},
 {id:'tracks',name:'LOST TRACKS',type:'track',label:'TRACK CASE',desc:'Композиции из разных сцен и эпох.',cost:450,tag:'AUDIO FINDS',symbol:'LT',items:['Yung Lean — Ginseng Strip 2002','Ecco2k — Peroxide','Bladee — Be Nice 2 Me','Playboi Carti — Long Time','A$AP Rocky — L$D','Lil Uzi Vert — XO TOUR Llif3','Yeat — Get Busy','Snow Strippers — Under Your Spell','The Hellp — Meant 2 Be','Crystal Castles — Not In Love','Sematary — Bunny Suit','SMOKEDOPE2016 — (selected track)']},
 {id:'albums',name:'ALBUM VAULT',type:'album',label:'ALBUM CASE',desc:'Альбомы, микстейпы и важные релизы.',cost:800,tag:'FULL LENGTH',symbol:'AV',items:['Yung Lean — Unknown Memory','Ecco2k — E','Bladee — The Fool','Playboi Carti — Die Lit','Playboi Carti — Whole Lotta Red','A$AP Rocky — LIVE.LOVE.A$AP','Lil Uzi Vert — Luv Is Rage 2','Yeat — 2 Alivë','Sematary — Rainbow Bridge 3','Snow Strippers — Almost a Threat']},
 {id:'legends',name:'INTERNET LEGENDS',type:'artist',label:'ARTIST CASE',desc:'Культовые имена, оставившие след в интернете.',cost:900,tag:'TIMELESS',symbol:'IL',items:['Yung Lean','Ecco2k','Bladee','Lil B','Clams Casino','A$AP Rocky','Chief Keef','Playboi Carti','Crystal Castles','SALEM','Bones','XXXTentacion','Lil Peep','Tyler, The Creator']}
];
const rarityTable=[{name:'COMMON',weight:45,score:1},{name:'UNCOMMON',weight:25,score:2},{name:'RARE',weight:15,score:5},{name:'EPIC',weight:8,score:10},{name:'LEGENDARY',weight:4,score:25},{name:'MYTHIC',weight:2,score:60},{name:'SECRET',weight:1,score:150}];
const raritySymbols={COMMON:'○',UNCOMMON:'◈',RARE:'◇',EPIC:'✧',LEGENDARY:'✦',MYTHIC:'✺',SECRET:'⬡'};
const defaultState={balance:2500,opened:0,collection:[]};
let state=loadState(), selectedCase=null, caseFilter='all',vaultFilter='all';
function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem('sonicVaultState')||'{}')}}catch(e){return {...defaultState}}}
function save(){localStorage.setItem('sonicVaultState',JSON.stringify(state));updateStats()}
function fmt(n){return n.toLocaleString('ru-RU')}
function updateStats(){
 document.getElementById('balance').textContent=fmt(state.balance);
 const count=state.collection.length, rare=state.collection.filter(x=>['RARE','EPIC','LEGENDARY','MYTHIC','SECRET'].includes(x.rarity)).length;
 ['home-items','vault-count','profile-collected'].forEach(id=>document.getElementById(id).textContent=fmt(count));
 document.getElementById('home-rare').textContent=rare;
 document.getElementById('home-percent').textContent=Math.min(100,Math.round(count/100*100))+'%';
 document.getElementById('vault-value').textContent=state.collection.reduce((a,x)=>a+(x.score||0),0);
 document.getElementById('profile-opened').textContent=state.opened;
 document.getElementById('profile-balance').textContent=fmt(state.balance);
 document.getElementById('profile-level').textContent=String(1+Math.floor(count/10)).padStart(2,'0');
 document.getElementById('empty-state').classList.toggle('hidden',count>0);
}
function showPage(name){
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
 document.getElementById(name+'-page').classList.add('active');
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
 if(name==='vault')renderVault();
 window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
function caseCard(c){return `<article class="case-card" data-case="${c.id}"><div class="case-top"><span>${c.label}</span><span>01 / SV</span></div><div class="case-art"><span>${c.symbol}</span></div><h3>${c.name}</h3><p>${c.tag}</p><div class="case-cost">✦ ${fmt(c.cost)}</div></article>`}
function renderCases(){
 document.getElementById('featured-cases').innerHTML=cases.slice(0,3).map(caseCard).join('');
 document.getElementById('all-cases').innerHTML=cases.filter(c=>caseFilter==='all'||c.type===caseFilter).map(caseCard).join('');
 document.querySelectorAll('[data-case]').forEach(el=>el.addEventListener('click',()=>openCaseModal(el.dataset.case)));
}
function openCaseModal(id){
 selectedCase=cases.find(c=>c.id===id);if(!selectedCase)return;
 document.getElementById('modal-kicker').textContent='SONIC VAULT / '+selectedCase.label;
 document.getElementById('modal-title').textContent=selectedCase.name;
 document.getElementById('modal-description').textContent=selectedCase.desc;
 document.getElementById('modal-price').textContent='✦ '+fmt(selectedCase.cost)+' CREDITS';
 document.getElementById('opening-stage').innerHTML=`<div class="case-visual"><div class="case-emblem">${selectedCase.symbol}</div><span>SEALED ARCHIVE</span></div>`;
 document.getElementById('drop-result').classList.add('hidden');
 document.getElementById('open-case-btn').classList.remove('hidden');
 document.getElementById('open-case-btn').disabled=false;
 document.getElementById('open-case-btn').textContent='ОТКРЫТЬ КЕЙС';
 document.getElementById('case-modal').classList.add('show');
}
function rollRarity(){let r=Math.random()*100;for(const x of rarityTable){r-=x.weight;if(r<0)return x}return rarityTable[0]}
function openSelectedCase(){
 if(!selectedCase)return;
 if(state.balance<selectedCase.cost){toast('Недостаточно кредитов');return}
 state.balance-=selectedCase.cost;state.opened++;save();
 const btn=document.getElementById('open-case-btn');btn.disabled=true;btn.textContent='ИЩЕМ НАХОДКУ...';
 const stage=document.getElementById('opening-stage');stage.innerHTML='<div class="case-visual"><div class="case-emblem">✧</div><span>DECODING DROP...</span></div>';
 setTimeout(()=>{
  const item=selectedCase.items[Math.floor(Math.random()*selectedCase.items.length)];
  const rarity=rollRarity(), entry={id:Date.now()+Math.random(),name:item,type:selectedCase.type,caseName:selectedCase.name,rarity:rarity.name,score:rarity.score,date:new Date().toISOString()};
  state.collection.unshift(entry);save();stage.innerHTML=`<div class="case-visual"><div class="case-emblem">${raritySymbols[rarity.name]}</div><span>${rarity.name} DROP</span></div>`;
  const result=document.getElementById('drop-result');result.innerHTML=`<div class="drop-rarity">${rarity.name} · ${selectedCase.type.toUpperCase()}</div><div class="drop-icon">${raritySymbols[rarity.name]}</div><h3>${escapeHtml(item)}</h3><p>Добавлено в твой музыкальный архив.</p>`;
  result.classList.remove('hidden');btn.textContent='ЗАКРЫТЬ';btn.disabled=false;btn.onclick=()=>closeModal();toast('Новая находка добавлена в VAULT');
 },1250);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function closeModal(){document.getElementById('case-modal').classList.remove('show');document.getElementById('open-case-btn').onclick=openSelectedCase}
function renderVault(){
 const items=state.collection.filter(x=>vaultFilter==='all'||x.type===vaultFilter);
 document.getElementById('collection-grid').innerHTML=items.map(x=>`<article class="collect-card"><div class="rarity">${raritySymbols[x.rarity]||'◇'} ${x.rarity}</div><div class="collect-symbol">${x.type==='artist'?'◉':x.type==='track'?'♫':'▤'}</div><h3>${escapeHtml(x.name)}</h3><p>${x.caseName}</p></article>`).join('');
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}
document.getElementById('open-case-btn').addEventListener('click',openSelectedCase);
document.getElementById('close-modal').addEventListener('click',closeModal);
document.getElementById('case-modal').addEventListener('click',e=>{if(e.target.id==='case-modal')closeModal()});
document.getElementById('case-filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;caseFilter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderCases()});
document.getElementById('vault-filters').addEventListener('click',e=>{const b=e.target.closest('[data-vfilter]');if(!b)return;vaultFilter=b.dataset.vfilter;document.querySelectorAll('[data-vfilter]').forEach(x=>x.classList.toggle('active',x===b));renderVault()});
document.getElementById('reset-progress').addEventListener('click',()=>{if(confirm('Сбросить все открытые кейсы и коллекцию?')){state={...defaultState,collection:[]};save();renderVault();toast('Демо-прогресс сброшен')}});
renderCases();updateStats();
