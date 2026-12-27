# cargo pod in the Old Docks: warning, landing, strays, opening, loot
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,vp in(('land',(844,390)),('port',(390,844))):
        g=b.new_page(viewport={'width':vp[0],'height':vp[1]}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(400)
        J=g.evaluate
        J("podWait=.1"); g.wait_for_function('!!pod',timeout=30000); g.wait_for_timeout(1500); g.screenshot(path=f'pod_{n}_warn.jpg')
        print(n,'spot',J('[pod.u|0,pod.v|0]'),'free',J('heroFree(pod.u,pod.v)'))
        J("pod.fall=12.1"); g.wait_for_timeout(1500); print(n,'racers',J('foes.filter(f=>f.pod).length'))
        J("hero.x=X(pod.u+50,pod.v);hero.y=Y(pod.u+50,pod.v);pod.fall=.5;foes.forEach(f=>{f.dead=99;f.gone=0})"); g.wait_for_timeout(2500)
        J("P.hp=maxHp();hero.x=X(pod.u+30,pod.v);hero.y=Y(pod.u+30,pod.v)"); g.wait_for_timeout(2000)
        g.screenshot(path=f'pod_{n}_open.jpg'); print(n,'opening',J('pod&&+pod.open.toFixed(1)'))
        before=J('[sack.scrap,sack.data]'); g.wait_for_function('pod&&pod.done',timeout=40000); print(n,'loot before',before,'after',J('[sack.scrap,sack.data]'))
        print(n,'racers cleared',J('foes.filter(f=>f.pod).length'))
        J("pod.left=.1"); g.wait_for_timeout(800); print(n,'gone',J('pod===null'),'next in',J('Math.round(podWait)'))
        g.close()
    g=b.new_page(); g.on('pageerror',lambda e:er.append(str(e))); g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready',timeout=60000); g.evaluate('podWait=.1'); g.wait_for_timeout(1500); print('uptown has a pod',g.evaluate('!!pod'))
    print(er); b.close()
