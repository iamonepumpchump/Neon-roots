from PIL import Image, ImageDraw, ImageFont
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; R='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
F=lambda s,b=1:ImageFont.truetype(B if b else R,s)
W,PH=1200,900; im=Image.new('RGB',(W,PH*3+20),(24,22,30)); d=ImageDraw.Draw(im)
FL,WL=(70,66,78),(150,144,156)
MOB,ELITE,BOSS,LOOT,CARD=(206,92,80),(232,140,60),(190,60,190),(255,206,120),None
def ctr(b,t,s=26,c=(255,255,255)): d.multiline_text(((b[0]+b[2])/2,(b[1]+b[3])/2),t,font=F(s),fill=c,anchor='mm',align='center',spacing=6)
def room(i,name,col,sub,where,rooms,doors,dots,cards):
    oy=i*PH; d.rectangle((40,oy+34,74,oy+82),fill=col,outline=(10,8,14),width=4); d.text((92,oy+26),name,font=F(46),fill=(255,255,255)); d.text((40,oy+96),sub,font=F(28,0),fill=(206,202,212)); d.text((40,oy+134),where,font=F(28,0),fill=(206,202,212))
    X,Y=40,oy+196
    for (x0,y0,x1,y1,t) in rooms:
        b=(X+x0,Y+y0,X+x1,Y+y1); d.rectangle(b,fill=FL,outline=WL,width=8); d.text((b[0]+20,b[1]+16),t,font=F(24),fill=(226,222,232))
    for (x,y,v,c) in doors:
        d.rectangle((X+x-(8 if v else 42),Y+y-(42 if v else 8),X+x+(8 if v else 42),Y+y+(42 if v else 8)),fill=c or (60,56,66))
    for (x,y,k) in dots:
        c={'m':MOB,'e':ELITE,'b':BOSS,'l':LOOT}[k]; r={'m':17,'e':22,'b':36,'l':17}[k]
        if k=='l': d.rectangle((X+x-r,Y+y-r,X+x+r,Y+y+r),fill=c,outline=(10,8,14),width=4)
        else: d.ellipse((X+x-r,Y+y-r,X+x+r,Y+y+r),fill=c,outline=(10,8,14),width=4)
    for (x,y,c) in cards: d.rectangle((X+x-15,Y+y-21,X+x+15,Y+y+21),fill=c,outline=(255,255,255),width=4)
G,BL,RD=(88,208,122),(79,155,255),(255,90,90)
room(0,'Green room: the stash',G,'One room and a closet. An elite guards the closet.','Where: a locked garage in the Old Docks',
 [(120,60,720,520,'Garage store'),(720,200,1000,520,'Closet')],[(420,520,0,G),(720,400,1,None)],
 [(260,200,'m'),(520,180,'m'),(600,380,'m'),(668,400,'e'),(200,420,'l'),(640,130,'l'),(860,330,'l')],[(930,440,BL)])
room(1,'Blue room: the gang safehouse',BL,'Medium. Three rooms, two ways through. Best with two players.','Where: a basement on the east alley',
 [(40,240,360,540,'Entry hall'),(360,60,760,320,'Bunk room'),(360,320,760,540,'Kitchen'),(760,140,1080,460,'Lockup')],[(40,400,1,BL),(360,285,1,None),(360,440,1,None),(760,240,1,None),(760,390,1,None)],
 [(200,360,'m'),(260,450,'m'),(480,180,'m'),(600,240,'m'),(660,140,'m'),(500,450,'m'),(640,440,'m'),(900,300,'e'),(420,130,'l'),(700,500,'l'),(1010,210,'l'),(1010,300,'l')],[(1010,400,RD)])
room(2,'Red room: the corporate vault',RD,'Hard. Turrets, elites and a boss. Made for a group.','Where: the office tower on the north alley',
 [(40,200,300,460,'Lobby'),(300,60,640,330,'Server hall'),(300,330,640,600,'Turret corridor'),(640,140,1080,540,'Vault')],[(40,330,1,RD),(300,265,1,None),(300,400,1,None),(640,240,1,None),(640,440,1,None)],
 [(170,330,'m'),(230,400,'m'),(400,180,'e'),(540,240,'m'),(560,130,'m'),(410,460,'e'),(540,520,'m'),(560,400,'m'),(850,340,'b'),(730,200,'e'),(1010,210,'l'),(1010,340,'l'),(1010,470,'l'),(720,490,'l')],[])
for i in range(3):
    x=40; y=i*PH+836
    for c,n in((MOB,'mob'),(ELITE,'elite'),(BOSS,'boss'),(LOOT,'loot box')):
        (d.rectangle if n=='loot box' else d.ellipse)((x,y,x+30,y+30),fill=c); d.text((x+42,y-2),n,font=F(28,0),fill=(230,226,220)); x+=80+d.textlength(n,font=F(28,0))+30
    if i<2: d.rectangle((x+2,y-6,x+28,y+34),fill=(BL,RD)[i],outline=(255,255,255),width=3); d.text((x+42,y-2),'chance of next card',font=F(28,0),fill=(230,226,220))
im.save('Neon Roots card rooms.png')
