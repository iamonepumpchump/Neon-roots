# the world bosses: all 12 stand in their districts, each throws its warned attack, red circles hurt only if stood in
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); E=g.evaluate
    print(E("foes.filter(f=>KINDS[f.kind].boss).map(f=>f.kind+' '+zone(f.u,f.v)+' '+[f.u,f.v])"))
    g.screenshot(path='start.png')
    E("window.ONE=k=>{foes.forEach(f=>{f.dead=f.kind===k?0:999;f.gone=0;f.mad=0});areas=[];const q=foes.find(f=>f.kind===k);q.hp=q.max;q.zt=0;q.u=q.hu;q.v=q.hv;P.hp=maxHp();P.sh=0;const[du,dv]=[[60,60],[-60,60],[60,-60],[-60,-60],[80,0],[0,80],[-80,0],[0,-80]].find(([a,b])=>heroFree(q.u+a,q.v+b)&&sees2([q.u,q.v],[q.u+a,q.v+b]));hero.x=X(q.u+du,q.v+dv);hero.y=Y(q.u+du,q.v+dv)};0")
    for k in ['junk','titan','oni','lantern','vendor','widow','leviathan','shogun','komainu','sentinel','fox','warden']:
        E(f"ONE('{k}')"); g.wait_for_function('areas.length>0',timeout=30000); n=E('areas.length'); g.wait_for_timeout(500); g.screenshot(path=f'boss_{k}.png'); g.wait_for_timeout(1500); print(k,n,'circles, hp left',E('Math.round(P.hp)'),'of',E('maxHp()'))
    E("ONE('oni');foes.find(f=>f.kind==='oni').dead=999;areas=[[0,0]].map(()=>({u:0,v:0,r:1,t:.2,T:1,n:50,by:1}))"); h=E('P.hp'); g.wait_for_timeout(1500); print('far circle no damage',E('P.hp')>=h)
    E("ONE('warden');strike(foes.find(f=>f.kind==='warden'),99999)"); g.wait_for_timeout(1500); print('down',E("foes.find(f=>f.kind==='warden').dead>500"),E("JSON.stringify(piles.slice(-1)[0]&&piles.slice(-1)[0].m)"),'errors',er); b.close()
