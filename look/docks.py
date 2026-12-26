from PIL import Image, ImageDraw, ImageFont
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; R='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
F=lambda s,b=1:ImageFont.truetype(B if b else R,s)
W,PH=1200,1100; im=Image.new('RGB',(W,PH*3),(24,22,30)); d=ImageDraw.Draw(im)
SEA,QUAY,ROAD,PIER=(34,70,98),(104,96,94),(62,60,72),(132,104,72)
PROC,WARE,CONT,BOSS,SAFE=(206,112,70),(120,104,70),[(150,70,62),(70,110,130),(96,124,84),(150,124,66)],(126,58,54),(58,112,96)
MOB,FISH,LOOT=(226,92,80),(120,220,240),(255,206,120)
def plan(i,title,sub,fn):
    oy=i*PH; d.text((40,oy+26),title,font=F(46),fill=(255,255,255)); d.text((40,oy+88),sub,font=F(28,0),fill=(204,200,210))
    X,Y=40,oy+146
    r=lambda c,a,b,e,f,o=None:d.rectangle((X+a,Y+b,X+e,Y+f),fill=c,outline=o,width=4)
    def t(s,a,b,e,f,z=26,c=(255,255,255)): d.multiline_text((X+(a+e)/2,Y+(b+f)/2),s,font=F(z),fill=c,anchor='mm',align='center',spacing=6)
    def bx(c,s,a,b,e,f,z=26): r(c,a,b,e,f,(14,12,18)); t(s,a,b,e,f,z)
    def dots(k,pts):
        for x,y in pts:
            if k=='m': d.ellipse((X+x-15,Y+y-15,X+x+15,Y+y+15),fill=MOB,outline=(14,12,18),width=4)
            if k=='f': d.ellipse((X+x-13,Y+y-13,X+x+13,Y+y+13),fill=(24,22,30),outline=FISH,width=6)
            if k=='l': d.rectangle((X+x-13,Y+y-13,X+x+13,Y+y+13),fill=LOOT,outline=(14,12,18),width=4)
    r(QUAY,0,0,1120,820); fn(r,t,bx,dots); r(None,0,0,1120,820,(230,226,220))
    x=40; y=oy+996
    for k,c,n in(('e',MOB,'mobs'),('f',FISH,'fishing spot'),('l',LOOT,'loot'),('r',BOSS,'world boss'),('r',SAFE,'gate to Uptown')):
        if k=='e': d.ellipse((x,y,x+28,y+28),fill=c)
        elif k=='f': d.ellipse((x,y,x+28,y+28),outline=c,width=6)
        else: d.rectangle((x,y,x+28,y+28),fill=c)
        d.text((x+38,y-3),n,font=F(26,0),fill=(230,226,220)); x+=38+d.textlength(n,font=F(26,0))+34
def cont(r,pts):
    for k,(x,y,v) in enumerate(pts): r(CONT[k%4],x,y,x+(44 if v else 104),y+(104 if v else 44),(14,12,18))
def gate(bx,y): bx(SAFE,'Gate',1040,y,1120,y+110,24)
def p1(r,t,bx,dots):
    r(SEA,0,0,430,820); r(ROAD,560,340,1120,450)
    for y in(90,350,610): r(PIER,150,y,430,y+90,(60,46,34))
    bx(PROC,'Fish\nprocessor',470,20,690,170); bx(WARE,'Scrap\nwarehouse',780,40,1010,240); r(BOSS,500,560,820,790); t('BOSS QUAY',500,560,820,790,30); gate(bx,340)
    cont(r,[(880,540,0),(880,600,0),(1000,560,1),(500,240,0),(620,250,0)])
    dots('f',[(170,135),(170,395),(170,655),(290,105),(290,685)]); dots('m',[(350,395),(480,400),(560,200),(720,280),(860,300),(840,690),(940,720),(360,140)]); dots('l',[(400,630),(1060,60),(960,700),(730,60)]); t('water',30,250,130,330,26)
def p2(r,t,bx,dots):
    r(SEA,0,240,720,580); r(ROAD,820,340,1120,450)
    r(PIER,330,240,400,580,(60,46,34)); t('boat\nbridge',400,360,520,460,24)
    bx(PROC,'Fish\nprocessor',30,40,250,200); bx(WARE,'Scrap\nwarehouse',830,40,1060,220); r(BOSS,60,600,420,800); t('BOSS QUAY',60,600,420,800,30); gate(bx,340)
    cont(r,[(330,40,0),(330,100,0),(470,60,1),(560,40,0),(690,60,1),(560,130,0),(500,640,0),(500,700,0),(640,640,1),(740,620,0),(740,700,0),(890,560,1),(960,560,0),(960,620,0)])
    dots('f',[(120,270),(240,550),(500,270),(620,550),(690,400)]); dots('m',[(300,180),(430,200),(640,210),(760,180),(360,330),(360,500),(470,770),(700,770),(850,740),(780,500),(780,300)]); dots('l',[(290,60),(450,620),(1040,760),(540,220)]); t('water',30,370,170,450,28)
def p3(r,t,bx,dots):
    r(SEA,0,0,240,820); r(SEA,0,690,1120,820); r(ROAD,900,300,1120,410)
    for x in(420,760): r(PIER,x,640,x+90,790,(60,46,34))
    bx(PROC,'Fish\nprocessor',460,300,680,440); bx(WARE,'Scrap\nwarehouse',860,30,1090,200); r(BOSS,250,30,470,210); t('BOSS\nYARD',250,30,470,210,30); gate(bx,300)
    cont(r,[(270,250,1),(330,290,0),(330,400,0),(270,440,1),(340,520,0),(480,220,0),(620,200,0),(740,240,1),(740,380,1),(480,480,0),(620,480,0),(820,440,0),(820,520,0),(980,460,1),(520,60,0),(520,120,0),(680,60,1)])
    dots('f',[(260,620),(465,765),(805,765),(1000,670),(265,330)]); dots('m',[(420,240),(420,480),(560,560),(700,320),(700,580),(800,330),(900,590),(620,130),(790,120),(380,600)]); dots('l',[(310,370),(740,540),(1070,590),(640,30)]); t('water',60,400,180,480,28)
plan(0,'1  Three piers','Open and simple. Fish at the end of a pier, one way back.',p1)
plan(1,'2  The harbor','Two routes round the water, and a risky bridge across.',p2)
plan(2,'3  Container maze','Tight paths and ambushes. The processor is in the middle.',p3)
im.save('Neon Roots docks plans.png')
