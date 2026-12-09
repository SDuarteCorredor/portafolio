# Uso, desde la carpeta de trabajo: transcribir.py ID...   Lee videos/ID.mp4 y escribe analisis/ID.voz.json
import sys,json,os
os.makedirs("analisis",exist_ok=True)
from faster_whisper import WhisperModel
m=WhisperModel('medium',device='cpu',compute_type='int8')
for id in [i for i in sys.argv[1:] if not os.path.exists(f"analisis/{i}.voz.json")]:
    s,i=m.transcribe(f'videos/{id}.mp4',word_timestamps=True,vad_filter=True)
    S=[{'a':round(x.start,2),'b':round(x.end,2),'t':x.text.strip(),'w':[[round(w.start,2),round(w.end,2),w.word] for w in x.words]} for x in s]
    json.dump({'lang':i.language,'seg':S},open(f'analisis/{id}.voz.json','w'),ensure_ascii=False)
    print('##',id,i.language,round(i.duration,1));[print(x['a'],x['t']) for x in S]; sys.stdout.flush()
