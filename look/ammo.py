# bullets: guns use them and reload, melee never does, crafting costs scrap, they drop when you go down
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,vp in(('land',(844,390)),('port',(390,844))):
        g=b.new_page(viewport={'width':vp[0],'height':vp[1]}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(600); J=g.evaluate
        print(n,'melee button',repr(g.inner_text('#atk')),'| melee shot costs',J("sack.ammo-(shoot(1),sack.ammo)"))
        J("sack.eq.weapon='pistol|0|1.5|1';loadout()"); g.wait_for_timeout(300); print(n,'pistol',repr(g.inner_text('#atk')))
        J("for(let i=0;i<12;i++)shoot(1)"); g.wait_for_timeout(150); print(n,'clip empty',repr(g.inner_text('#atk')),'| can fire',J('shoot(1)'))
        g.wait_for_function('!(P.reload>0)',timeout=20000); g.wait_for_timeout(200); print(n,'reloaded',repr(g.inner_text('#atk'))); g.screenshot(path=f'ammo_{n}.jpg')
        print(n,'ability costs',J("(()=>{const a=sack.ammo;fire(0,1,0,1);return a-sack.ammo})()"))
        J("sack.ammo=0"); g.wait_for_timeout(200); print(n,'none left',repr(g.inner_text('#atk')),'| can fire',J('shoot(1)'))
        J("sack.ammo=40;die()"); print(n,'after going down: carried',J('sack.ammo'),'dropped',J('sack.body.m.ammo'))
        J("keep()"); g.reload(); g.wait_for_function('window.ready',timeout=60000); print(n,'after reload of page',J('sack.ammo')); g.close()
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e))); g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready',timeout=60000)
    g.evaluate("sack.scrap=20;bench()"); g.wait_for_timeout(300); a=g.evaluate('sack.ammo'); g.click("text=Make 150"); print('craft 150:',g.evaluate('sack.ammo')-a,'scrap left',g.evaluate('sack.scrap'))
    print(er); b.close()
