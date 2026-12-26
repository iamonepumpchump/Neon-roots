const OX=-900,OY=-60,GW=1900,GH=1160,CAMY=-60,LIM={u0:130,u1:900,v0:130,v1:900};
const water=()=>false,BOX=[];
const LAMPS=[[560,560],[270,600],[270,280],[570,270],[700,690],[180,690]].map(([u,v])=>({u,v,lamp:1,u0:u-3,v0:v-3,u1:u+3,v1:v+3}));
const PROPS=[[6,230,440,1.2],[12,246,470,.7],[10,590,640,1.2],[6,630,430,1.1],[9,220,560,.9],[13,690,620,1.2],[30,610,330,.85],[12,420,640,.7]].map(([i,u,v,z])=>({prop:i,u,v,z,u0:u-12,v0:v-12,u1:u+12,v1:v+12}));
for(const[i,al,u,v,dir]of[[2,1,520,700,2],[1,1,200,740,5]])PROPS.push({car:i,al,dir,prop:-1,u,v,z:1,u0:u-40,v0:v-18,u1:u+40,v1:v+18});
const TAGS=[],PATHS=[],COUNT=[],STAND=[],AREAS=[],danger=()=>1,zone=()=>'Black zone plot',CABLES=[],HOLO=[],STEAM=[],START=[412,600],SPOTS=[],backlit=()=>0,doored=()=>0,TRAFFIC=0,ODDS=[0,0],EXITS=[],CAMPS=[],CHARGES=[];
