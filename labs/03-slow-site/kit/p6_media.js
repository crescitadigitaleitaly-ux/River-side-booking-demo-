const L=require('./kit-lib');(async()=>{const b=await L.browser();const c=await L.ctx(b,false);const p=await c.newPage();await L.login(p);
await p.goto(L.BASE+'/wp-admin/upload.php?mode=grid');await p.waitForTimeout(2500);await L.shot(p,'08-step8-media-originals');
await p.goto(L.BASE+'/wp-admin/upload.php?item=14');await p.waitForTimeout(2500);await L.shot(p,'08-step8-media-detail');await b.close();})();
