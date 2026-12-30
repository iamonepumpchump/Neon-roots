// The cutter test: Slash, Dash Cut and Flurry against practice enemies, on the three.js street.
// It plugs into main.js through window.NRX. Numbers and sounds come from the game (numbers.gen.js).
import * as THREE from 'three';
import{T,WEAPONS,MOBS,snd,setLoud,isLoud}from'./numbers.gen.js';
import weapons from'./weapons_old.js';
const $=i=>document.getElementById(i),HK=Math.sqrt(2/3),TAU=Math.PI*2,HAND=31*HK,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let api,me,clock=0,stop=0,vis=0,dim=1,dimTo=1,push=1,pushTo=1,low=false,hp=200,hurt=0,flurry=null,cast=null,holding=false,swing=0,beat=-9,combo=0,root=0,lunge=0,kick=null,loud=isLoud(),note=null;
// the courier's fighting poses: courier_fight.png, one row per direction. Columns: slash 0-4, dash 5-8, hurt 9-11, down 12-17
let act=null,pend=[],fm=null,glide=null,dust=0;
// a dash that is cut short still finishes, so it never leaves him inside a car
function land(){if(glide){me.u=glide.u+glide.du;me.v=glide.v+glide.dv;api.hero.x=me.u-me.v;api.hero.y=(me.u+me.v)/2;glide=null}}
const DOWN=1.85,after=(t,fn)=>pend.push({t,fn}),isDown=()=>act?.k==='down',play=(k,o)=>{act={k,t:0,w:0,...o};pose()};
function col(){const t=act.t;if(act.k==='slash'){if(t<act.w)return t<act.w*.5?0:1;const q=t-act.w;return q>.22+(act.hold||0)?-1:q<.06?2:q<.14+(act.hold||0)?3:4}
  if(act.k==='dash')return t<.18?5+Math.min(2,t/.06|0):t<.28?8:-1;if(act.k==='hurt')return t<.3?9+Math.min(2,t/.1|0):-1;
  if(t<.6)return 12+(t/.1|0);if(t<1.5)return 17;return t<DOWN?14-Math.min(2,(t-1.5)/.117|0):-1}
function pose(){if(!fm)return;let c=act?col():-1;if(c<0){act=null}fm.visible=!!act;me.m.visible=!act;if(act){api.frame(fm,c,api.hero.dir,18,8);fm.position.set(me.u,0,me.v);fm.material.emissive.copy(me.m.material.emissive)}}
let reach=1,busy=0; // busy: an ability is still playing out, so nothing else starts
const aim={u:.707,v:.707},cd=[0,0,0],SKILL=[],foes=[],fxs=[],pops=[];
const dist=(a,b)=>Math.hypot(a.u-b.u,a.v-b.v)/T;

const NAMES={cutter:'Box Cutter',pipe:'Street Pipe',pistol:'Scrap Pistol',bow:'Nail Bow',rod:'Shock Rod',hook:'Chain Hook'};
let wk='cutter',W=WEAPONS.cutter,wx=null,tasks=[],models={},hopT=0,hopLen=1,hopUp=0;
const setSkills=()=>SKILL.splice(0,3,W.sk[0],W.sk[1],W.ult);setSkills();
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
function burst(u,v,size,big){for(const[col,k,l]of[['#ff8a20',1,.17],['#ffe6b0',.45,.11]]){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:BURST,color:hdr(col,big?.4:.36),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));m.position.set(u,HAND,v);m.material.rotation=Math.random()*TAU;live(m,l,f=>{m.scale.setScalar(size*k*(.55+.6*Math.min(1,f*3)));m.material.opacity=f<.5?1:(1-f)*2})}}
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
let blade,bladeOn=0,bladeFrom=0,bladeTurn=0,bladeTime=.2;
function swingBlade(angle,turn,time){bladeFrom=angle-turn/2;bladeTurn=turn;bladeTime=bladeOn=time}
function jab(du,dv,amp){if(kick&&performance.now()-kick.t<90&&kick.a>amp)return;const x=du-dv,y=(du+dv)/2,m=Math.hypot(x,y)||1;kick={x:x/m,y:y/m,a:amp,t:performance.now()}}
const say=(t,c='#ffce78')=>note={t,c,a:1.6};
const pop=(u,v,t,c,big,z=62)=>pops.push({u,v,t,c,big,a:.9,z});

// ---------- practice enemies ----------
const SPOTS=[[0,150,40],[1,40,160],[0,170,150],[1,-130,30],[2,60,-150]];
function foe(kind,du,dv){const k=MOBS[kind],img=api.mobs[kind],h=img.height,o=api.stand(img,64,h,h-6),s=kind===2?1.3:1;o.scale.set(s,s,s);o.material.transparent=false;
  const f={kind,k,heavy:kind===2,o,s,shadow:api.blob(10*s),h,home:[du,dv],u:0,v:0,hp:k.hp,max:k.hp,dir:0,cd:rnd(.5,1.5),wind:null,stun:0,slow:0,flash:0,dead:0,shove:0,way:[1,0],t:rnd(0,9)};foes.push(f);return f}
