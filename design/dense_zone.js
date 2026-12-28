// THE BLACK ZONE, first blockout (Dec 27): a big square with a safe zone in the middle, two ways in, and the six base
// buildings standing as plain shells on their spots. Ground picture from zone_ground.py
const S0=2300,CEN=1150,SAFE=226,OX=-2500,OY=-100,GW=5000,GH=2500,CAMY=-360,LIM={u0:10,u1:S0-10,v0:10,v1:S0-10};
const water=()=>false;
// Old Docks goes out over the water: walkway, half-sunk ship, bridge, boss island. zone_ground.py draws the same shapes
LIM.ext=(u,v)=>{const w=Math.abs(v-CEN);return(u>=-130&&u<=20&&w<30)||(u>=-480&&u<=-120&&w<75)||(u>=-540&&u<-480&&w<75-(-480-u))||(u>=-660&&u<=-500&&w<25)||Math.hypot(u+800,v-CEN)<170};
const RED=[150,64,56],TEAL=[62,108,122],OLIVE=[96,112,74],SAND=[150,120,70],GREY=[96,96,108];
const box3=(u,v,al,n,c)=>{const L=al?130:50,B=al?50:130,parts=[];for(let i=0;i<n;i++)parts.push([0,0,L,B,i*54,i*54+54,i?[c[0]*.45+52|0,c[1]*.45+48|0,c[2]*.45+44|0]:c,'cor']);return{u0:u,v0:v,u1:u+L,v1:v+B,h:n*54,parts}};
const block=(n,u,v,L,B,h,parts)=>({n,u0:u,v0:v,u1:u+L,v1:v+B,h,parts});
const BOX=[
 // the six bases, in the Gritty Neon Pixel buildings. The container stack stays containers
 block('Container stack',300,1800,200,140,108,[[0,0,200,62,0,54,TEAL,'cor'],[0,78,200,140,0,54,RED,'cor'],[30,30,170,100,54,108,SAND,'cor']]),
 put3('bar',2040,1070,{n:'Corner shop',s:1,lamp2:'116,52,104'}),
 put3('fix',1780,1960,{n:'Warehouse',s:1,e:1,lamp2:'110,76,36'}),put3('fix',1920,1960,{lamp2:'110,76,36'}),
 put3('homes',1960,470,{n:'Apartment block',s:1,lamp2:'110,84,50'}),
 put3('office',380,1230,{n:'Parking garage',s:1,lamp2:'50,104,100'}),put3('flats',540,1230,{lamp2:'92,58,38'}),
 put3('hotel',440,450,{n:'Rooftop penthouse',s:1,lamp2:'110,60,70'}),
 // the districts' own buildings
 ...[['bar',760,2180],['ramen',1010,2200],['bar2',1330,2200],['ramen',1560,2160], // Night Market
  ['flats',720,170],['homes',1040,170],['office',1350,170],['flats',1660,200], // the Alleys
  ['fix',170,760],['gear',170,1000],['fix',170,1620],['homes',200,2130], // Old Docks
  ['hotel',2200,560],['office',2200,760],['hotel',2200,1020],['office',2200,1420],['flats',2200,1620], // Tower Core
  ['ramen',2250,2000],['gear',2250,2230],['ramen',1900,2250], // Shrine Gardens
  ['homes',720,450],['gear',1900,720],['flats',470,760] // Home Block
 ].map(([a,u,v])=>put3(a,u,v,{lamp2:['92,58,38','50,104,100','110,60,70','110,84,50'][(u+v)%4]})),
 // containers for cover, on the way between them
 ...[[640,420,1,1,OLIVE],[900,250,0,2,TEAL],[1400,300,1,1,SAND],[1560,620,0,1,RED],[2100,640,1,1,TEAL],[640,700,0,1,SAND],[230,640,1,2,RED],[700,1500,1,1,TEAL],[420,1500,0,1,OLIVE],[880,1900,1,2,SAND],[1330,1700,0,1,TEAL],[1420,2080,1,1,RED],[2060,1500,0,2,OLIVE],[1620,1420,1,1,SAND],[1000,640,1,1,RED],[1500,900,0,1,TEAL],[620,2140,1,1,OLIVE],[2130,2080,0,1,SAND]].map(a=>box3(...a))];
