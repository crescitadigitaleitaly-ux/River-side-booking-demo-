const {chromium}=require('playwright');(async()=>{const [,,f,o,ins]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});
await p.goto('file://'+require('path').resolve(f));await p.waitForTimeout(3500);await p.addStyleTag({content:'.lh-sticky-header{display:none!important} .lh-gauge__percentage{display:none!important}'});await p.waitForTimeout(200);
await p.evaluate(()=>{const t=document.querySelector('.lh-exp-gauge__percentage');if(!t)return;const r=t.getBoundingClientRect();const c=getComputedStyle(t).fill;t.style.visibility='hidden';const d=document.createElement('div');d.textContent=t.textContent.trim();Object.assign(d.style,{position:'absolute',left:(r.left+r.width/2+window.scrollX-60)+'px',top:(r.top+window.scrollY-6)+'px',width:'120px',textAlign:'center',font:'500 42px Roboto,Arial,sans-serif',color:c,zIndex:9});document.body.appendChild(d);});
await p.screenshot({path:'shots/'+o+'_score.png'});
if(ins){const t=p.locator('.lh-audit__title',{hasText:'Improve image delivery'}).first();await t.scrollIntoViewIfNeeded();
const box=await t.boundingBox();await p.evaluate(y=>window.scrollBy(0,y-120),box.y);await p.waitForTimeout(400);await p.screenshot({path:'shots/'+o+'_insights.png'});}
await b.close();})();
