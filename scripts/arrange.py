"""Render three gentle instrumental arrangements of traditional carols."""
from pathlib import Path
import subprocess
import numpy as np
from scipy.signal import fftconvolve

RATE = 24000
OUT = Path(__file__).resolve().parents[1] / "dist/music"
# Each measure has a harmony followed by pitch and duration in quarter notes.
songs = {
 "silent-night": (60, [
 "C G4:1.5 A4:.5 G4:1","C E4:3","C G4:1.5 A4:.5 G4:1","C E4:3",
 "G D5:2 D5:1","G B4:3","C C5:2 C5:1","C G4:3",
 "F A4:2 A4:1","F C5:1.5 B4:.5 A4:1","C G4:1.5 A4:.5 G4:1","C E4:3",
 "F A4:2 A4:1","F C5:1.5 B4:.5 A4:1","C G4:1.5 A4:.5 G4:1","C E4:3",
 "G D5:2 D5:1","G F5:1.5 D5:.5 B4:1","C C5:3","Am E5:3",
 "C C5:1 G4:1 E4:1","G G4:1.5 F4:.5 D4:1","C C4:3","C R:3"]),
 "deck-the-halls": (76, [
 "C G4:1.5 F4:.5 E4:1 D4:1","C C4:1 D4:1 E4:1 C4:1",
 "G D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5","C C4:1 B3:1 C4:2",
 "C G4:1.5 F4:.5 E4:1 D4:1","C C4:1 D4:1 E4:1 C4:1",
 "G D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5","C C4:1 B3:1 C4:2",
 "G D4:1.5 E4:.5 F4:1 D4:1","C E4:1.5 F4:.5 G4:1 D4:1",
 "F E4:.5 F4:.5 G4:1 A4:.5 B4:.5 C5:1","G B4:1 A4:1 G4:2",
 "C G4:1.5 F4:.5 E4:1 D4:1","C C4:1 D4:1 E4:1 C4:1",
 "F A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5","C E4:1 D4:1 C4:2"]),
 "jingle-bells": (72,[
 "C E4:1 E4:1 E4:2","C E4:1 E4:1 E4:2","C E4:1 G4:1 C4:1 D4:1","C E4:4",
 "F F4:1 F4:1 F4:1 F4:1","C F4:1 E4:1 E4:1 E4:.5 E4:.5",
 "G E4:1 D4:1 D4:1 E4:1","G D4:2 G4:2","C E4:1 E4:1 E4:2","C E4:1 E4:1 E4:2",
 "C E4:1 G4:1 C4:1 D4:1","C E4:4","F F4:1 F4:1 F4:1 F4:1",
 "C F4:1 E4:1 E4:1 E4:.5 E4:.5","G G4:1 G4:1 F4:1 D4:1","C C4:4"])}
chords={"C":[48,55,64],"F":[41,53,57],"G":[43,55,59],"Am":[45,52,60]}
def pitch(note):
 return 12*(int(note[1])+1)+"C D EF G A B".index(note[0])
def voice(midi, duration, kind):
 t=np.arange(int(duration*RATE))/RATE
 hz=440*2**((midi-69)/12)
 phase=2*np.pi*hz*t
 if kind=="pad":
  env=(1-np.exp(-t*2))*np.minimum(1,(duration-t)/.9)
  return env*(np.sin(phase)+.35*np.sin(phase*1.002)+.13*np.sin(2*phase))
 env=(1-np.exp(-t*38))*np.exp(-t*(1.5 if kind=="harp" else 1.1))*np.minimum(1,(duration-t)/.3)
 return env*(np.sin(phase)+.28*np.exp(-t*1.8)*np.sin(phase*2.001)+.12*np.exp(-t*2.5)*np.sin(phase*3.004)+.15*np.sin(phase*1.0014))
def render(name,bpm,bars):
 beat=60/bpm
 mix=np.zeros((int((len(bars)*4.5*beat+8)*RATE),2))
 now=.4
 def play(note,start,duration,gain,pan,kind):
  v=voice(note,duration,kind)*gain;i=int(start*RATE)
  mix[i:i+len(v),0]+=v*np.sqrt(1-pan);mix[i:i+len(v),1]+=v*np.sqrt(pan)
 for index,bar in enumerate(bars):
  chord,*line=bar.split();time=now;notes=chords[chord]
  for item in line:
   label,length=item.split(":");beats=float(length)
   if label!="R":play(pitch(label),time,beats*beat+1.4,.31+.025*np.cos(index),.54,"piano")
   time+=beats*beat
  duration=time-now
  play(notes[0]-12,now,duration+.4,.075,.5,"pad")
  for j,n in enumerate(notes):
   play(n,now+j*beat*.58,2.9,.12-.014*j,.29+j*.06,"harp")
  play(notes[1],now+.1,duration+.35,.046,.7,"pad")
  now=time
 rng=np.random.default_rng(84)
 for side in range(2):
  t=np.arange(int(1.7*RATE))/RATE
  impulse=rng.normal(0,1,len(t))*np.exp(-t*4.5)*.0027
  mix[:len(mix),side]+=fftconvolve(mix[:,side],impulse)[:len(mix)]
 mix=mix[:int((now+2)*RATE)]
 data=(mix*(.66/max(abs(mix).max(),.01))*32767).astype('<i2')
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(RATE),'-ac','2','-i','pipe:','-codec:a','libmp3lame','-b:a','96k',str(OUT/(name+'.mp3'))],input=data.tobytes(),check=True)
for name,(bpm,bars) in songs.items():render(name,bpm,bars)
