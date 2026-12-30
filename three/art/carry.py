"""the man with the pipe on his shoulder: standing, walking, running, 8 real directions (raw/in_17.png = the walk, 96px).
Walk as drawn. Run and stand: that upper body on the legs he already has. Makes three/man_pipe.png and the pipe's place for every picture"""
from cutsheets import *
from shoulder import old,head,skin
import json
R=load('raw/in_17.png',96)
# where the fist is on the first picture, the pipe's angle, length, in front of him
FIST=[(39,43,-105,0,1),(49,43,-128,0,1),(60,39,-140,0,1),(62,38,-158,0,1),(58,38,-80,0,0),(44,35,-36,0,0),(32,37,-42,0,0),(31,39,-72,0,1)]
HID=(4,5) # his fist is out of sight: go by his head
_a=R[4][0].load()
for _y in range(44,53):
    for _x in range(57,65):
        if _a[_x,_y][3] and _a[_x,_y][0]>95: _a[_x,_y]=(0,0,0,0) # a stray blob by his elbow
for _f in(R[2][0],R[2][1]): # a scrap of the far hand under his fist
    _a=_f.load()
    for _y in range(43,50):
        for _x in range(54,64):
            if _a[_x,_y][3] and 60<_a[_x,_y][0]<150 and _a[_x,_y][0]-_a[_x,_y][2]>12: _a[_x,_y]=(0,0,0,0)
def crumbs(f):
    """keep his body, drop every loose dot that isn't joined to it"""
    a=f.load(); left={(x,y) for y in range(96) for x in range(96) if a[x,y][3]}; big=[]
    while left:
        t=[left.pop()]; c=set(t)
        while t:
            x,y=t.pop()
            for i,j in((1,0),(-1,0),(0,1),(0,-1)):
                p=(x+i,y+j)
                if p in left: left.remove(p); c.add(p); t.append(p)
        big.append(c)
    m=max(big,key=len)
    for c in big:
        if c is not m and len(c)<12 and not any(skin(a[p]) for p in c):
            for p in c: a[p]=(0,0,0,0)
for _r in R:
    for _f in _r: crumbs(_f)
def fist(d,i):
    x,y=FIST[d][:2]; h0,h1=head(R[d][0]),head(R[d][i]); ex,ey=x+h1[0]-h0[0],y+h1[1]-h0[1]
    if d in HID: return ex,ey
    a=R[d][i].load(); P=[(p,q) for q in range(ey-5,ey+6) for p in range(ex-5,ex+6) if skin(a[p,q])]
    return (round(sum(p for p,q in P)/len(P)),round(sum(q for p,q in P)/len(P))) if P else (ex,ey)
def shift(f,dx,dy): o=Image.new('RGBA',(96,96)); o.paste(f,(dx,dy),f); return o
def place(d): # the new walk stands where the old one does
    O=[old(d,c) for c in range(1,9)]; m=lambda L:sum(head(f)[0] for f in L)/8
    return round(m(O)-m(R[d])),max(f.getbbox()[3] for f in O)-max(f.getbbox()[3] for f in R[d])
def hem(d): return 50
def hang(up,cut):
    """the free hand below the belt, with its dark edge"""
    a=up.load(); S={(x,y) for y in range(cut+1,cut+11) for x in range(96) if skin(a[x,y])}
    E={(x+i,y+j) for x,y in S for i in(-1,0,1) for j in(-1,0,1) if a[x+i,y+j][3] and sum(a[x+i,y+j][:3])<60 or (x+i,y+j) in S}
    return {p:a[p] for p in S|E if p[1]>cut}
