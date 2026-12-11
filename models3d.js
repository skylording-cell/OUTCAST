/* OUTCAST Artist Models — interactive stylized 3D prototype.
   The first procedural figure is an original VAMP-inspired collectible prototype.
   Replace the procedural group with an artist-approved GLB when the final asset is ready. */
(() => {
  const canvas = document.getElementById('artist-3d-canvas');
  if (!canvas || !window.THREE) return;
  const THREE = window.THREE;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101014);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 1.35, 6.7);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.add(new THREE.HemisphereLight(0xb9c7ff, 0x21121a, 2.0));
  const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(3, 5, 5); key.castShadow = true; scene.add(key);
  const rim = new THREE.PointLight(0xd52f55, 24, 10); rim.position.set(-3, 2, -2); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(2.2, 64), new THREE.MeshStandardMaterial({color:0x1b171d, roughness:.88}));
  floor.rotation.x = -Math.PI/2; floor.position.y = -1.72; floor.receiveShadow = true; scene.add(floor);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.18,.22,48), new THREE.MeshStandardMaterial({color:0x28252c,metalness:.8,roughness:.3}));
  pedestal.position.y=-1.58; pedestal.castShadow=true; scene.add(pedestal);
  const figure = new THREE.Group(); scene.add(figure);
  const mat = (color, metalness=0, roughness=.55) => new THREE.MeshStandardMaterial({color,metalness,roughness});
  const skin=mat(0x98664f,0,.72), black=mat(0x100e13,.18,.42), red=mat(0x8e172d,.25,.36), silver=mat(0xc3c5d0,.86,.22), hair=mat(0x100d12,.05,.6), white=mat(0xe8e3df,0,.55);
  function mesh(geo, material, pos, scale){const m=new THREE.Mesh(geo,material);m.position.set(...pos);if(scale)m.scale.set(...scale);m.castShadow=true;m.receiveShadow=true;figure.add(m);return m;}
  // Oversized collectible head and compact stylized body.
  mesh(new THREE.SphereGeometry(.57,32,24),skin,[0,.78,0],[.88,1.02,.78]);
  mesh(new THREE.SphereGeometry(.59,32,20,0,Math.PI*2,0,Math.PI*.53),hair,[0,1.02,-.025],[.91,.92,.82]);
  // Angular fringe and signature dark hair spikes.
  for(let i=0;i<7;i++){const a=-1.05+i*.35;const spike=mesh(new THREE.ConeGeometry(.12,.42,7),hair,[Math.sin(a)*.47,1.24,Math.cos(a)*.35]);spike.rotation.z=-Math.sin(a)*.55;spike.rotation.x=Math.cos(a)*.25;}
  // Face details, oriented toward camera.
  mesh(new THREE.SphereGeometry(.055,16,12),black,[-.2,.83,.49],[1,.65,.45]);
  mesh(new THREE.SphereGeometry(.055,16,12),black,[.2,.83,.49],[1,.65,.45]);
  mesh(new THREE.BoxGeometry(.14,.035,.06),skin,[0,.65,.52]);
  // Neck, oversized jacket and sleeves.
  mesh(new THREE.CylinderGeometry(.18,.2,.3,20),skin,[0,.19,0]);
  mesh(new THREE.SphereGeometry(.57,24,20),black,[0,-.48,0],[1.08,.88,.62]);
  mesh(new THREE.BoxGeometry(.12,.9,.66),red,[0,-.47,.56]);
  const sleeveL=mesh(new THREE.CylinderGeometry(.17,.22,.85,16),black,[-.67,-.42,0]); sleeveL.rotation.z=-.28;
  const sleeveR=mesh(new THREE.CylinderGeometry(.17,.22,.85,16),black,[.67,-.42,0]); sleeveR.rotation.z=.28;
  mesh(new THREE.SphereGeometry(.19,16,12),skin,[-.79,-.88,.02]); mesh(new THREE.SphereGeometry(.19,16,12),skin,[.79,-.88,.02]);
  // Pants and chunky sneakers.
  mesh(new THREE.BoxGeometry(.38,.85,.43),black,[-.27,-1.2,0]); mesh(new THREE.BoxGeometry(.38,.85,.43),black,[.27,-1.2,0]);
  mesh(new THREE.BoxGeometry(.48,.2,.72),white,[-.27,-1.63,.1]); mesh(new THREE.BoxGeometry(.48,.2,.72),white,[.27,-1.63,.1]);
  // Silver chain and red chest emblem.
  const chain=new THREE.Mesh(new THREE.TorusGeometry(.29,.025,8,48),silver);chain.position.set(0,-.1,.58);figure.add(chain);
  mesh(new THREE.OctahedronGeometry(.11,1),red,[0,-.38,.67],[1,1.25,.45]);
  // Small floating archive halo.
  const halo=new THREE.Mesh(new THREE.TorusGeometry(1.18,.012,8,100),new THREE.MeshBasicMaterial({color:0x8d263e,transparent:true,opacity:.8}));halo.rotation.x=Math.PI/2.5;halo.position.y=.12;figure.add(halo);
  let dragging=false,lastX=0,lastY=0,autoRotate=true,zoom=6.7;
  const resize=()=>{const r=canvas.getBoundingClientRect();const w=Math.max(1,r.width),h=Math.max(1,r.height);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
  new ResizeObserver(resize).observe(canvas); resize();
  canvas.addEventListener('pointerdown',e=>{dragging=true;autoRotate=false;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!dragging)return;figure.rotation.y+=(e.clientX-lastX)*.012;figure.rotation.x=Math.max(-.25,Math.min(.25,figure.rotation.x+(e.clientY-lastY)*.006));lastX=e.clientX;lastY=e.clientY});
  const stop=()=>{dragging=false};canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(4.5,Math.min(9,zoom+e.deltaY*.006));camera.position.z=zoom},{passive:false});
  document.getElementById('model-reset').addEventListener('click',()=>{figure.rotation.set(0,0,0);zoom=6.7;camera.position.set(0,1.35,zoom);autoRotate=true});
  let active=false;
  window.openArtist3D = (name) => {const title=document.getElementById('model-title');title.textContent=name;document.getElementById('model-subtitle').textContent=name==='Playboi Carti'?'VAMP / RED PUNK · 3D PROTOTYPE':'3D CHARACTER PREVIEW · PROTOTYPE';document.getElementById('artist-model-modal').classList.add('show');active=true;resize();};
  window.closeArtist3D = () => {document.getElementById('artist-model-modal').classList.remove('show');active=false};
  function animate(){requestAnimationFrame(animate);if(active&&autoRotate&&!dragging)figure.rotation.y+=.004;renderer.render(scene,camera)} animate();
})();
