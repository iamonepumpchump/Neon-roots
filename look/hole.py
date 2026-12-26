# blow a hole, fall through, stand under it, tap the Search spot to jump back up
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,(w,h) in enumerate(((844,390),(390,844))):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
        I=lambda s:g.evaluate('s=>inBase(s)',s)
        g.click('#sample'); g.click('#modes [data-m=raid]'); g.wait_for_timeout(200); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(80)
        I("emp=999;window.sit=n=>{for(let i=0;i<n;i++)tickBase(.02,i*20)};window.put=(f,i,j)=>{fl=f;heroZ=f*LV;hs=null;drop=null;climb=null;st=null;hero.st=0;hero.x=X(U0+i*S,V0+j*S);hero.y=Y(U0+i*S,V0+j*S);P.hp=maxHp();sit(3)}")
        shown=lambda:g.is_visible('#use')
        for name,f,i,j in(('roof',2,2.5,1.5),('ceiling',1,6.5,1.5)):
            I(f"put({f},{i},{j})"); before=shown(); I("sel='breach';hud();sit(2);plant();sit(200)"); I("sit(40)")
            a=I('fl'); vis=shown(); I("draw(1)"); g.screenshot(path=f'h{n}{name}.jpg',type='jpeg'); label=g.inner_text('#use') if vis else ''
            if vis: g.click('#use'); I("sit(80)")
            print(name,'button before',before,'| fell to',a,'| button',vis,label,'| back on',I('fl'),'| blocked',I("blocked(hero.x,hero.y)"),'| button after',shown())
        I("put(0,3.5,6.5)"); print('nowhere near a hole',shown())
        g.close()
    print(er); b.close()
# gaps that were not recorded as blown, and the plain outside edge of a building
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':390,'height':844}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
    I=lambda s:g.evaluate('s=>inBase(s)',s)
    g.click('#sample')
    for mode in('raid','walk'):
        g.click(f'#modes [data-m={mode}]'); g.wait_for_timeout(100)
        I("window.at=(f,i,j)=>{fl=f;heroZ=f*LV;hs=null;drop=null;climb=null;st=null;hero.st=0;hero.x=X(U0+i*S,V0+j*S);hero.y=Y(U0+i*S,V0+j*S);tickBase(.02,0)};delete B.t[1]['6,1'];delete B.holes;rebuild()")
        I("at(0,6.5,1.5)"); a=g.is_visible('#use'); I("at(0,3.5,4.5)"); c=g.is_visible('#use'); I("at(0,3.5,9)"); d=g.is_visible('#use')
        print(mode,'old hole',a,'| straight edge outside',c,'| open ground',d)
    print(er); b.close()
