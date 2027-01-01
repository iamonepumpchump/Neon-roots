// Neon Roots game server: tells players in the same area where the others are, and passes hits between them.
// Only saved bases are stored (bases.js). The black zone's mobs run here (world.js); loot is still each player's own. Damage is checked for range, size and rate, not fully cheat proof.
const http=require('http'),bases=require('./bases'),playsave=require('./playsave'),{WebSocketServer}=require('ws');
const world=require('./world')(),WORLD='zone';
const PORT=process.env.PORT||10000,MAX=60,AREAS=['uptown','docks','zone'],PVP=['docks','zone'],T=28;
const web=http.createServer((q,r)=>{try{if(playsave.handle(q,r)||bases.handle(q,r))return}catch(e){console.error('web:',e.message);r.writeHead(400);return r.end()}r.writeHead(200,{'content-type':'text/plain'});r.end(`Neon Roots server. ${wss.clients.size} connected. Saved bases: ${bases.where()}.`)});
const wss=new WebSocketServer({server:web,maxPayload:12000});let next=1;
const num=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,x)):0,int=(x,a,b)=>Math.round(num(x,a,b));
// loot bags of players downed by players: whoever reaches one first gets it, gone after three minutes
let bags=[],bagN=1;
const tidy=o=>{const out={};if(o&&typeof o==='object')for(const k of Object.keys(o).slice(0,40))if(/^([a-z]{1,10}|[a-z]{1,10}\|\d\|\d(\.\d)?\|\d)$/.test(k)){const n=int(o[k],0,100000);if(n)out[k]=n}return out};
const send=(c,m)=>{if(c.readyState===1)c.send(JSON.stringify(m))};
const same=(a,b)=>!!(a.key&&a.key===b.key&&a.dev===b.dev);
const find=id=>[...wss.clients].find(c=>c.id===id),live=c=>c.s&&Date.now()-c.at<5000;
// parties: up to 4, kept by each phone's own key so they last through changing areas. Party members cannot hurt each other
const parties=new Map(),PMAX=4,mates=(a,b)=>!!(a.key&&b.key&&parties.has(a.key)&&parties.get(a.key)===parties.get(b.key));
const leave=k=>{const p=parties.get(k);if(!p)return;parties.delete(k);p.keys.delete(k);if(p.keys.size<2)for(const x of p.keys)parties.delete(x)};
const can=(a,b,far)=>b&&b!==a&&!mates(a,b)&&live(a)&&live(b)&&a.s.a===b.s.a&&PVP.includes(a.s.a)&&!a.s.dn&&!b.s.dn&&Math.hypot(a.s.u-b.s.u,a.s.v-b.s.v)<far*T;
wss.on('connection',(c,q)=>{if(wss.clients.size>MAX)return c.close(1013,'full');if(q.url.startsWith('/rooms'))return require('./rooms').join(c,q.url);c.id=next++;c.at=Date.now();c.count=0;c.spent=0;c.hurtBy={};send(c,{t:'you',id:c.id});
  c.on('error',()=>{});c.on('message',raw=>{if(++c.count>60)return c.close(1008,'too fast');let m;try{m=JSON.parse(raw)}catch(e){return}if(!m||typeof m!=='object')return;
    if(m.t==='s'){if(!AREAS.includes(m.a))return;if(typeof m.dv==='string'&&m.dv.length<=30)c.dev=m.dv;c.at=Date.now();if(c.col===undefined){const used=[...wss.clients].filter(o=>o!==c&&o.col!==undefined&&!(typeof m.k==='string'&&o.key===m.k&&o.dev===c.dev)).map(o=>o.col),want=int(m.w,-1,7),free=[0,1,2,3,4,5,6,7].filter(i=>!used.includes(i));c.col=free.includes(want)?want:free.length?free[0]:c.id%8;send(c,{t:'col',col:c.col})}c.s={a:m.a,u:num(m.u,-5000,5000),v:num(m.v,-5000,5000),d:int(m.d,0,7),c:int(m.c,0,16),hp:int(m.hp,0,2000),mhp:int(m.mhp,1,2000),dn:m.dn?1:0};c.hid=m.z?1:0;c.hide=num(m.q??1,.3,1);c.cover=Array.isArray(m.cv)&&m.cv.length===2?[num(m.cv[0],-1,1),num(m.cv[1],-1,1)]:0;if(typeof m.k==='string'&&/^[a-z0-9]{8,24}$/.test(m.k))c.key=m.k;return}
    if(m.t==='bag'){const now=Date.now();if(live(c)&&PVP.includes(c.s.a)&&Object.values(c.hurtBy).some(t=>t>now-8000)&&!(c.bagAt>now-5000)&&bags.length<60){c.bagAt=now;bags.push({id:bagN++,a:c.s.a,u:c.s.u,v:c.s.v,until:now+180000,m:tidy(m.m),gear:tidy(m.gear),cards:tidy(m.cards)})}return}
    if(m.t==='take'){const b=bags.find(b=>b.id===m.id);if(b&&live(c)&&!c.s.dn&&b.a===c.s.a&&Math.hypot(b.u-c.s.u,b.v-c.s.v)<3*T){bags=bags.filter(x=>x!==b);send(c,{t:'loot',m:b.m,gear:b.gear,cards:b.cards})}return}
    // shared mobs: one phone in each area (the host) runs them and tells the rest where they are
    if(m.t==='mobs'){if(c.host&&live(c)&&Array.isArray(m.l)){const l=m.l.slice(0,200).filter(e=>Array.isArray(e)&&e.length===9&&e.every(Number.isFinite));for(const p of wss.clients)if(p!==c&&live(p)&&p.s.a===c.s.a)send(p,{t:'mobs',l})}return}
    if(m.t==='areas'){if(c.host&&live(c)&&Array.isArray(m.l)){const l=m.l.slice(0,12).filter(e=>Array.isArray(e)&&(e.length===6||e.length===7)&&e.every(Number.isFinite)&&e[2]<=4&&e[3]<=3&&e[4]<=80);for(const p of wss.clients)if(p!==c&&live(p)&&p.s.a===c.s.a)send(p,{t:'areas',l})}return}
    if(m.t==='mhit'&&live(c)&&c.s.a===WORLD){const n=int(m.n,0,200);if(c.spent+n<=600&&!c.s.dn&&world.near(int(m.id,0,199),c.s.u,c.s.v)){c.spent+=n;world.hit({id:int(m.id,0,199),n,stun:num(m.stun,0,3),slow:num(m.slow,0,5),sup:num(m.sup,0,2),pull:m.pull?1:0},[c.s.u,c.s.v])}return}
    if(m.t==='mhit'){const h=live(c)&&hostOf(c.s.a),n=int(m.n,0,200);if(h&&h!==c&&c.spent+n<=600){c.spent+=n;send(h,{t:'mhit',id:int(m.id,0,199),n,stun:num(m.stun,0,3),slow:num(m.slow,0,5)})}return}
    const o=find(m.to);
    if(m.t==='pinv'){if(o&&o!==c&&live(c)&&live(o)&&c.key&&o.key&&c.key!==o.key&&!mates(c,o)&&!(c.invAt>Date.now()-2000)){c.invAt=Date.now();(o.asked||(o.asked={}))[c.id]=Date.now();send(o,{t:'pinv',from:c.id,col:c.col})}return}
    if(m.t==='pjoin'){const h=find(m.from);if(!h||!live(c)||!live(h)||!c.key||!h.key||c.key===h.key||!(c.asked&&c.asked[h.id]>Date.now()-60000))return;delete c.asked[h.id];let p=parties.get(h.key);if(mates(c,h))return;if(p&&p.keys.size>=PMAX){send(c,{t:'pfull'});return}leave(c.key);if(!p){p={keys:new Set([h.key])};parties.set(h.key,p)}p.keys.add(c.key);parties.set(c.key,p);send(h,{t:'pjoined',col:c.col});return}
    if(m.t==='pleave'){if(c.key)leave(c.key);return}
    if(m.t==='mobhit'){if(c.host&&o&&o!==c&&live(c)&&live(o)&&o.s.a===c.s.a&&!o.s.dn)send(o,{t:'mobhit',n:int(m.n,1,80),u:num(m.u,-5000,5000),v:num(m.v,-5000,5000),sh:m.sh?1:0});return}
    if(m.t==='hit'){const n=int(m.n,1,200);if(!can(c,o,14)||c.spent+n>400)return;c.spent+=n;o.hurtBy[c.id]=Date.now();return send(o,{t:'hit',from:c.id,n,u:c.s.u,v:c.s.v})}
    if(m.t==='sup'){if(can(c,o,14))send(o,{t:'sup'});return}
    if(m.t==='down'){if(o&&c.hurtBy[o.id]>Date.now()-8000){c.hurtBy={};send(o,{t:'downed',id:c.id})}return}
    if(m.t==='fx'&&live(c)){for(const p of wss.clients)if(p!==c&&live(p)&&p.s.a===c.s.a)send(p,{t:'fx',u:c.s.u,v:c.s.v,x:num(m.x,-5000,5000),y:num(m.y,-5000,5000)})}})});
