from cutsheets import *
from PIL import ImageDraw
import sys
R=load('raw/in_15.png',96); print([len(r) for r in R])
Z=4
def grid(rows,out,x0=22,x1=80,y0=12,y1=72):
    w,h=x1-x0,y1-y0; o=Image.new('RGB',(8*w*Z,len(rows)*h*Z),(80,80,92));q=ImageDraw.Draw(o)
    for r,row in enumerate(rows):
        for i,f in enumerate(row):
            c=f.crop((x0,y0,x1,y1)).resize((w*Z,h*Z),0); X,Y=i*w*Z,r*h*Z; o.paste(c,(X,Y),c)
            for k in range(x0-x0%10+10,x1,10): q.line((X+(k-x0)*Z,Y,X+(k-x0)*Z,Y+5),fill='white'); q.text((X+(k-x0)*Z+1,Y),str(k),fill='white')
            for k in range(y0-y0%10+10,y1,10): q.line((X,Y+(k-y0)*Z,X+5,Y+(k-y0)*Z),fill='yellow'); q.text((X+1,Y+(k-y0)*Z),str(k),fill='yellow')
    o.save(out)
if __name__=='__main__': grid(R[:4],'v1.png'); grid(R[4:],'v2.png')
