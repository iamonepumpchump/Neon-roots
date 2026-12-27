# freighter airdrop in the Old Docks: flight, drops, parachutes, strays, opening, loot
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,vp in(('land',(844,390)),('port',(390,844))):
        g=b.new_page(viewport={'width':vp[0],'height':vp[1]}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(400)
        J=g.evaluate
        J("podWait=.1"); g.wait_for_function('!!ship',timeout=30000)
        J("window.keepAlive=setInterval(()=>{P.hp=maxHp();P.sh=maxSh()},100)")
        J("PODS.speed=400"); g.wait_for_function('pods.length===1',timeout=40000); J("PODS.speed=55")
        J("foes.forEach(f=>{f.dead=99;f.gone=0});hero.x=X(pods[0].u+40,pods[0].v+40);hero.y=Y(pods[0].u+40,pods[0].v+40)"); g.wait_for_timeout(2500)
        g.screenshot(path=f'pod_{n}_fall.jpg'); print(n,'falling',J('+pods[0].fall.toFixed(1)'),'freighter',J('!!ship'))
        J("PODS.speed=400"); g.wait_for_function('!ship',timeout=60000); print(n,'crates',J('pods.length'),'all on dry ground',J('pods.every(p=>heroFree(p.u,p.v))'))
        J("foes.forEach(f=>{f.dead=99;f.gone=0});pods.forEach(p=>p.fall=Math.min(p.fall,.3));hero.x=X(pods[0].u+30,pods[0].v);hero.y=Y(pods[0].u+30,pods[0].v)"); g.wait_for_timeout(2000)
        g.screenshot(path=f'pod_{n}_open.jpg')
        before=J('[sack.scrap,sack.data]'); g.wait_for_function('pods[0]&&pods[0].done',timeout=40000); print(n,'loot before',before,'after',J('[sack.scrap,sack.data]'),'racers left',J('foes.filter(f=>f.pod).length'))
        J("pods.forEach(p=>p.left=.1)"); g.wait_for_timeout(800); print(n,'gone',J('pods.length===0'),'next in',J('Math.round(podWait)'))
        g.close()
    g=b.new_page(); g.on('pageerror',lambda e:er.append(str(e))); g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready',timeout=60000); g.evaluate('podWait=.1'); g.wait_for_timeout(1500); print('uptown has a freighter',g.evaluate('!!ship'))
    print(er); b.close()
