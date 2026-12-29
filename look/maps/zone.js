// THE BLACK ZONE, first blockout (Dec 27): a big square with a safe zone in the middle, two ways in, and the six base
// buildings standing as plain shells on their spots. Ground picture from zone_ground.py
const S0=2300,CEN=1150,SAFE=226,OX=-2500,OY=-420,GW=5000,GH=2820,CAMY=-360,LIM={u0:10,u1:S0-10,v0:10,v1:S0-10};
// THE OLD DOCKS (one place since Dec 29, the separate docks page is gone): a harbour basin cut into the west side, the boat bridge over
// it, the fish quay north of it and the Titan's quay south of it. m = keep this far from the edge; below 0 it also means open sea
const water=(u,v,m=0)=>(u<300+m&&v>560-m&&v<800+m&&!(u>110+m&&u<210-m))||(u>40-m&&u<100+m&&v>1290-m&&v<1350+m)||(m<0&&u<m&&u+v>-800&&!LIM.ext(u,v));
// Old Docks goes out over the water: walkway, half-sunk ship, bridge, boss island. zone_ground.py draws the same shapes
LIM.ext=(u,v)=>{const w=Math.abs(v-CEN);return(u>=-130&&u<=20&&w<30)||(u>=-480&&u<=-120&&w<75)||(u>=-540&&u<-480&&w<75-(-480-u))||(u>=-660&&u<=-500&&w<25)||Math.hypot(u+800,v-CEN)<170};LIM.sea=[-900,0,300,2300];
const RED=[150,64,56],TEAL=[62,108,122],OLIVE=[96,112,74],SAND=[150,120,70],GREY=[96,96,108];
const box3=(u,v,al,n,c)=>{const L=al?130:50,B=al?50:130,parts=[];for(let i=0;i<n;i++)parts.push([0,0,L,B,i*54,i*54+54,i?[c[0]*.45+52|0,c[1]*.45+48|0,c[2]*.45+44|0]:c,'cor']);return{u0:u,v0:v,u1:u+L,v1:v+B,h:n*54,parts}};
const boat=(u,v,c)=>({u0:u,v0:v,u1:u+150,v1:v+56,h:86,float:1,parts:[[0,0,150,56,0,20,c,'plank'],[12,6,138,50,20,24,[120,96,66],'plank'],[24,10,70,46,24,60,[146,140,130],'win'],[30,16,64,40,60,66,[90,60,54],''],[104,24,110,30,24,86,[70,60,54],'']]});
const block=(n,u,v,L,B,h,parts)=>({n,u0:u,v0:v,u1:u+L,v1:v+B,h,parts});
const BOX=[
 // the six bases, in the Gritty Neon Pixel buildings. The container stack stays containers
 block('Container stack',300,1800,200,140,108,[[0,0,200,62,0,54,TEAL,'cor'],[0,78,200,140,0,54,RED,'cor'],[30,30,170,100,54,108,SAND,'cor']]),
 put3('bar',2040,1070,{n:'Corner shop',s:1,lamp2:'116,52,104'}),
 put3('fix',1780,1960,{n:'Warehouse',s:1,e:1,lamp2:'110,76,36'}),put3('fix',1920,1960,{lamp2:'110,76,36'}),
 put3('homes',1960,470,{n:'Apartment block',s:1,lamp2:'110,84,50'}),
 put3('office',380,1230,{n:'Parking garage',s:1,lamp2:'50,104,100'}),
 put3('hotel',440,450,{n:'Rooftop penthouse',s:1,lamp2:'110,60,70'}),
 // the districts' own buildings
 ...[['bar',760,2180],['ramen',1010,2200],['bar2',1330,2200],['ramen',1560,2160], // Night Market
  ['flats',720,170],['homes',1040,170],['office',1350,170],['flats',1660,200], // the Alleys
  ['fix',170,1620],['homes',200,2130], // Old Docks
  ['hotel',2200,560],['office',2200,760],['hotel',2200,1020],['office',2200,1420],['flats',2200,1620], // Tower Core
  ['ramen',2250,2000],['gear',2250,2230],['ramen',1900,2250], // Shrine Gardens
  ['homes',720,450],['gear',1900,720] // Home Block
 ].map(([a,u,v])=>put3(a,u,v,{lamp2:['92,58,38','50,104,100','110,60,70','110,84,50'][(u+v)%4]})),
 // containers for cover, on the way between them
 ...[[640,420,1,1,OLIVE],[900,250,0,2,TEAL],[1400,300,1,1,SAND],[1560,620,0,1,RED],[2100,640,1,1,TEAL],[640,700,0,1,SAND],[700,1500,1,1,TEAL],[420,1500,0,1,OLIVE],[880,1900,1,2,SAND],[1330,1700,0,1,TEAL],[1420,2080,1,1,RED],[2060,1500,0,2,OLIVE],[1620,1420,1,1,SAND],[1000,640,1,1,RED],[1500,900,0,1,TEAL],[620,2140,1,1,OLIVE],[2130,2080,0,1,SAND]].map(a=>box3(...a)),
 // the Old Docks: fish processor, crane, moored boats and the container yard
 {n:'Fish processor',s:1,u0:30,v0:340,u1:300,v1:510,h:150,lamp2:'60,104,116',parts:[[0,0,270,170,0,112,[84,112,120],'wall',{t:'FISH',side:0,z:84,c:[120,236,232],door:150}],[30,20,120,90,112,140,[104,104,112],'cor'],[180,30,200,50,112,150,[90,84,84],''],[215,30,235,50,112,142,[90,84,84],'']]},
 {n:'Crane',open:1,u0:-200,v0:1290,u1:120,v1:1350,h:330,parts:[[240,0,300,60,0,16,[92,88,92],''],[246,6,258,18,16,226,[170,126,50],''],[282,6,294,18,16,226,[170,126,50],''],[246,42,258,54,16,226,[170,126,50],''],[282,42,294,54,16,226,[170,126,50],''],[240,2,300,58,120,128,[140,102,42],''],[0,20,320,40,226,244,[186,138,54],'cor'],[232,8,284,52,244,286,[104,96,92],'win'],[266,24,276,36,286,326,[170,126,50],''],[290,14,318,46,212,240,[86,82,88],''],[60,29,63,32,120,226,[30,28,34],''],[46,20,76,40,108,120,[120,60,50],'']]},
 boat(-80,630,[120,58,50]),boat(-250,400,[58,86,110]),boat(-230,1480,[84,100,66]),boat(-300,820,[110,84,52]),
 box3(330,40,0,2,RED),box3(330,190,1,1,TEAL),box3(40,30,1,1,OLIVE),box3(190,30,1,2,SAND),box3(30,960,0,1,TEAL),box3(470,860,1,1,RED),box3(470,930,1,2,OLIVE),box3(200,1400,1,1,TEAL)];
