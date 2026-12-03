// ================= MERCEDES-BENZ ZETROS TRUCK (3D model by Ddiaz Design, CC BY-NC-SA 4.0) =================
const ZB64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
const ZTEX=ZETD.imgs.map(u=>{const t=new THREE.TextureLoader().load(u);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t});
const ZMATS=ZETD.mats.map(d=>{const o={color:new THREE.Color(d.t>=0?1:d.c[0],d.t>=0?1:d.c[1],d.t>=0?1:d.c[2]),roughness:Math.max(.4,d.r),metalness:Math.min(.45,d.m),side:THREE.DoubleSide};if(d.t>=0)o.map=ZTEX[d.t];if(d.a<1){o.transparent=true;o.opacity=d.a;o.depthWrite=false}return new THREE.MeshStandardMaterial(o)});
function zPart(list){const g=new THREE.Group();for(const e of list){const P=new Int16Array(ZB64(e.p)),Nn=new Int8Array(ZB64(e.n)),U=new Uint16Array(ZB64(e.u)),I=new Uint16Array(ZB64(e.i)),n=P.length/3,pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);
for(let k=0;k<n;k++){for(let c=0;c<3;c++){pos[k*3+c]=e.po[c]+P[k*3+c]/32767*e.ps[c];nor[k*3+c]=Nn[k*3+c]/127}uv[k*2]=e.uo[0]+U[k*2]/65535*e.us[0];uv[k*2+1]=e.uo[1]+U[k*2+1]/65535*e.us[1]}
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.setIndex(new THREE.BufferAttribute(I,1));const m=new THREE.Mesh(geo,ZMATS[e.m]);m.castShadow=!ZMATS[e.m].transparent;g.add(m)}return g}
const ZT={body:zPart(ZETD.parts.body),wheels:['wFL','wFR','wBL','wBR'].map(k=>({g:zPart(ZETD.parts[k]),c:ZETD.wc[k],f:k[1]=='F'})),dims:ZETD.dims,rad:ZETD.rad};
Object.assign(VT.truck,{l:ZT.dims[2],w:ZT.dims[0]});
function zetrosize(v){const bd=v.bd,g=v.g;while(bd.children.length)bd.remove(bd.children[0]);for(const w of v.wh)g.remove(w.pv);v.wh.length=0;bd.add(ZT.body.clone());
ZT.wheels.forEach(w=>{const pv=new THREE.Group(),sp=new THREE.Group();sp.add(w.g.clone());pv.add(sp);pv.position.set(w.c[0],w.c[1],w.c[2]);g.add(pv);v.wh.push({pv,sp,f:w.f,r:ZT.rad})});
for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.BoxGeometry(.36,.2,.1),hlM);h.position.set(s*.85,1.05,3.4);bd.add(h);const t=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.08),tlM);t.position.set(s*.9,.9,-3.2);bd.add(t)}
if(CARTOON)inkify(g)}
const _mkV3=mkV;mkV=function(type,...a){const v=_mkV3(type,...a);if(type=='truck'&&v)zetrosize(v);return v};

