# parties: invite, accept, cannot hurt each other (outsiders still can be hurt), survives changing area, leaving restores damage
import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','server.js'],cwd='/home/claude/courier/server',env={**os.environ,'PORT':'8768'},stdout=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; G=[]
    for i in range(3):
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8768'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); g.evaluate("foes=foes.filter(f=>f.sid===undefined);COVER.miss=0"); G.append(g); g.wait_for_timeout(1200)
    a,z,o=G
    for g in G: g.wait_for_function('others().length===2',timeout=60000)
    put=lambda g,u,v:g.evaluate(f"hero.x=X({u},{v});hero.y=Y({u},{v})")
    for i,g in enumerate(G): put(g,500+i*40,900)
    a.wait_for_timeout(800)
    a.click('#party'); a.wait_for_timeout(300); a.locator('#list button:text("Invite")').first.click()
    a.wait_for_timeout(800); got=[g for g in (z,o) if g.is_visible('#ask')]; print('invite arrived at',len(got),'phone'); f=got[0]; s=[g for g in (z,o) if g is not f][0]
    f.screenshot(path='ask.png'); f.click('#ask button:text("Join")'); a.wait_for_timeout(1000)
    print('buttons',[g.inner_text('#party') for g in G]); a.screenshot(path='party.png'); a.click('#shut')
    a.wait_for_timeout(500); a.screenshot(path='mates.png')
    hp=lambda:[g.evaluate('Math.round(P.hp+P.sh)') for g in (a,f,s)]
    pid=lambda g:g.evaluate('NET.id'); hit=lambda x,y:x.evaluate(f"netSend({{t:'hit',to:{pid(y)},n:40}})")
    h=hp(); hit(a,f); a.wait_for_timeout(600); print('friend hit (server)',h,'->',hp())
    print('friend is a target:',a.evaluate(f"up().some(x=>x.pid==={pid(f)})"),'| outsider is:',a.evaluate(f"up().some(x=>x.pid==={pid(s)})"))
    hit(a,s); a.wait_for_timeout(600); print('outsider hit',h,'->',hp())
    f.goto('file:///home/claude/neon-roots/docks.html'); f.wait_for_function('window.ready',timeout=90000); f.wait_for_timeout(2500)
    print('after area change',a.inner_text('#party'),a.evaluate("JSON.stringify(NET.all.map(p=>[p.a,p.pt]))"))
    f.goto('file:///home/claude/neon-roots/zone.html'); f.wait_for_function('window.ready',timeout=90000); f.wait_for_timeout(2500); f.evaluate("foes=foes.filter(x=>x.sid===undefined);COVER.miss=0"); put(f,540,900); put(a,500,900); a.wait_for_timeout(800)
    a.click('#party'); a.click('#list button:text("Leave")'); a.wait_for_timeout(800); print('after leave',[g.inner_text('#party') for g in (a,f)])
    h=hp(); hit(a,f); a.wait_for_timeout(600); print('ex friend hit',h,'->',hp(),'| errors',er); b.close()
finally: srv.kill()
