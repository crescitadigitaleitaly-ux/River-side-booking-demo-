const L=require('./kit-lib');(async()=>{const b=await L.browser();const c=await L.ctx(b,false);const p=await c.newPage();await L.login(p);
await p.goto(L.BASE+'/wp-admin/options-general.php?page=wpsupercache&tab=easy');await p.waitForLoadState('networkidle');
await p.addStyleTag({content:'.notice,.wpsc-boost-banner,#wpsc-dashboard-boost,.wpsc-card:has(.jetpack-boost),[class*=boost]{display:none!important}'});
const r=p.locator('input[name="wp_cache_easy_on"]').first();await r.scrollIntoViewIfNeeded();const bx=await r.boundingBox();await p.evaluate(y=>window.scrollBy(0,y-260),bx.y);
await L.shot(p,'06-step6-cache-on');
const hc=p.locator('input[name=httponly]');if(await hc.isChecked())await hc.uncheck();
const t=p.locator('input[value="Test Cache"]').first();await t.click();await p.waitForLoadState('networkidle');
await p.addStyleTag({content:'.notice,[class*=boost]{display:none!important}'});
const res=p.locator('text=/timestamps match|Page 1/').first();if(await res.count()){await res.scrollIntoViewIfNeeded();const b2=await res.boundingBox();await p.evaluate(y=>window.scrollBy(0,y-200),b2.y);}
await L.shot(p,'06-step6-cache-test');console.log((await p.locator('body').innerText()).match(/Fetching[\s\S]{0,400}/)?.[0]);
await b.close();})();
