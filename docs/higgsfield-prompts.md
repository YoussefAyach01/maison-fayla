# Higgsfield prompt pack: Maison Fayla hero

Run these in **Claude chat (claude.ai) with the Higgsfield connector**, not Claude Code: unlimited
generations only work there. Models marked unlimited on the account: Nano Banana Pro / GPT Image 2.6
(images), Seedance 2.5 and 2.0 (video). Check the Generate button says "Unlimited" before running.

Brand rules for every prompt: deep burgundy (#3A0820), ivory/travertine, warm brass; a white silk bow
with black polka dots tied on a clear glass perfume bottle; editorial still life, soft window light.
No text on the bottle except a small "MF" label. No people (avoids identity/licence problems).

## 1. Start frame (image): Nano Banana Pro, 16:9, 2k

> Editorial still life photograph of a clear glass perfume bottle with golden liquid and a brass cap,
> standing on a travertine stone surface, a loose white silk ribbon with black polka dots lying untied
> beside it. Deep burgundy background, soft side light from a window, shallow depth of field, luxury
> fragrance campaign, photorealistic. Small ivory label with the letters MF.

Make a 9:16 version too for phones (same prompt, aspect_ratio 9:16).

## 2. Clip 01 (video): Seedance 2.5, from the start frame, 1080p, 6s, no audio

> Slow locked-off macro shot. The white polka-dot silk ribbon lifts from the stone, wraps around the
> neck of the bottle and ties itself into a perfect bow, fabric moving softly. Camera pushes in very
> slightly. Burgundy background, soft window light. No people, no text changes.

## 3. Clip 02: use the REAL last frame of clip 01 as start_image, 6s

> The finished bow settles. The bottle slowly rotates a quarter turn to reveal the ivory MF label,
> light glinting on the glass. Same lighting, same background, same camera distance.

## 4. Encode for the web (ffmpeg, local)

Hero loop (small, autoplay, muted):

```
ffmpeg -i clip01.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 28 -preset slow -movflags +faststart public/media/hero-loop.mp4
```

Scroll frames (if we switch the hero to scroll-scrubbed video):

```
ffmpeg -i clip01.mp4 -vf "fps=24,scale=960:-2" -c:v libwebp -quality 70 public/media/frames/f%03d.webp
```

Keep total frames under ~150 and under ~3 MB combined for mobile.

## 5. Wire in

Set `HERO_VIDEO = "/media/hero-loop.mp4"` in `src/lib/content.ts`. Keep the SVG bow as the
no-video and reduced-motion fallback. Add a poster image so there is no empty first frame.
