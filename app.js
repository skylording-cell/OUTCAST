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
const defaultState={balance:7500,opened:0,collection:[]};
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
  result.innerHTML=`<div class="drop-rarity">${rarity.name} · ${caseToOpen.type.toUpperCase()} DROP</div><div class="drop-icon">${raritySymbols[rarity.name]}</div><h3>${escapeHtml(item)}</h3><p>${i18n[prefs.lang||'ru'].added}</p><div class="drop-confirm">✓ ДОБАВЛЕНО В КОЛЛЕКЦИЮ</div>`;
  result.classList.remove('hidden');btn.textContent=(prefs.lang||'ru')==='en'?'CLOSE':'ЗАКРЫТЬ';btn.disabled=false;btn.onclick=closeModal;toast(i18n[prefs.lang||'ru'].newFind);openingTimer=null;
 },1800);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function closeModal(){openingToken++;if(openingTimer){clearTimeout(openingTimer);openingTimer=null;}const modal=document.getElementById('case-modal');modal.classList.remove('show');modal.setAttribute('aria-hidden','true');const btn=document.getElementById('open-case-btn');btn.onclick=openSelectedCase;btn.disabled=false;}
// Artist character roster: original illustrated interpretations for the full artist catalogue.
const artistRoster=[...new Set(cases.filter(c=>c.type==='artist').flatMap(c=>c.items))];
const artistLooks={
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
  "Nettspend": "Нервная интернет-энергия, резкие переходы и нарочито сырой образ новой волны.",
  "OsamaSon": "Агрессивный rage-звук, плотные басы и кислотная цифровая эстетика.",
  "Che": "Мелодичный андеграунд с воздушными хуками и расслабленной, но современной подачей.",
  "prettifun": "Экспериментальная интернет-поп эстетика: игривость, глитч и намеренная странность.",
  "xaviersobased": "Лоу-фай интернет-рэп, свободный грув и минималистичная уличная подача.",
  "fakemink": "Британская интернет-сцена, эклектичный стиль и холодная альтернативная подача.",
  "phreshboyswag": "Гиперактивная интернет-эстетика, яркие детали и хаотичная клубная энергия.",
  "Lucy Bedroque": "Мягкая, сюрреалистичная эстетика на стыке альтернативного рэпа и интернет-попа.",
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
function artistAvatarSvg(name){
 const h=artistHash(name),look=artistLooks[name]||{};
 const palettes=['#a65cff','#54c9ff','#ff4e91','#b5df54','#f4a44b','#8b8bff','#48d6b1','#d66bff','#f2d36b','#ff684f'];
 const accent=look.accent||palettes[h%palettes.length],skin=look.skin||['#d8aa91','#a96f56','#8e5c48','#e0b59b','#6f493c'][(h>>>4)%5],fit=look.fit||['#15151b','#24202b','#1b2428','#29211d'][(h>>>8)%4];
 const hair=look.hair??((h>>>12)%8),style=look.style??((h>>>15)%9),glasses=look.glasses??((h>>>19)%4),headwear=look.headwear??((h>>>22)%5),detail=look.detail??((h>>>25)%7);
 const hairShapes=[
 `<path d="M43 76Q37 25 100 23Q163 25 157 80L145 68Q134 42 119 47Q98 31 78 49Q57 45 53 81Z"/>`,
 `<path d="M40 77Q28 25 99 22Q166 22 160 84L151 68 144 99 136 64 126 100 116 58 105 99 93 58 80 101 69 60 58 96 52 67Z"/>`,
 `<path d="M38 79Q36 17 100 20Q164 17 162 82L148 69Q137 43 118 46Q95 29 77 48Q57 46 50 79Z"/>`,
 `<path d="M39 78Q34 18 100 20Q168 18 161 82L151 64 158 111 143 84 138 119 124 73 113 119 99 72 87 117 74 71 59 111 54 68Z"/>`,
 `<path d="M42 77Q40 17 100 20Q160 17 158 77L148 67 145 45 132 66 124 35 111 65 100 31 88 65 75 37 66 68 52 48Z"/>`,
 `<path d="M45 77Q38 22 100 20Q163 22 155 79Q143 49 126 53Q111 31 95 52Q72 35 55 80Z"/>`,
 `<path d="M38 76Q45 18 100 23Q158 15 163 78L149 61Q139 84 127 61L116 85 105 57 91 83 78 58 64 84 53 61Z"/>`,
 `<path d="M42 80Q34 19 100 20Q166 19 158 80L147 66 139 91 128 60 116 91 104 56 91 91 78 60 65 91 53 66Z"/>`
 ];
 const hairColor=look.hairColor||['#171419','#201a22','#34242a','#111216','#4b3027','#d6d1c9','#6c4637','#a8a0a0'][(h>>>9)%8];
 const eyeMarkup=style%3===0?'<path d="M70 91Q82 82 94 91M106 91Q118 82 130 91" stroke="#211719" stroke-width="4" fill="none" stroke-linecap="round"/>':style%3===1?'<ellipse cx="82" cy="91" rx="4" ry="3" fill="#211719"/><ellipse cx="118" cy="91" rx="4" ry="3" fill="#211719"/>':'<path d="M72 89h20m16 0h20" stroke="#211719" stroke-width="4" stroke-linecap="round"/>';
 let eyewear=''; if(glasses===1)eyewear='<g fill="none" stroke="#111" stroke-width="5"><rect x="65" y="81" width="29" height="20" rx="6"/><rect x="106" y="81" width="29" height="20" rx="6"/><path d="M94 89h12"/></g>'; else if(glasses===2)eyewear='<path d="M58 84Q100 67 142 84L135 103Q100 111 65 103Z" fill="#090a10" stroke="#777" stroke-width="2"/>'; else if(glasses===3)eyewear='<g fill="#101016" stroke="'+accent+'" stroke-width="2"><path d="M63 83h33l-4 18H69Z"/><path d="M104 83h33l-6 18h-23Z"/></g>';
 let head=''; if(headwear===1)head='<path d="M47 67Q100 25 153 67L148 77H52Z" fill="#17151a" stroke="'+accent+'" stroke-width="2"/><path d="M50 75h101" stroke="'+accent+'" stroke-width="3"/>'; else if(headwear===2)head='<path d="M50 64Q100 30 150 64L145 78H55Z" fill="#19171d" stroke="'+accent+'" stroke-width="2"/><path d="M100 42v25" stroke="'+accent+'" stroke-width="3"/>'; else if(headwear===3)head='<path d="M51 53Q100 27 149 53L143 68H57Z" fill="#17151a" stroke="'+accent+'" stroke-width="2"/>'; else if(headwear===4)head='<path d="M42 75Q100 58 158 75L153 91Q100 81 47 91Z" fill="#17151a" stroke="'+accent+'" stroke-width="2"/>';
 let extra=look.extraSvg||'';
 if(!look.extraSvg&&detail===0)extra=`<path d="M76 145Q100 168 124 145" fill="none" stroke="#d5c7a6" stroke-width="4"/><path d="M100 147l-7 10 7 9 7-9Z" fill="${accent}"/>`;
 if(!look.extraSvg&&detail===1)extra=`<path d="M137 101v17m-7-8h14" stroke="${accent}" stroke-width="3"/>`;
 if(!look.extraSvg&&detail===2)extra=`<path d="M68 83Q82 77 95 83M105 83Q118 77 132 83" stroke="${accent}" stroke-width="3" fill="none"/>`;
 if(!look.extraSvg&&detail===3)extra=`<path d="M86 118Q100 124 114 118" stroke="#6e3434" stroke-width="3" fill="none"/><circle cx="100" cy="132" r="3" fill="${accent}"/>`;
 if(!look.extraSvg&&detail===4)extra=`<path d="M55 158L75 145 88 160 100 145 112 160 126 145 145 158" fill="none" stroke="${accent}" stroke-width="3"/>`;
 if(!look.extraSvg&&detail===5)extra=`<path d="M63 144Q100 159 137 144" fill="none" stroke="${accent}" stroke-width="2"/><circle cx="100" cy="153" r="7" fill="${accent}"/>`;
 if(!look.extraSvg&&detail===6)extra=`<path d="M57 115l-7 9m93-9 7 9" stroke="${accent}" stroke-width="4"/><circle cx="57" cy="125" r="4" fill="${accent}"/><circle cx="143" cy="125" r="4" fill="${accent}"/>`;
 const jacket=style%3===0?`<path d="M34 190Q38 143 72 137L87 148 100 178 113 148 128 137Q162 143 166 190Z" fill="${fit}" stroke="${accent}" stroke-width="2"/><path d="M87 145L100 178 113 145" fill="none" stroke="${accent}" stroke-width="3"/><path d="M48 164l18 19m86-19-18 19" fill="none" stroke="${accent}" stroke-opacity=".65" stroke-width="2"/>`:style%3===1?`<path d="M34 190Q38 143 72 137L128 137Q162 143 166 190Z" fill="${fit}" stroke="${accent}" stroke-width="2"/><path d="M42 166H158M48 177H152" stroke="${accent}" stroke-opacity=".7" stroke-width="3"/>`:`<path d="M34 190Q38 143 72 137L128 137Q162 143 166 190Z" fill="${fit}" stroke="${accent}" stroke-width="2"/><path d="M75 143L125 184M125 143L75 184" stroke="${accent}" stroke-opacity=".5" stroke-width="2"/>`;
 return `<svg viewBox="0 0 200 190" role="img" aria-label="${escapeHtml(name)} illustrated artist character" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g${h}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${accent}" stop-opacity=".72"/><stop offset="1" stop-color="#090909" stop-opacity="0"/></linearGradient><filter id="gl${h}"><feGaussianBlur stdDeviation="5"/></filter></defs><circle cx="100" cy="90" r="78" fill="url(#g${h})"/><circle cx="100" cy="90" r="67" fill="none" stroke="${accent}" stroke-opacity=".25" stroke-width="1.5" stroke-dasharray="3 7"/>${jacket}<path d="M87 128h26v22H87Z" fill="${skin}"/><ellipse cx="100" cy="91" rx="47" ry="57" fill="${skin}" stroke="#241a1c" stroke-opacity=".35" stroke-width="1.5"/><ellipse cx="53" cy="96" rx="7" ry="12" fill="${skin}"/><ellipse cx="147" cy="96" rx="7" ry="12" fill="${skin}"/><path d="M70 105Q81 110 89 106M111 106Q119 110 130 105" fill="none" stroke="#d88b83" stroke-opacity=".32" stroke-width="4" stroke-linecap="round"/><path d="M100 94l-4 14 6 2" fill="none" stroke="#714b42" stroke-width="2" stroke-linecap="round"/><g fill="${hairColor}">${hairShapes[hair]}</g>${head}${eyeMarkup}<path d="M69 79Q82 73 94 79M106 79Q118 73 131 79" fill="none" stroke="${hairColor}" stroke-width="4" stroke-linecap="round"/>${eyewear}<path d="M91 111Q100 117 109 111" fill="none" stroke="#6e3434" stroke-width="2.5" stroke-linecap="round"/>${extra}<path d="M52 157Q100 177 148 157" fill="none" stroke="${accent}" stroke-opacity=".55" stroke-width="2"/><circle cx="56" cy="119" r="4" fill="${accent}"/><circle cx="144" cy="119" r="4" fill="${accent}"/><path d="M52 157Q100 178 148 157" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="6"/><path d="M62 50Q100 13 138 50" fill="none" stroke="${accent}" stroke-opacity=".3" stroke-width="2"/></svg>`;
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
 const card=x=>{const rarity=(x.rarity||'COMMON').toLowerCase();const artwork=x.type==='artist'?`<div class="artist-mini">${artistAvatarSvg(x.name)}</div>`:`<div class="collect-artwork">${collectibleArtwork(x.type,'OS')}</div>`;return `<article class="collect-card rarity-${rarity}"><div class="rarity"><span class="rarity-glyph">${raritySymbols[x.rarity]||'◇'}</span>${escapeHtml(x.rarity||'COMMON')}</div>${artwork}<div class="collect-card-copy"><h3>${escapeHtml(x.name)}</h3><p>${x.type==='artist'?(artistLooks[x.name]?.signature||'ARTIST PROFILE'):escapeHtml(x.caseName||'OUTCAST ARCHIVE')}</p>${x.type==='artist'?`<button class="text-btn collection-profile-btn" data-artist-profile="${escapeHtml(x.name)}">ПРОФИЛЬ ↗</button>`:''}</div></article>`};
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
document.getElementById('reset-progress').addEventListener('click',()=>{if(confirm(i18n[prefs.lang||'ru'].resetConfirm)){state={...defaultState,collection:[]};save();renderVault();toast(i18n[prefs.lang||'ru'].resetDone)}});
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
function openArtistProfile(name){
 const look=artistLooks[name]||{},modal=document.getElementById('artist-model-modal');
 document.getElementById('model-title').textContent=name;
 document.getElementById('model-subtitle').textContent=look.signature||'OUTCAST / ARTIST PROFILE';
 document.getElementById('artist-profile-art').innerHTML=artistAvatarSvg(name);
 document.getElementById('artist-profile-description').textContent=artistDescriptions[name]||'Авторская визуальная интерпретация артиста в архиве OUTCAST.';
 document.getElementById('artist-profile-style').textContent='ВИЗУАЛЬНЫЙ КОД: '+(look.signature||'OUTCAST ORIGINAL');
 modal.classList.add('show');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeArtistProfile(){const modal=document.getElementById('artist-model-modal');modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('artist-grid').addEventListener('click',e=>{const card=e.target.closest('[data-artist-model]');if(card)openArtistProfile(card.dataset.artistModel)});
document.getElementById('artist-grid').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-artist-model]')){e.preventDefault();openArtistProfile(e.target.dataset.artistModel)}});
document.getElementById('collection-grid').addEventListener('click',e=>{const b=e.target.closest('[data-artist-profile]');if(b)openArtistProfile(b.dataset.artistProfile)});
document.getElementById('close-model').addEventListener('click',closeArtistProfile);
document.getElementById('artist-model-modal').addEventListener('click',e=>{if(e.target.id==='artist-model-modal')closeArtistProfile()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeArtistProfile()});
renderArtistArchive();
