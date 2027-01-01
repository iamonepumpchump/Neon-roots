// The fight test: the courier against mobs, an elite and a boss, with physics. Edit this file directly.
// It plugs into main.js through window.NRX. Numbers and sounds come from the game (numbers.gen.js).
import * as THREE from 'three';
import{T,WEAPONS,MOBS,snd as oldSnd,setLoud,isLoud}from'./numbers.gen.js';
import{startSound,sound,stopSounds}from'./fightsound.js';
import weapons from'./weapons.js';
import{STEP,BODY,FORCE,sideOf,SIDE_JOLT,facing,screenDist}from'./bodies.js';
import{puppet}from'./puppet.js';
import{weaponRig}from'./hold.js';
import{CAST,PICS}from'./cast.js';
import{initDebris,walls,piece,shovePieces,clearPhysics,stepPhysics,counts as physCounts,upright,ready as physReady}from'./debris.js';
// the cutter's own sounds come from recordings; anything not listed still uses the game's old code sound
const NEW={swing:'swing',swingBig:'swingbig',hit:'cut',hitBig:'cutbig',zap:'dash',thud:'thud',hurt:'hurt',grab:'loot'};
function snd(k,gap){if(!isLoud())return;if(NEW[k])sfx(NEW[k],null,{gap});else if(k!=='metal'&&k!=='crack')oldSnd(k,gap)}
function sfx(name,src,o){return isLoud()?sound(name,src,o):null}
const $=i=>document.getElementById(i),HK=Math.sqrt(2/3),TAU=Math.PI*2,HAND=31*HK,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// the playable game (play.js) plugs in here. On the fight test page it is empty and nothing changes
const PLAY=window.NRPLAY||null;
let api,me,clock=0,stop=0,vis=0,dim=1,dimTo=1,push=1,pushTo=1,low=false,hp=200,hurt=0,flurry=null,cast=null,holding=false,swing=0,beat=-9,combo=0,root=0,lunge=0,kick=null,loud=isLoud(),note=null;
// the couriers' fighting poses: one sheet each, 96px cells, 8 facings side by side, two blocks of frames across
let act=null,pend=[],fm=null,fms=[],rig=null,rarity=0,bare=false,lastBlow=-9,still=null,frozen=null,turning_=0,turnHeld=true,glide=null,dust=0;
// a dash that is cut short still finishes, so it never leaves him inside a car
function land(){if(glide){me.u=glide.u+glide.du;me.v=glide.v+glide.dv;api.hero.x=me.u-me.v;api.hero.y=(me.u+me.v)/2;glide=null}}
let PHYS=true,weightX=1,knockX=1,shakeX=1,who=0,phys={skid:0,plant:0,tired:0,jolt:0,recoil:0,rdir:[0,0],fr:0,head:0,headV:0,lvx:0,foot:0,shape:[0,0,0,0]},heroes=[];
const WHO=['courier','courierF','tank','tank'],heroBody=()=>BODY[WHO[who]];
// where each move starts on each sheet, and how many pictures it has
const POSES=[{rows:30,smash:[51,8],slash:[0,8],pistol:[8,6],bow:[14,8],rod:[22,8],hook:[30,8],dash:[38,4],hurt:[42,3],down:[45,6]},{rows:28,slash:[0,8],pistol:[8,6],bow:[14,8],rod:[22,8],hook:[30,8],dash:[38,6],hurt:[44,5],down:[49,7]},{rows:28,slash:[0,8],pistol:[8,6],bow:[14,8],rod:[22,8],hook:[30,8],dash:[38,6],hurt:[44,5],down:[49,7]},{rows:28,slash:[0,8],pistol:[8,6],bow:[14,8],rod:[22,8],hook:[30,8],dash:[38,6],hurt:[44,5],down:[49,7]}];
const HANDS={cutter:'slash',pipe:'slash',pistol:'pistol',bow:'bow',rod:'rod',hook:'hook'};
// the pipe takes both hands, where that swing is drawn
const moveOf=()=>wk==='pipe'&&POSES[who].smash?'smash':HANDS[wk];
// each move: w wind-up, s the instant it lands, h held after, r recovering
const MOVES={smash:{w:[0,1,2],s:3,h:[4,5],r:[6,7]},slash5:{w:[0,1],s:2,h:[3],r:[4]},slash:{w:[0,1,2],s:3,h:[4,5],r:[6,7]},pistol:{w:[0,1],s:2,h:[3],r:[4]},bow:{w:[1,2,3],s:4,h:[4],r:[5,6]},rod:{w:[0,1,2],s:3,h:[4],r:[5,6]},hook:{w:[0,1,2],s:3,h:[4],r:[5,6]}};
const DOWN=1.85,after=(t,fn)=>pend.push({t,fn}),isDown=()=>act?.k==='down',play=(k,o)=>{act={k,t:0,w:0,a:moveOf(),...o};pose()};
const pickOf=(l,q)=>l[Math.max(0,Math.min(l.length-1,q*l.length|0))];
function col(){const t=act.t,P=POSES[who];
  if(act.k==='slash'){const[a0,n]=P[act.a],M=MOVES[act.a==='slash'&&n===5?'slash5':act.a];if(t<act.w)return a0+pickOf(M.w,t/act.w*1.25);const q=t-act.w,h=act.hold||0;return q>.3+h?-1:q<.05?a0+M.s:q<.18+h?a0+pickOf(M.h,(q-.05)/(.13+h)):a0+pickOf(M.r,(q-.18-h)/.12)}
  if(act.k==='dash'){const[a0,n]=P.dash;return t<.28?a0+Math.min(n-1,t/.28*n|0):-1}
  if(act.k==='hurt'){const[a0,n]=P.hurt;return t<.3?a0+(n===3?Math.min(2,t/.1|0):[2,3,3,4,0][t/.06|0]??0):-1}
  // down: he tips slowly, then fast, lies there, and pushes himself back up
  const[a0,n]=P.down,g=.5;if(t<g)return a0+Math.min(n-1,Math.pow(t/g,1.6)*n|0);if(t<1.25)return a0+n-1;return t<DOWN?a0+Math.max(0,Math.round((n-1)*(1-(t-1.25)/(DOWN-1.25)))):-1}
function pose(){fm=fms[who];if(!fm)return;shownPic=-1;let c=act?col():-1;if(c<0)act=null;for(const m of fms)if(m)m.visible=!!act&&m===fm;me.m.visible=!act;if(act){shownPic=c;api.frame(fm,api.hero.dir+8*(c%2),c>>1,16,POSES[who].rows);fm.position.set(me.u,0,me.v);fm.material.emissive.copy(me.m.material.emissive)}}
let shownPic=-1;
// the pipe rides on his shoulder: the man has his own standing, walking and running for that
let pipeMan=null;const onShoulder=()=>!!pipeMan&&who===0&&wk==='pipe'&&!bare&&!(PLAY&&PLAY.calm());
const look_=()=>onShoulder()&&!(turning_>0&&!act&&!turnHeld)?pipeMan:heroes[who];
function wear(){const h=look_();if(!h||me.m===h.m)return;const o=me.m;h.m.visible=o.visible;h.m.position.copy(o.position);h.m.material.map.offset.copy(o.material.map.offset);h.m.material.map.repeat.copy(o.material.map.repeat);h.m.material.emissive.copy(o.material.emissive);o.visible=false;me.m=h.m}
const RAR=[['Green','#58d07a'],['Blue','#4f9bff'],['Purple','#c07bff'],['Gold','#ffc93c']]; // the game's own rarity colours
function rearm(){if(rig)rig.equip(bare?null:wk)}
// where the end of his weapon is at the instant of the blow, on the street and above it
function grip(){const[x,y]=rig.tip(who,wk,MOVES[moveOf()].s,api.hero.dir);return{u:me.u+x/2,v:me.v-x/2,y:y*HK}}
// is anybody after him? If not, the weapon goes away on his back or hip
const ready=()=>PLAY&&PLAY.calm()&&!act?false:turning_>0&&!act?turnHeld:onShoulder()||!!act||flurry||holding||clock-lastBlow<4||foes.some(f=>!f.dead&&f.mad&&!f.ally&&dist(f,me)<9);
// tell the weapon which picture he is showing, so it follows the fist
const HOLDS=['move','fight','dash','hurt','hook','down'];let held=null;
// a friend: his own body pictures and his own weapon, moved by what his phone sends
const walkImg=[];
function buddy(){const walk=[],fight=[],S=api.blob(9);let wkey='',rar=-1;const names=['man','woman','tank','womantank'],r=weaponRig({api,image,hdr,names,trail:(a,b)=>bladeTrail(a,b,'#9fe8ff'),open,dust(){}});
  const W=i=>walk[i]||(walk[i]=api.stand(walkImg[i],88,88,74)),G=i=>fight[i]||(fight[i]=api.stand(fms[i].material.map.image,96,96,86)),each=f=>[...walk,...fight].forEach(m=>m&&f(m)),dark=new THREE.Color(0);
  return{hide(){each(m=>m.visible=false);S.visible=false;r.hide()},gone(){this.hide();each(m=>{api.scene.remove(m);m.geometry.dispose();m.material.map.dispose();m.material.dispose()});api.scene.remove(S)},
    show(dt,p){const s=p.s,who=s[3]&3,dir=s[2]&7,fighting=s[4]&&POSES[who],pic=Math.max(0,s[5]|0),m=fighting?G(who):W(s[6]&&!who?4:who),sheet=m.material.map.image;each(x=>x.visible=x===m);S.visible=true;S.position.set(p.u,.7,p.v);
      if(fighting)api.frame(m,dir+8*(pic%2),pic>>1,16,POSES[who].rows);else api.frame(m,pic,dir,sheet.width/88,sheet.height/88);m.position.set(p.u,s[9],p.v);
      if(NAMES[p.wk]&&p.wk!==wkey){wkey=p.wk;r.equip(wkey)}if(s[14]!==rar){rar=s[14];r.rarity(RAR[rar&3][1])}
      r.update(dt,{who,kind:HOLDS[s[7]]||'move',i:s[8]|0,dir,u:p.u,v:p.v,hop:s[9],lean:0,bob:0,ready:!!s[10],sheet,px:fighting?(dir+8*(pic%2))*96:pic*88-4,py:fighting?(pic>>1)*96:dir*88-12,glow:dark,cutting:!!s[11]})}}}
function holdWeapon(dt){if(!rig)return;const body=fm?.visible?fm:me.m,t=body.material.map,H=fm?.visible?null:look_().shape,P=POSES[who];if(act)lastBlow=clock;
  let kind='move',i=0,px,py;const d=api.hero.dir;
  if(fm?.visible){const k=['smash','slash','pistol','bow','rod','hook','dash','hurt','down'].find(k=>P[k]&&shownPic>=P[k][0]&&shownPic<P[k][0]+P[k][1]);i=shownPic-P[k][0];kind=k===moveOf()?'fight':k;if(!['fight','dash','hurt','hook','down'].includes(kind)){kind='move';i=0}px=(d+8*(shownPic%2))*96;py=(shownPic>>1)*96}
  else{i=Math.round(t.offset.x/t.repeat.x);px=i*88-4;py=d*88-12}
  const cutting=act&&act.k==='slash'&&(act.a==='slash'||act.a==='smash')&&act.t>act.w-.03&&act.t<act.w+.2;
  held=[body.position.x,body.position.z,d,who,fm?.visible?1:0,fm?.visible?shownPic:Math.round(t.offset.x/t.repeat.x),onShoulder()&&!fm?.visible?1:0,HOLDS.indexOf(kind),i,Math.round(body.position.y),ready()?1:0,cutting?1:0];
  rig.update(dt,{who,kind,i,dir:d,u:body.position.x,v:body.position.z,hop:body.position.y,lean:H?Math.round(H[0]/2):0,bob:H?H[1]-H[3]:0,ready:ready(),sheet:t.image,px,py,glow:me.m.material.emissive,cutting})}
// a slice of light between two places the blade has been
function bladeTrail(a,b,color){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array([a[0],a[1],b[0],b[1]].flatMap(p=>[p.u,p.y,p.v])),3));geo.setIndex([0,1,2,2,1,3]);const m=new THREE.Mesh(geo,add({color:hdr(color,.55),side:THREE.DoubleSide}));m.frustumCulled=false;live(m,.13,q=>m.material.opacity=.5*(1-q)*(1-q))}
let reach=1,busy=0; // busy: an ability is still playing out, so nothing else starts
const aim={u:.707,v:.707},cd=[0,0,0],SKILL=[],fxs=[],pops=[];
const dist=(a,b)=>Math.hypot(a.u-b.u,a.v-b.v)/T;

const NAMES={cutter:'Box Cutter',pipe:'Street Pipe',pistol:'Scrap Pistol',bow:'Nail Bow',rod:'Shock Rod',hook:'Chain Hook'};
let wk='pipe',W=WEAPONS.pipe,wx=null,tasks=[],hopT=0,hopLen=1,hopUp=0;
// mods on what he wears change how far abilities reach and how soon they come back. The weapon table itself never changes
const tuned=s=>{const m=PLAY&&PLAY.mods&&PLAY.mods();if(!m||m.reach===1&&m.wait===1)return s;const o={...s,cd:s.cd*m.wait};if(s.range)o.range=s.range*m.reach;if(s.r)o.r=s.r*m.reach;return o},maxHp=()=>PLAY&&PLAY.maxHp?PLAY.maxHp():200;
const setSkills=()=>SKILL.splice(0,3,tuned(W.sk[0]),tuned(W.sk[1]),tuned(W.ult));setSkills();
// ---------- pictures made in code ----------
const pic=(n,draw)=>{const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return t};
const GLOW=pic(64,(q,n)=>{const g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'#777');g.addColorStop(1,'#000');q.fillStyle=g;q.fillRect(0,0,n,n)});
const PUFF=pic(16,q=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-7.5)/7.5;if(d<1&&Math.random()>d*.6){q.fillStyle=`rgba(255,255,255,${(1-d*.6)})`;q.fillRect(x,y,1,1)}}});
const SCORCH=pic(64,q=>{for(let i=0;i<520;i++){const a=rnd(0,TAU),r=Math.abs(rnd(-1,1))*rnd(.3,1),x=32+Math.cos(a)*r*30,y=32+Math.sin(a)*r*7;q.fillStyle=`rgba(6,4,8,${rnd(.35,.8)*(1-r*.6)})`;q.fillRect(x|0,y|0,2,2)}});

// a jagged star that snaps open where a hit lands
const BURST=pic(64,q=>{q.fillStyle='#fff';q.beginPath();for(let i=0;i<18;i++){const a=i/18*TAU,r=i%2?7+Math.random()*3:21+Math.random()*11;q.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}q.fill()});
// ---------- effects ----------
const add=o=>new THREE.MeshBasicMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,forceSinglePass:true,...o});
const hdr=(hex,k)=>new THREE.Color(hex).multiplyScalar(k);
function live(mesh,life,step,keep){api.scene.add(mesh);fxs.push({mesh,t:0,life,step,keep})}
const PLANE=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function glow(u,v,r,color,life,k=1){const m=new THREE.Mesh(PLANE,add({map:GLOW,color:hdr(color,k*.34)}));m.position.set(u,1.4,v);m.scale.set(r*2,1,r*2);live(m,life,f=>m.material.opacity=1-f)}
function burst(u,v,size,big,y=HAND){for(const[col,k,l]of[['#ff8a20',1,.17],['#ffe6b0',.45,.11]]){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:BURST,color:hdr(col,big?.4:.36),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));m.position.set(u,y,v);m.material.rotation=Math.random()*TAU;live(m,l,f=>{m.scale.setScalar(size*k*(.55+.6*Math.min(1,f*3)));m.material.opacity=f<.5?1:(1-f)*2})}}
function scorch(u,v,ang,len){const m=new THREE.Mesh(PLANE,new THREE.MeshBasicMaterial({map:SCORCH,transparent:true,depthWrite:false}));m.position.set(u,.8+Math.random()*.2,v);m.rotation.y=-ang;m.scale.set(len,1,len*.75);live(m,9,f=>m.material.opacity=f<.6?1:(1-f)/.4);
  const e=new THREE.Mesh(PLANE,add({map:SCORCH.userData.hot||(SCORCH.userData.hot=pic(64,q=>{for(let i=0;i<64;i++){q.fillStyle=`rgba(255,255,255,${1-Math.abs(i-32)/32})`;q.fillRect(i,31+((Math.random()*3)|0)-1,1,2)}})),color:hdr('#ff6a20',.55)}));e.position.set(u,1.1,v);e.rotation.y=-ang;e.scale.set(len*.8,1,len*.8);live(e,1.1,f=>e.material.opacity=1-f)}
// a curved blade of light, thin at the tail and bright at the head. Angle 0 is the head
function bladeGeo(len,inner){const N=28,p=[],c=[],ix=[];for(let i=0;i<=N;i++){const q=i/N,a=-len*(1-q),w=Math.pow(q,1.6),ri=1-(1-inner)*Math.pow(Math.sin(q*Math.PI*.82),.8);p.push(Math.cos(a),0,Math.sin(a),Math.cos(a)*ri,0,Math.sin(a)*ri);c.push(w,w,w,w*.12,w*.12,w*.12);if(i<N){const k=i*2;ix.push(k,k+2,k+1,k+2,k+3,k+1)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);return g}
const BLADES={big:[bladeGeo(3.6,.5),bladeGeo(3.3,.91)],small:[bladeGeo(2.2,.66),bladeGeo(2,.94)]};
// sweeps from `from` through `turn` radians (sign gives the side), at the exact angle asked for
function slashArc(u,v,from,turn,r,life,{color='#2ff3ff',big=false,y=HAND,tilt=0,k=1.05}={}){const G=new THREE.Group(),geo=BLADES[big?'big':'small'],side=Math.sign(turn)||1;
  [[geo[0],color,k],[geo[1],'#d8ffff',k*.95]].forEach(([g,col,b])=>{const m=new THREE.Mesh(g,add({vertexColors:true,color:hdr(col,b)}));m.scale.set(r,1,r*side);G.add(m)});G.position.set(u,y,v);G.rotation.order='YXZ';G.rotation.x=tilt;
  live(G,life,f=>{const e=1-Math.pow(1-Math.min(1,f*1.7),3);G.rotation.y=-(from+turn*e);for(const m of G.children)m.material.opacity=f<.45?1:(1-f)/.55})}
// a straight neon cut from a to b
function streak(a,b,color,width,life,y=HAND,k=1.05){const dx=b.u-a.u,dz=b.v-a.v,L=Math.hypot(dx,dz)||1,nx=-dz/L*width/2,nz=dx/L*width/2,mu=a.u+dx*.65,mv=a.v+dz*.65;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([a.u,y,a.v, mu+nx,y,mv+nz, b.u,y,b.v, mu-nx,y,mv-nz],3));g.setAttribute('color',new THREE.Float32BufferAttribute([.05,.05,.05, 1,1,1, .7,.7,.7, 1,1,1],3));g.setIndex([0,1,2,0,2,3]);
  const m=new THREE.Mesh(g,add({vertexColors:true,color:hdr(color,k)}));m.frustumCulled=false;live(m,life,f=>m.material.opacity=1-f*f);return m}
// a few real lights, shared by every effect. The rest is glow painted on the ground
const lights=[];
function flash(u,v,color,power,life=.3,reach=230,y=34){const n=low?1:3;let l=lights.slice(0,n).find(l=>l.t>=l.life)||lights.slice(0,n).sort((a,b)=>a.left()-b.left())[0];if(!l)return;Object.assign(l,{t:0,life,power:power*.28});l.o.position.set(u,y,v);l.o.color.set(color);l.o.distance=reach}
// sparks are single square pixels; smoke is small ragged puffs
const SPARKS=260,sp={pos:new Float32Array(SPARKS*3),col:new Float32Array(SPARKS*3),p:[],next:0};let sparkGeo;
function sparks(u,v,y,du,dv,n,colors,speed=1,spread=1.9){if(low)n=Math.ceil(n*.4);for(let i=0;i<n;i++){const a=Math.atan2(dv,du)+rnd(-spread,spread)/2,s=rnd(60,210)*speed,c=new THREE.Color(colors[Math.random()*colors.length|0]).multiplyScalar(2);sp.p[sp.next]={u,v,y:y+rnd(-6,6),x:Math.cos(a)*s,z:Math.sin(a)*s,w:rnd(20,150)*speed,a:rnd(.25,.75),c};sp.next=(sp.next+1)%SPARKS}}
function smoke(u,v,n,size=16,color='#77707f'){if(low)n=Math.ceil(n*.4);for(let i=0;i<n;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color,transparent:true,depthWrite:false,opacity:.4})),du=rnd(-16,16),dv=rnd(-16,16),s=size*rnd(.7,1.3),up=rnd(16,34),life=rnd(.6,1.3);m.position.set(u+du*.3,6,v+dv*.3);
  live(m,life,f=>{m.position.set(u+du*(.3+f),6+up*f,v+dv*(.3+f));m.scale.setScalar(s*(.6+f*1.2));m.material.opacity=.42*(1-f)})}}
