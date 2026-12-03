// ---------- AUDIO ----------
let AC,master,eng,engG,sir,sirG,nb,rainG;
function audio(){if(AC)return AC.resume();try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=S.vol;master.connect(AC.destination);
eng=AC.createOscillator();eng.type='sawtooth';engG=AC.createGain();engG.gain.value=0;eng.connect(engG).connect(master);eng.start();
sir=AC.createOscillator();sir.type='square';sirG=AC.createGain();sirG.gain.value=0;sir.connect(sirG).connect(master);sir.start();
nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
const rs=AC.createBufferSource();rs.buffer=nb;rs.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=1800;rainG=AC.createGain();rainG.gain.value=0;rs.connect(f).connect(rainG).connect(master);rs.start()}catch(e){AC=null}}
function sfx(k){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter(),sh=k=='shot';s.buffer=nb;f.type='lowpass';f.frequency.value=sh?3000:400;g.gain.setValueAtTime(sh?.5:1,t);g.gain.exponentialRampToValueAtTime(.001,t+(sh?.14:.9));s.connect(f).connect(g).connect(master);s.start(t,R(),1)}
