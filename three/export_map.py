import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page()
    g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_timeout(3000)
    d=g.evaluate("""()=>({ground:{x:OX,y:OY,w:GW,h:GH},top:CAMY,limit:LIM,start:[220,120],
      buildings:BOX.filter(b=>b.art).map(b=>({art:b.art,u0:b.u0,v0:b.v0,u1:b.u1,v1:b.v1,tint:b.t||null,glow:b.lamp2||null,name:b.n||null})),
      lamps:LAMPS.map(l=>[l.u,l.v]),
      props:PROPS.filter(p=>p.prop!==undefined&&p.car===undefined).map(p=>({cell:p.prop,u:p.u,v:p.v,size:p.z,light:p.l||null,r:(p.u1-p.u0)/2})),
      cars:PROPS.filter(p=>p.car!==undefined).map(p=>({model:p.car,al:p.al,dir:p.dir,u:p.u,v:p.v,box:[p.u0,p.v0,p.u1,p.v1]})),
      paths:PATHS,count:COUNT,stand:STAND,art:ART,scale:SCALE})""")
    d['height']={'ramen':125,'gear':125,'bar':132,'bar2':132,'fix':101,'homes':167,'office':203,'flats':176,'hotel':222}
    json.dump(d,open('/home/claude/courier/three/uptown.json','w'),separators=(',',':'))
    print(len(d['buildings']),len(d['props']),len(d['lamps']),g.evaluate("BOX.filter(b=>!b.art).length"))