const LAMPS=[[924,924],[1150,916],[1376,924],[1384,1150],[1376,1376],[1150,1384],[924,1376],[916,1150],[2150,1060],[1060,2150],[600,1150],[1150,600],[1750,1240],[1240,1750],[330,540],[330,820],[90,540],[90,820],[440,60],[600,60],[310,300],[30,1240],[1060,60],[1240,60]].map(([u,v])=>({u,v,lamp:1,u0:u-3,v0:v-3,u1:u+3,v1:v+3}));
const PROPS=[];
for(const[i,al,u,v,dir]of[[1,1,1500,1205,5],[2,0,1090,400,0],[0,0,1215,1800,3],[3,1,350,1090,2],[2,1,1900,1205,2],[1,0,1090,1640,3],[0,1,640,1095,5],[3,0,1215,720,0],[1,1,900,2150,5],[2,0,2180,900,3]])PROPS.push({car:i,al,dir,prop:-1,u,v,z:1,u0:u-(al?40:18),v0:v-(al?18:40),u1:u+(al?40:18),v1:v+(al?18:40)});
const tag=(t,u,v)=>({t,x:X(u,v),y:Y(u,v)});
const TAGS=[tag('Safe zone',1150,1150),tag('Old Docks',380,540),tag('Boat bridge',160,680),tag('Titan quay',250,900),tag('Green room',126,286),tag('To Uptown',520,40),tag('To Uptown',1150,40),tag('Half-sunk ship',-300,1150),tag('Leviathan island',-850,1100),tag('The Alleys',1150,300),tag('Home Block',760,760),tag('Night Market',1150,2040),tag('Tower Core',2040,1150),tag('Shrine Gardens',1860,1860),tag('Your base',420,1990),tag('Workbench',1045,940),tag('Stash',950,1070),tag('Trader',1238,965),tag('To Uptown',2250,1150),tag('To Uptown',1150,2250),...BOX.slice(0,6).map(b=>tag(b.n,(b.u0+b.u1)/2,b.v1+50))];
// district dressing from the same pixel set: torii in the gardens, lanterns and stalls in the market, barrels and crates at the docks
// safe zone: the trader's stall, the workbench and the stash
for(const[i,u,v,z]of[[8,1238,955,2],[29,1045,955,2],[28,955,1045,2]])PROPS.push({prop:i,u,v,z,u0:u-22,v0:v-22,u1:u+22,v1:v+22});
for(const[i,u,v]of[[15,1860,1840],[15,2160,1900],[11,1830,2140],[11,2150,1960],[11,1960,2180],[7,900,1870],[7,1300,1870],[8,1010,1840],[8,1330,1850],[9,780,1860],[12,420,900],[12,260,1280],[6,230,1520],[6,420,900],[0,1820,900],[14,1840,640],[10,620,560],[10,800,1760],[5,1000,200],[14,1500,260]])PROPS.push({prop:i,u,v,z:2,u0:u-14,v0:v-14,u1:u+14,v1:v+14});
LIM.keepClear=p=>p.u0<140&&p.v1>1110&&p.v0<1190||p.u1>450&&p.u0<590&&p.v0<130||p.u1>1080&&p.u0<1220&&p.v0<130||p.u1>100&&p.u0<220&&p.v1>510&&p.v0<850; // nothing may stand in the way onto the walkway
const PATHS=[],COUNT=[],STAND=[[1238,997,0],[110,532,0]];
const AREAS=[[600,60,760,760,5,[0,2,4,3]],[800,60,1500,760,8,[0,2,3,4,5]],[1560,60,2240,760,8,[0,2,4,8,10]],[320,800,760,1500,6,[2,4,0,8]],[1560,800,2240,1500,7,[0,2,3]],[60,1560,760,2240,8,[0,2,4,3,4,9]],[800,1560,1500,2240,8,[0,2,3,4,2,8]],[1560,1560,2240,2240,8,[0,2,4,3,9]],
 // the docks' own, kept last so the other districts' clutter stays where it was
 [20,20,320,95,4,[0,3,2]],[310,60,440,320,6,[0,2,3,4]],[20,515,300,550,3,[0,3]],[20,810,300,1080,6,[0,3,4]],[20,1230,280,1600,6,[0,2,3,4]]];
