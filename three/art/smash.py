# the man's two-handed pipe swing: 8 real directions, 8 pictures each, and where the pipe sits. Raw 96px frames in raw/in_15.png
from cutsheets import *
K=(0,1,4,255); SK=(239,178,138,255); SD=(179,116,91,255)
def frames():
    R=load('raw/in_15.png',96); import ex2h
    R[2][1],R[2][2]=ex2h.R[1],ex2h.R[2] # facing right: wind-up fixed by hand
    return R
# x, y between his fists, angle, length, in front. S SE E NE N NW W SW
RAW=[
 [(40,39,-112,0,1),(41,26,-125,0,1),(40,22,-138,0,1),(46,41,112,1,1),(43,56,75,1,1),(51,57,35,0,1),(46,53,60,1,1),(42,42,-108,0,1)],
 [(43,40,-115,0,1),(44,30,-130,0,1),(41,26,-145,0,1),(61,42,5,0,1),(65,53,45,0,1),(65,53,75,0,1),(58,49,55,0,1),(46,43,-120,0,1)],
 [(56,38,-70,0,1),(43,30,-125,0,1),(39,29,-150,0,1),(72,37,-30,0,1),(74,47,20,0,1),(66,49,75,0,0),(66,47,30,0,1),(60,41,-80,0,1)],
 [(59,32,-75,0,0),(57,27,-105,0,1),(55,25,-118,0,1),(66,31,-45,0,1),(64,42,-10,0,0),(60,46,20,0,0),(62,42,0,0,0),(62,34,-100,0,0)],
 [(52,33,-75,0,0),(58,25,-100,0,1),(57,21,-115,0,1),(55,27,-80,1,0),(40,38,-150,0,0),(36,48,150,0,1),(38,42,180,0,0),(60,40,-80,0,0)],
 [(42,34,-100,0,0),(56,23,-60,0,1),(58,19,-40,0,1),(35,30,-150,0,1),(26,45,180,0,1),(28,52,120,0,1),(31,42,170,0,0),(42,36,-60,0,0)],
 [(38,33,-110,0,1),(44,26,-45,0,0),(57,20,-25,0,1),(25,36,-150,0,1),(26,50,160,0,1),(31,57,110,0,1),(30,51,150,0,1),(39,37,-70,0,1)],
 [(33,36,-105,0,1),(39,21,-75,0,1),(41,15,-60,0,1),(28,42,170,0,1),(32,57,125,0,1),(43,58,60,1,1),(36,53,110,0,1),(33,42,-78,0,1)]]
def offsets(idle,R):
    """same place on the street as his other pictures"""
    out=[]
    mid=lambda f:(lambda a,b:sum(x for y in range(b[1],b[3]) for x in range(b[0],b[2]) if a[x,y][3])/max(1,sum(1 for y in range(b[1],b[3]) for x in range(b[0],b[2]) if a[x,y][3])))(f.load(),f.getbbox())
    legs=lambda f:mid(f.crop((0,f.getbbox()[3]-24,N,f.getbbox()[3])))
    for d in range(8):
        s=8-d if d>4 else d; b=idle[s][0].getbbox(); a=48-round(mid(idle[s][0]))
        if d<5: out.append((a,FOOT-b[3]))
        else: out.append((round(95-(legs(idle[s][0])+a)-legs(R[d][7])),FOOT-R[d][7].getbbox()[3]))
    return out
STEP={2:[-3,-3,-2,0,0,0,-1,-3],6:[2,1,0,0,0,0,0,3]} # his feet start and end where he stands
def cells(idle):
    R=frames(); off=offsets(idle,R); C=[]
    for i in range(8):
        row=[]
        for d in range(8):
            g=Image.new('RGBA',(N,N)); g.paste(R[d][i],(off[d][0]+STEP.get(d,[0]*8)[i],off[d][1]),R[d][i]); row.append(g)
        C.append(row)
    print('two-handed swing offsets',off); json.dump(off,open('raw/smash_off.json','w')); return C
def points():
    off=json.load(open('raw/smash_off.json')); return [[[x+off[d][0]+STEP.get(d,[0]*8)[i],y+off[d][1],a,l,f,1] for i,(x,y,a,l,f) in enumerate(RAW[d])] for d in range(8)]
