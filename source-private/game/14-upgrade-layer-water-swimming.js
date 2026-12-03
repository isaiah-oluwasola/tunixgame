// ================= UPGRADE LAYER: water, swimming, movement, camera, audio, detail =================
const AFX0=MW*.08,AFX1=AFX0+1000,AFZ0=MH+140,AFZ1=MH+222,WL=-.45;let WLc=WL;const LC=LK,ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function tgh(x,z){const dx=Math.max(-x,0,x-MW),dz=Math.max(-z,0,z-MH),dr=Math.hypot(dx,dz);if(dr<=0)return 0;const r1=1-Math.abs(Math.sin(x*.0063+z*.0041)),r2=1-Math.abs(Math.sin(x*.0107-z*.0083+2)),r3=1-Math.abs(Math.sin(x*.021+z*.019+4));const dl=Math.hypot(x-LC.x,z-LC.z)/LC.r,da=Math.hypot(Math.max(AFX0-60-x,0,x-AFX1-60),Math.max(AFZ0-40-z,0,z-AFZ1-25));return((r1*r1*.55+r2*r2*.3+r3*r3*.15)*200*ss(120,520,dr)*ss(1,1.5,dl)+Math.sin(x*.05)*Math.sin(z*.04)*1.2*ss(0,40,dr))*(1-ss(1100,1500,dr))*ss(0,60,dr)*ss(35,130,da)-9*(1-ss(.5,.98,dl))}
const gh=(x,z)=>poolAt(x,z)?-2:tgh(x,z);
const WPTS=[];POOLS.forEach(p=>WPTS.push(p[0],p[1]));for(let a=0;a<6.28;a+=.35)WPTS.push(LC.x+Math.cos(a)*LC.r*.9,LC.z+Math.sin(a)*LC.r*.9);
const wdist=(x,z)=>{let d=1e18;for(let i=0;i<WPTS.length;i+=2){const q=(WPTS[i]-x)*(WPTS[i]-x)+(WPTS[i+1]-z)*(WPTS[i+1]-z);if(q<d)d=q}return Math.max(0,Math.sqrt(d)-4)};










const CORES=navigator.hardwareConcurrency||4,MEM=navigator.deviceMemory||6;
function autoQ(){return matchMedia('(pointer:coarse)').matches?(MEM<=4||CORES<=6?0:1):(CORES>=8?2:1)}
function tPatch(x0,z0,nx,nz,S,skip){const pos=[],col=[],idx=[],r=rng(5);
for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+i*S,z=z0+j*S,h=tgh(x,z),n=(r()-.5)*.08,dl=Math.hypot(x-LC.x,z-LC.z)/LC.r;let c;if(dl<1.2&&h<-.3)c=[.25+n,.22+n,.15+n];else if(dl<1.14&&h<1.6)c=[.8+n,.7+n,.48+n];else if(h<30)c=[.22+n,.34+n*2,.15+n];else if(h<95)c=[.42+n,.38+n,.33+n];else c=[.9,.92,.95];pos.push(x,h-.06,z);col.push(...c)}
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const xa=x0+i*S,za=z0+j*S;if(skip(xa,za,S))continue;const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;idx.push(a,c,b,b,c,d)}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();scene.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1})))}
{const S=30,x0=-1500,z0=-1500,nx=Math.ceil((MW+3000)/S),nz=Math.ceil((MH+3000)/S),lx0=x0+S*Math.floor((LC.x-300-x0)/S),lz0=z0+S*Math.floor((LC.z-300-z0)/S),LN=20;
const inLake=(xa,za)=>xa>=lx0&&xa<lx0+LN*S&&za>=lz0&&za<lz0+LN*S;
tPatch(x0,z0,nx,nz,S,(xa,za,s)=>(xa>=-1&&xa+s<=MW+1&&za>=-1&&za+s<=MH+1)||inLake(xa,za));
tPatch(lx0,lz0,LN*6,LN*6,5,()=>false)}







