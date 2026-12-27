# suppressive fire: drone shots that miss you in cover pin you; your gun shots passing close pin enemies
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(600); J=g.evaluate
    J("P.cover=[1,0];COVER.miss=1;const[u,v]=hu();P.hp0=P.hp;hitHero({kind:'drone',u:u+90,v},9);P.cd[0]=10"); print('pinned',J('P.sup>0'),'| no damage',J('P.hp===P.hp0'))
    g.wait_for_timeout(500); print('edges dark',J("document.getElementById('sup').style.opacity"),'| touches pass',J("getComputedStyle(document.getElementById('sup')).pointerEvents")); g.screenshot(path='sup.jpg')
    g.wait_for_function('!(P.sup>0)',timeout=30000); g.wait_for_timeout(300); print('wears off',J("document.getElementById('sup').style.opacity"))
    J("P.sup=0;hitHero({kind:'brute',u:hu()[0]+20,v:hu()[1]},1)"); print('melee miss does not pin',J('!(P.sup>0)'))
    J("sack.eq.weapon='pistol|0|1.5|1';loadout();const[u,v]=hu(),f=foes[0];Object.assign(f,{u:u+80,v:v+40,dead:0,live:true,gone:0,sup:0});window.zzFoe=f;shots.push({u,v,du:1,dv:0,left:200,d:5,s:{},seen:new Set()})")
    g.wait_for_timeout(1500); print('near miss pins enemy',J('zzFoe.sup>-2'),'| unhurt',J('zzFoe.hp===zzFoe.max'))
    print(er); b.close()
