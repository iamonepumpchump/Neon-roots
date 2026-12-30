from cutsheets import *
import sys
PALE=dict(fox=.62,shogun=.72,captain=.8,maiden=.78,footman=.78,sentinel=.78,guard_s=.85,lord=.82,lantern=.8,vendor=.85,priest=.88,monk=.88,knight=.85) # white art glares under the street lamps
O='/home/claude/courier/three/'; T={}
def stride(im,t):
    a0,n=t['walk']; w=[]
    for i in range(n):
        c=im.crop((2*96,(a0+i)*96,3*96,(a0+i+1)*96)).load(); p=[x for y in range(FOOT-9,FOOT+1) for x in range(96) if c[x,y][3]]; w.append(max(p)-min(p)+1)
    return max(20,min(56,2*(max(w)-min(w))))
def level(idle,rows,dirs):
    for d in range(dirs):
        dy=idle[d][0].getbbox()[3]-rows[d][0].getbbox()[3]
        if abs(dy)>4:
            for i,f in enumerate(rows[d]):
                g=Image.new('RGBA',(N,N)); g.paste(f,(0,dy),f); rows[d][i]=g
def body(f): b=f.getbbox(); return b[3]-b[1]
def make(n,w,a,h,d,dirs=5,front=None):
    idle=[[x[-1]] for x in a]
    for s in(w,a,h,d): level(idle,s,dirs)
    if n in('captain','oni'): # a fall must not end standing up again
        for r in d:
            if body(r[-1])>body(r[-2])*1.5: r[-1]=r[-2]
    k=min(len(x) for x in d); 
    im,t=assemble([('walk',w),('atk',a),('hit',[x[:5] for x in h]),('die',d)],idle,n,PALE.get(n,1),dirs)
    b=im.crop((0,0,96,96)).getbbox(); save(im,O+'m_'+n+'.png'); im.save(f'raw/s_{n}.png')
    T[n]=dict(rows=im.height//96,foot=86,tall=86-b[1],walk=t['walk'],atk=t['atk'],hit=t['hit'],die=t['die'],stride=stride(im,t),up=4 if t['atk'][1]>8 else 3)
for n in'scavenger riot diver cultist stalker bearer seller maiden monk footman guard_s rifle twin lord captain sniper handler van giant priest oni shogun vendor warden knight mech'.split():
    r=load(f'raw/m_{n}.png',80 if n=='knight' else 96); make(n,*[r[i*5:i*5+5] for i in range(4)])
r,q=load('raw/m_sawchief.png',96),load('raw/m_sawchief2.png',96); make('sawchief',*[r[i*5:i*5+5]+q[i*3:i*3+3] for i in range(4)],8)
a,b=load('raw/m_titan1.png',96),load('raw/m_titan2.png',128); make('titan',a[:5],a[5:],b[:5],b[5:])
a,b=load('raw/m_liquidator1.png',112),load('raw/m_liquidator2.png',96); make('liquidator',a[:5],a[5:],b[:5],b[5:])
a,b=load('raw/m_kogane1.png',96),load('raw/m_kogane2.png',96); make('kogane',a[:8],a[8:],b[:8],b[8:],8)
# the ones without two legs: drawn from one side only, turned round by mirroring
im=Image.open('raw/m_beasts.png').convert('RGBA'); rows=[]
for r in range(11):
    row=[]
    for c in range(9):
        f=im.crop((c*60,18+r*61,c*60+60,18+r*61+61)); p=f.load()
        for y in range(61):
            for x in range(60):
                if p[x,y][:3]==BG: p[x,y]=(0,0,0,0)
        g=Image.new('RGBA',(N,N)); g.paste(f,(18,FOOT-61),f); row.append(clean(g,3))
    rows.append(row)
for n,w,a in(('komainu',0,1),('widow',2,3),('leviathan',4,5),('lantern',6,6),('fox',7,7),('sentinel',8,8),('crawler',9,10)):
    W=rows[w] if w!=a else [rows[a][0]]; A=rows[a]; H=[A[0],A[1],A[2],A[1],A[0]]
    im,t=assemble([('walk',[W]*5),('atk',[A]*5),('hit',[H]*5)],[[A[0]]]*5,n,PALE.get(n,1))
    b=im.crop((0,0,96,96)).getbbox(); save(im,O+'m_'+n+'.png'); T[n]=dict(rows=im.height//96,foot=86,tall=86-b[1],walk=t['walk'],atk=t['atk'],hit=t['hit'],stride=30,up=4,one=1)
json.dump(T,open('raw/mobs.json','w')); print({k:v['stride'] for k,v in T.items()})
