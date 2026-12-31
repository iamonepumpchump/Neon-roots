// Precinct 9: the first building you fight through. The rooms come from zone_precinct.py. Here: furniture, doors, the alarm, loot spots,
// what changes on each run, and how guards find their way from room to room. One run lasts until five minutes after you leave.
import*as THREE from'three';
const HK=Math.sqrt(2/3),AGAIN=300000,NEVER=9e15;
const rand=seed=>()=>(seed=(seed*16807+11)%2147483647)/2147483647;
const pix=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;return t};
const M_={},mat=(k,o)=>M_[k]||(M_[k]=new THREE.MeshLambertMaterial(typeof o==='function'?{map:o()}:o)),plain=c=>mat(c,{color:c}),neon=(k,c)=>M_['n'+k]||(M_['n'+k]=new THREE.MeshBasicMaterial({color:new THREE.Color(c)}));
const speck=(q,w,h,c,n,s)=>{const r=rand(s);q.fillStyle=c;for(let i=0;i<n;i++)q.fillRect(r()*w|0,r()*h|0,1+r()*3|0,1+r()*2|0)};
const T={
  wood:()=>pix(66,30,(q,w,h)=>{q.fillStyle='#6d5240';q.fillRect(0,0,w,h);q.fillStyle='#5d4536';for(let y=5;y<h;y+=7)q.fillRect(0,y,w,1);q.fillStyle='#87684f';q.fillRect(0,0,w,1);speck(q,w,h,'#4a372c',22,5);q.fillStyle='#cfc8b8';q.fillRect(8,6,11,14);q.fillRect(23,12,10,12);q.fillStyle='#8d8778';for(let y=8;y<18;y+=3)q.fillRect(10,y,7,1)}),
  drawer:()=>pix(66,20,(q,w,h)=>{q.fillStyle='#544034';q.fillRect(0,0,w,h);q.fillStyle='#2a2028';for(const x of[2,44]){q.strokeStyle='#2a2028';q.strokeRect(x+.5,2.5,19,7);q.strokeRect(x+.5,10.5,19,7);q.fillRect(x+8,5,5,2);q.fillRect(x+8,13,5,2)}q.fillStyle='#2e2329';q.fillRect(23,3,20,17)}),
  steel:()=>pix(38,44,(q,w,h)=>{q.fillStyle='#59626f';q.fillRect(0,0,w,h);for(let y=1;y<h;y+=14){q.strokeStyle='#23232d';q.strokeRect(1.5,y+.5,w-4,12);q.fillStyle='#8f9aa8';q.fillRect(2,y+1,w-5,1);q.fillStyle='#c9ced6';q.fillRect(14,y+5,10,2);q.fillStyle='#d8cfa8';q.fillRect(15,y+8,8,2)}speck(q,w,h,'#7a5238',12,3)}),
  locker:()=>pix(84,60,(q,w,h)=>{for(let i=0;i<6;i++){const x=i*14;q.fillStyle=i%5===2?'#4b5c78':'#46566e';q.fillRect(x,0,14,h);q.fillStyle='#22222d';q.fillRect(x,0,1,h);q.fillStyle='#6f84a4';q.fillRect(x+1,1,1,h-2);q.fillStyle='#262838';for(let y=6;y<16;y+=3)q.fillRect(x+4,y,7,1);q.fillStyle='#c9ced6';q.fillRect(x+10,30,2,5);q.fillStyle='#d8cfa8';q.fillRect(x+5,20,5,3)}q.fillStyle='#22222d';q.fillRect(0,h-2,w,2);speck(q,w,h,'#7a5238',26,8)}),
  counter:()=>pix(150,30,(q,w,h)=>{q.fillStyle='#33405a';q.fillRect(0,0,w,h);q.fillStyle='#4a7cb0';q.fillRect(0,7,w,3);q.fillStyle='#1f2636';for(let x=0;x<w;x+=25)q.fillRect(x,0,1,h);q.fillRect(0,h-4,w,4);speck(q,w,h,'#5b6a86',24,4);q.fillStyle='#d8d2c4';q.font='bold 13px sans-serif';q.textAlign='center';q.fillText('9',75,24)}),
  gear:()=>pix(30,22,(q,w,h)=>{q.fillStyle='#4f5b45';q.fillRect(0,0,w,h);q.fillStyle='#39422f';q.fillRect(0,7,w,1);q.fillRect(5,0,2,h);q.fillRect(23,0,2,h);q.fillStyle='#c9a23a';q.fillRect(11,9,8,5);q.fillStyle='#7d8b6c';q.fillRect(0,0,w,1)}),
  bench:()=>pix(80,30,(q,w,h)=>{q.fillStyle='#5a4a44';q.fillRect(0,0,w,h);q.fillStyle='#c8453a';q.fillRect(6,5,16,9);q.fillStyle='#a4acba';q.fillRect(30,6,18,2);q.fillRect(34,12,3,9);q.fillRect(56,5,3,14);q.fillStyle='#ffc93c';q.fillRect(64,8,9,5);speck(q,w,h,'#2e2630',20,6)}),
  door:()=>pix(84,60,(q,w,h)=>{q.fillStyle='#4a4f5c';q.fillRect(0,0,w,h);q.fillStyle='#363a46';for(let y=8;y<h;y+=9)q.fillRect(0,y,w,2);q.fillStyle='#6b7280';for(let y=10;y<h;y+=9)q.fillRect(0,y,w,1);q.fillStyle='#22222b';q.fillRect(41,0,2,h);for(let x=0;x<w;x++)for(let y=48;y<56;y++){q.fillStyle=(x+y)/5&1?'#c99a34':'#26232b';q.fillRect(x,y,1,1)}speck(q,w,h,'#7a5238',20,2)})};
