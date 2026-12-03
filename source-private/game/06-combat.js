// ---------- COMBAT ----------
function noise(x,z,r){for(const a of A)if(a.k=='ped'&&!a.dead&&H(a.x-x,a.z-z)<r){a.fear=7;a.fx=x;a.fz=z}}
function crime(n){if(A.some(a=>a.k=='cop'&&!a.dead&&H(a.x-P.x,a.z-P.z)<90)||A.some(a=>a.k=='ped'&&!a.dead&&H(a.x-P.x,a.z-P.z)<35)||V.some(v=>v.cop&&H(v.x-P.x,v.z-P.z)<120)||R()<.3){if(n>wanted)wanted=n;heat=0}}
function vib(n){if(S.vib&&navigator.vibrate)try{navigator.vibrate(n)}catch(e){}}
function hurtP(d){if(dead)return;if(P.veh){P.veh.hp-=d*.7;if(P.veh.hp<=0)boom(P.veh)}else{P.hp-=d;vib(30)}}
function hurt(a,d,byP){if(a.dead||a.hp<=0)return;a.hp-=d;if(a.k=='ped'){a.fear=8;a.fx=P.x;a.fz=P.z}
if(a.hp<=0){a.dead=.01;a.g.rotation.x=-1.5;a.g.position.y=.3;if(byP){if(a.k=='ped')crime(1);else if(a.k=='cop'){wanted=Math.min(5,Math.max(wanted+1,2));heat=0}else{S.money+=40;S.kills++}}}else if(byP&&a.k=='cop')crime(2)}
function boom(v){if(v.dead)return;v.dead=.01;v.sp=0;v.g.traverse(o=>{if(o.material&&o.material!=hlM)o.material=mat(0x151515)});const f=new THREE.Mesh(new THREE.SphereGeometry(3,10,8),new THREE.MeshBasicMaterial({color:0xff8822,transparent:true,opacity:.8}));f.position.set(v.x,1.5,v.z);scene.add(f);fx.push({m:f,t:.5});sfx('boom');noise(v.x,v.z,60);
for(const a of A)if(H(a.x-v.x,a.z-v.z)<7)hurt(a,70,v==P.veh||v.tgt);if(H(P.x-v.x,P.z-v.z)<7||P.veh==v){P.hp-=45;if(P.veh==v)exitV(1)}vib(200)}
const tr=[],fx=[];
function shoot(){const w=W[wi];if(P.veh||P.rl>0||P.fireT>0||dead)return;if(P.mag<=0){reload();return}
P.mag--;P.fireT=w.r;sfx('shot');noise(P.x,P.z,60);vib(15);if(A.some(a=>a.k=='cop'&&H(a.x-P.x,a.z-P.z)<60))crime(2);
const o=cam.position.clone(),d0=new THREE.Vector3();cam.getWorldDirection(d0);let best=null,bd=1e9;
const cands=[...A.filter(a=>!a.dead).map(a=>({o:a,x:a.x,y:1.2,z:a.z,r:.7})),...V.filter(v=>v!=P.veh&&!v.dead).map(v=>({o:v,x:v.x,y:.9,z:v.z,r:2}))];
for(const c of cands){const dx=c.x-o.x,dy=c.y-o.y,dz=c.z-o.z,l=H(dx,dy,dz);if(l<90&&l>3&&c.o.k&&c.o.k!='ped'&&(dx*d0.x+dy*d0.y+dz*d0.z)/l>.985){d0.set(dx/l,dy/l,dz/l);break}}
for(let p=0;p<w.p;p++){const d=d0.clone().add(new THREE.Vector3((R()-.5)*w.s*2,(R()-.5)*w.s*2,(R()-.5)*w.s*2)).normalize();best=null;bd=1e9;
for(const c of cands){const dx=c.x-o.x,dy=c.y-o.y,dz=c.z-o.z,t=dx*d.x+dy*d.y+dz*d.z;if(t<0||t>90)continue;const px=dx-d.x*t,py=dy-d.y*t,pz=dz-d.z*t;if(H(px,py,pz)<c.r&&t<bd){bd=t;best=c}}
let tb=90;for(let s=3;s<90;s+=2)if(inB(o.x+d.x*s,o.y+d.y*s,o.z+d.z*s)||o.y+d.y*s<0){tb=s;break}
if(best&&bd<tb){const t=best.o;if(t.k)hurt(t,w.d,1);else{t.hp-=w.d*.7;crime(1);if(t.hp<=0)boom(t)}}else best=null;
const L=best&&bd<tb?bd:tb,s0=new THREE.Vector3(P.x,1.4,P.z),ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([s0,o.clone().addScaledVector(d,L)]),new THREE.LineBasicMaterial({color:0xffee99}));scene.add(ln);tr.push({m:ln,t:.06})}}
function reload(){if(P.rl<=0&&P.mag<W[wi].m&&!P.veh)P.rl=W[wi].rl}
function swap(){wi=(wi+1)%wAv();P.mag=W[wi].m;P.rl=0;toast(W[wi].n)}
