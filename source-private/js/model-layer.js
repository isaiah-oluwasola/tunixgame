/* ===== TUNIX THEFT AUTO — 3D model layer ===== */
const MODELS={},TXI={},CITYD={};
function __b64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
function __img(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('img'));i.src=src})}
async function __assetsReady(){
  const gl=new THREE.GLTFLoader();
  for(const k of ['boy','girl','heli','jet']){try{MODELS[k]=await new Promise((res,rej)=>gl.parse(__b64(__A[k]),'',res,rej))}catch(e){console.warn('model fail',k,e);MODELS[k]=null}}
  for(const k of ['road','asphalt','concrete','brick']){try{TXI[k]=await __img('data:image/jpeg;base64,'+__A[k])}catch(e){TXI[k]=null}}
  try{const C=JSON.parse(__A.city);CITYD.img=await __img(C.atlas);const f=g=>g&&{p:new Int16Array(__b64(g.p)),n:new Int8Array(__b64(g.n)),u:new Uint16Array(__b64(g.u)),i:new Uint16Array(__b64(g.i))};CITYD.T=C.T.map(t=>({k:t.k,d:t.d,main:f(t.main),glow:f(t.glow)}))}catch(e){console.warn('city fail',e);CITYD.T=null}
}
/* ---------- characters ---------- */
const __RD={};
const __X=new THREE.Vector3(1,0,0),__q1=new THREE.Quaternion(),__q2=new THREE.Quaternion(),__q3=new THREE.Quaternion();
function __rigData(key){
  if(__RD[key])return __RD[key];const m=MODELS[key],sc=m.scene;sc.updateMatrixWorld(true);const D={};
  const info=n=>{const b=sc.getObjectByName(n);if(!b)return null;const pq=new THREE.Quaternion();b.parent.getWorldQuaternion(pq);return{qp:pq,qpi:pq.clone().invert(),q0:b.quaternion.clone()}};
  for(const s of ['Left','Right']){
    D[s+'UpLeg']=info(s+'UpLeg');D[s+'Leg']=info(s+'Leg');D[s+'Arm']=info(s+'Arm');D[s+'ForeArm']=info(s+'ForeArm');
    const a=sc.getObjectByName(s+'Arm'),f=sc.getObjectByName(s+'ForeArm'),pa=new THREE.Vector3(),pf=new THREE.Vector3();a.getWorldPosition(pa);f.getWorldPosition(pf);
    const d=pf.sub(pa).normalize(),t=new THREE.Vector3(Math.sign(pa.x||1)*.13,-1,0).normalize();D[s+'Low']=new THREE.Quaternion().setFromUnitVectors(d,t)}
  return __RD[key]=D;
}
function __chain(up,lo,iu,il,Rlow,th,el){ // upper bone swings about char X by th (after Rlow), lower flexes by el
  __q1.setFromAxisAngle(__X,th);if(Rlow)__q1.multiply(Rlow);                 // R = Rx*Rlow
  up.quaternion.copy(iu.qpi).multiply(__q1).multiply(iu.qp).multiply(iu.q0);  // local upper
  __q2.copy(__q1).multiply(iu.qp).multiply(iu.q0);                            // Wu (world of upper)
  __q3.setFromAxisAngle(__X,el);
  lo.quaternion.copy(__q2).invert().multiply(__q3).multiply(__q2).multiply(il.q0);
}
function mkCharM(c,player){
  const F=c.g==1,key=F?'girl':'boy',m=MODELS[key],lod=c.lod||'hi',D=__rigData(key);
  const root=THREE.SkeletonUtils.clone(m.scene),g=new THREE.Group(),rm=[];
  root.traverse(o=>{if(o.isSkinnedMesh&&o.name!==lod)rm.push(o)});rm.forEach(o=>o.parent.remove(o));
  const sk=[];root.traverse(o=>{if(o.isSkinnedMesh){sk.push(o);o.frustumCulled=false;o.castShadow=true;o.material=o.material.clone();
     if(!player&&c.top!=null){o.material.emissive=new THREE.Color(c.top).multiplyScalar(F?.12:.24)}}});
  const H=F?1.92:1.85,tgt=F?1.70:1.80;root.scale.setScalar(tgt/H);g.add(root);
  const B={};for(const n of ['LeftUpLeg','LeftLeg','RightUpLeg','RightLeg','LeftArm','LeftForeArm','RightArm','RightForeArm'])B[n]=root.getObjectByName(n);
  const l=[new THREE.Object3D(),new THREE.Object3D()],ar=[new THREE.Object3D(),new THREE.Object3D()],amp=F?.62:1;
  const knee=t=>Math.max(0,t)*.9+Math.max(0,-t-.5)*1.4,elb=t=>-(.14+.2*Math.min(1.6,Math.abs(t)));
  function apply(){
    ['Left','Right'].forEach((s,i)=>{const lt=l[i].rotation.x*amp,at=ar[i].rotation.x;
      if(B[s+'UpLeg']&&B[s+'Leg']&&D[s+'UpLeg'])__chain(B[s+'UpLeg'],B[s+'Leg'],D[s+'UpLeg'],D[s+'Leg'],null,lt,knee(lt));
      if(B[s+'Arm']&&B[s+'ForeArm']&&D[s+'Arm'])__chain(B[s+'Arm'],B[s+'ForeArm'],D[s+'Arm'],D[s+'ForeArm'],D[s+'Low'],at,elb(at))})}
  apply();sk.forEach(o=>{o.onBeforeRender=apply});
  g.userData={l,ar};g.traverse(o=>{o.castShadow=true});return g;
}
/* ---------- aircraft ---------- */
function airModel(kind,g,body){
  const m=MODELS[kind];if(!m)return null;body.visible=false;const o=THREE.SkeletonUtils.clone(m.scene);
  o.traverse(x=>{if(x.isMesh){x.castShadow=true;if(kind=='jet'&&x.material){x.material=x.material.clone();x.material.metalness=.55;x.material.roughness=.45;x.material.alphaTest=0;x.material.transparent=false}}});
  if(kind=='heli'){g.add(o);return{rot:o.getObjectByName('Top_Rotor'),tr:o.getObjectByName('Back_Rotor')}}
  const w=new THREE.Group();o.scale.setScalar(3.1);o.position.y=.75;w.add(o);g.add(w);return{rot:null,tr:null};
}
