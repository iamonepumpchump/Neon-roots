# the first complete set (step 4): cutter, horned punk, Crusher, Junk King, the pipe bomb and Old Docks.
# Built like the approved sounds. Uses the helpers in sound_make.py; writes sounds/fight/*.mp3 and list.json
import pathlib,subprocess,numpy as np,json,shutil,glob,os
here=pathlib.Path(__file__).parent
exec((here/'sound_make.py').read_text().split("gun=lambda")[0])
D=OUT/'fight';D.mkdir(exist_ok=True)
L=lambda n,dur=None,speed=1.0:load(n,'hit',dur,speed)
def files(p):
    import re
    f=sorted(x.name for x in RAW.glob('*.wav') if re.fullmatch(re.escape(p)+r'( \d+)?\.wav',x.name))
    assert f,p;return f
def pick(p,i):f=files(p);return f[i%len(f)]
def whine(f0,f1,dur):
    x=t(dur);f=f0*(f1/f0)**(x/dur);ph=np.cumsum(f)/R;s=((ph%1)*2-1)+.5*np.sign(np.sin(2*np.pi*ph*1.51))
    return bp(sat(s*(.6+.4*np.sin(2*np.pi*31*x)),2.5),90,3800)*np.minimum(1,x/.02)*np.minimum(1,(dur-x)/.05)
