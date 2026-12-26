from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=3); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready',timeout=60000); g.evaluate("Object.assign(sack,{scrap:60,chips:30,junk:20});hero.x=X(-46,426);hero.y=Y(-46,426)"); g.wait_for_timeout(300); g.evaluate("holding=true"); g.wait_for_timeout(700)
    R=lambda n,bt:g.locator(f'#list .row',has_text=n).locator('button',has_text=bt).first.click()
    R('Ghost','Make'); R('Grenades','Make 2'); R('Stims','Make'); print('made',g.evaluate('[sack.ghost,sack.gren,sack.stim,sack.scrap,sack.chips,sack.junk]'))
    print('start',g.evaluate('AB.map(a=>a.n)')); R('Side button 1','Use Focus') if 0 else None
    g.evaluate("[...document.querySelectorAll('#list .row')].find(r=>r.querySelector('b').textContent.startsWith('Tool slot')).querySelector('button').click()")
    for row,want in(('Side button 1','boots'),('Side button 2','ghost')):
        for _ in range(6):
            if g.evaluate(f"sack.side[{int(row[-1])-1}]")==want: break
            g.evaluate("n=>[...document.querySelectorAll('#list .row')].find(r=>r.querySelector('b').textContent.startsWith(n)).querySelector('button').click()",row)
    print('chosen',g.evaluate('[sack.side,AB.map(a=>a.n)]')); g.evaluate("[...document.querySelectorAll('.sec')].find(e=>e.textContent==='Your buttons').scrollIntoView()"); g.screenshot(path='s1.jpg',type='jpeg'); g.click('#shut'); g.wait_for_timeout(2300)
    g.evaluate("location.href='docks.html'"); g.wait_for_function("location.href.includes('docks')&&window.ready",timeout=60000); print('kept after travel',g.evaluate('AB.map(a=>a.n)'))
    g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(100); g.evaluate("window.run=s=>{for(let i=0;i<s*50;i++)fight(.02);draw(performance.now())};foes=foes.filter(f=>f.kind==='stray').slice(0,2);foes.forEach((f,i)=>Object.assign(f,{u:1290,v:545+i*30,hu:1290,hv:545+i*30,cd:99,stun:99,hp:200,max:200}));hero.x=X(1400,540);hero.y=Y(1400,540);P.hp=100;P.sh=0")
    print('stim',g.evaluate("(()=>{const n=sack.stim;quick(2);return[P.hp,n,sack.stim,P.cd[2]]})()"))
    g.evaluate("sack.extra='gren';loadout();P.cd[2]=0;quick(2);run(.25)"); g.screenshot(path='s2.jpg',type='jpeg'); g.evaluate("run(.5)"); print('grenade',g.evaluate('[foes.map(f=>f.hp),sack.gren]')); print('ghost',g.evaluate("(()=>{quick(5);return P.speed})()"))
    print('bandage',g.evaluate("(()=>{P.hp=100;const o=[];useMed('band');run(2.9);o.push(P.hp);run(.2);o.push(+P.hp.toFixed());run(3);o.push(+P.hp.toFixed());P.on=true;run(.1);P.on=false;run(4);o.push(+P.hp.toFixed(),sack.band);return o})()"))
    print('energy',g.evaluate("(()=>{P.sh=0;const o=[];useMed('pack');run(2.6);o.push(+P.sh.toFixed());run(5.2);o.push(+P.sh.toFixed(),maxSh());return o})()")); print('no stims',g.evaluate("(()=>{sack.extra='stim';loadout();sack.stim=0;P.cd[2]=0;P.hp=50;quick(2);return[P.hp,P.cd[2]]})()"))
    print(er); b.close()
from PIL import Image
o=Image.new('RGB',(1700,390))
for i in range(2): o.paste(Image.open(f's{i+1}.jpg').resize((844,390)),(i*850,0))
o.save('ts.jpg')
