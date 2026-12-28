# the black zone's ground picture, and assets_zone.json made from the docks art with that ground
import json,base64,io,random
from PIL import Image,ImageDraw
S,C,R,OX,OY,GW,GH=2300,1150,226,-2500,-100,5000,2500
random.seed(4)
im=Image.new('RGB',(GW,GH),(27,54,75));d=ImageDraw.Draw(im)
P=lambda u,v:(u-v-OX,(u+v)/2-OY)
Q=lambda u0,v0,u1,v1,c,o=None:d.polygon([P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],fill=c,outline=o)
for i in range(5200):
    x,y=random.randrange(GW),random.randrange(GH);d.line([x,y,x+random.randrange(8,30),y],fill=(38,74,96),width=2)
Q(-24,-24,S+24,S+24,(46,42,50));Q(0,0,S,S,(78,74,80))
for a in range(0,S,56):
    d.line([P(a,0),P(a,S)],fill=(60,57,66));d.line([P(0,a),P(S,a)],fill=(60,57,66))
for i in range(2600):
    u,v=random.random()*S,random.random()*S;x,y=P(u,v);d.line([x,y,x+random.randrange(-9,9),y+random.randrange(-3,3)],fill=random.choice([(52,49,56),(96,92,96)]))
# roads: from both ways in to the safe zone and on to the far side
for a,b,c,e in((C-70,0,C+70,S),(0,C-70,S,C+70)): Q(a,b,c,e,(52,49,60))
for t in range(20,S,110): Q(C-4,t,C+4,t+52,(150,130,70));Q(t,C-4,t+52,C+4,(150,130,70))
# the six districts: each has its own ground colour, Home Block in the middle around the safe zone
for u0,v0,u1,v1,c in((0,0,590,1710,(47,120,104)),(590,0,1710,590,(104,74,138)),(590,590,1710,1710,(128,106,62)),(590,1710,1710,S,(134,66,92)),(1710,0,S,1710,(70,80,142)),(1710,1710,S,S,(78,120,74))):
    lay=Image.new('RGB',(GW,GH),c);m=Image.new('L',(GW,GH),0);ImageDraw.Draw(m).polygon([P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],fill=70);im.paste(lay,(0,0),m);d=ImageDraw.Draw(im);Q(u0,v0,u1,v1,None,c)
# safe zone
Q(C-R,C-R,C+R,C+R,(74,88,84))
for a in range(C-R,C+R+1,64): d.line([P(a,C-R),P(a,C+R)],fill=(62,74,72));d.line([P(C-R,a),P(C+R,a)],fill=(62,74,72))
for k in range(9): Q(C-R+k,C-R+k,C+R-k,C+R-k,None,(88,208,122))
for u,v in((S-30,C),(C,S-30)): Q(u-30,v-70,u+30,v+70,(88,208,122))
# Old Docks out over the water (same shapes as LIM.ext in maps/zone.js): boss island, walkway, half-sunk ship, bridge
import math
def slab(pts,top,edge,h=14):
    q=[P(u,v) for u,v in pts]
    d.polygon([(x,y+h) for x,y in q],fill=(24,22,28))
    d.polygon(q,fill=top,outline=edge); d.line(q+q[:1],fill=edge,width=4)
slab([(-800+170*math.cos(k/20*math.tau),C+170*math.sin(k/20*math.tau)) for k in range(20)],(112,104,82),(196,180,130),22)
def planks(u0,u1,w):
    slab([(u0,C-w),(u1,C-w),(u1,C+w),(u0,C+w)],(122,96,66),(64,48,32))
    for u in range(u0+14,u1,18): d.line([P(u,C-w),P(u,C+w)],fill=(92,70,48),width=2)
planks(-660,-500,25); planks(-130,0,30)
slab([(-120,C-75),(-480,C-75),(-540,C-15),(-540,C+15),(-480,C+75),(-120,C+75)],(108,66,52),(46,28,24),30)
for u in range(-460,-120,34): d.line([P(u,C-72),P(u,C+72)],fill=(90,54,44),width=2)
b=io.BytesIO();im.quantize(32,dither=Image.Dither.NONE).save(b,'PNG',optimize=True)
a=json.load(open('assets_docks.json'));a['ground']='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
for f in __import__('glob').glob('bosses/*.png'): a['boss_'+f[7:-4]]='data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()  # the world bosses
for f in __import__('glob').glob('mobs/*.png'): a['mob_'+f[5:-4]]='data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()  # their mobs and elites
json.dump(a,open('assets_zone.json','w'));print('ground',len(b.getvalue())//1000,'KB')
