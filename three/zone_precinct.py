"""Precinct 9, street floor (his floor plan, Dec 31). Writes zone_precinct.json and its painted floor, and puts the two doors into Home Block.
Run after zones.py. Plan squares are 56 units. The running of it (doors, alarm, loot, each run's changes) is precinct.js"""
import json,math,random,os
import numpy as np
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__)); S=56; U1,V1=20*S,11*S; random.seed(9); rs=np.random.RandomState(9)
ROOMS=[('offices','Offices',0,0,6,6),('hall','Hallway',6,0,6,6),('lockers','Lockers',12,0,4,6),('stairs','Stairs',16,0,4,6),('lobby','Lobby',0,6,7,5),('desk','Front desk',7,6,5,5),('garage','Garage',12,6,8,5)]
# id, u, v, the wall runs along, rooms on both sides, lock: 1 always, 2 now and then
DOORS=[('d1',3,6,'u','lobby','offices',0),('d2',9,6,'u','desk','hall',1),('d3',7,9.6,'v','lobby','desk',0),('d4',12,8.5,'v','desk','garage',1),('d5',6,3,'v','offices','hall',2),('d6',12,3,'v','hall','lockers',2),('d7',16,3,'v','lockers','stairs',2),('d8',18,6,'u','garage','stairs',0)]
GATES=[(2.5,11),(16,11)]; DW=1.5
r=round
# ---- walls: every room side once, less the doorways ----
lines={}
for _,_,a,b,w,h in ROOMS:
    for k,c,p,q in(('u',b,a,a+w),('u',b+h,a,a+w),('v',a,b,b+h),('v',a+w,b,b+h)): lines.setdefault((k,c),set()).update(range(p*2,q*2))
walls=[]
for (k,c),cells in sorted(lines.items()):
    gaps=[((u if k=='u' else v)-DW/2,(u if k=='u' else v)+DW/2) for _,u,v,al,*_ in DOORS if al==k and (v if k=='u' else u)==c]+[(u-.9,u+.9) for u,v in GATES if k=='u' and v==c]
    cs=sorted(cells); runs=[]; s=cs[0]
    for i,x in enumerate(cs):
        if i==len(cs)-1 or cs[i+1]!=x+1: runs.append((s/2,(x+1)/2)); s=cs[i+1] if i<len(cs)-1 else 0
    for a,b in runs:
        pts=[a]+[z for g in sorted(gaps) if a<g[0]<b for z in g]+[b]
        for p,q in zip(pts[::2],pts[1::2]):
            back=c==0; front=(k=='u' and c==11)or(k=='v' and c==20); e=5
            x0,x1=p*S-(e if p in(a,) else 0),q*S+(e if q==b else 0); o=dict(h=84 if back else 18 if front else 44,c=[58,62,80],skin='p9')
            if front or back: o['keep']=1
            o.update(dict(u0=r(x0),u1=r(x1),v0=r(c*S-e),v1=r(c*S+e)) if k=='u' else dict(u0=r(c*S-e),u1=r(c*S+e),v0=r(x0),v1=r(x1))); walls.append(o)
