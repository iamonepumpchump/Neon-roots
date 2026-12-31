from PIL import Image,ImageDraw,ImageFont
F=lambda s,b=1:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
W=1080;S=50;OX=40;BG='#17141f';o=Image.new('RGB',(W,2660),BG);d=ImageDraw.Draw(o)
WALL='#e9e2d6';C={'pub':'#34405a','work':'#3f3a50','cell':'#4a3440','safe':'#2f4a40','loot':'#54451f','hide':'#245048'}
def room(oy,x,y,w,h,k,name,sub=''):
    a=(OX+x*S,oy+y*S,OX+(x+w)*S,oy+(y+h)*S);d.rectangle(a,fill=C[k],outline=WALL,width=5)
    ls=name.split('\n');f=F(23);ty=a[1]+12
    for l in ls:d.text((a[0]+14,ty),l,font=f,fill='#fff');ty+=28
    for l in sub.split('\n') if sub else []:d.text((a[0]+14,ty),l,font=F(18,0),fill='#cfc8dc');ty+=23
def door(oy,x,y,v,k='#17141f',n=1.2):
    X,Y=OX+x*S,oy+y*S;r=(X-4,Y-n*S/2,X+4,Y+n*S/2) if v else (X-n*S/2,Y-4,X+n*S/2,Y+4)
    d.rectangle(r,fill={'open':'#17141f','lock':'#ff5a4a','exit':'#59b7ff'}.get(k,k))
def dot(oy,x,y,t='g'):
    X,Y=OX+x*S,oy+y*S;c={'g':'#ff5a4a','e':'#ff9a3a','b':'#ff3fa4'}[t];r={'g':10,'e':15,'b':21}[t];d.ellipse((X-r,Y-r,X+r,Y+r),fill=c,outline='#17141f',width=3)
def loot(oy,x,y,big=0):
    X,Y=OX+x*S,oy+y*S;r=17 if big else 11;d.rectangle((X-r,Y-r*.8,X+r,Y+r*.8),fill='#ffc93c',outline='#17141f',width=3)
def alarm(oy,x,y):
    X,Y=OX+x*S,oy+y*S;d.polygon([(X,Y-15),(X+16,Y+12),(X-16,Y+12)],fill='#ffe600',outline='#17141f');d.text((X-3,Y-9),'!',font=F(17),fill='#17141f')
def stair(oy,x,y,t):
    X,Y=OX+x*S,oy+y*S
    for i in range(5):d.rectangle((X+i*11,Y,X+i*11+7,Y+34),fill='#8fe0ff')
    d.text((X,Y+38),t,font=F(17),fill='#8fe0ff')
