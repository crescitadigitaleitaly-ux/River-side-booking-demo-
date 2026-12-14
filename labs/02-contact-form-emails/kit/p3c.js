const L=require('./lib');(async()=>{const b=await L.browser();const c=await b.newContext({ignoreHTTPSErrors:true,viewport:{width:1440,height:900},reducedMotion:'reduce',storageState:'/home/user/lab02/kit/admin-state.json'});const p=await c.newPage();
const T=L.BASE+'/wp-admin/admin.php?page=wp-mail-smtp-tools&tab=test';
await p.goto(T,{waitUntil:'networkidle'});
// hide marketing boxes (they are upsells, not part of the fix)
await p.addStyleTag({content:'#wp-mail-smtp-notice-bar,.wp-mail-smtp-mailer-setup-notice,.wp-mail-smtp-pro-banner,.wp-mail-smtp-sidebar, [class*="product-education"], #wp-mail-smtp-flyout{display:none!important}'});
await p.click('button[type=submit]:has-text("Send Email")');await p.waitForLoadState('networkidle');
await p.addStyleTag({content:'#wp-mail-smtp-notice-bar,.wp-mail-smtp-mailer-setup-notice,#wp-mail-smtp-flyout{display:none!important}'});
const v=p.getByText('View Error Log');if(await v.count()){await v.first().click();await p.waitForTimeout(500);}
const dbg=p.locator('#wp-mail-smtp-debug, .wp-mail-smtp-debug, pre').first();
console.log(await p.locator('body').innerText().then(t=>t.split('\n').filter(l=>/instantiate|mail\(\)|Mailer|PHP|error/i.test(l)).slice(0,25).join('\n')));
await p.screenshot({path:L.S+'03-step4_email-test-error_full.png',fullPage:true});
if(await dbg.count()){await dbg.scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-200));}
await L.shot(p,'03-step4_email-test-error-log');
await b.close();})();
