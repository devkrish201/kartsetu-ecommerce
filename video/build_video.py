"""Assemble KartSetu promo: 9 real screenshots -> 45s 1080p MP4 with zoom-pan,
captions, and a generated SFX/music track (whoosh on cuts, click on captions, pad music)."""
import math, random, struct, subprocess, wave
from pathlib import Path

ROOT = Path(__file__).parent
SHOTS = ROOT / 'shots'
SEGS = ROOT / 'segments'
SEGS.mkdir(exist_ok=True)
OUT = ROOT / 'out'; OUT.mkdir(exist_ok=True)
FONT = 'C\\:/Windows/Fonts/arialbd.ttf'
SEG_LEN = 5.0
SEGMENTS = [
    ('s1-landing.png',  'KartSetu - Sell on every channel, run it from one place', 'in'),
    ('s2-features.png', 'Everything a seller does daily, in one place', 'panR'),
    ('s3-dashboard.png','Dashboard - revenue, orders, goal and channel mix at a glance', 'in'),
    ('s4-drawer.png',   'Click any order - the full story in one drawer', 'panL'),
    ('s5-ship.png',     'Ship order - label, AWB and buyer update in seconds', 'in'),
    ('s6-finance.png',  'Finance - every rupee reconciles', 'panR'),
    ('s7-analytics.png','Analytics - funnel leaks and channels at a glance', 'in'),
    ('s8-dark.png',     'Dark mode - same speed, easy on the eyes', 'panL'),
    ('s9-pricing.png',  'Start free - 14 days, no card needed', 'in'),
]

def zoom_expr(mode):
    if mode == 'panR':
        return "z='min(zoom+0.0011,1.16)':x='(iw-iw/zoom)*(on/150)':y='ih/2-(ih/zoom/2)'"
    if mode == 'panL':
        return "z='min(zoom+0.0011,1.16)':x='(iw-iw/zoom)*(1-on/150)':y='ih/2-(ih/zoom/2)'"
    return "z='min(zoom+0.0011,1.16)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"

seg_files = []
for idx, (img, title, mode) in enumerate(SEGMENTS, 1):
    seg = SEGS / f'seg{idx}.mp4'
    last = idx == len(SEGMENTS)
    fade_out = 'fade=t=out:st=4.0:d=1.0' if last else 'fade=t=out:st=4.55:d=0.45'
    vf = (
        "scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,"
        f"zoompan={zoom_expr(mode)}:d=150:s=1920x1080:fps=30,"
        f"drawtext=fontfile='{FONT}':text='{title}':fontsize=40:fontcolor=white:"
        "box=1:boxcolor=black@0.55:boxborderw=16:x=(w-text_w)/2:y=h-100:enable='between(t,0.35,4.3)',"
        f"fade=t=in:st=0:d=0.45,{fade_out},format=yuv420p"
    )
    cmd = ['ffmpeg', '-y', '-v', 'error', '-i', str(SHOTS / img), '-filter_complex', f"[0:v]{vf}[v]",
           '-map', '[v]', '-frames:v', '150', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', str(seg)]
    print(f'[{idx}/9] {title[:48]}')
    subprocess.run(cmd, check=True)
    seg_files.append(seg)

concat_list = ROOT / 'concat.txt'
concat_list.write_text(''.join(f"file '{s.as_posix()}'\n" for s in seg_files), encoding='utf-8')
video_only = SEGS / 'video-only.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(concat_list),
                '-c', 'copy', str(video_only)], check=True)

# ---------- SFX / music track (pure python synthesis) ----------
SR = 44100
DUR = SEG_LEN * len(SEGMENTS)
N = int(SR * DUR)
CHORDS = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [261.63, 329.63, 392.0], [196.0, 246.94, 293.66]]
random.seed(7)
samples = [0.0] * N

def add_pad():
    for n in range(N):
        t = n / SR
        seg = int(t // SEG_LEN) % len(CHORDS)
        nxt = (seg + 1) % len(CHORDS)
        local = t % SEG_LEN
        blend = 0.0
        if local > SEG_LEN - 0.9:
            blend = (local - (SEG_LEN - 0.9)) / 0.9
        val = 0.0
        for f in CHORDS[seg]:
            val += math.sin(2 * math.pi * f * t) * (1 - blend)
        if blend > 0:
            for f in CHORDS[nxt]:
                val += math.sin(2 * math.pi * f * t) * blend
        trem = 0.9 + 0.1 * math.sin(2 * math.pi * 0.13 * t)
        samples[n] += val / 3 * 0.16 * trem

def add_whoosh(at):
    dur = 0.55; start = int((at - dur / 2) * SR); lp = 0.0
    for k in range(int(dur * SR)):
        n = start + k
        if n < 0 or n >= N: continue
        p = k / (dur * SR)
        env = math.sin(math.pi * p) ** 2
        alpha = 0.04 + 0.5 * env
        lp += alpha * (random.uniform(-1, 1) - lp)
        samples[n] += lp * env * 0.55

def add_click(at):
    dur = 0.09; start = int(at * SR)
    for k in range(int(dur * SR)):
        n = start + k
        if n >= N: break
        t = k / SR
        f = 1650 * math.exp(-t * 60) + 700
        samples[n] += math.sin(2 * math.pi * f * t) * math.exp(-t * 55) * 0.4
        samples[n] += random.uniform(-1, 1) * math.exp(-t * 120) * 0.12

def add_ding(at):
    start = int(at * SR)
    for k in range(int(1.4 * SR)):
        n = start + k
        if n >= N: break
        t = k / SR
        samples[n] += (math.sin(2 * math.pi * 880 * t) * 0.20 + math.sin(2 * math.pi * 1318 * t) * 0.08) * math.exp(-t * 2.2)

add_pad()
for i in range(1, len(SEGMENTS)):
    add_whoosh(i * SEG_LEN - 0.1)
for i in range(len(SEGMENTS)):
    add_click(i * SEG_LEN + 0.35)
add_ding(DUR - 2.2)
# soft clip + write wav
wav_path = ROOT / 'audio-track.wav'
with wave.open(str(wav_path), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    frames = bytearray()
    for s in samples:
        s = math.tanh(s)
        frames += struct.pack('<h', int(s * 30000))
    w.writeframes(bytes(frames))
print('audio track written', DUR, 's')

final = OUT / 'kartsetu-promo.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(video_only), '-i', str(wav_path),
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', str(final)], check=True)
print('FINAL:', final)
