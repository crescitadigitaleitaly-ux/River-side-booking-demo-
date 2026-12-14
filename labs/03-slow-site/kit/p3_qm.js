const L=require('./kit-lib');(async()=>{const b=await L.browser();const c=await L.ctx(b,false);const p=await c.newPage();
await L.login(p);await p.goto(L.BASE+'/plugins.php');await L.shot(p,'03-step2-plugins-list');
const t0=Date.now();await p.goto(L.BASE+'/',{waitUntil:'domcontentloaded',timeout:120000});
await p.click('#wp-admin-bar-query-monitor > a');await p.waitForTimeout(800);
const tab=p.locator('#qm-panel-menu button, #qm-panel-menu a',{hasText:'HTTP API Calls'}).first();await tab.click();await p.waitForTimeout(800);
await L.shot(p,'03-step3-query-monitor-http');
const txt=await p.locator('#qm-http').innerText().catch(()=>'');console.log(txt.slice(0,600));
await b.close();})();
