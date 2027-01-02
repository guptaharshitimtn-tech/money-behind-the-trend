#!/usr/bin/env python3
"""MBT watch test: the cold-scroller gate for a rendered reel.

Run on the final mp4 BEFORE it goes to Harshit. Two halves:
  1. Machine checks (this script): hook motion, dead frames, static stretches.
  2. Cold watch (Claude, by eye): read the 1-fps contact sheets with the
     spoken words beside each second and fill in the reaction log it writes.

Usage:
  python3 -I watchtest.py reel.mp4 [--words words.json] [--out watch/] [--font path.ttf|woff2]

words.json: [[start, end, "word"], ...] (faster-whisper output from the kit).
Standard library only; needs ffmpeg on PATH. Exit code 1 if any BLOCK.

Calibrated 23 Nov 2026 on the gold-rate reel v2 (posted), which this would
have stopped: first visual change at 3.5 s, dead frame at 34 s, 7 s static
bar at 51-58 s.
"""
import json, os, subprocess, sys

W, H, FPS = 54, 96, 10          # analysis resolution and rate
CUT = 3.0                       # mean abs luma diff, frame to frame: a cut, slam or reveal
DRIFT = 8.0                     # diff from the last event frame: a camera move has landed
DEAD_STD = 12.0                 # luma std below this = nearly blank frame
HOOK_MAX = 1.0                  # first visual change must land by this time (s)
STATIC_WARN, STATIC_BLOCK = 4.0, 6.0


def frames(path):
    cmd = ["ffmpeg", "-loglevel", "error", "-i", path, "-vf",
           f"fps={FPS},scale={W}:{H},format=gray", "-f", "rawvideo", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    n = W * H
    return [raw[i:i + n] for i in range(0, len(raw) - n + 1, n)]


def mad(a, b):
    return sum(abs(x - y) for x, y in zip(a, b)) / len(a)


def std(a):
    m = sum(a) / len(a)
    return (sum((x - m) ** 2 for x in a) / len(a)) ** 0.5


def spoken(words, t0, t1):
    return " ".join(w[2].strip() for w in words if t0 <= w[0] < t1)


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__); sys.exit(2)
    video = args[0]
    opt = {args[i]: args[i + 1] for i in range(1, len(args) - 1, 2)}
    out = opt.get("--out", "watch")
    os.makedirs(out, exist_ok=True)
    words = json.load(open(opt["--words"])) if "--words" in opt else []

    fr = frames(video)
    dur = len(fr) / FPS
    events, anchor = [0.0], fr[0]
    for i in range(1, len(fr)):
        if mad(fr[i], fr[i - 1]) > CUT or mad(fr[i], anchor) > DRIFT:
            events.append(i / FPS); anchor = fr[i]
    events.append(dur)

    flags = []
    first = next((t for t in events[1:] if t > 0), dur)
    if first > HOOK_MAX:
        flags.append(("BLOCK", 0.0, f"Hook: first visual change at {first:.1f} s (max {HOOK_MAX} s). "
                      "Slam a tag, cut, or push the camera in the first second."))

    run = None
    for i, f in enumerate(fr):
        t = i / FPS
        if std(f) < DEAD_STD and t < dur - 0.5:
            run = run if run is not None else t
        elif run is not None:
            if t - run >= 0.3:
                flags.append(("BLOCK", run, f"Dead frame: near-blank screen {run:.1f}-{t:.1f} s. Cut it or fill it."))
            run = None

    for a, b in zip(events, events[1:]):
        gap = b - a
        if gap > STATIC_WARN and a > 0:
            lvl = "BLOCK" if gap > STATIC_BLOCK else "WARN"
            flags.append((lvl, a, f"Static stretch: no visual change {a:.1f}-{b:.1f} s ({gap:.1f} s). "
                          f"Spoken: \"{spoken(words, a, b)[:90]}\""))

    flags.sort(key=lambda f: f[1])
    # contact sheets, 1 fps, 7x2 per sheet
    vf = "fps=1,scale=270:480"
    if "--font" in opt:
        vf += f",drawtext=fontfile={opt['--font']}:text='%{{pts\\:hms}}':x=6:y=6:fontsize=20:fontcolor=red:box=1:boxcolor=white"
    vf += ",tile=7x2"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-vf", vf,
                    os.path.join(out, "sheet_%02d.png")], check=True)

    lines = [f"# Watch test: {os.path.basename(video)}", "",
             f"Length {dur:.1f} s · visual events {len(events) - 2} · "
             f"first change {first:.1f} s", "", "## Machine checks", ""]
    lines += [f"- **{l}** {m}" for l, _, m in flags] or ["- none"]
    lines += ["", "## Cold watch (fill in by eye from the sheets; one sheet = 14 s)", "",
              "Watch as a stranger scrolling, sound on, no rewind. Each row: what you feel,",
              "and whether the thumb moves. Flag every one of these:",
              "- a line whose idea is told but never shown (no visual for the mechanism)",
              "- two document excerpts in a row, or a highlight longer than 2 lines",
              "- any text a phone viewer cannot read (labels, thumbnails, icons)",
              "- caption repeating the on-screen headline word for word",
              "- the save moment and the share moment: name them, or there are none", "",
              "| s | spoken | reaction | thumb |", "|---|---|---|---|"]
    for s in range(int(dur) + 1):
        lines.append(f"| {s} | {spoken(words, s, s + 1)} |  |  |")
    lines += ["", "Verdict: finish? (who yes / who no) · drop points · save moment · share moment · top fixes"]
    open(os.path.join(out, "watchtest.md"), "w").write("\n".join(lines) + "\n")

    for l, _, m in flags:
        print(f"{l}: {m}")
    nb = sum(1 for f in flags if f[0] == "BLOCK")
    print(f"{'FAIL' if nb else 'PASS'} machine checks · {nb} BLOCK · "
          f"{len(flags) - nb} WARN · sheets and log in {out}/")
    sys.exit(1 if nb else 0)


if __name__ == "__main__":
    main()
