// ================= REAL MAP: Maitama, Abuja (OpenStreetMap) =================
const LK={x:MW+300,z:MH*.5,r:190};
const dec=a=>{const o=[];let x=0,z=0;for(let i=0;i<a.length;i+=2){x+=a[i];z+=a[i+1];o.push(x/10,z/10)}return o};
const ROADS=MAPD.r.map(r=>({c:r[0],w:r[1]/10,ow:r[2],nm:r[3],p:dec(r[4])})),BLD=MAPD.b.map(b=>({h:b[0]/10,p:dec(b[1])})),POOLS=MAPD.p.map(dec),RIV=MAPD.v.map(r=>({w:r[0]/10,p:dec(r[1])})),LUS=MAPD.l.map(l=>({k:l[0],p:dec(l[1])})),FOOT=MAPD.f.map(dec);
const CS=40,GW=Math.ceil(MW/CS)+1,GHH=Math.ceil(MH/CS)+1,BG=[],PG=[];
function hput(G,o,m){const x0=Math.floor((o.x0-m)/CS),x1=Math.floor((o.x1+m)/CS),z0=Math.floor((o.z0-m)/CS),z1=Math.floor((o.z1+m)/CS);for(let j=Math.max(0,z0);j<=Math.min(GHH-1,z1);j++)for(let i=Math.max(0,x0);i<=Math.min(GW-1,x1);i++)(G[j*GW+i]||(G[j*GW+i]=[])).push(o)}
function bbox(o){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<o.p.length;i+=2){a=Math.min(a,o.p[i]);b=Math.max(b,o.p[i]);c=Math.min(c,o.p[i+1]);d=Math.max(d,o.p[i+1])}o.x0=a;o.x1=b;o.z0=c;o.z1=d}
BLD.forEach(b=>{bbox(b);hput(BG,b,4)});const POOLO=POOLS.map(p=>{const o={p};bbox(o);hput(PG,o,1);return o});
function pip(p,x,z){let c=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const xi=p[i],zi=p[i+1],xj=p[j],zj=p[j+1];if((zi>z)!=(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c}
function nearEdge(p,x,z){let bd=1e18,bx=0,bz=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const ax=p[j],az=p[j+1],ex=p[i]-ax,ez=p[i+1]-az,l2=ex*ex+ez*ez||1e-9;let t=((x-ax)*ex+(z-az)*ez)/l2;t=t<0?0:t>1?1:t;const qx=ax+ex*t,qz=az+ez*t,d=(x-qx)*(x-qx)+(z-qz)*(z-qz);if(d<bd){bd=d;bx=qx;bz=qz}}return[Math.sqrt(bd),bx,bz]}
const cell=(x,z)=>{const i=Math.floor(x/CS),j=Math.floor(z/CS);return i<0||j<0||i>=GW||j>=GHH?[]:BG[j*GW+i]||[]};
const poolAt=(x,z)=>{const i=Math.floor(x/CS),j=Math.floor(z/CS);if(i<0||j<0||i>=GW||j>=GHH)return 0;const L=PG[j*GW+i];if(L)for(const o of L)if(x>o.x0&&x<o.x1&&z>o.z0&&z<o.z1&&pip(o.p,x,z))return 1;return 0};
function push(o,r){let hit=0;for(const b of cell(o.x,o.z)){if(b.off)continue;if(o.x<b.x0-r||o.x>b.x1+r||o.z<b.z0-r||o.z>b.z1+r)continue;const ins=pip(b.p,o.x,o.z),[d,qx,qz]=nearEdge(b.p,o.x,o.z);if(ins){const dx=qx-o.x,dz=qz-o.z,l=H(dx,dz)||1;o.x=qx+dx/l*r;o.z=qz+dz/l*r;hit=1}else if(d<r){const dx=o.x-qx,dz=o.z-qz,l=d||1;o.x+=dx/l*(r-d);o.z+=dz/l*(r-d);hit=1}}return hit}
function inB(x,y,z){for(const b of cell(x,z))if(!b.off&&y<b.h&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&pip(b.p,x,z))return 1;return 0}
const inMap=(x,z)=>x>5&&z>5&&x<MW-5&&z<MH-5&&!poolAt(x,z);
function clampMap(o,m){o.x=Math.max(-m,Math.min(MW+m,o.x));o.z=Math.max(-m,Math.min(MH+m,o.z))}
function along(r,step,off,cb){let acc=step*.5,side=1;for(let i=0;i<r.p.length-2;i+=2){const ax=r.p[i],az=r.p[i+1],dx=r.p[i+2]-ax,dz=r.p[i+3]-az,L=H(dx,dz);if(L<1e-3)continue;const nx=-dz/L,nz=dx/L;let t=acc;while(t<L){cb(ax+dx*t/L+nx*off*side,az+dz*t/L+nz*off*side,dx/L,dz/L,side);side=-side;t+=step}acc=t-L}}
// triangulation helper (flat [x,z,...] polygon + holes) -> {v:[[x,z]], t:[i,j,k] facing up}
function tri(pts,holes){const V2=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(new THREE.Vector2(a[i],a[i+1]));return o},c=V2(pts),hl=(holes||[]).map(V2);let ix;try{ix=THREE.ShapeUtils.triangulateShape(c,hl)}catch(e){return{v:[],t:[]}}const v=c.concat(...hl),t=[];for(const q of ix){let[a,b,d]=q;const A=v[a],B=v[b],C=v[d];if((B.y-A.y)*(C.x-A.x)-(B.x-A.x)*(C.y-A.y)<0){const s=b;b=d;d=s}t.push(a,b,d)}return{v,t}}
// ---- buildings (real footprints; varied structures: hip roofs, flat roofs with parapets, stepped upper floors, rooftop equipment)
const bm_ch={},PAL0=[[.04,.28,.9],[.07,.3,.84],[.58,.05,.88],[.09,.22,.8],[.03,.35,.78],[.12,.12,.92],[.0,.02,.86],[.07,.4,.72]];
const PAL=CARTOON?[[.95,.45,.8],[.42,.4,.76],[.13,.6,.78],[.55,.5,.8],[.07,.55,.78],[.75,.4,.82],[.1,.2,.9],[.02,.5,.7],[.16,.55,.72]]:PAL0,ROOFC=CARTOON?[[.03,.6,.5],[0,.55,.45],[.58,.55,.5],[.35,.4,.42],[.08,.5,.55]]:[[.04,.5,.38],[.02,.4,.3],[.6,.08,.32],[.33,.2,.3]];
const roofBits=[];
function addWalls(C,p,y0,y1,c0,c1,us,vs){const n=p.length,hh=y1-y0;for(let i=0;i<n;i+=2){const j=(i+2)%n,ax=p[i],az=p[i+1],bx=p[j],bz=p[j+1],dx=bx-ax,dz=bz-az,L=H(dx,dz);if(L<.05)continue;const nx=dz/L,nz=-dx/L,o=C.pos.length/3;C.pos.push(ax,y0,az,bx,y0,bz,ax,y1,az,bx,y1,bz);for(let k=0;k<4;k++)C.nor.push(nx,0,nz);C.col.push(c0.r,c0.g,c0.b,c0.r,c0.g,c0.b,c1.r,c1.g,c1.b,c1.r,c1.g,c1.b);C.uv.push(0,0,L/us,0,0,hh/vs,L/us,hh/vs);C.idx.push(o,o+3,o+1,o,o+2,o+3)}}
function addRoof(C,T,y,rc){const o=C.pos.length/3;for(const v of T.v){C.pos.push(v.x,y,v.y);C.nor.push(0,1,0);C.uv.push(.02,.02);C.col.push(rc.r,rc.g,rc.b)}for(const k of T.t)C.idx.push(o+k)}
function addHip(C,p,y,cx,cz,rh,rc){const n=p.length;for(let i=0;i<n;i+=2){const j=(i+2)%n,ax=p[i],az=p[i+1],bx=p[j],bz=p[j+1],dx=bx-ax,dz=bz-az;let nx=rh*dz,ny=(cz-az)*dx-(cx-ax)*dz,nz=-rh*dx;const nl=H(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;const o=C.pos.length/3;C.pos.push(ax,y,az,cx,y+rh,cz,bx,y,bz);for(let k=0;k<3;k++){C.nor.push(nx,ny,nz);C.col.push(rc.r,rc.g,rc.b);C.uv.push(.02,.02)}C.idx.push(o,o+1,o+2)}}
const CITYB=!!(CITYD.T&&CITYD.T.length&&CITYD.img),cm_ch={};
const cityTex=CITYB?(()=>{const t=new THREE.Texture(CITYD.img);t.flipY=false;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.needsUpdate=true;return t})():null;
const cityM=CITYB?new THREE.MeshStandardMaterial({map:cityTex,roughness:.92,metalness:0}):null,cityG=CITYB?new THREE.MeshStandardMaterial({map:cityTex,emissiveMap:cityTex,emissive:0xffffff,emissiveIntensity:0,roughness:.92,metalness:0}):null;
const cityRoadSeg=[];if(CITYB){for(const r of ROADS){if(r.c>5)continue;for(let i=0;i+3<r.p.length;i+=2)cityRoadSeg.push(r.p[i],r.p[i+1],r.p[i+2],r.p[i+3])}}
const cityR=rng(4242);let cityN=0;
function cityEmit(C,P,cx,cz,fzx,fzz,sx,sy,sz){if(!P)return;const o=C.pos.length/3,n=P.p.length/3;
  for(let i=0;i<n;i++){const X=P.p[i*3]*.01*sx,Y=P.p[i*3+1]*.01*sy,Z=P.p[i*3+2]*.01*sz;C.pos.push(cx+X*fzz+Z*fzx,Y,cz-X*fzx+Z*fzz);
    let nx=P.n[i*3]/127/sx,ny=P.n[i*3+1]/127/sy,nz=P.n[i*3+2]/127/sz;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    C.nor.push(nx*fzz+nz*fzx,ny,-nx*fzx+nz*fzz);C.uv.push(P.u[i*2]/65535,P.u[i*2+1]/65535)}
  for(let k=0;k<P.i.length;k++)C.idx.push(o+P.i[k])}
function placeCity(b,p,A){
  if(!CITYB)return false;const n=p.length/2,area=Math.abs(A)/2;if(area<45||area>2800||n>16)return false;
  let best=null;
  for(let i=0;i<p.length;i+=2){const j=(i+2)%p.length,dx=p[j]-p[i],dz=p[j+1]-p[i+1],L=Math.hypot(dx,dz);if(L<.5)continue;const ux=dx/L,uz=dz/L,vx=-uz,vz=ux;
    let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let k=0;k<p.length;k+=2){const u=p[k]*ux+p[k+1]*uz,v=p[k]*vx+p[k+1]*vz;if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v}
    const a=(u1-u0)*(v1-v0);if(!best||a<best.a)best={a,ux,uz,vx,vz,u0,u1,v0,v1}}
  if(!best||area/best.a<.7)return false;
  const W=best.u1-best.u0,D=best.v1-best.v0;if(W<5.5||D<5.5||Math.max(W,D)/Math.min(W,D)>3.4)return false;
  const cu=(best.u0+best.u1)/2,cv=(best.v0+best.v1)/2,cx=best.ux*cu+best.vx*cv,cz=best.uz*cu+best.vz*cv;
  // nearest road point -> facing
  let bd=1e18,bx=cx,bz=cz;const S=cityRoadSeg;
  for(let i=0;i<S.length;i+=4){const ax=S[i],az=S[i+1],ex=S[i+2]-ax,ez=S[i+3]-az,l2=ex*ex+ez*ez||1;let t=((cx-ax)*ex+(cz-az)*ez)/l2;t=t<0?0:t>1?1:t;const qx=ax+ex*t,qz=az+ez*t,d=(qx-cx)*(qx-cx)+(qz-cz)*(qz-cz);if(d<bd){bd=d;bx=qx;bz=qz}}
  let fx=bx-cx,fz=bz-cz;const fl=Math.hypot(fx,fz)||1;fx/=fl;fz/=fl;
  const ax4=[[best.ux,best.uz,0],[-best.ux,-best.uz,0],[best.vx,best.vz,1],[-best.vx,-best.vz,1]];let ba=ax4[0],bdot=-9;for(const a of ax4){const d=a[0]*fx+a[1]*fz;if(d>bdot){bdot=d;ba=a}}
  const fzx=ba[0],fzz=ba[1],width=ba[2]?W:D,depth=ba[2]?D:W;
  const cand=[];for(const t of CITYD.T){const sx=width/t.d[0],sz=depth/t.d[2];if(sx<.34||sx>2.8||sz<.34||sz>2.8)continue;const asp=Math.abs(Math.log(sx/sz));if(asp>.5)continue;const s=Math.sqrt(sx*sz);cand.push({t,sx,sz,sc:asp*2+Math.abs(Math.log(s/.85))*.6+cityR()*.45})}
  if(!cand.length)return false;cand.sort((a,b)=>a.sc-b.sc);const c=cand[0],t=c.t,s=Math.sqrt(c.sx*c.sz);
  const sy=Math.max(.5,Math.min(1.7,.55*s+.45*(b.h/t.d[1])));
  const key=Math.floor(cx/250)+Math.floor(cz/250)*40,C=cm_ch[key]||(cm_ch[key]={m:{pos:[],nor:[],uv:[],idx:[]},g:{pos:[],nor:[],uv:[],idx:[]}});
  cityEmit(C.m,t.main,cx,cz,fzx,fzz,c.sx,sy,c.sz);cityEmit(C.g,t.glow,cx,cz,fzx,fzz,c.sx,sy,c.sz);cityN++;return true}
