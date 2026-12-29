import{createEngine,render,measure,place,ROOMS,BUSES}from'./audio.js';
import{VOICES}from'./sound_old.js';
const $=id=>document.getElementById(id),el=(t,o={},p)=>{const e=Object.assign(document.createElement(t),o);p&&p.append(e);return e};
const GROUPS=[
 ['Cutter and hits',[['charge','Charge up'],['swing','Swing'],['swingBig','Big swing'],['miss','Miss'],['hit','Hit'],['crack','Hit crack'],['hitBig','Big hit'],['thud','Heavy thud'],['metal','Hit on metal']],'blade draw, ultimate build-up and ending, hits by material, wall slam, guard broken, dash, dodge'],
 ['Other weapons',[['gun','Gunshot'],['zap','Shock']],'pipe, nail bow, chain hook, blade, maul, spear, rifle, shotgun, reload, empty'],
 ['Getting hurt',[['hurt','You get hurt'],['down','Body goes down']],'low health heartbeat, going down, waking in Uptown'],
 ['Explosions and walls',[['boom','Explosion']],'breach charge, thermite, EMP, debris, ear ringing, walls breaking'],
 ['Enemies and bosses',[['warn','Boss warning']],'enemy voices and steps, machines, 12 bosses'],
 ['Items',[['grab','Pick up'],['heal','Heal']],'loot by rarity, gold, trading, crafting, doors, keycards, quests, level up, buttons'],
 ['Places and music',[],'district ambience, rain, footsteps, freighter, bases, music']];
const UI=['grab','heal'],DUCKS=['boom'],PRIO={warn:5,hurt:4,boom:3,hitBig:2,thud:2,gun:2};
const LABEL={},bufs={};let E=null;
const marks=(()=>{try{return JSON.parse(localStorage.getItem('nrmarks'))||{}}catch{return{}}})();
const ready=(async()=>{for(const[,items]of GROUPS)for(const[k]of items){bufs[k]=[];for(const r of[1,.94,1.06,.97])bufs[k].push(await render(VOICES[k],r))}})();
function engine(){if(!E){E=createEngine();for(const k of BUSES)E.volume(k,+$('v-'+k).value);E.room($('room').value)}E.wake();return E}
function play(k,at){const e=engine();if(bufs[k])e.play(k,bufs[k],{bus:UI.includes(k)?'interface':'effects',priority:PRIO[k]||1,at,ducks:DUCKS.includes(k)})}
addEventListener('pointerdown',engine,true);addEventListener('touchend',engine,true);
document.addEventListener('visibilitychange',()=>{if(E)document.hidden?E.C.suspend():E.wake()});
for(const k of BUSES){const l=el('label',{},$('vols'));el('span',{textContent:k[0].toUpperCase()+k.slice(1)},l);
 const i=el('input',{type:'range',id:'v-'+k,min:0,max:1.5,step:.05,value:1},l);i.oninput=()=>E&&E.volume(k,+i.value)}
for(const n in ROOMS)el('option',{value:n,textContent:'Room: '+n},$('room'));$('room').onchange=()=>E&&E.room($('room').value);
// plain test tones, not game sounds: they let you try the music and ambience sliders before those exist
const tones={};
function testTone(id,bus,freq,after){const e=engine(),C=e.C,t=C.currentTime;
 if(tones[id]){const{o,g,timer}=tones[id];clearTimeout(timer);g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.008);o.stop(t+.06);delete tones[id];return}
 const o=C.createOscillator(),g=C.createGain();o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.03);o.connect(g);g.connect(e.bus[bus]);o.start();
 tones[id]={o,g,timer:after&&setTimeout(after,900)}}
