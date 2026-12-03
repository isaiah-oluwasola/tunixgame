// ---------- VEHICLES ----------
const MD=(x,z,c)=>cell(x,z);
function pickNode(minD,maxD){for(let t=0;t<30;t++){const i=Math.floor(R()*GN.length),n=GN[i];if(n.c>5||!n.o.length)continue;const d=H(n.x-P.x,n.z-P.z);if(d<minD||d>maxD)continue;const f=new THREE.Vector3();cam.getWorldDirection(f);if(((n.x-P.x)*f.x+(n.z-P.z)*f.z)/d>.6&&d<130)continue;return i}return -1}
function laneStart(ni,e){const n=GN[ni],m=GN[e.t],ex0=m.x-n.x,ez0=m.z-n.z,l=H(ex0,ez0)||1,ex=ex0/l,ez=ez0/l,off=e.ow?0:Math.min(2,e.w*.27),d=Math.min(4,l*.4);return{x:n.x+ex*d-ez*off,z:n.z+ez*d+ex*off,a:Math.atan2(ex,ez)}}
function spawnTraffic(type,ni,ai){if(ni<0)return null;const n=GN[ni];if(!n.o.length)return null;const e=n.o[R()*n.o.length|0],p=laneStart(ni,e),v=mkV(type,p.x,p.z,0,ai||'traffic');v.a=p.a;v.n0=ni;v.n1=e.t;if(R()<.92)addDriver(v);return v}
function snapGraph(v){const i=nearestNode(v.x,v.z);if(i<0)return;const n=GN[i];let b=null,bs=-9;for(const e of n.o){const m=GN[e.t],l=H(m.x-n.x,m.z-n.z)||1,s=((m.x-n.x)*Math.sin(v.a)+(m.z-n.z)*Math.cos(v.a))/l;if(s>bs){bs=s;b=e}}if(b){v.n0=i;v.n1=b.t}}
function uturn(v){if(v.n1!=null){const t=v.n0;v.n0=v.n1;v.n1=t}}
function parkCars(){const n=GN[SPI],e=n.o[0];if(!e)return;const m=GN[e.t],l=H(m.x-n.x,m.z-n.z)||1,ex=(m.x-n.x)/l,ez=(m.z-n.z)/l;['sedan','sports','van','truck','bike'].forEach((t,i)=>{const d=9+i*7,o=e.w/2-1.5,x=n.x+ex*d-ez*o,z=n.z+ez*d+ex*o;if(inB(x,1,z))return;const v=mkV(t,x,z,0,'park');v.a=Math.atan2(ex,ez)})}
function aiDrive(v,dt,mul){if(v.n1==null||!GN[v.n1]||v.n0==null)snapGraph(v);if(v.n1==null)return;const t=GN[v.n1],f=GN[v.n0];let ex=t.x-f.x,ez=t.z-f.z;const el=H(ex,ez)||1;ex/=el;ez/=el;
const eg=f.o.find(e=>e.t==v.n1)||t.o.find(e=>e.t==v.n0)||{w:6,c:5,ow:0},off=eg.ow?0:Math.min(2,eg.w*.27),s=(v.x-f.x)*ex+(v.z-f.z)*ez,la=Math.min(el,Math.max(s,0)+6+v.sp*.35),tx=f.x+ex*la-ez*off,tz=f.z+ez*la+ex*off;
const ta=Math.atan2(tx-v.x,tz-v.z),df=((ta-v.a+PI*3)%(PI*2))-PI;v.a+=df*Math.min(1,dt*3.5);
const dx=Math.sin(v.a),dz=Math.cos(v.a),cf=eg.c<=1?1:eg.c==3?.85:eg.c==4?.75:.6;let sp=v.t.sp*.45*mul*cf*(wet?.8:1)*(1-Math.min(.6,Math.abs(df)*.5));
for(const o of V)if(o!==v&&!o.dead){const rx=o.x-v.x,rz=o.z-v.z,fw=rx*dx+rz*dz,sd=Math.abs(rx*dz-rz*dx);if(fw>0&&fw<15&&sd<2.2)sp=Math.min(sp,fw<7?0:6)}
if(!P.veh){const rx=P.x-v.x,rz=P.z-v.z,fw=rx*dx+rz*dz,sd=Math.abs(rx*dz-rz*dx);if(fw>0&&fw<10&&sd<2.5)sp=0}
if(t.sg){const d=el-s;if(d>3&&d<26){const st=tlS(Math.abs(ex)>Math.abs(ez)?0:1);if(st=='r'||st=='y'&&d>11)sp=Math.min(sp,Math.max(0,(d-5)*1.3))}}
if(wanted>1&&!v.tgt&&H(P.x-v.x,P.z-v.z)<40)sp*=.3;
v.sp+=(sp-v.sp)*Math.min(1,dt*2);v.x+=dx*v.sp*dt;v.z+=dz*v.sp*dt;
if(s>el-3||H(v.x-t.x,v.z-t.z)<3.5){let c=t.o.filter(e=>e.t!=v.n0);if(!c.length)c=[{t:v.n0}];let tw=0;const ws=c.map(e=>{const m=GN[e.t],l=H(m.x-t.x,m.z-t.z)||1,d=((m.x-t.x)*ex+(m.z-t.z)*ez)/l,w=d>.85?3:d>.2?1.5:d>-.5?1.2:.3;tw+=w;return w});let r=R()*tw,k=0;while(k<c.length-1&&(r-=ws[k])>0)k++;v.n0=v.n1;v.n1=c[k].t}}










