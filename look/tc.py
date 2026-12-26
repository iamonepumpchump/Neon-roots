from playwright.sync_api import sync_playwright
U='file:///home/claude/neon-roots/'
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=3,has_touch=True); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto(U+'docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
    print('bad camps',g.evaluate("foes.filter(f=>!danger(f.hu,f.hv)||(!KINDS[f.kind].air&&blocked(X(f.hu,f.hv),Y(f.hu,f.hv)))).map(f=>[f.kind,f.hu,f.hv])"), 'props',g.evaluate("[DRONE.width,DRONE.height,PACK.width,PACK.height]"))
    print('layout',g.evaluate("['atk','a0','a1','a2','a3','a4','a5','use'].map(i=>{const e=document.getElementById(i),d=e.style.display;if(i==='use')e.style.display='flex';const r=e.getBoundingClientRect();e.style.display=d;return [i,innerWidth-r.right,innerHeight-r.bottom,r.width]})"))
    put=lambda u,v:g.evaluate(f"hero.x=X({u},{v});hero.y=Y({u},{v});hero.st=0;P.hp=maxHp()")
    g.add_init_script('window.free=(a,b)=>{for(let i=0;i<900;i++){const r=70+i*.3,u=a+Math.cos(i*2.4)*r,v=b+Math.sin(i*2.4)*r;if(!blocked(X(u,v),Y(u,v)))return[u,v]}}')
    g.evaluate('window.free=(a,b)=>{for(let i=0;i<900;i++){const r=70+i*.3,u=a+Math.cos(i*2.4)*r,v=b+Math.sin(i*2.4)*r;if(!blocked(X(u,v),Y(u,v)))return[u,v]}}')
    spot=lambda a,b:put(*g.evaluate(f'free({a},{b})'))
    # light off halves notice range
    print('notice',g.evaluate("""(()=>{const r={};for(const L of[true,false]){lit=L;night=true;let far=0;for(let d=1;d<9;d+=.25){foes.forEach(f=>{f.mad=0;f.look=0;f.u=f.hu;f.v=f.hv;f.dead=0});const f=foes.find(f=>f.kind==='stray'&&f.lv===1);hero.x=X(f.hu+d*T,f.hv);hero.y=Y(f.hu+d*T,f.hv);fight(.001);if(f.mad)far=d}r[L]=far}lit=true;return r})()"""))
    g.evaluate("foes.forEach(f=>{f.mad=0;f.u=f.hu;f.v=f.hv})")
    # real button: hold attack against the first pack
    spot(850,262); g.wait_for_timeout(300); r=g.evaluate("(()=>{const r=atk.getBoundingClientRect();return[r.x+40,r.y+40]})()".replace('atk','document.getElementById("atk")'))
    g.mouse.move(*r); g.mouse.down(); g.wait_for_timeout(900); g.screenshot(path='c1.jpg',type='jpeg'); g.wait_for_timeout(700); g.screenshot(path='c2.jpg',type='jpeg')
    g.wait_for_timeout(6000); g.mouse.up(); print('after 8s attack only: hp',g.evaluate("[P.hp,sack.lv,sack.xp,foes.filter(f=>f.dead).length,sack.data,sack.scrap,sack.junk]"))
    # drag aim a dash, then cancel
    q=g.evaluate("(()=>{const r=document.getElementById('a1').getBoundingClientRect();return[r.x+28,r.y+28]})()")
    x0=g.evaluate("[hero.x,hero.y,P.cd[1]]"); g.evaluate("P.cd.fill(0)"); g.mouse.move(*q); g.mouse.down(); g.mouse.move(q[0]-60,q[1]-20); g.wait_for_timeout(300); g.screenshot(path='c3.jpg',type='jpeg'); g.mouse.up(); print('dash moved',x0,g.evaluate("[hero.x,hero.y,P.cd[1]]"))
    g.evaluate("P.cd.fill(0)"); g.mouse.move(*q); g.mouse.down(); g.mouse.move(790,168); g.wait_for_timeout(100); g.mouse.up(); print('cancel keeps cooldown 0:',g.evaluate("P.cd[1]"),g.evaluate("st"))
    # brute, ultimate
    put(330,930); g.evaluate("P.cd.fill(0);sack.lv=5;P.hp=maxHp()"); g.wait_for_timeout(900); g.evaluate("quick(3);quick(4)"); g.wait_for_timeout(120); g.screenshot(path='c4.jpg',type='jpeg')
    put(1130,455); g.wait_for_timeout(500); g.screenshot(path='c5.jpg',type='jpeg')
    # die, wake in Uptown, come back
    g.evaluate("sack.scrap=12;sack.fish=3;sack.gear={'bow|0|1.5|1':1};sack.bank={scrap:5};foes.forEach(f=>f.mad=0)"); put(420,1050); g.evaluate("wound(9999)"); g.wait_for_timeout(300); g.screenshot(path='c6.jpg',type='jpeg'); print('fell',g.evaluate("[sack.scrap,JSON.stringify(sack.gear),JSON.stringify(sack.body.m),JSON.stringify(sack.eq),sack.bank.scrap]"))
    g.click('#rise'); g.wait_for_function("location.href.includes('look.html')"); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(600); print('woke',g.evaluate("[uv(hero.x,hero.y),blocked(hero.x,hero.y),danger(...uv(hero.x,hero.y)),P.hp,down]")); 
    print('camps',g.evaluate("foes.filter(f=>!danger(f.hu,f.hv)||blocked(X(f.hu,f.hv),Y(f.hu,f.hv))).map(f=>[f.kind,f.hu,f.hv])"))
    g.evaluate("P.on=true"); g.wait_for_timeout(200); g.evaluate("P.on=false;hero.x=X(605,95);hero.y=Y(605,95)"); g.wait_for_timeout(500); g.screenshot(path='c7.jpg',type='jpeg'); print('btn',g.inner_text('#use')); g.evaluate("sack.scrap=4;holding=true"); g.wait_for_timeout(700); g.screenshot(path='c8.jpg',type='jpeg'); g.click('#list button'); print('bank',g.evaluate("[sack.scrap,sack.bank.scrap]")); g.click('#shut')
    g.evaluate("location.href='docks.html'"); g.wait_for_timeout(500); g.wait_for_function('window.ready',timeout=60000); put(420,1052); g.wait_for_timeout(1500); print('reclaimed',g.evaluate("[sack.scrap,JSON.stringify(sack.gear),!!sack.body]"))
    # respawn after 15 s away
    print('respawn',g.evaluate("(()=>{const f=foes[4];put=0;hero.x=X(1422,540);hero.y=Y(1422,540);strike(f,999);const a=f.dead;for(let i=0;i<320;i++)fight(.05);return[a,f.dead,f.hp===f.max]})()"))
    print('ms',g.evaluate("(()=>{hero.x=X(800,262);hero.y=Y(800,262);const a=performance.now();for(let i=0;i<40;i++){P.hp=200;live(.016);fight(.016);draw(i*16)}g.getImageData(0,0,1,1);return (performance.now()-a)/40})()"))
    g.set_viewport_size({'width':390,'height':844}); g.evaluate("P.hp=maxHp()"); spot(850,262); g.wait_for_timeout(700); g.screenshot(path='c9.jpg',type='jpeg')
    # balance: hold attack only vs each pack, by level
    print('balance',g.evaluate("""(()=>{const o=[];for(const[lv,u,v]of[[1,850,262],[2,600,290],[3,200,284],[4,800,1030],[5,300,945]].map(([l,a,b])=>[l,...free(a,b)])){sack.lv=lv;sack.xp=0;foes.forEach(f=>{f.dead=0;f.hp=f.max;f.u=f.hu;f.v=f.hv;f.mad=0});hero.x=X(u,v);hero.y=Y(u,v);P.hp=maxHp();target=null;P.on=true;down=0;let t=0,min=1e9;const die0=die;while(t<40&&P.hp>0){let k=foes.filter(f=>f.mad&&!f.dead).length;fight(.033);t+=.033;min=Math.min(min,P.hp);if(t>4&&!foes.some(f=>f.mad&&!f.dead))break}o.push([lv,'time '+t.toFixed(1),'low '+Math.round(min),'of '+maxHp()]);down=0}return o})()"""))
    print(er); b.close()
from PIL import Image
o=Image.new('RGB',(1700,1600))
for i in range(8): o.paste(Image.open(f'c{i+1}.jpg').resize((844,390)),((i%2)*856,(i//2)*400))
o.save('tc.jpg')
