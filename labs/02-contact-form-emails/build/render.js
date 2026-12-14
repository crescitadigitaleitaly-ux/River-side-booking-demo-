// Renders every still frame (16:9 and 9:16) for Lab 02 videos from the lab screenshots.
const {chromium}=require('playwright');const fs=require('fs');
const SH='file:///home/user/lab02/shots/', OUT='/home/user/lab02/build/frames/', FACE='file:///home/user/lab02/build/face.jpg';
const LABEL_IT='Errore riprodotto in laboratorio su un sito dimostrativo. È lo stesso problema che capita sui siti reali dopo un cambio di server.';
const LABEL_SHORT='Errore riprodotto in laboratorio su un sito dimostrativo.';
const css=`@font-face{font-family:I;src:url(file:///usr/share/fonts/opentype/inter/Inter-Regular.otf)}
@font-face{font-family:I;font-weight:600;src:url(file:///usr/share/fonts/opentype/inter/Inter-SemiBold.otf)}
@font-face{font-family:I;font-weight:700;src:url(file:///usr/share/fonts/opentype/inter/Inter-Bold.otf)}
@font-face{font-family:M;src:url(file:///usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf)}
*{margin:0;box-sizing:border-box}body{font-family:I;background:#0e241a;color:#fff;overflow:hidden;position:relative}
.shot{position:absolute;inset:0;background-size:cover;background-position:top left}
.hl{position:absolute;border:4px solid #f5b400;border-radius:10px;box-shadow:0 0 0 9999px rgba(8,20,14,.38)}
.bar{position:absolute;left:24px;bottom:22px;right:24px;background:#163a2a;border-radius:12px;padding:14px 22px;font-weight:600;font-size:24px;color:#f2f5f3;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.eyebrow{color:#20a86e;font-weight:600;letter-spacing:.04em;text-transform:uppercase}
.rule{width:56px;height:5px;background:#20a86e;border-radius:3px;margin-bottom:22px}
.label{color:#9fc9b3}.term{background:#06130d;border:1px solid #2a5a44;border-radius:14px;padding:28px 32px;font-family:M;color:#cfe9dc;line-height:1.6}
.term .bad{color:#ff8a80}.term .dim{color:#6f9a86}
.badge{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-weight:700}
.chip{display:inline-block;background:#163a2a;border:2px solid #20a86e;border-radius:12px;padding:10px 16px;margin:0 10px 10px 0}`;
const page16=(inner)=>`<html><head><style>${css} body{width:1440px;height:900px}</style></head><body>${inner}</body></html>`;
const page9=(inner)=>`<html><head><style>${css} body{width:1080px;height:1920px}</style></head><body>${inner}</body></html>`;
const shot=(f,hls=[],bar='')=>`<div class="shot" style="background-image:url(${SH}${f})"></div>${hls.map(([x,y,w,h])=>`<div class="hl" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`).join('')}${bar?`<div class="bar">${bar}</div>`:''}`;
const card16=(inner)=>`<div style="position:absolute;inset:0;padding:110px 120px">${inner}</div>`;
const F16={
 '01_title':card16(`<div class="rule"></div><div class="eyebrow" style="font-size:22px;margin-bottom:18px">Dimostrazione tecnica · WordPress</div>
  <h1 style="font-size:58px;line-height:1.08;max-width:1100px">Il modulo dice «inviato», ma le email non arrivano</h1>
  <p style="font-size:26px;color:#cfe0d7;margin-top:22px;max-width:1050px;line-height:1.4">Un modulo contatti WordPress smette di mandare email dopo il passaggio a un nuovo server. Ecco come trovo la causa e lo sistemo.</p>
  <p class="label" style="position:absolute;bottom:36px;left:120px;right:120px;font-size:20px">${LABEL_IT}</p>`),
 '02a_form':shot('03-step1_form-filled.png',[],'1. Un paziente scrive dal modulo contatti.'),
 '02b_sent':shot('03-step1_form-says-sent.png',[[168,248,624,84]],'1. Il sito risponde: «Thank you, your request has been sent.»'),
 '03_inbox_empty':shot('03-step2_inbox-empty.png',[[300,70,880,120]],'2. Casella di prova della clinica: nessuna email.'),
 '04_requests':shot('03-step3_requests-saved.png',[[183,214,1237,167]],'3. In WordPress il messaggio è salvato. Il modulo funziona: l\'invio no.'),
 '05_test_error':shot('03-step4_email-test-error-log.png',[[206,611,330,28],[206,752,330,46]],'4. Test con WP Mail SMTP: «Could not instantiate mail function».'),
 '06_cause':card16(`<div class="rule"></div><div class="eyebrow" style="font-size:22px;margin-bottom:18px">La causa</div>
  <h1 style="font-size:46px;line-height:1.12;max-width:1150px">Il nuovo server non ha un servizio di posta per la funzione mail() di PHP</h1>
  <div class="term" style="margin-top:40px;font-size:24px;max-width:1150px"><div class="dim"># registro errori del server (estratto)</div><div class="bad">sh: 1: /usr/sbin/sendmail: not found</div><div class="bad">sh: 1: /usr/sbin/sendmail: not found</div><div class="dim" style="margin-top:14px"># WordPress usa mail() di PHP → PHP cerca sendmail → non c'è</div></div>`),
 '07a_mailer':shot('03-step5_mailer-other-smtp.png',[],'5. Cambio il metodo di invio: da «PHP mail» a SMTP.'),
 '07b_smtp':shot('03-step5_smtp-settings.png',[[845,150,160,118],[172,515,800,300]],'5. Server della clinica, TLS, porta 587, accesso con la casella della clinica.'),
 '08_test_ok':shot('03-step6_email-test-ok.png',[[190,336,830,44]],'6. Nuova email di test: inviata.'),
 '09a_sent':shot('03-step7_form-sent.png',[[168,248,624,84]],'7. Prova vera: un nuovo messaggio dal modulo contatti.'),
 '09b_inbox':shot('03-step7_inbox-arrived.png',[[255,78,1175,100]],'7. L\'email arriva nella casella della clinica.'),
 '09c_open':shot('03-step7_email-open.png',[[352,78,720,132]],'7. Mittente, destinatario e testo del messaggio: tutto corretto.'),
 '10a_requests':shot('03-step8_requests-list.png',[[183,268,1237,168]],'8. I messaggi scritti durante il guasto sono ancora nel pannello.'),
 '10b_missed':shot('03-step8_missed-message.png',[[172,236,610,132]],'8. Li recupero e li inoltro: nessun paziente resta senza risposta.'),
 '11_dns':card16(`<div class="rule"></div><div class="eyebrow" style="font-size:22px;margin-bottom:18px">Su un dominio reale</div>
  <h1 style="font-size:50px;line-height:1.1;max-width:1150px">Controllo anche SPF, DKIM e DMARC</h1>
  <p style="font-size:26px;color:#cfe0d7;margin:18px 0 40px;max-width:1100px;line-height:1.4">Sono tre record DNS del dominio. Dicono a Gmail e Outlook che le email del sito sono autentiche, così non finiscono nello spam.</p>
  <div style="display:flex;gap:22px;font-size:24px;max-width:1150px">
   <div class="chip" style="flex:1"><b>SPF</b><br><span class="label" style="font-size:20px">chi può spedire per il dominio</span></div>
   <div class="chip" style="flex:1"><b>DKIM</b><br><span class="label" style="font-size:20px">firma digitale su ogni email</span></div>
   <div class="chip" style="flex:1"><b>DMARC</b><br><span class="label" style="font-size:20px">cosa fare con le email false</span></div></div>
  <p class="label" style="position:absolute;bottom:36px;left:120px;font-size:20px">In laboratorio non c'è un dominio reale: questo passaggio si fa sul sito del cliente.</p>`),
 '12_result':card16(`<div class="rule"></div><div class="eyebrow" style="font-size:22px;margin-bottom:18px">Risultato</div>
  <h1 style="font-size:58px;line-height:1.08;max-width:1150px">Email di nuovo in arrivo, nessun messaggio perso</h1>
  <p style="font-size:26px;color:#cfe0d7;margin-top:22px;max-width:1050px;line-height:1.4">Causa trovata con un test di invio, email spedite con SMTP dal server della clinica, messaggi del periodo di guasto recuperati.</p>
  <p class="label" style="position:absolute;bottom:36px;left:120px;font-size:20px">Mouzzam Channa · Crescita Digitale Italia · Il tuo modulo non manda email? Scrivimi su WhatsApp.</p>`),
};
// 9:16 frames: heading + cropped screenshot
const v9=(badge,badgeColor,title,img,crop)=>`<div style="position:absolute;left:60px;right:60px;top:150px">
 <span class="badge" style="background:${badgeColor};color:${badgeColor=='#d64541'?'#fff':'#06170f'};font-size:${badge.length>2?30:36}px;${badge.length>2?'padding:8px 20px':'width:62px;height:62px'}">${badge}</span>
 <h1 style="font-size:58px;line-height:1.15;margin-top:26px;max-width:800px">${title}</h1></div>
 <div style="position:absolute;left:60px;right:60px;top:${crop.top||600}px;height:${crop.h||720}px;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.4)"><div style="width:100%;height:100%;background:url(${img}) no-repeat;background-size:${crop.size};background-position:${crop.pos}"></div></div>
 <p class="label" style="position:absolute;left:60px;right:60px;bottom:70px;font-size:28px">${LABEL_SHORT}</p>`;