const wu={t:{value:0},nf:{value:0},hor:{value:sky.material.uniforms.hor.value},top:{value:sky.material.uniforms.top.value},sd:{value:sky.material.uniforms.sd.value},sc:{value:sky.material.uniforms.sc.value},dc:{value:new THREE.Color(.03,.17,.24)},fn:{value:60},ff:{value:600}};
const WV='float H(vec2 p){return sin(p.x*.18+t*1.1)*.18+sin(p.y*.23-t*.9)*.12+sin((p.x+p.y)*.41+t*1.7)*.07+sin(p.x*.9-t*2.1)*.02;}';
const wMat=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,uniforms:wu,
vertexShader:'uniform float t;attribute float dpt;varying float dpv;'+WV+'varying vec3 wp,nr;void main(){dpv=dpt;vec2 p=position.xz;float h=H(p),hx=H(p+vec2(.6,0.))-h,hz=H(p+vec2(0.,.6))-h;nr=normalize(vec3(-hx/.6,1.,-hz/.6));wp=vec3(p.x,h+'+WL.toFixed(2)+',p.y);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
fragmentShader:'uniform vec3 hor,top,sd,sc,dc;uniform float t,nf,fn,ff;varying float dpv;varying vec3 wp,nr;void main(){vec3 v=normalize(cameraPosition-wp);float fd=length(cameraPosition-wp);'+
'if(cameraPosition.y<wp.y){gl_FragColor=vec4(mix(dc,hor,.35)*(1.-nf*.7)*1.4,.55);return;}'+
'vec3 n=normalize(nr+vec3(sin(wp.x*1.7+t*2.)*.04,0.,cos(wp.z*1.9-t*2.3)*.04));float d=clamp(dpv,0.,12.);'+
'float fr=pow(1.-max(dot(n,v),0.),3.);vec3 sk=mix(hor,top,clamp(reflect(-v,n).y,0.,1.));float sp=pow(max(dot(reflect(-normalize(sd),n),v),0.),90.);'+
'vec3 base=mix(vec3(.16,.38,.38),dc,smoothstep(0.,5.,d));vec3 c=mix(base,sk,.2+fr*.65)*(1.-nf*.75)+sc*sp*2.5;'+
'float fo=1.-smoothstep(0.,.9,d+sin(wp.z*.45+t*1.3)*.2+sin(t*1.6+wp.x*.3)*.12);fo*=.55+.45*step(.35,fract(sin(dot(floor(wp.xz*3.),vec2(12.9,78.2)))*43758.5));'+
'c=mix(c,vec3(.95)*(1.-nf*.7),clamp(fo,0.,1.));float a=mix(.35,.9,smoothstep(0.,3.,d));a=max(a,fo);c=mix(c,hor,smoothstep(fn,ff,fd));gl_FragColor=vec4(c,a);}'});
const wMat2=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:wu,vertexShader:wMat.vertexShader.replace('h+-0.45','h*.12+.02'),fragmentShader:wMat.fragmentShader});
{const W={pos:[],dpt:[],idx:[]},F={pos:[],nor:[],idx:[]},Wl={pos:[],nor:[],idx:[]};
for(const p of POOLS){const T=tri(p,[]),o=W.pos.length/3,o2=F.pos.length/3;for(const v of T.v){W.pos.push(v.x,0,v.y);W.dpt.push(1.3);F.pos.push(v.x,-2,v.y);F.nor.push(0,1,0)}for(const k of T.t){W.idx.push(o+k);F.idx.push(o2+k)}
const n=p.length;for(let i=0;i<n;i+=2){const j=(i+2)%n,o3=Wl.pos.length/3;Wl.pos.push(p[i],0,p[i+1],p[j],0,p[j+1],p[i],-2,p[i+1],p[j],-2,p[j+1]);for(let k=0;k<4;k++)Wl.nor.push(0,1,0);Wl.idx.push(o3,o3+2,o3+1,o3+1,o3+2,o3+3)}}
const mk=(P,N,I,M)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));if(N)g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);const m=new THREE.Mesh(g,M);m.frustumCulled=false;scene.add(m);return m};
mk(F.pos,F.nor,F.idx,new THREE.MeshStandardMaterial({color:0x2aa4c4,roughness:.5}));mk(Wl.pos,Wl.nor,Wl.idx,new THREE.MeshStandardMaterial({color:0xbfe6ef,roughness:.6,side:THREE.DoubleSide}));
const pw=mk(W.pos,null,W.idx,wMat);pw.geometry.setAttribute('dpt',new THREE.Float32BufferAttribute(W.dpt,1));pw.renderOrder=2;
}
{const g=new THREE.PlaneGeometry(LC.r*2.6,LC.r*2.6,110,110).rotateX(-PI/2).translate(LC.x,0,LC.z),p=g.attributes.position,d=new Float32Array(p.count);for(let i=0;i<p.count;i++)d[i]=Math.max(0,WL-tgh(p.getX(i),p.getZ(i)));g.setAttribute('dpt',new THREE.BufferAttribute(d,1));const m=new THREE.Mesh(g,wMat);m.frustumCulled=false;m.renderOrder=2;scene.add(m)}
const RGH=[];for(const r of ROADS)for(let i=0;i<r.p.length-2;i+=2){const ax=r.p[i],az=r.p[i+1],ex=r.p[i+2]-ax,ez=r.p[i+3]-az,o={ax,az,ex,ez,hw:r.w/2+.8,l2:ex*ex+ez*ez||1e-9,x0:Math.min(ax,ax+ex),x1:Math.max(ax,ax+ex),z0:Math.min(az,az+ez),z1:Math.max(az,az+ez)};hput(RGH,o,o.hw)}
function onRoad(x,z){const i=Math.floor(x/CS),j=Math.floor(z/CS);if(i<0||j<0||i>=GW||j>=GHH)return 0;const L=RGH[j*GW+i];if(L)for(const o of L){let t=((x-o.ax)*o.ex+(z-o.az)*o.ez)/o.l2;t=t<0?0:t>1?1:t;const dx=x-o.ax-o.ex*t,dz=z-o.az-o.ez*t;if(dx*dx+dz*dz<o.hw*o.hw)return 1}return 0}
const RIVS=[];
function inRiver(x,z){for(const r of RIVS){const hw=r.w/2-.4;for(let i=0;i<r.p.length-2;i+=2){const ax=r.p[i],az=r.p[i+1],ex=r.p[i+2]-ax,ez=r.p[i+3]-az;if(x<Math.min(ax,ax+ex)-hw||x>Math.max(ax,ax+ex)+hw||z<Math.min(az,az+ez)-hw||z>Math.max(az,az+ez)+hw)continue;const l2=ex*ex+ez*ez||1e-9;let t=((x-ax)*ex+(z-az)*ez)/l2;t=t<0?0:t>1?1:t;const dx=x-ax-ex*t,dz=z-az-ez*t;if(dx*dx+dz*dz<hw*hw)return!onRoad(x,z)&&!inB(x,1,z)}}return 0}
{let ne=-1,bx=-1;GN.forEach((n,i)=>{if(n.c<=5&&n.o.length&&n.x>bx&&n.x<MW-15){bx=n.x;ne=i}});if(ne>=0){const n=GN[ne],C2={pos:[],nor:[],uv:[],idx:[]};ribbon(C2,[n.x,n.z,MW+40,n.z,MW+90,(n.z+LC.z)/2,LC.x-LC.r*.93,LC.z],8,.045,12);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(C2.pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(C2.nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(C2.uv,2));g.setIndex(C2.idx);const m=new THREE.Mesh(g,ROADM[2]);m.receiveShadow=true;scene.add(m)}}
let locT=0;function locUpd(dt){locT-=dt;if(locT>0)return;locT=.5;if(P.veh&&P.veh.air)return;if(P.int){$('loc').textContent=P.int.n;return}let bd=1e9,nm=-1;for(const r of ROADS){if(r.nm<0||r.c>5)continue;for(let i=0;i<r.p.length-2;i+=2){const ax=r.p[i],az=r.p[i+1],ex=r.p[i+2]-ax,ez=r.p[i+3]-az,l2=ex*ex+ez*ez||1e-9;let t=((P.x-ax)*ex+(P.z-az)*ez)/l2;t=t<0?0:t>1?1:t;const d=(P.x-ax-ex*t)**2+(P.z-az-ez*t)**2;if(d<bd){bd=d;nm=r.nm}}}$('loc').textContent=(bd<900&&nm>=0?MAPD.n[nm]+' \u00b7 ':'')+MAPD.nm}


// splash / ripples / bubbles pools
const SPN=100,spP=new Float32Array(SPN*3).fill(-999),spV=new Float32Array(SPN*3),spL=new Float32Array(SPN);let spI=0;
const spG=new THREE.BufferGeometry();spG.setAttribute('position',new THREE.BufferAttribute(spP,3));const spM=new THREE.Points(spG,new THREE.PointsMaterial({size:.28,color:0xeaf6ff,transparent:true,opacity:.85,depthWrite:false}));spM.frustumCulled=false;scene.add(spM);
const BN=36,bbP=new Float32Array(BN*3).fill(-999),bbG=new THREE.BufferGeometry();bbG.setAttribute('position',new THREE.BufferAttribute(bbP,3));const bbM=new THREE.Points(bbG,new THREE.PointsMaterial({size:.14,color:0xbfeeff,transparent:true,opacity:.7,depthWrite:false}));bbM.frustumCulled=false;scene.add(bbM);let bbI=0;
const rings=[...Array(8)].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.35,.5,28).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));m.visible=false;m.renderOrder=3;scene.add(m);return{m,t:0,s:1}});let rgI=0;
function ring(x,z,s){const r=rings[rgI++%8];r.m.position.set(x,WLc+.04,z);r.t=1;r.s=s;r.m.visible=true}
function splash(x,z,k){ring(x,z,k);if(!Q||Q.fx<1&&k<1)return;const n=Math.round((Q&&Q.fx?30:14)*k);for(let i=0;i<n;i++){const j=spI++%SPN,a=R()*PI*2,v=(1+R()*2.5)*k;spP[j*3]=x;spP[j*3+1]=WLc;spP[j*3+2]=z;spV[j*3]=Math.cos(a)*v*.6;spV[j*3+1]=2+R()*4*k;spV[j*3+2]=Math.sin(a)*v*.6;spL[j]=1}sfx2('splash',k)}
// camera
const CT={x:0,y:0,z:0,i:0};let shk=0,wob=0,fovC=65;
function camT(dt){const t=P.veh||P,k=1-Math.exp(-dt*(P.veh?9:16)),ty=P.veh?(P.veh.y||0):P.y;if(!CT.i||H(CT.x-t.x,CT.z-t.z)>30){CT.x=t.x;CT.z=t.z;CT.y=ty;CT.i=1}CT.x+=(t.x-CT.x)*k;CT.z+=(t.z-CT.z)*k;CT.y+=(ty-CT.y)*(1-Math.exp(-dt*(P.sw?3:8)));return CT}
function camFx(dt){wob+=dt;if(P.int){cam.position.x=Math.max(INT.x-5.7,Math.min(INT.x+5.7,cam.position.x));cam.position.z=Math.max(INT.z-4.3,Math.min(INT.z+4.2,cam.position.z));cam.position.y=Math.min(cam.position.y,2.9);cam.lookAt(P.x,P.y+1.4,P.z)}const sp=P.veh?Math.abs(P.veh.sp)/P.veh.t.sp:Math.min(1,(P.cs||0)/6.5);shk=Math.max(0,shk-dt*3);const uw=cam.position.y<WL;
let tf=65+sp*(P.veh?10:6)+(uw?2:0)+(uw?Math.sin(wob*2.2)*1.2:0);fovC+=(tf-fovC)*Math.min(1,dt*4);if(Math.abs(cam.fov-fovC)>.05){cam.fov=fovC;cam.updateProjectionMatrix()}
let by=0,bx=0;if(!P.veh&&!P.sw&&P.y<=gh(P.x,P.z)+.1&&(P.cs||0)>1){by=Math.sin(P.ph*2)*.025*Math.min(1,P.cs/6);bx=Math.sin(P.ph)*.012}
else if(P.sw){by=Math.sin(wob*1.6)*.05}
if(P.veh&&Math.abs(P.veh.sp)>8)by+=(Math.random()-.5)*.012*sp;
cam.position.y+=by+Math.sin(wob*55)*shk*.06;cam.translateX(bx+Math.cos(wob*47)*shk*.05)}
// physics: jump, land, swim
function phys(dt,gy){if(P.sit){P.y=P.sit.y;P.vy=0;P.air=0;return}const wasAir=P.air,top=(P.rv?.03:WL)-.3;
if(P.sw&&P.y<=top+(P.rv?.6:.25)){const up=K.Space||B.j,dn=K.ControlLeft||K.KeyC||B.c;if(up&&P.y>=top-.25){const ax=P.x+Math.sin(P.ang)*1.3,az=P.z+Math.cos(P.ang)*1.3;if(gh(ax,az)>=-.2){P.x=ax;P.z=az;P.y=gh(ax,az)+.05;P.vy=3.5;P.sw=0;P.rv=0;P.rvc=.9;P.air=1;return}}if(dn&&!P.rv)P.dv=1;if(P.y>=top-.1&&!dn)P.dv=0;
const tv=P.rv?(top-P.y)*4:dn?-2.6:up?2.6:(P.dv?0:(top-P.y)*3);P.vy+=(tv-P.vy)*Math.min(1,dt*4);P.y=Math.max(P.rv?-9:gy+.3,Math.min(top+.02,P.y+P.vy*dt));P.air=0;if(P.y>=top&&P.vy>0)P.vy=0;if(!P.inW)P.vy=Math.min(P.vy,-1);}
else if(P.wd&&P.y<=top+.3&&P.vy<=0&&!(K.Space||B.j)){P.y+=(gy-P.y)*Math.min(1,dt*8);P.vy=0;P.air=0}
else{if((K.Space||B.j)&&P.y<=gy+.05&&!P.cr){P.vy=6.5;P.jt=.25}P.vy-=18*dt;const vy0=P.vy;P.y=Math.max(gy,P.y+P.vy*dt);if(P.y<=gy&&P.vy<0){P.vy=0;if(P.air&&vy0<-3){P.lt=.3;shk=Math.min(.8,-vy0*.04);if(P.wd||P.sw)splash(P.x,P.z,Math.min(1.6,-vy0*.1));else step(1.6)}}P.air=P.y>gy+.08}
if((P.wd||P.sw)&&!P.inW){splash(P.x,P.z,P.sw?1.3:.6)}P.inW=P.wd||P.sw;
if(P.lt>0)P.lt-=dt;if(P.jt>0)P.jt-=dt}
// player animation: phase-locked gait, jump/land, crouch, swim
function panim(dt,aim,gy){const u=P.g.userData,g=P.g,cs=P.cs||0;g.rotation.order='YXZ';if(P.sit){g.rotation.x=0;g.scale.y=1;u.l[0].rotation.x=u.l[1].rotation.x=-1.5;u.ar[0].rotation.x=u.ar[1].rotation.x=-.7;return}
if(P.sw){const mv=Math.min(1,cs/2.4);P.sph=(P.sph||0)+dt*(3.5+cs*2.2);const w=Math.sin(P.sph);
const tp=(P.dv||mv>.1)?1.25:.25;P.pt=(P.pt||0)+(tp-(P.pt||0))*Math.min(1,dt*3);g.rotation.x=P.pt;g.scale.y+=(1-g.scale.y)*Math.min(1,dt*8);
u.l[0].rotation.x=w*.5;u.l[1].rotation.x=-w*.5;u.ar[0].rotation.x=-2.4+Math.sin(P.sph*.5)*(.5+mv);u.ar[1].rotation.x=-2.4+Math.sin(P.sph*.5+PI)*(.5+mv);
P.bT=(P.bT||0)-dt;if(P.y<WL-.5&&P.bT<0){P.bT=.12;const j=bbI++%BN;bbP[j*3]=P.x+(R()-.5);bbP[j*3+1]=P.y+1.2;bbP[j*3+2]=P.z+(R()-.5)}
if(P.y>=WL-.5&&mv>.3&&R()<dt*5)ring(P.x+(R()-.5),P.z+(R()-.5),.5);return}
P.ph=(P.ph||0)+cs*dt*1.9;const run=Math.min(1,cs/3.6),spr=Math.max(0,Math.min(1,(cs-3.6)/2.9)),air=P.air;
let amp=(.5*run+.5*spr)*(P.cr?.6:1)*(P.wd?.7:1),s=Math.sin(P.ph)*amp;
const sg=Math.sign(Math.sin(P.ph));if(sg!==P.sg&&cs>1&&!air){P.sg=sg;step(cs/6.5)}P.sg=sg||P.sg;
let L0=s,L1=-s,A0=-s*.9,A1=s*.9;const bend=spr*.5;
if(air){L0=-.7;L1=.35;A0=-1.4;A1=-1.4}
if(aim){A1=-1.5;A0=-1.4}else if(!air){A0-=bend;A1-=bend}
u.l[0].rotation.x=L0;u.l[1].rotation.x=L1;u.ar[0].rotation.x=A0;u.ar[1].rotation.x=A1;
const lean=spr*.16+(cs>.5?run*.04:0)+(P.lt>0?.12:0);P.pt=(P.pt||0)+(lean-(P.pt||0))*Math.min(1,dt*8);g.rotation.x=P.pt;
const sy=P.cr?.82:(P.lt>0?1-.12*Math.sin(P.lt/.3*PI):1);g.scale.y+=(sy-g.scale.y)*Math.min(1,dt*12)}
// audio helpers + ambience
let lp=null,ambG=null,waveG=null,windG=null;
function nz(f,dur,v,type){if(!AC||!nb)return;const sr=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter(),t=AC.currentTime;sr.buffer=nb;b.type=type||'lowpass';b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);sr.connect(b).connect(g).connect(master);sr.start(t,R()*1.5,dur+.05)}
function step(k){if(P.sw)return;const sand=wdist(P.x,P.z)<14,wet=P.wd;if(wet){nz(1800,.18,.16*k,'bandpass');ring(P.x,P.z,.35)}else nz(sand?500:wet?900:1100+R()*500,.07,.14*k*(P.cr?.5:1),'lowpass')}
function sfx2(t,k){if(t=='splash')nz(2400,.5,Math.min(.5,.25*k),'bandpass')}
const _au=audio;audio=function(){const r=_au();if(AC&&!lp){lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=22000;master.disconnect();master.connect(lp);lp.connect(AC.destination);
const mk=(f,type,q)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb;s.loop=true;b.type=type;b.frequency.value=f;g.gain.value=0;s.connect(b).connect(g).connect(master);s.start();return g};waveG=mk(700,'lowpass');windG=mk(450,'bandpass')}return r};
// world update: water anim, particles, underwater, ambience
const uwC=new THREE.Color(.02,.2,.27);let uwk=0,wT=0;
function wupd(dt){cloudUpd(dt);tlUpd(dt);locUpd(dt);doorUpd(dt);placeUpd(dt);parkVis(dt);airUpd(dt);navUpd(dt);wT+=dt;wu.t.value=wT;wu.nf.value=nf;wu.fn.value=scene.fog.near;wu.ff.value=scene.fog.far;
const uw=cam.position.y<WL;uwk+=((uw?1:0)-uwk)*Math.min(1,dt*(uw?14:8));
const f=scene.fog;f.color.lerp(uwC.clone().multiplyScalar(.3+(1-nf)*.9),uwk);f.near=60*(1-uwk)+1*uwk;f.far=Q.dd*2*(1-uwk)+42*uwk;sky.visible=uwk<.5;scene.background=uwk>.5?f.color:null;$('uw').style.opacity=uwk;
cam.far=Q.dd*2+100;
for(let i=0;i<SPN;i++)if(spL[i]>0){spL[i]-=dt*1.4;spV[i*3+1]-=12*dt;spP[i*3]+=spV[i*3]*dt;spP[i*3+1]+=spV[i*3+1]*dt;spP[i*3+2]+=spV[i*3+2]*dt;if(spP[i*3+1]<WLc||spL[i]<=0){spL[i]=0;spP[i*3+1]=-999}}spG.attributes.position.needsUpdate=true;
for(let i=0;i<BN;i++)if(bbP[i*3+1]>-900){bbP[i*3+1]+=dt*1.2;bbP[i*3]+=Math.sin(wT*3+i)*dt*.2;if(bbP[i*3+1]>WL)bbP[i*3+1]=-999}bbG.attributes.position.needsUpdate=true;
for(const r of rings)if(r.t>0){r.t-=dt*.9;const sc=1+(1-r.t)*5*r.s;r.m.scale.set(sc,1,sc);r.m.material.opacity=Math.max(0,r.t*.6);if(r.t<=0)r.m.visible=false}
if(AC&&lp){lp.frequency.setTargetAtTime(uw?420:22000,AC.currentTime,.08);const dsh=wdist(P.x,P.z),near=Math.max(0,1-dsh/140);waveG.gain.value=near*(.07+.03*Math.sin(wT*.5));windG.gain.value=.012+.008*Math.sin(wT*.23)+(wet?.0:0)+(P.veh?Math.abs(P.veh.sp)*.0007:0)}}
// street detail: benches, bins, shrubs along sidewalks







