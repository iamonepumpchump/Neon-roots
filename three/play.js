// The playable game: separate zones joined by gates, the mini map, and who lives where. The fighting is the approved fight test
// (fight.js) and the streets are main.js. Zone data: zones.py. Edit this file directly.
import{makeLoot}from'./loot.js';
import{makeNet}from'./net.js';
import{makePrecinct}from'./precinct.js';
import{makeKeep}from'./keep.js';
const $=i=>document.getElementById(i),T=28,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
// Start over: the bag is written again as the page closes, so the old game is cleared here, on the way back in, before anything reads it
try{if(localStorage.getItem('nrplay1wipe')){for(const k of['nrplay1','nrplay1dead','nrplay1bag','nrplay1p9','nrplay1wipe'])localStorage.removeItem(k)}}catch(e){}
// the approved zone picture (Dec 30). wx, wy: where it sits on the world map
const ZONES={uptown:{n:'Uptown',danger:'safe',hard:'No fighting',only:'Shops, crafting, storage',file:'zone_uptown.json',wx:.5,wy:.09},
  home:{n:'Home Block',danger:'carry',hard:'Easiest',only:'Pressed steel',file:'zone_home.json',wx:.25,wy:.33},docks:{n:'Old Docks',danger:'carry',hard:'Easiest',only:'Ship brass',file:'zone_docks.json',wx:.75,wy:.33},
  alleys:{n:'The Alleys',danger:'carry',hard:'Harder',only:'Live wire',wx:.25,wy:.6},market:{n:'Night Market',danger:'carry',hard:'Harder',only:'Neon gas',wx:.75,wy:.6},
  tower:{n:'Tower Core',danger:'all',hard:'Hardest',only:'Core alloy',wx:.25,wy:.87},shrine:{n:'Shrine Gardens',danger:'carry',hard:'Hard',only:'Shrine jade',wx:.75,wy:.87},
  precinct:{n:'Precinct 9',danger:'carry',hard:'Street floor',only:'',file:'zone_precinct.json',inside:'home'},
  precells:{n:'Precinct 9',danger:'carry',hard:'The cells',only:'',file:'zone_precells.json',inside:'home'},
  evidence:{n:'Precinct 9',danger:'carry',hard:'Evidence',only:'',file:'zone_evidence.json',inside:'home'}};
const LINKS=[['home','precinct'],['precinct','precells'],['precells','evidence'],['uptown','home'],['uptown','docks'],['home','docks'],['home','alleys'],['docks','market'],['alleys','market'],['alleys','tower'],['market','shrine'],['shrine','tower']];
const COLOR={safe:'#59b7ff',carry:'#ffc93c',all:'#ff5a4a'},RULE={safe:'Nobody can fight here',carry:'Go down and you drop what you carry',all:'Go down and you drop everything'};
// day and night, by the clock, so friends always share the same sky: 26 minutes in all. 8 of full day, a 5 minute sunset, 8 of full night, a 5 minute dawn
const MIN=60000,DAY=26*MIN;const sky=(now=Date.now())=>{const t=(now+(window.skyShift||0))%DAY/MIN;const ease=x=>x*x*(3-2*x),g=t<8?0:t<13?ease((t-8)/5):t<21?1:1-ease((t-21)/5),night=t>=10.5&&t<23.5;return{night,g,dawn:t>=21,sun:Math.min(1,((t+5)%26)/18),left:(t<8?8:t<13?13:t<21?21:26)-t,name:t>=21?'Dawn':t>=8&&t<13?'Sunset':night?'Night':'Day'}};
const RING=130,WAIT={mob:60,elite:240,boss:600};
const maps={},grounds={};let L3=null,net=null;
const load=id=>maps[id]||(maps[id]=fetch(ZONES[id].file+'?14').then(r=>{if(!r.ok)throw Error(id);return r.json()}).then(m=>{for(const g of m.gates){g.danger=ZONES[g.to].danger;g.label=g.sign||ZONES[g.to].n;const o=g.out;g.safe=[g.u-(o==='u+'?40:o==='u-'?-40:0),g.v-(o==='v+'?40:o==='v-'?-40:0)]}return m}).catch(e=>{delete maps[id];throw e}));
const warm=id=>{if(!ZONES[id].file||grounds[id])return;grounds[id]=1;load(id).then(m=>{const i=new Image;i.src=m.ground_file}).catch(()=>{grounds[id]=0})};

