# jumping onto hanging floors, and the outlines that show where you can jump
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for n,vp in(('land',(844,390)),('port',(390,844))):
        g=b.new_page(viewport={'width':vp[0],'height':vp[1]}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(400)
        I=lambda s:g.evaluate('s=>inBase(s)',s)
        g.click('#sample'); g.click('#modes [data-m=walk]'); g.wait_for_timeout(100)
        I("window.at2=(f,i,j)=>{fl=f;heroZ=f*LV;hs=null;drop=null;climb=null;st=null;hero.st=0;hero.x=X(U0+i*S,V0+j*S);hero.y=Y(U0+i*S,V0+j*S);tickBase(.02,0)}")
        # one floor piece hanging out past the south wall, nothing under it
        I("delete B.t[1]['6,1'];B.t[1]['2,6']={k:'up'};B.t[1]['2,7']={k:'up'};rebuild()")
        for name,i,j in(('beside',3.5,7.5),('under',2.5,7.5),('hole',6.5,1.5),('far',4,12)):
            I(f"at2(0,{i},{j})"); g.wait_for_timeout(500)
            shown=g.is_visible('#use'); marks=len(I("jumpMarks()"))
            g.screenshot(path=f'g_{n}_{name}.jpg')
            lev=None
            if shown: g.click('#use'); g.wait_for_timeout(1000); lev=I('fl')
            print(n,name,'button',shown,'outlines',marks,'landed on',lev)
        g.close()
    print(er); b.close()
