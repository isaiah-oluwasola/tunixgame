// ================= PLACE NAMES, ENTERABLE BUILDINGS, INTERIORS, COLOUR STYLE =================
const CATN={food:'Restaurant & Cafe',hotel:'Hotel & Guest House',shop:'Shopping',health:'Hospital',school:'School',worship:'Place of Worship',embassy:'Embassy / Government',area:'District'},CATC={food:'#ff9f43',hotel:'#54a0ff',shop:'#ff6b81',health:'#ee5253',school:'#feca57',worship:'#a29bfe',embassy:'#1dd1a1',area:'#c8d6e5'};
const PLACES=MAPD.pl.map(p=>({n:p[0],c:p[1],x:p[2]/10,z:p[3]/10}));
function bldNear(x,z,md){let best=null,bd=1e9;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const q of cell(x+a*CS,z+b*CS)){if(pip(q.p,x,z))return q;const d=nearEdge(q.p,x,z)[0];if(d<bd){bd=d;best=q}}return bd<=md?best:null}
PLACES.forEach(p=>{p.b=bldNear(p.x,p.z,28)});
// ---- doors
const DOORS=[],dBld=new Map(),leafG=new THREE.BoxGeometry(1,2.1,.09).translate(.5,1.05,0),dMat=new THREE.MeshStandardMaterial({color:CARTOON?0xc0622d:0x6b4a2b,roughness:.8});
function mkDoor(b,name,cat,kind){if(!b||dBld.has(b))return null;const p=b.p,n=p.length;let be=-1,bs=1e9;for(let i=0;i<n;i+=2){const j=(i+2)%n,dx=p[j]-p[i],dz=p[j+1]-p[i+1],L=H(dx,dz);if(L<3.4)continue;const mx=(p[i]+p[j])/2,mz=(p[i+1]+p[j+1])/2,nx=dz/L,nz=-dx/L,ni=nearestNode(mx+nx*4,mz+nz*4,q=>q.c<=5),d=ni<0?99:H(GN[ni].x-mx-nx*4,GN[ni].z-mz-nz*4);if(d-L*.15<bs){bs=d-L*.15;be=i}}
if(be<0)return null;const j=(be+2)%n,dx=p[j]-p[be],dz=p[j+1]-p[be+1],L=H(dx,dz),nx=dz/L,nz=-dx/L,mx=(p[be]+p[j])/2,mz=(p[be+1]+p[j+1])/2,tx=nz,tz=-nx,th=Math.atan2(nx,nz);
const d={x:mx+nx*.05,z:mz+nz*.05,nx,nz,n:name,c:cat,k:kind,b,th,hx:mx+nx*.1-tx*.5,hz:mz+nz*.1-tz*.5,i:DOORS.length};dBld.set(b,d);DOORS.push(d);return d}
let HOMEB=null;{let bd=1e9;const cand=[];for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(const q of cell(SPOS.x+a*CS,SPOS.z+b*CS))cand.push(q);for(const q of cand){const ar=(q.x1-q.x0)*(q.z1-q.z0),d=H((q.x0+q.x1)/2-SPOS.x,(q.z0+q.z1)/2-SPOS.z);if(ar>90&&ar<900&&q.h>4&&d<bd){bd=d;HOMEB=q}}}
const HOMED=mkDoor(HOMEB,'Your Home','home','home');
for(const p of PLACES)if(p.b&&(p.c=='food'||p.c=='hotel'||p.c=='shop'))mkDoor(p.b,p.n,p.c,'venue');
const doorInst=new THREE.InstancedMesh(leafG,dMat,Math.max(1,DOORS.length)),frameInst=new THREE.InstancedMesh(new THREE.BoxGeometry(1.34,2.3,.16).translate(0,1.15,0),new THREE.MeshStandardMaterial({color:CARTOON?0xfff2d0:0x2b2b2b,roughness:.9}),Math.max(1,DOORS.length)),ZM=new THREE.Matrix4().makeScale(0,0,0);
{const m=new THREE.Matrix4(),q=new THREE.Quaternion(),ps=new THREE.Vector3(),sc=new THREE.Vector3(1,1,1),ay=new THREE.Vector3(0,1,0);DOORS.forEach((d,i)=>{q.setFromAxisAngle(ay,d.th);ps.set(d.hx,0,d.hz);m.compose(ps,q,sc);doorInst.setMatrixAt(i,m);d.m=m.clone();ps.set(d.x+d.nx*.04,0,d.z+d.nz*.04);m.compose(ps,q,sc);frameInst.setMatrixAt(i,m)});scene.add(doorInst,frameInst)}
if(HOMED){const bm2=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,40,12,1,true),new THREE.MeshBasicMaterial({color:0x33ff77,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide}));bm2.position.set(HOMED.x+HOMED.nx*1.2,20,HOMED.z+HOMED.nz*1.2);scene.add(bm2)}
for(const d of DOORS){const g=new THREE.Group(),col=d.k=='home'?(CARTOON?0x3a8f5a:0x5a4636):parseInt((CATC[d.c]||'#8a8a8a').slice(1),16),M=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r||.8}),add=(geo,mt,x,y,z)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
add(new THREE.BoxGeometry(2.6,.14,1.7),M(col),0,2.75,.85);for(const s of[-1.15,1.15])add(new THREE.CylinderGeometry(.06,.06,2.7,6),M(0xe8e4dc),s,1.35,1.55);add(new THREE.BoxGeometry(2,.16,.9),M(0xb9b6ae),0,.08,.7);
if(d.k=='home'){add(new THREE.BoxGeometry(.5,.3,.05),M(0xf4f0e6),.9,1.9,.04);const l=add(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0xffe9a8}),-.95,2.1,.12)}else{const sg=add(new THREE.BoxGeometry(1.5,.34,.05),new THREE.MeshBasicMaterial({color:0xfff2b0}),0,2.35,.06)}
g.position.set(d.x,0,d.z);g.rotation.y=d.th;scene.add(g)}
const dLeaf=new THREE.Mesh(leafG,dMat);dLeaf.visible=false;scene.add(dLeaf);
// ---- labels (sprites) for the nearest named places
const lblT={};function lblTex(n,c){const k=n+c;if(lblT[k])return lblT[k];const t=ctx(512,128,(g,w,h)=>{g.font='bold 46px system-ui,Arial,sans-serif';const tw=Math.min(480,g.measureText(n).width+70);g.fillStyle='rgba(12,14,20,.82)';g.beginPath();g.roundRect?g.roundRect((w-tw)/2,18,tw,92,40):g.rect((w-tw)/2,18,tw,92);g.fill();g.fillStyle=CATC[c]||'#fff';g.beginPath();g.arc((w-tw)/2+34,64,13,0,7);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(n.length>26?n.slice(0,25)+'\u2026':n,w/2+14,80)},k);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;lblT[k]=t;return t}
const LBL=[...Array(8)].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,fog:false}));s.visible=false;s.scale.set(22,5.5,1);s.renderOrder=5;scene.add(s);return s});
let plT=0,plCur=-1,plShow=0;
function placeUpd(dt){plShow-=dt;if(plShow<=0&&plShow>-1){plShow=-2;$('plc').style.opacity=0}plT-=dt;if(plT>0)return;plT=.6;
if(P.int){LBL.forEach(s=>s.visible=false);return}
const ds=PLACES.map((p,i)=>({i,d:H(P.x-p.x,P.z-p.z)})).filter(o=>PLACES[o.i].c!='area'&&o.d<170).sort((a,b)=>a.d-b.d);
LBL.forEach((s,k)=>{const o=ds[k];if(!o){s.visible=false;return}const p=PLACES[o.i];s.material.map=lblTex(p.n,p.c);s.material.needsUpdate=true;s.position.set(p.x,(p.b?p.b.h:10)+4.5,p.z);s.visible=true});
let best=-1,bd=1e9;PLACES.forEach((p,i)=>{if(p.c=='area')return;const d=p.b&&pip(p.b.p,P.x,P.z)?0:H(P.x-p.x,P.z-p.z)-(p.b?15:0);if(d<bd){bd=d;best=i}});const near=bd<40?best:-1;
if(near!==plCur){plCur=near;if(near>=0){const p=PLACES[near];$('plc').innerHTML='<small>'+CATN[p.c]+'</small>'+p.n;$('plc').style.opacity=1;plShow=4.2}}}
function prompt2(t){const e=$('pr');if(e.textContent!==t){e.textContent=t;e.style.opacity=t?1:0}}
// ---- interior room (built once, far away)
const tvM=new THREE.MeshBasicMaterial({color:0x111111});let TVON=0;
const INT={x:-2000,z:-2000,w:12,d:9},intG=new THREE.Group(),IG={home:new THREE.Group(),kit:new THREE.Group(),bar:new THREE.Group()};intG.position.set(INT.x,0,INT.z);scene.add(intG);intG.visible=false;
{const M=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r||.85}),B=(w,h,d,mt,x,y,z,g)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(g||intG).add(o);return o},Cy=(r1,r2,h,mt,x,y,z,g)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,10),mt);o.position.set(x,y,z);(g||intG).add(o);return o};
const wood=ctx(128,128,(g,w,h)=>{g.fillStyle='#b98a58';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#a97a4a':'#c19462';g.fillRect(0,i*16,w,15)}},'wd');wood.repeat.set(6,5);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(INT.w,INT.d).rotateX(-PI/2),new THREE.MeshStandardMaterial({map:wood,roughness:.7}));fl.position.y=.02;fl.receiveShadow=true;intG.add(fl);
const wl=new THREE.Mesh(new THREE.BoxGeometry(INT.w,3.2,INT.d),new THREE.MeshStandardMaterial({color:CARTOON?0xffe9c9:0xe8dfd0,side:THREE.BackSide,roughness:.95}));wl.position.y=1.6;intG.add(wl);
B(INT.w,.12,.06,M(0x6b4a2b),0,.06,-INT.d/2+.04);B(1.3,2.25,.1,M(0xfff2d0),0,1.12,INT.d/2-.06);B(1.0,2.1,.08,M(CARTOON?0xc0622d:0x6b4a2b),0,1.05,INT.d/2-.12);
for(const x of[-3,3.5])B(1.6,1.2,.05,new THREE.MeshBasicMaterial({color:0x9fd8ff}),x,1.7,-INT.d/2+.05);
const lamp=new THREE.PointLight(0xffe2b0,1.15,26);lamp.position.set(0,2.8,0);intG.add(lamp);const lamp2=new THREE.PointLight(0xfff0d0,.7,18);lamp2.position.set(-2,2.6,-2);intG.add(lamp2);Cy(.5,.5,.06,new THREE.MeshBasicMaterial({color:0xfff4d6}),0,3.15,0);
// home: bed, sofa, tv
{const g=IG.home;intG.add(g);B(2.4,.4,1.8,M(0x7b5a3a),-4.3,.2,-2.9,g);B(2.3,.26,1.7,M(0xffffff),-4.3,.52,-2.9,g);B(.5,.2,1.2,M(0xf4f4ff),-5.2,.72,-2.9,g);B(1.4,.14,1.66,M(CARTOON?0x4a8cff:0x3a5a8a),-3.7,.68,-2.9,g);
B(.95,.5,2.2,M(CARTOON?0xe05a5a:0x7a3a3a),-4.3,.3,2.3,g);B(.25,.5,2.2,M(CARTOON?0xe05a5a:0x7a3a3a),-3.75,.75,2.3,g);B(.95,.35,.28,M(CARTOON?0xe05a5a:0x7a3a3a),-4.3,.55,1.1,g);B(.95,.35,.28,M(CARTOON?0xe05a5a:0x7a3a3a),-4.3,.55,3.5,g);B(.1,.8,1.5,tvM,-5.9,1.5,2.3,g)}
// kitchen: fridge, counter, table
{const g=IG.kit;intG.add(g);B(.9,1.9,.8,M(0xf2f2f2,.4),5.2,.95,-3.9,g);B(.06,.5,.05,M(0x999999),4.72,1.2,-3.6,g);B(2.6,.9,.7,M(0xcfcfcf),3.0,.45,-4.1,g);B(2.6,.06,.74,M(0x333333),3.0,.93,-4.1,g);
B(1.7,.08,1.05,M(0x8a5a30),2.4,.76,.9,g);for(const[x,z]of[[1.7,.5],[3.1,.5],[1.7,1.3],[3.1,1.3]])B(.08,.74,.08,M(0x5a3a20),x,.37,z,g);
for(const x of[1.9,2.9]){B(.45,.08,.45,M(0xb07a40),x,.46,2.0,g);B(.45,.5,.06,M(0xb07a40),x,.7,2.22,g)}
for(const x of[1.9,2.9]){Cy(.2,.2,.03,M(0xffffff),x,.82,.9,g);const f=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),M(x<2.5?0xe0a030:0xd04030));f.position.set(x,.9,.9);g.add(f)}}
// bar: counter, stools, bottles
{const g=IG.bar;intG.add(g);B(4,1.1,.8,M(0x5a3a22),3.2,.55,-2.8,g);B(4.1,.08,.9,M(0x2a2a2a),3.2,1.12,-2.8,g);for(const x of[1.9,3.2,4.5]){Cy(.22,.22,.6,M(0xa03030),x,.4,-1.8,g);Cy(.24,.24,.06,M(0x222222),x,.72,-1.8,g)}
B(3.6,.08,.3,M(0x5a3a22),3.2,1.9,-4.3,g);[0xd04040,0x40a060,0xe0b030,0x4080d0,0xb050c0,0xe0e0e0].forEach((c,i)=>Cy(.07,.07,.34,M(c,.3),1.8+i*.5,2.1,-4.3,g));for(const x of[2.4,3.6])Cy(.06,.05,.14,M(0xffffff,.2),x,1.2,-2.8,g)}}
{const M=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r||.85}),B=(w,h,d,mt,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;intG.add(o);return o};
const rg=new THREE.Mesh(new THREE.PlaneGeometry(4.4,3).rotateX(-PI/2),M(0x7a2f35));rg.position.set(0,.035,0);intG.add(rg);const rg2=new THREE.Mesh(new THREE.PlaneGeometry(3.7,2.3).rotateX(-PI/2),M(0xc9a86a));rg2.position.set(0,.04,0);intG.add(rg2);
for(const[x,c]of[[-1.6,0x4a78b8],[0,0xd9a441],[1.6,0x58a070]])B(1.0,.72,.04,M(c),x,1.95,-INT.d/2+.05);B(.04,.7,1.0,M(0xb06a6a),INT.w/2-.05,1.9,1.5);
for(const x of[-3,3.5])for(const s of[-1,1])B(.3,1.5,.08,M(0xb04a4a),x+s*.95,1.65,-INT.d/2+.1);
for(const[x,z]of[[5.3,3.4],[-5.3,-.2]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.22,.17,.4,10),M(0x8a5a3a));p.position.set(x,.2,z);intG.add(p);const l=new THREE.Mesh(new THREE.SphereGeometry(.38,8,6),M(0x2f7a3a));l.position.set(x,.75,z);l.scale.y=1.3;intG.add(l)}
B(.4,2.1,1.7,M(0x5a3a22),-5.75,1.05,-.4);[0xc04040,0x4060c0,0xe0b030,0x40a060,0x8a50c0,0xe0e0e0].forEach((c,i)=>B(.28,.3,.22,M(c),-5.72,.45+Math.floor(i/3)*.55,-1+((i%3)*.5)));
B(INT.w,.14,.06,M(0xf4eee2),0,.07,INT.d/2-.04)}
const INTB=[{x0:-5.6,x1:-3.0,z0:-3.9,z1:-1.9,g:'home'},{x0:-4.9,x1:-3.5,z0:1.0,z1:3.6,g:'home'},{x0:4.6,x1:5.8,z0:-4.5,z1:-3.4,g:'kit'},{x0:1.6,x1:4.4,z0:-4.5,z1:-3.7,g:'kit'},{x0:1.4,x1:3.4,z0:.2,z1:1.7,g:'kit'},{x0:1.1,x1:5.3,z0:-3.3,z1:-2.2,g:'bar'}];
const SEATS=[{g:'home',x:-4.3,z:2.3,a:-PI/2,y:-.42,t:'Sit on sofa',k:'tv'},{g:'kit',x:1.9,z:1.95,a:PI,y:-.42,t:'Sit at table',k:'eat'},{g:'kit',x:2.9,z:1.95,a:PI,y:-.42,t:'Sit at table',k:'eat'},{g:'bar',x:1.9,z:-1.8,a:PI,y:-.4,t:'Sit at bar',k:'drink'},{g:'bar',x:3.2,z:-1.8,a:PI,y:-.4,t:'Sit at bar',k:'drink'},{g:'bar',x:4.5,z:-1.8,a:PI,y:-.4,t:'Sit at bar',k:'drink'},{g:'home',x:-4.3,z:-2.2,a:0,y:-.36,t:'Sit on bed',k:'sleep'}];
function sitAt(s){const A={tv:['Watch TV',()=>{TVON=!TVON;toast(TVON?'TV on':'TV off')}],eat:['Eat',()=>eatF()],drink:['Drink',()=>drinkF()],sleep:['Sleep',()=>sleepF()]}[s.k];P.sit={x:INT.x+s.x,z:INT.z+s.z,y:s.y,a:s.a,at:A[0],af:A[1],t0:0};P.vx=P.vz=0;P.x=P.sit.x;P.z=P.sit.z;P.ang=s.a}
function sitBench(b){P.sit={x:b.x,z:b.z,y:-.42,a:b.a,at:'Relax',af:()=>toast('You relax and take in the view'),t0:0};P.vx=P.vz=0;P.x=b.x;P.z=b.z;P.ang=b.a}
function standUp(){const s=P.sit;P.sit=null;P.x+=Math.sin(s.a)*.9;P.z+=Math.cos(s.a)*.9;P.y=P.int?0:gh(P.x,P.z);P.vy=0;P.vx=P.vz=0}
function tvUpd(){if(P.int&&TVON)tvM.color.setHSL((tick*.15)%1,.55,.5);else tvM.color.set(0x111111)}
function sitTick(dt){const s=P.sit;s.t0+=dt;P.vx=P.vz=0;if(P.hp<100)P.hp=Math.min(100,P.hp+dt*.8);const mv=K.KeyW||K.KeyA||K.KeyS||K.KeyD||K.ArrowUp||K.ArrowDown||K.ArrowLeft||K.ArrowRight||K.Space||B.j||B.c||(typeof J!='undefined'&&J.id>=0);prompt2('E: '+s.at+'   \u00b7   move to stand up');tvUpd();if(s.t0>.6&&mv)standUp()}
let BNEAR=null;function nearBench(){if(P.veh||P.int)return null;let b=null,bd=1.9;for(const q of BEN){const d=H(P.x-q.x,P.z-q.z);if(d<bd){bd=d;b=q}}return b}
function intPush(){const q=P;q.x=Math.max(INT.x-5.5,Math.min(INT.x+5.5,q.x));q.z=Math.max(INT.z-4,Math.min(INT.z+3.9,q.z));for(const b of INTB){if(!IG[b.g].visible)continue;const x=q.x-INT.x,z=q.z-INT.z;if(x>b.x0-.35&&x<b.x1+.35&&z>b.z0-.35&&z<b.z1+.35){const dl=x-(b.x0-.35),dr=b.x1+.35-x,dt=z-(b.z0-.35),db=b.z1+.35-z,m=Math.min(dl,dr,dt,db);if(m==dl)q.x-=dl;else if(m==dr)q.x+=dr;else if(m==dt)q.z-=dt;else q.z+=db}}q.x=Math.max(INT.x-5.6,Math.min(INT.x+5.6,q.x));q.z=Math.max(INT.z-4.1,Math.min(INT.z+4,q.z))}
const fdEl=$('fade');function fadeIO(cb){fdEl.style.opacity=1;setTimeout(()=>{cb();fdEl.style.opacity=0},320)}
function stations(){const d=P.int,hasH=IG.home.visible,hasB=IG.bar.visible,hasK=IG.kit.visible,L=[];if(hasK)L.push({x:2.4,z:2.3,r:2.1,t:'Eat',f:eatF});else L.push({x:3.2,z:-1.2,r:2.2,t:'Eat',f:eatF});L.push(hasB?{x:3.2,z:-1.2,r:2.4,t:'Drink',f:drinkF}:{x:3.0,z:-3.3,r:2.2,t:'Drink',f:drinkF});if(hasH)L.push({x:-3.0,z:-1.4,r:2.4,t:'Sleep',f:sleepF});L.push({x:0,z:3.4,r:1.9,t:'Leave',f:leaveInt});for(const s of SEATS)if(IG[s.g].visible)L.push({x:s.x,z:s.z,r:1.05,t:s.t,f:()=>sitAt(s)});return L}
function intNear(){if(P.sit)return{t:P.sit.at,f:P.sit.af};const L=stations();let b=null,bd=1e9;for(const s of L){const d=H(P.x-INT.x-s.x,P.z-INT.z-s.z);if(d<s.r&&d<bd){bd=d;b=s}}return b}
const pay=(c,hp,msg)=>{const d=P.int,cost=d.k=='home'?0:c;if(S.money<cost){toast('Not enough cash ($'+cost+')');return}S.money-=cost;P.hp=Math.min(100,P.hp+hp);toast(msg+(cost?'  (-$'+cost+')':''))};
function eatF(){pay(15,35,'Delicious meal! +HP')}function drinkF(){pay(5,10,'Refreshing drink! +HP')}
function sleepF(){const d=P.int;if(d.k!='home'&&d.c!='hotel'){toast('You can only sleep at home or a hotel');return}if(d.k!='home'&&S.money<40){toast('A room costs $40');return}if(d.k!='home')S.money-=40;fadeIO(()=>{S.t=7;P.hp=100;wanted=0;heat=0;save();toast('You slept well. Good morning!')})}
function enterB(i){const d=DOORS[i];fadeIO(()=>{P.sit=null;P.int=d;intG.visible=true;IG.home.visible=d.k=='home'||d.c=='hotel';IG.kit.visible=d.k=='home'||d.c=='food'||d.c=='shop';IG.bar.visible=d.c!='home'&&d.k!='home';P.x=INT.x;P.z=INT.z+2.6;P.y=0;P.vx=P.vz=0;P.ang=Math.PI;yaw=0;CT.i=0;locT=0;pitch=.3})}
function leaveInt(){const d=P.int;if(!d)return;fadeIO(()=>{P.sit=null;P.int=null;intG.visible=false;P.x=d.x+d.nx*1.6;P.z=d.z+d.nz*1.6;P.vx=P.vz=0;P.ang=Math.atan2(d.nx,d.nz);yaw=P.ang+Math.PI;CT.i=0;locT=0})}
function doorUse(){if(P.sit){if(P.sit.af)P.sit.af();return 1}if(P.int){const s=intNear();if(s)s.f();return 1}if(!P.veh&&DNEAR>=0&&H(P.x-DOORS[DNEAR].x,P.z-DOORS[DNEAR].z)<3.7){enterB(DNEAR);return 1}if(!P.veh&&BNEAR){sitBench(BNEAR);return 1}return 0}
let DNEAR=-1,DOP=0;
function doorUpd(dt){entUpd(dt);if(dead){P.sit=null;if(P.int){P.int=null;intG.visible=false}}if(P.veh){dLeaf.visible=false;prompt2(Math.abs(P.veh.sp)>20?'Brake to exit (E)':'E: Exit vehicle');return}if(P.sit){sitTick(dt);return}tvUpd();
if(P.int){dLeaf.visible=false;const s=intNear();prompt2(s?'E: '+s.t:'');return}
let best=-1,bd=9;if(!P.veh)for(const d of DOORS){const q=H(P.x-d.x,P.z-d.z);if(q<bd){bd=q;best=d.i}}const near=bd<5?best:-1;
if(near!==DNEAR){if(DNEAR>=0){doorInst.setMatrixAt(DNEAR,DOORS[DNEAR].m);doorInst.instanceMatrix.needsUpdate=true}DNEAR=near;DOP=0;if(near>=0){doorInst.setMatrixAt(near,ZM);doorInst.instanceMatrix.needsUpdate=true}}
dLeaf.visible=DNEAR>=0;if(DNEAR>=0){const d=DOORS[DNEAR];DOP+=((bd<3.4?1:0)-DOP)*Math.min(1,dt*4);dLeaf.position.set(d.hx,0,d.hz);dLeaf.rotation.y=d.th+DOP*1.5;prompt2(bd<3.5?'E: Enter '+d.n:'')}else{BNEAR=nearBench();prompt2(BNEAR?'E: Sit down':nearVehPrompt())}}
// ---- colour style: ink outlines
const _mkV=mkV;mkV=function(...a){const v=_mkV(...a);if(CARTOON&&v&&v.g)inkify(v.g);return v};
if(CARTOON)$('c').style.filter='saturate(1.28) contrast(1.06)';

{const mm=$('mm');mm.style.pointerEvents='auto';mm.style.cursor='pointer';mm.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(playing)toggleMap()});const bmap=$('map');bmap.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();mapClick(e)})}
