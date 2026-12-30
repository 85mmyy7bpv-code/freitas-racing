import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/environments/RoomEnvironment.js";

const root = document.querySelector("[data-rs1-viewer]");
if (root) {
  const canvas = root.querySelector("canvas");
  const status = root.querySelector("[data-rs1-status]");
  const paintButtons = [...root.querySelectorAll("[data-rs1-paint]")];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#080d13");
  scene.fog = new THREE.Fog("#080d13", 11, 25);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  camera.position.set(6.8, 4.1, 7.8);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
  } catch (error) {
    if (status) status.textContent = "3D preview unavailable on this device. The RS1 build concept is shown above.";
    root.classList.add("rs1-unavailable");
    throw error;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const environment = new RoomEnvironment();
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const environmentMap = pmremGenerator.fromScene(environment, 0.04).texture;
  pmremGenerator.dispose();
  scene.environment = environmentMap;
  scene.environmentIntensity = 1.15;
  environment.dispose();

  scene.add(new THREE.HemisphereLight(0xcdeeff, 0x18202a, 2.0));
  const key = new THREE.DirectionalLight(0xffffff, 3.2);
  key.position.set(4, 8, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x36cfff, 2.2);
  rim.position.set(-5, 3, -4);
  scene.add(rim);
  const floorLight = new THREE.PointLight(0x1c9ec5, 12, 12);
  floorLight.position.set(0, 1.2, 4);
  scene.add(floorLight);

  const vehicle = new THREE.Group();
  scene.add(vehicle);
  const paint = new THREE.MeshPhysicalMaterial({ color: "#090d12", metalness: 0.82, roughness: 0.19, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.35 });
  const accent = new THREE.MeshStandardMaterial({ color: "#b7e52b", metalness: 0.62, roughness: 0.24, envMapIntensity: 1.1 });
  const frameMat = new THREE.MeshStandardMaterial({ color: "#e8edf0", metalness: 0.88, roughness: 0.2, envMapIntensity: 1.2 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: "#303a43", metalness: 0.82, roughness: 0.3 });
  const rubber = new THREE.MeshStandardMaterial({ color: "#111316", roughness: 0.92 });
  const glass = new THREE.MeshPhysicalMaterial({ color: "#152b39", metalness: 0.45, roughness: 0.12, transparent: true, opacity: 0.52, clearcoat: 1 });
  const chrome = new THREE.MeshStandardMaterial({ color: "#c4d0d8", metalness: 0.95, roughness: 0.18 });

  function box(w,h,d,mat,x,y,z,group=vehicle) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    m.position.set(x,y,z); group.add(m); return m;
  }
  function tube(a,b,r,mat=frameMat,group=vehicle) {
    const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(end,start);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r,r,dir.length(),10),mat);
    mesh.position.copy(start).add(end).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
    group.add(mesh); return mesh;
  }
  function wheel(x,z) {
    const g = new THREE.Group(); g.position.set(x,.66,z); vehicle.add(g);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.34,32,1),rubber);
    tire.rotation.z = Math.PI/2; g.add(tire);
    const side = new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.355,32),darkMetal);
    side.rotation.z = Math.PI/2; g.add(side);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,.38,20),chrome);
    hub.rotation.z = Math.PI/2; g.add(hub);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      const spoke=box(.035,.48,.045,chrome,0,0,0,g);
      spoke.rotation.x=a;
    }
    for(let i=0;i<18;i++){
      const a=i*Math.PI/9;
      const lug= new THREE.Mesh(new THREE.BoxGeometry(.16,.07,.1),rubber);
      lug.position.set(0,Math.cos(a)*.57,Math.sin(a)*.57); g.add(lug);
    }
    return g;
  }

  // Chassis, floor and drivetrain
  box(1.45,.16,2.5,darkMetal,0,.78,0);
  box(1.12,.18,1.35,frameMat,0,.82,-.05);
  box(.88,.28,.82,darkMetal,0,.95,-.78);
  // Four wheels and stylized suspension arms
  wheel(-.94,-.92); wheel(.94,-.92); wheel(-.94,1.0); wheel(.94,1.0);
  for(const x of [-1,1]) for(const z of [-.92,1.0]){
    tube([x*.42,.8,z*.65],[x*.94,.66,z],.045,darkMetal);
    tube([x*.38,.57,z*.65],[x*.94,.66,z],.035,accent);
    tube([x*.94,.66,z],[x*.58,1.16,z*.82],.035,chrome);
  }
  // Lower body, fenders and nose
  box(1.62,.48,1.78,paint,0,1.22,-.2);
  box(1.52,.3,.72,paint,0,1.14,1.08);
  box(1.68,.16,.82,paint,0,1.48,-.92);
  for(const x of [-1,1]){
    const fender=box(.42,.2,1.42,paint,x*1.02,1.42,.03);
    fender.rotation.z=x*.06;
    box(.12,.16,.8,accent,x*1.1,1.3,.05);
  }
  // Cockpit, seat and dash
  box(.72,.62,.68,glass,0,1.63,-.52);
  box(.58,.72,.62,rubber,0,1.45,-.55);
  box(.82,.12,.36,darkMetal,0,1.92,.18);
  box(.82,.12,.2,paint,0,2.02,.22);
  // Single-seat safety cage: tubular geometry, not a real-world fabrication plan
  const left=-.58,right=.58,front=.3,rear=-1.02,low=1.48,high=3.0;
  tube([left,low,front],[left,high,rear],.055,frameMat);
  tube([right,low,front],[right,high,rear],.055,frameMat);
  tube([left,high,rear],[right,high,rear],.055,frameMat);
  tube([left,low,front],[right,low,front],.05,frameMat);
  tube([left,high,rear],[left,high,front],.05,frameMat);
  tube([right,high,rear],[right,high,front],.05,frameMat);
  tube([left,high,front],[right,high,front],.05,frameMat);
  tube([left,1.65,-.25],[right,1.65,-.25],.035,accent);
  // Roof and details
  box(1.45,.1,1.38,paint,0,3.02,-.33);
  box(.12,.06,1.1,accent,-.68,3.08,-.33);
  box(.12,.06,1.1,accent,.68,3.08,-.33);
  for(const x of [-.48,.48]){
    box(.18,.12,.1,chrome,x,1.44,1.47);
    box(.13,.1,.08,glass,x,1.45,1.52);
  }
  // Rear wing / bumper accents
  tube([-.78,.92,-1.55],[.78,.92,-1.55],.045,chrome);
  tube([-.78,.92,-1.55],[-.78,1.25,-1.55],.04,accent);
  tube([.78,.92,-1.55],[.78,1.25,-1.55],.04,accent);

  const ground = new THREE.Mesh(new THREE.CircleGeometry(5,64),new THREE.MeshStandardMaterial({color:"#0b141d",metalness:.35,roughness:.72}));
  ground.rotation.x=-Math.PI/2; ground.position.y=.015; scene.add(ground);
  const grid = new THREE.GridHelper(12,24,"#1c4d60","#122b38"); grid.position.y=.02; scene.add(grid);

  const controls = new OrbitControls(camera,canvas);
  controls.enableDamping=true; controls.dampingFactor=.06;
  controls.minDistance=4.8; controls.maxDistance=13;
  controls.target.set(0,1.45,0);
  controls.maxPolarAngle=Math.PI*.49;
  controls.autoRotate=!reduceMotion; controls.autoRotateSpeed=.55;

  paintButtons.forEach(button=>button.addEventListener("click",()=>{
    paint.color.set(button.dataset.rs1Paint);
    paintButtons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  }));

  const resize=()=>{
    const w=root.clientWidth, h=Math.max(300,root.clientHeight);
    renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
  };
  const observer=new ResizeObserver(resize); observer.observe(root); resize();
  let active=true;
  document.addEventListener("visibilitychange",()=>{active=!document.hidden;});
  if(status) status.textContent="Interactive concept model · drag to orbit · scroll to zoom";
  renderer.setAnimationLoop(()=>{
    if(!active) return;
    controls.update(); renderer.render(scene,camera);
  });
}
