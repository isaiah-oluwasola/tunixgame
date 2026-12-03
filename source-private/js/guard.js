/* TTA guard: domain lock, no framing, no copy/save/view-source shortcuts. Friction, not magic. */
(function(){
'use strict';
var ALLOWED=['localhost','127.0.0.1','isaiah-oluwasola.github.io','.vercel.app']; /* EDIT: add your own domain; a leading dot means "any subdomain" */
var h=location.hostname;
var ok=location.protocol==='file:'||ALLOWED.some(function(a){return a.charAt(0)==='.'?(h===a.slice(1)||h.slice(-a.length)===a):h===a});
if(!ok||window.top!==window.self){
  try{window.stop()}catch(e){}
  document.open();document.write('<body style="margin:0;background:#05070b;color:#ffb020;font:20px Impact,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center">TUNIX THEFT AUTO<br>Play at the official site.</body>');document.close();
  throw new Error('x');
}
function stop(e){e.preventDefault();e.stopPropagation();return false}
['copy','cut','paste','dragstart'].forEach(function(t){document.addEventListener(t,stop,true)});
document.addEventListener('keydown',function(e){
  var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
  if(e.keyCode===123||(c&&['u','s','p','a','c','x'].indexOf(k)>-1)||(c&&e.shiftKey&&['i','j','c','k'].indexOf(k)>-1))return stop(e);
},true);
})();
