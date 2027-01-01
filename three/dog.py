"""The machine guard dog for Home Block. Writes its sheet (m_dog.png) and puts the dogs into zone_home.json.
Run it last, after zones.py and zone_precinct.py. Free: made from the picture we have.
STAND-IN ART: one approved drawing (design/creatures/machines/guard_dog.png), mirrored and moved by code. When the eight real
directions exist as design/creatures/guard_dog/south.png and so on, they are used instead, with the same moves"""
import json,os
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ART=HERE+'/../design/creatures/'
DIRS=['south','south-east','east','north-east','north','north-west','west','south-west']; C,FOOT,ROWS=96,86,27

def clean(p):
    """no soft edges, no shadow on the ground (the game draws its own) and no stray pixels"""
    a=np.array(p.convert('RGBA')); rgb=a[...,:3].astype(int); op=a[...,3]>127; n=lambda m:sum(np.roll(m,s,x) for s in(1,-1) for x in(0,1))
    flat=op&(rgb.max(2)-rgb.min(2)<8)&(abs(rgb.mean(2)-56)<14); flat[:int(a.shape[0]*.7)]=False
    op&=~(flat&(n(flat)>=2)); op&=n(op)>=2; a[...,3]=op*255; a[~op]=0; p=Image.fromarray(a,'RGBA'); return p.crop(p.getbbox())
def views():
    f=[ART+'guard_dog/'+d+'.png' for d in DIRS]
    if all(map(os.path.exists,f)): return [clean(Image.open(x)) for x in f]
    b=clean(Image.open(ART+'machines/guard_dog.png')); return [b.transpose(Image.Transpose.FLIP_LEFT_RIGHT) if d in(1,2,3) else b for d in range(8)]
def legs(p,k):
    """a step: the lower legs swing, the left half one way and the right half the other"""
    a=np.array(p); o=a.copy(); h,w=a.shape[:2]; top=int(h*.68); o[top:]=0
    for y in range(top,h):
        s=round(k*(y-top)/(h-top)*4); up=max(0,round(abs(k)*2)) if y>h-3 else 0
        for x in range(w):
            if a[y,x,3]: X=x+(s if x<w//2 else -s); Y=y-(up if (x<w//2)==(k>0) else 0); o[Y,min(w-1,max(0,X))]=a[y,x]
    return Image.fromarray(o,'RGBA')
def sheet():
    """rows as on the other sheets: still, walk 6, attack 8 (3 crouching, the leap, 4 landing), hit 5, fall 7"""
    sh=Image.new('RGBA',(8*C,ROWS*C))
    for c,b in enumerate(views()):
        s=1 if c in(1,2,3) else -1 # which way it faces on the screen
        def put(r,p,dx=0,dy=0,ang=0,sx=1,sy=1,tint=None):
            p=p.resize((max(4,round(p.width*sx)),max(4,round(p.height*sy))),0)
            if ang: p=p.rotate(-s*ang,expand=True,resample=0); p=p.crop(p.getbbox())
            if tint: a=np.array(p).astype(float); a[...,:3]=a[...,:3]*(1-tint[1])+np.array(tint[0])*tint[1]; p=Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA')
            cell=Image.new('RGBA',(C,C)); cell.paste(p,(C//2-p.width//2+s*dx,FOOT-p.height-dy)); sh.paste(cell,(c*C,r*C))
        put(0,b)
        for i,(k,y) in enumerate([(1,0),(.5,1),(-.5,2),(-1,0),(-.5,1),(.5,2)]): put(1+i,legs(b,k),dy=y)
        for i,(dx,dy,g,sx,sy) in enumerate([(-2,0,0,1.03,.93),(-4,0,0,1.07,.85),(-5,0,0,1.1,.8),(7,2,-10,1.12,.92),(6,0,12,1.05,.92),(3,0,6,1.03,.94),(1,0,0,1,.97),(0,0,0,1,1)]): put(7+i,b,dx,dy,g,sx,sy,((255,90,50),.22) if i==2 else None)
        for i,(dx,g,sy) in enumerate([(-2,-5,1),(-3,-8,.97),(-5,-13,.94),(-6,-16,.92),(-2,-6,.97)]): put(15+i,b,dx,0,g,1,sy,((255,255,255),.35) if i==0 else None)
        for i,(g,sy) in enumerate([(-10,1),(-24,1),(-42,.98),(-60,.94),(-76,.88),(-86,.8),(-90,.74)]): put(20+i,b,-i,0,g,sy,1)
    sh.quantize(160,dither=Image.Dither.NONE).save(HERE+'/m_dog.png',optimize=True)
# two by the police yard, two in the scrap yard, one in the container yard. Added last, so nobody else's place on the list changes
DOGS=[[1430,1110],[1420,1170],[250,1300],[130,1400],[1640,140]]
def home():
    f=HERE+'/zone_home.json'; d=json.load(open(f)); d['camps']=[c for c in d['camps'] if c[0]!='dog']; bad=[]
    solid=[(b['u0'],b['v0'],b['u1'],b['v1']) for b in d['buildings']+d['boxes']]+[tuple(c['box']) for c in d['cars']]
    round_=[(p['u'],p['v'],p['r']) for p in d['props']+d['sprites']]+[(u,v,8) for u,v in d['lamps']]
    for u,v in DOGS:
        if any(a-16<u<x+16 and b-16<v<y+16 for a,b,x,y in solid) or any((u-a)**2+(v-b)**2<(r+16)**2 for a,b,r in round_) or any((u-c[1])**2+(v-c[2])**2<40**2 for c in d['camps']): bad.append((u,v))
        d['camps'].append(['dog',u,v])
    json.dump(d,open(f,'w'),separators=(',',':')); print('dogs',len(DOGS),'stuck',bad)
if __name__=='__main__': sheet(); home()
