"""Precinct 9, second floor down: the cells (his floor plan, Dec 31). Writes zone_precells.json and its painted floor. Same rules as zone_precinct.py"""
import json,math,random,os
import numpy as np
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__)); S=56; U1,V1=20*S,11*S; random.seed(21); rs=np.random.RandomState(21); r=round
ROOMS=[('up','Stairs',0,0,4,4),('walk','Guard walk',4,0,12,4),('armory','Armory',16,0,4,4),('c0','Cell',0,4,2.5,4),('c1','Cell',2.5,4,2.5,4),('c2','Cell',5,4,2.5,4),('c3','Cell',7.5,4,2.5,4),('c4','Cell',10,4,2,4),('kennel','Dog kennel',12,4,8,4),('tunnel','Back tunnel',0,8,12,3),('vent','Vent room',12,8,4,3),('lift','Lift',16,8,4,3)]
# id, u, v, the wall runs along, rooms, lock: 0 none, 'cell', 'key' (armory), 'vent' (quiet way), and how wide
DOORS=[('a1',4,2,'v','up','walk',0,1.5),('a2',16,2,'v','walk','armory','key',1.5),('a3',14,4,'u','walk','kennel',0,1.5),('a4',18,8,'u','kennel','lift',0,1.5),('a5',12,9.6,'v','tunnel','vent','vent',1.3),('a6',16,9.6,'v','vent','lift',0,1.5),('a7',1.25,8,'u','c0','tunnel',0,1.3),
  ('c0',1.25,4,'u','up','c0',0,1.2),('c1',3.3,4,'u','up','c1','cell',1.1),('c2',6.25,4,'u','walk','c2','cell',1.2),('c3',8.75,4,'u','walk','c3','cell',1.2),('c4',11,4,'u','walk','c4','cell',1.2)]
lines={}
for _,_,a,b,w,h in ROOMS:
    for k,c,p,q in(('u',b,a,a+w),('u',b+h,a,a+w),('v',a,b,b+h),('v',a+w,b,b+h)): lines.setdefault((k,c),set()).update(range(r(p*2),r(q*2)))
walls=[]
for (k,c),cells in sorted(lines.items()):
    gaps=[((u if k=='u' else v)-w/2,(u if k=='u' else v)+w/2) for _,u,v,al,_a,_b,_l,w in DOORS if al==k and (v if k=='u' else u)==c]
    cs=sorted(cells); runs=[]; s=cs[0]
    for i,x in enumerate(cs):
        if i==len(cs)-1 or cs[i+1]!=x+1: runs.append((s/2,(x+1)/2)); s=cs[i+1] if i<len(cs)-1 else 0
    for a,b in runs:
        pts=[a]+[z for g in sorted(gaps) if a<g[0]<b for z in g]+[b]
        for p,q in zip(pts[::2],pts[1::2]):
            back=c==0; front=(k=='u' and c==11)or(k=='v' and c==20); e=5
            x0,x1=p*S-(e if p==a else 0),q*S+(e if q==b else 0); o=dict(h=60 if back else 18 if front else 44,c=[58,62,80],skin='p9')
            if front or back: o['keep']=1
            o.update(dict(u0=r(x0),u1=r(x1),v0=r(c*S-e),v1=r(c*S+e)) if k=='u' else dict(u0=r(c*S-e),u1=r(c*S+e),v0=r(x0),v1=r(x1))); walls.append(o)
F=[]
def f(k,u,v,al='u',id=None,**o): F.append(dict(k=k,u=r(u*S),v=r(v*S),al=al,**({'id':id} if id else {}),**o))
f('stairsup',2,.8)
f('desk',5.4,.55,id='k0');f('barricade',7.3,2.9);f('barricade',9.6,1.2);f('barricade',12.1,2.9);f('cabinet',15.3,.35,id='k1')
f('rack',18,.3,id='r0',always=1);f('gear',19.4,2.2,id='r1',always=1);f('gear',16.7,3.45,id='r2',always=1)
for i,u in enumerate((1.25,3.75,6.25,8.75,11.05)): f('bunk',u+(.55 if i else .6),7.55 if i else 6.2,id=f'b{i}' if i else None) if i else f('bunk',.5,5.6,'v')
f('cage',16.3,4.55);f('cage',18.7,4.55);f('gear',19.4,7.3,id='g0');f('tools',12.9,7.55,id='g1')
f('pipes',3.9,10.75,w=6);f('pipes',9.6,10.75,w=4.4);f('gear',3.4,8.5,id='g2');f('gear',9.3,8.45,id='g3')
f('cabinet',12.6,8.35,id='k2');f('gear',15.3,10.4,id='g4')
f('lift',18.5,10.1)
SIZE=dict(stairsup=(112,80),desk=(66,30),cabinet=(38,18),barricade=(54,12),gear=(30,24),tools=(80,26),rack=(150,16),bunk=(66,28),cage=(96,40),pipes=(0,14),lift=(0,0))
low=[]
for o in F:
    w,d=SIZE[o['k']]; w=r(o.get('w',0)*S) or w; o['w'],o['d']=w,d
    if o['k']=='lift': continue
    if o['al']=='v': w,d=d,w
    low.append([r(o['u']-w/2),r(o['v']-d/2),r(o['u']+w/2),r(o['v']+d/2)])
