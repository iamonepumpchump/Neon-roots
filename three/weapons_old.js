// The other five weapons on the test page: what each one looks and hits like. The numbers come from the game
// (numbers.gen.js). cutter.js owns the courier, the enemies and the effects, and hands them in as K.
import * as THREE from 'three';
export default function weapons(K){
const{T,HAND,TAU,rnd,hdr,add,live,flash,glow,ring,sparks,smoke,scorch,burst,streak,slashArc,strike,snd,jab,after,task,play,look,say,freeze,dim,low,foes,around,free}=K;
const me=()=>K.me(),at=(u,v,d,a)=>({u:u+Math.cos(a)*d,v:v+Math.sin(a)*d}),tiles=(a,b)=>Math.hypot(a.u-b.u,a.v-b.v)/T,alive=()=>foes.filter(f=>!f.dead);
const wall=(u,v)=>K.api().M.buildings.some(b=>u>b.u0&&u<b.u1&&v>b.v0&&v<b.v1);

// ---------- what he holds ----------
const box=(g,len,w,x,col,glowK,y=0,z=0,h=w)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(len,h,w),new THREE.MeshBasicMaterial({color:glowK?hdr(col,glowK):col}));m.position.set(x+len/2,y,z);g.add(m);return m};
function model(key){const g=new THREE.Group();
  if(key==='cutter'){box(g,19,3.4,6,'#0b090e');box(g,17,1.8,7,'#c9c6d4');box(g,10,.8,13,'#8ffcff',2,1)}
  if(key==='pipe'){box(g,30,3.6,3,'#0b090e');box(g,28,2.4,4,'#8d93a3');box(g,6,5.4,27,'#0b090e');box(g,4,4,28,'#b9c0d0');box(g,7,3,4,'#8a5a3a');box(g,14,.7,10,'#ffb060',1.6,1.6)}
  if(key==='pistol'){box(g,13,4,5,'#0b090e',0,1,0,5);box(g,11,2.6,6,'#6b6f80',0,1.4,0,3);box(g,4,3,7,'#3a2a24',0,-2,0,5);box(g,2,1.6,17,'#ffce78',2.4,1.6)}
  if(key==='bow'){box(g,17,3,5,'#3a2a24');box(g,15,1.4,6,'#c9c6d4',0,1.6);box(g,2.4,20,17,'#0b090e',0,0,0,2.4);box(g,1.4,18,17.5,'#b08050',0,0,0,1.6);box(g,8,.9,16,'#9fe8ff',1.8,1.8)}
  if(key==='rod'){box(g,22,3,4,'#0b090e');box(g,19,1.8,5,'#4a5068');box(g,6,4.6,24,'#0b090e');box(g,5,3.4,24.5,'#7fd8ff',2.6);box(g,2,5,17,'#7fd8ff',1.8)}
  if(key==='hook'){for(let i=0;i<4;i++)box(g,3,i%2?3:1.2,6+i*3.4,'#aab0c0',0,0,0,i%2?1.2:3);box(g,7,2.4,20,'#c9c6d4');box(g,2.4,2.4,25,'#c9c6d4',0,0,4,2.4);box(g,6,2,20,'#ffce78',1.4,0,5)}
  g.visible=false;return g}

