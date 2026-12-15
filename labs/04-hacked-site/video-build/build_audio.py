# Mix voice (placed per timeline) + CTA voice + ducked music loop; write SRT/VTT/transcripts; mux with silent render.
import json,subprocess,sys
sys.path.insert(0,'.'); from texts import *
A='/home/user/lab04/video/audio'; O='out'
def run(c): subprocess.run(c,shell=True,check=True)
def ts(t,sep=','):
    h=int(t//3600); m=int(t%3600//60); s=t%60; ms=int(round((s-int(s))*1000))
    if ms==1000: ms=999
    return f"{h:02d}:{m:02d}:{int(s):02d}{sep}{ms:03d}"
def subs(cues,path,vtt=False):
    with open(path,'w',encoding='utf-8') as o:
        if vtt: o.write('WEBVTT\n\n')
        for i,(s,e,txt) in enumerate(cues):
            nxt=cues[i+1][0]-0.05 if i+1<len(cues) else e+0.8; e2=min(e+0.35,nxt)
            o.write(f"{i+1}\n{ts(s,'.' if vtt else ',')} --> {ts(e2,'.' if vtt else ',')}\n{txt}\n\n")
def mix(J,out,lufs):
    place=J['place'];total=J['total'];f=[]
    for i,(src,a,b,st) in enumerate(place):
        n=0 if src=='main' else 1
        f.append(f"[{n}:a]atrim={max(0,a-0.05):.3f}:{b+0.15:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a+0.1:.3f}:d=0.05,adelay={int(st*1000-50)}|{int(st*1000-50)}[s{i}]")
    f.append(''.join(f'[s{i}]' for i in range(len(place)))+f"amix=inputs={len(place)}:normalize=0,apad,atrim=0:{total:.3f},aformat=channel_layouts=stereo,asplit=2[v][vk]")
    f.append(f"[2:a]atrim=0:{total:.3f},volume=0.30,afade=t=in:d=1.0,afade=t=out:st={total-2:.3f}:d=2[m]")
    f.append("[m][vk]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[md]")
    f.append(f"[v][md]amix=inputs=2:normalize=0,loudnorm=I={lufs}:TP=-1.5:LRA=11[a]")
    open(O+'/af.txt','w').write(';'.join(f))
    run(f"ffmpeg -v error -y -i {A}/vo-main.mp3 -i {A}/cta.mp3 -stream_loop -1 -i {A}/music-loop.wav -filter_complex_script {O}/af.txt -map [a] -ar 48000 -ac 2 -c:a aac -b:a 160k {out}")
D='2026-12-14_riverside_hacked-site-fix'
for fmt,lufs in (('16',-14),('9',-14)):
    J=json.load(open(f'tl{fmt}.json'))
    mix(J,f'{O}/a{fmt}.m4a',lufs)
    tag='16x9' if fmt=='16' else '9x16'
    for lang,c in (('it',J['subIT']),('en',J['subEN'])):
        subs(c,f'{O}/{D}_{tag}_{lang}_v1.srt'); subs(c,f'{O}/{D}_{tag}_{lang}_v1.vtt',True)
open(f'{O}/{D}_transcript_it_v1.txt','w').write('\n'.join(' '.join(x).replace('\n',' ') for x in IT)+'\n\n'+'\n'.join(x[0].replace('\n',' ') for x in CTA_IT)+'\n')
open(f'{O}/{D}_transcript_en_v1.txt','w').write('\n'.join(' '.join(x).replace('\n',' ') for x in EN)+'\n\n'+'\n'.join(x[0].replace('\n',' ') for x in CTA_EN)+'\n')
print('audio + subs ok')
