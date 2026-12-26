# upstairs: pushing at an open edge jumps down, a wall stops it
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':390,'height':844}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
    g.click('#sample'); g.click('#modes [data-m=raid]'); g.wait_for_timeout(200); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(80)
    I=lambda s:g.evaluate('s=>inBase(s)',s)
    # try every upstairs tile and all four ways
    print(I("""(()=>{const r={jumped:0,walled:0,bad:[]};for(const k in B.t[1]){const[i,j]=k.split(',').map(Number);for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){if(upTile(i+x,j+y))continue;
      drop=null;edgeT=0;fl=1;hs=null;climb=null;heroZ=LV;const u=U0+i*S+14+x*7,v=V0+j*S+14+y*7;hero.x=X(u,v);hero.y=Y(u,v);const sx=x-y,sy=(x+y)/2/.62,m=Math.hypot(sx,sy);
      for(let n=0;n<60&&!(n>30&&!drop&&fl===1);n++){st={id:9,dx:sx/m*.9,dy:sy/m*.9};if(drop){falling(.02)}else if(fl===1){step(.02);walker(.02);ledge(.02)}}st=null;
      const wall=!!B.e[1][x?`v,${i+(x>0)},${j}`:`h,${i},${j+(y>0)}`];if(fl===0){r.jumped++;if(wall)r.bad.push(['through wall',k,x,y])}else{r.walled++;if(!wall)r.bad.push(['stuck',k,x,y])}}}return JSON.stringify(r)})()"""))
    print(er); b.close()
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_function('window.ready',timeout=60000); g.wait_for_timeout(500)
    g.click('#sample'); g.click('#modes [data-m=raid]'); g.wait_for_timeout(200); g.evaluate("window.requestAnimationFrame=()=>0"); g.wait_for_timeout(80)
    I=lambda s:g.evaluate('s=>inBase(s)',s)
    print('jump up',I("""(()=>{const keep=JSON.stringify(B),r={up:0,blockedByUpperWall:0,noCeiling:0,bad:[]};for(const k in B.e[0]){const[d,i,j]=EDGE(k);for(const s of[1,-1]){const x=d==='v'?s:0,y=d==='h'?s:0,ti=x<0?i-1:i,tj=y<0?j-1:j,from=[x<0?i:i-1,y<0?j:j-1];if(upTile(...[d==='v'?(s>0?i-1:i):i,d==='h'?(s>0?j-1:j):j]))continue;
      drop=null;edgeT=0;fl=0;hs=null;climb=null;heroZ=0;const u=d==='h'?U0+i*S+14:U0+i*S-x*13,v=d==='h'?V0+j*S-y*13:V0+j*S+14;if(blocked(X(u,v),Y(u,v)))continue;hero.x=X(u,v);hero.y=Y(u,v);const sx=x-y,sy=(x+y)/2/.62,m=Math.hypot(sx,sy);
      for(let n=0;n<60&&!(fl&&!drop);n++){st={id:9,dx:sx/m*.9,dy:sy/m*.9};if(drop)falling(.02);else{step(.02);walker(.02);ledge(.02)}}st=null;drop=null;
      const t=upTile(ti,tj),w=!!B.e[1][k];if(fl){r.up++;if(!t||w)r.bad.push(['should not',k,s])}else if(w)r.blockedByUpperWall++;else if(!t)r.noCeiling++;else r.bad.push(['stuck',k,s])}}return JSON.stringify(r)})()"""))
    # blow a hole in the ceiling from the second floor, then drop through it
    print('floor blast',I("""(()=>{const o=[];const tiles=Object.keys(B.t[1]).filter(k=>['up','floor'].includes(B.t[1][k].k));let k=null,h=null;for(const q of tiles){const[i,j]=q.split(',').map(Number);fl=1;heroZ=LV;hs=null;drop=null;climb=null;hero.x=X(U0+i*S+14,V0+j*S+14);hero.y=Y(U0+i*S+14,V0+j*S+14);sel='breach';if(floorSpot()&&!stairsList().some(([a,b])=>k2(a,b-2)===q)){k=q;break}}
      tickBase(.02,0);o.push(k,AB[3].n);plant();o.push('fuse '+fuse.length);for(let n=0;n<200;n++)tickBase(.02,n*20);o.push('gone '+!B.t[1][k],'floor now '+fl,'timer '+(raidT>0));return o.join(' | ')})()"""))
    # turret sight: straight through a wall must be blocked, open line must not
    print('turret',I("""(()=>{const keep=JSON.stringify(B);B.e=[{},{}];const a=[U0+14,V0+14,50],z=[U0+14,V0+84,26];const open=seg(a,z);B.e[0]['h,0,2']={t:0};const walled=seg(a,z),post=seg([U0+28,V0+14,50],[U0+28,V0+84,26]);B.e=[{},{'h,0,1':{t:0}}];const upwall=seg([U0+14,V0+14,110],[U0+14,V0+84,26]);B=JSON.parse(keep);return JSON.stringify({open,walled,corner:post,upperWall:upwall})})()"""))
    I("B.e=B.e;rebuild()"); print(er); b.close()
