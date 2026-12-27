# the bag strip: opens anywhere, one tap switches, fight buttons stay usable, no free bullets or cooldowns from swapping
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844},has_touch=True); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    for page in ('docks','look','zone'):
        g.goto(f'file:///home/claude/neon-roots/{page}.html'); g.wait_for_function('window.ready',timeout=90000); g.tap('#mybag'); print(page,'strip opens',g.is_visible('#quick'))
    E=g.evaluate; E("qbag.style.display='none';sack.eq.weapon='pistol|0|1.5|1';sack.gear={'bow|1|2.5|2':1,'riot|1|3|3':1};foes.forEach(f=>f.mad=0);hero.x=X(600,900);hero.y=Y(600,900);clip();P.clip=5;P.cd[0]=9")
    g.wait_for_timeout(500); g.tap('#mybag'); g.screenshot(path='bag.png')
    g.tap('#quick button:has-text("Nail Bow")'); g.wait_for_timeout(500); print('now',E('sack.eq.weapon'),'clip',E('clip()'),'| cooldown kept',E('P.cd[0]>5'))
    g.tap('#quick button:has-text("Scrap Pistol")'); g.wait_for_timeout(500); print('back',E('sack.eq.weapon'),'clip still',E('clip()'))
    g.tap('#quick button:has-text("chest")'); g.wait_for_timeout(500); g.tap('#quick button:has-text("Riot")'); print('chest',E('sack.eq.chest'))
    print('fight buttons covered',E("[...document.querySelectorAll('#atk,.b,#use')].filter(x=>x.offsetParent).filter(x=>{const a=x.getBoundingClientRect(),q=qbag.getBoundingClientRect();return a.top<q.bottom&&a.bottom>q.top}).length"))
    E("hero.x=X(1045,1012);hero.y=Y(1045,1012)"); g.wait_for_timeout(500); E("hero.x=X(600,900);hero.y=Y(600,900)"); g.wait_for_timeout(500); print('open after walking',g.is_visible('#quick'))
    g.tap('#quick button:has-text("Close")'); print('closed',not g.is_visible('#quick'),'| errors',er[:3]); b.close()
