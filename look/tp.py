from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(100)
    for W in('pipe','pistol','bow'): g.evaluate(f"sack.eq.weapon='{W}|0|1.5|1';loadout()"); print(W,g.evaluate("""(()=>{const f=foes.find(f=>f.kind==='stray');foes=[f];const run=(hit)=>{Object.assign(f,{u:1300,v:560,hu:1300,hv:560,hp:1e6,max:1e6,stun:0,cd:99,mad:0,shove:0});hero.x=X(1330,560);hero.y=Y(1330,560);P.on=hit;P.combo=2;P.beat=-9;P.swing=0;P.stop=0;P.root=0;target=null;const stops=[];let still=0,moved=0;keys.d=1;keys.shift=1;
      for(let i=0;i<260;i++){f.u=hu()[0]-25;f.v=hu()[1];const a=hero.x;if(!(P.stop>0&&P.on))step(.01);moved+=Math.abs(hero.x-a);if(hero.x===a)still++;else{if(still)stops.push(still*10);still=0}const b=hero.x,c=hero.y;fight(.01);if(hero.x!==b){hero.x=b;hero.y=c}if(i===110){hero.x=X(1330,560);hero.y=Y(1330,560)}}keys.d=keys.shift=0;P.on=false;return[Math.round(moved),stops]};return{running:run(false),'running and attacking, stops in ms':run(true)}})()"""))
    print(er); b.close()
