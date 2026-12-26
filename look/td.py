from playwright.sync_api import sync_playwright
import base64
JS=open('tb.py').read().split("JS='''")[1].split("'''")[0]
def reach(pts,s0): return JS.split("const pts=")[0].split("const st=6")[0]+"const st=6"+JS.split("const st=6")[1].split("const pts=")[0].replace('s0=[222,120]','s0='+s0)+"const pts="+pts+";for(const n in pts)if(!near(...pts[n]))out.push('unreachable '+n);return {bad:out,checked:Object.keys(pts).length,tiles:seen.size}}"
LOOT='''()=>{const bad=[];let n=0;for(const s of spots){let ok=false;for(let a=0;a<64&&!ok;a++){for(const ex of[16,26,34]){const r=(s.u1-s.u0)/2+ex,q=(s.v1-s.v0)/2+ex,u=s.u+Math.cos(a/64*6.283)*r,v=s.v+Math.sin(a/64*6.283)*q;if(blocked(X(u,v),Y(u,v)))continue;hero.x=X(u,v);hero.y=Y(u,v);hero.st=0;aim=null;const t=performance.now();search(.01,t);if(aim!==s)continue;const j=JSON.stringify(sack);for(let k=0;k<60&&aim===s&&!(s.empty>t)&&(s.kind!=='process'||hunt>=0&&k<20);k++){holding=true;search(.1,t)}ok=s.empty>t||s.kind==='process';if(ok)break}}if(ok)n++;else bad.push([s.kind,s.u,s.v])}return{used:n,of:spots.length,bad,sack:JSON.stringify(sack)}}'''
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=3); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    U='file:///home/claude/neon-roots/'
    g.goto(U+'docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(700)
    print('docks',g.evaluate(reach("{proc:[235,238],ware:[1200,266],bridgeN:[490,340],bridgeS:[490,770],boss:[300,945],nw:[30,280],sw:[40,1070],se:[1470,1070],ne:[1480,30],gate:[1480,540],south:[700,1080]}","[1422,540]")),er,g.evaluate('spots.length'))
    print('ms/frame',g.evaluate('(()=>{const a=performance.now();for(let i=0;i<20;i++){live(.016);draw(i*16)}g.getImageData(0,0,1,1);return (performance.now()-a)/20})()'))
    print('walk on water?',g.evaluate("[[200,500],[700,500],[-50,400],[300,1130],[500,1130]].map(([u,v])=>blocked(X(u,v),Y(u,v)))"))
    print('uses',g.evaluate(LOOT))
    def shot(n,u,v,ex='',w=1000):
        g.evaluate(f"hero.x=X({u},{v});hero.y=Y({u},{v});{ex}"); g.wait_for_timeout(w); g.screenshot(path=n,type='jpeg')
    g.evaluate("sack.fish=6;sack.weed=2;sack.junk=3;showBag();spots.forEach(s=>s.empty=0)")
    shot('d1.jpg',1400,540); shot('d2.jpg',490,560); shot('d3.jpg',235,246); shot('d4.jpg',640,318); shot('d5.jpg',300,945)
    g.evaluate("document.getElementById('day').click()"); shot('d6.jpg',900,820); g.evaluate("document.getElementById('day').click()")
    # exit to uptown and back
    g.evaluate("hero.x=X(1478,540);hero.y=Y(1478,540);keys.d=1;keys.s=1"); g.wait_for_timeout(1500); print('dbg',er,g.evaluate("[location.href.slice(-14),...uv(hero.x,hero.y),typeof leaving==='undefined'?0:leaving,JSON.stringify(keys),st,document.hasFocus()]")); g.wait_for_function("location.href.includes('look.html')",timeout=9000); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(400)
    print('arrived uptown',g.evaluate('uv(hero.x,hero.y)'),'bag kept',g.evaluate('sack.cut+sack.fish'))
    # workbench: research, craft and study all charge correctly
    g.evaluate("hero.x=X(-46,426);hero.y=Y(-46,426);hero.st=0;sack.data=60;sack.scrap=40;sack.chips=20;sack.known={};sack.gear={'bow|1|2.7|3':1};showBag()"); g.wait_for_timeout(300); print('button',g.inner_text('#use')); g.evaluate("holding=true"); g.wait_for_timeout(900)
    g.screenshot(path='d8.jpg',type='jpeg'); g.click('#list .row:has-text("Street Pipe") button:has-text("Research")'); a=g.evaluate("[sack.data,!!sack.known.pipe]"); g.click('#list .row:has-text("Street Pipe") button:has-text("Blue")'); b2=g.evaluate("[sack.scrap,sack.chips,Object.keys(sack.gear)]"); g.click('#list .row:has-text("Nail Bow") button:has-text("Study")'); print('research',a,'craft',b2,'study',g.evaluate("[sack.data,Object.keys(sack.gear),!!sack.known.bow]"))
    g.set_viewport_size({'width':390,'height':844}); g.wait_for_timeout(500); g.screenshot(path='d9.jpg',type='jpeg'); g.click('#shut'); g.set_viewport_size({'width':844,'height':390})
    g.evaluate("hero.x=X(-426,223);hero.y=Y(-426,223);keys.a=1;keys.w=1"); g.wait_for_function("location.href.includes('docks.html')",timeout=20000); g.wait_for_function('window.ready',timeout=60000); print('arrived docks',g.evaluate('uv(hero.x,hero.y)'),er)
    g.evaluate("size=()=>{};K=1;vw=3300;vh=2020;cv.width=dk.width=emc.width=vw;cv.height=dk.height=emc.height=vh;hero.x=X(1400,540);hero.y=Y(1400,540)"); g.wait_for_timeout(1500)
    open('d7.png','wb').write(base64.b64decode(g.evaluate("(draw(0),cv.toDataURL('image/png'))").split(',')[1])); print(er); b.close()
from PIL import Image
im=Image.open('d7.png').convert('RGB'); im.resize((1980,1212),Image.LANCZOS).save('d7.jpg')
o=Image.new('RGB',(1700,1200))
for i in range(6): o.paste(Image.open(f'd{i+1}.jpg').resize((844,390)),((i%2)*856,(i//2)*400))
o.save('td.jpg')