const saved=store('nrplay1'),S=saved&&ZONES[saved.zone]?.file?saved:{zone:'uptown',fresh:1},dead=store('nrplay1dead')||{};
let P9=null;const inn=()=>!!Z&&!!Z.inside;
let F=null,Z=null,zid=S.zone,shield=0,since=9,killer='',camps=[],near=null,marker=S.marker||(S.fresh?{zone:'uptown',u:220,v:716}:null),view=null,clock=0,told=0,toldNo=0,mini=null,saveT=2,crossing=false,downT=-1,retry=0,opening=false;
const P=window.NRPLAY={busy:false,
  first(){return{map:load(zid),get at(){return S.u!==undefined?[S.u,S.v]:zid==='uptown'?[220,120]:maps.last?.start||[850,110]}}},
  weapon:()=>L3?L3.weapon():'pipe',mods:()=>L3?L3.mods():null,maxHp:()=>L3?L3.maxHp():200,killed:(f,k,l)=>{if(!inn()||!P9.killed(f))L3.killed(f,k,l)},allies:()=>inn()?P9.allies():[],ally:f=>P9.ally(f),absorb:n=>L3.absorb(n),
  calm:()=>!!Z&&Z.danger==='safe',
  inRing:(u,v)=>!!Z&&Z.gates.some(g=>g.open&&Math.hypot(u-g.safe[0],v-g.safe[1])<(g.ring||RING)),
  peace(){return P.calm()||P.inRing(F.me.u,F.me.v)},
  safe(){return P.busy||shield>0||P.peace()},
  no(){if(clock-toldNo>1.6){toldNo=clock;F.say(P.calm()?'No fighting in Uptown':'Safe ground. Step out to fight','#8ff0b0')}},
  // how far away an enemy notices him, in tiles. Drones leave you alone until you hit them
  route:(f,t)=>inn()?P9.route(f,t):null,gang:()=>inn()?2:0,wall:(a,b)=>inn()&&P9.wall(a,b),
  sight:(f,p)=>(p?p.safe:P.safe())||f.k.calm||f.back?0:f.moves&&!(inn()&&P9.wall(f,p||F.me))?9:inn()&&P9.alarm()?13:inn()&&P9.wall(f,p||F.me)?0:f.boss||f.k.tier===2?4.6:5.5,
  asleep:f=>!inn()&&F.dist(f,F.me)>19&&(f.far||!net||!net.here().some(p=>F.dist(f,p)<19)),
  // the closest one it may go for. A friend counts when he is standing and not on safe ground. Null means the player himself
  prey(f,hero){const L=net?net.here():[],A=inn()?P9.allies():[];if(!L.length&&!A.length)return null;let best=P.safe()||F.isDown()?1e9:F.dist(f,hero)*(f.prey?1:.8),who=null;for(const p of L){p.safe=!!p.s[13];if(p.safe||p.s[12]<=0)continue;const q=F.dist(f,p)*(f.prey===p?.8:1);if(q<best){best=q;who=p}}for(const p of A){const q=F.dist(f,p)*(f.prey===p?.85:1.15);if(q<best&&!P9.wall(f,p)){best=q;who=p}}return who},
  quiet:()=>(P.safe()||F.isDown()&&F.hp()<=0)&&!(net&&net.here().some(p=>!p.s[13]&&p.s[12]>0)),
  sendHit:(f,n,l,k,from)=>net&&net.hit(f,n,l,k,from),sendDead:(f,k,l,from)=>net&&net.died(f,k,l,from),sendBomb:(...a)=>net&&net.bomb(...a),
  farCame(f){if(f.nid[0]==='c'){const c=camps[+f.nid.slice(1)];if(c&&!c.f){c.f=f;c.due=0}}else if(inn())P9.came(f)},
  hurt(){since=0},
  died(from){killer=from?.k?.n||'your own pipe bomb';downT=0;L3.fell()},
  // past the barrier of a closed gate there is nothing to stand on
  shut:(u,v)=>!!Z&&Z.gates.some(g=>{if(g.open)return false;const a=g.out[0]==='v'?[u-g.u,v-g.v]:[v-g.v,u-g.u],o=g.out[1]==='+'?a[1]:-a[1];return Math.abs(a[0])<g.w/2+30&&o>-52}),
  // ---------- each moment ----------
  tick(dt){clock+=dt;skies(dt);if(!Z||P.busy)return;shield-=dt;since+=dt;const{me}=F;L3.tick(dt,F.isDown());P9.tick(dt);if(net&&F.held()){const h=F.held();net.tick(dt,{s:[...h.map(x=>Math.round(x*10)/10),Math.round(F.hp()*200/P.maxHp()),P.safe()?1:0,F.rarity()],w:F.wk()})}
    const top=P.maxHp();if(!F.isDown()&&F.hp()>top)F.setHp(top);if(!F.isDown()&&F.hp()<top){if(P.calm())F.setHp(Math.min(top,F.hp()+45*dt));else if(since>(L3.fed()?3:6))F.setHp(Math.min(top,F.hp()+(L3.fed()?14:7)*dt))}
    if(downT>=0&&(downT+=dt)>1.4&&$('fell').style.display!=='flex'){$('fellby').textContent='Knocked out by '+killer;$('fellat').textContent=Z.name;$('fell').style.display='flex'}
    for(const c of camps){const f=c.f;
      if(f){if(f.gone)c.f=null;else if(f.dead&&!c.due){const k=f.k,kind=f.boss||k.tier===2?'boss':k.elite?'elite':'mob';c.due=inn()?P9.NEVER:Date.now()+WAIT[kind]*1000;(dead[zid]||(dead[zid]={}))[c.i]=c.due;store('nrplay1dead',dead)}
        else if(!f.dead&&f.far){}
        else if(!f.dead&&(f.o.visible||net)){const h=Math.hypot(f.u-f.hm[0],f.v-f.hm[1])/T;
          // friends join in
          if(f.mad&&!c.was)for(const o of camps)if(o.f&&o.f!==f&&!o.f.mad&&!o.f.dead&&!o.f.k.calm===!f.k.calm&&o.f.o.visible&&F.dist(o.f,f)<(inn()?8:4)&&!P.wall(o.f,f))o.f.mad=true;c.was=f.mad;
          // too far from home, or he is on safe ground: they give up and walk back
          if(f.mad&&(h>(f.boss||f.k.tier===2?13:17)||P.quiet()&&(c.bored=(c.bored||0)+dt)>1.2)){F.calmDown(f);c.was=false;c.bored=0}else if(!P.quiet())c.bored=0;
          if(!f.mad&&f.hp<f.max)f.hp=Math.min(f.max,f.hp+f.max*.12*dt);
          for(const g of Z.gates){const x=f.u-g.safe[0],y=f.v-g.safe[1],q=Math.hypot(x,y),W=(g.ring||RING)+6;if(g.open&&q<W&&q>.1){const s=(W-q)*.5,u=f.u+x/q*s,v=f.v+y/q*s;if(F.free(u,v)){f.u=u;f.v=v}}}}}
      else if((!net||net.runs())&&c.due&&Date.now()>c.due&&(!c.late||wasNight)&&Math.hypot(me.u-c.u,me.v-c.v)>15*T)wakeUp(c)}
    // gates
    let g=null,best=170;for(const x of Z.gates){const q=Math.hypot(me.u-x.u,me.v-x.v);if(q<best){best=q;g=x}if(q<420&&x.open)warm(x.to)}
    if(g!==near){near=g;gateCard()}
    if(g&&g.open&&!F.isDown()&&atGate(g))cross(g);
    if(downT<0&&marker&&marker.zone===zid&&Math.hypot(me.u-marker.u,me.v-marker.v)<34){marker=null}
    if((saveT-=dt)<=0){saveT=2;save()}},
  // ---------- drawn over the picture: his direction to a marker, and the mini map ----------
  frame(og,at,d){smooth();if(!Z||P.busy)return;const{me}=F;
    if(marker){const t=way(marker);if(t){const[x,y]=at(t.u,t.v,34+Math.sin(clock*4)*4),w=innerWidth*d,h=innerHeight*d,X=clamp(x,26*d,w-26*d),Y=clamp(y,150*d,h-260*d);og.save();og.translate(X,Y);if(X!==x||Y!==y)og.rotate(Math.atan2(y-Y,x-X)-Math.PI/2);og.fillStyle='#2ff3ff';og.strokeStyle='#0b090e';og.lineWidth=3*d;og.beginPath();og.moveTo(0,9*d);og.lineTo(-8*d,-6*d);og.lineTo(0,-2*d);og.lineTo(8*d,-6*d);og.closePath();og.stroke();og.fill();og.restore()}}
    if(net)for(const p of net.here()){const[x,y]=at(p.u,p.v,86);og.save();og.font=`700 ${12*d}px system-ui,sans-serif`;og.textAlign='center';og.lineWidth=4*d;og.strokeStyle='#0b090e';og.strokeText('Friend',x,y);og.fillStyle='#59ffb0';og.fillText('Friend',x,y);const w=38*d;og.fillStyle='#0b090e';og.fillRect(x-w/2-d,y+4*d,w+2*d,6*d);og.fillStyle='#59ffb0';og.fillRect(x-w/2,y+5*d,w*clamp(p.s[12]/200,0,1),4*d);og.restore()}
    for(const s of Z.spots||[])if(s.who&&F.dist(s,me)<9){const[x,y]=at(s.pu??s.u,s.pv??s.v,80),r=s.id&&L3.folk.ready(s.id);og.save();og.font=`700 ${12*d}px system-ui,sans-serif`;og.textAlign='center';og.lineWidth=4*d;og.strokeStyle='#0b090e';og.strokeText(s.who,x,y);og.fillStyle=r?'#8ff0b0':'#ffe08a';og.fillText(s.who,x,y);og.restore()}
    for(const s of Z.ways||[])if(F.dist(s,me)<14){const[x,y]=at(s.u,s.v,40+Math.sin(clock*4)*4);og.save();og.font=`800 ${13*d}px system-ui,sans-serif`;og.textAlign='center';og.lineWidth=4*d;og.strokeStyle='#0b090e';og.strokeText(s.n,x,y);og.fillStyle='#7fdcff';og.fillText(s.n,x,y);og.restore()}
    {const B=L3.work.target;if(B&&B.o.visible){const[x,y]=at(B.u,B.v,B.tall*B.s+20);og.save();og.font=`700 ${13*d}px system-ui,sans-serif`;og.textAlign='center';og.lineWidth=4*d;og.strokeStyle='#0b090e';og.strokeText(B.name,x,y);og.fillStyle='#ff9a6a';og.fillText(B.name,x,y);og.restore()}}
    $('hpfill').style.width=Math.max(0,100*F.hp()/P.maxHp())+'%';$('hpn').textContent=Math.ceil(F.hp())+' / '+P.maxHp();drawMini()},
  async ready(f){F=f;Z=f.api.M;net=makeNet({F:()=>F,zone:()=>zid,zoneName:z=>ZONES[z]?.n||'another area',say:t=>{F.say(t,'#59ffb0')},changed(){pal();if(!Z||P.busy)return;
      // taking over an area from a friend: whoever he still had standing has just been handed to this phone. Anything missing was beaten (or, in
      // Precinct 9, was never part of his run), so it stays away: for good inside the building, for the usual wait on the street
      if(net.runs())for(const c of camps)if(!c.f&&!c.due&&(!c.late||wasNight)){if(net.synced())c.due=inn()?P9.NEVER:Date.now()+WAIT.mob*1000;else wakeUp(c)}},extra:(p,h)=>P9.merge(p,h)});window.playNet=net;
    P9=makePrecinct({F:()=>F,me:()=>F.me,net,store,zone:()=>zid,map:()=>Z,say:(t,c)=>F.say(t,c),L:()=>({go:(z,u,v)=>{if(downT<0)goTo(z,u,v)},redraw(){mini=null},again(){L3.leave();P9.enter();L3.enter()}})});
    L3=makeLoot({extra:r=>P9.spots(r),dark:()=>sky().night&&Z.danger!=='safe',net,store,F:()=>F,me:()=>F.me,zone:()=>zid,map:()=>Z,clock:()=>clock,setMarker:m=>{marker=m}});window.playDbg={F,P,get Z(){return Z},get zid(){return zid},cross,get camps(){return camps},go:(u,v)=>{F.api.hero.x=u-v;F.api.hero.y=(u+v)/2;F.me.u=u;F.me.v=v},travel:goTo,L:L3,get marker(){return marker},set marker(m){marker=m},dead,P9,shield:n=>{shield=n}};
    if(S.who)f.dress(S.who);if(S.hp)f.setHp(S.hp);await settle();P9.enter();L3.enter();setTimeout(()=>L3.arm(),60);if(store('nrplay1look'))setTimeout(()=>setLit(true),700);shield=4;$('hud').style.display='block';{const r=new URLSearchParams(location.search).get('with');if(/^[a-z0-9]{8,16}$/.test(r||'')){net.open(r);F.say('Joining your friend','#59ffb0')}}}};