def bare(legs,cut,deep=14):
    """his old hands come off the legs"""
    a=legs.load(); S={(x,y) for y in range(cut-4,cut+deep) for x in range(96) if skin(a[x,y]) or (a[x,y][3] and y<cut+min(8,deep) and a[x,y][0]>90 and abs(a[x,y][0]-a[x,y][2])<45)}
    H={(x+i,y+j) for x,y in S for i in(-2,-1,0,1,2) for j in(-2,-1,0,1,2)}
    for x,y in H:
        if y<=cut-4 or not a[x,y][3]: continue
        l=next((k for k in range(1,9) if (x-k,y) not in H and a[x-k,y][3] and sum(a[x-k,y][:3])>60),0); r=next((k for k in range(1,9) if (x+k,y) not in H and a[x+k,y][3] and sum(a[x+k,y][:3])>60),0)
        dn=next((k for k in range(1,14) if (x,y+k) not in H),13); q=a[x,y+dn]
        a[x,y]=q if q[3] else (0,0,0,0)
    return legs
def edge(f):
    """close any open edge with the dark outline"""
    a=f.load(); add=[]
    for y in range(52,80):
        for x in range(1,95):
            if a[x,y][3] and sum(a[x,y][:3])>60 and any(not a[x+i,y+j][3] for i,j in((1,0),(-1,0),(0,1))): add.append((x,y))
    for p in add: a[p]=(0,1,4,255)
    return f
def on(up,legs,deep=14,thigh=None):
    (ux,ut),(lx,lt)=head(up),head(legs); dx,dy=lx-ux,lt-ut; cut=50+dy
    L=bare(legs.copy(),cut,deep); a=L.load()
    for y in range(cut+1):
        for x in range(96): a[x,y]=(0,0,0,0)
    for y in range(cut+1,cut+4): # the hem of the old jacket
        for x in range(96):
            if a[x,y][3] and a[x,y][1]>a[x,y][0]+12: a[x,y]=(25,27,42,255)
    if thigh:
        for x,y in thigh:
            if not a[x,y][3] or sum(a[x,y][:3])<40: a[x,y]=(54,61,66,255)
    edge(L); o=Image.new('RGBA',(96,96)); o.paste(L,(0,0),L); u=up.crop((0,0,96,51)); o.paste(u,(dx,dy),u); b=o.load()
    for (x,y),c in hang(up,50).items():
        if 0<=x+dx<96: b[x+dx,y+dy]=c
    return o,(dx,dy)
def build():
    P=[];C=[]
    for d in range(8):
        dx,dy=place(d); row=[]; pt=[]
        def add(f,i,s): x,y=fist(d,i); row.append(f); pt.append([x+s[0],y+s[1],*FIST[d][2:],1])
        STAND=(3,3,2,2,3,3,3,3)[d]; f,s=on(R[d][STAND],old(d,0))
        if d==6: [f.putpixel((x,y),(0,0,0,0)) for x in range(57,66) for y in range(55,60)]
        add(f,STAND,s)
        for i in range(8): add(shift(R[d][i],dx,dy),i,(dx,dy))
        for i in range(8): f,s=on(R[d][i],old(d,9+i),2,[(x,y) for y in range(57,64) for x in range(35+(y>61)*2,51-(y-57))] if (d,i)==(5,3) else None); add(f,i,s)
        C.append(row); P.append(pt)
    return C,P
def points(): return json.load(open('raw/carry.json'))
if __name__=='__main__':
    C,P=build(); json.dump(P,open('raw/carry.json','w')); sh=Image.new('RGBA',(17*88,8*88))
    for d in range(8):
        for c in range(17): sh.paste(C[d][c].crop((4,12,92,96)),(c*88,d*88))
    sh.save('raw/man_pipe.png'); save(sh,'/home/claude/courier/three/man_pipe.png')
    import ex2h; from grips import picture as _p; from zoom2h import grid
    SIDE=[-1,1,1,1,-1,-1,-1,-1]
    out=[]
    for d in range(8):
        ex2h.picture=lambda f,a,l:_p(f,a,l,SIDE[d])
        out.append([ex2h.hold(C[d][c],P[d][c][:5]).crop((20,20,116,116)) for c in (0,1,3,5,9,11,13,15)])
    grid(out[:4],'v1.png',18,82,6,92); grid(out[4:],'v2.png',18,82,6,92)
