# writes server/world.json, what the server needs to run the black zone's enemies, straight from the built game page
import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000)
    d=g.evaluate("""()=>{const step=4,u0=-1000,v0=0,w=(S0-u0)/step+1|0,h=(S0-v0)/step+1|0,bits=new Uint8Array(Math.ceil(w*h/8));
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=u0+i*step,v=v0+j*step;if(!blocked(X(u,v),Y(u,v))){const n=j*w+i;bits[n>>3]|=1<<(n&7)}}
      let s='';for(let i=0;i<bits.length;i+=8192)s+=String.fromCharCode(...bits.subarray(i,i+8192));
      const kinds={};for(const c of CAMPS){const k=KINDS[c[0]];kinds[c[0]]=Object.fromEntries(['sp','reach','wind','see','calm','air','shoots','elite','boss','atk','heals'].filter(q=>k[q]).map(q=>[q,k[q]]))}
      // the homes as the game placed them, not where anything has wandered to
      return{cen:CEN,safe:SAFE,grid:{step,u0,v0,w,h,bits:btoa(s)},walls:WALLS.map(x=>[x.u0,x.v0,x.u1,x.v1]),kinds,mobs:foes.filter(f=>f.sid!==undefined).map(f=>[f.kind,f.hu,f.hv,f.max,f.dmg])}}""")
    b.close()
assert not er,er
json.dump(d,open('/home/claude/courier/server/world.json','w'),separators=(',',':'))
print('world:',len(d['mobs']),'enemies,',len(d['walls']),'walls')
