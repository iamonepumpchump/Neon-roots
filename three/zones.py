"""Zones for the playable page (play.html). Writes zone_uptown.json, zone_home.json, their ground pictures, the scrap mountain,
the barrier and the scrap drone's sheet. u runs down-right, v runs down-left: screen x = u-v, y = (u+v)/2. Free: made from art we have"""
import json,base64,io,random,math,sys,os
import numpy as np
from PIL import Image,ImageDraw
HERE=os.path.dirname(os.path.abspath(__file__)); LOOK=next(p for p in(HERE+'/../look','/home/claude/neon-roots/look') if os.path.exists(p+'/assets4.json'))
A=json.load(open(LOOK+'/assets4.json')); pic=lambda k:Image.open(io.BytesIO(base64.b64decode(A[k].split(',')[1])))
items=pic('items').convert('RGBA'); cell=lambda i:items.crop((i%8*64,i//8*64,i%8*64+64,i//8*64+64))
random.seed(11); rs=np.random.RandomState(11)
def png(im,name,n=160): im.quantize(n,dither=Image.Dither.NONE).save(f'{HERE}/{name}',optimize=True)

# ---------- pictures made from pieces we have ----------
def mountain():
    W,H=420,250; o=Image.new('RGBA',(W,H)); L=[]
    for row in range(15):
        q=row/14; y=int(70+q*150); half=int(24+q*160)
        for k in range(3+int(q*9)): L.append((y+random.randint(-6,6),W//2+random.randint(-half,half)))
    for y,x in sorted(L):
        i=random.choice([10,10,10,6,12,12,30,30,3,1,0,3]); s=random.choice([44,52,60,64]); p=cell(i).resize((s,s),0).rotate(random.choice([0,0,-20,25,90,-60]),expand=True)
        a=np.array(p).astype(float); k=random.uniform(.6,.95); a[...,:3]*=[k*1.02,k*.92,k*.85]; p=Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA'); o.alpha_composite(p,(max(0,min(W-p.width,x-p.width//2)),max(0,min(H-p.height,y-p.height//2-4))))
    a=np.array(o); a[...,3]=np.where(a[...,3]>127,255,0); o=Image.fromarray(a,'RGBA').crop(Image.fromarray(a,'RGBA').getbbox()); o.save(HERE+'/s_mountain.png',optimize=True); return o.size
def barrier():
    o=Image.new('RGBA',(60,34)); d=ImageDraw.Draw(o); d.rectangle((4,6,55,17),fill='#0b090e')
    for x in range(5,55):
        for y in range(7,17): o.putpixel((x,y),(214,164,58,255) if (x+y)//6%2 else (36,32,40,255))
    d.line((5,7,54,7),fill='#ffe09a')
    for x in(9,47): d.rectangle((x-1,17,x+4,31),fill='#0b090e'); d.rectangle((x,17,x+3,30),fill='#6a6674')
    for x in(12,48): d.ellipse((x-4,0,x+3,7),fill='#0b090e'); d.ellipse((x-3,1,x+2,6),fill='#ff5a3a')
    o.save(HERE+'/s_barrier.png',optimize=True)
def drone():
    """the scrap drone hovers: one drawing, moved. rows as on the other sheets: still, walk 6, attack 8, hit 5, fall 7"""
    b=cell(0); b=b.crop(b.getbbox()); rows=27; sh=Image.new('RGBA',(8*96,rows*96))
    def put(col,r,dy,ang,flip,tint=None,sq=1):
        p=b.transpose(0) if flip else b
        if sq!=1: p=p.resize((p.width,max(4,int(p.height*sq))),0)
        if ang: p=p.rotate(ang,expand=True,resample=0)
        if tint: a=np.array(p).astype(float); a[...,:3]=(a[...,:3]*(1-tint[1])+np.array(tint[0])*tint[1]); p=Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA')
        sh.alpha_composite(p,(col*96+48-p.width//2,r*96+max(0,min(96-p.height,86-p.height-dy))))
    for c in range(8):
        f=c>4; s=1 if f else -1; put(c,0,16,0,f)
        for i in range(6): put(c,1+i,16+[0,1,2,2,1,0][i],s*[5,6,7,7,6,5][i],f)
        for i in range(8): put(c,7+i,[17,20,22,14,11,13,15,16][i],[-s*8,-s*14,-s*18,s*14,s*18,s*8,0,0][i],f,((255,120,60),.35) if i in(1,2) else None)
        for i in range(5): put(c,15+i,[15,19,20,18,16][i],[-s*10,-s*24,s*16,-s*8,0][i],f,((255,255,255),.4) if i==0 else None)
        for i in range(7): put(c,20+i,[17,14,9,5,1,0,0][i],[-s*20,-s*55,-s*100,-s*130,-s*150,-s*165,-s*170][i],f)
    sh.save(HERE+'/m_drone.png',optimize=True)

# ---------- ground ----------
def paint(name,x0,y0,W,H,kind,lines=(),rings=(),out=None,stripes=()):
    """kind(u,v)-> array of letters: R road, A alley, S square, P pavement, L dirt, C police concrete"""
    X,Y=np.meshgrid(np.arange(W)+x0,np.arange(H)+y0); U=Y+X/2; V=Y-X/2; K=kind(U,V); N=rs.rand(H,W); c=np.zeros((H,W,3)); iu,iv=np.floor(U).astype(int),np.floor(V).astype(int)
    def fill(m,a): c[m]=a
    m=K=='P'; q=((iu//30)*7+(iv//30)*13)%5
    for i,col in((0,(98,88,86)),(1,(98,88,86)),(2,(98,88,86)),(3,(92,83,82)),(4,(104,93,90))): fill(m&(q==i),col)
    fill(m&(N<.06),(92,83,82)); fill(m&((iu%30<1)|(iv%30<1)),(66,58,62))
    m=K=='S'; q=((iu//44)*5+(iv//44)*3)%4
    for i in range(4): fill(m&(q==i),tuple(z+(i-1)*4 for z in(98,96,96)))
    fill(m&((iu%22<1)|(iv%22<1)),(88,86,86)); fill(m&((iu%44<1)|(iv%44<1)),(62,58,60))
    m=K=='C'; q=((iu//60)*3+(iv//60)*5)%3
    for i,col in((0,(78,80,90)),(1,(73,75,86)),(2,(82,84,94))): fill(m&(q==i),col)
    fill(m&(N<.05),(66,68,78)); fill(m&((iu%60<2)|(iv%60<2)),(52,53,63))
    m=K=='R'; fill(m,(56,55,64)); fill(m&(N<.1),(61,60,68))
    for ax,at,a,b in lines: # dashed centre lines
        t,w=(U,V) if ax=='u' else (V,U); fill(m&(abs(w-at)<3)&(t>=a)&(t<=b)&(np.floor(t)%46<24),(124,112,92))
    m=K=='A'; fill(m,(57,52,57)); fill(m&((iu//14+iv//14)%2==1),(62,56,60)); fill(m&(N<.08),(48,44,50))
    m=K=='L'; fill(m,(80,70,64)); fill(m&(N<.15),(68,60,56)); fill(m&(rs.rand(H,W)<.02),(104,82,60))
    # curbs: pavement that touches road
    P=(K=='P'); near=np.zeros_like(P)
    for a,b in((4,0),(-4,0),(0,4),(0,-4)): near|=np.isin(kind(U+a,V+b),['R','S','C'])
    fill(P&near,(126,114,108))
    for f in stripes: s=f(U,V); fill(s&(((U+V)//12).astype(int)%2==1),(176,146,70)); fill(s&(((U+V)//12).astype(int)%2==0),(44,40,46))
    for gu,gv,r in rings: # the safe ground round a gate
        D=np.hypot(U-gu,V-gv); ang=np.floor((np.arctan2(V-gv,U-gu)+np.pi)/(2*np.pi)*48).astype(int); ok=~np.isin(K,['X']); m=(abs(D-r)<2.5)&(ang%2==0)&ok; fill(m,(88,208,122)); m=(D<r)&ok; c[m]=c[m]*.9+np.array((88,208,122))*.06
    # stains
    sh=np.zeros((H,W))
    for _ in range(int(W*H/17000)):
        cx,cy,r=rs.randint(W),rs.randint(H),rs.randint(18,64); y1,y2,x1,x2=max(0,cy-r//2),min(H,cy+r//2),max(0,cx-r),min(W,cx+r); e=((X[y1:y2,x1:x2]-x0-cx)/r)**2+((Y[y1:y2,x1:x2]-y0-cy)/(r/2))**2; sh[y1:y2,x1:x2]+=(e<1-rs.rand(*e.shape)*.25)*rs.choice([-7,-5,5])
    c+=sh[...,None]
    if out is not None: c[out(U,V)]*=.72
    g=Image.fromarray(c.clip(0,255).astype('uint8')); d=ImageDraw.Draw(g)
    for _ in range(int(W*H/21000)):
        x,y,a=random.randrange(W),random.randrange(H),random.random()*6.28
        for _ in range(random.randint(4,10)): a+=random.uniform(-.8,.8);L=random.randint(4,11);nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5;d.line([(x,y),(nx,ny)],fill=(38,35,43));x,y=nx,ny
    for _ in range(int(W*H/5200)):
        x,y,w=random.randrange(W),random.randrange(H),random.randint(2,5); d.polygon([(x,y),(x+w,y-2),(x+w+2,y+1),(x+2,y+3)],fill=random.choice([(112,102,96),(88,80,80),(134,122,104)]),outline=(28,26,32))
    return g,d

# ---------- Uptown: the same map, with its roads now leading to the zones in the approved picture ----------
def uptown():
    d=json.load(open(HERE+'/uptown.json')); pic('ground').convert('RGB').quantize(160,dither=Image.Dither.NONE).save(HERE+'/zone_uptown.png',optimize=True)
    d.update(name='Uptown',id='uptown',danger='safe',ground_file='zone_uptown.png',camps=[],boxes=[],
      gates=[dict(id='south',name='Checkpoint',to='home',at='north',u=220,v=744,out='v+',w=126,arrive=[220,640],open=1),
             dict(id='east',name='Harbor road',to='docks',at='north',u=884,v=223,out='u+',w=126,arrive=[780,223],open=1)],
      spots=[dict(kind='bench',u=-64,v=426,n='Workbench'),dict(kind='locker',u=618,v=86,n='Stash'),dict(kind='shop',u=126,v=-26,n='Gear shop'),dict(kind='ramen',u=-5,v=122,n='Ramen stand'),dict(kind='bar',u=341,v=-26,n='The bar'),dict(kind='giver',id='rei',who='Rei',n='Rei',u=196,v=196),dict(kind='giver',id='hana',who='Doc Hana',n='Doc Hana',u=470,v=70),dict(kind='buyer',who='Parts buyer',n='Parts buyer',u=-120,v=506)],
      sprites=[dict(file='s_barrier.png',u=-418,v=v,foot=31,r=16) for v in(184,223,262)])
    json.dump(d,open(HERE+'/zone_uptown.json','w'),separators=(',',':'))

# ---------- Home Block ----------
S=1700
def home():
    B,boxes,props,cars,lamps,camps=[],[],[],[],[],[]
    GL=['92,58,38','50,104,100','110,60,70','110,84,50','116,52,104']; T=[None,[1.14,.95,.86],[.86,.98,1.16],[.9,1.1,.95],[1.12,.92,.98]]
    def put(a,u,v,n=1,al=1,t=None,glow=1):
        for i in range(n): x,y=u+(127*i if al else 0),v+(0 if al else 127*i); B.append(dict(art=a,u0=x,v0=y,u1=x+127,v1=y+127,tint=T[t if t is not None else random.randrange(5)],glow=GL[(x+y)//7%5] if glow and (i==n//2 or n==1) else None,name=None))
    # long apartment blocks, wall to wall
    put('homes',414,197,2,t=0); put('flats',1030,197,2,t=2); put('office',70,197,1); put('hotel',197,197,1,t=1); put('fix',1376,197,2,t=4)
    put('flats',197,414,3,0,t=1); put('homes',414,414,2,1,t=2); put('homes',414,541,2,0,t=2)
    put('bar2',1032,414,1); put('ramen',1159,414,1); put('hotel',1159,541,2,0,t=0); put('flats',1376,414,3,0,t=3)
    put('gear',70,414,1); put('bar',70,668,1); put('ramen',1523,600,1)
    # the police yard's own building, and what stands round the two boss yards
    put('office',1150,1010,2,1,t=2); put('fix',1500,1010,1,t=2)
    put('homes',940,1150,2,0,t=4); put('flats',940,1500,1,t=1)
    put('bar2',560,930,1,t=1); put('fix',180,930,2,1,t=1)
    # the city beyond: tall behind, low in front
    far=[]
    def back(a,u,v): B.append(dict(art=a,u0=u,v0=v,u1=u+127,v1=v+127,tint=random.choice(T),glow=None,name=None,far=1))
    hi=['hotel','office','flats','homes','office','hotel']
    for i,u in enumerate(range(-20,1660,140)):
        if not 660<u<915: back(hi[i%6],u,-150)
        if not 700<u<880: back(hi[(i+2)%6],u+40,-310)
    for i,v in enumerate(range(-20,1660,140)): back(hi[(i+1)%6],-150,v); back(hi[(i+4)%6],-310,v+40)
    lo=['fix','ramen','gear','bar2']
    for i,u in enumerate(range(60,1700,170)):
        if not 660<u<930: back(lo[i%4],u,1880)
    for i,v in enumerate(range(60,1700,170)):
        if not 660<v<930: back(lo[(i+1)%4],1880,v)
    RED,TEAL,OLIVE,SAND,BLUE=[150,64,56],[62,108,122],[96,112,74],[150,120,70],[58,76,120]
    def con(u,v,al,n,c): L,W=(130,50) if al else (50,130); boxes.append(dict(u0=u,v0=v,u1=u+L,v1=v+W,h=54*n,c=c,cor=1))
    # container yard behind the workshops, and the scrap yard's walls with ways through
    con(1400,70,1,2,TEAL); con(1560,60,0,1,SAND)
    con(330,1010,1,1,RED); con(690,1080,0,2,OLIVE); con(690,1330,0,1,SAND); con(690,1480,0,2,RED); con(470,1010,1,2,TEAL); con(60,1100,0,1,OLIVE)
    con(420,1240,1,1,SAND); con(500,1600,1,1,TEAL)
    # police booths and blue containers
    for u,v in((1030,1090),(1030,1340)): boxes.append(dict(u0=u,v0=v,u1=u+34,v1=v+34,h=58,c=[44,52,82],lit=1))
    con(1480,1290,0,1,BLUE); con(1200,1600,1,1,BLUE); con(1560,1400,0,2,BLUE)
    sprites=[dict(file='s_mountain.png',u=190,v=1580,foot=-6,r=92,big=1)]
    for u,v in((1068,1064),(1068,1210),(1068,1240),(1068,1310),(1120,1450),(1000,1450),(1400,1560),(1440,1560),(780,960),(920,960)): sprites.append(dict(file='s_barrier.png',u=u,v=v,foot=31,r=14))
    for i,al,u,v,dir in((1,1,520,370,5),(2,0,372,560,0),(0,0,1330,300,3),(3,1,1010,372,2),(2,1,1460,850,5),(1,0,850,1420,3),(0,1,300,870,2),(3,0,1330,1010,0),(1,1,740,1020,5)): cars.append(dict(model=i,al=al,dir=dir,u=u,v=v,box=[u-(40 if al else 18),v-(18 if al else 40),u+(40 if al else 18),v+(18 if al else 40)]))
    for t in range(80,1690,150):
        for u,v in((t,790),(t,910),(790,t),(910,t)):
            if not(690<t<1010) and not(t<150 and u in(790,910)): lamps.append([u,v])
    for u,v in((690,690),(1010,690),(690,1010),(1010,1010),(330,330),(1370,330),(200,1330),(1230,1290),(1440,1210),(1240,1480),(330,1180),(520,1430)): lamps.append([u,v])
    bosses=[(330,1400),(1330,1400)]
    # [who, u, v]
    camps=[['stray',850,360],['stray',640,372],['drone',985,340],['stray',480,120],['stray',530,140],['stray',580,110],['runner',700,130],['scavenger',760,560],
      ['drone',1450,150],['drone',1500,170],['drone',1525,160],['stray',1130,120],['runner',1200,140],['stray',1000,130],
      ['stray',110,360],['stray',120,590],['stray',150,610],['runner',90,840],['scavenger',620,740],['scavenger',650,820],['drone',1080,600],['drone',1060,700],
      ['stray',1590,460],['stray',1600,540],['drone',1590,760],['riot',1240,850],['riot',1290,870],['riot',1480,960],
      ['scavenger',375,880],['scavenger',480,890],['scavenger',620,1120],['scavenger',470,1160],['scavenger',210,1160],['scavenger',420,1560],['drone',560,1340],['drone',150,1260],
      ['riot',1120,1200],['riot',1140,1260],['riot',1400,1220],['riot',1500,1500],['riot',1250,1540],['riot',850,1190],['stray',850,1560],['stray',800,1300],['runner',890,1490],
      ['sawchief',610,1230],['crusher',240,1220],['giant',560,1500],['priest',420,1390],['captain',1200,1330],['sniper',1590,1220],['handler',1390,1640],['van',1450,1500],['junk',330,1400],['warden',1330,1400]]
    def kind(U,V):
        K=np.full(U.shape,'P',dtype='<U1'); I=lambda a,b,c,d:(U>=a)&(U<b)&(V>=c)&(V<d); inn=I(0,S,0,S)
        for a,b in((324,414),(1286,1376)): K[I(a,b,0,S)]='R'; K[I(0,S,a,b)]='R'
        for a in((50,197),): K[I(50,790,50,190)]='A'; K[I(910,1650,50,190)]='A'; K[I(50,190,414,798)]='A'; K[I(1510,1650,414,798)]='A'
        K[I(0,740,985,S)]='L'; K[I(1000,S,985,S)]='C'; K[I(798,902,-400,S+400)]='R'; K[I(-400,S+400,798,902)]='R'; K[I(690,1010,690,1010)]='S'
        K[~inn&(K!='R')]='P'; return K
    gates=[dict(id='north',name='Checkpoint',to='uptown',at='south',u=850,v=0,out='v-',w=104,arrive=[850,110],open=1),
      dict(id='south',name='Narrow street',to='alleys',u=850,v=S,out='v+',w=104,arrive=[850,S-110],open=0),
      dict(id='east',name='Rail tunnel',to='docks',at='west',u=S,v=850,out='u+',w=104,arrive=[S-110,850],open=1)]
    edge=lambda a,b:(lambda U,V:((abs(U-a)<4)|(abs(V-b)<4)) )
    st=[lambda U,V:((abs(V-985)<4)&(((U>0)&(U<740))|((U>1000)&(U<S))))|((abs(U-740)<4)&(V>985)&(V<S))|((abs(U-1000)<4)&(V>985)&(V<S)),
        lambda U,V:(((abs(U)<4)|(abs(U-S)<4))&(V>-4)&(V<S+4))|(((abs(V)<4)|(abs(V-S)<4))&(U>-4)&(U<S+4))]
    x0,y0,W,H=-1980,-330,3960,2360
    g,d=paint('home',x0,y0,W,H,kind,[('u',850,-400,680),('u',850,1020,S+400),('v',850,-400,680),('v',850,1020,S+400),('u',369,0,S),('v',369,0,960),('v',1331,0,960),('u',1331,0,0)],[(850,40,130),(S-40,850,130)],lambda U,V:(U<-4)|(U>S+4)|(V<-4)|(V>S+4),st)
    at=lambda u,v:(u-v-x0,(u+v)/2-y0)
    for i in range(420): # scrap trodden into the yard
        x,y=at(random.uniform(20,720),random.uniform(1000,1680)); w=random.randint(3,11); d.polygon([(x,y),(x+w,y-w//2),(x+w+3,y+2),(x+3,y+w//2)],fill=random.choice([(112,102,96),(122,82,56),(74,68,70),(92,76,68)]),outline=(26,24,30))
    for u,v in((850,430),(430,850),(1200,850),(850,1200),(369,700),(1331,600),(700,369)): x,y=at(u,v);d.ellipse((x-13,y-7,x+13,y+7),fill=(70,68,76),outline=(26,24,30));[d.line([(x-8,y+k),(x+8,y+k)],fill=(34,32,40)) for k in(-3,0,3)]
    # street clutter hugs the walls and yards, never doors, roads or the places fights happen
    boxes+=[{'u0': 380, 'v0': 1084, 'u1': 424, 'v1': 1112, 'h': 46, 'c': [96, 84, 80], 'lit': 1, 'hot': 1, 'keep': 1}, {'u0': 424, 'v0': 1084, 'u1': 434, 'v1': 1094, 'h': 88, 'c': [70, 62, 66], 'keep': 1}] # the scrap refiner and its chimney
    props[:]=[p for p in props if not(366<p['u']<448 and 1070<p['v']<1150)]
    solid=[(b['u0'],b['v0'],b['u1'],b['v1']) for b in B+boxes]+[tuple(c['box']) for c in cars]
    def clear(u,v,r,wall=1):
        if any(u>a-r-2 and u<c+r+2 and v>b-r-2 and v<e+r+2 for a,b,c,e in solid): return False
        if any(math.hypot(u-a,v-b)<r+16 for a,b in lamps) or any(math.hypot(u-p['u'],v-p['v'])<r+p['r']+7 for p in props) or any(math.hypot(u-s['u'],v-s['v'])<r+s['r']+10 for s in sprites): return False
        if any(math.hypot(u-c[1],v-c[2])<r+26 for c in camps) or any(math.hypot(u-a,v-b)<150 for a,b in bosses): return False
        if any(math.hypot(u-g['u'],v-g['v'])<175 for g in gates): return False
        return 14<u<S-14 and 14<v<S-14
    KIND=[(10,1.2,12,5),(6,1.1,10,4),(12,.7,7,5),(30,.9,9,2),(9,.9,8,2),(11,.8,7,1),(13,1.2,12,1)]; bag=[k for k in KIND for _ in range(k[3])]
    def scatter(a,b,c,e,n):
        for _ in range(n*30):
            if n<=0: break
            i,z,r,_w=random.choice(bag); u,v=random.uniform(a,c),random.uniform(b,e)
            near=any(abs(u-x)<r+14 or abs(u-X)<r+14 or abs(v-y)<r+14 or abs(v-Y)<r+14 for x,y,X,Y in solid if u>x-r-16 and u<X+r+16 and v>y-r-16 and v<Y+r+16)
            if not near and random.random()<.75 or not clear(u,v,r): continue
            props.append(dict(cell=i,u=round(u),v=round(v),size=z,light=None,r=r)); n-=1
    for z in((50,50,324,197,8),(414,50,790,197,14),(910,50,1286,197,14),(1376,50,1650,330,4),(50,414,197,900,14),(541,541,690,690,8),(1010,541,1159,690,8),(1503,414,1650,790,11),(20,1000,730,1690,46),(1010,1000,1690,1690,20),(414,680,680,790,6),(910,1050,940,1600,5),(745,1020,795,1690,9),(1070,910,1690,980,8),(50,910,690,980,8)): scatter(*z)
    for i,u,v,z,l,r in((8,745,745,1.6,'110,80,40',16),(29,960,740,1.6,'30,96,104',16),(5,560,345,1.25,'30,96,104',12),(5,1300,560,1.25,'116,52,104',12),(5,310,760,1.25,'30,96,104',12),(7,700,960,1.1,'110,80,40',7),(7,1000,700,1.1,'110,80,40',7),(5,1300,1155,1.25,'30,96,104',12)):
        if clear(u,v,r): props.append(dict(cell=i,u=u,v=v,size=z,light=l,r=r))
    png(g,'zone_home.png')
    folk=[{'kind': 'giver', 'id': 'goro', 'who': 'Goro', 'n': 'Goro', 'u': 790, 'v': 120}, {'kind': 'trader', 'who': 'Mags', 'n': 'Mags', 'u': 915, 'v': 130}, {'kind': 'giver', 'id': 'tam', 'who': 'Old Tam', 'n': 'Old Tam', 'u': 470, 'v': 1135}]
    json.dump(dict(name='Home Block',id='home',danger='carry',ground_file='zone_home.png',ground=dict(x=x0,y=y0,w=W,h=H),top=-430,limit=dict(u0=6,u1=S-6,v0=6,v1=S-6),start=[850,110],buildings=B,boxes=boxes,lamps=lamps,props=props,cars=cars,paths=[],count=[],stand=[[s['u'],s['v'],0] for s in folk],
      gates=gates,camps=camps,sprites=sprites,spots=folk+[{'kind': 'refiner', 'u': 402, 'v': 1132, 'n': 'Scrap refiner'}],labels=[dict(n='Scrap yard',u=370,v=1010),dict(n='Police yard',u=1330,v=1150)],art=json.load(open(HERE+'/uptown.json'))['art'],scale=1.65,height=json.load(open(HERE+'/uptown.json'))['height']),open(HERE+'/zone_home.json','w'),separators=(',',':'))
    # nothing may start inside something
    bad=[c for c in camps if any(c[1]>a-10 and c[1]<x+10 and c[2]>b-10 and c[2]<y+10 for a,b,x,y in solid)]; print('buildings',len(B),'props',len(props),'camps',len(camps),'stuck',bad)
# after this, run zone_precinct.py: it puts the Precinct 9 doors back into zone_home.json
print('mountain',mountain()); barrier(); drone(); uptown(); home()