function place(f){const[a,b]=api.uv(api.hero.x,api.hero.y);let u=a+f.home[0],v=b+f.home[1];for(let i=0;i<300&&!free(u,v);i++){const r=i*1.2;u=a+f.home[0]+Math.cos(i*2.4)*r;v=b+f.home[1]+Math.sin(i*2.4)*r}Object.assign(f,{u,v,hp:f.max,dead:0,pull:0,pulled:0,wind:null,stun:0,slow:0,shove:0,cd:rnd(.8,1.8)});f.o.visible=true;f.o.rotation.set(0,Math.PI/4,0);f.shadow.visible=true}
const free=(u,v)=>!api.blocked(u-v,(u+v)/2);
function slide(f,du,dv){if(free(f.u+du,f.v+dv)){f.u+=du;f.v+=dv}else if(free(f.u+du,f.v))f.u+=du;else if(free(f.u,f.v+dv))f.v+=dv}
const face=(du,dv)=>((2-Math.round(Math.atan2((du+dv)/2,du-dv)/(Math.PI/4)))%8+8)%8;
// the warning: a red shape on the ground that fills up. It is fixed where it starts, so walking or dashing out dodges it
function warn(u,v,r,time){const G=new THREE.Group(),mat=(o,c)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false});
  const base=new THREE.Mesh(new THREE.CircleGeometry(r,40).rotateX(-Math.PI/2),mat(.34,'#ff1a14')),fill=new THREE.Mesh(new THREE.CircleGeometry(r,40).rotateX(-Math.PI/2),mat(.62,'#ff2a18')),edge=new THREE.Mesh(new THREE.RingGeometry(r-4,r,48).rotateX(-Math.PI/2),add({color:hdr('#ff4434',1.8)}));
  fill.position.y=.2;edge.position.y=.4;G.add(base,fill,edge);G.position.set(u,1.6,v);api.scene.add(G);const w={G,u,v,r,t:0,time,fill};return w}
const unwarn=f=>{if(f.wind){api.scene.remove(f.wind.G);f.wind.G.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.dispose()}});f.wind=null}};
function hitHero(n,from){if(isDown())return;hp-=n;if(!act||act.k==='hurt')play('hurt');hurt=.28;pop(me.u,me.v,'-'+n,'#ff7a6a');jab(me.u-from.u,me.v-from.v,n>=18?5:3);snd('hurt');try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  if(hp<=0){hp=0;busy=0;for(const f of foes)f.pull=0;pend=[];tasks=[];hopT=0;dimTo=1;land();api.hero.st=0;cast=null;$('cancel').style.display='none';if(flurry){flurry=null;dimTo=pushTo=1}root=DOWN;play('down');snd('down');say('You went down','#ff7a6a')}}
function foeTick(f,dt){
  if(f.dead){f.dead+=vis;const q=Math.min(1,f.dead/.4),sx=(f.way[0]-f.way[1])>=0?-1:1;f.o.rotation.set(0,Math.PI/4,sx*q*1.45,'YXZ');if(f.dead<.4)slide(f,f.way[0]*(1-q)*150*vis,f.way[1]*(1-q)*150*vis);f.o.visible=f.dead<.9||(f.dead<1.4&&(f.dead*14|0)%2===0);f.shadow.visible=f.o.visible;if(f.dead>5)place(f)}
  else{f.flash-=vis;f.slow-=dt;f.cd-=dt;
    if(f.shove>.3){const s=f.shove*Math.min(1,vis*16);f.shove-=s;slide(f,f.way[0]*s,f.way[1]*s)}
    if(f.pull){const d=Math.hypot(me.u-f.u,me.v-f.v)||1,s=Math.min(d-f.pull,420*vis);if(s<=.5||(f.pulled=(f.pulled||0)+vis)>.45){f.pull=0;f.pulled=0}else slide(f,(me.u-f.u)/d*s,(me.v-f.v)/d*s)}
    if(flurry&&flurry.caught.has(f)){}
    else if(f.stun>0)f.stun-=dt;
    else if(f.wind){const w=f.wind;w.t+=dt;const q=Math.min(1,w.t/w.time);w.fill.scale.set(q,1,q);f.o.scale.set(f.s*(1+q*.1),f.s*(1-q*.08),f.s);
      if(w.t>=w.time){if(Math.hypot(me.u-w.u,me.v-w.v)<=w.r+4)hitHero(f.heavy?45:f.k.dmg,f);if(f.heavy){snd('thud');jab(0,1,7);ring(w.u,w.v,w.r*1.15,'#ff7a3a',.4);flash(w.u,w.v,'#ff6a30',26000,.3);smoke(w.u,w.v,9,22);sparks(w.u,w.v,6,1,0,26,['#ffce78','#ff6a3a'],.9,TAU);scorch(w.u,w.v,rnd(0,TAU),w.r*1.6)}else{snd('swing');slashArc(f.u,f.v,Math.atan2(w.v-f.v,w.u-f.u)-1,2,26,.18,{color:'#ff5a3a',k:1.2})}unwarn(f);f.cd=f.heavy?2.6:rnd(1.3,2)}}
    else{const d=dist(f,me),du=(me.u-f.u)/(d*T||1),dv=(me.v-f.v)/(d*T||1);f.dir=face(du,dv);
      const reach=f.heavy?f.k.reach+.5:f.k.reach;
      if(d<9&&d>reach-.2){let a=0,b=0;for(const o of foes)if(o!==f&&!o.dead){const q=Math.hypot(f.u-o.u,f.v-o.v);if(q<26&&q>0){a+=(f.u-o.u)/q*.8;b+=(f.v-o.v)/q*.8}}const m=Math.hypot(du+a,dv+b)||1,s=f.k.sp*(f.slow>0?.45:1)*T*dt*.8;slide(f,(du+a)/m*s,(dv+b)/m*s);f.t+=vis*f.k.sp*3.2}
      if(d<=reach&&f.cd<=0&&!foes.some(o=>o!==f&&o.wind&&!f.heavy&&!o.heavy)){const off=f.heavy?1.3*T:Math.min(d,1)*T,r=(f.heavy?1.5:.75)*T;f.wind=warn(f.u+du*off,f.v+dv*off,r,f.heavy?1.15:.6);if(f.heavy){snd('warn');pop(f.u,f.v,'!','#ff5a4a',true,100)}}}}
  const bob=!f.dead&&!f.wind&&dist(f,me)<9?Math.abs(Math.sin(f.t*1.6))*3:0;f.hop=Math.max(0,(f.hop||0)-vis);f.o.position.set(f.u,bob+Math.sin(f.hop/.26*Math.PI)*13,f.v);f.shadow.position.set(f.u,.7,f.v);f.squash=(f.squash||0)-vis;if(!f.wind){const q=Math.max(0,f.squash||0)/.2;f.o.scale.set(f.s*(1+q*.22),f.s*(1-q*.18),f.s)}
  api.frame(f.o,f.dir,0,8,1);const m=f.o.material;if(f.flash>0)m.emissive.setRGB(.18,.18,.23);else if(f.wind&&(f.wind.t*9|0)%2===0)m.emissive.setRGB(.55,.03,0);else m.emissive.setRGB(0,0,0);m.color.set(f.slow>0?'#8fc4ff':'#ffffff')}