def zapsnd(dur):x=t(dur);return bp(rng.standard_normal(len(x))*(rng.random(len(x)//200+1).repeat(200)[:len(x)]>.55),1500,7000)*np.exp(-x*4/dur)
def rise(d,p=2):return d*np.linspace(.12,1,len(d))**p
names={}
def out(name,d,target,echo=(.25,.1),grit=.2,raw=False):
    if not raw: d=finish(tail(crunch(d,grit),*echo),target)
    i=names.get(name,0);names[name]=i+1
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','112k',str(D/f'{name}-{i}.mp3')],input=d.astype(np.float32).tobytes(),check=True)
def approved(name,src):
    i=names.get(name,0);names[name]=i+1;shutil.copy(OUT/f'{src}.mp3',D/f'{name}-{i}.mp3')
# ---------- cutter ----------
approved('cut','cutter-c')
for i,(a,b,c) in enumerate([(7,12,.70),(2,3,.76),(11,7,.68)]):
    out('cut',mix((L(pick('metal hit with hammer',a),.45,c),.55,0),(L(pick('knife',b),.35,.75),.6,0),(L(pick('punch flesh',c>0 and a),.15,.7),.9,.008),(thump(170-i*12,52,.25),1,.008),(buzz(.34,88+i*7),.55,0),(load(pick('gun hit',i),'hit',.3,.8),.3,.01)),-12,(.28,.09),.3)
for i in range(4):
    out('cutm',mix((L(pick('metal hit',i),.5,.7),.9,0),(L(pick('metal hit with hammer',3+i*2),.45,.6),.6,.006),(L(pick('knife',4+i),.25,.8),.45,0),(thump(160,55,.2),.8,.005),(buzz(.3,88+i*9),.6,0),(zapsnd(.12),.3,.02)),-12,(.3,.11),.3)
for i in range(3):
    out('cutbig',mix((L(pick('metal hit with hammer',9+i),.6,.55),.6,0),(L(pick('knife',12+i*3),.5,.6),.7,0),(L(pick('orange hit hard',2+i),.45,.55),.9,.02),(thump(130-i*8,34,.45),1.2,.015),(buzz(.45,80+i*6),.6,0)),-10,(.5,.15),.3)
def whoosh(i,speed,amp,dur):return mix((bp(L(pick('swoosh',i),dur,speed),250,5000),amp,0),(buzz(dur,96+i*5),.35,0))
for i in range(4): out('swing',whoosh(i,.85+i*.05,.7,.22),-19,(.15,.05),.15)
for i in range(3): out('swingbig',mix((whoosh(i+4,.62,.9,.38),1,0),(thump(90,45,.3),.35,0)),-16,(.25,.08),.2)
out('ult-up',mix((rise(whine(70,520,.55)),.8,0),(rise(buzz(.55,70),1),.9,0),(rise(L(pick('metal dragged on floor',1),.55,1.3)),.35,0)),-13,(.2,.1))
out('ult-end',mix((L(pick('metal hit floor large',1),1.6,.6),.8,0),(L(pick('knife',8),.5,.5),.8,0),(thump(120,28,.9),1.2,0),(buzz(.8,70),.7,0),(zapsnd(.5),.6,.02),(whoosh(2,.5,.8,.5),.6,0)),-9,(1.0,.2))
for i in range(2): out('dash',mix((whoosh(i+2,.55,1,.4),1,0),(zapsnd(.3),.7,.03),(whine(500+i*60,140,.25),.3,0)),-13,(.3,.1))
# ---------- the courier ----------
for i in range(4): out('hurt',mix((L(pick('body hit with grunt',i),.4,.92+.03*i),.8,0),(L(pick('punch flesh',5+i),.2,.65),.8,0),(thump(120,45,.2),.9,0)),-11,(.2,.08))
out('down',mix((L(pick('body hit with grunt',1),.7,.72),.8,0),(load('body fall with lots of bass 2.wav',.34,1.0,.85),.9,.3),(thump(80,25,1.0),.8,.3),(whine(220,40,1.2),.2,0)),-10,(.8,.2))
for i in range(4): out('thud',mix((L(pick('body hits metal',i),.35,.55),.35,0),(L(pick('punch flesh',i+2),.25,.45),.7,0),(thump(110-i*6,38,.3),1,0)),-14,(.25,.08))
# ---------- horned punk (grunts and yells, no words) ----------
def voice(src,dur,speed,drive=3):return bp(sat(L(src,dur,speed),drive),120,3600)
g=lambda i:pick('body hit with grunt',i);s=lambda i:pick('scream',i)
for i in range(4): out('punk-idle',mix((voice(g(i),.3,.58+i*.04,1.5),.6,0),(bp(L(pick('clothing movement',i),.5,.9),200,4000),.5,.1)),-22,(.25,.1))
for i in range(3): out('punk-notice',mix((voice(s(i*3),.42,.66+i*.04),1,0),(L(pick('switch blade',0),.2,.9),.3,.3)),-14,(.45,.18))
for i in range(3): out('punk-wind',mix((rise(voice(g(i+1),.5,.62+i*.05),1.2),.9,0),(L(pick('switch blade',0),.2,.75+i*.08),.6,0),(rise(whoosh(i,.7,.5,.5)),.4,0)),-14,(.2,.08))
for i in range(3): out('punk-attack',mix((whoosh(i+6,.95+i*.05,1,.2),.8,0),(voice(s(i*3+1),.2,.7),.55,0)),-15,(.2,.08))
for i in range(4): out('punk-hurt',mix((voice(g(i),.28,.74+i*.05),1,0),(bp(L(pick('clothing movement',i+1),.2),300,5000),.3,0)),-15,(.2,.08))
for i in range(3): out('punk-die',mix((voice(s(i*4+2),.7,.55+i*.03),.9,0),(load('body fall with lots of bass 2.wav',.34,.8,.95+i*.08),.8,.38),(thump(90,35,.3),.6,.4)),-13,(.4,.14))
for i in range(4): out('punk-step',mix((lp(L(pick('footstep dirt',i*3),.2,.9),3500),.8,0),(thump(95,55,.08),.5,0)),-24,(.12,.06))
# ---------- Crusher loader (a machine) ----------
for i in range(2): out('crusher-idle',mix((whine(90+i*20,130,.9),.5,0),(L(pick('metal latch',i),.3,.6),.4,.55),(zapsnd(.1),.25,.8)),-22,(.3,.1))
out('crusher-notice',mix((whine(80,420,.6),.7,0),(L(pick('metal clang',0),.8,.6),.7,.5),(thump(100,45,.3),.6,.5)),-12,(.5,.18))
# the wind-up lasts exactly the 1.15 s of the warning on the ground
for i in range(2): out('crusher-wind',mix((rise(whine(70+i*8,300,1.15),1.3),.8,0),(rise(L(pick('air duster',i),1.15,.55)),.5,0),(L(pick('metal latch',2+i),.25,.55),.7,0),(L(pick('metal latch',4+i),.2,.8),.8,.95)),-12,(.15,.06),.15)
for i in range(2): out('crusher-attack',mix((L(pick('metal hit floor large',i+2),1.2,.62),.9,0),(thump(120,28,.7),1.2,0),(L(pick('air duster',3+i),.6,.7),.35,.08),(L(pick('metal many little hits',i),.6,.8),.3,.1)),-9,(.8,.18))
for i in range(4): out('crusher-hurt',mix((L(pick('body hits metal',i*2),.35,.6),.6,0),(zapsnd(.2),.7,.02),(whine(260-i*20,140,.14),.35,0)),-17,(.2,.08))
approved('crusher-die','die-c')
for i in range(4): out('crusher-step',mix((L(pick('metal hit floor small',i),.3,.55),.5,0),(thump(85,40,.18),.9,0),(whine(140,190+i*15,.16),.25,.03)),-18,(.25,.1))
# ---------- Junk King (scrap piles dragging and crashing) ----------
for i in range(2): out('junk-idle',mix((L(pick('metal dragged on floor',i+2),1.6,.5),.6,0),(L(pick('chain basket falling',i+2),.7,.55),.35,.9),(thump(60,35,.6),.4,0)),-20,(.9,.2))
out('junk-enter',mix((L(pick('metal hit floor large',0),2.2,.45),1,0),(L(pick('chain basket falling',0),1.4,.5),.8,.05),(load('garbage pile hit 5.wav','hit',1.6,.6),.7,.1),(load('crashing through debris 9.wav','hit',1.2,.55),.6,.15),(thump(100,22,1.6),1.3,0),(L(pick('metal dragged on floor',0),1.5,.55),.35,.9)),-8,(1.6,.25))
for i in range(4): out('junk-step',mix((L(pick('metal hit floor medium',i),.7,.45),.7,0),(L(pick('chain basket falling',4+i),.4,.6),.35,.05),(thump(80-i*4,28,.45),1.2,0)),-13,(.7,.18))
# slam warning: scrap dragged up for the whole 1.6 s wind-up. The hit is the approved slam, after its own drag
out('junk-wind-slam',mix((rise(L(pick('metal dragged on floor',0),1.6,.8)),1,0),(rise(whine(40,95,1.6),1.2),.55,0),(L(pick('metal clang',1),.5,.5),.45,0),(rise(L(pick('chain basket falling',1),1.6,.6),2),.4,0)),-11,(.3,.1))
hit=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(OUT/'slam-c.mp3'),'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)[int(.49*R):].copy();hit[:88]*=np.linspace(0,1,88)
out('junk-slam',hit,0,raw=True)
# charge warning: deliberately different, a chain rattle and a rising two-tone grind (1.1 s)
rattle=np.zeros(int(1.1*R))
for k,at in enumerate((0,.24,.45,.63,.78,.9,1.0)):
    q=L(pick('chain basket falling',k+3),.12,.9);i=int(at*R);n=min(len(q),len(rattle)-i);rattle[i:i+n]+=q[:n]
out('junk-wind-charge',mix((rattle,.9,0),(rise(whine(180,760,1.1),1),.55,0),(rise(whine(135,570,1.1),1),.45,0)),-11,(.25,.1))
out('junk-charge',mix((L(pick('metal dragged on floor',3),.7,1.1),.8,0),(thump(90,50,.6),.8,0),(L(pick('chain basket falling',5),.7,.8),.6,0),(whoosh(3,.5,.8,.6),.6,0)),-11,(.4,.14))
out('junk-stun',mix((L(pick('metal hit floor large',3),1.8,.55),1,0),(L(pick('metal many little hits',0),1.0,.7),.5,.1),(thump(110,26,.9),1.2,0),(whine(300,60,1.2),.3,.15),(zapsnd(.6),.4,.2)),-9,(1.2,.22))
for i in range(3): out('junk-hurt',mix((L(pick('metal hits metal',i*3),.6,.55),.7,0),(L(pick('metal many little hits',i),.4,.9),.35,.02),(thump(100,45,.2),.6,0)),-15,(.4,.14))
out('junk-phase',mix((rise(whine(50,240,.9),1),.8,0),(L(pick('metal dragged on floor',4),1.0,.45),.7,0),(L(pick('metal hit floor large',4),1.6,.5),1,.85),(load('garbage pile hit 5.wav','hit',1.2,.55),.7,.9),(thump(100,24,1.0),1.2,.85),(zapsnd(.8),.5,.9)),-8,(1.4,.25))
out('junk-die',mix((whine(420,30,2.0),.6,0),(L(pick('metal many little hits',1),1.0,.6),.7,0),(L(pick('metal hits metal',5),.8,.5),.7,.5),(L(pick('metal hits metal',8),.8,.45),.8,1.0),(rise(L(pick('metal dragged on floor',5),2.0,.5)),.6,0),(zapsnd(.4),.6,.3),(zapsnd(.4),.6,1.4)),-10,(1.2,.2))
# ---------- pipe bomb ----------
for i in range(2): out('throw',mix((whoosh(i,.8,.8,.25),1,0),(L(pick('metal latch',i),.15,1.2),.4,0)),-18,(.15,.06))
x=t(.9);beeps=np.zeros(len(x))                      # fuse: hiss with ticks that speed up
for at in (0,.22,.41,.57,.7,.8,.86):
    q=thump(900,700,.05);i=int(at*R);beeps[i:i+len(q)]+=q[:len(beeps)-i]
out('fuse',mix((bp(rng.standard_normal(len(x)),3000,9000)*np.linspace(.25,.8,len(x)),.5,0),(beeps,.7,0)),-17,(.12,.05),.3)
approved('boom','boom-a')
out('boom',mix((load('ex_qubodup.ogg','hit',None,.78),1,0),(load('fw_smg-bang-01.ogg','hit',.5,.8),.6,0),(thump(90,27,1.1),.9,.02),(load('crashing through debris 3.wav','hit',1.0,.65),.3,.25),(load('garbage pile hit 5.wav',1.45,1.1,.9),.22,.6)),-9,(1.0,.18))
x=t(1.6);out('ring',(np.sin(2*np.pi*3150*x)+.4*np.sin(2*np.pi*4700*x))*np.exp(-x*2.6)*np.minimum(1,x/.05)*.08,0,raw=True)
approved('loot','loot-b');approved('ambience','dock-c')
(D/'list.json').write_text(json.dumps(names))
print(len(names),'sounds,',sum(names.values()),'files')
