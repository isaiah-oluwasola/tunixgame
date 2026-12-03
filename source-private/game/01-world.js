// ---------- WORLD ----------
const MAPSEL=(()=>{try{return localStorage.getItem("cos_map")==="2"?2:1}catch(e){return 1}})(),MAPD=MAPSEL==2?MAPD2:MAPD1;
const MW=MAPD.w,MH=MAPD.h,RW=14,boxes=[];
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return t}
const winA=cv(128,128,(g,w,h)=>{if(TXI.brick)g.drawImage(TXI.brick,0,0,w,h);else{g.fillStyle='#9a5a44';g.fillRect(0,0,w,h)}for(let y=12;y<128;y+=32)for(let x=12;x<128;x+=32){g.fillStyle='#d8d0bd';g.fillRect(x-2,y-2,20,2);g.fillRect(x-2,y+20,20,3);g.fillStyle='#27323f';g.fillRect(x,y,16,20);g.fillStyle='#4a5b70';g.fillRect(x,y,16,6)}});
const winE=cv(128,128,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let y=12;y<128;y+=32)for(let x=12;x<128;x+=32)if(R()<.5){g.fillStyle='#ffd88a';g.fillRect(x,y,16,20)}});
const wf=(g,c)=>{g.fillStyle=c;for(let y=12;y<128;y+=32)for(let x=12;x<128;x+=32)g.fillRect(x,y,16,20)},winR=cv(128,128,(g,w,h)=>{g.fillStyle='#e0e0e0';g.fillRect(0,0,w,h);wf(g,'#181818')}),winM=cv(128,128,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);wf(g,'#bbb')});winR.encoding=winM.encoding=THREE.LinearEncoding;winA.anisotropy=8;
const bm=new THREE.MeshStandardMaterial({map:winA,emissiveMap:winE,emissive:0xffffff,vertexColors:true,roughnessMap:winR,metalnessMap:winM,roughness:1,metalness:1});bm.emissiveIntensity=0;
