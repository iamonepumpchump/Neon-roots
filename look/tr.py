from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for name,w,h in(('l',844,390),('p',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=3); g.on('pageerror',lambda e:er.append(str(e)[:300]))
        g.goto('file:///home/claude/neon-roots/raid.html')
        try: g.wait_for_function('window.ready',timeout=20000)
        except Exception: print(er); raise
        g.wait_for_timeout(300); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(80); g.evaluate("reset();window.to=T=>{while(S<T)scene(.02);draw(S*1000)}")
        for i,t in enumerate((2.5,7,9.12,12.6,15.46,18.35,22.25,26.4,31.75,37.25,41.5,45.5)):
            g.evaluate(f"to({t})"); g.wait_for_timeout(200); g.screenshot(path=f'r{name}{i}.jpg',type='jpeg')
        print(name,'errors',er); g.evaluate("to(48.9);scene(.2)"); print('loops',g.evaluate('S'),'ms',g.evaluate("(()=>{const a=performance.now();for(let i=0;i<60;i++){scene(.016);draw(i*16)}g.getImageData(0,0,1,1);return(performance.now()-a)/60})()"))
    b.close()
from PIL import Image
o=Image.new('RGB',(1700,2360))
for i in range(12): o.paste(Image.open(f'rl{i}.jpg').resize((844,390)),((i%2)*850,(i//2)*393))
o.save('trl.jpg')
o=Image.new('RGB',(1600,860))
for j,i in enumerate((2,4,6,8)): o.paste(Image.open(f'rp{i}.jpg').resize((390,844)),(j*400,0))
o.save('trp.jpg')