// if the phone can't keep up for six seconds, effects go down one step by themselves (two taps of the quality button)
let slowT=0,slowN=0,slowLast=0;
function smooth(){const n=performance.now(),dt=n-slowLast;slowLast=n;if(dt>400||P.busy||document.hidden){slowT=slowN=0;return}slowT+=dt;slowN++;if(slowT<6000)return;const ms=slowT/slowN;slowT=slowN=0;if(ms>30&&lit&&!insist){insist=1;setLit(false);F.say('Smooth lights off to keep it running well','#9fe8ff')}else if(ms>30&&!window.NRX.low){$('quality').click();$('quality').click();F.say('Effects lowered to keep it smooth','#9fe8ff')}}
function save(){if(!Z||P.busy)return;const down=F.hp()<=0,m=F.me;store('nrplay1',down?{zone:'uptown',u:220,v:120,wk:F.wk(),who:F.who(),hp:200,marker}:{zone:zid,u:Math.round(m.u),v:Math.round(m.v),wk:F.wk(),who:F.who(),hp:Math.round(F.hp()),marker})}
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

// ---------- the sky ----------
// after dark the patrols double and more Strays come out. They arrive and leave out of his sight
const NIGHT=['riot','stray','runner'];let wasNight=true,skyT=0,skyIn=0;
const beside=(u,v)=>{for(let r=48;r<130;r+=14)for(let k=0;k<8;k++){const a=k*.785+u,x=u+Math.cos(a)*r,y=v+Math.sin(a)*r;if(F.free(x,y)&&!Z.gates.some(g=>Math.hypot(x-g.safe[0],y-g.safe[1])<(g.ring||RING)+30))return[Math.round(x),Math.round(y)]}return[u,v]};
function skies(dt){if(!F||(skyT-=dt)>0)return;skyT=.25;const s=sky();if(inn()){F.api.setGloom(1,false,.5);const[t,c]=P9.status();$('zsky').textContent=t;$('zsky').style.color=c;wasNight=s.night;return}F.api.setGloom(s.g,s.dawn,s.sun);if(!Z||P.busy)return;const m=Math.max(1,Math.ceil(s.left));$('zsky').textContent=(s.night?'☾ ':'☀ ')+s.name+' · '+m+' min';$('zsky').style.color=s.night?'#b9b8ff':'#ffd98a';
  if(s.night!==wasNight&&++skyIn>1){skyIn=0;wasNight=s.night;if(Z.danger!=='safe')F.say(s.night?'Night falls. Patrols double, and so does the pay':'The sun is up. The night crowd leaves',s.night?'#b9b8ff':'#ffd98a')}
  if(!net||net.runs())for(const c of camps)if(c.late){const far=Math.hypot(F.me.u-c.u,F.me.v-c.v)>16*T&&!(net&&net.here().some(p=>Math.hypot(p.u-c.u,p.v-c.v)<16*T));if(wasNight&&!c.f&&!c.due&&far)wakeUp(c);else if(!wasNight&&c.f&&!c.f.dead&&!c.f.mad&&far){F.removeFoe(c.f);c.f=null}}}