const LAMPS=[[924,924],[1150,916],[1376,924],[1384,1150],[1376,1376],[1150,1384],[924,1376],[916,1150],[2150,1060],[1060,2150],[600,1150],[1150,600],[1750,1240],[1240,1750]].map(([u,v])=>({u,v,lamp:1,u0:u-3,v0:v-3,u1:u+3,v1:v+3}));
const PROPS=[];
for(const[i,al,u,v,dir]of[[1,1,1500,1205,5],[2,0,1090,400,0],[0,0,1215,1800,3],[3,1,350,1090,2],[2,1,1900,1205,2],[1,0,1090,1640,3],[0,1,640,1095,5],[3,0,1215,720,0],[1,1,900,2150,5],[2,0,2180,900,3]])PROPS.push({car:i,al,dir,prop:-1,u,v,z:1,u0:u-(al?40:18),v0:v-(al?18:40),u1:u+(al?40:18),v1:v+(al?18:40)});
const tag=(t,u,v)=>({t,x:X(u,v),y:Y(u,v)});
const TAGS=[tag('Safe zone',1150,1150),tag('Old Docks',300,1150),tag('Half-sunk ship',-300,1150),tag('Leviathan island',-850,1100),tag('The Alleys',1150,300),tag('Home Block',760,760),tag('Night Market',1150,2040),tag('Tower Core',2040,1150),tag('Shrine Gardens',1860,1860),tag('Your base',420,1990),tag('Workbench',1045,940),tag('Stash',950,1070),tag('Trader',1238,965),tag('To Docks (A)',2250,1150),tag('To Docks (B)',1150,2250),...BOX.slice(0,6).map(b=>tag(b.n,(b.u0+b.u1)/2,b.v1+50))];
// district dressing from the same pixel set: torii in the gardens, lanterns and stalls in the market, barrels and crates at the docks
// safe zone: the trader's stall, the workbench and the stash
for(const[i,u,v,z]of[[8,1238,955,2],[29,1045,955,2],[28,955,1045,2]])PROPS.push({prop:i,u,v,z,u0:u-22,v0:v-22,u1:u+22,v1:v+22});
for(const[i,u,v]of[[15,1860,1840],[15,2160,1900],[11,1830,2140],[11,2150,1960],[11,1960,2180],[7,900,1870],[7,1300,1870],[8,1010,1840],[8,1330,1850],[9,780,1860],[12,240,900],[12,260,1280],[6,230,1520],[6,420,900],[0,1820,900],[14,1840,640],[10,620,560],[10,800,1760],[5,1000,200],[14,1500,260]])PROPS.push({prop:i,u,v,z:2,u0:u-14,v0:v-14,u1:u+14,v1:v+14});
LIM.keepClear=p=>p.u0<140&&p.v1>1110&&p.v0<1190; // nothing may stand in the way onto the walkway
const PATHS=[],COUNT=[],STAND=[[1238,997,0]];
const AREAS=[[60,60,760,760,8,[0,2,4,3]],[800,60,1500,760,8,[0,2,3,4,5]],[1560,60,2240,760,8,[0,2,4,8,10]],[60,800,760,1500,7,[2,4,0,8]],[1560,800,2240,1500,7,[0,2,3]],[60,1560,760,2240,8,[0,2,4,3,4,9]],[800,1560,1500,2240,8,[0,2,3,4,2,8]],[1560,1560,2240,2240,8,[0,2,4,3,9]]];
const inSafe=(u,v)=>Math.abs(u-CEN)<SAFE&&Math.abs(v-CEN)<SAFE;
const danger=(u,v)=>!inSafe(u,v);
const zone=(u,v)=>inSafe(u,v)?'Safe zone':u<590?'Old Docks':u>1710?(v>1710?'Shrine Gardens':'Tower Core'):v<590?'The Alleys':v>1710?'Night Market':'Home Block';
const CABLES=[],HOLO=[],STEAM=[];
const START=[2200,1150],SPOTS=[{kind:'bench',u:1045,v:990},{kind:'locker',u:990,v:1045},{kind:'trader',u:1238,v:1027},{kind:'base',u:420,v:1990}];
const backlit=()=>0,doored=()=>0,TRAFFIC=0,ODDS=[.34,.34];
const EXITS=[{at:(u,v)=>u>2276&&v>1080&&v<1220,to:'docks.html'},{at:(u,v)=>v>2276&&u>1080&&u<1220,to:'docks.html'}];
// [kind, level, u, v]
const CAMPS=[['stray',2,1700,1240],['stray',2,1240,1750],['runner',2,1010,1760],
 ['drone',3,1700,560],['stray',3,620,1200],['runner',3,520,1400],
 ['stray',3,560,1720],['stray',3,620,1900],['drone',3,1900,1700],['stray',3,1500,2000],
 ['stray',4,700,560],['stray',4,560,640],['drone',4,900,420],['runner',4,620,300],['brute',5,520,520],
 // the world bosses, two to a district
 ['junk',5,700,700],['warden',5,700,1600],['titan',5,320,880],['leviathan',5,-800,1150],['oni',5,880,320],['widow',5,1420,320],['lantern',5,880,1980],['vendor',5,1420,1980],['sentinel',5,1960,760],['shogun',5,1980,1420],['komainu',5,2080,1790],['fox',5,2070,2080],
 // Tower Core: what serves the Core Sentinel
 ['shard',3,1830,640],['crawler',3,1780,860],['guard_s',4,1840,720],['orb',4,1850,1160],['rifle',4,1770,1260],['repair',3,1860,1320],['ring',3,1780,1500],
 ['knight',5,2070,860],['mech',5,1850,1560],['twin',5,1840,540],['lord',5,2080,1200],
 // beside each of the other bosses, their people
 ['scavenger',3,640,830],['riot',3,640,1470],['diver',3,320,1040],['cultist',3,320,1260],['punk',3,1060,320],['stalker',3,1240,320],
 ['bearer',3,1060,1980],['seller',3,1240,1980],['monk',3,1920,1880],['footman',3,2110,1300],['maiden',3,1900,2060]];
