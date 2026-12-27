# gun shots all hit the same; melee keeps its heavy third hit
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e))); J=g.evaluate
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
    for w in('pistol|0|1.5|1','bow|0|1.5|1','pipe|0|1.5|1'):
        J(f"sack.eq.weapon='{w}';loadout();window.hits=[];if(!window.st0){{window.st0=strike;strike=(f,n,c,big)=>{{hits.push([Math.round(n*10)/10,!!big]);return st0(f,n,c,big)}}}}const[u,v]=hu();foes.forEach(f=>f.dead=999);const f=foes[0];Object.assign(f,{{dead:0,live:true,gone:0,hp:99999,max:99999,u:u+30,v,hu:u+30,hv:v,stun:999}});COVER.miss=0;target=f;P.combo=0;P.on=true")
        g.wait_for_function('hits.length>=6',timeout=60000); J('P.on=false'); print(w.split('|')[0],J('hits.slice(0,6)'))
    print(er); b.close()