props=[dict(cell=c,u=r(u*S),v=r(v*S),size=z,light=l,r=q) for c,u,v,z,l,q in((12,5.6,8.5,.7,None,7),(12,7,8.4,.7,None,7),(10,11.4,8.5,.8,None,9),(30,13.7,8.45,.9,None,9),(30,4.5,3.5,.9,None,9),(6,19.4,8.6,1,None,10),(12,12.5,10.5,.7,None,7),(10,.5,10.4,.8,None,9))]
RIOT=[(5.2,2.6),(7.8,1.5),(10.8,1.6),(13.2,2),(9,3.2),(12.7,5.3),(15.3,6.2),(18.8,6.6),(16.6,7),(10.8,9.5),(16.8,8.8),(14.2,9.8),(19,9)]
camps=[['riot',r(u*S),r(v*S)] for u,v in RIOT]+[['handler',r(17.6*S),r(6.1*S)],['sniper',r(14.8*S),r(1.5*S)],['stray',r(5.2*S),r(9.6*S)],['stray',r(6.4*S),r(9.9*S)],['runner',r(8.2*S),r(9.5*S)]]
stuck=[c for c in camps if any(a-12<c[1]<x+12 and b-12<c[2]<y+12 for a,b,x,y in low+[[w['u0'],w['v0'],w['u1'],w['v1']] for w in walls])]
x0,y0,W,HH=-V1-280,-400,U1+V1+560,(U1+V1)//2+820
X,Y=np.meshgrid(np.arange(W)+x0,np.arange(HH)+y0); U=Y+X/2; V=Y-X/2; iu,iv=np.floor(U).astype(int),np.floor(V).astype(int); N=rs.rand(HH,W); c=np.zeros((HH,W,3)); c[:]=(22,20,26); c[N<.1]=(27,24,31)
BASE=dict(up=((66,66,76),(60,60,70)),walk=((76,78,88),(69,71,81)),armory=((78,70,66),(70,63,60)),kennel=((74,68,64),(67,62,58)),tunnel=((54,62,60),(50,57,56)),vent=((62,70,72),(56,64,67)),lift=((70,70,80),(64,64,73)))
for id,_,a,b,w,h in ROOMS:
    m=(U>=a*S)&(U<(a+w)*S)&(V>=b*S)&(V<(b+h)*S); t=20 if id=='tunnel' else 60 if id[0]=='c' else 28; q=(iu//t+iv//t)%2; p0,p1=BASE.get(id,((72,62,66),(68,59,63)))
    c[m&(q==0)]=p0; c[m&(q==1)]=p1; c[m&((iu%t<1)|(iv%t<1))]*=.72; c[m&(N<.07)]*=.88
    near=np.minimum(np.minimum(U-a*S,(a+w)*S-U),np.minimum(V-b*S,(b+h)*S-V)); c[m]*=np.clip(.68+near/80,.68,1)[m][:,None]
B=lambda a,b,w,h:(U>=a*S)&(U<(a+w)*S)&(V>=b*S)&(V<(b+h)*S)
def stripe(mask,a=(176,146,70),b=(40,37,44)): s=((U+V)//10).astype(int)%2; c[mask&(s==1)]=a; c[mask&(s==0)]=b
c[B(4.3,1.35,11.4,.06)]=(150,60,52); c[B(4.3,3.1,11.4,.06)]=(150,60,52)       # the lines the light sweeps between
stripe(B(15.55,1.2,.13,1.6)); stripe(B(17.4,8.95,2.2,.12)); stripe(B(17.4,10.75,2.2,.12)); c[B(.3,9.9,11.4,.34)]*=.55  # the drain
g=Image.fromarray(c.clip(0,255).astype('uint8')); d=ImageDraw.Draw(g); at=lambda u,v:(u*S-v*S-x0,(u*S+v*S)/2-y0)
for i,u in enumerate((1.25,3.75,6.25,8.75,11)): # cell numbers in the walk and by the stairs
    x,y=at(u,3.55); pts=dict([(1,[(0,-1),(0,1)]),(2,[(-.5,-1),(.5,-1),(.5,0),(-.5,0),(-.5,1),(.5,1)]),(3,[(-.5,-1),(.5,-1),(.5,0),(-.2,0),(.5,0),(.5,1),(-.5,1)]),(4,[(-.5,-1),(-.5,0),(.5,0),(.5,-1),(.5,1)]),(0,[(-.5,-1),(.5,-1),(.5,1),(-.5,1),(-.5,-1)])])[i]
    d.line([at(u+.1+a*.24,3.56+b*.2) for a,b in pts],fill=(176,164,140),width=3)
for _ in range(130):
    u,v,a=random.uniform(.2,19.8),random.uniform(.2,10.8),random.random()*6.28; x,y=at(u,v)
    for _ in range(random.randint(3,8)): a+=random.uniform(-.8,.8);L=random.randint(4,10);nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5;d.line([(x,y),(nx,ny)],fill=(38,35,43));x,y=nx,ny
for _ in range(34): u,v,z=random.uniform(.5,11.5),random.uniform(8.5,10.6),random.randint(6,20); x,y=at(u,v); d.ellipse((x-z,y-z/2,x+z,y+z/2),fill=random.choice([(38,46,44),(44,54,50)]))
for _ in range(20): u,v,z=random.uniform(12.5,19.6),random.uniform(4.9,7.6),random.randint(3,8); x,y=at(u,v); d.ellipse((x-z,y-z/2,x+z,y+z/2),fill=(52,44,44))
g.quantize(150,dither=Image.Dither.NONE).save(H+'/zone_precells.png',optimize=True)
glows=[[r(u*S),66,r(v*S),k,p] for u,v,k,p in((2,2.4,'#ffb070',8500),(6.2,2.2,'#a8c8ff',9500),(10.6,2.2,'#a8c8ff',9500),(14.4,2.2,'#a8c8ff',9500),(18,2.2,'#ffce8a',9500),(3.6,6,'#ff9a70',5500),(7.6,6,'#ff9a70',5500),(14.4,6.2,'#ffd9a0',9000),(18,6.4,'#ffd9a0',8500),(3,9.6,'#7fe0a0',8000),(8,9.6,'#7fe0a0',8000),(14,9.6,'#8ff0e0',8500),(18.2,9.4,'#a8c8ff',9500))]
beacon=[[r(u*S),56,r(v*S),'#ff2a1a',0] for u,v in((2,1.5),(6.4,1),(12,1),(18,1),(15.4,5),(5,9),(17.6,8.8))]
z=json.load(open(H+'/uptown.json'))
json.dump(dict(name='Precinct 9',id='precells',danger='carry',inside=1,ground_file='zone_precells.png',ground=dict(x=x0,y=y0,w=W,h=HH),top=y0,limit=dict(u0=6,u1=U1-6,v0=6,v1=V1-6),start=[r(2*S),r(2.7*S)],buildings=[],boxes=walls,low=low,things=F,glows=glows+beacon,
  rooms=[dict(id=i,n=n,u0=a*S,v0=b*S,u1=(a+w)*S,v1=(b+h)*S) for i,n,a,b,w,h in ROOMS],doors=[dict(id=i,u=r(u*S),v=r(v*S),al=al,a=a,b=b,w=r(w*S),lock=l) for i,u,v,al,a,b,l,w in DOORS],
  panels=[dict(id='p1',u=r(11.3*S),v=7),dict(id='p2',u=r(15.2*S),v=4*S+7)],sweep=dict(u0=r(5*S),u1=r(13.6*S),v=r(2.2*S),r=40),upstairs=[r(2*S),r(1.75*S)],lift=[r(18.5*S),r(10*S)],calls=[[r(2*S),r(2.6*S)],[r(17.6*S),r(9.3*S)]],
  cells=[dict(door=f'c{i}',bunk=f'b{i}',u=r(u*S),v=r(5.5*S)) for i,u in((1,3.6),(2,6.1),(3,8.6),(4,11))],riots=len(RIOT),men=9,lootn=6,sheets=['scavenger','sawchief'],
  lamps=[],props=props,cars=[],paths=[],count=[],stand=[],camps=camps,sprites=[],spots=[],gates=[],ways=[dict(to='precinct',n='Stairs to the street floor',u=r(2*S),v=r(1.9*S)),dict(to='evidence',n='Lift to evidence',u=r(18.5*S),v=r(10*S))],labels=[dict(n=n,u=(a+w/2)*S,v=(b+h/2)*S) for i,n,a,b,w,h in ROOMS if i[0]!='c' or i=='c2'],
  art=z['art'],scale=1.65,height=z['height']),open(H+'/zone_precells.json','w'),separators=(',',':'))
print('walls',len(walls),'things',len(F),'stuck',stuck)
