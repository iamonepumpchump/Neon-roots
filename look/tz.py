from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(**{**p.devices['iPhone 13'],'default_browser_type':None} if 0 else {k:v for k,v in p.devices['iPhone 13'].items() if k!='default_browser_type'}); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    for page in('docks','look'):
        g.goto(f'file:///home/claude/neon-roots/{page}.html'); g.wait_for_function('window.ready',timeout=60000)
        k0=g.evaluate('K'); s=c.new_cdp_session(g)
        for sel in['#atk','#a0','#a3','#c']:
            r=g.evaluate(f"(()=>{{const r=document.querySelector('{sel}').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}})()")
            for _ in range(5): g.touchscreen.tap(*r)
        print(page,'scale',g.evaluate('visualViewport.scale'),'K',k0,g.evaluate('K'))
        s.send('Input.synthesizePinchGesture',{'x':150,'y':300,'scaleFactor':2.5}); g.wait_for_timeout(300); print('after pinch',g.evaluate('visualViewport.scale'),g.evaluate('K'))
        z=g.locator('button',has_text='Zoom'); 
        z.tap(); print('one tap K',g.evaluate('K')); z.tap(); print('second fast tap K',g.evaluate('K'))
        d=g.locator('button',has_text='Day'); d.tap(); print('day label works',g.evaluate('night'))
    print(g.evaluate("""['touchend'].map(t=>{const o=[];for(const s of['#atk','#c','#day'])for(let i=0;i<2;i++){const e=new Event(t,{bubbles:true,cancelable:true});document.querySelector(s).dispatchEvent(e);o.push(s+':'+e.defaultPrevented)}return o})"""),er); b.close()
