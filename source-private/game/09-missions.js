// ---------- MISSIONS ----------
const MS=[['The Wrong Delivery','"Just drop the box, kid. Don\'t open it."','gd'],['Night Runner','"After dark, the city has other rules."','ndd'],['Broken Deal','"It\'s a setup! Move!"','gk'],['Dead Drop','"Find the locker. Stay unseen."','ggd'],['No Witnesses','"They\'re erasing everyone who saw."','gke'],['City On Fire','"Chaos everywhere. Cross town alive."','dke'],['The Driver','"You drive. We don\'t get caught."','dde'],['Blackout','"Lights go out, we go in."','ngk'],['The Informant','"Keep him breathing till dawn."','ds'],['Highway Hunt','"Don\'t let that car reach the docks."','ce'],['Inside Job','"Someone in the Syndicate sold us out."','ggk'],['Double Cross','"I trusted him. Big mistake."','gks'],['Underground','"Down here, nobody hears you."','nggk'],['The Heist','"Four minutes. In, out, gone."','dkde'],['Hostage','"They took her. Get her back."','gkd'],['Convoy','"Hit the trucks before the bridge."','cc'],['The Raid','"Burn their operation down."','gkk'],['Ghost','"He slips away every time."','cgc'],['Manhunt','"Every cop in town wants you."','es'],['Last Resort','"One bad deal to stay alive."','rdk'],['Shadow Network','"The real bosses are watching."','ggkd'],['Deep Cover','"Smile. Pretend you\'re one of them."','gsk'],['Lockdown','"Checkpoints on every street."','dke'],['The Trap','"It was a trap from the start."','gkes'],['War Zone','"Every faction is shooting."','kks'],['The Fortress','"One way in. No way back."','dkkk'],['Fall Of The King','"The King is alone. Finish it."','gkc'],['City Without Law','"Nobody is in charge anymore."','eskd'],['The Final Choice','"Spare him or take his throne?"','gh'],['Endgame','"Last ride. Make it count."','dksk']];
const rg2=rng(42),ST=[],GP=[],NI=[];GN.forEach((n,i)=>{if(n.c<=5&&n.o.length>=2)NI.push(i)});
const rp=f=>{for(let t=0;t<80;t++){const n=GN[NI[rg2()*NI.length|0]],d=H(n.x-f.x,n.z-f.z);if(d>200&&d<650&&!inB(n.x,1,n.z))return{x:n.x,z:n.z}}const n=GN[NI[rg2()*NI.length|0]];return{x:n.x,z:n.z}};let cur=(()=>{for(let t=0;t<200;t++){const n=GN[NI[rg2()*NI.length|0]],d=H(n.x-SPOS.x,n.z-SPOS.z);if(d>150&&d<320&&!inB(n.x,1,n.z))return{x:n.x,z:n.z}}return rp(SPOS)})();
MS.forEach((m,i)=>{ST[i]=cur;GP[i]=[];for(const c of m[2].replace(/[nr]/g,'')){cur=rp(cur);GP[i].push(cur)}});
const OT={g:'Go to the marker',d:'Drive to the drop-off',k:'Reach the zone, eliminate hostiles',e:'Lose the police',s:'Survive',c:'Destroy the target vehicle',h:'Make your choice'};
let msgT=0;function toast(t,ms=3500){$('msg').textContent=t;msgT=ms/1000}
const code=()=>MS[M.i][2].replace(/[nr]/g,'');
function mbegin(i){M={i,s:0,t:0};const c=MS[i][2];if(c.includes('n'))S.t=22;if(c.includes('r')){wx=2;wt=120}toast(MS[i][0].toUpperCase()+'\n'+MS[i][1],5000);sbegin()}
function sbegin(){const c=code()[M.s],p=GP[M.i][M.s];M.t=0;M.sp=0;if(c=='d'){M.lim=H(P.x-p.x,P.z-p.z)/17+30;if(!P.veh){mkV('sports',P.x+6,P.z+3,1,'park')}}
if(c=='e')wanted=Math.max(wanted,Math.min(5,1+Math.floor(M.i/8)+1));if(c=='s'){M.dur=25+M.i}
if(c=='c'){const v=spawnTraffic('sports',nearestNode(p.x,p.z,n=>n.c<=5&&n.o.length),'traffic');if(v){v.tgt=1;v.hp=110+M.i*2;M.tv=v}}
if(c=='h'){panel('choice')}}
function mfail(r){toast('MISSION FAILED — '+r,4000);A.forEach(a=>{if(a.m)a.dead=Math.max(a.dead,11)});if(M&&M.tv)M.tv.gone=1;M=null}
function mdone(){const i=M.i,r=400+i*200;S.money+=r;S.mi=i+1;M=null;A.forEach(a=>{if(a.m)a.m=0});toast('MISSION PASSED  +$'+r,4500);save();if(i==29)panel('end')}
function mupdate(dt){if(!M){if(S.mi<30){const s=ST[S.mi];if(H(P.x-s.x,P.z-s.z)<5&&!P.veh||H(P.x-s.x,P.z-s.z)<5&&P.veh)mbegin(S.mi)}return}
const c=code()[M.s],p=GP[M.i][M.s];M.t+=dt;let ok=0;
if(c=='g'&&H(P.x-p.x,P.z-p.z)<7)ok=1;
if(c=='d'){if(M.t>M.lim)return mfail('out of time');if(P.veh&&H(P.x-p.x,P.z-p.z)<8)ok=1}
if(c=='k'){if(!M.sp&&H(P.x-p.x,P.z-p.z)<100){M.sp=1;const n=2+Math.floor(M.i/4)+M.s;for(let k=0;k<n;k++){const a=spawnA('enemy',p.x+(R()-.5)*30,p.z+(R()-.5)*30);a.m=1;if(inB(a.x,1,a.z)){a.x=p.x;a.z=p.z}}toast('Hostiles ahead!')}if(M.sp&&!A.some(a=>a.m&&!a.dead))ok=1}
if(c=='e'&&M.t>3&&wanted==0)ok=1;
if(c=='s'){M.w=(M.w||0)-dt;if(M.w<=0){M.w=7;for(let k=0;k<2+Math.floor(M.i/8);k++){const a=spawnA('enemy',P.x+(R()<.5?-1:1)*(30+R()*15),P.z+(R()<.5?-1:1)*(30+R()*15));a.m=1;push(a,1)}}if(M.t>M.dur)ok=1}
if(c=='c'){if(M.tv.dead||M.tv.gone)ok=1}
if(ok){M.s++;if(M.s>=code().length)mdone();else{toast('Checkpoint',2000);sbegin()}}}
function objText(){if(!M)return S.mi<30?'Next: '+MS[S.mi][0]+' — go to the yellow marker':'Campaign complete. Free roam.';const c=code()[M.s];let t=MS[M.i][0]+': '+OT[c];if(c=='d')t+=' ('+Math.max(0,M.lim-M.t|0)+'s)'+(P.veh?'':' — get in a car');if(c=='k'&&M.sp)t+=' ('+A.filter(a=>a.m&&!a.dead).length+' left)';if(c=='s')t+=' ('+Math.max(0,M.dur-M.t|0)+'s)';return t}