// ---------- shared pieces ----------
const SEG=new THREE.BoxGeometry(1,1,1),boxMat=(col,k)=>new THREE.MeshBasicMaterial({color:k?hdr(col,k):col,transparent:true});
// a jagged bolt that redraws itself while it lasts
function bolt(a,b,{color='#7fd8ff',life=.2,width=5,ya=HAND,yb=HAND,jit=13}={}){const N=low()?6:11,pos=new Float32Array((N+1)*6),ix=[];for(let i=0;i<N;i++){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}
  const G=new THREE.Group(),meshes=[[width,color,1.5],[width*.32,'#ffffff',1.6]].map(([w,c,h])=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos.slice(),3));g.setIndex(ix);const m=new THREE.Mesh(g,add({color:hdr(c,h)}));m.frustumCulled=false;m.userData.w=w;G.add(m);return m});
  let next=0;const draw=f=>{if(f>=next){next=f+.2;const dx=b.u-a.u,dz=b.v-a.v,L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L,pts=[];for(let i=0;i<=N;i++){const q=i/N,e=i&&i<N?rnd(-jit,jit):0,up=i&&i<N?rnd(-jit,jit)*.6:0;pts.push([a.u+dx*q+nx*e,ya+(yb-ya)*q+up,a.v+dz*q+nz*e])}
        for(const m of meshes){const p=m.geometry.attributes.position,w=m.userData.w/2;pts.forEach(([x,y,z],i)=>{p.setXYZ(i*2,x+nx*w,y+w*.7,z+nz*w);p.setXYZ(i*2+1,x-nx*w,y-w*.7,z-nz*w)});p.needsUpdate=true}}
      for(const m of meshes)m.material.opacity=f<.5?1:(1-f)*2};
  draw(0);live(G,life,draw)}
const skyBolt=(u,v,big)=>{bolt({u:u-40,v:v-40},{u,v},{ya:260,yb:4,width:big?11:7,jit:big?24:15,life:big?.32:.22});ring(u,v,big?46:28,'#bfefff',.25,1.3);glow(u,v,big?90:55,'#4fb8ff',.35,.8);flash(u,v,'#9fdcff',big?22000:15000,.22,230);sparks(u,v,6,1,0,big?18:9,['#e8fbff','#7fd8ff'],1.1,TAU);scorch(u,v,rnd(0,TAU),big?60:34)};
// a chain thrown out and drawn back, with a hook on the end. to() is asked every frame, so it follows what it caught
function chain(to,out=.09,hold=.1,back=.14,color='#ffce78'){const G=new THREE.Group(),links=[];for(let i=0;i<34;i++){const m=new THREE.Mesh(SEG,boxMat(i%2?'#aab0c0':'#6b6f80'));G.add(m);links.push(m)}const tip=new THREE.Mesh(SEG,boxMat(color,1.7)),barb=new THREE.Mesh(SEG,boxMat(color,1.7));G.add(tip,barb);const life=out+hold+back;
  const draw=f=>{const t=f*life,q=t<out?t/out:t<out+hold?1:1-(t-out-hold)/back,a=me(),b=to(),dx=b.u-a.u,dz=b.v-a.v,L=Math.hypot(dx,dz)*Math.max(0,q),ang=Math.atan2(dz,dx),n=Math.min(34,L/6|0),sag=(1-q)*14;
    links.forEach((m,i)=>{m.visible=i<n;if(i<n){const p=(i+1)/(n+1);m.position.set(a.u+Math.cos(ang)*L*p,HAND-Math.sin(p*Math.PI)*sag,a.v+Math.sin(ang)*L*p);m.rotation.y=-ang;m.scale.set(6.5,i%2?3.6:1.4,i%2?1.4:3.6)}});
    const eu=a.u+Math.cos(ang)*L,ev=a.v+Math.sin(ang)*L;tip.position.set(eu,HAND,ev);tip.rotation.y=-ang;tip.scale.set(9,3,3);barb.position.set(eu+Math.cos(ang+2.2)*5,HAND,ev+Math.sin(ang+2.2)*5);barb.rotation.y=-(ang+2.2);barb.scale.set(8,2.4,2.4)};
  draw(0);live(G,life,draw)}
