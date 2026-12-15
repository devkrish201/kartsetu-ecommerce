# KartSetu Promo Video — shot list, SFX cues, rebuild

**Final file:** `out/kartsetu-promo.mp4` — 1920×1080, 30fps, **45.0s**, H.264 + AAC, ~16MB.
Built from **real screenshots of the running app** (Playwright, actual clicks), assembled with
`build_video.py` (ffmpeg zoompan push-ins/pans + burned captions + generated SFX/music track).
Style follows current SaaS-demo practice: zoom in on the action, zoom back out, captions on every scene.

## Folder
```
video/
  build_video.py        # regenerates audio + re-renders everything (run from project root: py video\build_video.py)
  audio-track.wav       # generated master track (pad + whooshes + clicks + ding)
  shots/                # s1..s9 real UI captures (1440x810)
  segments/             # per-scene 5s clips + concat list
  out/kartsetu-promo.mp4
  check-02/17/32.png    # verification frames pulled from the final MP4
```

## Shot list (5s each, transitions at every 5s mark)
| t | Scene (real click that produced it) | Camera | On-screen caption |
|---|---|---|---|
| 0:00 | Landing hero (page load) | slow push-in | KartSetu - Sell on every channel, run it from one place |
| 0:05 | Landing features (scroll) | pan right | Everything a seller does daily, in one place |
| 0:10 | Dashboard (clicked "Open the live demo") | push-in | Dashboard - revenue, orders, goal and channel mix at a glance |
| 0:15 | Orders → clicked order #10482 row | pan left | Click any order - the full story in one drawer |
| 0:20 | Ship order button → Ship modal | push-in | Ship order - label, AWB and buyer update in seconds |
| 0:25 | Finance sidebar | pan right | Finance - every rupee reconciles |
| 0:30 | Analytics sidebar | push-in | Analytics - funnel leaks and channels at a glance |
| 0:35 | Profile menu → Dark mode toggle | pan left | Dark mode - same speed, easy on the eyes |
| 0:40 | Log out → landing Pricing anchor | push-in, long fade-out | Start free - 14 days, no card needed |

## SFX cue sheet (all synced in audio-track.wav)
- **Pad music bed** throughout: Am → F → C → G chord pads, slow crossfades, gentle tremolo (no copyrighted music, generated in-script).
- **Whoosh** (filtered-noise sweep, 0.55s) centred on every cut: 0:05, 0:10, 0:15, 0:20, 0:25, 0:30, 0:35, 0:40.
- **Click pop** (pitch-drop blip + tick) at each caption's entrance: scene start +0.35s.
- **End ding** (880Hz + harmonic, soft decay) at 0:42.8 over the final fade.

## Rebuild
1. Serve the app (`npm run dev` or the preview on :4173), re-capture `shots/` with Playwright per the table above.
2. `py video\build_video.py` — re-renders segments, regenerates audio, muxes `out/kartsetu-promo.mp4`.
3. Verify: `ffprobe` streams + spot frames (commands in repo history / any ffmpeg).
