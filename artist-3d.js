import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';

/* OUTCAST character system v3.1
 * Eight independent procedural studies. Geometry is deliberately modular so
 * artist-specific sculpting and licensed scan assets can replace parts later.
 * v2.1: neck-length locs, distinct OsamaSon/Che hair silhouettes, OsamaSon white locs.
 */
const PROFILES={
 'Nettspend':{iris:'#7c5365',skin:'#d7aa91',hair:'#d8c6a9',style:'shag',coat:'#34313a',pants:'#17171d',face:'slim',head:[.345,.475,.305],jaw:.83,nose:.92,eye:.94,shoulder:.88,build:.88,length:1.28,metal:'silver',brow:.88,cheek:.91,lip:1.0,ear:1.0},
 'OsamaSon':{iris:'#4b302d',skin:'#895c49',hair:'#21191b',style:'dreads-blonde',coat:'#17191f',pants:'#111116',face:'broad',head:[.405,.46,.34],jaw:1.08,nose:1.12,eye:1.04,shoulder:1.05,build:1.02,length:1.22,metal:'silver',brow:1.08,cheek:1.08,lip:1.08,ear:1.0},
 'Che':{iris:'#392b2c',skin:'#986d5c',hair:'#171416',style:'locs',coat:'#17171c',pants:'#111218',face:'long',head:[.355,.50,.30],jaw:.91,nose:.95,eye:.98,shoulder:.96,build:.92,length:1.30,metal:'silver',brow:1.02,cheek:.94,lip:.96,ear:.96},
 'prettifun':{iris:'#563a35',skin:'#9b6e59',hair:'#d1ae7b',style:'blonde-locs',coat:'#171820',pants:'#15151a',face:'angular',head:[.365,.46,.315],jaw:.94,nose:.96,eye:.94,shoulder:.93,build:.90,length:1.16,metal:'silver',brow:.96,cheek:1.02,lip:1.12,ear:1.0},
 'xaviersobased':{iris:'#49332e',skin:'#b98268',hair:'#171416',style:'afro',coat:'#47734c',pants:'#202126',face:'soft',head:[.385,.455,.325],jaw:.98,nose:1.05,eye:1.08,shoulder:1.0,build:1.02,length:1.0,metal:'silver',brow:.94,cheek:1.04,lip:1.06,ear:1.06},
 'fakemink':{iris:'#5d463e',skin:'#bd927b',hair:'#241b1b',style:'mullet',coat:'#202126',pants:'#17191a',face:'sharp',head:[.37,.465,.32],jaw:1.02,nose:.93,eye:.92,shoulder:1.0,build:.98,length:1.08,metal:'silver',brow:1.12,cheek:.96,lip:.94,ear:1.0},
 'phreshboyswag':{iris:'#6d5149',skin:'#e0bda9',hair:'#30252a',style:'messy',coat:'#d1c2b1',pants:'#262329',face:'soft',head:[.385,.45,.32],jaw:.96,nose:.96,eye:1.07,shoulder:.92,build:.90,length:1.02,metal:'silver',brow:.93,cheek:1.0,lip:1.12,ear:1.0},
 'Lucy Bedroque':{iris:'#44313b',skin:'#986f61',hair:'#241b1c',style:'lucy-locs',coat:'#171922',pants:'#111217',face:'slim',head:[.355,.465,.31],jaw:.88,nose:.94,eye:1.0,shoulder:.94,build:.91,length:.66,metal:'silver',brow:1.0,cheek:.94,lip:1.0,ear:1.0}
};
const M=(c,r=.72,me=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:me});
function add(g,geo,mat,pos=[0,0,0],scale=[1,1,1],rot=[0,0,0]){const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.scale.set(...scale);o.rotation.set(...rot);o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function ball(g,m,p,s,seg=28){return add(g,new THREE.SphereGeometry(1,seg,22),m,p,s);}
function line(g,pts,r,m,radial=9){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));return add(g,new THREE.TubeGeometry(c,Math.max(14,pts.length*7),r,radial,false),m);}
function capsule(g,m,a,b,r1,r2=r1){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const o=add(g,new THREE.CapsuleGeometry((r1+r2)/2,Math.max(.01,v.length()-(r1+r2)),6,12),m,A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o;}
function face(g,d,skin,hair,eyeMat,lip){
 const [hx,hy,hz]=d.head, jaw=d.jaw||1, cheek=d.cheek||1, brow=d.brow||1;
 // Layered cranial mass, tapered lower face and cheek planes.
 ball(g,skin,[0,2.045,0],[hx,hy,hz],40);
 ball(g,skin,[0,1.835,.075],[hx*.77*jaw,.245,hz*.83]);
 ball(g,skin,[0,1.69,.105],[hx*.40*jaw,.105,hz*.66]);
 for(const side of [-1,1]){
  ball(g,skin,[side*hx*.94,2.00,0],[.072*d.ear,.125,.095]);
  ball(g,skin,[side*hx*.70*cheek,1.99,.145],[.105*cheek,.115*cheek,.10]);
  // orbital socket, eye white, iris and sculpted eyelids
  ball(g,M('#68483f',.95),[side*.137*d.eye,2.105,.274],[.094,.067,.028]);
  ball(g,M('#ead8ca',.34),[side*.137*d.eye,2.105,.291],[.073,.043,.025]);
  ball(g,eyeMat,[side*.137*d.eye,2.105,.313],[.034,.032,.014]);
  ball(g,M('#f6e8dc',.25),[side*.124*d.eye,2.117,.326],[.009,.009,.006],12);
  line(g,[[side*.055,2.105,.299],[side*.13,2.145,.307],[side*.215,2.112,.286]],.014,skin);
  line(g,[[side*.065,2.075,.295],[side*.14,2.064,.305],[side*.21,2.082,.285]],.009,skin);
  // Individual brow shape varies per performer.
  line(g,[[side*.055,2.19,.286],[side*.135,2.215+(brow-1)*.055,.30],[side*.225,2.185,.27]],.022* brow,hair);
 }
 // Nasal bridge, tip, alae and nostril shadow, with profile-specific width.
 ball(g,skin,[0,2.015,.305],[.052*d.nose,.155,.066]);
 ball(g,skin,[0,1.925,.354],[.072*d.nose,.052,.075]);
 for(const side of [-1,1]){ball(g,skin,[side*.055*d.nose,1.925,.34],[.035,.029,.045]);ball(g,M('#70483f',.95),[side*.039*d.nose,1.906,.383],[.014,.009,.009],12);}
 // Philtrum and dimensional cupid's bow / lower lip.
 line(g,[[-.085,1.82,.315],[-.04,1.833,.337],[0,1.825,.34],[.04,1.833,.337],[.085,1.82,.315]],.018*(d.lip||1),lip);
 ball(g,lip,[0,1.803,.329],[.072*(d.lip||1),.018,.012],20);
 line(g,[[-.025,1.87,.315],[0,1.85,.326],[.025,1.87,.315]],.008, M('#99695e'));
}

function hairBuild(g,d,hair,accent){
 const style=d.style;
 if(style==='mullet'){
  // Fakemink: close low fade, short textured top and compact back mullet.
  ball(g,hair,[0,2.405,-.012],[.365,.105,.30],36);
  const fade=M('#493735',.98);
  for(let i=0;i<130;i++){const a=i*2.399,rr=.12+(i%13)*.014,x=Math.cos(a)*rr,z=Math.sin(a)*rr*.78;ball(g,fade,[x,2.395+.09*Math.sqrt(Math.max(.04,1-(x/.37)**2-(z/.31)**2)),z],[.006,.007,.006],8);}
  for(let i=0;i<34;i++){const a=i*2.4;ball(g,hair,[Math.cos(a)*.23,2.48+Math.sin(i*1.7)*.035,Math.sin(a)*.20],[.052,.035,.055],12);}
  ball(g,hair,[0,2.20,-.245],[.31,.24,.13]);
  for(let side of [-1,1])for(let j=0;j<4;j++)line(g,[[side*.25,2.36,-.12],[side*.30,2.19-j*.015,-.24],[side*.27,2.04-j*.035,-.31]],.025,hair);
  return;
 }
 if(style==='lucy-locs'){
  // Lucy Bedroque: dark locs with a few warm light tips, framing the face.
  ball(g,hair,[0,2.40,-.01],[.37,.19,.32],32);
  for(let i=0;i<26;i++){const a=i/26*Math.PI*2,x=Math.cos(a)*.30,z=Math.sin(a)*.27;
   const pts=[[x*.65,2.47,z*.65],[x,2.28,z],[x*1.04,2.08,z*1.08],[x*1.02,1.91,z*1.10]];
   line(g,pts,.034,hair,9);
   if([2,7,13,19,23].includes(i))line(g,[pts[2],pts[3]],.033,M('#b8a18e',.86),8);
  }
  return;
 }
 if(style==='afro'){
  ball(g,hair,[0,2.42,-.01],[.49,.405,.445],40);
  for(let i=0;i<280;i++){const a=i*2.399, y=2.40+Math.sin(i*1.71)*.31, rr=.15+(i%19)*.018;const x=Math.cos(a)*rr,z=Math.sin(a)*rr;ball(g,hair,[x,y,z],[.031,.034,.032],12);if(i%3===0)ball(g,M('#3a2926',.92),[x+.012,y+.018,z+.012],[.009,.010,.009],8);}
  return;
 }
 if(style==='buzz'){
  // Close crop hugs skull; hairline is high and temples stay exposed.
  ball(g,hair,[0,2.405,-.012],[.356,.095,.292],32);
  const stubble=M('#3c2d2b',.98);for(let i=0;i<180;i++){const a=i*2.399,rr=.07+(i%17)*.017,x=Math.cos(a)*rr,z=Math.sin(a)*rr*.8,y=2.405+.095*Math.sqrt(Math.max(.04,1-(x/.36)**2-(z/.30)**2));ball(g,stubble,[x,y,z],[.006,.007,.006],8);}
  for(const s of [-1,1])ball(g,hair,[s*.305,2.32,-.005],[.047,.052,.18],16);return;
 }
 ball(g,hair,[0,2.37,-.012],[style==='crop'?.37:.38,.235,.34]);
 if(style==='crop'){
  for(let i=0;i<42;i++){const a=i*2.4;ball(g,hair,[Math.cos(a)*.26,2.49+Math.sin(i*1.7)*.035,Math.sin(a)*.23],[.065,.055,.07],12);}return;
 }
 if(style==='shag'||style==='messy'){
  // crown clumps, fringe and a full rear nape mass
  for(let i=0;i<48;i++){const x=-.39+(i%12)*.071,y=2.43+Math.sin(i*1.8)*.10,z=.10+(i%5)*.035;line(g,[[x*.65,2.48,-.04],[x,2.36,z],[x*1.08,2.18,z+.08],[x*1.1,2.02+(i%3)*.035,z+.10]],.032+(i%3)*.004,hair);}
  ball(g,hair,[0,2.14,-.235],[.37,.39,.19]);
  for(let i=0;i<24;i++){const x=-.34+(i%8)*.095,y=2.39-Math.floor(i/8)*.105;ball(g,hair,[x,y,.17],[.055,.065,.05],12);}
  ball(g,M('#6d5547',.96),[0,2.49,-.015],[.31,.055,.27]); // darker root depth
  for(let i=0;i<36;i++){const x=-.35+(i%12)*.064,row=Math.floor(i/12);line(g,[[x*.7,2.39,-.20],[x,2.18,-.30],[x*1.04,1.94-row*.035,-.33],[x*.98,1.72-row*.06,-.30]],.029+(i%4)*.004,hair);}
  for(const s of [-1,1])for(let j=0;j<8;j++)line(g,[[s*.27,2.39,-.03],[s*.39,2.18-j*.012,-.06],[s*.37,1.97-j*.04,.02],[s*.29,1.80-j*.065,.10]],.032,hair);
  return;
 }
 // Locs / dreads: all hanging strands stop at the top of the neck.
 // OsamaSon has thicker, freer-form locs; Che has finer, more orderly,
 // slightly side-parted locs so the two silhouettes cannot read as one model.
 const isOsama=style==='dreads-blonde';
 const isPretti=style==='blonde-locs';
 const count=isOsama?38:(isPretti?34:30);
 const endY=1.735; // neck begins at y=1.715; leave a tiny natural clearance
 for(let i=0;i<count;i++){
  const a=i/count*Math.PI*2+(isOsama?0:.10);
  let x=Math.cos(a)* (isOsama?.335:.325), z=Math.sin(a)*(isOsama?.30:.292);
  // Che's part and distribution are deliberately asymmetric, with a tighter
  // swept-back crown; OsamaSon keeps a fuller, more irregular crown.
  if(!isOsama){x+=.035*Math.sin(a*2);z-=.018;}
  const sway=Math.sin(i*1.7+(isOsama?0:.8))*(isOsama?.052:.026);
  const endX=x*(isOsama?1.12:1.04)+sway;
  const endZ=z*(isOsama?1.16:1.10);
  const thickness=isOsama?.046:(isPretti?.037:.032);
  const pts=[
   [x*.52,2.49,z*.52],
   [x,2.29,z],
   [x*1.08+sway*.35,2.08,z*1.06],
   [endX*.98,1.91,endZ],
   [endX,endY+Math.sin(i*1.3)*.012,endZ]
  ];
  line(g,pts,thickness,hair,12);
  ball(g,hair,[endX,endY+Math.sin(i*1.3)*.012,endZ],[thickness*.82,thickness*.9,thickness*.82],12);
  // OsamaSon's signature pale/white locs: only four clearly readable strands,
  // not a repeated highlight on every few locs.
  if(isOsama && [3,12,22,31].includes(i)){
   const white=M('#eee9df',.72);
   line(g,pts,.014,white,8);
  }
  // Che's finer locs have restrained, low-contrast strand definition.
  if(!isOsama && i%5===1){
   line(g,pts,.007,M('#4a3733',.9),7);
  }
 }
 // Rear row follows the same neck-level limit; no strands hang over the torso.
 for(let i=0;i<(isOsama?13:(isPretti?12:11));i++){
  const x=-.30+i*(isOsama?.05:.055);
  const sway=Math.sin(i*1.4)*(isOsama?.035:.018);
  const pts=[
   [x,2.44,-.22],
   [x*1.04,2.19,-.32],
   [x*1.08+sway,1.98,-.35],
   [x*1.06+sway,1.84,-.34],
   [x*1.04+sway,endY,-.31]
  ];
  line(g,pts,isOsama?.036:(isPretti?.030:.026),hair,8);
  if(isOsama && [2,8,11].includes(i))line(g,pts,.012,M('#eee9df',.72),7);
 }

}

/* Fine sculpt pass: layered facial, hair, tailoring and sneaker details. */
function addSculptDetails(root,d,name,skin,hair,cloth,pants,metal){
 const stitch=M('#a9a0a0',.9),shadow=M('#59413b',.98),highlight=M('#f0d7c8',.48),dark=M('#111116',.9);
 // Sculpted ears, inner ear folds, cheek freckles and subtle under-eye accents.
 for(const side of [-1,1]){
  line(root,[[side*.315,2.035,.035],[side*.365,2.075,.045],[side*.385,2.015,.055],[side*.35,1.965,.065]],.012,shadow,7);
  line(root,[[side*.325,2.025,.075],[side*.35,2.04,.082],[side*.36,2.005,.082]],.008,highlight,7);
  // Delicate lower eyelid highlight adds depth without changing eye placement.
  line(root,[[side*.075,2.073,.315],[side*.14,2.055,.33],[side*.205,2.076,.306]],.006,highlight,7);
 }
 // Face-specific tiny details and facial hair / beauty marks.
 if(name==='Nettspend'){
  for(let i=0;i<5;i++)ball(root,shadow,[-.17+i*.018,1.91+(i%2)*.018,.318],[.006,.006,.004],8);
  line(root,[[-.10,1.78,.319],[0,1.765,.333],[.10,1.78,.319]],.006,shadow,7);
 }else if(name==='OsamaSon'){
  ball(root,shadow,[.20,1.91,.292],[.014,.009,.006],10);
  const stud=new THREE.Mesh(new THREE.TorusGeometry(.025,.006,8,18),metal);stud.position.set(-.37,1.99,.055);stud.rotation.y=Math.PI/2;root.add(stud);
 }else if(name==='Che'){
  line(root,[[-.09,1.79,.321],[0,1.775,.337],[.09,1.79,.321]],.007,shadow,7);
 }else if(name==='prettifun'){
  for(let i=0;i<3;i++)ball(root,metal,[.36,2.00-i*.035,.035],[.012,.012,.012],10);
 }else if(name==='fakemink'){
  line(root,[[-.17,1.80,.31],[0,1.79,.33],[.17,1.80,.31]],.006,shadow,7);
 }else if(name==='phreshboyswag'){
  ball(root,highlight,[-.18,1.91,.307],[.009,.009,.005],8);
 }
 // Tailoring: raised collar, double-stitched seams, pocket flaps, cuff ribs.
 for(const side of [-1,1]){
  line(root,[[side*.09,1.49,.238],[side*.16,1.43,.272],[side*.24,1.39,.23]],.014,cloth,8);
  line(root,[[side*.285,1.31,.205],[side*.30,1.12,.224],[side*.27,.94,.20]],.006,stitch,7);
  for(let k=0;k<3;k++)line(root,[[side*.44,.67+k*.018,.08],[side*.51,.67+k*.018,.08]],.006,stitch,6);
 }
 // Front closure, pocket construction and garment folds.
 line(root,[[0,1.43,.265],[0,1.12,.292],[0,.91,.245]],.009,stitch,7);
 for(const side of [-1,1]){
  const pocket=add(root,new THREE.BoxGeometry(.115,.12,.018),cloth,[side*.19,1.02,.246],[1,1,1],[0,0,-side*.08]);
  line(root,[[side*.135,1.08,.258],[side*.19,1.08,.262],[side*.245,1.08,.258]],.006,stitch,7);
  // Natural fabric fold ridges on sleeve and trouser knee.
  line(root,[[side*.35,1.22,.13],[side*.39,1.16,.16],[side*.43,1.10,.14]],.008,stitch,7);
  line(root,[[side*.13,.57,.09],[side*.17,.53,.105],[side*.21,.56,.09]],.009,stitch,7);
 }
 // Trouser side piping and ankle cuffs.
 for(const side of [-1,1]){
  line(root,[[side*.27,.78,.02],[side*.275,.54,.035],[side*.22,.28,.05]],.008,stitch,7);
  line(root,[[side*.09,.20,.035],[side*.16,.18,.045],[side*.23,.20,.035]],.012,pants,8);
 }
 // Shoe panels, heel counter, toe cap and side emblem-like abstract detail.
 const soleLine=M('#f5eee7',.56);
 for(const side of [-1,1]){
  line(root,[[side*.04,.12,.29],[side*.16,.13,.31],[side*.27,.12,.28]],.009,soleLine,7);
  line(root,[[side*.045,.19,-.12],[side*.16,.205,-.13],[side*.27,.19,-.10]],.008,metal,7);
  for(let n=0;n<3;n++)line(root,[[side*.27,.055,-.02+n*.06],[side*.28,.055,.01+n*.06]],.006,dark,6);
 }
 // Material breakup: subtle matte panels keep the toy from reading as one plastic shell.
 const matteFabric=M(d.coat,.96),rib=M(d.coat,.82);
 for(const side of [-1,1]){
  add(root,new THREE.BoxGeometry(.018,.40,.012),rib,[side*.295,1.15,.236]);
 }
}

function buildCharacter(name){
 const d=PROFILES[name]||PROFILES.Nettspend,root=new THREE.Group();
 const skin=M(d.skin,.52),hair=M(d.hair,.78),accent=M(d.style==='dreads-blonde'?'#d7c09a':'#a98a69',.85),cloth=M(d.coat,.86),pants=M(d.pants,.9),seam=M('#77717a',.78),metal=M(d.metal==='gold'?'#c5a15e':'#c6c8d0',.24,.82),eye=M(d.iris||'#171316',.24,.02),lip=M('#87564f',.8),shoe=M('#111116',.8);
 // torso, neck and shoulder/chest volumes
 const sh=d.shoulder,b=d.build;
 add(root,new THREE.CapsuleGeometry(.29*b,.43*b,7,18),cloth,[0,1.12,0],[1.18*sh,1.05,.78]);
 ball(root,cloth,[0,1.40,0],[.37*sh,.22,.28]);
 add(root,new THREE.CylinderGeometry(.115,.13,.25,20),skin,[0,1.59,0]);
 // lower body and separated legs
 add(root,new THREE.CylinderGeometry(.245*b,.27*b,.31,24),pants,[0,.70,0],[1,1,.78]);
 for(const s of [-1,1]){
  capsule(root,cloth,[s*.145,.66,0],[s*.16,.18,0],.115,.09);
  ball(root,cloth,[s*.16,.19,0],[.105,.13,.11]);
  // Chunky collector-toy sneaker: layered sole, rounded toe, heel and lacing.
  const sneaker=M(d.shoe||d.coat,.48,.04),sole=M('#e7e1dc',.58,.02),rubber=M('#bcb5b0',.72);
  add(root,new THREE.BoxGeometry(.255,.075,.405),sole,[s*.16,.035,.105]);
  add(root,new THREE.BoxGeometry(.245,.035,.392),rubber,[s*.16,.012,.105]);
  ball(root,sneaker,[s*.16,.105,.145],[.133,.092,.225],24);
  ball(root,sneaker,[s*.16,.105,-.075],[.119,.09,.13],20);
  add(root,new THREE.BoxGeometry(.19,.035,.19),M('#d9d1ca',.68),[s*.16,.185,.055],[1,1,1],[0,0,-s*.05]);
  for(let lace=0;lace<4;lace++){
   const yy=.19-lace*.018, zz=.13-lace*.045;
   line(root,[[s*.105,yy,zz],[s*.16,yy+.018,zz+.025],[s*.215,yy,zz]],.009,sole,7);
  }
  for(const side of [-1,1])for(let eyelet=0;eyelet<3;eyelet++)ball(root,metal,[s*.16+side*.075,.19-eyelet*.022,.14-eyelet*.045],[.009,.009,.009],8);
  line(root,[[s*.16,.19,.16],[s*.16,.205,.21],[s*.16,.19,.25]],.009,sole,7);
  // sleeves and anatomically separate forearms
  capsule(root,cloth,[s*.34,1.39,0],[s*.47,.91,.025],.105,.085);
  capsule(root,skin,[s*.47,.91,.025],[s*.49,.57,.055],.073,.058);
  ball(root,skin,[s*.49,.53,.07],[.073,.09,.055]);
  // thumb and four individually modelled fingers
  for(let f=0;f<4;f++){const x=s*(.455+(f-1.5)*.027);capsule(root,skin,[x,.50,.08],[x+s*(f===0?.005:0),.385-(f%2)*.018,.09],.014,.011);}
  capsule(root,skin,[s*.435,.52,.09],[s*.39,.445,.13],.018,.014);
 }
 // outerwear details: front panels, collar, seams, cuff geometry
 for(const s of [-1,1]){
  add(root,new THREE.BoxGeometry(.16,.60,.035),cloth,[s*.125,1.12,.235],[1,1,1],[0,0,-s*.07]);
  line(root,[[s*.27,1.38,.22],[s*.31,1.10,.235],[s*.27,.86,.20]],.008,seam);
  add(root,new THREE.CylinderGeometry(.09,.09,.07,16),cloth,[s*.47,.62,.03]);
 }
 face(root,d,skin,hair,eye,lip);
 hairBuild(root,d,hair,accent);
 addSculptDetails(root,d,name,skin,hair,cloth,pants,metal);
 // Premium designer-toy sculpt pass: enlarge the cranial silhouette and
 // facial features while retaining each profile's individual geometry.
 root.children.forEach(o=>{
  if(o.position.y>1.72 && o.position.y<2.58){
   o.scale.x*=1.075; o.scale.y*=1.055; o.scale.z*=1.055;
  }
  if(o.position.y>2.02 && o.position.y<2.19 && o.position.z>.25){
   o.scale.x*=1.13; o.scale.y*=1.10;
  }
 });
 // Artist-specific silhouettes and garment construction; avoid one shared outfit.
 if(name==='Nettspend'){
  const puffer=M('#292832',.72);for(const y of [1.48,1.34,1.19,1.04])line(root,[[-.31,y,.18],[0,y-.025,.255],[.31,y,.18]],.012,seam);
  add(root,new THREE.BoxGeometry(.08,.30,.035),M('#b8b2aa',.35,.35),[.25,1.29,.245]);
 }
 if(name==='OsamaSon'){
  const dark=M('#0d0e13',.9);for(const side of [-1,1]){add(root,new THREE.BoxGeometry(.09,.46,.04),dark,[side*.245,1.22,.245]);}
  line(root,[[-.23,1.47,.26],[0,1.10,.32],[.23,1.47,.26]],.018,metal);
 }
 if(name==='Che'){
  // Black stagewear with a pale fur collar, echoing the Rest In Bass era.
  const fur=M('#d8d0c7',.96);for(const side of [-1,1]){capsule(root,fur,[side*.24,1.48,.19],[side*.12,1.30,.285],.075,.055);}
  const dark=M('#0c0d12',.9);add(root,new THREE.BoxGeometry(.36,.055,.025),dark,[0,1.48,.27]);
 }
 if(name==='prettifun'){
  // Black sleeveless harness over the torso, matching editorial styling.
  const strap=M('#090a0d',.62);for(const side of [-1,1]){line(root,[[side*.28,1.46,.17],[side*.19,1.22,.27],[side*.25,.94,.18]],.027,strap);}
  line(root,[[-.25,1.20,.26],[0,1.17,.30],[.25,1.20,.26]],.018,metal);
 }
 if(name==='xaviersobased'){
  // Relaxed green skatewear with a hood and drawcords.
  const hood=M('#355d3d',.9);ball(root,hood,[0,1.48,-.10],[.27,.20,.16]);
  for(const side of [-1,1]){line(root,[[side*.10,1.38,.26],[side*.08,1.13,.30],[side*.10,1.02,.29]],.009,M('#c9c4b8',.8));}
 }
 if(name==='phreshboyswag'){
  const cream=M('#e4d8c8',.92);for(const side of [-1,1]){line(root,[[side*.29,1.42,.18],[side*.33,1.14,.20],[side*.29,.91,.17]],.012,cream);}
 }
 if(name==='Lucy Bedroque'){
  const leather=M('#090b10',.32,.16);for(const side of [-1,1]){line(root,[[side*.30,1.43,.19],[side*.34,1.12,.22],[side*.29,.89,.18]],.014,leather);}
  line(root,[[0,1.43,.27],[0,1.08,.285]],.012,metal);
 }
 // signature accessories and material-specific geometry
 // Signature facial details and small identity cues, kept as separate geometry.
 if(name==='fakemink'){
  // eyebrow slit and fine silver hoop; grill is only a restrained tooth glint.
  line(root,[[.13,2.205,.305],[.17,2.19,.30]],.009,M('#d9c8b7',.42));
  const hoop=new THREE.Mesh(new THREE.TorusGeometry(.025,.006,8,24),metal);hoop.position.set(.075,1.925,.395);hoop.rotation.x=.25;root.add(hoop);
 }
 if(name==='prettifun'){
  const hoop=new THREE.Mesh(new THREE.TorusGeometry(.026,.006,8,24),metal);hoop.position.set(0,1.89,.394);root.add(hoop);
 }
 if(name==='Lucy Bedroque'){
  const hoop=new THREE.Mesh(new THREE.TorusGeometry(.023,.006,8,24),metal);hoop.position.set(0,1.91,.397);root.add(hoop);
 }
 if(name==='phreshboyswag'){
  const stud=ball(root,metal,[.205,2.105,.315],[.018,.018,.012],12);
 }
 if(name==='Lucy Bedroque'){
  for(const s of [-1,1]){add(root,new THREE.BoxGeometry(.17,.105,.055),M('#080b12',.16,.22),[s*.14,2.105,.315]);line(root,[[s*.055,2.16,.31],[s*.14,2.17,.32],[s*.225,2.15,.30]],.012,metal);}
  line(root,[[-.055,2.11,.31],[0,2.12,.35],[.055,2.11,.31]],.009,metal);
 }
 if(['OsamaSon','Che','prettifun'].includes(name)){line(root,[[-.21,1.48,.24],[0,1.13,.31],[.21,1.48,.24]],.012,metal);ball(root,metal,[0,1.13,.32],[.045,.055,.025]);}
 if(name==='Nettspend'){line(root,[[-.19,1.48,.25],[0,1.18,.31],[.19,1.48,.25]],.012,metal);ball(root,metal,[0,1.19,.32],[.025,.045,.02]);}
 if(name==='fakemink'){
  // dark jacket draped over shoulders, with lapels and a plain black tee
  const jacket=M('#303039',.92);for(const s of [-1,1]){add(root,new THREE.BoxGeometry(.22,.62,.19),jacket,[s*.36,1.34,-.01],[1,1,1],[0,0,s*.12]);add(root,new THREE.BoxGeometry(.11,.43,.045),jacket,[s*.14,1.16,.27],[1,1,1],[0,0,-s*.22]);}
 }
 if(name==='phreshboyswag'){for(const s of [-1,1])add(root,new THREE.BoxGeometry(.12,.48,.045),M('#e8dfd3',.9),[s*.14,1.13,.27],[1,1,1],[0,0,s*.30]);}
 // waist seam and subtle clothing hardware
 line(root,[[-.23,.84,.19],[0,.82,.22],[.23,.84,.19]],.009,seam);
 root.position.y=.12;return root;
}

/* OUTCAST Designer Vinyl Toy v1 — bespoke sculpts for Nettspend + OsamaSon.
   Purpose-built toy proportions, layered facial forms, individual hair systems,
   tailored streetwear, oversized sneakers and separate material families. */
function buildDesignerToy(name){
 const nett=name==='Nettspend';
 const root=new THREE.Group();
 const skin=M(nett?'#e4bda9':'#895b49',.58), skinShade=M(nett?'#c99682':'#684235',.82);
 const hair=M(nett?'#d8c49e':'#21191a',.78), hairLight=M(nett?'#eee0c2':'#c6a06b',.72), hairRoot=M(nett?'#79624f':'#100f12',.9);
 const cloth=M(nett?'#28262d':'#17171d',.88), cloth2=M(nett?'#48414a':'#6d2028',.8), pants=M(nett?'#24232a':'#17171b',.94);
 const seam=M(nett?'#77717a':'#8c7776',.82), silver=M('#d8d9df',.22,.86), silverDark=M('#777b86',.32,.8);
 const white=M('#f4eee8',.35), sole=M('#e9e3dc',.48), rubber=M('#a8a2a0',.72), eyeWhite=M('#fff0e8',.24), iris=M(nett?'#71909a':'#59382d',.26,.04), pupil=M('#171316',.16);
 // Compact vinyl-figure body: head is deliberately oversized and limbs shortened.
 // Shoes and garments are independent meshes to avoid a single-shell appearance.
 ball(root,skin,[0,1.98,0],[.49,.53,.405],48);
 ball(root,skin,[0,1.77,.065],[.405,.285,.34],40);
 for(const s of [-1,1]){
  ball(root,skin,[s*.455,1.99,.005],[.095,.145,.105],24);
  ball(root,skinShade,[s*.472,1.99,.075],[.047,.078,.035],20);
  // Eyes: recessed socket, sclera, iris, pupil, catchlights and sculpted lids.
  ball(root,skinShade,[s*.174,2.075,.345],[.142,.112,.060],32);
  ball(root,eyeWhite,[s*.174,2.079,.382],[.125,.091,.050],32);
  ball(root,iris,[s*.174,2.073,.423],[.065,.069,.027],28);
  ball(root,pupil,[s*.174,2.071,.445],[.035,.044,.014],22);
  ball(root,white,[s*.151,2.101,.459],[.018,.021,.009],12);
  line(root,[[s*.045,2.104,.405],[s*.13,2.157,.421],[s*.235,2.15,.402],[s*.292,2.105,.37]],.022,skin,10);
  line(root,[[s*.06,2.025,.408],[s*.17,2.009,.425],[s*.275,2.035,.39]],.012,skinShade,8);
  // Full, soft vinyl brows.
  line(root,[[s*.065,2.225,.365],[s*.16,2.255,.382],[s*.27,2.225,.35]],.033,hairRoot,10);
 }
 // Nose, nostrils, philtrum and lips are individually sculpted.
 ball(root,skin,[0,1.995,.405],[.066,.105,.075],28);
 ball(root,skin,[0,1.947,.438],[.09,.055,.07],28);
 for(const s of [-1,1])ball(root,skinShade,[s*.052,1.925,.471],[.018,.011,.009],12);
 line(root,[[-.067,1.84,.393],[-.027,1.855,.42],[0,1.846,.426],[.027,1.855,.42],[.067,1.84,.393]],.014,skinShade,8);
 ball(root,M(nett?'#a56f69':'#74483f',.76),[0,1.819,.405],[.071,.021,.018],20);
 // Neck and oversized designer jacket / tee layers.
 add(root,new THREE.CylinderGeometry(.13,.145,.22,24),skin,[0,1.49,0]);
 ball(root,cloth,[0,1.20,0],[.405,.39,.285],36);
 ball(root,cloth2,[0,1.43,.015],[.405,.12,.29],32);
 // Jacket front panels, lapels, cuffs, seams and pockets.
 for(const s of [-1,1]){
  add(root,new THREE.BoxGeometry(.205,.48,.075),cloth2,[s*.135,1.20,.263],[1,1,1],[0,0,-s*.10]);
  line(root,[[s*.035,1.43,.30],[s*.15,1.28,.335],[s*.245,1.06,.29]],.025,seam,9);
  line(root,[[s*.25,1.34,.235],[s*.29,1.15,.255],[s*.25,1.00,.24]],.009,silverDark,7);
  add(root,new THREE.BoxGeometry(.12,.115,.025),cloth,[s*.22,1.08,.302],[1,1,1],[0,0,-s*.06]);
  line(root,[[s*.16,1.135,.32],[s*.22,1.135,.325],[s*.28,1.13,.31]],.007,seam,7);
  // Short toy arms with separate hands and cuff rings.
  capsule(root,cloth,[s*.34,1.37,0],[s*.48,1.02,.04],.125,.105);
  capsule(root,skin,[s*.48,1.02,.04],[s*.50,.82,.09],.082,.071);
  ball(root,skin,[s*.505,.79,.105],[.095,.085,.075],24);
  for(let f=0;f<4;f++)capsule(root,skin,[s*(.46+f*.025),.80,.145],[s*(.46+f*.025),.715-(f%2)*.012,.15],.018,.014);
  capsule(root,skin,[s*.46,.80,.15],[s*.415,.745,.18],.022,.016);
  add(root,new THREE.CylinderGeometry(.113,.113,.065,24),cloth2,[s*.48,1.015,.04]);
 }
 // Loose toy trousers with visible folds and separate legs.
 ball(root,pants,[0,.82,0],[.36,.22,.255],32);
 for(const s of [-1,1]){
  capsule(root,pants,[s*.16,.82,0],[s*.18,.32,.005],.145,.112);
  for(let k=0;k<3;k++)line(root,[[s*.08,.59-k*.045,.105],[s*.16,.56-k*.045,.135],[s*.23,.59-k*.045,.10]],.012,seam,7);
  // Chunky premium sneakers: sole stack, toe shell, heel, tongue and laces.
  add(root,new THREE.BoxGeometry(.32,.09,.46),rubber,[s*.18,.135,.105]);
  add(root,new THREE.BoxGeometry(.325,.065,.465),sole,[s*.18,.185,.105]);
  ball(root,nett?M('#292832',.5):M('#242329',.48),[s*.18,.285,.17],[.17,.145,.255],32);
  ball(root,nett?M('#39343e',.58):M('#70262d',.55),[s*.18,.27,-.095],[.15,.125,.14],28);
  add(root,new THREE.BoxGeometry(.19,.035,.20),cloth2,[s*.18,.405,.055],[1,1,1],[0,0,-s*.06]);
  for(let l=0;l<5;l++)line(root,[[s*.105,.425-l*.025,.17-l*.047],[s*.18,.443-l*.025,.19-l*.047],[s*.255,.425-l*.025,.17-l*.047]],.012,white,7);
  line(root,[[s*.04,.19,-.12],[s*.18,.205,-.13],[s*.31,.19,-.10]],.009,silverDark,7);
 }
 // Head silhouette / hair. Nett: shaggy, chin-to-shoulder blonde layers with darker roots.
 if(nett){
  ball(root,hairRoot,[0,2.405,-.025],[.43,.235,.36],40);
  ball(root,hair,[0,2.405,-.005],[.435,.22,.36],40);
  // Distinct crown clumps, fringe and long side/back locks, not a helmet shell.
  for(let i=0;i<34;i++){
   const a=i/34*Math.PI*2, x=Math.cos(a)*.34, z=Math.sin(a)*.30;
   const pts=[[x*.45,2.53,z*.45],[x*.82,2.43,z*.82],[x,2.27,z],[x*1.04,2.10,z*1.03]];
   line(root,pts,.052,hair,11);
  }
  for(let i=0;i<19;i++){
   const x=-.36+i*.04, y=2.49+Math.sin(i*1.7)*.035;
   line(root,[[x*.5,y,.16],[x,y-.08,.31],[x*.98,y-.24,.37],[x*.91,y-.42,.34]],.045+(i%3)*.004,hair,10);
  }
  for(const s of [-1,1])for(let j=0;j<7;j++){
   const x=s*(.31+(j%2)*.035), yy=2.39-j*.035;
   line(root,[[s*.29,yy,-.01],[x,2.20-j*.012,-.10],[s*(.38+(j%3)*.018),1.99-j*.025,-.12],[s*(.34+(j%2)*.025),1.82-j*.018,-.06]],.044,hair,10);
  }
  // Fine dark roots and a restrained black underlayer create the two-tone read.
  for(let i=0;i<15;i++){const x=-.29+i*.041;line(root,[[x*.6,2.58,-.01],[x,2.51,.10],[x*1.03,2.43,.22]],.014,hairRoot,7);}
 }else{
  // OsamaSon: thick shoulder-length locs, dark base, selected blonde locs.
  ball(root,hair,[0,2.405,-.015],[.445,.25,.37],40);
  for(let i=0;i<42;i++){
   const a=i/42*Math.PI*2, x=Math.cos(a)*.35, z=Math.sin(a)*.31;
   const sway=Math.sin(i*1.73)*.045;
   const pts=[[x*.5,2.55,z*.5],[x,2.34,z],[x*1.05+sway,2.12,z*1.04],[x*1.10+sway,1.91,z*1.12],[x*1.06+sway,1.77,z*1.10]];
   const pale=[4,13,23,34,38].includes(i);
   line(root,pts,pale?.049:.052,pale?hairLight:hair,12);
   ball(root,pale?hairLight:hair,pts[4],[.041,.047,.041],14);
  }
  // Rear loc row adds a complete 360-degree silhouette.
  for(let i=0;i<16;i++){
   const x=-.34+i*.045, pale=[2,10,14].includes(i);
   line(root,[[x,2.48,-.22],[x*1.05,2.24,-.34],[x*1.08,1.98,-.38],[x*1.03,1.78,-.34]],.043,pale?hairLight:hair,10);
  }
 }
 // Artist-specific jewelry, built as real geometry with layered chain curves.
 const chainY=nett?1.49:1.50;
 for(let row=0;row<(nett?2:3);row++){
  const w=.245-row*.018, drop=.18+row*.055;
  line(root,[[-w,chainY,.275],[ -w*.72,chainY-drop*.65,.33],[0,chainY-drop,.35],[w*.72,chainY-drop*.65,.33],[w,chainY,.275]],.012-row*.001,silver,9);
 }
 if(nett){
  const pendant=new THREE.Mesh(new THREE.OctahedronGeometry(.055,1),silver);pendant.position.set(0,1.20,.365);pendant.scale.set(.75,1.15,.42);root.add(pendant);
  // Tiny ear hoops and subtle rings.
  for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.TorusGeometry(.045,.009,8,24),silver);e.position.set(s*.49,1.98,.065);e.rotation.y=Math.PI/2;root.add(e);}
 }else{
  const pendant=new THREE.Mesh(new THREE.TorusKnotGeometry(.055,.014,48,8,2,3),silver);pendant.position.set(0,1.17,.37);pendant.scale.set(1,.9,.5);root.add(pendant);
  for(const s of [-1,1]){const stud=ball(root,silver,[s*.49,1.99,.075],[.025,.025,.018],14);}
 }
 // Sculpted collar / hood seam and subtle stitching.
 line(root,[[-.22,1.49,.18],[0,1.55,.28],[.22,1.49,.18]],.025,cloth2,10);
 for(const s of [-1,1]){
  line(root,[[s*.27,1.36,.24],[s*.30,1.14,.27],[s*.26,.98,.22]],.008,seam,7);
 }
 root.scale.set(1.0,1.0,1.0);root.position.y=.02;
 root.userData.designerToy=true;root.userData.artist=name;
 return root;
}

