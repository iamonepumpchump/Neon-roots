from PIL import Image,ImageDraw,ImageFont
S=2;W,H=1200,1500
im=Image.new('RGB',(W*S,H*S),'#14121a');d=ImageDraw.Draw(im)
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n*S)
K=5.6
def P(u,v,z=0): return ((W/2+(u-v)*K)*S,(300+(u+v)*K/2-z)*S)
def quad(u0,v0,u1,v1,c,o=None,z=0): d.polygon([P(u0,v0,z),P(u1,v0,z),P(u1,v1,z),P(u0,v1,z)],fill=c,outline=o)
def box(u0,v0,u1,v1,h,top,left,right,base=0):
    d.polygon([P(u0,v1,base),P(u1,v1,base),P(u1,v1,h),P(u0,v1,h)],fill=left,outline='#0b090e')
    d.polygon([P(u1,v0,base),P(u1,v1,base),P(u1,v1,h),P(u1,v0,h)],fill=right,outline='#0b090e')
    quad(u0,v0,u1,v1,top,'#0b090e',h)
# ground, water, roads
quad(-7,-7,100,100,'#1c3447'); quad(0,0,100,100,'#2e2b38','#0b090e')
for a in (44,): quad(a,0,a+12,100,'#242230'); quad(0,a,100,a+12,'#242230')
for t in range(3,100,9): quad(49.5,t,50.5,t+4,'#8a7a3a'); quad(t,49.5,t+4,50.5,'#8a7a3a')
quad(36,36,64,64,'#3a3346','#ffce78')
objs=[]
def add(u0,v0,u1,v1,h,c,n=None,mark=None): objs.append((u0,v0,u1,v1,h,c,n,mark))
TEAL=('#3f7f86','#2a5a60','#1f464c');RUST=('#a0603c','#72412a','#57311f');OLIVE=('#6b7a5a','#4c5840','#3a432f')
PLUM=('#6d5a8c','#4d3f66','#3a2f4e');GREY=('#6b7484','#4a5160','#383e4a');GOLD=('#c79a4a','#8f6c30','#6e5224');CAR=('#8a5a3a','#5f3d28','#46301f')
# 1 container stack (west)
add(8,76,22,84,24,TEAL); add(8,86,22,94,24,RUST,1); add(10,78,20,83,46,RUST)
# 2 corner shop (east)
add(76,10,92,24,32,OLIVE,2)
# 3 warehouse
add(62,68,92,90,40,GREY,3)
# 4 apartment block
add(68,30,86,42,88,PLUM,4)
# 5 parking garage
for i in range(3): add(10,30,34,44,18+i*20,GREY if i%2 else ('#59616f','#3f4551','#30353f'),5 if i==2 else None)
# 6 rooftop penthouse
add(8,8,26,26,104,PLUM); add(12,12,23,23,130,GOLD,6)
# cover
for u,v,c in [(38,20,CAR),(58,16,TEAL),(22,58,RUST),(34,72,CAR),(60,34,RUST),(76,54,TEAL),(32,58,OLIVE),(58,84,CAR),(84,58,CAR),(20,40+18,TEAL),(40,88,RUST),(94,40,OLIVE)]:
    add(u,v,u+6,v+4,8,c)
for o in sorted(objs,key=lambda o:(o[0]+o[2]+o[1]+o[3],o[4])):
    u0,v0,u1,v1,h,c,n,m=o; box(u0,v0,u1,v1,h,*c)
    if h>20:
        for z in range(10,h-6,20):
            for t in (0.25,0.65):
                a=u0+(u1-u0)*t; d.line([P(a,v1,z),P(a+2,v1,z)],fill='#ffce78',width=4*S)
def pin(x,y,n,c='#ffce78'):
    r=30*S; d.ellipse([x-r,y-r,x+r,y+r],fill=c,outline='#0b090e',width=4*S); d.text((x,y),str(n),font=F(32),fill='#0b090e',anchor='mm')
for o in objs:
    u0,v0,u1,v1,h,c,n,m=o
    if n:
        x,y=P((u0+u1)/2,(v0+v1)/2,h); pin(x,y-30*S,n)
def label(u,v,t,c,z=0,dy=0):
    x,y=P(u,v,z); d.text((x,y+dy*S),t,font=F(28),fill=c,anchor='mm',stroke_width=5*S,stroke_fill='#0b090e')
label(50,50,'CARGO DROP','#ffce78',dy=0)
for u,v,t in [(100,50,'WAY IN  A'),(50,100,'WAY IN  B')]:
    x,y=P(u,v); r=16*S; d.ellipse([x-r,y-r/2-0,x+r,y+r/2],fill='#58d07a'); label(u,v,t,'#58d07a',dy=36)
d.text((W*S/2,50*S),'BLACK ZONE  ·  first draft',font=F(46),fill='#ff6a5a',anchor='mm')
d.text((W*S/2,105*S),'Everything you carry can be lost here',font=F(28),fill='#e9e2d6',anchor='mm')
rows=[(1,'Container stack','small, cheap'),(2,'Corner shop','small, near way in A'),(3,'Warehouse','big and open'),(4,'Apartment block','tall, narrow'),(5,'Parking garage','wide, three floors'),(6,'Rooftop penthouse','prize spot, farthest in')]
for i,(n,a,b) in enumerate(rows):
    y=(960+i*80)*S; pin(110*S,y,n); d.text((165*S,y),a,font=F(38),fill='#fff',anchor='lm'); d.text((660*S,y),b,font=F(30),fill='#a9a3b8',anchor='lm')
im.resize((W,H),Image.LANCZOS).save('Black zone map draft.png')