// a nail: flies along, or stands stuck in the ground
function nail(u,v,y,ang,tip,len=16){const G=new THREE.Group(),a=new THREE.Mesh(SEG,boxMat('#d8dbe6')),b=new THREE.Mesh(SEG,boxMat('#9fe8ff',1.8));a.scale.set(len,2,2);b.scale.set(3,4,4);b.position.x=len/2;G.add(a,b);G.position.set(u,y,v);G.rotation.order='YZX';G.rotation.y=-ang;G.rotation.z=tip;return G}
const stuck=(u,v,ang,life=2.4)=>{const G=nail(u,v,6,ang,-1.1);live(G,life,f=>{for(const m of G.children)m.material.opacity=f<.7?1:(1-f)/.3})};
const casing=(u,v,a)=>{const m=new THREE.Mesh(SEG,boxMat('#ffce78',1.2)),s=a+2+rnd(-.4,.4),sp=rnd(30,60);m.scale.set(4,2,2);let y=HAND,vy=rnd(60,100),x=u,z=v,last=0;live(m,.9,f=>{const d=(f-last)*.9;last=f;vy-=380*d;y=Math.max(1,y+vy*d);if(y>1){x+=Math.cos(s)*sp*d;z+=Math.sin(s)*sp*d;m.rotation.x+=d*18}m.position.set(x,y,z);m.material.opacity=f<.7?1:(1-f)/.3})};
const muzzle=(u,v,a,big)=>{const p=at(u,v,22,a);burst(p.u,p.v,big?44:28,true);flash(p.u,p.v,'#ffc070',big?20000:11000,.12,190);smoke(p.u,p.v,big?3:1,8,'#8a8490');casing(u,v,a);jab(-Math.cos(a),-Math.sin(a),big?7:3.5)};
// something that flies in a straight line and hits what it passes. Stops at walls
function shot(a,range,{speed=900,dmg,pierce,color='#ffe2a0',width=4,len=34,slow=0,big=true,body,onEnd}){const from=me(),u0=from.u+Math.cos(a)*14,v0=from.v+Math.sin(a)*14,seen=new Set();let d=0;
  const G=body?body(u0,v0):null;if(G)live(G,range/speed+.05,()=>{const p=at(u0,v0,d,a);G.position.set(p.u,HAND,p.v)});
  task(dt=>{const step=speed*dt;for(let s=0;s<step;s+=6){d+=Math.min(6,step-s);const p=at(u0,v0,d,a);let stop=d>=range||wall(p.u,p.v);
      for(const f of alive())if(!seen.has(f)&&Math.hypot(f.u-p.u,f.v-p.v)<(f.heavy?24:15)){seen.add(f);strike(f,dmg,big);if(slow)f.slow=slow;if(!pierce)stop=true;break}
      if(stop){streak(at(u0,v0,Math.max(0,d-len*2),a),p,color,width,.16,HAND,1.2);sparks(p.u,p.v,HAND,-Math.cos(a),-Math.sin(a),6,['#fff4dc',color],.8);if(G){G.visible=false}onEnd&&onEnd(p,seen);return true}}
    const p=at(u0,v0,d,a);streak(at(u0,v0,Math.max(0,d-len),a),p,color,width,.07,HAND,1.3);return false})}
const stun=(f,t)=>{if(!f.dead){f.stun=Math.max(f.stun,f.heavy?t*.5:t);K.unwarn(f)}};
const pull=(f,gap=1.1)=>{if(!f.dead&&!f.heavy){f.shove=0;f.pull=gap*T;K.unwarn(f)}};
// cracks and flying rubble where something heavy lands
function quake(u,v,r,color){for(let j=0;j<(low()?5:9);j++){const q=j/9*TAU+rnd(-.3,.3),p=at(u,v,r*.55,q);scorch(p.u,p.v,q,r*rnd(.7,1.1));streak({u,v},at(u,v,r*rnd(.7,1.15),q),color,4,.3,3,1)}
  for(let i=0;i<(low()?6:16);i++){const m=new THREE.Mesh(SEG,boxMat(i%3?'#6d6878':'#4a4652')),q=rnd(0,TAU),sp=rnd(40,150),s=rnd(2,5);m.scale.set(s,s,s);let x=u,z=v,y=3,vy=rnd(90,210),last=0;live(m,.8,f=>{const d=(f-last)*.8;last=f;vy-=520*d;y=Math.max(1,y+vy*d);if(y>1){x+=Math.cos(q)*sp*d;z+=Math.sin(q)*sp*d;m.rotation.x+=d*9;m.rotation.z+=d*7}m.position.set(x,y,z);m.material.opacity=f<.6?1:(1-f)/.4})}
  ring(u,v,r,color,.35,1.3);ring(u,v,r*1.35,'#ffffff',.45,.8);smoke(u,v,low()?5:13,22,'#8a8290')}