// ---------- who lives here ----------
function wakeUp(c){c.due=0;if(dead[zid])delete dead[zid][c.i];store('nrplay1dead',dead);c.was=false;c.bored=0;c.f=F.camp(c.id,c.u,c.v);if(inn())P9.tough(c.f);c.f.nid='c'+c.i}
async function settle(){camps=[];for(const id of new Set([...Z.camps.map(c=>c[0]),...Z.sheets||[]]))await F.sheet(id);const D=dead[zid]||{};const S=sky();wasNight=S.night;const L=[...Z.camps.map(c=>[...c,false]),...Z.camps.filter(c=>!inn()&&NIGHT.includes(c[0])).map(([id,u,v])=>[id,...beside(u,v),true])];
  L.forEach(([id,u,v,late],i)=>{const c={id,u,v,i,late,due:0,f:null};if(inn()&&P9.skip(i))c.due=P9.NEVER;else if(D[i]>Date.now())c.due=D[i];else if((!net||net.runs())&&(!late||wasNight))wakeUp(c);camps.push(c)});mini=null;near=null;gateCard();title()}
function title(){const z=ZONES[zid];$('zname').textContent=z.n;$('zrule').textContent=z.hard;$('zrule').style.color=COLOR[z.danger];$('mini').style.borderColor=COLOR[z.danger]}

// ---------- crossing ----------
const pause=ms=>new Promise(r=>setTimeout(r,ms)),fade=on=>{$('fade').style.opacity=on?1:0};
// everything a zone needs, fetched while he can still walk about. Gives up after 12 seconds
const fetchZone=id=>Promise.race([(async()=>{const m=await load(id);await F.api.prepare(m);for(const c of new Set([...m.camps.map(c=>c[0]),...m.sheets||[]]))await F.sheet(c);return m})(),pause(12000).then(()=>{throw Error('slow signal')})]);
// moves him. The zone is already here, so nothing can fail half way
async function enter(map,id,u,v,first){P.busy=true;const was=ZONES[zid].inside;F.halt();$('fadet').textContent=ZONES[id].n;fade(1);await pause(240);L3.leave();for(const f of[...F.foes])F.removeFoe(f);camps=[];const a=F.api;P9.leave();await a.travel(map);
  a.M=Z=map;zid=id;net&&net.moved();if(u===undefined)[u,v]=map.start;a.hero.x=u-v;a.hero.y=(u+v)/2;F.me.u=u;F.me.v=v;F.walls(map);if(first)first();if(id==='precinct'&&!was&&P9.begin()){for(const z of['precinct','precells','evidence']){delete dead[z];delete L3.D.spots[z]}store('nrplay1dead',dead);L3.save()}await settle();P9.enter();L3.enter();shield=4;await pause(120);P.busy=false;fade(0);save()}
