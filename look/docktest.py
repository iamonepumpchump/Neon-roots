# walk from the shore out to the island: walkway, ship, bridge; water blocks; the Leviathan is there and fights
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); E=g.evaluate
    E("window.W2=(u,v)=>!blocked(X(u,v),Y(u,v));0")
    print('walkable path gaps',E("(()=>{const out=[];for(let u=200;u>=-800;u-=4)if(!W2(u,1150))out.push(u);return out})()"))
    print('water blocked',E("[[-60,1250],[-300,1300],[-600,1220],[-1000,1150],[-60,1000]].map(q=>!W2(...q))"))
    print('boss',E("(()=>{const f=foes.find(f=>f.kind==='leviathan');return[Math.round(f.u),Math.round(f.v),zone(f.u,f.v)]})()"))
    for u in(200,120,70,20,-60): E(f"hero.x=X({u},1150);hero.y=Y({u},1150);0"); g.wait_for_timeout(500)
    print('shore errors',er[:1])
    E("night=false;hero.x=X(-300,1150);hero.y=Y(-300,1150);0"); g.wait_for_timeout(900); g.screenshot(path='/tmp/ship.png')
    E("foes.forEach(f=>{if(f.kind!=='leviathan')f.dead=999});P.hp=maxHp();P.sh=0;hero.x=X(-690,1150);hero.y=Y(-690,1150);0")
    try: g.wait_for_function('P.hp<maxHp()',timeout=20000); print('boss hits',True)
    except Exception: print('boss hits',False)
    g.screenshot(path='/tmp/isle.png'); print('errors',er); b.close()
