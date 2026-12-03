// ---------- MODELS ----------
const mc={},mat=c=>mc[c]||(mc[c]=new THREE.MeshLambertMaterial({color:c})),gB=new THREE.BoxGeometry(1,1,1),gLeg=new THREE.BoxGeometry(.28,.8,.3).translate(0,-.4,0),gH=new THREE.SphereGeometry(.22,8,6);
const gArm=new THREE.BoxGeometry(.18,.65,.2).translate(0,-.32,0);
function human(sh,pn,sk,hr){sk=sk||[0xe0b090,0xc68642,0x8d5524,0xf1c9a5][R()*4|0];hr=hr||[0x2a1a10,0x111111,0x6b4423,0xc9a24a][R()*4|0];const g=new THREE.Group(),b=new THREE.Mesh(gB,mat(sh));b.scale.set(.62,.75,.34);b.position.y=1.3;const h=new THREE.Mesh(gH,mat(sk));h.position.y=1.9;const hh=new THREE.Mesh(gH,mat(hr));hh.scale.set(1.05,.7,1.05);hh.position.set(0,1.99,-.02);g.add(b,h,hh);
const l=[-1,1].map(s=>{const m=new THREE.Mesh(gLeg,mat(pn),0);m.position.set(s*.16,.85,0);const f=new THREE.Mesh(gB,blk);f.scale.set(.26,.12,.4);f.position.set(0,-.82,.06);m.add(f);g.add(m);return m});
const ar=[-1,1].map(s=>{const m=new THREE.Mesh(gArm,mat(sh));m.position.set(s*.4,1.62,0);const d=new THREE.Mesh(gH,mat(sk));d.scale.setScalar(.35);d.position.y=-.62;m.add(d);g.add(m);return m});
g.userData={l,ar};g.traverse(o=>o.castShadow=true);return g}
function ganim(g,s,aim){const u=g.userData;u.l[0].rotation.x=s;u.l[1].rotation.x=-s;if(aim){u.ar[1].rotation.x=-1.5;u.ar[0].rotation.x=-1.4}else{u.ar[0].rotation.x=-s*.9;u.ar[1].rotation.x=s*.9}}
const VT={sedan:{sp:34,ac:16,l:4.4,w:1.9,tn:1},sports:{sp:52,ac:26,l:4.3,w:1.95,tn:1.1},van:{sp:28,ac:11,l:5.2,w:2,tn:.8},truck:{sp:26,ac:9,l:6.8,w:2.3,tn:.65},bike:{sp:48,ac:24,l:2.2,w:.7,tn:1.4},police:{sp:46,ac:22,l:4.5,w:1.9,tn:1.1}},RH={sedan:1.4,sports:1.2,van:2.05,truck:2.9,police:1.4};
const PR={sedan:[[[-.5,.4],[-.5,.9],[-.36,.98],[-.24,1.38],[.08,1.4],[.26,1.0],[.5,.88],[.5,.4]],[[-.358,1],[-.268,1.3],[.115,1.33],[.255,1.02]]],
sports:[[[-.5,.4],[-.5,.78],[-.3,.85],[-.12,1.18],[.1,1.2],[.3,.82],[.5,.7],[.5,.4]],[[-.288,.88],[-.157,1.12],[.146,1.12],[.272,.88]]],
van:[[[-.5,.45],[-.5,2],[.15,2.05],[.32,1.3],[.5,1],[.5,.45]],[[.12,1.4],[.12,1.85],[.199,1.85],[.301,1.4]]],
truck:[[[-.5,.6],[-.5,2.9],[0,2.9],[0,2.3],[.28,2.3],[.4,1.3],[.5,1.2],[.5,.6]],[[.04,1.45],[.04,2.15],[.302,2.15],[.386,1.45]]]};
const pal=[0x2d6cdf,0xc22222,0xeeeeee,0x222222,0x2a8a4a,0xe0a020,0x777777,0x7a2a8a],pm=c=>{const m=new THREE.MeshPhysicalMaterial({color:c,metalness:.55,roughness:.28,clearcoat:1,clearcoatRoughness:.04});PM.push(m);return m},blk=mat(0x151515),chr=new THREE.MeshStandardMaterial({color:0xdddddd,metalness:1,roughness:.18}),
glM=new THREE.MeshStandardMaterial({color:0x0a141c,metalness:.9,roughness:.05}),tlM=new THREE.MeshLambertMaterial({color:0x330000,emissive:0xff1111,emissiveIntensity:.3}),
hlM=new THREE.MeshLambertMaterial({color:0x222222,emissive:0xffeeaa,emissiveIntensity:0}),lbR=new THREE.MeshBasicMaterial({color:0xff2222}),lbB=new THREE.MeshBasicMaterial({color:0x2266ff}),lampM=new THREE.MeshLambertMaterial({color:0x444444,emissive:0xffe9a8,emissiveIntensity:0}),
gTy=new THREE.CylinderGeometry(.34,.34,.26,14).rotateZ(PI/2),gRm=new THREE.CylinderGeometry(.2,.2,.28,8).rotateZ(PI/2);
function ext(pts,L,w,bv){const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0]*L,p[1]):sh.moveTo(p[0]*L,p[1]));const g=new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:2,steps:1});g.translate(0,0,-w/2);g.rotateY(-PI/2);return g}
const V=[],A=[],DIRS=[[1,0],[0,1],[-1,0],[0,-1]],DA=[PI/2,0,-PI/2,PI];
function mkV(type,x,z,dir,ai){const t=VT[type],L=t.l,W=t.w,g=new THREE.Group(),bd=new THREE.Group(),a=DA[dir],wh=[];g.add(bd);
const pc=type=='police'?0x14161d:type=='van'?0xeeeeee:type=='truck'?[0xe0a020,0xcc3322,0x3366aa][R()*3|0]:pal[R()*pal.length|0],pa=pm(pc);
const mk=(geo,m,px,py,pz,sx,sy,sz)=>{const o=new THREE.Mesh(geo,m);o.position.set(px,py,pz);if(sx)o.scale.set(sx,sy,sz);bd.add(o);return o};
const mw=(px,pz,f,sc)=>{const pv=new THREE.Group(),sp=new THREE.Group(),br=new THREE.Mesh(gB,blk);br.scale.set(.3,.05,.34);sp.add(new THREE.Mesh(gTy,blk),new THREE.Mesh(gRm,chr),br);pv.add(sp);pv.scale.setScalar(sc);pv.position.set(px,.34*sc,pz);g.add(pv);wh.push({pv,sp,f})};
let lb=null;
if(type=='bike'){mw(0,.72,1,.9);mw(0,-.72,0,.9);mk(gB,pa,0,.55,0,.16,.3,1);mk(gB,pa,0,.85,.2,.28,.28,.5);mk(gB,blk,0,.8,-.3,.24,.1,.55);mk(gB,blk,0,1.1,.5,.8,.06,.06);mk(gB,hlM,0,.95,.78,.2,.2,.1);mk(gB,mat(0x223355),0,1.15,-.25,.4,.6,.3);mk(gH,mat(0xcc3333),0,1.65,-.2,1.6,1.6,1.6)}
else{const pr=PR[type=='police'?'sedan':type];bd.add(new THREE.Mesh(ext(pr[0],L,W-.24,.12),pa));bd.add(new THREE.Mesh(ext(pr[1],L,W,.02),glM));
mk(gB,blk,0,.42,L*.5+.1,W,.22,.22);mk(gB,blk,0,.42,-L*.5-.1,W,.22,.22);mk(gB,blk,0,.62,L*.5+.14,W*.5,.14,.05);
for(const s of[-1,1]){mk(gB,hlM,s*W*.32,.7,L*.5+.14,.4,.16,.08);mk(gB,tlM,s*W*.34,.75,-L*.5-.14,.4,.14,.08);mk(gB,blk,s*(W/2+.08),RH[type=='police'?'police':type]-.45,L*.12,.1,.1,.2);for(const q of[-1,1])mw(s*(W/2-.1),q*L*.31,q>0,1)}
if(type=='police'){lb=[0,1].map(i=>mk(gB,i?lbB:lbR,i?.4:-.4,RH.police+.1,-.1,.55,.16,.3));for(const s of[-1,1])mk(gB,mat(0xf0f0f0),s*(W/2+.02),.78,0,.03,.4,L*.42)}}
g.traverse(o=>o.castShadow=true);g.position.set(x,0,z);g.rotation.y=a;scene.add(g);
const v={g,bd,wh,t,type,x,z,a,sp:0,hp:type=='bike'?50:100,dir,ai,lb,cop:type=='police'};V.push(v);return v}
function vanim(v,dt){dt=dt||.016;const acc=(v.sp-(v.ls||0))/dt;v.ls=v.sp;v.pit=(v.pit||0)+(Math.max(-.05,Math.min(.05,-acc*.003))-(v.pit||0))*Math.min(1,dt*6);const tr=(v.a-(v.la===undefined?v.a:v.la))/dt;v.la=v.a;const st=Math.max(-.5,Math.min(.5,tr*.45*(v.sp>=0?1:-1)));v.roll=(v.roll||0)+(Math.max(-.07,Math.min(.07,tr*v.sp*.004))-(v.roll||0))*Math.min(1,dt*6);v.bd.rotation.set(v.pit,0,v.roll);v.bd.position.y=Math.sin(tick*40)*Math.min(.02,Math.abs(v.sp)*.001);for(const w of v.wh){w.sp.rotation.x+=v.sp*dt/(w.r||.34);if(w.f)w.pv.rotation.y=st}}
// street furniture
const LP=[],TREEP=[];
(()=>{const rr=rng(5);for(const r of ROADS){if(r.c>5)continue;
if(r.c<=4||r.w>=6)along(r,r.c<=4?42:68,r.w/2+1.3,(x,z)=>{if(LP.length<1400&&!inB(x,3,z)&&!poolAt(x,z))LP.push([x,z])});
along(r,19+rr()*6,r.w/2+3.6+rr()*.8,(x,z)=>{if(TREEP.length<1800&&rr()<.8&&!inB(x,3,z)&&!poolAt(x,z))TREEP.push([x,z,rr(),rr()*6.3])})}
const m=new THREE.Matrix4(),n=LP.length,po=new THREE.InstancedMesh(new THREE.CylinderGeometry(.07,.1,7,6).translate(0,3.5,0),mat(0x3a3f45),n),hd=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.14,.3),mat(0xffffff),n);
LP.forEach((p,i)=>{m.makeTranslation(p[0],0,p[1]);po.setMatrixAt(i,m);m.makeTranslation(p[0],7,p[1]);hd.setMatrixAt(i,m)});scene.add(po,hd)})();





