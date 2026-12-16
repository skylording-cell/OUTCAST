const cases = [
 {id:'new-wave',name:'NEW WAVE',type:'artist',label:'ARTIST CASE',desc:'Новая интернет-волна и андеграунд.',cost:500,tag:'FRESH SIGNAL',symbol:'NW',items:['Nettspend','OsamaSon','Che','prettifun','xaviersobased','fakemink','phreshboyswag','Lucy Bedroque','Yhapojj','Slayr','Nine Vicious','1oneam','Lazer Dim 700','Glokk40Spaz','Kuru','Lil Shine','skaiwater','Hardrock','untiljapan','tana']},
 {id:'trap-icons',name:'TRAP ROYALTY',type:'artist',label:'ARTIST CASE',desc:'Артисты, определившие звучание trap.',cost:700,tag:'ICON STATUS',symbol:'TR',items:['Playboi Carti','Lil Uzi Vert','Yeat','A$AP Rocky','21 Savage','Future','Young Thug','Travis Scott','Don Toliver','Lil Yachty','Gunna','Chief Keef','Drake','Metro Boomin','Tyler, The Creator','Kanye West','Trippie Redd','Juice WRLD','XXXTentacion','Ski Mask The Slump God']},
 {id:'opium',name:'OPIUM ARCHIVE',type:'artist',label:'ARTIST CASE',desc:'Тёмная эстетика и новая trap-сцена.',cost:650,tag:'DARK MATTER',symbol:'OP',items:['Playboi Carti','Ken Carson','Destroy Lonely','Homixide Gang','HXG','Lil Uzi Vert','Yeat','SoFaygo','Hardrock','OsamaSon','Nettspend']},
 {id:'cloud',name:'CLOUD ARCHIVE',type:'artist',label:'ARTIST CASE',desc:'Облачное звучание и интернет-классика.',cost:550,tag:'FLOATING POINT',symbol:'CL',items:['Yung Lean','Ecco2k','Bladee','Thaiboy Digital','Black Kray','Sickboyrari','Bones','Xavier Wulf','Wicca Phase Springs Eternal','Juice WRLD','Clams Casino','Corbin','Lil B','Lucki','Devon Hendryx','SMOKEDOPE2016']},
 {id:'electronic',name:'AFTERHOURS',type:'artist',label:'ARTIST CASE',desc:'Альтернативная электроника и клубный андеграунд.',cost:600,tag:'NIGHT TRANSMISSION',symbol:'AH',items:['Snow Strippers','The Hellp','Crystal Castles','SALEM','White Ring','CRIM3S','Sidewalks and Skeletons','Machine Girl','Pastel Ghost','Boy Harsher','TR/ST','Alice Glass','Burial','Evian Christ','HEALTH']},
 {id:'haunted',name:'HAUNTED ARCHIVE',type:'artist',label:'ARTIST CASE',desc:'Horrorcore, witch house и тёмные сцены.',cost:600,tag:'DARK COLLECTION',symbol:'HA',items:['Sematary','Ghost Mountain','Buckshot','Hackle','Turnabout','DJ Smokey','Black Kray','SALEM','Wicca Phase Springs Eternal','Chief Keef']},
 {id:'tracks',name:'LOST TRACKS',type:'track',label:'TRACK CASE',desc:'Композиции из разных сцен и эпох.',cost:450,tag:'AUDIO FINDS',symbol:'LT',items:['Yung Lean — Ginseng Strip 2002','Ecco2k — Peroxide','Bladee — Be Nice 2 Me','Playboi Carti — Long Time','A$AP Rocky — L$D','Lil Uzi Vert — XO TOUR Llif3','Yeat — Get Busy','Snow Strippers — Under Your Spell','The Hellp — Meant 2 Be','Crystal Castles — Not In Love','Sematary — Bunny Suit','SMOKEDOPE2016 — (selected track)']},
 {id:'albums',name:'ALBUM VAULT',type:'album',label:'ALBUM CASE',desc:'Альбомы, микстейпы и важные релизы.',cost:800,tag:'FULL LENGTH',symbol:'AV',items:['Yung Lean — Unknown Memory','Ecco2k — E','Bladee — The Fool','Playboi Carti — Die Lit','Playboi Carti — Whole Lotta Red','A$AP Rocky — LIVE.LOVE.A$AP','Lil Uzi Vert — Luv Is Rage 2','Yeat — 2 Alivë','Sematary — Rainbow Bridge 3','Snow Strippers — Almost a Threat']},
 {id:'legends',name:'INTERNET LEGENDS',type:'artist',label:'ARTIST CASE',desc:'Культовые имена, оставившие след в интернете.',cost:900,tag:'TIMELESS',symbol:'IL',items:['Yung Lean','Ecco2k','Bladee','Lil B','Clams Casino','A$AP Rocky','Chief Keef','Playboi Carti','Crystal Castles','SALEM','Bones','XXXTentacion','Lil Peep','Tyler, The Creator']}
];
const rarityTable=[{name:'COMMON',weight:45,score:1},{name:'UNCOMMON',weight:25,score:2},{name:'RARE',weight:15,score:5},{name:'EPIC',weight:8,score:10},{name:'LEGENDARY',weight:4,score:25},{name:'MYTHIC',weight:2,score:60},{name:'SECRET',weight:1,score:150}];
const raritySymbols={COMMON:'○',UNCOMMON:'◈',RARE:'◇',EPIC:'✧',LEGENDARY:'✦',MYTHIC:'✺',SECRET:'⬡'};
const defaultState={balance:7500,opened:0,collection:[],dailyClaimDate:null,miniGameDate:null,miniGameEarned:0};
let state=loadState(), selectedCase=null, caseFilter='all',vaultFilter='all', openingTimer=null, openingToken=0;
function loadState(){try{const saved=JSON.parse(localStorage.getItem('outcastState')||'null');if(!saved)return {...defaultState};const restored={...defaultState,...saved};if(restored.balance===2500&&restored.opened===0&&(!restored.collection||restored.collection.length===0))restored.balance=7500;return restored}catch(e){return {...defaultState}}}
function save(){localStorage.setItem('outcastState',JSON.stringify(state));updateStats()}
function fmt(n){return n.toLocaleString((JSON.parse(localStorage.getItem('outcastPrefs')||'{}').lang)==='en'?'en-US':'ru-RU')}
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
 if(name!=='profile'&&typeof cancelPianoRound==='function')cancelPianoRound();
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
 document.getElementById(name+'-page').classList.add('active');
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
 if(name==='vault')renderVault();
 window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
