from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',60)
o=Image.new('RGB',(1600,1825),(20,18,26)); d=ImageDraw.Draw(o)
for i,(n,t) in enumerate([('before','Now'),('after','Tighter (mock-up)')]):
    c=Image.open(f'/tmp/{n}.png').convert('RGB').crop((1160,500,3560,1850)).resize((1600,900),Image.LANCZOS)
    o.paste(c,(0,i*925)); d.text((20,i*925+15),t,font=F,fill='white',stroke_width=8,stroke_fill='black')
o.save('/home/claude/plans/Home Block tighter.png')
