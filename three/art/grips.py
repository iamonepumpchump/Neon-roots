# weapon pictures, and where each hand is in every picture. Makes weapons.png and grips.js
from PIL import Image,ImageDraw
import json,math,sys
from hands import skin,blobs,cell
O='/home/claude/courier/three/'; H=json.load(open('raw/heroes.json')); C=72
rgb=lambda s:tuple(int(s[i:i+2],16) for i in(1,3,5))
def inn(x,a,b): return a<=x<b
# x runs forward from the grip, y is down. Light comes from above
def cutter(x,y):
    if inn(x,-5,6) and abs(y)<2.2: return '#ffc27a' if y<-1.1 else '#5a2a14' if (x>4 or inn(x,-1,.2)) else '#c96a26' if y<1 else '#7d3a18'
    if inn(x,6,16) and -1.8<=y<1.6 and x<15+y*1.2: return '#ff00ff' if y>=.6 else '#e8edf6' if y<-.8 else '#9aa3b5' if int(x)%4 else '#6c7488'
def pipe(x,y,up=1,out=-1): # a length of old lead pipe: threaded ends, a joint, and a screwed-on elbow with its mouth open. One glowing band
    # up: which side of the tube is lit. out: which side of the elbow is lit
    def tube(t,r): return '#6a7387' if inn(t,-r*.6,-r*.05) else '#434a5b' if t<=-r*.6 else '#2f3543' if t<r*.5 else '#1c202b'
    dark='#12141d'; Y=y*up
    if inn(y,6.4,8.8) and inn(x,22.9,29.3): return '#0b090e' if y>=7.6 and inn(x,24.4,27.8) else tube((x-26.1)*-out,3.2) # the mouth
    if inn(y,1,6.4) and inn(x,23.4,28.8) and (y>=2 or x>25): return tube((x-26.1)*-out,2.7)
    if inn(x,20.4,28.8) and abs(y)<2.7 and (x-24)**2*(x>24)+(y-3)**2*(x>24)<34: return tube(Y,2.7)
    if inn(x,18,20.4) and abs(y)<3.5: return tube(Y,3.5) if x>=18.9 else '#1f2430'
    if inn(x,15.6,18) and abs(y)<1.9: return dark if int(x)%2 else tube(Y,1.9)
    if inn(x,5.6,8.6) and abs(y)<2.4: return '#ff00ff'
    if inn(x,-11,-7) and abs(y)<1.9: return dark if int(x+20)%2 else tube(Y,1.9)
    if inn(x,-7,15.6) and abs(y)<1.9: return '#1f2430' if (int(x),round(y)) in((12,0),(13,1),(3,0),(10,1),(-3,-1)) else tube(Y,1.9)
def pistol(x,y): # bolted together from scrap: fat barrel, coil on the slide, taped grip
    if inn(x,11.5,15.5) and -5<=y<-.6: return '#35190f' if x<12.4 else '#a08a78' if y<-3.8 else '#7d3f20' if y<-2 else '#4d2415'
    if inn(x,-4,11.5) and -5.2<=y<-.4:
        if inn(x,.5,10) and inn(y,-3.9,-2): return '#ff00ff' if int(x)%3 else '#b000b0'
        return '#8d94a4' if y<-4 else '#7a3d20' if inn(x,-4,-2) and y>-2.4 else '#5a6172' if y<-1.6 else '#343847'
    if inn(x+y*.28,-3.6,1.4) and -.4<=y<6.4: return '#2c1a12' if int(y)%3==1 else '#80583a' if x<-1.8 else '#4f301e'
    if inn(x,1.4,5.6) and inn(y,-.4,2.4) and not(inn(x,2,4.6) and y<1.2): return '#4b5162'
def pistol_end(x,y): # seen from the muzzle: x sideways, y down
    if inn(y,-5.4,1) and abs(x)<3.2: return '#ff00ff' if abs(x)<1.6 and inn(y,-3.8,-.8) else '#a08a78' if y<-4.2 else '#7d3f20' if y<-.6 else '#4d2415'
    if inn(y,1,6) and abs(x)<2: return '#80583a' if x<-.4 else '#4f301e'
