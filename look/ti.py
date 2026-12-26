from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=3); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000)
    g.evaluate("""window.raf=requestAnimationFrame;window.requestAnimationFrame=()=>0;const f=foes.find(f=>f.kind==='stray');foes=[f,foes.find(f=>f.kind==='drone')];f.u=1300;f.v=560;f.hu=1300;f.hv=560;foes[1].u=1300;foes[1].v=600;hero.x=X(1332,560);hero.y=Y(1332,560);hero.dir=5;P.fx=-1;P.fy=0;f.mad=1;f.cd=9;foes[1].cd=9"""); g.wait_for_timeout(150)
    print(g.evaluate("(()=>{const a=foes[0].u;strike(foes[0],16);P.lunge=.18;draw(1000);return['push',a-foes[0].u,'pause',P.stop]})()")); g.screenshot(path='i1.jpg',type='jpeg')
    print(g.evaluate("(()=>{for(let i=0;i<4;i++)fight(.016);draw(1060);return[P.stop,foes[0].flash]})()")); g.screenshot(path='i2.jpg',type='jpeg')
    g.evaluate("foes[1].hp=99;strike(foes[1],40);draw(1100)"); g.screenshot(path='i3.jpg',type='jpeg'); print(er); b.close()
from PIL import Image
o=Image.new('RGB',(1500,500))
for i in range(3): o.paste(Image.open(f'i{i+1}.jpg').crop((930,300,1630,1000)).resize((500,500)),(i*500,0))
o.save('ti.jpg')
