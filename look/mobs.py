# shared mobs: two players see the same mobs in the same places, both can damage them, they attack whoever is near, both get loot
import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','server.js'],cwd='/home/claude/courier/server',env={**os.environ,'PORT':'8767'},stdout=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; G=[]
    for i in range(2):
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8767'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); G.append(g); g.wait_for_timeout(1500)
    a,z=G; A,Z=a.evaluate,z.evaluate
    for g in G: g.wait_for_function('others().length===1',timeout=40000)
    print('host flags',A('NET.host'),Z('NET.host'))
    pos="foes.filter(f=>f.sid!==undefined).map(f=>[Math.round(f.u/20),Math.round(f.v/20)])"
    # follower walks up to the first mob: the host's mob should notice and attack it
    m=A("[foes[0].u,foes[0].v]"); Z(f"hero.x=X({m[0]+30},{m[1]});hero.y=Y({m[0]+30},{m[1]});COVER.miss=0"); hp=Z('P.hp+P.sh')
    z.wait_for_function(f'P.hp+P.sh<{hp}',timeout=40000); print('host mob hurts the other player',hp,'->',Z('Math.round(P.hp+P.sh)'))
    a.wait_for_timeout(500); pa,pz=A(pos),Z(pos); print('mobs in same places',sum(abs(x[0]-y[0])+abs(x[1]-y[1])<=2 for x,y in zip(pa,pz)),'of',len(pa))
    h0=A('foes[0].hp'); Z('strike(foes[0],10)'); a.wait_for_timeout(600); print('their hit counts on host',h0,'->',A('foes[0].hp'),'| they see',Z('foes[0].hp'))
    x0=Z('JSON.stringify([sack.gl,piles.length])'); Z('strike(foes[0],999)'); a.wait_for_timeout(1200); print('dead for both',A('!!foes[0].dead'),Z('!!foes[0].dead'),'| follower got experience',Z('JSON.stringify([sack.gl,piles.length])')!=x0)
    Z("die()"); a.wait_for_timeout(1000); print('hosts after one goes down',A('NET.host'))
    z.close(); a.wait_for_timeout(1500); print('alone again, still host',A('NET.host'),'| errors',er); b.close()
finally: srv.kill()