// ---------- the weapons ----------
const PIPE={melee:(f,n,big,a,turn)=>{K.swing(a,turn,big?.26:.2);slashArc(me().u,me().v,a-turn/2,turn,K.range()*T*(big?1.12:.95),big?.3:.22,{big,color:'#ffb060',k:1.1});if(big){quake(f.u,f.v,26,'#ffb060');flash(f.u,f.v,'#ff9a40',18000,.2,180)}},
  fire(i,a,s){const{u,v}=me();
    if(i===0){const r=s.r*T;K.root(.36);play('slash',{w:.16});snd('charge');after(.16,()=>{K.swing(a,5.8,.26);snd('swingBig');snd('thud');slashArc(u,v,a-2.4,5.8,r*1.1,.38,{big:true,color:'#ff9a40',k:1.2});slashArc(u,v,a-2.8,5,r*.75,.3,{color:'#ffd9a0',y:HAND-9});quake(u,v,r*.8,'#ffb060');flash(u,v,'#ff9a40',20000,.3,250);for(const f of around(u,v,s.r))strike(f,s.dmg,true)})}
    else if(i===1){const end=K.dashTo(a,s.range,'#ffb060');if(!end)return false;K.swing(a,2.4,.2);snd('swingBig');snd('thud');streak({u,v},end,'#ffb060',26,.4,HAND-14,.9);for(let j=1;j<=4;j++){const p={u:u+(end.u-u)*j/4,v:v+(end.v-v)*j/4};after(.03*j,()=>{smoke(p.u,p.v,2,15,'#8a8290');scorch(p.u,p.v,a,34)})}
      after(.1,()=>{for(const f of end.seen){strike(f,s.dmg,true);f.slow=s.slow}ring(end.u,end.v,30,'#ffb060',.3)})}
    else{const r=s.r*T;K.root(1.05);play('slash',{w:.55});snd('charge');say('SMASH','#ffb060');dim(.4);K.hop(.55,34);K.swing(a,.001,.55);ring(u,v,r,'#ffb060',.55,1.1);after(.55,()=>{dim(1);K.swing(a+2,-4,.14);freeze(.3);snd('boom');snd('thud');snd('crack');snd('hitBig');jab(0,1,24);burst(u,v,130,true);quake(u,v,r,'#ffb060');quake(u,v,r*.55,'#fff0c8');glow(u,v,r*1.8,'#ff8a30',.7,.7);flash(u,v,'#ffc070',26000,.55,380,60);for(const f of around(u,v,s.r)){strike(f,s.dmg,true);stun(f,s.stun)}})}}};
