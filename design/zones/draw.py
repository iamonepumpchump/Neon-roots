import base64,io
from PIL import Image
L='/home/claude/neon-roots/look/'
def pic(p,k=3):
    im=Image.open(L+p).convert('RGBA'); w,h=im.size
    if 'mobs' in p and w>h: im=im.crop((0,0,h,h))
    im=im.crop(im.getbbox()); im=im.resize((im.width*k,im.height*k),0); b=io.BytesIO(); im.save(b,'PNG'); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
_c=Image.open('/home/claude/courier/three/man_pipe.png').convert('RGBA').crop((0,88,88,176)); _c=_c.crop(_c.getbbox()); _c=_c.resize((_c.width*3,_c.height*3),0); _b=io.BytesIO(); _c.save(_b,'PNG'); courier='data:image/png;base64,'+base64.b64encode(_b.getvalue()).decode()
W,H=1080,1560
SAFE,MID,FULL='#59b7ff','#ffc93c','#ff5a4a'
# x,y,w,h
Z={'Uptown':(290,130,500,190,SAFE,0,'Home. Shops, crafting, storage',[]),
 'Home Block':(40,460,430,250,MID,1,'Scrap refiner: metal plates',['bosses/junk.png','bosses/warden.png']),
 'Old Docks':(610,460,430,250,MID,1,'Fish processor: food',['bosses/titan.png','bosses/leviathan.png']),
 'The Alleys':(40,850,430,250,MID,2,'Parts shop: working components',['bosses/oni.png','bosses/widow.png']),
 'Night Market':(610,850,430,250,MID,2,'Chip refiner: circuits',['bosses/lantern.png','bosses/vendor.png']),
 'Tower Core':(40,1240,430,250,FULL,4,'No refiner. Carry it out',['bosses/sentinel.png','bosses/shogun.png']),
 'Shrine Gardens':(610,1240,430,250,MID,3,'Tannery: armor weave, hard shell',['bosses/komainu.png','bosses/fox.png'])}
c=lambda n:(Z[n][0]+Z[n][2]/2,Z[n][1]+Z[n][3]/2)
G=[('Uptown','Home Block','Checkpoint',(330,320),(255,460)),('Uptown','Old Docks','Harbor road',(750,320),(825,460)),
 ('Home Block','Old Docks','Rail tunnel',(470,585),(610,585)),('Home Block','The Alleys','Narrow street',(255,710),(255,850)),('Old Docks','Night Market','Canal bridge',(825,710),(825,850)),
 ('The Alleys','Night Market','Arcade',(470,975),(610,975)),('The Alleys','Tower Core','Sky bridge',(255,1100),(255,1240)),('Night Market','Shrine Gardens','Red gate steps',(825,1100),(825,1240)),('Shrine Gardens','Tower Core','Old tunnel',(470,1365),(610,1365))]
s=f'<svg width="{W}" height="{H}" style="position:absolute;left:0;top:0">'
for a,b,n,p,q in G: s+=f'<line x1="{p[0]}" y1="{p[1]}" x2="{q[0]}" y2="{q[1]}" stroke="#0b0910" stroke-width="30"/><line x1="{p[0]}" y1="{p[1]}" x2="{q[0]}" y2="{q[1]}" stroke="#8d86a0" stroke-width="16"/>'
s+='</svg>'
h=f'''<style>*{{box-sizing:border-box;margin:0}}body{{width:{W}px;height:{H}px;background:#1b1824;font-family:"DejaVu Sans";color:#f4f0fa;position:relative}}
h1{{position:absolute;left:40px;top:34px;font-size:40px}} .z{{position:absolute;background:#2a2536;border:6px solid;border-radius:14px;padding:16px 20px;overflow:hidden}}
.z b{{font-size:34px;display:block}} .z i{{font-style:normal;font-size:22px;color:#d8d2e6;display:block;margin-top:4px}} .z span{{font-size:22px;font-weight:bold}}
.z img{{position:absolute;bottom:6px;image-rendering:pixelated;height:118px}} .g{{position:absolute;transform:translate(-50%,-50%);background:#0b0910;border:2px solid #8d86a0;border-radius:8px;padding:5px 10px;font-size:21px;white-space:nowrap;text-align:center}}
.k{{position:absolute;left:40px;top:1512px;font-size:22px;white-space:nowrap}} .k u{{text-decoration:none;display:inline-block;width:20px;height:20px;border-radius:4px;margin:0 8px -2px 0}} .k em{{font-style:normal;margin-right:34px}}</style>
<h1>Neon Roots: how the zones connect</h1>'''+s
ONLY={'Home Block':'Pressed steel','Old Docks':'Ship brass','The Alleys':'Live wire','Night Market':'Neon gas','Tower Core':'Core alloy','Shrine Gardens':'Shrine jade'}
D={0:'No fighting',1:'Easiest',2:'Harder',3:'Hard',4:'Hardest'}
for n,(x,y,w,hh,col,t,line,im) in Z.items():
    h+=f'<div class=z style="left:{x}px;top:{y}px;width:{w}px;height:{hh}px;border-color:{col}"><b>{n}</b><i>{line}</i><span style="color:{col}">{D[t]}</span>'
    if n in ONLY: h+=f'<div style="position:absolute;left:20px;bottom:16px;font-size:21px;width:140px;line-height:1.25"><span style="color:#b9b1cc;font-weight:normal;font-size:19px">Only here:</span><br>{ONLY[n].replace(" ","<br>")}</div>'
    if n=='Uptown': h+=f'<img src="{courier}" style="right:24px;height:150px">'
    for i,p in enumerate(im): h+=f'<img src="{pic(p)}" style="right:{10+i*122}px">'
    h+='</div>'
for a,b,n,p,q in G: h+=f'<div class=g style="left:{(p[0]+q[0])/2}px;top:{(p[1]+q[1])/2}px">{n.replace(" ","<br>") if p[1]==q[1] else n}</div>'
h+=f'<div class=k><em><u style="background:{SAFE}"></u>Safe</em><em><u style="background:{MID}"></u>Die: drop what you carry</em><em><u style="background:{FULL}"></u>Die: drop everything, asks first</em></div>'
open('map.html','w').write('<!doctype html><meta charset=utf8>'+h)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':W,'height':H}); g.goto('file:///home/claude/zones/map.html'); g.screenshot(path='zone_map.png'); b.close()