$('duck').onclick=()=>testTone('music','music',523,()=>play('boom'));
$('amb').onclick=()=>testTone('amb','ambience',330);
ready.then(()=>{for(const[title,items,todo]of GROUPS){el('h2',{textContent:title},$('list'));
 for(const[k,name]of items){LABEL[k]=name;const c=el('div',{className:'card'},$('list'));
  el('button',{className:'big',textContent:'▶ '+name},c).onclick=()=>play(k);
  const row=el('div',{className:'marks'},c);
  for(const m of['Keep','Change','Redo']){const b=el('button',{textContent:m,className:marks[k]===m?'on':''},row);b.dataset.m=m;
   b.onclick=()=>{marks[k]=m;try{localStorage.setItem('nrmarks',JSON.stringify(marks))}catch{}for(const x of row.children)x.className=x===b?'on':''}}
  const s=measure(bufs[k][0]);window.__stats=window.__stats||{};window.__stats[k]=s;
  el('small',{textContent:`${s.seconds.toFixed(2)} s · loudness ${s.loud.toFixed(0)} dB · peak ${s.peak.toFixed(0)} dB · ${s.clip?'too hot (would clip without the limiter)':'no clipping'} · main pitch ${s.pitch.toFixed(0)} Hz · ${s.phone.toFixed(0)}% a phone speaker can play`},c)}
 el('p',{className:'todo',textContent:'Not made yet: '+todo},$('list'))}window.__ready=true});
$('copy').onclick=async()=>{const t=Object.keys(LABEL).map(k=>LABEL[k]+': '+(marks[k]||'not marked')).join('\n');
 try{await navigator.clipboard.writeText(t);$('copy').textContent='Copied. Paste it to me.'}catch{prompt('Copy this',t)}};
// walking test: 32 by 32 tiles, 20 px each
const me={x:16,y:20},walls=[{x:6,y:12,w:9,h:1},{x:21,y:8,w:1,h:11}];
const SRC=[{k:'gun',n:'gun',x:5,y:7,every:1.3},{k:'metal',n:'metal',x:27,y:12,every:1.7},{k:'warn',n:'warning',x:16,y:4,every:4},{k:'boom',n:'explosion',x:27,y:28,every:6}];
const cv=$('map'),g=cv.getContext('2d');let on=false;
function draw(){const now=performance.now();g.clearRect(0,0,640,640);g.fillStyle='#4a4460';for(const w of walls)g.fillRect(w.x*20,w.y*20,w.w*20,w.h*20);
 g.font='20px system-ui';g.textAlign='center';
 for(const s of SRC){const a=(now-(s.hit||-1e4))/500;if(a<1){g.strokeStyle=`rgba(255,58,192,${1-a})`;g.lineWidth=4;g.beginPath();g.arc(s.x*20,s.y*20,14+a*50,0,7);g.stroke()}
  g.fillStyle='#ff3ac0';g.beginPath();g.arc(s.x*20,s.y*20,10,0,7);g.fill();g.fillStyle='#e8e4f0';g.fillText(s.n,s.x*20,s.y*20+34)}
 g.fillStyle='#2ff3ff';g.beginPath();g.arc(me.x*20,me.y*20,14,0,7);g.fill();requestAnimationFrame(draw)}
function info(){$('where').textContent=SRC.map(s=>{const p=place(me,s,walls);return`${s.n}: ${p.d.toFixed(0)} steps ${p.pan<-.15?'left':p.pan>.15?'right':'middle'}${p.wall?', behind a wall':''}`}).join(' · ')}
function move(ev){const r=cv.getBoundingClientRect();me.x=Math.max(0,Math.min(32,(ev.clientX-r.left)/r.width*32));me.y=Math.max(0,Math.min(32,(ev.clientY-r.top)/r.height*32));info()}
cv.onpointerdown=ev=>{cv.setPointerCapture(ev.pointerId);move(ev)};cv.onpointermove=ev=>{if(ev.buttons)move(ev)};
setInterval(()=>{if(!on||document.hidden)return;const t=performance.now()/1000;for(const s of SRC)if(t>=(s.next||0)){s.next=t+s.every;s.hit=performance.now();play(s.k,place(me,s,walls))}},100);
$('walk').onclick=()=>{on=!on;engine();$('walk').textContent=on?'Stop the sounds':'Start the sounds'};
info();draw();
