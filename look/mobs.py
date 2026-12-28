# the server runs the black zone: both players follow it, it hurts them, their hits count, and it carries on when they leave
import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','server.js'],cwd='/home/claude/courier/server',env={**os.environ,'PORT':'8767'},stdout=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    def join():
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8767'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready&&NET.host===0&&foes[0].known',timeout=90000); return c,g
    ca,a=join(); cz,z=join(); A,Z=a.evaluate,z.evaluate
    a.wait_for_function('others().length===1',timeout=40000); print('host flags',A('NET.host'),Z('NET.host'))
    m=A("[foes[0].u,foes[0].v]"); Z(f"hero.x=X({m[0]+30},{m[1]});hero.y=Y({m[0]+30},{m[1]});COVER.miss=0"); hp=Z('P.hp+P.sh')
    z.wait_for_function(f'P.hp+P.sh<{hp}',timeout=40000); print('mob hurts a player',hp,'->',Z('Math.round(P.hp+P.sh)'))
    pos="foes.filter(f=>f.sid!==undefined).map(f=>[Math.round(f.u/20),Math.round(f.v/20)])"; a.wait_for_timeout(1500)
    pa,pz=A(pos),Z(pos); print('mobs in same places',sum(abs(x[0]-y[0])+abs(x[1]-y[1])<=2 for x,y in zip(pa,pz)),'of',len(pa))
    h0=A('foes[0].hp'); Z('strike(foes[0],10)'); a.wait_for_timeout(800); print('a hit counts for both',h0,'->',A('foes[0].hp'),Z('foes[0].hp'))
    x0=Z('JSON.stringify(sack)'); Z('strike(foes[0],999)'); a.wait_for_timeout(1200); print('dead for both',A('!!foes[0].dead'),Z('!!foes[0].dead'),'| loot or experience',Z('JSON.stringify(sack)')!=x0 or Z('piles.length')>0)
    ca.close(); cz.close(); time.sleep(4); c,g=join(); print('after everyone left, still dead for a newcomer',g.evaluate('!!foes[0].dead'))
    boss=g.evaluate("(()=>{const f=foes.find(f=>f.kind==='junk');return[f.u,f.v]})()"); g.evaluate(f"setInterval(()=>P.hp=maxHp(),100);hero.x=X({boss[0]+60},{boss[1]});hero.y=Y({boss[0]+60},{boss[1]});0")
    g.wait_for_function('areas.length>0',timeout=40000); print('boss attack warnings arrive',g.evaluate('areas.length'),'| errors',er); b.close()
finally: srv.kill()
