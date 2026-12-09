import json,subprocess as sp,sys,os
B,P=sys.argv[1:3]; S=P+'/04_AUDIO/04_EFECTOS-DE-SONIDO/'
L=lambda n:(B+'/'+n)
# nombre, archivo, inicio_en_secuencia, recorte(ss,dur), pico dBFS, fade_out
I=[
 ("01 whoosh gancho","mixkit-whoosh-aire-suave-1489.mp3",1.00,(0,1.6),-14,.5),
 ("02 pop no te importa","mixkit-3005.mp3",1.05,(0,.18),-12,.05),
 ("03 whoosh corte confundido","mixkit-166.mp3",2.38,(0,.78),-15,.2),
 ("04 whoosh corte todos","mixkit-166.mp3",10.93,(0,.78),-15,.2),
 ("05 whoosh nubes","mixkit-1492.mp3",11.80,(0,1.2),-14,.4),
 ("06 pop nubes","mixkit-2364.mp3",12.00,(0,.5),-13,.25),
 ("07 pop multitud entra","mixkit-2358.mp3",22.90,(0,.48),-13,.2),
 ("08 click multitud sale","mixkit-2568.mp3",24.40,(0,.2),-14,.05),
 ("09 whoosh corte cada segundo","mixkit-166.mp3",23.37,(0,.78),-16,.2),
 ("10 whoosh corte algo nuevo","mixkit-166.mp3",25.62,(0,.78),-15,.2),
 ("11 whoosh corte aprender","mixkit-3120.mp3",29.03,(0,1.3),-12,.3),
 ("12 whoosh atas","mixkit-1465.mp3",35.85,(0,1.2),-14,.4),
 ("13 pop nudo","mixkit-2356.mp3",36.15,(0,.3),-12,.1),
 ("14 whoosh corte miedo","mixkit-166.mp3",38.80,(0,.78),-16,.2),
 ("15 click miedo","mixkit-1109.mp3",39.0,(0,.5),-15,.2),
 ("16 riser pregunta","mixkit-790.mp3",42.00,(0,2.55),-13,.1),
 ("17 pop huellas","mixkit-2358.mp3",44.53,(0,.48),-12,.2),
 ("18 click futuro","mixkit-3124.mp3",46.90,(0,.5),-14,.2),
 ("19 latido final","mixkit-impacto-latido-grave-498.mp3",46.85,(0,1.6),-12,.8)]
sfx=[]
for n,f,t,(ss,d),pk,fo in I:
    o=S+n+'.wav'
    if not os.path.exists(o):
        # pico a la meta, entrada de 5 ms, salida suave
        m=sp.run(['ffmpeg','-nostdin','-hide_banner','-ss',str(ss),'-t',str(d),'-i',L(f),'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mx=float([l for l in m.splitlines() if 'max_volume' in l][0].split(':')[1].split()[0])
        r=sp.run(['ffmpeg','-nostdin','-v','error','-ss',str(ss),'-t',str(d),'-i',L(f),'-af',f'volume={pk-mx:.2f}dB,afade=t=in:d=0.005,afade=t=out:st={max(0,d-fo):.3f}:d={fo},aresample=48000,aformat=channel_layouts=stereo','-c:a','pcm_s24le',o],capture_output=True,text=True)
        if r.returncode: sys.exit(r.stderr)
    sfx.append({"nombre":n,"archivo":o,"inicio":t,"dur":d,"db":0,"entrada":0,"salida":0,"pista":1+(len(sfx)%2)})
json.dump({"proyecto":P,"nombre":"cambiar-y-el-pasado_sfx_v2","fps":30,"duracion":47.77,"sfx":sfx},open('sfx_v2.json','w'),ensure_ascii=False,indent=1)
