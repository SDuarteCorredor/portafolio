#!/usr/bin/env python3
"""Revisa una carpeta de videos y deja, por cada uno: una hoja de cuadros, la transcripción con tiempos
y una fila en un inventario (CSV y JSONL). Sirve para estudiar referentes o para saber qué material
propio tienes antes de editar.

Uso:
    python investigar_reels.py CARPETA_DE_VIDEOS [CARPETA_DE_SALIDA] [--modelo small] [--idioma es]

Necesita ffmpeg y ffprobe en el sistema, y faster-whisper:
    pip install faster-whisper

Es reanudable: si se corta, vuelve a correrlo y sigue donde iba. No modifica ni mueve los videos.
Iván Santiago Duarte · ivansantiagoduarte.com/recursos/ · Licencia MIT
"""
import argparse, csv, json, os, subprocess, sys, time
from pathlib import Path

EXT = {".mp4", ".mov", ".m4v", ".webm", ".mkv"}

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument("videos", type=Path)
p.add_argument("salida", type=Path, nargs="?", default=Path("investigacion"))
p.add_argument("--modelo", default="small", help="tiny, base, small, medium o large-v3 (más grande = más lento y preciso)")
p.add_argument("--idioma", default="es")
p.add_argument("--cuadros", type=int, default=8, help="cuadros por hoja")
a = p.parse_args()

hojas = a.salida / "hojas"; textos = a.salida / "transcripciones"
hojas.mkdir(parents=True, exist_ok=True); textos.mkdir(parents=True, exist_ok=True)
jsonl = a.salida / "resultados.jsonl"

hechos = set()
if jsonl.exists():
    hechos = {json.loads(l)["archivo"] for l in jsonl.open(encoding="utf-8") if l.strip()}

videos = sorted(v for v in a.videos.rglob("*") if v.suffix.lower() in EXT)
pendientes = [v for v in videos if str(v.relative_to(a.videos)) not in hechos]
print(f"{len(videos)} videos, {len(pendientes)} por revisar", flush=True)
if not pendientes:
    sys.exit(0)

from faster_whisper import WhisperModel
modelo = WhisperModel(a.modelo, device="cpu", compute_type="int8")

def sondear(ruta):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(ruta)],
                       capture_output=True, text=True)
    return json.loads(r.stdout or "{}")

for v in pendientes:
    rel = str(v.relative_to(a.videos)); nombre = rel.replace(os.sep, "__").rsplit(".", 1)[0]
    t0 = time.time(); fila = {"archivo": rel}
    try:
        info = sondear(v)
        vs = [s for s in info.get("streams", []) if s["codec_type"] == "video"]
        au = [s for s in info.get("streams", []) if s["codec_type"] == "audio"]
        dur = float(info["format"]["duration"]); fila["duracion_s"] = round(dur, 1)
        if vs:
            w, h = vs[0]["width"], vs[0]["height"]
            rot = 0
            for sd in vs[0].get("side_data_list", []):
                if "rotation" in sd:
                    rot = abs(int(sd["rotation"]))
            if rot in (90, 270):
                w, h = h, w
            fila.update(ancho=w, alto=h, orientacion="vertical" if h > w else "horizontal",
                        fps=vs[0].get("avg_frame_rate"))
            fps = a.cuadros / max(dur, 0.1)
            cols = 4; filas = max(1, -(-a.cuadros // cols))
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(v), "-vf",
                            f"fps={fps},scale=320:-2,tile={cols}x{filas}", "-frames:v", "1",
                            str(hojas / f"{nombre}.jpg")], check=False)
        fila["tiene_audio"] = bool(au)
        if au:
            wav = a.salida / f"_tmp_{os.getpid()}.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(v), "-vn", "-ac", "1", "-ar", "16000", str(wav)],
                           check=True)
            segs, _ = modelo.transcribe(str(wav), language=a.idioma, vad_filter=True, beam_size=1)
            segs = [(round(s.start, 1), round(s.end, 1), s.text.strip()) for s in segs]
            wav.unlink(missing_ok=True)
            fila["habla_s"] = round(sum(e - s for s, e, _ in segs), 1)
            fila["habla_pct"] = round(100 * fila["habla_s"] / max(dur, 0.1))
            fila["texto"] = " ".join(t for *_, t in segs)
            with (textos / f"{nombre}.txt").open("w", encoding="utf-8") as fh:
                for s, e, t in segs:
                    fh.write(f"[{s:>6}-{e:>6}] {t}\n")
    except Exception as ex:
        fila["error"] = str(ex)
    fila["segundos_proceso"] = round(time.time() - t0, 1)
    with jsonl.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(fila, ensure_ascii=False) + "\n")
    print(rel, fila.get("duracion_s"), fila.get("orientacion"), fila.get("habla_s"), flush=True)

# Inventario en CSV para abrir en Sheets o Excel
filas = [json.loads(l) for l in jsonl.open(encoding="utf-8") if l.strip()]
campos = ["archivo", "duracion_s", "orientacion", "ancho", "alto", "fps", "tiene_audio", "habla_s", "habla_pct", "texto", "error"]
with (a.salida / "inventario.csv").open("w", newline="", encoding="utf-8") as fh:
    w = csv.DictWriter(fh, fieldnames=campos, extrasaction="ignore"); w.writeheader(); w.writerows(filas)
print("Listo:", a.salida / "inventario.csv")
