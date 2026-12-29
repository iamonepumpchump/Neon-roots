# builds the nine test sounds from real recordings (in ../sound_raw). Code only layers, dirties and varies them.
import numpy as np,subprocess,pathlib
from scipy.signal import butter,sosfilt,fftconvolve
here=pathlib.Path(__file__).parent;RAW=here/'../sound_raw';OUT=here/'sounds';R=44100
rng=np.random.default_rng(7)
def load(n,at=0,dur=None,speed=1.0):
    d=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(RAW/n),'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
    if at=='hit': at=max(0,np.argmax(np.abs(d)>.25*np.abs(d).max())/R-.004)
    d=d[int(at*R):]
    if speed!=1: d=np.interp(np.arange(0,len(d)-1,speed),np.arange(len(d)),d)
    if dur: d=d[:int(dur*R)].copy(); k=int(len(d)*.45); d[-k:]*=np.linspace(1,0,k)**2
    return d/(np.abs(d).max() or 1)
def lp(d,f):return sosfilt(butter(2,f,'lowpass',fs=R,output='sos'),d)
def hp(d,f):return sosfilt(butter(2,f,'highpass',fs=R,output='sos'),d)
def bp(d,a,b):return sosfilt(butter(2,[a,b],'bandpass',fs=R,output='sos'),d)
def sat(d,k):return np.tanh(d*k)/np.tanh(k)
def crunch(d,amt=.25,hold=3,bits=9):            # light retro grit mixed under the real recording
    c=np.repeat(d[::hold],hold)[:len(d)];c=np.pad(c,(0,len(d)-len(c)));q=2**(bits-1);return d*(1-amt)+np.round(c*q)/q*amt
def mix(*parts):                                 # (signal, gain, delay seconds)
    n=max(int(t*R)+len(s) for s,g,t in parts);o=np.zeros(n)
    for s,g,t in parts: i=int(t*R);o[i:i+len(s)]+=s*g
    return o
def t(dur):return np.arange(int(dur*R))/R
def thump(f0,f1,dur):                            # weight under the recording
    x=t(dur);f=f1+(f0-f1)*np.exp(-x*22);return np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-x*5/dur)*np.minimum(1,x/.002)
def buzz(dur,f=95):                              # electric buzz, only for powered gear
    x=t(dur);s=((x*f)%1*2-1)+((x*f*2.02)%1*2-1)*.6;am=.55+.45*np.sign(np.sin(2*np.pi*31*x+rng.random()*6))
    return bp(sat(s*am,3),300,4200)*np.exp(-x*5/dur)*np.minimum(1,x/.006)
def tail(d,secs,wet,dark=3500):                  # short echo of a wet street
    n=int(secs*R);ir=lp(rng.standard_normal(n),dark)*(1-np.arange(n)/n)**3.5;ir[:int(.012*R)]=0
    w=fftconvolve(d,ir);w/=np.abs(w).max() or 1;return mix((d,1,0),(w,wet,0))
def finish(d,target,drive=1.3):
    d=hp(d,35)
    d=d+hp(sat(lp(d,220)/(np.abs(d).max() or 1),5),230)*.45*np.abs(d).max()   # harmonics so a phone speaker hears the low end
    d=d-lp(d,150)*.5+bp(d,250,2600)*.8                                           # less deep sub, more middle punch
    d/=np.abs(d).max();d=sat(d,drive)
    w=int(.15*R)
    for _ in range(4):
        e=np.convolve(d*d,np.ones(w)/w,'full');g=10**(target/20)/np.sqrt(e.max());d=sat(d*g,1.0)*np.tanh(1.0) if g>1 else d*g
    d*=min(1,.89/np.abs(d).max())
    end=len(d)-1
    while end>0 and abs(d[end])<.004:end-=1
    d=d[:end+int(.03*R)];k=min(len(d),int(.03*R));d[-k:]*=np.linspace(1,0,k);d[:88]*=np.linspace(0,1,88)
    return d
gun=lambda n,at,dur,speed=1.0:load(n,at,dur,speed)
S={}
# cutter hit
S['cutter-a']=(-11,tail(crunch(mix((load('knife 1.wav','hit',.35,.8),.75,0),(load('punch flesh 7.wav','hit',.3,.75),.9,.012),(load('orange hit hard 4.wav','hit',.35,.7),.7,.015),
    (thump(150,48,.22),.9,.01),(buzz(.12),.18,0)),.25),.18,.07),'chop')
