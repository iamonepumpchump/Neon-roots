// Saved bases: one per phone. Kept in Postgres when DATABASE_URL is set, otherwise only in memory (lost on restart).
// A phone's key is its secret: it is never sent back to anyone.
const MAXB=200,mem=new Map();let db=null,seq=1,ready=null;
const URL_=(process.env.DATABASE_URL||process.env.DATBASE_URL||'').trim(); // the second spelling is how it was entered on Render
if(URL_)try{const{Pool}=require('pg'),outside=new URL(URL_).hostname.includes('.');db=new Pool({connectionString:URL_,max:4,ssl:outside?true:false});db.on('error',()=>{})}catch(e){console.error('bases: the database address is not usable')}
const init=()=>ready||(ready=db.query('create table if not exists bases(id serial primary key,key text unique not null,col int not null,data jsonb not null,updated timestamptz not null default now())').catch(e=>{ready=null;throw e}));
const sq=/^[0-7],[0-7]$/,edge=/^(h,[0-7],[0-8]|v,[0-8],[0-7])$/,KINDS=['core','up','floor','stairs','turret','crate'];
// keeps only what a base can be made of; null if it is not a base
function clean(b){if(!b||typeof b.core!=='string'||!sq.test(b.core)||!Array.isArray(b.t)||!Array.isArray(b.e)||b.t.length!==3||b.e.length!==3)return null;
  const out={core:b.core,coreHp:2,t:[{},{},{}],e:[{},{},{}]};
  for(let f=0;f<3;f++){for(const[k,v]of Object.entries(b.t[f]||{}))if(sq.test(k)&&v&&KINDS.includes(v.k))out.t[f][k]={k:v.k,...(v.fake?{fake:1}:{})};
    for(const[k,v]of Object.entries(b.e[f]||{}))if(edge.test(k)&&v&&[0,1,2,3].includes(v.t))out.e[f][k]={t:v.t,h:1,...(v.d?{d:1}:{})}}
  return out.t[0][out.core]&&out.t[0][out.core].k==='core'?out:null}
const store={
  where:()=>db?'database':'memory only',
  async save(key,col,data){if(!db){let r=mem.get(key);if(!r){if(mem.size>=MAXB)return null;r={id:seq++};mem.set(key,r)}Object.assign(r,{col,data,updated:Date.now()});return r.id}
    await init();const n=await db.query('select count(*)::int n from bases where key<>$1',[key]);if(n.rows[0].n>=MAXB)return null;
    return(await db.query('insert into bases(key,col,data) values($1,$2,$3) on conflict(key) do update set col=$2,data=$3,updated=now() returning id',[key,col,data])).rows[0].id},
  async list(key){if(!db)return[...mem].map(([k,r])=>({id:r.id,col:r.col,at:r.updated,mine:k===key?1:0})).sort((a,b)=>b.at-a.at).slice(0,50);
    await init();return(await db.query('select id,col,updated,key=$1 mine from bases order by updated desc limit 50',[key||''])).rows.map(r=>({id:r.id,col:r.col,at:+r.updated,mine:r.mine?1:0}))},
  async get(id){if(!db){const r=[...mem.values()].find(r=>r.id===id);return r?{id,col:r.col,b:r.data}:null}
    await init();const r=(await db.query('select col,data from bases where id=$1',[id])).rows[0];return r?{id,col:r.col,b:r.data}:null}};
// PROGRESS BACKUPS: one per phone, stored under its key. The key works as the backup code, so it only travels in the body of a request
const MAXS=5000,MAXD=60000,saves=new Map();let ready2=null;
const init2=()=>ready2||(ready2=db.query('create table if not exists saves(key text primary key,owner text not null,data text not null,updated timestamptz not null default now())').catch(e=>{ready2=null;throw e}));
// Only one phone at a time may write a backup (its owner). Restoring on another phone hands the backup over, so the old one cannot undo newer progress
const backup={
  async put(key,dev,d){if(!db){const r=saves.get(key);if(r&&r.owner&&r.owner!==dev)return'other';if(!r&&saves.size>=MAXS)return'full';saves.set(key,{owner:dev,d});return'ok'}
    await init2();const n=await db.query('select count(*)::int n from saves where key<>$1',[key]);if(n.rows[0].n>=MAXS)return'full';
    return(await db.query("insert into saves(key,owner,data) values($1,$2,$3) on conflict(key) do update set owner=$2,data=$3,updated=now() where saves.owner=$2 or saves.owner='' returning key",[key,dev,d])).rows.length?'ok':'other'},
  async release(key,dev){if(!db){const r=saves.get(key);if(r&&r.owner===dev)r.owner='';return}await init2();await db.query("update saves set owner='' where key=$1 and owner=$2",[key,dev])},
  async get(key,claim){if(!db){const r=saves.get(key);if(r&&claim)r.owner=claim;return r?r.d:null}
    await init2();const r=(await(claim?db.query('update saves set owner=$2 where key=$1 returning data',[key,claim]):db.query('select data from saves where key=$1',[key]))).rows[0];return r?r.data:null}};
