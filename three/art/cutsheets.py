# turns the PixelLab row sheets into game sheets: 8 columns (S SE E NE N NW W SW), one row per frame, 96px cells,
# feet on row 86, body centred. Left-facing sides are mirrored unless all 8 were drawn
from PIL import Image
import json,sys
BG=(31,37,44); N=96; FOOT=86
def load(path,cell,cols=None):
    im=Image.open(path).convert('RGBA'); w,h=im.size; im=im.crop((0,18,w,h)); px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            if px[x,y][:3]==BG: px[x,y]=(0,0,0,0)
    rows=[]
    for r in range(im.height//cell):
        row=[]
        for c in range(w//cell):
            f=im.crop((c*cell,r*cell,(c+1)*cell,(r+1)*cell))
            if cell!=N: # padded ones are centred on the bottom edge
                g=Image.new('RGBA',(N,N)); g.paste(f,((N-cell)//2,N-cell)); f=g
            if f.getbbox() is None: break
            row.append(clean(f))
        rows.append(row)
    return rows
def clean(f,least=7):
    a=f.load(); seen=set(); groups=[]
    for y in range(N):
        for x in range(N):
            if a[x,y][3] and (x,y) not in seen:
                g=[(x,y)]; seen.add((x,y)); i=0
                while i<len(g):
                    cx,cy=g[i]; i+=1
                    for dx in(-1,0,1):
                        for dy in(-1,0,1):
                            q=(cx+dx,cy+dy)
                            if 0<=q[0]<N and 0<=q[1]<N and q not in seen and a[q][3]: seen.add(q); g.append(q)
                groups.append(g)
    big=max(map(len,groups))
    for g in groups:
        if len(g)<max(least,big*.02):
            for p in g: a[p]=(0,0,0,0)
    return f
def assemble(sets,idle,name,shade=1,dirs=5,only=None):
    """sets: [(anim, rows)] with rows[dir] a list of frames; idle: rows of [frame]"""
    table={}; cells=[]
    off=[]
    for d in range(dirs):
        b=idle[d][0].getbbox(); a=idle[d][0].load()
        xs=[x for y in range(b[1],b[3]) for x in range(b[0],b[2]) if a[x,y][3]]
        off.append((48-round(sum(xs)/len(xs)),FOOT-b[3]))
    allsets=[('idle',idle)]+sets; r=0
    for anim,rows in allsets:
        n=min(len(x) for x in rows); table[anim]=[r,n]; r+=n
    out=Image.new('RGBA',(8*N,r*N)); lost=0
    for anim,rows in allsets:
        r0,n=table[anim]
        for d in range(8):
            flip=d>=dirs; s=8-d if flip else d
            for i in range(n):
                f=rows[s][i]; g=Image.new('RGBA',(N,N)); ox,oy=off[s]; g.paste(f,(ox,oy),f)
                lost+=sum(1 for p in f.getdata() if p[3])-sum(1 for p in g.getdata() if p[3])
                if flip: g=g.transpose(Image.FLIP_LEFT_RIGHT)
                out.paste(g,(d*N,(r0+i)*N))
    if shade!=1: out=out.point([int(i*shade) for i in range(256)]*3+list(range(256)))
    print(name,out.size,table,'cut off px',lost)
    return out,table
def save(im,path):
    # one bit of see-through, few colours: small files
    import numpy as np
    a=np.array(im.convert('RGBA')); on=a[...,3]>127
    p=np.array(Image.fromarray(a[...,:3]).quantize(255,dither=0)); pal=Image.fromarray(a[...,:3]).quantize(255,dither=0).getpalette()[:765]
    p=p.astype('uint8'); p[~on]=255; o=Image.fromarray(p,'P'); o.putpalette(pal+[0]*(768-len(pal))); o.save(path,transparency=255)
