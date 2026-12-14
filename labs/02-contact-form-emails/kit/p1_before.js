const L=require('./lib');
const who={name:'Emma Carter',email:'emma.carter@example.com',msg:'Hello, do you accept new patients for pediatrics? I would like an appointment for my son next week. Thank you.'};
(async()=>{const b=await L.browser();
for(const m of [false,true]){const tag=m?'mobile':'desktop';const c=await L.ctx(b,m);const p=await c.newPage();
 await p.goto(L.BASE+'/',{waitUntil:'networkidle'});await L.shot(p,`01-before_home_${tag}`);
 await L.fillContact(p,who);await L.shot(p,`01-before_contact-filled_${tag}`);
 await p.click('#contact-form button[type=submit]');await p.waitForLoadState('networkidle');
 await p.locator('.rh-notice').scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-120));await L.shot(p,`01-before_contact-sent_${tag}`);
 L.log(`Before (${tag}): contact form submitted, page says "Thank you, your request has been sent."`);
 await p.waitForTimeout(1500);await p.goto(L.MP,{waitUntil:'networkidle'});await L.shot(p,`01-before_inbox_${tag}`);
 const n=await (await p.request.get(L.MP+'/api/v1/messages')).json();L.log(`Before (${tag}): test inbox holds ${n.total} message(s); newest: "${n.messages[0]&&n.messages[0].Subject}"`);
 await c.close();}
await b.close();})();
