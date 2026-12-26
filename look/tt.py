from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=3,has_touch=True,is_mobile=True); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200]))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000); s=c.new_cdp_session(g)
    T=lambda t,pts:s.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in pts]})
    # three enemies around the hero: near, screen-left, screen-right
    setup="""(()=>{foes=foes.filter(f=>f.kind==='stray').slice(0,3);window.HX=0;let u0,v0;for(let i=0;i<900;i++){const a=1290+Math.cos(i*2.4)*i*.3,b=560+Math.sin(i*2.4)*i*.3;if([[0,0],[-50,50],[50,-50],[30,30]].every(q=>!blocked(X(a+q[0],b+q[1]),Y(a+q[0],b+q[1])))){u0=a;v0=b;break}}
      hero.x=X(u0,v0);hero.y=Y(u0,v0);[[30,30,'near'],[-50,50,'left'],[50,-50,'right']].forEach(([a,b,n],i)=>{const f=foes[i];Object.assign(f,{u:u0+a,v:v0+b,hu:u0+a,hv:v0+b,name:n,hp:9e3,max:9e3,cd:99,stun:99,dead:0})});manual=target=null})()"""
    for d in (20,32,50,90):
        out=[]
        for dx,dy in((-1,0),(1,0),(0,1)):
            g.evaluate(setup); T('touchStart',[(1,787,323)]); g.wait_for_timeout(60); T('touchMove',[(1,787+dx*d/2,323+dy*d/2)]); T('touchMove',[(1,787+dx*d,min(385,323+dy*d))]); g.wait_for_timeout(120); out.append(g.evaluate("[target&&target.name,manual&&manual.name]"))
            if d==50 and dx==1: g.screenshot(path='t1.jpg',type='jpeg')
            T('touchEnd',[]); g.wait_for_timeout(80); out[-1].append(g.evaluate("[P.on,manual&&manual.name]"))
        print(d,'px left,right,down:',out)
    # while the other thumb is on the joystick
    g.evaluate(setup); T('touchStart',[(0,150,250)]); T('touchMove',[(0,150,238)]); T('touchStart',[(0,150,238),(1,787,323)]); T('touchMove',[(0,150,238),(1,727,323)]); g.wait_for_timeout(120); print('with joystick held',g.evaluate("[target&&target.name,!!st]")); T('touchEnd',[])
    print(er); b.close()