function ring(u,v,r,color,life=.35,k=1.4){const g=new THREE.RingGeometry(.9,1,48).rotateX(-Math.PI/2),m=new THREE.Mesh(g,add({color:hdr(color,k)}));m.position.set(u,2,v);live(m,life,f=>{const s=r*(.35+.65*(1-Math.pow(1-f,3)));m.scale.set(s,1,s);m.material.opacity=1-f})}
function ghost(u,v,color,life=.28){const body=fm?.visible?fm:me.m,src=body.material.map,t=src.clone();t.offset.copy(src.offset);t.repeat.copy(src.repeat);const m=new THREE.Mesh(body.geometry,add({map:t,alphaTest:.05,color:hdr(color,.45)}));m.material.userData.own=t;m.position.set(u,0,v);m.rotation.y=Math.PI/4;live(m,life,f=>m.material.opacity=.75*(1-f))}
function jab(du,dv,amp){amp*=shakeX;if(amp<.05)return;if(kick&&performance.now()-kick.t<90&&kick.a>amp)return;const x=du-dv,y=(du+dv)/2,m=Math.hypot(x,y)||1;kick={x:x/m,y:y/m,a:amp,t:performance.now()}}
const say=(t,c='#ffce78')=>note={t,c,a:1.6};
const pop=(u,v,t,c,big,z=62)=>pops.push({u,v,t,c,big,a:.9,z});

// ---------- settings ----------
const store=(k,d)=>{try{const x=localStorage.getItem(k);return x===null?d:+x}catch(e){return d}},keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let gore=store('nrgore',2),qual=store('nrqual',2); // gore: 0 off, 1 low, 2 full
const amount=n=>Math.ceil(n*[.4,.7,1][qual]);
// ---------- blood, oil, pieces and ground marks ----------
const DROPS=320,bl={pos:new Float32Array(DROPS*3),col:new Float32Array(DROPS*3),p:[],next:0};let blGeo;
const splatTex=Array.from({length:4},()=>pic(32,q=>{q.fillStyle='#fff';for(let i=0;i<26;i++){const a=rnd(0,TAU),r=Math.pow(Math.random(),1.8)*14,s=Math.max(1,(1-r/14)*6+rnd(-1,1))|0;q.fillRect(16+Math.cos(a)*r-s/2|0,16+Math.sin(a)*r-s/2|0,s,s)}}));
const POOL=pic(32,q=>{q.fillStyle='#fff';q.beginPath();for(let i=0;i<20;i++){const a=i/20*TAU,r=11+Math.random()*4;q.lineTo(16+Math.cos(a)*r,16+Math.sin(a)*r)}q.fill()});
const SKID=pic(32,q=>{q.fillStyle='#fff';for(let i=0;i<40;i++)q.fillRect(rnd(4,26)|0,(13+(i%2)*6)|0,3,1)});
const CRACK=pic(64,q=>{q.strokeStyle='#fff';q.lineWidth=2;for(let i=0;i<9;i++){let a=i/9*TAU+rnd(-.2,.2),x=32,y=32;q.beginPath();q.moveTo(x,y);for(let j=0;j<4;j++){a+=rnd(-.6,.6);x+=Math.cos(a)*7.5;y+=Math.sin(a)*7.5;q.lineTo(x,y)}q.stroke()}});
const marks=[];
function mark(map,u,v,size,color,life,op=.85,grow=0){const m=new THREE.Mesh(PLANE,new THREE.MeshBasicMaterial({map,color,transparent:true,depthWrite:false,opacity:op}));m.position.set(u,.75+Math.random()*.3,v);m.rotation.y=rnd(0,TAU);m.scale.set(size,1,size);
  marks.push(m);if(marks.length>[25,45,70][qual])marks.shift().userData.gone=true;
  m.userData.blood=map!==CRACK&&map!==SCORCH;live(m,life,f=>{if(m.userData.gone)m.visible=false;if(grow&&!m.userData.gone){const s=size*(.35+.65*Math.min(1,f*life/grow));m.scale.set(s,1,s)}m.material.opacity=f<.75?op:op*(1-f)/.25})}
const RED=['#8e1414','#b51d1d','#6d0d10'],OIL=['#15131a','#2a2620','#0d0c10'];
// a spray in the direction of the hit
function bleed(f,n,du,dv,y=HAND){const metal=f.metal;
  if(metal)sparks(f.u,f.v,y,du,dv,amount(n),['#ffce78','#fff4dc','#ff8a3a'],1.1);
  if(!gore){if(!metal){sparks(f.u,f.v,y,du,dv,amount(n*.6),['#fff4dc','#cfc8d8'],.8);smoke(f.u,f.v,2,9,'#8b8390')}return}
  const cols=metal?OIL:RED,count=amount(n*(gore===2?1.6:.6));
  for(let i=0;i<count;i++){const a=Math.atan2(dv,du)+rnd(-.55,.55),s=rnd(30,190);bl.p[bl.next]={u:f.u,v:f.v,y:y+rnd(-7,7),x:Math.cos(a)*s,z:Math.sin(a)*s,w:rnd(-10,110),a:rnd(.5,.9),c:new THREE.Color(cols[Math.random()*3|0]),mark:Math.random()<(gore===2?.22:.08)};bl.next=(bl.next+1)%DROPS}}
function wipeGore(){bl.p.length=0;for(const m of marks)if(m.userData.blood)m.userData.gone=true}
function bloodTick(){for(let i=0;i<DROPS;i++){const s=bl.p[i];if(!s||s.a<=0){bl.pos[i*3+1]=-999;continue}s.a-=vis;s.u+=s.x*vis;s.v+=s.z*vis;s.w-=480*vis;s.y+=s.w*vis;
    if(s.y<=1){if(s.mark)mark(splatTex[Math.random()*4|0],s.u,s.v,rnd(8,17),s.c,rnd(9,14));s.a=0;continue}bl.pos.set([s.u,s.y,s.v],i*3);bl.col.set([s.c.r,s.c.g,s.c.b],i*3)}blGeo.attributes.position.needsUpdate=blGeo.attributes.color.needsUpdate=true}
// flying pieces: they fall, bounce, settle and fade
const bits=[],CUBE=new THREE.BoxGeometry(1,1,1),BITM={};
function chunks(u,v,y,n,colors,du=0,dv=0,power=1){n=amount(n);for(let i=0;i<n;i++){const c=colors[Math.random()*colors.length|0],m=new THREE.Mesh(CUBE,BITM[c]||(BITM[c]=new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.18})));
    const s=rnd(2.5,5.5);m.scale.set(s,s*rnd(.6,1.6),s);m.position.set(u,y,v);api.scene.add(m);const a=rnd(0,TAU),sp=rnd(30,130)*power;bits.push({m,x:Math.cos(a)*sp+du*90*power,z:Math.sin(a)*sp+dv*90*power,w:rnd(80,230)*power,t:rnd(5,7),r:rnd(-12,12),h:s/2})}
  while(bits.length>[25,45,70][qual])api.scene.remove(bits.shift().m)}
function bitsTick(){for(let i=bits.length-1;i>=0;i--){const b=bits[i],m=b.m;if((b.t-=vis)<=0){api.scene.remove(m);bits.splice(i,1);continue}
    if(b.w||m.position.y>b.h+.5){b.w-=520*vis;const u=m.position.x+b.x*vis,v=m.position.z+b.z*vis;if(free(u,v)){m.position.x=u;m.position.z=v}else{b.x*=-.4;b.z*=-.4}m.position.y+=b.w*vis;m.rotation.x+=b.r*vis;m.rotation.z+=b.r*.7*vis;
      if(m.position.y<b.h){m.position.y=b.h;b.w=b.w<-70?-b.w*.35:0;b.x*=.55;b.z*=.55}}m.visible=b.t>1||(b.t*12|0)%2===0}}

// ---------- the enemies ----------
const foes=[],barrels=[],bombs=[];
const KIND={
  stray:{n:'Stray',hp:70,dmg:12,sp:2.5,reach:1.15,mass:.85,metal:false,radius:11,poise:0,voice:'punk'},
  brute:{n:'Dock brute',hp:720,dmg:32,sp:1.9,reach:1.7,mass:2.8,metal:false,radius:19,poise:110,elite:true,big:1.25,voice:'crusher'},
  punk:{n:'Horned punk',mass:1,metal:false,radius:12,poise:0},
  crusher:{n:'Crusher loader',mass:2.6,metal:true,radius:17,poise:70,elite:true},
  junk:{n:'Junk King',mass:8,metal:true,radius:30,poise:230,boss:true,hp:900,dmg:18,sp:1.3,reach:2.1},
  runner:{n:'Stray runner',hp:44,dmg:9,sp:3.7,reach:1.1,mass:.7,metal:false,radius:10,poise:0,voice:'punk',body:'runner',big:.94},
  drone:{n:'Scrap drone',hp:72,dmg:9,sp:1.9,reach:4.6,gun:4.6,calm:1,mass:.6,metal:true,radius:10,poise:0,voice:'crusher',body:'runner'},...CAST};
const SPOTS=PLAY?[]:[['stray',150,40],['brute',30,170],['junk',-210,-230]],BARRELS=[]; // barrels only exploded, so none: explosions are for grenades and base raids
const sheetOf={};
function foe(id,du,dv){const K=KIND[id],k={...(MOBS.find(m=>m.id===id)||{}),...K},anim=ANIM[id],img=sheetOf[id],h=96,fw=96,foot=anim.foot,tall=anim.tall,o=api.stand(img,fw,h,foot),s=K.big||(K.boss?1.6:K.elite?1.3:1);o.material.transparent=false;
  const body=BODY[id]||BODY[K.body]||BODY.punk,f={id,k,o,s,stride:anim.stride||body.stride,fw,h,tall,foot,anim,img,body,metal:K.metal,mass:body.mass,boss:!!K.boss,heavy:!!(K.elite||K.boss),shadow:api.blob(K.radius*.85),home:[du,dv],max:k.hp,t:rnd(0,9),pace:rnd(.9,1.1),set:puppet(o,fw,h,foot,tall)};foes.push(f);return f}
function removeFoe(f){f.gone=true;flurry?.caught?.delete?.(f);if(focus===f){focus=null;pushTo=1;slow=0}unwarn(f);if(f.halves)for(const h of f.halves){api.scene.remove(h);h.geometry.dispose();h.material.map.dispose();h.material.dispose()}api.scene.remove(f.o);api.scene.remove(f.shadow);f.o.geometry.dispose();f.o.material.map.dispose();f.o.material.dispose();const i=foes.indexOf(f);if(i>=0)foes.splice(i,1)}
const image=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function spawn(id,n=1){if(!sheetOf[id])try{sheetOf[id]=await image('m_'+id+'.png')}catch(e){return say('That picture did not load')}for(let i=0;i<n;i++){const a=rnd(0,TAU),d=id==='junk'?230:rnd(110,230),f=foe(id,Math.cos(a)*d,Math.sin(a)*d);f.extra=true;place(f)}}
function spot(a,b){const[cu,cv]=api.uv(api.hero.x,api.hero.y);let u=cu+a,v=cv+b;for(let i=0;i<400&&!free(u,v);i++){const r=i*1.2;u=cu+a+Math.cos(i*2.4)*r;v=cv+b+Math.sin(i*2.4)*r}return[u,v]}
function place(f){const[u,v]=spot(...f.home);unwarn(f);if(f.halves){for(const h of f.halves){api.scene.remove(h);h.geometry.dispose();h.material.map.dispose();h.material.dispose()}f.halves=null}
  Object.assign(f,{pull:0,pullT:0,stumble:false,skid:0,short:0,twirl:0,fall:null,tip:0,tipV:0,phase:'',turn:null,turnT:0,wait:0,hurtMax:.42,hitHard:0,lying:0,mvx:0,mvy:0,bal:f.body.balance,balT:0,walked:0,lean:0,leanV:0,jerk:0,tired:0,stage:0,react:0,u,v,hp:f.max,dead:0,dir:0,cd:rnd(.8,1.8),stun:0,slow:0,flash:0,vx:0,vy:0,z:f.boss?260:0,vz:0,roll:0,spin:0,state:null,st:0,guard:0,poise:0,charge:null,hop:null,rage:false,roar:0,death:null,dt:0,pooled:false,next:'slam',step:0,mad:false,landed:false,side:0,act:0,hurtT:0,prone:0,moving:false});api.frame(f.o,0,0,8,f.anim.rows);f.o.visible=true;f.shadow.visible=true}
const free=(u,v)=>!api.blocked(u-v,(u+v)/2)&&!barrels.some(b=>!b.gone&&Math.abs(u-b.u)<9&&Math.abs(v-b.v)<9);
const open=(u,v)=>!api.blocked(u-v,(u+v)/2);
function slide(f,du,dv){if(free(f.u+du,f.v+dv)){f.u+=du;f.v+=dv}else if(free(f.u+du,f.v))f.u+=du;else if(free(f.u,f.v+dv))f.v+=dv}
// walking enemies pick a side and go round whatever is in the way
function steer(f,du,dv){const s=Math.hypot(du,dv);if(!s)return;if(free(f.u+du,f.v+dv)){f.u+=du;f.v+=dv;if((f.clear=(f.clear||0)+1)>20)f.side=0;return}f.clear=0;const w=f.side||(f.side=Math.random()<.5?1:-1);
  for(const k of[.5,1,1.57,2.1,2.6,-.5,-1,-1.57,-2.1]){const c=Math.cos(k*w),n=Math.sin(k*w),a=du*c-dv*n,b=du*n+dv*c;if(free(f.u+a*2,f.v+b*2)){f.u+=a;f.v+=b;if(k<0)f.side=-w;return}}}
function heroSlide(o,du,dv){if(open(o.u+du,o.v+dv)){o.u+=du;o.v+=dv}else if(open(o.u+du,o.v))o.u+=du;else if(open(o.u,o.v+dv))o.v+=dv}
const face=(du,dv)=>((2-Math.round(Math.atan2((du+dv)/2,du-dv)/(Math.PI/4)))%8+8)%8;
// warnings on the ground: a circle, or a lane for a charge. Fixed where they start, so stepping out dodges them
const flat=(o,c)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide});
function warn(u,v,r,time){const G=new THREE.Group(),base=new THREE.Mesh(new THREE.CircleGeometry(r,40).rotateX(-Math.PI/2),flat(.3,'#ff1a14')),fill=new THREE.Mesh(new THREE.CircleGeometry(r,40).rotateX(-Math.PI/2),flat(.55,'#ff2a18')),edge=new THREE.Mesh(new THREE.RingGeometry(r-4,r,48).rotateX(-Math.PI/2),add({color:hdr('#ff4434',1.8)}));
  fill.position.y=.2;edge.position.y=.4;G.add(base,fill,edge);G.position.set(u,1.6,v);api.scene.add(G);return{G,u,v,r,t:0,time,fill}}
function lane(u,v,a,len,wide,time){const G=new THREE.Group(),strip=(o)=>new THREE.PlaneGeometry(len,wide).rotateX(-Math.PI/2).translate(len/2,0,0),base=new THREE.Mesh(strip(),flat(.3,'#ff1a14')),fill=new THREE.Mesh(strip(),flat(.55,'#ff2a18'));fill.position.y=.3;G.add(base,fill);G.position.set(u,1.6,v);G.rotation.y=-a;api.scene.add(G);return{G,u,v,a,len,wide,t:0,time,fill,lane:true}}
const drop=w=>{api.scene.remove(w.G);w.G.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.dispose()}})};
const unwarn=f=>{if(f.sw){f.sw.stop?.();f.sw=null}if(f.wind){drop(f.wind);f.wind=null}};

// ---------- the courier getting hit ----------
let pk={x:0,y:0};
function hitHero(n,from,knock){if(from&&from.ally){const t=from.prey;if(t&&!t.dead&&!t.gone&&t.k)strike(t,n,0,{kind:'cut',from,quiet:true,still:true});return}if(isDown()||PLAY&&PLAY.safe())return;if(PLAY&&PLAY.wall&&PLAY.wall(from,me))return;if(PLAY){PLAY.hurt(from);const s=n-PLAY.absorb(n);n-=s;if(s>0)pop(me.u,me.v,'-'+Math.round(s),'#9fd8ff',false,n>0?84:62)}hp-=n;if(!act||act.k==='hurt')play('hurt');hurt=.28;if(n>0)pop(me.u,me.v,'-'+Math.round(n),'#ff7a6a');const d=Math.hypot(me.u-from.u,me.v-from.v)||1,du=(me.u-from.u)/d,dv=(me.v-from.v)/d;jab(du,dv,n>=25?10:4);sfx('hurt');try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(n>=25?30:12)}catch(e){}
  bleed({u:me.u,v:me.v,metal:false},n>=25?16:7,du,dv);const push=(knock??(n>=25?260:90))*(PHYS?knockX/Math.sqrt(heroBody().mass):1);if(PHYS){phys.jolt=(du-dv>0?1:-1)*(n>=25?5:2)}pk.x=du*push;pk.y=dv*push;
  if(hp<=0||knock>=300){const died=hp<=0;if(died)hp=0;pend=[];tasks=[];hopT=0;busy=0;land();api.hero.st=0;cast=null;$('cancel').style.display='none';if(flurry){flurry=null;dimTo=pushTo=1}dimTo=1;root=DOWN;api.hero.dir=face(-du,-dv);play('down');act.died=died;if(died&&PLAY)PLAY.died(from);if(died&&rig)rig.drop(du,dv);sfx('down');if(died)say('You went down','#ff7a6a')}}

