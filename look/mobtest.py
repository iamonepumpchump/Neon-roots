# the Core Sentinel's mobs and elites: all stand in Tower Core, attack, can be killed, drop loot
from playwright.sync_api import sync_playwright
K=['shard','crawler','guard_s','orb','rifle','repair','ring','knight','mech','twin','lord','scavenger','riot','diver','cultist','punk','stalker','bearer','seller','monk','footman','maiden','sawchief','crusher','giant','priest','captain','sniper','van','handler']
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); E=g.evaluate
    print(E("foes.length"), E(f"{K}.map(k=>{{const f=foes.find(f=>f.kind===k);return k+' '+zone(f.u,f.v)}})"))
    E("window.ONE=k=>{foes.forEach(f=>{f.dead=f.kind===k?0:999;f.gone=0;f.mad=0});areas=[];const q=foes.find(f=>f.kind===k);q.hp=q.max;q.u=q.hu;q.v=q.hv;P.hp=maxHp();P.sh=0;const d=[[40,40],[-40,40],[40,-40],[-40,-40],[60,0],[0,60],[-60,0],[0,-60]].find(([a,b])=>heroFree(q.u+a,q.v+b)&&sees2([q.u,q.v],[q.u+a,q.v+b]));hero.x=X(q.u+d[0],q.v+d[1]);hero.y=Y(q.u+d[0],q.v+d[1])};0")
    for k in K:
        E(f"ONE('{k}')")
        try: g.wait_for_function('P.hp<maxHp()',timeout=20000); hit=E('Math.round(maxHp()-P.hp)')
        except Exception: hit='NO HIT'
        g.screenshot(path=f'/tmp/mob_{k}.png'); E(f"strike(foes.find(f=>f.kind==='{k}'),99999)"); g.wait_for_timeout(600)
        print(k,hit,'dead',E(f"foes.find(f=>f.kind==='{k}').dead>60"))
    print('errors',er); b.close()
