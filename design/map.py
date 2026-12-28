import glob
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-tool-results/e8ca0870-fb56-5d6e-a92f-323035d101c2/'
B=lambda t:Image.open(glob.glob(D+f'*{t}*.png')[0]).convert('RGBA')
F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
W,H=1080,1640; o=Image.new('RGB',(W,H),(24,22,32)); d=ImageDraw.Draw(o)
d.text((W//2,50),'Six districts, two bosses each',font=F(44),fill=(240,232,220),anchor='mm')
def box(x,y,w,h,col,name,a,b):
    d.rounded_rectangle([x,y,x+w,y+h],24,fill=tuple(c//4+18 for c in col),outline=col,width=5)
    d.text((x+w//2,y+38),name,font=F(36),fill=col,anchor='mm')
    for i,(n,t) in enumerate((a,b)):
        im=B(t).resize((192,192),Image.NEAREST); cx=x+w*(1+2*i)//4
        o.paste(im,(cx-96,y+70),im); d.text((cx,y+285),n,font=F(23),fill=(238,230,218),anchor='mm')
box(30,100,500,320,(47,191,154),'Old Docks',('Harbor Titan','1g1ge9'),('Rust Leviathan','mm80dq'))
box(550,100,500,320,(190,120,255),'The Alleys',('Neon Oni','qwp6j7'),('Wire Widow','tmcrra'))
box(230,460,620,430,(255,200,90),'Home Block',('Junk King','ja8vg9'),('Block Warden','c54pr5'))
d.rounded_rectangle([390,795,690,865],16,fill=(30,90,70),outline=(120,255,190),width=4); d.text((540,830),'SAFE ZONE',font=F(32),fill=(220,255,235),anchor='mm')
box(30,930,500,320,(255,110,160),'Night Market',('Lantern Tyrant','i9619c'),('Vendor Mech','da2zt2'))
box(550,930,500,320,(120,140,255),'Tower Core',('Core Sentinel','2u8g0k'),('Chrome Shogun','hzerjv'))
box(290,1290,500,320,(143,209,138),'Shrine Gardens',('Stone Komainu','lomhyt'),('Paper Fox','jy7n47'))
o.save('District map.png')
