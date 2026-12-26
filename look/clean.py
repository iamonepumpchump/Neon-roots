from PIL import Image
import sys
N8=[(a,b) for a in(-1,0,1) for b in(-1,0,1) if a or b]
def key(im):
    im=im.convert('RGBA'); p=im.load()
    for y in range(im.height):
        for x in range(im.width):
            if sum(abs(a-b) for a,b in zip(p[x,y][:3],(31,37,44)))<4: p[x,y]=(0,0,0,0)
    return im
def clean(im,minsize=25):
    """drop specks, thin wisps and pinholes from one sprite frame"""
    W,H=im.size; p=im.load(); n=0
    op=lambda x,y:0<=x<W and 0<=y<H and p[x,y][3]>0
    for _ in range(4):
        kill=[(x,y) for y in range(H) for x in range(W) if op(x,y) and sum(op(x+a,y+b) for a,b in N8)<=2
              and not (op(x-1,y) and op(x,y-1) or op(x+1,y) and op(x,y-1) or op(x-1,y) and op(x,y+1) or op(x+1,y) and op(x,y+1))]
        for q in kill: p[q]=(0,0,0,0)
        n+=len(kill)
        if not kill: break
    seen=set(); comps=[]
    for y in range(H):
        for x in range(W):
            if op(x,y) and (x,y) not in seen:
                st=[(x,y)]; seen.add((x,y)); c=[]
                while st:
                    q=st.pop(); c.append(q)
                    for a,b in N8:
                        r=(q[0]+a,q[1]+b)
                        if op(*r) and r not in seen: seen.add(r); st.append(r)
                comps.append(c)
    comps.sort(key=len)
    for c in comps[:-1]:
        if len(c)<minsize:
            for q in c: p[q]=(0,0,0,0)
            n+=len(c)
    for y in range(H):
        for x in range(W):
            if not op(x,y) and all(op(x+a,y+b) for a,b in((1,0),(-1,0),(0,1),(0,-1))): p[x,y]=(0,1,4,255); n+=1
    return n
if __name__=='__main__':
    for n in('walk','run'):
        im=key(Image.open(f'courier_{n}_sheet.png')); out=Image.new('RGBA',im.size); tot=0
        for r in range(8):
            for c in range(8):
                f=im.crop((c*88,r*88,c*88+88,r*88+88)); tot+=clean(f); out.paste(f,(c*88,r*88))
        out.save(f'courier_{n}_clean.png'); print(n,tot)
    # inspect side rows
    v=Image.new('RGB',(8*64*3,4*70*3),(70,75,85)); k=0
    for n,r in(('walk',2),('walk',6),('run',2),('run',6)):
        im=Image.open(f'courier_{n}_clean.png')
        for c in range(8):
            f=im.crop((c*88+12,r*88+10,c*88+76,r*88+80)).resize((192,210),0); v.paste(f,(c*192,k*210),f)
        k+=1
    v.save('v.png')