# ---- furniture: what it is, middle, length along u or v. id: can hold loot ----
F=[]
def f(k,u,v,al='u',id=None,**o): F.append(dict(k=k,u=r(u*S),v=r(v*S),al=al,**({'id':id} if id else {}),**o))
f('rail',1.2,8.3,w=2.2);f('rail',5.35,8.3,w=3.1);f('detector',3.05,8.3);f('bench',.45,9.4,'v')
for i,(u,v) in enumerate([(1.4,1.5),(3.7,1.5),(1.4,3.7),(4.4,4.6)]): f('desk',u,v,id=f'k{i}')
f('cabinet',.4,.35,id='k4');f('cabinet',5.3,.35,id='k5')
f('bench',9.6,.4);f('barricade',7.7,1.9,'v');f('barricade',10.2,4.5)
f('lockers',13.1,.3,id='l0');f('lockers',14.8,.3,id='l1');f('bench',14,4.7);f('gear',15.35,5.4,id='l2');f('gear',12.65,5.4,id='l3')
f('steps',18.5,1.35)
f('counter',9.7,8.7);f('cabinet',7.42,6.35,id='k6');f('cabinet',8.1,6.35,id='k7')
f('van',14.3,7.15,c=0);f('van',18.9,8.9,'v',c=1);f('tools',13.4,10.45,id='g0');f('gear',19.4,6.5,id='g1');f('gear',12.55,6.55,id='g2')
SIZE=dict(rail=(0,8),detector=(0,0),bench=(70,18),desk=(66,30),cabinet=(38,18),barricade=(54,12),lockers=(84,18),gear=(30,24),steps=(120,96),counter=(150,24),van=(116,50),tools=(80,26))
low=[]
for o in F:
    w,d=SIZE[o['k']]; w=r(o.get('w',0)*S) or w; o['w'],o['d']=w,d
    if o['k']=='detector': low+=[[o['u']-36,o['v']-5,o['u']-29,o['v']+5],[o['u']+29,o['v']-5,o['u']+36,o['v']+5]]; continue
    if o['al']=='v': w,d=d,w
    low.append([r(o['u']-w/2),r(o['v']-d/2),r(o['u']+w/2),r(o['v']+d/2)])