// ---------- hitting them ----------
// level: 0 twitch, 1 stagger, 2 knocked down, 3 launched. kind: cut, blast, slam, bump
function strike(f,n,level,o={}){if(f.dead||f.gone||landing)return;if(f.ally&&!(o.foe||o.from&&o.from.k&&!o.from.ally))return;if(f.shield&&!f.far&&!f.wind&&!f.charge&&!f.state&&f.stun<=0&&f.act<=0){const q=o.from||me,x=q.u-f.u,y=q.v-f.v,m=Math.hypot(x,y)||1,[fu,fv]=facing(f.dir);if((fu*x+fv*y)/m/(Math.hypot(fu,fv)||1)>.3){n*=.3;level=0;o={...o,still:true};if(clock-(f.blockT||-9)>.5){f.blockT=clock;pop(f.u,f.v,'BLOCKED','#9fd8ff',false,96);sparks(f.u+x/m*14,f.v+y/m*14,10,x/m,y/m,6,['#fff4dc','#9fd8ff'],.8)}}}if(PLAY&&PLAY.wall&&PLAY.wall(f,o.from||me))return;if(f.far){const from=o.from||me;if(from.k&&!from.ally&&!f.ally)return;const kind=o.kind||WKIND[wk],L=level===true?1:level||0;PLAY.sendHit(f,n,L,kind,from);const d=Math.hypot(f.u-from.u,f.v-from.v)||1,du=(f.u-from.u)/d,dv=(f.v-from.v)/d;f.flash=.08;f.mad=true;pop(f.u,f.v,''+Math.round(n),L?'#ffce78':'#ffe9b8',L>0,f.boss?84:62);
    if(!o.quiet){burst(f.u-du*8,f.v-dv*8,L?44:28,L>0);bleed(f,L?14:6,du,dv,f.boss?44:HAND);sfx(kind==='cut'?(L?'cutbig':f.metal?'cutm':'cut'):'thud',f);jab(du,dv,L?11:5);if(!flurry&&!o.still)stop=Math.max(stop,L?.12:.06)}return}if(level===true)level=1;level=level||0;const from=o.from||me,mine=!o.from||o.from===me,kind=o.kind||(mine?WKIND[wk]:'cut');
  if(PHYS)return shoveHit(f,n,level,o,from,kind);n=Math.max(1,Math.round(n*rnd(.92,1.08)));f.hp-=n;const d=Math.hypot(f.u-from.u,f.v-from.v)||1,du=(f.u-from.u)/d,dv=(f.v-from.v)/d,big=level>0;
  f.prone=f.state==='down'?clamp(Math.min((f.stMax-f.st)/.45,f.st/.45),0,1):0;
  f.flash=.08;f.squash=big?.24:.12;f.mad=true;
  // heavy ones shrug off more, and need their guard broken. Anyone just staggered resists for a moment, so nobody gets locked down
  if(f.boss||f.k.elite){f.poise+=n;if(f.poise>=f.k.poise&&f.guard<=0&&!f.state){f.poise=0;level=1;pop(f.u,f.v,'BROKEN','#9fe8ff',true,f.boss?120:90);sfx('cutm',f,{rate:.8});ring(f.u,f.v,f.boss?70:48,'#9fe8ff',.35,1.2)}else level=0}
  else if(f.guard>0||f.state==='down'&&level<2)level=0;
  if(!o.quiet)burst(f.u-du*8,f.v-dv*8,big?44:28,big);if(!flurry&&!o.still){stop=Math.max(stop,big?.14:.07)}
  pop(f.u,f.v,''+n,big?'#ffce78':'#ffe9b8',big,f.boss?84:62);if(kind==='cut')jab(du,dv,big?12:4.5);
  bleed(f,big?18:7,du,dv,f.boss?44:HAND);if(big){ring(f.u,f.v,34,'#fff0c8',.22,.65);if(kind==='cut'){const b={u:f.u-du*26-dv*14,v:f.v-dv*26+du*14},c={u:f.u+du*30+dv*14,v:f.v+dv*30-du*14};streak(b,c,'#ffce78',7,.22,HAND,.7)}}
  if(!o.quiet){if(kind==='cut'){sfx(big?'cutbig':f.metal?'cutm':'cut',f);if(f.boss)sfx('junk-hurt',f,{gap:.45});else if(f.hp>0)sfx(f.id+'-hurt',f,{gap:.3})}else sfx('thud',f)}
  if(level>0){unwarn(f);f.charge=null;const speed=[0,190,330,420][level]/Math.sqrt(f.mass);f.vx=du*speed;f.vy=dv*speed;
    if(level===1){f.state='stagger';f.st=f.boss?1.5:f.k.elite?.9:.45}else{f.state='down';f.st=level===3?1.5:1.15;f.stMax=f.st+f.prone*.45;f.vz=level===3?250:120;f.spin=(du-dv>=0?-1:1)*(level===3?11:6)}}
  else if(!f.heavy&&f.state!=='down'){f.vx+=du*70;f.vy+=dv*70;if(!o.quiet){f.stun=Math.max(f.stun,.12);if(f.sw){f.sw.stop?.();f.sw=null}}}
  if(!f.heavy||level>0)f.hurtT=.42;if(f.hp<=0)kill(f,kind,du,dv,big||level>1)}
const WKIND={cutter:'cut',pipe:'pipe',pistol:'bullet',bow:'nail',rod:'shock',hook:'hook'};
const bladeKinds={cut:1};
// a hit under the new physics. The damage is the same; what changes is what it does to the body: force from the weapon,
// the swing, both weights and the side it came from wears the balance down, and the balance decides the reaction
function shoveHit(f,n,level,o,from,kind){const F=FORCE[kind]||FORCE.cut,mine=from===me;n=Math.max(1,Math.round(n*rnd(.92,1.08)));f.hp-=n;
  const d=Math.hypot(f.u-from.u,f.v-from.v)||1,du=(f.u-from.u)/d,dv=(f.v-from.v)/d,side=sideOf(...facing(f.dir),du,dv),big=level>0,mass=f.mass*weightX,swing=1+level*.45;
  const wasDown=f.state==='down';f.prone=wasDown?clamp(Math.min((f.stMax-f.st)/.45,f.st/.45),0,1):0;f.flash=.08;f.squash=big?.2:.1;f.mad=true;
  // balance
  const wear=n*F.jolt*SIDE_JOLT[side]*(1+level*.35)*(f.tired>0?1.5:1);if(f.guard<=0&&!wasDown)f.bal-=wear;f.balT=1.1;
  const part=wear/f.body.balance;let react=0; // 0 shrugged, 1 flinch, 2 stagger, 3 stumble, 4 knocked down, 5 launched
  if(f.guard<=0&&!wasDown){react=f.heavy?0:part>.5?3:part>.22?2:1;if(level===1)react=Math.max(react,f.heavy?0:3);
    if(f.bal<=0){f.bal=f.body.balance;react=f.heavy?3:4;if(f.heavy&&f.hp>0){pop(f.u,f.v,'BROKEN','#9fe8ff',true,f.boss?120:90);sfx('cutm',f,{rate:.8});ring(f.u,f.v,f.boss?70:48,'#9fe8ff',.35,1.2)}}
    if(level>=2&&!f.heavy)react=level===3?5:4;if(F.lift>=200&&!f.boss)react=Math.max(react,f.heavy?(level>=2?4:3):5)}
  else if(level>=2&&!f.boss&&!wasDown)react=4;
  if((f.boss||!f.anim.die)&&react>3)react=3;
  if(!o.quiet)burst(f.u-du*8,f.v-dv*8,big?44:28,big);if(!flurry&&!o.still)stop=Math.max(stop,big||react>=3?.14:kind==='bullet'?.025:.07);
  pop(f.u,f.v,''+n,big?'#ffce78':'#ffe9b8',big,f.boss?84:62);if(mine&&(kind==='cut'||kind==='pipe'))jab(du,dv,big||react>=4?12:kind==='pipe'?7:4.5);
  // each weapon marks the body its own way
  if(kind==='shock'){f.jerk=.35;sparks(f.u,f.v,HAND,du,dv,9,['#e8fbff','#7fd8ff'],.9,TAU)}
  else if(kind==='bullet'||kind==='nail'){bleed(f,big?9:4,du,dv,f.boss?44:HAND+4);if(f.metal)sparks(f.u,f.v,HAND,-du,-dv,6,['#fff4dc','#ffce78'],1.3,.8)}
  else if(kind==='pipe'){bleed(f,big?12:5,du,dv,f.boss?44:HAND);smoke(f.u,f.v,2,9,'#cfc8d8');if(big)shovePieces(f.u,f.v,50,120)}
  else{bleed(f,big?18:7,du,dv,f.boss?44:HAND)}
  if(big){ring(f.u,f.v,34,'#fff0c8',.22,.65);if(bladeKinds[kind]){const b={u:f.u-du*26-dv*14,v:f.v-dv*26+du*14},c={u:f.u+du*30+dv*14,v:f.v+dv*30-du*14};streak(b,c,'#ffce78',7,.22,HAND,.7)}}
  if(!o.quiet){if(kind==='cut'){sfx(big?'cutbig':f.metal?'cutm':'cut',f);if(f.boss)sfx('junk-hurt',f,{gap:.45});else if(f.hp>0)sfx((f.k.voice||f.id)+'-hurt',f,{gap:.3})}else sfx('thud',f)}
  // the shove
  const push=F.push*knockX*swing*Math.min(1.25,.6+n/60)/mass*(f.boss?.5:f.heavy?.75:1),sdx=(du-dv)>=0?1:-1;
  const pull=F.push<0,tx=du*push,ty=dv*push;
  if(!pull||(!f.heavy&&d>30)){f.vx+=tx;f.vy+=ty;const sp=Math.hypot(f.vx,f.vy),top=235;if(sp>top){f.vx*=top/sp;f.vy*=top/sp}}
    f.side3=side;
  if(react>=2){unwarn(f);f.charge=null;f.mvx=f.mvy=0;
    if(react===2){if(f.state!=='down'){f.state='stagger';f.st=Math.max(f.st||0,.34)}}
    else if(react===3){f.state='stagger';f.st=f.boss?1.5:f.k.elite?.9:.62;if(!f.heavy){f.vx+=du*50;f.vy+=dv*50}}
    else{f.state='down';f.st=react===5?1.5:1.15+Math.max(0,f.mass-1)*.35;f.stMax=f.st+f.prone*.45;f.vz=react===5?235*Math.min(1.1,1.6/mass):60;f.spin=(du-dv>=0?-1:1)*(react===5?11:6);
      if(f.hp>0)topple(f,side,du,dv,react===5?'fly':'');}
  }else if(react===1&&!f.heavy){f.stun=Math.max(f.stun,.1);if(f.sw){f.sw.stop?.();f.sw=null}}
  f.react=react;if(!f.heavy||react>=2){f.hurtMax=f.hurtT=react>=3?.5:react===2?.36:.22;f.hitHard=react}
  // a solid blow to the front or side turns them to face it, a step at a time
  if(react>=2&&react<4&&!f.boss&&side==='side')turnTo(f,face(-du,-dv));
  // bosses come apart as the fight goes on
  if(f.boss){const stage=f.hp<f.max*.25?3:f.hp<f.max*.5?2:f.hp<f.max*.75?1:0;while(f.stage<stage){f.stage++;sfx('junk-hurt',f,{rate:.7});jab(du,dv,10);
      for(let i=0;i<5;i++)piece(f.u,f.v,rnd(30,70),[rnd(9,16),rnd(2,4),rnd(8,13)],SCRAP[Math.random()*4|0],du,dv,110,[12,24,40][qual]);smoke(f.u,f.v,8,18,'#3a343f')}}
  // what your own weapon does to you
  if(mine&&!o.quiet){if(kind==='cut'){phys.recoil=-2;phys.rdir=[du,dv]}else if(kind==='pipe'){phys.recoil=big?6:4;phys.rdir=[du,dv]}else if(kind==='bullet'){phys.recoil=-4;phys.rdir=[du,dv]}}
  if(f.hp<=0)kill(f,kind,du,dv,big||react>=3,level)}
const INK=['#4a3b34','#2e2a33','#5d4a3a','#77707f'],SCRAP=['#7a5238','#6a6674','#3a3742','#c9a04a'],MEAT=['#7a1216','#9b2a22','#4c1013'];
function kill(f,kind,du,dv,big,level=0){f.hp=0;f.dead=.001;f.pull=0;unwarn(f);f.charge=null;if(PLAY){PLAY.killed(f,kind,level);if(!f.far&&PLAY.sendDead)PLAY.sendDead(f,kind,level,{u:f.u-du*20,v:f.v-dv*20})}const wasState=f.state;f.state=null;const y=f.boss?44:HAND;
  if(f.boss){f.death='boss';f.vx=f.vy=0;f.next=0;slow=1.5;pushTo=1.28;focus=f;say(f.k.n.toUpperCase()+' FALLS','#ffce78');sfx('junk-die',f);stop=.35;return}
  stop=Math.max(stop,flurry?0:.15);burst(f.u,f.v,66,true);sfx((f.k.voice||f.id)+'-die',f);
  if(!f.anim.die){f.death='apart';f.vx=f.vy=0;return}
  if(PHYS){ // the killing blow decides how they fall
    const F=FORCE[kind]||FORCE.cut,heavyBlow=level>=2||F.lift>=200;let style=heavyBlow?'fly':kind==='bullet'||kind==='nail'?'spin':kind==='shock'?'crumple':f.side3==='back'?'slide':f.side3==='side'?'spin':big?'topple':'crumple';
if(style===lastDeath){const other={crumple:'topple',topple:'spin',spin:'slide',slide:'topple',fly:'spin'}[style];if(Math.random()<.7)style=other}lastDeath=style;
    const push=Math.min(330,Math.max(100,Math.abs(F.push))*(1+level*.4)*knockX/Math.sqrt(f.mass*weightX))*(style==='crumple'?.18:style==='slide'?1.25:1);
    {f.o.scale.set(f.s,f.s,f.s);f.vx=du*push;f.vy=dv*push;if(style==='fly')f.vz=rnd(170,240)/Math.sqrt(f.mass);
      const already=!!f.fall;f.death='drawn';topple(f,f.side3||'front',du,dv,style);if(already);else if(kind==='shock')f.wait=.45;else if(style==='topple'&&(kind==='bullet'||kind==='nail'))f.wait=.22;bleed(f,26,du,dv,y);
      const cap=[12,24,40][qual];if(f.id!=='stray')piece(f.u,f.v,48*f.s,[7,6,7],f.metal?'#6a6674':'#4a3b34',du,dv,push*.7,cap);if(f.id!=='stray')piece(f.u,f.v,24,[18,2.5,2.5],'#5d6270',du,dv,push*.45,cap);
      if(f.metal){for(let i=0;i<6;i++)piece(f.u,f.v,rnd(14,40),[rnd(4,9),rnd(2,3),rnd(4,8)],SCRAP[Math.random()*4|0],du,dv,push*.6,cap);sparks(f.u,f.v,y,du,dv,30,['#ffce78','#2ff3ff','#fff'],1.5,TAU);smoke(f.u,f.v,7,16);f.short=1.6}
      return}}
  f.death=kind==='blast'?'thrown':kind==='slam'||kind==='bump'?'crumple':big&&(gore||f.metal)?'cut':'topple';
  bleed(f,34,du,dv,y);
  if(f.death==='thrown'){const s=rnd(230,300)/Math.sqrt(f.mass);f.vx=du*s;f.vy=dv*s;f.vz=rnd(250,310);f.spin=(du-dv>=0?-1:1)*rnd(11,16);if(gore===2&&!f.metal)chunks(f.u,f.v,y,9,MEAT,du,dv)}
  else if(f.death==='cut'){slice(f,du,dv);f.vx=f.vy=0}
  else{f.vx=du*(f.death==='crumple'?30:170);f.vy=dv*(f.death==='crumple'?30:170);f.spin=(du-dv>=0?-1:1)*(f.death==='crumple'?2.5:5)}
  if(f.metal){chunks(f.u,f.v,y,18,SCRAP,du,dv,1.2);sparks(f.u,f.v,y,du,dv,30,['#ffce78','#2ff3ff','#fff'],1.5,TAU);smoke(f.u,f.v,7,16);jab(du,dv,11)}
  else if(!gore)smoke(f.u,f.v,7,14,'#8b8390')}
// a finishing cut: the body comes apart along the line of the blade
const HALVES={};
let lastDeath='';
// drawn enemies: one sheet each, a column per facing; rows are still, walk, attack, hit, death, falling forward. [first row, frames]
// up = how many attack pictures are the wind-up
const ANIM={stray:{rows:37,foot:86,tall:58,walk:[1,8],atk:[9,8],up:3,hit:[17,5],die:[22,7],front:[29,8]},
  brute:{rows:37,foot:86,tall:62,walk:[1,8],atk:[9,8],up:3,hit:[17,5],die:[22,7],front:[29,8]},
  junk:{rows:32,foot:86,tall:59,walk:[1,8],atk:[9,10],up:4,hit:[19,5],die:[24,8]},
  punk:{rows:28,foot:72,tall:55,walk:[1,6],atk:[7,8],up:4,hit:[15,6],die:[21,7]},
  crusher:{rows:28,foot:73,tall:57,walk:[1,6],atk:[7,8],up:4,hit:[15,6],die:[21,7]},
  drone:{rows:27,foot:86,tall:52,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:40,up:3},...PICS};ANIM.runner=ANIM.stray;
// which picture to show. Everything here follows the body: how far it has tipped, how fast it slides, how far it has walked
function drawn(f){const A=f.anim,w=f.wind,at=(r,q)=>r[0]+clamp(q*r[1]|0,0,r[1]-1),walk=()=>{const n=A.walk[1],c=(PHYS?(f.charge?.5:1)*f.walked/(f.stride*f.s)*n:f.t*1.3)|0;return A.walk[0]+((c%n)+n)%n};
  if(PHYS&&f.fall){if(f.wait>0)return A.hit[0]+(f.jerk>0||f.death&&f.wait>.2?2+((clock*22|0)%2):3);const r=A[f.fall]||A.die;return r[0]+clamp(Math.round(f.tip*(r[1]-1)),0,r[1]-1)}
  if(!PHYS&&f.state==='down')return!A.die?A.hit[0]+2:A.die[0]+Math.round((A.die[1]-1)*clamp(Math.min((f.stMax-f.st)/.45,f.st/.45),0,1));
  // wind-up: raise, hold and strain. The blow comes down in the last instant, then the follow-through
  const last=A.atk[1]-1,swing=w?(w.lane?A.atk[0]+Math.min(1,w.t*4|0):w.time-w.t<.07?A.atk[0]+A.up:A.atk[0]+Math.min(A.up-1,w.t/w.time*1.7*A.up|0)):f.act>0?A.atk[0]+((q)=>q<.6?A.up+1+(q*4|0)%2*(q>.15?1:0):Math.min(last,last-1+((q-.6)*5|0)))(1-f.act/(f.actMax||.4)):null;
  if(f.heavy&&swing!==null&&f.state!=='stagger')return swing;
  if(f.hop)return A.atk[0]+A.up;
  if(f.hurtT>0){const q=1-f.hurtT/f.hurtMax,h=A.hit[0];
    if(f.side3==='back'&&A.front)return A.front[0]+(q<.7?1:0);
    if(f.hitHard<2)return h+(q<.45?2:q<.75?1:0);if(q<.34)return h+(q<.08?2:3);
    if(PHYS&&f.stumble)return walk();return h+(q<.75?4:0)}
  if(PHYS&&f.state==='stagger')return f.stumble?walk():f.heavy?A.hit[0]+((clock*2.2|0)%2?4:0):A.hit[0]+(f.st>.12?4:0);
  if(f.state==='stagger')return A.hit[0]+4;
  if(swing!==null)return swing;
  return f.moving?walk():0}
// turning goes through the facings in between, never a snap
function turnTo(f,to){f.turn=to;f.turnT=0}
function turning(f,dt){if(f.turn===null)return;if((f.turnT-=dt)>0)return;if(f.twirl>0){f.twirl--;f.dir=(f.dir+1)%8;f.turnT=.045;return}const d=((f.turn-f.dir)%8+12)%8-4;if(!d){f.turn=null;return}f.dir=(f.dir+(d>0?1:7))%8;f.turnT=f.mass>2?.07:.04}
// ---------- falling ----------
// A fall is a pole tipping over: slow at first, then faster, pulled by gravity and started by the blow. The drawn pictures
// show how far it has tipped, and the body slides and flies underneath with real friction and gravity
function topple(f,side,du,dv,style){const A=f.anim,again=f.fall&&f.tip>.8;f.act=0;f.stumble=false;f.wait=0;
  if(again){f.phase='lie';f.lying=0;f.tip=1;if(f.vz<60)f.vz=70;return}
  let wall=false;for(let d=8;d<40;d+=6)if(!open(f.u+du*d,f.v+dv*d))wall=true;
  f.phase='fall';f.lying=0;f.tip=Math.max(f.tip,.08);const m=Math.sqrt(f.mass);
  if(A.front&&(side==='back'||style==='slide'&&side!=='front')){f.fall='front';turnTo(f,face(du,dv));f.tipV=2.2/m} // struck from behind: thrown on his face
  else if(A.front&&(wall||style==='crumple')){f.fall='front';turnTo(f,face(-du,-dv));f.tipV=.5/m} // the legs go, or he comes off the wall
  else{f.fall='die';turnTo(f,face(-du,-dv));f.tipV=(style==='fly'?3.4:1.9)/m;if(style==='spin'){f.twirl=4+(Math.random()*3|0);f.tipV*=.6}else if(side==='back'&&!A.front)f.turn=null}} // no picture of falling on his face: his feet go from under him
