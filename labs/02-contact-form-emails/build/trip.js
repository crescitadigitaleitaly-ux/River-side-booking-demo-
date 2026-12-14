// Before / fault / after triptychs (desktop + mobile, IT + EN) for Lab 02
const {chromium}=require('playwright');const fs=require('fs');
const SH='file:///home/user/lab02/shots/';const OUT='/home/user/lab02/images/';
const T={it:{title:'Modulo contatti senza email: prima, guasto, dopo',sub:'Riverside Family Health · sito dimostrativo · laboratorio 14/12/2026',
 tags:['PRIMA','IL GUASTO','DOPO'],st:[['Il modulo dice «inviato»','L\'email arriva alla clinica',true],['Il modulo dice ancora «inviato»','Nessuna email: casella vuota',false],['Il modulo dice «inviato»','L\'email arriva di nuovo (SMTP)',true]],
 a:'Sito', b:'Casella email della clinica',label:'Errore riprodotto in laboratorio su un sito dimostrativo. È lo stesso problema che capita sui siti reali dopo un cambio di server.'},
 en:{title:'Contact form emails not arriving: before, fault, after',sub:'Riverside Family Health · demo website · lab run 14 Dec 2026',
 tags:['BEFORE','FAULT','AFTER'],st:[['The form says "sent"','The email reaches the clinic',true],['The form still says "sent"','No email: inbox empty',false],['The form says "sent"','The email arrives again (SMTP)',true]],
 a:'Website', b:'Clinic inbox',label:'Error reproduced in a lab on a demo site. It\'s the same problem real sites have after a server move.'}};
const css=`@font-face{font-family:I;src:url(file:///usr/share/fonts/opentype/inter/Inter-Regular.otf)}@font-face{font-family:I;font-weight:600;src:url(file:///usr/share/fonts/opentype/inter/Inter-SemiBold.otf)}@font-face{font-family:I;font-weight:700;src:url(file:///usr/share/fonts/opentype/inter/Inter-Bold.otf)}
*{margin:0;box-sizing:border-box}body{font-family:I;background:#f3f8f5;color:#0f241b;width:1920px}
.head{padding:44px 48px 24px}.head h1{font-size:50px;font-weight:700}.head p{font-size:26px;color:#4d6b5c;margin-top:6px}
.row{display:flex;gap:48px;padding:0 48px 36px}.col{flex:1}.tag{display:inline-block;color:#fff;font-weight:700;font-size:26px;padding:8px 18px;border-radius:999px;margin-bottom:14px}
.win{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 6px 24px rgba(15,36,27,.12);margin-bottom:14px}.bar{background:#e9eeeb;height:30px;display:flex;gap:8px;align-items:center;padding:0 12px;font-size:14px;color:#4d6b5c}.bar i{width:12px;height:12px;border-radius:50%;display:inline-block}
.cap{font-size:15px;color:#4d6b5c;font-weight:600;margin-left:10px}.img{background-repeat:no-repeat}
.st{display:flex;flex-direction:column;gap:6px;font-size:22px}.ok{color:#0f7a52;font-weight:600}.ko{color:#c0392b;font-weight:600}
.phones{display:flex;gap:16px}.phone{flex:1;border:10px solid #0f241b;border-radius:34px;overflow:hidden;background:#fff}
.foot{background:#0e241a;color:#fff;font-size:26px;font-weight:600;padding:30px 48px}`;
const dots='<i style="background:#ee5d50"></i><i style="background:#f5b400"></i><i style="background:#27c93f"></i>';
const pre=['01-before','02-broken','04-after'];const cols=['#0f7a52','#d64541','#0f7a52'];
function desk(L){const t=T[L];return `<div class="head"><h1>${t.title}</h1><p>${t.sub}</p></div><div class="row">${[0,1,2].map(i=>`<div class="col"><span class="tag" style="background:${cols[i]}">${t.tags[i]}</span>
 <div class="win"><div class="bar">${dots}<span class="cap">${t.a}</span></div><div class="img" style="height:200px;background-image:url(${SH}${pre[i]}_contact-sent_desktop.png);background-size:${1440*0.85}px auto;background-position:-${150*0.85}px -${215*0.85}px"></div></div>
 <div class="win"><div class="bar">${dots}<span class="cap">${t.b}</span></div><div class="img" style="height:210px;background-image:url(${SH}${pre[i]}_inbox_desktop.png);background-size:${1440*0.62}px auto;background-position:-${0}px 0px"></div></div>
 <div class="st"><span>✓ ${t.st[i][0]}</span><span class="${t.st[i][2]?'ok':'ko'}">${t.st[i][2]?'✓':'✗'} ${t.st[i][1]}</span></div></div>`).join('')}</div><div class="foot">${t.label}</div>`;}
function mob(L){const t=T[L];return `<div class="head"><h1>${t.title}</h1><p>${t.sub}</p></div><div class="row">${[0,1,2].map(i=>`<div class="col"><span class="tag" style="background:${cols[i]}">${t.tags[i]}</span>
 <div class="phones"><div class="phone"><div class="img" style="height:470px;background-image:url(${SH}${pre[i]}_contact-sent_mobile.png);background-size:100% auto;background-position:0 -120px"></div></div>
 <div class="phone"><div class="img" style="height:470px;background-image:url(${SH}${pre[i]}_inbox_mobile.png);background-size:100% auto;background-position:0 0"></div></div></div>
 <div class="st" style="margin-top:16px"><span>✓ ${t.st[i][0]}</span><span class="${t.st[i][2]?'ok':'ko'}">${t.st[i][2]?'✓':'✗'} ${t.st[i][1]}</span></div></div>`).join('')}</div><div class="foot">${t.label}</div>`;}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:800}});
for(const L of ['it','en']) for(const [k,f] of [['desktop',desk],['mobile',mob]]){
 fs.writeFileSync('/home/user/lab02/build/_t.html',`<html><head><meta charset=utf-8><style>${css}</style></head><body>${f(L)}</body></html>`);
 await p.goto('file:///home/user/lab02/build/_t.html',{waitUntil:'load'});await p.waitForTimeout(200);
 await p.screenshot({path:`${OUT}2026-12-14_riverside_email-before-fault-after_${k}_${L}_v1.png`,fullPage:true});}
await b.close();console.log('ok');})();
