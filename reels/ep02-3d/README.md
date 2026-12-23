# Forgotten Money EP02, 3D cut (23 Dec 2026)

One unbroken take: the camera follows the coin through a physical world built in three.js, with the type drawn on top.

- `src/main.js`: coin path (`K`), camera targets (`C`, smoothed by a spring), headlines (`HL`), captions (`CAP`), sources (`SRC`), lights.
- `src/sets.js`: the props. `X` places each set along the floor.
- Setup: `npm i`, link `nm` to a node_modules holding `@fontsource-variable/inter` and `@fontsource/jetbrains-mono`.
- Build: `npx esbuild src/main.js --bundle --loader:.woff=dataurl --outfile=bundle.js`
- Check: `node render.js stills 5.0,6.7 outdir`. Film: `./finish.sh` (needs `mix.wav`). It skips frames that already exist, so delete only the frames you changed.
