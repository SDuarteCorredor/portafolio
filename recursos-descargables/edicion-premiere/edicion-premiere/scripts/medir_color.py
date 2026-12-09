#!/usr/bin/env python3
"""Mide el color de zonas de un cuadro (mediana, en %). Solo necesita ffmpeg.
Uso: medir_color.py archivo [--t segundos] nombre=x,y,ancho,alto ...
Ejemplo: medir_color.py toma.mov --t 12 pared=640,200,100,100 mejilla=905,255,30,30
Las coordenadas son pixeles del archivo original."""
import argparse, math, statistics, subprocess, sys

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument("archivo"); p.add_argument("--t", type=float, default=0); p.add_argument("zonas", nargs="+")
a = p.parse_args()
print(f"{'zona':14}{'R':>6}{'G':>6}{'B':>6}{'luz':>6}{'R-B':>6}{'ángulo':>8}")
for z in a.zonas:
    nombre, caja = z.split("="); x, y, w, h = map(int, caja.split(","))
    buscar = ["-ss", str(a.t)] if a.t else []
    r = subprocess.run(["ffmpeg", "-v", "error", *buscar, "-i", a.archivo, "-frames:v", "1", "-vf",
                        f"format=rgb24,crop={w}:{h}:{x}:{y}", "-f", "rawvideo", "-"], capture_output=True)
    if r.returncode or len(r.stdout) != w * h * 3:
        sys.exit(f"No se pudo leer {nombre}: {r.stderr.decode()[-300:]}")
    R, G, B = (statistics.median(r.stdout[i::3]) / 2.55 for i in range(3))
    L = .2126 * R + .7152 * G + .0722 * B
    cr, cb = (R - L) / 1.5748, (B - L) / 1.8556
    ang = f"{math.degrees(math.atan2(cr, cb)) % 360:.0f}°" if math.hypot(cr, cb) > 1 else "neutro"
    print(f"{nombre:14}{R:6.1f}{G:6.1f}{B:6.1f}{L:6.1f}{R - B:6.1f}{ang:>8}")
