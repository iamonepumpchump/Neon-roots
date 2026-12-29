// sound for the fight test only. Hearing is centred on the courier, not the camera
import{createEngine,place}from'./audio.js';
let E=null,look=null,amb=null;const raw={},bufs={},lastAt={};
const PRIO={'junk-wind-slam':6,'junk-wind-charge':6,'crusher-wind':5,'punk-wind':5,'junk-enter':5,'junk-slam':5,'junk-phase':5,hurt:4,down:6,boom:4,'ult-end':4,fuse:4,loot:3,cut:3,cutm:3,cutbig:3};
const VOL={'punk-step':.6,'crusher-step':.8,ring:.7};
const DUCK=['boom','ult-end','junk-slam','junk-enter','junk-phase'];
async function decode(){for(const[n,list]of Object.entries(raw)){if(bufs[n])continue;bufs[n]=(await Promise.all(list.map(a=>a.byteLength?new Promise(ok=>E.C.decodeAudioData(a,ok,()=>ok(null))):null))).filter(Boolean)}}
function ambience(){if(amb||!bufs.ambience?.length||!look().loud)return;amb=E.C.createBufferSource();amb.buffer=bufs.ambience[0];amb.loop=true;amb.loopStart=.06;amb.loopEnd=amb.buffer.duration-.06;amb.connect(E.bus.ambience);amb.start()}
export function stopSounds(){E?.stopAll()}
export async function startSound(ctx){look=ctx;
  let list={};  const get=(u,o)=>fetch(u,o).then(r=>r.ok?r:Promise.reject()),load=async()=>{try{list=await(await get('sounds/fight/list.json',{cache:'no-cache'})).json()}catch(e){return}
    await Promise.all(Object.entries(list).map(async([n,k])=>raw[n]=await Promise.all(Array.from({length:k},(_,i)=>get(`sounds/fight/${n}-${i}.mp3?1`).then(r=>r.arrayBuffer()).catch(()=>new ArrayBuffer(0))))));
    if(E){await decode();ambience()}};
  const wake=()=>{if(!look().loud)return;if(!E){E=createEngine();E.volume('ambience',.55);E.room('street');decode().then(ambience)}E.wake();ambience()};
  addEventListener('pointerdown',wake,true);addEventListener('touchend',wake,true);addEventListener('keydown',wake,true);
  addEventListener('click',()=>{if(look().loud)return wake();if(!E)return;E.stopAll();if(amb){amb.stop();amb=null}E.C.suspend()});
  document.addEventListener('visibilitychange',()=>{if(E)document.hidden?E.C.suspend():look().loud&&E.wake()});
  window.soundDbg={played:{},engine:()=>E,bufs};
  await load()}
export function sound(name,src,{rate=1,delay=0,gap=.04}={}){
  if(!E||!bufs[name]?.length)return null;const now=E.C.currentTime;
  if(name in lastAt&&now-lastAt[name]<gap)return null;
  let at=null;if(src){const{me,T,blocked}=look(),du=(src.u-me.u)/T,dv=(src.v-me.v)/T;
    at=place({x:0,y:0},{x:du-dv,y:(du+dv)/2});
    for(let i=1;i<12;i++)if(blocked(me.u+(src.u-me.u)*i/12,me.v+(src.v-me.v)*i/12)){at.gain*=.45;at.cut=Math.min(at.cut,650);break}}
  const v=E.play(name,bufs[name],{at,rate,delay,priority:PRIO[name]??1,vol:VOL[name]??1,ducks:DUCK.includes(name)});
  if(v){lastAt[name]=now;window.soundDbg.played[name]=(window.soundDbg.played[name]||0)+1}return v||null}
