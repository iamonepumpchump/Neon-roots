# the four container stack bases load, every ground room can be walked to from a door, stairs reach upstairs, and they can be raided
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(800); J=lambda c:g.evaluate('c=>inBase(c)',c)
    for n in 'ABCD':
        g.click(f'#plans button[data-p="{n}"]'); g.wait_for_timeout(300)
        # flood the ground floor tile by tile from outside; doors count as openings
        sealed=J("""(()=>{const seen=new Set(),q=[[-1,0]],blocked=(k)=>B.e[0][k]&&!B.e[0][k].d;while(q.length){const[i,j]=q.pop(),K=i+','+j;if(seen.has(K)||i<-1||j<-1||i>8||j>8)continue;seen.add(K);for(const[x,y,e]of[[1,0,`v,${i+1},${j}`],[-1,0,`v,${i},${j}`],[0,1,`h,${i},${j+1}`],[0,-1,`h,${i},${j}`]])if(!blocked(e))q.push([i+x,j+y])}const out=[];for(let i=0;i<8;i++)for(let j=1;j<7;j++)if(!seen.has(i+','+j))out.push(i+','+j);return out})()""")
        items=J("Object.values(B.t[0]).map(t=>t.k).sort().join(' ')")
        g.screenshot(path=f'stack_{n}.jpg')
        g.click('#modes button[data-m="raid"]'); g.wait_for_timeout(2500); ok=J("mode"); g.screenshot(path=f'raid_{n}.jpg'); g.click('#modes button[data-m="build"]'); g.wait_for_timeout(300)
        print(n,'sealed tiles',sealed,'| ground:',items,'| mode',ok,'-> ',J('mode'))
    print(er); b.close()