async function goTo(id,u,v,first){if(crossing)return false;crossing=true;try{await enter(await fetchZone(id),id,u,v,first);return true}catch(e){console.warn('zone not loaded',id,e);P.busy=false;fade(0);return false}finally{crossing=false}}
const atGate=g=>{const o=g.out,m=F.me,a=o[0]==='v'?m.v-g.v:m.u-g.u,b=o[0]==='v'?m.u-g.u:m.v-g.v;return(o[1]==='+'?a>-24:a<24)&&Math.abs(b)<g.w/2+6};
async function cross(g){const t=ZONES[g.to];if(!t.file||crossing||clock<retry)return;crossing=true;opening=true;const from=zid,slow=setTimeout(gateCard,350);
  try{const m=await fetchZone(g.to);if(zid!==from||P.busy||F.isDown()||!atGate(g))return; // he walked off or went down while it loaded
    const e=m.gates.find(x=>x.id===g.at);F.api.hero.dir={'v+':7,'v-':3,'u+':1,'u-':5}[g.out]??0;await enter(m,g.to,...e.arrive)}
  catch(e){console.warn('zone not loaded',g.to,e);F.say('Weak signal. Trying the gate again','#ff7a6a');retry=clock+3;P.busy=false;fade(0)}
  finally{clearTimeout(slow);crossing=opening=false;gateCard()}}
function gateCard(){const c=$('gate');$('goal').style.visibility=near?'hidden':'';if(!near){c.style.display='none';return}const z=ZONES[near.to];c.style.display='block';c.style.borderColor=near.open?COLOR[z.danger]:'#8d86a0';$('gn').textContent=z.n;$('gd').textContent=opening?'Opening…':near.open?z.hard:'Not open yet';$('gd').style.color=near.open?COLOR[z.danger]:'#b9b1cc';$('gr').textContent=near.open?RULE[z.danger]:near.name}
$('wake').onclick=async()=>{if(downT<0||$('wake').disabled)return;$('wake').disabled=true;for(let i=0;crossing&&i<50;i++)await pause(100);const ok=await goTo('uptown',220,120,()=>{F.rise();downT=-1;$('fell').style.display='none'});$('wake').disabled=false;$('wake').textContent=ok?'Wake up in Uptown':'Weak signal. Tap to try again'};

// where to walk for a marker: straight there, or the gate that leads toward its zone
function way(m){if(m.zone===zid)return m;const seen={[zid]:null},q=[zid];while(q.length){const a=q.shift();if(a===m.zone){let b=a;while(seen[b]!==zid)b=seen[b];return Z.gates.find(g=>g.to===b&&g.open)||(Z.ways||[]).find(w=>w.to===b)||null}for(const[x,y]of LINKS)for(const[p,n]of[[x,y],[y,x]])if(p===a&&!(n in seen)&&ZONES[n].file){seen[n]=a;q.push(n)}}return null}

// ---------- the mini map ----------
// one picture of the zone, drawn once: the painted ground, then the buildings on top. Same slant as the game
const MS=.2,ROOF={hotel:'#7d6b86',office:'#5f7e8c',flats:'#5f7290',homes:'#8a6a5a',bar:'#8a5f7c',bar2:'#8a5f7c',ramen:'#7a665a',gear:'#5f8a7c',fix:'#94733c'};
function chart(){const G=Z.ground,c=document.createElement('canvas');c.width=Math.ceil(G.w*MS);c.height=Math.ceil(G.h*MS);const q=c.getContext('2d');q.fillStyle='#17141d';q.fillRect(0,0,c.width,c.height);
  const X=(u,v)=>(u-v-G.x)*MS,Y=(u,v)=>((u+v)/2-G.y)*MS,poly=(a,b,e,f)=>{q.beginPath();q.moveTo(X(a,b),Y(a,b));q.lineTo(X(e,b),Y(e,b));q.lineTo(X(e,f),Y(e,f));q.lineTo(X(a,f),Y(a,f));q.closePath()},L=Z.limit;
  q.save();poly(L.u0,L.v0,L.u1,L.v1);q.clip();q.filter='brightness(1.25)';const img=F.api.IMG.ground;q.drawImage(img,0,0,c.width,c.height);q.restore();
  for(const b of Z.buildings){if(b.u1<L.u0-20||b.u0>L.u1+20||b.v1<L.v0-20||b.v0>L.v1+20)continue;poly(b.u0,b.v0,b.u1,b.v1);q.fillStyle=b.plain?`rgb(${b.c.map(x=>x*1.05+14|0)})`:ROOF[b.art]||'#777';q.fill();q.strokeStyle='#0b090e';q.lineWidth=1.5;q.stroke()}
  for(const s of Z.sprites||[])if(s.big){q.fillStyle='#b0703c';q.beginPath();q.ellipse(X(s.u,s.v),Y(s.u,s.v),24,13,0,0,7);q.fill();q.strokeStyle='#0b090e';q.stroke()}
  return{c,X,Y}}
const DIRS=[[0,1],[.8,.6],[1,0],[.8,-.6],[0,-1],[-.8,-.6],[-1,0],[-.8,.6]]; // south first, then round to the right
function icon(q,kind,x,y,k=1){q.lineWidth=1.5*k;q.strokeStyle='#0b090e';
  if(kind==='boss'||kind==='bossdown'){q.fillStyle=kind==='boss'?'#ff5a4a':'#77707f';q.beginPath();q.arc(x,y-k,5*k,0,7);q.fill();q.stroke();q.fillRect(x-3*k,y+2*k,6*k,4*k);q.strokeRect(x-3*k,y+2*k,6*k,4*k);q.fillStyle='#0b090e';q.fillRect(x-3*k,y-2*k,2*k,2*k);q.fillRect(x+k,y-2*k,2*k,2*k)}
  else if(kind==='elite'||kind==='mob'){q.fillStyle=kind==='elite'?'#ff9a3a':'#ff6a5a';q.beginPath();q.arc(x,y,(kind==='elite'?3.4:2.3)*k,0,7);q.fill();q.stroke()}
  else if(kind==='marker'){q.fillStyle='#2ff3ff';q.beginPath();q.moveTo(x,y);q.lineTo(x-4.5*k,y-8*k);q.lineTo(x+4.5*k,y-8*k);q.closePath();q.fill();q.stroke()}
  else if(kind==='spot'){q.fillStyle='#8ff0b0';q.fillRect(x-3*k,y-3*k,6*k,6*k);q.strokeRect(x-3*k,y-3*k,6*k,6*k)}}
