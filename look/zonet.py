# black zone blockout: loads, safe zone in the middle, both ways in reach it, docks leads there and back
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e))); J=g.evaluate
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); g.wait_for_timeout(800)
    print('mobs',J('foes.length'),'| start danger',J('danger(...hu())'),'| searchable',J("spots.filter(s=>['car','bin','box'].includes(s.kind)).length"))
    g.screenshot(path='zone_start.jpg')
    reach="""(([su,sv,tu,tv])=>{const st=16,key=(a,b)=>a+','+b,seen=new Set([key(su,sv)]),q=[[su,sv]];while(q.length){const[a,b]=q.shift();if(Math.hypot(a-tu,b-tv)<30)return true;for(const[x,y]of[[st,0],[-st,0],[0,st],[0,-st]]){const c=a+x,d=b+y;if(c<0||d<0||c>2400||d>2400||seen.has(key(c,d))||blocked(X(c,d),Y(c,d)))continue;seen.add(key(c,d));q.push([c,d])}}return false})"""
    for n,a in(('way A to centre',[2200,1150,1150,1150]),('way B to centre',[1150,2200,1150,1150]),('centre to penthouse',[1150,1150,400,540]),('centre to bench',[1150,1150,1040,1000])): print(n,J(reach,a))
    J("hero.x=X(1150,1150);hero.y=Y(1150,1150)"); g.wait_for_timeout(800); print('centre:',g.inner_text('#area'),J('danger(...hu())')); g.screenshot(path='zone_safe.jpg')
    J("foes.forEach(f=>f.dead=999);hero.x=X(2283,1150);hero.y=Y(2283,1150)"); g.wait_for_url('**/docks.html',timeout=30000); g.wait_for_function('window.ready',timeout=60000); print('way out goes to docks')
    print('docks entrance open',J(reach,[1420,540,1470,1000])); J("hero.x=X(1487,1000);hero.y=Y(1487,1000)"); g.wait_for_url('**/zone.html',timeout=30000); print('docks leads to black zone')
    print(er); b.close()
