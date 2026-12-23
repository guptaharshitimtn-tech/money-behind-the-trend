# 23 Dec 2026: King and Forgotten Money EP02 (coin standard)

Build: `python3 mkstory.py words.json segdef.json story.json`, then put `<name>_reel.js` into `coin_template.html` at `/*REEL*/` to get `engine.html`, then `node render.js story.json out.mp4` (render.js is in reels/2026-12-21).
Sound: `stemg.py <end> '<cues json>' stem.wav`, then `mixvo.sh take.mp3 stem.wav mix.wav`.
Template hooks: `XF` adds coin forms, and `fn(t)` on a keyframe makes the coin follow a path (the EP02 dial).
