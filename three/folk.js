// People with names and work for him, and the two extra shops. All of it is data: a new mission needs no new code.
// k: bring (hand over things), carry (take a parcel to somebody), kill (note from work.js; dark: only counts after sunset)
export const SELL={scrap:1,steel:4,armor:5,motor:6,rotor:2,cell:6,chips:1,wire:1,plate:2,part:4,circuit:4,brass:5,fish:2,food:5};
export const PARTS={rotor:8,wire:4,motor:18,armor:16,band:12};
export const SCAN=35,SCAN_MS=600000;
const FOLK={
  rei:{n:'Rei',job:'Runs the courier desk',hi:['You walk fast. Good.','Rain, riots, robots. Mail still goes out.','Back in one piece. That puts you ahead of most.'],
    q:[{k:'carry',to:'tam',t:'Take a parcel to Old Tam',d:'He is by the refiner in the scrap yard. Don\'t open it.',c:70,g:{band:1}},{k:'kill',id:'runner',n:3,t:'Clear 3 Stray runners',d:'They keep chasing my people off the east road.',c:55},{k:'carry',to:'goro',t:'Take a parcel to Goro',d:'He stands watch inside the Home Block gate. Easy money.',c:30}]},
  hana:{n:'Doc Hana',job:'Fixes people, mostly',hi:['Sit. No? Then stand and bleed quietly.','Implants are cheap. Good ones are not.','I need parts, not excuses.'],
    q:[{k:'bring',m:{chips:6,wire:4},t:'Bring 6 chips and 4 wiring',d:'Someone\'s arm stopped listening to them.',c:45,g:{band:2}},{k:'bring',m:{circuit:3},t:'Bring 3 circuits',d:'For a heart that keeps bad time.',c:60,g:{pack:2}},{k:'bring',m:{part:4},t:'Bring 4 working components',d:'Two kids, one pair of legs between them. Not for long.',c:90,g:{band:2,pack:1}}]},
  goro:{n:'Goro',job:'Watches the gate',hi:['Day is loud. Night is worse.','They double the patrols when the sun drops. Cowards.','See those lamps? Stay near them.'],
    q:[{k:'kill',id:'riot',n:4,dark:1,t:'Take down 4 riot guards at night',d:'After dark only. I want them scared of it too.',c:110},{k:'kill',id:'stray',n:6,dark:1,t:'Take down 6 Strays at night',d:'They come up to the gate when it gets quiet.',c:90},{k:'elite',id:'',n:1,dark:1,t:'Take down an elite at night',d:'Any of the big ones. Bring back a story.',c:140,g:{rare:1}}]},
  tam:{n:'Old Tam',job:'Knows the scrap yard',hi:['Mind the pile. It moves.','I had a shop once. Then I had a fire.','The King pays no rent, you know.'],
    q:[{k:'bring',m:{steel:3},t:'Bring 3 pressed steel',d:'From the mountain. My knees say no.',c:55},{k:'body',id:'drone',n:3,t:'Harvest 3 scrap drones',d:'They take my tools. Take them back.',c:50},{k:'bring',m:{core:1},t:'Bring a boss core',d:'I want to see what keeps him running.',c:260,g:{rare:1}}]}};
const DAILY=3;
export function makeFolk({D,save,F,me,MAT,room,add,have,spend,say}){
  const day=()=>new Date().toDateString(),of=id=>{const P=D.folk||(D.folk={}),p=P[id]||(P[id]={i:0,on:false,got:0,day:day(),done:0});if(p.day!==day()){p.day=day();p.done=0}return p};
  const quest=id=>FOLK[id].q[of(id).i%FOLK[id].q.length],pay=q=>q.c+' credits'+Object.entries(q.g||{}).map(([k,n])=>', '+n+' '+MAT[k].n.toLowerCase()).join('');
  const full=(id,q=quest(id),p=of(id))=>q.k==='bring'?Object.entries(q.m).every(([k,n])=>have(k)>=n):q.k==='carry'?false:p.got>=q.n;
  // somebody carrying a parcel to this person
  const parcelFor=id=>Object.keys(FOLK).find(g=>{const p=of(g),q=quest(g);return p.on&&q.k==='carry'&&q.to===id&&D.bag.parcel>0});
  const ready=id=>!!FOLK[id]&&(!!parcelFor(id)||of(id).on&&full(id));
  function finish(g){const p=of(g),q=quest(g);D.credits+=q.c;for(const k in q.g||{}){const n=Math.min(q.g[k],room(k));if(n)add(D.bag,k,n);if(n<q.g[k])add(D.stash,k,q.g[k]-n)}p.on=false;p.got=0;p.i++;p.done++;F().sfx('loot',null);F().pop(me().u,me().v,'+'+q.c+' credits','#ffe08a',false,70)}
  function note(k,id,n,night){for(const g in FOLK){const p=of(g),q=quest(g);if(p.on&&q.k===k&&(!q.id||q.id===id)&&(!q.dark||night)&&p.got<q.n){p.got=Math.min(q.n,p.got+n);if(p.got>=q.n)say(FOLK[g].n+': job done. Come and get paid')}}}
  function html(id,{row,btn,icon,cost}){const f=FOLK[id],p=of(id),q=quest(id),from=parcelFor(id);let h=`<div class="hd">${f.job}</div><div class="say">${f.hi[(p.i+p.done+new Date().getDate())%f.hi.length]}</div>`;
    if(from)h+=row(icon('parcel',34),'Parcel from '+FOLK[from].n,'Pays '+pay(quest(from)),btn('Hand it over','give:'+from));
    if(p.on){const w=q.k==='bring'?cost(q.m):q.k==='carry'?(D.bag.parcel?'You have the parcel.':D.drops.some(d=>d.g.parcel)?'You dropped the parcel. Go and get it.':'The parcel is gone.'):`${p.got} of ${q.n}${q.dark?' · only after dark':''}`;h+=`<div class="card">${row(icon('coin',34),q.t,q.d+'<br>Pays '+pay(q),full(id)?btn('Get paid','paid:'+id):btn('Give up','quit:'+id))}<div class="hd">${w}</div></div>`}
    else if(p.done>=DAILY)h+='<div class="hd">Nothing more today. Come back tomorrow.</div>';
    else h+=`<div class="card">${row(icon('coin',34),q.t,q.d+'<br>Pays '+pay(q),q.k==='carry'&&room('parcel')<1?btn('Bag full','x',false):btn('Take it','take:'+id))}</div>`;return h}
  function act(a,id){const p=FOLK[id]&&of(id),q=FOLK[id]&&quest(id);if(!p)return false;
    if(a==='take'){if(p.on||p.done>=DAILY)return false;if(q.k==='carry'){if(D.bag.parcel||room('parcel')<1){say('One parcel at a time');return false}add(D.bag,'parcel',1)}p.on=true;p.got=0}
    else if(a==='quit'){if(q.k==='carry'&&D.bag.parcel)delete D.bag.parcel;p.on=false;p.got=0}
    else if(a==='paid'){if(!p.on||!full(id))return false;if(q.k==='bring')spend(q.m);finish(id)}
    else if(a==='give'){if(!p.on||!(D.bag.parcel>0))return false;delete D.bag.parcel;finish(id)}else return false;save();return true}
  // where a taken parcel should go, for the arrow
  const target=()=>{for(const g in FOLK){const p=of(g),q=quest(g);if(p.on&&q.k==='carry'&&D.bag.parcel)return q.to}return null};
  return{html,act,note,ready,target,name:id=>FOLK[id].n}}