function caseCard(c){return `<article class="case-card" data-case="${c.id}"><div class="case-top"><span>${c.label}</span><span>01 / 0$</span></div><div class="case-art"><span>${c.symbol}</span></div><h3>${c.name}</h3><p>${c.tag}</p><div class="case-cost">✦ ${fmt(c.cost)}</div></article>`}
function renderCases(){
 document.getElementById('featured-cases').innerHTML=cases.slice(0,3).map(caseCard).join('');
 document.getElementById('all-cases').innerHTML=cases.filter(c=>caseFilter==='all'||c.type===caseFilter).map(caseCard).join('');
 document.querySelectorAll('[data-case]').forEach(el=>el.addEventListener('click',()=>openCaseModal(el.dataset.case)));
}
function collectibleArtwork(type, symbol='OS'){
 if(type==='track')return `<div class="media-package track-package"><div class="media-sleeve"><div class="sleeve-label">OUTCAST / SINGLE</div><div class="vinyl-disc"><i></i></div><b>45 RPM</b></div><span class="package-caption">LIMITED PRESSING · 01</span></div>`;
 if(type==='album')return `<div class="media-package album-package"><div class="album-jacket"><div class="album-topline">OUTCAST RECORDS · ARCHIVE EDITION</div><div class="album-art-mark">${escapeHtml(symbol)}</div><div class="album-bottomline">FULL LENGTH / ORIGINAL PRESSING</div></div><div class="album-disc"><i></i></div><span class="package-caption">COLLECTOR'S EDITION · 12"</span></div>`;
 return `<div class="case-visual"><div class="case-emblem">${escapeHtml(symbol)}</div><span>SEALED ARCHIVE</span></div>`;
}
function openCaseModal(id){
 selectedCase=cases.find(c=>c.id===id);if(!selectedCase)return;
 openingToken++;if(openingTimer){clearTimeout(openingTimer);openingTimer=null;}
 document.getElementById('modal-kicker').textContent='0UTCA$T / '+selectedCase.label;
 document.getElementById('modal-title').textContent=selectedCase.name;
 document.getElementById('modal-description').textContent=selectedCase.desc;
 document.getElementById('modal-price').textContent='✦ '+fmt(selectedCase.cost)+' '+i18n[prefs.lang||'ru'].credits;
 document.getElementById('opening-stage').innerHTML=collectibleArtwork(selectedCase.type,selectedCase.symbol);
 document.getElementById('drop-result').classList.add('hidden');
 const btn=document.getElementById('open-case-btn');btn.classList.remove('hidden');btn.disabled=false;btn.textContent=i18n[prefs.lang||'ru'].openCase;btn.onclick=openSelectedCase;
 document.getElementById('case-modal').classList.add('show');document.getElementById('case-modal').setAttribute('aria-hidden','false');
}
function rollRarity(){let r=Math.random()*100;for(const x of rarityTable){r-=x.weight;if(r<0)return x}return rarityTable[0]}
function openSelectedCase(){
 if(!selectedCase)return;
 const caseToOpen=selectedCase;
 if(state.balance<caseToOpen.cost){toast(i18n[prefs.lang||'ru'].notEnough);return}
 const token=++openingToken;
 state.balance-=caseToOpen.cost;state.opened++;save();
 const btn=document.getElementById('open-case-btn');btn.disabled=true;btn.textContent=i18n[prefs.lang||'ru'].opening;
 const stage=document.getElementById('opening-stage');stage.classList.remove('is-revealing');stage.innerHTML=caseToOpen.type==='artist'?`<div class="case-visual opening-pack"><div class="case-emblem">${escapeHtml(caseToOpen.symbol)}</div><span>SCANNING ARCHIVE</span></div>`:`<div class="media-opening">${collectibleArtwork(caseToOpen.type,caseToOpen.symbol)}<span class="scan-label">${i18n[prefs.lang||'ru'].decoding}</span></div>`;
 stage.classList.add('is-opening');
 openingTimer=setTimeout(()=>{
  if(token!==openingToken||!document.getElementById('case-modal').classList.contains('show'))return;
  const item=caseToOpen.items[Math.floor(Math.random()*caseToOpen.items.length)];
  const rarity=rollRarity(), entry={id:Date.now()+Math.random(),name:item,type:caseToOpen.type,caseName:caseToOpen.name,rarity:rarity.name,score:rarity.score,date:new Date().toISOString()};
  state.collection.unshift(entry);save();renderVault();
  stage.classList.remove('is-opening');stage.classList.add('is-revealing');
  stage.innerHTML=caseToOpen.type==='artist'?`<div class="case-visual reveal-pack"><div class="case-emblem">${raritySymbols[rarity.name]}</div><span>${rarity.name} DROP</span></div>`:collectibleArtwork(caseToOpen.type,caseToOpen.symbol);
  const result=document.getElementById('drop-result');
  const rarityClass=rarity.name.toLowerCase();
  const itemArtwork=caseToOpen.type==='artist'?`<div class="drop-artist-avatar">${artistAvatarSvg(item)}</div>`:collectibleArtwork(caseToOpen.type,caseToOpen.symbol);
  result.className=`drop-result rarity-${rarityClass}`;
  result.innerHTML=`<div class="drop-rarity">${raritySymbols[rarity.name]} ${rarity.name} · ${caseToOpen.type.toUpperCase()} DROP</div><div class="drop-item-art">${itemArtwork}</div><h3>${escapeHtml(item)}</h3><p>${i18n[prefs.lang||'ru'].added}</p><div class="drop-confirm"><span>✓</span> ДОБАВЛЕНО В КОЛЛЕКЦИЮ</div><div class="collection-added-pop">+1 <b>В КОЛЛЕКЦИЮ</b></div>`;
  result.classList.remove('hidden');btn.textContent=(prefs.lang||'ru')==='en'?'CLOSE':'ЗАКРЫТЬ';btn.disabled=false;btn.onclick=closeModal;toast(i18n[prefs.lang||'ru'].newFind);openingTimer=null;
 },1800);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function closeModal(){openingToken++;if(openingTimer){clearTimeout(openingTimer);openingTimer=null;}const modal=document.getElementById('case-modal');modal.classList.remove('show');modal.setAttribute('aria-hidden','true');const btn=document.getElementById('open-case-btn');btn.onclick=openSelectedCase;btn.disabled=false;}
// Artist character roster: original illustrated interpretations for the full artist catalogue.
const artistRoster=[...new Set(cases.filter(c=>c.type==='artist').flatMap(c=>c.items))];
const artistLooks={
 'Nettspend':{hair:3,hairColor:'#d9c7a6',skin:'#e8c5b5',accent:'#a98aff',fit:'#17171d',style:1,glasses:0,headwear:0,detail:4,signature:'RICHMOND / JERK & INTERNET RAP',faceType:0,beard:false,jewelry:2,earrings:0,
 customHairSvg:'<path d="M43 91Q29 36 68 19Q104 5 137 25Q170 46 157 105L149 145 137 123 140 83Q128 54 113 51Q96 39 81 53Q62 55 57 88L51 145 37 124Z" fill="#d9c7a6" stroke="#f0e2c9" stroke-width="2"/><path d="M48 51Q35 87 49 151M62 31Q48 81 62 163M78 22Q64 83 77 165M94 20Q84 80 94 156M119 28Q137 73 125 157M139 43Q158 89 141 148M151 62Q165 101 150 134" fill="none" stroke="#f5ead8" stroke-width="5" stroke-linecap="round"/><path d="M53 62Q74 35 91 43M105 34Q129 28 145 59M61 91Q51 116 57 139M132 91Q145 113 135 137" fill="none" stroke="#b8a78d" stroke-width="2.5" stroke-linecap="round"/>',
 customBodySvg:'<path d="M25 226Q29 164 69 143L131 143Q171 164 175 226Z" fill="#17171d" stroke="#a98aff" stroke-width="2"/><path d="M67 146Q100 163 133 146L143 226H57Z" fill="#d9d8d2" stroke="#f4eee7" stroke-width="2"/><path d="M67 146L83 174 100 162 117 174 133 146" fill="none" stroke="#77747a" stroke-width="2"/><path d="M70 164Q100 188 130 164" fill="none" stroke="#c7c8d1" stroke-width="4"/><path d="M100 178l-7 9 7 9 7-9Z" fill="#d9dce8" stroke="#fff" stroke-width="1.5"/><path d="M42 180l17 25m99-25-17 25" stroke="#a98aff" stroke-opacity=".5" stroke-width="3"/>',
 customFaceSvg:'<ellipse cx="81" cy="94" rx="4" ry="3.5" fill="#8fb9df"/><ellipse cx="119" cy="94" rx="4" ry="3.5" fill="#8fb9df"/><circle cx="82" cy="93" r="1.2" fill="#fff"/><circle cx="120" cy="93" r="1.2" fill="#fff"/><path d="M88 128Q100 132 112 128" fill="none" stroke="#a45c65" stroke-width="2.5"/><path d="M88 132h24v5H88Z" fill="#d8d8dc" stroke="#777" stroke-width="1"/><path d="M92 132v5m5-5v5m5-5v5m5-5v5" stroke="#777" stroke-width=".8"/>',
 extraSvg:'<path d="M69 145L80 154 92 146M108 146L120 154 131 145" fill="none" stroke="#a98aff" stroke-width="2"/>'},
 'OsamaSon':{hair:3,hairColor:'#d7b16d',skin:'#89563f',accent:'#d8b46f',fit:'#111014',style:0,glasses:0,headwear:0,detail:6,signature:'GOOSE CREEK / RAGE & SYNTH TRAP',faceType:2,beard:true,jewelry:0,earrings:1,
 customHairSvg:'<path d="M43 83Q37 22 100 19Q164 22 157 83L146 69 141 124 129 88 122 137 111 79 101 137 91 80 78 132 69 78 57 124 53 68Z" fill="#211914" stroke="#5b3e28" stroke-width="2"/><g fill="none" stroke-linecap="round"><path d="M58 42Q48 75 61 141M75 31Q65 78 80 151M94 25Q88 77 99 145M113 28Q108 78 120 148M133 39Q145 83 136 139" stroke="#d7b16d" stroke-width="10"/><path d="M58 42Q48 75 61 141M75 31Q65 78 80 151M94 25Q88 77 99 145M113 28Q108 78 120 148M133 39Q145 83 136 139" stroke="#f0d39a" stroke-width="3"/></g><path d="M53 42Q76 9 105 19Q137 16 151 48" fill="none" stroke="#d7b16d" stroke-width="7" stroke-linecap="round"/>',
 customBodySvg:'<path d="M25 226Q29 164 69 143L131 143Q171 164 175 226Z" fill="#09090d" stroke="#d8b46f" stroke-width="2"/><path d="M57 149L82 177 100 164 118 177 143 149 161 226H39Z" fill="#171419" stroke="#3b3030" stroke-width="2"/><path d="M57 149L82 177 70 226M143 149L118 177 130 226" fill="none" stroke="#777078" stroke-width="3"/><path d="M67 163Q100 192 133 163" fill="none" stroke="#d8d8dc" stroke-width="4"/><path d="M72 169Q100 201 128 169" fill="none" stroke="#f0f0f0" stroke-width="2"/>',
 customFaceSvg:'<path d="M67 90Q80 82 94 89M106 89Q120 82 133 90" fill="none" stroke="#241815" stroke-width="4" stroke-linecap="round"/><ellipse cx="82" cy="96" rx="4" ry="3" fill="#171313"/><ellipse cx="118" cy="96" rx="4" ry="3" fill="#171313"/><path d="M91 130Q100 135 109 130" fill="none" stroke="#4e2723" stroke-width="2.5"/>',
 extraSvg:'<path d="M71 121l5 4-5 4-5-4Z M127 117l5 4-5 4-5-4Z" fill="#171016"/><path d="M85 145Q100 155 115 145" fill="none" stroke="#d8b46f" stroke-width="3"/><path d="M79 157l7 6 7-6m12 0 7 6 7-6" fill="none" stroke="#d8b46f" stroke-width="2"/>'},

 'Playboi Carti':{hair:3,hairColor:'#171116',skin:'#8b5946',accent:'#e33b4b',fit:'#100d12',mark:'vamp',glasses:0,headwear:0,style:1,detail:4,signature:'VAMP / RED PUNK',extraSvg:'<path d="M91 111l9 10 9-10" fill="none" stroke="#f0e5e5" stroke-width="2"/><path d="M57 145Q100 163 143 145" fill="none" stroke="#d7c7c7" stroke-width="5"/><circle cx="100" cy="153" r="5" fill="#e33b4b"/>'},
 'Ken Carson':{hair:3,hairColor:'#d94c83',skin:'#a66e58',accent:'#ff4b78',fit:'#211018',mark:'star',glasses:0,headwear:0,style:2,detail:6,signature:'TEEN X / CHAOTIC PUNK',extraSvg:'<path d="M61 113l-8 9m94-9 8 9" stroke="#e8d6d6" stroke-width="3"/><path d="M82 148L100 169 118 148" fill="none" stroke="#ff4b78" stroke-width="4"/><path d="M70 154l-9 11m69-11 9 11" stroke="#d8d8d8" stroke-width="3"/>'},
 'Destroy Lonely':{hair:4,hairColor:'#aaa4a8',skin:'#91604e',accent:'#a78cff',fit:'#111116',mark:'piercing',glasses:0,headwear:1,style:1,detail:5,signature:'NO STYLIST / DARK LUXURY',extraSvg:'<path d="M72 145Q100 178 128 145" fill="none" stroke="#d7d4d9" stroke-width="4"/><path d="M100 151l-8 10 8 10 8-10Z" fill="#c8c3ce"/><circle cx="141" cy="105" r="3" fill="#d9d4df"/><circle cx="137" cy="114" r="2.5" fill="#d9d4df"/>'},
 'Yeat':{hair:4,hairColor:'#1a191e',skin:'#b98265',accent:'#8b72ff',fit:'#17171c',mark:'visor',glasses:2,headwear:0,style:2,detail:0,signature:'LYFË / FUTURISTIC MASKED LOOK',extraSvg:'<path d="M68 145L82 137 100 149 118 137 132 145" fill="none" stroke="#8b72ff" stroke-width="3"/><path d="M91 155h18m-14 7h10" stroke="#d6d1e8" stroke-width="2"/>'},
 'Lil Uzi Vert':{hair:3,hairColor:'#b45cff',skin:'#a96d55',accent:'#ff4c9a',fit:'#21152c',mark:'gem',glasses:0,headwear:0,style:0,detail:1,signature:'PINK DIAMOND / FUTURE PUNK',extraSvg:'<path d="M100 43l7 9-7 9-7-9Z" fill="#ff4c9a" stroke="#ffd4ed" stroke-width="2"/><circle cx="75" cy="111" r="4" fill="#e8d6ff"/><circle cx="126" cy="111" r="4" fill="#e8d6ff"/><path d="M77 151Q100 166 123 151" fill="none" stroke="#ff4c9a" stroke-width="3"/>'},
 'Yung Lean':{hair:1,hairColor:'#d6c6a9',skin:'#e0b39b',accent:'#8ba9ff',fit:'#22242c',mark:'hood',glasses:0,headwear:2,style:1,detail:3,signature:'SAD BOYS / CLOUD RAP',extraSvg:'<path d="M63 150Q100 177 137 150" fill="none" stroke="#8ba9ff" stroke-width="3"/><path d="M83 154l17 11 17-11" fill="none" stroke="#d6d9e8" stroke-width="2"/><circle cx="100" cy="166" r="3" fill="#8ba9ff"/>'},
 'Bladee':{hair:4,hairColor:'#d9dce2',skin:'#d4a38d',accent:'#b5baff',fit:'#d4d7df',mark:'halo',glasses:0,headwear:0,style:0,detail:5,signature:'DRAIN GANG / ETHEREAL SILVER',extraSvg:'<path d="M54 61Q100 12 146 61" fill="none" stroke="#dce4f2" stroke-width="3"/><path d="M73 146Q100 161 127 146" fill="none" stroke="#aebbd2" stroke-width="4"/><path d="M100 145l-8 12 8 12 8-12Z" fill="#f4f6ff" stroke="#aebbd2" stroke-width="1.5"/>'}
};
function artistHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

// Индивидуальные редакционные профили всех артистов: визуальная концепция и описание.
const artistDescriptions = {
  "Nettspend": "Родом из Ричмонда, Вирджиния. Начал экспериментировать с рэпом ещё в начальной школе, а в 2022 году стал выкладывать музыку на SoundCloud. В 2023-м внимание к нему привлёк вирусный фрагмент Drankdrankdrank; позже его звучание связали с новой волной jerk и экспериментального rage. Визуальный код OUTCAST: растрёпанные светлые волосы, белая футболка, тёмный жилет и холодный лиловый свет.",
  "OsamaSon": "Amari Middleton вырос в Goose Creek, Южная Каролина. Музыкой занимался с детства: сначала пробовал себя как продюсер, а затем начал выкладывать рэп на SoundCloud в 2021 году. В 2023-м проекты Osama Season и Flex Musix помогли ему выйти на более широкую андеграунд-сцену. Его звук строится на энергичных синтезаторах, тяжёлых басах и резкой подаче. Визуальный код OUTCAST: светлые дреды, тёплое золото, тёмный streetwear и графичные детали.",
  "Che": "Атлантский артист с длинными тёмными locs и меняющейся эстетикой: от яркого, почти мультяшного визуала Sayso Says до готического punk/rage-образа REST IN BASS. В этой версии — чёрный образ, светлый меховой воротник, длинные пряди и тонкий ромбовидный макияж вокруг глаз.",
  "prettifun": "Рэпер и продюсер из Charlotte, связанный с коллективом 4ersona. Его узнаваемый визуальный код — светлые объёмные дреды, septum-пирсинг и чёрная одежда; здесь образ дополнен ремнями и металлическими деталями. Яркая, игровая энергия его музыки сочетается с лаконичным streetwear.",
  "xaviersobased": "Артист интернет-андеграунда, чья эстетика строится на рыхлом lo-fi-звучании, нестандартном груве и намеренно непринуждённой подаче. Визуальный код OUTCAST: густая округлая масса тёмных кудрей, мягкие молодые черты лица, свободный зелёный streetwear и спокойная, немного хаотичная энергия DIY-сцены.",
  "fakemink": "Британский артист новой интернет-волны, соединяющий альтернативный рэп, мелодичные фрагменты и эклектичную подачу. Визуальный код OUTCAST: очень короткая, почти под ноль подстриженная тёмная причёска, чистые виски, чёткий силуэт лица, тёмная одежда и лаконичные аксессуары.",
  "phreshboyswag": "Артист британской альтернативной интернет-сцены с эмоциональной, нарочито сырой подачей и резкими переходами между мелодичностью и хаосом. Визуальный код OUTCAST: объёмные растрёпанные тёмные волосы с длинной неровной чёлкой, подчёркнутые глаза, светлая кожаная куртка и тонкие украшения.",
  "Lucy Bedroque": "Артист с ярко выраженной альтернативной эстетикой и эклектичным подходом к интернет-рэп-сцене. Визуальный код OUTCAST: короткие осветлённые волосы, крупные тёмные очки, septum и небольшое украшение у губ, чёрный military-жакет с белой окантовкой, металлическими пуговицами и серебряными цепями.",
  "Yhapojj": "Тяжёлый бас, резкая ритмика и дерзкий образ современной underground-сцены.",
  "Slayr": "Мрачная rage-энергия, контрастные силуэты и индустриальный оттенок.",
  "Nine Vicious": "Тёмный мелодичный трэп с эмоциональной подачей и ночной визуальной атмосферой.",
  "1oneam": "Минималистичный цифровой андеграунд с резким ритмом и холодной палитрой.",
  "Lazer Dim 700": "Необузданная подача, тяжёлые 808 и грубая, намеренно необработанная эстетика.",
  "Glokk40Spaz": "Жёсткий уличный звук, напряжённая энергия и тёмный контрастный образ.",
  "Kuru": "Мелодичный трэп с воздушной атмосферой и сдержанной современной стилистикой.",
  "Lil Shine": "Лёгкая интернет-рэп эстетика, яркая палитра и юношеская DIY-энергия.",
  "skaiwater": "Гибрид рэпа, попа и электронной музыки с текучей гендерно-нейтральной стилистикой.",
  "Hardrock": "Тяжёлый rage-звук, индустриальные фактуры и массивный сценический силуэт.",
  "untiljapan": "Атмосферный альтернативный рэп с меланхоличным настроением и воздушными текстурами.",
  "tana": "Непринуждённая интернет-эстетика, мелодичный флоу и расслабленный уличный стиль.",
  "Playboi Carti": "VAMP-эстетика: готический панк, красно-чёрная палитра, драматичный силуэт и авангардная сценическая подача.",
  "Lil Uzi Vert": "Футуристичный панк, яркие цвета, экспериментальные аксессуары и энергия космического рок-шоу.",
  "Yeat": "Футуристичный rage-образ, техно-аксессуары, тёмный металл и цифровая агрессия.",
  "A$AP Rocky": "Высокая мода, винтажный streetwear и выверенный баланс люкса с уличной культурой.",
  "21 Savage": "Сдержанный монохром, лаконичный streetwear и холодная минималистичная подача.",
  "Future": "Тёмный luxury-trap: меховые фактуры, дорогие украшения и ночная атмосфера.",
  "Young Thug": "Эклектичная высокая мода, смелые силуэты и яркая экспериментальная индивидуальность.",
  "Travis Scott": "Пыльная пустынная палитра, утилитарный streetwear и индустриальная сценическая атмосфера.",
  "Don Toliver": "Глянцевый мелодичный футуризм, цветные линзы и мягкая космическая палитра.",
  "Lil Yachty": "Игривый экспериментальный стиль, яркий цвет и переход от рэпа к альтернативному року.",
  "Gunna": "Чистый luxury streetwear, плавные линии и спокойная уверенность.",
  "Chief Keef": "Чикагский drill-код: прямой уличный силуэт, спортивная одежда и грубая фактура.",
  "Drake": "Современная сдержанная роскошь, аккуратный силуэт и минималистичная палитра.",
  "Metro Boomin": "Продюсерская эстетика: тёмный костюмный streetwear, студийная точность и кинематографичный настрой.",
  "Tyler, The Creator": "Цветной преппи, винтажные формы, неожиданные сочетания и авторская игривость.",
  "Kanye West": "Архитектурный минимализм, монохром, массивные формы и экспериментальная мода.",
  "Trippie Redd": "Эмо-панк, насыщенные оттенки, тату-эстетика и театральная экспрессия.",
  "Juice WRLD": "Меланхоличный скейт-стиль, свободные силуэты и эмоциональная альтернативная эстетика.",
  "XXXTentacion": "Контрастный эмо-панк, резкие графические детали и raw-уличная энергия.",
  "Ski Mask The Slump God": "Карикатурная экспрессия, спортивный streetwear и динамичная яркая подача.",
  "Ken Carson": "TEEN X: розово-чёрный панк, острые детали, хаотичная энергия и клубный андеграунд.",
  "Destroy Lonely": "Тёмный luxury: вытянутые силуэты, чёрный total look и холодные металлические акценты.",
  "Homixide Gang": "Парный агрессивный streetwear-образ, маскировочные мотивы и жёсткая Opium-энергия.",
  "HXG": "Коллективная эстетика Homixide: тёмная экипировка, контрастные детали и уличная строгость.",
  "SoFaygo": "Мелодичный rage-панк, яркие акценты и футуристичный молодой силуэт.",
  "Yung Lean": "Sad Boys: скандинавская меланхолия, пастельный холод и свободный cloud-rap силуэт.",
  "Ecco2k": "Ангельская техно-эстетика, серебро, прозрачные фактуры и почти неземной минимализм.",
  "Bladee": "Drain Gang: эфирный серебристый образ, холодный свет и сюрреалистичная романтика.",
  "Thaiboy Digital": "Глянцевая Yung-палитра, спортивный luxury и яркая клубная энергия.",
  "Black Kray": "Облачный трэп, готический streetwear и туманная, размытая эстетика.",
  "Sickboyrari": "Тёмная cloud-rap сцена, DIY-гранж и меланхоличная цифровая фактура.",
  "Bones": "Минималистичный underground: чёрный гранж, скейт-культура и холодная сдержанность.",
  "Xavier Wulf": "Мрачный южный рэп, аниме-отсылки и жёсткий уличный streetwear.",
  "Wicca Phase Springs Eternal": "Эмо-готика, романтичная темнота и приглушённая пост-панк палитра.",
  "Clams Casino": "Абстрактный атмосферный образ: дымчатые оттенки, мягкий свет и кинематографичный минимализм.",
  "Corbin": "Хрупкая меланхолия, гранжевые фактуры и приглушённая палитра альтернативной сцены.",
  "Lil B": "Свободная DIY-эстетика, яркий микс уличной моды и непредсказуемая индивидуальность.",
  "Lucki": "Расслабленный минимализм, приглушённый streetwear и тягучая ночная атмосфера.",
  "Devon Hendryx": "Сюрреалистичная арт-поп эстетика, экспериментальные формы и винтажная странность.",
  "SMOKEDOPE2016": "Ночная интернет-эстетика, холодный клубный свет и меланхоличный цифровой образ.",
  "Snow Strippers": "Холодный клубный гламур, чёрный винил, вспышки и эстетика ночного рейва.",
  "The Hellp": "Грязный indie sleaze, винтажный рок-н-ролл и небрежная клубная мода.",
  "Crystal Castles": "Пиксельный шум, холодный неон и мрачная электроника с резкой визуальной подачей.",
  "SALEM": "Witch house: туман, чёрная одежда, замедленная энергия и призрачная атмосфера.",
  "White Ring": "Тёмная романтика witch house, бархатные фактуры и бледный мистический свет.",
  "CRIM3S": "Индустриальный witch house, жёсткий контраст, шумовые текстуры и панковская графика.",
  "Sidewalks and Skeletons": "Призрачный ambient-образ, дымчатые силуэты и холодная ночная палитра.",
  "Machine Girl": "Цифровой хардкор, кислотная графика, шум и гиперактивная рейв-энергия.",
  "Pastel Ghost": "Неоновая dream-pop эстетика, пастельный призрак и мягкий синтезаторный свет.",
  "Boy Harsher": "Минималистичный darkwave, строгий чёрный силуэт и кинематографичная холодность.",
  "TR/ST": "Готический синт-поп, драматичный силуэт и блестящие тёмные фактуры.",
  "Alice Glass": "Авангардный электро-панк, резкая сценическая мода и контрастный макияж.",
  "Burial": "Анонимная ночная эстетика, капюшон, городской туман и приглушённые оттенки.",
  "Evian Christ": "Экспериментальная электронная сцена, холодная техно-геометрия и индустриальный минимализм.",
  "HEALTH": "Индустриальный рок, чёрный техно-стритвир и металлическая сценическая фактура.",
  "Sematary": "Загородный horrorcore, охотничьи мотивы, грязный гранж и тревожная DIY-эстетика.",
  "Ghost Mountain": "Призрачная лесная эстетика, приглушённый камуфляж и мрачный фольклорный образ.",
  "Buckshot": "Грязный horrorcore, винтажный камуфляж и грубая DIY-подача.",
  "Hackle": "Тёмный трэп-образ с ковбойскими и хоррор-отсылками, грубые фактуры и резкие детали.",
  "Turnabout": "Мрачная лесная эстетика, винтажный streetwear и холодная horrorcore-палитра.",
  "DJ Smokey": "Мемфисская tape-эстетика, винтажная спортивная одежда и дымчатый ретро-образ.",
  "Lil Peep": "Эмо-скейт эстетика, пастельные тату-акценты и меланхоличный гранж."
};
const profilePalettes = [
 '#e34b62','#ff4b8b','#9c7cff','#56c7e8','#d6a64b','#72c7a6','#a5a5ff','#e17d52','#c0a0d8','#82a8d6','#b7cf59','#d76caa'
];
const profileFits = ['#17131a','#24202a','#151b22','#29201d','#1b2020','#28202b','#171923','#282626','#20242c','#251a23'];
const profileHair = ['#171419','#28202a','#34242a','#111216','#4b3027','#d6d1c9','#6c4637','#a8a0a0','#d3b28e','#222d39','#7d658e'];
const artistProfileOrder = ["Nettspend", "OsamaSon", "Che", "prettifun", "xaviersobased", "fakemink", "phreshboyswag", "Lucy Bedroque", "Yhapojj", "Slayr", "Nine Vicious", "1oneam", "Lazer Dim 700", "Glokk40Spaz", "Kuru", "Lil Shine", "skaiwater", "Hardrock", "untiljapan", "tana", "Playboi Carti", "Lil Uzi Vert", "Yeat", "A$AP Rocky", "21 Savage", "Future", "Young Thug", "Travis Scott", "Don Toliver", "Lil Yachty", "Gunna", "Chief Keef", "Drake", "Metro Boomin", "Tyler, The Creator", "Kanye West", "Trippie Redd", "Juice WRLD", "XXXTentacion", "Ski Mask The Slump God", "Ken Carson", "Destroy Lonely", "Homixide Gang", "HXG", "SoFaygo", "Yung Lean", "Ecco2k", "Bladee", "Thaiboy Digital", "Black Kray", "Sickboyrari", "Bones", "Xavier Wulf", "Wicca Phase Springs Eternal", "Clams Casino", "Corbin", "Lil B", "Lucki", "Devon Hendryx", "SMOKEDOPE2016", "Snow Strippers", "The Hellp", "Crystal Castles", "SALEM", "White Ring", "CRIM3S", "Sidewalks and Skeletons", "Machine Girl", "Pastel Ghost", "Boy Harsher", "TR/ST", "Alice Glass", "Burial", "Evian Christ", "HEALTH", "Sematary", "Ghost Mountain", "Buckshot", "Hackle", "Turnabout", "DJ Smokey", "Lil Peep"];
artistProfileOrder.forEach((name, i) => {
  if (!artistLooks[name]) {
    const h = artistHash(name);
    artistLooks[name] = {
      accent: profilePalettes[(i * 5 + (h % 7)) % profilePalettes.length],
      fit: profileFits[(i * 3 + (h % 5)) % profileFits.length],
      hairColor: profileHair[(i * 7 + (h % 9)) % profileHair.length],
      skin: ['#d8aa91','#a96f56','#8e5c48','#e0b59b','#6f493c'][(i * 2 + h % 3) % 5],
      hair: (i * 3 + h % 5) % 8, style: (i * 5 + h % 7) % 9,
      glasses: (i + h % 4) % 4, headwear: (i * 2 + h % 5) % 5, detail: (i * 3 + h % 7) % 7,
      signature: (name.toUpperCase() + ' / ' + ['DIGITAL UNDERGROUND','NIGHT SHIFT','ALT CULTURE','RAW SIGNAL','AFTERHOURS','NEW WAVE'][i % 6])
    };
  }
 });
// Curated visual DNA: distinct silhouettes, hair, accessories and stagewear by scene.
// These are original illustrated interpretations, not literal photographs.
const artistVisualDNA=[
 {names:['Nettspend','OsamaSon','Che','prettifun','xaviersobased','fakemink','phreshboyswag','Lucy Bedroque','Yhapojj','Slayr','Nine Vicious','1oneam','Lazer Dim 700','Glokk40Spaz','Kuru','Lil Shine','skaiwater','Hardrock','untiljapan','tana'],accent:'#b879ff',fit:'#17131f',hairColor:'#211923',hair:1,headwear:1,glasses:0,style:1,detail:4,faceType:1},
 {names:['Ken Carson','Destroy Lonely','Homixide Gang','HXG','SoFaygo'],accent:'#ed477c',fit:'#171018',hairColor:'#21131d',hair:3,headwear:4,glasses:2,style:0,detail:6,faceType:3},
 {names:['Playboi Carti','Lil Uzi Vert','Yeat','Trippie Redd','XXXTentacion','Ski Mask The Slump God'],accent:'#d83b55',fit:'#100d13',hairColor:'#21151b',hair:3,headwear:0,glasses:2,style:0,detail:1,faceType:2},
 {names:['A$AP Rocky','Travis Scott','Gunna','Drake','Tyler, The Creator','Kanye West','Don Toliver','Lil Yachty'],accent:'#c9a76b',fit:'#28231f',hairColor:'#241b19',hair:5,headwear:1,glasses:1,style:2,detail:0,faceType:0},
 {names:['21 Savage','Future','Young Thug','Chief Keef','Metro Boomin'],accent:'#a98b69',fit:'#171717',hairColor:'#171416',hair:0,headwear:2,glasses:1,style:1,detail:3,faceType:4,beard:true},
 {names:['Yung Lean','Ecco2k','Bladee','Thaiboy Digital','Black Kray','Sickboyrari','Bones','Xavier Wulf','Wicca Phase Springs Eternal','Juice WRLD','Clams Casino','Corbin','Lil B','Lucki','Devon Hendryx','SMOKEDOPE2016','Lil Peep'],accent:'#91a9dc',fit:'#171b25',hairColor:'#c4c6ce',hair:5,headwear:2,glasses:0,style:1,detail:5,faceType:4},
 {names:['Snow Strippers','The Hellp','Crystal Castles','SALEM','White Ring','CRIM3S','Sidewalks and Skeletons','Machine Girl','Pastel Ghost','Boy Harsher','TR/ST','Alice Glass','Burial','Evian Christ','HEALTH'],accent:'#8f75cb',fit:'#15121b',hairColor:'#17131d',hair:3,headwear:4,glasses:3,style:0,detail:6,faceType:2},
 {names:['Sematary','Ghost Mountain','Buckshot','Hackle','Turnabout','DJ Smokey'],accent:'#b45b3c',fit:'#25251c',hairColor:'#211d18',hair:1,headwear:1,glasses:0,style:1,detail:4,faceType:3}
];
const handDesignedArtistLooks=new Set(['Playboi Carti','Ken Carson','Destroy Lonely','Yeat','Lil Uzi Vert','Yung Lean','Bladee']);
artistVisualDNA.forEach(group=>group.names.forEach(name=>{if(handDesignedArtistLooks.has(name))return;Object.assign(artistLooks[name],group);artistLooks[name].signature=name.toUpperCase()+' / '+(group.accent==='#b45b3c'?'RURAL HORRORCORE':group.accent==='#8f75cb'?'AFTERHOURS / DARK ELECTRONIC':group.accent==='#91a9dc'?'CLOUD / DRAIN AESTHETIC':group.accent==='#c9a76b'?'FASHION / STREET LUXURY':group.accent==='#a98b69'?'TRAP / STREET ICON':group.accent==='#ed477c'?'OPIUM / DARK PUNK':'NEW WAVE / RAW SIGNAL');}));
// Individual visual identities based on editorial/live portrait references.
Object.assign(artistLooks['Che'],{
 accent:'#b7a0a0',skin:'#e0b39b',fit:'#09090d',hair:3,hairColor:'#171318',style:1,glasses:0,headwear:0,detail:4,faceType:0,beard:false,jewelry:2,earrings:1,signature:'ATLANTA / GOTH-RAGE · REST IN BASS',
 customHairSvg:'<g fill="none" stroke-linecap="round"><path d="M59 37Q39 75 54 151M75 26Q57 73 72 169M91 22Q78 69 91 174M109 22Q122 73 108 171M127 29Q151 78 129 163M143 43Q165 86 143 151" stroke="#100e13" stroke-width="12"/><path d="M59 37Q39 75 54 151M75 26Q57 73 72 169M91 22Q78 69 91 174M109 22Q122 73 108 171M127 29Q151 78 129 163M143 43Q165 86 143 151" stroke="#3b3038" stroke-width="2.5"/><path d="M47 58Q49 22 100 18Q151 22 153 58" stroke="#171318" stroke-width="13"/></g>',
 customFaceSvg:'<path d="M70 87l10-7 10 7-10 7Z M110 87l10-7 10 7-10 7Z" fill="#d9d4e5" stroke="#f7f2ff" stroke-width="1.5"/><path d="M95 121Q100 124 105 121" fill="none" stroke="#754d50" stroke-width="2"/><path d="M96 128Q100 133 104 128" fill="none" stroke="#d7c6c7" stroke-width="2"/>',
 customBodySvg:'<path d="M22 226Q28 163 68 143L132 143Q172 163 178 226Z" fill="#09090d" stroke="#373039" stroke-width="2"/><path d="M48 151Q61 137 78 145L100 176 122 145Q140 137 153 151L166 226H34Z" fill="#17151a" stroke="#5a515a" stroke-width="2"/><path d="M47 151Q58 135 77 145L91 166 75 226H34Z M153 151Q142 135 123 145L109 166 125 226H166Z" fill="#e6dfd8" stroke="#fff8ef" stroke-width="3"/><path d="M47 151q15-18 30-4m46 0q15-14 30 4" fill="none" stroke="#fffaf4" stroke-width="5" stroke-linecap="round"/><path d="M100 174v52" stroke="#3d343d" stroke-width="2"/><path d="M78 164Q100 188 122 164" fill="none" stroke="#c5b7c1" stroke-width="2"/>',
 extraSvg:'<path d="M91 112Q100 121 109 112" fill="none" stroke="#d7c6c7" stroke-width="2.2"/><path d="M96 113q4 7 8 0" fill="none" stroke="#c9c4d2" stroke-width="2.5"/><path d="M66 79l7-6 7 6-7 6Z M120 79l7-6 7 6-7 6Z" fill="#ddd5e7" stroke="#fff" stroke-width="1.2"/><path d="M100 183l-5 7 5 7 5-7Z" fill="#c7b9cc" stroke="#f5edf7" stroke-width="1"/>'
});
Object.assign(artistLooks['prettifun'],{
 accent:'#d6b77c',skin:'#bd896d',fit:'#101014',hair:3,hairColor:'#d8bd83',style:1,glasses:0,headwear:0,detail:5,faceType:0,beard:false,jewelry:1,earrings:0,signature:'CHARLOTTE / 4ERSONA · PLAYFUL POST-RAGE',
 customHairSvg:'<g fill="none" stroke-linecap="round"><path d="M53 38Q39 71 55 130M68 26Q55 67 68 148M84 21Q73 69 83 145M101 20Q100 67 101 151M118 23Q130 69 119 146M135 31Q155 75 137 139M149 48Q164 81 149 126" stroke="#b9955d" stroke-width="13"/><path d="M53 38Q39 71 55 130M68 26Q55 67 68 148M84 21Q73 69 83 145M101 20Q100 67 101 151M118 23Q130 69 119 146M135 31Q155 75 137 139M149 48Q164 81 149 126" stroke="#f0d7a1" stroke-width="4"/><path d="M46 57Q45 20 100 18Q155 20 154 57" stroke="#d8bd83" stroke-width="12"/></g>',
 customFaceSvg:'<path d="M92 124q8 8 16 0" fill="none" stroke="#d9c5b9" stroke-width="2"/><path d="M96 123q4 7 8 0" fill="none" stroke="#e4c9ad" stroke-width="2.5"/>',
 customBodySvg:'<path d="M22 226Q28 163 68 143L132 143Q172 163 178 226Z" fill="#101014" stroke="#29252b" stroke-width="2"/><path d="M46 153Q62 139 81 147L100 178 119 147Q138 139 154 153L169 226H31Z" fill="#09090c" stroke="#55505a" stroke-width="2"/><path d="M68 145L82 226M132 145L118 226" stroke="#d4c6b0" stroke-width="5"/><path d="M68 145L132 145M82 176L118 176" stroke="#b6a58e" stroke-width="3"/><path d="M75 155l-4 9m54-9 4 9" stroke="#d8bd83" stroke-width="3"/>',
 extraSvg:'<path d="M92 121q8 11 16 0" fill="none" stroke="#e0c3a9" stroke-width="2.5"/><circle cx="100" cy="126" r="2.5" fill="#d9c6a6"/><path d="M143 151q-8 9-16 0" fill="none" stroke="#d6b77c" stroke-width="2"/><path d="M86 147q14 11 28 0" fill="none" stroke="#d6b77c" stroke-width="2"/><circle cx="54" cy="119" r="3" fill="#d9d0c0"/>'
});

// OUTCAST artist-specific visual rebuilds (SVG character art compatible with the
// existing renderer; the current project does not contain a mesh/GLTF pipeline).
Object.assign(artistLooks['fakemink'],{
 accent:'#c49a65',skin:'#d7a98f',fit:'#17171b',hair:1,hairColor:'#211b1b',
 style:0,glasses:0,headwear:0,detail:4,faceType:1,beard:false,jewelry:2,earrings:0,
 signature:'FAKEMINK / CLOSE-CROPPED HAIR · DRAPED JACKET · CROSSBODY BAG',
 // Short, close-cropped haircut: shallow crown only, clean temples and no hanging strands.
 customHairSvg:`<g>
 <path d="M51 58Q48 25 100 22Q152 25 149 58Q137 47 125 48Q112 39 100 43Q87 39 75 48Q63 47 51 58Z" fill="#211b1b"/>
 <path d="M53 56Q56 36 76 31Q100 23 124 31Q144 37 147 56" fill="none" stroke="#392d2b" stroke-width="3" stroke-linecap="round"/>
 </g>`,
 customBodySvg:`<path d="M17 226Q22 166 65 143L135 143Q178 166 183 226Z" fill="#17171b" stroke="#303036" stroke-width="2"/>
 <path d="M48 148Q29 130 23 84L40 72Q55 111 74 140L100 163L126 140Q145 111 160 72L177 84Q171 130 152 148L136 176H64Z" fill="#34343a" stroke="#55545a" stroke-width="2"/>
 <path d="M100 155L143 226" stroke="#6b5742" stroke-width="7"/><path d="M100 155L143 226" stroke="#b08b5b" stroke-width="2"/>
 <path d="M112 181Q137 170 154 193L148 215Q126 222 111 204Z" fill="#9a805d" stroke="#c2a77e" stroke-width="2"/>`
});
Object.assign(artistLooks['phreshboyswag'],{
 accent:'#c9b9a8',skin:'#e0bda9',fit:'#d7c8b7',hair:3,hairColor:'#30252a',
 style:1,glasses:0,headwear:0,detail:3,faceType:4,beard:false,jewelry:2,earrings:1,
 signature:'PHRESHBOYSWAG / SHAG CUT · SMUDGED LINER · PALE LEATHER',
 customHairSvg:`<g fill="#30252a" stroke="#211b20" stroke-width="1.5">
 <path d="M48 85Q35 27 91 17Q145 11 157 68L151 91L143 72L139 112L126 79L119 120L107 77L96 124L85 78L72 119L63 78L52 108Z"/>
 <path d="M53 54Q72 22 96 27Q120 18 148 47L140 69Q124 56 113 68L101 87L92 65L77 83L70 63L55 79Z" fill="#49373d"/>
 <path d="M59 40L49 93L68 77L66 119L83 79L89 119L101 72L111 112L124 69L138 104L145 59" fill="none" stroke="#171519" stroke-width="5"/>
 </g>`,
 customBodySvg:`<path d="M20 226Q25 166 66 143L134 143Q175 166 180 226Z" fill="#b9a895" stroke="#e7d9c8" stroke-width="2"/>
 <path d="M43 151Q61 137 79 145L100 181L121 145Q139 137 157 151L170 226H30Z" fill="#d9cbbb" stroke="#f3e8dc" stroke-width="3"/>
 <path d="M43 151L78 145L100 181L77 226H30ZM157 151L122 145L100 181L123 226H170Z" fill="#c4b29f" stroke="#8e7c70" stroke-width="2"/>
 <path d="M79 145L100 181L121 145M100 181v45" fill="none" stroke="#f4eadd" stroke-width="4"/>
 <path d="M49 159l25 16m77-16-25 16" stroke="#eee2d5" stroke-width="2"/>`,
 extraSvg:`<path d="M68 92Q81 82 95 91M105 91Q119 82 132 92" fill="none" stroke="#21191f" stroke-width="4"/>
 <path d="M69 96Q81 91 94 96M106 96Q119 91 131 96" fill="none" stroke="#171319" stroke-width="2.5"/>
 <path d="M95 121Q100 124 105 121" fill="none" stroke="#9e6665" stroke-width="2"/>
 <path d="M74 164Q100 194 126 164M80 169Q100 211 120 169" fill="none" stroke="#c5c2c0" stroke-width="2"/>
 <circle cx="100" cy="190" r="3" fill="#d8d5d2"/>`
});
Object.assign(artistLooks['Lucy Bedroque'],{
 accent:'#b7b7c1',skin:'#986f61',fit:'#111219',hair:0,hairColor:'#d8d1c5',
 style:1,glasses:2,headwear:0,detail:2,faceType:2,beard:false,jewelry:2,earrings:1,
 signature:'LUCY BEDROQUE / BLEACHED CROP · DARK SHADES · MILITARY SILVER',
 customHairSvg:`<g fill="#d8d1c5" stroke="#aaa39a" stroke-width="1.5">
 <path d="M53 78Q48 26 100 22Q153 26 147 80L137 66L128 77L117 59L106 73L94 56L82 73L69 60L61 83Z"/>
 <path d="M57 48Q74 20 101 24Q129 20 144 49L133 58L119 48L105 61L91 48L77 61L65 52Z" fill="#eee7d9"/>
 </g>`,
 customBodySvg:`<path d="M18 226Q24 164 66 143L134 143Q176 164 182 226Z" fill="#101117" stroke="#454650" stroke-width="2"/>
 <path d="M44 151Q62 137 80 145L100 178L120 145Q138 137 156 151L170 226H30Z" fill="#171922" stroke="#d7d6d2" stroke-width="4"/>
 <path d="M80 145L100 178L120 145M100 178v48" fill="none" stroke="#e4e0d9" stroke-width="4"/>
 <path d="M48 155L76 149L89 171L71 226H30ZM152 155L124 149L111 171L129 226H170Z" fill="#0c0e14" stroke="#777783" stroke-width="1.5"/>
 <path d="M48 161H76M124 161H152M43 183H69M131 183H157" stroke="#c5c3c4" stroke-width="2"/>
 <g fill="#b9b8bd" stroke="#f0edf0" stroke-width="1"><circle cx="65" cy="170" r="3"/><circle cx="135" cy="170" r="3"/><circle cx="59" cy="190" r="3"/><circle cx="141" cy="190" r="3"/></g>`,
 extraSvg:`<path d="M95 113q5 8 10 0" fill="none" stroke="#d6d2cf" stroke-width="2.5"/>
 <path d="M96 115q4 9 8 0" fill="none" stroke="#c5c1c0" stroke-width="2"/>
 <circle cx="100" cy="120" r="2.5" fill="#d8d4d0"/>
 <path d="M91 125q9 7 18 0" fill="none" stroke="#b8b4b4" stroke-width="2"/>
 <path d="M70 164Q100 198 130 164M76 164Q100 211 124 164M82 164Q100 190 118 164" fill="none" stroke="#c6c5cc" stroke-width="2.5"/>
 <path d="M100 189l-5 7 5 7 5-7Z" fill="#d8d7dc" stroke="#fff" stroke-width="1"/>`
});

// Специальная карточная иллюстрация xaviersobased: густые тёмные кудри,
// более мягкое лицо и зелёный верх — не общий случайный шаблон.
Object.assign(artistLooks['xaviersobased'],{
 accent:'#78b66c',skin:'#bd8b72',fit:'#43834f',hairColor:'#171416',hair:5,style:1,glasses:0,headwear:0,detail:2,faceType:4,beard:false,jewelry:2,earrings:0,
 signature:'XAVIERSOBASED / LO-FI INTERNET RAP',
 customHairSvg:`<g fill="#171416" stroke="#09090b" stroke-width="1.5">
 <path d="M43 91Q28 29 82 17Q119 7 148 34Q174 59 157 105L149 128 140 95 132 115 121 88 110 112 99 82 88 112 76 86 65 116 55 91 47 119Z"/>
 <g fill="#282126" stroke="none">
 <circle cx="52" cy="47" r="13"/><circle cx="68" cy="30" r="14"/><circle cx="87" cy="23" r="13"/><circle cx="108" cy="22" r="14"/><circle cx="130" cy="32" r="14"/><circle cx="148" cy="50" r="13"/>
 <circle cx="45" cy="70" r="12"/><circle cx="155" cy="75" r="13"/><circle cx="57" cy="94" r="11"/><circle cx="143" cy="99" r="12"/>
 </g></g>`,
 customBodySvg:`<path d="M20 226Q25 165 66 143L134 143Q175 165 180 226Z" fill="#43834f" stroke="#274d31" stroke-width="2"/>
 <path d="M65 145L86 166 100 153 114 166 135 145" fill="none" stroke="#d7d9d2" stroke-width="3"/>
 <path d="M43 180Q100 194 157 180M38 198Q100 211 162 198" fill="none" stroke="#6ea978" stroke-width="2"/>
 <path d="M90 164l10 12 10-12" fill="none" stroke="#d7d9d2" stroke-width="2"/>`,
 customFaceSvg:`<path d="M69 94Q81 88 94 94M106 94Q119 88 131 94" fill="none" stroke="#30201f" stroke-width="3" stroke-linecap="round"/>
 <ellipse cx="82" cy="99" rx="3.5" ry="3" fill="#171416"/><ellipse cx="118" cy="99" rx="3.5" ry="3" fill="#171416"/>
 <path d="M91 125Q100 129 109 125" fill="none" stroke="#87564e" stroke-width="2.3"/>`
});

function artistAvatarSvg(name){
 const h=artistHash(name),look=artistLooks[name]||{};
 const palettes=['#a65cff','#54c9ff','#ff4e91','#b5df54','#f4a44b','#8b8bff','#48d6b1','#d66bff','#f2d36b','#ff684f'];
 const accent=look.accent||palettes[h%palettes.length],skin=look.skin||['#d8aa91','#a96f56','#8e5c48','#e0b59b','#6f493c'][(h>>>4)%5],fit=look.fit||['#15151b','#24202b','#1b2428','#29211d'][(h>>>8)%4];
 const hair=look.hair??((h>>>12)%8),style=look.style??((h>>>15)%9),glasses=look.glasses??((h>>>19)%4),headwear=look.headwear??((h>>>22)%5),detail=look.detail??((h>>>25)%7);
 const faceType=look.faceType??((h>>>6)%5),hairColor=look.hairColor||['#171419','#201a22','#34242a','#111216','#4b3027','#d6d1c9','#6c4637','#a8a0a0'][(h>>>9)%8];
 const hairShapes=[
 `<path d="M43 83Q34 24 100 19Q169 20 158 85L145 68Q134 42 119 47Q98 31 78 49Q57 45 53 84Z"/>`,
 `<path d="M40 82Q28 25 99 19Q166 20 160 87L151 68 144 105 136 65 126 107 116 58 105 104 93 58 80 106 69 60 58 99 52 67Z"/>`,
 `<path d="M38 81Q36 17 100 18Q164 17 162 83L148 69Q137 43 118 46Q95 29 77 48Q57 46 50 82Z"/>`,
 `<path d="M39 82Q34 18 100 18Q168 18 161 84L151 64 158 116 143 84 138 123 124 73 113 122 99 72 87 120 74 71 59 114 54 68Z"/>`,
 `<path d="M42 81Q40 17 100 18Q160 17 158 81L148 67 145 45 132 66 124 35 111 65 100 31 88 65 75 37 66 68 52 48Z"/>`,
 `<path d="M45 81Q38 22 100 18Q163 22 155 82Q143 49 126 53Q111 31 95 52Q72 35 55 82Z"/>`,
 `<path d="M38 81Q45 18 100 21Q158 15 163 82L149 61Q139 84 127 61L116 88 105 57 91 86 78 58 64 87 53 61Z"/>`,
 `<path d="M42 83Q34 19 100 18Q166 19 158 83L147 66 139 96 128 60 116 94 104 56 91 94 78 60 65 94 53 66Z"/>`];
 const faces=[`M54 96C54 58 72 38 100 38C128 38 146 58 146 96C146 133 127 154 100 154C73 154 54 133 54 96Z`,`M54 78C58 43 75 36 100 36C125 36 142 43 146 78L138 126C127 151 115 157 100 157C85 157 73 151 62 126Z`,`M53 82C60 42 76 37 100 37C124 37 140 42 147 82L137 123C128 151 116 154 100 154C84 154 72 151 63 123Z`,`M53 86C57 47 75 39 100 39C125 39 143 47 147 86L137 126C124 152 114 154 100 154C86 154 76 152 63 126Z`,`M57 96C57 57 74 37 100 37C126 37 143 57 143 96C143 134 125 156 100 156C75 156 57 134 57 96Z`];
 const eyeMarkup=['<path d="M69 94Q81 84 94 93M106 93Q119 84 131 94"/>','<ellipse cx="82" cy="94" rx="4.2" ry="3.4" fill="#211719"/><ellipse cx="118" cy="94" rx="4.2" ry="3.4" fill="#211719"/>','<path d="M70 92h23m14 0h23"/>','<path d="M69 94Q81 101 94 94M106 94Q119 101 131 94"/>'];
 let eyewear=''; if(glasses===1)eyewear='<g fill="#101016" fill-opacity=".12" stroke="#111" stroke-width="5"><rect x="64" y="84" width="30" height="20" rx="6"/><rect x="106" y="84" width="30" height="20" rx="6"/><path d="M94 91h12"/></g>'; else if(glasses===2)eyewear='<path d="M57 87Q100 69 143 87L135 105Q100 113 65 105Z" fill="#090a10" stroke="#777" stroke-width="2"/><path d="M68 90l20 1m24 0 20-1" stroke="#ffffff55" stroke-width="2"/>'; else if(glasses===3)eyewear='<g fill="#101016" stroke="'+accent+'" stroke-width="2"><path d="M63 85h33l-4 19H69Z"/><path d="M104 85h33l-6 19h-23Z"/></g>';
 let head=''; if(headwear===1)head='<path d="M45 70Q100 25 155 70L149 80H51Z" fill="#17151a" stroke="'+accent+'" stroke-width="2"/><path d="M49 78h102" stroke="'+accent+'" stroke-width="3"/>'; else if(headwear===2)head='<path d="M49 66Q100 29 151 66L145 81H55Z" fill="#19171d" stroke="'+accent+'" stroke-width="2"/><path d="M100 43v28" stroke="'+accent+'" stroke-width="3"/>'; else if(headwear===3)head='<path d="M51 56Q100 28 149 56L143 71H57Z" fill="#17151a" stroke="'+accent+'" stroke-width="2"/>'; else if(headwear===4)head='<path d="M42 76Q100 58 158 76L153 92Q100 82 47 92Z" fill="#17151a" stroke="'+accent+'" stroke-width="2"/>';
 let extra=look.extraSvg||'';
 if(!extra&&detail===0)extra=`<path d="M76 146Q100 169 124 146" fill="none" stroke="#d5c7a6" stroke-width="4"/><path d="M100 148l-7 10 7 9 7-9Z" fill="${accent}"/>`;
 if(!extra&&detail===1)extra=`<path d="M137 101v17m-7-8h14" stroke="${accent}" stroke-width="3"/>`;
 if(!extra&&detail===2)extra=`<path d="M68 84Q82 78 95 84M105 84Q118 78 132 84" stroke="${accent}" stroke-width="3" fill="none"/>`;
 if(!extra&&detail===3)extra=`<path d="M86 120Q100 126 114 120" stroke="#6e3434" stroke-width="3" fill="none"/><circle cx="100" cy="134" r="3" fill="${accent}"/>`;
 if(!extra&&detail===4)extra=`<path d="M55 160L75 146 88 162 100 146 112 162 126 146 145 160" fill="none" stroke="${accent}" stroke-width="3"/>`;
 if(!extra&&detail===5)extra=`<path d="M63 146Q100 161 137 146" fill="none" stroke="${accent}" stroke-width="2"/><circle cx="100" cy="155" r="7" fill="${accent}"/>`;
 if(!extra&&detail===6)extra=`<path d="M57 117l-7 9m93-9 7 9" stroke="${accent}" stroke-width="4"/><circle cx="57" cy="127" r="4" fill="${accent}"/><circle cx="143" cy="127" r="4" fill="${accent}"/>`;
 const jacket=look.customBodySvg|| (style%3===0?`<path d="M25 226Q29 164 69 143L87 151 100 190 113 151 131 143Q171 164 175 226Z" fill="${fit}" stroke="${accent}" stroke-width="2"/><path d="M87 149L100 190 113 149" fill="none" stroke="${accent}" stroke-width="3"/><path d="M42 177l25 27m111-27-25 27" fill="none" stroke="${accent}" stroke-opacity=".7" stroke-width="2"/>`:style%3===1?`<path d="M25 226Q29 164 69 143L131 143Q171 164 175 226Z" fill="${fit}" stroke="${accent}" stroke-width="2"/><path d="M34 180H166M40 194H160" stroke="${accent}" stroke-opacity=".7" stroke-width="3"/>`:`<path d="M25 226Q29 164 69 143L131 143Q171 164 175 226Z" fill="${fit}" stroke="${accent}" stroke-width="2"/><path d="M72 150L128 220M128 150L72 220" stroke="${accent}" stroke-opacity=".5" stroke-width="2"/>`);
 const beard=look.beard??((h>>>28)%4===0),jewelry=look.jewelry??((h>>>10)%4),ear=look.earrings??((h>>>14)%3);
 const faceMarkup=faces[faceType];
 const facialHair=beard?`<path d="M65 119Q70 148 100 151Q130 148 135 119Q126 137 113 132L100 141 87 132Q74 137 65 119Z" fill="${hairColor}" opacity=".88"/>`:'';
 const chains=jewelry===0?`<path d="M68 166Q100 190 132 166" fill="none" stroke="#d7c6a0" stroke-width="2.5"/><path d="M100 179l-5 7 5 7 5-7Z" fill="#d7c6a0"/>`:jewelry===1?`<path d="M72 164Q100 187 128 164" fill="none" stroke="${accent}" stroke-width="3"/>`:jewelry===2?`<path d="M70 164Q100 194 130 164" fill="none" stroke="#b8b8c5" stroke-width="4"/>`:'';
 const earrings=ear===0?`<circle cx="52" cy="120" r="4" fill="#d8d0c0"/><circle cx="148" cy="120" r="4" fill="#d8d0c0"/>`:ear===1?`<path d="M52 119v15m-4-5h8m92-10v15m-4-5h8" stroke="${accent}" stroke-width="2.5"/>`:'';
 return `<svg viewBox="0 0 200 230" role="img" aria-label="${escapeHtml(name)} illustrated artist character" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g${h}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${accent}" stop-opacity=".78"/><stop offset="1" stop-color="#090909" stop-opacity="0"/></linearGradient><radialGradient id="skin${h}" cx="38%" cy="27%"><stop stop-color="#fff" stop-opacity=".17"/><stop offset="1" stop-color="#180d12" stop-opacity=".13"/></radialGradient></defs><ellipse cx="100" cy="114" rx="91" ry="103" fill="url(#g${h})"/><path d="M14 226Q20 177 69 153L131 153Q180 177 186 226Z" fill="#08080c" opacity=".7"/>${jacket}<path d="M85 135h30v31H85Z" fill="${skin}"/><path d="${faceMarkup}" fill="${skin}" stroke="#241a1c" stroke-opacity=".48" stroke-width="1.7"/><path d="M65 106Q78 113 91 108M109 108Q122 113 135 106" fill="none" stroke="#d88b83" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/><path d="M100 96l-5 17 7 2" fill="none" stroke="#714b42" stroke-width="2" stroke-linecap="round"/><g fill="${hairColor}">${look.customFaceSvg||''}${look.customHairSvg||hairShapes[hair]}</g>${head}<g stroke="#211719" stroke-width="2.5" fill="none" stroke-linecap="round">${eyeMarkup[style%4]}</g><path d="M68 81Q82 72 95 80M105 80Q118 72 132 81" fill="none" stroke="${hairColor}" stroke-width="4" stroke-linecap="round"/>${eyewear}<path d="M91 120Q100 126 109 120" fill="none" stroke="#6e3434" stroke-width="2.5" stroke-linecap="round"/>${facialHair}${extra}${earrings}${chains}<path d="M59 110Q57 136 78 151M141 110Q143 136 122 151" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/><path d="M73 151Q100 166 127 151" fill="none" stroke="${accent}" stroke-opacity=".55" stroke-width="2"/><path d="M75 143L65 158M125 143L135 158" stroke="${accent}" stroke-opacity=".7" stroke-width="2.2" stroke-linecap="round"/><path d="M94 145L100 155 106 145" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"/><path d="M44 226Q100 206 156 226" fill="none" stroke="${accent}" stroke-opacity=".35" stroke-width="2"/></svg>`;
}
function renderArtistArchive(query=''){
 const q=query.trim().toLowerCase(),list=artistRoster.filter(n=>n.toLowerCase().includes(q));
 document.getElementById('artist-grid').innerHTML=list.length?list.map((name,i)=>`<article class="artist-card" role="button" tabindex="0" data-artist-model="${escapeHtml(name)}" style="--artist-accent:${artistLooks[name]?.accent||['#a65cff','#54c9ff','#ff4e91','#b5df54'][artistHash(name)%4]}"><span class="artist-tag">${String(i+1).padStart(2,'0')} / 0$</span><div class="artist-portrait">${artistAvatarSvg(name)}</div><h3>${escapeHtml(name)}</h3><p class="artist-signature">${escapeHtml(artistLooks[name]?.signature||'OUTCAST / ARTIST')}</p><p class="artist-card-desc">${escapeHtml(artistDescriptions[name]||'Авторская визуальная интерпретация артиста.')}</p><span class="artist-open-hint">ОТКРЫТЬ ПРОФИЛЬ ↗</span></article>`).join(''):'<div class="artist-empty">NO ARTISTS FOUND / НИЧЕГО НЕ НАЙДЕНО</div>';
}
function renderVault(){
 const groups=[
  {type:'artist',grid:'collection-artists',section:'vault-artists-section',count:'vault-artists-count'},
  {type:'track',grid:'collection-tracks',section:'vault-tracks-section',count:'vault-tracks-count'},
  {type:'album',grid:'collection-albums',section:'vault-albums-section',count:'vault-albums-count'}
 ];
 const card=x=>{const rarity=(x.rarity||'COMMON').toLowerCase();const isArtist=x.type==='artist';const artwork=isArtist?`<div class="artist-trading-face"><div class="artist-trading-top"><span>OUTCAST / ARTIST CARD</span><span>${String(artistHash(x.name)%999+1).padStart(3,'0')}</span></div><div class="artist-mini">${artistAvatarSvg(x.name)}</div><div class="artist-trading-bottom"><span>${escapeHtml((artistLooks[x.name]?.signature||'ARTIST PROFILE').toUpperCase())}</span><b>${escapeHtml(x.rarity||'COMMON')}</b></div></div>`:`<div class="collect-artwork">${collectibleArtwork(x.type,'OS')}</div>`;return `<article class="collect-card ${isArtist?'artist-collect-card':''} rarity-${rarity}"><div class="rarity"><span class="rarity-glyph">${raritySymbols[x.rarity]||'◇'}</span>${escapeHtml(x.rarity||'COMMON')}</div>${artwork}<div class="collect-card-copy"><h3>${escapeHtml(x.name)}</h3><p>${isArtist?(artistLooks[x.name]?.signature||'ARTIST PROFILE'):escapeHtml(x.caseName||'OUTCAST ARCHIVE')}</p>${isArtist?`<button class="text-btn collection-profile-btn" data-artist-profile="${escapeHtml(x.name)}">ПРОФИЛЬ ↗</button>`:''}</div></article>`};
 groups.forEach(group=>{
  const items=state.collection.filter(item=>item.type===group.type);
  document.getElementById(group.grid).innerHTML=items.map(card).join('');
  document.getElementById(group.count).textContent=items.length;
  document.getElementById(group.section).classList.toggle('hidden',items.length===0);
 });
 document.getElementById('empty-state').classList.toggle('hidden',state.collection.length>0);
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}

document.getElementById('close-modal').addEventListener('click',closeModal);
document.getElementById('case-modal').addEventListener('click',e=>{if(e.target.id==='case-modal')closeModal()});
document.getElementById('case-filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;caseFilter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderCases()});
document.getElementById('reset-progress').addEventListener('click',()=>{if(confirm(i18n[prefs.lang||'ru'].resetConfirm)){state={...defaultState,dailyClaimDate:state.dailyClaimDate,miniGameDate:state.miniGameDate,miniGameEarned:state.miniGameEarned,collection:[]};save();renderVault();updatePianoLimit();toast(i18n[prefs.lang||'ru'].resetDone)}});
// Daily credits and piano timing game. All daily boundaries use Moscow time (UTC+3).
const DAILY_CREDITS=1400, MINI_DAILY_CAP=450, PIANO_NOTES=8;
let pianoRun=null, dailyMidnightTimer=null;
function moscowDateKey(timestamp=Date.now()){
 return new Date(timestamp+3*60*60*1000).toISOString().slice(0,10);
}
function nextMoscowMidnightDelay(){
 const shifted=new Date(Date.now()+3*60*60*1000);
 const nextUtc=Date.UTC(shifted.getUTCFullYear(),shifted.getUTCMonth(),shifted.getUTCDate()+1,0,0,0);
 return Math.max(50,nextUtc-3*60*60*1000-Date.now()+80);
}
function creditText(amount){return (prefs.lang||'ru')==='en'?`${fmt(amount)} credits`:`${fmt(amount)} кредитов`;}
function claimDailyCredits(){
 const today=moscowDateKey();
 if(state.dailyClaimDate!==today){
  state.dailyClaimDate=today;
  state.balance+=DAILY_CREDITS;
  save();
  const msg=(prefs.lang||'ru')==='en'?`Daily reward received: +${creditText(DAILY_CREDITS)}.`:`Ежедневный бонус начислен: +${creditText(DAILY_CREDITS)}.`;
  const status=document.getElementById('daily-status');if(status)status.textContent=msg;
 }else updateDailyStatus();
 if(state.miniGameDate!==today){state.miniGameDate=today;state.miniGameEarned=0;save();}
 updatePianoLimit();
}
function updateDailyStatus(){
 const el=document.getElementById('daily-status');if(!el)return;
 const lang=prefs.lang||'ru';
 el.textContent=lang==='en'?`Today's daily reward has been credited. The next one arrives at 00:00 Moscow time.`:`Ежедневный бонус за сегодня уже получен. Следующее начисление — ровно в 00:00 по Москве.`;
}
function scheduleDailyCredits(){
 if(dailyMidnightTimer)clearTimeout(dailyMidnightTimer);
 dailyMidnightTimer=setTimeout(()=>{claimDailyCredits();scheduleDailyCredits();},nextMoscowMidnightDelay());
}
function updatePianoLimit(){
 const used=Number(state.miniGameEarned)||0,remaining=Math.max(0,MINI_DAILY_CAP-used);
 const limit=document.getElementById('piano-limit'),start=document.getElementById('piano-start');
 if(limit)limit.textContent=(prefs.lang||'ru')==='en'?`Daily mini-game limit: ${fmt(MINI_DAILY_CAP)} · earned ${fmt(used)} · left ${fmt(remaining)}.`:`Дневной лимит мини-игры: ${fmt(MINI_DAILY_CAP)} · получено ${fmt(used)} · осталось ${fmt(remaining)}.`;
 if(start&&!pianoRun)start.disabled=remaining<=0;
}
function setPianoFeedback(message){const el=document.getElementById('piano-feedback');if(el)el.textContent=message;}
function startPianoRound(){
 if(pianoRun)return;
 claimDailyCredits();
 const remaining=Math.max(0,MINI_DAILY_CAP-(Number(state.miniGameEarned)||0));
 if(!remaining){setPianoFeedback((prefs.lang||'ru')==='en'?'Daily reward limit reached. Come back tomorrow.':'Дневной лимит награды исчерпан. Возвращайся завтра.');return;}
 const keys=Array.from({length:PIANO_NOTES},()=>Math.floor(Math.random()*4));
 pianoRun={keys,index:0,hits:0,combo:0,earned:0,startedAt:Date.now(),timer:null,deadline:null};
 document.getElementById('piano-score').textContent='0';
 const track=document.getElementById('piano-track');track.classList.add('is-playing');
 document.getElementById('piano-start').disabled=true;
 document.querySelectorAll('[data-piano-key]').forEach(b=>b.disabled=false);
 setPianoFeedback((prefs.lang||'ru')==='en'?'Hit the glowing key in time.':'Нажимай подсвеченную клавишу вовремя.');
 showPianoNote();
}
function showPianoNote(){
 if(!pianoRun)return;
 const run=pianoRun;
 if(run.index>=PIANO_NOTES){finishPianoRound();return;}
 document.querySelectorAll('[data-piano-key]').forEach((b,i)=>b.classList.toggle('active',i===run.keys[run.index]));
 const track=document.getElementById('piano-track');
 track.textContent=(prefs.lang||'ru')==='en'?`NOTE ${run.index+1} / ${PIANO_NOTES}`:`НОТА ${run.index+1} / ${PIANO_NOTES}`;
 run.deadline=Date.now()+760;
 run.timer=setTimeout(()=>{
  if(!pianoRun||pianoRun!==run)return;
  run.combo=0;run.index++;showPianoNote();
 },760);
}
function hitPianoKey(key){
 const run=pianoRun;if(!run)return;
 if(Date.now()>run.deadline)return;
 clearTimeout(run.timer);
 if(run.keys[run.index]===key){
  run.hits++;run.combo++;
  run.earned+=18+(run.combo%3===0?6:0);
  document.getElementById('piano-score').textContent=String(run.hits);
  setPianoFeedback((prefs.lang||'ru')==='en'?'Perfect timing. Keep the rhythm!':'Точно в ритм. Продолжай!');
 }else{
  run.combo=0;
  setPianoFeedback((prefs.lang||'ru')==='en'?'Missed note. Keep going.':'Промах. Не сбивайся, продолжай.');
 }
 run.index++;showPianoNote();
}
function finishPianoRound(){
 const run=pianoRun;if(!run)return;
 clearTimeout(run.timer);pianoRun=null;
 const remaining=Math.max(0,MINI_DAILY_CAP-(Number(state.miniGameEarned)||0));
 const reward=Math.min(remaining,run.earned);
 state.balance+=reward;state.miniGameEarned=(Number(state.miniGameEarned)||0)+reward;save();
 document.querySelectorAll('[data-piano-key]').forEach(b=>{b.disabled=false;b.classList.remove('active')});
 const track=document.getElementById('piano-track');track.classList.remove('is-playing');
 track.textContent=(prefs.lang||'ru')==='en'?'ROUND COMPLETE':'РАУНД ЗАВЕРШЁН';
 setPianoFeedback((prefs.lang||'ru')==='en'?`Hits: ${run.hits}/${PIANO_NOTES}. Reward: +${creditText(reward)}.`:`Попаданий: ${run.hits}/${PIANO_NOTES}. Награда: +${creditText(reward)}.`);
 document.getElementById('piano-start').disabled=state.miniGameEarned>=MINI_DAILY_CAP;
 updatePianoLimit();
}
function cancelPianoRound(){if(!pianoRun)return;clearTimeout(pianoRun.timer);pianoRun=null;document.querySelectorAll('[data-piano-key]').forEach(b=>{b.disabled=false;b.classList.remove('active')});const track=document.getElementById('piano-track');track.classList.remove('is-playing');track.textContent=(prefs.lang||'ru')==='en'?'READY TO PLAY':'ГОТОВ К ИГРЕ';document.getElementById('piano-start').disabled=false;}
document.getElementById('piano-start').addEventListener('click',startPianoRound);
document.getElementById('piano-keys').addEventListener('click',e=>{const key=e.target.closest('[data-piano-key]');if(key)hitPianoKey(Number(key.dataset.pianoKey));});
window.addEventListener('focus',()=>{claimDailyCredits();scheduleDailyCredits();});

renderCases();updateStats();


const i18n={
ru:{navHome:'ГЛАВНАЯ',navCases:'КЕЙСЫ',navVault:'КОЛЛЕКЦИЯ',navDiscover:'ОБЗОР',navProfile:'ПРОФИЛЬ',navSettings:'НАСТРОЙКИ',heroDesc:'Собирай артистов, редкие релизы и знаковые моменты музыкального интернета.',openArchive:'ОТКРЫТЬ АРХИВ',featuredCases:'Избранные кейсы',allCases:'ВСЕ КЕЙСЫ ↗',yourVault:'Твой архив',openVault:'ОТКРЫТЬ ↗',items:'ПРЕДМЕТОВ',archiveCollected:'АРХИВ СОБРАН',chooseYour:'Выбери свой',casesDesc:'Каждый кейс — отдельная часть музыкальной культуры.',all:'ВСЁ',vaultDesc:'Твоя личная коллекция музыкальных находок.',emptyTitle:'Архив пока пуст',emptyDesc:'Открой первый кейс, чтобы получить свою первую находку.',toCases:'К КЕЙСАМ ↗',discoverDesc:'Музыкальные сцены, связанные звучанием, эстетикой и интернет-культурой.',beginner:'Начинающий коллекционер',progressNote:'Прогресс сохраняется на этом устройстве. Синхронизацию между устройствами подключим следующим этапом.',resetProgress:'СБРОСИТЬ ДЕМО-ПРОГРЕСС',openCase:'ОТКРЫТЬ КЕЙС',settingsEyebrow:'НАСТРОЙ СВОЙ АРХИВ',settingsTitle:'ТВОИ <em>НАСТРОЙКИ.</em>',settingsDesc:'Настрой внешний вид и язык приложения.',appearanceTitle:'Режим оформления',appearanceDesc:'Выбери классический вид или стеклянный интерфейс в духе последних версий iOS.',languageTitle:'Язык интерфейса',languageDesc:'Весь интерфейс будет переключён на выбранный язык.',accentTitle:'Цвет подсветки',accentDesc:'Выбери оттенок неонового свечения по краям карточек и блоков.',glowTitle:'Интенсивность неона',glowDesc:'Регулируй силу свечения.',previewTitle:'Предпросмотр',previewDesc:'Так будет выглядеть выбранный оттенок.',previewLabel:'OUTCAST GLOW',resetSettings:'СБРОСИТЬ НАСТРОЙКИ',modalDescription:'Один предмет из музыкальной вселенной.',credits:'КРЕДИТОВ',opening:'ИЩЕМ НАХОДКУ...',decoding:'РАСШИФРОВКА DROP...',added:'Добавлено в твою коллекцию.',newFind:'Новая находка добавлена в коллекцию',notEnough:'Недостаточно кредитов',resetConfirm:'Сбросить все открытые кейсы и коллекцию?',resetDone:'Демо-прогресс сброшен',filters:['ВСЁ','АРТИСТЫ','ТРЕКИ','АЛЬБОМЫ'],artistArchiveKicker:'АРХИВ ПЕРСОНАЖЕЙ',artistArchiveTitle:'Лица музыкальной сцены',artistArchiveNote:'Авторские мультяшные интерпретации артистов. Это художественные образы, а не фотографии.'},
en:{navHome:'HOME',navCases:'CASES',navVault:'COLLECTION',navDiscover:'DISCOVER',navProfile:'PROFILE',navSettings:'SETTINGS',heroDesc:'Collect artists, rare releases, and defining moments from internet music culture.',openArchive:'ENTER ARCHIVE',featuredCases:'Featured cases',allCases:'ALL CASES ↗',yourVault:'Your collection',openVault:'OPEN ↗',items:'ITEMS',archiveCollected:'ARCHIVE COMPLETED',chooseYour:'Choose your',casesDesc:'Every case represents a different part of music culture.',all:'ALL',vaultDesc:'Your personal collection of musical discoveries.',emptyTitle:'Your archive is empty',emptyDesc:'Open your first case to find your first collectible.',toCases:'GO TO CASES ↗',discoverDesc:'Music scenes connected by sound, aesthetics, and internet culture.',beginner:'Rookie collector',progressNote:'Progress is saved on this device. Cross-device sync will arrive in a future update.',resetProgress:'RESET DEMO PROGRESS',openCase:'OPEN CASE',settingsEyebrow:'PERSONALIZE YOUR ARCHIVE',settingsTitle:'YOUR <em>SETTINGS.</em>',settingsDesc:'Customize the app appearance and language.',appearanceTitle:'Appearance mode',appearanceDesc:'Choose the classic look or a glass interface inspired by recent iOS design.',languageTitle:'Interface language',languageDesc:'Switch the entire interface to your selected language.',accentTitle:'Accent color',accentDesc:'Choose the neon glow shade around cards and panels.',glowTitle:'Neon intensity',glowDesc:'Adjust the glow strength.',previewTitle:'Preview',previewDesc:'This is how your selected shade will look.',previewLabel:'OUTCAST GLOW',resetSettings:'RESET SETTINGS',modalDescription:'One collectible from the music universe.',credits:'CREDITS',opening:'FINDING A DROP...',decoding:'DECODING DROP...',added:'Added to your collection.',newFind:'New collectible added to your collection',notEnough:'Not enough credits',resetConfirm:'Reset all opened cases and your collection?',resetDone:'Demo progress reset',filters:['ALL','ARTISTS','TRACKS','ALBUMS'],artistArchiveKicker:'CHARACTER ARCHIVE',artistArchiveTitle:'Faces of the music scene',artistArchiveNote:'Original cartoon interpretations of the artists. These are illustrated characters, not photographs.'}
};
let prefs=JSON.parse(localStorage.getItem('outcastPrefs')||'{}');
function setAccent(color,glow){document.documentElement.style.setProperty('--accent',color);document.documentElement.style.setProperty('--glow-strength',(glow/100).toFixed(2));document.getElementById('accent-value').textContent=color.toUpperCase();document.getElementById('accent-picker').value=color;document.getElementById('glow-range').value=glow;document.getElementById('glow-value').textContent=glow+'%';}
function applyLanguage(){
 const lang=prefs.lang||'ru',d=i18n[lang];document.documentElement.lang=lang;
 document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(d[k]!==undefined)el.innerHTML=d[k]});
 document.querySelectorAll('[data-filter]').forEach((el,i)=>{el.textContent=(d.filters||[])[i]||el.textContent});
 document.querySelectorAll('[data-vfilter]').forEach((el,i)=>{el.textContent=(d.filters||[])[i]||el.textContent});
 document.getElementById('modal-description').textContent=d.modalDescription;
 document.getElementById('open-case-btn').textContent=d.openCase;
 document.querySelectorAll('.lang-choice').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
}
function savePrefs(){localStorage.setItem('outcastPrefs',JSON.stringify(prefs));}
document.querySelectorAll('.lang-choice').forEach(b=>b.addEventListener('click',()=>{prefs.lang=b.dataset.lang;savePrefs();applyLanguage();}));
document.getElementById('accent-picker').addEventListener('input',e=>{prefs.accent=e.target.value;setAccent(prefs.accent,prefs.glow??55);savePrefs();});
document.getElementById('glow-range').addEventListener('input',e=>{prefs.glow=+e.target.value;setAccent(prefs.accent||'#b65cff',prefs.glow);savePrefs();});
function applyAppearance(){document.documentElement.classList.toggle('glass-mode',prefs.appearance==='glass');document.querySelectorAll('.appearance-choice').forEach(b=>b.classList.toggle('active',b.dataset.appearance===(prefs.appearance||'classic')));}
document.querySelectorAll('.appearance-choice').forEach(b=>b.addEventListener('click',()=>{prefs.appearance=b.dataset.appearance;applyAppearance();savePrefs();}));
document.getElementById('reset-settings').addEventListener('click',()=>{prefs={lang:'ru',accent:'#b65cff',glow:55,appearance:'classic'};savePrefs();setAccent(prefs.accent,prefs.glow);applyAppearance();applyLanguage();});
prefs={lang:prefs.lang||'ru',accent:prefs.accent||'#b65cff',glow:prefs.glow??55,appearance:prefs.appearance||'classic'};setAccent(prefs.accent,prefs.glow);applyAppearance();applyLanguage();


