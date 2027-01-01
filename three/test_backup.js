// The backup code on the playable page: one phone backs up, a second restores with the code and takes over, and Start over clears the bag.
// Run: node three/test_backup.js  (needs the playwright package and its Chromium; uses ports 10077 and 8077). Every line should say ok.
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
(async()=>{const {pages:[A,B],down}=await up(2,'');
 const ls=p=>p.evaluate(()=>['nrplay1bag','nrplay1','nrplay1key','nrplay1moved'].map(k=>localStorage.getItem(k)));
 await A.evaluate(()=>{const D=playDbg.L.D;D.credits=(D.credits||0)+4321;playDbg.L.save()});
 await A.evaluate(()=>playKeep.save());await wait(800);
 assert(/Backed up/.test(await A.evaluate(()=>playKeep.status())),'phone one: backed up');
 const code=await A.evaluate(()=>playKeep.code());const a=await ls(A);
 await B.click('#men');await B.click('#mkeep');
 await B.fill('#kin','zzzzzzzzzzzz');await B.click('#kget');await B.click('#kget');await wait(800);
 assert(/No backup/.test(await B.textContent('#kmsg')),'wrong code: says so, nothing changes');
 await B.fill('#kin',code.toUpperCase()+' ');await B.click('#kget');await B.click('#kget');
 await B.waitForLoadState('load');await wait(500);await B.waitForFunction(()=>window.playDbg&&window.playDbg.Z&&window.playDbg.L,null,{timeout:60000});await wait(1500);
 const b=await ls(B);assert(JSON.parse(b[0]).credits===JSON.parse(a[0]).credits&&b[2]===code,'phone two: progress restored ('+JSON.parse(b[0]).credits+' credits)');
 assert(await B.evaluate(()=>playDbg.L.D.credits)===JSON.parse(a[0]).credits,'phone two: the game shows it');
 await B.evaluate(()=>{playDbg.L.D.credits+=1;playDbg.L.save();return playKeep.save()});await wait(800);assert(/Backed up/.test(await B.evaluate(()=>playKeep.status())),'phone two now writes the backup');
 await A.evaluate(()=>{playDbg.L.D.credits+=5;playDbg.L.save();return playKeep.save()});await wait(800);
 assert(/another phone/.test(await A.evaluate(()=>playKeep.status())),'phone one: told the game moved, stops writing');
 // start over on phone one really starts over
 const c0=await A.evaluate(()=>playDbg.L.D.credits);await A.click('#men');await A.click('#mnew');await A.click('#mnew');await A.waitForLoadState('load');await wait(500);await A.waitForFunction(()=>window.playDbg&&window.playDbg.Z&&window.playDbg.L,null,{timeout:60000});const c1=await A.evaluate(()=>playDbg.L.D.credits);assert(c0>0&&c1===0,'start over clears the bag ('+c0+' to '+c1+' credits)');
 // bad requests
 const bad=await A.evaluate(async()=>{const f=(p,b)=>fetch('http://localhost:10077'+p,{method:'POST',body:JSON.stringify(b)}).then(r=>r.status);return[await f('/psave',{k:'abcdefgh12',dev:'abcdefgh12',d:'{"v":1,"s":{"evil":"{}"}}'}),await f('/psave',{k:'x',dev:'abcdefgh12',d:'{}'}),await f('/pload',{k:'nonesuch123',dev:'abcdefgh12'}),await fetch('http://localhost:10077/psave').then(r=>r.status),await f('/load',{k:'abcdefgh12'})]});
 assert(bad.join()==='400,400,404,405,404','server refuses bad saves ('+bad.join()+')');
 await down()})().catch(e=>{console.error(e);process.exit(1)});
