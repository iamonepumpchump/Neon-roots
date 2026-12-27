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
// web requests: GET /bases?k=, GET /bases/ID, POST /bases {k,col,b}
const okKey=k=>typeof k==='string'&&/^[a-z0-9]{8,24}$/.test(k);
function handle(q,r){const u=new URL(q.url,'http://x');if(!u.pathname.startsWith('/bases'))return false;
  const send=(code,o)=>{r.writeHead(code,{'content-type':'application/json','access-control-allow-origin':'*','cache-control':'no-store'});r.end(JSON.stringify(o))},fail=e=>{console.error('bases:',e.message);send(500,{error:'could not reach the saved bases'})};
  if(q.method==='POST'&&u.pathname==='/bases'){let s='';q.on('data',d=>{s+=d;if(s.length>40000)q.destroy()});q.on('end',()=>{let m;try{m=JSON.parse(s)}catch(e){return send(400,{error:'bad request'})}
      const b=m&&clean(m.b);if(!b||!okKey(m.k))return send(400,{error:'that is not a base'});store.save(m.k,Number.isInteger(m.col)&&m.col>=0&&m.col<8?m.col:0,b).then(id=>id?send(200,{id}):send(507,{error:'no room for more bases'}),fail)})}
  else if(u.pathname==='/bases')store.list(u.searchParams.get('k')).then(l=>send(200,l),fail);
  else{const id=+u.pathname.slice(7);if(!Number.isInteger(id)||id<1||id>2e9)send(404,{error:'no such base'});else store.get(id).then(x=>x?send(200,x):send(404,{error:'no such base'}),fail)}
  return true}
module.exports={handle,where:store.where};
