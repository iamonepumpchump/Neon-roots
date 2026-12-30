from cutsheets import *
O='/home/claude/courier/three/'; T={}
def five(rows,k): return rows[k*5:k*5+5]
def put(name,sets,idle,shade=1):
    im,t=assemble(sets,idle,name,shade); im.save(f'raw/{name}.png'); save(im,O+name+'_anim.png' if name in('stray','brute','junkking') else O+name+'_move.png'); T[name]=t
front=load('raw/in_01.png',112) if 0 else None
def load112(path):
    im=Image.open(path).convert('RGBA'); o=[]
    base=Image.new('RGBA',(8*96,18+10*96),BG+(255,))
    for r in range(10):
        for c in range(8):
            base.paste(im.crop((c*112+8,18+r*112+16,c*112+104,18+r*112+112)),(c*96,18+r*96))
    base.save('raw/front96.png'); return load('raw/front96.png',96)
F=load112('raw/in_01.png')
st=load('raw/in_00.png',96); br=load('raw/in_02.png',96); jk=load('raw/in_03.png',96)
def foe(name,s,front=None,hit=5):
    w,a,h,d=(five(s,k) for k in range(4)); sets=[('walk',w),('atk',a),('hit',[x[:hit] for x in h]),('die',d)]
    if front: sets.append(('front',front))
    put(name,sets,[[x[-1]] for x in a])
foe('stray',st,F[:5]); foe('brute',br,F[5:]); foe('junkking',jk)
json.dump(T,open('raw/core.json','w'))
