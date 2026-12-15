const L=require('./lib');(async()=>{const b=await L.browser();const c=await L.ctx(b,'mobile');const p=await c.newPage();
await p.goto('https://offerte-premio.example/?ref=rf',{waitUntil:'networkidle'});await L.shot(p,'hacked_google_mobile');await b.close();})();
