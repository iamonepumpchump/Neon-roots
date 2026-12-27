// THE BLACK ZONE, first blockout (Dec 27): a big square with a safe zone in the middle, two ways in, and the six base
// buildings standing as plain shells on their spots. Ground picture from zone_ground.py
const S0=2300,CEN=1150,SAFE=320,OX=-2500,OY=-100,GW=5000,GH=2500,CAMY=-360,LIM={u0:10,u1:S0-10,v0:10,v1:S0-10};
const water=()=>false;
const RED=[150,64,56],TEAL=[62,108,122],OLIVE=[96,112,74],SAND=[150,120,70],GREY=[96,96,108];
const box3=(u,v,al,n,c)=>{const L=al?130:50,B=al?50:130,parts=[];for(let i=0;i<n;i++)parts.push([0,0,L,B,i*54,i*54+54,i?[c[0]*.45+52|0,c[1]*.45+48|0,c[2]*.45+44|0]:c,'cor']);return{u0:u,v0:v,u1:u+L,v1:v+B,h:n*54,parts}};
const block=(n,u,v,L,B,h,parts)=>({n,u0:u,v0:v,u1:u+L,v1:v+B,h,parts});
const BOX=[
 // the six bases
 block('Container stack',300,1800,200,140,108,[[0,0,200,62,0,54,TEAL,'cor'],[0,78,200,140,0,54,RED,'cor'],[30,30,170,100,54,108,SAND,'cor']]),
 block('Corner shop',1870,930,180,160,100,[[0,0,180,160,0,90,[96,112,74],'wall',{t:'SHOP',side:0,z:66,c:[190,255,150],door:90}],[20,20,80,70,90,100,[84,90,84],'']]),
 block('Warehouse',1650,1800,320,230,176,[[0,0,320,230,0,140,[122,100,66],'cor',{t:'DEPOT',side:0,z:100,c:[255,170,84],door:110}],[30,30,140,130,140,176,[104,92,76],'cor']]),
 block('Apartment block',1800,330,180,160,300,[[0,0,180,160,0,280,[110,88,140],'win'],[30,30,100,90,280,300,[84,80,94],'']]),
 block('Parking garage',260,1020,300,230,168,[0,1,2].flatMap(i=>[[0,0,300,230,i*56,i*56+16,[128,132,142],''],[0,0,300,230,i*56+16,i*56+56,[86,90,102],'win']])),
 block('Rooftop penthouse',270,270,240,220,330,[[0,0,240,220,0,260,[96,80,128],'win'],[50,40,190,180,260,330,[186,146,80],'win']]),
 // containers for cover, on the way between them
 ...[[640,420,1,1,OLIVE],[900,250,0,2,TEAL],[1400,300,1,1,SAND],[1560,620,0,1,RED],[2100,640,1,1,TEAL],[640,700,0,1,SAND],[230,640,1,2,RED],[700,1500,1,1,TEAL],[420,1500,0,1,OLIVE],[880,1900,1,2,SAND],[1330,1700,0,1,TEAL],[1420,2080,1,1,RED],[2060,1500,0,2,OLIVE],[1620,1420,1,1,SAND],[1000,640,1,1,RED],[1500,900,0,1,TEAL],[620,2140,1,1,OLIVE],[2130,2080,0,1,SAND]].map(a=>box3(...a)),
 // safe zone: workbench, stash and the trader's stall
 block('Trader stall',1190,872,96,34,70,[[0,0,96,34,0,30,[120,84,56],'plank'],[0,0,10,10,30,70,[90,90,100],''],[86,0,10,10,30,70,[90,90,100],''],[0,0,96,34,70,80,[150,64,56],'cor']]),
 block('Workbench',1010,940,70,40,34,[[0,0,70,40,0,26,[120,84,56],'plank'],[10,8,40,30,26,34,[90,90,100],'']]),
 block('Locker',940,1010,40,70,66,[[0,0,40,70,0,66,[60,110,120],'cor']])];
const LAMPS=[[830,830],[1150,822],[1470,830],[1478,1150],[1470,1470],[1150,1478],[830,1470],[822,1150],[2150,1060],[1060,2150],[600,1150],[1150,600],[1750,1240],[1240,1750]].map(([u,v])=>({u,v,lamp:1,u0:u-3,v0:v-3,u1:u+3,v1:v+3}));
const PROPS=[];
for(const[i,al,u,v,dir]of[[1,1,1500,1205,5],[2,0,1090,400,0],[0,0,1215,1800,3],[3,1,350,1090,2],[2,1,1900,1205,2],[1,0,1090,1640,3],[0,1,640,1095,5],[3,0,1215,720,0],[1,1,900,2150,5],[2,0,2180,900,3]])PROPS.push({car:i,al,dir,prop:-1,u,v,z:1,u0:u-(al?40:18),v0:v-(al?18:40),u1:u+(al?40:18),v1:v+(al?18:40)});
const tag=(t,u,v)=>({t,x:X(u,v),y:Y(u,v)});
const TAGS=[tag('Safe zone',1150,1150),tag('Your base',420,1990),tag('Workbench',1045,940),tag('Stash',950,1070),tag('Trader',1238,900),tag('To Docks (A)',2250,1150),tag('To Docks (B)',1150,2250),...BOX.slice(0,6).map(b=>tag(b.n,(b.u0+b.u1)/2,b.v1+50))];
const PATHS=[],COUNT=[],STAND=[[1238,932,0]];
const AREAS=[[60,60,760,760,16,[0,2,4,3]],[800,60,1500,760,16,[0,2,3,4,5]],[1560,60,2240,760,16,[0,2,4,8,10]],[60,800,760,1500,14,[2,4,0,8]],[1560,800,2240,1500,14,[0,2,3]],[60,1560,760,2240,16,[0,2,4,3,8,9]],[800,1560,1500,2240,16,[0,2,3,4,5,8]],[1560,1560,2240,2240,16,[0,2,4,3,9]]];
const inSafe=(u,v)=>Math.abs(u-CEN)<SAFE&&Math.abs(v-CEN)<SAFE;
const danger=(u,v)=>!inSafe(u,v);
const zone=(u,v)=>inSafe(u,v)?'Safe zone':'Black zone';
const CABLES=[],HOLO=[],STEAM=[];
const START=[2200,1150],SPOTS=[{kind:'bench',u:1045,v:990},{kind:'locker',u:990,v:1045},{kind:'trader',u:1238,v:962},{kind:'base',u:420,v:1990}];
const backlit=()=>0,doored=()=>0,TRAFFIC=0,ODDS=[.34,.34];
const EXITS=[{at:(u,v)=>u>2276&&v>1080&&v<1220,to:'docks.html'},{at:(u,v)=>v>2276&&u>1080&&u<1220,to:'docks.html'}];
// [kind, level, u, v]
const CAMPS=[['stray',2,1700,1240],['runner',2,1760,1010],['stray',2,1240,1750],['runner',2,1010,1760],
 ['drone',3,1700,560],['stray',3,1900,620],['stray',3,620,1200],['runner',3,520,1400],
 ['stray',3,560,1720],['stray',3,620,1900],['drone',3,1900,1700],['stray',3,1500,2000],
 ['stray',4,700,560],['stray',4,560,640],['drone',4,900,420],['runner',4,620,300],['brute',5,640,640]];
const CHARGES=[[1850,1650],[500,700]];
