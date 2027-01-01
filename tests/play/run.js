// All tests for the playable game (three/play.html), with one command:   node tests/play/run.js
// Only some of them:   node tests/play/run.js saving      (any word from a test's name or group)
// It builds the game from the files in three/, opens it in a real browser at phone size, and plays it. Nothing is written to the game's folders.
const fs=require('fs'),os=require('os'),path=require('path'),http=require('http'),net=require('net'),{spawn,execFileSync}=require('child_process');
const HERE=__dirname,REPO=path.join(HERE,'../..'),THREE_=path.join(REPO,'three'),TMP=fs.mkdtempSync(path.join(os.tmpdir(),'neon-tests-')),SHOTS=path.join(os.tmpdir(),'neon-roots-failures');
if(!fs.existsSync(path.join(HERE,'node_modules/three'))){console.log('First run: fetching what the tests need');execFileSync('npm',['install','--silent','--no-audit','--no-fund'],{cwd:HERE,stdio:'inherit',shell:process.platform==='win32'})}
let chromium;try{({chromium}=require('playwright'))}catch(e){console.error('The tests need a browser. Run once:\n  npm install -g playwright && npx playwright install chromium\nthen set NODE_PATH="$(npm root -g)" if it is still not found.');process.exit(2)}

// ---------- the game, freshly built the same way as three/build.sh ----------
function build(){for(const f of fs.readdirSync(THREE_))if(f.endsWith('.js')&&!f.endsWith('app.js'))fs.copyFileSync(path.join(THREE_,f),path.join(TMP,f));
  execFileSync(process.execPath,[path.join(THREE_,'numbers.mjs'),path.join(REPO,'look'),path.join(TMP,'numbers.gen.js')]);
  return Buffer.from(require('esbuild').buildSync({entryPoints:[path.join(TMP,'play_entry.js')],bundle:true,minify:true,format:'iife',legalComments:'eof',write:false,nodePaths:[path.join(HERE,'node_modules')],outfile:path.join(TMP,'play_app.js')}).outputFiles[0].contents)}
const TYPE={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.wasm':'application/wasm','.mp3':'audio/mpeg'};
const serve=app=>new Promise(ok=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]),f=path.join(REPO,path.normalize(p)),send=d=>{r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'application/octet-stream'});r.end(d)};
  if(p==='/three/play_app.js')return send(app);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}send(d)})}).listen(0,'127.0.0.1',()=>ok(s))});
// ---------- the friends server, the real one, on this machine only ----------
const freePort=()=>new Promise(ok=>{const s=net.createServer().listen(0,'127.0.0.1',()=>{const{port}=s.address();s.close(()=>ok(port))})});
async function friends(){const port=await freePort(),env={...process.env,PORT:port,NODE_PATH:path.join(HERE,'node_modules')};delete env.DATABASE_URL;delete env.DATBASE_URL;
  const c=spawn(process.execPath,[path.join(REPO,'server/server.js')],{env,stdio:['ignore','ignore','pipe']});let err='';c.stderr.on('data',d=>err+=d);
  for(let i=0;i<50;i++){if(c.exitCode!==null)throw Error('The friends server did not start:\n'+err);if(await fetch('http://127.0.0.1:'+port).then(()=>1,()=>0))return{url:'ws://127.0.0.1:'+port,stop:()=>c.kill()};await new Promise(r=>setTimeout(r,100))}c.kill();throw Error('The friends server did not answer')}

const tests=[];global.group=(name,fn)=>{const was=global.G_;global.G_=name;fn();global.G_=was};global.test=(name,fn)=>tests.push({group:global.G_,name,fn});
(async()=>{const t0=Date.now(),want=process.argv.slice(2).join(' ').toLowerCase();
  for(const f of fs.readdirSync(HERE).filter(f=>f.endsWith('.test.js')).sort())require('./'+f);
  const list=tests.filter(t=>(t.group+' '+t.name).toLowerCase().includes(want));if(!list.length){console.error('No test matches "'+want+'"');process.exit(2)}
  console.log('Building the game and starting '+list.length+' tests\n');
  let site,server,browsers=[],bad=[],stopping=false;const stop=async()=>{if(stopping)return;stopping=true;await Promise.all(browsers.map(b=>b.close().catch(()=>{})));server?.stop();site?.close();site?.closeAllConnections();fs.rmSync(TMP,{recursive:true,force:true})};
  process.on('SIGINT',()=>stop().then(()=>process.exit(130)));
  try{const app=build();site=await serve(app);server=await friends();const{Player}=require('./player');let last='';
    // one test at a time for each processor, up to four. JOBS=1 if the computer struggles
    const jobs=+process.env.JOBS||Math.min(4,os.cpus().length),done=[];let next=0,shown=0;
    const show=()=>{for(;done[shown];shown++){const t=list[shown];if(t.group!==last)console.log((last?'\n':'')+t.group);last=t.group;console.log(done[shown])}};
    const one=async(t,browser)=>{const t1=Date.now(),players=[],env={app,server,url:`http://127.0.0.1:${site.address().port}/three/play.html`,committed:path.join(THREE_,'play_app.js'),player:async o=>{const p=new Player(env,browser,o);players.push(p);await p.open();return p}};let error=null,timer;
      try{await Promise.race([t.fn(env),new Promise((_,no)=>timer=setTimeout(()=>no(Error('took longer than 3 minutes')),180000))]);const e=players.flatMap(p=>p.errors);if(e.length)throw Error('the page reported an error: '+e[0])}catch(e){error=e}clearTimeout(timer);
      const secs=((Date.now()-t1)/1000).toFixed(1)+'s',shots=[];
      if(error){fs.mkdirSync(SHOTS,{recursive:true});for(const[i,p]of players.entries()){const f=path.join(SHOTS,t.name.replace(/[^a-z0-9]+/gi,'-').slice(0,60)+(players.length>1?'-'+(i+1):'')+'.png');if(await p.picture(f).then(()=>1,()=>0))shots.push(f)}}
      for(const p of players)await p.close();if(!error)return`  ok    ${t.name}  (${secs})`;
      const why=String(error.message).split('\n')[0];bad.push({...t,why,shots,page:players.flatMap(p=>p.errors)});return`  FAIL  ${t.name}  (${secs})\n        ${why}`+(process.env.STACK?'\n'+error.stack:'')};
    await Promise.all(Array.from({length:jobs},async()=>{const browser=await chromium.launch();browsers.push(browser);while(next<list.length&&!stopping){const i=next++;done[i]=await one(list[i],browser);show()}}));
  }catch(e){await stop();console.error('\nThe tests could not run: '+(e.stack||e));process.exit(2)}
  await stop();console.log(`\n${list.length-bad.length} of ${list.length} passed in ${Math.round((Date.now()-t0)/1000)} seconds.`);
  if(bad.length){console.log(bad.length+' failed:');for(const b of bad){console.log(`\n  ${b.group}: ${b.name}\n    ${b.why}`);for(const e of new Set(b.page))if(!b.why.includes(e))console.log('    page error: '+e);for(const s of b.shots)console.log('    picture: '+s)}}
  process.exit(bad.length?1:0)})();