const box=(g,m,x,y,z,w,h,d)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y*HK+h*HK/2,z);o.scale.y=HK;o.castShadow=o.receiveShadow=true;g.add(o);return o};
const faces=(side,top)=>[side,side,top,top,side,side];
const LOOTS=['desk','cabinet','lockers','gear','tools'];
const MAKE={
  desk(g){box(g,faces(mat('drawer',T.drawer),mat('wood',T.wood)),0,0,0,66,22,30);box(g,plain('#23212b'),-2,22,-7,20,14,3);box(g,neon('scr','#6fd0ff'),-2,24,-5.2,17,10,.6);box(g,plain('#3a3742'),-2,22,4,18,1.5,7);box(g,plain('#33405a'),6,0,24,13,13,11);box(g,plain('#2a3348'),6,13,29,13,13,2)},
  cabinet(g){box(g,faces(mat('steel',T.steel),plain('#6b7480')),0,0,0,38,44,18);box(g,plain('#a8794c'),-7,44,0,14,8,11)},
  lockers(g){box(g,faces(mat('locker',T.locker),plain('#5a6c88')),0,0,0,84,60,18)},
  bench(g){box(g,plain('#5d6b86'),0,9,0,70,4,16);for(const x of[-28,28])box(g,plain('#2e2b36'),x,0,0,4,9,14)},
  barricade(g){box(g,plain('#8a93a4'),0,0,0,54,26,8);box(g,plain('#c99a34'),0,17,4.4,54,5,.8);box(g,neon('blue','#5ab4ff'),0,26,0,10,3,6);for(const x of[-22,22])box(g,plain('#3a3742'),x,0,0,5,4,18)},
  gear(g){box(g,faces(mat('gear',T.gear),plain('#66745a')),0,0,0,30,20,24)},
  counter(g){box(g,faces(mat('counter',T.counter),plain('#7d6250')),0,0,0,150,28,24);box(g,plain('#23212b'),-42,28,-3,20,14,4);box(g,neon('scr2','#8ff0b0'),-42,30,-5.4,16,9,.6);box(g,plain('#3a3742'),11,28,0,13,4,11);box(g,neon('buz','#ff5a4a'),11,32,0,6,2.5,6)},
  tools(g){box(g,faces(plain('#4b3f3c'),mat('bench',T.bench)),0,0,0,80,24,26);box(g,plain('#c8453a'),24,24,-4,20,11,12)},
  rail(g,o){box(g,plain('#4a7cb0'),0,14,0,o.w,4,5);for(let x=-o.w/2+3;x<=o.w/2-2;x+=(o.w-6)/Math.max(1,Math.round(o.w/44)))box(g,plain('#8a93a4'),x,0,0,4,18,5)},
  detector(g){for(const x of[-32,32]){box(g,plain('#8a93a4'),x,0,0,7,78,12);box(g,neon('det','#59ffb0'),x-Math.sign(x)*3.8,8,0,.8,60,3)}box(g,plain('#6b7280'),0,78,0,71,10,12);box(g,neon('det','#59ffb0'),0,81,6.4,30,4,.8)},
  steps(g){for(let i=0;i<6;i++)box(g,plain(['#5a5866','#535160','#4c4a58','#454350','#3e3c48','#363440'][i]),0,0,40-i*15,112,Math.max(1,8-i*1.4),15);for(const x of[-58,58])box(g,plain('#8a93a4'),x,0,0,4,26,96);box(g,mat('door',T.door),0,0,-44,112,64,5);box(g,neon('shut','#ff5a4a'),0,66,-44,112,3,6)},
  van(g,o){const b=plain(o.c?'#3a4663':'#424b5c'),w=plain('#b9b4a8');box(g,b,-14,9,0,84,36,48);box(g,w,-14,22,0,84.8,7,48.8);box(g,b,40,9,0,28,24,46);box(g,plain('#8fc0d8'),36,33,0,18,9,42);box(g,plain('#23212b'),54.6,11,0,2,9,40);for(const x of[-40,40])for(const z of[-22,22])box(g,plain('#1c1a22'),x,0,z,17,14,8);box(g,neon('lr','#ff4a3a'),30,45,-10,8,4,14);box(g,neon('lb','#4a8aff'),30,45,10,8,4,14)}};
