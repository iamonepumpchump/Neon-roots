// Reasons to go out: three daily jobs, bounties paid at the bar, and the supply truck that breaks down in Home Block.
import*as THREE from'three';
const pick=(L,n)=>L[((n%L.length)+L.length)%L.length],HK=Math.sqrt(2/3);
// k: what counts. id: which one ('' is any). Three a day: an easy one, a middle one and a hard one
const JOBS=[[{k:'kill',id:'stray',n:8,t:'Take down 8 Strays',c:40},{k:'body',id:'drone',n:4,t:'Harvest 4 scrap drones',c:45},{k:'spot',id:'trash',n:6,t:'Search 6 scrap piles',c:35},{k:'kill',id:'scavenger',n:6,t:'Take down 6 scavengers',c:45}],
  [{k:'spot',id:'car',n:5,t:'Strip 5 wrecked cars',c:60},{k:'refine',id:'plate',n:25,t:'Refine 25 metal plates',c:65},{k:'spot',id:'mountain',n:4,t:'Dig in the scrap mountain 4 times',c:70},{k:'kill',id:'riot',n:6,t:'Take down 6 riot guards',c:75}],
  [{k:'elite',id:'',n:2,t:'Take down 2 elites',c:120},{k:'truck',id:'',n:1,t:'Empty a supply truck',c:110},{k:'boss',id:'',n:1,t:'Take down a Home Block boss',c:180},{k:'bounty',id:'',n:1,t:'Bring in a bounty',c:110}]];
