from cutsheets import *
from grips import picture,pipe,LEN,C
from PIL import ImageDraw,ImageFont
import math
R=load('raw/in_14.png',96)[0]
SK=(239,178,138,255);SD=(179,116,91,255);K=(0,1,4,255)
# wind-up: clean head from the first picture, both fists by the shoulder
def windup(f,dx,cuffR,fist,cuffL,back):
    f=f.copy();a=f.load();h=R[0]
    for y in range(17,33):
        for x in range(back,back+13): 
            if y<32: a[x,y]=(0,0,0,0)
    head=h.crop((43,17,56,33)); f.paste(head,(43+dx,17),head); a=f.load()
    def limb(p,q,w):
        n=int(max(abs(p[0]-q[0]),abs(p[1]-q[1])))or 1; pts=[(round(p[0]+(q[0]-p[0])*i/n),round(p[1]+(q[1]-p[1])*i/n)) for i in range(n+1)]
        body={(x+i,y+j) for x,y in pts for i in range(w) for j in range(w)}
        for x,y in body:
            for i,j in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+i,y+j) not in body: a[x+i,y+j]=K
        for x,y in body: a[x,y]=SK if (x,y-1) not in body or (x-1,y) not in body else SD
    limb(cuffL,(fist[0]+3,fist[1]+2),2); limb(cuffR,fist,3)
    return f
R[1]=windup(R[1],-3,(43,34),(41,29),(51,33),39)
R[2]=windup(R[2],-5,(38,32),(37,27),(49,32),37)
# grip x, y, angle, length, in front
G=[(56,38,-115,0,1),(43,30,-125,0,1),(39,29,-150,0,1),(72,37,-30,0,1),(74,47,20,0,1),(66,49,75,0,0),(66,47,30,0,1),(60,41,-100,0,1)]
def hold(f,g):
    x,y,a,l,fr=g; W=picture(pipe,a%360,LEN[l]); w=W.load()
    for j in range(C):
        for i in range(C):
            if w[i,j][:3] in((255,0,255),(176,0,176)): w[i,j]=(88,208,122,255) if w[i,j][0]==255 else (47,130,72,255)
    P=20; o=Image.new('RGBA',(96+2*P,96+P)); at=(x-C//2+P,y-C//2+P)
    if not fr: o.alpha_composite(W,at)
    o.alpha_composite(f,(P,P))
    if fr:
        o.alpha_composite(W,at); s=f.load(); p=o.load()
        for j in range(y-4,y+5):
            for i in range(x-5,x+5):
                r,gg,b,al=s[i,j]
                if al and r>150 and gg>90 and r-b>50: p[i+P,j+P]=s[i,j]
    return o
if __name__=='__main__':
    F=[hold(f,g) for f,g in zip(R,G)]; Z=5
    o=Image.new('RGB',(4*100*Z,2*100*Z),(58,56,68))
    for i,f in enumerate(F):
        c=f.crop((14,10,114,110)).resize((100*Z,100*Z),0); o.paste(c,((i%4)*100*Z,(i//4)*100*Z),c)
    o.save('v.png')
