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