const hostOf=a=>[...wss.clients].filter(c=>live(c)&&c.s.a===a&&c.host)[0];
setInterval(()=>{const all=[...wss.clients].filter(live);for(const a of AREAS){const here=all.filter(c=>c.s.a===a),ok=c=>!c.s.dn&&!c.hid,h=a===WORLD?null:here.find(c=>c.host&&ok(c))||here.filter(ok).sort((x,y)=>x.id-y.id)[0];for(const c of here)c.host=c===h}bags=bags.filter(b=>b.until>Date.now());for(const c of all)send(c,{t:'w',h:c.host?1:0,all:all.filter(o=>o!==c&&!same(c,o)).map(o=>({id:o.id,col:o.col,a:o.s.a,pt:mates(c,o)?1:0})),b:bags.filter(b=>b.a===c.s.a).map(b=>({id:b.id,u:b.u,v:b.v})),p:all.filter(o=>o!==c&&o.s.a===c.s.a&&!same(c,o)).map(o=>({id:o.id,col:o.col,pt:mates(c,o)?1:0,...o.s,a:undefined}))})},100);
// the world runs whether anyone is there or not. Those near an enemy hear about it ten times a second, everyone once a second
let ran=Date.now(),beat=0;
setInterval(()=>{const now=Date.now(),dt=Math.min(.25,(now-ran)/1000);ran=now;const here=[...wss.clients].filter(c=>live(c)&&c.s.a===WORLD);
  world.step(dt,here.map(c=>({id:c.id,u:c.s.u,v:c.s.v,dn:c.s.dn,hid:c.hid,hide:c.hide,cover:c.cover})));const{hits,areas}=world.take(),all=++beat%10===0;
  for(const h of hits){const c=find(h.to);if(c)send(c,{t:'mobhit',n:h.n,u:h.u,v:h.v,sh:h.sh})}
  for(const c of here){if(areas.length)send(c,{t:'areas',l:areas});const near=world.foes.filter(f=>all||c.fresh!==false||Math.hypot(f.u-c.s.u,f.v-c.s.v)<900);c.fresh=false;send(c,{t:'mobs',l:near.map(world.row)})}
  for(const c of wss.clients)if(!here.includes(c))c.fresh=true},100);
// message rate is 60 a second at most, and damage 400 a second at most
setInterval(()=>{for(const c of wss.clients){c.count=0;c.spent=0;if(Date.now()-c.at>60000)c.terminate()}},1000);
// a party nobody in it has been online for in 30 minutes is forgotten
const seen=new Map();setInterval(()=>{const now=Date.now(),on=new Set([...wss.clients].map(c=>c.key));for(const[k,p]of parties){if([...p.keys].some(x=>on.has(x)))seen.set(p,now);else if(now-(seen.get(p)||seen.set(p,now).get(p))>18e5){for(const x of p.keys)parties.delete(x);seen.delete(p)}}},60000);
web.listen(PORT,()=>console.log('listening on '+PORT));
