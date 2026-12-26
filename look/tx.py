from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=3); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); g.evaluate("window.raf=requestAnimationFrame;window.requestAnimationFrame=()=>0"); g.wait_for_timeout(100)
    g.evaluate("window.run=s=>{for(let i=0;i<s*50;i++)fight(.02);draw(performance.now())};foes=foes.filter(f=>f.kind==='stray').slice(0,2);foes.forEach((f,i)=>Object.assign(f,{u:stash[0].u-40,v:stash[0].v+i*30,hu:stash[0].u-40,hv:stash[0].v+i*30,cd:99,stun:99}));hero.x=X(stash[0].u,stash[0].v);hero.y=Y(stash[0].u,stash[0].v);P.cd[3]=20")
    g.evaluate("run(2.5)"); g.screenshot(path='x1.jpg',type='jpeg'); print('2.5s: carrying',g.evaluate("[sack.carry||0,AB[3].n]")); g.evaluate("hero.st=1;run(.1);hero.st=0"); print('moving resets',g.evaluate("P.lift")); g.evaluate("run(4.8)"); print('4.8s',g.evaluate("[sack.carry||0]")); g.evaluate("run(.4)"); print('5.2s',g.evaluate("[sack.carry,AB[3].n,P.cd[3]]")); g.screenshot(path='x2.jpg',type='jpeg')
    r=g.evaluate("(()=>{const r=document.getElementById('drop').getBoundingClientRect();return[r.x+26,r.y+26,r.top,r.right]})()"); g.mouse.click(r[0],r[1]); g.evaluate("run(3)"); print('dropped, 3s later: ult',g.evaluate("[AB[3].n,document.getElementById('a3').textContent,sack.carry,sack.floor.length,P.lift]")); g.evaluate("run(2.2)"); print('5.2s later',g.evaluate("[AB[3].n,+P.cd[3].toFixed(1)]"))
    g.evaluate("hero.x=X(stash[0].u+80,stash[0].v);hero.y=Y(stash[0].u+80,stash[0].v);run(.1);hero.x=X(sack.floor[0].u,sack.floor[0].v);hero.y=Y(sack.floor[0].u,sack.floor[0].v);run(5.2)"); print('picked up again',g.evaluate("[sack.carry,sack.floor.length]"))
    g.evaluate("fire(3,-1,0,1);run(1)"); g.screenshot(path='x3.jpg',type='jpeg'); print('planted',g.evaluate("[bombs.length,AB[3].n]")); hp=g.evaluate("foes.map(f=>f.hp)"); g.evaluate("run(2.1)"); print('boom',hp,g.evaluate("[foes.map(f=>f.hp),P.hp,maxHp()]")); g.evaluate("run(.05)"); g.screenshot(path='x4.jpg',type='jpeg')
    g.evaluate("sack.carry=1;loadout();hero.x=X(1470,540);hero.y=Y(1470,540);window.requestAnimationFrame=raf;requestAnimationFrame(loop)"); g.evaluate("keys.d=1;keys.s=1"); g.wait_for_timeout(2500); print('Uptown gate',g.evaluate("[location.href.slice(-10),uv(hero.x,hero.y)[0]|0]")); g.evaluate("dropCharge()"); g.wait_for_function("location.href.includes('look')",timeout=8000); g.wait_for_function('window.ready',timeout=60000); print('through after dropping',g.evaluate("[AB[3].n,sack.floor.length]"))
    print(er); b.close()
from PIL import Image
o=Image.new('RGB',(1700,800))
for i in range(4): o.paste(Image.open(f'x{i+1}.jpg').resize((844,390)),((i%2)*850,(i//2)*400))
o.save('tx.jpg')
