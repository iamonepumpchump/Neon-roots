// Step 3 of the playable game: harvesting, the bag, refining and crafting. No drawing files needed: icons are drawn here.
// Everything he owns is one saved record (nrplay1bag), written in one go, so closing the game half way can't lose or copy anything.
import*as THREE from'three';
import{makeWork}from'./work.js';
import{makeFolk,SELL,PARTS,SCAN,SCAN_MS}from'./folk.js';
const $=i=>document.getElementById(i),T=28,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R=Math.random,int=(a,b)=>a+Math.floor(R()*(b-a+1));
// ---------- materials. w: weight, z: where it comes from ----------
export const MAT={
  scrap:{n:'Scrap',w:.5,z:'robots, cars and trash piles'},steel:{n:'Pressed steel',w:2,z:'the scrap mountain, Home Block'},armor:{n:'Armor plate',w:2,z:'big robots and guard dogs, Home Block'},
  motor:{n:'Motor',w:2,z:'big robots and guard dogs, Home Block'},rotor:{n:'Rotor',w:.5,z:'scrap drones, Home Block'},cell:{n:'Power cell',w:1,z:'the Junk King and Tower Core'},chips:{n:'Chips',w:.2,z:'scrap drones and cars'},wire:{n:'Wiring',w:.3,z:'cars, guard dogs and the van bot'},
  rare:{n:'Elite servo',w:1,z:'elites, Home Block'},core:{n:'Boss core',w:4,z:'bosses'},
  brass:{n:'Ship brass',w:2,z:'the half-sunk ship, Old Docks'},fish:{n:'Fish',w:.5,z:'fishing spots, Old Docks'},food:{n:'Cut fish',w:.3,z:'the fish processor, Old Docks',ref:1},
  plate:{n:'Metal plate',w:.8,z:'refining scrap or armor plates',ref:1},part:{n:'Working component',w:.8,z:'refining rotors, motors or power cells',ref:1},circuit:{n:'Circuit',w:.3,z:'refining chips or wiring',ref:1},
  parcel:{n:'Parcel',w:6,z:'whoever gave it to you'},proof:{n:'Bounty proof',w:1,z:'the one you are hunting'},band:{n:'Bandage',w:.3,z:'the Uptown shop'},pack:{n:'Energy pack',w:.3,z:'the Uptown shop'}};
// ---------- what credits buy (he said yes, Dec 30). Only green gear: blue and up, cores and rare parts must be earned ----------
const PRICE={band:10,pack:15,ramen:20,shoes:120,gloves:150,hood:150,vest:200,cutter:250,pistol:300,hook:350,bow:375,rod:375},BAGS=[60,80,100],BAGCOST=[0,500,1500];
// the live game's approved numbers: how much, how long to use, how long it works for
const MED={band:{much:.35,time:3,over:6,c:'#8ff0b0'},pack:{much:.5,time:2.5,over:5,c:'#5ab4ff'}};
// raw things count for more or less when refined: two points of raw make one refined piece
const REF={plate:{from:{scrap:1,armor:4},best:'home',n:'Metal plates',where:'Home Block'},part:{from:{rotor:2,motor:5,cell:4},best:'alleys',n:'Working components',where:'the Alleys'},circuit:{from:{chips:1,wire:1},best:'market',n:'Circuits',where:'Night Market'},food:{from:{fish:1},best:'docks',n:'Cut fish',where:'Old Docks'}};
const RATE=(kind,zone,focus)=>zone===REF[kind].best?(focus?.54:.37):.15;
// ---------- what each robot gives ----------
export const ROBOT={dog:{n:'Guard dog',t:2.6,g:{armor:[1,2],motor:[0,1],wire:[2,3],scrap:[3,4]}},drone:{n:'Scrap drone',t:2.2,g:{chips:[2,3],rotor:[1,2],scrap:[4,5]}},crusher:{n:'Crusher loader',t:4,g:{armor:[2,3],motor:[1,2],scrap:[4,6],rare:[0,1]}},giant:{n:'Scrap giant',t:4,g:{scrap:[10,14],armor:[2,3],rare:[0,1]}},
  van:{n:'Armoured van bot',t:4,g:{motor:[2,3],wire:[5,7],scrap:[3,5],rare:[0,1]}},junk:{n:'Junk King',t:5,g:{core:[1,1],scrap:[16,22],armor:[3,5],motor:[2,3],cell:[2,3]}},
  titan:{n:'Harbor Titan',t:5,g:{core:[1,1],brass:[3,5],armor:[3,5],motor:[2,3],scrap:[10,14]}},leviathan:{n:'Rust Leviathan',t:5,g:{core:[1,1],brass:[4,6],wire:[5,8],cell:[2,3],scrap:[10,14]}}};
const SPOT={car:{n:'Wrecked car',t:2.6,wait:300,g:{scrap:[3,5],wire:[2,3],chips:[0,2]}},trash:{n:'Scrap pile',t:1.8,wait:180,g:{scrap:[2,4],chips:[0,1]}},truck:{n:'Supply truck',t:4,wait:1,g:{steel:[2,4],plate:[6,9],part:[2,4],circuit:[2,4],band:[2,2],pack:[1,2],rare:[0,1]}},desk:{n:'Desk',t:1.6,wait:1e9,g:{chips:[1,3],wire:[1,3],circuit:[0,1],band:[0,1]}},locker:{n:'Locker',t:2.2,wait:1e9,g:{armor:[1,2],part:[0,2],plate:[2,4],band:[0,1],pack:[0,1]}},safe:{n:'Evidence safe',t:3.4,wait:1e9,g:{rare:[2,3],circuit:[3,5],part:[2,4],steel:[3,5]}},rack:{n:'Weapon rack',t:3.2,wait:1e9,g:{steel:[3,5],part:[3,4],armor:[2,3],rare:[1,2],pack:[1,1]}},bunk:{n:'Hidden stash',t:2,wait:1e9,g:{rare:[1,1],circuit:[2,3],band:[1,2],chips:[2,4]}},gear:{n:'Gear crate',t:2.8,wait:1e9,g:{plate:[3,6],part:[1,2],steel:[1,2],pack:[0,1],rare:[0,1]}},mountain:{n:'Scrap mountain',t:3.6,wait:90,g:{steel:[2,3],scrap:[4,6]}},
  // Old Docks (test numbers): the wreck is the only steady place for ship brass
  wreck:{n:'Half-sunk ship',t:3.6,wait:90,g:{brass:[2,3],scrap:[3,5]}},fish:{n:'Fishing spot',verb:'Hold to fish',t:3,wait:120,g:{fish:[1,3],scrap:[0,2],brass:[0,1]}},cargo:{n:'Cargo crate',t:2.8,wait:600,g:{plate:[1,3],part:[0,2],brass:[0,1],band:[0,1],pack:[0,1]}}};
