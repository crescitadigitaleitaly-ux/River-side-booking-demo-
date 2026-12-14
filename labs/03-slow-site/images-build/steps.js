const {chromium}=require('playwright');const fs=require('fs');const SH='/home/user/lab03/shots/';const OUT='/home/user/lab03/images/';
const S=[
['step-1-lighthouse-70','03-step1-lighthouse-slow_score',[252,440,776,220],'Passo 1 · Misuro: Lighthouse mobile 70/100, contenuto principale dopo 50,2 s','Step 1 · I measure: Lighthouse mobile 70/100, main content after 50.2 s'],
['step-2-insights','03-step1-lighthouse-slow_insights',[252,108,776,126],'Passo 2 · Le cause indicate: immagini (8.954 KiB) e attesa del server (2.470 ms)','Step 2 · What it points at: images (8,954 KiB) and server wait (2,470 ms)'],
['step-3-query-monitor','03-step3-query-monitor-http',[186,426,1250,48],'Passo 3 · Query Monitor: il feed social chiama un servizio esterno e aspetta 2,53 s a ogni visita','Step 3 · Query Monitor: the social feed calls an outside service and waits 2.53 s on every visit'],
['step-4-feed-cache','04-step4-feed-cache-on',[396,224,362,52],'Passo 4 · Correzione 1: copia del feed per 1 ora. Risposta del server da 2,58 s a 0,06 s','Step 4 · Fix 1: keep a copy of the feed for 1 hour. Server response from 2.58 s to 0.06 s'],
['step-5-slider-images','05-step5-slider-chosen',[392,98,462,186],'Passo 5 · Correzione 2: foto ridimensionate, lazy-load, script in fondo. Home da 9.221 KB a 337 KB','Step 5 · Fix 2: resized photos, lazy-load, scripts at the bottom. Home from 9,221 KB to 337 KB'],
['step-6-page-cache','06-step6-cache-on',[470,236,262,52],'Passo 6 · Correzione 3: cache delle pagine con WP Super Cache (gratuito)','Step 6 · Fix 3: page caching with WP Super Cache (free)'],
['step-6b-cache-test','06-step6-cache-test',[255,262,320,110],'Passo 6 · Controllo: la seconda visita riceve la copia salvata (orari uguali)','Step 6 · Check: the second visit gets the saved copy (matching timestamps)'],
['step-7-lighthouse-97','07-after-lighthouse_score',[252,440,776,220],'Passo 7 · Dopo: Lighthouse mobile 97/100, contenuto principale in 2,5 s','Step 7 · After: Lighthouse mobile 97/100, main content in 2.5 s'],
['step-8-originals-kept','08-step8-media-detail',[938,190,260,60],'Passo 8 · Le foto originali restano nella Libreria media: nulla è stato cancellato','Step 8 · The original photos stay in the Media Library: nothing was deleted']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
for(const [n,f,r,it,en] of S) for(const [L,t] of [['it',it],['en',en]]){
 const html=`<html><head><meta charset=utf-8><style>@font-face{font-family:I;font-weight:600;src:url(file:///usr/share/fonts/opentype/inter/Inter-SemiBold.otf)}*{margin:0}body{width:1440px;font-family:I}
 .t{background:#0e241a;color:#fff;font-size:28px;font-weight:600;padding:22px 30px;line-height:1.3}.w{position:relative}.w img{display:block;width:1440px}.h{position:absolute;border:5px solid #e5484d;border-radius:10px;left:${r[0]-8}px;top:${r[1]-8}px;width:${r[2]+6}px;height:${r[3]+6}px}
 .d{position:absolute;right:16px;bottom:14px;background:rgba(14,36,26,.85);color:#c9f0dc;font-size:18px;padding:6px 14px;border-radius:99px}</style></head><body><div class="t">${t}</div><div class="w"><img src="file://${SH}${f}.png"><div class="h"></div><div class="d">${L=='it'?'Sito dimostrativo · laboratorio':'Demo site · lab run'}</div></div></body></html>`;
 fs.writeFileSync('/home/user/lab03/build/_s.html',html);await p.goto('file:///home/user/lab03/build/_s.html');await p.waitForTimeout(150);
 await p.screenshot({path:'/tmp/_s.png',fullPage:true});require('child_process').execSync(`ffmpeg -loglevel error -y -i /tmp/_s.png -c:v libwebp -quality 80 ${OUT}2026-12-14_riverside_${n}_${L}_v1.webp`);}
await b.close();console.log('ok');})();
