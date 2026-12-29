# the one Old Docks, inside the black zone: every road in and out, everything reachable, fishing, processor, card room, freighter
from playwright.sync_api import sync_playwright
import base64
U='file:///home/claude/neon-roots/'
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); J=g.evaluate
    ready=lambda:(g.wait_for_function('window.ready',timeout=90000),g.wait_for_timeout(600))
    g.goto(U+'docks.html'); g.wait_for_url('**/zone.html#docks',timeout=30000); ready(); print('old link lands',J('uv(hero.x,hero.y)'),g.inner_text('#area'))
    J("setInterval(()=>{P.hp=maxHp();P.sh=maxSh()},100);podWait=1e9")
    flood="""()=>{const st=8,key=(a,b)=>a+','+b,seen=new Set(),q=[[520,88]];seen.add('520,88');while(q.length){const[a,b]=q.pop();for(const[x,y]of[[st,0],[-st,0],[0,st],[0,-st]]){const c=a+x,d=b+y;if(c<-1000||d<-10||c>2310||d>2310||seen.has(key(c,d))||blocked(X(c,d),Y(c,d)))continue;seen.add(key(c,d));q.push([c,d])}}const P0=[...seen].map(s=>s.split(',').map(Number)),near=(u,v,r)=>P0.some(([a,b])=>Math.hypot(a-u,b-v)<r);window.F=near;
     const bad=[];for(const f of foes)if(!f.room&&!near(f.hu,f.hv,20))bad.push(['foe',f.kind,f.hu|0,f.hv|0]);for(const s of spots)if(s.kind!=='stash'&&!near(s.u,s.v,s.kind==='fish'?42:60))bad.push([s.kind,s.u,s.v]);
     for(const[n,u,v]of[['bridge',160,680],['titan quay',250,900],['fish quay',150,535],['room door',126,275],['walkway',-60,1150],['ship',-300,1150],['island',-800,1150],['safe',1150,1150],['stack base',420,1990],['crane',150,1320]])if(!near(u,v,20))bad.push([n]);
     return{tiles:seen.size,bad,foesInWall:foes.filter(f=>!KINDS[f.kind].air&&blocked(X(f.hu,f.hv),Y(f.hu,f.hv))).map(f=>f.kind)}}"""
    print('reach',J(flood))
    print('water blocks',J("[[60,680],[250,680],[250,600]].map(([u,v])=>blocked(X(u,v),Y(u,v)))"),'bridge open',J("[[160,570],[160,680],[160,790]].map(([u,v])=>!blocked(X(u,v),Y(u,v)))"))
    print('overlaps',J("""BOX.flatMap((a,i)=>BOX.slice(i+1).filter(b=>a.n!=='room'&&b.n!=='room'&&!a.open&&!b.open&&a.u0<b.u1&&b.u0<a.u1&&a.v0<b.v1&&b.v0<a.v1).map(b=>[a.n||a.art,a.u0,a.v0,b.n||b.art,b.u0,b.v0]))"""))
    print('fish within reach',J("""spots.filter(s=>s.kind==='fish').map(s=>{for(let a=0;a<64;a++)for(const r of[20,28,36,42]){const u=s.u+Math.cos(a/10)*r,v=s.v+Math.sin(a/10)*r;if(!blocked(X(u,v),Y(u,v))&&F(u,v,14)){hero.x=X(u,v);hero.y=Y(u,v);hero.st=0;aim=null;search(.01,performance.now());if(aim===s)return 1}}return[s.u,s.v]})"""))
    J("foes.forEach(f=>{f.dead=999})"); at=lambda u,v,w=900:(J(f"hero.x=X({u},{v});hero.y=Y({u},{v});hero.st=0"),g.wait_for_timeout(w))
    J("sack.fish=6;sack.weed=2;sack.junk=3;showBag()"); at(205,532); print('processor button',g.inner_text('#use')); g.hover('#use'); g.mouse.down(); g.wait_for_function('sack.cut>0',timeout=20000); g.mouse.up(); print('processed: cut fish',J('sack.cut'))
    at(126,276); print('room button',g.inner_text('#use'),'cards',J('sack.cards.green')); g.hover('#use'); g.mouse.down(); g.wait_for_function('room.lock.empty>0',timeout=20000); g.mouse.up(); at(126,240,300); at(120,210); print('inside room',J('window.inRoom')); g.screenshot(path='o_room.png')
    for i,(u,v) in enumerate([(82,230),(190,142),(254,203)]):
        at(u,v,400); g.hover('#use'); g.mouse.down(); g.wait_for_function(f'room.boxes[{i}].empty>0',timeout=20000); g.mouse.up()
    print('room looted, research',J('sack.research'))
    J("podWait=.1;PODS.speed=500"); g.wait_for_function('pods.length>=3||(!ship&&pods.length)',timeout=60000); print('crates',J("pods.map(p=>[p.u|0,p.v|0,heroFree(p.u,p.v),F(p.u,p.v,20)])"))
    J("foes.forEach(f=>{f.dead=999});pods.forEach(p=>p.fall=Math.min(p.fall,.2))"); u,v=J('[pods[0].u,pods[0].v]'); at(u+30,v,300); g.wait_for_function('pods[0]&&pods[0].done',timeout=30000); print('crate opened'); J('pods=[]')
    J("foes.forEach(f=>{f.dead=0;f.hp=f.max});window.uTick=1")
    for n,(u,v) in dict(gate=(520,110),fishquay=(170,535),bridge=(160,690),titan=(250,930),crane=(170,1350),ship=(-300,1150)).items(): at(u,v,1100); print(n,'|',g.inner_text('#area')); g.screenshot(path=f'o_{n}.png')
    # roads
    for u,v,to in((520,18,'look.html#docks'),(1150,18,'look.html#alleys'),(1150,2283,'look.html#market'),(2283,1150,'look.html#home')):
        g.goto('about:blank'); g.goto(U+'zone.html'); ready(); J(f"foes.forEach(f=>f.dead=999);hero.x=X({u},{v});hero.y=Y({u},{v})"); g.wait_for_url('**/'+to,timeout=30000); ready(); print(to,J('uv(hero.x,hero.y)'),'stuck' if J('blocked(hero.x,hero.y)') else 'ok')
    walk="""([su,sv,tu,tv])=>{const st=8,seen=new Set([su+','+sv]),q=[[su,sv]];while(q.length){const[a,b]=q.pop();if(Math.hypot(a-tu,b-tv)<14)return true;for(const[x,y]of[[st,0],[-st,0],[0,st],[0,-st]]){const c=a+x,d=b+y,k=c+','+d;if(seen.has(k)||blocked(X(c,d),Y(c,d)))continue;seen.add(k);q.push([c,d])}}return false}"""
    for u,v,to in((-434,223,'zone.html#docks'),(874,223,'zone.html#alleys'),(220,734,'zone.html#market')):
        g.goto('about:blank'); g.goto(U+'look.html'); ready(); r=J(walk,[220,120,u,v]); J(f"hero.x=X({u},{v});hero.y=Y({u},{v})"); g.wait_for_url('**/'+to,timeout=30000); ready(); print('walkable',r,to,J('uv(hero.x,hero.y)'),g.inner_text('#area'),'nearest foe tiles',J("Math.min(...foes.filter(f=>!f.dead).map(f=>dT(hu(),[f.u,f.v]))).toFixed(1)"))
    # overview
    g.goto('about:blank'); g.goto(U+'zone.html'); ready(); J("size=()=>{};K=1;vw=2000;vh=1300;cv.width=dk.width=emc.width=vw;cv.height=dk.height=emc.height=vh;night=false;hero.x=X(140,760);hero.y=Y(140,760)"); g.wait_for_timeout(1500)
    open('o_all.png','wb').write(base64.b64decode(J("(draw(0),cv.toDataURL('image/png'))").split(',')[1])); print('errors',er); b.close()