const PISTOL={basic(f,n,a){play('slash',{w:0});K.swing(a,0,.18);muzzle(me().u,me().v,a);snd('gun',0);shot(a,Math.min(K.range()*T,tiles(me(),f)*T+30),{dmg:n,big:false,speed:1100,width:3})},
  fire(i,a,s){const{u,v}=me();
    if(i===0){K.root(.22);play('slash',{w:0,hold:.1});K.swing(a,0,.25);muzzle(u,v,a,true);snd('gun');snd('crack');shot(a,s.range*T,{dmg:s.dmg,slow:s.slow,speed:1200,width:8,len:60,color:'#ffce78'})}
    else if(i===1){const r=s.r*T;K.root(.3);play('slash',{w:.06,hold:.1});after(.06,()=>{K.swing(a,TAU,.2);snd('boom');snd('gun');freeze(.12);jab(0,1,14);for(let j=0;j<8;j++){const q=a+j*TAU/8,p=at(u,v,r*.55,q);burst(p.u,p.v,30,true);streak(at(u,v,12,q),at(u,v,r*1.1,q),'#ffb860',9,.18,HAND,1.2);casing(u,v,q)}ring(u,v,r,'#ffb860',.3);ring(u,v,r*.7,'#ffffff',.22);glow(u,v,r*1.6,'#ff9a30',.35,.7);flash(u,v,'#ffc070',22000,.28,260);smoke(u,v,low()?4:10,16);scorch(u,v,a,r*1.6);for(const f of around(u,v,s.r)){strike(f,s.dmg,true);stun(f,s.stun)}})}
    else{const N=10;K.root(.28+N*.075);play('slash',{w:.2,hold:N*.075});say('FULL CLIP','#ffce78');snd('charge');K.swing(a,0,.28+N*.075);for(let j=0;j<N;j++)after(.2+j*.075,()=>{const q=a+rnd(-.07,.07);play('slash',{w:0,hold:.1});muzzle(me().u,me().v,q,j===N-1);snd('gun',0);if(j===N-1){snd('boom');freeze(.2)}shot(q,s.range*T,{dmg:s.dmg/N,pierce:true,speed:1400,width:j===N-1?10:5,len:70,color:j%2?'#ff8a3a':'#ffe2a0'})})}}};
const NAIL=a=>(u,v)=>nail(u,v,HAND,a,0,20);
const BOW={basic(f,n,a){play('slash',{w:.1});K.swing(a,0,.3);snd('charge',0);after(.1,()=>{snd('swing');jab(-Math.cos(a),-Math.sin(a),2.5);shot(a,Math.min(K.range()*T,tiles(me(),f)*T+30),{dmg:n,big:false,speed:780,width:2.5,color:'#cfeeff',body:NAIL(a),onEnd:p=>stuck(p.u,p.v,a)})})},
  fire(i,a,s){const{u,v}=me();
    if(i<2){const pin=i===1,col=pin?'#7fb8ff':'#9ffff0';K.root(.4);play('slash',{w:.22,hold:.1});K.swing(a,0,.42);snd('charge');glow(u+Math.cos(a)*16,v+Math.sin(a)*16,22,col,.22,1);after(.22,()=>{snd('swing');snd('crack');freeze(.07);jab(-Math.cos(a),-Math.sin(a),8);flash(u,v,col,13000,.15,170);ring(u+Math.cos(a)*18,v+Math.sin(a)*18,20,col,.2);
      shot(a,s.range*T,{dmg:s.dmg,pierce:!pin,slow:s.slow||0,speed:pin?900:1250,width:pin?6:11,len:pin?46:110,color:col,body:(x,y)=>{const g=nail(x,y,HAND,a,0,pin?24:34);g.scale.setScalar(1.4);return g},
        onEnd:(p,seen)=>{stuck(p.u,p.v,a,3);if(pin)for(const f of seen){ring(f.u,f.v,24,col,.5);for(let j=0;j<3;j++){const q=j*TAU/3;stuck(f.u+Math.cos(q)*13,f.v+Math.sin(q)*13,q+Math.PI,s.slow)}}}})})}
    else{const c=K.spot(a,s.range),r=s.r*T,N=low()?22:48,TICKS=5;K.root(.6);play('slash',{w:.4,hold:.15});say('NAIL RAIN','#9fe8ff');snd('charge');K.swing(a,0,.55);dim(.45);ring(c.u,c.v,r,'#9fe8ff',.9,1.4);glow(c.u,c.v,r*1.2,'#2a7fff',1.8,.5);
      for(let j=0;j<N;j++)after(.4+j*1.1/N,()=>{const q=rnd(0,TAU),d=Math.sqrt(Math.random())*r,x=c.u+Math.cos(q)*d,z=c.v+Math.sin(q)*d,g=nail(x,z,230,0,-1.45,22);live(g,.16,f=>g.position.set(x-30*(1-f),6+224*(1-f),z-30*(1-f)));after(.16,()=>{stuck(x,z,rnd(-.5,.5),rnd(1.4,2.6));sparks(x,z,4,1,0,3,['#e8fbff','#9fe8ff'],.6,TAU);if(j%4===0){snd('hit',0);smoke(x,z,1,9);flash(x,z,'#9fdcff',9000,.14,150)}})});
      for(let k=0;k<TICKS;k++)after(.62+k*.24,()=>{const last=k===TICKS-1;for(const f of around(c.u,c.v,s.r)){strike(f,s.dmg/TICKS,last);if(!last)stun(f,.2)}jab(0,1,last?12:4);if(last){dim(1);snd('boom');freeze(.16);ring(c.u,c.v,r*1.2,'#e8fbff',.4)}})}}};