i18n.ru.levelLabel='Уровень ';i18n.en.levelLabel='Level ';
i18n.ru.modalDescription='Один предмет из музыкальной вселенной.';i18n.en.modalDescription='One collectible from the music universe.';
const caseDescriptions={
'Новая интернет-волна и андеграунд.':'The new internet wave and underground.',
'Артисты, определившие звучание trap.':'Artists who shaped the sound of trap.',
'Тёмная эстетика и новая trap-сцена.':'Dark aesthetics and the new trap scene.',
'Облачное звучание и интернет-классика.':'Cloud rap and internet classics.',
'Альтернативная электроника и клубный андеграунд.':'Alternative electronic music and club underground.',
'Horrorcore, witch house и тёмные сцены.':'Horrorcore, witch house, and darker scenes.',
'Композиции из разных сцен и эпох.':'Tracks from different scenes and eras.',
'Альбомы, микстейпы и важные релизы.':'Albums, mixtapes, and essential releases.',
'Культовые имена, оставившие след в интернете.':'Iconic names that left their mark on the internet.'
};
const originalOpenCaseModal=openCaseModal;
openCaseModal=function(id){originalOpenCaseModal(id);if((prefs.lang||'ru')==='en'&&selectedCase)document.getElementById('modal-description').textContent=caseDescriptions[selectedCase.desc]||selectedCase.desc;};

