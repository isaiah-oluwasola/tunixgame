// ================= REALISTIC CHARACTERS =================
const cMat={},cTex={};
function CM(col,r,map){const k=col+'|'+(r||.8)+'|'+(map?map.uuid:'');return cMat[k]||(cMat[k]=new THREE.MeshStandardMaterial({color:col,roughness:r||.8,metalness:0,map:map||null}))}
function ctx(w,h,f,key){if(key&&cTex[key])return cTex[key];const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(key)cTex[key]=t;return t}
const hx=c=>'#'+('000000'+c.toString(16)).slice(-6);
const SKT=[0xf1c9a5,0xe0b090,0xc68642,0x8d5524,0xd6a77a];const rsk=()=>SKT[R()*SKT.length|0];
function faceT(sk,g,beard,eye){return ctx(256,128,(c,w,h)=>{c.fillStyle=hx(sk);c.fillRect(0,0,w,h);c.fillStyle='rgba(120,60,40,.18)';c.fillRect(0,76,w,2);
if(beard){c.fillStyle='rgba(30,22,18,.38)';c.beginPath();c.ellipse(64,86,24,17,0,0,7);c.fill();c.fillStyle=hx(sk);c.beginPath();c.ellipse(64,86,10,4,0,0,7);c.fill()}
for(const x of[53,75]){c.fillStyle='#f2f2f0';c.beginPath();c.ellipse(x,58,5.5,3,0,0,7);c.fill();c.fillStyle=eye;c.beginPath();c.arc(x,58,2.4,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(x,58,1.1,0,7);c.fill();
c.strokeStyle=g?'#161210':'#2a1d14';c.lineWidth=g?2.6:2.2;c.beginPath();c.moveTo(x-7,g?49:50);c.quadraticCurveTo(x,g?45:47,x+7,g?50:49);c.stroke();
if(g){c.strokeStyle='#201510';c.lineWidth=1.6;c.beginPath();c.ellipse(x,58,6,3.4,0,3.4,6.1);c.stroke()}}
c.strokeStyle='rgba(90,50,35,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(64,60);c.lineTo(62,71);c.lineTo(66,72);c.stroke();
c.strokeStyle=g?'#9a4a50':'#8a5048';c.lineWidth=2.6;c.beginPath();c.moveTo(56,84);c.quadraticCurveTo(64,87,72,84);c.stroke()},'f'+sk+g+beard+eye)}
function tatT(sk,seed){return ctx(128,256,(c,w,h)=>{c.fillStyle=hx(sk);c.fillRect(0,0,w,h);const r=rng(seed);c.lineCap='round';
for(let i=0;i<46;i++){c.strokeStyle='rgba('+(20+r()*30|0)+','+(25+r()*30|0)+','+(35+r()*30|0)+','+(.55+r()*.4)+')';c.lineWidth=1.5+r()*3;c.beginPath();const x=r()*w,y=r()*h;c.moveTo(x,y);c.bezierCurveTo(x+r()*40-20,y+r()*50-25,x+r()*40-20,y+r()*50,x+r()*30-15,y+r()*60);c.stroke()}
for(let i=0;i<5;i++){c.fillStyle=['rgba(180,40,40,.6)','rgba(40,120,130,.6)','rgba(200,160,50,.5)'][i%3];c.beginPath();c.ellipse(r()*w,r()*h,6+r()*8,8+r()*10,0,0,7);c.fill()}},'t'+sk+seed)}
const tieT=ctx(128,128,(c,w,h)=>{c.fillStyle='#ece6ea';c.fillRect(0,0,w,h);const r=rng(3);for(let i=0;i<26;i++){const x=r()*w,y=r()*h,q=10+r()*26,gr=c.createRadialGradient(x,y,0,x,y,q);gr.addColorStop(0,'rgba(236,96,160,.85)');gr.addColorStop(1,'rgba(236,96,160,0)');c.fillStyle=gr;c.fillRect(0,0,w,h)}},'tie');
const midT=(sk)=>ctx(64,64,(c,w,h)=>{c.fillStyle=hx(sk);c.fillRect(0,0,w,h);c.fillStyle='#c0392b';c.beginPath();c.ellipse(32,40,6,4,.4,0,7);c.fill();c.fillStyle='#1d6f7a';c.beginPath();c.ellipse(38,44,5,3,.2,0,7);c.fill()},'m'+sk);
const printT=ctx(256,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#0d1a33';c.font='italic bold 78px "Brush Script MT",cursive,serif';c.textAlign='center';c.fillText('Shadows',w/2,86)},'pr');
const CG={torso:new THREE.CylinderGeometry(.205,.165,.6,14),hip:new THREE.CylinderGeometry(.165,.175,.2,12),neck:new THREE.CylinderGeometry(.045,.05,.1,8),head:new THREE.SphereGeometry(.115,18,14),
 arm:new THREE.CylinderGeometry(.052,.04,.6,8).translate(0,-.3,0),hand:new THREE.SphereGeometry(.045,8,6),shoe:new THREE.BoxGeometry(.11,.08,.27),prn:new THREE.PlaneGeometry(.26,.13)};
function mkChar(c){return (MODELS.boy&&MODELS.girl)?mkCharM(c,c===MALE||c===FEM):mkChar0(c)}
function mkChar0(c){const F=c.g==1,sk=c.sk||0xe0b090,g=new THREE.Group(),pT=c.pants=='tie'?tieT:null,pc=pT?0xffffff:(c.pants==null?0x2a3550:c.pants),tc=c.top==null?0xdddddd:c.top,sl=c.sleeves||'short';
const add=(geo,m,x,y,z,sx,sy,sz,p)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(sx)o.scale.set(sx,sy,sz);(p||g).add(o);return o};
const W=F?.88:1,Hh=F?.96:1;
// torso (upper + waist), pelvis, neck, head
const crop=c.crop;add(CG.torso,CM(tc,.75),0,crop?1.34:1.2,0,W,crop?.5:1,.62);if(crop)add(CG.torso,CM(sk,.6,c.tat?midT(sk):null),0,1.05,0,.8,.46,.6);
add(CG.hip,CM(pc,.9,pT),0,.98,0,F?1.12:1,1,.68);add(CG.neck,CM(sk,.6),0,1.56,0);
const hd=add(CG.head,CM(0xffffff,.55,faceT(sk,F?1:0,c.beard?1:0,c.eye||(F?'#2a1a10':'#6f8fa8'))),0,1.67,0,.93,1.12,1);hd.rotation.y=0;
// hair / cap
const hc=c.hc==null?[0x15110f,0x2a1a10,0x6b4423,0xc9a24a][R()*4|0]:c.hc,hm=CM(hc,.9),hy=1.69;
if(c.hair=='bob'||c.hair=='long'){add(new THREE.SphereGeometry(.128,14,10,Math.PI/2+.85,Math.PI*2-1.7,0,c.hair=='long'?2.9:2.45),hm,0,hy-.01,-.008,.97,1.08,1.02);add(new THREE.SphereGeometry(.123,12,8,0,Math.PI*2,0,.95),hm,0,hy+.005,.012,.98,1.05,1)}
else if(c.hair=='short')add(new THREE.SphereGeometry(.125,12,8,0,Math.PI*2,0,1.5),hm,0,hy-.005,-.004,.97,1.08,1.02);
else if(c.hair=='cap'){const cm=CM(c.capc||0x3a3a3a,.8);add(new THREE.SphereGeometry(.127,14,8,0,Math.PI*2,0,1.45),cm,0,hy,0,.97,1.05,1.02);const b=add(new THREE.BoxGeometry(.15,.015,.1),cm,0,hy+.01,c.back?-.16:.16);b.rotation.x=c.back?-.15:.15}
if(c.chain){const t=add(new THREE.TorusGeometry(.11,.007,6,16),CM(0xd8dce2,.25),0,1.5,.05);t.rotation.x=Math.PI/2.2;t.scale.set(1,1,1.2)}
if(c.ear)add(new THREE.SphereGeometry(.012,6,4),CM(0xffffff,.2),-.108,1.655,.015);
// print on tee
if(c.print&&!crop){const p=add(CG.prn,new THREE.MeshBasicMaterial({map:printT,transparent:true,depthWrite:false}),0,1.3,.125*W+.02);p.scale.x=W}
// legs
const wide=c.pants=='tie',l=[-1,1].map(sd=>{const p=new THREE.Group();p.position.set(sd*.092*(F?1.15:1),.92,0);const lg=new THREE.CylinderGeometry(.092*Hh,wide?.15:.068,.86,10).translate(0,-.43,0);add(lg,CM(pc,.9,pT),0,0,0,1,1,1,p);add(CG.shoe,CM(c.shoe||(F?0xeeeeee:0x222222),.6),0,-.86,.05,1,1,1,p);g.add(p);return p});
// arms
const ar=[-1,1].map(sd=>{const p=new THREE.Group();p.position.set(sd*(.215*W+.035),1.47,0);const am=c.tat?CM(0xffffff,.6,tatT(sk,F?7:11)):CM(sk,.6);add(CG.arm,am,0,0,0,1,1,1,p);add(CG.hand,CM(sk,.6),0,-.62,0,1,1,1,p);
if(sl!='tank'){const L=sl=='long'?.5:.2,sg=new THREE.CylinderGeometry(.066,sl=='long'?.05:.062,L,10).translate(0,-L/2,0);add(sg,CM(tc,.75),0,0,0,1,1,1,p)}g.add(p);return p});
const hs=(F?.97:1.02)+(c.h||0);g.scale.setScalar(hs);g.userData={l,ar};g.traverse(o=>{o.castShadow=true});if(CARTOON)inkify(g);return g}
const MALE={g:0,sk:0xe6b896,hair:'cap',capc:0x3b3b3e,back:1,beard:1,chain:1,ear:1,tat:1,top:0xf4f4f4,print:1,pants:0x2b3550,sleeves:'short',shoe:0xf0f0f0},
FEM={g:1,sk:0xc89870,hair:'bob',hc:0x14100e,crop:1,tat:1,chain:1,top:0xf6f6f6,pants:'tie',sleeves:'tank',eye:'#2a1a10'};
function randCfg(){const F=R()<.5,tops=[0xcc5566,0x55aa77,0xddcc55,0x6688cc,0xeeeeee,0x222222,0xe08a30,0x8a5ac0],pants=[0x2b3550,0x1a1a1a,0x5a4a3a,0x3a5a8a,0x777777,0x222233];
return{g:F?1:0,sk:rsk(),hair:F?['bob','long','short'][R()*3|0]:['short','cap','short','none'][R()*4|0],capc:tops[R()*8|0],back:R()<.5,top:tops[R()*8|0],pants:pants[R()*6|0],crop:F&&R()<.25,sleeves:R()<.2?'long':R()<.2?'tank':'short',beard:!F&&R()<.3,h:(R()-.5)*.1,tat:R()<.12,shoe:R()<.5?0x222222:0xeeeeee,chain:R()<.12}}
function setChar(){const v=P.g.visible;scene.remove(P.g);P.g=mkChar(S.ch==1?FEM:MALE);P.g.visible=v;scene.add(P.g)}
