#!/usr/bin/env python3
"""Lleva una foto de apoyo a los negros, blancos y saturacion del video ya coloreado.
Uso: igualar_foto.py video.mp4 "t1,t2,t3" foto.jpg salida.jpg [x0,y0,x1,y1 recorte en fracciones] [saturacion maxima] [gamma: mas de 1 oscurece]
El video debe ser una prueba exportada de Premiere con color; los tiempos, cuadros donde solo sale la persona. Necesita numpy."""
import sys,json,os,subprocess as sp,numpy as np
vid,ts,foto,out=sys.argv[1:5]; rec=[float(x) for x in (sys.argv[5] if len(sys.argv)>5 else '0,0,1,1').split(',')]; tope=float(sys.argv[6]) if len(sys.argv)>6 else .10; gam=float(sys.argv[7]) if len(sys.argv)>7 else 1
if os.path.exists(out): sys.exit('Ya existe: '+out)
Y=np.array([.2126,.7152,.0722],np.float32)
def leer(f,w,h,*a): return np.frombuffer(sp.run(['ffmpeg','-v','error',*a,'-i',f,'-frames:v','1','-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout,np.uint8).reshape(h,w,3).astype(np.float32)/255
v=np.concatenate([leer(vid,480,360,'-ss',t)[:280].reshape(-1,3) for t in ts.split(',')])   # sin la franja de subtitulos
n0,b0=np.percentile(v@Y,[1,99])
w,h=map(int,sp.run(['ffprobe','-v','error','-show_entries','stream=width,height','-of','csv=p=0',foto],capture_output=True,text=True).stdout.strip().split(',')[:2])
x=leer(foto,w,h)[int(rec[1]*h):int(rec[3]*h),int(rec[0]*w):int(rec[2]*w)]
y=x@Y; n,b=np.percentile(y,[1,99.5]); x=np.clip((x-n)/(b-n),0,1.1)**gam*(b0-n0)+n0; y=(x@Y)[...,None]
s=float((x.max(2)-x.min(2)).mean()); sv=float((v.max(1)-v.min(1)).mean()); k=min(.6,max(sv,tope*.6)/max(s,1e-6))
x=np.clip(y+(x-y)*k,n0*.5,min(b0+.05,1)); hh,ww=x.shape[:2]
sp.run(['ffmpeg','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{ww}x{hh}','-i','-','-q:v','1','-pix_fmt','yuvj444p',out],input=(x*255+.5).astype(np.uint8).tobytes(),check=True)
print(os.path.basename(out),f'{ww}x{hh} negros {n:.2f}>{n0:.2f} blancos {b:.2f}>{b0:.2f} color x{k:.2f}')
