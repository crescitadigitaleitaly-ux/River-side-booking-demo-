// usage: node p4_fix.js feed|slider|cache
const L=require('./kit-lib');const step=process.argv[2];(async()=>{const b=await L.browser();const c=await L.ctx(b,false);const p=await c.newPage();await L.login(p);
if(step==='feed'){await p.goto(L.BASE+'/wp-admin/options-general.php?page=rsf');await L.shot(p,'04-step4-feed-before');
 await p.selectOption('#rsf-cache','60');await p.click('#submit');await p.waitForLoadState('networkidle');await L.shot(p,'04-step4-feed-cache-on');}
if(step==='slider'){await p.goto(L.BASE+'/wp-admin/options-general.php?page=rhs');await L.shot(p,'05-step5-slider-before');
 await p.selectOption('#rhs-size','large');await p.check('#rhs-lazy');await p.selectOption('#rhs-scripts','footer');await L.shot(p,'05-step5-slider-chosen');
 await p.click('#submit');await p.waitForLoadState('networkidle');await L.shot(p,'05-step5-slider-saved');}
if(step==='cache'){await p.goto(L.BASE+'/wp-admin/options-general.php?page=wpsupercache&tab=easy');await p.waitForLoadState('networkidle');await L.shot(p,'06-step6-cache-before');
 await p.check('input[name="wp_cache_easy_on"][value="1"]').catch(async()=>{await p.check('#wp_cache_easy_on')});
 const btn=p.locator('#wpsc-easy-update, input[name=action][value="easysetup"] ~ input[type=submit], form:has(input[name=wp_cache_easy_on]) [type=submit]').first();await btn.click();await p.waitForLoadState('networkidle');await L.shot(p,'06-step6-cache-on');
 const t=p.locator('text=Test Cache').first(); if(await t.count()){await t.scrollIntoViewIfNeeded();await t.click();await p.waitForLoadState('networkidle');await L.shot(p,'06-step6-cache-test');}}
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
