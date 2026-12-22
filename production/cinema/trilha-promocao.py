import numpy as np, wave, os
OUT=os.environ.get('MMX_CINEMA_OUTPUT','/tmp/mmx-cinema')
os.makedirs(OUT,exist_ok=True)
sr=44100;duration=7.; t=np.arange(int(sr*duration))/sr; rng=np.random.default_rng(2026); a=np.zeros_like(t); b=np.zeros_like(t)
def note(start, length, midi, volume, pan=.5, timbre='pad'):
 i=int(start*sr);n=min(len(a)-i,int(length*sr));x=np.arange(n)/sr;f=440*2**((midi-69)/12);attack=np.minimum(1,x/(.42 if timbre=='pad' else .012));release=np.minimum(1,(length-x)/.5);env=attack*np.maximum(0,release)
 if timbre=='pad':v=(np.sin(2*np.pi*f*x+.03*np.sin(2*np.pi*1.2*x))+.3*np.sin(2*np.pi*f*2*x)+.14*np.sin(2*np.pi*f*3*x))*env
 else:v=(np.sin(2*np.pi*f*x)+.34*np.sin(2*np.pi*f*2.002*x)+.1*np.sin(2*np.pi*f*3.01*x))*env*np.exp(-3*x)
 a[i:i+n]+=v*volume*np.sqrt(1-pan);b[i:i+n]+=v*volume*np.sqrt(pan)
for m,p in [(38,.5),(50,.24),(57,.76),(62,.4),(65,.62)]:note(0,3.8,m,.05,p)
for m,p in [(43,.5),(55,.24),(62,.76),(67,.4),(71,.62)]:note(2.7,4.3,m,.06,p)
for i,m in enumerate([69,74,77,81,86,90]):note(2.65+i*.17,1.4,m,.09,(i%2)*.6+.2,'bell')
for i,m in enumerate([62,67,74,79]):note(4.2+i*.28,1.8,m,.06,.3+.13*i,'bell')
for start in [1.4,2.35,3.22]:
 i=int(sr*start);n=int(sr*.8);x=np.arange(n)/sr;v=.18*np.sin(2*np.pi*(68*x-17*x*x))*np.exp(-8*x)*np.minimum(1,x/.015);a[i:i+n]+=v;b[i:i+n]+=v
# gentle stereo wash and fadeout
fade=np.minimum(1,t/.17)*np.minimum(1,(duration-t)/.65);mix=np.stack([a,b],axis=1)*fade[:,None];mix=np.clip(mix,-.95,.95)
with wave.open(os.path.join(OUT,'trilha.wav'),'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(sr);f.writeframes((mix*32767).astype('<i2').tobytes())
