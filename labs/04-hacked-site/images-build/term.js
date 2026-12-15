// Render saved WP-CLI outputs (term/*.txt) as terminal screenshots, 1440x900, with red/green line marks
const {chromium}=require('playwright');const fs=require('fs');
const T='/home/user/lab04/term/',S='/home/user/lab04/shots/';
const BAD=/wp-support\t|should not exist|thumb-cache\.php$|wp_cache_gc_hook|wp_redirect|Googlebot'|wp-support'\);|!= 'wp-support'/;
const GOOD=/^Success|identical|403 Forbidden|removed '|Deleted/;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
for(const f of fs.readdirSync(T).filter(x=>x.endsWith('.txt'))){
 const lines=fs.readFileSync(T+f,'utf8').replace(/\t/g,'    ').split('\n').filter((l,i,a)=>!(i==a.length-1&&!l));
 const body=lines.map(l=>{const c=l.startsWith('$')?'cmd':BAD.test(l)?'bad':GOOD.test(l)?'good':'';return `<div class="l ${c}">${esc(l)||'&nbsp;'}</div>`}).join('');
 fs.writeFileSync('/home/user/lab04/build/_t.html',`<html><head><meta charset=utf-8><style>@font-face{font-family:M;src:url(file:///usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf)}@font-face{font-family:I;font-weight:600;src:url(file:///usr/share/fonts/opentype/inter/Inter-SemiBold.otf)}
 *{margin:0;box-sizing:border-box}body{width:1440px;height:900px;background:#dfe8e3;padding:48px 60px}.w{background:#0d1714;border-radius:14px;height:804px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.25)}
 .bar{height:44px;background:#1c2a25;display:flex;align-items:center;gap:9px;padding:0 18px;font:600 17px I;color:#9fb6ab}.bar i{width:13px;height:13px;border-radius:50%;display:inline-block}.bar span{margin-left:14px}
 .c{padding:22px 26px;font:21px/1.55 M;color:#d7e4dd;white-space:pre-wrap;word-break:break-all}.cmd{color:#7ee2a8}.bad{background:rgba(229,72,77,.28);color:#ffd2d3;border-left:5px solid #e5484d;padding-left:8px;margin-left:-13px}.good{color:#b8f5cf}</style></head>
 <body><div class="w"><div class="bar"><i style="background:#ee5d50"></i><i style="background:#f5b400"></i><i style="background:#27c93f"></i><span>Terminal · riverside.example (SSH, WP-CLI)</span></div><div class="c">${body}</div></div></body></html>`);
 await p.goto('file:///home/user/lab04/build/_t.html');await p.waitForTimeout(150);await p.screenshot({path:S+'t_'+f.replace('.txt','')+'.png'});console.log('term',f);}
await b.close();})();