export function makePrecinct({F,me,net,store,zone,map,say,L}){
  let R=store('nrplay1p9')||null,on=false,g=null,rooms=[],doors=[],items=[],beacons=[],lampsAt=[],side=null,callT=0,calls=0,flash=0,pre=null,syncT=0,veil=null;
  const save=()=>store('nrplay1p9',R),inside=()=>zone()==='precinct';
  const fresh=seed=>({seed:seed||1+Math.random()*2147483000|0,open:[],broken:[],alarm:0,n:0,left:0});
  // what this run holds, all from one number, so friends get the same building
  function pick(M){const r=rand(R.seed);for(let i=0;i<5;i++)r();const mix=a=>{for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
    const n=M.camps.length,el=n-M.elites+(r()<.5?0:2),men=new Set([r()<.5?0:1,...mix([...Array(n-M.elites).keys()].slice(2)).slice(0,11)]);
    const ids=mix(M.things.filter(t=>t.id&&LOOTS.includes(t.k)).map(t=>t.id)).slice(0,9),extra=mix(M.doors.filter(d=>d.lock===2).map(d=>d.id))[0];
    return{live:i=>i===el||i===el+1||men.has(i),loot:new Set(ids),extra}}
  // called when he walks in from the street
  function begin(){if(R&&(!R.left||Date.now()-R.left<AGAIN)&&!R.done){R.left=0;save();return false}R=fresh();save();return true}
  const usable=()=>R||(R=fresh());
  const shutNow=d=>(d.lock===1||d.id===side.extra)&&!R.open.includes(d.id);
  function build(){const M=map();usable();side=pick(M);rooms=M.rooms;g=new THREE.Group;items=[];
    for(const t of M.things){const o=new THREE.Group;MAKE[t.k](o,t);o.position.set(t.u,0,t.v);if(t.al==='v')o.rotation.y=Math.PI/2;g.add(o);if(t.id&&side.loot.has(t.id)){const v=t.al==='v',w=v?t.d:t.w,d=v?t.w:t.d,e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w+3,({desk:24,cabinet:46,lockers:61,gear:22,tools:26})[t.k]*HK,d+3)),neon('gold','#ffc93c'));e.position.set(t.u,({desk:24,cabinet:46,lockers:61,gear:22,tools:26})[t.k]*HK/2,t.v);e.visible=false;g.add(e);items.push({kind:({desk:'desk',cabinet:'desk',lockers:'locker',gear:'gear',tools:'gear'})[t.k],id:t.id,u:t.u,v:t.v,r:Math.max(w,d)/2+30,line:e})}}
    M.buildings=M.buildings.filter(b=>!b.door);doors=M.doors.map(d=>{const D={...d,y:0},u=d.al==='u',lk=shutNow(d);D.lit=[];for(const k of[-1,1]){const p=k*(d.w/2+3),m=box(g,plain('#7c8494'),d.u+(u?p:0),0,d.v+(u?0:p),u?7:13,50,u?13:7);D.lit.push(box(g,neon(lk?'red':'ok',lk?'#ff4a3a':'#59c8ff'),d.u+(u?p-k*3.8:0),6,d.v+(u?0:p-k*3.8),u?1:4,38,u?4:1))}
      if(lk){const o=box(g,faces(mat('door',T.door),plain('#6b7280')),d.u,0,d.v,u?d.w:7,46,u?7:d.w);D.leaf=o;const bar=new THREE.Mesh(new THREE.BoxGeometry(u?d.w:9,4,u?9:d.w),neon('red','#ff4a3a'));bar.position.y=25;o.add(bar);D.y0=o.position.y;D.wall={u0:u?d.u-d.w/2:d.u-4,u1:u?d.u+d.w/2:d.u+4,v0:u?d.v-4:d.v-d.w/2,v1:u?d.v+4:d.v+d.w/2,plain:1,door:1,c:[150,60,50],h:46};M.buildings.push(D.wall)}return D});
    M.shut=doors.filter(d=>d.wall).map(d=>[d.wall.u0-9,d.wall.v0-9,d.wall.u1+9,d.wall.v1+9]);
    for(const p of M.panels){p.o=box(g,plain('#c99a34'),p.u,26,p.v,18,22,4);p.l=box(g,neon('pan'+p.id,'#ff3a2a'),p.u,34,p.v+2.6,9,8,1.5);if(R.broken.includes(p.id))smashed(p)}
    F().api.scene.add(g);const sp=F().api.spots;beacons=sp.filter(s=>s[3]==='#ff2a1a');lampsAt=sp.filter(s=>s[3]!=='#ff2a1a').map(s=>[s,s[4]]);callT=6;calls=0;pre=null;F().walls(M);on=true}
  const smashed=p=>{p.l.visible=false;p.o.material=plain('#3a3742');p.o.rotation.z=.16};
  function enter(){leave();if(inside())build()}
  function leave(){if(!on)return;on=false;const M=map();M.buildings=M.buildings.filter(b=>!b.door);M.shut=null;F().api.scene.remove(g);g.traverse(o=>o.geometry&&o.geometry.dispose());g=null;for(const[s,p]of lampsAt)s[4]=p;R.left=Date.now();save();if(veil)veil.style.opacity=0}
  // ---------- doors ----------
  function unlock(id,quiet){const d=doors.find(d=>d.id===id);if(!d||!d.wall)return;const M=map();M.buildings=M.buildings.filter(b=>b!==d.wall);d.wall=null;M.shut=doors.filter(d=>d.wall).map(d=>[d.wall.u0-9,d.wall.v0-9,d.wall.u1+9,d.wall.v1+9]);d.going=true;for(const l of d.lit)l.material=neon('ok','#59c8ff');F().walls(M);if(!quiet)F().sfx('thud',{u:d.u,v:d.v},{rate:.7});L().redraw()}
  function share(){R.n++;save();net.send({p:pack()})}
  const pack=()=>[R.seed,R.open,R.broken,R.alarm,R.n];
  // a friend's phone tells what has changed. Whoever was here first decides which run it is
  function merge(p,host){if(!Array.isArray(p)||!inside()||!on)return;const[seed,open,broken,alarm,n]=p;if(!Number.isFinite(seed)||!Array.isArray(open)||!Array.isArray(broken))return;
    if(seed!==R.seed){if(!host)return;R=fresh(seed);R.open=open.map(String).slice(0,9);R.broken=broken.map(String).slice(0,4);R.alarm=alarm?1:0;R.n=+n||0;save();L().again();return}
    for(const id of open.map(String))if(!R.open.includes(id)&&doors.some(d=>d.id===id)){R.open.push(id);unlock(id)}
    for(const id of broken.map(String)){const q=map().panels.find(q=>q.id===id);if(q&&!R.broken.includes(id)){R.broken.push(id);smashed(q)}}
    if(+n>R.n){R.n=+n;if(!!alarm!==!!R.alarm)alarm?ring():quiet()}save()}
  // ---------- the alarm ----------
  function ring(){if(R.alarm)return;R.alarm=1;callT=5;say('ALARM. Smash a yellow panel to stop it','#ff5a4a');for(const f of F().foes)if(!f.far&&!f.dead&&F().dist(f,me())<14)f.mad=true}
  function quiet(){if(!R.alarm)return;R.alarm=0;say('The alarm stops','#8ff0b0')}
  function trip(){if(R.alarm||R.broken.length>=map().panels.length)return;ring();share()}
  function smash(p){if(R.broken.includes(p.id))return;R.broken.push(p.id);smashed(p);for(let i=0;i<3;i++)F().rip(p.u,p.v+8,false);quiet();if(R.broken.length>=map().panels.length)setTimeout(()=>on&&say('No panels left. No more alarms','#8ff0b0'),1500);share()}
  // guards keep coming from the far door while it rings: three every eight seconds, seven at a time, twenty in a run
  function call(){if(calls>=20||F().foes.filter(f=>f.nid&&f.nid[0]==='r'&&!f.dead).length>=7)return;const m=me(),far=[...map().calls].sort((a,b)=>Math.hypot(b[0]-m.u,b[1]-m.v)-Math.hypot(a[0]-m.u,a[1]-m.v))[0];
    for(let i=0;i<3;i++){const f=tough(F().camp('riot',far[0]+i*24-24,far[1]));f.nid='r'+Math.random().toString(36).slice(2,8);f.mad=true;calls++}}
  // in here they are tougher than in the street: half again the health, hit a third harder, a little quicker
  function tough(f){f.k={...f.k,dmg:f.k.gun?f.k.dmg:Math.round(f.k.dmg*1.35),sp:f.k.sp*1.12};f.hp=f.max=Math.round(f.max*1.5);return f}
  // ---------- each moment ----------
  function tick(dt){if(!on||!inside())return;const m=me(),M=map();flash+=dt;
    for(const d of doors)if(d.going&&d.leaf){d.y+=dt*70;d.leaf.position.y=d.y0-d.y;if(d.y>60){g.remove(d.leaf);d.leaf=null;d.going=false}}
    for(const i of items){const s=Math.hypot(m.u-i.u,m.v-i.v)<170&&i.ok();i.line.visible=s}
    const[du,dv]=M.detect;if(pre!==null&&Math.abs(m.u-du)<34&&(pre-dv)*(m.v-dv)<0)trip();pre=m.v;
    const k=R.alarm?.5+.5*Math.sin(flash*7):0;for(const b of beacons)b[4]=R.alarm?3000+30000*k:0;for(const[s,p]of lampsAt)s[4]=R.alarm?p*.45:p;
    if(!veil){veil=document.createElement('div');veil.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 70px 12px #ff2a1a;z-index:1';document.body.appendChild(veil)}veil.style.opacity=R.alarm?+.08+.2*k:0;
    if(net.runs()){if(R.alarm&&(callT-=dt)<=0){callT=8;call()}if((syncT-=dt)<=0){syncT=1;if(net.here().length)net.send({p:pack()})}}}
  // ---------- things to hold the button at ----------
  function spots(ready){if(!on)return[];const A=[],M=map(),act=(id,n,verb,u,v,r,t,ok,done)=>A.push({kind:'act',id,n,verb,u,v,r,t,ok,done});
    for(const i of items){const s={kind:i.kind,id:i.id,u:i.u,v:i.v,r:i.r};i.ok=()=>ready(s);A.push(s)}
    for(const p of M.panels)act(p.id,'Alarm panel','Hold to smash',p.u,p.v+14,46,1,()=>!R.broken.includes(p.id),()=>smash(p));
    act('buzzer','Door buzzer','Hold to buzz',...M.buzzer,72,1.2,()=>doors.some(d=>d.wall),()=>{for(const d of doors)if(d.wall){R.open.push(d.id);unlock(d.id)}say('The red doors open','#8ff0b0');share()});
    for(const d of M.doors)if(d.lock)act(d.id,'Loud: sets off the alarm','Hold to force it',d.u,d.v,52,3.2,()=>doors.some(o=>o.id===d.id&&o.wall),()=>{R.open.push(d.id);unlock(d.id);for(let i=0;i<3;i++)F().rip(d.u,d.v,false);share();trip()});
    return A}
  // ---------- walls and ways ----------
  const cuts=(b,a,c,p)=>{let t0=0,t1=1;const dx=c.u-a.u,dy=c.v-a.v;for(const[q,r]of[[-dx,a.u-b.u0+p],[dx,b.u1+p-a.u],[-dy,a.v-b.v0+p],[dy,b.v1+p-a.v]]){if(q===0){if(r<0)return false;continue}const t=r/q;if(q<0){if(t>t1)return false;if(t>t0)t0=t}else{if(t<t0)return false;if(t<t1)t1=t}}return true};
  const wall=(a,b,p=0)=>on&&map().buildings.some(w=>cuts(w,a,b,p));
  const roomOf=p=>{let best=null,q=1e9;for(const r of rooms){const x=Math.max(r.u0-p.u,0,p.u-r.u1),y=Math.max(r.v0-p.v,0,p.v-r.v1),d=x*x+y*y;if(d<q){q=d;best=r.id}}return best};
  // null: walk straight there. Otherwise the next point on the way. If every way is locked he stays where he is
  function route(f,t){if(!on||!wall(f,t,8.5))return null;const a=roomOf(f),b=roomOf(t),open=doors.filter(d=>!d.wall);let d=null;
    if(a===b){d=open.filter(d=>(d.a===a||d.b===a)).sort((p,q)=>Math.hypot(p.u-f.u,p.v-f.v)-Math.hypot(q.u-f.u,q.v-f.v))[0];return d&&Math.hypot(d.u-f.u,d.v-f.v)<60?{u:d.u+(d.al==='v'?Math.sign(t.u-d.u)*40:0),v:d.v+(d.al==='u'?Math.sign(t.v-d.v)*40:0)}:null}
    const from={[a]:null},q=[a];while(q.length&&!(b in from)){const r=q.shift();for(const o of open){const n=o.a===r?o.b:o.b===r?o.a:null;if(n&&!(n in from)){from[n]=[r,o];q.push(n)}}}
    if(!(b in from))return{u:f.u,v:f.v};let r=b;while(from[r]){d=from[r][1];if(from[r][0]===a)break;r=from[r][0]}
    const s=d.al==='v'?Math.sign(d.u-f.u)||1:Math.sign(d.v-f.v)||1,off=d.al==='v'?Math.abs(f.v-d.v):Math.abs(f.u-d.u),gap=d.al==='v'?Math.abs(f.u-d.u):Math.abs(f.v-d.v);
    const k=off<20&&gap<44?34:-24;return{u:d.u+(d.al==='v'?s*k:0),v:d.v+(d.al==='u'?s*k:0)}}
  return{tough,begin,enter,leave,tick,spots,merge,wall,route,NEVER,inside,skip:i=>{usable();return!pick(map()).live(i)},alarm:()=>on&&!!R.alarm,get run(){return R},trip,doors:()=>doors,
    status:()=>R&&R.alarm?['ALARM','#ff5a4a']:R&&R.broken.length>=2?['Alarms broken','#8ff0b0']:['Quiet','#9fb4d8']}}
