// ---------- INPUT ----------
addEventListener('keydown',e=>{K[e.code]=1;if(e.code=='KeyE')useKey();if(e.code=='KeyM'&&playing)toggleMap();if(e.code=='Escape')paused?0:pause();if(e.code=='KeyR')reload();if(e.code=='KeyQ'&&playing)swap();if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()});
addEventListener('keyup',e=>K[e.code]=0);
addEventListener('mousedown',e=>{if(!playing)return;if(e.target.id=='c'||document.pointerLockElement){if(!document.pointerLockElement&&!('ontouchstart' in window))try{$('c').requestPointerLock()}catch(x){}MB[e.button]=1}});
addEventListener('mouseup',e=>MB[e.button]=0);
addEventListener('mousemove',e=>{if(playing&&document.pointerLockElement){yaw-=e.movementX*.0025*S.sens;pitch=Math.max(-.2,Math.min(1.2,pitch+e.movementY*.0025*S.sens));lastLook=0}});
function ju(dx,dy){$('joy').firstElementChild.style.transform='translate('+dx+'px,'+dy+'px)'}
addEventListener('pointerdown',e=>{if(e.pointerType!='touch'||!playing||e.target.tagName=='BUTTON')return;if(e.clientX<innerWidth*.45&&J.id<0){J.id=e.pointerId;J.ox=e.clientX;J.oy=e.clientY;J.x=J.y=0;const j=$('joy');j.style.left=J.ox+'px';j.style.top=J.oy+'px';j.classList.remove('hide');ju(0,0)}else if(Lk.id<0){Lk.id=e.pointerId;Lk.x=e.clientX;Lk.y=e.clientY}});
addEventListener('pointermove',e=>{if(e.pointerId==J.id){let dx=e.clientX-J.ox,dy=e.clientY-J.oy,d=H(dx,dy);if(d>50){dx*=50/d;dy*=50/d}J.x=dx/50;J.y=dy/50;ju(dx,dy)}else if(e.pointerId==Lk.id){yaw-=(e.clientX-Lk.x)*.006*S.sens;pitch=Math.max(-.2,Math.min(1.2,pitch+(e.clientY-Lk.y)*.005*S.sens));Lk.x=e.clientX;Lk.y=e.clientY;lastLook=0}});
const pu=e=>{if(e.pointerId==J.id){J.id=-1;J.x=J.y=0;$('joy').classList.add('hide')}if(e.pointerId==Lk.id)Lk.id=-1};addEventListener('pointerup',pu);addEventListener('pointercancel',pu);
[['bF','f'],['bJ','j'],['bS','s']].forEach(([id,k])=>{const e=$(id);e.onpointerdown=ev=>{ev.stopPropagation();B[k]=k=='s'?!B[k]:1;if(k=='s')e.classList.toggle('on',!!B[k])};if(k!='s')e.onpointerup=e.onpointerleave=e.onpointercancel=()=>B[k]=0});
$('bC').onpointerdown=ev=>{ev.stopPropagation();B.c=1};$('bC').onpointerup=$('bC').onpointerleave=$('bC').onpointercancel=()=>B.c=0;try{screen.orientation.lock('landscape').catch(()=>0)}catch(e){}
$('bE').onpointerdown=useKey;$('bG').onpointerdown=swap;$('bR').onpointerdown=reload;$('bM').onpointerdown=toggleMap;$('bP').onpointerdown=pause;
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing&&!('ontouchstart' in window)&&0)pause()});
