from PIL import Image, ImageDraw
import random, math, io, base64, json
from clean import key, clean
import fix
T='/tmp/claude-tool-results/f4fb643d-b21c-597d-a94d-1e360075d733/mcp-PixelLab_MCP_Server-blob-'
# --- hero sheet: rows = directions, cols = idle, walk x8, run x8
idle=Image.open(T+'1798294857449-9dfnaa-22a561dd.png').convert('RGB'); idle=key(idle.crop((0,idle.height-64,512,idle.height)))
walk=Image.open('courier_walk_final.png'); run=Image.open('courier_run_final.png')
p=run.load()
for c in(0,1):     # closed dark chest in two side-run frames: bring the shirt back
    ox,oy=c*88+12,2*88+10
    for y in range(20,30):
        for x in range(36,39):
            q=(ox+x,oy+y)
            if p[q][3] and max(p[q][:3])<50 and all(p[ox+x+d,oy+y][3] for d in(-1,1)) and x in(36,37): p[q]=fix.SH[2 if x==36 else 1]+(255,)
run.save('courier_run_final.png')
hero=Image.new('RGBA',(88*17,88*8))
for r in range(8):
    f=Image.new('RGBA',(88,88)); f.paste(idle.crop((r*64,0,r*64+64,64)),(12,12)); clean(f)
    if r==2: fix.trim_pack(f,True)
    if r==6: fix.trim_pack(f,False)
    hero.paste(f,(0,r*88)); hero.paste(walk.crop((0,r*88,704,r*88+88)),(88,r*88)); hero.paste(run.crop((0,r*88,704,r*88+88)),(88*9,r*88))
print('idle feet',[hero.crop((0,r*88,88,r*88+88)).getbbox() for r in range(8)])
# --- shop
b=Image.open(T+'1798294235799-huto3o-70fc9d51.png').convert('RGBA').crop((38,17,210,226)); clean(b)
K=1.65; shop=b.resize((round(b.width*K),round(b.height*K)),Image.NEAREST)
em=Image.new('RGBA',shop.size); sp=shop.load(); ep=em.load()
for y in range(shop.height):
    for x in range(shop.width):
        r,g,bb,a=sp[x,y]
        if a and r>150 and r-bb>50 and y>150 and x>100: ep[x,y]=(255,150,100,255)
        if a and bb>120 and bb-r>40: ep[x,y]=(120,240,228,255)
# --- ground
random.seed(11); W,H=2200,1800; FX,FY=1100,900
g=Image.new('RGB',(W,H)); gp=g.load()
AS=[(56,55,64),(52,51,60),(60,59,67)]; PV=[(98,88,86),(92,83,82),(104,93,90)]
blot=[(random.randrange(W),random.randrange(H),random.randrange(18,60),random.choice((-6,-4,5))) for _ in range(280)]
sh=[[0]*W for _ in range(H)]
for cx,cy,r,d in blot:
    for y in range(max(0,cy-r//2),min(H,cy+r//2)):
        for x in range(max(0,cx-r),min(W,cx+r)):
            if ((x-cx)/r)**2+((y-cy)/(r/2))**2<1-random.random()*.25: sh[y][x]+=d
road=lambda t:49<=t<175
for y in range(H):
    for x in range(W):
        u=(x-FX)/2+(y-FY); v=-(x-FX)/2+(y-FY)
        if road(u) or road(v):
            c=AS[0]
            if random.random()<.10: c=random.choice(AS)
            mid=None
            if 109<=u<115 and not -30<v<255 or 109<=v<115 and not -30<u<255:
                t=v if 109<=u<115 else u
                if t%46<24: c=(124,112,92)
        else:
            cu=u-45 if u<100 else 179-u; cv=v-45 if v<100 else 179-v
            e=max(cu if u<100 else cu, -99); 
            kerb=(45<=u<49 or 175<=u<179) and not road(v) or (45<=v<49 or 175<=v<179) and not road(u)
            if kerb: c=(126,114,108)
            else:
                ti=(int(u//30)*7+int(v//30)*13)%5; c=PV[0 if ti<3 else ti-2]
                if u%30<1 or v%30<1: c=(66,58,62)
                elif random.random()<.06: c=PV[1]
        d=sh[y][x]; gp[x,y]=tuple(max(0,min(255,k+d)) for k in c)
d=ImageDraw.Draw(g)
def crack(x,y,n,col):
    a=random.random()*6.28
    for _ in range(n):
        a+=random.uniform(-.8,.8); L=random.randint(4,11); nx,ny=x+math.cos(a)*L,y+math.sin(a)*L*.5
        d.line([(x,y),(nx,ny)],fill=col)
        if random.random()<.3: d.line([(x,y),(x+random.randint(-8,8),y+random.randint(-4,4))],fill=col)
        x,y=nx,ny
for _ in range(220): crack(random.randrange(W),random.randrange(H),random.randint(4,10),(36,34,42))
for _ in range(44):   # potholes
    x,y=random.randrange(W),random.randrange(H); u=(x-FX)/2+(y-FY); v=-(x-FX)/2+(y-FY)
    if road(u) or road(v):
        pts=[(x+math.cos(i/9*6.28)*random.randint(11,18),y+math.sin(i/9*6.28)*random.randint(5,8)) for i in range(9)]
        d.polygon(pts,fill=(38,36,44),outline=(24,22,30)); [crack(x,y,4,(24,22,30)) for _ in range(3)]
for _ in range(370):  # rubble and paper, outlined
    x,y=random.randrange(W),random.randrange(H); w=random.randint(2,5)
    d.polygon([(x,y),(x+w,y-2),(x+w+2,y+1),(x+2,y+3)],fill=random.choice([(112,102,96),(88,80,80),(134,122,104)]),outline=(28,26,32))
g=g.quantize(48,dither=Image.Dither.NONE)
def uri(im):
    o=io.BytesIO(); im.save(o,'PNG'); return 'data:image/png;base64,'+base64.b64encode(o.getvalue()).decode()
A={'hero':uri(hero),'shop':uri(shop),'neon':uri(em),'ground':uri(g)}
print({k:len(v) for k,v in A.items()},shop.size)
json.dump(A,open('assets.json','w'))
