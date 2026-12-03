/* TTA mobile layer: fullscreen, orientation, wake lock, no selection/zoom/context menu */
(function(){
'use strict';
var coarse=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var standalone=matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
var de=document.documentElement;
function inFS(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function lockLandscape(){try{screen.orientation.lock('landscape').catch(function(){})}catch(e){}}
function goFS(){
  if(!coarse||standalone||inFS())return;
  var r=de.requestFullscreen||de.webkitRequestFullscreen;if(!r)return;
  try{var p=r.call(de,{navigationUI:'hide'});if(p&&p.then)p.then(lockLandscape,function(){});else lockLandscape()}catch(e){}
}
var wl=null;
function keepAwake(){try{if(navigator.wakeLock&&!wl)navigator.wakeLock.request('screen').then(function(s){wl=s;s.addEventListener('release',function(){wl=null})},function(){})}catch(e){}}
function firstGesture(){goFS();keepAwake()}
['touchend','pointerup','click'].forEach(function(t){addEventListener(t,firstGesture,{capture:true,passive:true})});
document.addEventListener('visibilitychange',function(){if(!document.hidden)keepAwake()});
if(standalone)lockLandscape();

/* kill selection, callout menu, drag, pinch/double-tap zoom */
function stop(e){e.preventDefault()}
['contextmenu','selectstart','dragstart','gesturestart','gesturechange','gestureend'].forEach(function(t){document.addEventListener(t,stop,{passive:false})});
document.addEventListener('touchmove',function(e){if(e.target&&e.target.closest&&e.target.closest('#cred'))return;e.preventDefault()},{passive:false});
document.addEventListener('touchstart',function(e){if(e.touches.length>1&&!(e.target.closest&&e.target.closest('button')))e.preventDefault()},{passive:false});
var lastEnd=0;
document.addEventListener('touchend',function(e){var n=Date.now();if(n-lastEnd<300&&e.target&&e.target.tagName!=='BUTTON')e.preventDefault();lastEnd=n},{passive:false});
document.addEventListener('mousedown',function(e){if(e.detail>1)e.preventDefault()});
addEventListener('load',function(){try{getSelection().removeAllRanges()}catch(e){}});

/* iPhone Safari has no fullscreen API: one-time hint to install as an app */
if(ios&&coarse&&!standalone){try{
  if(!localStorage.getItem('tta_a2hs')){
    localStorage.setItem('tta_a2hs','1');
    var h=document.createElement('div');h.id='a2hs';
    h.textContent='For true full screen: tap Share, then Add to Home Screen, and open TTA from there.';
    document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(h);setTimeout(function(){h.style.opacity=0},7000);setTimeout(function(){h.remove()},7800)});
  }}catch(e){}}
})();