// ---------- things to make. sh: shields when green ----------
export const GEAR={
  cutters:{n:'Scrap Cutters',slot:'tool',d:'Harvest 30% faster',c:{scrap:4,rotor:1}},power:{n:'Power Cutters',slot:'tool',d:'Harvest 55% faster, and a better chance of extra parts',c:{plate:20,part:8,steel:10}},
  vest:{n:'Street Vest',slot:'chest',c:{plate:10,rotor:3}},shoes:{n:'Street Boots',slot:'boots',c:{plate:3}},hood:{n:'Street Hood',slot:'head',c:{plate:6,circuit:8}},gloves:{n:'Work Gloves',slot:'gloves',c:{plate:6,part:4}},
  pipe:{n:'Street Pipe',slot:'weapon',c:{plate:2}},cutter:{n:'Box Cutter',slot:'weapon',c:{plate:10,rotor:4}},pistol:{n:'Scrap Pistol',slot:'weapon',c:{plate:14,part:6}},hook:{n:'Chain Hook',slot:'weapon',c:{plate:16,part:6,steel:6}},bow:{n:'Nail Bow',slot:'weapon',c:{plate:14,part:9,steel:4}},rod:{n:'Shock Rod',slot:'weapon',c:{plate:10,circuit:16,part:6}},
  riot:{n:'Riot Vest',slot:'chest',sh:2.5,set:'riot',c:{plate:40,part:15,steel:20,rare:4}},
  rhelm:{n:'Riot Helmet',slot:'head',sh:2,set:'riot',c:{plate:20,part:8,steel:10,rare:2}},rgloves:{n:'Riot Gauntlets',slot:'gloves',sh:2,set:'riot',c:{plate:20,part:8,steel:10,rare:2}},rboots:{n:'Riot Boots',slot:'boots',sh:2,set:'riot',c:{plate:20,part:8,steel:10,rare:2}}};
// wearing part of a set. Test numbers
const SETS={riot:{n:'Riot set',d:'2 pieces: 10% more health. 4 pieces: 20%',hp:[.1,.2]}};
// ---------- mods. One of each kind in a piece, and a piece's colour sets how many it holds. two/four: how many worn pieces carry it. Test numbers ----------
export const MODS={range:{n:'Range',d:'Your weapon\'s abilities reach 30% further',only:'weapon',c:{circuit:6,rotor:4}},clock:{n:'Overclock',d:'On 2 pieces: abilities come back 10% faster. On 4: 25%',c:{circuit:8,cell:2}},bulwark:{n:'Bulwark',d:'On 2 pieces: 10% more health. On 4: 25%',c:{circuit:4,steel:6}}};
const HOLDS=[1,2,4,4];
const RAR=[['Green','#58d07a'],['Blue','#4f9bff'],['Purple','#c07bff'],['Gold','#ffc93c']],SH=[1.5,2.5,3.5,4.5],UP=[null,{plate:30,circuit:15,part:14},{plate:50,steel:20,part:40,circuit:30,rare:3},{core:3,rare:8,steel:55,plate:100,part:120,circuit:80}];
const SLOTS={weapon:'Weapon',head:'Head',chest:'Chest',gloves:'Gloves',boots:'Boots',tool:'Tool'};
const FOCUS=100;
// ---------- small drawn icons, 16 by 16 ----------
const ICON={},P=(...r)=>q=>{for(const[c,...b]of r){q.fillStyle=c;for(let i=0;i<b.length;i+=4)q.fillRect(b[i],b[i+1],b[i+2],b[i+3])}},K='#0b090e';
const DRAW={scrap:P([K,2,6,12,8,5,3,7,5],['#8a6a50',3,7,6,6,6,4,5,4],['#b98a5e',4,8,3,2,7,5,2,2],['#6d7280',9,8,4,5],['#a4acba',10,9,2,2]),steel:P([K,1,5,14,8],['#5f6c80',2,6,12,6],['#a9b8cc',2,6,12,2],['#3d4658',5,8,1,4,10,8,1,4]),
  armor:P([K,3,1,10,14],['#c08a2e',4,2,8,12],['#ffce78',4,2,8,2,4,2,2,9],[K,6,6,1,1,10,6,1,1,6,11,1,1,10,11,1,1]),motor:P([K,1,4,11,9,11,6,4,5],['#6d7280',2,5,9,7],['#a4acba',2,5,9,2],['#d0673a',4,5,2,7],['#d8d8dc',12,7,2,3]),rotor:P([K,6,6,4,4,0,6,7,3,9,7,7,3,6,0,3,7,7,9,3,7],['#a4acba',1,7,5,1,10,8,5,1,7,1,1,5,8,10,1,5],['#ff9a3a',7,7,2,2]),
  cell:P([K,4,1,8,14],['#2b3a4a',5,3,6,11],['#2ff3ff',6,5,4,7],['#c9ffff',6,5,1,7],['#a4acba',6,2,4,1]),chips:P([K,2,2,12,12],['#1f6b52',3,3,10,10],['#8ff0b0',5,5,6,6],['#0e3a2c',6,6,4,4],['#ffce78',3,5,1,1,3,8,1,1,3,11,1,1,12,5,1,1,12,8,1,1,12,11,1,1]),
  wire:P([K,1,3,14,10],['#d0403a',2,4,12,2],['#ffc93c',2,7,12,2],['#4f9bff',2,10,12,2],['#a4acba',2,4,1,8,13,4,1,8]),rare:P([K,3,2,10,12],['#7a4ab0',4,3,8,10],['#c07bff',5,4,3,3,8,9,3,3],['#f0dcff',5,4,1,1]),core:P([K,3,1,10,14,1,3,14,10],['#a03020',4,2,8,12,2,4,12,8],['#ff7a3a',5,4,6,8],['#ffe9b8',7,6,2,4]),
  plate:P([K,2,3,12,4,1,7,12,4,3,11,12,3],['#c4cede',3,4,10,2,2,8,10,2,4,12,10,1],['#7e8a9e',3,5,10,1,2,9,10,1]),part:P([K,5,1,6,14,1,5,14,6,3,3,10,10],['#ff9a3a',6,2,4,12,2,6,12,4,4,4,8,8],['#ffd29a',4,4,3,2],[K,6,6,4,4]),circuit:P([K,1,3,14,10],['#2a5bb0',2,4,12,8],['#9fe0ff',4,6,3,1,7,6,1,3,8,8,4,1,4,10,5,1],['#ffce78',11,5,2,2]),
  band:P([K,1,4,14,8],['#d8d2c4',2,5,12,6],['#fff',2,5,12,2],['#c8453a',7,5,2,6,5,7,6,2]),pack:P([K,4,1,8,14],['#2a5bb0',5,3,6,11],['#5ab4ff',5,3,2,11],['#fff',8,4,2,4,6,7,4,2,7,9,2,3]),ramen:P([K,1,6,14,5,3,11,10,3],['#c8453a',2,8,12,2,4,10,8,3],['#ffe08a',2,6,12,2],['#fff',4,6,3,1],['#8a5a30',9,1,1,6,11,1,1,6],['#d8d2e6',4,2,1,2,6,3,1,2]),bag:P([K,3,3,10,12,5,1,6,3],['#5d6270',4,4,8,10],['#8d95a8',4,4,8,3],['#c08a2e',6,9,4,3]),
  parcel:P([K,2,4,12,10],['#a8794c',3,5,10,8],['#c9995e',3,5,10,2],['#4a3b34',7,5,2,8,3,8,10,1]),proof:P([K,3,1,10,14],['#d8c9a4',4,2,8,12],['#8a3a30',6,4,4,4],['#4a3b34',5,9,6,1,5,11,4,1],['#c8453a',9,10,3,3]),
  m_range:P([K,2,2,12,12],['#1d4a5c',3,3,10,10],['#2ff3ff',4,7,7,2,9,5,2,6,11,7,1,2]),m_clock:P([K,2,2,12,12],['#5a3a12',3,3,10,10],['#ffc93c',8,4,2,4,6,7,4,2,6,8,2,4]),m_bulwark:P([K,2,2,12,12],['#3a2450',3,3,10,10],['#c07bff',5,4,6,5,6,9,4,2,7,11,2,1]),
  brass:P([K,1,5,14,8],['#b8862e',2,6,12,6],['#ffd76a',2,6,12,2],['#7a5a1c',5,8,1,4,10,8,1,4]),fish:P([K,2,5,9,7,10,4,5,9],['#5f8fa8',3,6,7,5,11,5,3,7],['#b8dcea',3,6,7,2],[K,4,8,1,1],['#ff9a6a',9,8,1,2]),food:P([K,1,6,14,7],['#e8896a',2,7,12,5],['#ffd2b8',2,7,12,1,5,8,1,4,9,8,1,4]),
  coin:P([K,4,2,8,12,2,4,12,8],['#ffc93c',5,3,6,10,3,5,10,6],['#fff0b8',5,4,2,3])};