function gateIcon(q,g,x,y,k){q.fillStyle=g.open?COLOR[g.danger]:'#6a6674';q.strokeStyle='#0b090e';q.lineWidth=1.5*k;q.fillRect(x-6*k,y-5*k,12*k,10*k);q.strokeRect(x-6*k,y-5*k,12*k,10*k);q.fillStyle='#0b090e';q.fillRect(x-2.5*k,y-1.5*k,5*k,6.5*k)}
function meIcon(q,x,y,k){const[a,b]=DIRS[F.api.hero.dir];q.save();q.translate(x,y);q.rotate(Math.atan2(b,a));q.fillStyle='#fff';q.strokeStyle='#0b090e';q.lineWidth=1.8*k;q.beginPath();q.moveTo(7*k,0);q.lineTo(-5*k,-5*k);q.lineTo(-2.5*k,0);q.lineTo(-5*k,5*k);q.closePath();q.stroke();q.fill();q.restore()}
let miniT=0;
function drawMini(){const now=performance.now();if(now-miniT<60)return;miniT=now;if(!mini)mini=chart();const c=$('mini'),q=c.getContext('2d'),W=c.width,H=c.height,k=W/108,{me}=F,z=k*.86,cx=mini.X(me.u,me.v),cy=mini.Y(me.u,me.v);
  q.imageSmoothingEnabled=false;q.fillStyle='#17141d';q.fillRect(0,0,W,H);q.drawImage(mini.c,cx-W/2/z,cy-H/2/z,W/z,H/z,0,0,W,H);
  const at=(u,v)=>[W/2+(mini.X(u,v)-cx)*z,H/2+(mini.Y(u,v)-cy)*z],inn=(x,y,m)=>x>m&&y>m&&x<W-m&&y<H-m;
  for(const s of Z.spots||[]){const p=at(s.u,s.v);if(inn(...p,2))icon(q,'spot',...p,k)}
  for(const s of L3.spotsNow()){const p=at(s.u,s.v);if(inn(...p,2)){q.fillStyle=s.kind==='drop'?'#2ff3ff':'#ffc93c';q.strokeStyle='#0b090e';q.lineWidth=k;const r=(s.kind==='car'||s.kind==='trash'?1.6:2.8)*k;q.fillRect(p[0]-r,p[1]-r,r*2,r*2);q.strokeRect(p[0]-r,p[1]-r,r*2,r*2)}}
  for(const s of camps){const f=s.f;if(isBoss(s)){const p=at(f&&!f.dead?f.u:s.u,f&&!f.dead?f.v:s.v);if(inn(...p,3))icon(q,f&&!f.dead?'boss':'bossdown',...p,k)}else if(f&&!f.dead&&(f.o.visible||L3.scan())&&F.dist(f,me)<(L3.scan()?90:13)){const p=at(f.u,f.v);if(inn(...p,2))icon(q,f.k.elite?'elite':'mob',...p,k)}}
  for(const g of Z.gates){const[x,y]=at(g.u,g.v);gateIcon(q,g,clamp(x,8*k,W-8*k),clamp(y,7*k,H-7*k),k)}
  for(const s of Z.ways||[]){const[x0,y0]=at(s.u,s.v),x=clamp(x0,9*k,W-9*k),y=clamp(y0,9*k,H-9*k);q.fillStyle='#0b090e';q.fillRect(x-8*k,y-7*k,16*k,14*k);q.fillStyle='#59c8ff';for(let i=0;i<4;i++)q.fillRect(x-6*k+i*3*k,y-5*k+i*2.6*k,(12-i*3)*k,1.8*k)}
  if(marker){const t=way(marker);if(t){const[x,y]=at(t.u,t.v);icon(q,'marker',clamp(x,7*k,W-7*k),clamp(y,11*k,H-4*k),k)}}
  {const T=L3.work.truck,B=L3.work.target;if(T){const[x,y]=at(T.p.u,T.p.v);q.fillStyle='#ffb04a';q.strokeStyle='#0b090e';q.lineWidth=1.5*k;const X=clamp(x,8*k,W-8*k),Y=clamp(y,8*k,H-8*k);q.fillRect(X-6*k,Y-4*k,12*k,8*k);q.strokeRect(X-6*k,Y-4*k,12*k,8*k);q.fillStyle='#0b090e';q.fillRect(X-1*k,Y-2.5*k,2*k,3*k);q.fillRect(X-1*k,Y+1.2*k,2*k,1.6*k)}if(B){const[x,y]=at(B.u,B.v);q.strokeStyle='#ff5a4a';q.lineWidth=2*k;q.beginPath();q.arc(clamp(x,8*k,W-8*k),clamp(y,8*k,H-8*k),5.5*k,0,7);q.stroke()}}
  if(net)for(const p of net.here()){const[x,y]=at(p.u,p.v);q.fillStyle='#59ffb0';q.strokeStyle='#0b090e';q.lineWidth=1.6*k;q.beginPath();q.arc(clamp(x,7*k,W-7*k),clamp(y,7*k,H-7*k),4.2*k,0,7);q.fill();q.stroke()}
  meIcon(q,W/2,H/2,k)}
