from PIL import Image,ImageDraw,ImageFont
P='/usr/share/fonts/truetype/dejavu/DejaVuSans'
F=lambda s,b='': ImageFont.truetype(P+b+'.ttf',s)
B,H,S,Sb=F(40,'-Bold'),F(36,'-Bold'),F(30),F(30,'-Bold')
# boss, set name, weapon twist, full set bonus
D=[('HOME BLOCK',[('junk','Junk King','Scrap','hits can stun','Roar that stuns anyone close'),('warden','Block Warden','Warden','shots and swings push back','Block hits from the front')]),
 ('OLD DOCKS',[('titan','Harbor Titan','Anchor','slower, much heavier','Heavy hits shake the ground'),('leviathan','Rust Leviathan','Scale','hits go through a line','Cannot be slowed')]),
 ('THE ALLEYS',[('oni','Neon Oni','Oni','stronger on marked enemies','Leap onto a marked enemy'),('widow','Wire Widow','Wire','hits slow them','Yank enemies toward you')]),
 ('NIGHT MARKET',[('lantern','Lantern Tyrant','Lantern','hits set them on fire','Fire rains when you ult'),('vendor','Vendor Mech','Vendor','every fifth hit bursts','Healing items work better')]),
 ('TOWER CORE',[('sentinel','Core Sentinel','Core','ult makes a ring of blasts','Shield comes back faster'),('shogun','Chrome Shogun','Chrome','faster strikes','Dash that cuts a whole line')]),
 ('SHRINE GARDENS',[('komainu','Stone Komainu','Stone','hits break shields','No knockback'),('fox','Paper Fox','Paper','now and then hits twice','Leave a decoy and slip away')])]
W=1080; o=Image.new('RGB',(W,190+6*(70+2*250)+10),(22,20,28)); d=ImageDraw.Draw(o)
d.text((30,20),'Every boss drops:',font=B,fill='white')
d.text((30,80),'Armour: helm, coat, gloves, boots',font=S,fill=(215,210,225)); d.text((30,125),'Weapons: blade, maul, spear, pistol, rifle, shotgun',font=S,fill=(215,210,225))
y=190
for name,rows in D:
    d.text((30,y+14),name,font=H,fill=(255,206,120)); y+=70
    for k,boss,pre,tw,bonus in rows:
        d.rounded_rectangle((20,y,1060,y+236),16,fill=(38,34,48))
        im=Image.open(f'bosses/{k}.png'); im=im.resize((im.width*5//2,im.height*5//2),Image.NEAREST); o.paste(im,(110-im.width//2,y+118-im.height//2),im)
        d.text((215,y+12),f'{pre} set',font=B,fill='white'); d.text((215,y+66),boss,font=S,fill=(150,200,220))
        d.text((215,y+110),'Weapons:',font=Sb,fill=(255,160,130)); d.text((385,y+110),tw,font=S,fill=(215,210,225))
        d.text((215,y+160),'Full set:',font=Sb,fill=(130,220,170)); d.text((215,y+196),bonus,font=S,fill=(215,210,225)); y+=250
o.save('/home/claude/plans/Boss gear sketch.png')
