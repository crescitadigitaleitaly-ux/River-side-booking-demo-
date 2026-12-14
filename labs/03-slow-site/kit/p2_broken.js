const L=require('./kit-lib');(async()=>{const b=await L.browser();
for(const m of [false,true]){const c=await L.ctx(b,m);const p=await c.newPage();await p.goto(L.BASE+'/',{waitUntil:'networkidle',timeout:120000});await L.shot(p,'02-broken_home_'+(m?'mobile':'desktop'));await c.close();}
const t=await L.filmstrip(b,'broken');L.log(`Slow: home page on the same throttled phone connection finishes loading in ${t.toFixed(1)} s (filmstrip recorded).`);
await b.close();})();
