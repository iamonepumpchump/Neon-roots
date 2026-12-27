# guns never run out, they just reload; melee has no clip; nothing about bullets at the workbench
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(600); J=g.evaluate
    print('melee',repr(g.inner_text('#atk')),J('shoot(1)'))
    J("sack.eq.weapon='pistol|0|1.5|1';loadout()"); g.wait_for_timeout(300); print('pistol',repr(g.inner_text('#atk')))
    for r in range(3):
        J("for(let i=0;i<12;i++)shoot(1)"); g.wait_for_timeout(150); a=g.inner_text('#atk'); c=J('shoot(1)'); g.wait_for_function('!(P.reload>0)',timeout=20000); g.wait_for_timeout(150); print('round',r,repr(a),c,'->',repr(g.inner_text('#atk')))
    g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready',timeout=60000); g.evaluate('bench()'); g.wait_for_timeout(300); print('bench mentions bullets:','Bullets' in g.inner_text('#list'))
    print(er); b.close()
