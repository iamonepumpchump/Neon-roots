from PIL import Image
import glob,base64,io,json
def load(tag):
    im=Image.open(glob.glob('/tmp/claude-tool-results/*/*blob-'+tag+'*')[0]).convert('RGBA')
    im=im.crop((0,18,im.width,im.height)); bg=im.getpixel((2,2))
    im.putdata([(0,0,0,0) if c==bg else c for c in im.getdata()]); return im
def pack(im,s):
    blank=[]
    for y in range(0,im.height,s):
        for x in range(0,im.width,s):
            bb=im.crop((x,y,x+s,y+s)).getbbox(); blank.append(round((s-bb[3])/s,3))
    b=io.BytesIO(); im.save(b,'PNG',optimize=True)
    return {'s':s,'cols':im.width//s,'blank':blank,'src':'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()}
hero=Image.open('courier.png').convert('RGBA')
art={'hero':pack(hero,96),'mobs':pack(load('1798263363594'),96),'keep':pack(load('1798263365217'),96),'items':pack(load('1798263369640'),64)}
open('hd_art.js','w').write('/* pixel art made with PixelLab, packed by art.py */\nconst ART='+json.dumps(art)+';\n')
print({k:len(v['src']) for k,v in art.items()})