const active=new Map();
function mount(name,host){unmount(host);const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setSize(w,h);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x100d17,8,18);const camera=new THREE.PerspectiveCamera(31,w/h,.1,60);let distance=6.75;camera.position.set(0,2.42,distance);camera.lookAt(0,1.28,0);
 scene.add(new THREE.HemisphereLight(0xd9e4ff,0x211522,2.0));const key=new THREE.DirectionalLight(0xffe6d0,3.0);key.position.set(-3,6,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);const rim=new THREE.PointLight(0xa982ff,25,9);rim.position.set(3,3,-2);scene.add(rim);const fill=new THREE.PointLight(0x8dbbff,10,8);fill.position.set(-3,2,3);scene.add(fill);
 const floor=add(scene,new THREE.CylinderGeometry(1.25,1.3,.12,64),M('#25202e',.32,.55),[0,-.12,0]);add(scene,new THREE.TorusGeometry(1.12,.012,8,80),M('#a98bd1',.28,.8),[0,-.045,0],[1,1,1],[Math.PI/2,0,0]);const model=(name==='Nettspend'||name==='OsamaSon')?buildDesignerToy(name):buildCharacter(name);scene.add(model);
 let dragging=false,lastX=0,lastY=0,rx=0,ry=-.16,pinch=0;const canvas=renderer.domElement;
 const down=e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture?.(e.pointerId)};
 const move=e=>{if(!dragging)return;ry+=(e.clientX-lastX)*.009;rx=Math.max(-.28,Math.min(.28,rx+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY;model.rotation.set(rx,ry,0)};const up=()=>dragging=false;
 const wheel=e=>{e.preventDefault();distance=THREE.MathUtils.clamp(distance+Math.sign(e.deltaY)*.38,5.1,9.2);camera.position.z=distance;};
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('wheel',wheel,{passive:false});
 const reset=()=>{rx=0;ry=-.16;distance=6.75;camera.position.set(0,2.42,distance);camera.lookAt(0,1.28,0);model.rotation.set(0,ry,0)};
 const controls=document.createElement('div');controls.className='outcast-3d-controls';controls.innerHTML='<button type="button" aria-label="Уменьшить" data-zoom="in">−</button><button type="button" aria-label="Сбросить камеру" data-reset="1">↺</button><button type="button" aria-label="Увеличить" data-zoom="out">+</button>';host.appendChild(controls);
 const click=e=>{if(e.target.dataset.reset){reset();return;}if(e.target.dataset.zoom){distance=THREE.MathUtils.clamp(distance+(e.target.dataset.zoom==='out'?.55:-.55),5.1,9.2);camera.position.z=distance;}};controls.addEventListener('click',click);
 const resize=()=>{if(!host.isConnected)return;const ww=Math.max(1,host.clientWidth),hh=Math.max(1,host.clientHeight);camera.aspect=ww/hh;camera.updateProjectionMatrix();renderer.setSize(ww,hh)};const observer=new ResizeObserver(resize);observer.observe(host);let frame=0;const animate=()=>{frame=requestAnimationFrame(animate);if(!dragging)model.rotation.y+=.0015;renderer.render(scene,camera)};animate();active.set(host,{renderer,scene,model,observer,frame,reset,controls,canvas,click,wheel,down,move,up});return active.get(host);
}
function unmount(host){const old=active.get(host);if(!old)return;cancelAnimationFrame(old.frame);old.observer.disconnect();old.controls.removeEventListener('click',old.click);old.canvas.removeEventListener('pointerdown',old.down);old.canvas.removeEventListener('pointermove',old.move);old.canvas.removeEventListener('pointerup',old.up);old.canvas.removeEventListener('pointercancel',old.up);old.canvas.removeEventListener('wheel',old.wheel);old.renderer.dispose();old.renderer.domElement.remove();old.controls.remove();old.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose();}});active.delete(host);}
window.OUTCAST3D={mount,unmount,reset(host){active.get(host)?.reset();},profiles:Object.keys(PROFILES),version:'4.0.0-designer-toys'};
