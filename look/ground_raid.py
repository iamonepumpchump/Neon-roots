# ground for the raid scene: cracked black zone street around one base plot
import numpy as np, json, io, base64
from PIL import Image, ImageDraw
rs=np.random.RandomState(8); X0,Y0,W,H=-900,-60,1900,1160
y,x=np.mgrid[0:H,0:W].astype(np.float32); sx=x+X0; sy=y+Y0; u=sy+sx/2; v=sy-sx/2
noise=lambda n:np.array(Image.fromarray((rs.rand(H//n+2,W//n+2)*255).astype('uint8')).resize((W,H),Image.BILINEAR),dtype=np.float32)/255-.5
q=((u//60)*7+(v//60)*13)%5
c=np.stack([np.where(q<3,74,np.where(q==3,69,79)),np.where(q<3,70,np.where(q==3,66,74)),np.where(q<3,76,np.where(q==3,72,80))],-1).astype(np.float32)
c[(u%60<1.2)|(v%60<1.2)]=(50,47,54)
road=(v>640)&(v<760); c[road]=(54,53,62); c[(v>696)&(v<703)&(u%46<24)]=(118,106,86)
base=(u>300)&(u<520)&(v>300)&(v<520); m=base; plank=np.where(v%16<1.3,.7,1)
c[m]=(np.stack([108+0*u,96+0*u,88+0*u],-1)*plank[...,None])[m]
edge=((u>284)&(u<536)&(v>284)&(v<536))&~base; c[edge]=np.where((((u+v)//14)%2==0)[...,None],(150,120,58),(44,40,46))[edge]
d=(noise(46)*22+noise(12)*9+rs.randint(-4,5,(H,W)))[...,None]; c=np.clip(c+d,0,255); c[rs.rand(H,W)<.02]*=.86
im=Image.fromarray(c.astype('uint8')); dr=ImageDraw.Draw(im)
for _ in range(170):
    a=rs.rand()*6.28; px,py=rs.randint(0,W),rs.randint(0,H)
    if base[py,px]: continue
    for _ in range(rs.randint(4,12)):
        a+=rs.uniform(-.8,.8); L=rs.randint(4,11); nx,ny=px+np.cos(a)*L,py+np.sin(a)*L*.5; dr.line([(px,py),(nx,ny)],fill=(38,35,42)); px,py=nx,ny
im=im.quantize(120,dither=0); b=io.BytesIO(); im.save(b,'PNG',optimize=False)
A=json.load(open('assets_docks.json')); A['ground']='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode() if A['ground'].startswith('data:') else base64.b64encode(b.getvalue()).decode()
json.dump(A,open('assets_raid.json','w')); print(len(b.getvalue()),A['ground'][:30])
