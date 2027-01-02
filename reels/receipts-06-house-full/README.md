# Receipts #6: House full. For whom?

3D reel on the kit from `reels/2026-12-30-bank-sms-alerts`. About 73 s. **Draft AI voice** (Kokoro, hm_omega), to be replaced by Harshit's own take before posting. The video, voice and licensed sound files are not stored here.

Every coin move, prop and headline is tied to the words (`T.s(line, chunk)` in `src/sets.js`), so a new voice only needs a new `words.json`:

- `words`: `[start, end, word, line]`; `lines[i].c[j]`: `t0`, `t1` and `cap` for each phrase; `end`: length of the take. `words_flat.json` is the same word list for the watch test.
- `make_mix.sh take.wav` (needs `SFX=` the kit2/sfx folder, `PY=` a Python with numpy and soundfile), then `preview.sh` (fast), then `finish.sh` (final).
- `chk/build.sh`, then `chk/go.sh <from> <to>`: coin collision check. Hits on the "?" are its hidden dot, so they can be ignored.

Props: ticket, stand (1 seat = 1,000), four columns to scale, till, rulebook page, blank list with a "?", line and box, complaint box, HOUSE FULL board.