const isBoss=c=>inn()&&c.id==='captain'||['junk','warden','titan','leviathan','oni','widow','lantern','vendor','sentinel','shogun','komainu','fox'].includes(c.id);
const BOSS={captain:'Shield Captain',junk:'Junk King',warden:'Block Warden',titan:'Harbor Titan',leviathan:'Rust Leviathan'};

// ---------- the zone map and the world map ----------
function openMap(which){view=which;L3&&L3.close();$('goal').style.display=$('use').style.visibility=which?'none':'';$('use').style.visibility=which?'hidden':'';$('map').style.display=which?'flex':'none';for(const i of['bar','side','gate'])$(i).style.visibility=which?'hidden':'';const wide=innerWidth>innerHeight;$('map').className=wide&&which==='zone'?'wide':'';if(!which)return;$('mapt').textContent=which==='zone'?ZONES[zid].n:'The city';$('mapw').textContent=which==='zone'?'World map':'Zone map';$('maps').style.display=which==='zone'?'block':'none';$('world').style.display=which==='world'?'block':'none';$('maph').textContent=which==='zone'?'Tap the map to set your marker. Tap the marker to clear it.':'Tap a zone to set your marker there.';which==='zone'?zoneMap():worldMap()}
let spot=null;
function zoneMap(){if(view!=='zone')return;if(!mini)mini=chart();const c=$('maps'),L=Z.limit,size=innerWidth>innerHeight?Math.min(innerHeight-50,620):Math.min(innerWidth-24,innerHeight-190,620),d=devicePixelRatio||1;c.style.width=c.style.height=size+'px';c.width=c.height=Math.round(size*d);const q=c.getContext('2d'),W=c.width,k=d*1.25;
  // turned so the whole diamond fills a square: as if seen from straight above
  const x0=mini.X(L.u0,L.v1),x1=mini.X(L.u1,L.v0),y0=mini.Y(L.u0,L.v0),y1=mini.Y(L.u1,L.v1),m=W*.04,sx=(W-2*m)/(x1-x0),sy=(W-2*m)/(y1-y0),at=(u,v)=>[m+(mini.X(u,v)-x0)*sx,m+(mini.Y(u,v)-y0)*sy];
  spot=(px,py)=>{const X=((px*d-m)/sx+x0)/MS+Z.ground.x,Y=((py*d-m)/sy+y0)/MS+Z.ground.y;return[Y+X/2,Y-X/2]};
  q.imageSmoothingEnabled=false;q.fillStyle='#17141d';q.fillRect(0,0,W,W);q.drawImage(mini.c,x0-m/sx,y0-m/sy,W/sx,W/sy,0,0,W,W);
  const text=(t,x,y,col,s=12)=>{q.font=`700 ${s*d}px system-ui,sans-serif`;q.textAlign='center';q.lineWidth=4*d;q.strokeStyle='#0b090e';q.lineJoin='round';const w=q.measureText(t).width/2;x=clamp(x,w+4*d,W-w-4*d);q.strokeText(t,x,y);q.fillStyle=col;q.fillText(t,x,y)};
  meIcon(q,...at(F.me.u,F.me.v),k*1.3);
  for(const l of Z.labels||[])text(l.n,...at(l.u,l.v),'#e9e2d6');
  for(const s of Z.spots||[]){const[x,y]=at(s.u,s.v);icon(q,'spot',x,y,k);text(s.n,x,y+18*d,'#8ff0b0')}
  for(const g of Z.gates){const[x,y]=at(g.u,g.v);gateIcon(q,g,x,y,k*1.2);const up=y>W*.6;text(g.label,x,y+(up?-12:22)*d,g.open?COLOR[g.danger]:'#b9b1cc');if(!g.open)text('not open yet',x,y+(up?-26:36)*d,'#b9b1cc',10)}
  for(const s of Z.ways||[]){const[x,y]=at(s.u,s.v);q.fillStyle='#59c8ff';for(let i=0;i<4;i++)q.fillRect(x-6*k+i*3*k,y-5*k+i*2.6*k,(12-i*3)*k,1.8*k);text(s.n,x,y+20*d,'#7fdcff')}
  for(const c of camps)if(isBoss(c)){const up=c.f&&!c.f.dead,[x,y]=at(up?c.f.u:c.u,up?c.f.v:c.v);icon(q,up?'boss':'bossdown',x,y,k*1.2);const left=Math.max(0,c.due-Date.now())/1000;text(BOSS[c.id]||c.id,x,y+20*d,up?'#ff9a8a':'#b9b1cc');if(!up)text('back in '+(left>60?Math.ceil(left/60)+' min':Math.ceil(left)+' s'),x,y+33*d,'#b9b1cc',10)}
  if(marker&&marker.zone===zid){const[x,y]=at(marker.u,marker.v);icon(q,'marker',x,y,k*1.5)}
}
$('maps').addEventListener('pointerdown',e=>{e.preventDefault();const r=e.target.getBoundingClientRect(),[u,v]=spot(e.clientX-r.left,e.clientY-r.top),L=Z.limit;if(marker&&marker.zone===zid&&Math.hypot(u-marker.u,v-marker.v)<70)marker=null;else if(u>L.u0&&u<L.u1&&v>L.v0&&v<L.v1)marker={zone:zid,u,v};save();zoneMap()});
function worldMap(){const wide=innerWidth>innerHeight,w=Math.min(innerWidth-24,wide?820:560),h=wide?Math.min(innerHeight-160,360):Math.min(innerHeight-170,640),W=$('world'),X=z=>(wide?.02+z.wy*.96:z.wx)*w,Y=z=>(wide?z.wx:z.wy)*h;W.style.width=w+'px';W.style.height=h+'px';W.textContent='';const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width',w);s.setAttribute('height',h);
  const hereId=ZONES[zid].inside||zid;for(const[a,b]of LINKS){if(ZONES[a].inside||ZONES[b].inside)continue;for(const[c,n]of[['#0b090e',10],['#8d86a0',4]]){const l=document.createElementNS('http://www.w3.org/2000/svg','line');for(const[k,x]of Object.entries({x1:X(ZONES[a]),y1:Y(ZONES[a]),x2:X(ZONES[b]),y2:Y(ZONES[b]),stroke:c,'stroke-width':n}))l.setAttribute(k,x);s.appendChild(l)}}W.appendChild(s);
  for(const id in ZONES){if(ZONES[id].inside)continue;const z=ZONES[id],b=document.createElement('button');b.className='wz';b.style.left=X(z)+'px';b.style.top=Y(z)+'px';b.style.width=w*(wide?.2:.42)+'px';b.style.borderColor=z.file?COLOR[z.danger]:'#6a6674';if(id===hereId)b.classList.add('here');const add=(t,c)=>{const e=document.createElement('span');e.textContent=t;if(c)e.style.color=c;b.appendChild(e)};add(z.n+(id===hereId?' (you)':''));add(z.file?z.hard:'Not open yet',z.file?COLOR[z.danger]:'#b9b1cc');add(id==='uptown'?z.only:'Only here: '+z.only,'#d8d2e6');
    b.onclick=async()=>{if(!z.file){$('maph').textContent=z.n+' is not open yet.';return}if(id===zid)return;const m=await load(id);marker={zone:id,u:m.start[0],v:m.start[1]};save();$('maph').textContent='Marker set. Follow the blue arrow to '+z.n+'.'};W.appendChild(b)}}