const inSafe=(u,v)=>Math.abs(u-CEN)<SAFE&&Math.abs(v-CEN)<SAFE;
const danger=(u,v)=>!inSafe(u,v);
const zone=(u,v)=>inSafe(u,v)?'Safe zone':u<590?(u<0?(u<-630?'Old Docks · Leviathan island':u<-120?'Old Docks · Half-sunk ship':'Old Docks · Sea walkway'):v>560&&v<800&&u<300?'Old Docks · Boat bridge':v>=800&&v<1080?'Old Docks · Titan quay':v<560?'Old Docks · Fish quay':'Old Docks'):u>1710?(v>1710?'Shrine Gardens':'Tower Core'):v<590?'The Alleys':v>1710?'Night Market':'Home Block';
const CABLES=[],HOLO=[[220,526,96,64,38,1,0]],STEAM=[[220,370],[90,540],[250,1380],[520,1040]];
// the roads out of Uptown each arrive in the district they are named after
const START={'#docks':[520,90],'#alleys':[1150,90],'#market':[1150,2210]}[location.hash]||[2200,1150],SPOTS=[{kind:'bench',u:1045,v:990},{kind:'locker',u:990,v:1045},{kind:'trader',u:1238,v:1027},{kind:'base',u:420,v:1990},{kind:'process',u:205,v:512},...[[60,574],[250,574],[60,786],[250,786],[286,640],[286,730],[96,680],[224,680],[-14,530],[-14,880],[-14,1020],[-14,1420],[-14,1660]].map(([u,v])=>({kind:'fish',u,v}))];
const backlit=()=>0,doored=b=>b.n==='Fish processor',TRAFFIC=0,ODDS=[.34,.34];
const EXITS=[{at:(u,v)=>u>2276&&v>1080&&v<1220,to:'look.html#home'},{at:(u,v)=>v>2276&&u>1080&&u<1220,to:'look.html#market'},{at:(u,v)=>v<24&&u>460&&u<580,to:'look.html#docks'},{at:(u,v)=>v<24&&u>1080&&u<1220,to:'look.html#alleys'}];
// [kind, level, u, v]
const CAMPS=[['stray',2,1700,1240],['stray',2,1240,1750],['runner',2,1010,1760],
 ['drone',3,1700,560],['stray',3,620,1200],['runner',3,520,1400],
 ['stray',3,560,1720],['stray',3,620,1900],['drone',3,1900,1700],['stray',3,1500,2000],
 ['stray',4,700,560],['stray',4,560,640],['drone',4,900,420],['runner',4,620,300],['brute',5,240,1470],
 // the world bosses, two to a district
 ['junk',5,700,700],['warden',5,700,1600],['titan',5,320,880],['leviathan',5,-800,1150],['oni',5,880,320],['widow',5,1420,320],['lantern',5,880,1980],['vendor',5,1420,1980],['sentinel',5,1960,760],['shogun',5,1980,1420],['komainu',5,2080,1790],['fox',5,2070,2080],
 // Tower Core: what serves the Core Sentinel
 ['shard',3,1830,640],['crawler',3,1780,860],['guard_s',4,1840,720],['orb',4,1850,1160],['rifle',4,1770,1260],['repair',3,1860,1320],['ring',3,1780,1500],
 ['knight',5,2070,860],['mech',5,1850,1560],['twin',5,1840,540],['lord',5,2080,1200],
 // beside each of the other bosses, their people
 ['scavenger',3,640,830],['riot',3,640,1470],['diver',3,320,1040],['cultist',3,320,1260],['punk',3,1060,320],['stalker',3,1240,320],
 ['bearer',3,1060,1980],['seller',3,1240,1980],['monk',3,1920,1880],['footman',3,2110,1300],['maiden',3,1900,2060],
 // Home Block elite
 ['sawchief',4,960,680],['crusher',4,1640,940],['giant',4,1360,720],['priest',4,620,950],
 ['captain',4,740,1340],['sniper',4,1100,1560],['van',4,1560,1340],['handler',4,1640,1680]];
