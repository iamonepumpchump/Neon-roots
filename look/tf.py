from playwright.sync_api import sync_playwright
import math
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=3); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else 0)
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000)
    # sounds: render each one offline and check it is audible and never clips
    print(g.evaluate("""(async()=>{const r={};for(const k in VOICES){const C=new OfflineAudioContext(1,44100*.7|0,44100),S=rig(C);VOICES[k](S,.01,1);const d=(await C.startRendering()).getChannelData(0);let m=0,e=0,last=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m)m=v;e+=v*v;if(v>.01)last=i}r[k]=[+m.toFixed(2),(last/44.1|0)+'ms']}return r})()"""))
    g.evaluate("""window.requestAnimationFrame=()=>0;window.go=(n,dt=.016)=>{for(let i=0;i<n;i++){const s=!(P.stop>0&&P.on);if(s)step(dt);fight(dt)}draw(window.NOW=(window.NOW||1000)+n*dt*1000)};
      sack.eq.weapon='pipe|0|1.5|1';loadout();foes=foes.filter(f=>f.kind==='stray').slice(0,2);let u0=1300,v0=560;for(const[i,f]of foes.entries())Object.assign(f,{u:u0-34,v:v0+(i?70:0),hu:u0-34,hv:v0+(i?70:0),mad:1,cd:9,hp:i?500:62,max:62});hero.x=X(u0,v0);hero.y=Y(u0,v0);hero.st=0;P.hp=maxHp()"""); g.wait_for_timeout(150)
    shots=[]
    def s(n): g.screenshot(path=f'f{n}.jpg',type='jpeg')
    g.evaluate("P.on=true;target=foes[0];go(3)"); s(1); g.evaluate("go(5)"); s(2)
    g.evaluate("for(let i=0;i<90&&P.combo!==2;i++)go(1);go(2)"); s(3); print('third hit',g.evaluate("[P.combo,foes[0].hp,foes[0].stun>0]"))
    g.evaluate("for(let i=0;i<200&&!foes[0].dead;i++)go(1);go(14)"); s(4); print('down',g.evaluate("[foes[0].dead>0,foes[0].gone,bits.length]")); g.evaluate("go(16)"); s(5)
    g.evaluate("P.on=false;P.sh=0;foes[1].mad=0;wound(20);go(1)"); s(6)
    print('ms',g.evaluate("(()=>{const a=performance.now();for(let i=0;i<60;i++){if(i%6==0)spray(1300,560,30,1,0,20,'metal');fly(.016);draw(i*16)}g.getImageData(0,0,1,1);return (performance.now()-a)/60})()"),er); b.close()
from PIL import Image
o=Image.new('RGB',(1500,1000))
for i in range(6): o.paste(Image.open(f'f{i+1}.jpg').crop((916,235,1616,935)).resize((498,498)),((i%3)*500,(i//3)*500))
o.save('tf.jpg')
