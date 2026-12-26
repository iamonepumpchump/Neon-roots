from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=3); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000)
    g.evaluate("window.S=f=>{const s=foes.slice();foes=f;return s};requestAnimationFrame=()=>0"); g.wait_for_timeout(100)
    print('notice distance, tiles',g.evaluate("""(()=>{const r={};const all=foes,f=foes.find(f=>f.kind==='stray'&&f.lv===1);foes=[f];night=true;PROPS.length=0;for(const[n,st,L]of[['run',2,1],['sneak',1,1],['run, light off',2,0],['sneak, light off',1,0]]){hero.st=st;lit=!!L;let far=0;for(let d=1;d<9;d+=.25){f.mad=0;f.look=0;f.u=f.hu;f.v=f.hv;f.dead=0;hero.x=X(f.hu+d*T,f.hv);hero.y=Y(f.hu+d*T,f.hv);fight(.001);if(f.mad)far=d}r[n]=far}lit=true;hero.st=0;foes=all;return r})()"""))
    g.reload(); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(300)
    print('cover',g.evaluate("""(()=>{foes=[];const car=PROPS.find(p=>p.car!==undefined);const u=(car.u0+car.u1)/2,v=car.v1+12;hero.x=X(u,v);hero.y=Y(u,v);hero.st=0;hero.dir=3;for(let i=0;i<20;i++)fight(.05);const c=P.cover&&P.cover.map(x=>+x.toFixed(2)),t=f=>{let n=0;for(let i=0;i<4000;i++){P.hp=9e9;P.sh=0;hitHero(f,10);if(P.hp<9e9)n++}return n/4000};const r=[c,'front',t({u,v:v-100}),'back',t({u,v:v+100})];P.hp=maxHp();pops=[];return r})()"""))
    g.evaluate("pops=[]"); g.wait_for_timeout(500); g.screenshot(path='v1.jpg',type='jpeg')
    g.evaluate("window.q=PROPS.find(p=>p.prop===6||p.prop===5||p.prop===12);hero.x=X(q.u,q.v1+13);hero.y=Y(q.u,q.v1+13);hero.dir=3"); g.wait_for_timeout(700); g.screenshot(path='v2.jpg',type='jpeg'); print('crate cover',g.evaluate('!!P.cover'),g.evaluate("(()=>{P.on=true;P.lunge=.2;fight(.01);P.on=false;return !P.cover})()"))
    g.evaluate("hero.x=X(1300,560);hero.y=Y(1300,560);keys.a=1;keys.shift=1"); g.wait_for_timeout(1100); g.screenshot(path='v3.jpg',type='jpeg'); g.evaluate("keys.a=0;keys.shift=0")
    # drones shoot, and are fightable
    g.reload(); g.wait_for_function('window.ready',timeout=60000); print('drone fight',g.evaluate("""(()=>{foes=foes.filter(f=>f.kind==='drone').slice(0,2);const f=foes[0];let hx0,hy0;for(let i=0;i<900;i++){const r=90+i*.2,u=f.hu+Math.cos(i*2.4)*r,v=f.hv+Math.sin(i*2.4)*r;if(!blocked(X(u,v),Y(u,v))){hero.x=X(u,v);hero.y=Y(u,v);break}}P.hp=maxHp();P.sh=maxSh();P.on=true;let t=0;while(t<40&&P.hp>0&&foes.some(f=>!f.dead)){fight(.033);t+=.033}P.on=false;return[t.toFixed(1),P.hp,P.sh]})()"""))
    print(er); b.close()
from PIL import Image
o=Image.new('RGB',(1500,560))
for i in range(3): o.paste(Image.open(f'v{i+1}.jpg').crop((900,250,1640,1090)).resize((495,560)),(i*500,0))
o.save('tv.jpg')