// the harbour's own: strays on the boat bridge and the fish quay
CAMPS.push(['stray',3,150,640],['runner',3,170,720],['stray',3,380,620],['stray',2,60,310]);
const CHARGES=[[1850,1650],[360,700]];
// the freighter comes in over the harbour. Each route: where it drops its crates
const FREIGHT=[[[400,560],[420,840],[250,1260]],[[60,900],[400,1000],[640,1040]],[[540,240],[390,540],[560,900]]];
// THE GREEN CARD ROOM, the yard at the north end of the Old Docks (floor plan approved with an elite at the closet door). Walls are thin blocks
// so people sort behind and in front of them. The front ones fade when you are inside
const RU=-310,RV=50,ROOM={o:[RU,RV],u0:350+RU,v0:50+RV,u1:600+RU,v1:210+RV,floor:[[350,50,530,210],[530,100,600,210]].map(([a,b,c,d])=>[a+RU,b+RV,c+RU,d+RV]),door:null,
 mobs:[['stray',390,99],['stray',465,92],['stray',470,170],['guard',500,156]].map(([k,u,v])=>[k,u+RU,v+RV]),boxes:[['weapon',373,180],['gear',500,74],['supply',564,135]].map(([k,u,v])=>[k,u+RU,v+RV])};
{const wall=(u0,v0,u1,v1,back)=>{u0+=RU;u1+=RU;v0+=RV;v1+=RV;const h=back?56:44,b={n:'room',u0,v0,u1,v1,h,cut:!back,parts:[[0,0,u1-u0,v1-v0,0,h,[92,104,98],'cor']]};BOX.push(b);return b};
 wall(350,50,358,210,1);wall(358,50,530,58,1);wall(530,100,600,108,1);
 wall(522,58,530,135);wall(522,180,530,210);wall(358,202,408,210);wall(464,202,522,210);wall(592,108,600,210);wall(530,202,592,210);
 ROOM.door=wall(408,202,464,210);ROOM.door.parts[0][6]=[64,150,92]}