const near=(f,r,skip)=>alive().filter(o=>o!==f&&!skip.has(o)&&tiles(o,f)<=r).sort((a,b)=>tiles(a,f)-tiles(b,f))[0];
// an arc from the rod to the target, leaping on to whoever is beside them (the leap is for show)
function arc(f,width){bolt(me(),f,{width,ya:HAND+4});const seen=new Set([f]);let from=f;for(let i=0;i<2;i++){const o=near(from,2.2,seen);if(!o)break;seen.add(o);bolt(from,o,{width:width*.55});sparks(o.u,o.v,HAND,1,0,5,['#e8fbff','#7fd8ff'],.7,TAU);o.flash=.1;from=o}}
const ROD={basic(f,n,a){play('slash',{w:.05});K.swing(a,0,.25);after(.05,()=>{if(f.dead)return;snd('zap');arc(f,6);flash(f.u,f.v,'#7fd8ff',12000,.15,170);strike(f,n,false)})},
  fire(i,a,s){const{u,v}=me(),r=s.r*T;
    if(i===0){const c=K.spot(a,s.range);K.root(.34);play('slash',{w:.16,hold:.1});K.swing(a,0,.36);snd('charge');ring(c.u,c.v,r,'#7fd8ff',.2,1.2);bolt(me(),c,{width:2.5,life:.16,ya:HAND+4,yb:8});after(.18,()=>{snd('boom');snd('zap');freeze(.14);jab(0,1,12);skyBolt(c.u,c.v,true);ring(c.u,c.v,r,'#bfefff',.3);for(const f of around(c.u,c.v,s.r)){bolt(c,f,{width:4,ya:8});strike(f,s.dmg,true);stun(f,s.stun)}})}
    else if(i===1){K.root(.3);play('slash',{w:.1,hold:.1});after(.1,()=>{snd('zap');snd('swingBig');jab(0,1,8);ring(u,v,r,'#7fd8ff',.4,1.6);flash(u,v,'#7fd8ff',18000,.3,260);for(const f of around(u,v,s.r)){bolt({u,v},f,{width:6,life:.3});strike(f,s.dmg,true);f.slow=s.slow}
      // the floor keeps crackling while they are slowed
      for(let j=0;j<(low()?6:14);j++)after(j*(low()?.47:.2),()=>{const q=rnd(0,TAU),p=at(u,v,rnd(.2,1)*r,q);bolt(p,at(p.u,p.v,rnd(20,44),rnd(0,TAU)),{width:3,ya:4,yb:4,jit:7,life:.16});glow(p.u,p.v,22,'#3a9fff',.2,.7)});ring(u,v,r,'#3a7fbf',2.8,.6)})}
    else{K.root(1.5);play('slash',{w:.6,hold:.8});say('SURGE','#7fd8ff');snd('charge');dim(.18);K.swing(a,0,1.5);for(let j=0;j<8;j++)after(j*.07,()=>{const q=rnd(0,TAU),p=at(u,v,rnd(50,90),q);bolt(p,{u,v},{width:3,ya:rnd(0,60),yb:HAND,life:.14})});
      for(let j=0;j<(low()?7:14);j++)after(.6+j*.05,()=>{const q=j*2.4,p=at(u,v,r*Math.sqrt((j+.5)/14),q);skyBolt(p.u,p.v,j%5===0);if(j%2)snd('zap',0);jab(rnd(-1,1),rnd(-1,1),7)});
      after(1.3,()=>{dim(1);freeze(.3);snd('boom');snd('thud');snd('zap');jab(0,1,22);ring(u,v,r,'#e8fbff',.55,1.4);glow(u,v,r*1.7,'#4fb8ff',.7,.5);flash(u,v,'#cfefff',24000,.55,400,80);for(const f of around(u,v,s.r)){bolt({u,v},f,{width:8,life:.34});skyBolt(f.u,f.v,true);strike(f,s.dmg,true);stun(f,s.stun)}})}}};
