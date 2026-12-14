// Before / slow / after triptychs (desktop + mobile, IT + EN) for Lab 03
const {chromium}=require('playwright');const fs=require('fs');
const SH='file:///home/user/lab03/shots/';const OUT='/home/user/lab03/images/';
const M=[{s:100,lcp:'1,6 s',kb:'73 KB',load:'0,8 s',ttfb:'0,07 s'},{s:70,lcp:'50,2 s',kb:'9.221 KB',load:'47,8 s',ttfb:'2,58 s'},{s:97,lcp:'2,5 s',kb:'337 KB',load:'2,7 s',ttfb:'0,02 s'}];
const ME=[{lcp:'1.6 s',kb:'73 KB',load:'0.8 s',ttfb:'0.07 s'},{lcp:'50.2 s',kb:'9,221 KB',load:'47.8 s',ttfb:'2.58 s'},{lcp:'2.5 s',kb:'337 KB',load:'2.7 s',ttfb:'0.02 s'}];
const T={it:{title:'Sito WordPress lento: prima, problema, dopo',sub:'Riverside Family Health · sito dimostrativo · laboratorio 14/12/2026 · misure Lighthouse mobile (mediana di 3)',
 tags:['PRIMA','LENTO','DOPO'],l:['Punteggio Lighthouse mobile','Contenuto principale (LCP)','Peso della home','Caricamento su cellulare*','Risposta del server'],
 note:['Sito pulito','Slider con foto da fotocamera + feed social senza cache','Foto ridimensionate, feed in cache, cache pagine e browser'],
 label:'Problema riprodotto in laboratorio su un sito dimostrativo. *Connessione 4G lenta simulata e processore 4 volte più lento.'},
 en:{title:'Slow WordPress site: before, slow, after',sub:'Riverside Family Health · demo website · lab run 14 Dec 2026 · Lighthouse mobile (median of 3)',
 tags:['BEFORE','SLOW','AFTER'],l:['Lighthouse mobile score','Main content (LCP)','Home page weight','Load on a phone*','Server response'],
 note:['Clean site','Slider with camera photos + social feed without cache','Resized photos, cached feed, page + browser cache'],
 label:'Problem reproduced in a lab on a demo site. *Simulated slow 4G and a 4x slower CPU.'}};
const css=`@font-face{font-family:I;src:url(file:///usr/share/fonts/opentype/inter/Inter-Regular.otf)}@font-face{font-family:I;font-weight:600;src:url(file:///usr/share/fonts/opentype/inter/Inter-SemiBold.otf)}@font-face{font-family:I;font-weight:800;src:url(file:///usr/share/fonts/opentype/inter/Inter-ExtraBold.otf)}
*{margin:0;box-sizing:border-box}body{font-family:I;background:#f3f8f5;color:#0f241b;width:1920px}
.head{padding:44px 48px 24px}.head h1{font-size:50px;font-weight:800}.head p{font-size:24px;color:#4d6b5c;margin-top:6px}
.row{display:flex;gap:40px;padding:0 48px 36px}.col{flex:1;min-width:0}.tag{display:inline-block;color:#fff;font-weight:800;font-size:26px;padding:8px 18px;border-radius:999px;margin-bottom:10px}
.note{font-size:19px;color:#4d6b5c;margin-bottom:12px;min-height:46px}
.win{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 6px 24px rgba(15,36,27,.12);margin-bottom:16px}.bar{background:#e9eeeb;height:28px;display:flex;gap:8px;align-items:center;padding:0 12px}.bar i{width:11px;height:11px;border-radius:50%;display:inline-block}
.img{background-repeat:no-repeat}.phone{border:10px solid #0f241b;border-radius:34px;overflow:hidden;background:#fff;width:300px;margin:0 auto 16px}
.score{display:flex;align-items:center;gap:16px;margin-bottom:10px}.g{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;font-size:32px;font-weight:800;border:8px solid}
table{width:100%;border-collapse:collapse;font-size:21px}td{padding:7px 0;border-bottom:1px solid #d7e3dc}td:last-child{text-align:right;font-weight:800}
.foot{background:#0e241a;color:#fff;font-size:24px;font-weight:600;padding:28px 48px}`;
const dots='<i style="background:#ee5d50"></i><i style="background:#f5b400"></i><i style="background:#27c93f"></i>';
const pre=['01-before','02-broken','07-after'];const cols=['#0f7a52','#d64541','#0f7a52'];
const gc=s=>s>=90?'#0cce6b':s>=50?'#ffa400':'#ff4e42';
function stats(L,i){const t=T[L],m=M[i],e=L=='it'?M[i]:ME[i];return `<div class="score"><div class="g" style="border-color:${gc(m.s)};color:${gc(m.s)}">${m.s}</div><b style="font-size:22px">${t.l[0]}</b></div>
<table><tr><td>${t.l[1]}</td><td>${e.lcp}</td></tr><tr><td>${t.l[2]}</td><td>${e.kb}</td></tr><tr><td>${t.l[3]}</td><td>${e.load}</td></tr><tr><td>${t.l[4]}</td><td>${e.ttfb}</td></tr></table>`;}
function page(L,mobile){const t=T[L];return `<div class="head"><h1>${t.title}</h1><p>${t.sub}</p></div><div class="row">${[0,1,2].map(i=>`<div class="col"><span class="tag" style="background:${cols[i]}">${t.tags[i]}</span><div class="note">${t.note[i]}</div>
 ${mobile?`<div class="phone"><div class="img" style="height:560px;background-image:url(${SH}${pre[i]}_home_mobile.png);background-size:100% auto"></div></div>`
 :`<div class="win"><div class="bar">${dots}</div><div class="img" style="height:340px;background-image:url(${SH}${pre[i]}_home_desktop.png);background-size:100% auto"></div></div>`}
 ${stats(L,i)}</div>`).join('')}</div><div class="foot">${t.label}</div>`;}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:800}});
for(const L of ['it','en']) for(const k of ['desktop','mobile']){
 fs.writeFileSync('/home/user/lab03/build/_t.html',`<html><head><meta charset=utf-8><style>${css}</style></head><body>${page(L,k=='mobile')}</body></html>`);
 await p.goto('file:///home/user/lab03/build/_t.html',{waitUntil:'load'});await p.waitForTimeout(300);
 const f=`${OUT}2026-12-14_riverside_speed-before-slow-after_${k}_${L}_v1`;await p.screenshot({path:f+'.png',fullPage:true});}
await b.close();console.log('ok');})();
