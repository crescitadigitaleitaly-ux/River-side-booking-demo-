# Builds timeline JSON (scene starts, voice placement, subtitle cues) for each format
import json,sys
sys.path.insert(0,'.'); from texts import *
GAP=0.45; LEAD=0.25
def build(order,name):
    t=LEAD; scenes=[]; place=[]; ci=[]; ce=[]
    for si in order:
        a,b=SEG[si]; d=b-a
        scenes.append({'seg':si,'start':round(t-LEAD,3),'vstart':round(t,3),'dur':round(d,3)})
        place.append(['main',a,b,round(t,3)])
        for src,cues in ((IT,ci),(EN,ce)):
            ch=src[si]; tot=sum(len(c) for c in ch); u=t
            for c in ch:
                l=d*len(c)/tot; cues.append([round(u,3),round(u+l,3),c]); u+=l
        t+=d+GAP
    t+=0.6  # breath before CTA
    cs=t
    for i,(a,b) in enumerate(CTA_SEG):
        st=cs+0.5+a; place.append(['cta',a,b,round(st,3)])
        ci.append([round(st,3),round(st+b-a,3),CTA_IT[i][0]]); ce.append([round(st,3),round(st+b-a,3),CTA_EN[i][0]])
    total=cs+0.5+CTA_SEG[-1][1]+1.8
    for k,s in enumerate(scenes): s['end']=scenes[k+1]['start'] if k+1<len(scenes) else cs
    ctas=[round(cs+0.5+a,3) for a,b in CTA_SEG]
    J={'scenes':scenes,'cta':round(cs,3),'ctaBeats':ctas,'total':round(total,3),'place':place,'subIT':ci,'subEN':ce}
    json.dump(J,open(f'tl{name}.json','w'),ensure_ascii=False,indent=0)
    open(f'tl{name}.js','w').write('window.TL'+name+'='+json.dumps(J,ensure_ascii=False)+';')
    print(name,'total',round(total,2),'cta',round(cs,2))
build(list(range(14)),'16')
build([0,1,3,4,6,8,11,12],'9')