// ---------- hitting ----------
function strike(f,n,big,quiet){if(f.dead)return;n=Math.round(n*rnd(.92,1.08));f.hp-=n;const d=Math.hypot(f.u-me.u,f.v-me.v)||1,du=(f.u-me.u)/d,dv=(f.v-me.v)/d;f.way=[du,dv];f.flash=.08;
  if(!quiet)burst(f.u-du*8,f.v-dv*8,big?44:28,big);if(!flurry){stop=Math.max(stop,big?.19:.09);if(big&&!f.heavy)f.hop=.26;if(!f.heavy){f.shove=quiet?68:big?54:18;f.stun=Math.max(f.stun,quiet?.7:big?.45:.12);if(big)unwarn(f)}else if(big)f.stun=Math.max(f.stun,.08)}
  pop(f.u,f.v,''+n,big?'#ffce78':'#ffe9b8',big);jab(du,dv,big?14:5.5);f.squash=big?.24:.12;if(big){const b={u:f.u-du*26-dv*14,v:f.v-dv*26+du*14},c={u:f.u+du*30+dv*14,v:f.v+dv*30-du*14};streak(b,c,'#ffce78',7,.22,HAND,.7);ring(f.u,f.v,34,'#fff0c8',.22,.65);smoke(f.u,f.v,2,11)}sparks(f.u,f.v,HAND,du,dv,big?18:8,['#fff4dc','#2ff3ff','#ffce78'],big?1.3:1);if(!quiet){snd(big?'hitBig':'hit');if(!big)snd('crack');if(big){snd('thud');snd('crack');try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(22)}catch(e){}}}
  if(f.hp<=0){f.hp=0;f.dead=.001;unwarn(f);f.shove=0;stop=Math.max(stop,flurry?0:.17);burst(f.u,f.v,66,true);snd('down');smoke(f.u,f.v,5);sparks(f.u,f.v,HAND,du,dv,20,['#ffce78','#2ff3ff','#ff5ad0'],1.4)}}
const around=(u,v,r)=>foes.filter(f=>!f.dead&&Math.hypot(f.u-u,f.v-v)/T<=r+.3);
const nearest=r=>foes.filter(f=>!f.dead&&dist(f,me)<=r).sort((a,b)=>dist(a,me)-dist(b,me))[0];
function look(du,dv){const m=Math.hypot(du,dv)||1;aim.u=du/m;aim.v=dv/m;api.hero.dir=face(aim.u,aim.v)}
const angle=()=>Math.atan2(aim.v,aim.u);
// where a dash would end, and who it passes through. Clears clutter, never walls, always ends on open ground
function path(a,range){const u=me.u,v=me.v;let gu=u,gv=v,end={u,v};const seen=new Set(),L=api.M.limit;for(let t=0;t<range*T;t+=5){gu+=Math.cos(a)*5;gv+=Math.sin(a)*5;if(gu<L.u0||gu>L.u1||gv<L.v0||gv>L.v1||api.M.buildings.some(b=>gu>b.u0-7&&gu<b.u1+7&&gv>b.v0-7&&gv<b.v1+7))break;if(!free(gu,gv))continue;end={u:gu,v:gv};for(const f of foes)if(!f.dead&&!seen.has(f)&&dist(end,f)<1)seen.add(f)}
  return end.u===u&&end.v===v&&!seen.size?null:{...end,seen}}
