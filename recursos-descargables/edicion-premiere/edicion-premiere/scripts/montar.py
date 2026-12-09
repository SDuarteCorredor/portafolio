#!/usr/bin/env python3
"""Crea una secuencia editable para Premiere (XML), subtitulos SRT y voz limpia a partir de un plan.json.
Uso: montar.py plan.json [previa.mp4]   Formato del plan: references/montaje.md
No modifica los originales ni sobrescribe salidas existentes (usa otra version)."""
import sys,json,os,re,subprocess as sp
from urllib.parse import quote
from xml.sax.saxutils import escape as X
pl=json.load(open(sys.argv[1])); P=os.path.expanduser(pl['proyecto']); FPS=pl.get('fps',30); W,H=pl['ancho'],pl['alto']
src=os.path.join(P,pl['video']); N=pl['nombre']; C=pl['clips']; A=pl.get('apoyos',[])
def ff(*a):
    r=sp.run(['ffmpeg','-nostdin','-hide_banner',*map(str,a)],capture_output=True,text=True)
    if r.returncode: sys.exit(r.stderr[-1500:])
    return r.stderr
fr=lambda t:round(t*FPS)
def medidas(f):
    s=json.loads(sp.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,nb_frames','-of','json',f],capture_output=True,text=True).stdout)['streams'][0]
    return s['width'],s['height'],int(s.get('nb_frames') or 1)
sw,sh,nf=medidas(src)
for s_,e_,x_ in pl.get('subtitulos',[]):
    if not any(fr(c['in'])/FPS-.05<=s_<fr(c['out'])/FPS for c in C): sys.exit(f'Subtitulo fuera de los clips: {s_} {x_}')
xml=os.path.join(P,'01_PROYECTO',N+'.xml'); srt=os.path.join(P,'01_PROYECTO',N+'.srt')
voz=os.path.join(P,pl['voz']) if pl.get('voz') else os.path.join(P,'04_AUDIO/03_VOZ',N+'_voz-limpia.wav')
for f in [xml]+([srt] if pl.get('subtitulos') else [])+([] if pl.get('voz') else [voz]):
    if os.path.exists(f): sys.exit('Ya existe: '+f)
# --- voz: ganancia medida solo en lo que se usa
if not pl.get('voz'):
    base="highpass=f=80,afftdn=nr=10:nf=-50:tn=1,acompressor=threshold=-32dB:ratio=2.5:attack=8:release=120"
    g=f"[0:a]{base},asplit={len(C)}"+''.join(f'[s{i}]' for i in range(len(C)))+';'+''.join(f"[s{i}]atrim={c['in']}:{c['out']},asetpts=N/SR/TB[t{i}];" for i,c in enumerate(C))+''.join(f'[t{i}]' for i in range(len(C)))+f"concat=n={len(C)}:v=0:a=1,ebur128"
    I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',ff('-i',src,'-filter_complex',g,'-f','null','-'))[-1]); gain=-14-I
    ff('-v','error','-i',src,'-vn','-af',f"{base},volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.8:level=false:attack=2:release=60,aresample=48000",'-c:a','pcm_s24le',voz)
    print('ganancia',round(gain,1))
# --- XML
rate=f'<rate><timebase>{FPS}</timebase><ntsc>FALSE</ntsc></rate>'
url=lambda p:'file://localhost'+quote(p)
def video(w,h): return f'<video><samplecharacteristics>{rate}<width>{w}</width><height>{h}</height><pixelaspectratio>square</pixelaspectratio></samplecharacteristics></video>'
def audio(b): return f'<audio><samplecharacteristics><depth>{b}</depth><samplerate>48000</samplerate></samplecharacteristics><channelcount>2</channelcount></audio>'
def archivo(k,p,d,m): return f'<file id="{k}"><name>{X(os.path.basename(p))}</name><pathurl>{url(p)}</pathurl>{rate}<duration>{d}</duration><media>{m}</media></file>'
F_={'fv':archivo('fv',src,nf,video(sw,sh)+audio(16)),'fa':archivo('fa',voz,nf,audio(24))}
seen=set()
# Premiere baja 3 dB al poner cada canal en una pista estereo: se compensa en el clip
NIVEL=f'<filter><effect><name>Audio Levels</name><effectid>audiolevels</effectid><effectcategory>audiolevels</effectcategory><effecttype>audiolevels</effecttype><mediatype>audio</mediatype><parameter><parameterid>level</parameterid><name>Level</name><valuemin>0</valuemin><valuemax>3.98107</valuemax><value>{10**(pl.get("voz_db",3)/20):.5f}</value></parameter></effect></filter>'
def F(k):
    if k in seen: return f'<file id="{k}"/>'
    seen.add(k); return F_[k]
def param(i,n,lim,ks,val):
    """ks: [(cuadro del medio, valor)]. Un solo valor = fijo; varios = fotogramas clave."""
    if len(ks)==1: return f'<parameter><parameterid>{i}</parameterid><name>{n}</name>{lim}<value>{val(ks[0][1])}</value></parameter>'
    return f'<parameter><parameterid>{i}</parameterid><name>{n}</name>{lim}<value>{val(ks[0][1])}</value>'+''.join(f'<keyframe><when>{t}</when><value>{val(v)}</value></keyframe>' for t,v in ks)+'<interpolation><name>FCPCurve</name></interpolation></parameter>'
def mover(ks,w,h):
    """ks: [(cuadro, escala, centro x, centro y)]"""
    return '<filter><effect><name>Basic Motion</name><effectid>basic</effectid><effectcategory>motion</effectcategory><effecttype>motion</effecttype><mediatype>video</mediatype>'+\
      param('scale','Scale','<valuemin>0</valuemin><valuemax>1000</valuemax>',[(t,k) for t,k,_,_ in ks],lambda k:f'{k*100:g}')+\
      param('center','Center','',[(t,(x,y)) for t,_,x,y in ks],lambda v:f'<horiz>{(v[0]-W/2)/w:.5f}</horiz><vert>{(v[1]-H/2)/h:.5f}</vert>')+'</effect></filter>'
def opacidad(ks): return '<filter><effect><name>Opacity</name><effectid>opacity</effectid><effectcategory>motion</effectcategory><effecttype>motion</effecttype><mediatype>video</mediatype>'+param('opacity','opacity','<valuemin>0</valuemin><valuemax>100</valuemax>',ks,lambda v:f'{v:g}')+'</effect></filter>'
CURVA={'suave':lambda u:u*u*(3-2*u),'acelera':lambda u:u*u*u,'frena':lambda u:1-(1-u)**3,'lineal':lambda u:u}
def curvar(ks,modos):
    """Premiere importa los fotogramas clave del XML como lineales: la curva se escribe con unos pocos puntos intermedios."""
    o=[ks[0]]
    for p,q,m in zip(ks,ks[1:],modos):
        d=q[0]-p[0]; n=1 if m=='lineal' else max(1,min(8,d//2))
        for i in range(1,n+1):
            f=p[0]+round(d*i/n); u=CURVA[m]((f-p[0])/d); o.append((f,*(a+(b-a)*u for a,b in zip(p[1:],q[1:]))))
    return o
def encuadre(c,e,d):
    k=e/100; ox,oy=c.get('ojos',pl['ojos']); px=d[0]-k*(ox-sw/2); py=d[1]-k*(oy-sh/2)
    return k,min(max(px,W-k*sw/2),k*sw/2),min(max(py,H-k*sh/2),k*sh/2)   # nunca deja borde vacio
t=0;v=[];a=[[],[],[],[]];mk=[];capas=[]
for i,c in enumerate(C):
    i0,o0=fr(c['in']),fr(c['out']); d=o0-i0; D0=[W/2,H*.3]
    cam=c.get('camara') or [[0,c.get('escala',100),c.get('destino',D0)]]
    ks=curvar([(i0+fr(x[0]),*encuadre(c,x[1],x[2])) for x in cam],[x[3] if len(x)>3 else 'suave' for x in cam[1:]])
    h1=C[i-1].get('fundir',0)//2 if i else 0; h2=c.get('fundir',0)//2 if i<len(C)-1 else 0   # cuadros extra para la disolvencia
    vi=len(v)+1
    links=''.join(f'<link><linkclipref>{p}{i}</linkclipref><mediatype>{m}</mediatype><trackindex>{n}</trackindex><clipindex>{i+1}</clipindex></link>' for p,m,n in(('v','video',1),('a0_','audio',1),('a1_','audio',2),('a2_','audio',3),('a3_','audio',4)))
    cab=lambda x,y,s,e:f'<name>{X(c["nombre"])}</name><duration>{nf}</duration>{rate}<in>{x}</in><out>{y}</out><start>{s}</start><end>{e}</end>'
    v.append(f'<clipitem id="v{i}"><masterclipid>mv</masterclipid>{cab(i0-h1,o0+h2,-1 if h1 else t,-1 if h2 else t+d)}<enabled>TRUE</enabled>{F("fv")}{mover(ks,sw,sh)}{links}</clipitem>')
    if h2: v.append(f'<transitionitem><start>{t+d-h2}</start><end>{t+d+h2}</end><alignment>center</alignment>{rate}<effect><name>Cross Dissolve</name><effectid>Cross Dissolve</effectid><effectcategory>Dissolve</effectcategory><effecttype>transition</effecttype><mediatype>video</mediatype><wipecode>0</wipecode><wipeaccuracy>100</wipeaccuracy><startratio>0</startratio><endratio>1</endratio><reverse>FALSE</reverse></effect></transitionitem>')
    for n in range(4):
        limpia=n<2
        a[n].append(f'''<clipitem id="a{n}_{i}"><masterclipid>{'ma' if limpia else 'mv'}</masterclipid>{cab(i0,o0,t,t+d)}<enabled>{'TRUE' if limpia else 'FALSE'}</enabled>{F('fa' if limpia else 'fv')}{NIVEL if limpia else ''}<sourcetrack><mediatype>audio</mediatype><trackindex>{n%2+1}</trackindex></sourcetrack>{links}</clipitem>''')
    if c.get('marca'): mk.append(f'<marker><name>{X(c["marca"])}</name><comment></comment><in>{t}</in><out>-1</out></marker>')
    capas.append(dict(f=0,s=t-h1,e=t+d+h2,off=i0-t,w=sw,h=sh,ks=[(q-i0+t,k,x,y) for q,k,x,y in ks],ent=2*h1,sal=0))
    c['t0']=t/FPS; t+=d
# --- apoyos: pista 1 = video principal, pista 2 = libre para la capa de ajuste, desde la 3 = imagenes
pistas={}; fotos=[]
for j,q in enumerate(A):
    f=os.path.join(P,q['archivo']); w,h,_=medidas(f); fotos.append(f); s,e=fr(q['inicio']),fr(q['fin']); n=e-s; full=q.get('tipo')=='completo'
    if full:
        cx,cy=q.get('foco',[.5,.5]); k=max(W/w,H/h,W/(2*w*min(cx,1-cx)))*q.get('escala',100)/100   # el foco queda centrado en x
        def cen(z): return min(max(W/2-(cx-.5)*w*z,W-z*w/2),z*w/2),min(max(H/2-(cy-.5)*h*z,H-z*h/2),z*h/2)
        ent,sal=q.get('entrada',3),q.get('salida',3)
        if 'empuje' in q: zs=[(0,1),(n,q['empuje'])]; mo=['lineal']          # empuje lento
        else: u=q.get('fuerza',1); zs=[(0,1),(min(10,n//3),1+.2*u),(n-min(8,n//3),1+.26*u),(n,1.29+.26*u)]; mo=['frena','lineal','acelera']   # zoom que atraviesa la imagen
        ks=curvar([(f,k*z,*cen(k*z)) for f,z in zs],mo)
    else:
        k=q['ancho']/w; cx,cy=q['centro']; ent,sal=q.get('entrada',5),q.get('salida',6)
        ks=[(0,k,cx,cy),(n,k,cx,cy)] if q.get('fijo') else curvar([(0,k*.78,cx,cy+20),(9,k,cx,cy),(n,k*1.035,cx,cy)],['frena','lineal'])
    op=([(0,0),(ent,100)] if ent else [(0,100)])+([(n-sal,100),(n,0)] if sal else []); m=f'i{j}'
    F_[m]=archivo(m,f,n+1,video(w,h))
    pistas.setdefault(q.get('pista',3),[]).append((s,f'<clipitem id="{m}c"><masterclipid>m{m}</masterclipid><name>{X(q.get("nombre",os.path.basename(f)))}</name><duration>{n+1}</duration>{rate}<in>0</in><out>{n}</out><start>{s}</start><end>{e}</end><enabled>TRUE</enabled><stillframe>TRUE</stillframe>{F(m)}{mover(ks,w,h)}{opacidad(op)}</clipitem>'))
    capas.append(dict(f=j+2,s=s,e=e,off=0,w=w,h=h,ks=[(x+s,*r) for x,*r in ks],ent=ent,sal=sal))
vt=f'<track>{"".join(v)}</track>'+''.join('<track>'+''.join(x for _,x in sorted(pistas.get(n,[])))+'</track>' for n in range(2,max(pistas,default=1)+1))
sm=f'<samplecharacteristics>{rate}<width>{W}</width><height>{H}</height><pixelaspectratio>square</pixelaspectratio><fielddominance>none</fielddominance></samplecharacteristics>'
tr=''.join(f'<track currentExplodedTrackIndex="{n%2}" totalExplodedTrackCount="2" premiereTrackType="Stereo"><outputchannelindex>{n%2+1}</outputchannelindex>{"".join(a[n])}</track>' for n in range(4))
open(xml,'w').write(f'''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE xmeml><xmeml version="4"><sequence id="s1"><name>{X(N)}</name><duration>{t}</duration>{rate}<timecode>{rate}<string>00:00:00:00</string><frame>0</frame><displayformat>NDF</displayformat></timecode><media><video><format>{sm}</format>{vt}</video><audio><numOutputChannels>2</numOutputChannels><format><samplecharacteristics><depth>16</depth><samplerate>48000</samplerate></samplecharacteristics></format>{tr}</audio></media>{"".join(mk)}</sequence></xmeml>''')
# --- SRT: cada subtitulo trae [inicio,fin,texto] en tiempo de la toma
def ts(s): m=round(s*1000); return f'{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02},{m%1000:03}'
L=[]
for s,e,x in pl.get('subtitulos',[]):
    c=next((c for c in C if fr(c['in'])/FPS-.05<=s<fr(c['out'])/FPS),None)
    if c is None: sys.exit(f'Subtitulo fuera de los clips: {s} {x}')
    L.append([c['t0']+s-fr(c['in'])/FPS, c['t0']+e-fr(c['in'])/FPS, x])
for p,q in zip(L,L[1:]):
    if q[0]-p[1]<.25: p[1]=q[0]
if L: open(srt,'w').write('\n'.join(f'{n}\n{ts(s)} --> {ts(e)}\n{x}\n' for n,(s,e,x) in enumerate(L,1)))
print('duracion',round(t/FPS,2),'cuadros',t)
# --- vista previa a media resolucion (mismo movimiento que el XML; sin color ni subtitulos)
if len(sys.argv)>2:
    R=.5
    def expr(ks,j):
        e=f'{ks[-1][j]:.5f}'
        for p,q in reversed(list(zip(ks,ks[1:]))):
            u=f'clip((n-{p[0]})/{max(q[0]-p[0],1)},0,1)'
            e=f'if(lt(n,{q[0]}),{p[j]:.5f}+({q[j]-p[j]:.5f})*{u},{e})'
        return e
    g=f'color=black:s={round(W*R)}x{round(H*R)}:r={FPS}:d={t/FPS}[b0];'; nv=len(C)
    g+=f'[0:v]fps={FPS},split={nv}'+''.join(f'[o{i}]' for i in range(nv))+';'
    for i,c in enumerate(capas):
        d=c['e']-c['s']; ent=f"[o{i}]trim=start_frame={c['s']+c['off']}:end_frame={c['e']+c['off']}," if i<nv else f"[{c['f']}:v]trim=end_frame={d},"
        ks=[(x-c['s'],*r) for x,*r in c['ks']]; ko=c['ks']
        z=expr(ks,1); fa=(f",fade=in:0:{c['ent']}:alpha=1" if c['ent'] else '')+(f",fade=out:{d-c['sal']}:{c['sal']}:alpha=1" if c['sal'] else '')
        g+=f"{ent}setpts=N/{FPS}/TB,format=yuva420p,scale=w='2*round({c['w']*R/2}*({z}))':h='2*round({c['h']*R/2}*({z}))':eval=frame{fa},setpts=PTS+{c['s']}/{FPS}/TB[c{i}];"
        g+=f"[b{i}][c{i}]overlay=x='({expr(ko,2)})*{R}-w/2':y='({expr(ko,3)})*{R}-h/2':eval=frame:eof_action=pass[b{i+1}];"
    for i,c in enumerate(C): g+=f"[1:a]atrim={fr(c['in'])/FPS}:{fr(c['out'])/FPS},asetpts=PTS-STARTPTS[a{i}];"
    g+=''.join(f'[a{i}]' for i in range(nv))+f'concat=n={nv}:v=0:a=1[a]'
    inp=[]
    for f in fotos: inp+=['-loop','1','-framerate',FPS,'-i',f]
    ff('-v','error','-y','-i',src,'-i',voz,*inp,'-filter_complex',g,'-map',f'[b{len(capas)}]','-map','[a]','-t',t/FPS,'-c:v','libx264','-crf',18,'-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k',sys.argv[2])
