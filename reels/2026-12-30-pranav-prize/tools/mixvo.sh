#!/bin/bash
# usage: mixvo.sh take.mp3 stem.wav out.wav
ffmpeg -v error -y -i "$1" -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 -ac 2 /tmp/vo_$$.wav
ffmpeg -v error -y -i /tmp/vo_$$.wav -i "$2" -filter_complex "[0][1]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11" -ar 48000 "$3"
rm -f /tmp/vo_$$.wav