const PM=[chr,glM,ground.material,bm,...ROADM];
const envS=new THREE.Scene();envS.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,12),new THREE.MeshBasicMaterial({side:THREE.BackSide,map:cv(16,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5b8fd6');q.addColorStop(.5,'#cfe0f0');q.addColorStop(.52,'#555a52');q.addColorStop(1,'#222');g.fillStyle=q;g.fillRect(0,0,w,h)})})));
scene.environment=new THREE.PMREMGenerator(ren).fromScene(envS,.04).texture;
const sky=new THREE.Mesh(new THREE.SphereGeometry(380,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color()},hor:{value:new THREE.Color()},sd:{value:new THREE.Vector3(0,1,0)},sc:{value:new THREE.Color()},ns:{value:0}},
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 d;uniform vec3 top,hor,sd,sc;uniform float ns;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float y=clamp(d.y,0.,1.);vec3 c=mix(hor,top,pow(y,.6));float s=max(dot(d,normalize(sd)),0.);c+=sc*(pow(s,600.)*4.+pow(s,12.)*.25);if(h(floor(d*180.))>.997&&y>.05)c+=vec3(ns);gl_FragColor=vec4(c,1.);}'}));
sky.renderOrder=-1;sky.frustumCulled=false;scene.add(sky);
const hl={s:[0,1].map(()=>{const l=new THREE.SpotLight(0xffeecc,0,70,.5,.6,1.2);scene.add(l,l.target);return l}),upd(){const v=P.veh;this.s.forEach((l,i)=>{if(!v||v.air||nf<.05){l.intensity=0;return}const sx=i?.6:-.6,fx=Math.sin(v.a),fz=Math.cos(v.a),rx=Math.cos(v.a)*sx,rz=-Math.sin(v.a)*sx;l.intensity=nf*2.4;l.position.set(v.x+fx*2+rx,.8,v.z+fz*2+rz);l.target.position.set(v.x+fx*25+rx,0,v.z+fz*25+rz)})}};
const hM=new THREE.MeshBasicMaterial({color:0xffcc77,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),hp=LP;
const halo=new THREE.InstancedMesh(new THREE.SphereGeometry(2.2,8,6),hM,hp.length),mm4=new THREE.Matrix4();hp.forEach((p,k)=>{mm4.makeTranslation(p[0],7.2,p[1]);halo.setMatrixAt(k,mm4)});halo.frustumCulled=false;scene.add(halo);
