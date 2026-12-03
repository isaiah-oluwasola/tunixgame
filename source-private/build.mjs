// Rebuilds ../game/js/*.js (minified + obfuscated) from the readable sources in this folder.
// Usage: npm install && npm run build
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
import JavaScriptObfuscator from 'javascript-obfuscator'; import {minify} from 'terser';
const here=path.dirname(fileURLToPath(import.meta.url)), out=path.join(here,'../game/js');
const read=p=>fs.readFileSync(path.join(here,p),'utf8');
const obf=code=>JavaScriptObfuscator.obfuscate(code,{
  compact:true,simplify:true,target:'browser',
  identifierNamesGenerator:'hexadecimal',renameGlobals:false,renameProperties:false,
  stringArray:true,stringArrayThreshold:.6,stringArrayEncoding:[],stringArrayRotate:true,stringArrayShuffle:true,stringArrayWrappersCount:1,
  // kept OFF on purpose: they slow the game down on phones
  controlFlowFlattening:false,deadCodeInjection:false,numbersToExpressions:false,splitStrings:false,transformObjectKeys:false,selfDefending:false,debugProtection:false
}).getObfuscatedCode();
const game=fs.readdirSync(path.join(here,'game')).filter(f=>f.endsWith('.js')).sort().map(f=>read('game/'+f)).join('\n');
fs.writeFileSync(path.join(out,'game.js'),obf(game));
fs.writeFileSync(path.join(out,'model-layer.js'),obf(read('js/model-layer.js')));
fs.writeFileSync(path.join(out,'mobile.js'),obf(read('js/mobile.js')));
fs.writeFileSync(path.join(out,'guard.js'),obf(read('js/guard.js')));
fs.writeFileSync(path.join(out,'vendor/addons.min.js'),(await minify(read('js/addons.js'),{compress:true,mangle:true})).code);
console.log('built');
