from playwright.sync_api import sync_playwright
U='file:///home/claude/neon-roots/'
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=3,has_touch=True); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    # an old save, from before colors existed, must carry over
    g.add_init_script("""if(!localStorage.seeded){localStorage.seeded=1;localStorage.setItem('nrlook1',JSON.stringify({scrap:200,chips:60,credits:5,junk:9,dry:0,fish:0,weed:0,cut:0,broth:0,data:90,gdry:0,gear:{bow:2,riot:1},known:{pipe:1},cards:{green:1,blue:0,red:0},eq:{weapon:'cutter',chest:'vest',boots:'shoes',head:'hood'},lv:3,xp:10,bank:{scrap:4},hp:200}))}""")
    g.goto(U+'docks.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(400)
    print('carried over',g.evaluate("[sack.eq,sack.gear,sack.band,sack.pack,sack.lv,maxHp(),maxSh(),P.sh]"))
    print('rolls',g.evaluate("[0,1,2,3].map(r=>{const s=new Set(),m=new Set();for(let i=0;i<3000;i++){const x=info(roll('bow',r));s.add(x.sh);m.add(x.mods)}return[[...s].sort(),[...m].sort()]})"))
    print('full outfit % of health',g.evaluate("(()=>{const e=sack.eq,o=[];for(const s of[1.5,2.5,3,3.5,4,4.5]){sack.eq=Object.fromEntries(SLOTS.map(k=>[k,info(e[k]).id+'|0|'+s+'|1']));o.push(+(100*maxSh()/maxHp()).toFixed(1))}sack.eq=e;return o})()"))
    q="hero.x=X(1422,540);hero.y=Y(1422,540);foes.forEach(f=>f.live=0);foes.length=0;"
    print('hit 30 with 20 shield',g.evaluate(q+"P.hp=maxHp();P.sh=20;wound(30);[maxHp()-P.hp,P.sh]"))
    print('no healing by itself out here',g.evaluate("P.hp=100;P.sh=5;for(let i=0;i<400;i++)fight(.05);[P.hp,P.sh]"))
    g.tap('#med0'); g.wait_for_timeout(900); g.evaluate("toast('+1 junk','#8d8d99');toast('+2 tech data','#b48cff');toast('Found: Blue Nail Bow','#4f9bff')"); g.wait_for_timeout(100); g.screenshot(path='g1.jpg',type='jpeg')
    print('after using both',g.evaluate("const mid=[P.hp,sack.band];for(let i=0;i<70;i++)fight(.05);useMed('pack');for(let i=0;i<20;i++)fight(.05);useMed('pack');const c=[P.use,sack.pack];useMed('pack');P.on=true;fight(.05);P.on=false;c.push(P.use,sack.pack);useMed('pack');for(let i=0;i<60;i++)fight(.05);[mid,'cancelled',c,'end',P.hp,P.sh,maxHp(),maxSh(),sack.band,sack.pack]"))
    print('buttons',g.evaluate("""['med0','med1','use','a2','a3','a5','day','cancel'].map(i=>{const e=document.getElementById(i),d=e.style.display;if(i==='use'||i==='cancel')e.style.display='flex';const r=e.getBoundingClientRect();e.style.display=d;return[i,r.left|0,r.top|0,r.right|0,r.bottom|0]})"""))
    g.evaluate("location.href='look.html'"); g.wait_for_function("location.href.includes('look')&&window.ready",timeout=60000); g.evaluate("P.hp=50;P.sh=0;hero.x=X(-46,426);hero.y=Y(-46,426);hero.st=0"); g.wait_for_timeout(3000); print('uptown refills',g.evaluate('[P.hp,P.sh]'))
    g.evaluate("holding=true"); g.wait_for_timeout(700); g.screenshot(path='g2.jpg',type='jpeg')
    R=lambda n,bt:g.click(f'#list .row:has-text("{n}") button:has-text("{bt}")')
    R('Riot Vest','Wear'); print('wear',g.evaluate('[sack.eq.chest,maxHp()]'))
    r0=g.evaluate('[sack.scrap,sack.chips,sack.junk]'); R('Street Pipe','Purple'); R('Bandages','Make'); R('Energy packs','Make'); print('craft',r0,g.evaluate('[sack.scrap,sack.chips,sack.junk,Object.keys(sack.gear),sack.band,sack.pack]'))
    g.evaluate("document.getElementById('list').scrollTop=0"); g.click('#list .row:has-text("Purple Street Pipe") button'); g.wait_for_timeout(200); g.screenshot(path='g3.jpg',type='jpeg'); print('worn',g.evaluate('sack.eq.weapon'))
    g.evaluate("document.getElementById('list').scrollTop=9999"); g.set_viewport_size({'width':390,'height':844}); g.wait_for_timeout(300); g.screenshot(path='g4.jpg',type='jpeg'); g.evaluate("[...document.querySelectorAll('.sec')].pop().scrollIntoView()"); g.screenshot(path='g5.jpg',type='jpeg'); g.click('#shut'); g.wait_for_timeout(2500); g.screenshot(path='g6.jpg',type='jpeg')
    print(er); b.close()
from PIL import Image
o=Image.new('RGB',(1700,1660))
for i,(x,y) in enumerate([(0,0),(850,0),(0,400)]): o.paste(Image.open(f'g{i+1}.jpg').resize((844,390)),(x,y))
for i in range(3): o.paste(Image.open(f'g{i+4}.jpg').resize((390,844)),(i*400,810))
o.save('tg.jpg')
