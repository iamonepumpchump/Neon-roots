# the green card room: locked door, keycard, mobs and elite, three boxes, reset
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,vp in(('land',(844,390)),('port',(390,844))):
        g=b.new_page(viewport={'width':vp[0],'height':vp[1]}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready&&!!room',timeout=60000)
        J=g.evaluate; at=lambda u,v:J(f"hero.x=X({u},{v});hero.y=Y({u},{v})")
        J("podWait=1e9;setInterval(()=>{P.hp=maxHp();P.sh=maxSh()},100)")
        at(436,224); g.wait_for_timeout(900); g.screenshot(path=f'room_{n}_locked.jpg')
        print(n,'cards',J('sack.cards.green'),'| button',g.inner_text('#use'),'| door blocks',J('blocked(X(436,206),Y(436,206))'),'| elite',J("foes.filter(f=>f.room).map(f=>f.n).join()"))
        g.hover('#use'); g.mouse.down(); g.wait_for_function("room.lock.empty>0",timeout=20000); g.mouse.up()
        print(n,'unlocked, cards',J('sack.cards.green'),'| door blocks',J('blocked(X(436,206),Y(436,206))'),'| closet gap blocks',J('blocked(X(526,157),Y(526,157))'))
        at(430,160); g.wait_for_timeout(1500); g.screenshot(path=f'room_{n}_in.jpg'); print(n,'inside',J('window.inRoom'),'| mobs angry',J("foes.filter(f=>f.room&&f.mad).length"))
        J("foes.filter(f=>f.room).forEach(f=>{f.dead=1;f.gone=0})"); g.wait_for_timeout(500)
        for i,(u,v)in enumerate([(392,180),(500,92),(564,153)]):
            at(u,v); g.wait_for_timeout(500); g.hover('#use'); g.mouse.down(); g.wait_for_function(f"room.boxes[{i}].empty>0",timeout=20000); g.mouse.up()
        print(n,'research',J('sack.research'),'| gear',J('JSON.stringify(sack.gear)'))
        g.screenshot(path=f'room_{n}_closet.jpg')
        J("room.until=Date.now()-1"); at(436,400); g.wait_for_timeout(800); print(n,'reset: door blocks',J('blocked(X(436,206),Y(436,206))'),'| mobs',J('foes.filter(f=>f.room).length'),'| boxes full',J('room.boxes.every(b=>!b.empty)'))
        g.close()
    print(er); b.close()
