# the other five style sounds, three versions each. Uses the helpers in sound_make.py; approved files are not rewritten.
import pathlib,subprocess,numpy as np
here=pathlib.Path(__file__).parent
exec((here/'sound_make.py').read_text().split("gun=lambda")[0])
L=lambda n,dur=None,speed=1.0:load(n,'hit',dur,speed)
def sine(f,dur,phase=0):x=t(dur);return np.sin(2*np.pi*np.cumsum(np.broadcast_to(f,x.shape))/R+phase)
def env(s,a=.005,d=5.0):x=np.arange(len(s))/R;return s*np.minimum(1,x/a)*np.exp(-x*d/(len(s)/R))
def seamless(d,fade=.8):                     # a loop with no seam
    k=int(fade*R);r=np.linspace(0,1,k);o=d[:-k].copy();o[:k]=d[-k:]*np.sqrt(1-r)+d[:k]*np.sqrt(r);return o
def zapsnd(dur):x=t(dur);return bp(rng.standard_normal(len(x))*(rng.random(len(x)//200+1).repeat(200)[:len(x)]>.55),1500,7000)*np.exp(-x*4/dur)
# ---- neon sign hum (made in code: hums and zaps)
def hum(base,harm,fizz,dur=7):
    x=t(dur);s=sum(sine(base*n,dur,n)*a for n,a in harm)
    saw=((x*base)%1)*2-1;s=s+bp(sat(saw,4),900,5000)*fizz*(.8+.2*np.sin(2*np.pi*.7*x))
    return s+bp(rng.standard_normal(len(x)),2500,8000)*fizz*.12
A=hum(100,[(1,.7),(2,.5),(3,.35),(5,.18),(9,.08)],.22)
B=hum(100,[(1,.5),(2,.5),(4,.3),(7,.15)],.35);x=t(7);gate=np.ones(len(x))
for at,ln in[(1.1,.07),(1.24,.16),(3.3,.05),(3.42,.04),(3.55,.3),(5.6,.1)]: gate[int(at*R):int((at+ln)*R)]=.06
B=B*np.convolve(gate,np.ones(220)/220,'same')
tick=L('metal switch 1.wav',.08,1.6);B=mix((B,1,0),*[(tick,.25,a) for a in(1.1,1.4,3.3,3.85,5.7)],*[(zapsnd(.12),.5,a) for a in(1.33,3.56)])[:len(x)]
C=hum(60,[(1,.9),(2,.8),(3,.5),(4,.3),(6,.2)],.3)
C=C+sum(np.pad(zapsnd(.05),(int(a*R),len(C)-int(a*R)-len(zapsnd(.05))))*.6 for a in(.9,2.2,2.35,4.4,5.1,6.0))
# ---- machine dying
def whine(f0,f1,dur,am0=38,am1=5):
    x=t(dur);f=f0*(f1/f0)**(x/dur);ph=np.cumsum(f)/R;s=((ph%1)*2-1)+.5*np.sign(np.sin(2*np.pi*ph*1.51))
    am=.6+.4*np.sin(2*np.pi*np.cumsum(am0*(am1/am0)**(x/dur))/R);return bp(sat(s*am,2.5),90,3800)*np.linspace(1,0,len(x))**.6
die_a=mix((L('metal hit 1.wav',.5,.7),.8,0),(whine(620,45,1.6),.55,.05),(zapsnd(.35),.6,.08),(zapsnd(.2),.4,.55),(thump(130,40,.4),.7,0),(L('metal hit floor large 1.wav',1.0,.75),.6,1.15))
stut=whine(900,200,.9,60,14);gate=(np.sin(2*np.pi*np.cumsum(np.linspace(22,6,len(stut)))/R)>-.2).astype(float)
die_b=mix((L('metal clang with bearings 1.wav',.9,.75),.7,0),(stut*gate,.6,.03),(L('plastic grinding 1.wav',1.0,.6),.45,.1),(zapsnd(.5),.9,0),(zapsnd(.25),.6,.75),(whine(260,30,.8),.5,.85),(L('metal bonk distorted.wav',.8,.8),.6,1.55))
die_c=mix((L('metal many little hits 1.wav',.9,.8),.6,0),(whine(340,28,2.0,20,3),.6,0),(L('air duster 1.wav',.9,.6),.45,.25),(zapsnd(.3),.6,.15),
    (L('metal hits metal 2.wav',.8,.6),.7,.7),(L('metal hit floor large 3.wav',1.2,.65),.9,1.25),(thump(100,32,.6),.9,1.25))
# ---- Junk King's slam
slam_a=mix((L('metal hit floor large 2.wav',2.0,.55),1,0),(L('anvil hit 1.wav',1.4,.45),.6,0),(thump(110,26,1.0),1,0),(L('crashing through debris 9.wav',1.0,.65),.45,.07),(L('metal hit floor small 1.wav',.8,.8),.3,.55))
slam_b=mix((L('chain basket falling 1.wav',1.3,.5),.9,0),(L('garbage pile hit 5.wav',1.4,.65),.8,.005),(L('crashing through debris 3.wav',1.2,.5),.8,.02),(thump(95,24,1.2),1,0),(L('metal clang 2.wav',1.6,.55),.55,.02),(L('chain basket falling 4.wav',1.0,.7),.35,.6))
drag=L('metal dragged on floor 1.wav',.55,.8);drag=drag*np.linspace(.15,1,len(drag))**2
slam_c=mix((drag,.55,0),(L('metal hit floor large 4.wav',2.0,.45),1,.5),(load('gun_N_26P.wav','hit',1.0,.4),.5,.5),(thump(130,22,1.4),1,.5),(L('metal spinning 1.wav',1.5,.7),.25,.85),(L('crashing through debris 9.wav',1.0,.5),.4,.62))
# ---- Old Docks ambience (loops)
def scatter(total,items):
    o=np.zeros(int(total*R))
    for s,g,at in items:
        i=int(at*R);k=min(len(s),len(o)-i);o[i:i+k]+=s[:k]*g
    return o
W=lambda n,at,dur,speed=1.0:load(n,at,None,speed)[:int(dur*R)]
def far(s,f=2200,wet=.7,secs=1.4):return tail(lp(s,f),secs,wet,f)
def creak(i,speed=.4):return far(L(f'chair squeak {i}.wav',None,speed),1600,.5,.9)
def groan(i):return far(L(f'wood bark friction {i}.wav',None,.18),900,.6,1.2)
chain=lambda i:far(L(f'chain {i}.wav',None,.8),3000,.6)
slosh=lambda i:L(f'water rocks {i}.wav',None,.75)
gull=lambda i,s=1.0:far(L(f'gull_{i}.wav',None,s),3200,.9,1.8)
motor=lambda d:env(bp(sat(sine(46,d)+sine(92.5,d)*.6+rng.standard_normal(int(d*R))*.25,2),50,700),.8,.5)*np.minimum(1,(d-t(d))/.8)
D=21
dock_a=scatter(D,[(W('ocean waves 5.wav',1,D),.55,0),(creak(1),.22,2.5),(chain(1),.16,6),(gull(1),.2,8.5),(slosh(2),.2,11),(creak(4,.35),.2,13.5),(gull(2),.11,17)])
dock_b=scatter(D,[(W('ocean waves 1.wav',3,D),.45,0),(motor(7),.3,1),(chain(3),.26,2),(slosh(1),.3,4),(far(L('metal hit 2.wav',None,.5)),.3,8.1),(chain(5),.22,8.4),(far(L('rope tighten 2.wav',None,.55)),.25,10),(gull(1,.92),.16,12),(slosh(4),.28,13),(creak(6),.25,15),(chain(2),.2,17),(far(L('metal hits metal 4.wav',None,.55)),.18,18.6)])
dock_c=scatter(D,[(lp(W('ocean waves 2.wav',2,D),1400),.55,0),(lp(W('ventilation hum.wav',0,13,.7),600),.12,0),(lp(W('ventilation hum.wav',0,9,.7),600),.12,12),(groan(6),.4,3),(far(L('ding 3.wav',None,.42),1500,1,2),.14,7.5),(slosh(5),.18,10),(groan(2),.35,14),(chain(4),.13,16.5),(gull(2,.85),.07,18)])
# ---- rare loot find
def pluck(f,dur=1.1):                        # a plucked string, koto-like
    n=int(R/f);buf=rng.uniform(-1,1,n);o=np.empty(int(dur*R))
    for i in range(len(o)):
        o[i]=buf[i%n];buf[i%n]=(buf[i%n]+buf[(i+1)%n])*.4975
    return o*np.linspace(1,0,len(o))**.5
def shimmer(f,dur):return env(sum(sine(f*m*(1+.004*k),dur,k)/(k+2) for k,m in enumerate((1,1.0,2.01,3.02))),.12,4)
rise=lambda dur:env(sat(sine(np.linspace(110,440,int(dur*R)),dur),3),.15,2)
loot_a=mix((L('glass ding 1.wav',None,.75),.6,0),(L('ding 3.wav',1.4,1.0),.45,.03),(thump(140,55,.25),.8,0),(rise(.55),.2,0),(shimmer(587,1.2),.35,.1),(L('glass ding 5.wav',None,.9),.3,.22))
loot_b=mix((L('metal case opened 1.wav',.5,.85),.6,0),(L('metal spinning 3.wav',1.1,1.35),.35,.08),(L('glass ding 3.wav',None,.66),.5,.12),(L('ding 1.wav',1.6,1.19),.4,.3),(shimmer(440,1.3),.3,.25),(thump(120,45,.3),.7,0),(buzz(.4,110),.2,0))
loot_c=mix((L('metal latch 1.wav',.35,.7),.7,0),(thump(110,40,.35),.8,.05),(pluck(293.7),.55,.14),(pluck(311.1),.45,.29),(pluck(440),.6,.44),(shimmer(880,1.1),.18,.46),(L('glass ding 7.wav',None,.8),.22,.46))
S={'hum-a':(-19,A,'loop'),'hum-b':(-19,B,'loop'),'hum-c':(-19,C,'loop'),
 'die-a':(-11,tail(crunch(die_a,.3),.5,.18),''),'die-b':(-11,tail(crunch(die_b,.35,4,8),.4,.15),''),'die-c':(-11,tail(crunch(die_c,.25),.9,.22,2500),''),
 'slam-a':(-9,tail(crunch(slam_a,.2),1.2,.2,2500),''),'slam-b':(-9,tail(crunch(slam_b,.3,4,8),1.0,.18,3000),''),'slam-c':(-9,tail(crunch(slam_c,.2),1.6,.25,1800),''),
 'dock-a':(-17,dock_a,'bed'),'dock-b':(-17,dock_b,'bed'),'dock-c':(-18,dock_c,'bed'),
 'loot-a':(-13,tail(crunch(loot_a,.15),.9,.3,6000),''),'loot-b':(-13,tail(crunch(loot_b,.18),.8,.25,6000),''),'loot-c':(-13,tail(crunch(loot_c,.18),1.0,.3,5000),'')}
for name,(target,d,kind) in S.items():
    if not kind: d=finish(d,target)
    else:                                    # loops: seamless, level set by average, no punch processing
        d=hp(d,45);d=seamless(d-lp(d,150)*.65+bp(d,250,2600)*1.2,.3 if kind=='loop' else 1.5);d*=10**(target/20)/np.sqrt((d*d).mean());d=np.tanh(d/.89)*.89
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','128k' if kind!='bed' else '112k',str(OUT/f'{name}.mp3')],input=d.astype(np.float32).tobytes(),check=True)
    b=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(OUT/f'{name}.mp3'),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    sp=np.abs(np.fft.rfft(b))**2;fr=np.fft.rfftfreq(len(b),1/R);w=int(.15*R);c=np.cumsum(np.concatenate([[0],b.astype(float)**2]));e=np.sqrt(((c[w:]-c[:-w])/w).max())
    print(f'{name:7} {len(b)/R:5.2f}s peak {20*np.log10(np.abs(b).max()):5.1f} loud {20*np.log10(e):5.1f} over-full {(np.abs(b)>=1).sum()} above-200Hz {100*sp[fr>200].sum()/sp.sum():3.0f}%')