function falling(f,dt){const A=f.anim;f.turnT-=0;turning(f,dt);
  if(f.wait>0){f.wait-=dt;if(f.wait>0)return}
  if(f.phase==='fall'){const air=f.z>5;f.tipV+=(f.mass>2?8:13)*Math.sin(Math.max(.1,f.tip)*Math.PI/2)*dt;f.tip+=f.tipV*dt;if(air)f.tip=Math.min(f.tip,.74);
    if(f.tip>=1){f.tip=1;f.phase='lie';f.lying=0;const hard=f.mass>2;sfx('thud',f,{rate:hard?.75:1});smoke(f.u,f.v,hard?8:3,hard?17:10);shovePieces(f.u,f.v,hard?70:34,hard?160:70);jab(0,1,hard?9:2.5);f.vz=Math.max(f.vz,hard?26:48);
      if(gore&&!f.metal&&(f.dead||f.hp<f.max*.5))mark(splatTex[Math.random()*4|0],f.u,f.v,20,'#7a1216',11)}}
  else if(f.phase==='lie'){f.lying+=dt;const up=f.mass>2?1.15:.72;if(!f.dead&&f.st<=up&&f.z<=0){f.phase='rise';f.riseT=0;f.riseMax=Math.max(.3,f.st);
      if(f.fall==='die'&&A.front){f.fall='front';f.dir=(f.dir+4)%8;smoke(f.u,f.v,2,8)}}} // rolls onto his front to push himself up
  else if(f.phase==='rise'){f.riseT+=dt;const q=Math.min(1,f.riseT/f.riseMax),e=q<.35?q/.35*.4:q<.55?.4:.4+(q-.55)/.45*.6;f.tip=1-e} // stops on his knees for breath
}
function slice(f,du,dv){const key=f.id+f.dir;let pair=HALVES[key];if(!pair){pair=HALVES[key]=[0,1].map(top=>{const c=document.createElement('canvas');c.width=f.fw;c.height=f.h;const q=c.getContext('2d'),mid=f.h*.55;q.beginPath();if(top){q.moveTo(0,0);q.lineTo(f.fw,0);q.lineTo(f.fw,mid-9);q.lineTo(0,mid+7)}else{q.moveTo(0,mid+7);q.lineTo(f.fw,mid-9);q.lineTo(f.fw,f.h);q.lineTo(0,f.h)}q.closePath();q.clip();q.drawImage(f.img,f.dir*f.fw,0,f.fw,f.h,0,0,f.fw,f.h);return c})}
  f.halves=pair.map(c=>{const m=api.stand(c,f.fw,f.h,f.foot);m.scale.set(f.s,f.s,f.s);m.material.transparent=false;m.position.set(f.u,0,f.v);return m});f.cut=[du,dv];f.o.visible=false;
  slashArc(f.u,f.v,Math.atan2(dv,du)-1.3,2.6,34,.2,{color:'#ffffff'});streak({u:f.u-22,v:f.v+22},{u:f.u+22,v:f.v-22},'#ffffff',5,.18,HAND,1.4)}
// stand a picture at (u,v), h high, turned by roll around the middle of the body
function posed(o,u,v,z,roll,mid){const r=Math.sin(roll)*mid,up=mid*(1-Math.cos(roll));o.position.set(u+r*.707,z+up,v-r*.707);o.rotation.set(0,Math.PI/4,roll,'YXZ');upright(o,roll)}

// thrown, shoved and launched bodies: walls, cars and each other stop them hard
function fly(f,dt){const sp=Math.hypot(f.vx,f.vy);
  if(f.z>0||f.vz>0){f.vz-=720*dt;f.z+=f.vz*dt;f.roll+=f.spin*dt;if(f.z<=0){f.z=0;if(f.vz<-140){if(!f.boss){sfx('thud',f);smoke(f.u,f.v,3,10);if(!f.metal&&gore)mark(splatTex[Math.random()*4|0],f.u,f.v,22,'#7a1216',11)}else if(!f.landed){f.landed=true;landBoss(f)}f.vz=-f.vz*.28;f.spin*=.35;f.vx*=.6;f.vy*=.6}else f.vz=0}}
  if(sp<4){f.vx=f.vy=0;return}
  const nu=f.u+f.vx*dt,nv=f.v+f.vy*dt;
  if(free(nu,nv)){f.u=nu;f.v=nv}else{const alongU=!free(nu,f.v);if(sp>150&&!f.boss){slam(f,sp,alongU)}else slide(f,f.vx*dt,f.vy*dt);const b=PHYS?f.body.bounce:.18;if(alongU)f.vx*=-b;else f.vy*=-b}
  for(const b of barrels)if(!b.gone&&!b.lit&&sp>150&&Math.hypot(b.u-f.u,b.v-f.v)<19)light(b,.25);
  if(sp>150)for(const g of foes)if(g!==f&&!g.dead&&g.z<20&&Math.hypot(g.u-f.u,g.v-f.v)<(f.k.radius+g.k.radius)*.8&&!(f.bumped===g&&f.bumpT>0)){f.bumped=g;f.bumpT=.4;const n=Math.round(sp/22);sfx('thud',f);burst((f.u+g.u)/2,(f.v+g.v)/2,36,true);jab(f.vx,f.vy,6);
      const vx=f.vx,vy=f.vy;f.vx*=.35;f.vy*=.35;strike(g,n,g.mass<=f.mass?2:0,{kind:'bump',from:{u:f.u,v:f.v},quiet:true});if(!g.dead){g.vx=vx*.6/Math.sqrt(g.mass);g.vy=vy*.6/Math.sqrt(g.mass)}if(!f.dead)strike(f,n,0,{kind:'bump',from:{u:g.u,v:g.v},quiet:true,still:true})}
  if(PHYS){if(f.z<=0){const k=Math.max(0,1-(f.fall?560:f.state==='stagger'?560:900)*dt/Math.max(sp,1));f.vx*=k;f.vy*=k}}
  else{const drag=Math.exp(-dt*(f.z>0?.6:6.5));f.vx*=drag;f.vy*=drag}}
function slam(f,sp,alongU){const n=PHYS?0:Math.round(sp/14),du=alongU?Math.sign(f.vx):0,dv=alongU?0:Math.sign(f.vy);stop=Math.max(stop,flurry?0:.12);sfx('thud',f);sfx(f.metal?'cutm':'cut',f,{rate:.8});jab(du,dv,11);burst(f.u+du*9,f.v+dv*9,56,true);
  smoke(f.u+du*7,f.v+dv*7,6,14,'#9a93a6');chunks(f.u+du*7,f.v+dv*7,HAND,5,INK,-du,-dv,.6);mark(CRACK,f.u+du*6,f.v+dv*6,34,'#0b090e',8);pop(f.u,f.v,PHYS?'CRUNCH':'SLAM','#ffce78',false,88);if(gore&&!f.metal)wallSplat(f.u+du*8,f.v+dv*8,du,dv);
  if(PHYS){if(f.fall==='die'&&f.phase==='fall'&&f.anim.front){f.fall='front';f.tip=Math.min(f.tip,.2);f.tipV=.4;f.turn=null;f.dir=face(-du,-dv)}if(!f.dead&&f.state){f.st+=.55;if(f.stMax)f.stMax+=.55}else if(!f.dead&&!f.boss){f.state='stagger';f.st=.8;unwarn(f)}shovePieces(f.u,f.v,40,90);return}
  if(!f.dead)strike(f,n,0,{kind:'slam',from:{u:f.u-du*10,v:f.v-dv*10},quiet:true,still:true})}
// only the two wall faces we can see are worth painting
function wallSplat(u,v,du,dv){if(du>0||dv>0)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshBasicMaterial({map:splatTex[Math.random()*4|0],color:'#7a1216',transparent:true,depthWrite:false,side:THREE.DoubleSide}));
  m.position.set(u+du*1,HAND*.9,v+dv*1);m.userData.blood=true;marks.push(m);if(du)m.rotation.y=Math.PI/2;live(m,10,f=>{if(m.userData.gone)m.visible=false;m.material.opacity=f<.7?.9:(1-f)*3;m.position.y=HAND*.9-f*8})}

// ---------- explosions ----------
const FIRE=['#fff2b0','#ffb030','#ff6a1a','#d8321a'];
function barrelPic(){const c=document.createElement('canvas');c.width=20;c.height=28;const q=c.getContext('2d'),r=(x,y,w,h,col)=>{q.fillStyle=col;q.fillRect(x,y,w,h)};r(2,3,16,24,'#0b090e');r(3,4,14,22,'#8a3a22');r(3,4,4,22,'#a8502c');r(14,4,3,22,'#5c2416');r(3,8,14,2,'#3a2218');r(3,20,14,2,'#3a2218');for(let i=0;i<14;i++)r(3+i,13+((i>>1)&1),1,3,(i>>1)&1?'#e8c23a':'#2a2620');r(4,3,12,2,'#c0703a');return c}
let BARREL;
function setBarrels(){for(const[i,[a,b]]of BARRELS.entries()){let x=barrels[i];if(!x){const o=api.stand(BARREL||(BARREL=barrelPic()),20,28,27);o.material.transparent=false;x=barrels[i]={o,shadow:api.blob(9)}}x.gone=true;const[u,v]=spot(a,b);Object.assign(x,{u,v,gone:false,lit:0});x.o.visible=x.shadow.visible=true;x.o.position.set(u,0,v);x.shadow.position.set(u,.6,v)}}
const light=(b,t)=>{if(!b.gone&&!b.lit)b.lit=t};
// walls block a blast completely, a parked car halves it
function cover(a,b){let car=false;for(let i=1;i<20;i++){const u=a.u+(b.u-a.u)*i/20,v=a.v+(b.v-a.v)*i/20;if(api.M.buildings.some(k=>u>k.u0&&u<k.u1&&v>k.v0&&v<k.v1))return 0;if(api.M.cars.some(({box:k})=>u>k[0]&&u<k[2]&&v>k[1]&&v<k[3]))car=true}return car?.5:1}
function boom(u,v,r,dmg){const at={u,v},far=Math.hypot(u-me.u,v-me.v)/T,near=clamp(1-(far-1)/9,.15,1);
  // 1 flash, 2 fireball, 3 shockwave, 4 sparks, 5 pieces, 6 smoke, 7 scorch
  flash(u,v,'#fff0c0',36000,.5,420,60);flash(u,v,'#ff6a20',26000,.9,300,26);glow(u,v,r*2.6,'#ff8a30',.7,1.1);burst(u,v,r*2.4,true);
  for(let i=0;i<amount(14);i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:hdr(FIRE[i%4],1.3),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})),a=rnd(0,TAU),d=rnd(.1,.55)*r,up=rnd(14,64),s=rnd(.7,1.2)*r*.8,life=rnd(.3,.62);
    live(m,life,f=>{const e=1-(1-f)*(1-f);m.position.set(u+Math.cos(a)*d*e,8+up*e,v+Math.sin(a)*d*e);m.scale.setScalar(s*(.4+e));m.material.opacity=f<.45?.95:(1-f)*1.7})}
  ring(u,v,r*1.15,'#fff2c8',.26,1.6);ring(u,v,r*1.6,'#ff9a40',.45,.9);sparks(u,v,HAND,1,0,amount(46),FIRE,1.9,TAU);chunks(u,v,12,16,['#2e2a33','#5d4a3a','#77707f','#8a3a22'],0,0,1.25);
  for(let i=0;i<amount(3);i++)after(i*.12,()=>smoke(u+rnd(-r,r)*.4,v+rnd(-r,r)*.4,5,r*.45,'#4a444f'));mark(SCORCH,u,v,r*2.1,'#ffffff',14,1);mark(CRACK,u,v,r*1.5,'#0b090e',14);
  sfx('boom',{u,v});if(far<3)sfx('ring',null,{delay:.15});jab(me.u-u||.3,me.v-v||1,24*near);stop=Math.max(stop,flurry?0:.1*near);
  if(dmg)for(const f of foes)if(!f.dead){const d=Math.max(0,Math.hypot(f.u-u,f.v-v)-f.k.radius*.6),c=d<=r?cover(at,f):0;if(c)strike(f,dmg*c*(1-.45*d/r),d<r*.55?3:2,{kind:'blast',from:at,quiet:true,still:true})}
  const dh=Math.hypot(me.u-u,me.v-v),c=dmg&&dh<=r+4?cover(at,me):0;if(c)hitHero(Math.round(dmg*.5*c),at,dh<r*.6?330:220);
  for(const b of barrels)if(!b.gone&&Math.hypot(b.u-u,b.v-v)<=r+10&&cover(at,b))light(b,.16+rnd(0,.1));
  for(const b of bits){const x=b.m.position.x-u,z=b.m.position.z-v,d=Math.hypot(x,z)||1;if(d<r*1.4){b.x+=x/d*140;b.z+=z/d*140;b.w+=110}}}
function barrelTick(dt){for(const b of barrels){if(b.gone&&(b.wait-=dt)<=0&&Math.hypot(b.u-me.u,b.v-me.v)>2*T&&!foes.some(f=>!f.dead&&Math.hypot(f.u-b.u,f.v-b.v)<30)){b.gone=false;b.o.visible=b.shadow.visible=true;smoke(b.u,b.v,4,12,'#9fe8ff')}if(!b.gone&&b.lit){b.lit-=dt;const on=(clock*14|0)%2;b.o.material.emissive.setRGB(on?.8:.2,on?.25:0,0);if(Math.random()<.4)sparks(b.u,b.v,24,0,-1,1,FIRE,.4,TAU);if(b.lit<=0){b.gone=true;b.wait=12;b.lit=0;b.o.visible=b.shadow.visible=false;b.o.material.emissive.setRGB(0,0,0);boom(b.u,b.v,2*T,55)}}}}
// the pipe bomb: thrown, then a fuse with a warning circle
let bombCd=0;
function throwBomb(du,dv,pw){if(PLAY&&PLAY.peace())return PLAY.no();if(bombCd>0||flurry||isDown()||!api)return;bombCd=6;look(du,dv);play('slash',{w:.1,a:'hook'});const d=4.5*T*Math.max(.3,pw);let u=me.u,v=me.v;for(let t=6;t<=d;t+=6){const a=me.u+aim.u*t,b=me.v+aim.v*t;if(!open(a,b)&&api.M.buildings.some(k=>a>k.u0&&a<k.u1&&b>k.v0&&b<k.v1))break;u=a;v=b}
  const o=new THREE.Mesh(CUBE,new THREE.MeshLambertMaterial({color:'#8d8d99',emissive:'#331100'}));o.scale.set(9,4,4);api.scene.add(o);bombs.push({o,t:0,u0:me.u,v0:me.v,u,v,w:null});sfx('throw');if(PLAY&&PLAY.sendBomb)PLAY.sendBomb(me.u,me.v,u,v)}
function bombTick(dt){for(let i=bombs.length-1;i>=0;i--){const b=bombs[i];b.t+=dt;const q=Math.min(1,b.t/.35);b.o.position.set(b.u0+(b.u-b.u0)*q,3+Math.sin(q*Math.PI)*46+(1-q)*HAND,b.v0+(b.v-b.v0)*q);if(q<1)b.o.rotation.z+=dt*18;
    else{if(!b.w){b.w=warn(b.u,b.v,2*T,.9);sfx('fuse',b)}b.w.t+=dt;const k=Math.min(1,b.w.t/b.w.time);b.w.fill.scale.set(k,1,k);b.o.material.emissive.setRGB((b.w.t*12|0)%2?1:.1,.1,0);if(k>=1){drop(b.w);api.scene.remove(b.o);b.o.material.dispose();bombs.splice(i,1);boom(b.u,b.v,2*T,b.far?0:65)}}}}

// ---------- how they move and fight ----------
let focus=null,slow=0;
function landBoss(f){sfx('junk-enter',f);jab(0,1,18);ring(f.u,f.v,90,'#ffb060',.45,1.2);ring(f.u,f.v,130,'#ff5a3a',.6,.8);smoke(f.u,f.v,14,24);mark(CRACK,f.u,f.v,120,'#0b090e',20);chunks(f.u,f.v,4,14,INK,0,0,1.1);
  if(Math.hypot(me.u-f.u,me.v-f.v)<2.4*T)hitHero(15,f,260);for(const g of foes)if(g!==f&&!g.dead&&Math.hypot(g.u-f.u,g.v-f.v)<2.4*T)strike(g,4,2,{kind:'bump',from:f,quiet:true,still:true})}
function attackStart(f,d,du,dv){
  if(f.moves&&d>2&&clock>(f.nextCharge||0)){const a=Math.atan2(dv,du);let len=0;while(len<9*T&&open(f.u+du*(len+12),f.v+dv*(len+12)))len+=8;if(len>2*T){len+=26;const hot=f.hp<f.max*.35;f.wind=lane(f.u,f.v,a,len,46,hot?.8:1.05);f.nextCharge=clock+(hot?4:6.5);f.sw=sfx('crusher-wind',f);pop(f.u,f.v,'!','#ff5a4a',true,104);return}}
  if(f.boss){if(f.next==='charge'&&d>2){const a=Math.atan2(dv,du);let len=0;while(len<8*T&&open(f.u+du*(len+12),f.v+dv*(len+12)))len+=8;if(len>2*T){f.wind=lane(f.u,f.v,a,len,46,f.rage?.8:1.1);f.sw=sfx('junk-wind-charge',f,{rate:1.1/f.wind.time});pop(f.u,f.v,'!','#ff5a4a',true,120);f.next='slam';return}}
    if(d<3.4){f.wind=warn(f.u,f.v,3*T,f.rage?1.15:1.6);f.wind.slam=true;f.sw=sfx('junk-wind-slam',f,{rate:1.6/f.wind.time});pop(f.u,f.v,'!','#ff5a4a',true,120);f.next='charge'}else f.next='charge';return}
  if(f.k.leap&&d>1.7&&d<f.k.leap&&clock>(f.nextLeap||0)&&clearWay(f,me)){f.nextLeap=clock+rnd(3.5,5);f.wind=warn(me.u,me.v,.8*T,.62);f.wind.leap=true;turnTo(f,face(du,dv));f.sw=sfx((f.k.voice||f.id)+'-wind',f);pop(f.u,f.v,'!','#ff5a4a',true,80);return}
  if(f.k.gun){if(d>f.k.gun)return;f.wind=warn(me.u,me.v,.7*T,f.k.elite?1.3:.9);f.wind.shot=true;f.sw=sfx((f.k.voice||f.id)+'-wind',f);if(f.k.elite)pop(f.u,f.v,'!','#ff5a4a',true,96);return}
  const reach=f.k.elite?f.k.reach+.5:f.k.reach;if(d>reach)return;
  const off=f.k.elite?1.3*T:Math.min(d,1)*T,r=(f.k.elite?1.5:.75)*T;f.wind=warn(f.u+du*off,f.v+dv*off,r,f.k.elite?1.15:.55);f.sw=sfx((f.k.voice||f.id)+'-wind',f);if(f.k.elite){pop(f.u,f.v,'!','#ff5a4a',true,96)}}
// the guard dog's leap: it goes where the circle was shown, so stepping out makes it miss, and a miss leaves it open for a moment
const LEAP=.34,clearWay=(a,b)=>{for(let i=1;i<=12;i++)if(!open(a.u+(b.u-a.u)*i/12,a.v+(b.v-a.v)*i/12))return false;return true};
function hopTick(f,dt){const h=f.hop,q=Math.min(1,(h.t+=dt)/LEAP),u=h.u0+(h.u-h.u0)*q,v=h.v0+(h.v-h.v0)*q;
  if(!f.far){if(!h.stop&&open(u,v)){f.u=u;f.v=v}else h.stop=true;f.z=Math.sin(q*Math.PI)*24}
  if(q<1)return;f.hop=null;if(!f.far)f.z=0;f.mvx=f.mvy=0;const at=f.far?h:f,who=f.far?me:ME||me,hit=Math.hypot(who.u-at.u,who.v-at.v)<=h.r+4;smoke(at.u,at.v,4,10);sfx('thud',f);
  if(hit){const k=me;me=who;hitHero(f.k.dmg+5,f,150);me=k}f.act=f.actMax=.3;f.tired=hit?.2:.85;
  if(PLAY&&PLAY.allies&&!f.ally&&!f.far)for(const a of PLAY.allies())if(Math.hypot(a.u-at.u,a.v-at.v)<=h.r+8)strike(a,f.k.dmg,0,{kind:'cut',from:f,quiet:true,still:true})}