// ---- traffic lights at real junctions ----
let tlC=0,tlP=-1;const tlH=[];let tlLm=[];
function tlS(ax){return ax?(tlP==2?'g':tlP==3?'y':'r'):(tlP==0?'g':tlP==1?'y':'r')}
(()=>{const arms=[];GN.forEach((n,ni)=>{if(!n.sg)return;GN.forEach(m=>{for(const e of m.o)if(e.t==ni){const dx=n.x-m.x,dz=n.z-m.z,l=H(dx,dz)||1;arms.push({n,hx:dx/l,hz:dz/l,w:e.w})}})});
const K=arms.length,m=new THREE.Matrix4(),q=new THREE.Quaternion(),q0=new THREE.Quaternion(),ps=new THREE.Vector3(),sc=new THREE.Vector3(1,1,1),ay=new THREE.Vector3(0,1,0);
const hb=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,1.5,.3),mat(0x111111),K),pl=new THREE.InstancedMesh(new THREE.CylinderGeometry(.1,.12,5.5,6),mat(0x333333),K);
tlLm=[0,1,2].map(()=>new THREE.InstancedMesh(new THREE.SphereGeometry(.2,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),K));
arms.forEach((a,k)=>{const rx=-a.hz,rz=a.hx,px=a.n.x-a.hx*7.5+rx*(a.w/2+1.2),pz=a.n.z-a.hz*7.5+rz*(a.w/2+1.2),hx=px-rx*.9,hz=pz-rz*.9;
m.makeTranslation(px,2.75,pz);pl.setMatrixAt(k,m);q.setFromAxisAngle(ay,Math.atan2(-a.hx,-a.hz));ps.set(hx,5.2,hz);m.compose(ps,q,sc);hb.setMatrixAt(k,m);
tlLm.forEach((l,n)=>{ps.set(hx-a.hx*.2,5.7-n*.5,hz-a.hz*.2);m.compose(ps,q0,sc);l.setMatrixAt(k,m)});tlH.push(Math.abs(a.hx)>Math.abs(a.hz)?0:1)});
scene.add(hb,pl,...tlLm)})();
const tlCol=[[0xff2a1a,0x2a0505],[0xffb020,0x2a1c05],[0x20ff60,0x052a10]],cc=new THREE.Color();
function tlUpd(dt){tlC=(tlC+dt)%24;const p=tlC<10?0:tlC<12?1:tlC<22?2:3;if(p==tlP)return;tlP=p;if(!tlH.length)return;
tlH.forEach((ax,k)=>{const st=tlS(ax);tlLm.forEach((l,n)=>{l.setColorAt(k,cc.setHex(tlCol[n][(st=='r'&&n==0||st=='y'&&n==1||st=='g'&&n==2)?0:1]))})});tlLm.forEach(l=>{if(l.instanceColor)l.instanceColor.needsUpdate=true})}
function boatUpd(){}





