function flushCity(){if(!CITYB)return;for(const k in cm_ch){for(const q of ['m','g']){const C=cm_ch[k][q];if(!C.idx.length)continue;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(C.pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(C.nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(C.uv,2));g.setIndex(C.idx);const m=new THREE.Mesh(g,q=='m'?cityM:cityG);m.castShadow=m.receiveShadow=true;scene.add(m)}}console.log('city buildings placed',cityN)}

{const r=rng(7);for(const b of BLD){let p=b.p;const n=p.length;let A=0;for(let i=0;i<n;i+=2){const j=(i+2)%n;A+=p[i]*p[j+1]-p[j]*p[i+1]}if(A<0){const q=[];for(let i=n-2;i>=0;i-=2)q.push(p[i],p[i+1]);p=q;b.p=q}
if(placeCity(b,p,A))continue;const key=Math.floor(p[0]/250)+Math.floor(p[1]/250)*40,C=bm_ch[key]||(bm_ch[key]={pos:[],nor:[],uv:[],col:[],idx:[]}),pc=PAL[r()*PAL.length|0],col=new THREE.Color().setHSL(pc[0],pc[1],pc[2]*(.9+r()*.2)),cb=col.clone().multiplyScalar(.8),h=b.h,ar=Math.abs(A)/2,us=11+r()*9,vs=12+r()*5;
let cvx=1,cx=0,cz=0;for(let i=0;i<n;i+=2){cx+=p[i];cz+=p[i+1]}cx/=n/2;cz/=n/2;for(let i=0;i<n&&cvx;i+=2){const j=(i+2)%n,k2=(i+4)%n;if((p[j]-p[i])*(p[k2+1]-p[j+1])-(p[j+1]-p[i+1])*(p[k2]-p[j])<-.01)cvx=0}
const hip=cvx&&ar<520&&n<=16&&h<14&&r()<.85,tier=!hip&&cvx&&ar>140&&ar<800&&h>=6.5&&n<=12&&r()<.55,rI=ROOFC[r()*ROOFC.length|0],rcc=new THREE.Color().setHSL(rI[0],rI[1],rI[2]*(.9+r()*.2)),rdk=col.clone().multiplyScalar(.6);
addWalls(C,p,0,h+(hip?0:.5),cb,col,us,vs);
if(hip)addHip(C,p,h,cx,cz,1.5+r()*1.6,rcc);
else if(tier){const q=[];for(let i=0;i<n;i+=2)q.push(cx+(p[i]-cx)*.7,cz+(p[i+1]-cz)*.7);addRoof(C,tri(p,[q]),h,rdk);addWalls(C,q,h,h+3.9,col,col,us,vs);addRoof(C,tri(q,[]),h+3.4,rdk);if(r()<.8)roofBits.push([cx+(r()-.5)*2,h+3.4,cz+(r()-.5)*2,r()<.5?0:1])}
else{addRoof(C,tri(p,[]),h,rdk);if(ar>90&&r()<.7){const x=cx+(r()-.5)*Math.sqrt(ar)*.3,z=cz+(r()-.5)*Math.sqrt(ar)*.3;if(pip(p,x,z))roofBits.push([x,h,z,r()<.5?0:1])}}}
flushCity();for(const k in bm_ch){const C=bm_ch[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(C.pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(C.nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(C.uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C.col,3));g.setIndex(C.idx);const m=new THREE.Mesh(g,bm);m.castShadow=m.receiveShadow=true;scene.add(m)}
const tk=roofBits.filter(q=>q[3]==0),ac=roofBits.filter(q=>q[3]==1),mt=new THREE.MeshStandardMaterial({color:0x9a9a96,roughness:.8}),mt2=new THREE.MeshStandardMaterial({color:0xcfd2d6,roughness:.7}),m4=new THREE.Matrix4(),im1=new THREE.InstancedMesh(new THREE.CylinderGeometry(.85,.85,1.6,10).translate(0,.8,0),mt,Math.max(1,tk.length)),im2=new THREE.InstancedMesh(new THREE.BoxGeometry(1.5,.9,1).translate(0,.45,0),mt2,Math.max(1,ac.length));
tk.forEach((q,i)=>{m4.makeTranslation(q[0],q[1],q[2]);im1.setMatrixAt(i,m4)});ac.forEach((q,i)=>{m4.makeTranslation(q[0],q[1],q[2]);im2.setMatrixAt(i,m4)});im1.count=tk.length;im2.count=ac.length;im1.castShadow=im2.castShadow=true;scene.add(im1,im2)}
// ---- ground (landuse, sidewalks) with holes for swimming pools
const LUC=['#6e6a5a','#4d6a3a','#7a7a76','#2c4a2a','#3f7a40','#85807a','#8a7a58'];
const gt=cv(4096,2048,(g,w,h)=>{const kx=w/MW,kz=h/MH,X=x=>x*kx,Z=z=>z*kz;g.fillStyle='#6b6954';g.fillRect(0,0,w,h);
for(const l of LUS){g.fillStyle=LUC[l.k]||'#6b6954';g.beginPath();for(let i=0;i<l.p.length;i+=2)i?g.lineTo(X(l.p[i]),Z(l.p[i+1])):g.moveTo(X(l.p[i]),Z(l.p[i+1]));g.closePath();g.fill()}
g.lineCap=g.lineJoin='round';const st=(r,wd,col)=>{g.strokeStyle=col;g.lineWidth=wd*kx;g.beginPath();for(let i=0;i<r.p.length;i+=2)i?g.lineTo(X(r.p[i]),Z(r.p[i+1])):g.moveTo(X(r.p[i]),Z(r.p[i+1]));g.stroke()};
for(const r of ROADS)if(r.c<=5)st(r,r.w+4.4,'#9b9a92');for(const f of FOOT)st({p:f},1.6,'#a39a86');
for(let n=0;n<120000;n++){const v=R()*50|0;g.fillStyle='rgba('+(v+40)+','+(v+40)+','+(v+36)+',.14)';g.fillRect(R()*w,R()*h,2,2)}});
gt.anisotropy=ren.capabilities.getMaxAnisotropy();
const ground=(()=>{const T=tri([0,0,MW,0,MW,MH,0,MH],POOLS),pos=[],nor=[],uv=[];for(const v of T.v){pos.push(v.x,0,v.y);nor.push(0,1,0);uv.push(v.x/MW,1-v.y/MH)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(T.t);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:gt,roughness:.92,metalness:0}));m.receiveShadow=true;scene.add(m);return m})();
// ---- roads (ribbons with lane markings)
const rTex=md=>cv(md==2?128:256,md==2?512:256,(g,w,h)=>{const im=md==2?TXI.road:TXI.asphalt;if(im)g.drawImage(im,0,0,w,h);else{g.fillStyle='#2b2d31';g.fillRect(0,0,w,h)}if(md>=1){g.fillStyle='rgba(232,232,222,.8)';g.fillRect(w*.03,0,w*.014,h);g.fillRect(w*.956,0,w*.014,h)}}),
rMat=(md,f)=>{const t=rTex(md);t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,roughness:.92,polygonOffset:true,polygonOffsetFactor:f,polygonOffsetUnits:f})},
ROADM=[rMat(0,-3),rMat(1,-4),rMat(2,-5)],footM=new THREE.MeshStandardMaterial({map:(()=>{const t=cv(128,128,(g,w,h)=>{if(TXI.concrete)g.drawImage(TXI.concrete,0,0,w,h);else{g.fillStyle='#9a968a';g.fillRect(0,0,w,h)}});return t})(),color:0xd8d2c4,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
function ribbon(C,p,w,y,tile){const hw=w/2;let s=0,pn=null;const m=p.length/2;for(let i=0;i<m;i++){const x=p[i*2],z=p[i*2+1];let nx=0,nz=0,sc=1;const segs=[];if(i>0){const dx=x-p[i*2-2],dz=z-p[i*2-1],L=H(dx,dz)||1;segs.push([-dz/L,dx/L])}if(i<m-1){const dx=p[i*2+2]-x,dz=p[i*2+3]-z,L=H(dx,dz)||1;segs.push([-dz/L,dx/L])}for(const q of segs){nx+=q[0];nz+=q[1]}const l=H(nx,nz)||1;nx/=l;nz/=l;if(segs.length>1){const d=nx*segs[0][0]+nz*segs[0][1];sc=Math.min(2.2,1/Math.max(.45,d))}
if(i>0)s+=H(x-p[i*2-2],z-p[i*2-1]);const o=C.pos.length/3;C.pos.push(x+nx*hw*sc,y,z+nz*hw*sc,x-nx*hw*sc,y,z-nz*hw*sc);C.nor.push(0,1,0,0,1,0);C.uv.push(0,s/tile,1,s/tile);if(i>0){C.idx.push(o-2,o+1,o-1,o-2,o,o+1)}}}
const rb={};{const getC=(mi,x,z)=>{const k=mi*100000+Math.floor(x/300)+Math.floor(z/300)*30;return rb[k]||(rb[k]={mi,pos:[],nor:[],uv:[],idx:[]})};
for(const r of ROADS){const md=r.c<=4&&!r.ow?2:(r.c<=4||r.c==5&&r.w>=7)?1:0;ribbon(getC(md,r.p[0],r.p[1]),r.p,r.w,.04+md*.004+(r.c<=3?.002:0),md==2?r.w*4:r.w*1.4)}
const fc=(x,z)=>getC(3,x,z);for(const f of FOOT)ribbon(fc(f[0],f[1]),f,1.6,.036,4)}
for(const k in rb){const C=rb[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(C.pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(C.nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(C.uv,2));g.setIndex(C.idx);const m=new THREE.Mesh(g,C.mi==3?footM:ROADM[C.mi]);m.receiveShadow=true;scene.add(m)}
// ---- road graph for traffic
const GN=[],gk=new Map();function gnode(x,z){const k=Math.round(x*10)+','+Math.round(z*10);let i=gk.get(k);if(i===undefined){i=GN.length;gk.set(k,i);GN.push({x,z,o:[],c:9,sg:0})}return i}
for(const r of ROADS)if(r.c<=5){let pi=-1;for(let i=0;i<r.p.length;i+=2){const n=gnode(r.p[i],r.p[i+1]);if(pi>=0&&pi!=n){GN[pi].o.push({t:n,w:r.w,c:r.c,ow:r.ow});if(!r.ow)GN[n].o.push({t:pi,w:r.w,c:r.c,ow:0});GN[pi].c=Math.min(GN[pi].c,r.c);GN[n].c=Math.min(GN[n].c,r.c)}pi=n}}
function nearestNode(x,z,okf){let b=-1,bd=1e18;for(let i=0;i<GN.length;i++){const n=GN[i];if(!n.o.length||okf&&!okf(n))continue;const d=(n.x-x)*(n.x-x)+(n.z-z)*(n.z-z);if(d<bd){bd=d;b=i}}return b}
MAPD.s.forEach(s=>{const i=nearestNode(s[0]/10,s[1]/10);if(i>=0&&H(GN[i].x-s[0]/10,GN[i].z-s[1]/10)<25)GN[i].sg=1});
const SPI=nearestNode(MW/2,MH/2,n=>n.o.length>=2&&n.c<=5),SPOS={x:GN[SPI].x,z:GN[SPI].z};
// ---- minimap texture
const MAPCV=(()=>{const K=.5,c=document.createElement('canvas');c.width=(MW+700)*K;c.height=(MH+300)*K;const g=c.getContext('2d');g.scale(K,K);g.fillStyle='#10151b';g.fillRect(0,0,MW+700,MH+300);
for(const l of LUS){g.fillStyle=l.k==1||l.k==3||l.k==4?'#1c3322':'#1a1f27';g.beginPath();for(let i=0;i<l.p.length;i+=2)i?g.lineTo(l.p[i],l.p[i+1]):g.moveTo(l.p[i],l.p[i+1]);g.fill()}
g.fillStyle='#2a303a';for(const b of BLD){g.beginPath();for(let i=0;i<b.p.length;i+=2)i?g.lineTo(b.p[i],b.p[i+1]):g.moveTo(b.p[i],b.p[i+1]);g.fill()}
g.lineCap=g.lineJoin='round';for(const r of ROADS.slice().sort((a,b)=>b.c-a.c)){g.strokeStyle=r.c<=1?'#9aa3b2':r.c<=4?'#7b8494':r.c==5?'#566070':'#3d4551';g.lineWidth=Math.max(2,r.w*1.1);g.beginPath();for(let i=0;i<r.p.length;i+=2)i?g.lineTo(r.p[i],r.p[i+1]):g.moveTo(r.p[i],r.p[i+1]);g.stroke()}
g.fillStyle='#2f78b5';for(const p of POOLS){g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.fill()}g.fillStyle='#d9c58a';g.beginPath();g.arc(LK.x,LK.z,LK.r*1.1,0,7);g.fill();g.fillStyle='#2f78b5';g.beginPath();g.arc(LK.x,LK.z,LK.r*.92,0,7);g.fill();g.fillStyle='#4a4d56';g.fillRect(MW*.08,MH+140,1000,82);g.fillStyle='#e8e8e8';g.fillRect(MW*.08+40,MH+181,920,3);return c})();















function los(a,b){const d=H(b.x-a.x,b.z-a.z),n=Math.ceil(d/3);for(let k=1;k<n;k++){const t=k/n;if(inB(a.x+(b.x-a.x)*t,1.5,a.z+(b.z-a.z)*t))return 0}return 1}
// rain
const RP=new Float32Array(900);for(let i=0;i<900;i+=3){RP[i]=R()*50-25;RP[i+1]=R()*30-8;RP[i+2]=R()*50-25}
const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(RP,3));const rain=new THREE.Points(rg,new THREE.PointsMaterial({size:.18,color:0xaabbdd,transparent:true,opacity:.6}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
const pil=new THREE.Mesh(new THREE.CylinderGeometry(3,3,70,16,1,true),new THREE.MeshBasicMaterial({color:0xffcc22,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));pil.position.y=35;pil.visible=false;scene.add(pil);
const SP={x:SPOS.x,z:SPOS.z};const sh=new THREE.Mesh(new THREE.CylinderGeometry(2.5,2.5,.3,16),new THREE.MeshBasicMaterial({color:0x33ff77}));sh.position.set(SP.x,.2,SP.z);scene.add(sh);
