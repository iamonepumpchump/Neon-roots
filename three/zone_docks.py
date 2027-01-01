"""Old Docks for the playable page (play.html): the harbor from the branch one-old-docks (look/maps/zone.js and look/zone_ground.py),
moved into a zone of its own. Writes zone_docks.json and zone_docks.png, and opens the two gates that lead here (Uptown's Harbor
road and Home Block's Rail tunnel). Run after zones.py and zone_precinct.py. Free: made from art we have.
The harbor is the old one turned over (new u = 700 - old u), so the sea lies east and the gates match the zone picture:
Uptown north, Home Block west, Night Market south. u runs down-right, v runs down-left: screen x = u-v, y = (u+v)/2"""
import json,math,random,os
import numpy as np
from PIL import Image,ImageDraw
HERE=os.path.dirname(os.path.abspath(__file__)); random.seed(21); rs=np.random.RandomState(21)
SU,SV,CY=700,1700,1150            # the land is SU wide and SV long. CY: the line the walkway, ship and island sit on
ISLE=(1500,CY,170); TITAN=(380,935)
LIMIT=dict(u0=6,u1=1676,v0=6,v1=SV-6)
ROOM=[(480,108,652,252),(418,158,480,252)] # the green card room's two floors
# nothing here runs dead straight (his ask, Jan 1): both roads wander, and the sea has taken bites out of the quay
RC=lambda v:180+36*np.sin(3*np.pi*np.asarray(v,float)/SV)                   # the middle of the road from Uptown, at v
EC=lambda u:CY+26*np.sin(2*np.pi*np.clip(np.asarray(u,float),-400,SU)/SU)   # the middle of the rail road, at u
NOTCH=[(930,70,44),(310,28,30)]                                            # where the quay has fallen in: middle, half length, depth
def EDGE(v):
    v=np.asarray(v,float); e=np.full(v.shape,float(SU))
    for c,h,d in NOTCH: e-=np.floor(d*np.sqrt(np.clip(1-((v-c)/h)**2,0,1))/11)*11
    return e

def kind(U,V):
    """R road, P pavement, C dock concrete, G card room floor, W water, K planks, H the ship's deck, I the island"""
    U=np.asarray(U,float); V=np.asarray(V,float); K=np.full(U.shape,'C',dtype='<U1'); I=lambda a,b,c,d:(U>=a)&(U<b)&(V>=c)&(V<d); w=abs(V-CY)
    K[U<RC(V)-60]='P'; K[(V<0)|(V>=SV)]='P'
    for a,b,c,d in ROOM: K[I(a,b,c,d)]='G'
    K[abs(U-RC(V))<60]='R'; K[(U<SU)&(abs(V-EC(U))<60)]='R'
    K[(U>=EDGE(V))|I(400,SU,560,800)|I(600,660,1290,1350)]='W'          # the sea, the harbor basin, the crane's slot
    K[I(490,590,556,804)]='K'; K[I(690,830,CY-30,CY+30)]='K'; K[I(1200,1370,CY-25,CY+25)]='K' # boat bridge, sea walkway, bridge to the island
    K[(I(820,1180,0,1e4)&(w<75))|((U>=1180)&(U<1240)&(w<75-(U-1180)))]='H'
    K[np.hypot(U-ISLE[0],V-ISLE[1])<ISLE[2]]='I'
    return K
wet=lambda u,v:str(kind(u,v))=='W'

