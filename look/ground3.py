# Home Block ground. World units: u runs down-right (east), v runs down-left (south). screen x=u-v, y=(u+v)/2
from PIL import Image, ImageDraw
import random, math, io, base64, json
random.seed(7)
X0,Y0,W,H=-1420,-560,2900,1560
SQ=(0,440,0,440)
def kind(u,v):
    if 0<=u<440 and 0<=v<440: return 'S' if v<210 else 'B'
    if 772<=v<858 or 912<=u<998: return 'R'
    if 160<=v<286 and (u<0 or u>=440): return 'R'
    if 157<=u<283 and v>=440: return 'R'
    if -330<=v<-250 and -400<=u<820: return 'A'
    if (-400<=u<-320 or 740<=u<820) and -330<=v<160: return 'A'
    if 510<=u<670 and 350<=v<490: return 'L'
    return 'P'
g=Image.new('RGB',(W,H)); gp=g.load(); sh=[[0]*W for _ in range(H)]
for _ in range(260):
    cx,cy,r,d=random.randrange(W),random.randrange(H),random.randrange(18,60),random.choice((-6,-4,5))
    for y in range(max(0,cy-r//2),min(H,cy+r//2)):
        for x in range(max(0,cx-r),min(W,cx+r)):
            if ((x-cx)/r)**2+((y-cy)/(r/2))**2<1-random.random()*.25: sh[y][x]+=d
rnd=random.random
for y in range(H):
    for x in range(W):
        sx=x+X0; sy=y+Y0; u=sy+sx/2; v=sy-sx/2; k=kind(u,v)
        if k=='R':
            c=(56,55,64) if rnd()>.1 else (61,60,68)
            t=None
            if 812<=v<818: t=u
            elif 952<=u<958: t=v
            elif (u<0 or u>=440) and 220<=v<226: t=u
            elif v>=440 and 217<=u<223: t=v
            if t is not None and t%46<24: c=(124,112,92)
        elif k=='A':
            c=(62,56,60) if (int(u//14)+int(v//14))%2 else (57,52,57)
            if rnd()<.08: c=(48,44,50)
        elif k in 'SB':
            b=(98,96,96); q=(int(u//44)*5+int(v//44)*3)%4
            c=tuple(z+(q-1)*4 for z in b)
            if u%44<1 or v%44<1: c=(62,58,60)
            elif u%22<1 or v%22<1: c=tuple(z-9 for z in c)
            r2=max(abs(u-220),abs(v-220))
            if 96<=r2<100 or 60<=r2<62: c=(126,118,114)      # paving pattern in the middle of the square
        elif k=='L':
            c=(80,70,64) if rnd()>.15 else (68,60,56)
        else:
            q=(int(u//30)*7+int(v//30)*13)%5; c=((98,88,86),(92,83,82),(104,93,90))[0 if q<3 else q-2]
            if u%30<1 or v%30<1: c=(66,58,62)
            elif rnd()<.06: c=(92,83,82)
            if any(kind(u+a,v+b) in 'RSB' for a,b in((4,0),(-4,0),(0,4),(0,-4))): c=(126,114,108)
        if k=='R':      # crossings where the roads meet the square, and at the ring road
            if (-44<=u<-10 or 450<=u<484) and 164<=v<282 and int(v-164)%20<11 or 450<=v<484 and 161<=u<279 and int(u-161)%20<11: c=(136,130,124) if rnd()>.12 else (104,100,98)
        # hazard stripe: the safe inner city ends here
        if (-290<=u<=715 and -199<=v<-191) or (-294<=u<-286 and -195<=v<150) or (711<=u<719 and -195<=v<150) or (146<=v<154 and (-444<=u<-290 or 715<u<=884)) or (164<=v<282 and (-444<=u<-436 or 876<=u<884)) or (161<=u<279 and 736<=v<744):
            c=(176,146,70) if int((u+v)//12)%2 else (44,40,46)
        out=u<-450 or u>890 or v<-338 or v>750
        d=sh[y][x]; c=[max(0,min(255,z+d)) for z in c]
        gp[x,y]=tuple(int(z*.8) for z in c) if out else tuple(c)
d=ImageDraw.Draw(g)
def crack(x,y,n,col):
    a=rnd()*6.28
    for _ in range(n):
        a+=random.uniform(-.8,.8); L=random.randint(4,11); nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5
        d.line([(x,y),(nx,ny)],fill=col); x,y=nx,ny
for _ in range(200): crack(random.randrange(W),random.randrange(H),random.randint(4,10),(38,35,43))
def at(u,v): return u-v-X0,(u+v)/2-Y0
for mu,mv in((-250,250),(620,200),(230,600),(-360,-290),(350,-290),(120,330),(330,120),(-120,430),(700,470),(770,-60)):   # drain covers
    x,y=at(mu,mv); d.ellipse((x-13,y-7,x+13,y+7),fill=(70,68,76),outline=(26,24,30)); [d.line([(x-8,y+k),(x+8,y+k)],fill=(34,32,40)) for k in(-3,0,3)]
def at(u,v): return u-v-X0,(u+v)/2-Y0
for _ in range(900):
    x,y=random.randrange(W),random.randrange(H); w=random.randint(2,5)
    d.polygon([(x,y),(x+w,y-2),(x+w+2,y+1),(x+2,y+3)],fill=random.choice([(112,102,96),(88,80,80),(134,122,104)]),outline=(28,26,32))
for _ in range(60):   # rubble on the empty lot
    x,y=at(random.uniform(520,660),random.uniform(360,480)); w=random.randint(4,11)
    d.polygon([(x,y),(x+w,y-w//2),(x+w+3,y+2),(x+3,y+w//2)],fill=random.choice([(112,102,96),(92,76,68),(74,68,70)]),outline=(26,24,30))
g=g.quantize(160,dither=Image.Dither.NONE); o=io.BytesIO(); g.save(o,'PNG')
A=json.load(open('assets.json')); A['items']=json.load(open('items.json')); A['ground']='data:image/png;base64,'+base64.b64encode(o.getvalue()).decode()
json.dump(A,open('assets3.json','w')); print('ground bytes',len(o.getvalue()))
