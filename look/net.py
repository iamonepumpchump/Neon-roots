# two players on a local copy of the server: they see each other, fight in the docks, not in Uptown
import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','server.js'],cwd='/home/claude/courier/server',env={**os.environ,'PORT':'8765'},stdout=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; G=[]
    for i in range(2):
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8765'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); G.append(g)
    a,z=G; A,Z=a.evaluate,z.evaluate
    for g in G: g.wait_for_function('others().length===1',timeout=20000)
    a.wait_for_timeout(500); print('see each other',A('others()[0].n'),'|',Z('others()[0].n'))
    for g in G: g.evaluate("foes=foes.filter(f=>f.kind==='player');window.P0=[...uv(hero.x,hero.y)]")
    Z("hero.x+=X(60,0);hero.y+=Y(60,0)"); a.wait_for_timeout(1200); print('follows movement',A('Math.round(others()[0].u-hu()[0])'))
    a.screenshot(path='net.jpg'); hp=Z('P.hp+P.sh'); A("target=manual=others()[0];P.on=true"); z.wait_for_function(f'P.hp+P.sh<{hp}',timeout=30000); A('P.on=false'); print('hit lands',hp,'->',Z('Math.round(P.hp+P.sh)'))
    z.wait_for_timeout(600); print('attacker sees health',A('Math.round(others()[0].hp)'),'of',A('others()[0].max'))
    Z("P.hp=1;P.sh=0;P.shield=0;COVER.miss=0;sack.scrap=7;sack.gear={'cutter|1|2|1':1};keep()"); A("target=manual=others()[0];P.on=true"); z.wait_for_function('down',timeout=30000); a.wait_for_timeout(1200); print('downed: gone for attacker',A('others().length===0'),'|',a.inner_text('#got').split('\n')[-1]); A('P.on=false')
    print('bag seen',A('NET.bags.length'),Z('NET.bags.length'),'| victim kept',Z('[sack.scrap,sack.body]')); before=A('sack.scrap'); A('target=manual=null;const b=NET.bags[0];hero.x=X(b.u,b.v);hero.y=Y(b.u,b.v)'); a.wait_for_timeout(2500); print('attacker takes it: scrap +',A('sack.scrap')-before,A("sack.gear['cutter|1|2|1']"),'| bags left',A('NET.bags.length'))
    z.close(); a.wait_for_timeout(1500); print('left game, list',A('others().length'))
    U=[]
    for i in range(2):
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8765'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready',timeout=60000); U.append(g)
    U[0].wait_for_function('others().length===1',timeout=20000); U[1].wait_for_function('others().length===1',timeout=20000)
    hp=U[1].evaluate('P.hp+P.sh'); U[0].evaluate("strike(others()[0],50);netSend({t:'hit',to:others()[0].pid,n:50})"); U[1].wait_for_timeout(800); print('uptown: see each other, no damage',U[1].evaluate('P.hp+P.sh')==hp); U[0].screenshot(path='netu.jpg')
    print(er); b.close()
finally: srv.kill()
