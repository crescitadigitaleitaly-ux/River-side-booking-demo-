// Lab 04 images: compare cards, step images (IT+EN, webp) and before/hacked/after triptychs
const {chromium}=require('playwright');const fs=require('fs');const cp=require('child_process');
const SH='/home/user/lab04/shots/',OUT='/home/user/lab04/images/',D='2026-12-14_riverside_';
const F=`@font-face{font-family:I;src:url(file:///usr/share/fonts/opentype/inter/Inter-Regular.otf)}@font-face{font-family:I;font-weight:600;src:url(file:///usr/share/fonts/opentype/inter/Inter-SemiBold.otf)}@font-face{font-family:I;font-weight:800;src:url(file:///usr/share/fonts/opentype/inter/Inter-ExtraBold.otf)}*{margin:0;box-sizing:border-box}body{font-family:I;color:#0f241b}`;
const dots='<i style="background:#ee5d50"></i><i style="background:#f5b400"></i><i style="background:#27c93f"></i>';
const WIN=`.win{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 8px 30px rgba(15,36,27,.16)}.bar{background:#e9eeeb;height:30px;display:flex;gap:8px;align-items:center;padding:0 12px;font-size:15px;color:#4d6b5c}.bar i{width:11px;height:11px;border-radius:50%;display:inline-block}
.phone{border:12px solid #0f241b;border-radius:40px;overflow:hidden;background:#fff}.img{background-repeat:no-repeat;background-size:100% auto}.lbl{font-weight:800;font-size:24px;margin-bottom:12px}`;
async function render(p,html,w,out,full=true){fs.writeFileSync('/home/user/lab04/build/_i.html',`<html><head><meta charset=utf-8><style>${F}${WIN}</style></head><body style="width:${w}px">${html}</body></html>`);
 await p.setViewportSize({width:w,height:900});await p.goto('file:///home/user/lab04/build/_i.html');await p.waitForTimeout(250);await p.screenshot({path:out,fullPage:full});}
// 1) compare card: owner's view vs patient from Google (1440x900, used in step 1 + video)
function compare(ph,L){const t=L=='it'?['Tu: digiti l\'indirizzo del sito','Un paziente: cerca su Google e clicca, dal telefono','riverside.example']:['You: type the site address','A patient: searches Google and taps, on a phone','riverside.example'];
 const ok=ph!=='hacked';
 return `<div style="height:900px;background:#eef4f0;display:flex;gap:56px;padding:50px 70px;align-items:flex-start">
 <div style="flex:1"><div class="lbl">${t[0]}</div><div class="win"><div class="bar">${dots}<span style="margin-left:10px">https://riverside.example/</span></div><div class="img" style="height:560px;background-image:url(file://${SH}${ph}_home_desktop.png)"></div></div></div>
 <div style="width:360px"><div class="lbl">${t[1]}</div><div class="phone"><div class="img" style="height:690px;background-image:url(file://${SH}${ph}_google_mobile.png)"></div></div>
 <div style="margin-top:12px;font-weight:800;font-size:22px;color:${ok?'#0f7a52':'#d64541'}">→ ${ok?'riverside.example':'offerte-premio.example'}</div></div></div>`;}