# ---------- ground ----------
def paint(x0,y0,W,H,gates,fish):
    X,Y=np.meshgrid(np.arange(W)+x0,np.arange(H)+y0); U=Y+X/2; V=Y-X/2; K=kind(U,V); N=rs.rand(H,W); c=np.zeros((H,W,3)); iu,iv=np.floor(U).astype(int),np.floor(V).astype(int)
    def fill(m,a): c[m]=a
    m=K=='P'; q=((iu//30)*7+(iv//30)*13)%5
    for i,col in((0,(98,88,86)),(1,(98,88,86)),(2,(98,88,86)),(3,(92,83,82)),(4,(104,93,90))): fill(m&(q==i),col)
    fill(m&(N<.06),(92,83,82)); fill(m&((iu%30<1)|(iv%30<1)),(66,58,62))
    m=K=='C'; q=((iu//60)*3+(iv//60)*5)%3
    for i,col in((0,(76,92,90)),(1,(71,87,86)),(2,(81,96,94))): fill(m&(q==i),col)
    fill(m&(N<.05),(64,78,78)); fill(m&((iu%60<2)|(iv%60<2)),(52,62,64))
    m=K=='G'; fill(m,(70,92,82)); fill(m&((iu//18+iv//18)%2==1),(64,86,77)); fill(m&((iu%18<1)|(iv%18<1)),(50,66,60))
    m=K=='R'; fill(m,(56,55,64)); fill(m&(N<.1),(61,60,68))
    fill(m&(abs(U-RC(V))<3)&((V<1076)|(V>1224))&(iv%46<24),(124,112,92))
    # the rails from the tunnel run down the middle of their road to a buffer at the walkway
    rl=m&(U<SU-26); off=abs(V-EC(U)); fill(rl&(off<15)&(iu%11<4),(43,40,47)); fill(rl&(abs(off-9)<1.6),(132,130,142)); fill(rl&(abs(off-9)<.6),(176,174,186))
    fill(m&(U>=SU-26)&(U<SU-18)&(off<17),(150,52,44)); fill(m&(U>=SU-26)&(U<SU-18)&(off<17)&(iv%8<4),(196,190,180))
    # wood and rust out over the water
    m=K=='K'; fill(m,(122,96,66)); along=(V>555)&(V<805)&(U<600); fill(m&along&(iv%9<2),(84,64,46)); fill(m&~along&(iu%18<2),(92,70,48)); fill(m&(N<.05),(104,82,58))
    m=K=='H'; fill(m,(108,66,52)); fill(m&(iu%34<2),(86,52,42)); fill(m&(N<.12),(96,58,46)); fill(m&(rs.rand(H,W)<.03),(132,84,56))
    m=K=='I'; fill(m,(112,104,82)); fill(m&(N<.16),(100,92,74)); fill(m&(rs.rand(H,W)<.03),(134,122,94)); D=np.hypot(U-ISLE[0],V-ISLE[1]); fill(m&(D>ISLE[2]-7),(196,180,130))
    sea=K=='W'; fill(sea,(27,54,75))
    # curbs, and yellow and black along every edge a man can fall off
    P=(K=='P'); near=np.zeros_like(P); edge=np.zeros_like(P); rim=np.zeros_like(P)
    for a,b in((4,0),(-4,0),(0,4),(0,-4)): near|=np.isin(kind(U+a,V+b),['R','C'])
    fill(P&near,(126,114,108))
    for a,b in((9,0),(-9,0),(0,9),(0,-9)): edge|=kind(U+a,V+b)=='W'
    for a,b in((3,0),(-3,0),(0,3),(0,-3)): rim|=kind(U+a,V+b)=='W'
    s=np.isin(K,['C','R','P'])&edge&(U>0)&(V>0)&(V<SV); fill(s&(((U+V)//12).astype(int)%2==1),(176,146,70)); fill(s&(((U+V)//12).astype(int)%2==0),(44,40,46))
    fill((K=='K')&rim,(64,48,32)); fill((K=='H')&rim,(46,28,24))
    # the Titan's ring, the Leviathan's, the safe ground round each open gate, and a mark at every fishing spot
    D=np.hypot(U-TITAN[0],V-TITAN[1])
    for r in(112,60): fill((K=='C')&(abs(D-r)<2.5),(150,62,54))
    D=np.hypot(U-ISLE[0],V-ISLE[1]); fill((K=='I')&(abs(D-70)<2.5),(150,62,54))
    for gu,gv,r in gates:
        D=np.hypot(U-gu,V-gv); ang=np.floor((np.arctan2(V-gv,U-gu)+np.pi)/(2*np.pi)*48).astype(int); ok=~sea; m=(abs(D-r)<2.5)&(ang%2==0)&ok; fill(m,(88,208,122)); m=(D<r)&ok; c[m]=c[m]*.9+np.array((88,208,122))*.06
    land=~np.isin(K,['W','K','H','I'])
    sh=np.zeros((H,W))
    for _ in range(int(W*H/17000)):
        cx,cy,r=rs.randint(W),rs.randint(H),rs.randint(18,64); y1,y2,x1,x2=max(0,cy-r//2),min(H,cy+r//2),max(0,cx-r),min(W,cx+r); e=((X[y1:y2,x1:x2]-x0-cx)/r)**2+((Y[y1:y2,x1:x2]-y0-cy)/(r/2))**2; sh[y1:y2,x1:x2]+=(e<1-rs.rand(*e.shape)*.25)*rs.choice([-7,-5,5])
    c+=sh[...,None]*land[...,None]
    c[land&((U<-4)|(V<-4)|(V>SV+4))]*=.72
    # the quay walls: water that has something standing just up the picture from it
    for d,col in((16,(20,22,30)),(13,(58,54,60)),(3,(84,78,80))):
        up=kind(U-d,V-d); fill(sea&np.isin(up,['C','R','P','G','I']),col); fill(sea&np.isin(up,['K','H']),tuple(int(z*.62) for z in col))
    base=Image.fromarray(c.clip(0,255).astype('uint8')); g=base.copy(); d=ImageDraw.Draw(g)
    for _ in range(int(W*H/21000)): # cracks
        x,y,a=random.randrange(W),random.randrange(H),random.random()*6.28
        for _ in range(random.randint(4,10)): a+=random.uniform(-.8,.8);L=random.randint(4,11);nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5;d.line([(x,y),(nx,ny)],fill=(38,35,43));x,y=nx,ny
    for _ in range(int(W*H/5200)): # grit
        x,y,w=random.randrange(W),random.randrange(H),random.randint(2,5); d.polygon([(x,y),(x+w,y-2),(x+w+2,y+1),(x+2,y+3)],fill=random.choice([(112,102,96),(88,80,80),(134,122,104)]),outline=(28,26,32))
    at=lambda u,v:(u-v-x0,(u+v)/2-y0); on=lambda u,v,k='CRP':6<u<SU-6 and 6<v<SV-6 and str(kind(u,v)) in k; rnd=random.uniform
    def some(n,k='CRP',box=(0,0,SU,SV)):
        got=0
        for _ in range(n*30):
            u,v=rnd(box[0],box[2]),rnd(box[1],box[3])
            if on(u,v,k): got+=1; yield u,v
            if got>=n: return
    for a,b,a2,b2 in((300,1000,430,1050),(430,1330,560,1380),(300,280,430,330),(560,1560,690,1610),(250,1225,380,1275)): # empty container bays
        d.line([at(a,b),at(a2,b),at(a2,b2),at(a,b2),at(a,b)],fill=(150,132,78),width=2); d.line([at(a,b),at(a2,b2)],fill=(112,102,72),width=1)
    for u,v in some(16,'R'): # tyre marks
        a=rnd(0,6.28); L=rnd(30,70); bend=rnd(-.5,.5)
        for o in(-5,5):
            pts=[]
            for i in range(9): t=i/8*L; aa=a+bend*i/8; pts.append(at(u+math.cos(aa)*t-math.sin(a)*o,v+math.sin(aa)*t+math.cos(a)*o))
            d.line(pts,fill=(40,38,46),width=2)
    for u,v in some(30): # puddles: dark and ragged, with a thin edge of sky
        x,y=at(u,v); w=rnd(10,24); blobs=[(x+rnd(-w,w)*.7,y+rnd(-w,w)*.3,w*rnd(.5,1)) for _ in range(4)]
        for bx,by,bw in blobs: d.ellipse((bx-bw-1,by-bw/2-1,bx+bw+1,by+bw/2+1),fill=(66,84,100))
        for bx,by,bw in blobs: d.ellipse((bx-bw,by-bw/2,bx+bw,by+bw/2),fill=(42,50,64))
        d.line([(x-w*.4,y-1),(x+w*.2,y-1)],fill=(58,72,92))
    for u,v in some(10): # oil, with its sheen
        x,y=at(u,v); w=rnd(7,16); d.ellipse((x-w,y-w/2,x+w,y+w/2),fill=(30,28,36)); d.arc((x-w*.7,y-w*.35,x+w*.7,y+w*.35),20,150,fill=random.choice([(150,60,140),(60,150,160),(160,140,60)]),width=1)
    for u,v in some(9,'C',(250,520,700,560)): # what the fish leave behind
        x,y=at(u,v); w=rnd(4,10); d.ellipse((x-w,y-w/2,x+w,y+w/2),fill=random.choice([(92,44,44),(80,40,46),(110,54,48)]))
    for u,v in some(12,'C'): # spray paint
        x,y=at(u,v); col=random.choice([(214,64,160),(60,210,214),(232,200,70),(120,230,120)]); pts=[(x,y)]
        for _ in range(random.randint(5,9)): x+=rnd(4,11); y+=rnd(-7,7); pts.append((x,y))
        d.line(pts,fill=tuple(int(z*.45) for z in col),width=4); d.line(pts,fill=col,width=2)
    for u,v in some(10,'CP'): # drains
        x,y=at(u,v); d.ellipse((x-11,y-6,x+11,y+6),fill=(66,66,74),outline=(26,24,30)); [d.line([(x-7,y+k),(x+7,y+k)],fill=(30,28,36)) for k in(-3,0,3)]
    for u,v in some(420,'CP'): # weeds in the cracks
        x,y=at(u,v); col=random.choice([(62,104,66),(84,128,72),(52,86,60)])
        for k in range(random.randint(2,4)): d.line([(x+k*2,y),(x+k*2+random.randint(-2,2),y-random.randint(2,5))],fill=col)
    for u,v in some(240): # litter
        x,y=at(u,v); w=random.randint(2,4); d.polygon([(x,y),(x+w,y-1),(x+w+1,y+1),(x+1,y+2)],fill=random.choice([(176,170,156),(150,70,60),(70,120,140),(170,150,90)]))
    rip=base.copy(); rd=ImageDraw.Draw(rip)
    for _ in range(int(W*H/900)): # ripples
        x,y=random.randrange(W),random.randrange(H); rd.line([x,y,x+random.randrange(8,30),y],fill=random.choice([(38,74,96),(38,74,96),(38,74,96),(62,104,126)]),width=2)
    open_sea=sea&(c[...,2]>70); a=np.where(land[...,None],np.array(g),np.where(open_sea[...,None],np.array(rip),np.array(base)))
    g=Image.fromarray(a.astype('uint8')); d=ImageDraw.Draw(g)
    for u,v in fish:
        x,y=at(u,v); d.ellipse((x-17,y-9,x+17,y+9),outline=(20,40,52),width=4); d.ellipse((x-16,y-8,x+16,y+8),outline=(96,236,236),width=2)
    return g

# ---------- what stands here ----------
B,boxes,deco,props,cars,lamps,sprites=[],[],[],[],[],[],[]
A=json.load(open(HERE+'/uptown.json'))
GL=['92,58,38','50,104,100','110,60,70','110,84,50','116,52,104']; T=[None,[1.14,.95,.86],[.86,.98,1.16],[.9,1.1,.95],[1.12,.92,.98]]
def put(a,u,v,n=1,al=1,t=0,glow=1):
    for i in range(n): x,y=u+(127*i if al else 0),v+(0 if al else 127*i); B.append(dict(art=a,u0=x,v0=y,u1=x+127,v1=y+127,tint=T[t],glow=GL[(x+y)//7%5] if glow and i==n//2 else None,name=None))
put('homes',270,40,1,t=2); put('fix',280,1530,2,t=1)
# the city beyond the edges: tall behind, low in front. Nobody walks there
hi=['hotel','office','flats','homes','office','hotel']; lo=['fix','ramen','gear','bar2']
def back(a,u,v): B.append(dict(art=a,u0=u,v0=v,u1=u+127,v1=v+127,tint=random.choice(T),glow=None,name=None,far=1))
for i,v in enumerate(range(-20,1700,140)):
    if not 1010<v<1230: back(hi[i%6],-150,v)
    if not 980<v<1260: back(hi[(i+3)%6],-310,v+40)
for i,u in enumerate(range(-20,600,140)):
    if not 0<u<250: back(hi[(i+1)%6],u,-150)
    back(hi[(i+4)%6],u+40,-310)
for i,u in enumerate(range(270,640,170)): back(lo[i%4],u,SV+180)
RED,TEAL,OLIVE,SAND,BLUE,RUST=[150,64,56],[62,108,122],[96,112,74],[150,120,70],[58,76,120],[112,72,58]
def con(u,v,al,n,c): L,W=(130,50) if al else (50,130); boxes.append(dict(u0=u,v0=v,u1=u+L,v1=v+W,h=54*n,c=c,cor=1))
def up(u0,v0,u1,v1,z,h,c,**k): deco.append(dict(u0=u0,v0=v0,u1=u1,v1=v1,z=z,h=h,c=c,keep=1,**k)) # a piece that is only looked at: on a roof, in the air or out on the water
# containers for cover: the north yard, the Titan's quay, the container yard and the west side
for a in((420,30,1,1,OLIVE),(560,20,1,2,SAND),(300,210,1,1,TEAL),(535,830,0,1,TEAL),(560,1010,1,1,RED),(250,1020,1,2,OLIVE),
         (420,1250,1,1,TEAL),(304,1300,0,2,RED),(440,1400,1,2,SAND),(600,1440,0,1,OLIVE),(560,1620,1,1,BLUE),(6,300,0,1,RED),(6,700,0,2,TEAL),(6,1350,0,1,SAND)): con(*a)
# the fish processor, on the far side of the basin from the Uptown gate
boxes.append(dict(u0=400,v0=340,u1=670,v1=510,h=112,c=[84,112,120],cor=1,lit=1))
up(430,360,520,430,112,28,[104,104,112],cor=1); up(580,370,600,390,112,38,[90,84,84]); up(615,370,635,390,112,30,[90,84,84])
# the green card room: thin walls, the taller ones at the back. Its door stands open for now
for u0,v0,u1,v1,h in((480,100,652,108,56),(410,150,480,158,56),(410,158,418,260,56),(480,108,488,185,56),(480,238,488,260,44),(652,100,660,260,44),(602,252,652,260,44),(488,252,546,260,44),(418,252,480,260,44)):
    boxes.append(dict(u0=u0,v0=v0,u1=u1,v1=v1,h=h,c=[92,104,98],cor=1))
# the crane stands over its slot, its arm out over the sea
for u,v in((586,1276),(662,1276),(586,1352),(662,1352)): boxes.append(dict(u0=u,v0=v,u1=u+12,v1=v+12,h=226,c=[170,126,50],keep=1))
for v in(1276,1352): up(586,v,674,v+12,120,8,[140,102,42])
up(580,1270,680,1370,226,14,[150,112,46],cor=1); up(560,1310,900,1330,240,18,[186,138,54],cor=1); up(600,1296,652,1344,258,40,[104,96,92],lit=1)
up(839,1318,843,1322,128,112,[30,28,34]); up(826,1310,856,1330,114,14,[120,60,50])
# moored boats
def boat(u,v,c):
    up(u,v,u+150,v+56,0,20,c); up(u+12,v+6,u+138,v+50,20,4,[120,96,66]); up(u+80,v+10,u+126,v+46,24,36,[146,140,130],lit=1); up(u+86,v+16,u+120,v+40,60,6,[90,60,54]); up(u+40,v+24,u+46,v+30,24,62,[70,60,54])
boat(630,630,[120,58,50]); boat(800,400,[58,86,110]); boat(780,1480,[84,100,66]); boat(850,820,[110,84,52])
# the half-sunk ship: what is left of its bridge, and a funnel
boxes.append(dict(u0=1040,v0=1085,u1=1120,v1=1145,h=64,c=RUST,cor=1,lit=1)); up(1058,1103,1080,1125,64,44,[70,60,58]); up(850,1080,1170,1084,0,22,[70,44,36]); up(1176,1090,1180,1210,0,22,[70,44,36])
for i,al,u,v,dir in((1,0,round(float(RC(430)))-32,430,0),(2,0,round(float(RC(1400)))+32,1400,3),(0,1,330,round(float(EC(330)))+36,2)): cars.append(dict(model=i,al=al,dir=dir,u=u,v=v,box=[u-(40 if al else 18),v-(18 if al else 40),u+(40 if al else 18),v+(18 if al else 40)]))
for t in range(230,1690,150):
    if not 1040<t<1260: lamps.append([round(float(RC(t)))-68,t]); lamps.append([round(float(RC(t+70)))+68,t+70])
lamps+=[[370,540],[610,540],[370,820],[610,820],[390,300],[670,1240],[250,1080],[250,1220],[684,1104],[684,1196],[900,1216],[1382,1062],[1382,1238]]
gates=[dict(id='north',name='Harbor road',to='uptown',at='east',u=180,v=0,out='v-',w=104,arrive=[180,110],open=1),
  dict(id='west',name='Rail tunnel',to='home',at='east',u=0,v=CY,out='u-',w=104,arrive=[110,CY],open=1),
  dict(id='south',name='Canal bridge',to='market',u=180,v=SV,out='v+',w=104,arrive=[180,SV-110],open=0)]
# the 13 fishing spots: round the basin, beside the boat bridge, and along the sea wall
FISH=[(640,574),(450,574),(640,786),(450,786),(414,640),(414,730),(604,680),(476,680)]+[(round(float(EDGE(v)))+14,v) for v in(530,880,1020,1420,1660)]
# [who, u, v]. Strays and runners in packs, drones by the crane, divers round the Titan, cultists out by the Leviathan
camps=[['stray',300,290],['stray',335,312],['drone',470,300],
  ['stray',620,149],['stray',545,142],['stray',560,222],['brute',512,206],                       # the green room and its guard
  ['stray',330,450],['stray',300,505],['diver',330,610],['diver',310,720],['stray',540,640],['runner',540,730],
  ['diver',500,860],['diver',300,1000],['diver',470,1000],['titan',TITAN[0],TITAN[1]],
  ['stray',330,1262],['stray',365,1300],['stray',520,1350],['runner',340,1480],['drone',640,1250],['drone',540,1480],['brute',470,1520],['runner',620,1590],
  ['stray',60,500],['stray',78,545],['runner',60,900],['drone',70,1540],['stray',50,1590],['stray',84,1630],['stray',180,1500],
  ['cultist',900,1130],['cultist',990,1195],['cultist',1150,1160],['cultist',1405,1150],['cultist',1470,1260],['leviathan',ISLE[0]+30,ISLE[1]]]
# things to search: cargo crates (three of them in the green room), the wreck's brass, and the fishing spots
CARGO=[(510,128),(637,228),(446,190),(660,1060),(300,1680),(940,1205),(1560,1100)]
for u,v in CARGO: props.append(dict(cell=6,u=u,v=v,size=1.15,light=None,r=11,find='cargo'))
finds=[dict(kind='wreck',id='w0',u=1080,v=1168,r=64)]+[dict(kind='fish',id='f%d'%i,u=u,v=v,r=52) for i,(u,v) in enumerate(FISH)]
spots=[dict(kind='refiner',u=495,v=532,n='Fish processor')]
# ---------- life ----------
# people on foot keep to the kerb on the town side, out of the way of the fighting
kerb=lambda a,b:[[round(float(RC(v)))-76,v] for v in range(a,b,80)]
paths=[kerb(170,1040)+kerb(170,1040)[::-1],kerb(1270,1680)+kerb(1270,1680)[::-1]]; count=[3,2]
stand=[[84,150,2],[58,126,1],[560,534,4],[96,1228,3]]
LIT=[(8,62,150,1.6,'110,80,40',16),(5,30,96,1.25,'30,96,104',12),(7,104,196,1.1,'110,80,40',7),   # a ramen cart, a machine and a lantern inside the Uptown gate
  (5,70,1246,1.25,'104,34,78',12),(7,120,1062,1.1,'110,80,40',7),                                   # by the tunnel
  (29,430,528,1.4,'30,96,104',14),(7,672,528,1.1,'110,80,40',7),(7,536,274,1.1,'110,80,40',7),(7,612,274,1.1,'110,80,40',7),(7,1012,1088,1.1,'110,80,40',7),
  (12,318,268,.8,'150,84,30',7),(12,352,474,.8,'150,84,30',7),(12,346,1240,.8,'150,84,30',7),(12,52,522,.8,'150,84,30',7),(12,40,1612,.8,'150,84,30',7),(12,1462,1096,.8,'150,84,30',7)] # fires in barrels where the Strays gather
for i,u,v,z,l,r in LIT: props.append(dict(cell=i,u=u,v=v,size=z,light=l,r=r))
# neon that falls on the ground: [u, height, v, colour, strength]
glows=[[574,60,268,'#ff4ad0',9000],[535,70,520,'#4ae8ff',10000],[626,120,1322,'#ffb040',9000],[1128,60,1150,'#ff3a2a',8000],[1500,50,1150,'#3affc8',7000],[708,40,700,'#ff4ad0',6000],[330,70,1524,'#ffb040',8000],[30,60,760,'#4ae8ff',6000]]

# ---------- where a man can stand ----------
solid=[(b['u0'],b['v0'],b['u1'],b['v1']) for b in B+boxes]+[tuple(c['box']) for c in cars]
def clear(u,v,r):
    if any(u>a-r-2 and u<c+r+2 and v>b-r-2 and v<e+r+2 for a,b,c,e in solid): return False
    if any(math.hypot(u-a,v-b)<r+16 for a,b in lamps) or any(math.hypot(u-p['u'],v-p['v'])<r+p['r']+7 for p in props): return False
    if any(math.hypot(u-c[1],v-c[2])<r+26 for c in camps) or math.hypot(u-TITAN[0],v-TITAN[1])<150: return False
    if any(math.hypot(u-g['u'],v-g['v'])<175 for g in gates) or any(math.hypot(u-a,v-b)<60 for a,b in FISH) or math.hypot(u-495,v-532)<60: return False
    if any(a-8<u<c+8 and b-8<v<e+40 for a,b,c,e in ROOM): return False
    if any(wet(u+a,v+b) for a in(-r-6,0,r+6) for b in(-r-6,0,r+6)) or str(kind(u,v)) in 'RKHI' or abs(u-(float(RC(v))-76))<r+12: return False
    return 14<u<SU-14 and 14<v<SV-14
KIND=[(6,1.1,10,6),(12,.7,7,7),(10,1.2,12,4),(30,.9,9,1),(9,.9,8,1)]; bag=[k for k in KIND for _ in range(k[3])]
def scatter(a,b,c,e,n):
    for _ in range(n*40):
        if n<=0: break
        i,z,r,_w=random.choice(bag); u,v=random.uniform(a,c),random.uniform(b,e)
        near=any(abs(u-x)<r+14 or abs(u-X)<r+14 or abs(v-y)<r+14 or abs(v-Y)<r+14 for x,y,X,Y in solid if u>x-r-16 and u<X+r+16 and v>y-r-16 and v<Y+r+16)
        if not near and random.random()<.7 or not clear(u,v,r): continue
        props.append(dict(cell=i,u=round(u),v=round(v),size=z,light=None,r=r)); n-=1
for z in((14,190,150,1050,18),(14,1250,150,1690,11),(250,180,400,335,4),(410,268,690,335,4),(250,350,395,555,4),(250,560,392,800,5),(250,810,690,832,2),(520,960,690,1084,4),(250,1216,690,1690,20),(250,20,690,95,3)): scatter(*z)
# barrels out on the wreck and the island, so there is something to fight round
for u,v in((870,1100),(1010,1210),(1150,1215),(1430,1040),(1560,1230),(1600,1150)): props.append(dict(cell=12,u=u,v=v,size=.8,light=None,r=7))

# the water, as boxes nobody can step into: runs of wet squares, joined where they repeat on the next row
G=10; rowsW=[]
for j in range(SV//G):
    runs=[]; s=None; line=kind(np.arange(0,1680,G)+G/2,np.full(168,j*G+G/2))=='W'
    for i,wt in enumerate(list(line)+[False]):
        if wt and s is None: s=i
        if not wt and s is not None: runs.append((s*G,i*G)); s=None
    rowsW.append(runs)
shut=[]; live={}
for j,runs in enumerate(rowsW+[[]]):
    for r in list(live):
        if r not in runs: shut.append([r[0],live.pop(r),r[1],j*G])
    for r in runs: live.setdefault(r,j*G)

# ---------- checks: nothing starts inside something, and every place can be walked to from the Uptown gate ----------
def blocked(u,v):
    if u<LIMIT['u0'] or u>LIMIT['u1'] or v<LIMIT['v0'] or v>LIMIT['v1']: return True
    if any(a<u<c and b<v<d for a,b,c,d in shut): return True
    if any(a-9<u<c+9 and b-9<v<d+9 for a,b,c,d in solid): return True
    if any(abs(u-a)<8 and abs(v-b)<8 for a,b in lamps) or any(abs(u-p['u'])<p['r']+5 and abs(v-p['v'])<p['r']+5 for p in props): return True
    return False
N=8; free={(i,j) for i in range(0,1680//N+1) for j in range(0,SV//N+1) if not blocked(i*N,j*N)}
seen={(180//N,112//N)}; todo=list(seen)
while todo:
    i,j=todo.pop()
    for n in((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
        if n in free and n not in seen: seen.add(n); todo.append(n)
reach=lambda u,v,r=20:any((round(u/N)+a,round(v/N)+b) in seen for a in range(-r//N,r//N+1) for b in range(-r//N,r//N+1))
stuck=[c for c in camps if blocked(c[1],c[2]) or not reach(c[1],c[2],8)]
lost=[f for f in finds if not reach(f['u'],f['v'],f['r']-14)]+[p for p in props if p.get('find') and not reach(p['u'],p['v'],30)]+[g['id'] for g in gates if not reach(*g['arrive'])]+[s for s in spots if not reach(s['u'],s['v'],40)]

x0,y0,W,H=-1980,-330,3960,2360
g=paint(x0,y0,W,H,[(180,40,130),(40,CY,130)],FISH)
g.quantize(160,dither=Image.Dither.NONE).save(HERE+'/zone_docks.png',optimize=True)
json.dump(dict(name='Old Docks',id='docks',danger='carry',ground_file='zone_docks.png',ground=dict(x=x0,y=y0,w=W,h=H),top=-430,limit=LIMIT,start=[180,110],buildings=B,boxes=boxes,deco=deco,shut=shut,lamps=lamps,props=props,cars=cars,paths=paths,count=count,stand=stand,glows=glows,
  gates=gates,camps=camps,sprites=sprites,spots=spots,finds=finds,
  labels=[dict(n='Green room',u=566,v=60),dict(n='Fish quay',u=310,v=400),dict(n='Container yard',u=450,v=1380),dict(n='Half-sunk ship',u=1000,v=1060),dict(n='Leviathan island',u=1500,v=1010)],
  art=A['art'],scale=1.65,height=A['height']),open(HERE+'/zone_docks.json','w'),separators=(',',':'))
print('buildings',len(B),'boxes',len(boxes),'looked at',len(deco),'props',len(props),'camps',len(camps),'water boxes',len(shut),'stuck',stuck,'cannot be reached',lost)

# ---------- the two gates that lead here ----------
for zone,gid,at in(('uptown','east','north'),('home','east','west')):
    z=json.load(open(f'{HERE}/zone_{zone}.json'))
    for gt in z['gates']:
        if gt['id']==gid: gt.update(at=at,open=1)
    json.dump(z,open(f'{HERE}/zone_{zone}.json','w'),separators=(',',':'))
# Home Block's picture gets the ring of safe ground at the Rail tunnel, in a colour it already has, so nothing else in it changes
im=Image.open(HERE+'/zone_home.png'); pal=np.array(im.getpalette()[:768]).reshape(-1,3); k=int(np.argmin(((pal-np.array((88,208,122)))**2).sum(1)))
hx,hy=-1980,-330; px=im.load(); gu,gv,r=1660,850,130
for yy in range(int((gu+gv)/2-hy-r-4),int((gu+gv)/2-hy+r+4)):
    for xx in range(int(gu-gv-hx-2*r-4),int(gu-gv-hx+2*r+4)):
        X,Y=xx+hx,yy+hy; u,v=Y+X/2,Y-X/2; D=math.hypot(u-gu,v-gv)
        if abs(D-r)<2.5 and int((math.atan2(v-gv,u-gu)+math.pi)/(2*math.pi)*48)%2==0 and 0<=xx<im.width and 0<=yy<im.height: px[xx,yy]=k
im.save(HERE+'/zone_home.png',optimize=True)
