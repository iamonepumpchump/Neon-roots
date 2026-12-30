from PIL import Image,ImageDraw
import json,sys
H=json.load(open('raw/heroes.json'))
def cell(im,i,d): c=d+8*(i%2);r=i>>1; return im.crop((c*96,r*96,c*96+96,r*96+96))
def skin(p): r,g,b,a=p; return a and r>140 and r-b>35 and r-g>22 and g>80
def blobs(f):
    a=f.load(); seen=set(); out=[]
    for y in range(96):
        for x in range(96):
            if (x,y) in seen or not skin(a[x,y]): continue
            g=[(x,y)]; seen.add((x,y)); k=0
            while k<len(g):
                cx,cy=g[k]; k+=1
                for dx in(-1,0,1):
                    for dy in(-1,0,1):
                        q=(cx+dx,cy+dy)
                        if 0<=q[0]<96 and 0<=q[1]<96 and q not in seen and skin(a[q]): seen.add(q); g.append(q)
            if len(g)>=4: out.append((round(sum(p[0] for p in g)/len(g)),round(sum(p[1] for p in g)/len(g)),len(g)))
    return out
if __name__=='__main__':
    for who in('man','woman'):
        im=Image.open(f'raw/{who}_fight.png')
        for a in('slash','pistol','bow','rod','hook'):
            for d in range(5):
                print(who,a,'S SE E NE N'.split()[d],' | '.join(' '.join(f'{x},{y}:{n}' for x,y,n in blobs(cell(im,H[who][a][0]+i,d))) for i in range(H[who][a][1])))
