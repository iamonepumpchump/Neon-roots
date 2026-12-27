# the stash: 18 stack slots at the safe zone, store and take, full case, workbench spends from it, survives reload
import glob
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); E=g.evaluate
    E("localStorage.clear();sack.stash=[];sack.bank={scrap:250,chips:3};sack.scrap=30;sack.fish=4;sack.band=14;sack.cards.green=2;sack.gear={'bow|0|1.5|1':1};foes.forEach(f=>f.mad=0)")
    E("hero.x=X(1045,1012);hero.y=Y(1045,1012)"); g.wait_for_timeout(600); print('at bench:',g.inner_text('#use'))
    E("hero.x=X(1012,1045);hero.y=Y(1012,1045)"); g.wait_for_timeout(600); print('at stash:',g.inner_text('#use'))
    E("holding=true"); g.wait_for_timeout(1200); print(g.inner_text('#have'),'| old locker moved in',E('JSON.stringify(sack.stash)'))
    g.click('#list button:text("Store loot")'); print('after store loot: carrying',E('[sack.scrap,sack.fish,sack.band,sack.cards.green,Object.keys(sack.gear).length]'),'|',g.inner_text('#have'))
    g.screenshot(path='stash.png')
    g.locator('button.slot').first.click(); print('took first slot: scrap carried',E('sack.scrap'),'stored',E("inSlots('scrap')"))
    E("sack.scrap=0;spend('scrap',120)"); print('workbench spends from stash, left',E("have('scrap')"))
    E("sack.stash=Array.from({length:18},(_,i)=>({k:'junk',n:100}));sack.fish=5;locker()"); g.click('#list button:text("Store loot")'); print('full: fish still carried',E('sack.fish'),'slots',E('sack.stash.length'))
    E("keep()"); g.reload(); g.wait_for_function('window.ready',timeout=90000); print('after reload slots',E('sack.stash.length'),'| errors',er); b.close()
