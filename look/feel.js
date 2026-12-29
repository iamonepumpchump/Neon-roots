// ===== FEEL ===== everything here only changes how fights look and sound, never the numbers
let sfx=null,loud=true;try{loud=localStorage.getItem('nrsound')!=='off'}catch(e){}
// sounds are made in code: no files to load. "ambient" lets your own music keep playing on an iPhone
function wake(){if(!loud)return;try{if(!sfx){if(navigator.audioSession)navigator.audioSession.type='ambient';const C=new(window.AudioContext||window.webkitAudioContext)();sfx=rig(C)}if(sfx.C.state!=='running')sfx.C.resume()}catch(e){}}
function rig(C){const out=C.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=6;out.attack.value=.002;out.release.value=.12;const vol=C.createGain();vol.gain.value=1.3;out.connect(vol);vol.connect(C.destination);
 const n=C.createBuffer(1,C.sampleRate*.5|0,C.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return{C,out,noise:n,last:{}}}
function tone(S,t,type,f0,f1,len,v){const o=S.C.createOscillator(),a=S.C.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+len);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(a);a.connect(S.out);o.start(t);o.stop(t+len+.02)}
function hiss(S,t,type,f0,f1,len,v,q=1){const o=S.C.createBufferSource(),b=S.C.createBiquadFilter(),a=S.C.createGain();o.buffer=S.noise;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+len);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(b);b.connect(a);a.connect(S.out);o.start(t,Math.random()*.2);o.stop(t+len+.02)}
const VOICES={
 charge:(S,t)=>{tone(S,t,'sawtooth',70,240,.9,.22);tone(S,t,'sine',45,120,1,.5)},
 swing:(S,t,r)=>hiss(S,t,'bandpass',700*r,2400*r,.12,1.5,.8),
 swingBig:(S,t,r)=>hiss(S,t,'bandpass',350*r,1700*r,.18,1.9,.7),
 hit:(S,t,r)=>{tone(S,t,'sine',190*r,55,.11,.9);hiss(S,t,'lowpass',2600*r,300,.07,.7);hiss(S,t,'highpass',3000,5000,.025,.35)},
 hitBig:(S,t,r)=>{tone(S,t,'sine',150*r,34,.24,1.1);tone(S,t,'triangle',90*r,40,.12,.6);hiss(S,t,'lowpass',3600*r,200,.14,.95);hiss(S,t,'highpass',2500,6000,.04,.5)},
 metal:(S,t,r)=>{tone(S,t,'square',540*r,430*r,.1,.1);tone(S,t,'triangle',1310*r,1180*r,.16,.16);tone(S,t,'sine',170*r,60,.09,.7);hiss(S,t,'highpass',3500,6500,.05,.4)},
 down:(S,t,r)=>{tone(S,t,'sine',120*r,30,.34,1);hiss(S,t,'lowpass',1800,120,.26,.7);hiss(S,t+.16,'lowpass',700,120,.12,.55)},
 boom:(S,t)=>{tone(S,t,'sine',100,24,.5,1.2);hiss(S,t,'lowpass',4200,90,.42,1)},
 gun:(S,t,r)=>{hiss(S,t,'lowpass',5200*r,400,.09,.8);tone(S,t,'square',320*r,70,.06,.25)},
 zap:(S,t,r)=>{tone(S,t,'sawtooth',900*r,180,.12,.3);hiss(S,t,'bandpass',3200,900,.09,.25,2)},
 hurt:(S,t,r)=>{tone(S,t,'sine',130*r,42,.17,.9);hiss(S,t,'lowpass',900,150,.12,.6)},
 miss:(S,t,r)=>hiss(S,t,'bandpass',1800*r,900,.09,1.3,.9),
 grab:(S,t)=>{tone(S,t,'triangle',620,640,.06,.18);tone(S,t+.06,'triangle',930,960,.09,.18)},
 heal:(S,t)=>{tone(S,t,'sine',420,440,.18,.2);tone(S,t+.09,'sine',630,660,.26,.2)}};
