# three players in the black zone: all see each other, all have guns, hits land outside the safe zone and not inside it
import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','server.js'],cwd='/home/claude/courier/server',env={**os.environ,'PORT':'8766'},stdout=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; G=[]
    for i in range(3):
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8766'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); G.append(g)
    for g in G: g.wait_for_function('others().length===2',timeout=40000)
    print('each sees',[g.evaluate('others().map(o=>o.n).join(", ")') for g in G]); print('guns',[g.evaluate('sack.eq.weapon.split("|")[0]') for g in G])
    for g in G: g.evaluate("foes=foes.filter(f=>f.kind==='player');COVER.miss=0")
    a,x,y=G
    for safe,(u,v) in (('outside',(1800,1150)),('safe zone',(1100,1150))):
        for n,g in enumerate(G): g.evaluate(f"hero.x=X({u}+{n*50},{v});hero.y=Y({u}+{n*50},{v})")
        a.wait_for_timeout(2500); hp=[g.evaluate('Math.round(P.hp+P.sh)') for g in G]
        a.evaluate("target=manual=others()[0];P.on=true"); a.wait_for_timeout(5000); a.evaluate('P.on=false'); a.wait_for_timeout(800)
        now=[g.evaluate('Math.round(P.hp+P.sh)') for g in G]; print(safe,'health',hp,'->',now)
    a.screenshot(path='three.jpg'); print(er); b.close()
finally: srv.kill()
