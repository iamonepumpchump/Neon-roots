# gear levels: kills level what you wear, the weapon's second ability opens at level 5, losing gear keeps the level
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,vp in(('land',(844,390)),('port',(390,844))):
        g=b.new_page(viewport={'width':vp[0],'height':vp[1]}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(600)
        J=g.evaluate
        print(n,'start level',J("gearLv(info(sack.eq.weapon).id).l"),'| second button',repr(g.inner_text('#a1'))); g.screenshot(path=f'gear_{n}.jpg')
        J("for(let i=0;i<17;i++)learn('stray')"); g.wait_for_timeout(200); print(n,'after 17 kills level',J("gearLv(info(sack.eq.weapon).id).l"),'| locked',J('!!AB[1].locked'))
        J("learn('stray')"); g.wait_for_timeout(300); print(n,'after 18 kills level',J("gearLv(info(sack.eq.weapon).id).l"),'| second button',repr(g.inner_text('#a1')))
        J("keep()"); g.reload(); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500); print(n,'after reload',repr(g.inner_text('#a1')))
        J("die()"); print(n,'after going down, level',J("gearLv(info(sack.eq.weapon).id).l"))
        g.close()
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e))); g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready',timeout=60000); g.evaluate('bench()'); g.wait_for_timeout(300); print('bench:',g.inner_text('#list').split('\n')[1:4])
    print(er); b.close()
