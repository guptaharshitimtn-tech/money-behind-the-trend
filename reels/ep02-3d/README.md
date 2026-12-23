# 3D reel engine (house style from 23 Dec 2026)

One unbroken take. The camera follows the coin through a physical world built in three.js, with the type drawn on top. First film: Forgotten Money EP02. **Copy this folder for every new reel.** Keep the engine; replace the story.

## What to change for a new reel
- `src/sets.js`: the props. `X` places each set along the floor. Each set is a function that builds its objects and returns `update(t)`. Reuse the coin, glass, rounded boxes, paper textures and extruded numbers.
- `src/main.js`: coin path `K`, camera targets `C`, headlines `HL`, captions `CAP` (word index ranges), sources `SRC`, lights in `pose()`, sound kicks, `END`.
- `render.js`: `END` must match. `words.json`: word timings from the new take.

## Order of work
1. Voice take, then `python3 tools/asr.py take.mp3 words.json <whisper model dir>`.
2. Write the coin's path on paper first: for every line, what the coin physically does, on which word. One idea per prop, no prop used twice.
3. `npm install && npm run build`, then stills: `node render.js stills 2.6,5.0 stills`. Fix framing here; stills take seconds.
4. Sound: `SFX=<sfx dir> python3 tools/stem.py <end> '[["stamp",4.8,0.85]]' stem.wav`, then `tools/mixvo.sh take.mp3 stem.wav mix.wav`. The sfx files are in the MBT Shorts Kit under `kit2/sfx`; they are licensed and are not stored here.
5. `./finish.sh` renders, encodes, adds sound and runs the watch test (about 10 to 15 minutes). It skips frames that exist, so delete only what changed.
6. **Reviewer agent, always.** A fresh agent watches the whole film cold and fixes the engine. Then render again.
7. Cover: `node cover.js` (edit `window.cover` in main.js).

## Lessons from the first film
- Check every hand-off frame by frame. The watch test passed while the coin was rolling through a safe door.
- Coin on screen in every frame, touching or resting on something real.
- Props between y 600 and 1400; headline above, caption at y 1524. Camera distance is about 4.8 times the prop's height.
- Bright paper behind the headline needs the dark scrim.
- Keep key light low: too much turns the brand yellow into lemon or cream.
- Counters start at the first coin, never at zero. Bill amounts stay as grey bars; never invent figures.
- Charts made of objects must be to scale, with the unit on screen (1 coin = ₹20 crore).
