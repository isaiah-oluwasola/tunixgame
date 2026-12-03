(async()=>{try{await __assetsReady()}catch(e){console.warn(e)}
const CARTOON=(()=>{try{return localStorage.getItem('cos_style')==='toon'}catch(e){return false}})();
const OUTM=new THREE.MeshBasicMaterial({color:0x0c0d12,side:THREE.BackSide});OUTM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*0.03;')};
function inkify(g){const L=[];g.traverse(o=>{if(o.isMesh&&!o.userData.ink&&o.material!==OUTM&&!o.material.transparent&&!o.isInstancedMesh)L.push(o)});for(const o of L){const m=new THREE.Mesh(o.geometry,OUTM);m.userData.ink=1;o.add(m)}}
if(CARTOON){const TG=new THREE.DataTexture(new Uint8Array([75,135,195,255]),4,1,THREE.LuminanceFormat);TG.minFilter=TG.magFilter=THREE.NearestFilter;TG.needsUpdate=true;const strip=p=>{p=Object.assign({},p||{});for(const k of['roughness','metalness','roughnessMap','metalnessMap','envMapIntensity','envMap','normalMap','aoMap','flatShading'])delete p[k];p.gradientMap=TG;return p};
THREE.MeshStandardMaterial=function(p){return new THREE.MeshToonMaterial(strip(p))};THREE.MeshLambertMaterial=function(p){return new THREE.MeshToonMaterial(strip(p))};THREE.MeshPhongMaterial=function(p){p=Object.assign({},p||{});delete p.shininess;delete p.specular;return new THREE.MeshToonMaterial(strip(p))}}

const __dc={},$=id=>__dc[id]||(__dc[id]=document.getElementById(id)),tx=(id,v)=>{const e=$(id);if(e.__v!==v){e.__v=v;e.textContent=v}},dsp=(id,v)=>{const e=$(id);if(e.__d!==v){e.__d=v;e.style.display=v}},COARSE=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0,R=Math.random,PI=Math.PI,H=Math.hypot;
let S={mi:0,money:0,kills:0,q:'auto',sens:1,vol:.6,vib:1,t:9,px:null,pz:null,end:0};
const store=(()=>{try{localStorage.setItem('_t',1);return localStorage}catch(e){return{m:{},getItem(k){return this.m[k]||null},setItem(k,v){this.m[k]=v}}}})();
const ld=()=>{try{return JSON.parse(store.getItem('cos'))}catch(e){return null}},save=()=>{try{S.px=P.int?P.int.x+P.int.nx*1.6:P.x;S.pz=P.int?P.int.z+P.int.nz*1.6:P.z;store.setItem('cos',JSON.stringify(S))}catch(e){}};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
if(!window.THREE){$('menu').innerHTML='<h1>OFFLINE</h1><p>Could not load the 3D engine. Check your connection and reload.</p>';throw 0}
let ren;try{ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,alpha:false,stencil:false,powerPreference:'high-performance'})}catch(e){$('menu').innerHTML='<h1>NO WEBGL</h1><p>This device/browser has no WebGL. Try a current Chrome, Edge or Safari.</p>';throw e}
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,1,.5,420);
scene.fog=new THREE.Fog(0x8899bb,60,300);
const sun=new THREE.DirectionalLight(0xffffff,1),amb=new THREE.HemisphereLight(0xaabbee,0x334433,.6);
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70,far:300});scene.add(sun,sun.target,amb);
ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.2;sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;ren.outputEncoding=THREE.sRGBEncoding;
let ql=1,Q;
function setQ(l){ql=l;Q=[{pr:1,sh:0,tr:5,pd:18,dd:200,fx:0},{pr:COARSE?1.25:1.1,sh:0,tr:8,pd:34,dd:260,fx:0},{pr:Math.min(devicePixelRatio,COARSE?1.25:2),sh:1,tr:13,pd:50,dd:340,fx:1},{pr:Math.min(devicePixelRatio,COARSE?1.25:2.5),sh:1,tr:17,pd:64,dd:420,fx:2}][l];ren.setPixelRatio(Q.pr);ren.shadowMap.enabled=!!Q.sh;sun.castShadow=!!Q.sh;scene.traverse(o=>{if(o.material)o.material.needsUpdate=true});resize()}
function resize(){ren.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',resize);
