# two players and the server's own enemies in the Old Docks
import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','server.js'],cwd='/home/claude/courier/server',env={**os.environ,'PORT':'8771'},stdout=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; G=[]
    for i in range(2):
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8771'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300]))
        g.goto('file:///home/claude/neon-roots/zone.html#docks'); g.wait_for_function('window.ready&&foes[0].known',timeout=90000); g.evaluate("window.ka=setInterval(()=>{P.hp=maxHp();P.sh=maxSh()},80);podWait=1e9"); G.append(g)
    a,z=G; A,Z=a.evaluate,z.evaluate
    for g in G: g.wait_for_function('others().length===1',timeout=40000)
    print('see each other')
    put=lambda J,u,v:J(f"hero.x=X({u},{v});hero.y=Y({u},{v})")
    # server enemies chase around the basin without ever standing in the water
    put(A,60,540); put(Z,360,840); wet=0; seen=0; moved=set()
    for _ in range(60):
        a.wait_for_timeout(200)
        for k,u,v,w in A("foes.filter(f=>f.sid!==undefined&&!f.dead&&f.u<620&&f.v<1700).map(f=>[f.kind,f.u|0,f.v|0,!KINDS[f.kind].air&&blocked(X(f.u,f.v),Y(f.u,f.v))])"): seen+=1; wet+=w; moved.add((k,u//10,v//10))
    print('enemy sightings',seen,'standing somewhere blocked',wet,'places',len(moved))
    print('card room guards here too',A("foes.filter(f=>f.room).length"),'| Titan home',A("foes.filter(f=>f.kind==='titan').map(f=>[f.hu|0,f.hv|0])"))
    m=A("foes.findIndex(f=>f.kind==='titan')"); h=A(f'foes[{m}].hp'); A(f"hero.x=X(foes[{m}].u+40,foes[{m}].v);hero.y=Y(foes[{m}].u+40,foes[{m}].v)"); a.wait_for_timeout(600); A(f'strike(foes[{m}],50)'); a.wait_for_timeout(900); print('hit on Titan counts for both',h,A(f'Math.round(foes[{m}].hp)'),Z(f'Math.round(foes[{m}].hp)'))
    put(A,140,680); put(Z,180,680); a.wait_for_timeout(1500); Z("clearInterval(ka);P.hp=maxHp();P.sh=maxSh();COVER.miss=0"); hp=Z('P.hp+P.sh'); A("const o=others()[0];strike(o,20)"); z.wait_for_timeout(700); print('players can fight on the bridge',hp,'->',Z('Math.round(P.hp+P.sh)'))
    print('errors',er); b.close()
finally: srv.kill()