def bow(x,y):
    c=5-(y/13)**2*9; a=abs(y)
    if a<13.6 and abs(x-c)<(1.9 if a<4 else 1.35): return '#5a3420' if a<2.6 else ('#c9d0dc' if x>c else '#8a93a6') if a>10.4 or inn(a,5,6.4) else '#c98a52' if x>c else '#8a5530'
    if abs(y)<.8 and inn(x,-3,15): return '#ff00ff' if x>11.5 else '#e6ebf4'
    if a<12.8 and abs(x-(-3.4+(0 if a>1 else 0)))<.55: return '#cfd6e4'
def rod(x,y):
    if inn(x,16,22) and abs(y)<3.3: return '#ff00ff' if int(x)%3 else '#b000b0'
    if inn(x,13.6,16) and abs(y)<2.6 : return '#a4adbe'
    if inn(x,22,25.5) and inn(abs(y),1.6,3): return '#c3cad8'
    if inn(x,-7,13.6) and abs(y)<1.9: return '#31364a' if inn(x,-6,4) and int(x+20)%3==0 else '#8e97ad' if y<-.7 else '#59617a'
def hook(x,y):
    if inn(x,-5,4) and abs(y)<2.1: return '#b9814e' if y<-.7 else '#6b4128'
    if inn(x,4,14): 
        k=int((x-4)/2.5)
        return ('#ff00ff' if k==1 else '#c6cddb' if k%2 else '#7f889c') if abs(y)<(1.7 if k%2 else 1) else None
    d=math.hypot(x-18,y+1.5)
    if inn(x,14,17) and abs(y)<1.2: return '#dfe5f0'
    if inn(d,2.6,5) and not(x<17.5 and y>-1.5-3 and y<-1 and x<16): return '#ffd27a' if y<-1 else '#c98a35'
W=dict(cutter=cutter,pipe=pipe,pistol=pistol,bow=bow,rod=rod,hook=hook); LEN=[1,.72,.45]
def picture(fn,ang,ls,side=0):
    if fn is pistol and ls==LEN[2]: fn,ang,ls=pistol_end,0 if abs(((ang+90)%360)-180)<100 else 0,1
    im=Image.new('RGBA',(C,C)); p=im.load(); a=math.radians(ang); c,s=math.cos(a),math.sin(a); flip=side or (-1 if c<-.01 else 1); more=()
    if fn is pipe: more=((1 if s*flip<=0 else -1) if abs(c)<.05 else (1 if c*flip>0 else -1), -1 if s>=0 else 1) # light from above
    for py in range(C):
        for px in range(C):
            dx,dy=px-C/2+.01,py-C/2+.01; x=(dx*c+dy*s)/ls; y=(-dx*s+dy*c)*flip
            k=fn(x,y,*more)
            if k: p[px,py]=(*rgb(k),255)
    q=im.copy().load()
    for y in range(1,C-1):
        for x in range(1,C-1):
            if not q[x,y][3] and any(q[x+i,y+j][3] for i,j in((1,0),(-1,0),(0,1),(0,-1))): p[x,y]=(11,9,14,255)
    return im
