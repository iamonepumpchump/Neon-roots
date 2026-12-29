// Neon Roots sound engine. Not used by the live game yet.
// A recipe is (S,t,r): S={C,out,noise}, t=start time, r=pitch. Each sound is rendered once into a few buffers, then played from them.
export const BUSES=['master','effects','ambience','music','interface'];
export const ROOMS={street:{len:.35,wet:.55},'card room':{len:.18,wet:1.8},warehouse:{len:1.8,wet:.85},'open harbor':{len:1.1,wet:.35},subway:{len:2.4,wet:1}};
const MAX=16,RATE=44100;
const noiseBuf=C=>{const n=C.createBuffer(1,C.sampleRate*.5|0,C.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return n};
export async function render(recipe,r=1,secs=2.5){
  const C=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,RATE*secs,RATE);
  recipe({C,out:C.destination,noise:noiseBuf(C)},0,r);
  const b=await C.startRendering(),d=b.getChannelData(0);
  let end=d.length-1;while(end>0&&Math.abs(d[end])<.003)end--;
  const len=Math.min(d.length,end+RATE*.02|0),fade=Math.min(len,220);
  const out=C.createBuffer(1,Math.max(1,len),RATE),o=out.getChannelData(0);o.set(d.subarray(0,o.length));
  for(let i=0;i<fade;i++)o[o.length-1-i]*=i/fade;            // short fade so nothing clicks
  return out}
export function measure(buf){
  const d=buf.getChannelData(0),sr=buf.sampleRate;let peak=0,sum=0,clip=0;
  for(const v of d){const a=Math.abs(v);if(a>peak)peak=a;sum+=v*v;if(a>=.999)clip++}
  const N=Math.min(d.length,sr*.25|0);let best=0,pitch=0,low=0,all=0;
  for(let f=30;f<8000;f*=1.06){const k=2*Math.cos(2*Math.PI*f/sr);let a=0,b=0;for(let i=0;i<N;i++){const c=d[i]+k*a-b;b=a;a=c}
    const p=a*a+b*b-k*a*b,e=p*f;all+=e;if(f<200)low+=e;if(p>best){best=p;pitch=f}}
  const db=x=>20*Math.log10(x||1e-6);
  return{seconds:d.length/sr,peak:db(peak),loud:db(Math.sqrt(sum/d.length)),clip,pitch,phone:all?100*(1-low/all):0}}
// where a sound sits for the listener (the character, never the camera). x to the right, y down the screen, in tiles
export function place(me,src,walls=[]){
  const dx=src.x-me.x,dy=src.y-me.y,d=Math.hypot(dx,dy),wall=walls.some(w=>crosses(me,src,w));
  let gain=d>30?0:1/(1+(d/7)**2),cut=Math.max(900,18000*Math.exp(-d/11));
  if(wall){gain*=.45;cut=Math.min(cut,650)}
  return{d,wall,gain,cut,pan:Math.max(-1,Math.min(1,dx/9))*.85}}
function crosses(a,b,w){ // segment against a rectangle {x,y,w,h}
  let t0=0,t1=1;const dx=b.x-a.x,dy=b.y-a.y;
  for(const[p,q]of[[-dx,a.x-w.x],[dx,w.x+w.w-a.x],[-dy,a.y-w.y],[dy,w.y+w.h-a.y]]){
    if(p===0){if(q<0)return false;continue}const t=q/p;if(p<0){if(t>t1)return false;if(t>t0)t0=t}else{if(t<t0)return false;if(t<t1)t1=t}}
  return true}
export function createEngine(){
  const C=new(window.AudioContext||window.webkitAudioContext)();
  const limit=C.createDynamicsCompressor();limit.threshold.value=-10;limit.knee.value=4;limit.ratio.value=12;limit.attack.value=.002;limit.release.value=.14;const out=C.createGain();out.gain.value=.7;limit.connect(out);out.connect(C.destination);
  const bus={};bus.master=C.createGain();bus.master.connect(limit);
  for(const k of BUSES.slice(1)){bus[k]=C.createGain();bus[k].connect(bus.master)}
  const duckers={};for(const k of['ambience','music']){duckers[k]=C.createGain();bus[k].disconnect();bus[k].connect(duckers[k]);duckers[k].connect(bus.master)}
  const verb=C.createConvolver(),wet=C.createGain();verb.connect(wet);wet.connect(bus.effects);
  let swap=0;
  function room(name){const set=()=>{const{len,wet:w}=ROOMS[name],n=C.sampleRate*len|0,b=C.createBuffer(2,n,C.sampleRate);
    for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}verb.buffer=b;wet.gain.setTargetAtTime(w,C.currentTime,.02)};
    clearTimeout(swap);if(!verb.buffer)set();else{wet.gain.setTargetAtTime(0,C.currentTime,.012);swap=setTimeout(set,70)}}
  room('street');
  let live=[];const lastPick={};
  function duck(depth=.3,hold=.5){const t=C.currentTime;for(const g of Object.values(duckers)){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(depth,t,.02);g.gain.setTargetAtTime(1,t+hold,.3)}}
  function play(name,bufs,{bus:to='effects',priority=1,at=null,vol=1,ducks=false,rate=1,delay=0}={}){
    if(at&&at.gain<=.01)return false;
    if(C.state!=='running'){const asked=performance.now();if(!at)C.resume().then(()=>{if(C.state==='running'&&performance.now()-asked<250)play(name,bufs,{bus:to,priority,at,vol,ducks,rate,delay})});return false}   // first tap on a phone
    if(live.length>=MAX){const low=live.reduce((a,b)=>b.priority<a.priority?b:a);if(low.priority>priority)return false;low.stop()}
    let i=Math.random()*bufs.length|0;if(bufs.length>1&&i===lastPick[name])i=(i+1)%bufs.length;lastPick[name]=i;
    const s=C.createBufferSource(),g=C.createGain(),t=C.currentTime;s.buffer=bufs[i];s.playbackRate.value=rate*(.96+Math.random()*.08);
    g.gain.value=vol*(.9+Math.random()*.2)*(at?at.gain:1);let tail=s;
    if(at){const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=at.cut;tail.connect(f);tail=f;
      if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=at.pan;tail.connect(p);tail=p}}
    tail.connect(g);g.connect(bus[to]);if(to==='effects')g.connect(verb);
    const v={priority,stop(){live=live.filter(x=>x!==v);g.gain.setTargetAtTime(0,C.currentTime,.008);s.stop(C.currentTime+.04)}};
    live.push(v);s.onended=()=>{live=live.filter(x=>x!==v);g.disconnect()};s.start(t+delay);
    if(ducks)duck();return v}
  return{C,bus,play,room,duck,stopAll(){for(const v of[...live])v.stop()},count:()=>live.length,
    volume(k,v){bus[k].gain.setTargetAtTime(v,C.currentTime,.03)},
    wake(){try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}if(C.state!=='running')C.resume()}}}
