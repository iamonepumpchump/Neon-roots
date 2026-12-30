import numpy as np,json
from PIL import Image,ImageOps
C=lambda h:(int(h[:2],16),int(h[2:4],16),int(h[4:],16),255)
K=dict(q=C('5a322b'),L=C('000104'),w=C('e8f4fa'),i=C('5f86ad'),m=C('ad5c4b'),A=C('efb28a'),E=C('e8a682'),S=C('e09674'),n=C('d5866b'),s=C('c8775f'),N=C('b96752'))
hero=Image.open('hero.png').convert('RGBA')
# template: (row,col), box origin in the frame, head rows -> x range, face edits (row,x,key)
T={
'S':dict(fr=(0,1),o=(35,12),w=15,rows={1:(6,9),2:(4,11),3:(3,12),4:(2,13),5:(2,13),6:(2,13),7:(2,13),8:(3,12),9:(3,13),10:(4,12),11:(4,12),12:(5,11),13:(6,10)},
  ed=[(8,5,'q'),(8,6,'q'),(8,7,'E'),(8,9,'E'),(8,10,'q'),(8,11,'q'),(9,5,'N'),(9,6,'L'),(9,7,'L'),(9,8,'A'),(9,9,'L'),(9,10,'L'),(9,11,'N'),
      (10,4,'s'),(10,5,'n'),(10,6,'w'),(10,7,'i'),(10,8,'A'),(10,9,'i'),(10,10,'w'),(10,11,'n'),(10,12,'s'),
      (11,5,'s'),(11,6,'E'),(11,7,'A'),(11,8,'n'),(11,9,'A'),(11,10,'E'),(11,11,'s'),(12,6,'n'),(12,7,'m'),(12,8,'m'),(12,9,'m'),(12,10,'n'),(13,7,'n'),(13,8,'A'),(13,9,'n')]),
'SE':dict(fr=(1,9),o=(38,14),w=16,rows={1:(8,11),2:(6,13),3:(5,14),4:(4,14),5:(4,14),6:(4,14),7:(4,14),8:(4,14),9:(5,14),10:(5,14),11:(6,14),12:(7,13),13:(8,12)},
  ed=[(8,10,'q'),(8,11,'q'),(8,12,'E'),(8,13,'q'),(9,8,'E'),(9,9,'A'),(9,10,'L'),(9,11,'L'),(9,12,'A'),(9,13,'L'),
      (10,8,'E'),(10,9,'A'),(10,10,'w'),(10,11,'i'),(10,12,'A'),(10,13,'i'),(11,13,'n'),(11,12,'A'),(11,14,'L'),(12,10,'A'),(12,11,'m'),(12,12,'m'),(13,10,'A'),(13,11,'n')]),
'E':dict(fr=(2,9),o=(38,14),w=17,rows={1:(9,10),2:(7,12),3:(5,14),4:(4,15),5:(4,15),6:(4,15),7:(4,15),8:(4,14),9:(5,14),10:(5,14),11:(5,14),12:(6,13),13:(8,12)},
  ed=[(7,11,'E'),(8,11,'q'),(8,12,'q'),(8,13,'S'),(9,9,'E'),(9,10,'A'),(9,11,'L'),(9,12,'L'),(9,13,'A'),(9,14,'L'),(10,11,'w'),(10,12,'i'),(10,13,'A'),(11,13,'n'),(12,11,'A'),(12,12,'m')]),
}
for k,t in T.items():
    r,c=t['fr'];ox,oy=t['o'];f=hero.crop((c*88,r*88,c*88+88,r*88+88)).crop((ox,oy,ox+t['w'],oy+15));t['orig']=np.array(f).astype(int);n=f.copy()
    for y,x,q in t['ed']:n.putpixel((x,y),K[q])
    m=np.zeros((15,t['w']),bool)
    for y,(a,b) in t['rows'].items():m[y,a:b+1]=1
    t['mask']=m&(np.array(n)[...,3]>100);t['new']=np.array(n)
def fit(fr,t,y1=74):
    a=np.array(fr).astype(int);h,w=t['mask'].shape;m=t['mask'];best=(1e9,)
    P=np.pad(a,((6,6),(6,6),(0,0)))
    for y in range(0,88+12-h):
        for x in range(0,88+12-w):
            q=P[y:y+h,x:x+w]
            d=np.abs(q[m][:,:3]-t['orig'][m][:,:3]).sum(1);d=np.where(q[m][:,3]<100,300,np.minimum(d,300)).mean()
            if d<best[0]:best=(d,x-6,y-6)
    return best
def run(src,out,cols,lim):
    im=Image.open(src).convert('RGBA');o=im.copy();log={}
    for r,k,flip in((0,'S',0),(1,'SE',0),(2,'E',0),(6,'E',1),(7,'SE',1)):
        for c in cols:
            f=im.crop((c*88,r*88,c*88+88,r*88+88));g=ImageOps.mirror(f) if flip else f;t=T[k];s,x,y=fit(g,t);log[r,c]=(round(s),x,y)
            if s>lim and not(lim==110 and (r,c)==(0,11)):continue
            a=np.array(g)
            for yy,xx in zip(*np.nonzero(t['mask'])):
                if 0<=y+yy<88 and 0<=x+xx<88:a[y+yy,x+xx]=t['new'][yy,xx]
            g=Image.fromarray(a);g=ImageOps.mirror(g) if flip else g;o.paste(g,(c*88,r*88))
    o.save(out)
    for r in(0,1,2,6,7):print(r,[log[r,c][0] for c in cols])
if __name__=='__main__':
    run('hero.png','hero2.png',range(17),130);run('fight.png','fight2.png',range(18),110)
    from crop import sheet
    sheet('hero2.png',[0,1,2,6,7],range(9),'w2.png',10);sheet('hero2.png',[0,1,2,6,7],range(9,17),'r2.png',10);sheet('fight2.png',[0,1,2,6,7],range(18),'f2.png',6)