// a backup is two saved strings and a jacket colour; each string has to read back as an object
const isSave=d=>{if(typeof d!=='string'||d.length>MAXD)return false;try{const o=JSON.parse(d),obj=s=>{if(s===null)return true;if(typeof s!=='string')return false;const x=JSON.parse(s);return!!x&&typeof x==='object'&&!Array.isArray(x)};return!!o&&obj(o.look)&&obj(o.base)&&!!(o.look||o.base)}catch(e){return false}};
// web requests: POST /save {k,dev,d}, POST /load {k,dev?}, POST /bases/list {k}, GET /bases, GET /bases/ID, POST /bases {k,col,b}
const okKey=k=>typeof k==='string'&&/^[a-z0-9]{8,24}$/.test(k);
function handle(q,r){const u=new URL(q.url,'http://x');const keep=u.pathname==='/save'||u.pathname==='/load';if(!keep&&!u.pathname.startsWith('/bases'))return false;
  const send=(code,o)=>{r.writeHead(code,{'content-type':'application/json','access-control-allow-origin':'*','cache-control':'no-store'});r.end(JSON.stringify(o))},fail=e=>{console.error('bases:',e.message);send(500,{error:'could not reach the saved bases'})};
  if(keep){if(q.method!=='POST'){send(405,{error:'bad request'});return true}let s='';q.on('data',x=>{s+=x;if(s.length>MAXD*2)q.destroy()});q.on('end',()=>{let m;try{m=JSON.parse(s)}catch(e){}if(!m||!okKey(m.k))return send(400,{error:'bad request'});
      if(u.pathname==='/load'&&m.release&&okKey(m.dev))backup.release(m.k,m.dev).then(()=>send(200,{ok:1}),fail);
      else if(u.pathname==='/load')backup.get(m.k,okKey(m.dev)?m.dev:null).then(d=>d?send(200,{d}):send(404,{error:'no backup with that code'}),fail);
      else if(!okKey(m.dev)||!isSave(m.d))send(400,{error:'that is not a save'});else backup.put(m.k,m.dev,m.d).then(x=>x==='ok'?send(200,{ok:1}):x==='other'?send(409,{error:'another phone has this backup now'}):send(507,{error:'no room for more backups'}),fail)})}
  else if(q.method==='POST'&&u.pathname==='/bases'){let s='';q.on('data',d=>{s+=d;if(s.length>40000)q.destroy()});q.on('end',()=>{let m;try{m=JSON.parse(s)}catch(e){return send(400,{error:'bad request'})}
      const b=m&&clean(m.b);if(!b||!okKey(m.k))return send(400,{error:'that is not a base'});store.save(m.k,Number.isInteger(m.col)&&m.col>=0&&m.col<8?m.col:0,b).then(id=>id?send(200,{id}):send(507,{error:'no room for more bases'}),fail)})}
  else if(q.method==='POST'&&u.pathname==='/bases/list'){let s='';q.on('data',d=>{s+=d;if(s.length>200)q.destroy()});q.on('end',()=>{let m;try{m=JSON.parse(s)}catch(e){}store.list(m&&okKey(m.k)?m.k:'').then(l=>send(200,l),fail)})}
  else if(u.pathname==='/bases')store.list('').then(l=>send(200,l),fail);
  else{const id=+u.pathname.slice(7);if(!Number.isInteger(id)||id<1||id>2e9)send(404,{error:'no such base'});else store.get(id).then(x=>x?send(200,x):send(404,{error:'no such base'}),fail)}
  return true}
module.exports={handle,where:store.where};