function icon(k,s=28){if(!ICON[k]){const c=document.createElement('canvas');c.width=c.height=16;(DRAW[k]||DRAW.scrap)(c.getContext('2d'));ICON[k]=c.toDataURL()}return`<img src="${ICON[k]}" style="width:${s}px;height:${s}px;image-rendering:pixelated;vertical-align:middle">`}
const pic=(k,s)=>GEAR[k]?`<img src="${WPIC[k]?`w_${k}.png`:''}" hidden>`:icon(k,s),WPIC={};

// ---------- the record ----------
const today=()=>new Date().toDateString(),count=b=>Object.values(b).reduce((a,n)=>a+n,0),weigh=b=>Object.entries(b).reduce((a,[k,n])=>a+MAT[k].w*n,0),kg=n=>Math.round(n*10)/10;
export function makeLoot({extra,dark,net,store,F,me,zone,map,clock,setMarker,marker,saveAll}){
  const D=Object.assign({bag:{},stash:{},own:[],on:{},xp:0,credits:0,focus:FOCUS,day:today(),goal:0,drops:[],spots:{}},store('nrplay1bag')||{});
  if(!D.own.some(g=>g.k==='pipe')){D.own.push({id:1,k:'pipe',r:0});if(!D.on.weapon)D.on.weapon=1}
  const save=()=>store('nrplay1bag',D);
  const cap=()=>BAGS[D.cap||0],room=k=>Math.max(0,Math.floor((cap()-weigh(D.bag)+1e-6)/MAT[k].w)),add=(b,k,n)=>{b[k]=(b[k]||0)+n;if(b[k]<=0)delete b[k]},have=k=>(D.bag[k]||0)+(D.stash[k]||0);
  const level=()=>{let l=1,x=D.xp;while(l<15&&x>=l*30){x-=l*30;l++}return[l,x,l*30]},worn=s=>D.own.find(g=>g.id===D.on[s]),toolCut=()=>({cutters:.3,power:.55}[worn('tool')?.k]||0);
  const rar=g=>g.r||0,shields=g=>GEAR[g.k].slot==='tool'?0:SH[rar(g)]+((GEAR[g.k].sh||1.5)-1.5),maxSh=()=>Math.round(5*Object.keys(SLOTS).reduce((a,s)=>a+(worn(s)?shields(worn(s)):0),0));
  // what the worn set and mods add up to
  const slots=g=>GEAR[g.k].slot==='tool'?0:HOLDS[rar(g)],fits=(g,m)=>GEAR[g.k].slot!=='tool'&&(!MODS[m].only||MODS[m].only===GEAR[g.k].slot),wornAll=()=>Object.keys(SLOTS).map(worn).filter(Boolean);
  const withMod=m=>wornAll().filter(g=>(g.mods||[]).includes(m)).length,setN=k=>wornAll().filter(g=>GEAR[g.k].set===k).length,step24=(n,a,b)=>n>=4?b:n>=2?a:0;
  const mods=()=>({reach:withMod('range')?1.3:1,wait:1-step24(withMod('clock'),.1,.25)}),maxHp=()=>Math.round(200*(1+step24(setN('riot'),...SETS.riot.hp)+step24(withMod('bulwark'),.1,.25)));
  const work=makeWork({net,D,save,F,me,zone,say:t=>F().say(t,'#ffce78'),setMarker,count});
  let folk=null;
  let sh=D.sh??maxSh(),lastHit=-99;
  const focus=()=>{if(D.day!==today()){D.day=today();D.focus=FOCUS;save()}return D.focus};
  // ---------- gold edge: a second flat picture that paints only the pixels just outside the first ----------
  const edgeMat=map=>new THREE.ShaderMaterial({uniforms:{m:{value:map},a:{value:map.offset},r:{value:map.repeat},px:{value:new THREE.Vector2(1/map.image.width,1/map.image.height)},k:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_Position.z-=.0006*gl_Position.w;}',
    fragmentShader:'varying vec2 q;uniform sampler2D m;uniform vec2 a,r,px;uniform float k;float s(vec2 d){vec2 p=q+d*px/r;if(p.x<0.0||p.y<0.0||p.x>1.0||p.y>1.0)return 0.0;return texture2D(m,p*r+a).a;}void main(){if(s(vec2(0))>.5)discard;if(max(max(s(vec2(1,0)),s(vec2(-1,0))),max(s(vec2(0,1)),s(vec2(0,-1))))<.5)discard;gl_FragColor=vec4(vec3(1.0,.79,.24)*k,1.0);}'});
  const edge=o=>{const e=new THREE.Mesh(o.geometry,edgeMat(o.material.map));o.add(e);return e},unedge=(o,e)=>{if(!e)return;o.remove(e);e.material.dispose()};
  // ---------- bodies, dropped bags, and things in the street ----------
  let bodies=[],spots=[],cur=null,hold=0,held=false,note='',noteT=0,openK=null,at=null,at0=null,fxT=0,hurtAt=-9;
  const cell=(n,s)=>{const c=document.createElement('canvas');c.width=c.height=s;const q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(F().api.IMG.items,(n%8)*64,(n>>3)*64,64,64,0,0,s,s);return c},CELL={};
  function put(n,s,u,v){const p=CELL[n+','+s]||(CELL[n+','+s]=cell(n,s)),a=p.getContext('2d').getImageData(0,0,s,s).data;let y=s-1;for(;y>0;y--){let h=0;for(let x=0;x<s&&!h;x++)h=a[(y*s+x)*4+3]>127;if(h)break}const o=F().api.stand(p,s,s,y+1);o.position.set(u,0,v);const b=F().api.blob(s*.24);b.position.set(u,.5,v);return{o,b}}
  const drop=x=>{if(x.f){x.f.keep=false;unedge(x.f.o,x.e);if(!x.f.gone)F().removeFoe(x.f)}else{unedge(x.o,x.e);const S=F().api.scene;x.o.parent?.remove(x.o);x.b.parent?.remove(x.b);x.o.geometry.dispose();x.o.material.map.dispose();x.o.material.dispose()}const i=bodies.indexOf(x);if(i>=0)bodies.splice(i,1);if(cur===x)cur=null};
  // after dark everything pays more: double credits, and a better chance of an elite servo
  const nightly=(g,late,big)=>{if(late&&R()<(big?.6:.07))g.rare=(g.rare||0)+1;return g};
  const roll=g=>{const o={};for(const k in g){const n=int(...g[k]);if(n)o[k]=n}return o};
  const tell=(k,id,n=1)=>{work.note(k,id,n);folk.note(k,id,n,dark())};
  function killed(f,kind,level){const r=ROBOT[f.id];if(f.far&&Math.hypot(f.u-me().u,f.v-me().v)>480)return;if(f.boss||f.k.tier===2)tell('boss',f.id);else if(f.k.elite)tell('elite',f.id);else tell('kill',f.id);
    if(!r){ // people drop a little bag. Walk over it
      const boss=f.boss||f.k.tier===2,el=f.k.elite,g=boss?{core:[1,1],rare:[1,1],scrap:[6,9]}:el?{rare:[0,1],scrap:[3,5],chips:[1,2]}:{scrap:[0,2],chips:[0,1],...(f.bounty?{proof:[1,1]}:{})},late=dark(),c=(boss?int(50,70):el?int(12,18):int(1,4))*(late?2:1),p=put(28,boss||el?40:28,f.u,f.v);const x={kind:'bag',u:f.u,v:f.v,left:60,g:nightly(roll(g),late,el||boss),credits:c,wait:1.1,from:f,...p};x.e=edge(x.o);bodies.push(x);return}
    const g=nightly(roll(r.g),dark(),f.k.elite||f.boss),x={kind:'body',n:r.n,u:f.u,v:f.v,left:f.boss?120:50,g,t:r.t,bad:''};
    if(kind==='shock'&&g.chips){const n=g.chips;g.chips=Math.floor(n/2);x.bad='Shock burned '+(n-g.chips)+' chips'}
    if((level>=2||kind==='blast'||kind==='slam')&&g.armor){const n=g.armor;g.armor=Math.floor(n/2);x.bad='Heavy blow crushed '+(n-g.armor)+' plates'}
    if(f.boss){x.wait=2.6;x.late=()=>{Object.assign(x,put(10,110,x.u,x.v));x.e=edge(x.o)}}else{x.f=f;f.keep=true;x.wait=1}
    bodies.push(x)}
  function layDrops(){for(const d of D.drops)if(d.zone===zone()&&d.until>Date.now()){const p=put(28,52,d.u,d.v),x={kind:'drop',n:'Your bag',u:d.u,v:d.v,left:1e9,g:d.g,t:1,d,...p};x.e=edge(x.o);bodies.push(x)}}
  function enter(){bodies=[];cur=null;hold=0;close();const A=F().api,M=map();spots=[];if(M.danger!=='safe'){
      A.parked.forEach((o,i)=>{const c=M.cars[i];if(c)spots.push({kind:'car',id:'c'+i,u:c.u,v:c.v,o,r:62})});A.clutter.forEach(({o,p},i)=>{if(p.cell===10)spots.push({kind:'trash',id:'t'+i,u:p.u,v:p.v,o,r:40})});
      for(const s of M.sprites||[])if(s.big)spots.push({kind:'mountain',id:'m',u:s.u,v:s.v,r:(s.r||80)+46});
      A.clutter.forEach(({o,p})=>{if(p.find)spots.push({kind:p.find,id:'p'+p.u+'_'+p.v,u:p.u,v:p.v,o,r:44})});for(const s of M.finds||[])spots.push({...s})} // a zone's own things to search: a prop marked find, or a place with no picture
    if(extra)spots.push(...extra(ready));for(const s of spots)Object.assign(s,SPOT[s.kind]);layDrops();work.wake(M);guide(true)}
  const leave=()=>{for(const b of[...bodies])drop(b);for(const s of spots)if(s.e){unedge(s.o,s.e);s.e=null}spots=[];work.leave()};
  const ready=s=>{if(s.done)return s.ok();const t=(D.spots[zone()]||{})[s.id]||0;return Date.now()>=t};
  const mine=x=>x.t*(1-toolCut())*(1-.03*(level()[0]-1));
  function finish(x){if(x.done){hold=0;held=false;x.done();return}const got=[],[l0]=level();let g=x.g||roll(x.g=SPOT[x.kind].g),full=false;if(SPOT[x.kind])g=roll(SPOT[x.kind].g);
    if(x.kind!=='drop'&&!x.again){const ch=.04*(l0-1)+(worn('tool')?.k==='power'?.2:0);for(const k in g)if(k!=='core'&&R()<ch)g[k]++}
    for(const k in g){const n=Math.min(g[k],room(k));if(n>0){add(D.bag,k,n);got.push([k,n])}if(n<g[k])full=true;g[k]-=n;if(!g[k])delete g[k]}
    if(x.kind==='drop'){if(!count(g))D.drops=D.drops.filter(d=>d!==x.d)}else if(!x.again&&got.length)D.xp+=x.kind==='body'?Math.round(x.t*4):4;
    if(SPOT[x.kind]&&got.length)(D.spots[zone()]||(D.spots[zone()]={}))[x.id]=Date.now()+x.wait*1000;
    if(got.length){if(x.kind==='body')tell('body',x.f?.id||'junk');else if(x.kind==='truck'){work.emptied();D.credits+=60;got.push(['coin',60])}else if(SPOT[x.kind])tell('spot',x.kind)}
    save();got.forEach(([k,n],i)=>F().pop(me().u,me().v,'+'+n+' '+(MAT[k]?.n||'credits'),k==='core'?'#ff9a3a':'#ffe08a',false,70+i*15));if(got.length)F().sfx('loot',null);
    if(full)say(got.length?'Bag full. The rest is still there':'Bag full. Refine it or take it home');
    const[l1]=level();if(l1>l0)setTimeout(()=>F().say('Harvesting level '+l1,'#8ff0b0'),700);
    if(SPOT[x.kind]){if(x.e){unedge(x.o,x.e);x.e=null}}else if(!count(g))drop(x);else x.again=true;
    if(x.kind==='body')step(1);else if(D.goal===3&&(D.bag.scrap||0)+(D.bag.armor||0)>=6)guide(true);hold=0;held=false}
  const say=t=>{note=t;noteT=2.4};
  // ---------- bandages and energy packs: running, fighting or tapping again stops it, and it is only spent when it finishes ----------
  let use=null;const mend={band:0,pack:0};
  function useMed(k){if(use){const same=use.k===k;use=null;if(same)return}if(mend[k]>0)return say('Still working');if(!D.bag[k])return say(k==='band'?'No bandages. The Uptown shop sells them':'No energy packs. The Uptown shop sells them');if(k==='band'?F().hp()>=maxHp():!maxSh()||sh>=maxSh())return say(k==='band'?'Health is full':'Shield is full');use={k,t:0}}
  function medTick(dt,down){if(down){use=null;mend.band=mend.pack=0}
    for(const k in MED)if(mend[k]>0){const m=MED[k],s=Math.min(dt,mend[k])/m.over*m.much;mend[k]-=dt;if(k==='band')F().setHp(Math.min(maxHp(),F().hp()+maxHp()*s));else sh=Math.min(maxSh(),sh+maxSh()*s)}
    if(use){const h=F().api.hero;if(F().striking()||h.st===2||held){use=null;say('Stopped')}else if((use.t+=dt)>=MED[use.k].time){const k=use.k;use=null;if(D.bag[k]){add(D.bag,k,-1);mend[k]=MED[k].over;F().sfx('loot',null);F().pop(me().u,me().v,MAT[k].n,MED[k].c,false,70);save()}}}
    for(const k in MED){const b=$('med_'+k);b.classList.toggle('none',!D.bag[k]);b.lastChild.textContent=D.bag[k]||0;b.firstChild.style.height=(use?.k===k?100*use.t/MED[k].time:mend[k]>0?100*mend[k]/MED[k].over:0)+'%'}
    const left=(D.fed||0)-Date.now();$('fed').textContent=left>0?'Ramen '+Math.ceil(left/60000)+' min':''}
  for(const k in MED){icon(k);$('med_'+k).querySelector('img').src=ICON[k]}
  for(const k in MED)$('med_'+k).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();useMed(k)});
  // ---------- each moment ----------
  function tick(dt,down){const m=me();noteT-=dt;sinceTick(dt);medTick(dt,down);work.tick(dt);
    if(down){hold=0;held=false;button(null);return}
    for(const x of[...bodies]){x.left-=dt;if(x.f&&x.f.gone){x.f=null;const i=bodies.indexOf(x);if(i>=0)bodies.splice(i,1);continue}if(x.f){x.u=x.f.u;x.v=x.f.v}if(x.from){if(!x.from.gone){x.u=x.from.u;x.v=x.from.v;x.o.position.set(x.u+5,0,x.v+5);x.b.position.set(x.u+5,.5,x.v+5)}if(x.wait<=0)x.from=null}if(x.wait>0&&(x.wait-=dt)<=0){if(x.late)x.late();else if(x.f&&!x.e)x.e=edge(x.f.o)}if(x.left<=0&&!(cur===x&&held)){drop(x);continue}if(x.left<5){const w=(x.left*6|0)%2===0;if(x.o)x.o.visible=w;if(x.e)x.e.visible=w}
      if(x.kind==='bag'&&!(x.wait>0)&&Math.hypot(m.u-x.u,m.v-x.v)<24){const got=[];if(x.credits){D.credits+=x.credits;got.push('+'+x.credits+' credits');x.credits=0}for(const k in x.g){const n=Math.min(x.g[k],room(k));if(n){add(D.bag,k,n);got.push('+'+n+' '+MAT[k].n);x.g[k]-=n;if(!x.g[k])delete x.g[k]}}got.forEach((t,i)=>F().pop(m.u,m.v,t,'#ffe08a',false,60+i*15));if(got.length){save();F().sfx('loot',null)}if(!count(x.g))drop(x);else if(got.length)say('Bag full')}}
    // the nearest thing to work on: his own bag, then bodies, then stations, then the street
    let best=null,bq=1e9;for(const x of bodies){if(x.kind==='bag'||x.wait>0)continue;const q=Math.hypot(m.u-x.u,m.v-x.v)-(x.kind==='drop'?40:0);if(q<(x.f?.k?.big||x.late?70:52)&&q<bq){bq=q;best=x}}
    if(!best)for(const s of map().spots||[]){const q=Math.hypot(m.u-s.u,m.v-s.v);if(q<74&&q<bq){bq=q;best={station:s}}}
    if(!best)for(const s of spots){const q=Math.hypot(m.u-s.u,m.v-s.v);if(q<s.r&&q<bq&&ready(s)){bq=q;best=s}}
    if(!best){const c=work.chest();if(c&&Math.hypot(m.u-c.u,m.v-c.v)<c.r+20)best=cur?.kind==='truck'?cur:Object.assign(c,SPOT.truck)}
    if(!(best?.station&&cur?.station===best.station)&&best!==cur){cur=best;hold=0;held=false}
    for(const s of spots)if(s.o){const on=Math.hypot(m.u-s.u,m.v-s.v)<150&&ready(s);if(on&&!s.e)s.e=edge(s.o);else if(!on&&s.e){unedge(s.o,s.e);s.e=null}}
    if(openK&&(!cur?.station&&openK!=='bag'||at0&&Math.hypot(m.u-at0[0],m.v-at0[1])>30||clock()-hurtAt<.2))close();
    if(held&&cur&&!cur.station){const h=F().api.hero;if(h.st&&at0&&Math.hypot(m.u-at0[0],m.v-at0[1])>7||clock()-hurtAt<.15){held=false;hold=0;say('Stopped')}
      else{hold+=dt;if((fxT-=dt)<=0){fxT=.32;F().rip(cur.u,cur.v,cur.kind==='body')}if(hold>=mine(cur))finish(cur)}}
    button(cur)}
  folk=makeFolk({D,save,F,me,MAT,room,add,have,spend:c=>spend(c),say:t=>F().say(t,'#ffce78')});
  let saveIn=0;const sinceTick=dt=>{const M=maxSh();if(sh>M)sh=M;if(clock()-lastHit>7&&sh<M)sh=Math.min(M,sh+M*.12*dt);if((saveIn-=dt)<0){saveIn=3;D.sh=Math.round(sh)}};
  const absorb=n=>{hurtAt=lastHit=clock();const s=Math.min(sh,n);sh-=s;D.sh=Math.round(sh);return n-s};
  const B=$('use');let shown='';
  function button(x){B.style.display=x&&!openK?'flex':'none';if(x&&!openK){const s=x.station,t=s?({bench:'Craft',locker:'Stash',refiner:'Refine',shop:'Shop',ramen:'Eat',bar:work.waiting()?'Get paid':'Jobs',giver:folk.ready(s.id)?'Hand in':'Talk',buyer:'Sell',trader:'Trade'}[s.kind]):x.verb||x.kind==='drop'?x.verb||'Hold to pick up':'Hold to harvest',sub=s?s.n:x.n,bad=x.bad||'';const key=t+sub+bad;if(key!==shown){shown=key;$('uset').textContent=t;$('uses').textContent=sub;$('useb').textContent=bad}$('usef').style.width=(held&&!s?100*clamp(hold/mine(x),0,1):0)+'%'}
    $('unote').textContent=noteT>0?note:'';$('sf').style.width=(maxSh()?100*sh/maxSh():0)+'%';$('sbar').style.display=maxSh()?'block':'none';const w='Bag '+kg(weigh(D.bag))+' / '+cap();if($('bagb').textContent!==w){$('bagb').textContent=w;$('bagb').style.color=weigh(D.bag)>cap()*.9?'#ff9a8a':''}}
  B.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!cur)return;if(cur.station){at=cur.station;return open(cur.station.kind)}if(F().busy())return;held=true;hold=0;fxT=0;at0=[me().u,me().v];try{B.setPointerCapture(e.pointerId)}catch(_){}});
  for(const n of['pointerup','pointercancel','lostpointercapture'])B.addEventListener(n,()=>{held=false;hold=0});
  // ---------- the panel: bag, workbench, refiner, stash ----------
  const Q=$('sheet'),body=$('sheetb');let foc=false,filter='make';
  const close=()=>{openK=null;Q.style.display='none'};
  function open(k){openK=k;at0=[me().u,me().v];held=false;draw();Q.style.display='flex';body.scrollTop=0;button(cur)}
  const row=(img,a,b,btn='',cls='')=>`<div class="r ${cls}">${img}<div class="rt"><b>${a}</b><span>${b}</span></div>${btn}</div>`,btn=(t,act,on=true)=>`<button data-a="${act}" ${on?'':'class="no"'}>${t}</button>`;
  const swatch=(k,r)=>`<i class="sw" style="border-color:${RAR[r||0][1]}">${{weapon:'⚔',head:'◠',chest:'▣',gloves:'✊',boots:'◣',tool:'✂'}[GEAR[k].slot]}</i>`;
  const cost=c=>`<div class="cost">${Object.entries(c).map(([k,n])=>{const h=have(k),ok=h>=n;return`<span class="${ok?'ok':'miss'}">${icon(k,18)} ${h}/${n} ${MAT[k].n}${ok?'':` <em>from ${MAT[k].z}</em>`}</span>`}).join('')}</div>`,can=c=>Object.entries(c).every(([k,n])=>have(k)>=n);
  const spend=c=>{for(const k in c){let n=c[k];const a=Math.min(n,D.bag[k]||0);if(a)add(D.bag,k,-a);if(n-a)add(D.stash,k,-(n-a))}};
  // all of one kind at once. Points in, pieces out, and what is left over comes back
  function plan(kind,useF){const f=REF[kind],keepS=D.goal===2?4:0,r0=RATE(kind,zone(),false),pts=Object.entries(f.from).reduce((a,[k,p])=>a+p*Math.max(0,(D.bag[k]||0)-(k==='scrap'?keepS:0)),0);let on=useF&&focus()>=Math.ceil(pts/4)&&pts>0;const r=on?RATE(kind,zone(),true):r0;return{pts,r,out:Math.floor(pts/(2*(1-r))+1e-6),cost:on?Math.ceil(pts/4):0,on}}
  function refine(kind){const p=plan(kind,foc);if(!p.out)return;for(const k in REF[kind].from){const s=k==='scrap'&&D.goal===2?Math.min(4,D.bag[k]||0):0;if(s)D.bag[k]=s;else delete D.bag[k]}const left=Math.floor(p.pts-p.out*2*(1-p.r)+1e-6),base=Object.entries(REF[kind].from).sort((a,b)=>a[1]-b[1])[0];if(left>=base[1])add(D.bag,base[0],Math.floor(left/base[1]));add(D.bag,kind,p.out);D.focus-=p.cost;tell('refine',kind,p.out);save();F().sfx('loot',null);F().pop(me().u,me().v,'+'+p.out+' '+MAT[kind].n,'#9fe8ff',false,70);if(D.goal===3)step(3);draw()}
  function draw(){let h='',t='';const[l,x,n]=level();
    if(openK==='bag'){t='Bag';h+=`<div class="hd">${kg(weigh(D.bag))} of ${cap()} weight · ${icon('coin',16)} ${D.credits} credits</div>`;const B=Object.entries(D.bag);h+=B.length?`<div class="grid">${B.map(([k,n])=>`<div>${icon(k,32)}<b>${n}</b><span>${MAT[k].n}</span></div>`).join('')}</div>`:'<div class="hd">Empty. Harvest robots, cars and scrap piles.</div>';
      h+=`<h4>Wearing · ${maxSh()} shield</h4>`;for(const s in SLOTS){const L=D.own.filter(g=>GEAR[g.k].slot===s);if(!L.length){h+=row('<i class="sw"></i>',SLOTS[s],'Nothing yet. Make or buy one in Uptown.','','dim');continue}for(const g of L){const on=D.on[s]===g.id;h+=row(swatch(g.k,g.r),GEAR[g.k].n,(s==='tool'?GEAR[g.k].d:RAR[rar(g)][0]+' · '+Math.round(5*shields(g))+' shield'+(GEAR[g.k].set?' · '+SETS[GEAR[g.k].set].n:'')+(g.mods?.length?'<br>Mods: '+g.mods.map(m=>MODS[m].n).join(', '):'')),on?'<em class="on">On</em>':btn('Put on','on:'+g.id))}}
      if(setN('riot'))h+=`<div class="hd">Riot set, ${setN('riot')} of 4 worn. ${SETS.riot.d}</div>`;
      h+=`<h4>Harvesting level ${l}</h4><div class="hd">${l<15?x+' / '+n+' to the next level. ':''}Each level: faster, and more chance of an extra part.</div>`}
    if(openK==='refiner'){t=at?.n||'Scrap refiner';h+=`<div class="hd">Uses what is in your bag. Focus left today: ${focus()} of ${FOCUS}</div>`+`<div class="hd">${btn(foc?'Focus: on':'Focus: off','focus')}</div>`;
      for(const k in REF){const p=plan(k,foc),f=REF[k],here=f.best===zone();h+=row(icon(k,34),f.n,`${Object.keys(f.from).map(a=>(D.bag[a]||0)+' '+MAT[a].n.toLowerCase()).join(', ')}${k==='plate'&&D.goal===2?' (keeps 4 for your Cutters)':''}<br>${Math.round(p.r*100)}% back${p.on?', uses '+p.cost+' focus':here?' here, the best place':'. Best in '+f.where}`,btn(p.out?'Make '+p.out:'Need more','ref:'+k,!!p.out))}}
    if(openK==='bench'){t='Workbench';h+=`<div class="tabs">${btn('Make','tab:make',filter==='make')}${btn('Improve','tab:up',filter==='up')}${btn('Mods','tab:mods',filter==='mods')}</div><div class="hd">Uses your bag and your stash.</div>`;
      if(filter==='make')for(const k in GEAR){const g=GEAR[k],own=D.own.some(o=>o.k===k);h+=`<div class="card">${row(swatch(k,0),g.n+(own?' <em class="on">owned</em>':''),g.slot==='tool'?g.d:SLOTS[g.slot]+' · '+Math.round(5*(g.sh||1.5))+' shield'+(g.set?'<br>'+SETS[g.set].n+'. '+SETS[g.set].d:''),own?'':btn('Make','make:'+k,can(g.c)))}${own?'':cost(g.c)}</div>`}
      else if(filter==='mods'){const spare=m=>(D.mods||{})[m]||0;h+='<h4>Make a mod</h4>';for(const m in MODS)h+=`<div class="card">${row(icon('m_'+m,34),MODS[m].n+(spare(m)?` <em class="on">${spare(m)} spare</em>`:''),MODS[m].d,btn('Make','mod:'+m,can(MODS[m].c)))}${cost(MODS[m].c)}</div>`;
        h+='<h4>Your gear</h4><div class="hd">Green holds 1 mod, blue 2, purple and gold 4. One of each kind in a piece. Taking one out is free.</div>';
        for(const g of D.own){const n=slots(g),L=g.mods||[];if(!n)continue;h+=`<div class="card">${row(swatch(g.k,g.r),GEAR[g.k].n+(D.on[GEAR[g.k].slot]===g.id?' <em class="on">On</em>':''),`${L.length} of ${n} mod slots used`)}`;for(const m of L)h+=row(icon('m_'+m,26),MODS[m].n,'',btn('Take out','unfit:'+g.id+'.'+m));if(L.length<n)for(const m in MODS)if(spare(m)&&fits(g,m)&&!L.includes(m))h+=row(icon('m_'+m,26),MODS[m].n,'Spare',btn('Put in','fit:'+g.id+'.'+m),'dim');h+='</div>'}}
      else{let any=0;for(const g of D.own){if(GEAR[g.k].slot==='tool')continue;any=1;const r=rar(g)+1,c=UP[r];h+=`<div class="card">${row(swatch(g.k,g.r),GEAR[g.k].n+` <em style="color:${RAR[rar(g)][1]}">${RAR[rar(g)][0]}</em>`,c?`${Math.round(5*shields(g))} shield now, ${Math.round(5*(shields(g)+1))} as ${RAR[r][0]}`:'As good as it gets',c?btn('Make '+RAR[r][0],'up:'+g.id,can(c)):'')}${c?cost(c):''}</div>`}}}
    if(openK==='shop'||openK==='ramen'){t=openK==='shop'?'Gear shop':'Ramen stand';h+=`<div class="hd">${icon('coin',18)} You have ${D.credits} credits</div>`;const buy=(k,p,on=true)=>btn(p+' credits','buy:'+k,on&&D.credits>=p);
      if(openK==='ramen'){const left=(D.fed||0)-Date.now();h+=row(icon('ramen',34),'Ramen',left>0?'Working for '+Math.ceil(left/60000)+' more min. Another bowl starts the 10 minutes again.':'You heal twice as fast, and sooner after a fight, for 10 minutes.',buy('ramen',PRICE.ramen))}
      else{h+=row(icon('band',34),'Bandage','Heals 35% of your health. You have '+have('band'),buy('band',PRICE.band,room('band')>0))+row(icon('pack',34),'Energy pack','Refills half your shield. You have '+have('pack'),buy('pack',PRICE.pack,room('pack')>0));
        const c=(D.cap||0)+1;h+=row(icon('bag',34),'Bigger bag',BAGS[c]?`Carry ${BAGS[c]} instead of ${cap()}`:'You have the biggest one',BAGS[c]?buy('bag',BAGCOST[c]):'');
        h+='<h4>Basic gear</h4><div class="hd">Costs more than making it yourself.</div>';for(const k in GEAR)if(PRICE[k]){const own=D.own.some(o=>o.k===k);h+=row(swatch(k,0),GEAR[k].n,`${SLOTS[GEAR[k].slot]} · Green · ${Math.round(5*(GEAR[k].sh||1.5))} shield`,own?'<em class="on">owned</em>':buy(k,PRICE[k]))}}}
    if(openK==='giver'){t=folk.name(at.id);h+=folk.html(at.id,{row,btn,icon,cost})}
    if(openK==='buyer'){t='Parts buyer';h+=`<div class="hd">${icon('coin',18)} You have ${D.credits} credits. Buys what is in your bag.</div>`;const L=Object.keys(D.bag).filter(k=>SELL[k]),all=L.reduce((a,k)=>a+SELL[k]*D.bag[k],0);if(!L.length)h+='<div class="hd">Nothing here to sell. Bring scrap, parts or anything refined.</div>';else{for(const k of L)h+=row(icon(k,32),D.bag[k]+' '+MAT[k].n,SELL[k]+' each',btn('Sell for '+SELL[k]*D.bag[k],'sell:'+k));h+=`<div class="hd">${btn('Sell it all for '+all,'sell:*')}</div>`}h+='<div class="hd">Elite servos and boss cores are worth more in gear, so he won\'t take them.</div>'}
    if(openK==='trader'){t='Mags';h+=`<div class="hd">Sells parts out of a cart by the gate</div><div class="say">Everything fell off something. Don't ask what.</div><div class="hd">${icon('coin',18)} You have ${D.credits} credits</div>`;const left=(D.scan||0)-Date.now();h+=row(icon('chips',34),'Scanner',left>0?'Working for '+Math.ceil(left/60000)+' more min':'Only sold here. Shows every enemy and elite in the area on your mini map for 10 minutes.',btn(SCAN+' credits','scan:1',D.credits>=SCAN));for(const k in PARTS)h+=row(icon(k,34),MAT[k].n,'You have '+have(k),btn(PARTS[k]+' credits','part:'+k,D.credits>=PARTS[k]&&room(k)>0))}
    if(openK==='bar'){t='The bar';h+=`<div class="hd">${icon('coin',18)} You have ${D.credits} credits</div>`+work.html({row,btn,icon});if(!D.met){D.met=true;save();guide(false)}}
    if(openK==='locker'){t='Stash';h+=`<div class="hd">Safe here if you go down.</div><div class="hd">${btn('Store everything','store',count(D.bag)>0)}</div><h4>In your bag</h4>`;for(const k in D.bag)h+=row(icon(k,28),D.bag[k]+' '+MAT[k].n,'',btn('Store','put:'+k));if(!count(D.bag))h+='<div class="hd">Empty</div>';h+='<h4>In the stash</h4>';for(const k in D.stash)h+=row(icon(k,28),D.stash[k]+' '+MAT[k].n,'',btn('Take','get:'+k,room(k)>0));if(!count(D.stash))h+='<div class="hd">Empty</div>'}
    $('sheett').textContent=t;const y=body.scrollTop;body.innerHTML=h;body.scrollTop=y}
  body.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('no')&&!b.dataset.a.startsWith('tab'))return;const[a,k]=b.dataset.a.split(':');
    if(a==='on'){const g=D.own.find(g=>g.id===+k),s=GEAR[g.k].slot;if(s==='weapon'&&F().fighting())return F().say('Not while they are after you','#ffce78');D.on[s]=g.id;if(s==='weapon')arm()}
    else if(['take','quit','paid','give'].includes(a)){if(!folk.act(a,k))return;const to=folk.target();if(a==='take'&&to)setMarker({tam:{zone:'home',u:470,v:1135},goro:{zone:'home',u:790,v:120}}[to])}
    else if(a==='sell'){let c=0;for(const m of k==='*'?Object.keys(D.bag):[k])if(SELL[m]&&D.bag[m]){c+=SELL[m]*D.bag[m];delete D.bag[m]}if(!c)return;D.credits+=c;F().sfx('loot',null);F().pop(me().u,me().v,'+'+c+' credits','#ffe08a',false,70)}
    else if(a==='scan'){if(D.credits<SCAN)return;D.credits-=SCAN;D.scan=Date.now()+SCAN_MS;F().sfx('loot',null);F().say('Scanner on','#9fe8ff')}
    else if(a==='part'){if(!PARTS[k]||D.credits<PARTS[k]||!room(k))return;D.credits-=PARTS[k];add(D.bag,k,1)}
    else if(['job','hunt','drophunt','proof'].includes(a)){if(!work.act(a,k))return}else if(a==='focus')foc=!foc;else if(a==='ref')return refine(k);else if(a==='tab')filter=k;
    else if(a==='buy'&&!GEAR[k]){const p=k==='bag'?BAGCOST[(D.cap||0)+1]:PRICE[k];if(!p||D.credits<p||MAT[k]&&!room(k))return;D.credits-=p;if(k==='bag')D.cap=(D.cap||0)+1;else if(k==='ramen')D.fed=Date.now()+600000;else add(D.bag,k,1);F().sfx('loot',null)}
    else if(a==='make'||a==='buy'){const g=GEAR[k],buying=a==='buy';if(D.own.some(o=>o.k===k)||(buying?!PRICE[k]||D.credits<PRICE[k]:!can(g.c)))return;if(buying)D.credits-=PRICE[k];else spend(g.c);const id=1+Math.max(0,...D.own.map(o=>o.id));D.own.push({id,k,r:0});const old=worn(g.slot);if(g.slot!=='weapon'&&(!old||g.slot==='tool'||shields({k,r:0})>shields(old))||g.slot==='weapon')D.on[g.slot]=id;if(g.slot==='weapon')arm();F().sfx('loot',null);F().say(g.n+(buying?' bought':' made'),'#8ff0b0');if(k==='cutters')step(2);if(k!=='cutters'&&!buying)step(4)}
    else if(a==='up'){const g=D.own.find(g=>g.id===+k),c=UP[rar(g)+1];if(!c||!can(c))return;spend(c);g.r=rar(g)+1;if(D.on.weapon===g.id)arm();F().sfx('loot',null);F().say(GEAR[g.k].n+' is now '+RAR[g.r][0],RAR[g.r][1])}
    else if(a==='mod'){const m=MODS[k];if(!m||!can(m.c))return;spend(m.c);D.mods=D.mods||{};D.mods[k]=(D.mods[k]||0)+1;F().sfx('loot',null);F().say(m.n+' mod made','#8ff0b0')}
    else if(a==='fit'||a==='unfit'){const[id,m]=k.split('.'),g=D.own.find(g=>g.id===+id);if(!g||!MODS[m])return;const L=g.mods||(g.mods=[]);D.mods=D.mods||{};if(a==='fit'){if(!(D.mods[m]>0)||L.includes(m)||L.length>=slots(g)||!fits(g,m))return;D.mods[m]--;L.push(m)}else{if(!L.includes(m))return;L.splice(L.indexOf(m),1);D.mods[m]=(D.mods[m]||0)+1}F().sfx('loot',null)}
    else if(a==='store'){for(const k in D.bag)if(!MED[k]&&k!=='proof'&&k!=='parcel'){add(D.stash,k,D.bag[k]);delete D.bag[k]}}else if(a==='put'){add(D.stash,k,D.bag[k]);delete D.bag[k]}else if(a==='get'){const n=Math.min(D.stash[k],room(k));if(n){add(D.bag,k,n);add(D.stash,k,-n)}}
    F().tune();save();draw()});
  Q.addEventListener('pointerdown',e=>e.stopPropagation());$('sheetx').onclick=close;$('bagb').onclick=()=>{if(!F())return;openK==='bag'?close():open('bag')};
  const arm=()=>{const g=worn('weapon')||D.own[0];if(F().wk()!==g.k)F().equip(g.k);F().rare(rar(g))};
  // ---------- first steps: one short line at a time ----------
  // 0 reach Home Block, take down a drone and harvest it. 2 make the cutters. 3 refine. 4 make a vest or boots. 5 done
  function step(from){if(from===1&&D.goal===0)D.goal=2;else if(from===2&&D.goal<=2)D.goal=3;else if(from===3)D.goal=4;else if(from===4&&D.goal>=3)D.goal=5;else return;save();guide(true)}
  const GOAL=['Take down a scrap drone, then hold Harvest','','Take the parts home. Make Scrap Cutters at the Workbench','Gather scrap: robots, cars, trash. Then use the refiner','Make Street Boots or a Vest at the Workbench'];
  const poor=()=>D.goal===2&&!(have('scrap')>=4&&have('rotor')>=1);
  function guide(move){const g=D.goal,z=zone();$('goal').textContent=g>4?(D.met?'':'Find work: the bar in Uptown has jobs and bounties'):poor()?'Harvest another drone: you need 4 scrap and 1 rotor':g===0&&z==='uptown'?'Follow the arrow to the Checkpoint':GOAL[g];if(!move||g>4&&D.met)return;const st=k=>({bench:{zone:'uptown',u:-64,v:426},refiner:{zone:'home',u:402,v:1132},bar:{zone:'uptown',u:341,v:-26}})[k];
    if(D.drops.some(d=>d.until>Date.now()))return;setMarker(g>4?st('bar'):g===0||poor()?{zone:'home',u:985,v:340}:g===2||g===4?st('bench'):(have('scrap')+have('armor')*4>=6)?st('refiner'):null)}
  // ---------- going down: what he carried stays where he fell for ten minutes ----------
  function fell(){close();held=false;const g=D.bag,n=count(g);D.drops=D.drops.filter(d=>d.until>Date.now());let t='Your bag was empty, so nothing is lost.';if(n&&map().danger!=='safe'){D.drops.push({zone:zone(),u:Math.round(me().u),v:Math.round(me().v),g,until:Date.now()+600000});D.bag={};t='You dropped '+n+' things ('+Object.entries(g).slice(0,3).map(([k,n])=>n+' '+MAT[k].n.toLowerCase()).join(', ')+(Object.keys(g).length>3?' and more':'')+'). They stay there for 10 minutes.';const d=D.drops[D.drops.length-1];setMarker({zone:d.zone,u:d.u,v:d.v})}save();$('fellbag').textContent=t+' You keep what you wear.'}
  document.addEventListener('visibilitychange',()=>document.hidden&&save());addEventListener('pagehide',()=>{D.sh=Math.round(sh);save()});
  return{D,work,folk,mods,maxHp,scan:()=>(D.scan||0)>Date.now(),useMed,fed:()=>(D.fed||0)>Date.now(),killed,tick,enter,leave,absorb,fell,arm,close,save,weapon:()=>worn('weapon')?.k||'pipe',spotsNow:()=>[...bodies.filter(b=>b.kind!=='bag'),...spots.filter(s=>(s.kind!=='act'||s.mark)&&ready(s))],isOpen:()=>openK,open,guide,give:(k,n)=>{add(D.bag,k,n);save()},bodies:()=>bodies,plan,refine}}