def sheet():
    for n,fn in W.items():
        sides=(1,-1) if n=='pipe' else (0,); s=Image.new('RGBA',(16*C,9*C*len(sides))) # the pipe's elbow points the way he swings
        for k,side in enumerate(sides):
            for l in range(3):
                for a in range(48): s.paste(picture(fn,a*7.5,LEN[l],side),((a%16)*C,(k*9+l*3+a//16)*C))
        s.save(O+f'w_{n}.png',optimize=True)
P=lambda t:[[(int(q.strip('b').split(',')[0]),int(q.strip('b').split(',')[1]),0 if 'b' in q else 1) for q in r.split()] for r in t.strip().split('|')]
POS={'man':dict(
 slash=P("36,30 37,20 37,19 39,41 55,64 55,64 42,61 36,59|34,39 32,29 33,22 64,52 67,61 67,61 47,62 42,59|45,42 39,31 39,27 79,50 b69,57 b69,57 53,62 51,60|b51,33 47,31 48,28 71,43 b62,52 b62,52 59,60 59,61|59,33 58,28 58,26 b59,38 b56,50 b56,50 59,59 59,59"),
 pistol=P("38,52 39,46 40,41 40,46 38,54 36,59|64,48 68,42 65,38 68,43 53,54 42,59|64,45 69,39 65,36 69,39 64,51 51,60|66,41 68,35 65,33 67,36 67,48 59,61|b56,40 b56,31 b55,29 b56,31 b57,42 59,59"),
 bow=P("56,50 56,46 55,45 56,45 56,45 57,51 58,55 60,59|65,45 68,41 68,42 68,42 68,42 67,48 64,51 58,58|64,42 69,35 69,36 69,36 69,36 67,42 63,46 b54,59|b58,42 59,31 59,30 58,31 58,31 57,38 63,56 b41,60|b41,42 b40,30 b40,30 b40,31 b40,31 b41,44 37,56 36,60"),
 rod=P("57,50 56,45 56,42 63,57 66,59 62,59 59,59 60,60|61,46 62,38 61,37 64,54 65,54 57,53 58,59 58,58|56,51 60,39 61,34 76,41 76,41 70,50 63,56 b54,59|60,47 61,40 62,36 72,34 72,34 70,43 66,51 b41,60|b41,46 b40,33 b40,33 28,55 28,55 33,58 37,59 36,60"),
 hook=P("34,32 33,23 34,20 39,34 53,55 50,59 44,58 36,59|31,38 28,29 28,25 63,41 67,53 59,57 50,58 42,59|40,42 35,33 33,28 74,34 b67,50 65,53 58,57 51,60|b51,34 52,28 53,27 69,28 b60,48 b60,50 b56,58 59,61|61,37 61,32 61,29 55,22 b54,46 b54,50 58,57 59,59")),
'woman':dict(
 slash=P("39,28 40,20 41,17 48,57 59,65 59,65 38,62 37,59|36,31 33,22 35,20 68,54 70,60 69,60 43,63 41,60|b40,38 35,27 36,24 78,48 b70,57 b70,57 51,62 48,61|b50,33 46,30 48,27 72,40 b62,52 b62,52 58,62 57,59|57,32 57,26 55,24 b58,38 b56,50 b56,50 58,60 58,59"),
 pistol=P("39,51 41,47 41,42 41,45 39,52 37,59|63,48 67,43 64,38 68,43 54,54 41,60|64,44 70,40 66,37 69,42 64,53 48,61|66,42 69,34 66,33 68,35 66,47 57,59|b56,40 b56,31 b55,29 b56,31 b57,42 58,59"),
 bow=P("55,49 54,45 53,45 53,46 53,46 55,49 55,54 58,59|63,45 66,40 67,41 66,41 66,41 67,48 64,52 56,58|62,42 70,34 70,35 70,35 70,35 68,42 64,46 b53,59|b58,42 59,31 60,29 60,29 58,31 57,38 63,55 b40,58|b41,42 b40,30 b40,30 b40,31 b40,31 b41,44 38,56 37,59"),
 rod=P("57,52 56,47 52,41 56,46 65,60 61,59 58,60 58,59|59,44 60,38 60,36 66,53 65,55 58,52 56,56 56,58|55,49 59,36 59,34 76,40 76,39 71,48 63,55 b53,59|59,45 61,34 61,32 72,32 73,32 69,41 65,50 b40,58|b41,46 b40,33 b40,33 28,54 29,55 35,59 38,59 37,59"),
 hook=P("35,32 33,23 34,20 41,32 56,55 53,58 46,57 37,58|33,35 28,25 29,22 62,40 68,52 61,57 53,57 41,60|39,38 32,32 32,28 72,32 b68,50 b65,55 57,58 48,61|b51,35 53,29 56,28 68,27 b60,48 b60,50 b56,58 57,59|59,37 60,31 60,28 52,23 b54,46 b54,50 58,57 58,59"))}
# which way it points, by facing S SE E NE N. (angle, length 0 long 1 shorter 2 pointing at or away from us)
IDLE=dict(cutter=[(105,1),(65,0),(45,0),(30,1),(75,1)],pipe=[(105,1),(75,0),(60,0),(45,0),(75,1)],pistol=[(90,1),(75,0),(75,0),(60,0),(90,1)],bow=[(15,2),(15,1),(15,1),(0,1),(0,2)],rod=[(75,1),(45,0),(30,0),(135,1),(105,1)],hook=[(90,0)]*5)
SW=[[(-105,0),(-90,0),(-75,0),(75,0),(30,0),(15,0)],[(-150,0),(-135,0),(-120,0),(30,0),(60,0),(75,0)],[(-165,0),(-150,0),(-135,0),(0,0),(45,0),(60,0)],[(165,0),(-165,0),(-150,0),(-30,0),(15,0),(30,0)],[(-45,0),(-60,0),(-75,0),(-75,0),(-165,1),(180,1)]]
F=[90,30,0,-30,-90]
def points(w,d):
    I=IDLE[w][d]; f=F[d]; near=2 if d in(0,4) else 0
    if w in('cutter','pipe'): return SW[d]+[I,I]
    if w=='pistol': return [(f+(0 if near else 15),near),(f,near),(f-(0 if near else 15),near),(f,near),(f+(0 if near else 30),max(near,1)),I]
    if w=='bow': return [((0,15,0,-15,0)[d],2 if near else 0)]*6+[I,I]
    if w=='rod': return [((-75,-45,-60,-60,-105)[d],1 if near else 0)]*3+[((75,30,0,-30,-120)[d],1 if near else 0)]*2+[((75,45,15,-15,-150)[d],1)]*1+[I,I]
    if w=='hook': return [((-60,-120,-135,-150,-60)[d],0)]*3+[((90,30,-15,-45,-90)[d],1)]+[((75,60,45,30,-105)[d],1)]*2+[I,I]
ANIM=dict(cutter='slash',pipe='slash',pistol='pistol',bow='bow',rod='rod',hook='hook')
LEFT=('bow','rod')
# ---- walking, running, dashing: follow the hands from picture to picture
def follow(cells,d,idle):
    """cells -> [(right),(left)] per picture"""
    out=[]; pr,pl=idle
    for f in cells:
        b=[q for q in blobs(f) if not(q[1]<47 and abs(q[0]-49)<11) and q[1]<72] if f else []
        pick=lambda c,p,m:min(((abs(q[0]-p[0])+abs(q[1]-p[1]),q[:2]) for q in c),default=(99,p))
        if d in(0,1): c=sorted(b); R=[q for q in c if q[0]<50]; L=[q for q in c if q[0]>=50]
        elif d in(3,4): R=[q for q in b if q[0]>=50]; L=[q for q in b if q[0]<50]
        else: R=b; L=[]
        k,r=pick(R,pr,0); r=r if k<26 else None
        k,l=pick(L,pl,0); l=l if k<26 else None
        if d==2: l=(102-r[0],r[1]) if r else None
        out.append((r,l)); pr=r or pr; pl=l or pl
    for s in(0,1): # fill the hidden ones from their neighbours
        k=[i for i,o in enumerate(out) if o[s]]
        for i,o in enumerate(out):
            if not o[s]:
                q=min(k,key=lambda j:min(abs(j-i),len(out)-abs(j-i))) if k else None; v=out[q][s] if q is not None else idle[s]; out[i]=(v,o[1]) if s==0 else (o[0],v)
    return out
HAND2={'man':dict(
 dash=(P("29,61 28,58 28,58 31,59|30,55 29,51 65,59 53,64|37,63 27,56 43,55 51,62|42,54 43,57 77,42 75,53|64,55 70,59 51,64 b58,60"),P("57,67 52,67 52,67 58,62|b60,58 b58,58 72,56 68,62|54,63 b60,58 73,50 58,62|b34,50 b34,50 43,45 b38,50|31,55 37,63 b40,60 29,67")),
 hurt=(P("30,56 28,54 33,58|39,56 34,52 39,59|41,51 41,51 48,59|52,49 54,51 59,59|63,51 63,48 61,56"),P("61,48 61,47 62,56|58,52 54,49 59,59|52,47 51,45 54,57|b35,52 b36,51 b36,56|30,59 28,59 33,60")),
 down=(P("40,57 37,52 34,50 38,64 37,76 40,81|42,57 43,55 45,54 38,64 42,74 41,78|51,56 50,53 45,62 47,71 49,79 50,83|64,56 57,47 50,50 52,60 55,66 b55,68|64,56 66,51 60,59 66,71 66,74 66,74"),P("63,55 61,46 57,43 52,55 56,65 b56,66|61,54 62,51 52,49 52,57 59,66 59,68|56,53 54,48 44,58 b52,66 b54,70 b54,72|b50,50 b45,50 37,58 40,69 43,76 45,83|33,57 35,52 28,59 25,70 25,74 25,74")))}
MOVE={}
def snap(f,x,y,d,wide):
    """armour: start wide of the body and come in until the point is on the glove"""
    if d in(0,4) and y>44 and wide>1.1: x=round(48+(x-48)*1.45)
    a=f.load(); on=lambda x,y:sum(1 for i in range(-2,3) for j in range(-2,3) if 0<=x+i<96 and 0<=y+j<96 and a[x+i,y+j][3])
    X,Y=x,y
    for _ in range(26):
        if on(round(X),round(Y))>=15: return round(X),round(Y)
        L=math.hypot(48-X,46-Y) or 1; X+=(48-X)/L; Y+=(46-Y)/L*.6
    return x,y
PICS={}
def seen(f,w,g):
    """how much of the weapon shows, 0 to 1"""
    x,y,a,l,fr=g; k=(w,a%360,l)
    if k not in PICS: PICS[k]=picture(W[w],a%360,LEN[l])
    p=PICS[k].load(); b=f.load(); n=m=0
    for j in range(C):
        for i in range(C):
            if p[i,j][3]:
                n+=1; X,Y=x-C//2+i,y-C//2+j
                if fr or not(0<=X<96 and 0<=Y<96 and b[X,Y][3]): m+=1
    return m/max(1,n)
def show(f,w,g):
    """an equipped weapon is always in sight: behind him it tilts until it shows, or else it comes in front"""
    if g[4] or seen(f,w,g)>=.5: return g
    out=1 if g[0]>=48 else -1; best=(0,g)
    # it may slide a little in the hidden hand, never away from it
    for far,tilts in((4,(0,)),(4,(-15,15,-30,30,-45,45)),(7,(0,-15,15,-30,30,-45,45,-60,60,-75,75))):
        for k in range(0,far+1):
            for t in tilts:
                h=[g[0]+out*k,g[1],g[2]+t,g[3],0]; v=seen(f,w,h)
                if v>=.5: return h
                if v>best[0]: best=(v,h)
    return best[1] if best[0]>=.3 else [*g[:4],1]
def build():
    G={}
    for who,src,wide in(('man','man',1),('woman','woman',1),('tank','woman',1.16),('womantank','woman',1)):
        own=Image.open(f'raw/{who}_move.png'); of=Image.open(f'raw/{who}_fight.png'); mv=Image.open(f'raw/{src}_move.png'); ft=Image.open(f'raw/{src}_fight.png'); g={'move':[],'fight':{},'hurt':[],'dash':[],'hook':[]}
        def at(f,x,y,d): x=round(48+(x-48)*wide); return snap(f,x,y,d,wide) if who!=src else (x,y)
        def step(c,d): f=Image.new('RGBA',(96,96)); f.paste(own.crop((c*88,d*88,c*88+88,d*88+88)),(4,12)); return f
        for w in W:
            side=1 if w in LEFT else 0; M=[]; 
            for d in range(5):
                mc=[Image.new('RGBA',(96,96)) for _ in range(17)]
                for c in range(17): mc[c].paste(mv.crop((c*88,d*88,c*88+88,d*88+88)),(4,12))
                idle=(POS[src]['pistol'][d][-1][:2],POS[src]['bow'][d][-1][:2])
                key=(src,d)
                if key not in MOVE: MOVE[key]=[idle]+follow(mc[1:9],d,idle)+follow(mc[9:],d,idle)
                front=1 if side==0 else (1,0,0,0,1)[d]
                a,l=IDLE[w][d]; row=[]
                for c,h in enumerate(MOVE[key]):
                    x,y=h[side]; sway=round((x-idle[side][0])*1.1/15)*15 if d in(1,2,3) and w not in('hook','bow') else 0
                    row.append([*at(step(c,d),x,y,d),a-sway,l,front])
                M.append(row)
            g['move'].append(M)
            A=ANIM[w]; g['fight'][w]=[[[*at(cell(of,H[who][A][0]+i,d),x,y,d),a,l,fr] for i,((x,y,fr),(a,l)) in enumerate(zip(POS[src][A][d],points(w,d)))] for d in range(5)]
            # the pipe bomb throw keeps the weapon low in the other hand's side: hidden. Hurt and dash follow the hands
            for nm in('hurt','dash','hook'):
                a0,n=H[who][nm]; s0,sn=H[src][nm]; R=[]
                for d in range(5):
                    idle=(POS[src]['pistol'][d][-1][:2],POS[src]['bow'][d][-1][:2]); fl=follow([cell(ft,s0+min(i,sn-1),d) for i in range(n)],d,idle); a,l=IDLE[w][d]; fr=1 if side==0 else (1,0,0,0,1)[d]; q=side
                    if nm=='hook': q=1; fr=(1,0,0,0,1)[d] # throwing a bomb: the weapon goes to his other hand
                    R.append([[*at(cell(of,a0+i,d),*h[q],d),a,l,fr] for i,h in enumerate(fl)])
                g[nm].append(R)
        G[who]=g
    for who in('man','woman'):
        g=G[who]; ft=Image.open(f'raw/{who}_fight.png'); mv=Image.open(f'raw/{who}_move.png')
        for i,w in enumerate(W):
            for d in range(5):
                for c in range(17):
                    f=Image.new('RGBA',(96,96)); f.paste(mv.crop((c*88,d*88,c*88+88,d*88+88)),(4,12)); g['move'][i][d][c]=show(f,w,g['move'][i][d][c])
                for k,q in enumerate(g['fight'][w][d]): g['fight'][w][d][k]=show(cell(ft,H[who][ANIM[w]][0]+k,d),w,q)
                for nm in('hurt','dash','hook'):
                    for k,q in enumerate(g[nm][i][d]): g[nm][i][d][k]=show(cell(ft,H[who][nm][0]+k,d),w,q)
    return G

def side8(d): return (8-d,True) if d>4 else (d,False)
def flipg(g): return [95-g[0],g[1],180-g[2],g[3],g[4]]
FAR=(1,1,0,0,1) # is the left hand in front of him, by facing
# put away: slung over the backpack, or in the belt on his right hip. x, y, angle, length, in front
STOW=dict(pipe=[(54,51,-60,0,0),(36,60,-105,0,0),(38,60,-105,0,1),(44,60,-75,0,1),(38,62,-45,0,1)],
          pistol=[(37,54,105,1,1),(39,55,105,1,1),(49,57,90,1,1),(56,57,90,1,1),(58,57,90,1,1)])
for k in('cutter','hook'): STOW[k]=STOW['pistol']
for k in('bow','rod'): STOW[k]=STOW['pipe']
def steady(fs,w,row):
    """one slide and one tilt for the whole walk or run, so nothing twitches from step to step"""
    if row[0][4]: return row
    out=1 if sum(g[0] for g in row)/len(row)>=48 else -1; best=(-1,row)
    for far,tilts in((0,(0,)),(4,(0,)),(4,(-15,15,-30,30,-45,45)),(7,(0,-15,15,-30,30,-45,45,-60,60,-75,75))):
        for k in range(0,far+1):
            for t in tilts:
                R=[[g[0]+out*k,g[1],g[2]+t,g[3],0] for g in row]; v=[seen(f,w,g) for f,g in zip(fs,R)]; m=sum(v)/len(v)
                if m>=.5 and min(v)>=.35: return R
                if m+min(v)>best[0]: best=(m+min(v),R)
    return best[1]
def build8(G):
    """all eight facings. The weapon stays in the same hand when he turns: on the flipped side that is the other hand in the picture"""
    out={}
    for who in G:
        src=who if who in('man','woman') else 'woman'; same=who in('man','woman'); g=G[who]; o={k:{} for k in('move','fight','dash','hurt','hook','down','stow')}
        mv=Image.open(f'raw/{who}_move.png'); ft=Image.open(f'raw/{who}_fight.png')
        def step(c,d): f=Image.new('RGBA',(96,96)); f.paste(mv.crop((c*88,d*88,c*88+88,d*88+88)),(4,12)); return f
        for i,w in enumerate(W):
            left=w in LEFT; o['fight'][w]=[]; 
            for k in('move','dash','hurt','hook','down','stow'): o[k][w]=[]
            for D in range(8):
                d,fl=side8(D); hand=(1 if left else 0)^(1 if fl and same else 0); front=1 if hand==0 else FAR[d]; a,l=IDLE[w][d]; fx=flipg if fl else (lambda q:q)
                o['fight'][w].append([fx(q) for q in g['fight'][w][d]])
                def row(cells,pos,sway=False):
                    R=[]; x0=pos[0][0]; cells=list(cells)
                    for f,p in zip(cells,pos):
                        t=round((p[0]-x0)*1.1/7.5)*7.5 if sway and d in(1,2,3) and w not in('hook','bow') else 0
                        R.append([p[0],p[1],a-t,l,front])
                    if sway: R=steady(cells[:9],w,R[:9])+steady(cells[9:],w,R[9:])
                    else: R=steady(cells,w,R)
                    return [fx(q) for q in R]
                if same:
                    ms=[step(c,d) for c in range(17)]; o['move'][w].append(row(ms,[h[hand] for h in MOVE[(src,d)]],True))
                    for nm in('dash','hurt','down'):
                        a0,n=H[who][nm]; fs=[cell(ft,a0+k,d) for k in range(n)]
                        if who in HAND2: pos=HAND2[who][nm][hand][d]; R=[fx(show(f,w,[p[0],p[1],a,l,p[2]])) for f,p in zip(fs,pos)]
                        else:
                            idle=(POS[src]['pistol'][d][-1][:2],POS[src]['bow'][d][-1][:2]); R=row(fs,[h[hand] for h in follow(fs,d,idle)])
                        o[nm][w].append(R)
                    a0,n=H[who]['hook']; fs=[cell(ft,a0+k,d) for k in range(n)]; idle=(POS[src]['pistol'][d][-1][:2],POS[src]['bow'][d][-1][:2])
                    front=FAR[d]; o['hook'][w].append(row(fs,[h[1] for h in follow(fs,d,idle)]))
                else:
                    o['move'][w].append([fx(q) for q in g['move'][i][d]]); o['dash'][w].append([fx(q) for q in g['dash'][i][d]]); o['hurt'][w].append([fx(q) for q in g['hurt'][i][d]]); o['hook'][w].append([fx(q) for q in g['hook'][i][d]]); o['down'][w].append([fx(g['hurt'][i][d][0])]*H[who]['down'][1])
                # put away: rides with his shoulders
                top=[step(c,d).getbbox()[1] for c in range(17)]; hip=w in('pistol','cutter','hook'); s0=STOW[w][d]
                if hip and fl: far=[(62,57),(60,58),(44,57),(40,57),(37,57)][d]; s0=(*far,90,1,FAR[d])
                o['stow'][w].append([fx([s0[0],s0[1]+(0 if hip else top[c]-top[0]),*s0[2:]]) for c in range(17)])
        out[who]=o
    return out
if __name__=='__main__':
    if 'art' in sys.argv or 1: sheet()
    G=build8(build())
    import smash; import carry; G['man']['move']['pipe']=carry.points(); G['man']['fight']['pipe']=smash.points() # both hands on it, his own eight directions
    r=lambda q:[round(v,1) if v%1 else int(v) for v in q]
    G={w:{k:{n:[[r(q) for q in d] for d in v2] for n,v2 in v.items()} for k,v in g.items()} for w,g in G.items()}
    open(O+'grips.js','w').write('// where the weapon sits in the hand, in every picture: [x, y, angle, length (0 long 1 shorter 2 end-on), in front of him].\n// All eight facings. stow = put away on his back or hip. Made by art/grips.py\nexport const GRIPS='+json.dumps(G,separators=(',',':'))+';\n')
