from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=3); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000)
    print('every weapon has a catch:',g.evaluate("Object.entries(GEARS).filter(([k,x])=>x.slot==='weapon').map(([k,x])=>[k,x.sk.some(s=>s.slow||s.pull||s.stun||s.kind==='dash'&&!s.back)])"))
    g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(100)
    print('each catch lands',g.evaluate("""(()=>{const o={},all=foes.find(f=>f.kind==='stray');for(const w of['pipe','cutter','pistol','bow','rod','hook']){sack.eq.weapon=w+'|0|1.5|1';loadout();foes=[all];Object.assign(all,{u:1240,v:560,hu:1240,hv:560,hp:900,max:900,dead:0,slow:0,stun:0,shove:0,cd:9,mad:0});hero.x=X(1300,560);hero.y=Y(1300,560);P.cd.fill(0);P.stop=0;manual=target=null;const i=AB.findIndex((s,i)=>i<2&&(s.slow||s.pull));shots=[];quick(i);for(let n=0;n<30;n++)fight(.016);o[w]=[AB[i].n,all.slow>0,+dT(hu(),[all.u,all.v]).toFixed(1)]}return o})()"""))
    print('sprint',g.evaluate("""(()=>{foes=[];sack.eq.boots='courier|0|1.5|1';loadout();const go=()=>{hero.x=X(1300,560);hero.y=Y(1300,560);const a=hero.x;keys.a=1;keys.w=1;keys.shift=1;for(let i=0;i<20;i++)step(.016);keys.a=keys.w=keys.shift=0;return +(a-hero.x).toFixed(1)};const n=go();P.cd.fill(0);quick(2);return[AB[2].n,'normal',n,'sprinting',go()]})()"""))
    print(er); b.close()