function snd(k,gap=.03){if(!loud||!sfx||sfx.C.state!=='running')return;const t=sfx.C.currentTime;if(t-(sfx.last[k]||-9)<gap)return;sfx.last[k]=t;VOICES[k](sfx,t,.92+Math.random()*.16)}
for(const n of['pointerdown','touchend','keydown'])addEventListener(n,wake,true);document.addEventListener('visibilitychange',()=>{if(sfx)document.hidden?sfx.C.suspend():wake()});
const soundLabel=()=>$('sound').textContent=loud?'Sound off':'Sound on';soundLabel();$('sound').onclick=()=>{loud=!loud;try{localStorage.setItem('nrsound',loud?'on':'off')}catch(e){}if(loud)wake();else if(sfx)sfx.C.suspend();soundLabel()};
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
// camera kick: jumps along the hit, then springs back
let kick=null;const jab=(du,dv,amp)=>{if(kick&&performance.now()-kick.t<90&&kick.a>amp)return;const x=du-dv,y=(du+dv)/2,m=Math.hypot(x,y)||1;kick={x:x/m,y:y/m,a:amp,t:performance.now()}};
function camKick(now){if(!kick)return[0,0];const t=(now-kick.t)/1000;if(t>.28||t<0&&t<-1){kick=null;return[0,0]}const w=kick.a*Math.exp(-Math.max(0,t)*13)*Math.cos(Math.max(0,t)*42);return[Math.round(kick.x*w),Math.round(kick.y*w)]}
// bits that fly off a hit and bounce
let bits=[];const MATTER={flesh:['#6b7a5a','#3f4a38','#a89a7c','#2c2a30'],metal:['#ffce78','#c06a3a','#8d8d99','#fff4dc'],dust:['#8b8390','#5e5866']};
function spray(u,v,z,du,dv,n,kind,pow=1){const c=MATTER[kind];for(let i=0;i<n&&bits.length<140;i++){const a=(Math.random()-.5)*1.9,s=(50+Math.random()*130)*pow,x=du*Math.cos(a)-dv*Math.sin(a),y=du*Math.sin(a)+dv*Math.cos(a);bits.push({u,v,z:z+Math.random()*12-6,x:x*s,y:y*s,w:(30+Math.random()*110)*pow,a:.35+Math.random()*.4,c:c[Math.random()*c.length|0],s:Math.random()<.3?3:2})}}
function fly(dt){for(const b of bits){b.a-=dt;b.u+=b.x*dt;b.v+=b.y*dt;b.w-=420*dt;b.z+=b.w*dt;if(b.z<0){b.z=0;b.w*=-.35;b.x*=.5;b.y*=.5}}bits=bits.filter(b=>b.a>0)}
function drawBits(cx,cy){for(const b of bits){const x=X(b.u,b.v)-cx|0,y=Y(b.u,b.v)-b.z-cy|0;g.globalAlpha=Math.min(1,b.a*5);g.fillStyle=b.c;g.fillRect(x,y,b.s,b.s);if(night){eg.globalAlpha=Math.min(.6,b.a*3);eg.fillStyle=b.c;eg.fillRect(x,y,b.s,b.s);eg.globalAlpha=1}}g.globalAlpha=1}
// the weapon in the hero's hands while swinging. Three-hit chain: left, right, then a big overhead
const BLADE={pipe:[23,'#9a97a6','#d8d6e2'],cutter:[13,'#c9c6d4','#ffffff'],rod:[25,'#5a7fa6','#9fe8ff'],hook:[27,'#8a7a66','#d8b98a']},SWING=.2;
function drawSwing(x,y,front){if(!(P.lunge>0)||!P.sw)return;const id=info(sack.eq.weapon).id,b=BLADE[id];if(!b)return;const[t,dir,big]=P.sw,q=Math.max(0,Math.min(1,1-P.lunge/(big?SWING*1.25:SWING))),e=1-Math.pow(1-q,3),sweep=big?3.3:2.6,a=t+dir*(-sweep/2+sweep*e),behindHero=Math.sin(a)<-.15;if(front===behindHero)return;
 const L=b[0]*(big?1.15:1),hx=x+Math.cos(a)*7,hy=y-31+Math.sin(a)*4;for(const c of night?[g,eg]:[g]){if(c===eg)c.globalAlpha=.55;for(const[w,col,s,n]of[[5,'#0b090e',0,1],[3,b[1],1,0],[1,b[2],L*.45,1]]){c.fillStyle=col;for(let r=s;r<=L-(w===5?0:1);r++)c.fillRect(Math.round(hx+Math.cos(a)*r-w/2),Math.round(hy+Math.sin(a)*r*.75-w/2-(n&&w===1?1:0)),w,w)}c.globalAlpha=1}}
// filled sweep behind the weapon
function crescent(p,at,k){const[u,v,a,b,r,dir,big]=p.arc,f=Math.max(0,p.a/p.m),q=1-f,[x,y]=at(u,v,28),t=Math.atan2((a+b)/2,a-b),R=r*T*(big?1.25:1.08)*k,sw=big?3.3:2.6,e=1-Math.pow(1-Math.min(1,q*1.5),3),t1=t+dir*(-sw/2+sw*e),t0=t+dir*(-sw/2+sw*Math.max(0,e-.75));og.save();og.translate(x,y);og.scale(1,.66);og.fillStyle=big?'#ffd98a':'#fff4dc';const N=9,ox=-Math.cos(t)*R*.18,oy=-Math.sin(t)*R*.18;for(let i=0;i<N;i++){const a0=t0+(t1-t0)*i/N,a1=t0+(t1-t0)*(i+1.06)/N,w=(i+1)/N,In=R*(1-(big?.38:.28)*w);og.globalAlpha=Math.min(1,f*1.6)*.62*w*w;og.beginPath();og.arc(0,0,R,a0,a1,dir<0);og.arc(ox*w,oy*w,In,a1,a0,dir>0);og.closePath();og.fill()}og.globalAlpha=Math.min(1,f*1.6)*.9;og.lineWidth=(big?3:2)*k;og.strokeStyle='#fff';og.beginPath();og.arc(0,0,R,t0+(t1-t0)*.45,t1,dir<0);og.stroke();og.restore();og.globalAlpha=1}
