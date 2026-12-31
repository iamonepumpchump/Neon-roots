// Private rooms for the playable page (three/play.html): up to four friends with the same link. Nothing here touches the live game.
// The server only knows who is in which area and passes messages along. The first one in an area runs its enemies.
const rooms=new Map(),MAX=4,WAIT=4000;
const send=(c,m)=>{if(c.readyState===1&&c.bufferedAmount<2e5)c.send(typeof m==='string'?m:JSON.stringify(m))};
function roster(code){const L=rooms.get(code);if(!L)return;const now=Date.now(),up=[...L].filter(c=>c.zone&&now-c.at<WAIT),host={};for(const c of up.sort((a,b)=>a.since-b.since||a.rid-b.rid))host[c.zone]??=c.rid;for(const c of L)send(c,{t:'who',you:c.rid,all:up.map(o=>[o.rid,o.zone]),host})}
let next=1;
exports.join=(c,url)=>{const code=(/[?&]room=([a-z0-9]{8,16})(&|$)/.exec(url)||[])[1];if(!code)return c.close(1008,'no room');
  let L=rooms.get(code);if(!L){if(rooms.size>=40)return c.close(1013,'full');rooms.set(code,L=new Set)}if(L.size>=MAX)return c.close(1013,'room full');
  L.add(c);c.rid=next++;c.at=Date.now();c.count=0;c.zone='';c.since=0;
  const out=()=>{L.delete(c);if(!L.size)rooms.delete(code);else roster(code)};
  c.on('error',()=>{});c.on('close',out);
  c.on('message',raw=>{if(++c.count>60)return c.close(1008,'too fast');const quiet=Date.now()-c.at>WAIT;c.at=Date.now();let m;try{m=JSON.parse(raw)}catch(e){return}if(!m||typeof m!=='object')return;
    if(m.t==='z'){if(typeof m.z==='string'&&/^[a-z]{2,10}$/.test(m.z)&&c.zone!==m.z){c.zone=m.z;c.since=Date.now();roster(code)}return}
    if(quiet){c.since=Date.now();roster(code)}
    if(m.t==='r'&&m.d&&typeof m.d==='object'){const s=JSON.stringify({t:'r',f:c.rid,d:m.d});for(const o of L)if(o!==c&&(m.to?o.rid===m.to:o.zone===c.zone))send(o,s)}});
  roster(code)};
setInterval(()=>{for(const k of rooms.keys())roster(k)},1000).unref?.();
