from playwright.sync_api import sync_playwright
from PIL import Image
T=[(3,6.4,11.1,16.5,18.6,22.35,25,29,31.1),(5.7,9.9,12.7,15,17.2,19.7,23,28,33.2),(12,17,19.9,23.7,27,31.3,34,36.6,46.2)]
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for name,w,h in(('l',844,390),('p',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2); g.on('pageerror',lambda e:er.append(str(e)[:400]))
        g.goto('file:///home/claude/neon-roots/upstairs.html')
        try: g.wait_for_function('window.ready',timeout=20000)
        except Exception: print(er); raise
        g.wait_for_timeout(300); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(80)
        for e in range(3):
            g.evaluate("e=>inUp('start2('+e+')')",e); ims=[]
            for t in T[e]:
                g.evaluate(f"inUp('while(S2<{t}&&!ended)scene2(.02);for(let i=0;i<12;i++)draw(S2*1000)')"); g.wait_for_timeout(180); g.screenshot(path='u.jpg',type='jpeg'); ims.append(Image.open('u.jpg').copy())
            W,H=(660,305) if name=='l' else (300,649); n=3 if name=='l' else 9
            o=Image.new('RGB',(W*n,H*(9//n)))
            for i,m in enumerate(ims): o.paste(m.resize((W-4,H-4)),(i%n*W,i//n*H))
            o.save(f'tu{name}{e}.jpg')
        print(name,er,'ms',g.evaluate("inUp('start2(0);while(S2<15)scene2(.02);(()=>{const a=performance.now();for(let i=0;i<60;i++){scene2(.016);draw(i*16)}g.getImageData(0,0,1,1);return(performance.now()-a)/60})()')"),g.evaluate("localStorage.getItem('nrbase1')"))
    b.close()
