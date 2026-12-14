// node stills.js 16|9 t1 t2 ...  -> stills/f<fmt>_<t>.png
const {chromium}=require('playwright');(async()=>{const [f,...ts]=process.argv.slice(2);const V=f==='9';const b=await chromium.launch();
const p=await b.newPage({viewport:V?{width:1080,height:1920}:{width:1920,height:1080}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/motion.html?f='+f);await p.waitForFunction(()=>window.DURATION>0);require('fs').mkdirSync('stills',{recursive:true});
for(const t of ts){await p.evaluate(t=>window.seek(t),+t);await p.screenshot({path:`stills/f${f}_${t}.png`});}
console.log('dur',await p.evaluate(()=>DURATION),errs.slice(0,5));await b.close();})();
