# searched spots stay empty 15 minutes across a reload, then fill again; 40% fewer things to search than before
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    for page in('docks','look'):
        g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto(f'file:///home/claude/neon-roots/{page}.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500); J=g.evaluate
        print(page,'searchable now',J("spots.filter(s=>['car','bin','box'].includes(s.kind)).length"),'before',J("PROPS.filter((p,i)=>p.car!==undefined||[6,10,12].includes(p.prop)&&R(i,7,3)<(danger(p.u,p.v)?ODDS[0]:ODDS[1])).length"))
        k=J("(()=>{const s=spots.find(s=>['car','bin','box'].includes(s.kind));const now=performance.now();take(s,now);keep();return[spotKey(s),Math.round((s.empty-now)/60000)]})()")
        g.reload(); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
        left=J(f"Math.round((spots.find(s=>spotKey(s)==='{k[0]}').empty-performance.now())/60000)")
        J(f"sack.took['{k[0]}']=Date.now()-1;keep()"); g.reload(); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
        print(page,'minutes empty',k[1],'| after reload',left,'| after time is up',J(f"spots.find(s=>spotKey(s)==='{k[0]}').empty"),'| others full',J("spots.every(s=>!s.empty)"))
        g.close()
    print(er); b.close()
