// ================= SCENERY: palms, clouds, beach life =================
(()=>{const v=[],lf=7;for(let k=0;k<lf;k++){const a=k/lf*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a),P3=(x,y,z)=>[x*ca+z*sa,y,-x*sa+z*ca];[[0,0,0],[-.32,.5,.9],[.32,.5,.9],[-.32,.5,.9],[0,-.55,2.7],[.32,.5,.9],[0,0,0],[.3,.35,.5],[-.3,.35,.5]].forEach(p=>v.push(...P3(...p)))}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(v,3));pg.computeVertexNormals();
{const rr=rng(77);let n=0;for(let t=0;t<600&&n<46;t++){const a=Math.PI+(rr()-.5)*2.4,rad=LC.r*(.97+rr()*.15),x=LC.x+Math.cos(a)*rad,z=LC.z+Math.sin(a)*rad,h=tgh(x,z);if(h>.2&&h<2.2){n++;TREEP.push([x,z,rr()*.5,rr()*6.3,h])}}}
const pal=TREEP.filter(t=>t[2]<.55),tre=TREEP.filter(t=>t[2]>=.55),m=new THREE.Matrix4(),m2=new THREE.Matrix4(),q=new THREE.Quaternion(),ps=new THREE.Vector3(),sc=new THREE.Vector3(),ay=new THREE.Vector3(0,1,0);
const tk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.14,.25,9,5).translate(0,4.5,0),CM(0x7a6248,1),pal.length),cr=new THREE.InstancedMesh(pg,new THREE.MeshStandardMaterial({color:0x3f7a35,roughness:.8,side:THREE.DoubleSide}),pal.length);
pal.forEach((p,i)=>{const s=.8+p[2]*.6;q.setFromAxisAngle(ay,p[3]);ps.set(p[0],p[4]||0,p[1]);sc.setScalar(s);m.compose(ps,q,sc);tk.setMatrixAt(i,m);ps.y=(p[4]||0)+9*s;sc.setScalar(s*1.5);m2.compose(ps,q,sc);cr.setMatrixAt(i,m2)});
const tt=new THREE.InstancedMesh(new THREE.CylinderGeometry(.15,.24,3.4,5).translate(0,1.7,0),CM(0x5a4330,1),tre.length),tc=new THREE.InstancedMesh(new THREE.SphereGeometry(2.2,6,4).translate(0,4.6,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),tre.length),c2=new THREE.Color();
tre.forEach((p,i)=>{const s=.8+p[2]*.7;q.setFromAxisAngle(ay,p[3]);ps.set(p[0],0,p[1]);sc.set(s,s*(.85+p[2]*.3),s);m.compose(ps,q,sc);tt.setMatrixAt(i,m);tc.setMatrixAt(i,m);c2.setHSL(.25+p[2]*.06,.45,.22+p[3]*.02);tc.setColorAt(i,c2)});
tk.castShadow=cr.castShadow=tt.castShadow=tc.castShadow=true;scene.add(tk,cr,tt,tc)})();








const clouds=[],cT=ctx(256,128,(c,w,h)=>{for(let i=0;i<34;i++){const x=40+Math.random()*176,y=40+Math.random()*50,q=22+Math.random()*30,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}});
for(let i=0;i<22;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cT,transparent:true,depthWrite:false,fog:false,opacity:.9}));sp.scale.set(160+R()*140,70+R()*50,1);sp.renderOrder=-1;scene.add(sp);clouds.push({sp,a:R()*6.3,h:140+R()*130,r:300+R()*140})}
const cldC=new THREE.Color();function cloudUpd(dt){const d=1-nf*.88;for(const c of clouds){c.a+=dt*.004;c.sp.position.set(cam.position.x+Math.cos(c.a)*c.r,c.h,cam.position.z+Math.sin(c.a)*c.r);c.sp.material.color.setRGB(d,d*.97,d*.95+(1-d)*.05)}}