function attackLand(f,w){
  if(w.lane){f.charge={du:Math.cos(w.a),dv:Math.sin(w.a),left:w.len,hit:false};sfx('junk-charge',f)}
  else if(w.leap){f.hop={u0:f.u,v0:f.v,u:w.u,v:w.v,r:w.r,t:0};smoke(f.u,f.v,3,9);sfx('punk-attack',f)}
  else if(w.shot){const a=Math.atan2(w.v-f.v,w.u-f.u),p={u:f.u+Math.cos(a)*22,v:f.v+Math.sin(a)*22};burst(p.u,p.v,f.k.elite?40:26,true);flash(p.u,p.v,'#ffc070',12000,.14,180);streak(p,w,'#ffe2a0',f.k.elite?6:4,.16,HAND+8,1.3);sparks(w.u,w.v,6,Math.cos(a),Math.sin(a),8,['#fff4dc','#ffce78'],.8);smoke(p.u,p.v,2,8);snd('gun');f.vx-=Math.cos(a)*(f.heavy?25:55);f.vy-=Math.sin(a)*(f.heavy?25:55);if(Math.hypot(me.u-w.u,me.v-w.v)<=w.r+4)hitHero(f.k.dmg,f)}
  else if(w.slam){const{u,v,r}=w;shovePieces(u,v,r*1.6,240);if(PHYS&&physReady())for(let i=0;i<8;i++){const q=rnd(0,TAU);piece(u+Math.cos(q)*r*.4,v+Math.sin(q)*r*.4,6,[rnd(4,9),rnd(3,6),rnd(4,9)],INK[i%4],Math.cos(q),Math.sin(q),150,[12,24,40][qual])}sfx('junk-slam',{u,v});flash(u,v,'#ff6a30',30000,.35,330);jab(0,1,16);ring(u,v,r*1.1,'#ff7a3a',.45);ring(u,v,r*.7,'#fff0c8',.3);smoke(u,v,14,26);sparks(u,v,6,1,0,34,['#ffce78','#ff6a3a'],1.1,TAU);mark(CRACK,u,v,r*2,'#0b090e',16);chunks(u,v,6,18,INK,0,0,1.2);
    if(Math.hypot(me.u-u,me.v-v)<=r+4)hitHero(70,f,340);for(const g of foes)if(g!==f&&!g.dead&&Math.hypot(g.u-u,g.v-v)<=r)strike(g,12,3,{kind:'blast',from:{u,v},quiet:true,still:true});for(const b of barrels)if(!b.gone&&Math.hypot(b.u-u,b.v-v)<=r)light(b,.3)}
  else{if(Math.hypot(me.u-w.u,me.v-w.v)<=w.r+4)hitHero(f.id==='crusher'?45:f.k.dmg,f);
    if(f.k.elite){sfx('crusher-attack',f);shovePieces(w.u,w.v,w.r*1.5,150);jab(0,1,8);ring(w.u,w.v,w.r*1.15,'#ff7a3a',.4);flash(w.u,w.v,'#ff6a30',26000,.3);smoke(w.u,w.v,9,22);mark(CRACK,w.u,w.v,w.r*1.7,'#0b090e',9);chunks(w.u,w.v,5,8,INK);for(const g of foes)if(g!==f&&!g.dead&&!g.heavy&&Math.hypot(g.u-w.u,g.v-w.v)<=w.r)strike(g,8,2,{kind:'bump',from:f,quiet:true,still:true})}
    else{sfx('punk-attack',f);slashArc(f.u,f.v,Math.atan2(w.v-f.v,w.u-f.u)-1,2,26,.18,{color:'#ff5a3a',k:1.2});f.vx+=(w.u-f.u)*6;f.vy+=(w.v-f.v)*6}}
  if(PHYS&&f.heavy){f.tired=w.slam?1.2:w.lane?0:.7} // the big swings leave them open for a moment
  f.cd=f.boss?(f.rage?1.4:2.4):f.k.elite?2.6:rnd(1.3,2)}
function deadTick(f,dt){f.dead+=vis;const t=f.dead;
  if(f.death==='apart'){const h=f.anim.hit[0];api.frame(f.o,f.dir,h+1+((t*16|0)%3),8,f.anim.rows);f.set(0,0,0,0);posed(f.o,f.u+rnd(-1,1)*t*3,f.v,0,0,0);f.o.material.emissive.setRGB(0,0,0);
    if(f.keep&&t>.8){const q=Math.min(1,(t-.8)/.3);posed(f.o,f.u,f.v,0,1.35*q*q,f.tall*f.s*.3);f.o.material.emissive.setRGB(0,0,0);f.o.material.color.setScalar(.62)}
    if(t>.8&&f.o.visible&&!f.wreck){f.wreck=1;if(!f.keep)f.o.visible=f.shadow.visible=false;const n=f.k.tier===2?16:6;for(let i=0;i<n;i++){const q=i/n*TAU;piece(f.u,f.v,rnd(8,34)*f.s,[rnd(5,13),rnd(2,6),rnd(5,11)],(f.metal?SCRAP:INK)[i%4],Math.cos(q),Math.sin(q),rnd(50,140),[12,24,40][qual])}smoke(f.u,f.v,f.k.tier===2?18:7,20,'#8b8390');chunks(f.u,f.v,24,f.k.tier===2?22:9,f.metal?SCRAP:INK,0,0,1);sfx('thud',f);jab(0,1,f.k.tier===2?12:3)}
    if(t>4&&!f.keep){if(f.extra)removeFoe(f);else place(f)}return}
  if(f.death==='drawn'){f.jerk-=vis;fly(f,vis);falling(f,vis);f.o.scale.set(f.s,f.s,f.s);f.set(0,0,0,0);posed(f.o,f.u,f.v,f.z,0,0);api.frame(f.o,f.dir,drawn(f),8,f.anim.rows);f.o.material.emissive.setRGB(0,0,0);f.o.visible=f.keep||t<4.4||(t*12|0)%2===0;
    f.shadow.position.set(f.u,.7,f.v);f.shadow.scale.setScalar(1+f.tip*.5);f.shadow.visible=t<4.4;
    if(f.short>0){f.short-=vis;if(Math.random()<.3)sparks(f.u+rnd(-10,10),f.v+rnd(-10,10),rnd(4,24),0,-1,3,['#9fe8ff','#fff'],.7,TAU)}
    if(f.phase==='lie'&&f.lying>.25&&!f.pooled&&gore){f.pooled=true;mark(POOL,f.u,f.v,f.heavy?58:36,f.metal?'#0d0c10':'#5c0c10',13,.8,1.6)}
    if(t>5.2&&!f.keep){f.shadow.scale.setScalar(1);if(f.extra)removeFoe(f);else place(f)}return}
  if(f.death==='boss'){ // shudders, pops, then goes up all at once
    f.o.position.set(f.u+rnd(-3,3),0,f.v+rnd(-3,3));f.o.material.emissive.setRGB((t*10|0)%2?.13:.02,.02,0);
    if(t<2&&(f.next-=vis)<=0){f.next=.09+Math.max(0,.2-t*.09);const u=f.u+rnd(-26,26),v=f.v+rnd(-26,26),y=rnd(12,66);burst(u,v,rnd(30,56),true);flash(u,v,'#ffb060',17000,.2);sparks(u,v,y,1,0,14,FIRE,1.2,TAU);chunks(u,v,y,3,SCRAP);if(PHYS){const q=rnd(0,TAU);piece(u,v,y,[rnd(9,17),rnd(2,4),rnd(8,14)],SCRAP[Math.random()*4|0],Math.cos(q),Math.sin(q),90,[12,24,40][qual])}sfx('junk-hurt',{u,v},{gap:.15});jab(rnd(-1,1),rnd(-1,1),7)}
    if(PHYS){const k=clamp((t-.55)/.22,0,1),j=clamp((t-1.35)/.2,0,1);f.set(0,0,0,0);const D=f.anim.die;api.frame(f.o,f.dir,t<.55?f.anim.hit[0]+2+(t*14|0)%2:D[0]+Math.min(D[1]-1,(k*.45+j*.55)*D[1]|0),8,f.anim.rows);if(t-vis<.77&&t>=.77||t-vis<1.55&&t>=1.55){jab(0,1,11);smoke(f.u,f.v,9,20);sfx('junk-step',f);shovePieces(f.u,f.v,70,120)}}
    if(t>=2&&f.o.visible){f.o.visible=f.shadow.visible=false;if(PHYS){for(let i=0;i<14;i++){const q=i/14*TAU;piece(f.u,f.v,rnd(20,60),[rnd(7,18),rnd(2,5),rnd(7,14)],SCRAP[i%4],Math.cos(q),Math.sin(q),rnd(120,260),[12,24,40][qual])}piece(f.u,f.v,90,[13,7,13],'#d8d8dc',.2,.2,60,[12,24,40][qual])}boom(f.u,f.v,3*T,30);chunks(f.u,f.v,40,44,SCRAP,0,0,1.7);if(gore)mark(POOL,f.u,f.v,110,'#0d0c10',22,.8,2.5);loot(f.u,f.v);pushTo=1;focus=null}
    if(t>9){if(f.extra)removeFoe(f);else place(f)}return}
  if(f.death==='cut'){const[a,b]=f.halves||[];if(a){const q=Math.min(1,t/.7),e=q*q,s=(f.cut[0]-f.cut[1]>=0?1:-1),mid=f.tall*f.s*.4;
      posed(a,f.u+f.cut[0]*26*q,f.v+f.cut[1]*26*q,Math.max(-mid*.9,Math.sin(q*Math.PI)*12-e*mid*.9),-s*e*1.5,mid);posed(b,f.u,f.v,0,s*Math.max(0,q-.45)*2.6,mid*.3);
      if(t<.55&&Math.random()<.5)bleed(f,3,f.cut[0]*.3,f.cut[1]*.3,f.h*.45);a.visible=b.visible=t<3.5||(t<4.2&&(t*12|0)%2===0)}}
  else{if(t<1.6)fly(f,vis);if(f.z<=0&&f.vz===0){const goal=Math.sign(f.spin||1)*(Math.PI/2+Math.round((Math.abs(f.roll)-Math.PI/2)/Math.PI)*Math.PI);f.roll+=(goal-f.roll)*Math.min(1,vis*14)}
    const D=f.anim&&f.anim.die;f.o.scale.set(f.s,f.s,f.s);posed(f.o,f.u,f.v,f.z,D?0:f.roll,f.tall*f.s*.42);if(D)api.frame(f.o,f.dir,D[0]+Math.min(D[1]-1,Math.round((D[1]-1)*f.prone)+t/.1|0),8,f.anim.rows);f.o.visible=t<3.5||(t<4.2&&(t*12|0)%2===0);f.o.material.emissive.setRGB(0,0,0)}
  f.shadow.position.set(f.u,.7,f.v);f.shadow.visible=t<3.5&&f.death!=='cut';
  if(t>.45&&!f.pooled&&gore){f.pooled=true;mark(POOL,f.u,f.v,f.heavy?58:36,f.metal?'#0d0c10':'#5c0c10',13,.8,1.6)}
  if(t>7){if(f.extra)removeFoe(f);else place(f)}}
function loot(u,v){for(let i=0;i<14;i++){const c=['#ffce78','#2ff3ff','#c46bff','#8ff0b0'][i%4],m=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:hdr(c,1.4),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})),a=i/14*TAU+rnd(-.2,.2),d=rnd(34,86),up=rnd(60,110);m.scale.setScalar(13);
    live(m,6,f=>{const q=Math.min(1,f*6/.8),x=u+Math.cos(a)*d*q,z=v+Math.sin(a)*d*q;m.position.set(x,4+Math.sin(q*Math.PI)*up,z);m.material.opacity=f<.8?1:(1-f)*5;m.scale.setScalar(11+Math.sin(f*60+i)*2.5)})}sfx('loot',{u,v})}
// steer toward a wanted speed, as fast as this body can: slow to start, hard to stop, wide on turns, skids if grip is low
function drive(f,wx_,wy_,dt){const B=f.body,sp=Math.hypot(f.mvx,f.mvy),want=Math.hypot(wx_,wy_),m=Math.max(.5,weightX);let tx=wx_,ty=wy_;
  if(sp>8&&want>8){const a=Math.atan2(f.mvy,f.mvx),b=Math.atan2(wy_,wx_);let d=Math.atan2(Math.sin(b-a),Math.cos(b-a));
    if(Math.abs(d)>2&&sp>55&&B.grip<.7){if(!f.skid){f.skid=.32;smoke(f.u,f.v,3,9,'#8b8390')}}
    const t=clamp(d,-B.turn*dt/m,B.turn*dt/m),q=a+t;tx=Math.cos(q)*want;ty=Math.sin(q)*want}
  if(f.skid>0){f.skid=Math.max(0,f.skid-dt);tx=ty=0}
  const rate=(Math.hypot(tx,ty)>sp?B.accel:B.brake*(f.skid>0?B.grip+.3:1))/m,dx=tx-f.mvx,dy=ty-f.mvy,L=Math.hypot(dx,dy),step=rate*dt;
  if(L<=step){f.mvx=tx;f.mvy=ty}else{f.mvx+=dx/L*step;f.mvy+=dy/L*step}}
// between fights they drift about near home, and walk back there after a chase
function roam(f,dt){const h=f.hm;if(!h)return;if(f.rest>0){f.rest-=dt;f.mvx=f.mvy=0;return}
  if(!f.goal){const a=rnd(0,TAU),r=rnd(10,f.boss?46:58),g=[h[0]+Math.cos(a)*r,h[1]+Math.sin(a)*r];if(!free(...g)){f.rest=.3;return}f.goal=g;f.goalT=0}
  const way=PLAY.route&&PLAY.route(f,{u:f.goal[0],v:f.goal[1]}),x=(way?way.u:f.goal[0])-f.u,y=(way?way.v:f.goal[1])-f.v,q=Math.hypot(x,y)||1;f.goalT+=dt;if(!way&&q<7||f.goalT>(f.back?14:5)){f.goal=null;f.back=false;f.rest=rnd(1.5,6);return}
  const v=f.k.sp*T*(f.back?.8:.34),L=face(x,y);if(f.dir!==L&&f.turn!==L)turnTo(f,L);drive(f,x/q*v,y/q*v,dt);steer(f,f.mvx*dt,f.mvy*dt);f.going=true;f.moving=true;f.t+=dt*v/T*3.2}
// who an enemy is after: him, or a friend who is closer. While it thinks, `me` stands for that person; blows are judged on each phone
let ME=null,landing=false;
function foeTick(f,dt){if(!PLAY||!PLAY.prey||f.far||f.dead)return foeTick_(f,dt);const hero=me;ME=hero;if(f.ally){const t=f.wind?f.prey:PLAY.ally(f);f.prey=t;f.mad=!!t;f.via=false;if(f.wind)f.wind.G.visible=false;if(t)me=ME=t;try{foeTick_(f,dt)}finally{me=ME=hero}return}const p=f.wind||f.charge?f.prey:PLAY.prey(f,hero);f.prey=p||null;if(p)me=p;f.via=false;if(PLAY.route&&f.mad&&!f.wind&&!f.charge&&!f.pull){const w=PLAY.route(f,me);if(w){const x=w.u-f.u,y=w.v-f.v,k=Math.min(1,200/(Math.hypot(x,y)||1));me={...me,u:f.u+x*k,v:f.v+y*k};f.via=true;f.cd=Math.max(f.cd,.2)}}try{foeTick_(f,dt)}finally{me=hero}}
function farTick(f,dt){const n=f.net;if(!n)return;f.pull=0;f.vx=f.vy=0;f.state=null;const q=Math.hypot(n.u-f.u,n.v-f.v),k=q>120?1:Math.min(1,dt*11);f.u+=(n.u-f.u)*k;f.v+=(n.v-f.v)*k;f.z+=(n.z-f.z)*Math.min(1,dt*14);f.dir=n.dir;f.mad=n.mad;f.moving=q>2;f.flash-=vis;
  if(f.wind){const w=f.wind;w.t+=dt;const s=Math.min(1,w.t/w.time);w.fill.scale.set(s,1,w.lane?1:s);if(!n.wind&&w.t<w.time-.3&&w.t>.35)unwarn(f);else if(w.t>=w.time){drop(w);f.wind=null;landing=true;try{attackLand(f,w)}finally{landing=false}}}
  if(f.charge){const c=f.charge;c.left-=430*dt;if(!c.hit&&Math.hypot(me.u-f.u,me.v-f.v)<34){c.hit=true;hitHero(40,f,380)}if(c.left<=0)f.charge=null}
  if(f.hop)hopTick(f,dt);
  f.set(0,0,0,0);f.o.scale.set(f.s,f.s,f.s);posed(f.o,f.u,f.v,f.z,0,f.tall*f.s*.42);f.shadow.position.set(f.u,.7,f.v);f.shadow.visible=f.o.visible=true;api.frame(f.o,f.dir,n.row,8,f.anim.rows);
  const m=f.o.material;if(f.flash>0)m.emissive.setRGB(.22,.22,.28);else if(f.wind&&(f.wind.t*9|0)%2===0)m.emissive.setRGB(.24,.03,0);else m.emissive.setRGB(0,0,0)}
