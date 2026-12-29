// The server runs the black zone's enemies and bosses, so the districts go on around the clock, whoever is there.
// The same rules as combat.js. The map data (walls, open ground, where each enemy lives) is world.json, made by world.py
const D=require('./world.json'),T=28,G=D.grid,bits=Buffer.from(G.bits,'base64');
const open=(u,v)=>{const i=Math.round((u-G.u0)/G.step),j=Math.round((v-G.v0)/G.step);if(i<0||j<0||i>=G.w||j>=G.h)return false;const n=j*G.w+i;return !!(bits[n>>3]&1<<(n&7))};
const danger=(u,v)=>!(Math.abs(u-D.cen)<D.safe&&Math.abs(v-D.cen)<D.safe);
const mobFree=(u,v)=>danger(u,v)&&open(u,v),dT=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])/T;
const heading=(x,y)=>((2-Math.round(Math.atan2(y,x)/(Math.PI/4)))%8+8)%8;
const sees=(a,b)=>{const n=Math.ceil(dT(a,b)*3);for(let i=1;i<n;i++){const u=a[0]+(b[0]-a[0])*i/n,v=a[1]+(b[1]-a[1])*i/n;if(D.walls.some(x=>u>x[0]&&u<x[2]&&v>x[1]&&v<x[3]))return false}return true};
function slide(o,du,dv,free){const s=Math.hypot(du,dv);if(!s)return;if(free(o.u+du,o.v+dv)){o.u+=du;o.v+=dv;return}
  const w=o.side||1;for(const k of[.7*w,1.4*w,2.1*w,-.7*w,-1.4*w,-2.1*w]){const c=Math.cos(k),n=Math.sin(k),a=du*c-dv*n,b=du*n+dv*c;if(free(o.u+a,o.v+b)){o.u+=a*.9;o.v+=b*.9;o.side=Math.sign(k);return}}}