function dashTo(a,range){const end=path(a,range);if(!end)return null;root=.24;api.hero.st=0;glide={u:me.u,v:me.v,du:end.u-me.u,dv:end.v-me.v,t:0};play('dash');act.t=.07;pose();act.t=0;for(let j=1;j<=(low?2:4);j++){const q=j/5;ghost(me.u+(end.u-me.u)*q,me.v+(end.v-me.v)*q,'#ffb060',.16+q*.2)}return end}
function fire(i,du,dv,pw){const s=SKILL[i];if(cd[i]>0||flurry||busy>0||!api||isDown())return;land();cd[i]=s.cd;look(du,dv);const a=angle(),u=me.u,v=me.v;
  if(wk!=='cutter'){reach=pw??1;if(wx.sets[wk].fire(i,a,s)===false)cd[i]=.3;return}
  if(i===0){ // Slash: hits everything within reach, sweeping round from the side you aimed at
    const r=s.r*T;root=.24;play('slash',{w:.09});after(.09,()=>{swingBlade(a,5.6,.24);snd('swingBig');slashArc(u,v,a-2.2,5.6,r*1.08,.34,{big:true});slashArc(u,v,a-2.6,5.2,r*.8,.3,{color:'#ff4fd8',y:HAND-7,k:1.2});ring(u,v,r,'#2ff3ff',.3);glow(u,v,r*1.7,'#2ff3ff',.45,.55);flash(u,v,'#4ff6ff',19000,.34,260);
    for(let j=0;j<3;j++){const q=a+(j-1)*1.5;scorch(u+Math.cos(q)*r*.75,v+Math.sin(q)*r*.75,q+Math.PI/2,r*.9)}smoke(u+aim.u*r*.6,v+aim.v*r*.6,low?2:5,12);sparks(u+aim.u*r*.8,v+aim.v*r*.8,HAND,-aim.v,aim.u,16,['#2ff3ff','#fff'],1.1);
    for(const f of around(u,v,s.r))strike(f,s.dmg,true)})}
  else if(i===1){ // Dash Cut: through everything on the way. Clears clutter, never walls, always ends on open ground
    const end=path(a,s.range);if(!end){cd[i]=.3;return}const seen=end.seen;
    const len=Math.hypot(end.u-u,end.v-v);snd('swingBig');snd('zap');root=.22;swingBlade(a,2.6,.2);api.hero.st=0;glide={u,v,du:end.u-u,dv:end.v-v,t:0};play('dash');act.t=.07;pose();act.t=0;
    streak({u,v},end,'#2ff3ff',22,.42);streak({u,v},end,'#d8ffff',3,.3,HAND+1,1.3);streak({u:u-aim.v*7,v:v+aim.u*7},{u:end.u-aim.v*7,v:end.v+aim.u*7},'#ff4fd8',7,.5,HAND-9);
    for(let j=1;j<=(low?2:5);j++){const q=j/(low?3:6);ghost(u+(end.u-u)*q,v+(end.v-v)*q,j%2?'#2ff3ff':'#ff4fd8',.18+q*.25)}
    for(let j=0;j<3;j++){const q=(j+.5)/3;glow(u+(end.u-u)*q,v+(end.v-v)*q,46,'#2ff3ff',.5,.7)}scorch(u+(end.u-u)/2,v+(end.v-v)/2,a,len*1.05);
    flash((u+end.u)/2,(v+end.v)/2,'#4ff6ff',24000,.45,240);flash(end.u,end.v,'#ff6ae0',18000,.3);smoke(u,v,4,13);sparks(end.u,end.v,6,-aim.u,-aim.v,20,['#2ff3ff','#fff4dc'],1);jab(aim.u,aim.v,4);
    after(.08,()=>{for(const f of seen){f.slow=s.slow;slashArc(f.u,f.v,a+1.2,-2.4,22,.22,{color:'#ffffff'});strike(f,s.dmg,true)}})}
  else{ // Flurry: the street dims, the camera pushes in, then the hits land
    api.hero.st=0;flurry={t:0,caught:new Set(around(u,v,s.r)),hit:0,u,v,r:s.r*T,a,dmg:s.dmg};for(const f of flurry.caught){unwarn(f);f.shove=0}dimTo=.22;pushTo=1.3;play('slash',{w:START});snd('charge');say('FLURRY','#2ff3ff');ring(u,v,flurry.r,'#2ff3ff',.55,1.8)}}