S['cutter-b']=(-11,tail(crunch(mix((load('switch blade 1.wav','hit',.2,.7),.55,0),(load('knife 27.wav','hit',.4,.62),.8,.01),(load('punch flesh 12.wav','hit',.4,.6),1,.03),
    (load('fudge pop 3.wav','hit',.5,.7),.55,.05),(load('orange hit hard 9.wav','hit',.35,.55),.8,.035),(thump(120,40,.28),.8,.03)),.2),.22,.08),'rip')
S['cutter-c']=(-11,tail(crunch(mix((load('metal hit with hammer 3.wav','hit',.45,.72),.55,0),(load('knife 5.wav','hit',.35,.75),.6,0),(load('punch flesh 2.wav','hit',.15,.7),.9,.008),
    (thump(170,52,.25),1,.008),(buzz(.34,88),.55,0),(load('gun hit 6.wav','hit',.3,.8),.3,.01)),.3),.28,.09),'powered')
# gunshot
S['gun-a']=(-10,tail(crunch(mix((gun('gun_A_34P.wav','hit',.75),1,0),(thump(190,55,.16),.55,0)),.2),.55,.14),'pistol')
S['gun-b']=(-10,tail(crunch(mix((hp(gun('gun_X_31P.wav','hit',.45),120),1,0),(load('gun hit 6.wav','hit',.12,1.3),.28,.085),(thump(240,80,.1),.5,0)),.3,4,8),.3,.1,5000),'tight')
S['gun-c']=(-10,tail(crunch(mix((gun('gun_N_26P.wav','hit',1.0,.82),1,0),(lp(gun('gun_A_42P.wav','hit',.8,.5),900),.8,.004),(thump(140,38,.35),.8,0)),.2),.8,.22,2500),'heavy')
# explosion
S['boom-a']=(-9,tail(crunch(mix((load('ex_qubodup.ogg','hit',None,.85),1,0),(load('fw_smg-bang-02.ogg','hit',.5),.6,0),(thump(95,28,1.1),.9,.02),
    (load('crashing through debris 9.wav','hit',1.0,.7),.3,.28),(load('garbage pile hit 5.wav',1.45,1.1,.8),.22,.55)),.2),1.0,.18,2200),'big blast')
S['boom-b']=(-9,tail(crunch(mix((load('fw_smg-bang-01.ogg','hit',None,.7),1,0),(gun('gun_N_26P.wav','hit',1.0,.45),.8,0),(load('metal hit floor large 2.wav','hit',1.8,.6),.45,.12),
    (load('crashing through debris 3.wav','hit',1.1,.6),.55,.16),(load('metal clang 2.wav','hit',1.2,.75),.3,.42),(thump(110,32,.8),.9,0)),.3,4,8),.9,.2,3000),'scrap blast')
S['boom-c']=(-9,tail(crunch(mix((load('fw_pistol-bang-01.ogg','hit',.6),.7,0),(load('ex_qubodup.ogg','hit',None,.55),1,.09),(lp(gun('gun_A_42P.wav','hit',1.4,.3),600),1,.09),
    (load('body fall with lots of bass 2.wav',.34,1.0,.7),.7,.1),(load('crashing through debris 9.wav','hit',1.1,.5),.35,.5),(thump(75,24,1.6),1,.09)),.2),1.6,.3,1400),'deep rumble')
rows=[]
for name,(target,d,style) in S.items():
    d=finish(d,target)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','160k',str(OUT/f'{name}.mp3')],input=d.astype(np.float32).tobytes(),check=True)
    b=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(OUT/f'{name}.mp3'),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    w=int(.15*R);e=np.sqrt(np.convolve(b*b,np.ones(w)/w,'full').max());sp=np.abs(np.fft.rfft(b))**2;fr=np.fft.rfftfreq(len(b),1/R)
    print(f'{name:9} {len(b)/R:4.2f}s peak {20*np.log10(np.abs(b).max()):5.1f} loud {20*np.log10(e):5.1f} over-full {(np.abs(b)>=1).sum()} above-200Hz {100*sp[fr>200].sum()/sp.sum():3.0f}%')
