# builds the two extra courier sheets (female, tank gear) in the same layout as the game's courier: 88px cells,
# columns idle, walk 1-8, run 1-8; rows S SE E NE N NW W SW; feet on row 74
from PIL import Image
BG=(31,37,44,255)
def cells(path,n):
    im=Image.open(path).convert('RGBA').crop((0,18,n*8,18+n*8))
    px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            if px[x,y]==BG: px[x,y]=(0,0,0,0)
    return [[im.crop((c*n,r*n,(c+1)*n,(r+1)*n)) for c in range(8)] for r in range(8)]
def sheet(rows):  # rows[dir]=(idle, [8 walk])
    out=Image.new('RGBA',(17*88,8*88))
    for r,(idle,walk) in enumerate(rows):
        base=max(w.getbbox()[3] for w in walk)
        for c,f in enumerate([idle]+walk+walk):
            b=f.getbbox(); hb=idle.getbbox(); cx=(hb[0]+hb[2])//2
            bottom=hb[3] if c==0 else base
            cell=Image.new('RGBA',(88,88)); cell.paste(f,(44-cx,74-bottom),f); out.paste(cell,(c*88,r*88))
    return out
# tank
t=cells('tank_raw.png',84)
sheet([(t[r][0],t[r]) for r in range(8)]).point([int(i*.72) for i in range(256)]*3+list(range(256))).save('tank_sheet.png')
# female: the street clothes exist only standing, so the walking body is her bare walk with the legs painted as
# trousers and shoes, and her dressed upper body laid over it. A stand-in until the real walk is drawn
bare=cells('female_bare_raw.png',104)
worn=Image.open('female_worn.png').convert('RGBA'); worn=[worn.crop((i*104,0,(i+1)*104,104)) for i in range(8)]
def headx(f):
    b=f.getbbox(); a=f.load(); xs=[x for y in range(b[1],b[1]+9) for x in range(b[0],b[2]) if a[x,y][3]]
    return sum(xs)/len(xs)
def skin(p): r,g,b=p[:3]; return (r>110 and r>g*1.08 and g>=b*.8) or r>g*1.25
def white(p): r,g,b=p[:3]; return b>150 and g>140 and r>110
def walkframe(f,w):
    b=f.getbbox(); h=b[3]-b[1]; hip=b[1]+int(h*.50)
    out=f.copy(); a=out.load()
    for y in range(hip-3,b[3]):
        for x in range(b[0],b[2]):
            p=a[x,y]
            if not p[3] or sum(p[:3])<40: continue
            l=(p[0]*.3+p[1]*.5+p[2]*.2)/255
            if y>=b[3]-4: a[x,y]=(int(70+80*l),int(42+52*l),int(28+36*l),255)
            elif skin(p) or white(p): a[x,y]=(int(22+40*l),int(28+46*l),int(40+58*l),255)
    wb=w.getbbox(); cut=wb[1]+int((wb[3]-wb[1])*.56)
    top=w.crop((0,0,104,cut)); dx=round(headx(f)-headx(w)); dy=b[1]-wb[1]
    # clear the bare upper body first, then lay the jacket over
    clear=b[1]+int(h*.46)
    for y in range(0,clear):
        for x in range(104): a[x,y]=(0,0,0,0)
    mid=round(headx(f))
    for y in range(clear,b[1]+int(h*.66)):
        for x in range(104):
            if abs(x-mid)>7: a[x,y]=(0,0,0,0)
    out.alpha_composite(top,(max(0,dx),max(0,dy)),(max(0,-dx),max(0,-dy)))
    return tidy(out)
def tidy(o):  # drop the outlines left behind where her bare arms were
    a=o.load(); dark=lambda p:sum(p[:3])<40
    lone=[(x,y) for y in range(1,103) for x in range(1,103) if a[x,y][3] and dark(a[x,y]) and not any(a[x+i,y+j][3] and not dark(a[x+i,y+j]) for i in(-1,0,1) for j in(-1,0,1))]
    for p in lone: a[p]=(0,0,0,0)
    seen=set(); groups=[]
    for y in range(104):
        for x in range(104):
            if a[x,y][3] and (x,y) not in seen:
                g=[(x,y)]; seen.add((x,y)); i=0
                while i<len(g):
                    cx,cy=g[i]; i+=1
                    for ix in(-1,0,1):
                        for iy in(-1,0,1):
                            q=(cx+ix,cy+iy)
                            if 0<=q[0]<104 and 0<=q[1]<104 and q not in seen and a[q][3]: seen.add(q); g.append(q)
                groups.append(g)
    for _ in range(2):  # specks hanging on by a corner
        for p in [(x,y) for y in range(1,103) for x in range(1,103) if a[x,y][3] and sum(1 for i in(-1,0,1) for j in(-1,0,1) if (i or j) and a[x+i,y+j][3])<=1]: a[p]=(0,0,0,0)
    big=max(map(len,groups))
    for g in groups:
        if len(g)<big*.15:
            for p in g: a[p]=(0,0,0,0)
    return o
sheet([(worn[r],[walkframe(f,worn[r]) for f in bare[r]]) for r in range(8)]).save('female_sheet.png')