document.getElementById('artist-search').addEventListener('input',e=>renderArtistArchive(e.target.value));
const artistOrigins={
 "Nettspend":"НАЧАЛО · РИЧМОНД, ВИРДЖИНИЯ / первые эксперименты с рэпом — ещё в начальной школе; SoundCloud — 2022 / заметный прорыв — 2023.",
 "OsamaSon":"НАЧАЛО · GOOSE CREEK, ЮЖНАЯ КАРОЛИНА / первые записи — в детстве; ранний этап как продюсера / SoundCloud — 2021 / прорыв андеграунда — 2023.",
 "Che":"НАЧАЛО · ATLANTA, GEORGIA / ранние релизы — 2020–2021 / 4ERSONA · CLOSED CAPTIONS · SAYSO SAYS · REST IN BASS.",
 "prettifun":"НАЧАЛО · CHARLOTTE, NORTH CAROLINA / начинал с битов в подростковом возрасте / 4ERSONA · PRETTI · FUNHOUSE."
};
let modelRotation={x:-3,y:-14},modelDrag=null;
function paintArtistModel(){
 const stage=document.getElementById('artist-profile-art'),obj=stage.querySelector('.artist-3d-object');
 if(obj)obj.style.transform=`rotateX(${modelRotation.x}deg) rotateY(${modelRotation.y}deg)`;
 const canvas=stage.querySelector('.artist-3d-canvas');if(canvas&&window.OUTCAST3D)window.OUTCAST3D.reset(canvas);
}
function openArtistProfile(name){
 const look=artistLooks[name]||{},modal=document.getElementById('artist-model-modal');
 document.getElementById('model-title').textContent=name;
 document.getElementById('model-subtitle').textContent=look.signature||'OUTCAST / ARTIST PROFILE';
 const art=document.getElementById('artist-profile-art');
 if(window.OUTCAST3D && window.OUTCAST3D.profiles.includes(name)){
  art.innerHTML=`<div class="artist-model-aura"></div><div class="artist-3d-canvas" aria-label="Настоящая интерактивная 3D-модель ${escapeHtml(name)}"></div><div class="model-floor"></div><div class="model-pedestal"><i></i><b>OUTCAST · ${escapeHtml(name.toUpperCase())}</b></div>`;
  window.OUTCAST3D.mount(name,art.querySelector('.artist-3d-canvas'));
 } else if(['Nettspend','OsamaSon','Che','prettifun','xaviersobased','fakemink','phreshboyswag','Lucy Bedroque'].includes(name)){
  art.innerHTML=`<div class="artist-3d-unavailable">3D-МОДУЛЬ НЕ ЗАГРУЗИЛСЯ<br><small>Проверь подключение к интернету и обнови страницу.</small></div>`;
 } else {
  art.innerHTML=`<div class="artist-model-aura"></div><div class="artist-3d-object"><div class="artist-3d-side"></div><div class="artist-3d-back"><span>0$</span><small>OUTCAST / ARCHIVE</small></div><div class="artist-3d-front">${artistAvatarSvg(name)}</div></div><div class="model-floor"></div><div class="model-pedestal"><i></i><b>OUTCAST · ${escapeHtml(name.toUpperCase())}</b></div>`;
 }
 document.getElementById('artist-profile-description').textContent=artistDescriptions[name]||'Авторская визуальная интерпретация артиста в архиве OUTCAST.';
 document.getElementById('artist-profile-style').textContent='ВИЗУАЛЬНЫЙ КОД: '+(look.signature||'OUTCAST ORIGINAL');
 const origin=document.getElementById('artist-origin');
 origin.textContent=artistOrigins[name]||'АРХИВ · КРАТКАЯ ИНФОРМАЦИЯ ОБ ИСПОЛНИТЕЛЕ';
 origin.style.display=artistOrigins[name]?'block':'none';
 modelRotation={x:-3,y:-14};paintArtistModel();
 modal.classList.add('show');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeArtistProfile(){const stage=document.getElementById('artist-profile-art');if(window.OUTCAST3D)window.OUTCAST3D.unmount(stage.querySelector('.artist-3d-canvas'));const modal=document.getElementById('artist-model-modal');modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('artist-grid').addEventListener('click',e=>{const card=e.target.closest('[data-artist-model]');if(card)openArtistProfile(card.dataset.artistModel)});
document.getElementById('artist-grid').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-artist-model]')){e.preventDefault();openArtistProfile(e.target.dataset.artistModel)}});
document.getElementById('vault-page').addEventListener('click',e=>{const b=e.target.closest('[data-artist-profile]');if(b)openArtistProfile(b.dataset.artistProfile)});
document.getElementById('close-model').addEventListener('click',closeArtistProfile);
document.getElementById('artist-model-modal').addEventListener('click',e=>{if(e.target.id==='artist-model-modal')closeArtistProfile()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeArtistProfile()});
const modelStage=document.getElementById('artist-profile-art');
modelStage.addEventListener('pointerdown',e=>{if(e.target.closest('.artist-3d-canvas'))return;modelDrag={x:e.clientX,y:e.clientY,rx:modelRotation.x,ry:modelRotation.y};modelStage.setPointerCapture(e.pointerId)});
modelStage.addEventListener('pointermove',e=>{if(!modelDrag)return;modelRotation.y=modelDrag.ry+(e.clientX-modelDrag.x)*.75;modelRotation.x=Math.max(-18,Math.min(18,modelDrag.rx-(e.clientY-modelDrag.y)*.45));paintArtistModel()});
const stopModelDrag=()=>{modelDrag=null};modelStage.addEventListener('pointerup',stopModelDrag);modelStage.addEventListener('pointercancel',stopModelDrag);
document.getElementById('model-reset').addEventListener('click',()=>{modelRotation={x:-3,y:-14};paintArtistModel()});
renderArtistArchive();
claimDailyCredits();scheduleDailyCredits();updatePianoLimit();

// OUTCAST cinematic intro. app.js is loaded at the end of body, so the
// intro element already exists; start directly instead of waiting for a
// DOMContentLoaded event that may already have fired in embedded browsers.
(function startOutcastIntro(){
 const intro=document.getElementById('outcast-intro');
 if(!intro)return;
 window.setTimeout(()=>{
  intro.classList.add('intro-leaving');
  window.setTimeout(()=>intro.remove(),650);
 },2000);
})();