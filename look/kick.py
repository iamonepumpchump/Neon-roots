# the owner can kick a raider's ladder down from the top of it
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,vp in(('land',(844,390)),('port',(390,844))):
        g=b.new_page(viewport={'width':vp[0],'height':vp[1]}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(400)
        I=lambda s:g.evaluate('s=>inBase(s)',s)
        g.click('#sample'); g.click('#modes [data-m=raid]'); g.wait_for_timeout(200)
        I("sel='ladder';hero.x=X(U0+6.5*S,V0+4.3*S);hero.y=Y(U0+6.5*S,V0+4.3*S);useLadder()")
        print(n,'ladder going up',I('!!lad'),'| button on ground',g.is_visible('#use') and g.inner_text('#use'))
        I("lad.t=0.01"); g.wait_for_timeout(300); I("useLadder()"); g.wait_for_function("inBase('!climb')",timeout=20000); g.wait_for_timeout(300)
        print(n,'on level',I('fl'),'| button',g.is_visible('#use') and g.inner_text('#use'))
        g.screenshot(path=f'k_{n}.jpg'); g.click('#use'); g.wait_for_timeout(300)
        print(n,'after kick: ladder',I('!!lad'),'| still on level',I('fl'),'| button',g.is_visible('#use') and g.inner_text('#use'))
        g.close()
    print(er); b.close()
