# the roof: build it, ladder up to it, jump up and down, blow through it
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
    I=lambda s:g.evaluate('s=>inBase(s)',s)
    g.click('#sample'); g.wait_for_timeout(200)
    # build by hand: cycle to Roof, place with the button
    g.click('#lvl'); g.click('#lvl'); print('level',g.inner_text('#lvl'),I('tool'))
    I("camU=U0+5.5*S;camV=V0+1.5*S;glide=null"); g.wait_for_timeout(200); n=I("Object.keys(B.t[2]).length"); g.click('#bPlace'); g.wait_for_timeout(150); print('placed roof',I("Object.keys(B.t[2]).length")-n)
    I("camU=U0+2.5*S;camV=V0+6.5*S;glide=null"); g.wait_for_timeout(200); n=I("Object.keys(B.t[2]).length"); g.click('#bPlace'); g.wait_for_timeout(150); print('no roof over thin air',I("Object.keys(B.t[2]).length")==n)
    g.screenshot(path='r1.jpg',type='jpeg')
    g.click('#modes [data-m=raid]'); g.wait_for_timeout(200); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(80)
    I("window.sit=n=>{for(let i=0;i<n;i++)tickBase(.02,i*20)};window.put=(f,i,j)=>{fl=f;heroZ=f*LV;hs=null;drop=null;climb=null;st=null;hero.st=0;hero.x=X(U0+i*S,V0+j*S);hero.y=Y(U0+i*S,V0+j*S);P.hp=maxHp()};window.push=(x,y,n=70)=>{const sx=x-y,sy=(x+y)/2/.62,m=Math.hypot(sx,sy),f0=fl;for(let q=0;q<n;q++){st={id:9,dx:sx/m*.9,dy:sy/m*.9};tickBase(.02,q*20);if(!drop&&fl!==f0)break}st=null;hero.st=0;sit(2);return fl}")
    I("emp=999")
    # ladder to the roof
    I("put(0,1.5,-.45);sel='ladder';hud();plant()"); print('ladder to',I("lad&&[lad.tz,lad.top].join()")); I("sit(300);plant();sit(200)"); print('climbed to level',I('fl'),'height',I('heroZ'))
    I("put(2,1.5,1.5);sit(30);draw(1)"); g.screenshot(path='r2.jpg',type='jpeg')
    print('jump off the roof to the terrace',I("put(2,1.5,2.8);push(0,1)"))
    print('jump from terrace up into the roof wall',I("put(1,4.5,1.5);push(-1,0)"))
    print('no jump through ceiling from indoors',I("put(1,2.5,1.2);push(-1,0)"),I("put(0,2.5,1.5);push(0,-1)"))
    print('jump off roof edge lands',I("put(2,.35,1.5);push(-1,0)"),'blocked',I("blocked(hero.x,hero.y)"))
    # blow through the roof
    I("put(2,2.5,1.5);sel='breach';sit(2)"); print('button',I('AB[3].n')); I("plant();sit(200)"); print('roof tile gone',I("!B.t[2]['2,1']"),'now on level',I('fl'))
    I("put(1,2.5,1.5);sit(30);draw(1)"); g.screenshot(path='r3.jpg',type='jpeg')
    print('turret through roof blocked',I("seg([U0+42,V0+98,110],[U0+42,V0+42,146])"),'upstairs open air clear',I("seg([U0+42,V0+98,110],[U0+42,V0+112,86])")==False)
    print(er); b.close()
