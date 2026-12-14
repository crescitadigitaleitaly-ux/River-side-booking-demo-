import subprocess, os, sys, json
sys.path.insert(0,'/home/user/lab02/build'); from texts import *
B='/home/user/lab02/build'; FR=B+'/frames/'; A='/home/user/lab02/audio'; O='/home/user/lab02/out'; W=B+'/w'
os.makedirs(O,exist_ok=True); os.makedirs(W,exist_ok=True)
def run(c): subprocess.run(c,shell=True,check=True)
def ts(t,sep=','):
    h=int(t//3600); m=int(t%3600//60); s=t%60; ms=int(round((s-int(s))*1000))
    if ms==1000: ms=999
    return f"{h:02d}:{m:02d}:{int(s):02d}{sep}{ms:03d}"
PRE,POST=0.35,0.45
def timeline(scenes, cta_frame, tail=1.2):
    """scenes: list of (seg_index, [frames]). returns frame list with durations, voice placements, subtitle cues"""
    t=0.0; frames=[]; place=[]; cues_it=[]; cues_en=[]
    for k,(si,fl) in enumerate(scenes):
        a,b=SEG[si]; d=b-a; start=t+PRE; dur=PRE+d+POST+(tail if k==len(scenes)-1 else 0)
        for f in fl: frames.append((f,dur/len(fl)))
        place.append(('main',a,b,start))
        for lang,src,cues in (('it',IT,cues_it),('en',EN,cues_en)):
            ch=src[si]; tot=sum(len(c) for c in ch); u=start
            for c in ch:
                l=d*len(c)/tot; cues.append((u,u+l,c)); u+=l
        t+=dur
    # CTA
    cs=t; ctad=CTA_SEG[-1][1]+0.6+1.4
    frames.append((cta_frame,ctad))
    for i,(a,b) in enumerate(CTA_SEG):
        st=cs+0.6+a; place.append(('cta',a,b,st))
        cues_it.append((st,st+(b-a),CTA_IT[i][0])); cues_en.append((st,st+(b-a),CTA_EN[i][0]))
    return frames, place, cues_it, cues_en, t+ctad, cs
def write_subs(cues,path,vtt=False):
    with open(path,'w',encoding='utf-8') as o:
        if vtt: o.write('WEBVTT\n\n')
        for i,(s,e,txt) in enumerate(cues):
            nxt=cues[i+1][0]-0.05 if i+1<len(cues) else e+0.8
            e2=min(e+0.35,nxt)
            o.write(f"{i+1}\n{ts(s,'.' if vtt else ',')} --> {ts(e2,'.' if vtt else ',')}\n{txt}\n\n")
def ass(cues,path,W_,H_,style):
    L=["[Script Info]",f"PlayResX: {W_}",f"PlayResY: {H_}","ScriptType: v4.00+","ScaledBorderAndShadow: yes","","[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       style,style.replace('Style: Default','Style: Cta').rsplit(',',2)[0]+','+str(CTA_MV)+',1',"","[Events]","Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
    def at(t): h=int(t//3600);m=int(t%3600//60);s=t%60;return f"{h}:{m:02d}:{s:05.2f}"
    for i,(s,e,txt) in enumerate(cues):
        nxt=cues[i+1][0]-0.05 if i+1<len(cues) else e+0.8; e2=min(e+0.35,nxt)
        L.append(f"Dialogue: 0,{at(s)},{at(e2)},{'Cta' if s>=CTA_T else 'Default'},,0,0,0,,{txt.replace(chr(10),'\\N')}")
    open(path,'w',encoding='utf-8').write('\n'.join(L)+'\n')
def audio(place,total,out,lufs):
    f=[]; ins=f"-i {A}/vo-main.mp3 -i {A}/cta.mp3 -stream_loop -1 -i {A}/music-loop.wav"
    for i,(src,a,b,st) in enumerate(place):
        n=0 if src=='main' else 1
        f.append(f"[{n}:a]atrim={max(0,a-0.05):.3f}:{b+0.15:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a+0.1:.3f}:d=0.05,adelay={int(st*1000-50)}|{int(st*1000-50)}[s{i}]")
    f.append(''.join(f'[s{i}]' for i in range(len(place)))+f"amix=inputs={len(place)}:normalize=0,apad,atrim=0:{total:.3f},aformat=channel_layouts=stereo,asplit=2[v][vk]")
    f.append(f"[2:a]atrim=0:{total:.3f},volume=0.30,afade=t=in:d=1.5,afade=t=out:st={total-2:.3f}:d=2[m]")
    f.append("[m][vk]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[md]")
    f.append(f"[v][md]amix=inputs=2:normalize=0,loudnorm=I={lufs}:TP=-1.5:LRA=11[a]")
    open(W+'/af.txt','w').write(';'.join(f))
    run(f"ffmpeg -v error -y {ins} -filter_complex_script {W}/af.txt -map [a] -ar 48000 -ac 2 -c:a aac -b:a 160k {out}")
def video(frames,name,w,h,bubble_xy,cta_start,assf,aud,total):
    with open(W+'/list.txt','w') as o:
        for f,d in frames: o.write(f"file '{FR}{f}.png'\nduration {d:.3f}\n")
        o.write(f"file '{FR}{frames[-1][0]}.png'\n")
    bx,by=bubble_xy
    fc=f"[0:v]fps=30,scale={w}:{h},format=yuv420p[b];[b][1:v]overlay={bx}:{by}:enable='lt(t,{cta_start:.3f})'[c];[c]subtitles={assf}:fontsdir=/usr/share/fonts/opentype/inter[v]"
    run(f"ffmpeg -v error -y -f concat -safe 0 -i {W}/list.txt -i {B}/bubble150.png -i {aud} -filter_complex \"{fc}\" -map [v] -map 2:a -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -c:a copy -movflags +faststart -t {total:.3f} {O}/{name}")

D='2026-12-14_riverside_contact-form-emails-fix'
# ---------- 16:9 ----------
S16=[(0,['f16_01_title']),(1,['f16_02a_form','f16_02b_sent']),(2,['f16_03_inbox_empty']),(3,['f16_04_requests']),(4,['f16_05_test_error']),(5,['f16_06_cause']),
     (6,['f16_07a_mailer','f16_07b_smtp']),(7,['f16_08_test_ok']),(8,['f16_09a_sent','f16_09b_inbox','f16_09c_open']),(9,['f16_10a_requests','f16_10b_missed']),(10,['f16_11_dns']),(11,['f16_12_result'])]
fr,pl,ci,ce,T,cs=timeline(S16,'card16_cta'); CTA_T,CTA_MV=cs,34; print('16:9 total',round(T,2),'cta at',round(cs,2))
st16="Style: Default,Inter Semi Bold,34,&H00FFFFFF,&H000000FF,&H00000000,&H55000000,0,0,0,0,100,100,0,0,3,10,0,2,200,200,118,1"
ass(ce,W+'/en16.ass',1440,900,st16)
audio(pl,T,W+'/a16.m4a',-14.9)
video(fr,f'{D}_16x9_it-voice_en-subs_v1.mp4',1440,900,(1440-40-150,900-150-118-80),cs,W+'/en16.ass',W+'/a16.m4a',T)
for lang,c in (('it',ci),('en',ce)):
    write_subs(c,f'{O}/{D}_16x9_{lang}_v1.srt'); write_subs(c,f'{O}/{D}_16x9_{lang}_v1.vtt',True)
open(f'{O}/{D}_transcript_it_v1.txt','w').write('\n'.join(' '.join(x).replace('\n',' ') for x in IT)+'\n\n'+'\n'.join(x[0].replace('\n',' ') for x in CTA_IT)+'\n')
open(f'{O}/{D}_transcript_en_v1.txt','w').write('\n'.join(' '.join(x).replace('\n',' ') for x in EN)+'\n\n'+'\n'.join(x[0].replace('\n',' ') for x in CTA_EN)+'\n')
# ---------- 9:16 ----------
S9=[(0,['f9_01_title']),(2,['f9_02_fault']),(4,['f9_03_error']),(5,['f9_04_cause']),(6,['f9_05_smtp']),(8,['f9_06_arrived']),(11,['f9_07_after'])]
fr,pl,ci,ce,T,cs=timeline(S9,'card9_cta'); CTA_T,CTA_MV=cs,200; print('9:16 total',round(T,2))
st9="Style: Default,Inter Semi Bold,52,&H00FFFFFF,&H000000FF,&H00000000,&H66000000,0,0,0,0,100,100,0,0,3,14,0,2,70,70,200,1"
ass(ce,W+'/en9.ass',1080,1920,st9)
audio(pl,T,W+'/a9.m4a',-12.7)
video(fr,f'{D}_9x16_it-voice_en-subs_v1.mp4',1080,1920,(1080-60-150,120),cs,W+'/en9.ass',W+'/a9.m4a',T)
for lang,c in (('it',ci),('en',ce)): write_subs(c,f'{O}/{D}_9x16_{lang}_v1.srt')