// six quick cuts share 40% of the damage, the finisher lands the rest
const CUTS=6,START=.55,GAP=.11,END=START+CUTS*GAP+.22;
function flurryTick(dt){const F=flurry;F.t+=dt;
  if(F.hit<CUTS&&F.t>=START+F.hit*GAP){const i=F.hit++,list=[...F.caught].filter(f=>!f.dead),a=F.a+i*2.4,f=list[i%(list.length||1)],c=f||{u:F.u+Math.cos(a)*F.r*.6,v:F.v+Math.sin(a)*F.r*.6},col=i%2?'#ff4fd8':'#2ff3ff';
    const p={u:c.u-Math.cos(a)*46,v:c.v-Math.sin(a)*46},q={u:c.u+Math.cos(a)*46,v:c.v+Math.sin(a)*46};streak(p,q,col,13,.34,HAND+rnd(-9,9));streak(p,q,'#d8ffff',2,.22,HAND,1.3);ghost(q.u,q.v,col,.3);flash(c.u,c.v,col,26000,.16,200);glow(c.u,c.v,40,col,.3,.8);scorch(c.u,c.v,a,54);
    look(c.u-me.u,c.v-me.v);play('slash',{hold:GAP});swingBlade(angle(),(i%2?-1:1)*3,.1);snd('swing',0);for(const x of list)strike(x,F.dmg*.4/CUTS,false,x!==f);if(f){stop=.03}}
  if(F.hit>=CUTS&&!F.done&&F.t>=START+CUTS*GAP+.16){F.done=true;const{u,v,r}=F;dimTo=1;stop=.3;burst(u,v,110,true);snd('boom');snd('thud');snd('hitBig');snd('crack');jab(.3,1,22);swingBlade(F.a,TAU,.3);play('slash',{hold:.2});
    slashArc(u,v,F.a,TAU*1.1,r*1.15,.5,{big:true,k:1.15});slashArc(u,v,F.a+Math.PI,TAU,r*.85,.45,{color:'#ff4fd8',big:true,y:HAND-10});ring(u,v,r*1.45,'#bff6ff',.5,1.1);ring(u,v,r*1.1,'#ff4fd8',.6);glow(u,v,r*2.2,'#2ff3ff',.7,.55);flash(u,v,'#bffaff',24000,.55,380,70);flash(u-30,v+30,'#ff6ae0',14000,.45,300);
    sparks(u,v,HAND,1,0,60,['#2ff3ff','#ff5ad0','#fff'],1.5,TAU);smoke(u,v,14,24);for(let j=0;j<8;j++){const q=F.a+j*TAU/8;scorch(u+Math.cos(q)*r*.6,v+Math.sin(q)*r*.6,q,r*1.1)}
    const left=F.caught;flurry=null;for(const f of left)strike(f,F.dmg*.6,true,true);root=.2;pushTo=1;return}
  if(F.t>END){flurry=null;dimTo=1;pushTo=1}}
const sight=(a,b)=>{for(let i=1;i<20;i++){const u=a.u+(b.u-a.u)*i/20,v=a.v+(b.v-a.v)*i/20;if(api.M.buildings.some(k=>u>k.u0&&u<k.u1&&v>k.v0&&v<k.v1))return false}return true};
function attack(dt){if(!holding||flurry||busy>0||isDown())return;const f=nearest(7);if(!f)return;const d=dist(f,me),du=(f.u-me.u)/(d*T||1),dv=(f.v-me.v)/(d*T||1),reach=W.range+(f.heavy?.4:0),melee=wk==='cutter'||wk==='pipe';
  if(d>reach||!melee&&!sight(me,f)){if(api.hero.st)return;const o={u:me.u,v:me.v};slide(o,du*4*T*dt,dv*4*T*dt);api.hero.x=o.u-o.v;api.hero.y=(o.u+o.v)/2;look(du,dv);me.walk=.1;return}
  if(swing>0)return;if(!melee){const hit=Math.round((14+W.atk)*W.mult);swing=W.rate;look(du,dv);root=Math.max(root,.18);wx.sets[wk].basic(f,hit,angle());return}combo=clock-beat<W.rate+.7?(combo+1)%3:0;beat=clock;const big=combo===2,dir=combo===1?-1:1,n=(14+W.atk)*W.mult*[.85,.85,1.3][combo];swing=W.rate;look(du,dv);const w=big?.11:.06;root=Math.max(root,w+.1);play('slash',{w});after(w,()=>{
  const a=angle(),turn=dir*(big?3.6:2.6);if(wk==='pipe'){if(dist(f,me)<=reach+.7){wx.sets.pipe.melee(f,n,big,a,turn);snd(big?'swingBig':'swing');strike(f,n,big)}else{swingBlade(a,turn,.2);snd('swing')}return}swingBlade(a,turn,big?.25:.18);slashArc(me.u,me.v,a-turn/2,turn,W.range*T*(big?1.1:.92),big?.28:.2,{big,color:big?'#9ffcff':'#2ff3ff',tilt:big?0:dir*.18});
  flash(me.u+du*22,me.v+dv*22,'#4ff6ff',big?16000:8000,.16,170);if(big){glow(f.u,f.v,48,'#2ff3ff',.3,.7);scorch(f.u,f.v,a+1.3,46);smoke(f.u,f.v,2,11)}snd(big?'swingBig':'swing');if(dist(f,me)<=reach+.7)strike(f,n,big)})}

