const {chromium}=require('playwright');const fs=require('fs');
const BASE='https://riverside.example', S='/home/user/lab03/shots/';
const ARGS=['--no-proxy-server','--ignore-certificate-errors','--host-resolver-rules=MAP riverside.example 127.0.0.1, MAP api.socialfeed.example 127.0.0.1'];
async function browser(){return chromium.launch({args:ARGS});}
async function ctx(b,mobile){return b.newContext(Object.assign({ignoreHTTPSErrors:true},mobile?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:{width:1440,height:900},deviceScaleFactor:1}));}
async function shot(p,name,full){await p.waitForTimeout(300);await p.screenshot({path:S+name+'.png',fullPage:!!full});console.log('shot',name);}
function log(s){fs.appendFileSync('/home/user/lab03/lab-log.md',`- ${new Date().toISOString().slice(11,19)} ${s}\n`);console.log(s);}
async function login(p){await p.goto(BASE+'/wp-login.php');await p.fill('#user_login','labadmin');await p.fill('#user_pass',process.env.LAB_ADMIN_PASS);await p.click('#wp-submit');await p.waitForLoadState('networkidle');}
// record a throttled mobile page load as a filmstrip (real frames + timestamps)
async function filmstrip(b,label){
  const c=await ctx(b,true);const p=await c.newPage();const cdp=await c.newCDPSession(p);
  await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  const dir=S+'film-'+label+'/';fs.mkdirSync(dir,{recursive:true});
  await p.goto('about:blank');
  const frames=[];let t0=0;
  cdp.on('Page.screencastFrame',async f=>{frames.push({ts:f.metadata.timestamp,data:f.data});try{await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId});}catch(e){}});
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:80,maxWidth:780,maxHeight:1688,everyNthFrame:1});
  await p.waitForTimeout(400);
  t0=Date.now()/1000;
  const nav=p.goto(BASE+'/',{waitUntil:'load',timeout:120000});
  let loadAt=null;await nav;loadAt=Date.now()/1000-t0;
  await p.waitForTimeout(1500);
  await cdp.send('Page.stopScreencast');
  const out=frames.filter(f=>f.ts>=t0-0.05).map((f,i)=>{const n=dir+String(i).padStart(4,'0')+'.jpg';fs.writeFileSync(n,Buffer.from(f.data,'base64'));return {file:n,t:+(f.ts-t0).toFixed(3)};});
  fs.writeFileSync(dir+'index.json',JSON.stringify({label,loadAt,frames:out},null,1));
  console.log('filmstrip',label,'frames',out.length,'load event',loadAt.toFixed(2),'s');
  await c.close();return loadAt;
}
module.exports={browser,ctx,shot,log,login,filmstrip,BASE,S};