def head(y,a,b):d.text((OX,y),a,font=F(34),fill='#ffe08a');d.text((OX,y+42),b,font=F(21,0),fill='#d8d2e6')
d.text((OX,24),'PRECINCT 9',font=F(48),fill='#8fe0ff')
# street floor, 20 wide by 11
head(100,'1. Street floor','Loud or quiet? Two ways in. Easy loot.');y=175
room(y,0,6,7,5,'pub','Lobby','metal detector:\nsets off the alarm\nif you walk through');room(y,7,6,5,5,'pub','Front desk','buzzer opens\nthe red doors');room(y,12,6,8,5,'work','Garage','side way in,\nvans for cover')
room(y,0,0,6,6,'work','Offices','desks to search');room(y,6,0,6,6,'work','Hallway');room(y,12,0,4,6,'loot','Lockers','gear');room(y,16,0,4,6,'work','Stairs')
for a in((2.5,11,0,'exit'),(16,11,0,'exit'),(7,9.6,1),(12,8.5,1,'lock'),(3,6,0),(9,6,0,'lock'),(6,3,1),(12,3,1),(16,3,1),(18,6,0)):door(y,*a)
for p in((5.6,9.9),(10.8,9.6),(8,4.4),(10.4,2.2),(3.6,3.9),(17.4,8.9),(14.4,9.9)):dot(y,*p)
dot(y,9.2,2.9,'e');loot(y,1.2,3.6);loot(y,4.9,4.6);loot(y,14.6,3.9);loot(y,13,4.9);alarm(y,11.2,8.3);alarm(y,6.8,1.6);stair(y,17,2.4,'down')
# cells
head(765,'2. Cells','Free the prisoners and they fight for you. Better loot.');y=840
room(y,0,0,4,4,'work','Stairs');room(y,4,0,12,4,'work','Guard walk','open, sniper on the balcony');room(y,16,0,4,4,'loot','Armory','locked')
for i in range(5):room(y,i*2.4,4,2.4,4,'cell','Cell')
room(y,12,4,8,4,'work','Dog kennel','guard dogs later,\nK9 handler now');room(y,0,8,12,3,'work','Back tunnel','vents: quiet way round');room(y,12,8,4,3,'hide','Vent\nroom','loot sometimes');room(y,16,8,4,3,'work','Lift')
for a in((4,2,1),(16,2,1,'lock'),(14,4,0),(18,8,0),(12,9.6,1,'#8ff0b0'),(1.2,8,0),(16,9.6,1)):door(y,*a)
for i in range(5):door(y,1.2+i*2.4,4,0,'lock',.9)
for p in((6.4,2.9),(9.2,2.7),(13.3,7.2),(17.6,6.4),(6,9.9),(9.4,10.2)):dot(y,*p)
dot(y,14.4,2.2,'e');dot(y,18.6,5.4,'e');loot(y,17,3);loot(y,18.7,3);loot(y,3.6,7);loot(y,10.8,7);loot(y,14.9,10.2);alarm(y,11.6,1.7);stair(y,.8,1.2,'up');stair(y,17,9.4,'down')
# evidence
head(1430,'3. Evidence','The Shield Captain. Best loot, then get out.');y=1505
room(y,0,0,4,4,'work','Lift');room(y,4,0,5,4,'pub','Checkpoint','last chance\nto turn back');room(y,9,0,11,7,'cell','Evidence hall','shelves break and fall,\ncover runs out');room(y,0,4,9,5,'work','Interrogation','two-way glass:\nlook before you fight');room(y,9,7,6,4,'loot','Vault','opens when he falls');room(y,15,7,5,4,'safe','Tunnel out','back to the street');room(y,0,9,9,2,'hide','Sewer grate (sometimes)')
for a in((4,2,1),(9,2,1,'lock'),(6.5,4,0),(9,5.6,1),(12,7,0,'lock'),(15,9,1),(20,9,1,'exit'),(3,9,0,'#8ff0b0')):door(y,*a)
for p in((7.4,3),(4.5,7.6),(7,7),(11,4.8),(17.6,4.8)):dot(y,*p)
dot(y,14.6,4,'b');loot(y,2,7.8);loot(y,11,10.1,1);loot(y,13.4,10.1,1);loot(y,18.7,1.2);loot(y,8,10.2);alarm(y,18.8,6);stair(y,.8,1.2,'up')
# key
y=2110;d.text((OX,y),'What the marks mean',font=F(28),fill='#ffe08a');y+=62
def key(i,fn,t):
    x=OX+(i%2)*510;yy=y+(i//2)*58;fn(x,yy);d.text((x+62,yy-13),t,font=F(22,0),fill='#fff')
G=lambda k:lambda x,yy:dot(yy,(x+22-OX)/S,0,k)
key(0,G('g'),'Riot guard');key(1,G('e'),'Elite');key(2,G('b'),'Shield Captain');key(3,lambda x,yy:loot(yy,(x+22-OX)/S,0),'Loot');key(4,lambda x,yy:alarm(yy,(x+22-OX)/S,0),'Alarm: smash it to stop it')
bar=lambda c:lambda x,yy:d.rectangle((x,yy-5,x+46,yy+5),fill=c)
key(5,bar('#ff5a4a'),'Locked door');key(6,bar('#59b7ff'),'Way in or out');key(7,bar('#8ff0b0'),'Secret way')
o.crop((0,0,W,2420)).save('/home/claude/precinct_9_plan.png')