// named people. id: who they look like, x: how much tougher
const WANTED=[{n:'Two-Coat Shiro',id:'scavenger',x:5,c:90,d:'Robs scrap pickers by the yard.'},{n:'Quick Emi',id:'runner',x:7,c:100,d:'Fast, and never alone for long.'},{n:'Sergeant Brandt',id:'riot',x:4,c:120,d:'Sells police shields on the side.'},{n:'Old Moth',id:'stray',x:6,c:85,d:'The biggest Stray on the block.'},{n:'Nine-Lives Tatsu',id:'scavenger',x:7,c:130,d:'Has walked away from three crews.'},{n:'Captain Ruiz',id:'riot',x:5,c:140,d:'Runs the night patrol his own way.'}];
const PLACES=[{n:'the north road',u:640,v:372,al:1},{n:'the east road',u:1330,v:640,al:0},{n:'the middle road',u:860,v:1010,al:0}],EVERY=720000,LASTS=360000;
export function makeWork({net,D,save,F,me,zone,say,done,setMarker,count}){
  const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
  function today(){const d=day();if(!D.work||D.work.day!==d)D.work={day:d,jobs:JOBS.map((L,i)=>({...pick(L,d*(i+2)+i),got:0,paid:false})),want:[0,1,2].map(i=>(d*3+i)%WANTED.length),hunt:D.work?.hunt??null,brought:[]};return D.work}
  function note(k,id,n=1){const W=today();for(const j of W.jobs)if(!j.paid&&j.k===k&&(!j.id||j.id===id)&&j.got<j.n){j.got=Math.min(j.n,j.got+n);if(j.got>=j.n)say('Job done: '+j.t+'. Get paid at the bar')}}
  const waiting=()=>today().jobs.some(j=>j.got>=j.n&&!j.paid)||!!D.bag.proof;
  // ---------- the bar ----------
  function html({row,btn,icon}){const W=today();let h='<h4>Today\'s jobs</h4><div class="hd">Three new ones every day.</div>';W.jobs.forEach((j,i)=>{const ok=j.got>=j.n;h+=row(icon('coin',30),j.t,j.paid?'Paid':`${j.got} of ${j.n} · pays ${j.c} credits`,j.paid?'<em class="on">done</em>':ok?btn('Get paid','job:'+i):'',j.paid?'dim':'')});
    h+='<h4>Bounties</h4>';const H=W.hunt;if(H!==null&&H!==undefined){const w=WANTED[H];h+=row(icon('proof',30),w.n,D.bag.proof?`You have the proof. Pays ${w.c} credits`:`${w.d} Somewhere in Home Block. Bring back the proof. Pays ${w.c}`,D.bag.proof?btn('Hand it in','proof:1'):btn('Drop it','drophunt:1'))}
    else{h+='<div class="hd">Take one at a time. They carry proof. If you go down on the way back, you drop it.</div>';for(const i of W.want){const w=WANTED[i],b=W.brought.includes(i);h+=row(icon('proof',30),w.n,`${w.d} Pays ${w.c} credits`,b?'<em class="on">done</em>':btn('Take it','hunt:'+i),b?'dim':'')}}
    return h}
  function act(a,k){const W=today();if(a==='job'){const j=W.jobs[+k];if(!j||j.paid||j.got<j.n)return false;j.paid=true;D.credits+=j.c;F().sfx('loot',null);F().pop(me().u,me().v,'+'+j.c+' credits','#ffe08a',false,70)}
    else if(a==='hunt'){if(W.hunt!==null)return false;W.hunt=+k;delete D.bag.proof;F().say(WANTED[+k].n+' is in Home Block','#ffce78')}
    else if(a==='drophunt')W.hunt=null;
    else if(a==='proof'){if(!D.bag.proof||W.hunt===null)return false;const w=WANTED[W.hunt];D.bag.proof--;if(!D.bag.proof)delete D.bag.proof;D.credits+=w.c;W.brought.push(W.hunt);W.hunt=null;note('bounty','');F().sfx('loot',null);F().pop(me().u,me().v,'+'+w.c+' credits','#ffe08a',false,70)}
    else return false;return true}
  // ---------- the wanted one, out in the street. Same places as the ordinary ones of his kind ----------
  let target=null,truck=null,where=null;
  function wake(M){target=null;const W=today();if(zone()!=='home'||W.hunt===null||D.bag.proof||D.drops.some(d=>d.g.proof))return;const w=WANTED[W.hunt],at=M.camps.filter(c=>c[0]===w.id&&Math.hypot(c[1]-850,c[2])>400),c=pick(at,W.day+W.hunt*5);if(!c)return;
    const f=F().camp(w.id,c[1]+26,c[2]+10);f.k={...f.k,n:w.n};f.hp=f.max=Math.round(f.max*w.x);f.s*=1.14;f.o.scale.set(f.s,f.s,f.s);f.bounty=true;f.name=w.n;f.nid='b'+Math.random().toString(36).slice(2,8);target=f;return f}
  // ---------- the supply truck ----------
  const M3=c=>new THREE.MeshLambertMaterial({color:c}),slot=()=>Math.floor(Date.now()/EVERY),on=()=>Date.now()%EVERY<LASTS;
  function model(p){const g=new THREE.Group,b=(x,y,z,w,h,d,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(...(p.al?[w,h,d]:[d,h,w])),m);o.position.set(...(p.al?[x,y+h/2,z]:[z,y+h/2,x]));o.castShadow=o.receiveShadow=true;g.add(o)};
    const body=M3('#5a6a44'),dark=M3('#23212b'),band=M3('#c9a23a'),cab=M3('#47543a'),glow=c=>new THREE.MeshBasicMaterial({color:c});b(-14,10,0,74,40,38,body);b(-14,30,19.4,74,5,1,band);b(33,10,0,22,30,36,cab);b(44.4,24,0,1,11,30,glow('#7fb0c8'));b(33,24,18.4,14,10,1,glow('#7fb0c8'));for(const x of[-38,-14,33])for(const z of[-15,15])b(x,0,z,15,12,7,dark);b(-14,50,0,78,2.4,42,dark);b(45,12,11,2,4,6,glow('#ffb060'));b(45,12,-11,2,4,6,glow('#ffb060'));b(-51.6,12,0,1.4,34,30,M3('#6f8054'));for(const y of[18,30,42])b(-52.6,y,0,1,1.4,30,dark);
    g.position.set(p.u,0,p.v);return g}
  function arrive(){const n=slot(),p=pick(PLACES,n);if(D.truck===n)return;truck={n,p,g:model(p),L:[],t:1,open:false,seen:0,mine:net.runs()};where=p;F().api.scene.add(truck.g);
    const side=[[-74,24],[-60,52],[-20,58]],put=(id,a,b)=>{let u=p.al?p.u+a:p.u+b,v=p.al?p.v+b:p.v+a,best=1e9,U=p.u,V=p.v;for(let x=-130;x<=130;x+=13)for(let y=-130;y<=130;y+=13){const X=p.u+x,Y=p.v+y,q=Math.hypot(X-u,Y-v);if(q<best&&(Math.abs(x)>(p.al?68:34)||Math.abs(y)>(p.al?34:68))&&F().free(X,Y)&&!truck.L.some(f=>Math.hypot(f.u-X,f.v-Y)<20)){best=q;U=X;V=Y}}u=U;v=V;const f=F().camp(id,u,v);f.nid='g'+truck.n+'_'+truck.L.length;f.guard=true;f.hm=[u,v];truck.L.push(f)};if(truck.mine)for(const[a,b]of side){put('scavenger',a,b);put('riot',a+62,b+(a===-74?20:4))}say('A supply truck broke down on '+p.n)}
  function gone(){if(!truck)return;F().api.scene.remove(truck.g);truck.g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});truck=null;where=null}
  function tick(dt){today();if(zone()!=='home')return;if(!truck&&on()&&D.truck!==slot())arrive();if(!truck)return;const m=me(),p=truck.p;
    const far=Math.hypot(m.u-p.u,m.v-p.v);if((!on()||truck.n!==slot()||truck.taken)&&far>520){for(const f of truck.L)if(!f.gone)F().removeFoe(f);return gone()}
    // he can't walk through it
    const w=p.al?60:26,d=p.al?26:60,x=m.u-p.u,y=m.v-p.v;if(Math.abs(x)<w&&Math.abs(y)<d){const a=w-Math.abs(x),b=d-Math.abs(y),h=F().api.hero;let u=m.u,v=m.v;if(a<b)u+=Math.sign(x||1)*a;else v+=Math.sign(y||1)*b;m.u=u;m.v=v;h.x=u-v;h.y=(u+v)/2}
    const up=(truck.mine?truck.L:F().foes.filter(f=>f.nid&&f.nid.startsWith('g'+truck.n+'_'))).filter(f=>!f.dead&&!f.gone);if(up.length)truck.seen=1;if(!up.length&&!truck.open&&(truck.mine||truck.seen)){truck.open=true;say('The truck is yours. Hold to open it')}
    // until he steps in, the two sides fight each other
    if((truck.t-=dt)<=0){truck.t=.55+Math.random()*.6;const calm=up.filter(f=>!f.far&&!f.mad&&f.o.visible),a=pick(calm,Math.random()*99|0),foe=a&&calm.filter(f=>f.id!==a.id&&F().dist(f,a)<4).sort((p,q)=>F().dist(p,a)-F().dist(q,a))[0];if(foe&&foe.hp>foe.max*.35){F().strike(foe,5,0,{from:a,quiet:true,still:true});for(const f of up)if(calm.includes(f)&&far>150)f.mad=false}}}
  return{today,note,waiting,html,act,wake,tick,leave:()=>{gone();target=null},
    get target(){return target&&!target.dead&&!target.gone?target:null},get truck(){return truck},
    // what the harvest button sees at the truck
    chest:()=>truck&&truck.open&&!truck.taken?{kind:'truck',id:'truck',u:truck.p.u+(truck.p.al?-62:0),v:truck.p.v+(truck.p.al?0:-62),r:64}:null,
    emptied(){if(truck){truck.taken=true;D.truck=truck.n;note('truck','')}}}}
