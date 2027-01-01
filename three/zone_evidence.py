"""Precinct 9, the last floor: evidence, the Shield Captain and the way out (his floor plan, Dec 31). Writes zone_evidence.json and its painted floor. Same rules as zone_precinct.py"""
import json,math,random,os
import numpy as np
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__)); S=56; U1,V1=20*S,11*S; random.seed(33); rs=np.random.RandomState(33); r=round
ROOMS=[('lift','Lift',0,0,4,4),('check','Checkpoint',4,0,5,4),('hall','Evidence hall',9,0,11,7),('ask','Interrogation',0,4,9,5),('sewer','Sewer',0,9,9,2),('vault','Vault',9,7,6,4),('out','Tunnel out',15,7,5,4)]
# id, u, v, the wall runs along, rooms, lock: 'push' opens by hand, 'boss' when the Captain falls, 'grate' is there on some runs only, width
DOORS=[('e1',4,2,'v','lift','check',0,1.5),('e2',9,2,'v','check','hall','push',1.6),('e3',6.5,4,'u','check','ask',0,1.5),('e4',9,5.6,'v','ask','hall',0,1.5),('e5',12,7,'u','hall','vault','boss',1.7),('e6',15,9,'v','vault','out',0,1.5),('e7',3,9,'u','ask','sewer','grate',1.2)]
GATE=(20,9,1.9)
lines={}
for _,_,a,b,w,h in ROOMS:
    for k,c,p,q in(('u',b,a,a+w),('u',b+h,a,a+w),('v',a,b,b+h),('v',a+w,b,b+h)): lines.setdefault((k,c),set()).update(range(r(p*2),r(q*2)))
walls=[]
for (k,c),cells in sorted(lines.items()):
    gaps=[((u if k=='u' else v)-w/2,(u if k=='u' else v)+w/2) for _,u,v,al,_a,_b,_l,w in DOORS if al==k and (v if k=='u' else u)==c]+([(GATE[1]-GATE[2]/2,GATE[1]+GATE[2]/2)] if (k,c)==('v',GATE[0]) else [])+([(4,4),(7,7)] if (k,c)==('v',9) else [])
    cs=sorted(cells); runs=[]; s=cs[0]
    for i,x in enumerate(cs):
        if i==len(cs)-1 or cs[i+1]!=x+1: runs.append((s/2,(x+1)/2)); s=cs[i+1] if i<len(cs)-1 else 0
    for a,b in runs:
        pts=[a]+[z for g in sorted(gaps) if a<g[0]<b for z in g]+[b]
        for p,q in zip(pts[::2],pts[1::2]):
            back=c==0; front=(k=='u' and c==11)or(k=='v' and c==20); e=5
            x0,x1=p*S-(e if p==a else 0),q*S+(e if q==b else 0); o=dict(h=60 if back else 18 if front else 44,c=[58,62,80],skin='p9')
            if front or back: o['keep']=1
            if (k,c)==('v',9) and p>=4 and q<=7.1: o['skin']='glass' # two-way glass: he sees in, they don't see out
            o.update(dict(u0=r(x0),u1=r(x1),v0=r(c*S-e),v1=r(c*S+e)) if k=='u' else dict(u0=r(c*S-e),u1=r(c*S+e),v0=r(x0),v1=r(x1))); walls.append(o)
F=[]
def f(k,u,v,al='u',id=None,**o): F.append(dict(k=k,u=r(u*S),v=r(v*S),al=al,**({'id':id} if id else {}),**o))
f('lift',1.9,1.5)
f('counter',5.9,.8);f('cabinet',8.3,.35,id='k0');f('rail',7.9,3.2,w=1.5)
f('desk',1.6,5.3);f('desk',4.6,5.5,id='k1');f('cabinet',.45,4.35,id='k2');f('bench',1.6,8.3);f('tools',7.6,8.45,id='g0');f('gear',5.2,8.45,id='g1')
f('gear',7.9,10.3,id='w0',always=0);f('gear',.7,10.4,id='w1');f('pipes',4.4,10.75,w=5)
f('safe',10.2,10.4,id='s0',always=1);f('safe',12.9,10.4,id='s1',always=1);f('gear',14.4,7.6,id='s2',always=1)
f('cabinet',19.4,.35,id='k3');f('gear',19.5,6.4,id='g2')
SHELF=[('h0',11.6,1.7,'v'),('h1',14,1.2,'u'),('h2',17.2,1.9,'v'),('h3',11.9,4.9,'v'),('h4',14.9,5.5,'u'),('h5',17.9,5,'v')]
SIZE=dict(safe=(44,34),counter=(150,24),bench=(70,18),rail=(0,8),desk=(66,30),cabinet=(38,18),barricade=(54,12),gear=(30,24),tools=(80,26),rack=(150,16),bunk=(66,28),cage=(96,40),pipes=(0,14),lift=(0,0))
low=[]
for o in F:
    w,d=SIZE[o['k']]; w=r(o.get('w',0)*S) or w; o['w'],o['d']=w,d
    if o['k']=='lift': continue
    if o['al']=='v': w,d=d,w
    low.append([r(o['u']-w/2),r(o['v']-d/2),r(o['u']+w/2),r(o['v']+d/2)])