const STEPS=[
['step-1-owner-vs-patient','c_hacked_','compare',null,'Passo 1 · Il sintomo: tu vedi il sito normale, il paziente che arriva da Google finisce su una pagina "premio"','Step 1 · The symptom: you see the normal site, a patient coming from Google lands on a "prize" page'],
['step-2-what-google-sees','hacked_googlebot_footer',null,[132,860,830,34],'Passo 2 · Come Google vede la pagina: 5 link spam in fondo, invisibili ai visitatori','Step 2 · What Google is shown: 5 spam links at the bottom, invisible to visitors'],
['step-3-hidden-admin','hacked_users',null,[232,96,116,22],'Passo 3 · "Amministratori (2)", ma l\'elenco ne mostra uno solo: c\'è un account nascosto','Step 3 · "Administrator (2)", but the list shows only one: an account is hidden'],
['step-3b-hidden-admin-found','t_d3_admins',null,null,'Passo 3 · Dal database: "wp-support", creato il 2 novembre alle 03:12. Nessuno in clinica lo conosce','Step 3 · From the database: "wp-support", created 2 Nov at 03:12. Nobody at the clinic knows it'],
['step-4-fake-plugin','hacked_mustuse',null,[188,226,1228,66],'Passo 4 · Un plugin "obbligatorio" finto: si chiama "WP Cache Helper" e si firma "WordPress"','Step 4 · A fake must-use plugin: called "WP Cache Helper" and signed "WordPress"'],
['step-4b-fake-plugin-code','t_d4_mu',null,null,'Passo 4 · Dentro il file: controllo di Googlebot, redirect dei telefoni, account nascosto','Step 4 · Inside the file: Googlebot check, phone redirect, hidden account'],
['step-5-scan','t_d5_scan',null,null,'Passo 5 · Confronto con i file ufficiali di WordPress: 1 file estraneo, 1 file PHP tra le immagini, 1 attività pianificata sospetta','Step 5 · Check against the official WordPress files: 1 foreign file, 1 PHP file among the images, 1 suspicious scheduled task'],
['step-6-remove','t_f1_remove',null,null,'Passo 6 · Prima faccio una copia di prova del sito infetto, poi tolgo i file dell\'attacco e l\'attività pianificata','Step 6 · First a copy of the infected site as evidence, then I remove the attack files and the scheduled task'],
['step-7-fresh-core','t_f2_core',null,null,'Passo 7 · WordPress reinstallato da wordpress.org, plugin e tema confrontati con la copia pulita: tutto combacia','Step 7 · WordPress reinstalled from wordpress.org, plugins and theme compared with the clean copy: all match'],
['step-8-accounts-keys','t_f3_users',null,null,'Passo 8 · Account estraneo eliminato, password nuove, chiavi segrete nuove: tutte le sessioni chiuse','Step 8 · Foreign account deleted, new passwords, new secret keys: every session logged out'],
['step-9-block-php-uploads','t_f4_uploads',null,null,'Passo 9 · Nella cartella delle immagini il PHP non può più partire (risposta 403)','Step 9 · PHP can no longer run in the images folder (403 answer)'],
['step-10-two-factor','f5_login_code',null,[560,150,320,330],'Passo 10 · Verifica in due passaggi: la sola password rubata non basta più per entrare','Step 10 · Two-step login: a stolen password alone is no longer enough'],
['step-11-after','c_after_','compare',null,'Passo 11 · Dopo: dal telefono, arrivando da Google, il paziente resta sul sito della clinica','Step 11 · After: on a phone, coming from Google, the patient stays on the clinic\'s site'],
['step-11b-after-google-view','after_googlebot_footer',null,[132,800,1180,60],'Passo 11 · Dopo: Google riceve la pagina pulita, nessun link spam','Step 11 · After: Google gets the clean page, no spam links']];
const M={it:{title:'Sito WordPress hackerato: prima, hackerato, dopo',sub:'Riverside Family Health · sito dimostrativo · laboratorio 14/12/2026 · attacco simulato e innocuo',tags:['PRIMA','HACKERATO','DOPO'],
 note:['Sito pulito','Plugin finto, admin nascosto, file estranei','Ripulito, WordPress reinstallato, accessi protetti'],
 rows:['Paziente da Google (telefono) arriva su','Link spam mostrati a Google','Amministratori','File PHP estranei','Accesso admin'],
 v:[['sito clinica','0','1','0','password'],['pagina "premio"','5','2 (1 nascosto)','3','password'],['sito clinica','0','1','0','password + codice']],
 foot:'Problema riprodotto in laboratorio su un sito dimostrativo. Il "malware" è una simulazione innocua scritta per il test.',view:'Come lo vede Google'},
 en:{title:'Hacked WordPress site: before, hacked, after',sub:'Riverside Family Health · demo website · lab run 14 Dec 2026 · simulated, harmless attack',tags:['BEFORE','HACKED','AFTER'],
 note:['Clean site','Fake plugin, hidden admin, foreign files','Cleaned, WordPress reinstalled, logins protected'],
 rows:['Patient from Google (phone) lands on','Spam links shown to Google','Administrators','Foreign PHP files','Admin login'],
 v:[['clinic site','0','1','0','password'],['"prize" page','5','2 (1 hidden)','3','password'],['clinic site','0','1','0','password + code']],
 foot:'Problem reproduced in a lab on a demo site. The "malware" is a harmless simulation written for the test.',view:'What Google is shown'}};