function world(){
  const foes=D.mobs.map(([kind,u,v,max,dmg],sid)=>({sid,kind,u,v,hu:u,hv:v,max,hp:max,dmg,cd:Math.random(),dead:0,dir:0,go:0,mad:0,stun:0,slow:0,shove:0,sup:0,wind:0,lunge:0}));
  let hits=[],areas=[];
  const air=f=>D.kinds[f.kind].air?danger:mobFree;
  function rouse(f){f.mad=1;if(!D.kinds[f.kind].calm)for(const o of foes)if(!o.dead&&!D.kinds[o.kind].calm&&dT([o.u,o.v],[f.u,f.v])<4)o.mad=1}
  // how close a player can get before being noticed: quieter walking or with the light off, and much closer from behind cover. Bosses always see
  function notice(f,k,p){if(k.boss)return k.see;const r=k.see*(p.hide??1);if(!p.cover)return r;const d=Math.hypot(f.u-p.u,f.v-p.v)||1;return((f.u-p.u)*p.cover[0]+(f.v-p.v)*p.cover[1])/d>.35?Math.min(2,r):r}
  function fall(f){const k=D.kinds[f.kind];f.cast=0;f.hp=0;f.dead=k.boss?600:k.elite?180:90;f.mad=f.go=f.wind=0}
  // a player's hit, stun or slow. from = where that player stands, for the push back
  function hit(m,from){const f=foes[m.id];if(!f||f.dead)return;const k=D.kinds[f.kind];rouse(f);
    if(m.stun)f.stun=Math.max(f.stun,m.stun*(k.elite?.5:1));if(m.slow)f.slow=Math.max(f.slow,m.slow);if(m.sup)f.sup=m.sup;
    if(m.pull&&!k.elite)for(let i=0;i<40&&dT(from,[f.u,f.v])>1.1;i++){const e=dT(from,[f.u,f.v])*T;slide(f,(from[0]-f.u)/e*5,(from[1]-f.v)/e*5,mobFree)}
    if(!m.n)return;f.hp-=m.n;
    if(!k.elite){const big=m.n>=30,d=Math.hypot(f.u-from[0],f.v-from[1])||1;f.way=[(f.u-from[0])/d,(f.v-from[1])/d];f.shove=big?24:9;f.stun=Math.max(f.stun,big?.4:.12);if(big)f.wind=0}
    if(f.hp<=0)fall(f)}
  function bossAttack(f,k,th,d,dt){f.zt=(f.zt===undefined?1.5:f.zt)-dt;if(f.zt>0||d>9)return;const[x,y]=th,l=[],add=(u,v,r,t,n)=>l.push([Math.round(u),Math.round(v),r,t,n,f.sid]),ang=i=>i*1.047;f.zt={slam:6,mark:4,line:5,ring:6,rain:5,front:5,charge:7,pin:6}[k.atk];
    if(k.atk==='pin'){if(d>5){f.zt=0;return}l.push([Math.round(x),Math.round(y),1.2,1,12,f.sid===undefined?-1:f.sid,1])}else if(k.atk==='charge'){if(d>6){f.zt=0;return}const e=d*T,a=(x-f.u)/e,b=(y-f.v)/e;for(let i=1;i<=4;i++)add(f.u+a*i*1.2*T,f.v+b*i*1.2*T,1,.9+i*.1,40);f.rush={w:1,a,b,left:5*T}}else if(k.atk==='front'){if(d>3){f.zt=0;return}const e=d*T||1;add(f.u+(x-f.u)/e*1.3*T,f.v+(y-f.v)/e*1.3*T,1.5,1.1,45)}else if(k.atk==='slam')add(f.u,f.v,3,1.6,70);else if(k.atk==='mark')add(x,y,1.7,1.1,55);
    else if(k.atk==='line'){const e=d*T||1;for(let i=1;i<=4;i++)add(f.u+(x-f.u)/e*i*2*T,f.v+(y-f.v)/e*i*2*T,1.2,.9+i*.2,50)}
    else if(k.atk==='ring'){for(let i=0;i<6;i++)add(x+Math.cos(ang(i))*2.3*T,y+Math.sin(ang(i))*2.3*T,1.1,1.4,45);add(f.u,f.v,1.6,1.4,45)}
    else{add(x,y,1.2,1.2,40);for(let i=0;i<4;i++)add(x+(Math.random()*6-3)*T,y+(Math.random()*6-3)*T,1.2,1.3+i*.15,40)}
    // the wind-up: a boss plants itself until its first circle goes off
    if(k.boss)f.cast=Math.min(...l.map(a=>a[3]));
    areas.push(...l)}
  // players: [{id,u,v,dn,hid}]. Those in the safe zone, down or looking away are left alone
  function step(dt,players){const prey=players.filter(p=>!p.dn&&!p.hid&&danger(p.u,p.v));
    for(const f of foes){const k=D.kinds[f.kind];
      if(f.shove>.3&&!f.dead){const s=f.shove*Math.min(1,dt*16);f.shove-=s;slide(f,f.way[0]*s,f.way[1]*s,air(f))}
      if(f.dead){f.dead-=dt;if(f.dead<=0){if(players.some(p=>dT([p.u,p.v],[f.hu,f.hv])<6))f.dead=2;else{f.dead=0;f.hp=f.max;f.u=f.hu;f.v=f.hv;f.mad=f.stun=f.slow=f.shove=f.rush=f.cast=0;delete f.zt}}continue}
      f.go=0;f.slow-=dt;f.lunge-=dt;if(f.cast>0)f.cast-=dt;if(f.stun>0){f.stun-=dt;continue}if(f.rush){f.go=1;f.wind=0;if((f.rush.w-=dt)<=0){const r=f.rush,s=Math.min(r.left,14*T*dt),u=f.u+r.a*s,v=f.v+r.b*s;r.left-=s;if(mobFree(u,v)){f.u=u;f.v=v}else r.left=0;if(r.left<=0)f.rush=0}continue}if(f.cast>0){f.wind=0;f.zt-=dt;f.cd-=dt;continue}f.sup-=dt;f.cd-=dt*(f.sup>0?.5:1);
      let who=null,d=1e9;for(const p of prey){const q=dT([p.u,p.v],[f.u,f.v]);if(q<d){d=q;who=p}}
      const th=who&&[who.u,who.v],far=dT([f.u,f.v],[f.hu,f.hv]);
      if(!f.mad&&!k.calm&&who&&d<k.see&&(f.look=(f.look||0)-dt)<=0){f.look=.2;if(prey.some(p=>dT([p.u,p.v],[f.u,f.v])<notice(f,k,p)&&sees([f.u,f.v],[p.u,p.v])))rouse(f)}
      if(k.heals&&f.mad&&(f.mend=(f.mend===undefined?2:f.mend)-dt)<=0){f.mend=4;for(const o of foes)if(o!==f&&!o.dead&&o.hp<o.max&&k.heals.includes(o.kind)&&dT([o.u,o.v],[f.u,f.v])<5)o.hp=Math.min(o.max,o.hp+o.max*.08)}
      if(f.mad&&(!who||d>12||far>(k.boss?9:16)))f.mad=0;const sp=k.sp*(f.slow>0?.45:1)*T*dt;
      if(f.mad){const e=d*T||1,du=(th[0]-f.u)/e,dv=(th[1]-f.v)/e;f.dir=heading(du-dv,(du+dv)/2);const eye=!k.shoots||sees([f.u,f.v],th);
        if(d>k.reach-.15||!eye){let a=0,b=0;for(const o of foes)if(o!==f&&!o.dead){const q=Math.hypot(f.u-o.u,f.v-o.v);if(q<20&&q>0){a+=(f.u-o.u)/q*.7;b+=(f.v-o.v)/q*.7}}const m=Math.hypot(du+a,dv+b)||1;slide(f,(du+a)/m*sp,(dv+b)/m*sp,air(f));f.go=1}
        if(k.atk)bossAttack(f,k,th,d,dt);
        if(d<=k.reach&&f.cd<=0&&eye&&!(f.cast>0)){f.wind+=dt;if(f.wind>k.wind){f.wind=0;f.cd=k.elite?1.6:k.shoots?1.8:1.1;f.lunge=.2;hits.push({to:who.id,n:f.dmg,u:Math.round(f.u),v:Math.round(f.v),sh:k.shoots?1:0})}}else f.wind=0}
      else{f.wind=0;if(far>.3){const e=far*T,du=(f.hu-f.u)/e,dv=(f.hv-f.v)/e;f.dir=heading(du-dv,(du+dv)/2);slide(f,du*sp*.8,dv*sp*.8,air(f));f.go=1;f.hp=Math.min(f.max,f.hp+f.max*.3*dt)}}}}
  // one row an enemy: the same nine numbers a phone sends, then how far into its swing it is and whether it just struck
  const row=f=>[f.sid,Math.round(f.u),Math.round(f.v),f.dir,f.go,Math.max(0,Math.round(f.hp)),f.dead?1:0,1,f.mad,Math.round(f.wind*100)/100,f.lunge>0?1:0];
  const take=()=>{const out={hits,areas};hits=[];areas=[];return out};
  const near=(id,u,v)=>{const f=foes[id];return!!f&&danger(u,v)&&dT([u,v],[f.u,f.v])<14};
  return{foes,step,hit,row,take,near}}
module.exports=world;
