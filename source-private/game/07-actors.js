// ---------- ACTORS ----------
function spawnA(k,x,z){const g=mkChar(k=='ped'?Object.assign(randCfg(),{lod:'lo'}):k=='enemy'?{g:0,top:0xaa2222,pants:0x111111,hair:'short',sk:rsk()}:{g:R()<.2?1:0,top:0x1a2a66,pants:0x111133,hair:'cap',capc:0x1a2a66,sk:rsk()});if(k=="ped")g.scale.set(.88+R()*.26,.9+R()*.2,.88+R()*.26);g.position.set(x,0,z);scene.add(g);const a={g,k,x,z,hp:k=='ped'?30:k=='enemy'?40+S.mi*2:60,dmg:k=='enemy'?4+S.mi*.15:5,t:R(),ang:0,fear:0,tx:0,tz:0,sp:0};A.push(a);return a}
function updA(dt){for(let i=A.length-1;i>=0;i--){const a=A[i];
if(a.dead){a.dead+=dt;if(a.dead>12){scene.remove(a.g);A.splice(i,1)}continue}
const dx=P.x-a.x,dz=P.z-a.z,d=H(dx,dz);let vx=0,vz=0,sp=0;
if(a.k=='ped'){if(a.fear>0){a.fear-=dt;const fx=a.x-a.fx,fz=a.z-a.fz,l=H(fx,fz)||1;vx=fx/l;vz=fz/l;sp=5.2}else{a.t-=dt;if(a.t<=0||H(a.tx-a.x,a.tz-a.z)<1.5){a.t=4+R()*6;for(let k=0;k<6;k++){a.tx=a.x+(R()-.5)*50;a.tz=a.z+(R()-.5)*50;if(!inB(a.tx,1,a.tz))break}}const l=H(a.tx-a.x,a.tz-a.z)||1;vx=(a.tx-a.x)/l;vz=(a.tz-a.z)/l;sp=1.5}}
else{const act=a.k=='enemy'?d<75:wanted>0;if(act){if(d>13){vx=dx/d;vz=dz/d;sp=a.k=='cop'?5.2:4.5}else{vx=-dz/d;vz=dx/d;sp=2}a.t-=dt;if(a.t<=0&&d<35&&los(a,P)){a.t=1+R()*.8;sfx('shot');if(R()<.45)hurtP(a.dmg)}}
else if(a.k=='cop'){vx=-dx/(d||1);vz=-dz/(d||1);sp=2;if(d>110){scene.remove(a.g);A.splice(i,1);continue}}}
a.x+=vx*sp*dt;a.z+=vz*sp*dt;push(a,.5);clampMap(a,2);a.sp=sp;if(sp>0){let t=Math.atan2(vx,vz),df=((t-a.ang+PI*3)%(PI*2))-PI;a.ang+=df*Math.min(1,dt*8)}else if(a.k!='ped'){a.ang=Math.atan2(dx,dz)}
a.g.position.set(a.x,0,a.z);a.g.rotation.y=a.ang;ganim(a.g,Math.sin(tick*(sp+1)*2)*Math.min(1,sp/3)*.8,a.k!='ped'&&d<35)}}
