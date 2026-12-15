// node phase.js <before|hacked|after>: same checks in every phase
const L=require('./lib');const ph=process.argv[2];
(async()=>{const b=await L.browser();
 // 1 owner types the address directly (desktop)
 let c=await L.ctx(b,'desktop');let p=await c.newPage();await p.goto(L.BASE+'/',{waitUntil:'networkidle'});
 await L.shot(p,ph+'_home_desktop');await c.close();
 // 2 patient on a phone clicks the site in Google results
 c=await L.ctx(b,'mobile');p=await c.newPage();
 await p.goto(L.BASE+'/',{referer:'https://www.google.com/',waitUntil:'networkidle'});await p.waitForTimeout(800);
 L.log(`${ph}: phone visitor arriving from a Google result ends up on ${p.url()} (title: "${await p.title()}")`);
 await L.shot(p,ph+'_google_mobile');await c.close();
 // 3 what Google's crawler is served (Googlebot user agent)
 c=await L.ctx(b,'gbot');p=await c.newPage();await p.goto(L.BASE+'/',{waitUntil:'networkidle'});
 const spam=await p.$$eval('a[href*="offerte-premio"]',a=>a.map(x=>x.textContent.trim()));
 L.log(`${ph}: page served to Googlebot contains ${spam.length} spam link(s)${spam.length?': '+spam.join(' | '):''}`);
 await L.shot(p,ph+'_googlebot_full',{fullPage:true});
 await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await L.shot(p,ph+'_googlebot_footer');await c.close();
 // 4 admin: users list + must-use plugins
 c=await L.ctx(b,'desktop');p=await c.newPage();await L.login(p);
 await p.goto(L.BASE+'/wp-admin/users.php');await L.clean(p);
 const counts=await p.$eval('.subsubsub',e=>e.innerText.replace(/\s+/g,' ').trim());
 const rows=await p.$$eval('#the-list tr .column-username strong',a=>a.map(x=>x.innerText.trim()));
 L.log(`${ph}: Users screen says "${counts}" and lists: ${rows.join(', ')}`);
 await L.shot(p,ph+'_users');
 await p.goto(L.BASE+'/wp-admin/plugins.php?plugin_status=mustuse');await L.clean(p);
 const mu=await p.$$eval('#the-list tr .plugin-title strong',a=>a.map(x=>x.innerText.trim())).catch(()=>[]);
 L.log(`${ph}: Must-Use plugins: ${mu.length?mu.join(', '):'none'}`);
 await L.shot(p,ph+'_mustuse');await c.close();await b.close();})().catch(e=>{console.error(e);process.exit(1)});
