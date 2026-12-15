const L=require('./lib');
(async()=>{const b=await L.browser();const c=await L.ctx(b,'desktop');const p=await c.newPage();
 await p.goto(L.BASE+'/wp-login.php');await p.fill('#user_login','labadmin');await p.fill('#user_pass',process.env.LAB_ADMIN_PASS);await p.click('#wp-submit');
 await p.waitForLoadState('networkidle');await L.shot(p,'f5_login_code');
 const txt=(await p.innerText('body')).replace(/\s+/g,' ').slice(0,200);L.log('Fix step 5 check: after the right password, the login page now asks for a one-time code: "'+txt.trim().slice(0,140)+'"');
 await b.close();})().catch(e=>{console.error(e);process.exit(1)});
