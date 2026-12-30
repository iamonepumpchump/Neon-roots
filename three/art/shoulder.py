"""pipe on the shoulder: new upper body (one drawing per direction) on the legs he already has"""
from cutsheets import *
from PIL import ImageDraw
from zoom2h import grid
skin=lambda p:p[3] and p[0]>140 and p[0]-p[2]>35 and p[0]-p[1]>22 and p[1]>80
def old(d,c,mv=[None]):
    if mv[0] is None: mv[0]=Image.open('raw/man_move.png').convert('RGBA')
    f=Image.new('RGBA',(96,96)); f.paste(mv[0].crop((c*88,d*88,c*88+88,d*88+88)),(4,12)); return f
def join(up,legs,dy,cut,dx,ucut):
    """up: rows to ucut, moved by dx,dy. legs: rows from cut+dy"""
    o=Image.new('RGBA',(96,96)); L=legs.copy(); a=L.load()
    for y in range(96):
        for x in range(96):
            if y<=cut+dy or (y<cut+dy+9 and (skin(a[x,y]) )): a[x,y]=(0,0,0,0)
    # loose bits of the old hands
    for _ in range(3):
        kill=[(x,y) for y in range(cut+dy,cut+dy+10) for x in range(1,95) if a[x,y][3] and sum(1 for i in(-1,0,1) for j in(-1,0,1) if a[x+i,y+j][3])<=3]
        for p in kill: a[p]=(0,0,0,0)
    o.paste(L,(0,0),L); u=up.crop((0,0,96,ucut+1)); o.paste(u,(dx,cut-ucut+dy),u); return o
def head(f):
    b=f.getbbox(); t=b[1]; a=f.load(); X=[x for y in range(t,t+11) for x in range(96) if a[x,y][3]]
    return round((min(X)+max(X))/2),t
def fit(up,legs,ucut=50):
    (ux,ut),(lx,lt)=head(up),head(legs); return join(up,legs,lt-ut,ucut,lx-ux,ucut),(lx-ux,lt-ut)
if __name__=='__main__':
    import sys
    from ex2h import hold
    from PIL import ImageFont
    U=load('raw/in_16.png',96)[0]; up=U[0]
    import ex2h; from grips import picture as _p; ex2h.picture=lambda f,a,l:_p(f,a,l,1)
    def idle():
        # standing: his old hand comes off the thigh, the trouser below it goes over the spot
        f=old(2,0); a=f.load(); src={(x,k):a[x,66+k] for x in range(38,58) for k in range(6)}
        for y in range(54,66):
            for x in range(38,58): a[x,y]=src[x,(65-y)%6 if (65-y)//6%2 else 5-(65-y)%6]
        return f
    G=(60,39,-140,0,1); seq={'Standing':[0]*4,'Walking':list(range(1,9)),'Running':list(range(9,17))}
    out={k:[] for k in seq}
    for k,cs in seq.items():
        for i,c in enumerate(cs):
            if k=='Walking': # the new walk as drawn, set on the street where the old one stands
                f=Image.new('RGBA',(96,96)); dx,dy=-2,5; f.paste(U[i],(dx,dy),U[i])
            else: f,(dx,dy)=fit(up,idle() if c==0 else old(2,c))
            out[k].append(hold(f,(G[0]+dx,G[1]+dy,G[2],0,1)))
    P=20; grid([[x.crop((P,P,96+P,96+P)) for x in out['Standing'][:1]+out['Walking'][:7]],[x.crop((P,P,96+P,96+P)) for x in out['Running']]],'v.png',18,80,10,92)
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22); Z=4;W=88;H=92; fr=[]
    for t in range(16):
        im=Image.new('RGB',(3*W*Z,H*Z+36),(52,50,62)); q=ImageDraw.Draw(im); q.rectangle((0,H*Z-50,3*W*Z,H*Z+36),fill=(74,70,80))
        for j,k in enumerate(out):
            f=out[k][(t//2 if k=='Walking' else t)%len(out[k])]; q.ellipse((j*W*Z+100,H*Z-34,j*W*Z+240,H*Z-6),fill=(44,42,52))
            c=f.crop((24,18,24+W,18+H)).resize((W*Z,H*Z),0); im.paste(c,(j*W*Z,0),c); q.text((j*W*Z+12,H*Z+4),k,font=F,fill='#ffce78')
        fr.append(im)
    fr[0].save('shots/pipe_shoulder.gif',save_all=True,append_images=fr[1:],duration=65,loop=0); fr[3].save('v2.png')