props=[dict(cell=c,u=r(u*S),v=r(v*S),size=z,light=l,r=q) for c,u,v,z,l,q in((5,6.45,6.6,1.25,'30,96,104',12),(5,11.4,.65,1.25,'30,96,104',12),(6,19.3,10.2,1.1,None,10),(12,16.5,6.5,.7,None,7),(30,5.5,5.45,.9,None,9),(6,19.4,5.4,1,None,10))]
# where guards may stand. A run picks from these. The last four are for the elites: a handler and a sniper, never in the same room
SPOT=[('desk',10.8,9.9),('desk',8.4,7.5),('lobby',5.6,7.3),('lobby',1,7.2),('offices',4.9,2.6),('offices',2.5,2.6),('hall',8.4,4.5),('hall',10.8,1.7),('hall',7.2,3.6),('lockers',14,3.6),('stairs',17.1,4.6),('garage',17,8.3),('garage',14.2,8.9),('garage',16.4,7),('lobby',4.6,6.9),('hall',9.6,5),('lockers',13,2.2),('stairs',19.2,4.8),('garage',18,10.3)]
camps=[['riot',r(u*S),r(v*S)] for _,u,v in SPOT]+[['handler',r(9.4*S),r(3*S)],['sniper',r(17.4*S),r(9.9*S)],['handler',r(16.6*S),r(8.6*S)],['sniper',r(11.1*S),r(4.9*S)]]
stuck=[c for c in camps if any(a-12<c[1]<x+12 and b-12<c[2]<y+12 for a,b,x,y in low+[[w['u0'],w['v0'],w['u1'],w['v1']] for w in walls])]
# ---- the painted floor ----
x0,y0,W,HH=-V1-280,-400,U1+V1+560,(U1+V1)//2+820
X,Y=np.meshgrid(np.arange(W)+x0,np.arange(HH)+y0); U=Y+X/2; V=Y-X/2; iu,iv=np.floor(U).astype(int),np.floor(V).astype(int); N=rs.rand(HH,W); c=np.zeros((HH,W,3)); c[:]=(24,22,30); c[N<.08]=(28,26,35)
m=(V>V1)&(V<V1+260)&(U>-60)&(U<U1+60); c[m]=(52,51,60); c[m&(N<.1)]=(58,57,66); m2=m&(V<V1+64); c[m2]=(88,80,80); c[m2&((iu%30<1)|(iv%30<1))]=(62,56,60); c[m&(abs(V-V1-66)<3)]=(122,112,106)
BASE=dict(offices=((74,72,84),(68,66,79)),hall=((82,84,94),(74,76,87)),lockers=((70,82,88),(62,74,81)),stairs=((72,72,80),(66,66,74)),lobby=((92,90,96),(82,80,88)),desk=((84,78,84),(76,70,78)),garage=((66,65,70),(64,63,68)))
for id,_,a,b,w,h in ROOMS:
    m=(U>=a*S)&(U<(a+w)*S)&(V>=b*S)&(V<(b+h)*S); t=60 if id=='garage' else 14 if id=='lockers' else 28; q=(iu//t+iv//t)%2; p0,p1=BASE[id]
    c[m&(q==0)]=p0; c[m&(q==1)]=p1; c[m&((iu%t<1)|(iv%t<1))]*=.72; c[m&(N<.05)]*=.9
    du=np.minimum(U-a*S,(a+w)*S-U); dv=np.minimum(V-b*S,(b+h)*S-V); near=np.minimum(du,dv); c[m]*=np.clip(.74+near/90,.74,1)[m][:,None]  # dirt gathers at the walls
def stripe(mask,a=(176,146,70),b=(40,37,44)): s=((U+V)//10).astype(int)%2; c[mask&(s==1)]=a; c[mask&(s==0)]=b
B=lambda a,b,w,h:(U>=a*S)&(U<(a+w)*S)&(V>=b*S)&(V<(b+h)*S)
stripe(B(2.3,8.0,1.5,.12));stripe(B(2.3,8.48,1.5,.12))                       # the detector
stripe(B(15.1,10.72,1.8,.14));                                                 # garage door
for a,b,w,h in((13,6.55,.05,1.25),(15.5,6.55,.05,1.25),(18.35,7.7,1.25,.05),(18.35,10.1,1.25,.05)): c[B(a,b,w,h)]=(150,146,140)
c[B(.4,6.15,6.2,.07)]=(66,120,176); c[B(7.4,6.9,4.2,.07)]=(66,120,176); c[B(6.3,2.96,5.5,.09)]=(66,120,176)  # blue line leads to the desk
stripe(B(16.95,2.4,2.9,.12))
g=Image.fromarray(c.clip(0,255).astype('uint8')); d=ImageDraw.Draw(g); at=lambda u,v:(u*S-v*S-x0,(u*S+v*S)/2-y0)
# a shield with a nine on the lobby floor
sh=[(0,-1),(.8,-.7),(.75,.3),(0,1),(-.75,.3),(-.8,-.7)]
for k,col in((1.02,(40,58,92)),(.86,(66,120,176)),(.74,(40,58,92))): d.polygon([at(2.2+a*k,7.15+b*k*.8) for a,b in sh],fill=col)
nine=[(.25,.35),(.25,-.4),(-.25,-.4),(-.25,0),(.25,0)]; d.line([at(2.2+a*.8,7.15+b*.9) for a,b in nine],fill=(214,206,190),width=5,joint='curve')
for _ in range(90):
    u,v,a=random.uniform(.2,19.8),random.uniform(.2,10.8),random.random()*6.28; x,y=at(u,v)
    for _ in range(random.randint(3,8)): a+=random.uniform(-.8,.8);L=random.randint(4,10);nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5;d.line([(x,y),(nx,ny)],fill=(42,39,48));x,y=nx,ny
for _ in range(26): u,v,z=random.uniform(12.6,19.6),random.uniform(6.5,10.6),random.randint(6,20); x,y=at(u,v); d.ellipse((x-z,y-z/2,x+z,y+z/2),fill=(44,42,48))
for _ in range(46): u,v=random.uniform(.4,11.6),random.uniform(.4,10.6); x,y=at(u,v); d.polygon([(x,y),(x+9,y-4),(x+14,y-1),(x+5,y+4)],fill=random.choice([(176,172,162),(150,146,140),(128,120,112)]),outline=(48,44,52)) # dropped papers
g.quantize(150,dither=Image.Dither.NONE).save(H+'/zone_precinct.png',optimize=True)
glows=[[r(u*S),70,r(v*S),k,p] for u,v,k,p in((3,2.4,'#bcd4ff',9500),(3.2,4.6,'#ffd9a0',6500),(9,3,'#a8c8ff',11000),(14,2.6,'#8ff0e0',8500),(18,3.4,'#ffb070',9000),(3.4,7.2,'#a8c8ff',10500),(3,10,'#ffd9a0',7000),(9.6,9.6,'#ffd9a0',9500),(14.4,8.8,'#ffce8a',10500),(17.4,7.4,'#ffce8a',9000))]
beacon=[[r(u*S),56,r(v*S),'#ff2a1a',0] for u,v in((3.5,8),(9.6,7),(9,1.2),(3,1),(16,8),(14,1),(18,4))]
z=json.load(open(H+'/uptown.json'))
json.dump(dict(name='Precinct 9',id='precinct',danger='carry',inside=1,ground_file='zone_precinct.png',ground=dict(x=x0,y=y0,w=W,h=HH),top=y0,limit=dict(u0=6,u1=U1-6,v0=6,v1=V1+14),start=[r(2.5*S),r(9.5*S)],buildings=[],boxes=walls,low=low,things=F,glows=glows+beacon,
  rooms=[dict(id=i,n=n,u0=a*S,v0=b*S,u1=(a+w)*S,v1=(b+h)*S) for i,n,a,b,w,h in ROOMS],doors=[dict(id=i,u=r(u*S),v=r(v*S),al=al,a=a,b=b,w=r(DW*S),lock=l) for i,u,v,al,a,b,l in DOORS],
  panels=[dict(id='p1',u=r(11.3*S),v=6*S+7),dict(id='p2',u=r(7.2*S),v=7)],buzzer=[r(9.9*S),r(8.7*S)],detect=[r(3.05*S),r(8.3*S)],stairs=[r(18.5*S),r(2.35*S)],calls=[[r(17.2*S),r(3.6*S)],[r(16*S),r(10*S)]],
  ways=[dict(to='precells',n='Stairs to the cells',u=r(18.5*S),v=r(2.5*S))],lamps=[],props=props,cars=[],paths=[],count=[],stand=[],camps=camps,sheets=['scavenger'],elites=4,sprites=[],spots=[],labels=[dict(n=n,u=(a+w/2)*S,v=(b+h/2)*S) for _,n,a,b,w,h in ROOMS],
  gates=[dict(id='front',name='Front door',sign='Way out',h=50,to='home',at='precinct',u=r(2.5*S),v=V1,out='v+',w=84,ring=62,arrive=[r(2.5*S),r(9.1*S)],open=1),dict(id='garage',name='Garage door',sign='Way out',h=50,to='home',at='precgarage',u=16*S,v=V1,out='v+',w=84,ring=62,arrive=[16*S,r(9.1*S)],open=1)],
  art=z['art'],scale=1.65,height=z['height']),open(H+'/zone_precinct.json','w'),separators=(',',':'))
# ---- the two doors in the police yard ----
h=json.load(open(H+'/zone_home.json')); h['gates']=[g for g in h['gates'] if g['to']!='precinct']+[dict(id='precinct',name='Front door',sign='Precinct 9',to='precinct',at='front',u=1277,v=1140,out='v-',w=80,ring=60,arrive=[1277,1215],open=1),dict(id='precgarage',name='Garage door',sign='Garage',to='precinct',at='garage',u=1563,v=1140,out='v-',w=80,ring=60,arrive=[1563,1215],open=1)]
hit=lambda p:any(abs(p['u']-u)<62 and 1130<p['v']<1250 for u in(1277,1563)); n=len(h['props']); h['props']=[p for p in h['props'] if not hit(p)]; h['lamps']=[l for l in h['lamps'] if not any(abs(l[0]-u)<50 and 1130<l[1]<1250 for u in(1277,1563))]
json.dump(h,open(H+'/zone_home.json','w'),separators=(',',':'))
print('walls',len(walls),'things',len(F),'stuck',stuck,'home props moved',n-len(h['props']),[b for b in h['boxes'] if b['u1']>1200 and b['u0']<1640 and b['v0']<1250 and b['v1']>1130], [s for s in h['sprites'] if 1130<s['v']<1250 and s['u']>1190])
