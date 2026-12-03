// ---------- MAIN LOOP ----------
const sunC=new THREE.Color(),skyC=new THREE.Color(),tmp=new THREE.Color();
function env(dt){S.t=(S.t+dt/30)%24;const a=(S.t-6)/12*PI,day=Math.max(0,Math.sin(a));nf=1-Math.min(1,day*3);
sun.position.set(P.x+Math.cos(a)*100,Math.max(10,Math.sin(a)*100),P.z+40);sun.target.position.set(P.x,0,P.z);
const cl=wx?(wx==2?.4:.7):1;sun.intensity=(.1+day)*cl;amb.intensity=.28+day*.6*(wx==2?.7:1);
sunC.setRGB(1,.55,.25).lerp(tmp.setRGB(1,1,1),Math.min(1,day*2.5));sun.color.copy(sunC);
skyC.setRGB(.015,.025,.06).lerp(tmp.setRGB(.5,.68,.95),day);if(day<.3&&day>0)skyC.lerp(tmp.setRGB(.9,.5,.3),(.3-day)*1.5*(.5));if(wx)skyC.lerp(tmp.setRGB(.45,.5,.55).multiplyScalar(.3+day*.7),wx==2?.7:.4);
scene.fog.color.copy(skyC);{const u=sky.material.uniforms;u.hor.value.copy(skyC);u.top.value.setRGB(skyC.r*.45,skyC.g*.62,skyC.b*.95);u.sd.value.set(Math.cos(a),Math.sin(a),.35);u.sc.value.copy(sunC).multiplyScalar(Math.min(1,day*4));u.ns.value=nf*.9*(wx?0:1)}scene.fog.far=[300,220,130][wx];bm.emissiveIntensity=nf*.9;if(cityG)cityG.emissiveIntensity=nf*.9;hlM.emissiveIntensity=nf*2;lampM.emissiveIntensity=nf*2.5;tlM.emissiveIntensity=.3+nf*.7;hM.opacity=nf*.2;PM.forEach(m=>m.envMapIntensity=.15+day*1.1);
wt-=dt;if(wt<=0){wx=[0,0,1,2][R()*4|0];wt=70+R()*80}wet=wx==2?1:0;rain.visible=!!wet;ground.material.color.setScalar(wet?.7:1);ROADM.forEach(m=>{m.color.setScalar(wet?.75:1);m.roughness+=((wet?.35:.92)-m.roughness)*Math.min(1,dt)});ground.material.roughness+=((wet?.3:.92)-ground.material.roughness)*Math.min(1,dt);
if(wet){rain.position.copy(cam.position);const p=rg.attributes.position;for(let i=1;i<900;i+=3){RP[i]-=dt*28;if(RP[i]<-8)RP[i]+=30}p.needsUpdate=true}
if(AC){rainG.gain.value=wet?.12:0;engG.gain.value=P.veh?.04+Math.abs(P.veh.sp)/P.veh.t.sp*.05:0;if(P.veh)eng.frequency.value=45+Math.abs(P.veh.sp)*4;let sn=0;if(wanted)for(const v of V)if(v.cop&&H(v.x-P.x,v.z-P.z)<90)sn=1;sirG.gain.value=sn?.025:0;sir.frequency.value=Math.sin(tick*5)>0?650:880}}
function spawnLogic(dt){spT-=dt;if(spT>0)return;spT=1;
const pd=A.filter(a=>a.k=='ped').length,tv=V.filter(v=>v.ai=='traffic'&&!v.cop&&!v.tgt).length,cops=V.filter(v=>v.cop&&!v.dead).length,fc=A.filter(a=>a.k=='cop').length;
if(pd<Q.pd){const an=R()*PI*2,d=45+R()*50,x=P.x+Math.cos(an)*d,z=P.z+Math.sin(an)*d;if(inMap(x,z)&&!inB(x,1,z))spawnA('ped',x,z)}
for(const a of A)if(a.k=='ped'&&H(a.x-P.x,a.z-P.z)>130){scene.remove(a.g);A.splice(A.indexOf(a),1);break}
if(tv<Q.tr){const ni=pickNode(70,150);if(ni>=0){const v=spawnTraffic(['sedan','sedan','suv','suv','hatch','hatch','pickup','sports','van','truck','bike','bus'][R()*12|0],ni,'traffic');if(v&&V.some(o=>o!=v&&H(o.x-v.x,o.z-v.z)<7)){scene.remove(v.g);V.pop()}}}
const want=[0,1,2,3,4,6][wanted];if(cops<want){const ni=pickNode(110,170);if(ni>=0){const n=GN[ni],v=mkV('police',n.x,n.z,0,'cop');v.a=Math.atan2(P.x-n.x,P.z-n.z);sfx('boom')}}
if(wanted>=2&&fc<wanted-1){const an=R()*PI*2,x=P.x+Math.cos(an)*55,z=P.z+Math.sin(an)*55;if(!inB(x,1,z)&&inMap(x,z))spawnA('cop',x,z)}
if(wanted){let near=0;for(const v of V)if(v.cop&&H(v.x-P.x,v.z-P.z)<70&&los(v,P))near=1;for(const a of A)if(a.k=='cop'&&!a.dead&&H(a.x-P.x,a.z-P.z)<60&&los(a,P))near=1;if(near)safeT=0;else{safeT+=1;if(safeT>=9){wanted--;safeT=0;if(!wanted)toast('Wanted level cleared')}}}else safeT=0;
if(!M&&R()<.03&&S.mi>0){const an=R()*PI*2,x=P.x+Math.cos(an)*45,z=P.z+Math.sin(an)*45;if(!inB(x,1,z)&&inMap(x,z)){for(let k=0;k<3;k++){const a=spawnA('enemy',x+k*2,z);a.hp=30}toast('Ambush!',2000)}}}

