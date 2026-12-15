import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';

// OUTCAST procedural 3D artist studies. Each artist has a distinct mesh recipe;
// the SVG archive portraits remain untouched for cards and collection thumbnails.
const PROFILES = {
  'Nettspend': {skin:'#d7aa91',hair:'#d8c6a9',style:'shag',coat:'#34313a',pants:'#17171d',face:'narrow',details:'silver',length:1.42},
  'OsamaSon': {skin:'#895c49',hair:'#201a1b',style:'dreads-blonde',coat:'#17171c',pants:'#111116',face:'strong',details:'gold',length:1.25},
  'Che': {skin:'#986d5c',hair:'#21191b',style:'locs',coat:'#202126',pants:'#111218',face:'long',details:'silver',length:1.35},
  'prettifun': {skin:'#9b6e59',hair:'#d1ae7b',style:'blonde-locs',coat:'#171820',pants:'#15151a',face:'narrow',details:'gold',length:1.18},
  'xaviersobased': {skin:'#b98268',hair:'#171416',style:'afro',coat:'#47734c',pants:'#202126',face:'soft',details:'silver',length:1.0},
  'fakemink': {skin:'#bd927b',hair:'#241b1b',style:'buzz',coat:'#202126',pants:'#17191a',face:'sharp',details:'silver',length:0.10},
  'phreshboyswag': {skin:'#e0bda9',hair:'#30252a',style:'messy',coat:'#d1c2b1',pants:'#262329',face:'soft',details:'silver',length:1.05},
  'Lucy Bedroque': {skin:'#986f61',hair:'#d8d1c5',style:'crop',coat:'#171922',pants:'#111217',face:'narrow',details:'silver',length:0.72}
};
const mat=(color,roughness=.72,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
function mesh(g,m,p,s,r){const o=new THREE.Mesh(g,m);if(p)o.position.set(...p);if(s)o.scale.set(...s);if(r)o.rotation.set(...r);o.castShadow=true;o.receiveShadow=true;return o;}
function sphere(group,m,p,s){const o=mesh(new THREE.SphereGeometry(1,24,18),m,p,s);group.add(o);return o;}
function tube(group,points,r,m){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const o=mesh(new THREE.TubeGeometry(curve,Math.max(12,points.length*5),r,8,false),m);group.add(o);return o;}
function buildCharacter(name){
 const d=PROFILES[name]||PROFILES.Nettspend, root=new THREE.Group();
 const skin=mat(d.skin), hair=mat(d.hair,.88), darkHair=mat('#171316'), cloth=mat(d.coat,.82), pants=mat(d.pants), trim=mat(d.details==='gold'?'#c5a15e':'#c6c6ce',.28,.78), white=mat('#eee9e1'), eye=mat('#171315',.32), lip=mat('#80534e');
 // Body and silhouette
 root.add(mesh(new THREE.CylinderGeometry(.31,.43,.83,24,1),cloth,[0,1.04,0],[1,1,0.72]));
 root.add(mesh(new THREE.CylinderGeometry(.23,.27,.68,20),pants,[0,.31,0],[1,1,.75]));
 root.add(mesh(new THREE.CylinderGeometry(.115,.13,.28,16),skin,[0,1.56,0]));
 for(const side of [-1,1]){
  const arm=mesh(new THREE.CapsuleGeometry(.105,.57,5,12),cloth,[side*.43,1.04,0],[1,1,1],[0,0,-side*.12]);root.add(arm);
  root.add(mesh(new THREE.SphereGeometry(.115,16,12),skin,[side*.45,.62,.01]));
  root.add(mesh(new THREE.BoxGeometry(.24,.09,.16),mat('#111116'),[side*.14,-.12,.03]));
 }
 // Face with artist-specific proportions
 const headScale=d.face==='narrow'?[.34,.49,.30]:d.face==='strong'?[.41,.46,.34]:d.face==='long'?[.36,.51,.31]:d.face==='sharp'?[.36,.46,.32]:[.39,.45,.33];
 sphere(root,skin,[0,2.03,0],headScale);
 for(const side of [-1,1]){
  sphere(root,skin,[side*.355,2.00,0],[.075,.13,.09]);
  sphere(root,white,[side*.135,2.08,.274],[.072,.043,.027]);
  sphere(root,eye,[side*.135,2.08,.298],[.027,.031,.015]);
  tube(root,[[side*.07,2.17,.29],[side*.14,2.19,.30],[side*.21,2.17,.28]],.018,darkHair);
 }
 // Nose, mouth and jaw details
 root.add(mesh(new THREE.ConeGeometry(.055,.18,12),skin,[0,1.99,.31],[.8,1,.65],[Math.PI,0,0]));
 tube(root,[[-.085,1.88,.286],[0,1.865,.30],[.085,1.88,.286]],.014,lip);
 // Hair cap and individual silhouettes
 const capY=2.35;
 if(d.style==='afro'){
  // Dense rounded natural afro: full silhouette, including rear volume.
  sphere(root,hair,[0,2.43,-.015],[.52,.46,.47]);
  for(let i=0;i<112;i++){
   const a=i*2.399, rr=.20+(i%11)*.026;
   const y=2.39+Math.sin(i*1.71)*.31;
   const z=Math.sin(a)*rr;
   sphere(root,hair,[Math.cos(a)*rr,y,z],[.064,.067,.064]);
  }
  // Short irregular curls along the hairline and rear edge.
  for(let i=0;i<34;i++){
   const a=i/34*Math.PI*2;
   sphere(root,hair,[Math.cos(a)*.43,2.39+Math.sin(i*2.1)*.08,Math.sin(a)*.39],[.075,.07,.075]);
  }
 } else {
  sphere(root,hair,[0,2.36,-.015],[d.style==='braids'?.405:.37,.24,d.style==='braids'?.39:.34]);
  if(d.style==='buzz'){
   // Fakemink: very close-cropped buzz cut, not braids or hanging locks.
   // A shallow scalp layer follows the skull and tiny stubble points add texture.
   sphere(root,hair,[0,2.405,-.012],[.355,.105,.292]);
   const stubble=mat('#392b29',.96);
   for(let i=0;i<115;i++){
    const a=i*2.399, rr=.08+(i%13)*.021;
    const x=Math.cos(a)*rr, z=Math.sin(a)*rr*.82;
    const y=2.405+.105*Math.sqrt(Math.max(.05,1-(x/.36)**2-(z/.30)**2));
    sphere(root,stubble,[x,y,z],[.009,.008,.009]);
   }
   // Tight, clean fade at the temples; no strands below the hairline.
   for(const side of [-1,1]) sphere(root,hair,[side*.305,2.315,-.005],[.055,.065,.20]);
  } else if(d.style==='crop'){
   for(let i=0;i<25;i++){const a=i*2.4; sphere(root,hair,[Math.cos(a)*.24,2.49+Math.sin(i)*.035,Math.sin(a)*.22],[.09,.07,.10]);}
  } else if(d.style==='messy'||d.style==='shag'){
   // Top fringe plus a continuous rear curtain, so the back of the head never looks bald.
   for(let i=0;i<34;i++){
    const x=-.39+(i%9)*.097,y=2.42+Math.sin(i*2)*.12,z=.08+(i%4)*.035;
    const lock=mesh(new THREE.ConeGeometry(.072,d.style==='shag'?.52:.34,9),hair,[x,y-.15,z],[1,1,1],[0,0,x*.7]);root.add(lock);
   }
   if(d.style==='shag'){
    // Rear nape mass and layered locks running down the back and both sides.
    sphere(root,hair,[0,2.12,-.235],[.36,.40,.19]);
    for(let i=0;i<25;i++){
     const x=-.34+(i%9)*.085, row=Math.floor(i/9);
     tube(root,[[x*.72,2.39,-.20],[x,2.18,-.30],[x*1.05,1.93-row*.025,-.32],[x*.98,1.70-row*.07,-.29]],.036+(i%3)*.004,hair);
    }
    for(let side of [-1,1])for(let j=0;j<7;j++)tube(root,[[side*.28,2.38,-.04],[side*.39,2.15-j*.018,-.04],[side*.38,1.92-j*.045,.03],[side*.31,1.78-j*.075,.10]],.04,hair);
   } else {
    for(let side of [-1,1])for(let j=0;j<3;j++)tube(root,[[side*.28,2.35,.02],[side*.34,2.15-j*.03,.04],[side*.31,1.98-j*.05,.10]],.035,hair);
   }
  } else {
   const isBraids=d.style==='braids';
   const count=isBraids?38:(d.style==='dreads-blonde'?28:30);
   // Hair cap and locks are distributed around the entire skull circumference,
   // not only the front-facing hemisphere.
   for(let i=0;i<count;i++){
    const a=i/count*Math.PI*2, x=Math.cos(a)*.335,z=Math.sin(a)*.305;
    const len=d.length*(.82+(i%7)*.075);
    const sway=Math.sin(i*1.7)*.045;
    const pts=[[x*.72,2.48,z*.72],[x*1.04,2.24,z*1.06],[x*1.17+sway,1.98-len*.28,z*1.17],[x*1.12+sway,1.68-len*.56,z*1.2]];
    tube(root,pts,isBraids?.041:.047,hair);
    if(isBraids){
     // Raised braid ridges and subtle alternating highlights make each strand read as a braid.
     for(let k=0;k<4;k++){
      const t=.28+k*.17, yy=2.24-t*.72;
      sphere(root,trim,[x*1.08+sway*t,yy,z*1.13],[.026,.027,.026]);
     }
    }
    if(d.style==='dreads-blonde'&&i%3===0)tube(root,pts,.014,mat('#735344'));
   }
   // Braided crown pattern: rows of close-set scalp sections prevent the near-bald look.
   if(isBraids){
    for(let row=0;row<3;row++)for(let j=0;j<9;j++){
     const x=-.27+j*.067,y=2.49-row*.055;
     tube(root,[[x-.035,y-.015,.13],[x,y+.018,.25],[x+.035,y-.015,.13]],.018,mat('#3b2b25'));
    }
    // Long rear braids are deliberately added behind the head for the rear silhouette.
    for(let i=0;i<13;i++){
     const x=-.30+i*.05;
     tube(root,[[x,2.42,-.22],[x*1.08,2.18,-.31],[x*1.10,1.88,-.34],[x*1.05,1.58-(i%4)*.045,-.30]],.039,hair);
    }
   }
  }
 }
 // Clothing signature pieces
 if(name==='fakemink'){
  // Dark jacket draped over the shoulders, as in the supplied reference.
  const jacket=mat('#34343a',.9);
  for(const side of [-1,1]){
   root.add(mesh(new THREE.BoxGeometry(.24,.62,.19),jacket,[side*.39,1.35,-.015],[1,1,1],[0,0,side*.12]));
  }
 }
 if(name==='phreshboyswag'){
  // pale leather lapels and layered chain
  for(const side of [-1,1])root.add(mesh(new THREE.BoxGeometry(.13,.5,.035),white,[side*.13,1.12,.245],[1,1,1],[0,0,side*.35]));
 }
 if(name==='Lucy Bedroque'){
  // dark glasses, white piping, silver buttons, septum ring
  for(const side of [-1,1])root.add(mesh(new THREE.BoxGeometry(.16,.095,.045),mat('#090b12',.18,.25),[side*.135,2.09,.31]));
  tube(root,[[-.035,1.94,.34],[0,1.91,.36],[.035,1.94,.34]],.012,trim);
  for(let y of [1.32,1.16,.99])sphere(root,trim,[0,y,.27],[.025,.025,.018]);
  tube(root,[[-.18,1.48,.25],[0,1.16,.29],[.18,1.48,.25]],.012,trim);
 }
 if(name==='prettifun'||name==='OsamaSon'||name==='Che'){
  tube(root,[[-.22,1.47,.24],[0,1.12,.31],[.22,1.47,.24]],.012,trim);sphere(root,trim,[0,1.13,.32],[.045,.055,.025]);
 }
 if(name==='Nettspend'){
  root.add(mesh(new THREE.BoxGeometry(.46,.22,.025),mat('#29272c'),[0,1.14,.28]));
 }
 // Floor-facing shoes
 for(const side of [-1,1])root.add(mesh(new THREE.BoxGeometry(.24,.11,.38),mat('#0b0b0e'),[side*.15,-.2,.09]));
 root.position.y=.12;
 return root;
}

const active=new Map();
function mount(name,host){
 unmount(host);
 const width=Math.max(1,host.clientWidth),height=Math.max(1,host.clientHeight);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.setSize(width,height);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x100d17,7,15);
 const camera=new THREE.PerspectiveCamera(32,width/height,.1,50);camera.position.set(0,2.35,7.2);camera.lookAt(0,1.25,0);
 scene.add(new THREE.HemisphereLight(0xc9d9ff,0x211522,2.0));
 const key=new THREE.DirectionalLight(0xffe6d0,3.2);key.position.set(-3,6,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);
 const rim=new THREE.PointLight(0xa982ff,28,8);rim.position.set(3,3, -2);scene.add(rim);
 const fill=new THREE.PointLight(0x8dbbff,12,7);fill.position.set(-3,2,3);scene.add(fill);
 const floor=mesh(new THREE.CylinderGeometry(1.25,1.3,.12,64),mat('#25202e',.32,.55),[0,-.12,0]);scene.add(floor);
 const ring=mesh(new THREE.TorusGeometry(1.12,.012,8,80),mat('#a98bd1',.28,.8),[0,-.045,0],[1,1,1],[Math.PI/2,0,0]);scene.add(ring);
 const model=buildCharacter(name);scene.add(model);
 let dragging=false,lastX=0,lastY=0,rx=0,ry=-.16;
 const down=e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture?.(e.pointerId)};
 const move=e=>{if(!dragging)return;ry+=(e.clientX-lastX)*.009;rx=Math.max(-.22,Math.min(.22,rx+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY;model.rotation.set(rx,ry,0)};
 const up=()=>dragging=false;
 renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointermove',move);renderer.domElement.addEventListener('pointerup',up);renderer.domElement.addEventListener('pointercancel',up);
 const reset=()=>{rx=0;ry=-.16;model.rotation.set(rx,ry,0)};
 const resize=()=>{if(!host.isConnected)return;const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};
 const observer=new ResizeObserver(resize);observer.observe(host);
 let frame=0;const animate=()=>{frame=requestAnimationFrame(animate);if(!dragging)model.rotation.y+=.0018;renderer.render(scene,camera)};animate();
 const item={renderer,scene,model,observer,frame,reset,host};active.set(host,item);return item;
}
function unmount(host){const old=active.get(host);if(!old)return;cancelAnimationFrame(old.frame);old.observer.disconnect();old.renderer.dispose();old.renderer.domElement.remove();old.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose();}});active.delete(host);}
window.OUTCAST3D={mount,unmount,reset(host){active.get(host)?.reset();},profiles:Object.keys(PROFILES)};
