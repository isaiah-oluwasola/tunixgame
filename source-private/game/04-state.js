// ---------- STATE ----------
let P={x:0,z:0,y:0,vy:0,hp:100,mag:12,rl:0,fireT:0,veh:null,ang:0,k:'player'},wanted=0,heat=0,safeT=0,wx=0,wt=60,wet=0,playing=0,paused=0,wi=0,yaw=.8,pitch=.35,camD=6,lastLook=0,nf=0,dead=0,M=null,spT=0,fps=60,fT=0,fN=0,tick=0;
P.g=human(0xe0a020,0x222233);scene.add(P.g);
const W=[{n:'Pistol',d:26,r:.3,m:12,s:.01,p:1,rl:1.1},{n:'SMG',d:12,r:.085,m:30,s:.05,p:1,rl:1.6},{n:'Shotgun',d:11,r:.8,m:6,s:.1,p:7,rl:2}],wAv=()=>S.mi>=8?3:S.mi>=3?2:1;
const K={},B={},J={id:-1,x:0,y:0,ox:0,oy:0},Lk={id:-1,x:0,y:0},MB={};