function foeTick_(f,dt){
  if(PLAY&&PLAY.asleep(f)){if(f.dead)return removeFoe(f);f.o.visible=f.shadow.visible=false;if(f.wind)unwarn(f);return}
  if(PLAY&&!f.dead)f.shadow.visible=true;
  if(f.dead)return deadTick(f,dt);
  if(f.far)return farTick(f,dt);
  if(PHYS){f.balT-=dt;if(f.balT<=0)f.bal=Math.min(f.body.balance,f.bal+f.body.balance*.4*dt);f.jerk-=vis;f.tired-=dt;
}
  const ox=f.u,oy=f.v;
  turning(f,dt);f.flash-=vis;f.slow-=dt;f.cd-=dt;f.guard-=dt;f.squash=(f.squash||0)-vis;f.bumpT-=dt;
  if(f.boss&&!f.rage&&f.hp<f.max*.5){f.rage=true;f.roar=1.1;f.act=0;f.tired=0;unwarn(f);f.charge=null;f.state=null;f.roll=0;sfx('junk-phase',f);say('ENRAGED','#ff5a3a');jab(0,1,14);ring(f.u,f.v,100,'#ff3a2a',.6,1.4);flash(f.u,f.v,'#ff3a2a',30000,.8,360);chunks(f.u,f.v,50,14,SCRAP);if((ME||me)===me&&Math.hypot(me.u-f.u,me.v-f.v)<3*T)hitHero(5,f,280)}
  f.act-=dt;f.hurtT-=dt;f.moving=false;
  if(f.hop){if(f.state||f.pull||f.stun>0||flurry&&flurry.caught.has(f))f.hop=null;else{hopTick(f,dt);return pictures(f,0,0,f.hop?f.hop.u-f.u:0,f.hop?f.hop.v-f.v:0)}}
  if(f.vx||f.vy||f.z>0||f.vz)fly(f,dt);if(f.dead)return;
  const d=dist(f,me),du=(me.u-f.u)/(d*T||1),dv=(me.v-f.v)/(d*T||1);let bob=0,lean=0;
  // the hook drags them whether they are standing or down
  if(f.pull&&!(flurry&&flurry.caught.has(f))){const q=Math.hypot(me.u-f.u,me.v-f.v);if(q<=f.pull||q<20||(f.pullT=(f.pullT||0)+dt)>.6)f.pull=f.pullT=0;else slide(f,(me.u-f.u)/q*520*dt,(me.v-f.v)/q*520*dt)}
  if(f.roar>0){f.roar-=dt}
  else if(flurry&&flurry.caught.has(f)){if(PHYS&&f.fall)falling(f,dt)}
  else if(PHYS&&f.state==='down'){f.st-=dt;if(!f.fall){f.state=null;f.roll=f.spin=0}else falling(f,dt);if(f.st<=0&&f.phase!=='rise')f.st=.01
    if(f.phase==='rise'&&f.riseT>=f.riseMax){f.fall=null;f.phase='';f.tip=0;f.turn=null;f.guard=1.6;f.state=null;f.roll=f.spin=0;f.cd=Math.max(f.cd,.5)}}
  else if(f.state){f.st-=dt;if(f.state==='down'){if(f.z<=0&&f.st>.3){const s=Math.sign(f.spin||1),goal=s*(Math.PI/2+Math.round((Math.abs(f.roll)-Math.PI/2)/Math.PI)*Math.PI);f.roll+=(goal-f.roll)*Math.min(1,dt*14)}else if(f.st<=.3){if(PHYS&&f.mass>2){const k=Math.floor(f.st/.1);f.roll*=k===1?1:Math.max(0,1-dt*6)}else if(PHYS&&f.id==='stray'){f.roll*=Math.max(0,1-dt*8);f.roll+=Math.sin(clock*30)*.02}else f.roll*=Math.max(0,1-dt*14)}}
      else f.roll=PHYS?0:Math.sin(clock*(f.boss?9:26))*(f.boss?.12:.22);
      if(f.st<=0){f.guard=f.state==='down'?1.6:f.boss?3:1.2;f.state=null;f.roll=0;f.spin=0;f.stumble=false;f.cd=Math.max(f.cd,.5)}}
  else if(f.charge){f.moving=true;f.t+=dt*14;const c=f.charge,s=Math.min(c.left,430*dt),u=f.u+c.du*s,v=f.v+c.dv*s;c.left-=s;lean=.2*(c.du-c.dv>0?-1:1);if(Math.random()<.6)smoke(f.u,f.v,1,14);
    shovePieces(f.u,f.v,50,200);if(open(u,v)){f.u=u;f.v=v}else{c.left=0;jab(c.du,c.dv,18);sfx('junk-stun',f);smoke(f.u,f.v,10,20);mark(CRACK,f.u+c.du*20,f.v+c.dv*20,80,'#0b090e',16);chunks(f.u+c.du*20,f.v+c.dv*20,20,18,INK,-c.du,-c.dv);f.state='stagger';f.st=1.6;pop(f.u,f.v,'STUNNED','#9fe8ff',true,120)}
    if(!c.hit&&Math.hypot((ME||me).u-f.u,(ME||me).v-f.v)<34){c.hit=true;const k=me;me=ME||me;hitHero(40,f,380);me=k}
    for(const g of foes)if(g!==f&&!g.dead&&g.state!=='down'&&Math.hypot(g.u-f.u,g.v-f.v)<34)strike(g,14,3,{kind:'bump',from:f,quiet:true,still:true});for(const b of barrels)if(!b.gone&&Math.hypot(b.u-f.u,b.v-f.v)<30)light(b,.05);if(c.left<=0){f.charge=null;f.cd=f.rage?1.2:2}}
  else if(PHYS&&f.tired>0){}
  else if(f.pull){}
  else if(f.stun>0)f.stun-=dt;
  else if(!f.mad){if((f.hum=(f.hum??rnd(1,4))-dt)<=0){f.hum=rnd(4,8);sfx((f.k.voice||f.id)+'-idle',f)}if(PLAY)roam(f,dt);if(d<(PLAY?PLAY.sight(f,f.prey):5.5)&&(f.prey||!isDown())){f.mad=true;if(!f.boss)sfx((f.k.voice||f.id)+'-notice',f);pop(f.u,f.v,'!','#ff8a7a',true,f.boss?120:80)}}
  else if(f.wind){const w=f.wind;w.t+=dt;const q=Math.min(1,w.t/w.time);if(w.lane){w.fill.scale.set(q,1,1)}else w.fill.scale.set(q,1,q);if(w.t>=w.time){drop(w);f.wind=null;f.act=f.actMax=w.lane?0:PHYS&&f.heavy?(f.boss?1.3:.9):.4;const k=me;me=ME||me;attackLand(f,w);me=k;if(PLAY&&PLAY.allies&&!f.ally&&!w.lane&&!w.leap)for(const a of PLAY.allies())if(Math.hypot(a.u-w.u,a.v-w.v)<=w.r+8)strike(a,f.k.dmg,0,{kind:'cut',from:f,quiet:true,still:true})}}
  else{
    // a dog waiting for its turn circles him, just out of reach
    let prowl=null;if(f.k.leap&&!f.via&&f.cd>(clock>(f.nextLeap||0)?0:.3)&&d<3.4){const s=f.pace>1?1:-1,k=clamp(d-2.3,-1,1),x=du*k-dv*s,y=dv*k+du*s,m=Math.hypot(x,y)||1;prowl=[x/m,y/m]}
    const look=prowl?face(...prowl):face(du,dv);if(PHYS){if(f.dir!==look&&f.turn!==look)turnTo(f,look)}else f.dir=look;const reach=f.via?.2:f.k.gun?f.k.gun*.8:f.boss?2.1:f.k.elite?f.k.reach+.5:f.k.reach,sp=f.k.sp*(f.slow>0?.45:1)*(f.rage?1.5:1);
    if(d<(f.title?24:11)&&(prowl||d>reach-.2)){let a=0,b=0;for(const o of foes)if(o!==f&&!o.dead){const q=Math.hypot(f.u-o.u,f.v-o.v),gap=f.k.radius+o.k.radius;if(q<gap&&q>0){const w=2*o.mass/(o.mass+f.mass);a+=(f.u-o.u)/q*w;b+=(f.v-o.v)/q*w}}
        // the punk darts, the loader lumbers, the king limps once he is hurt
        const gait=f.id==='punk'?1+.55*Math.sin(f.t*2.3):f.rage?.55+.75*Math.max(0,Math.sin(f.t*2.1)):1;const m=Math.hypot(du+a,dv+b)||1,s=sp*gait*T*dt*.8;
        if(PHYS){let x=(du+a)/m,y=(dv+b)/m;if(prowl){const q=Math.hypot(prowl[0]+a,prowl[1]+b)||1;x=(prowl[0]+a)/q*.65;y=(prowl[1]+b)/q*.65}if(f.body.loose){const w=Math.sin(clock*(3.1+f.pace)+f.home[0])*.45*f.body.loose;[x,y]=[x-y*w,y+x*w]}const v=sp*gait*T*.8*(f.id==='stray'?f.pace:1);drive(f,x*v,y*v,dt);steer(f,f.mvx*dt,f.mvy*dt);f.going=true}
        else steer(f,(du+a)/m*s,(dv+b)/m*s);f.moving=true;f.t+=dt*sp*3.2;
        if(!f.heavy){bob=Math.abs(Math.sin(f.t*2))*3;lean=Math.sin(f.t*2)*.09;const step=f.t*2/Math.PI|0;if(step!==f.step){f.step=step;sfx('punk-step',f)}}else{bob=Math.abs(Math.sin(f.t*1.3))*(f.boss?5:3);lean=Math.sin(f.t*1.3)*.05+(f.rage?Math.max(0,Math.sin(f.t*2.1))*.1:0);
          const step=f.t*1.3/Math.PI|0;if(step!==f.step){f.step=step;sfx(f.boss?'junk-step':'crusher-step',f);if(d<7){jab(0,1,f.boss?3.5:1.6);smoke(f.u,f.v,f.boss?3:2,f.boss?14:9)}}}}
    if(f.cd<=0&&!(!f.heavy&&foes.filter(o=>o!==f&&!o.dead&&o.wind&&!o.heavy&&!o.ally===!f.ally).length>(f.id==='stray'?1:0)+(PLAY&&PLAY.gang?PLAY.gang():0)))attackStart(f,d,du,dv)}
  if(PHYS){if(!f.going&&(f.mvx||f.mvy)){drive(f,0,0,dt);if(!f.state&&!f.wind)slide(f,f.mvx*dt,f.mvy*dt);else f.mvx=f.mvy=0}f.going=false;
    // the walk pictures move with the ground covered, so feet do not slide
    const went=screenDist(f.u-ox,f.v-oy)+(f.shoved||0);f.shoved=0;if(!f.vx&&!f.vy){f.walked+=went;f.moving=went>dt*6;f.stumble=false}
    else if(f.z<=0&&!f.fall){const[fu,fv]=facing(f.dir);f.stumble=went>dt*22&&!f.boss;f.walked+=went*(fu*f.vx+fv*f.vy<0?-1:1)}}
  if(!open(f.u,f.v)&&!f.boss){let r=6;while(r<90&&!open(f.u,f.v)){for(let a=0;a<8;a++){const u=f.u+Math.cos(a*.785)*r,v=f.v+Math.sin(a*.785)*r;if(open(u,v)){f.u=u;f.v=v;break}}r+=6}} // never left standing in a wall
  pictures(f,bob,lean,du,dv)}
function pictures(f,bob,lean,du,dv){const w=f.wind,q=w?Math.min(1,w.t/w.time):0;let sx=1,sy=1,back=0,lift=0;
  if(PHYS){bob=0;lean=0}
  if(w){if(w.slam){const e=Math.min(1,q*1.6),end=Math.max(0,q-.75)*4;sx=1+.14*e-.2*end;sy=1-.14*e+.28*end;lift=end*20;if(q>.4)bob+=rnd(-1,1)*2*q}else if(w.lane){sx=1+.1*q;sy=1-.1*q;back=q*9;lean=-.16*q*(du-dv>0?-1:1)}else{sx=1+q*.12;sy=1-q*.1;back=q*(f.id==='punk'?8:4)}}
  if(f.roar>0){const e=Math.sin(Math.min(1,(1.1-f.roar)*3)*Math.PI/2);sx=1-.08*e;sy=1+.18*e;bob=rnd(-2,2)}
  const s=Math.max(0,f.squash)/.24;sx*=1+s*.2;sy*=1-s*.16;
  if(f.anim){bob=0;lean=0;if(!(f.roar>0)){sx=1+s*.2;sy=1-s*.16;if(!f.boss)lift=0}}
  let roll=0;
  if(PHYS){sx=1+(sx-1)*.45;sy=1+(sy-1)*.45; // keep squash small
    const walking=f.moving&&!f.state,cycle=f.walked/(f.stride*f.s);let up=0,dip=0;roll=0;
    if(walking){const foot=Math.floor(cycle*2);if(foot!==f.foot2){f.foot2=foot;if(f.heavy&&Math.hypot(me.u-f.u,me.v-f.v)<190){smoke(f.u,f.v,f.boss?2:1,f.boss?13:8);if(f.boss){jab(0,1,2.6);shovePieces(f.u,f.v,60,70)}}}}
    else if(!f.fall&&!f.state&&!w){const br=Math.sin(clock*(f.tired>0?9:f.body.mass>2?1.7:2.4)+f.home[0]);if(br>(f.tired>0?0:.55))up=1}
    if(f.stage>=2&&walking&&Math.sin(cycle*TAU)>0)dip=2; // the limp
    if(w&&!w.lane&&w.t/w.time>.55)up=(clock*24|0)%2; // straining at the top of the swing
    f.set(0,f.fall?0:up,0,dip);back=0;if(f.fall){sx=sy=1}
  }else f.set(0,0,0,0);
  f.o.scale.set(f.s*sx,f.s*sy,f.s);posed(f.o,f.u-du*back,f.v-dv*back,f.z+bob+lift,roll,f.tall*f.s*.42);
  f.shadow.position.set(f.u,.7,f.v);f.o.visible=true;f.shadow.scale.setScalar(1+f.tip*.5);api.frame(f.o,f.dir,drawn(f),8,f.anim.rows);
  const m=f.o.material;if(f.flash>0)m.emissive.setRGB(.22,.22,.28);else if(w&&(w.t*9|0)%2===0)m.emissive.setRGB(.24,.03,0);else if(f.rage)m.emissive.setRGB(.09+.07*Math.sin(clock*8),0,0);else if(f.guard>0&&(clock*10|0)%2)m.emissive.setRGB(0,.03,.07);else m.emissive.setRGB(0,0,0);m.color.set(f.slow>0?'#8fc4ff':'#ffffff');
  if(f.boss&&f.hp<f.max*.75&&Math.random()<(f.rage?.3:.07))sparks(f.u+rnd(-18,18),f.v+rnd(-18,18),rnd(20,70),0,-1,2,['#ffce78','#9fe8ff'],.6,TAU);
  if(f.boss&&f.rage&&Math.random()<.08)smoke(f.u,f.v,1,12,'#3a343f')}

// nobody stands inside anybody: the heavier one keeps his ground and the lighter one is shoved
let stepLeft=0;
function crowd(){for(const f of foes){f.cu=f.u;f.cv=f.v}nudge();for(const f of foes)if(f.u!==f.cu||f.v!==f.cv)f.shoved=screenDist(f.u-f.cu,f.v-f.cv)}
function nudge(){for(let i=0;i<foes.length;i++){const f=foes[i];if(f.dead||f.z>14||PLAY&&!f.o.visible)continue;
    for(let j=i+1;j<foes.length;j++){const g=foes[j];if(g.dead||g.z>14)continue;const x=g.u-f.u,y=g.v-f.v,gap=(f.k.radius+g.k.radius)*.95,q=Math.hypot(x,y);if(q>=gap)continue;const a=q>.01?x/q:Math.cos(i),b=q>.01?y/q:Math.sin(i),over=Math.min(gap-q,3),w=f.mass/(f.mass+g.mass);slide(g,a*over*w,b*over*w);slide(f,-a*over*(1-w),-b*over*(1-w));
      if(f.mass>g.mass*2&&Math.hypot(f.mvx,f.mvy)>25)g.leanV+=(a-b>0?1:-1)*22;else if(g.mass>f.mass*2&&Math.hypot(g.mvx,g.mvy)>25)f.leanV-=(a-b>0?1:-1)*22}
    if(isDown()||glide||flurry||f.ally)continue;const x=me.u-f.u,y=me.v-f.v,gap=f.k.radius*.8+7,q=Math.hypot(x,y);if(q<gap&&q>.01&&f.state!=='down'){const over=Math.min(gap-q,2),w=f.mass/(f.mass+heroBody().mass),o={u:me.u,v:me.v};heroSlide(o,x/q*over*w,y/q*over*w);me.u=o.u;me.v=o.v;api.hero.x=o.u-o.v;api.hero.y=(o.u+o.v)/2;slide(f,-x/q*over*(1-w),-y/q*over*(1-w))}}}
// the courier's own weight: he leans into a run, plants to stop, breathes, tires, and favours a leg when badly hurt
function heroLook(dt){const H=look_();if(!H)return;if(!PHYS){H.set(0,0,0,0);return}
  const h=api.hero,vx=h.vx||0,sp=Math.hypot(vx,h.vy||0),run=h.st===2,still=!h.st,weak=hp<70,heavy=who>=2;let tip=0,up=0,dip=0;
  phys.tired=clamp(phys.tired+(run?dt/6:-dt/4),0,1);phys.skid-=dt;phys.plant-=dt;phys.jolt*=Math.exp(-dt*9);phys.recoil*=Math.exp(-vis*11);
  if(!still){tip+=run?clamp(vx/125,-1,1):0;const c=phys.fr/8;up=run&&Math.abs(Math.sin(c*TAU))>.6?1:0;if(weak&&Math.sin(c*TAU)>.1)dip+=2;const foot=Math.floor(c*2);
    if(foot!==phys.foot){phys.foot=foot;if(run)smoke(me.u,me.v,1,heavy?9:5,'#6d6878');if(heavy){jab(0,1,run?1.4:.8);shovePieces(me.u,me.v,26,50)}}}
  else{const rate=2.2+phys.tired*5+(weak?2:0);if(Math.sin(clock*rate)>(phys.tired>.4?0:.5))up=1;if(phys.tired>.45||weak){dip+=1;tip+=(h.dir>=1&&h.dir<=3?1:h.dir>=5?-1:0)*2}}
  if(phys.skid>0)tip+=phys.lvx>0?2:-2;else if(phys.plant>0)tip-=phys.lvx>0?1:-1;
  if(still&&foes.some(f=>f.wind&&!f.wind.lane&&Math.hypot(me.u-f.wind.u,me.v-f.wind.v)<f.wind.r+8))dip+=1; // braces for it
  tip+=phys.jolt;const[ru,rv]=phys.rdir;
  // hair and hood trail behind any change of speed
  const pullX=(vx-(phys.pvx||0))/Math.max(dt,.001);phys.pvx=vx;phys.headV+=(-phys.head*230-phys.headV*15-clamp(pullX,-2500,2500)*.12)*dt;phys.head=clamp(phys.head+phys.headV*dt,-3,3);
  H.set(tip,up,heavy?0:phys.head,dip);phys.shape=[tip,up,phys.head,dip];
  const body=fm.visible?fm:me.m;body.position.x+=ru*phys.recoil;body.position.z+=rv*phys.recoil;
}
function dress(n){who=n;me.m.visible=false;me.m=look_().m;act=null;phys.tired=0;pose()}
// ---------- who is in range ----------
const around=(u,v,r)=>foes.filter(f=>!f.dead&&!f.ally&&Math.hypot(f.u-u,f.v-v)-f.k.radius*.6<=(r+.3)*T);
const walled=f=>!!(PLAY&&PLAY.wall&&PLAY.wall(f,me)),nearest=r=>foes.filter(f=>!f.dead&&!f.ally&&dist(f,me)<=r&&!walled(f)).sort((a,b)=>dist(a,me)-dist(b,me))[0];
const sweep=(u,v,r)=>{for(const b of barrels)if(!b.gone&&Math.hypot(b.u-u,b.v-v)<=(r+.3)*T)light(b,.35)};
function look(du,dv){const m=Math.hypot(du,dv)||1;aim.u=du/m;aim.v=dv/m;api.hero.dir=face(aim.u,aim.v)}
const angle=()=>Math.atan2(aim.v,aim.u);
// where a dash would end, and who it passes through. Clears clutter, never walls, always ends on open ground
function path(a,range){const u=me.u,v=me.v;let gu=u,gv=v,end={u,v};const seen=new Set(),L=api.M.limit;for(let t=0;t<range*T;t+=5){gu+=Math.cos(a)*5;gv+=Math.sin(a)*5;if(gu<L.u0||gu>L.u1||gv<L.v0||gv>L.v1||PLAY&&PLAY.shut(gu,gv)||api.M.buildings.some(b=>gu>b.u0-7&&gu<b.u1+7&&gv>b.v0-7&&gv<b.v1+7))break;if(!free(gu,gv))continue;end={u:gu,v:gv};for(const f of foes)if(!f.dead&&!seen.has(f)&&dist(end,f)<1)seen.add(f)}
  return end.u===u&&end.v===v&&!seen.size?null:{...end,seen}}
function dashTo(a,range){const end=path(a,range);if(!end)return null;root=.24;api.hero.st=0;glide={u:me.u,v:me.v,du:end.u-me.u,dv:end.v-me.v,t:0};play('dash');act.t=.07;pose();act.t=0;for(let j=1;j<=(low?2:4);j++){const q=j/5;ghost(me.u+(end.u-me.u)*q,me.v+(end.v-me.v)*q,'#ffb060',.16+q*.2)}return end}
function fire(i,du,dv,pw){if(PLAY&&PLAY.peace())return PLAY.no();if(bare)return say('His hands are empty','#d8d2c8');const s=SKILL[i];if(cd[i]>0||flurry||busy>0||!api||isDown())return;land();cd[i]=s.cd;look(du,dv);const a=angle(),u=me.u,v=me.v;
    if(wk!=='cutter'){reach=pw??1;if(wx.sets[wk].fire(i,a,s)===false)cd[i]=.3;return}
    if(i===0){ // Slash: hits everything within reach, sweeping round from the side you aimed at
    const r=s.r*T;root=.24;play('slash',{w:.09});after(.09,()=>{snd('swingBig');slashArc(u,v,a-2.2,5.6,r*1.08,.34,{big:true});slashArc(u,v,a-2.6,5.2,r*.8,.3,{color:'#ff4fd8',y:HAND-7,k:1.2});ring(u,v,r,'#2ff3ff',.3);sweep(u,v,s.r);glow(u,v,r*1.7,'#2ff3ff',.45,.55);flash(u,v,'#4ff6ff',19000,.34,260);
    for(let j=0;j<3;j++){const q=a+(j-1)*1.5;scorch(u+Math.cos(q)*r*.75,v+Math.sin(q)*r*.75,q+Math.PI/2,r*.9)}smoke(u+aim.u*r*.6,v+aim.v*r*.6,low?2:5,12);sparks(u+aim.u*r*.8,v+aim.v*r*.8,HAND,-aim.v,aim.u,16,['#2ff3ff','#fff'],1.1);
    for(const f of around(u,v,s.r))strike(f,s.dmg,1)})}
  else if(i===1){ // Dash Cut: through everything on the way. Clears clutter, never walls, always ends on open ground
    const end=path(a,s.range);if(!end){cd[i]=.3;return}const seen=end.seen;
    const len=Math.hypot(end.u-u,end.v-v);sfx('dash');root=.22;api.hero.st=0;glide={u,v,du:end.u-u,dv:end.v-v,t:0};play('dash');act.t=.07;pose();act.t=0;
    streak({u,v},end,'#2ff3ff',22,.42);streak({u,v},end,'#d8ffff',3,.3,HAND+1,1.3);streak({u:u-aim.v*7,v:v+aim.u*7},{u:end.u-aim.v*7,v:end.v+aim.u*7},'#ff4fd8',7,.5,HAND-9);
    for(let j=1;j<=(low?2:5);j++){const q=j/(low?3:6);ghost(u+(end.u-u)*q,v+(end.v-v)*q,j%2?'#2ff3ff':'#ff4fd8',.18+q*.25)}
    for(let j=0;j<3;j++){const q=(j+.5)/3;glow(u+(end.u-u)*q,v+(end.v-v)*q,46,'#2ff3ff',.5,.7)}scorch(u+(end.u-u)/2,v+(end.v-v)/2,a,len*1.05);
    flash((u+end.u)/2,(v+end.v)/2,'#4ff6ff',24000,.45,240);flash(end.u,end.v,'#ff6ae0',18000,.3);smoke(u,v,4,13);sparks(end.u,end.v,6,-aim.u,-aim.v,20,['#2ff3ff','#fff4dc'],1);jab(aim.u,aim.v,4);
    after(.08,()=>{for(const f of seen){if(f.dead)continue;f.slow=s.slow;slashArc(f.u,f.v,a+1.2,-2.4,22,.22,{color:'#ffffff'});strike(f,s.dmg,1)}})}
  else{ // Flurry: the street dims, the camera pushes in, then the hits land
    api.hero.st=0;flurry={t:0,caught:new Set(around(u,v,s.r)),hit:0,u,v,r:s.r*T,a,dmg:s.dmg};for(const f of flurry.caught){unwarn(f);f.charge=null;f.vx=f.vy=0}dimTo=.22;pushTo=1.3;play('slash',{w:START});sfx('ult-up');say('FLURRY','#2ff3ff');ring(u,v,flurry.r,'#2ff3ff',.55,1.8)}}
