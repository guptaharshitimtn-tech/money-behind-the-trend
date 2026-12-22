"""Music bed + money cues stem for Receipts #2 (no voice). Voice is mixed on top later."""
import numpy as np, soundfile as sf, sys
SR = 48000; T = 66.76
KIT = '/tmp/claude-0/-home-user-money-behind-the-trend/ea5943a6-1dde-585b-8594-ac21f1b78d42/scratchpad/kitsfx/kit2/sfx/'
t = np.arange(int(T * SR)) / SR
n2f = lambda n: 440 * 2 ** ((n - 69) / 12)
# quiet minor pad bed, 72 bpm bars, slow swell; dark and low so it never fights the voice
chords = [[57, 60, 64], [53, 57, 60], [48, 55, 60], [55, 59, 62]]; bass = [45, 41, 36, 43]
bar = 60 / 72 * 4; m = np.zeros_like(t)
for b in range(int(np.ceil(T / bar))):
    st = b * bar; i0 = int(st * SR); i1 = min(len(t), int((st + bar + 1.5) * SR)); tt = t[i0:i1] - st
    pe = np.clip(tt / 1.5, 0, 1) * np.clip((bar + 1.5 - tt) / 1.5, 0, 1)
    for n in chords[b % 4]:
        for det in (-.02, .02):
            f = n2f(n) * 2 ** (det / 12); m[i0:i1] += .03 * pe * (np.sin(2*np.pi*f*tt) + .25*np.sin(4*np.pi*f*tt))
    m[i0:i1] += .06 * pe * np.sin(2*np.pi*n2f(bass[b % 4])*tt)
# soft low-pass by moving average
k = 40; m = np.convolve(m, np.ones(k) / k, mode='same')
fade = np.clip(t / 2.5, 0, 1) * np.clip((T - t) / 2.5, 0, 1)
# the bed dips under the hook whisper and rises gently for the sign-off
lvl = 0.55 + 0.45 * np.clip((t - 3) / 2, 0, 1)
m *= fade * lvl
m /= np.abs(m).max() + 1e-9; m *= 10 ** (-24 / 20)  # bed peak about -24 dBFS
# money cues: max six, none on a punchline word
CUES = [('suspense', 0.0, .9), ('stamp', 6.36, .9), ('coin', 25.58, .8), ('settle', 36.85, .8), ('verdict', 48.6, .7), ('tickertape', 52.06, .8)]
out = m.copy()
for name, at, vol in CUES:
    x, sr = sf.read(KIT + name + '.wav', always_2d=True); x = x.mean(axis=1)
    if sr != SR: x = np.interp(np.arange(int(len(x) * SR / sr)) / SR, np.arange(len(x)) / sr, x)
    if name == 'suspense': x = x[:int(4.0 * SR)] * np.clip((4.0 - np.arange(int(4.0*SR))[:len(x)] / SR) / 1.0, 0, 1)
    x = x / (np.abs(x).max() + 1e-9) * 10 ** (-16 / 20) * vol  # cue peaks about -16 dBFS, voice peaks near -3
    i = int(at * SR); j = min(len(out), i + len(x)); out[i:j] += x[:j - i]
sf.write('/tmp/claude-0/-home-user-money-behind-the-trend/ea5943a6-1dde-585b-8594-ac21f1b78d42/scratchpad/build/r2/stem.wav', np.stack([out, out], 1).astype(np.float32), SR)
print('stem ok', len(CUES), 'cues')