function copDrive(v,dt){const dx=P.x-v.x,dz=P.z-v.z,d=H(dx,dz);
if(wanted<1){v.ai='traffic';snapGraph(v);return}
const ta=Math.atan2(dx,dz),da=((ta-v.a+PI*3)%(PI*2))-PI;
if(v.rev>0){v.rev-=dt;v.sp+=(-12-v.sp)*dt*3;v.a-=da*dt*1.5}else{const want=d>14?v.t.sp*.85:(P.veh?Math.abs(P.veh.sp)+3:0);v.sp+=(want-v.sp)*dt*1.2;v.a+=Math.max(-1,Math.min(1,da))*dt*2.2;if(Math.abs(v.sp)<2&&d>10){v.stk=(v.stk||0)+dt;if(v.stk>1.2){v.rev=1.1;v.stk=0}}}
v.x+=Math.sin(v.a)*v.sp*dt;v.z+=Math.cos(v.a)*v.sp*dt;v.ft=(v.ft||1)-dt;if(v.ft<0&&d<30&&wanted>=2&&los(v,P)){v.ft=.9;sfx('shot');if(R()<.5)hurtP(3)}
if(d>230){v.gone=1}}
function driveP(v,dt){const t=v.t,th=-((K.KeyS?1:0)-(K.KeyW?1:0)+J.y)*1,st=((K.KeyD?1:0)-(K.KeyA?1:0)+J.x),hb=K.Space||B.j,grip=wet?.75:1;
const f=Math.max(-1,Math.min(1,th));if(f>0){if(v.sp<-.5)v.sp+=f*t.ac*2*dt;else v.sp+=f*t.ac*dt*(1-Math.max(0,v.sp)/t.sp)}else if(f<0){if(v.sp>.5)v.sp+=f*t.ac*1.6*dt;else v.sp+=f*t.ac*.6*dt}
v.sp-=Math.sign(v.sp)*Math.min(Math.abs(v.sp),(3+Math.abs(v.sp)*.1)*dt);if(hb)v.sp*=1-2*dt;v.sp=Math.max(-t.sp*.3,Math.min(t.sp,v.sp));
const s=Math.max(-1,Math.min(1,st))*Math.min(1,Math.abs(v.sp)/7)*(1.7-Math.abs(v.sp)/t.sp)*t.tn*grip*(hb?1.4:1)*(v.sp>=0?1:-1);v.a-=s*dt;
v.x+=Math.sin(v.a)*v.sp*dt;v.z+=Math.cos(v.a)*v.sp*dt}
function updV(dt){tick+=dt;for(let i=V.length-1;i>=0;i--){const v=V[i];
if(v.dead){v.dead+=dt;if(v.sink)v.g.position.y=-Math.min(2.6,v.dead*.7);if(v.dead>10&&v!=P.veh||v.gone){scene.remove(v.g);V.splice(i,1)}continue}
if(v==P.veh){driveP(v,dt)}else if(v.ai=='park'){v.sp*=1-Math.min(1,dt*2);v.x+=Math.sin(v.a)*v.sp*dt;v.z+=Math.cos(v.a)*v.sp*dt}else if(v.ai=='cop')copDrive(v,dt);else aiDrive(v,dt,v.tgt?1.7:1);
const sp0=v.sp;if(push(v,v.t.l*.42)){const im=Math.abs(sp0);if(im>9){v.hp-=im*.8;sfx('boom');if(v==P.veh)vib(60);if(v.hp<=0)boom(v)}v.sp*=.3;if(v.ai=='traffic'||v.tgt)uturn(v)}
if(v==P.veh){v.x=Math.max(-20,Math.min(MW+640,v.x));v.z=Math.max(-20,Math.min(MH+300,v.z))}else clampMap(v,20);if(!v.dead&&!P.int&&(gh(v.x,v.z)<WL-.3||inRiver(v.x,v.z))){v.hp=0;v.sink=1;splash(v.x,v.z,2.4);boom(v)}
v.g.position.set(v.x,0,v.z);v.g.rotation.y=v.a;vanim(v,dt);if(v.lb){const s=Math.sin(tick*12)>0;v.lb[0].visible=s;v.lb[1].visible=!s}
if(!v.ai.startsWith('p')&&!v.cop&&!v.tgt&&H(v.x-P.x,v.z-P.z)>170&&v!=P.veh)v.gone=1;
if(v.hp<35&&v.hp>0&&Math.random()<dt*2){}
// run over actors
if(Math.abs(v.sp)>5)for(const a of A)if(!a.dead&&H(a.x-v.x,a.z-v.z)<2.2){hurt(a,Math.abs(v.sp)*3,v==P.veh);if(v==P.veh)crime(1)}
if(Math.abs(v.sp)>5&&v!=P.veh&&!P.veh&&H(P.x-v.x,P.z-v.z)<2.2){hurtP(Math.abs(v.sp)*1.5);P.x+=Math.sin(v.a)*2;P.z+=Math.cos(v.a)*2}}
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i],b=V[j],dx=b.x-a.x,dz=b.z-a.z,d=H(dx,dz),m=(a.t.l+b.t.l)*.35;if(d<m&&d>.01){const o=(m-d),nx=dx/d,nz=dz/d,w1=a.ai=='park'?0:1,w2=b.ai=='park'?0:1,ws=w1+w2||1;a.x-=nx*o*w1/ws;a.z-=nz*o*w1/ws;b.x+=nx*o*w2/ws;b.z+=nz*o*w2/ws;const rel=Math.abs(a.sp)+Math.abs(b.sp);if(rel>8&&!a.dead&&!b.dead){a.hp-=rel*.5;b.hp-=rel*.5;a.sp*=.6;b.sp*=.6;sfx('boom');if(a==P.veh||b==P.veh){vib(60);crime(1)}[a,b].forEach(q=>{if(q.hp<=0)boom(q)})}}}}
function enterV(){let b=null,bd=5;for(const v of V)if(!v.dead){const d=H(v.x-P.x,v.z-P.z);if(d<bd){bd=d;b=v}}if(!b)return 0;if(b.ai!='park'){if(b.cop)crime(2);else crime(1)}b.ai='player';P.veh=b;P.g.visible=false;P.vx=P.vz=P.cs=0;return 1}
function exitV(f){const v=P.veh;if(!v)return;if(!f&&Math.abs(v.sp)>20){toast('Too fast to exit - brake first');return}const ca=Math.cos(v.a),sa=Math.sin(v.a),C=[];for(const d of[2.7,3.6,4.8])for(const s of[1,-1])C.push([v.x+ca*d*s,v.z-sa*d*s]);for(const d of[3.4,5])for(const s of[1,-1])C.push([v.x+sa*d*s,v.z+ca*d*s]);let ok=null;for(const[x,z]of C){if(inB(x,1,z)||inB(x,.5,z)||poolAt(x,z)||gh(x,z)<-.3||inRiver(x,z)||V.some(o=>o!==v&&!o.dead&&H(o.x-x,o.z-z)<2.4))continue;ok=[x,z];break}if(ok){P.x=ok[0];P.z=ok[1]}else{P.x=v.x+ca*2.7;P.z=v.z-sa*2.7}if(v.ai=='player')v.ai='park';P.veh=null;P.g.visible=true;P.g.scale.setScalar(P.es||P.g.scale.x);P.entT=0;P.y=0;P.vx=P.vz=P.cs=0;P.evT=.5;v.sp*=.2;push(P,.5)}