// six quick cuts share 40% of the damage, the finisher lands the rest
const CUTS=6,START=.55,GAP=.11,END=START+CUTS*GAP+.22;
function flurryTick(dt){const F=flurry;F.t+=dt;
  if(F.hit<CUTS&&F.t>=START+F.hit*GAP){const i=F.hit++,list=[...F.caught].filter(f=>!f.dead),a=F.a+i*2.4,f=list[i%(list.length||1)],c=f||{u:F.u+Math.cos(a)*F.r*.6,v:F.v+Math.sin(a)*F.r*.6},col=i%2?'#ff4fd8':'#2ff3ff';
    const p={u:c.u-Math.cos(a)*46,v:c.v-Math.sin(a)*46},q={u:c.u+Math.cos(a)*46,v:c.v+Math.sin(a)*46};streak(p,q,col,13,.34,HAND+rnd(-9,9));streak(p,q,'#d8ffff',2,.22,HAND,1.3);ghost(q.u,q.v,col,.3);flash(c.u,c.v,col,26000,.16,200);glow(c.u,c.v,40,col,.3,.8);scorch(c.u,c.v,a,54);
    look(c.u-me.u,c.v-me.v);play('slash',{hold:GAP});snd('swing',0);for(const x of list)strike(x,F.dmg*.4/CUTS,0,{quiet:x!==f,still:true});if(f){stop=.03}}
  if(F.hit>=CUTS&&!F.done&&F.t>=START+CUTS*GAP+.16){F.done=true;const{u,v,r}=F;dimTo=1;stop=.3;burst(u,v,110,true);sfx('ult-end');jab(.3,1,22);play('slash',{hold:.2});
    slashArc(u,v,F.a,TAU*1.1,r*1.15,.5,{big:true,k:1.15});slashArc(u,v,F.a+Math.PI,TAU,r*.85,.45,{color:'#ff4fd8',big:true,y:HAND-10});ring(u,v,r*1.45,'#bff6ff',.5,1.1);ring(u,v,r*1.1,'#ff4fd8',.6);glow(u,v,r*2.2,'#2ff3ff',.7,.55);flash(u,v,'#bffaff',24000,.55,380,70);flash(u-30,v+30,'#ff6ae0',14000,.45,300);
    sparks(u,v,HAND,1,0,60,['#2ff3ff','#ff5ad0','#fff'],1.5,TAU);smoke(u,v,14,24);for(let j=0;j<8;j++){const q=F.a+j*TAU/8;scorch(u+Math.cos(q)*r*.6,v+Math.sin(q)*r*.6,q,r*1.1)}
    const left=F.caught;flurry=null;sweep(u,v,F.r/T);for(const f of left)strike(f,F.dmg*.6,3,{quiet:true,still:true});root=.2;pushTo=focus?1.28:1;return}
  if(F.t>END){flurry=null;dimTo=1;pushTo=1}}
function attack(dt){if(!holding||flurry||busy>0||isDown())return;if(PLAY&&PLAY.peace())return PLAY.no();const f=nearest(7)||barrels.find(b=>!b.gone&&!b.lit&&dist(b,me)<=W.range);if(!f)return;const bar=!f.k,d=dist(f,me),du=(f.u-me.u)/(d*T||1),dv=(f.v-me.v)/(d*T||1),reach=W.range+(f.boss?.8:f.heavy?.4:0);
  if(d>reach){if(api.hero.st)return;const o={u:me.u,v:me.v};heroSlide(o,du*4*T*dt,dv*4*T*dt);api.hero.x=o.u-o.v;api.hero.y=(o.u+o.v)/2;look(du,dv);me.walk=.1;return}
  if(swing>0||bare)return;const melee=wk==='cutter'||wk==='pipe';if(!melee){const hit=Math.round((14+W.atk)*W.mult);swing=W.rate;look(du,dv);root=Math.max(root,.18);wx.sets[wk].basic(f,hit,angle());return}
  combo=clock-beat<W.rate+.7?(combo+1)%3:0;beat=clock;const big=combo===2,dir=combo===1?-1:1,n=(14+W.atk)*W.mult*[.85,.85,1.3][combo];swing=W.rate;look(du,dv);const w=big?.11:.06;root=Math.max(root,w+.1);play('slash',{w});after(w,()=>{
  const a=angle(),turn=dir*(big?3.6:2.6);if(wk==='pipe'){if(dist(f,me)<=reach+.7){wx.sets.pipe.melee(f,n,big,a,turn);snd(big?'swingBig':'swing');strike(f,n,big?1:0)}else{snd('swing')}return}slashArc(me.u,me.v,a-turn/2,turn,W.range*T*(big?1.1:.92),big?.28:.2,{big,color:big?'#9ffcff':'#2ff3ff',tilt:big?0:dir*.18});
  flash(me.u+du*22,me.v+dv*22,'#4ff6ff',big?16000:8000,.16,170);if(big){glow(f.u,f.v,48,'#2ff3ff',.3,.7);smoke(f.u,f.v,2,11)}snd(big?'swingBig':'swing');if(dist(f,me)<=reach+.7){if(bar)light(f,.35);else strike(f,n,big?1:0)}})}

// ---------- controls: the game's buttons, where the game has them ----------
const toMap=(x,y)=>{const u=y+x/2,v=y-x/2,m=Math.hypot(u,v)||1;return[u/m,v/m]},inside=(e,el)=>{const r=el.getBoundingClientRect();return el.style.display!=='none'&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
function control(el,down,move,up){let id=null,cx,cy;el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();id=e.pointerId;try{el.setPointerCapture(id)}catch(x){}cx=e.clientX;cy=e.clientY;down()});el.addEventListener('pointermove',e=>{if(e.pointerId===id)move(e.clientX-cx,e.clientY-cy,e)});
  const end=(e,lost)=>{if(id===null||e&&e.pointerId!==id)return;id=null;up(lost,e)};el.addEventListener('pointerup',e=>end(e,false));el.addEventListener('pointercancel',e=>end(e,true));el.addEventListener('lostpointercapture',e=>end(e,true));addEventListener('blur',()=>end(null,true))}
control($('atk'),()=>holding=true,()=>{},()=>holding=false);
control($('a2'),()=>{if(bombCd>0||!api)return;cast={i:3,on:false,du:aim.u,dv:aim.v,pw:1};$('cancel').style.display='flex'},(x,y,e)=>{if(!cast||cast.i!==3)return;if(Math.hypot(x,y)>26){[cast.du,cast.dv]=toMap(x,y);cast.on=true;cast.pw=Math.min(1,(Math.hypot(x,y)-26)/60)}else cast.on=false;cast.off=inside(e,$('cancel'))},(lost,e)=>{if(!cast||cast.i!==3)return;const c=cast;cast=null;const off=lost||inside(e,$('cancel'));$('cancel').style.display='none';if(!off)c.on?throwBomb(c.du,c.dv,c.pw):bombQuick()});
const bombQuick=()=>{const f=nearest(5);if(f)return throwBomb(f.u-me.u,f.v-me.v,Math.min(1,dist(f,me)/4.5));throwBomb(aim.u,aim.v,.8)};
function quick(i){const s=SKILL[i],f=nearest(s.range||(s.r>2?s.r:2.5));if(f)return fire(i,f.u-me.u,f.v-me.v,s.range?Math.min(1,dist(f,me)/s.range):1);fire(i,aim.u,aim.v,1)}
[['a0',0],['a1',1],['a3',2]].forEach(([id,i])=>control($(id),()=>{if(cd[i]>0||!api)return;cast={i,on:false,du:aim.u,dv:aim.v};$('cancel').style.display='flex'},(x,y,e)=>{if(!cast||cast.i!==i)return;if(Math.hypot(x,y)>26){[cast.du,cast.dv]=toMap(x,y);cast.on=true;cast.pw=Math.min(1,(Math.hypot(x,y)-26)/60)}else cast.on=false;cast.off=inside(e,$('cancel'))},(lost,e)=>{if(!cast||cast.i!==i)return;const c=cast;cast=null;const off=lost||inside(e,$('cancel'));$('cancel').style.display='none';if(!off)c.on?fire(i,c.du,c.dv,c.pw):quick(i)}));
addEventListener('keydown',e=>{if(e.repeat||!api)return;const k=e.key.toLowerCase();if(k===' ')holding=true;else if(k==='1')quick(0);else if(k==='2')quick(1);else if(k==='3')bombQuick();else if(k==='4')quick(2)});addEventListener('keyup',e=>{if(e.key===' ')holding=false});

// ---------- the page ----------
let ov,og;
function reset(){rig?.pickUp();stopSounds();clearPhysics();for(const f of[...foes])if(f.extra)removeFoe(f);else{f.pull=0}land();act=null;pend=[];tasks=[];hopT=0;phys.tired=phys.recoil=phys.jolt=0;root=hurt=busy=bombCd=slow=0;focus=null;pk.x=pk.y=0;pose();cd.fill(0);flurry=null;cast=null;$('cancel').style.display='none';dim=dimTo=push=pushTo=1;hp=200;
  for(const b of bombs){if(b.w)drop(b.w);api.scene.remove(b.o)}bombs.length=0;for(const b of bits)api.scene.remove(b.m);bits.length=0;bl.p.length=0;for(const m of marks)m.userData.gone=true;marks.length=0;for(const x of barrels)x.gone=true;setBarrels();if(!foes.length)for(const[k,u,v]of SPOTS)foe(k,u,v);for(const f of foes)place(f)}
