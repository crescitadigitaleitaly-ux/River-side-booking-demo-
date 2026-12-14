const L=require('./lib');(async()=>{const b=await L.browser();const c=await b.newContext({ignoreHTTPSErrors:true,viewport:{width:1440,height:900},reducedMotion:'reduce',storageState:'/home/user/lab02/kit/admin-state.json'});const p=await c.newPage();
const T=L.BASE+'/wp-admin/admin.php?page=wp-mail-smtp-tools&tab=test';
await p.goto(T,{waitUntil:'networkidle'});await L.shot(p,'03-step4_email-test-form');
await p.click('button[type=submit]:has-text("Send Email"), input[type=submit]');await p.waitForLoadState('networkidle');
await L.shot(p,'03-step4_email-test-error');
const txt=await p.locator('.notice, .wp-mail-smtp-notice, #wp-mail-smtp-tools-test-email-debug, .wp-mail-smtp-test-email-debug').allInnerTexts();console.log(txt.join('\n---\n').slice(0,1500));
L.log('Step 4: WP Mail SMTP > Tools > Email Test sends a test email and fails.');
await p.screenshot({path:L.S+'03-step4_email-test-error_full.png',fullPage:true});
await b.close();})();
