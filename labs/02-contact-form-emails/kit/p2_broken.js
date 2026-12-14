const L=require('./lib');
const who={name:'Luca Bianchi',email:'luca.bianchi@example.com',msg:'Hi, I need to move my appointment on Thursday to next week. Please call me back. Thanks.'};
(async()=>{const b=await L.browser();
for(const m of [false,true]){const tag=m?'mobile':'desktop';const c=await L.ctx(b,m);const p=await c.newPage();
 await p.goto(L.BASE+'/',{waitUntil:'networkidle'});await L.shot(p,`02-broken_home_${tag}`);
 await L.fillContact(p,who);await L.shot(p,`02-broken_contact-filled_${tag}`);
 await p.click('#contact-form button[type=submit]');await p.waitForLoadState('networkidle');
 await p.locator('.rh-notice').scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-120));await L.shot(p,`02-broken_contact-sent_${tag}`);
 L.log(`Broken (${tag}): contact form submitted, page still says "Thank you, your request has been sent."`);
 await p.waitForTimeout(3000);await L.inbox(p,`02-broken_inbox_${tag}`,m);
 const n=await (await p.request.get(L.MP+'/api/v1/messages')).json();L.log(`Broken (${tag}): test inbox holds ${n.total} message(s) after 3 s.`);
 await c.close();}
await b.close();})();