function trip(L,mobile){const t=M[L],ph=['before','hacked','after'],col=['#0f7a52','#d64541','#0f7a52'];
 return `<div style="background:#f3f8f5;padding:44px 48px 30px"><h1 style="font-size:50px;font-weight:800">${t.title}</h1><p style="font-size:24px;color:#4d6b5c;margin-top:6px">${t.sub}</p></div>
 <div style="display:flex;gap:40px;padding:0 48px 36px;background:#f3f8f5">${[0,1,2].map(i=>`<div style="flex:1;min-width:0"><span style="display:inline-block;color:#fff;font-weight:800;font-size:26px;padding:8px 18px;border-radius:999px;background:${col[i]}">${t.tags[i]}</span>
 <div style="font-size:19px;color:#4d6b5c;margin:10px 0 12px;min-height:46px">${t.note[i]}</div>
 ${mobile?`<div class="phone" style="width:300px;margin:0 auto 16px"><div class="img" style="height:560px;background-image:url(file://${SH}${ph[i]}_google_mobile.png)"></div></div>`
 :`<div style="font-size:17px;font-weight:600;color:#4d6b5c;margin-bottom:6px">${t.view}</div><div class="win" style="margin-bottom:16px;position:relative"><div class="bar">${dots}</div><div class="img" style="height:300px;background-image:url(file://${SH}${ph[i]}_googlebot_footer.png);background-size:1000px auto;background-position:-69px -325px"></div>${i==1?'<div style="position:absolute;left:6px;right:6px;top:'+(30+270)+'px;height:24px;border:4px solid #e5484d;border-radius:8px"></div>':''}</div>`}
 <table style="width:100%;border-collapse:collapse;font-size:20px">${t.rows.map((r,j)=>`<tr><td style="padding:7px 0;border-bottom:1px solid #d7e3dc">${r}</td><td style="text-align:right;font-weight:800;border-bottom:1px solid #d7e3dc;color:${i==1&&j<4?'#d64541':'#0f241b'}">${t.v[i][j]}</td></tr>`).join('')}</table></div>`).join('')}</div>
 <div style="background:#0e241a;color:#fff;font-size:24px;font-weight:600;padding:28px 48px">${t.foot}</div>`;}
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 for(const ph of ['before','hacked','after'])for(const L of ['it','en'])await render(p,compare(ph,L),1440,`${SH}c_${ph}_${L}.png`,false);
 for(const [n,f,kind,r,it,en] of STEPS)for(const [L,t] of [['it',it],['en',en]]){
  const src=kind=='compare'?`${SH}${f}${L}.png`:`${SH}${f}.png`;
  const h=r?`<div style="position:absolute;border:5px solid #e5484d;border-radius:10px;left:${r[0]-8}px;top:${r[1]-8}px;width:${r[2]+16}px;height:${r[3]+16}px"></div>`:'';
  await render(p,`<div style="background:#0e241a;color:#fff;font-size:28px;font-weight:600;padding:22px 30px;line-height:1.3">${t}</div><div style="position:relative"><img src="file://${src}" style="display:block;width:1440px">${h}<div style="position:absolute;right:16px;bottom:14px;background:rgba(14,36,26,.85);color:#c9f0dc;font-size:18px;padding:6px 14px;border-radius:99px">${L=='it'?'Sito dimostrativo · laboratorio':'Demo site · lab run'}</div></div>`,1440,'/home/user/lab04/build/_s.png');
  cp.execSync(`ffmpeg -loglevel error -y -i /home/user/lab04/build/_s.png -c:v libwebp -quality 80 ${OUT}${D}${n}_${L}_v1.webp`);}
 for(const L of ['it','en'])for(const k of ['desktop','mobile']){const f=`${OUT}${D}hacked-before-hacked-after_${k}_${L}_v1`;await render(p,trip(L,k=='mobile'),1920,f+'.png');
  cp.execSync(`ffmpeg -loglevel error -y -i ${f}.png -c:v libwebp -quality 82 ${f}.webp`);}
 await b.close();console.log('ok');})();
