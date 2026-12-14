const L=require('./lib');
const who={name:'Sofia Martin',email:'sofia.martin@example.com',msg:'Hello, can I bring my vaccination records to the appointment, or should I email them first?'};
(async()=>{const b=await L.browser();const c=await b.newContext({ignoreHTTPSErrors:true,viewport:{width:1440,height:900},reducedMotion:'reduce',storageState:'/home/user/lab02/kit/admin-state.json'});const p=await c.newPage();
const hide=async()=>p.addStyleTag({content:'.wp-mail-smtp-sendlayer-education,#wp-mail-smtp-flyout{display:none!important}'});
await p.goto(L.BASE+'/wp-admin/admin.php?page=wp-mail-smtp',{waitUntil:'networkidle'});await hide();
await p.locator('#wp-mail-smtp-setting-row-smtp-host, #wp-mail-smtp-setting-smtp-host').first().scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-60));
await L.shot(p,'03-step5_smtp-settings');
// step 7: the real test, as a visitor
const v=await L.ctx(b,false);const q=await v.newPage();
L.log('Step 7: Real test: I send a message from the contact form again.');
await L.fillContact(q,who);await q.click('#contact-form button[type=submit]');await q.waitForLoadState('networkidle');
await q.locator('.rh-notice').scrollIntoViewIfNeeded();await q.evaluate(()=>window.scrollBy(0,-120));await L.shot(q,'03-step7_form-sent');
await q.waitForTimeout(1500);await L.inbox(q,'03-step7_inbox-arrived',false);
const n=await (await q.request.get(L.MP+'/api/v1/messages')).json();L.log(`Step 7: The email arrives in the clinic inbox (${n.total} message(s): "${n.messages.map(m=>m.Subject).join('", "')}").`);
// open the message
const id=n.messages[0].ID;await q.goto(L.MP+'/view/'+id,{waitUntil:'networkidle'});await q.evaluate(()=>{document.body.style.zoom='1.3'});await L.shot(q,'03-step7_email-open');
const raw=await (await q.request.get(L.MP+'/api/v1/message/'+id+'/raw')).text();require('fs').writeFileSync('/home/user/lab02/after-email-headers.txt',raw.split(/\r?\n\r?\n/)[0]);
// step 8: missed messages
await p.goto(L.BASE+'/wp-admin/edit.php?post_type=rh_request',{waitUntil:'networkidle'});await L.shot(p,'03-step8_requests-list');
await p.getByRole('link',{name:'Message – Luca Bianchi'}).first().click();await p.waitForLoadState('networkidle');await L.shot(p,'03-step8_missed-message');
L.log('Step 8: The 3 messages sent during the fault are still in WordPress > Requests (2 from Luca Bianchi, 1 from Sofia Martin). On a real site I forward them to the clinic so nobody is left without an answer.');
await b.close();})();
