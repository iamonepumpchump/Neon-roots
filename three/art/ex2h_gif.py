from ex2h import *
import json,re
G[0]=(56,38,-70,0,1); G[7]=(60,41,-68,0,1)
new=[hold(f,g) for f,g in zip(R,G)]
t=open('../courier/three/grips.js').read(); GR=json.loads(t[t.index('GRIPS=')+6:].strip().rstrip(';').split(';\n')[0])
from hands import cell
sh=Image.open('raw/man_fight.png'); a0,n=json.load(open('raw/heroes.json'))['man']['slash']; o=[cell(sh,a0+i,2) for i in range(n)]
ft=max(f.getbbox()[3] for f in o)-max(f.getbbox()[3] for f in R)
from PIL import ImageChops
new=[ImageChops.offset(f,2,ft) for f in new]
og=GR['man']['fight']['pipe'][2]; print(len(o),len(og),og)
old=[hold(f,(round(g[0]),round(g[1]),g[2],g[3],g[4])) for f,g in zip(o,og)]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
Z=4;W,HH=118,104
def stage(a,b,lab):
    im=Image.new('RGB',(2*W*Z,HH*Z+40),(52,50,62));q=ImageDraw.Draw(im); q.rectangle((0,HH*Z-52,2*W*Z,HH*Z+40),fill=(74,70,80))
    for i,(f,n) in enumerate(((a,'Now: one hand'),(b,'New: two hands'))):
        q.ellipse((i*W*Z+140,HH*Z-40,i*W*Z+290,HH*Z-10),fill=(44,42,52)); c=f.crop((14,8,14+W,8+HH)).resize((W*Z,HH*Z),0); im.paste(c,(i*W*Z,0),c); q.text((i*W*Z+12,HH*Z+6),n,font=F,fill='#ffce78')
    q.text((2*W*Z-150,10),lab,font=F,fill='#9aa'); return im
fast=[90,90,150,45,60,110,100,240]; fr=[];du=[]
for lab,k in(('Real speed',1),('Real speed',1),('Slow',4)):
    for a,b,d in zip(old,new,fast): fr.append(stage(a,b,lab)); du.append(d*k)
fr[0].save('shots/pipe_two_hands.gif',save_all=True,append_images=fr[1:],duration=du,loop=0)
s=Image.new('RGB',(4*472,2*456))
for i in range(8): s.paste(fr[i].crop((472,0,832,456)) if i%8 in(0,7,2,4) else fr[i].crop((0,0,472,456)),((i%4)*472,(i//4)*456))
s.save('v.png')