// ---------- controls: the game's buttons, where the game has them ----------
const toMap=(x,y)=>{const u=y+x/2,v=y-x/2,m=Math.hypot(u,v)||1;return[u/m,v/m]},inside=(e,el)=>{const r=el.getBoundingClientRect();return el.style.display!=='none'&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
function control(el,down,move,up){let id=null,cx,cy;el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();id=e.pointerId;try{el.setPointerCapture(id)}catch(x){}cx=e.clientX;cy=e.clientY;down()});el.addEventListener('pointermove',e=>{if(e.pointerId===id)move(e.clientX-cx,e.clientY-cy,e)});
  const end=(e,lost)=>{if(id===null||e&&e.pointerId!==id)return;id=null;up(lost,e)};el.addEventListener('pointerup',e=>end(e,false));el.addEventListener('pointercancel',e=>end(e,true));el.addEventListener('lostpointercapture',e=>end(e,true));addEventListener('blur',()=>end(null,true))}
control($('atk'),()=>holding=true,()=>{},()=>holding=false);
function quick(i){const s=SKILL[i],f=nearest(s.range||(s.r>2?s.r:2.5));if(f)return fire(i,f.u-me.u,f.v-me.v,s.range?Math.min(1,dist(f,me)/s.range):1);fire(i,aim.u,aim.v,1)}
[['a0',0],['a1',1],['a3',2]].forEach(([id,i])=>control($(id),()=>{if(cd[i]>0||!api)return;cast={i,on:false,du:aim.u,dv:aim.v};$('cancel').style.display='flex'},(x,y,e)=>{if(!cast||cast.i!==i)return;if(Math.hypot(x,y)>26){[cast.du,cast.dv]=toMap(x,y);cast.on=true;cast.pw=Math.min(1,(Math.hypot(x,y)-26)/60)}else cast.on=false;cast.off=inside(e,$('cancel'))},(lost,e)=>{if(!cast||cast.i!==i)return;const c=cast;cast=null;const off=lost||inside(e,$('cancel'));$('cancel').style.display='none';if(!off)c.on?fire(i,c.du,c.dv,c.pw):quick(i)}));
addEventListener('keydown',e=>{if(e.repeat||!api)return;const k=e.key.toLowerCase();if(k===' ')holding=true;else if(k==='1')quick(0);else if(k==='2')quick(1);else if(k==='4')quick(2)});addEventListener('keyup',e=>{if(e.key===' ')holding=false});