props=[dict(cell=c,u=r(u*S),v=r(v*S),size=z,light=l,r=q) for c,u,v,z,l,q in((30,9.5,6.5,.9,None,9),(30,15.9,.6,.9,None,9),(6,19.3,10.3,1.1,None,10),(12,15.6,10.4,.7,None,7),(12,2,10.3,.7,None,7),(5,.5,7.4,1.15,'30,96,104',12),(10,16,7.5,.8,None,9))]
RIOT=[(7.2,2.2),(5.3,2.9),(3.2,7.2),(6.4,6.6),(7.9,7.4),(1.2,6.7),(13,3.4),(16.6,6.2),(18.8,3.2)]
camps=[['riot',r(u*S),r(v*S)] for u,v in RIOT]+[['handler',r(4.9*S),r(7.3*S)],['captain',r(15.2*S),r(3.4*S)]]
stuck=[c for c in camps if any(a-12<c[1]<x+12 and b-12<c[2]<y+12 for a,b,x,y in low+[[w['u0'],w['v0'],w['u1'],w['v1']] for w in walls]+[[u*S-(11 if al=='v' else 56),v*S-(56 if al=='v' else 11),u*S+(11 if al=='v' else 56),v*S+(56 if al=='v' else 11)] for _,u,v,al in SHELF])]
x0,y0,W,HH=-V1-280,-400,U1+V1+560,(U1+V1)//2+820
X,Y=np.meshgrid(np.arange(W)+x0,np.arange(HH)+y0); U=Y+X/2; V=Y-X/2; iu,iv=np.floor(U).astype(int),np.floor(V).astype(int); N=rs.rand(HH,W); c=np.zeros((HH,W,3)); c[:]=(22,20,26); c[N<.1]=(27,24,31)
BASE=dict(lift=((70,70,80),(64,64,73)),check=((80,80,90),(73,73,83)),hall=((72,68,78),(65,61,71)),ask=((70,76,82),(64,69,75)),sewer=((50,60,57),(46,55,53)),vault=((92,82,62),(83,74,57)),out=((60,64,64),(55,59,59)))
for id,_,a,b,w,h in ROOMS:
    m=(U>=a*S)&(U<(a+w)*S)&(V>=b*S)&(V<(b+h)*S); t=20 if id=='sewer' else 14 if id=='ask' else 28; q=(iu//t+iv//t)%2; p0,p1=BASE.get(id,((72,62,66),(68,59,63)))
    c[m&(q==0)]=p0; c[m&(q==1)]=p1; c[m&((iu%t<1)|(iv%t<1))]*=.72; c[m&(N<.07)]*=.88
    near=np.minimum(np.minimum(U-a*S,(a+w)*S-U),np.minimum(V-b*S,(b+h)*S-V)); c[m]*=np.clip(.68+near/80,.68,1)[m][:,None]
B=lambda a,b,w,h:(U>=a*S)&(U<(a+w)*S)&(V>=b*S)&(V<(b+h)*S)
def stripe(mask,a=(176,146,70),b=(40,37,44)): s=((U+V)//10).astype(int)%2; c[mask&(s==1)]=a; c[mask&(s==0)]=b
stripe(B(8.35,1.2,.13,1.6)); stripe(B(.9,2.45,2.1,.12)); stripe(B(11.1,6.5,1.8,.12)); stripe(B(19.3,8.1,.13,1.8)); c[B(.3,9.9,8.4,.34)]*=.55
for a,b,w,h in((9.6,.45,10,.05),(9.6,6.5,1.3,.05),(13.1,6.5,6.5,.05),(9.6,.45,.05,6),(19.6,.45,.05,6)): c[B(a,b,w,h)]=(170,62,54)  # the ring he fights in
g=Image.fromarray(c.clip(0,255).astype('uint8')); d=ImageDraw.Draw(g); at=lambda u,v:(u*S-v*S-x0,(u*S+v*S)/2-y0)
for _ in range(130):
    u,v,a=random.uniform(.2,19.8),random.uniform(.2,10.8),random.random()*6.28; x,y=at(u,v)
    for _ in range(random.randint(3,8)): a+=random.uniform(-.8,.8);L=random.randint(4,10);nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5;d.line([(x,y),(nx,ny)],fill=(38,35,43));x,y=nx,ny
for _ in range(34): u,v,z=random.uniform(.5,8.5),random.uniform(9.3,10.6),random.randint(6,20); x,y=at(u,v); d.ellipse((x-z,y-z/2,x+z,y+z/2),fill=random.choice([(38,46,44),(44,54,50)]))
for _ in range(60): u,v=random.uniform(9.5,19.5),random.uniform(.5,6.5); x,y=at(u,v); d.polygon([(x,y),(x+9,y-4),(x+14,y-1),(x+5,y+4)],fill=random.choice([(176,172,162),(150,146,140),(190,150,84),(128,120,112)]),outline=(48,44,52)) # bagged and labelled, once
g.quantize(150,dither=Image.Dither.NONE).save(H+'/zone_evidence.png',optimize=True)
glows=[[r(u*S),66,r(v*S),k,p] for u,v,k,p in((2,2.6,'#a8c8ff',9000),(6.4,2.2,'#ffd9a0',9500),(11.4,3.2,'#a8c8ff',10500),(15.2,3.4,'#ffb0a0',12500),(18.8,3.6,'#a8c8ff',10000),(3,6.4,'#8ff0e0',9000),(6.8,7,'#8ff0e0',8500),(4.5,10,'#7fe0a0',8000),(12,9,'#ffce6a',13000),(17.4,9,'#ffb070',9500))]
beacon=[[r(u*S),56,r(v*S),'#ff2a1a',0] for u,v in((6.4,1),(10.5,1),(15,.8),(19,2),(13,6.4),(18,6.4),(4,5))]
z=json.load(open(H+'/uptown.json'))
json.dump(dict(name='Precinct 9',id='evidence',danger='carry',inside=1,ground_file='zone_evidence.png',ground=dict(x=x0,y=y0,w=W,h=HH),top=y0,limit=dict(u0=6,u1=U1+14,v0=6,v1=V1-6),start=[r(1.9*S),r(2.7*S)],buildings=[],boxes=walls,low=low,things=F,glows=glows+beacon,
  rooms=[dict(id=i,n=n,u0=a*S,v0=b*S,u1=(a+w)*S,v1=(b+h)*S) for i,n,a,b,w,h in ROOMS],doors=[dict(id=i,u=r(u*S),v=r(v*S),al=al,a=a,b=b,w=r(w*S),lock=l) for i,u,v,al,a,b,l,w in DOORS],
  shelves=[dict(id=i,u=r(u*S),v=r(v*S),al=al) for i,u,v,al in SHELF],panels=[dict(id='p1',u=r(12.9*S),v=7),dict(id='p2',u=r(18.6*S),v=7)],upstairs=[r(1.9*S),r(2.2*S)],liftup=1,calls=[[r(2*S),r(2.9*S)],[r(3.9*S),r(6.5*S)]],wave=[2,5,10],
  riots=len(RIOT),men=7,lootn=5,sheets=['scavenger'],lamps=[],props=props,cars=[],paths=[],count=[],stand=[],camps=camps,sprites=[],spots=[],ways=[dict(to='precells',n='Lift to the cells',u=r(1.9*S),v=r(1.7*S))],labels=[dict(n=n,u=(a+w/2)*S,v=(b+h/2)*S) for i,n,a,b,w,h in ROOMS],
  gates=[dict(id='tunnel',name='Back to the street',sign='Way out',h=50,to='home',at='precinct',u=U1,v=9*S,out='u+',w=84,ring=30,arrive=[r(18*S),9*S],open=1)],
  art=z['art'],scale=1.65,height=z['height']),open(H+'/zone_evidence.json','w'),separators=(',',':'))
print('walls',len(walls),'things',len(F),'stuck',stuck)
