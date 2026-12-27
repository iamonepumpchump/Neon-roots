# the pistol is given once, to a new or an existing save, and can be swapped back
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e))); J=g.evaluate
    def load(n='docks'): g.goto(f'file:///home/claude/neon-roots/{n}.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
    load(); print('new save',J('sack.eq.weapon'),J('sack.gear'),repr(g.inner_text('#atk')))
    J("sack.eq.weapon='cutter|1|2|1';delete sack.gunGift;sack.gear={};keep()"); g.reload(); g.wait_for_function('window.ready',timeout=60000); print('old save',J('sack.eq.weapon'),J('sack.gear'))
    J("wear('cutter|1|2|1')") if J("typeof wear==='function'") else None; J('keep()'); load('look'); print('after swapping back and reloading',J('sack.eq.weapon'))
    print(er); b.close()