const QNAME=['Effects: low','Effects: medium','Effects: high'],GNAME=['Gore: off','Gore: low','Gore: full'];
const quality=()=>{low=qual===0;if(api){for(let i=0;i<api.pool.length;i++){const l=api.pool[i];l.visible=i<NRX.lamps;if(!l.visible){l.userData={};l.intensity=0}}lights.forEach((l,i)=>l.o.visible=i<(low?1:3));api.renderer.shadowMap.enabled=!low;api.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}$('quality').textContent=QNAME[qual];$('gore').textContent=GNAME[gore]};
const pendingFar=new Set;let swingBy=0;const DOTS=[];const NRX=window.NRX={
  get low(){return low},get lamps(){return [6,10,14][qual]},get dim(){return dim},
  // the hit freeze and the slow fall of a boss change only the picture, never walking, cooldowns or enemy timers
  time(dt){dt*=window.cutterSlow||1;vis=dt;if(slow>0){slow-=dt;vis=dt*.45}if(stop>0){stop-=dt;vis=dt*.04}return dt},
  // enemies chasing him and close by, nearest first: a building may not hide them
  watch:(u,v)=>foes.filter(f=>f.mad&&!f.dead&&f.o.visible).map(f=>[Math.hypot(f.u-u,f.v-v),f]).filter(x=>x[0]<240).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),
  rooted:()=>!!flurry||root>0||isDown()||!!(PLAY&&PLAY.busy),
  phys:()=>PHYS,
  // the camera swings a little to the side while a boss falls, then comes back. The normal view never changes
  get turn(){const to=PLAY&&focus&&focus.death==='boss'?.16:0;swingBy+=(to-swingBy)*.045;return Math.abs(swingBy)<.002?0:swingBy},
  // speed under his own weight. It bites on the first frame, so the stick still feels instant
  push(dt,vx,vy,go){const h=api.hero,ox=h.vx||0,oy=h.vy||0;if(!PHYS){const k=Math.min(1,dt*(go?16:22));return[ox+(vx-ox)*k,oy+(vy-oy)*k]}
    const B=heroBody(),sp=Math.hypot(ox,oy);
    if(go&&sp>95&&phys.skid<=0&&(ox*vx+oy*vy)/(sp*(Math.hypot(vx,vy)||1))<-.2){phys.skid=.15;phys.lvx=ox;smoke(me.u,me.v,4,9,'#8b8390');mark(SKID,me.u,me.v,13,'#0b090e',5,.5);sfx('step',null)}
    if(!go&&sp>95&&!(phys.plant>0)){phys.plant=.16;phys.lvx=ox;smoke(me.u,me.v,2,7,'#6d6878')}
    const rate=(go?(phys.skid>0?B.accel*(.75+B.grip*.4):B.accel):B.brake)*dt,dx=vx-ox,dy=vy-oy,L=Math.hypot(dx,dy);return L<=rate?[vx,vy]:[ox+dx/L*rate,oy+dy/L*rate]},
  // which walk picture: moves with the ground covered, so the feet stay put. Badly hurt, one step is longer than the other
  stride(dx,dy){if(!PHYS)return;const run=api.hero.st===2;phys.fr+=Math.hypot(dx,dy*1.6)/[run?9:4.8,run?10:6,run?7.4:4.75,run?5.2:3.4][who];return hp<70?phys.fr+.9*Math.sin(phys.fr/8*TAU):phys.fr},
  async ready(a){api=a;me=a.people[0];ov=$('ov');og=ov.getContext('2d');
    for(let i=0;i<3;i++){const o=new THREE.PointLight(0xffffff,0,230,1.6);a.scene.add(o);lights.push({o,t:1,life:0,power:0,left(){return this.life-this.t}})}
    const dots=(store,size,blend)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(store.pos,3));g.setAttribute('color',new THREE.BufferAttribute(store.col,3));const p=new THREE.Points(g,new THREE.PointsMaterial({size,sizeAttenuation:false,vertexColors:true,transparent:true,blending:blend,depthWrite:false}));p.frustumCulled=false;a.scene.add(p);DOTS.push(p.material);return g};
    sparkGeo=dots(sp,2,THREE.AdditiveBlending);blGeo=dots(bl,2,THREE.NormalBlending);
    wx=weapons({T,HAND,TAU,rnd,hdr,add,live,flash,glow,ring,sparks,smoke,scorch,burst,streak,slashArc,strike,snd,jab,after,play,look,say,around,free,foes,unwarn,
      me:()=>me,api:()=>api,low:()=>low,clock:()=>clock,range:()=>W.range,task:f=>tasks.push(f),freeze:t=>stop=Math.max(stop,t),dim:v=>dimTo=v,root:t=>busy=root=Math.max(root,t),grip,kick:v=>rig?.kick(v),dashTo,
      hop:(t,h)=>{hopT=hopLen=t;hopUp=h},spot:(a,range)=>{const d=range*T*Math.max(.2,reach);return{u:me.u+Math.cos(a)*d,v:me.v+Math.sin(a)*d}}});
    SHARED.add(wx.shared);
    for(const[k,f]of[['stray','stray'],['brute','brute'],['junk','junkking'],['punk','punk'],['crusher','crusher']])sheetOf[k]=await image(f+'_anim.png');sheetOf.runner=sheetOf.stray;
    if(!PLAY)for(const p of a.people)if(p.path){p.m.visible=p.s.visible=false;p.path=null}
    setBarrels();for(const[k,u,v]of SPOTS)foe(k,u,v);for(const f of foes)place(f);quality();{const names=['man','woman','tank','womantank'];
      for(const n of names){const m=a.stand(await image(n+'_fight.png'),96,96,86);m.visible=false;fms.push(m)}fm=fms[0];
      const alt=[await image('female_sheet.png'),await image('tank_sheet.png'),await image('womantank_sheet.png'),await image('man_pipe.png')];walkImg.push(a.IMG.hero,...alt);heroes=[me.m,...alt.map(i=>{const m=a.stand(i,88,88,74);m.visible=false;return m})].map(m=>{const h={m,shape:[0,0,0,0]},set=puppet(m,88,88,74,64);h.set=(...v)=>{h.shape=v.map(x=>Math.round(x||0));set(...v)};return h});pipeMan=heroes.pop();
      rig=weaponRig({api:a,image,hdr,names,trail:(a,b)=>bladeTrail(a,b,wk==='pipe'?'#c4cede':'#7ff4ff'),open,dust:(u,v,n)=>{if(n<3){smoke(u,v,2,6);sfx('thud',null,{rate:1.7-n*.2})}}});rig.rarity(RAR[rarity][1]);rearm()}
    if(PLAY)await PLAY.ready({api:a,me,foes,T,dist,sfx,say,look,unwarn,removeFoe,isDown,rig,free,image,NAMES,
      hp:()=>hp,setHp:n=>{hp=n},root:t=>{root=t},calmDown:f=>{f.mad=false;f.state==='down'||(f.state=null);f.charge=null;f.hop=null;f.pull=0;f.goal=[...f.hm];f.goalT=0;f.back=true;f.rest=0;unwarn(f)},
      tune:()=>setSkills(),rise(){act=null;hp=maxHp();hurt=0;root=0;pk.x=pk.y=0;rig?.pickUp();api.hero.st=0;pose()},halt(){land();holding=false;cast=null;$('cancel').style.display='none';for(const b of bombs){if(b.w)drop(b.w);api.scene.remove(b.o)}bombs.length=0;pend=[];tasks=[];hopT=0;if(!isDown())act=null;pk.x=pk.y=0;pose()},
      async sheet(id){if(!sheetOf[id])sheetOf[id]=await image('m_'+id+'.png')},
      camp(id,u,v){const f=foe(id,0,0);f.extra=true;place(f);Object.assign(f,{u,v,hm:[u,v],z:0,landed:true,dir:Math.random()*8|0,rest:rnd(0,5),goal:null,back:false});f.o.position.set(u,0,v);return f},
      walls:M=>walls(M),buddy,drawn,held:()=>held,rarity:()=>rarity,
      // enemies run by another phone
      hand(f,owner){f.far=owner||0;unwarn(f);f.charge=f.hop=null;f.prey=null;f.lost=0;if(owner)f.net={u:f.u,v:f.v,z:0,dir:f.dir,row:0,mad:f.mad,wind:false};else{f.state=null;f.fall=null;f.phase='';f.tip=0;f.z=0;f.cd=1}},
      async farFoe(from,nid,id,u,v,max,s,name){if(!KIND[id]||pendingFar.has(nid))return;pendingFar.add(nid);try{if(!sheetOf[id])sheetOf[id]=await image('m_'+id+'.png');if(foes.some(f=>f.nid===nid&&!f.gone))return;const f=this.camp(id,u,v);f.nid=nid;f.max=f.hp=max;if(s>0&&s<4){f.s=s;f.o.scale.set(s,s,s)}if(name)f.name=name;this.hand(f,from);PLAY.farCame(f)}catch(e){}finally{pendingFar.delete(nid)}},
      farWind(f,w){if(!f||f.dead)return;unwarn(f);const n=w.map(Number);f.wind=w[1]===1?lane(n[2],n[3],n[4],n[6],n[7],Math.max(.15,n[5])):warn(n[2],n[3],Math.min(200,n[4]),Math.max(.15,n[5]));if(w[1]===2)f.wind.slam=true;if(w[1]===3)f.wind.shot=true;if(w[1]===4)f.wind.leap=true;if(f.net)f.net.wind=true;if(f.heavy)pop(f.u,f.v,'!','#ff5a4a',true,f.boss?120:96)},
      hitFrom(f,n,level,kind,from,p){if(n<=0||n>400)return;if(kind==='bullet'||kind==='nail')streak(from,f,'#ffe2a0',4,.16,HAND,1.2);strike(f,n,Math.min(3,level),{kind:FORCE[kind]?kind:'cut',from,still:true,foe:!!f.ally});f.prey=p},
      farKill(f,kind,level,from){const d=Math.hypot(f.u-from.u,f.v-from.v)||1;kill(f,FORCE[kind]?kind:'cut',(f.u-from.u)/d,(f.v-from.v)/d,level>0,level)},
      farBomb(u0,v0,u,v){const o=new THREE.Mesh(CUBE,new THREE.MeshLambertMaterial({color:'#8d8d99',emissive:'#331100'}));o.scale.set(9,4,4);api.scene.add(o);bombs.push({o,t:0,u0,v0,u,v,w:null,far:true});sfx('throw')},strike,dots:(k,on)=>{for(const d of DOTS)d.size=on?2*k:2},pop,striking:()=>holding||!!flurry||!!act&&act.k!=='hurt',fighting:()=>foes.some(f=>f.mad&&!f.dead&&!f.ally&&f.o.visible),rare:r=>{rarity=r;rig?.rarity(RAR[r][1])},
      rip(u,v,oil){sparks(u,v,14,0,-1,oil?9:5,['#ffce78','#9fe8ff','#fff'],.9,TAU);if(PHYS)piece(u+rnd(-8,8),v+rnd(-8,8),rnd(12,26),[rnd(4,8),rnd(2,3),rnd(4,7)],SCRAP[Math.random()*4|0],rnd(-1,1),rnd(-1,1),rnd(40,90),[12,24,40][qual]);if(oil&&gore&&Math.random()<.5)mark(POOL,u+rnd(-9,9),v+rnd(-9,9),rnd(12,22),'#0d0c10',9,.7,.5);sfx('thud',{u,v},{rate:rnd(1.3,1.9)})},wk:()=>wk,who:()=>who,equip,dress,busy:()=>!!flurry||isDown()});
    initDebris({scene:a.scene,M:a.M}).catch(e=>console.warn('No physics library, so no loose pieces',e));
    startSound(()=>({me,T,loud:isLoud(),blocked:(u,v)=>api.M.buildings.some(k=>u>k.u0&&u<k.u1&&v>k.v0&&v<k.v1)}));setTimeout(()=>equip(PLAY?PLAY.weapon():'pipe'));window.cutterDbg={rig:()=>rig,api:()=>api,showAct:a=>{act=a;frozen=a?a.t:null},freeze:(st,t)=>{still=st?[st,t]:null},turn:(on,h)=>{turning_=on?1e9:0;turnHeld=h},bare:v=>{bare=v;rearm()},foes,barrels,cd,me,act:()=>act,hit:n=>hitHero(n,{u:me.u-20,v:me.v}),hp:()=>hp,strike:(i,n,l,kind)=>strike(foes[i],n,l,{kind}),boom:(u,v)=>boom(u,v,2*T,65),light:i=>light(barrels[i],.05),bomb:()=>bombQuick(),gore:g=>{gore=g;if(!g)wipeGore();quality()},go:(u,v)=>{api.hero.x=u-v;api.hero.y=(u+v)/2;me.u=u;me.v=v},phys,heroes:()=>heroes,kick:()=>kick,equip,dress,spawn,setPhys:v=>{PHYS=v},tune:(a,b,c)=>{weightX=a;knockX=b;shakeX=c},ready:physReady,strike2:(i,n,l,o)=>strike(foes[i],n,l,o),fire,look,attack:v=>holding=v,open,counts:()=>({...physCounts(),marks:marks.length,bits:bits.length,fx:fxs.length,objects:(()=>{let n=0;api.scene.traverse(()=>n++);return n})()})};window.cutterReady=1},
  update(dt,real){if(!api||!fm)return;real*=window.cutterSlow||1;clock+=dt;const[u,v]=api.uv(api.hero.x,api.hero.y);me.u=u;me.v=v;if(PLAY)PLAY.tick(dt);
    swing-=dt;root-=dt;busy-=dt;lunge-=dt;hurt-=dt;for(let i=0;i<3;i++)cd[i]=Math.max(0,cd[i]-dt);
    if(api.hero.st&&!holding){const d=api.hero.dir,m=[[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]][d],l=Math.hypot(...m);aim.u=m[0]/l;aim.v=m[1]/l}
    attack(dt);
    bombCd=Math.max(0,bombCd-dt);if(pk.x||pk.y){const o={u:me.u,v:me.v};heroSlide(o,pk.x*dt,pk.y*dt);me.u=o.u;me.v=o.v;api.hero.x=o.u-o.v;api.hero.y=(o.u+o.v)/2;const k=Math.exp(-dt*7);pk.x*=k;pk.y*=k;if(Math.hypot(pk.x,pk.y)<6)pk.x=pk.y=0}
    if(glide){glide.t+=dt;const q=Math.min(1,glide.t/.15),e=1-(1-q)*(1-q);me.u=glide.u+glide.du*e;me.v=glide.v+glide.dv*e;api.hero.x=me.u-me.v;api.hero.y=(me.u+me.v)/2;if(q>=1){glide=null;smoke(me.u,me.v,3,11)}}
    for(let i=pend.length-1;i>=0;i--)if((pend[i].t-=dt)<=0)pend.splice(i,1)[0].fn();
    barrelTick(dt);bombTick(dt);for(let i=tasks.length-1;i>=0;i--)if(tasks[i](stop>0?vis:dt))tasks.splice(i,1);
    if(flurry)flurryTick(real);
    // running kicks up a little dust
    if(api.hero.st===2&&!act&&!low&&(dust-=dt)<=0){dust=.24;smoke(me.u,me.v,1,6,'#6d6878')}if(PHYS){ // always sixtieths of a second, however fast the phone draws
      const v0=vis,ratio=dt>0?vis/dt:0;stepLeft=Math.min(stepLeft+dt,.1);const H=STEP*Math.min(1,window.cutterSlow||1);while(stepLeft>=H){stepLeft-=H;vis=H*ratio;for(const f of[...foes]){f.pu=f.u;f.pv=f.v;foeTick(f,H)}crowd();for(const f of foes){f.bx=f.o.position.x;f.bz=f.o.position.z}}vis=v0;stepPhysics(vis,H);
      const late=1-stepLeft/H;for(const f of foes)if(!f.dead&&f.bx!==undefined){const x=f.pu-f.u,y=f.pv-f.v;if(Math.abs(x)+Math.abs(y)<16){f.o.position.x=f.bx+x*late;f.o.position.z=f.bz+y*late}}}
    else for(const f of[...foes])foeTick(f,dt);bloodTick();bitsTick();
    wear();
    // the courier leans into each cut; his picture stays the same eight directions
    me.walk-=dt;if(me.walk>0&&!api.hero.st)api.frame(me.m,9+(clock*11|0)%8,api.hero.dir,me.m.material.map.image.width/88,me.m.material.map.image.height/88);
    me.m.position.set(me.u,0,me.v);me.m.material.emissive.setRGB(hurt>0?.2:0,0,0);
    if(act){act.t+=flurry?real:isDown()?dt:vis;const moving=api.hero.st&&!flurry;if(moving&&(act.k==='hurt'&&act.t>.12||act.k==='slash'&&act.t>act.w+.12))act=null;else if(act.died&&PLAY)act.t=Math.min(act.t,1.2);else if(isDown()&&act.t>=DOWN){if(act.died){act.died=false;hp=maxHp();rig?.pickUp();say('Back on your feet','#9fe8ff')}}}pose();wear();heroLook(dt);if(turning_>0&&!isDown()&&(turning_-=real)<=0){turning_=.7;api.hero.dir=(api.hero.dir+1)%8}
    if(hopT>0){hopT-=dt;const y=Math.sin(Math.PI*clamp(1-hopT/hopLen,0,1))*hopUp;if(fm.visible)fm.position.y=y;me.m.position.y=y}
    if(frozen!==null&&act)act.t=frozen;if(still)api.frame(me.m,1+(still[0]-1)*8+still[1],api.hero.dir,17,8);
    holdWeapon(flurry?real:isDown()?dt:vis);
    for(const x of lights){x.t+=stop>0?vis:real;x.o.intensity=x.t<x.life?x.power*(1-x.t/x.life):0}
    for(let i=fxs.length-1;i>=0;i--){const e=fxs[i];e.t+=stop>0?vis:flurry?real:dt;const q=e.t/e.life;if(q>=1){api.scene.remove(e.mesh);e.mesh.traverse(o=>{if(o.material){o.material.userData.own?.dispose();o.material.dispose();if(o.geometry&&!SHARED.has(o.geometry)&&!o.isSprite)o.geometry.dispose()}});fxs.splice(i,1)}else e.step(q)}
    for(let i=0;i<SPARKS;i++){const s=sp.p[i];if(!s||s.a<=0){sp.pos[i*3+1]=-999;continue}s.a-=vis;s.u+=s.x*vis;s.v+=s.z*vis;s.w-=420*vis;s.y+=s.w*vis;if(s.y<1){s.y=1;s.w*=-.35;s.x*=.5;s.z*=.5}const k=Math.min(1,s.a*4);sp.pos.set([s.u,s.y,s.v],i*3);sp.col.set([s.c.r*k,s.c.g*k,s.c.b*k],i*3)}sparkGeo.attributes.position.needsUpdate=sparkGeo.attributes.color.needsUpdate=true;
    dim+=(dimTo-dim)*Math.min(1,real*(dimTo<dim?9:5));push+=(pushTo-push)*Math.min(1,real*(pushTo>push?6:4));
    for(const p of pops){p.a-=vis;p.z+=26*vis}for(let i=pops.length-1;i>=0;i--)if(pops[i].a<=0)pops.splice(i,1);if(note&&(note.a-=real)<=0)note=null},
  view(sx,sy,hero,cam){const z=cam.zoom!==push;if(z){cam.zoom=push;cam.updateProjectionMatrix()}const q=clamp((push-1)/.3,0,1),tx=focus?(focus.u-focus.v+hero.x)/2:hero.x,ty=focus?((focus.u+focus.v)/2+hero.y)/2:hero.y;sx+=(tx-sx)*q;sy+=(ty-26-sy)*q;
    if(kick){const t=(performance.now()-kick.t)/1000;if(t>.28)kick=null;else{const w=kick.a*Math.exp(-Math.max(0,t)*13)*Math.cos(Math.max(0,t)*42);sx+=Math.round(kick.x*w);sy+=Math.round(kick.y*w)}}return[Math.round(sx),Math.round(sy)]},
  draw(cam){if(!og)return;const d=devicePixelRatio||1,w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(ov.width!==w||ov.height!==h){ov.width=w;ov.height=h}og.clearRect(0,0,w,h);const k=api.scale()*push;
    const c=$('c'),cw=parseFloat(c.style.width)*d,ch=parseFloat(c.style.height)*d,v3=new THREE.Vector3,at=(u,v,z=0)=>{v3.set(u,z*HK,v).project(cam);return[(v3.x+1)/2*cw,(1-v3.y)/2*ch]};
    for(const f of foes)if(!f.dead&&f.z<60&&(!PLAY||f.o.visible&&(f.mad||f.hp<f.max||f.ally&&!f.held))){const[x,y]=at(f.u,f.v,(f.tall+5)*f.s+6),bw=(f.boss||f.title?86:f.heavy?44:28)*k;if(f.boss||f.title){og.textAlign='center';og.font=`800 ${12*d}px system-ui,sans-serif`;og.lineWidth=3*d;og.strokeStyle='#0b090e';og.strokeText(f.title||f.k.n,x,y-5*k);og.fillStyle=f.rage?'#ff7a5a':'#ffce78';og.fillText(f.title||f.k.n,x,y-5*k)}og.fillStyle='#0b090e';og.fillRect(x-bw/2-k,y-k,bw+2*k,5*k);og.fillStyle=f.ally?'#59ffb0':'#d8483c';og.fillRect(x-bw/2,y,bw*f.hp/f.max,3*k)}
    if(cast){const col=cast.off?'#ff6a6a':'#9fe8ff',i=cast.i,s=i===3?{kind:'area',range:4.5,r:2}:SKILL[i],line=s.kind==='line'||s.kind==='dash',spot=s.kind==='area',R=(s.kind==='nova'?s.r:s.range)*T;og.strokeStyle=col+'aa';og.lineWidth=2*d;og.beginPath();for(let j=0;j<=40;j++){const a=j/40*TAU,[x,y]=at(me.u+Math.cos(a)*R,me.v+Math.sin(a)*R);j?og.lineTo(x,y):og.moveTo(x,y)}og.stroke();
      if(spot){const n=!cast.on&&nearest(i===3?5:s.range),d=R*(cast.on?Math.max(.2,cast.pw):1),cu=n?n.u:me.u+cast.du*d,cv=n?n.v:me.v+cast.dv*d;og.beginPath();for(let j=0;j<=32;j++){const a=j/32*TAU,[x,y]=at(cu+Math.cos(a)*s.r*T,cv+Math.sin(a)*s.r*T);j?og.lineTo(x,y):og.moveTo(x,y)}og.stroke()}
      if(cast.on&&!spot){const[x0,y0]=at(me.u,me.v),[x1,y1]=at(me.u+cast.du*R,me.v+cast.dv*R);og.lineCap='round';og.strokeStyle=col+(line?'66':'cc');og.lineWidth=line?18*k:3*d;og.beginPath();og.moveTo(x0,y0);og.lineTo(x1,y1);og.stroke()}}
    og.textAlign='center';og.lineJoin='round';const text=(t,x,y,col,size)=>{og.font=`800 ${size*d}px system-ui,sans-serif`;og.lineWidth=4*d;og.strokeStyle='#0b090e';og.strokeText(t,x,y);og.fillStyle=col;og.fillText(t,x,y)};
    for(const p of pops){const[x,y]=at(p.u,p.v,p.z);og.globalAlpha=Math.min(1,p.a*2.5);const b=Math.max(0,1-(.9-p.a)/.12);text(p.t,x,y,p.c,(p.big?21:15)*(1+b*(p.big?1.1:.6)));og.globalAlpha=1}
    if(note){og.globalAlpha=Math.min(1,note.a*2);text(note.t,w/2,PLAY?Math.max(h*.24,235*d):h*.24,note.c,note.t==='FLURRY'?30:16);og.globalAlpha=1}
    $('hpfill').style.width=Math.max(0,hp/2)+'%';{const e=$('a2'),t=bombCd>0?Math.ceil(bombCd)+'':'Pipe\nBomb';if(e.dataset.t!==t){e.dataset.t=t;e.innerHTML='<i></i><b></b>';e.lastChild.textContent=t}e.firstChild.style.background=bombCd>0?`conic-gradient(#000c ${bombCd/6}turn,#0000 0)`:'none'}if(PLAY)PLAY.frame(og,at,d);else $('name').textContent='Fight test · '+Math.round(window.dbg?.fps()||0)+' fps';
    SKILL.forEach((s,j)=>{const e=$(['a0','a1','a3'][j]),c=cd[j],t=c>0?Math.ceil(c)+'':s.n;if(e.dataset.t!==t){e.dataset.t=t;e.innerHTML='<i></i><b></b>';e.lastChild.textContent=t}e.firstChild.style.background=c>0?`conic-gradient(#000c ${c/s.cd}turn,#0000 0)`:'none'})}};
const SHARED=new Set([PLANE,CUBE,...BLADES.big,...BLADES.small]);
$('sound').textContent=loud?'Sound off':'Sound on';
$('quality').onclick=()=>{qual=(qual+2)%3;keep('nrqual',qual);quality()};$('gore').onclick=()=>{gore=(gore+2)%3;keep('nrgore',gore);if(!gore)wipeGore();quality()};$('sound').onclick=()=>{loud=!loud;setLoud(loud);$('sound').textContent=loud?'Sound off':'Sound on'};
function equip(key){dimTo=1;root=0;pend=[];tasks=[];hopT=0;wk=key;act=null;W=WEAPONS[key];setSkills();swing=0;combo=0;cd.fill(0);busy=0;rearm();$('pweapon').textContent='Weapon: '+NAMES[key];for(const id of['a0','a1','a3'])$(id).dataset.t=''}
// ---------- the test panel ----------
{const P=$('panel'),on=(id,fn)=>{$(id).onclick=()=>{if(window.cutterReady)fn($(id))}};P.addEventListener('pointerdown',e=>e.stopPropagation());
  $('test').onclick=()=>{const o=P.style.display!=='block';P.style.display=o?'block':'none';$('test').textContent=o?'Close':'Test'};
  for(const b of P.querySelectorAll('[data-spawn]'))b.onclick=()=>{if(!window.cutterReady)return;const[id,n]=b.dataset.spawn.split(',');if(foes.filter(f=>!f.dead).length+ +n>32)return say('That is plenty for now');spawn(id,+n)};
  {const L=$('pmob'),G=[['Mobs',k=>!k.elite],['Elites',k=>k.elite&&k.tier!==2],['Bosses',k=>k.tier===2]];for(const[t,ok]of G){const g=document.createElement('optgroup');g.label=t;for(const id in CAST)if(ok(CAST[id])){const o=document.createElement('option');o.value=id;o.textContent=CAST[id].n||MOBS.find(m=>m.id===id)?.n||id;g.appendChild(o)}L.appendChild(g)}
    on('padd',()=>{if(foes.filter(f=>!f.dead).length>31)return say('That is plenty for now');spawn(L.value)})}
  on('pclear',()=>{for(const f of[...foes])removeFoe(f);focus=null;pushTo=1;slow=0});
  // weapons, then empty hands
  on('pweapon',()=>{if(flurry||isDown())return;const k=Object.keys(NAMES),i=k.indexOf(wk);if(bare){bare=false;equip(k[0])}else if(i<k.length-1)equip(k[i+1]);else{bare=true;act=null;rearm();$('pweapon').textContent='Weapon: Fists'}});
  on('prare',b=>{rarity=(rarity+1)%4;rig?.rarity(RAR[rarity][1]);b.textContent='Rarity: '+RAR[rarity][0]});
  on('pturn',b=>{if(turning_<=0){turning_=.7;turnHeld=true;b.textContent='Turning: in hand'}else if(turnHeld){turnHeld=false;b.textContent='Turning: put away'}else{turning_=0;b.textContent='Turn in place: off'}});
  on('pwho',b=>{if(isDown()||flurry)return;dress(who^1);b.textContent='Courier: '+(who&1?'woman':'man')});
  on('pgear',b=>{if(isDown()||flurry)return;dress(who^2);b.textContent='Gear: '+(who&2?'vending armour':'street clothes')});
  on('pslow',b=>{window.cutterSlow=window.cutterSlow===.25?1:.25;b.textContent='Slow motion: '+(window.cutterSlow===.25?'on':'off')});
  on('pphys',b=>{PHYS=!PHYS;focus=null;pushTo=1;slow=0;clearPhysics();for(const f of[...foes]){const lay=!!f.fall||f.state==='down';f.roll=f.spin=0;f.fall=null;f.phase='';f.tip=0;f.shadow.scale.setScalar(1);if(f.dead){if(f.extra)removeFoe(f);else place(f)}else if(lay){f.state=null;f.st=0}}me.m.rotation.set(0,Math.PI/4,0,'YXZ');b.textContent='New physics: '+(PHYS?'on':'off')});
  shakeX=store('nrshake',1);const slider=(id,get,fn,name)=>{const r=$(id),t=$(id+'t');r.value=get;const go=()=>{fn(+r.value);t.textContent=name+' '+Math.round(r.value*100)+'%'};r.oninput=go;go()};
  slider('sweight',1,v=>weightX=v,'Enemy weight');slider('sknock',1,v=>knockX=v,'Knockback');slider('sshake',shakeX,v=>{shakeX=v;keep('nrshake',v)},'Screen shake')}
$('zoom3').onclick=()=>{if(api)$('zoom3').textContent=api.zoom()?'Zoom out':'Zoom in'};$('again').onclick=reset;
