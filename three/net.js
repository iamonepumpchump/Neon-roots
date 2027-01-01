// Playing with a friend: a private link, up to four people. Whoever was in an area first runs its enemies; the others see the same
// ones and send their hits. Every phone judges its own dodges, so a slow signal never lands a blow you stepped out of.
const URL_=window.NR_SERVER||'wss://neon-roots-server.onrender.com',N=x=>Number.isFinite(x)?x:0,r1=x=>Math.round(x*10)/10;
export function makeNet({F,zone,zoneName,say,changed,extra}){
  let ws=null,room=null,me=0,all=[],host={},pals=new Map,tries=0,acc=0,slow=0,told=new Set,stop=false,knew=false,synced=false;
  const here=()=>[...pals.values()].filter(p=>p.zone===zone()&&p.s&&performance.now()-p.at<4000);
  const on=()=>!!ws&&ws.readyState===1&&me>0,runs=()=>!on()||!host[zone()]||host[zone()]===me;
  const tx=(d,to)=>{if(on()&&(to||here().length))ws.send(JSON.stringify({t:'r',d,to}))};
  function open(code){room=code;stop=false;connect()}
  function connect(){if(stop||!room)return;const w=ws=new WebSocket(URL_+'/rooms?room='+room),slowT=setTimeout(()=>say('Waking the server. This can take a minute'),2500);
    w.onopen=()=>{clearTimeout(slowT);tries=0;w.send(JSON.stringify({t:'z',z:zone()}))};
    w.onclose=e=>{clearTimeout(slowT);if(ws!==w)return;ws=null;me=0;for(const p of pals.values())p.b?.gone();pals.clear();host={};changed();if(e.reason==='room full'){stop=true;return say('That game already has four people')}if(!stop)setTimeout(connect,Math.min(15000,1500*++tries))};
    w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}if(m.t==='who')who(m);else if(m.t==='r'&&m.d)rx(m.f,m.d)}}
  function who(m){const was=runs();me=m.you;host=m.host||{};const seen=new Set;for(const[id,z]of m.all||[]){if(id===me)continue;seen.add(id);let p=pals.get(id);if(!p){p={id,zone:z,s:null,at:0};pals.set(id,p);say('A friend joined you')}if(p.zone!==z){p.zone=z;p.b?.hide();p.s=null;say('Your friend went to '+zoneName(z));for(const f of[...F().foes])if(f.far===id&&f.nid[0]==='b')F().removeFoe(f)}}
    for(const[id,p]of pals)if(!seen.has(id)){p.b?.gone();pals.delete(id);say('Your friend left');for(const f of[...F().foes])if(f.far===id&&f.nid[0]==='b')F().removeFoe(f)}
    // whoever runs this area can change, for example when the first one leaves or locks the phone
    const now=runs();for(const f of F().foes){if(f.nid&&f.nid[0]!=='b'){const o=now?0:host[zone()];if((f.far||0)!==o)F().hand(f,o)}}if(was!==now||!knew){knew=true;changed()}}
  function rx(from,d){const p=pals.get(from);if(!p)return;
    if(d.s){p.s=d.s.map(N);p.at=performance.now();p.wk=String(d.w).slice(0,8);if(p.u===undefined||Math.hypot(p.u-p.s[0],p.v-p.s[1])>160){p.u=p.s[0];p.v=p.s[1]}}
    if(p.zone!==zone())return;
    if(d.l)alive(from,d.l);if(d.e)for(const e of d.e)row(from,e);if(d.w8)for(const w of d.w8)F().farWind(find(w[0],from),w);
    if(d.h){const f=find(d.h[0],0);if(f&&!f.dead)F().hitFrom(f,N(d.h[1]),N(d.h[2]),String(d.h[3]),{u:N(d.h[4]),v:N(d.h[5])},p)}
    if(d.x){const f=find(d.x[0],from);if(f&&!f.dead)F().farKill(f,String(d.x[1]),N(d.x[2]),{u:N(d.x[3]),v:N(d.x[4])})}
    if(d.p&&extra)extra(d.p,host[zone()]===from);
    if(d.b)F().farBomb(...d.b.slice(0,4).map(N))}
  const find=(nid,owner)=>F().foes.find(f=>f.nid===nid&&!f.gone&&(f.far||0)===(owner||0));
  // every second: the full list of who is alive. Anything missing from it is gone, anything new is made
  function alive(from,L){if(from===host[zone()])synced=true;const mine=L[0]===1,seen=new Set;for(const e of L.slice(1,120)){const nid=String(e[0]);seen.add(nid);if(mine===false)continue;if(!find(nid,from)&&!F().foes.some(f=>f.nid===nid&&f.dead))F().farFoe(from,nid,String(e[1]),N(e[2]),N(e[3]),N(e[4]),N(e[5]),e[6]?String(e[6]).slice(0,20):'')}
    for(const f of[...F().foes])if(f.far===from&&!f.dead&&!seen.has(f.nid)&&++f.lost>1)F().removeFoe(f);else if(seen.has(f.nid))f.lost=0}
  function row(from,e){const f=find(String(e[0]),from);if(!f||f.dead)return;f.net={u:N(e[1]),v:N(e[2]),z:N(e[3]),dir:N(e[4])&7,row:Math.max(0,Math.min(f.anim.rows-1,N(e[5])|0)),mad:!!(e[7]&1),wind:!!(e[7]&2)};f.hp=N(e[6])}
  function tick(dt,state){for(const p of pals.values()){if(p.zone!==zone()||!p.s){continue}p.b||=F().buddy();const k=Math.min(1,dt*11);p.u+=(p.s[0]-p.u)*k;p.v+=(p.s[1]-p.v)*k;p.b.show(dt,p)}
    if(!on())return;acc+=dt;if(acc<.09)return;slow+=acc;acc=0;
    if(!here().length&&!pals.size){if(slow>1){slow=0;ws.send(JSON.stringify({t:'z',z:zone()}))}return}
    const d={s:state.s,w:state.w},mine=F().foes.filter(f=>f.nid&&!f.far&&!f.dead&&!f.gone),E=[],W=[];
    for(const f of mine){if(!here().some(p=>Math.hypot(p.s[0]-f.u,p.s[1]-f.v)<620))continue;E.push([f.nid,r1(f.u),r1(f.v),Math.round(f.z),f.dir,F().drawn(f),Math.round(f.hp),(f.mad?1:0)|(f.wind?2:0)]);if(f.wind&&!f.wind.sent){f.wind.sent=true;const w=f.wind;W.push([f.nid,w.lane?1:w.slam?2:w.shot?3:w.leap?4:0,r1(w.u),r1(w.v),w.lane?w.a:w.r,w.time-w.t,w.len||0,w.wide||0])}}
    if(E.length)d.e=E.slice(0,60);if(W.length)d.w8=W;if(slow>1){slow=0;d.l=[1,...mine.map(f=>[f.nid,f.id,Math.round(f.u),Math.round(f.v),f.max,f.s,f.name||''])]}
    ws.send(JSON.stringify({t:'r',d}))}
  return{open,tick,on,runs,here,send:d=>tx(d),pals:()=>[...pals.values()],id:()=>me,room:()=>room,count:()=>pals.size,
    synced:()=>synced,
    moved(){synced=false;if(on())ws.send(JSON.stringify({t:'z',z:zone()}));for(const p of pals.values()){p.b?.hide();p.u=undefined;p.s=null}},
    hit:(f,n,level,kind,from)=>tx({h:[f.nid,r1(n),level,kind,r1(from.u),r1(from.v)]},f.far),died:(f,kind,level,from)=>tx({x:[f.nid,kind,level,r1(from.u),r1(from.v)]}),bomb:(...a)=>tx({b:a.map(r1)}),
    close(){stop=true;ws?.close();room=null}}}
