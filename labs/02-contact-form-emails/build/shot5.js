const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [n,w,h,v] of [['card16',1440,900,'--w:1440px;--h:900px;--ai:center;--pt:0;--gap:64px;--dir:row;--fs:260px;--h1:52px;--sub:24px;--row:27px;--n:38px;--crow:27px'],
 ['card9',1080,1920,'--w:1080px;--h:1920px;--ai:flex-start;--pt:330px;--gap:44px;--dir:column;--fs:250px;--h1:62px;--sub:30px;--row:34px;--n:46px;--crow:33px']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto('file:///home/user/lab02/build/card5.html'); await p.evaluate(v=>document.body.setAttribute('style',v),v);
 await p.waitForTimeout(300); await p.screenshot({path:`/home/user/lab02/build/frames/${n}_cta.png`});}
await b.close();})();
