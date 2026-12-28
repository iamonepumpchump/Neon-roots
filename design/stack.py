from PIL import Image,ImageDraw,ImageFont
S=2;W,H=1200,1820
im=Image.new('RGB',(W*S,H*S),'#14121a');d=ImageDraw.Draw(im)
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n*S)
def text(x,y,t,n,c='#fff',a='mm'): d.text((x*S,y*S),t,font=F(n),fill=c,anchor=a,stroke_width=4*S,stroke_fill='#0b090e')
K=27;LU,LV=10,6
def panel(ox,oy,plan):
    O=[ox,oy]
    def P(u,v,z=0): return ((O[0]+(u-v)*K)*S,(O[1]+(u+v)*K/2-z)*S)
    def box(u0,v0,u1,v1,h,c,z=0):
        top,l,r=c
        d.polygon([P(u0,v1,z),P(u1,v1,z),P(u1,v1,z+h),P(u0,v1,z+h)],fill=l,outline='#0b090e')
        d.polygon([P(u1,v0,z),P(u1,v1,z),P(u1,v1,z+h),P(u1,v0,z+h)],fill=r,outline='#0b090e')
        d.polygon([P(u0,v0,z+h),P(u1,v0,z+h),P(u1,v1,z+h),P(u0,v1,z+h)],fill=top,outline='#0b090e')
    def floor(spec,u0,u1,z,col):
        d.polygon([P(u0,0,z),P(u1,0,z),P(u1,LV,z),P(u0,LV,z)],fill=col,outline='#0b090e')
        segs=[]
        def wall(a,b,c,e,h,cc):
            n=max(1,int(round(max(c-a,e-b))))
            for i in range(n):
                if c-a>e-b: segs.append((a+i*(c-a)/n,b,a+(i+1)*(c-a)/n,e,h,cc))
                else: segs.append((a,b+i*(e-b)/n,c,b+(i+1)*(e-b)/n,h,cc))
        OUT=('#a9b0bd','#6b7484','#4a5160');IN=('#c9a27a','#a0603c','#72412a')
        doors=spec.get('doors',[])
        def edge(axis,pos,lo,hi,h,cc):
            cuts=sorted((a,a+1.5) for ax,p,a in doors if ax==axis and p==pos)
            s=lo
            for a,b in cuts+[(hi,hi)]:
                if a>s:
                    if axis=='u': wall(pos-.12,s,pos+.12,a,h,cc)
                    else: wall(s,pos-.12,a,pos+.12,h,cc)
                s=b
        edge('u',u0,0,LV,46,OUT); edge('v',0,u0,u1,46,OUT); edge('u',u1,0,LV,14,OUT); edge('v',LV,u0,u1,14,OUT)
        for ax,pos,lo,hi in spec.get('walls',[]): edge(ax,pos,lo,hi,30,IN)
        for ax,p,a in doors:
            q=[(p-.35,a),(p+.35,a),(p+.35,a+1.5),(p-.35,a+1.5)] if ax=='u' else [(a,p-.35),(a+1.5,p-.35),(a+1.5,p+.35),(a,p+.35)]
            d.polygon([P(u,v,z) for u,v in q],fill='#58d07a')
        items=[]
        for kind,u,v in spec.get('things',[]):
            items.append((u,v,u+1.1,v+1.1,kind))
        objs=[(s[0]+s[1]+s[2]+s[3],0,s) for s in segs]+[(i[0]+i[1]+i[2]+i[3],1,i) for i in items]
        for _,t,o in sorted(objs,key=lambda x:x[0]):
            if t==0: box(*o[:4],o[4],o[5],z)
            else:
                u,v,a,b,k=o
                if k=='loot': box(u,v,a,b,18,('#ffe08a','#c79a4a','#8f6c30'),z)
                elif k=='fake': box(u,v,a,b,18,('#8d8d99','#5c5c68','#44444e'),z)
                elif k=='turret':
                    box(u+.15,v+.15,a-.15,b-.15,16,('#ff7a6a','#c0392b','#8e2a20'),z); d.line([P(u+.55,v+.55,z+22),P(u+1.7,v+1.3,z+22)],fill='#ff7a6a',width=6*S)
                elif k=='ladder':
                    d.polygon([P(u,v,z+1),P(a,v,z+1),P(a,b,z+1),P(u,b,z+1)],fill='#14121a',outline='#fff')
                    for t_ in (.25,.5,.75): d.line([P(u+1.1*t_,v,z+2),P(u+1.1*t_,b,z+2)],fill='#fff',width=3*S)
    floor(plan['g'],0,LU,0,'#35313d')
    text(ox-10,oy+205,'ground floor',24,'#a9a3b8','mm')
    if 'up' in plan:
        u0=plan['span'][0];O[0]=690-(u0-LV)*K;O[1]=oy+30-u0*K/2
        floor(plan['up'],*plan['span'],0,'#453f52');text(690+(plan['span'][1]-u0+LV)*K/2,oy+205,'upstairs',24,'#a9a3b8','mm')
PLANS=[
 ('A','Long hall','One door, loot at the far end',{'g':{'doors':[('u',10,2)],'walls':[('u',3,0,3.6),('u',6.5,2.4,6)],'things':[('loot',.7,.7),('turret',4.2,.7),('ladder',8,.6)]},'span':(5,10),'up':{'things':[('ladder',8,.6),('turret',5.6,4.2)]}}),
 ('B','Two ways out','Doors at both ends, loot in the middle',{'g':{'doors':[('u',10,3),('u',0,1.5)],'walls':[('u',3.5,0,4.2),('u',6.5,1.8,6)],'things':[('loot',4.4,.8),('turret',4.4,3.8),('ladder',8,.6)]},'span':(6,10),'up':{'things':[('ladder',8,.6),('turret',7,3.6)]}}),
 ('C','Loft vault','Loot upstairs, ladder is the only way',{'g':{'doors':[('v',6,7.5)],'walls':[('u',5,0,4)],'things':[('turret',.8,.8),('ladder',1,3.8),('fake',8,.8)]},'span':(0,6),'up':{'walls':[('u',3,0,6)],'doors':[('u',3,3.8)],'things':[('ladder',1,3.8),('loot',4.2,.8),('turret',.8,.8)]}}),
 ('D','Decoy','Two vaults, one is fake',{'g':{'doors':[('v',6,4.2)],'walls':[('u',3,0,4.2),('u',7,0,4.2)],'things':[('loot',.8,.8),('fake',8.3,.8),('turret',4.4,.7),('ladder',5.2,3)]},'span':(3,7),'up':{'things':[('ladder',5.2,3),('turret',3.8,.9)]}}),
]
for n,(p,name,sub,plan) in enumerate(PLANS):
    # doors inside the room walls use the same door list
    if n==0: plan['g']['doors']+= []
    y=175+n*395
    text(40,y-60,f'{p}   {name}',40,'#ffce78','lm'); text(40,y-12,sub,28,'#e9e2d6','lm')
    panel(40+LV*K,y+50,plan)
text(600,50,'CONTAINER STACK  ·  4 floor plans',42,'#ff6a5a')
x=60
for c,t in [('#ffe08a','loot'),('#8d8d99','fake loot'),('#ff7a6a','turret'),('#58d07a','door'),('#ffffff','ladder')]:
    d.rectangle([x*S,(1765)*S,(x+26)*S,1791*S],fill=c); text(x+38,1778,t,28,'#fff','lm'); x+=220
im.resize((W,H),Image.LANCZOS).save('Container stack plans.png')
