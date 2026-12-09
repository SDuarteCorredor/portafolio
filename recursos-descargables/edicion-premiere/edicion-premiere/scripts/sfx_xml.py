#!/usr/bin/env python3
"""Crea una secuencia de Premiere (XML) solo con efectos de sonido, para copiarlos a la secuencia principal.
Uso: sfx_xml.py sfx.json [mezcla.wav voz.wav]
sfx.json: {"proyecto","nombre","fps":30,"duracion":47.77,"sfx":[{"nombre","archivo","inicio","dur","db","entrada","salida","pista":1}]}
 - archivo: ruta absoluta; inicio y dur en segundos de la SECUENCIA; db: ganancia (la compensacion de +3 dB de Premiere se suma sola).
 - pista 1 = A1/A2, pista 2 = A3/A4 ... Los que se solapan van en pistas distintas. Siempre desde el inicio del archivo (in=0).
 - Si pasas mezcla.wav y voz.wav, tambien arma una mezcla de prueba (sin la compensacion de Premiere).
No sobrescribe: cambia 'nombre' para otra version."""
import sys,json,os,subprocess as sp
from urllib.parse import quote
from xml.sax.saxutils import escape as X
pl=json.load(open(sys.argv[1])); P=os.path.expanduser(pl['proyecto']); FPS=pl.get('fps',30); N=pl['nombre']
fr=lambda t:round(t*FPS); rate=f'<rate><timebase>{FPS}</timebase><ntsc>FALSE</ntsc></rate>'
xml=os.path.join(P,'01_PROYECTO',N+'.xml')
if os.path.exists(xml): sys.exit('Ya existe: '+xml)
def dur(f): return float(sp.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def nivel(g,n,fi,fo):
    """Nivel con fundidos como fotogramas clave (valor lineal; 0 = silencio)."""
    L=lambda d:0 if d is None else min(3.98107,10**(d/20))
    pts=[(0,None if fi else g)]+([(fi,g)] if fi else [])+([(n-fo,g),(n,None)] if fo else [])
    ks=''.join(f'<keyframe><when>{t}</when><value>{L(x):.5f}</value></keyframe>' for t,x in pts) if len(pts)>1 else ''
    it='<interpolation><name>FCPCurve</name></interpolation>' if ks else ''
    return f'<filter><effect><name>Audio Levels</name><effectid>audiolevels</effectid><effectcategory>audiolevels</effectcategory><effecttype>audiolevels</effecttype><mediatype>audio</mediatype><parameter><parameterid>level</parameterid><name>Level</name><valuemin>0</valuemin><valuemax>3.98107</valuemax><value>{L(pts[0][1]):.5f}</value>{ks}{it}</parameter></effect></filter>'
pistas={}; seen=set(); k=0
for q in pl['sfx']:
    f=os.path.expanduser(q['archivo']); d=dur(f); s=fr(q['inicio']); n=min(fr(q['dur']),int(d*FPS)); fi=fr(q.get('entrada',.1)); fo=fr(q.get('salida',.15)); g=q['db']+3
    fid=f'f{abs(hash(f))%10**6}'
    for c in range(2):
        arch='<file id="%s"/>'%fid if fid in seen else f'<file id="{fid}"><name>{X(os.path.basename(f))}</name><pathurl>file://localhost{quote(f)}</pathurl>{rate}<duration>{int(d*FPS)+1}</duration><media><audio><samplecharacteristics><depth>16</depth><samplerate>44100</samplerate></samplecharacteristics><channelcount>2</channelcount></audio></media></file>'
        seen.add(fid); k+=1
        pistas.setdefault(2*(q.get('pista',1)-1)+c,[]).append((s,f'<clipitem id="s{k}"><masterclipid>m{fid}</masterclipid><name>{X(q["nombre"])}</name><duration>{int(d*FPS)+1}</duration>{rate}<in>0</in><out>{n}</out><start>{s}</start><end>{s+n}</end><enabled>TRUE</enabled>{arch}{nivel(g,n,fi,fo)}<sourcetrack><mediatype>audio</mediatype><trackindex>{c+1}</trackindex></sourcetrack></clipitem>'))
T=fr(pl['duracion']); nt=(max(pistas)+1)
tr=''.join(f'<track currentExplodedTrackIndex="{i%2}" totalExplodedTrackCount="2" premiereTrackType="Stereo"><outputchannelindex>{i%2+1}</outputchannelindex>{"".join(x for _,x in sorted(pistas.get(i,[])))}</track>' for i in range(nt))
open(xml,'w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE xmeml><xmeml version="4"><sequence id="s1"><name>{X(N)}</name><duration>{T}</duration>{rate}<timecode>{rate}<string>00:00:00:00</string><frame>0</frame><displayformat>NDF</displayformat></timecode><media><video><format><samplecharacteristics>{rate}<width>1440</width><height>1080</height><pixelaspectratio>square</pixelaspectratio></samplecharacteristics></format><track></track></video><audio><numOutputChannels>2</numOutputChannels><format><samplecharacteristics><depth>16</depth><samplerate>48000</samplerate></samplecharacteristics></format>{tr}</audio></media></sequence></xmeml>')
print('XML',xml)
if len(sys.argv)>3:   # mezcla de prueba: voz + efectos
    inp=['-i',sys.argv[3]]; g='';
    for i,q in enumerate(pl['sfx']):
        n=q['dur']; fi=q.get('entrada',.1); fo=q.get('salida',.15); ms=int(q['inicio']*1000)
        inp+=['-i',os.path.expanduser(q['archivo'])]
        g+=f"[{i+1}:a]atrim=0:{n},asetpts=N/SR/TB,volume={q['db']}dB,afade=t=in:d={fi},afade=t=out:st={max(0,n-fo)}:d={fo},aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[e{i}];"
    g+='[0:a]aformat=channel_layouts=stereo[v];[v]'+''.join(f'[e{i}]' for i in range(len(pl['sfx'])))+f"amix=inputs={len(pl['sfx'])+1}:normalize=0:duration=first[o]"
    r=sp.run(['ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',g,'-map','[o]',sys.argv[2]],capture_output=True,text=True); print(r.stderr[-800:] or 'mezcla',sys.argv[2])
