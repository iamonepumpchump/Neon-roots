from PIL import Image,ImageDraw,ImageFont
P='/usr/share/fonts/truetype/dejavu/DejaVuSans'
F=lambda s,b='': ImageFont.truetype(P+b+'.ttf',s)
B,S,H=F(40,'-Bold'),F(30),F(36,'-Bold')
D=[('junk','JUNK KING',[('Crusher loader','Yellow-rust lifting frame, two press arms','Slams the ground in front'),('Scrap giant','Tall heap of car doors and wire','Throws scrap from range'),('Junk priest','Hooded, cloak of bottle caps, antenna staff','Heals nearby scrap mobs'),('Saw-arm chief','Lean scavenger, buzz saw for an arm','Fast lunge that cuts')]),
 ('warden','BLOCK WARDEN',[('Shield captain','Riot armour, gold stripe, tall shield','Blocks from the front, bashes'),('Sniper','Long coat, visor, long rifle','Red aim line, then a heavy shot'),('Armoured van bot','Squat riot van on legs, flashing lights','Charges in a straight line'),('K9 handler','Guard with a steel dog on a chain','Lets the dog loose to pin you')])]
o=Image.new('RGB',(1080,2*(200+4*170)+20),(22,20,28)); d=ImageDraw.Draw(o); y=10
for k,n,rows in D:
    im=Image.open(f'bosses/{k}.png'); im=im.resize((im.width*3,im.height*3),Image.NEAREST); o.paste(im,(40,y+5),im)
    d.text((260,y+60),n,font=H,fill=(255,206,120)); d.text((260,y+112),'Home Block elites',font=S,fill=(150,200,220)); y+=200
    for name,look,does in rows:
        d.rounded_rectangle((20,y,1060,y+158),16,fill=(38,34,48)); d.text((45,y+10),name,font=B,fill='white'); d.text((45,y+66),look,font=S,fill=(215,210,225)); d.text((45,y+110),does,font=S,fill=(255,160,130)); y+=170
o.save('/home/claude/plans/Home Block elites.png')
