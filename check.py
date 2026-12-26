#!/usr/bin/env python3
"""Layout check. Run before every push:  python3 check.py  (exit code 1 = do not ship)"""
import pathlib, sys
from playwright.sync_api import sync_playwright

JS = '''()=>{
 const bad=[],k=(x,y)=>x+','+y,seen=new Set([k(HOME.x,HOME.y)]),q=[[HOME.x,HOME.y]];
 while(q.length){const [x,y]=q.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;
   if(X<0||Y<0||X>=COLS||Y>=N||seen.has(k(X,Y))||!canStep(x+.5,y+.5,X+.5,Y+.5))continue;seen.add(k(X,Y));q.push([X,Y])}}
 const ok=(x,y)=>seen.has(k(x|0,y|0));
 /* buildings may not overlap or touch: at least one tile between walls */
 VENUES.forEach((a,i)=>VENUES.slice(i+1).forEach(b=>{if(a.x<b.x+b.w+1&&b.x<a.x+a.w+1&&a.y<b.y+b.d+1&&b.y<a.y+a.d+1)bad.push('buildings overlap or touch: '+(a.id||a.kind)+' / '+(b.id||b.kind))}));
 for(const v of VENUES){const n=v.id||v.kind;
   if(!v.noFront&&!ok(v.door,v.y+v.d-1))bad.push('front door unreachable: '+n);
   if(v.side!==undefined&&!ok(v.x+v.w-1,v.y+v.side))bad.push('side door unreachable: '+n);
   if(v.back!==undefined&&!ok(v.x+v.back,v.y))bad.push('back door unreachable: '+n)}
 /* every raised floor and stair can be walked to */
 for(let y=0;y<N;y++)for(let x=0;x<COLS;x++){const h=H[y][x];if([.5,1,1.5,2].includes(h)&&!venueAt(x+.5,y+.5)&&!ok(x,y))bad.push('raised tile unreachable: '+k(x,y))}
 for(const f of foes){if(farmAt(f))continue;const at=f.type+' '+f.hx+','+f.hy;
   if(!ok(f.hx,f.hy))bad.push('mob unreachable: '+at);
   if(venueAt(f.hx,f.hy))bad.push('mob inside a building: '+at);
   if(f.type!=='dummy'&&!KIND[f.type].world&&haven(f.hx,f.hy))bad.push('mob in a safe zone: '+at)}
 for(const w of WORLD){const x=w.at[0]+.5,y=w.at[1]+.5;if(!ok(x,y)||venueAt(x,y)||haven(x,y))bad.push('world boss badly placed: '+w.name)}
 return bad}'''

with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); errors = []
    g.on('pageerror', lambda e: errors.append('page error: ' + str(e)))
    g.goto((pathlib.Path(__file__).parent.resolve() / 'index.html').as_uri()); g.wait_for_timeout(600)
    bad = g.evaluate(JS) + errors; b.close()
print('\n'.join(bad) or 'layout ok')
sys.exit(1 if bad else 0)
