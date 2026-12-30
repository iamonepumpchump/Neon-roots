// The weapon in the courier's hand: its own picture, never part of the body, so any weapon works with any courier and any gear.
// grips.js says where the fist is in every picture. The weapon turns with weight, hangs on his back when nobody is fighting,
// and falls from his hand when he goes down
import * as THREE from 'three';
import{GRIPS}from'./grips.js';
const CELL=72,HK=Math.sqrt(2/3),D2=Math.PI/180;
// reach: from the fist to the tip. snap and damp: heavy ones lag and overshoot, light ones snap
const KIND={cutter:{reach:15,snap:2600,damp:78},pipe:{reach:28,snap:520,damp:21},pistol:{reach:15,snap:2400,damp:80},bow:{reach:12,snap:1500,damp:60},rod:{reach:24,snap:1100,damp:46},hook:{reach:19,snap:340,damp:13}},LONG=[1,.72,.45];
// the pipe has an elbow on the end: it points the way he swings from each facing
const ELBOW={pipe:[1,0,0,0,1,1,1,1]};
const wrap=a=>((a+180)%360+360)%360-180;
export function weaponRig({api,image,hdr,names,trail,dust,open}){
  const art={},fists=new Map,toCam=new THREE.Vector3();let now=null,color='#58d07a',ang=null,spin=0,hand=1,loose=null,shown=null,kick=0,last=null,turn=0,side=0;
  // steel and light are split, so the lit part can take the rarity colour and glow in the dark
  const waiting={},load=key=>waiting[key]||(waiting[key]=make(key).catch(e=>{delete waiting[key];throw e}));
  async function make(key){const img=await image('w_'+key+'.png'),W=img.width,H=img.height,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},a=mk(),b=mk(),q=a.getContext('2d',{willReadFrequently:true});q.drawImage(img,0,0);
    const S=q.getImageData(0,0,W,H),G=new ImageData(W,H);for(let i=0;i<S.data.length;i+=4){const r=S.data[i],g=S.data[i+1],l=S.data[i+2];if(S.data[i+3]&&g===0&&r===l&&r>100){const v=r>200?255:150;G.data.set([v,v,v,255],i);S.data[i+3]=0}}q.putImageData(S,0,0);b.getContext('2d').putImageData(G,0,0);
    const steel=api.stand(a,CELL,CELL,CELL/2),glow=api.stand(b,CELL,CELL,CELL/2),m=glow.material;m.color.set(0);m.emissiveMap=m.map;steel.visible=glow.visible=false;return art[key]={steel,glow}}
  const paint=()=>{for(const k in art)art[k].glow.material.emissive.copy(hdr(color,1.7))};
  function put(x,y,a,l,front,body,hop){const A=art[now];if(!A)return;const i=((Math.round(a/7.5)%48)+48)%48;for(const o of[A.steel,A.glow]){api.frame(o,i%16,l*3+(i>>4)+(ELBOW[now]?side*9:0),16,ELBOW[now]?18:9);o.position.set(body.u+x/2,y*HK+hop,body.v-x/2).addScaledVector(toCam,front?1.6:-1.6);o.visible=true}A.steel.material.emissive.copy(body.glow)}
  const hide=()=>{const A=art[now];if(A)A.steel.visible=A.glow.visible=false;for(const f of fists.values())f.visible=false};
  // his fingers, cut from the same picture and laid over the handle
  function fingers(sheet,px,py,x,y,body,hop,n=5){const o=n>>1;let f=fists.get(sheet);if(!f){f=api.stand(sheet,n,n,n/2);fists.set(sheet,f)}const t=f.material.map,{width:w,height:h}=sheet;t.repeat.set(n/w,n/h);t.offset.set((px-o)/w,1-(py+o+1)/h);f.position.set(body.u+(x+.5)/2,(y-.5)*HK+hop,body.v-(x+.5)/2).addScaledVector(toCam,2.4);f.material.emissive.copy(body.glow);f.visible=true}
  // two hands on the handle: every bit of skin near the grip goes over it
  const skins=new Map;function skinOf(sheet){let c=skins.get(sheet);if(!c){c=document.createElement('canvas');c.width=sheet.width;c.height=sheet.height;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(sheet,0,0);const S=q.getImageData(0,0,c.width,c.height),D=S.data;for(let i=0;i<D.length;i+=4)if(!(D[i]>140&&D[i]-D[i+2]>35&&D[i]-D[i+1]>22&&D[i+1]>80))D[i+3]=0;q.putImageData(S,0,0);skins.set(sheet,c)}return c}
  const table=(who,key,kind,i,d)=>{const G=GRIPS[names[who]][kind]?.[key]?.[d];return G&&G[Math.min(i,G.length-1)]};
  return{load,GRIPS,
    rarity(c){color=c;paint()},
    async equip(key){hide();loose=null;last=null;const mine=++turn;if(!key){now=null;return}await load(key);if(mine!==turn)return;hide();now=key;paint();hand=0;ang=null},
    kick(v){kick=v},
    // it leaves his hand and falls: bounces, turns, and lies on the street
    drop(du,dv){if(!shown||!now)return;const[x,y,a]=shown;loose={u:shown.u+x/2,v:shown.v-x/2,y:Math.max(6,y*HK),a,vu:du*70+75,vv:dv*70+75,vy:70+Math.random()*30,w:(Math.random()<.5?-1:1)*(now==='pipe'?420:680),n:0}},
    pickUp(){if(loose){loose=null;hand=0;ang=null}},
    lying:()=>!!loose,
    // where the end of the weapon is at the instant of the blow
    tip(who,key,i,d){const g=table(who,key,'fight',i,d);if(!g)return[0,40];const L=KIND[key].reach*LONG[g[3]],r=g[2]*D2;return[g[0]-48+Math.cos(r)*L,86-g[1]-Math.sin(r)*L]},
    // s: who, kind and i (which picture), dir, u v (his feet), lean and bob of his chest, ready (weapon in hand), sheet and where the picture starts on it
    update(dt,s){for(const f of fists.values())f.visible=false;if(!now)return;toCam.copy(api.cam.getWorldDirection(toCam)).negate();
      if(loose){const L=loose;L.vy-=620*dt;L.y+=L.vy*dt;if(open(L.u+L.vu*dt*3,L.v))L.u+=L.vu*dt;else L.vu*=-.4;if(open(L.u,L.v+L.vv*dt*3))L.v+=L.vv*dt;else L.vv*=-.4;L.a+=L.w*dt;if(L.y<2){L.y=2;if(L.vy<-40&&L.n<4){L.n++;L.vy*=-.42;L.vu*=.6;L.vv*=.6;L.w*=-.5;dust(L.u,L.v,L.n)}else{L.vy=0;L.vu*=.8;L.vv*=.8;L.w=0;const flat=Math.abs(wrap(L.a))<90?0:180;L.a+=wrap(flat-L.a)*Math.min(1,dt*14)}}
        const A=art[now];put(0,L.y/HK,L.a,L.y<8?1:0,1,{u:L.u,v:L.v,glow:s.glow},0);return}
      const g=table(s.who,now,s.kind,s.i,s.dir),st=GRIPS[names[s.who]].stow[now]?.[s.dir]?.[s.kind==='move'?s.i:0];if(!g||!st)return hide();side=ELBOW[now]?.[s.dir]||0;
      hand=Math.max(0,Math.min(1,hand+(s.ready?1:-1)*dt/.16));const e=hand*hand*(3-2*hand),K=KIND[now],stowed=hand<.5,t=stowed?st:g;
      let x=st[0]+(g[0]-st[0])*e,y=st[1]+(g[1]-st[1])*e;const goal=t[2];
      if(ang===null){ang=goal;spin=0}
      if(kick){spin+=kick*(Math.cos(goal*D2)<0?-1:1)*-1;kick=0}
      for(let h=dt;h>1e-5;){const q=Math.min(h,1/240);h-=q;spin+=(wrap(goal-ang)*K.snap*(stowed?1.5:1)-spin*K.damp*(stowed?2:1))*q;ang+=spin*q}
      const l=t[3],front=t[4],X=Math.round(x)-48+s.lean,Y=86-Math.round(y)+s.bob,body={u:s.u,v:s.v,glow:s.glow};put(X,Y,ang,l,front,body,s.hop);
      if(!stowed&&hand===1&&front)fingers(g[5]?skinOf(s.sheet):s.sheet,s.px+Math.round(x),s.py+Math.round(y),X,Y,body,s.hop,g[5]?11:5);
      shown=[X,Y,ang];shown.u=s.u;shown.v=s.v;
      // the trail comes off the blade itself, filled in between pictures
      const r=ang*D2,R=K.reach*LONG[l],at=q=>({u:s.u+(X+Math.cos(r)*R*q)/2,v:s.v-(X+Math.cos(r)*R*q)/2,y:(Y-Math.sin(r)*R*q)*HK+s.hop}),cut=[at(.62),at(1.08)];
      if(s.cutting&&last)trail(last,cut,color);last=s.cutting?cut:null},
    hide}}
