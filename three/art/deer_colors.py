from PIL import Image,ImageDraw,ImageFont,ImageFilter
im=Image.open('/home/claude/courier/creatures/six/bell_deer.png').convert('RGBA');px=im.load();g=im.copy();gx=g.load()
Y=(255,234,0)
import colorsys
for y in range(64):
    for x in range(64):
        r,gg,b,a=px[x,y]
        if not a or r+gg+b<24:continue
        h,s,v=colorsys.rgb_to_hsv(r/255,gg/255,b/255)
        neon=s>.45 and v>.5 and .42<h<.95
        if neon and y<20:gx[x,y]=(*Y,255);continue          # antlers: one solid colour
        if 19<=y<30 and s>.3 and .42<h<.6 and v>.45:gx[x,y]=(*Y,255);continue # eyes only
        if .03<h<.17 and s>.4:k=.62 if v<.85 or s>.7 else .6    # bell, rust, paper
        else:k=.47
        gx[x,y]=(int(r*k),int(gg*k),int(b*k*1.04),255)
g.save('/home/claude/courier/creatures/six/bell_deer.png'.replace('.png','_yellow.png'))
def lit(t,S):
    b=t.resize((64*S,64*S),0);gl=Image.new('RGBA',t.size,(0,0,0,0));p=gl.load();q=t.load()
    for y in range(64):
        for x in range(64):
            if q[x,y][:3] in(Y,(255,250,170)):p[x,y]=(255,210,0,255)
    gl=gl.resize(b.size,0);out=Image.new('RGBA',b.size,(0,0,0,0))
    for r,m in((3*S,1.1),(1.2*S,.8)):
        z=gl.filter(ImageFilter.GaussianBlur(r));z.putalpha(z.getchannel('A').point(lambda a:int(min(150,a*m))));out.alpha_composite(z)
    out.alpha_composite(b);return out
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26)
o=Image.new('RGB',(1000,560+640),(30,27,38));d=ImageDraw.Draw(o)
for i,(t,n) in enumerate(((im.resize((448,448),0),'Before'),(lit(g,7),'Now'))):o.paste(t,(i*500+26,16),t);d.text((i*500+36,496),n,font=f,fill='#ffe08a')
b=Image.open('rat_bg.png').convert('RGBA');w,h=b.size;cx,cy=w//2,h//2+34
for x,y in((cx+72,cy+28),):
    s=Image.new('RGBA',b.size,(0,0,0,0));ImageDraw.Draw(s).ellipse((x-19,y-7,x+19,y+6),fill=(0,0,0,110));b.alpha_composite(s);t=lit(g,1).resize((96,96),0) if False else lit(g,1);b.alpha_composite(t,(x-32,y-60))
o.paste(b.crop((cx-125,cy-105,cx+125,cy+55)).resize((1000,640),0).convert('RGB'),(0,560));o.save('/home/claude/bell_deer.png')
