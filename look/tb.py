from playwright.sync_api import sync_playwright
JS='''()=>{const out=[];BOX.forEach((a,i)=>BOX.slice(i+1).forEach(b=>{if(a.u0<b.u1+10&&b.u0<a.u1+10&&a.v0<b.v1+10&&b.v0<a.v1+10&&(a.n||b.n))out.push('overlap '+a.n+'/'+b.n)}));
const st=6,k=(u,v)=>u+','+v,s0=[222,120],seen=new Set([k(...s0)]),q=[s0];while(q.length){const[u,v]=q.pop();for(const[a,b]of[[st,0],[-st,0],[0,st],[0,-st]]){const U=u+a,V=v+b;if(seen.has(k(U,V))||blocked(X(U,V),Y(U,V)))continue;seen.add(k(U,V));q.push([U,V])}}
const near=(u,v)=>{for(const s of seen){const[a,b]=s.split(',').map(Number);if(Math.hypot(a-u,b-v)<14)return true}return false};
const pts={alley:[200,-290],laneW:[-360,0],laneE:[780,0],docks:[-430,223],alleys:[870,223],market:[220,735],lot:[590,420]};for(const b of BOX.filter(b=>b.n)){if(b.s)pts[b.n+' south door']=[(b.u0+b.u1)/2,b.v1+14];if(b.e)pts[b.n+' east door']=[b.u1+14,(b.v0+b.v1)/2]}
for(const n in pts)if(!near(...pts[n]))out.push('unreachable '+n);return {bad:out,checked:Object.keys(pts).length,tiles:seen.size}}'''
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=3); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/look.html'); g.wait_for_function('window.ready'); g.wait_for_timeout(500); print(g.evaluate(JS),er,g.evaluate('K'),'ms/frame',g.evaluate('(()=>{const a=performance.now();for(let i=0;i<20;i++){live(.016);draw(i*16)}g.getImageData(0,0,1,1);return (performance.now()-a)/20})()'))
    print('folk blocked',g.evaluate("folk.filter(p=>BOX.some(b=>p.u>b.u0&&p.u<b.u1&&p.v>b.v0&&p.v<b.v1)).length+' of '+folk.length"))
    def shot(n,u,v,extra=''):
        g.evaluate(f'hero.x=X({u},{v});hero.y=Y({u},{v});{extra}'); g.wait_for_timeout(1300); g.screenshot(path=n,type='jpeg')
    shot('b1.jpg',220,120); shot('b2.jpg',-40,150); shot('b3.jpg',130,-290); shot('b4.jpg',580,250,"night=true"); 
    g.set_viewport_size({'width':390,'height':844}); shot('b5.jpg',220,250,'night=false'); shot('b6.jpg',-20,120,'night=true')
    # LOOTTEST: walk up to each spot, search it, check it pays out and goes empty
    g.set_viewport_size({'width':844,'height':390})
    print('loot',g.evaluate('''()=>{const bad=[];const before=JSON.stringify(sack);let n=0;for(const s of spots){let ok=false;for(let a=0;a<48&&!ok;a++){const r=(s.u1-s.u0)/2+22,q=(s.v1-s.v0)/2+22,u=s.u+Math.cos(a/48*6.283)*r,v=s.v+Math.sin(a/48*6.283)*q;if(blocked(X(u,v),Y(u,v)))continue;hero.x=X(u,v);hero.y=Y(u,v);hero.st=0;aim=null;const t=performance.now();search(.01,t);if(aim!==s)continue;for(let k=0;k<40&&!(s.empty>t);k++){holding=true;search(.1,t)}ok=s.empty>t}if(ok)n++;else bad.push([s.kind,s.u,s.v])}return{searched:n,of:spots.length,bad,sack:JSON.stringify(sack)}}'''))
    g.evaluate("spots.forEach(s=>s.empty=0);sack.cards.green=1;showBag()"); shot('b8.jpg',-335,214,'night=true'); 
    g.evaluate("holding=true"); g.wait_for_timeout(900); g.screenshot(path='b8.jpg',type='jpeg'); g.wait_for_timeout(1300); g.screenshot(path='b9.jpg',type='jpeg')
    # whole block overview
    g.set_viewport_size({'width':900,'height':500}); g.evaluate("night=true;size=()=>{};K=1;vw=2900;vh=1860;cv.width=dk.width=emc.width=vw;cv.height=dk.height=emc.height=vh;hero.x=0;hero.y=150;TAGS.length=0"); g.wait_for_timeout(1500)
    import base64; g.evaluate('CAMY=-860') if 0 else None; open('b7.png','wb').write(base64.b64decode(g.evaluate("(draw(0),cv.toDataURL('image/png'))").split(',')[1])); print(er); b.close()
