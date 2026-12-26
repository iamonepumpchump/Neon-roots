from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for name,w,h in(('l',844,390),('p',390,844)):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=3); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:400]))
        g.goto('file:///home/claude/neon-roots/base.html')
        try: g.wait_for_function('window.ready',timeout=20000)
        except Exception: print(er); raise
        g.wait_for_timeout(500); I=lambda s:g.evaluate('s=>inBase(s)',s); shot=lambda n:g.screenshot(path=f'n{name}{n}.jpg',type='jpeg')
        scr=lambda i,j,f=0:I(f"(()=>{{const d=devicePixelRatio,x=X(U0+{i}*S,V0+{j}*S)-cam[0],y=Y(U0+{i}*S,V0+{j}*S)-{f}*LV-cam[1];return[x*K/d,y*K/d]}})()")
        tap=lambda i,j,f=0:(g.mouse.click(*scr(i,j,f)),g.wait_for_timeout(60)); tool=lambda t:g.evaluate("t=>document.querySelector(`#tools [data-t=${t}]`).click()",t)
        def aim(i,j): I(f"camU=U0+{i}*S;camV=V0+{j}*S;glide=null"); g.wait_for_timeout(60)
        def press(b='bPlace'): x=g.locator('#'+b).bounding_box(); g.mouse.move(x['x']+x['width']/2,x['y']+x['height']/2); g.mouse.down(); g.wait_for_timeout(50)
        def put(i,j,b='bPlace'): aim(i,j); press(b); g.mouse.up(); g.wait_for_timeout(50)
        def row(a,z,b='bPlace'):
            aim(*a); press(b)
            for n in range(1,4): aim(a[0]+(z[0]-a[0])*n/3,a[1]+(z[1]-a[1])*n/3)
            g.mouse.up(); g.wait_for_timeout(50)
        turn=lambda:g.click('#bTurn'); hint=lambda:g.inner_text('#hint')
        if name=='l':
            tool('wall'); put(2.5,2); print('wall before core',I('Object.keys(B.e[0]).length'),hint()); tool('core'); put(3.5,3.5); print('core',I('B.core'))
            tool('wall'); row((1.5,1),(6.5,1)); row((6.5,6.1),(1.5,5.9)); turn(); row((1,1.5),(1,5.5)); row((6,1.5),(6,5.5)); print('walls',I('Object.keys(B.e[0]).length'),'of 22')
            g.click('#bUndo'); print('undo takes the whole row',I('Object.keys(B.e[0]).length')); row((6,1.5),(6,5.5)); turn()
            # slide by hand: the aim moves the same way as the finger, nothing is placed; a tap moves the aim there
            n0=I('Object.keys(B.e[0]).length'); aim(4,4); g.mouse.move(420,180); g.mouse.down(); g.mouse.move(450,200,steps=4); g.mouse.move(476,180,steps=4); g.mouse.up(); g.wait_for_timeout(80); print('slid',I('[((camU-U0)/S).toFixed(1),((camV-V0)/S).toFixed(1)].join()'),'placed',I('Object.keys(B.e[0]).length')-n0)
            x,y=scr(2,5); g.mouse.click(x,y); g.wait_for_timeout(900); print('tap aims at 2,5:',I('[((camU-U0)/S).toFixed(1),((camV-V0)/S).toFixed(1)].join()'))
            # one thumb: press Place and slide without letting go
            tool('wall'); aim(2.5,4); press(); b0=g.locator('#bPlace').bounding_box(); g.mouse.move(b0['x']-40,b0['y']+20,steps=6); g.wait_for_timeout(80); g.mouse.up(); print('one-thumb row',I('Object.keys(B.e[0]).filter(k=>k.endsWith(",4")&&k[0]==="h").join(" ")')); g.click('#bUndo'); shot(0)
            tool('door'); put(3.5,6); aim(2.5,6); put(2.5,6,'bUp'); put(2.5,6,'bUp'); print('door+concrete',I('[B.e[0]["h,3,6"].d,B.e[0]["h,2,6"].t]'),hint()); row((1.5,1),(6.5,1),'bUp'); print('row upgraded',I('[1,2,3,4,5].map(i=>B.e[0][`h,${i},1`].t).join()')); put(4.5,1,'bRem'); print('removed',I('!B.e[0]["h,4,1"]')); g.click('#bUndo'); print('undo remove',I('!!B.e[0]["h,4,1"]'))
            tool('stairs'); put(5.5,4.5); print('stairs',I('[JSON.stringify(B.t[0]["5,4"]),JSON.stringify(B.t[1])]')); tool('floor'); row((2.5,2.5),(5.5,2.5)); row((2.5,3.5),(4.5,3.5)); print('upstairs tiles',I('Object.keys(B.t[1]).length'))
            tool('wall'); row((2.5,2),(4.5,2)); aim(3.5,3); g.wait_for_timeout(300); shot(1); tool('turret'); put(3.5,3.5); print('up walls, turret',I('[Object.keys(B.e[1]).length,JSON.stringify(B.t[1]["3,3"])]')); put(3.5,3.5,'bRem'); print('removed turret, floor stays',I('JSON.stringify(B.t[1]["3,3"])'))
            g.reload(); g.wait_for_function('window.ready'); g.wait_for_timeout(400); print('saved',I('[B.core,Object.keys(B.e[0]).length,Object.keys(B.t[1]).length]')); print("your game save untouched",g.evaluate("localStorage.getItem('nrlook1')"))
        g.click('#sample'); g.wait_for_timeout(500); shot(2); g.click('#lvl'); g.wait_for_timeout(700); shot(3); g.click('#lvl')
        # walk: door opens, up the stairs and back
        g.click('#modes [data-m=walk]'); g.wait_for_timeout(200); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(60)
        I("window.walkTo=(u,v,n=400)=>{for(let q=0;q<n;q++){const[a,b]=hu(),x=X(u,v)-hero.x,y=Y(u,v)-hero.y;if(Math.hypot(u-a,v-b)<4)return 1;const m=Math.hypot(x,y);st={id:9,dx:x/m,dy:y/m};tickBase(.02,q*20);}st=null;return 0}")
        P=lambda i,j:f"U0+{i}*S,V0+{j}*S"
        r=[I(f"walkTo({P(5.5,8.7)})"),I(f"walkTo({P(5.5,7)})"),I(f"[hu().map(x=>x|0),fl].join()")]; print('in by the door',r)
        r=[I(f"walkTo({P(6.5,6.6)})"),I(f"walkTo({P(6.5,5)})"),I("heroZ|0")]; I("st=null;hero.st=0;draw(1)"); g.wait_for_timeout(100); shot(4)
        r+=[I(f"walkTo({P(6.5,3.4)})"),I("[fl,heroZ|0].join()"),I(f"walkTo({P(3.5,1.5)})")]; I("st=null;for(let i=0;i<40;i++)tickBase(.02,1);draw(1)"); shot(5); r+=[I(f"walkTo({P(3.5,5.5)},200)"),I("fl")]; print('up the stairs, across, not off the edge',r)
        print('back down',[I(f"walkTo({P(6.5,3.4)})"),I(f"walkTo({P(6.5,6.7)})"),I("[fl,heroZ|0].join()"),I("window.w0=walkTo("+P(6.5,9.5)+",200)"),'(wall holds)'])
        # raid: wrong tool, right tool, timer, EMP, upstairs hidden
        I("setMode('raid');window.at=(u,v)=>{hero.x=X(u,v);hero.y=Y(u,v);st=null;hero.st=0};window.sit=n=>{for(let i=0;i<n;i++)tickBase(.02,i)}"); I(f"at({P(5.5,8.7)})"); print('door shut to raiders',I(f"walkTo({P(5.5,7)},150)"))
        I("sel='ladder';hud()"); I(f"at({P(2.5,10)});plant()"); print('ladder too far',I('!!lad'))
        for nm,(a1,b1),n in(('side over a wall',(8.6,1.5),10),('inside edge, no wall',(5.5,4.6),0),('yard edge',(3.5,4.6),12)):
            I("fl=0;lad=null;climb=null;heroZ=0;P.hp=255;P.sh=0"); I(f"at({P(a1,b1)});plant();sit(140);draw(1)")
            if n: shot(n)
            r=I("[lad&&lad.t.toFixed(1),lad&&lad.wall].join()"); I("sit(140)"); r+=' ready '+str(I("[canClimb(),AB[3].n].join()")); I("P.hp=255;plant();sit(55);draw(1)")
            if n: shot(n+1)
            I("sit(90)"); r+=' top '+str(I("[fl,heroZ|0,upTile(...tileAt(...hu()))].join()")); I("P.hp=255;hud();plant();sit(150)"); print(nm,r,'down',I("[fl,heroZ|0,!!lad].join()"),'hp',I('P.hp|0'))
        I(f"fl=0;lad=null;at({P(8.6,1.5)});plant();sit(50);at({P(11,1.5)});sit(3)"); print('walk away cancels',I('!lad')); I("P.hp=255;lad=null;hud();emp=0;seenUp=0")
        I(f"at({P(1.5,8.5)});sel='pipe';hud();fire(3,0,-1,1);sit(160)"); print('pipe on sheet',I("[!!B.e[0]['h,1,8'],raidT].join()"))
        I(f"at({P(1.5,8.5)});P.hp=255;sel='breach';hud();fire(3,0,-1,1);sit(60);draw(1)"); shot(6); I(f"at({P(1.5,11)});sit(95);draw(1)"); shot(7); print('breach on sheet',I("[!!B.e[0]['h,1,8'],raidT|0,P.hp|0].join()"))
        I("setMode('build')"); print('build blocked, still in',I('mode')); I("sel='emp';hud();plant();sit(10);draw(1)"); shot(8); print('emp',I("[emp|0,seenUp|0].join()")); print('walk in the hole',I(f"[walkTo({P(1.5,8.6)}),walkTo({P(1.5,7.3)})].join()"))
        I(f"at({P(3.5,5)});sel='breach';hud();plant();sit(160);at({P(3.5,3.4)});for(let q=0;q<2;q++){{plant();sit(155)}}"); print('core',I("[B.coreHp,mode].join()"))
        I(f"at({P(1.5,1.9)});sit(120)"); print('looted',I("[B.t[0]['0,1'].done,B.t[0]['1,1'].done].join()"))
        print('turret fire after emp',I("(()=>{emp=0;seenUp=0;P.sh=0;const h=P.hp;for(let i=0;i<120;i++)tickBase(.02,i);return[h,P.hp|0,seenUp>0].join()})()")); I("draw(1)"); shot(9)
        I("P.hp=1;wound(50)"); print('down',I("[P.hp,hu().map(x=>x|0)].join()")); I("raidT=.01;tickBase(.02,1)"); print('after',I('mode'),'ms',I("(()=>{setMode('raid');const a=performance.now();for(let i=0;i<60;i++){tickBase(.016,i);draw(i)}g.getImageData(0,0,1,1);return(performance.now()-a)/60})()"),'rebuild ms',I("(()=>{const a=performance.now();for(let i=0;i<10;i++)rebuild();return(performance.now()-a)/10})()"))
        print(name,er); c.close()
    b.close()
from PIL import Image
o=Image.new('RGB',(1700,1970))
for i in range(10): o.paste(Image.open(f'nl{i}.jpg').resize((844,390)),((i%2)*850,(i//2)*393))
o.save('tnl.jpg')
o=Image.new('RGB',(1600,860))
for j,i in enumerate((2,3,7,9)): o.paste(Image.open(f'np{i}.jpg').resize((390,844)),(j*400,0))
o.save('tnp.jpg')