const CHARGES=[[1850,1650],[500,700]];

// denser Home Block: more of the same buildings in tight streets, clutter, lamps, parked cars. Courtyards stay clear for the bosses and their people
{const arts=['flats','homes','ramen','office','bar2','gear','bar','fix','hotel'],keep=[[700,700,110],[700,1600,110],[640,830,55],[640,1470,55],[420,1990,90]];let k=0;
 const hit=(a,b,g)=>a.u0<b.u1+g&&a.u1>b.u0-g&&a.v0<b.v1+g&&a.v1>b.v0-g,strip=[{u0:1080,u1:1220,v0:0,v1:S0},{u0:0,u1:S0,v0:1080,v1:1220},{u0:CEN-SAFE,u1:CEN+SAFE,v0:CEN-SAFE,v1:CEN+SAFE}];
 // long apartment blocks: the same building two or three times, wall to wall
 const long=['flats','homes','hotel','bar2','ramen'];
 for(const n of[3,2,1])for(let u=600;u<=1580;u+=8)for(let v=600;v<=1580;v+=8){const al=(k>>1)&1^(k&1),art=n>1?long[k%5]:arts[k%9],L=127*n;
  const whole={u0:u,v0:v,u1:u+(al?L:127),v1:v+(al?127:L)};if(whole.u1>1710||whole.v1>1710)continue;
  if(strip.some(s=>hit(whole,s,14))||BOX.some(o=>hit(whole,o,50))||LAMPS.some(l=>hit(whole,l,16))||PROPS.some(p=>hit(whole,p,10))||keep.some(([x,y,r])=>Math.hypot(Math.max(whole.u0-x,0,x-whole.u1),Math.max(whole.v0-y,0,y-whole.v1))<r))continue;
  for(let i=0;i<n;i++)BOX.push(put3(art,u+127+(al?127*i:0),v+127+(al?0:127*i),{lamp2:['92,58,38','50,104,100','110,60,70','110,84,50'][k%4]}));k++}
 for(let t=600;t<1700;t+=130)for(const[u,v]of[[t,1072],[t,1228],[1072,t],[1228,t]])if(!inSafe(u,v))LAMPS.push({u,v,lamp:1,u0:u-3,v0:v-3,u1:u+3,v1:v+3})}
{const way=LIM.keepClear;LIM.keepClear=p=>way(p)||(p.z!==2&&inSafe((p.u0+p.u1)/2,(p.v0+p.v1)/2))} // no clutter in the safe zone
