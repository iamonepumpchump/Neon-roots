// Two players in Precinct 9: freed prisoners must show on both phones, follow whoever freed them, and ride the lift with him.
// Run: node three/test_prisoners.js  (needs the playwright package and its Chromium; uses ports 10077 and 8077). Every line should say ok.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const ROOT=path.join(__dirname,'..');
const up=async(n=2,room='testroom01')=>{
  const srv=spawn('node',['server.js'],{cwd:ROOT+'/server',env:{...process.env,PORT:'10077',DATABASE_URL:''},stdio:'inherit'});process.on('exit',()=>srv.kill());
  const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.wasm':'application/wasm','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav'};
  const web=http.createServer((q,r)=>{const p=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(8077);
  await new Promise(r=>setTimeout(r,700));
  const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pages=[];
  for(let i=0;i<n;i++){const c=await b.newContext({viewport:{width:420,height:800}});const p=await c.newPage();p.on('pageerror',e=>console.log('PAGEERR'+i,e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE'+i,m.text().slice(0,200))});
    await p.addInitScript(()=>{window.NR_SERVER='ws://localhost:10077'});await p.goto('http://localhost:8077/three/play.html?with='+room);await p.waitForFunction(()=>window.playDbg&&window.playDbg.Z,null,{timeout:90000});pages.push(p);await new Promise(r=>setTimeout(r,1500))}
  return{pages,down:async()=>{await b.close();web.close();srv.kill()}}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const assert=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const {pages:[A,B],down}=await up();
 const st=p=>p.evaluate(()=>{const d=playDbg;return d.F.foes.filter(f=>!f.gone&&!f.dead&&(f.ally||f.held||/^(x|a|bp)/.test(f.nid||''))).map(f=>({nid:f.nid||'-',ally:!!f.ally,held:!!f.held,far:!!f.far,u:Math.round(f.u),v:Math.round(f.v),hp:Math.round(f.hp),mad:!!f.mad}))});
 const cells=p=>p.evaluate(()=>playDbg.P9.spots(()=>true).filter(a=>/^c\d/.test(a.id)&&a.verb&&/free|open/.test(a.verb)).map(a=>[a.id,a.n]));
 const act=(p,id)=>p.evaluate(id=>{const a=playDbg.P9.spots(()=>true).find(a=>a.id===id);a.done()},id);
 const go=(p,u,v)=>p.evaluate(([u,v])=>{playDbg.shield(999);playDbg.go(u,v)},[u,v]);
 await A.evaluate(()=>playDbg.travel('precells',112,150));await wait(3000);
 await B.evaluate(()=>playDbg.travel('precells',112,150));await wait(5000);
 const C=await cells(A);const al=C.filter(c=>/Prisoner/.test(c[1])).map(c=>c[0]),bad=C.find(c=>/Dangerous/.test(c[1]))[0];
 let a=await st(A),b=await st(B);
 assert(a.filter(f=>f.ally&&f.held&&!f.far).length===2,'host holds two prisoners');
 assert(b.filter(f=>f.ally&&f.held&&f.far).length===2,'friend sees both prisoners waiting in their cells');
 // 1. the host frees one
 await act(A,al[0]);await wait(3500);a=await st(A);b=await st(B);
 assert(a.filter(f=>f.ally&&!f.held&&!f.far&&f.nid.startsWith('bp')).length===1,'host: freed prisoner is his');
 assert(b.filter(f=>f.ally&&!f.held&&f.far&&f.nid.startsWith('bp')).length===1,'friend sees the host\'s freed prisoner');
 assert(b.filter(f=>f.nid==='a'+al[0]).length===0,'friend: no leftover copy in the cell');
 // 2. the friend frees the other
 await act(B,al[1]);await wait(3500);a=await st(A);b=await st(B);
 assert(b.filter(f=>f.ally&&!f.held&&!f.far).length===1,'friend: the one he freed is his');
 assert(a.filter(f=>f.ally&&!f.held&&f.far).length===1&&a.filter(f=>f.ally&&f.held).length===0,'host sees the friend\'s prisoner and no longer holds him');
 assert(a.filter(f=>f.ally).length===2&&b.filter(f=>f.ally).length===2,'two prisoners on each phone');
 const ha=(await st(A)).find(f=>f.ally&&!f.far);
 await B.evaluate(id=>{const F=playDbg.F,t=F.foes.find(f=>f.nid===id);F.strike(t,60,0,{})},ha.nid);await wait(1200);
 const ha2=(await st(A)).find(f=>f.nid===ha.nid);assert(ha2.hp>=ha.hp-1,'a friend cannot hurt your prisoner');
 // 3. the friend opens the dangerous cell
 await act(B,bad);await wait(2500);a=await st(A);b=await st(B);
 assert(a.find(f=>f.nid==='x'+bad)&&!a.find(f=>f.nid==='x'+bad).held&&a.find(f=>f.nid==='x'+bad).mad,'host: the dangerous inmate is loose and angry');
 // 4. hits cross over
 const hpA=await A.evaluate(id=>playDbg.F.foes.find(f=>f.nid===id).hp,'x'+bad);
 await B.evaluate(id=>{const F=playDbg.F,t=F.foes.find(f=>f.nid===id),me=F.foes.find(f=>f.ally&&!f.far);me.u=t.u+10;me.v=t.v;F.strike(t,50,0,{kind:'cut',from:me,quiet:true,still:true})},'x'+bad);await wait(1200);
 const hpA2=await A.evaluate(id=>playDbg.F.foes.find(f=>f.nid===id).hp,'x'+bad);assert(hpA2<hpA,'friend\'s prisoner hurts the host\'s enemy ('+hpA+' to '+hpA2+')');
 const pb=(await st(B)).find(f=>f.ally&&!f.far);
 await A.evaluate(([id,bad])=>{const F=playDbg.F,t=F.foes.find(f=>f.nid===id),g=F.foes.find(f=>f.nid===bad);for(const d of[3,-3,6,-6]){g.u=t.u+d;g.v=t.v;F.strike(t,30,0,{kind:'cut',from:g,quiet:true,still:true})}},[pb.nid,'x'+bad]);await wait(1200);
 const pb2=(await st(B)).find(f=>f.nid===pb.nid);assert(pb2&&pb2.hp<pb.hp,'host\'s enemy hurts the friend\'s prisoner ('+pb.hp+' to '+(pb2&&pb2.hp)+')');
 // 5. the friend rides the lift with his prisoner
 await B.evaluate(()=>{const F=playDbg.F,p=F.foes.find(f=>f.ally&&!f.far);p.u=F.me.u+20;p.v=F.me.v});
 await B.evaluate(()=>{playDbg.shield(999);playDbg.P9.spots(()=>true).find(a=>a.id==='lift').done()});await wait(5000);
 a=await st(A);b=await st(B);
 assert(b.filter(f=>f.ally&&!f.far).length===1,'friend: his prisoner came down the lift');
 assert(a.filter(f=>f.ally&&f.far).length===0,'host: the friend\'s prisoner left with him');
 await A.evaluate(()=>{const F=playDbg.F,p=F.foes.find(f=>f.ally&&!f.far);p.u=F.me.u+20;p.v=F.me.v;playDbg.shield(999);playDbg.P9.spots(()=>true).find(a=>a.id==='lift').done()});await wait(6000);
 a=await st(A);b=await st(B);
 assert(a.filter(f=>f.ally).length===2&&b.filter(f=>f.ally).length===2,'evidence floor: both prisoners on both phones');
 assert(a.filter(f=>f.ally&&!f.far).length===1&&b.filter(f=>f.ally&&!f.far).length===1,'each still owns his own');
 // 6. the friend leaves: his prisoner goes with him
 await B.close();await wait(6000);a=await st(A);assert(a.filter(f=>f.ally).length===1,'friend gone: only the host\'s prisoner is left');
 await down()})().catch(e=>{console.error(e);process.exit(1)});