const F9={
 '01_title':`<div style="position:absolute;left:60px;right:60px;top:560px"><div class="rule"></div><div class="eyebrow" style="font-size:32px;margin-bottom:22px">Dimostrazione tecnica</div>
  <h1 style="font-size:78px;line-height:1.08">Il modulo dice «inviato», ma le email non arrivano</h1><p style="font-size:38px;color:#cfe0d7;margin-top:26px">Come lo risolvo in 4 passaggi.</p></div>
  <p class="label" style="position:absolute;left:60px;right:60px;bottom:70px;font-size:28px">${LABEL_IT}</p>`,
 '02_fault':v9('IL GUASTO','#d64541','Il sito dice «inviato». La casella della clinica resta vuota.',SH+'02-broken_contact-sent_mobile.png',{top:600,h:430,size:'100% auto',pos:'0 -520px'}).replace('<p class="label"',`<div style="position:absolute;left:60px;right:60px;top:1070px;height:560px;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.4)"><div style="width:100%;height:100%;background:url(${SH}02-broken_inbox_mobile.png) no-repeat;background-size:100% auto;background-position:0 0"></div></div><p class="label"`),
 '03_error':v9('1','#20a86e','Il test di invio fallisce: «Could not instantiate mail function».',SH+'03-step4_email-test-error-log.png',{top:640,h:640,size:'3000px auto',pos:'-410px -1010px'}),
 '04_cause':`<div style="position:absolute;left:60px;right:60px;top:150px"><span class="badge" style="background:#20a86e;color:#06170f;font-size:36px;width:62px;height:62px">2</span>
  <h1 style="font-size:58px;line-height:1.15;margin-top:26px">Causa: il nuovo server non ha un servizio di posta.</h1>
  <div class="term" style="margin-top:80px;font-size:30px"><div class="dim"># registro errori del server</div><div class="bad">sh: 1: /usr/sbin/sendmail:<br>not found</div><div class="dim" style="margin-top:18px"># mail() di PHP non può spedire</div></div></div>
  <p class="label" style="position:absolute;left:60px;right:60px;bottom:70px;font-size:28px">${LABEL_SHORT}</p>`,
 '05_smtp':v9('3','#20a86e','Invio con SMTP dal server di posta della clinica.',SH+'03-step5_smtp-settings.png',{top:640,h:760,size:'1980px auto',pos:'-230px -700px'}),
 '06_arrived':v9('4','#20a86e','Prova dal modulo: l\'email arriva.',SH+'04-after_inbox_mobile.png',{top:600,h:1000,size:'100% auto',pos:'0 0'}),
 '07_after':v9('DOPO','#20a86e','Email di nuovo in arrivo, nessun messaggio perso.',SH+'03-step7_email-open.png',{top:640,h:760,size:'1500px auto',pos:'-130px 0px'}),
};
(async()=>{const b=await chromium.launch();
 const p16=await b.newPage({viewport:{width:1440,height:900}});
 for(const [k,v] of Object.entries(F16)){fs.writeFileSync('/home/user/lab02/build/_r.html',page16(v));await p16.goto('file:///home/user/lab02/build/_r.html',{waitUntil:'load'});await p16.waitForTimeout(150);await p16.screenshot({path:OUT+'f16_'+k+'.png'});}
 const p9=await b.newPage({viewport:{width:1080,height:1920}});
 for(const [k,v] of Object.entries(F9)){fs.writeFileSync('/home/user/lab02/build/_r.html',page9(v));await p9.goto('file:///home/user/lab02/build/_r.html',{waitUntil:'load'});await p9.waitForTimeout(150);await p9.screenshot({path:OUT+'f9_'+k+'.png'});}
 await b.close();console.log('frames done');})();