const HOOK={basic(f,n,a){play('slash',{w:.05,hold:.08});const end={u:f.u,v:f.v};chain(()=>f.dead?end:f,.09,.04,.13);snd('swing');after(.09,()=>{if(f.dead)return;snd('metal');strike(f,n,false);f.shove=0})},
  fire(i,a,s){const{u,v}=me(),r=s.r*T;
    if(i===0){K.root(.55);play('slash',{w:.14,hold:.25});snd('swingBig');const got=around(u,v,s.r),aims=got.length?got.map(f=>()=>f):[0,1,2,3,4].map(j=>()=>at(u,v,r,a+j*TAU/5));for(const to of aims)chain(to,.14,.16,.2);ring(u,v,r,'#ffce78',.3,.8);
      after(.15,()=>{snd('metal');freeze(.08);for(const f of got){strike(f,s.dmg,false);pull(f)}});after(.32,()=>{jab(0,1,12);ring(u,v,34,'#ffce78',.3,1.5);smoke(u,v,low()?3:8,15)})}
    else if(i===1){K.root(.5);play('slash',{w:.06,hold:.36});snd('swingBig');for(const k of[0,Math.PI])chain(()=>at(me().u,me().v,r,a+k+K.clock()*17),.08,.3,.08,k?'#ff9a6a':'#ffce78');slashArc(u,v,a,TAU*1.9,r,.45,{big:true,color:'#ffce78',k:1});slashArc(u,v,a+Math.PI,TAU*1.9,r,.45,{color:'#ff7a4a',y:HAND-6});
      after(.2,()=>{snd('metal');ring(u,v,r,'#ffce78',.3);flash(u,v,'#ffc070',16000,.3,240);jab(0,1,11);for(const f of around(u,v,s.r))strike(f,s.dmg,true)});after(.34,()=>{snd('swing');smoke(u,v,low()?3:9,14)})}
    else{K.root(1.35);play('slash',{w:.3,hold:.8});say('REEL IN','#ffce78');snd('charge');dim(.25);const got=around(u,v,s.r),aims=got.length?got.map(f=>()=>f):Array.from({length:8},(_,j)=>()=>at(u,v,r,j*TAU/8));
      for(const to of aims)chain(to,.3,.5,.28);ring(u,v,r,'#ffce78',.5,1.1);for(const f of got){stun(f,1.4);after(.3,()=>{if(!f.dead){burst(f.u,f.v,30);snd('metal',0)}})}
      after(.62,()=>{snd('swingBig');snd('charge');for(const f of got)pull(f,.9)});
      after(1.05,()=>{dim(1);freeze(.3);snd('boom');snd('thud');snd('crack');snd('hitBig');jab(0,1,22);burst(u,v,110,true);quake(u,v,2.2*T,'#ffce78');glow(u,v,3.4*T,'#ff9a30',.6,.7);flash(u,v,'#ffd9a0',24000,.5,340,60);for(const f of got){strike(f,s.dmg,true);stun(f,s.stun)}})}}};
return{model,shared:SEG,sets:{pipe:PIPE,pistol:PISTOL,bow:BOW,rod:ROD,hook:HOOK}}}
