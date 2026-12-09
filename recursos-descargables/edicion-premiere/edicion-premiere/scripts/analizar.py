# Uso, desde la carpeta de trabajo: analizar.py ID...   Lee videos/ID.mp4 y escribe analisis/ID/
# Necesita ffmpeg, numpy, librosa, demucs y el lector de texto compilado (ver references/referentes.md)
import sys,os,re,json,subprocess as sp,glob,statistics as st
from pathlib import Path
B=Path.cwd()
def run(*a): 
    r=sp.run([str(x) for x in a],capture_output=True,text=True); return r.stdout,r.stderr
def lufs(f):
    e=run('ffmpeg','-hide_banner','-nostdin','-i',f,'-vn','-af','ebur128','-f','null','-')[1]
    m=re.findall(r'I:\s+(-?[\d.]+) LUFS',e); return float(m[-1]) if m else None
import numpy as np, librosa
for id in sys.argv[1:]:
    v=B/'videos'/f'{id}.mp4'; o=B/'analisis'/id; (o/'f').mkdir(parents=True,exist_ok=True)
    p=json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',v)[0])
    vs=next(s for s in p['streams'] if s['codec_type']=='video'); D=float(p['format']['duration'])
    R={'id':id,'dur':round(D,2),'w':vs['width'],'h':vs['height'],'fps':vs['avg_frame_rate']}
    e=run('ffmpeg','-hide_banner','-nostdin','-i',v,'-an','-vf',"scale=360:-2,select='gt(scene,0.18)',metadata=print",'-f','null','-')[1]
    c=[(round(float(a),2),round(float(b),2)) for a,b in re.findall(r'pts_time:([\d.]+).*?scene_score=([\d.]+)',e,re.S)]
    cuts=[]
    for t,s in c:
        if not cuts or t-cuts[-1][0]>0.15: cuts.append((t,s))
    R['cortes']=cuts
    ct=[t for t,_ in cuts]; pl=np.diff([0]+ct+[D]); R['plano_mediana']=round(float(np.median(pl)),2); R['plano_max']=round(float(max(pl)),2)
    if not glob.glob(str(o/'f/*.jpg')): run('ffmpeg','-nostdin','-v','error','-i',v,'-vf','fps=2,scale=720:-2','-q:v',3,o/'f/%04d.jpg')
    fr=sorted(glob.glob(str(o/'f/*.jpg'))); R['ocr']=json.loads(run(B/'ocr',*fr)[0])
    tw='240:-2' if vs['width']>vs['height'] else '170:-2'; cols=6 if vs['width']>vs['height'] else 10
    run('ffmpeg','-nostdin','-v','error','-y','-i',v,'-vf',f'fps=30/{D},scale={tw},tile={cols}x{-(-30//cols)}','-frames:v',1,o/'hoja.jpg')
    run('ffmpeg','-nostdin','-v','error','-y','-t',4,'-i',v,'-vf',f'fps=5,scale={tw},tile={cols}x{-(-20//cols)}','-frames:v',1,o/'gancho.jpg')
    run('ffmpeg','-nostdin','-v','error','-y','-i',v,'-vn','-ac',2,'-ar',44100,o/'a.wav')
    if (o/'a.wav').exists():
        s=o/'htdemucs/a'
        if not (s/'vocals.wav').exists():
            er=run(sys.executable,'-m','demucs','--two-stems','vocals','-o',o,o/'a.wav')[1]
            if not (s/'vocals.wav').exists(): print(id,'DEMUCS',er[-600:])
        R['lufs']={'mezcla':lufs(o/'a.wav'),'voz':lufs(s/'vocals.wav'),'fondo':lufs(s/'no_vocals.wav')}
        y,sr=librosa.load(str(s/'no_vocals.wav'),sr=22050)
        tp,bt=librosa.beat.beat_track(y=y,sr=sr,units='time'); on=librosa.onset.onset_detect(y=y,sr=sr,units='time')
        R['bpm']=round(float(np.atleast_1d(tp)[0]),1)
        if len(bt) and ct:
            R['cortes_en_pulso']=round(float(np.mean([min(abs(bt-t))<0.08 for t in ct])),2)
            # referencia: cuantos instantes al azar caerian en pulso
            g=np.linspace(0,D,2000); R['azar_pulso']=round(float(np.mean([min(abs(bt-t))<0.08 for t in g])),2)
        if len(on) and ct:
            g=np.linspace(0,D,2000)
            R['cortes_con_ataque']=round(float(np.mean([min(abs(on-t))<0.08 for t in ct])),2); R['azar_ataque']=round(float(np.mean([min(abs(on-t))<0.08 for t in g])),2)
        rm=librosa.feature.rms(y=y,hop_length=sr)[0]; R['fondo_db_por_s']=[round(float(x)) for x in librosa.amplitude_to_db(rm,ref=1.0)]
    json.dump(R,open(o/'datos.json','w'),ensure_ascii=False,indent=1)
    print(json.dumps({k:x for k,x in R.items() if k not in('ocr',)},ensure_ascii=False),flush=True)
