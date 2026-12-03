// ================= GPS WAYPOINT NAVIGATION (tap the map, follow the pink route) =================
const NAV={on:0,x:0,z:0,name:'',route:null,ri:0,t:0,rt:-99,off:0};
const NAVBEAM=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,70,16,1,true).translate(0,35,0),new THREE.MeshBasicMaterial({color:0xff3df2,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide}));NAVBEAM.visible=false;scene.add(NAVBEAM);
const NAVRIB=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:0xff3df2,transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-8}));NAVRIB.visible=false;NAVRIB.frustumCulled=false;scene.add(NAVRIB);
let GNU=null;function buildGNU(){GNU=GN.map(()=>[]);GN.forEach((q,i)=>{for(const e of q.o){GNU[i].push({t:e.t});GNU[e.t].push({t:i})}});return GNU}
function astar(s,g,und){const n=GN.length,gs=new Float64Array(n).fill(Infinity),fs=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),done=new Uint8Array(n),open=[s],hz=i=>H(GN[i].x-GN[g].x,GN[i].z-GN[g].z);gs[s]=0;fs[s]=hz(s);
while(open.length){let bi=0;for(let i=1;i<open.length;i++)if(fs[open[i]]<fs[open[bi]])bi=i;const u=open.splice(bi,1)[0];if(done[u])continue;done[u]=1;if(u===g){const p=[];for(let c=g;c>=0;c=prev[c])p.push(c);return p.reverse()}
for(const e of(und?(GNU||buildGNU())[u]:GN[u].o)){const v=e.t;if(done[v])continue;const d=gs[u]+H(GN[v].x-GN[u].x,GN[v].z-GN[u].z);if(d<gs[v]){gs[v]=d;prev[v]=u;fs[v]=d+hz(v);open.push(v)}}}return null}
function navCompute(){const s=nearestNode(P.x,P.z),g=nearestNode(NAV.x,NAV.z);let pts=[P.x,P.z];if(s>=0&&g>=0){const und=!P.veh;NAV.mode=und?0:1;const p=astar(s,g,und);if(p)for(const i of p)pts.push(GN[i].x,GN[i].z)}pts.push(NAV.x,NAV.z);NAV.route=pts;NAV.ri=0;NAV.rt=tick;NAV.off=0;navRib()}
function navRib(){const r=NAV.route;if(!r||P.veh&&P.veh.air){NAVRIB.visible=false;return}const pts=[P.x,P.z];let acc=0,px=P.x,pz=P.z;for(let i=NAV.ri+1;i<r.length/2;i++){const x=r[i*2],z=r[i*2+1];acc+=H(x-px,z-pz);pts.push(x,z);px=x;pz=z;if(acc>650)break}if(pts.length<4){NAVRIB.visible=false;return}
const C={pos:[],nor:[],uv:[],idx:[]};ribbon(C,pts,2.6,.08,12);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(C.pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(C.nor,3));g.setIndex(C.idx);NAVRIB.geometry.dispose();NAVRIB.geometry=g;NAVRIB.visible=true}
function navSet(x,z,name){NAV.on=1;NAV.x=x;NAV.z=z;NAV.name=name;NAV.t=0;NAVBEAM.position.set(x,0,z);NAVBEAM.visible=true;navCompute();$('nav').style.display='flex';toast('GPS: route to '+name)}
function navClear(){NAV.on=0;NAV.fly=0;NAV.route=null;NAVBEAM.visible=false;NAVRIB.visible=false;$('nav').style.display='none'}
const fmtD=d=>d>=1000?(d/1000).toFixed(1)+' km':Math.round(d/10)*10+' m';
function navUpd(dt){if(!NAV.on)return;if(P.int){$('nav').style.display='none';return}$('nav').style.display='flex';const dd=H(P.x-NAV.x,P.z-NAV.z);if(NAV.fly===1&&P.veh&&P.veh.air){navSetFly(true);return}if(NAV.fly===2&&!(P.veh&&P.veh.air)){navSetFly(false);return}if(dd<22){if(NAV.fly===1){if(!NAV.msg){NAV.msg=1;toast('At the airfield: board a plane, jet or helicopter, then fly '+TDIR)}}else{toast('You have arrived');navClear();return}}
const air=P.veh&&P.veh.air;if(!air&&(P.veh?1:0)!==NAV.mode&&tick-NAV.rt>1.5)navCompute();NAV.t-=dt;if(NAV.t<=0){NAV.t=1;const r=NAV.route;if(!air&&r){let bd=1e9,bi=NAV.ri;for(let i=Math.max(0,NAV.ri-1);i<Math.min(r.length/2,NAV.ri+40);i++){const d=H(r[i*2]-P.x,r[i*2+1]-P.z);if(d<bd){bd=d;bi=i}}NAV.ri=bi;NAV.off=bd;if(bd>45&&tick-NAV.rt>3)navCompute();else navRib()}else if(air)NAVRIB.visible=false}
// arrow + distance
let tx=NAV.x,tz=NAV.z,rem=dd;if(!air&&NAV.route){const r=NAV.route;rem=H(P.x-r[NAV.ri*2],P.z-r[NAV.ri*2+1]);for(let i=NAV.ri;i<r.length/2-1;i++)rem+=H(r[i*2+2]-r[i*2],r[i*2+3]-r[i*2+1]);for(let i=NAV.ri;i<r.length/2;i++){if(H(r[i*2]-P.x,r[i*2+1]-P.z)>22){tx=r[i*2];tz=r[i*2+1];break}}}
const dx=tx-P.x,dz=tz-P.z,l=H(dx,dz)||1,f=[-Math.sin(yaw),-Math.cos(yaw)],rr=[Math.cos(yaw),-Math.sin(yaw)],ang=Math.atan2((dx*rr[0]+dz*rr[1])/l,(dx*f[0]+dz*f[1])/l);
$('navarr').style.transform='rotate('+ang+'rad)';$('navtxt').textContent=NAV.name+'  \u00b7  '+fmtD(rem)}
function navDraw(g,T,h,size,sc,rot){if(!NAV.on)return;const r=NAV.route;if(r&&r.length>=4){g.save();g.lineJoin=g.lineCap='round';g.strokeStyle='#ff3df2';g.lineWidth=Math.max(2.5,size/70);g.beginPath();let q=T(P.x,P.z);g.moveTo(q[0],q[1]);for(let i=NAV.ri+1;i<r.length/2;i++){q=T(r[i*2],r[i*2+1]);g.lineTo(q[0],q[1])}g.stroke();g.restore()}
let[a,b]=T(NAV.x,NAV.z);if(rot){const d=H(a-h,b-h),m=h-9;if(d>m){a=h+(a-h)*m/d;b=h+(b-h)*m/d}}g.fillStyle='#ff3df2';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(a,b,size/34,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(a,b,size/80,0,7);g.fill()}
function mapUI(g,size){otherUI(g,size);g.font='bold 15px system-ui,sans-serif';g.textAlign='center';g.fillStyle='rgba(0,0,0,.65)';g.fillRect(size-92,8,84,30);g.fillRect(size-92,42,84,30);g.fillStyle='#fff';g.fillText('CLOSE',size-50,28);g.fillStyle=NAV.on?'#ff9cf6':'#8a8f99';g.fillText('CLEAR GPS',size-50,62);g.textAlign='left';g.font='14px system-ui,sans-serif';g.fillStyle='#ffe28a';g.fillText('Tap anywhere or a place name to set a GPS route',14,52)}
function mapClick(e){const c=$('map'),r=c.getBoundingClientRect(),size=c.width,px=(e.clientX-r.left)*size/r.width,py=(e.clientY-r.top)*size/r.height;
{const R=otherRect(size);if(px>R.x&&px<R.x+R.w&&py>R.y&&py<R.y+R.h){navSetFly(P.veh&&P.veh.air);return}}if(px>size-92&&py<40){toggleMap();return}if(px>size-92&&py>=40&&py<76){navClear();toast('GPS cleared');return}
const sc=size/(MW+760),cx=(MW+700)/2,cz=(MH+300)/2;let x=cx+(px-size/2)/sc,z=cz+(py-size/2)/sc,best=null,bd=30/sc;
for(const p of PLACES){if(p.c=='area')continue;const d=H(p.x-x,p.z-z);if(d<bd){bd=d;best=p}}if(best){x=best.x;z=best.z}
if(x<0||z<0||x>MW+700||z>MH+300){toast('Pick a spot on the map');return}navSet(x,z,best?best.n:'Waypoint')}

// ---- the other map on the map screen + flying between the two cities
const OTHERD=MAPSEL==2?MAPD1:MAPD2,OTHN=MAPSEL==2?'Maitama, Abuja':'Second City (Manzini)',TDIR=MAPSEL==1?'EAST':'WEST';
const OTHCV=(()=>{const K=.09,c=document.createElement('canvas');c.width=Math.ceil(OTHERD.w*K);c.height=Math.ceil(OTHERD.h*K);const g=c.getContext('2d');g.scale(K,K);g.fillStyle='#10151b';g.fillRect(0,0,OTHERD.w,OTHERD.h);g.fillStyle='#2f3642';for(const b of OTHERD.b){const p=dec(b[1]);g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.fill()}
g.lineCap=g.lineJoin='round';for(const r of OTHERD.r){if(r[0]>5)continue;const p=dec(r[4]);g.strokeStyle=r[0]<=1?'#aab3c2':r[0]<=4?'#8b95a6':'#5b6574';g.lineWidth=r[0]<=1?22:r[0]<=4?16:10;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.stroke()}return c})();
function otherRect(size){const pw=Math.min(size*.5,330),ih=(pw-16)*OTHCV.height/OTHCV.width;return{x:size-pw-10,y:size-ih-72,w:pw,h:ih+62,ih}}
function otherUI(g,size){const R=otherRect(size);g.save();g.fillStyle='rgba(8,10,14,.92)';g.fillRect(R.x,R.y,R.w,R.h);g.strokeStyle='#7bdcff';g.lineWidth=2;g.strokeRect(R.x,R.y,R.w,R.h);g.drawImage(OTHCV,R.x+8,R.y+24,R.w-16,R.ih);g.textAlign='left';g.fillStyle='#7bdcff';g.font='bold 13px system-ui,sans-serif';g.fillText('OTHER MAP \u2014 '+OTHN,R.x+8,R.y+17);g.fillStyle='#ffe28a';g.font='12px system-ui,sans-serif';g.fillText('\u2708 Fly '+TDIR+' ~3 km past the map edge',R.x+8,R.y+R.h-24);g.fillText('Tap here = GPS to the airfield / flight path',R.x+8,R.y+R.h-8);
const sc=size/(MW+760),cx=(MW+700)/2,Y=size/2;g.font='bold 15px system-ui,sans-serif';g.lineWidth=3;g.strokeStyle='#000';g.fillStyle='#7bdcff';if(MAPSEL==1){g.textAlign='right';const t=OTHN+' \u2192  \u2708';g.strokeText(t,size-100,Y);g.fillText(t,size-100,Y)}else{g.textAlign='left';const px=size/2+(0-cx)*sc,t='\u2708  \u2190 '+OTHN;g.strokeText(t,px+6,Y);g.fillText(t,px+6,Y)}g.restore()}
function navSetFly(inAir){const east=MAPSEL==1;if(inAir){navSet(east?MW+2800:-2800,MH/2,OTHN+' \u2014 fly '+TDIR);NAV.fly=2}else{navSet(AF.x0+300,AF.z0+61,'Airfield \u2014 board an aircraft, fly '+TDIR);NAV.fly=1}}
let travelling=0;
function travelTo(a){if(travelling)return;travelling=1;try{localStorage.setItem('cos_map',MAPSEL==1?'2':'1');localStorage.setItem('cos_arrive',JSON.stringify({kind:a.kind,sp:a.sp,t:Date.now(),map:MAPSEL==1?2:1}));save()}catch(e){}toast('Flying to '+OTHN+'...');fadeIO(()=>{try{location.reload()}catch(e){}})}
function arriveAir(d){const fromWest=MAPSEL==2,x=fromWest?-1200:MW+1200,a=makeAir(d.kind,{x,z:MH/2,a:fromWest?Math.PI/2:-Math.PI/2});a.y=140;a.og=0;a.sp=Math.max(d.sp||0,d.kind=='heli'?30:AKIND[d.kind].SV*1.5);a.thr=.7;a.eng=1;a.rw=30;P.veh=a;a.ai='player';P.g.visible=false;P.x=a.x;P.z=a.z;P.evT=.6;toast('Welcome to '+MAPD.nm+' \u2014 land at the airfield (follow the GPS arrow)');navSet(AF.x0+300,AF.z0+61,'Airfield \u2014 land here')}
try{const raw=localStorage.getItem('cos_arrive');if(raw){localStorage.removeItem('cos_arrive');const d=JSON.parse(raw);if(Date.now()-d.t<60000&&d.map===MAPSEL)setTimeout(()=>{start();arriveAir(d)},500)}}catch(e){}

{const o=$('osm');o.style.pointerEvents='auto';o.style.cursor='pointer';o.addEventListener('pointerdown',e=>{e.stopPropagation();const c=$('cred');c.style.display=c.style.display=='block'?'none':'block'})}







setChar();

function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-(frame.l||now))/1000);frame.l=now;
if(!playing){if(started)ren.render(scene,cam);return}
fN++;fT+=dt;if(fT>2){fps=fN/fT;fN=0;fT=0;if(S.q=='auto'){if(fps<32&&ql>0)setQ(ql-1);else if(fps>57&&ql<(COARSE?1:2))setQ(ql+1)}}
tick+=0;env(dt);msgT-=dt;if(msgT<0)tx('msg','');lastLook+=dt;
if(dead>0){dead-=dt;if(dead<=0){P.hp=100;P.x=SP.x-4;P.z=SP.z-4;S.money=Math.max(0,S.money-200);if(M)mfail('you died');wanted=0;$('menu').classList.add('hide');P.g.visible=true}}
else{
const mx=((K.KeyD?1:0)-(K.KeyA?1:0)+J.x),my=((K.KeyS?1:0)-(K.KeyW?1:0)+J.y);
if(!P.veh){const f=[-Math.sin(yaw),-Math.cos(yaw)],r=[Math.cos(yaw),-Math.sin(yaw)];let vx=f[0]*-my+r[0]*mx,vz=f[1]*-my+r[1]*mx;const m=Math.min(1,H(vx,vz));let sp=0;
const gy=gh(P.x,P.z),dep=WL-gy;P.rvc=Math.max(0,(P.rvc||0)-dt);P.rv=!P.int&&P.rvc<=0&&P.y<.5&&inRiver(P.x,P.z)?1:0;WLc=P.rv?.03:WL;P.sw=dep>1.2||P.rv;P.wd=!P.sw&&dep>.15;P.cr=!P.sw&&(K.ControlLeft||K.KeyC||B.c)?1:0;
if(m>.05){const l=H(vx,vz);vx/=l;vz/=l;const fast=K.ShiftLeft||B.s||m>.92&&J.id>=0;sp=(P.sw?(fast?3.6:2.4):P.cr?2:fast?6.5:3.6)*m*(P.wd?.65:1)}
phys(dt,gy);
{if(P.sit){sp=0;P.vx=P.vz=0;P.x=P.sit.x;P.z=P.sit.z;P.ang=P.sit.a}const ac=sp>0?(P.sw?4:P.y>gy+.1?3:10):(P.sw?2.5:P.y>gy+.1?1:12),k=Math.min(1,ac*dt);P.vx=(P.vx||0)+(vx*sp-(P.vx||0))*k;P.vz=(P.vz||0)+(vz*sp-(P.vz||0))*k;P.cs=H(P.vx,P.vz);P.x+=P.vx*dt;P.z+=P.vz*dt}push(P,.5);if(P.int&&!P.sit)intPush();for(const v of V)if(!v.dead){const dx=P.x-v.x,dz=P.z-v.z,d=H(dx,dz),r=v.t.l*.4;if(d<r&&d>.01){P.x=v.x+dx/d*r;P.z=v.z+dz/d*r}}
if(!P.int){P.x=Math.max(-60,Math.min(MW+640,P.x));P.z=Math.max(-60,Math.min(MH+300,P.z))}
const fire=MB[0]||B.f;if(fire){P.ang=Math.atan2(-Math.sin(yaw),-Math.cos(yaw));shoot()}else if(sp>0){const t=Math.atan2(vx,vz),df=((t-P.ang+PI*3)%(PI*2))-PI;P.ang+=df*Math.min(1,dt*(P.sw?4:7))}
P.g.position.set(P.x,P.y,P.z);P.g.rotation.y=P.ang;panim(dt,fire,gy);
P.fireT-=dt;if(P.rl>0){P.rl-=dt;if(P.rl<=0)P.mag=W[wi].m}if(P.mag<=0&&P.rl<=0)reload()}
else{P.x=P.veh.x;P.z=P.veh.z;if(lastLook>2){const t=P.veh.a+PI,df=((t-yaw+PI*3)%(PI*2))-PI;yaw+=df*Math.min(1,dt*(Math.abs(P.veh.sp)/20))}}
if(P.hp<=0){dead=3;exitV();P.g.visible=true;toast('WASTED',3000);vib(400)}
}
updV(dt);updA(dt);spawnLogic(dt);mupdate(dt);heat+=dt;
for(let i=tr.length-1;i>=0;i--){tr[i].t-=dt;if(tr[i].t<=0){scene.remove(tr[i].m);tr.splice(i,1)}}
for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t-=dt;f.m.scale.multiplyScalar(1+dt*3);f.m.material.opacity=Math.max(0,f.t*1.6);if(f.t<=0){scene.remove(f.m);fx.splice(i,1)}}
// camera
const tg=camT(dt),ty=tg.y+(P.veh?1.8:P.sw?.7:P.cr?1.3:1.7),d=P.veh?(P.veh.air?(P.veh.kind=='heli'?17:P.veh.kind=='jet'?30:23):10.5+Math.min(3,Math.abs(P.veh.sp)*.07)):5.2+(P.cs>4.6?.6:0)-(P.cr?.4:0)+(P.sw?.6:0),cp=Math.cos(pitch),sp2=Math.sin(pitch),ox=Math.sin(yaw)*cp,oy=sp2,oz=Math.cos(yaw)*cp;let dist=d;
for(;dist>1;dist-=.6){const y=ty+oy*dist;if(y>gh(tg.x+ox*dist,tg.z+oz*dist)+.4&&!inB(tg.x+ox*dist,y,tg.z+oz*dist))break}camD+=(dist-camD)*Math.min(1,dt*(dist<camD?20:4));
cam.position.set(tg.x+ox*camD,ty+oy*camD,tg.z+oz*camD);cam.lookAt(tg.x,ty+.2,tg.z);camFx(dt);
// markers + HUD
let mk=M?(code()[M.s]=='c'?M.tv&&{x:M.tv.x,z:M.tv.z}:'kd g'.includes(code()[M.s])&&!(code()[M.s]=='k'&&M.sp)?GP[M.i][M.s]:null):(S.mi<30?ST[S.mi]:null);
pil.visible=!!mk;if(mk)pil.position.set(mk.x,35,mk.z);
if(frame.ws!==wanted){frame.ws=wanted;$('stars').innerHTML=[1,2,3,4,5].map(i=>i<=wanted?'<b>★</b>':'★').join('')}tx('money','$'+S.money);{const hw=Math.max(0,Math.round(P.hp))+'%',he=$('hp').firstElementChild;if(he.__w!==hw){he.__w=hw;he.style.width=hw}}
tx('ammo',P.veh?(P.veh.type.toUpperCase()+' · '+Math.round(P.veh.hp)+'% · '+Math.round(Math.abs(P.veh.sp)*3.6)+' km/h'):W[wi].n+' '+(P.rl>0?'RELOADING':P.mag+'/'+W[wi].m));
tx('obj',objText());tx('bJ',P.veh?(P.veh.air?'UP':'BRAKE'):'JUMP');dsp('bR',P.veh?'none':'');dsp('bG',P.veh?'none':'');
let pr='';if(P.veh)pr=Math.abs(P.veh.sp)<12?'E: Exit vehicle':'';else if(H(P.x-SP.x,P.z-SP.z)<6)pr='E: Rest & save';else if(V.some(v=>!v.dead&&H(v.x-P.x,v.z-P.z)<5))pr='E: Enter vehicle';tx('prompt',pr);
if(!COARSE||(frame.mm=(frame.mm||0)+1)%2==0)dmap($('mm'),240,.9,1);if(!$('map').classList.contains('hide')){const s=Math.min(innerWidth,innerHeight)*.88|0,c=$('map');if(c.width!=s){c.width=c.height=s}dmap(c,s,s/(MW+760),0)}
wupd(dt);sky.position.copy(cam.position);hl.upd();ren.render(scene,cam);if((frame.sv=(frame.sv||0)+dt)>25){frame.sv=0;save()}}
setQ(autoQ());cam.position.set(MW/2,120,MH/2+160);cam.lookAt(MW/2,0,MH/2);
window.addEventListener('error',e=>{if(!started)return;});
const _sQ=setQ;setQ=function(l){_sQ(l);scene.fog.far=Q.dd*2;cam.far=Q.dd*2+100;cam.updateProjectionMatrix()};setQ(ql);panel('main');requestAnimationFrame(frame);

document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing&&!paused)pause()});
})();
