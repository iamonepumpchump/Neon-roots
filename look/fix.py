from PIL import Image
from clean import clean
import statistics
SH=[(74,84,92),(108,120,128),(142,154,160),(168,180,184)]
def lum(c): return (c[0]*3+c[1]*6+c[2])/10
def cell(im,r,c): return im.crop((c*88,r*88,c*88+88,r*88+88))
def trim_pack(f,left):
    p=f.load(); ex=[]
    ys=range(34,48)   # backpack rows
    for y in ys:
        xs=[x for x in range(88) if p[x,y][3]]
        if xs: ex.append((y,min(xs) if left else max(xs)))
    core=[e for y,e in ex ]; m=statistics.median(core); n=0
    for y in range(34,48):
        for x in range(88):
            if p[x,y][3] and ((left and x<m-1) or (not left and x>m+1)): 
                p[x,y]=(0,0,0,0); n+=1
    # re-close the outline
    for y in range(34,48):
        xs=[x for x in range(88) if p[x,y][3]]
        if xs:
            e=min(xs) if left else max(xs)
            if abs(e-m)<=1.5: p[e,y]=(0,1,4,255)
    return n
def shirt(f,box):
    p=f.load(); n=0
    for y in range(box[1]+10,box[3]+11):
        for x in range(box[0]+12,box[2]+13):
            r,g,b,a=p[x,y]
            skin=a and r>g+18 and g>b and r>110
            white=a and min(r,g,b)>185
            if skin or white:
                l=lum((r,g,b)); p[x,y]=SH[1 if l<130 else 2 if l<185 else 3]+(255,); n+=1
    return n
res={}
for n in('walk','run'):
    im=Image.open(f'courier_{n}_clean.png'); out=Image.new('RGBA',im.size); t=[0,0]
    for r in range(8):
        for c in range(8):
            f=cell(im,r,c)
            if r==2: t[0]+=trim_pack(f,True)
            if r==6 and not(n=='run' and c in(4,5)): t[0]+=trim_pack(f,False)
            if n=='run' and r==2 and c in(2,3,4,5,6): t[1]+=shirt(f,(35,19 if c==5 else 17,40,30 if c in(2,) else 27 if c==6 else 34))
            if n=='run' and r==6 and c in(3,4,5,6): t[1]+=shirt(f,(26,20 if c==6 else 17,35,33 if c!=3 else 30))
            clean(f); out.paste(f,(c*88,r*88))
    out.save(f'courier_{n}_final.png'); print(n,t); res[n]=out
S=3
v=Image.new('RGB',(8*64*S,4*70*S),(70,75,85))
for k,(n,r) in enumerate((('walk',2),('walk',6),('run',2),('run',6))):
    for c in range(8):
        f=res[n].crop((c*88+12,r*88+10,c*88+76,r*88+80)).resize((64*S,70*S),0); v.paste(f,(c*64*S,k*70*S),f)
v.save('v.png')
for n in res:
    w=Image.new('RGB',(8*64*S,6*70*S),(70,75,85))
    for k,r in enumerate((0,1,3,4,5,7)):
        for c in range(8):
            f=res[n].crop((c*88+12,r*88+10,c*88+76,r*88+80)).resize((64*S,70*S),0); w.paste(f,(c*64*S,k*70*S),f)
    w.save(f'w_{n}.png')
