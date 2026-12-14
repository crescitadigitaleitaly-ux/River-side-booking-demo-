const L=require('./kit-lib');(async()=>{const b=await L.browser();
for(const m of [false,true]){const c=await L.ctx(b,m);const p=await c.newPage();await p.goto(L.BASE+'/',{waitUntil:'networkidle'});await L.shot(p,'07-after_home_'+(m?'mobile':'desktop'));await c.close();}
const t=await L.filmstrip(b,'after');L.log(`After: home page on the same throttled phone connection (slow 4G, 4x slower CPU) finishes loading in ${t.toFixed(1)} s (filmstrip recorded).`);
await b.close();})();
