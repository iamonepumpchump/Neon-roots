from PIL import Image
import json,io,base64,statistics
from clean import key,clean
T='/tmp/claude-tool-results/f4fb643d-b21c-597d-a94d-1e360075d733/mcp-PixelLab_MCP_Server-blob-'
def uri(im):
    o=io.BytesIO(); im.save(o,'PNG',optimize=False); return 'data:image/png;base64,'+base64.b64encode(o.getvalue()).decode()
A=json.load(open('assets3.json')); A.pop('shop',None); A.pop('neon',None)
FRONT={'ramen':(125,223),'bar':(125,223),'gear':(124,223),'fix':(124,223),'homes':(112,274),'office':(109,282),'flats':(111,284),'hotel':(115,340)}
def lum(c): return (c[0]*3+c[1]*6+c[2])/10
ART={}
def solid(im,lo,cols):     # repaint a striped awning in one colour, keeping its shading
    p=im.load(); n=0
    for x in range(36,128):
        top=125+(x-38)*.47
        for y in range(int(top),int(top)+21):
            r,g,b,a=p[x,y]
            if not a or lum((r,g,b))<46: continue
            if lo(r,g,b): l=min(1.15,lum((r,g,b))/190+.45); p[x,y]=tuple(min(255,int(c*l)) for c in cols)+(255,); n+=1
    return n
for n,(ax,ay) in FRONT.items():
    im=Image.open(f'art/{n}.png').convert('RGBA'); clean(im,14)
    if n=='hotel':     # the drawing stops short: grow the walls down to a proper ground line
        g=Image.new('RGBA',(224,344)); g.paste(im,(0,0)); q=g.load()
        for x in range(32,192):
            end=int(340-abs(x-115)*.5)
            for y in range(296,end+1):
                src=y
                while src>=296: src-=44
                c=q[x,src]; q[x,y]=(8,6,10,255) if y>=end-1 else (c if c[3] else q[min(max(x,36),187),src])
            for y in range(end+1,344): q[x,y]=(0,0,0,0)
        for x in list(range(0,32))+list(range(192,224)):
            for y in range(280,344): q[x,y]=(0,0,0,0)
        im=g
    if n=='gear': print('gear awning',solid(im,lambda r,g,b:(b>95 and r<235) or (g>r and g>70),(58,128,124)))
    outs=[(n,im)]
    if n=='bar':
        b2=im.copy(); print('bar awning',solid(b2,lambda r,g,b:r>105 and not(b>120 and r>150 and g<120),(140,46,52))); outs.append(('bar2',b2))
    for k,i2 in outs:
        bb=i2.getbbox(); c=i2.crop(bb); A['b_'+k]=uri(c); ART[k]=[ax-bb[0],ay-bb[1],c.width,c.height]
for name,f,c,r,z in(('cars','art/cars_sheet.png',8,4,128),('bikes','art/bikes_sheet.png',8,1,64)):   # every car and bike, from 8 sides
    im=Image.open(f).convert('RGB'); im=key(im.crop((0,im.height-r*z,c*z,im.height))); o=Image.new('RGBA',im.size); n=0
    for y in range(r):
        for x in range(c):
            q=im.crop((x*z,y*z,x*z+z,y*z+z)); n+=clean(q,9); o.paste(q,(x*z,y*z)); bb=q.getbbox(); assert bb[0]>0 and bb[1]>0 and bb[2]<z and bb[3]<z,(name,x,y,bb)
    A[name]=uri(o); print(name,'stray pixels',n)
idle=Image.open(T+'1798301570012-a28832-551b0fcb.png').convert('RGB'); idle=key(idle.crop((0,idle.height-256,512,idle.height)))
W=[('1798301558488-r5bc69-9f77f9cc.png',92),('1798301561872-6ufm9d-cd22925c.png',88),('1798301565155-jrwuo4-cea9908d.png',88),('1798301568093-2kyg4r-7491eb04.png',88)]
prev=Image.new('RGB',(9*88*2,8*88*2),(70,75,85)); 
for k,(f,s) in enumerate(W):
    im=Image.open(T+f).convert('RGB'); im=key(im.crop((0,im.height-8*s,8*s,im.height))); out=Image.new('RGBA',(88*9,704)); dropped=0
    for r in range(8):
        fr=[]
        i0=Image.new('RGBA',(88,88)); i0.paste(idle.crop((r*64,k*64,r*64+64,k*64+64)),(12,12)); clean(i0); fr.append(i0)
        for c in range(8):
            q=im.crop((c*s,r*s,c*s+s,r*s+s)); dropped+=clean(q); o=Image.new('RGBA',(88,88)); o.paste(q,((88-s)//2,88-s)); fr.append(o)
        low=max(x.getbbox()[3] for x in fr[1:])     # keep feet on the same line in every direction
        for c,x in enumerate(fr):
            y=75-(x.getbbox()[3] if c==0 else low); o=Image.new('RGBA',(88,88)); o.paste(x,(0,y)); out.paste(o,(c*88,r*88))
    A[f'p{k}']=uri(out); print('person',k,'stray pixels removed',dropped)
    v=out.crop((0,88*(k*2),792,88*(k*2)+176)).resize((1584,352),0); prev.paste(v,(0,k*352),v)
prev.save('people.png')
json.dump(A,open('assets4.json','w')); json.dump(ART,open('art.json','w')); print(ART,{k:len(v)//1024 for k,v in A.items()})
