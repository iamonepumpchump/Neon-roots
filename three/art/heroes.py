from cutsheets import *
O='/home/claude/courier/three/'
R={k:load(f'raw/in_{k}.png',96) for k in('13','04','05','06','07','08','09','10','11','12')}
five=lambda k,i:R[k][i*5:i*5+5]
def noflash(rows):
    for row in rows:
        for f in row:
            a=f.load()
            for y in range(96):
                for x in range(96):
                    r,g,b,al=a[x,y]
                    if al and r>200 and g>150 and b<170 and y<60 and abs(x-48)>13: a[x,y]=(0,0,0,0)
                    elif al and r>225 and g>170: a[x,y]=(198,126,109,255) if abs(x-48)<=13 else (0,0,0,0)
            clean(f,12)
    return rows
old=Image.open(O+'courier_fight.png').convert('RGBA')
def oldset(a,b): # his first poses, already in the game's own layout
    return a,b
sets={
 'woman':dict(walk=five('04',0),run=five('04',1),hurt=five('04',2),down=five('04',3),slash=five('05',0),pistol=noflash(five('05',1)),bow=five('05',2),rod=five('05',3),hook=five('06',0),dash=five('06',1)),
 'womantank':dict(walk=five('07',0),run=five('07',1),hurt=five('07',2),down=five('07',3),slash=five('08',0),pistol=five('08',1),bow=five('08',2),rod=five('08',3),hook=five('06',2),dash=five('06',3)),
 'man':dict(slash=five('13',0),pistol=five('09',0),bow=five('09',1),rod=five('09',2),hook=five('09',3)),
 'tank':dict(run=five('10',0),hurt=five('10',1),down=five('10',2),slash=five('10',3),pistol=five('11',0),bow=five('11',1),rod=five('11',2),hook=five('11',3),dash=five('12',0))}
SH={'tank':.72,'womantank':.8}
ORDER=['slash','pistol','bow','rod','hook','dash','hurt','down']; TAB={}
for who,S in sets.items():
    if 'tank' in who and 'tank' not in sys.argv: TAB[who]=json.load(open('raw/heroes.json'))[who]; continue # armour waits until all the sets are done together
    if 'hurt' in S: S['hurt']=[x[:5] for x in S['hurt']]
    idle=[[x[-1]] for x in S['rod']]
    im,t=assemble([(a,S[a]) for a in ORDER if a in S],idle,who,SH.get(who,1))
    cells=[]; tab={}
    for a in ORDER:
        tab[a]=[len(cells),0]
        if a in t:
            r0,n=t[a]
            for i in range(n): cells.append([im.crop((d*96,(r0+i)*96,d*96+96,(r0+i)*96+96)) for d in range(8)])
        else:
            c0,n={'slash':(0,5),'dash':(5,4),'hurt':(9,3),'down':(12,6)}[a]
            for i in range(n):
                row=[]
                for d in range(8):
                    g=Image.new('RGBA',(96,96)); g.paste(old.crop(((c0+i)*88,d*88,(c0+i+1)*88,d*88+88)),(4,12)); row.append(g)
                cells.append(row)
        tab[a][1]=n
    if who=='man': import smash; tab['smash']=[len(cells),8]; cells+=smash.cells(idle)
    rows=(len(cells)+1)//2; out=Image.new('RGBA',(16*96,rows*96))
    for i,row in enumerate(cells):
        for d,c in enumerate(row): out.paste(c,((d+8*(i%2))*96,(i>>1)*96))
    TAB[who]=dict(rows=rows,**tab); save(out,O+who+'_fight.png'); out.save(f'raw/{who}_fight.png')
    if 'run' in S:
        mv,mt=assemble([(a,S[a]) for a in('walk','run') if a in S],idle,who+' move',SH.get(who,1))
        base=Image.open('raw/tank_sheet_old.png').convert('RGBA') if who=='tank' else None
        sh=Image.new('RGBA',(17*88,8*88))
        for d in range(8):
            for c in range(17):
                if base and c<9: g=base.crop((c*88,d*88,c*88+88,d*88+88))
                else:
                    r=0 if c==0 else mt['walk'][0]+c-1 if c<9 else mt['run'][0]+c-9
                    g=mv.crop((d*96+4,r*96+12,d*96+92,r*96+100 if 0 else r*96+96)); h=Image.new('RGBA',(88,88)); h.paste(g,(0,0)); g=h
                sh.paste(g,(c*88,d*88))
        save(sh,O+{'woman':'female_sheet','tank':'tank_sheet','womantank':'womantank_sheet'}[who]+'.png'); sh.save(f'raw/{who}_move.png')
print(json.dumps(TAB)); json.dump(TAB,open('raw/heroes.json','w'))