// ---------- the page ----------
let ov,og;
function reset(){land();act=null;pend=[];tasks=[];hopT=0;bladeOn=0;for(const f of foes)f.pull=0;root=hurt=busy=0;pose();cd.fill(0);flurry=null;cast=null;$('cancel').style.display='none';dim=dimTo=push=pushTo=1;hp=200;for(const f of foes){unwarn(f);place(f)}}
const quality=()=>{if(api)for(let i=0;i<api.pool.length;i++){const l=api.pool[i];l.visible=i<NRX.lamps;if(!l.visible){l.userData={};l.intensity=0}}lights.forEach((l,i)=>l.o.visible=i<(low?1:3));if(api)api.renderer.shadowMap.enabled=!low;if(api)api.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true});$('quality').textContent=low?'Effects: low':'Effects: high'};
const NRX=window.NRX={
  get low(){return low},get lamps(){return low?6:14},get dim(){return dim},
  // the hit freeze holds only the picture and effects (vis). Walking, cooldowns and enemy timers never stop, so it can't cost anyone time online
  time(dt){dt*=window.cutterSlow||1;vis=dt;if(stop>0){stop-=dt;vis=dt*.04}return dt},
  rooted:()=>!!flurry||root>0||isDown(),
  async ready(a){api=a;me=a.people[0];ov=$('ov');og=ov.getContext('2d');
    for(let i=0;i<3;i++){const o=new THREE.PointLight(0xffffff,0,230,1.6);a.scene.add(o);lights.push({o,t:1,life:0,power:0,left(){return this.life-this.t}})}
    sparkGeo=new THREE.BufferGeometry();sparkGeo.setAttribute('position',new THREE.BufferAttribute(sp.pos,3));sparkGeo.setAttribute('color',new THREE.BufferAttribute(sp.col,3));const pts=new THREE.Points(sparkGeo,new THREE.PointsMaterial({size:2,sizeAttenuation:false,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false;a.scene.add(pts);
    wx=weapons({T,HAND,TAU,rnd,hdr,add,live,flash,glow,ring,sparks,smoke,scorch,burst,streak,slashArc,strike,snd,jab,after,play,look,say,around,free,foes,unwarn,
      me:()=>me,api:()=>api,low:()=>low,clock:()=>clock,range:()=>W.range,task:f=>tasks.push(f),freeze:t=>stop=Math.max(stop,t),dim:v=>dimTo=v,root:t=>busy=root=Math.max(root,t),swing:swingBlade,dashTo,
      hop:(t,h)=>{hopT=hopLen=t;hopUp=h},spot:(a,range)=>{const d=range*T*Math.max(.2,reach);return{u:me.u+Math.cos(a)*d,v:me.v+Math.sin(a)*d}}});
    for(const key in NAMES){models[key]=wx.model(key);a.scene.add(models[key])}blade=models[wk];SHARED.add(wx.shared);
    a.mobs=await Promise.all(MOBS.map(m=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src='../look/mobs/'+m.id+'.png'})));
    for(const p of a.people)if(p.path){p.m.visible=p.s.visible=false;p.path=null}
    for(const[k,u,v]of SPOTS)foe(k,u,v);for(const f of foes)place(f);quality();const sheet=await new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src='courier_fight.png'});fm=a.stand(sheet,88,88,74);fm.visible=false;window.cutterDbg={foes,cd,me,equip,act:()=>act,hit:n=>hitHero(n,{u:me.u-20,v:me.v}),hp:()=>hp,go:(u,v)=>{api.hero.x=u-v;api.hero.y=(u+v)/2;me.u=u;me.v=v}};window.cutterReady=1},
  update(dt,real){if(!api||!foes.length)return;real*=window.cutterSlow||1;clock+=dt;const[u,v]=api.uv(api.hero.x,api.hero.y);me.u=u;me.v=v;
    swing-=dt;root-=dt;busy-=dt;lunge-=dt;hurt-=dt;for(let i=0;i<3;i++)cd[i]=Math.max(0,cd[i]-dt);
    if(api.hero.st&&!holding){const d=api.hero.dir,m=[[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]][d],l=Math.hypot(...m);aim.u=m[0]/l;aim.v=m[1]/l}
    attack(dt);
    if(glide){glide.t+=dt;const q=Math.min(1,glide.t/.15),e=1-(1-q)*(1-q);me.u=glide.u+glide.du*e;me.v=glide.v+glide.dv*e;api.hero.x=me.u-me.v;api.hero.y=(me.u+me.v)/2;if(q>=1){glide=null;smoke(me.u,me.v,3,11)}}
    for(let i=pend.length-1;i>=0;i--)if((pend[i].t-=dt)<=0)pend.splice(i,1)[0].fn();
    for(let i=tasks.length-1;i>=0;i--)if(tasks[i](stop>0?vis:dt))tasks.splice(i,1);
    if(flurry)flurryTick(real);
    // running kicks up a little dust
    if(api.hero.st===2&&!act&&!low&&(dust-=dt)<=0){dust=.24;smoke(me.u,me.v,1,6,'#6d6878')}for(const f of foes)foeTick(f,dt);
    // the courier leans into each cut; his picture stays the same eight directions
    me.walk-=dt;if(me.walk>0&&!api.hero.st)api.frame(me.m,9+(clock*11|0)%8,api.hero.dir,me.m.material.map.image.width/88,me.m.material.map.image.height/88);
    me.m.position.set(me.u,0,me.v);me.m.material.emissive.setRGB(hurt>0?.45:0,0,0);
    if(act){act.t+=flurry?real:isDown()?dt:vis;const moving=api.hero.st&&!flurry;if(moving&&(act.k==='hurt'&&act.t>.12||act.k==='slash'&&act.t>act.w+.12))act=null;else if(isDown()&&act.t>=DOWN){hp=200;say('Back on your feet','#9fe8ff')}}pose();
    if(hopT>0){hopT-=dt;const y=Math.sin(Math.PI*clamp(1-hopT/hopLen,0,1))*hopUp;if(fm?.visible)fm.position.y=y;me.m.position.y=y}
    if(bladeOn>0){bladeOn-=vis;const q=1-Math.max(0,bladeOn)/bladeTime,a=bladeFrom+bladeTurn*(1-Math.pow(1-q,3));blade.visible=true;blade.position.set(me.u,HAND+me.m.position.y,me.v);blade.rotation.y=-a}else blade.visible=false;
    for(const x of lights){x.t+=stop>0?vis:real;x.o.intensity=x.t<x.life?x.power*(1-x.t/x.life):0}
    for(let i=fxs.length-1;i>=0;i--){const e=fxs[i];e.t+=stop>0?vis:flurry?real:dt;const q=e.t/e.life;if(q>=1){api.scene.remove(e.mesh);e.mesh.traverse(o=>{if(o.material){o.material.userData.own?.dispose();o.material.dispose();if(o.geometry&&!SHARED.has(o.geometry)&&!o.isSprite)o.geometry.dispose()}});fxs.splice(i,1)}else e.step(q)}
    for(let i=0;i<SPARKS;i++){const s=sp.p[i];if(!s||s.a<=0){sp.pos[i*3+1]=-999;continue}s.a-=vis;s.u+=s.x*vis;s.v+=s.z*vis;s.w-=420*vis;s.y+=s.w*vis;if(s.y<1){s.y=1;s.w*=-.35;s.x*=.5;s.z*=.5}const k=Math.min(1,s.a*4);sp.pos.set([s.u,s.y,s.v],i*3);sp.col.set([s.c.r*k,s.c.g*k,s.c.b*k],i*3)}sparkGeo.attributes.position.needsUpdate=sparkGeo.attributes.color.needsUpdate=true;
    dim+=(dimTo-dim)*Math.min(1,real*(dimTo<dim?9:5));push+=(pushTo-push)*Math.min(1,real*(pushTo>push?6:4));
    for(const p of pops){p.a-=vis;p.z+=26*vis}for(let i=pops.length-1;i>=0;i--)if(pops[i].a<=0)pops.splice(i,1);if(note&&(note.a-=real)<=0)note=null},
  view(sx,sy,hero,cam){const z=cam.zoom!==push;if(z){cam.zoom=push;cam.updateProjectionMatrix()}const q=clamp((push-1)/.3,0,1);sx+=(hero.x-sx)*q;sy+=(hero.y-26-sy)*q;
    if(kick){const t=(performance.now()-kick.t)/1000;if(t>.28)kick=null;else{const w=kick.a*Math.exp(-Math.max(0,t)*13)*Math.cos(Math.max(0,t)*42);sx+=Math.round(kick.x*w);sy+=Math.round(kick.y*w)}}return[Math.round(sx),Math.round(sy)]},
  draw(cam){if(!og)return;const d=devicePixelRatio||1,w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(ov.width!==w||ov.height!==h){ov.width=w;ov.height=h}og.clearRect(0,0,w,h);const k=api.scale()*push;
    const c=$('c'),cw=parseFloat(c.style.width)*d,ch=parseFloat(c.style.height)*d,v3=new THREE.Vector3,at=(u,v,z=0)=>{v3.set(u,z*HK,v).project(cam);return[(v3.x+1)/2*cw,(1-v3.y)/2*ch]};
    for(const f of foes)if(!f.dead){const[x,y]=at(f.u,f.v,(f.h-4)*f.s+6),bw=(f.heavy?44:28)*k;og.fillStyle='#0b090e';og.fillRect(x-bw/2-k,y-k,bw+2*k,5*k);og.fillStyle='#d8483c';og.fillRect(x-bw/2,y,bw*f.hp/f.max,3*k)}
    if(cast){const col=cast.off?'#ff6a6a':'#9fe8ff',i=cast.i,s=SKILL[i],line=s.kind==='line'||s.kind==='dash',spot=s.kind==='area',R=(s.kind==='nova'?s.r:s.range)*T;og.strokeStyle=col+'aa';og.lineWidth=2*d;og.beginPath();for(let j=0;j<=40;j++){const a=j/40*TAU,[x,y]=at(me.u+Math.cos(a)*R,me.v+Math.sin(a)*R);j?og.lineTo(x,y):og.moveTo(x,y)}og.stroke();
      if(spot){const n=!cast.on&&nearest(s.range),d=R*(cast.on?Math.max(.2,cast.pw):1),cu=n?n.u:me.u+cast.du*d,cv=n?n.v:me.v+cast.dv*d;og.beginPath();for(let j=0;j<=32;j++){const a=j/32*TAU,[x,y]=at(cu+Math.cos(a)*s.r*T,cv+Math.sin(a)*s.r*T);j?og.lineTo(x,y):og.moveTo(x,y)}og.stroke()}
      if(cast.on&&!spot){const[x0,y0]=at(me.u,me.v),[x1,y1]=at(me.u+cast.du*R,me.v+cast.dv*R);og.lineCap='round';og.strokeStyle=col+(line?'66':'cc');og.lineWidth=line?18*k:3*d;og.beginPath();og.moveTo(x0,y0);og.lineTo(x1,y1);og.stroke()}}
    og.textAlign='center';og.lineJoin='round';const text=(t,x,y,col,size)=>{og.font=`800 ${size*d}px system-ui,sans-serif`;og.lineWidth=4*d;og.strokeStyle='#0b090e';og.strokeText(t,x,y);og.fillStyle=col;og.fillText(t,x,y)};
    for(const p of pops){const[x,y]=at(p.u,p.v,p.z);og.globalAlpha=Math.min(1,p.a*2.5);const b=Math.max(0,1-(.9-p.a)/.12);text(p.t,x,y,p.c,(p.big?21:15)*(1+b*(p.big?1.1:.6)));og.globalAlpha=1}
    if(note){og.globalAlpha=Math.min(1,note.a*2);text(note.t,w/2,h*.24,note.c,note.t==='FLURRY'?30:16);og.globalAlpha=1}
    $('hpfill').style.width=Math.max(0,hp/2)+'%';
    SKILL.forEach((s,j)=>{const e=$(['a0','a1','a3'][j]),c=cd[j],t=c>0?Math.ceil(c)+'':s.n;if(e.dataset.t!==t){e.dataset.t=t;e.innerHTML='<i></i><b></b>';e.lastChild.textContent=t}e.firstChild.style.background=c>0?`conic-gradient(#000c ${c/s.cd}turn,#0000 0)`:'none'})}};
const SHARED=new Set([PLANE,...BLADES.big,...BLADES.small]);
$('sound').textContent=loud?'Sound off':'Sound on';
$('quality').onclick=()=>{low=!low;quality()};$('sound').onclick=()=>{loud=!loud;setLoud(loud);$('sound').textContent=loud?'Sound off':'Sound on'};
function equip(key){reset();wk=key;W=WEAPONS[key];setSkills();swing=0;combo=0;for(const m of Object.values(models))m.visible=false;blade=models[key];$('wep').textContent='Weapon: '+NAMES[key];for(const id of['a0','a1','a3'])$(id).dataset.t=''}
$('wep').onclick=()=>{if(api&&wx){const k=Object.keys(NAMES);equip(k[(k.indexOf(wk)+1)%k.length])}};
$('zoom3').onclick=()=>{if(api)$('zoom3').textContent=api.zoom()?'Zoom out':'Zoom in'};$('again').onclick=reset;
