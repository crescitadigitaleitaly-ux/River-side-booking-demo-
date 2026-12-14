const {chromium}=require('playwright');
const S='/home/user/lab02/shots/';
const BASE='https://riverside.example';
const MP='http://127.0.0.1:8025';
async function browser(){return chromium.launch({args:['--no-proxy-server','--host-resolver-rules=MAP riverside.example 127.0.0.1']});}
async function ctx(b,mobile){return b.newContext(Object.assign({ignoreHTTPSErrors:true},mobile?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'}:{viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'reduce'}));}
async function shot(p,name){await p.waitForTimeout(250);await p.screenshot({path:S+name+'.png'});console.log('shot',name,new Date().toISOString());}
async function fillContact(p,who){
  await p.goto(BASE+'/contact/',{waitUntil:'networkidle'});
  const f=p.locator('#contact-form');await f.scrollIntoViewIfNeeded();
  await p.fill('#contact-form [name=name]',who.name);
  await p.fill('#contact-form [name=email]',who.email);
  await p.selectOption('#contact-form [name=topic]','appointments');
  await p.fill('#contact-form [name=message]',who.msg);
  await p.check('#contact-form [name=consent]');
}
async function login(p){await p.goto(BASE+'/wp-login.php');await p.fill('#user_login','labadmin');await p.fill('#user_pass',process.env.LAB_ADMIN_PASS);await p.click('#wp-submit');await p.waitForLoadState('networkidle');}
module.exports={browser,ctx,shot,fillContact,login,BASE,MP,S};
const fs=require('fs');
function log(s){const t=new Date().toISOString().slice(11,19);fs.appendFileSync('/home/user/lab02/lab-log.md',`- ${t} ${s}\n`);console.log(t,s);}
module.exports.log=log;
async function inbox(p,name,mobile){await p.goto(module.exports.MP,{waitUntil:'networkidle'});if(!mobile){await p.evaluate(()=>{document.body.style.zoom='1.45'});}await module.exports.shot(p,name);}
module.exports.inbox=inbox;
