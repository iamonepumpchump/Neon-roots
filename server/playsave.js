// Progress backups for the playable page (three/play.html): one per backup code. Separate from the live game's backups in bases.js,
// with its own table, so nothing here can touch them. Kept in Postgres when DATABASE_URL is set, otherwise only in memory (lost on restart).
// The code is the secret, so it only travels in the body of a request.
const MAXS=5000,MAXD=120000,KEYS=['nrplay1','nrplay1bag','nrplay1dead','nrplay1p9'],mem=new Map();let db=null,ready=null;
const URL_=(process.env.DATABASE_URL||process.env.DATBASE_URL||'').trim(); // the second spelling is how it was entered on Render
if(URL_)try{const{Pool}=require('pg'),outside=new URL(URL_).hostname.includes('.');db=new Pool({connectionString:URL_,max:2,ssl:outside?true:false});db.on('error',()=>{})}catch(e){console.error('playsave: the database address is not usable')}
const init=()=>ready||(ready=db.query('create table if not exists playsaves(key text primary key,owner text not null,data text not null,updated timestamptz not null default now())').catch(e=>{ready=null;throw e}));
// Only one phone at a time may write a backup (its owner). Restoring on another phone hands the backup over, so the old one cannot undo newer progress
const put=async(key,dev,d)=>{if(!db){const r=mem.get(key);if(r&&r.owner!==dev)return'other';if(!r&&mem.size>=MAXS)return'full';mem.set(key,{owner:dev,d});return'ok'}
  await init();const n=await db.query('select count(*)::int n from playsaves where key<>$1',[key]);if(n.rows[0].n>=MAXS)return'full';
  return(await db.query('insert into playsaves(key,owner,data) values($1,$2,$3) on conflict(key) do update set data=$3,updated=now() where playsaves.owner=$2 returning key',[key,dev,d])).rows.length?'ok':'other'};
const get=async(key,dev)=>{if(!db){const r=mem.get(key);if(r)r.owner=dev;return r?r.d:null}
  await init();const r=(await db.query('update playsaves set owner=$2 where key=$1 returning data',[key,dev])).rows[0];return r?r.data:null};
// a backup is {v:1,s:{name:saved text}}: only the game's own names, and each text has to read back as an object
const isSave=d=>{if(typeof d!=='string'||d.length>MAXD)return false;try{const o=JSON.parse(d);if(!o||o.v!==1||!o.s||typeof o.s!=='object'||Array.isArray(o.s))return false;const k=Object.keys(o.s);
  return k.length>0&&k.every(x=>KEYS.includes(x)&&typeof o.s[x]==='string'&&typeof JSON.parse(o.s[x])==='object'&&JSON.parse(o.s[x])!==null)}catch(e){return false}};
const okKey=k=>typeof k==='string'&&/^[a-z0-9]{8,24}$/.test(k);
// web requests: POST /psave {k,dev,d} and POST /pload {k,dev}
function handle(q,r){const p=new URL(q.url,'http://x').pathname;if(p!=='/psave'&&p!=='/pload')return false;
  const send=(code,o)=>{r.writeHead(code,{'content-type':'application/json','access-control-allow-origin':'*','cache-control':'no-store'});r.end(JSON.stringify(o))},fail=e=>{console.error('playsave:',e.message);send(500,{error:'could not reach the backups'})};
  if(q.method!=='POST'){send(405,{error:'bad request'});return true}
  let s='';q.on('data',x=>{s+=x;if(s.length>MAXD*2)q.destroy()});q.on('end',()=>{let m;try{m=JSON.parse(s)}catch(e){}if(!m||!okKey(m.k)||!okKey(m.dev))return send(400,{error:'bad request'});
    if(p==='/pload')get(m.k,m.dev).then(d=>d?send(200,{d}):send(404,{error:'no backup with that code'}),fail);
    else if(!isSave(m.d))send(400,{error:'that is not a save'});else put(m.k,m.dev,m.d).then(x=>x==='ok'?send(200,{ok:1}):x==='other'?send(409,{error:'another phone has this backup now'}):send(507,{error:'no room for more backups'}),fail)});
  return true}
module.exports={handle,where:()=>db?'database':'memory only'};
