# the trader: sell loot and gear for credits, standing opens stock, buying costs credits, nothing to farm
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); E=g.evaluate
    E("localStorage.clear();sack.stash=[{k:'scrap',n:100}];sack.bank={};sack.scrap=30;sack.chips=5;sack.credits=0;sack.rep=0;sack.gear={'bow|0|1.5|1':1};foes.forEach(f=>f.mad=0);hero.x=X(1238,1027);hero.y=Y(1238,1027)")
    g.wait_for_timeout(1500); print('button:',g.inner_text('#use')); g.screenshot(path='stall.png')
    E("holding=true"); g.wait_for_timeout(1200); print(g.inner_text('#have')); g.screenshot(path='trade.png')
    g.click('#list button:text("All · 260 cr")'); print('sold all scrap:',g.inner_text('#have'),'| scrap left',E("have('scrap')"))
    g.click('#list button:text("Sell · 16 cr")'); print('sold bow:',g.inner_text('#have'))
    n=E('sack.band'); g.click('#list .row:has-text("2 bandages") button'); print('bought bandages',n,'->',E('sack.band'),'credits',E('sack.credits'))
    E("sack.rep=600;sack.credits=500;trader()"); g.click('#list .row:has-text("Riot Vest") button'); print('riot vest:',E("Object.keys(sack.gear)"),'resale',E("worth(Object.keys(sack.gear)[0])"),'< price 420')
    print('errors',er); b.close()
