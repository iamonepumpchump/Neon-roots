from PIL import Image, ImageDraw
import random, math, io, base64, json
random.seed(21); rnd=random.random
X0,Y0,W,H=-1560,-300,3300,1760
def water(u,v): return u<0 or v>1100 or (u<960 and 330<v<780 and not 440<u<540)
g=Image.new('RGB',(W,H)); gp=g.load(); sh=[[0]*W for _ in range(H)]
for _ in range(330):
    cx,cy,r,d=random.randrange(W),random.randrange(H),random.randrange(18,64),random.choice((-6,-4,5))
    for y in range(max(0,cy-r//2),min(H,cy+r//2)):
        for x in range(max(0,cx-r),min(W,cx+r)):
            if ((x-cx)/r)**2+((y-cy)/(r/2))**2<1-rnd()*.25: sh[y][x]+=d
for y in range(H):
    for x in range(W):
        sx=x+X0; sy=y+Y0; u=sy+sx/2; v=sy-sx/2
        if water(u,v):
            # quay wall shows below edges that face the camera
            face=None
            if 0<=u<960 and 330<v<=348: face=v-330
            elif 540<=u<558 and 330<v<780: face=u-540
            elif u>=0 and 1100<v<=1118: face=v-1100
            if face is not None: c=(24,22,28) if face<1.6 else (74,68,66) if face<11 else (44,46,52); c=tuple(z-8 for z in c) if int(u if v>330 and face==v-330 or v>1100 else v)%26<2 else c
            else:
                w=math.sin(sy*.9+math.sin(sx*.05)*1.6)+math.sin(sx*.045+sy*.21)
                c=(26,54,74) if w<.7 else (31,63,84) if w<1.5 else (40,78,100)
                if face is None and rnd()<.004: c=(62,104,126)
            gp[x,y]=c; continue
        d=sh[y][x]
        if 440<=u<540 and 330<v<780:         # boat bridge: planks over three barges
            i=int(v-330)%150; c=(118,92,62) if int(v)%9 else (72,54,40)
            if int(u)%33==0: c=(84,64,46)
            if u<446 or u>=534: c=(60,46,38)
            if i<4: c=(48,40,38)
            c=tuple(z+random.choice((-4,0,0,5)) for z in c)
        elif u>=1080 and 480<=v<600:         # road to Uptown
            c=(56,55,64) if rnd()>.1 else (61,60,68)
            if 537<=v<543 and u%46<24: c=(124,112,92)
            if 1480<=u<1488: c=(176,146,70) if int((u+v)//12)%2 else (44,40,46)
        else:
            q=(int(u//60)*7+int(v//60)*13)%5; c=((92,86,86),(86,80,82),(97,91,89))[0 if q<3 else q-2]
            if u%60<1.2 or v%60<1.2: c=(62,57,62)
            elif rnd()<.08: c=(82,77,79)
            e=min(u, 1100-v, *( [330-v] if v<=330 and u<960 else []), *([v-780] if v>=780 and u<960 else []), *([u-960] if u>=960 and 330<v<780 else []))
            if 0<=e<8: c=(176,146,70) if int((u+v)//14)%2 else (48,44,48)      # hazard edge along the water
            elif 8<=e<10: c=(52,48,54)
            r=math.hypot(u-300,v-945)
            if 112<r<118 or 60<r<63: c=(150,62,54)
            elif r<112: c=tuple(int(z*f) for z,f in zip(c,(1.12,.84,.82)))
        c=[max(0,min(255,z+d)) for z in c]
        if u>1500 or v<0: c=[int(z*.8) for z in c]
        gp[x,y]=tuple(c)
d=ImageDraw.Draw(g)
def at(u,v): return u-v-X0,(u+v)/2-Y0
def land(x,y): sx=x+X0; sy=y+Y0; u=sy+sx/2; v=sy-sx/2; return all(not water(u+a,v+b) for a in(-14,14) for b in(-14,14)) and not 430<u<550
def crack(x,y,n,col):
    a=rnd()*6.28
    for _ in range(n):
        a+=random.uniform(-.8,.8); L=random.randint(4,11); nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5
        if not land(nx,ny): return
        d.line([(x,y),(nx,ny)],fill=col); x,y=nx,ny
for _ in range(420):
    x,y=random.randrange(W),random.randrange(H)
    if land(x,y): crack(x,y,random.randint(4,10),(38,35,43))
for _ in range(1100):
    x,y=random.randrange(W),random.randrange(H); w=random.randint(2,5)
    if land(x,y): d.polygon([(x,y),(x+w,y-2),(x+w+2,y+1),(x+2,y+3)],fill=random.choice([(112,102,96),(88,80,80),(134,122,104)]),outline=(28,26,32))
for u in range(20,960,84):          # bollards
    for v in(322,790):
        if 425<u<555: continue
        x,y=at(u,v); d.rectangle((x-3,y-9,x+3,y),fill=(66,62,70),outline=(14,12,18)); d.rectangle((x-4,y-11,x+4,y-8),fill=(92,86,92),outline=(14,12,18))
g=g.quantize(160,dither=Image.Dither.NONE); o=io.BytesIO(); g.save(o,'PNG'); print('ground',len(o.getvalue()))
A=json.load(open('assets4.json')); A['ground']='data:image/png;base64,'+base64.b64encode(o.getvalue()).decode(); json.dump(A,open('assets_docks.json','w'))