$('mini').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!Z||P.busy)return;openMap(view==='zone'?'world':view==='world'?null:'zone')});
$('mapw').onclick=()=>openMap(view==='zone'?'world':'zone');$('mapx').onclick=()=>openMap(null);addEventListener('resize',()=>view&&openMap(view));setInterval(()=>view==='zone'&&zoneMap(),1000);

// ---------- the menu: small things from the fight test, for trying them out ----------
let lit=false,insist=0;const setLit=(on,keep)=>{lit=on;F.dots(F.api.smoothLights(on),on);labels();if(keep)store('nrplay1look',on?1:0)};$('mlight').onclick=()=>F&&!P.busy&&setLit(!lit,1);
// play with a friend: one link for everybody. Nothing to sign up for
const pal=()=>{$('mpal').textContent=!net||!net.room()?'Play with a friend':net.count()?'Playing with '+net.count()+(net.count()>1?' friends':' friend')+' · send link':net.on()?'Waiting for your friend · send link':'Connecting · send link'};
$('mpal').onclick=async()=>{if(!net)return;if(!net.room()){const a=new Uint8Array(10);crypto.getRandomValues(a);const c=[...a].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('');history.replaceState(null,'',location.pathname+'?with='+c);net.open(c)}pal();const url=location.origin+location.pathname+'?with='+net.room();
  try{if(navigator.share){await navigator.share({title:'Neon Roots',text:'Play Neon Roots with me',url});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(url);F.say('Link copied. Send it to your friend','#59ffb0')}catch(e){prompt('Send this link to your friend',url)}};
const menu=$('menu');$('men').onclick=()=>{const o=menu.classList.toggle('on');$('men').textContent=o?'Close':'Menu';if(o)labels()};menu.addEventListener('pointerdown',e=>e.stopPropagation());
const labels=()=>{$('mwho').textContent='Courier: '+(F&&F.who()&1?'woman':'man');$('msound').textContent=$('sound').textContent;$('mgore').textContent=$('gore').textContent;$('mfx').textContent=$('quality').textContent;pal();$('mlight').textContent='World: '+(lit?'pixel + smooth lights':'pixel')};
for(const[a,b]of[['mwho','pwho'],['msound','sound'],['mgore','gore'],['mfx','quality']])$(a).onclick=()=>{if(!F||P.busy)return;if(a==='mwho'&&F.foes.some(f=>f.mad&&!f.dead&&f.o.visible))return F.say('Not while they are after you','#ffce78');$(b).click();labels();save()};
// ---------- backup code ----------
const keep=makeKeep({flush:()=>{save();L3&&L3.save()},halt:()=>{Z=null},say:(t,c)=>F&&F.say(t,c),changed:()=>{$('kstat').textContent=keep.status()}});window.playKeep=keep;
$('mkeep').onclick=()=>{$('menu').classList.remove('on');$('men').textContent='Menu';$('kcode').textContent=keep.code();$('kstat').textContent=keep.status();$('kmsg').textContent='';$('keep').style.display='flex';keep.save()};
$('keep').addEventListener('pointerdown',e=>e.stopPropagation());$('kclose').onclick=()=>{$('keep').style.display='none'};
$('kcopy').onclick=async()=>{try{await navigator.clipboard.writeText(keep.code());$('kcopy').textContent='Copied'}catch(e){$('kcopy').textContent='Hold the code to copy'}setTimeout(()=>$('kcopy').textContent='Copy code',2000)};
let ksure=0;$('kget').onclick=async()=>{const c=$('kin').value;if(!c.trim())return;if(Date.now()-ksure>4000){ksure=Date.now();$('kget').textContent='Tap again: replaces this phone\'s progress';setTimeout(()=>$('kget').textContent='Restore',4000);return}ksure=0;$('kget').textContent='Restore';$('kmsg').textContent='Looking for it. The server can take a minute to wake';$('kmsg').textContent=await keep.restore(c)};
let sure=0;$('mnew').onclick=()=>{if(Date.now()-sure>3000){sure=Date.now();$('mnew').textContent='Tap again to start over';setTimeout(()=>$('mnew').textContent='Start over',3000);return}Z=null;try{localStorage.setItem('nrplay1wipe','1')}catch(e){}location.reload()};
