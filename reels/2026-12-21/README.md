# Reels, week of 21 Dec 2026 (Stage 2 build files)

Not part of the site. Working files for the two shorts, kept here so Stage 3 can run in any session.

- receipts2_engine.html: Receipts #2 (Bank of Maharashtra hack, RBI scam refunds from 1 Jan 2027). Dark v5 engine from kit2/receipts, with this episode's scenes. Every beat is a caption segment start, so a new take retimes the whole reel.
- king_engine.html: King, overseas risk moved to Dubai. Same engine, no Receipts chip (regular reel).
- *_segs.json: caption segments (text with *yellow* highlights). *_story_ai_timing.json: draft timing from the AI voice, for stills only.
- aivo.py: AI draft voice for timing stills (`python3 aivo.py segs.json story.json <dir with kokoro-js and kokoro-q8-shards node_modules>`).
- render.js: `node render.js story.json out.mp4 [--stills t1,t2,t3]`. Copy it next to the engine and set the engine file name inside it; fonts come from node_modules (@fontsource-variable/inter, @fontsource/jetbrains-mono).

Stage 3: transcribe Harshit's take for word times (faster-whisper), write story.json in the same {end, segs:[{start,end,text,cap,w}]} shape, render once, mix with kit2/receipts/stem.py, run gates/watchtest.py.
