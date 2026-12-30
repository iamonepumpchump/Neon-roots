from PIL import Image,ImageDraw
import sys
def headbox(f):
    a=f.getchannel('A').load();pts=[(x,y) for y in range(88) for x in range(88) if a[x,y]>100]
    t=min(y for x,y in pts);xs=sorted(x for x,y in pts if t+3<=y<t+10);m=(xs[0]+xs[-1])//2
    return m-9,t-1
def sheet(src,rows,cols,out,z=12):
    im=Image.open(src).convert('RGBA');o=Image.new('RGB',(len(cols)*19*z,len(rows)*19*z),(30,34,46))
    for i,r in enumerate(rows):
        for j,c in enumerate(cols):
            f=im.crop((c*88,r*88,c*88+88,r*88+88))
            if not f.getbbox():continue
            x,y=headbox(f);q=f.crop((x,y,x+18,y+18)).resize((18*z,18*z),0);o.paste(q,(j*19*z,i*19*z),q)
    o.save(out)
if __name__=='__main__':
    sheet('hero.png',[0,1,2,6,7],range(9),'w.png',10);sheet('hero.png',[0,1,2,6,7],range(9,17),'r.png',10)
