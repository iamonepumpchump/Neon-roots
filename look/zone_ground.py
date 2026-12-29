# the black zone's ground picture, and assets_zone.json made from the docks art with that ground
import json,base64,io,random
from PIL import Image,ImageDraw
S,C,R,OX,OY,GW,GH=2300,1150,226,-2500,-420,5000,2820
random.seed(4)
im=Image.new('RGB',(GW,GH),(27,54,75));d=ImageDraw.Draw(im)
P=lambda u,v:(u-v-OX,(u+v)/2-OY)
Q=lambda u0,v0,u1,v1,c,o=None:d.polygon([P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],fill=c,outline=o)
for i in range(5900):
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
# the harbour basin (same shape as water() in maps/zone.js), its quay walls, hazard edge, the boat bridge and the Titan's ring
Q(0,300,590,1080,(84,86,86))
for a in range(0,591,60): d.line([P(a,300),P(a,1080)],fill=(64,62,68))
for a in range(300,1081,60): d.line([P(0,a),P(590,a)],fill=(64,62,68))
for i in range(700):
    u,v=random.random()*590,300+random.random()*780;x,y=P(u,v);d.line([x,y,x+random.randrange(-9,9),y+random.randrange(-3,3)],fill=random.choice([(58,55,60),(100,97,98)]))
def hazard(u0,v0,u1,v1):
    n=int(max(u1-u0,v1-v0)//14)
    for i in range(n):
        c=(176,146,70) if i%2 else (48,44,48)
        Q(u0+(i*14 if u1-u0>v1-v0 else 0),v0+(i*14 if v1-v0>=u1-u0 else 0),(u0+i*14+14) if u1-u0>v1-v0 else u1,(v0+i*14+14) if v1-v0>=u1-u0 else v1,c)
hazard(0,550,310,560);hazard(0,800,310,810);hazard(300,560,310,800);hazard(0,300,10,1080);hazard(0,1230,10,1700)
Q(-26,560,300,800,(27,54,75));Q(0,560,300,578,(74,68,66));Q(0,560,300,564,(24,22,28))
for u in range(0,300,26): d.line([P(u,564),P(u,578)],fill=(52,48,50))
wet=Image.new('L',(GW,GH),0);ImageDraw.Draw(wet).polygon([P(-26,580),P(298,580),P(298,798),P(-26,798)],fill=255)
rip=Image.new('RGB',(GW,GH),(27,54,75));rd=ImageDraw.Draw(rip)
for i in range(700):
    x,y=P(-26+random.random()*326,580+random.random()*220);rd.line([x,y,x+random.randrange(8,28),y],fill=random.choice([(38,74,96),(38,74,96),(62,104,126)]),width=2)
im.paste(rip,(0,0),wet);d=ImageDraw.Draw(im)
slab([(110,556),(210,556),(210,804),(110,804)],(118,92,62),(60,46,38),16)
for v in range(565,804,9): d.line([P(112,v),P(208,v)],fill=(80,60,44),width=2)
for v in(616,680,744): d.line([P(110,v),P(210,v)],fill=(48,40,38),width=5)
for u in list(range(20,100,40))+list(range(225,300,36)):
    for v in(552,808):
        x,y=P(u,v);d.rectangle((x-3,y-9,x+3,y),fill=(66,62,70),outline=(14,12,18));d.rectangle((x-4,y-11,x+4,y-8),fill=(92,86,92),outline=(14,12,18))
for r in(112,60):
    d.line([P(320+r*math.cos(k/40*math.tau),935+r*math.sin(k/40*math.tau)) for k in range(41)],fill=(150,62,54),width=5)
# the roads in from Uptown: the docks gate and the Alleys gate
Q(460,0,580,560,(52,49,60))
for t in range(20,560,110): Q(516,t,524,t+52,(150,130,70))
Q(460,0,580,44,(88,208,122));Q(C-70,0,C+70,44,(88,208,122))
b=io.BytesIO();im.quantize(64,dither=Image.Dither.NONE).save(b,'PNG',optimize=True)
a=json.load(open('assets_docks.json'));a['ground']='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
for f in __import__('glob').glob('bosses/*.png'): a['boss_'+f[7:-4]]='data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()  # the world bosses
for f in __import__('glob').glob('mobs/*.png'): a['mob_'+f[5:-4]]='data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()  # their mobs and elites
json.dump(a,open('assets_zone.json','w'));print('ground',len(b.getvalue())//1000,'KB')
