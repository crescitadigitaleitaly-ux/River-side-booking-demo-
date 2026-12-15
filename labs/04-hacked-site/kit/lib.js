// Lab 04 kit: shared helpers. Admin password from env LAB_ADMIN_PASS (never committed).
const {chromium}=require('playwright');const fs=require('fs');
const BASE='https://riverside.example', S='/home/user/lab04/shots/';
const ARGS=['--no-proxy-server','--ignore-certificate-errors','--host-resolver-rules=MAP riverside.example 127.0.0.1, MAP offerte-premio.example 127.0.0.1'];
const GBOT='Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
const IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
async function browser(){return chromium.launch({args:ARGS});}
async function ctx(b,kind){const o={ignoreHTTPSErrors:true,locale:'en-US'};
 if(kind==='mobile')Object.assign(o,{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,userAgent:IPHONE});
 else Object.assign(o,{viewport:{width:1440,height:900},deviceScaleFactor:1});
 if(kind==='gbot')o.userAgent=GBOT;return b.newContext(o);}
async function shot(p,name,opt={}){await p.waitForTimeout(400);await p.screenshot(Object.assign({path:S+name+'.png'},opt));console.log('shot',name);}
function log(s){fs.appendFileSync('/home/user/lab04/lab-log.md',`- ${new Date().toISOString().slice(11,19)} ${s}\n`);console.log(s);}
async function login(p){await p.goto(BASE+'/wp-login.php');await p.fill('#user_login','labadmin');await p.fill('#user_pass',process.env.LAB_ADMIN_PASS);await p.click('#wp-submit');await p.waitForLoadState('networkidle');}
async function clean(p){await p.addStyleTag({content:'.notice,.update-nag,#wp-admin-bar-updates,.wrap .notice{display:none!important}'}).catch(()=>{});}
module.exports={browser,ctx,shot,log,login,clean,BASE,S,GBOT};
