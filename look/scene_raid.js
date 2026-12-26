// ===== THE RAID, as a short scene that plays by itself ===== t is seconds into the scene
const byId=id=>BOX.find(b=>b.id===id),LEN=49;mark=()=>{};down=1;lit=false;spots.length=0;
let S=0,paused=false,did=new Set(),fxs=[],sheets={},dead={},flash=0,timer=null,mapOn=false,emp=false,coreOff=false,lob=null,charge=null,rest=0;
const tint=m=>{const c=document.createElement('canvas');c.width=img.hero.width;c.height=img.hero.height;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(img.hero,0,0);const im=q.getImageData(0,0,c.width,c.height),d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]){const r=d[i],g=d[i+1],b=d[i+2];if(b>r+4||Math.abs(r-b)<14){const l=(r+g+b)/3;d[i]=Math.min(255,l*m[0]);d[i+1]=Math.min(255,l*m[1]);d[i+2]=Math.min(255,l*m[2])}}q.putImageData(im,0,0);return c};
// who does what: [second, u, v] stops. Walking between them is worked out
const CAST={
 own:{c:'#5fd6d6',keys:[[0,452,450],[3,420,452],[9,420,452],[10,446,430],[16,446,430],[17,452,372],[24,452,372],[25,470,392],[31,470,392],[32,452,430],[41,452,430],[42.4,408,490],[49,408,490]],see:[[3,420,480],[10,410,520],[17,410,470],[25,415,420],[32,400,470],[42.4,408,520]],kneel:[[17,24],[42.6,46]]},
 r1:{c:'#ff6a5a',raid:1,keys:[[3.4,360,860],[7.4,392,592],[13,392,592],[14,370,650],[15.8,370,650],[17.6,405,540],[18.6,408,470],[20,430,410],[33,430,410]],see:[[7.4,400,500],[14,408,520],[20,452,380]],fall:33},
 r2:{c:'#ff6a5a',raid:1,keys:[[3.8,390,880],[8,420,604],[10.4,420,604],[11.4,410,536],[13,410,536],[14,440,640],[16,440,640],[18,412,540],[19.5,404,440],[23.5,404,440],[24.2,412,434],[36,412,434]],see:[[8,410,500],[11.4,410,500],[14,408,520],[19.5,452,380],[24.2,412,400]],kneel:[[11.5,13]],fall:35.4},
 r3:{c:'#ff6a5a',raid:1,keys:[[4,350,890],[8.2,350,610],[13.4,350,610],[14.2,330,655],[15.6,330,655],[17,400,545],[18.2,412,480],[19.6,420,462]],see:[[8.2,400,500],[14.2,408,520],[18.2,452,380]],fall:19.6},
 r4:{c:'#ff6a5a',raid:1,keys:[[4.3,410,905],[8.4,450,630],[13.6,450,630],[14.4,480,660],[17,480,660],[19.6,408,545],[21.4,362,440],[29.5,362,440],[33,362,440],[35.4,408,520],[41,120,820]],see:[[8.4,410,500],[14.4,408,520],[21.4,340,410]],kneel:[[21.6,30]]},
 h1:{c:'#ffce78',keys:[[27.6,880,560],[31,500,560],[32,424,548],[34,420,500],[41,420,500],[45,760,600]],see:[[31,410,500],[34,412,430]]},
 h2:{c:'#ffce78',keys:[[28,900,590],[31.6,520,590],[33,440,560],[35,430,520],[41,430,520],[45.6,790,630]],see:[[31.6,410,500],[35,400,450]]}};
const where=(a,t)=>{const k=a.keys;if(t<=k[0][0])return[k[0][1],k[0][2],0,0,0];for(let i=1;i<k.length;i++)if(t<k[i][0]){const[p,q]=[k[i-1],k[i]],f=(t-p[0])/(q[0]-p[0]),du=q[1]-p[1],dv=q[2]-p[2];return[p[1]+du*f,p[2]+dv*f,du,dv,Math.hypot(du,dv)/(q[0]-p[0])]}const l=k[k.length-1];return[l[1],l[2],0,0,0]};
window.acts=[];
function placeCast(t){acts=[];for(const id in CAST){const a=CAST[id],[u,v,du,dv,sp]=where(a,t);if(t<a.keys[0][0]&&id!=='own')continue;if(a.fall&&t>a.fall+4)continue;if(id==='r4'&&t>40.5)continue;if(id[0]==='h'&&t>45.5)continue;let dir=a.dir??0;if(sp>4)dir=heading(du-dv,(du+dv)/2);else{const s=a.see.filter(s=>s[0]<=t+.05).pop();if(s){const x=s[1]-u,y=s[2]-v;dir=heading(x-y,(x+y)/2)}}a.dir=dir;a.u=u;a.v=v;acts.push(Object.assign(a,{id,sp,t,down:a.fall&&t>=a.fall?t-a.fall:0,kn:(a.kneel||[]).some(([p,q])=>t>=p&&t<q)}))}}
function drawAct(a,x,y,now){const pic=sheets[a.id[0]]||img.hero;if(a.down){const q=Math.min(1,a.down/.7),air=Math.sin(Math.min(1,q/.6)*Math.PI)*16,al=Math.min(1,(4-a.down)*1.5);for(const c of night?[g,eg]:[g]){c.save();c.globalAlpha=c===eg?.3*al:al;c.translate(x,y-4-air);c.rotate(Math.min(1,q/.55)*1.45);c.drawImage(pic,0,a.dir*88,88,88,-44,-74,88,88);c.restore()}return}
 g.fillStyle='#0007';ell(g,x,y-1,13,.38);const[lx,ly]=a.l>S?[X(...a.lw)*7|0,Y(...a.lw)*7|0]:[0,0],c=a.sp>4?(a.sp>70?9:1)+Math.floor(a.t*(a.sp>70?12:9))%8:0;if(a.kn)stamp(pic,x-44,y-61,null,1,0,a.dir*88,88,61);else stamp(pic,x-44+lx,y-74+ly,null,1,c*88,a.dir*88,88,88);
 if(a.hot>S){const w=white(pic,a.kn?0:c*88,a.dir*88,88,a.kn?61:88);for(const t of night?[g,eg]:[g]){t.globalAlpha=.6;t.drawImage(w,x-44+lx,y-(a.kn?61:74)+ly);t.globalAlpha=1}}
 for(const t of night?[g,eg]:[g]){t.fillStyle='#0b090e';t.fillRect(x-5,y-86,11,8);t.fillStyle=a.c;for(let i=0;i<4;i++)t.fillRect(x-3+i,y-85+i,7-i*2,1);t.fillRect(x-3,y-85,7,2)}
 if(a.id==='own'||a.id[0]==='h'||a.raid)glows.push([a.u,a.v])}
let glows=[];
function rubble(o,cx,cy){const n=o.id==='breach'?16:0;for(let i=0;i<n;i++){const u=o.u0+R(i,1,3)*48-2,v=o.v0-10+R(i,2,3)*34,x=X(u,v)-cx|0,y=Y(u,v)-cy|0,s=3+R(i,4,3)*7|0;g.fillStyle='#0b090e';g.fillRect(x-1,y-1-s/2,s+2,s/2+3);g.fillStyle=['#808692','#5c626e','#a2a8b4'][i%3];g.fillRect(x,y-s/2,s,s/2+1)}}
function sceneLights(light){for(const[u,v]of glows)light(u,v,74,'150,136,100');glows=[];light(420,420,330,coreOff?'34,34,46':'62,60,66');light(380,600,240,'40,38,48');if(!coreOff){light(412,404,150,emp?'14,44,46':'30,120,122');light(412,440,90,emp?'10,26,28':'26,86,88')}if(flash>0)light(410,514,420,`${255*flash|0},${170*flash|0},${90*flash|0}`)}
const CAP=$('cap'),CLK=$('clk'),MAP=$('mini').getContext('2d'),say=t=>{CAP.style.opacity=0;setTimeout(()=>{CAP.textContent=t;CAP.style.opacity=1},140)};
const hurt=(id,n)=>{const a=CAST[id];a.hot=S+.09;pop(a.u,a.v,'-'+n,a.raid?'#ffe9b8':'#ff7a6a')},toward=(a,b)=>{const m=Math.hypot(b.u-a.u,b.v-a.v)||1;return[(b.u-a.u)/m,(b.v-a.v)/m]};
const shot=(f,t,n,c='#ffe9b8')=>()=>{const a=CAST[f],b=CAST[t],[x,y]=toward(a,b);pops.push({trail:[a.u,a.v,b.u,b.v],a:.13,m:.13,c,thin:1},{flare:1,u:a.u+x*16,v:a.v+y*16,z:a.kn?20:28,a:.07,m:.07},{spark:1,u:b.u,v:b.v,du:x,dv:y,a:.15,m:.15,z:28});snd('gun');spray(b.u,b.v,28,x,y,4,'flesh');hurt(t,n);jab(x,y,1.5)};
const slash=(f,t,n,k=0)=>()=>{const a=CAST[f],b=t.u0?{u:(t.u0+t.u1)/2,v:(t.v0+t.v1)/2}:CAST[t],[x,y]=toward(a,b);a.l=S+.18;a.lw=[x,y];pops.push({arc:[a.u,a.v,x,y,1.9,k%2?-1:1,k===2],a:.22,m:.22});snd(k===2?'swingBig':'swing');spray(b.u,b.v,30,x,y,8,t.u0?'metal':'flesh');snd(t.u0?'metal':'hit');if(!t.u0)hurt(t,n);jab(x,y,k===2?4:2)};
const gunFrom=(i,t,n)=>()=>{const b=BOX.filter(b=>b.tur)[i],a={u:b.u0+12,v:b.v0+12},c=CAST[t];pops.push({trail:[a.u,a.v,c.u,c.v],a:.14,m:.14,c:'#9fe8ff',thin:1});snd('zap');hurt(t,n);jab(...toward(a,c),1.5)};
const boom=(u,v,p,col)=>{snd('boom');jab(0,1,p*8);ring(u,v,2.8*p,'#ffce78',.5);ring(u,v,1.7*p,'#fff4dc',.3);for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])spray(u,v,20,x,y,14*p|0,'metal',1.9*p);spray(u,v,6,0,1,16,'dust',2);flash=p};
const CORE=()=>byId('core');
const SCRIPT=[
 [0,()=>say('9 PM Eastern. Raid hours just opened.')],
 [4,()=>say('A squad of four sneaks up on the base.')],
 [8.2,()=>{lob={u0:392,v0:592,u:412,v:462,t:0,c:'#8a7aff'}}],
 [9,()=>{lob=null;emp=true;snd('zap');snd('boom');ring(412,462,4.4,'#a89aff',.8);ring(412,462,2.6,'#fff',.4);jab(0,1,3);for(const b of BOX)if(b.tur)spray(b.u0+12,b.v0+12,60,0,1,9,'metal');say('EMP! The turrets go dark. Only the people in this base get a warning.')}],
 [9.5,()=>toast('Your turrets are down','#ff7a6a')],
 [12,()=>say('A breach charge goes on the sheet metal wall.')],
 [13,()=>{charge={u:410,v:528,t:0}}],
 [15.4,()=>{charge=null;byId('breach').gone=1;boom(410,514,1);timer=900;mapOn=true;say('BOOM! Everyone on the map sees it, and the 15-minute timer starts.')}],
 [17.6,shot('own','r1',14)],[18.3,shot('own','r3',16)],[19,shot('own','r3',18)],[19.5,shot('own','r3',22)],
 [19.7,()=>{snd('down');say('Nothing can be rebuilt while the timer runs, so the owner has to fight.')}],
 [20.4,slash('r1','own',11)],[20.8,shot('own','r1',15)],[21.2,slash('r1','own',12,1)],[21.7,slash('r2','own',10)],[22.2,slash('r1','own',18,2)],[22.6,shot('own','r2',14)],
 [23,()=>{say('Raiders can take up to half the storage. The vault never opens.');toast('Raiders took 18 scrap','#c78a3a')}],[24.2,()=>toast('Raiders took 6 chips','#35f0ff')],[25.4,()=>toast('Raiders took a Blue Nail Bow','#4f9bff')],
 [24.8,()=>slash('r2',CORE())()],[25.5,()=>slash('r2',CORE(),0,1)()],[26.3,()=>{slash('r2',CORE(),0,2)();coreOff=true;CORE().glo=CORE().glo||CORE().gl;CORE().gl=null;boom(412,404,.5);say('The power core breaks, and the base goes dark. The owner gets three days to repair it.')}],
 [30,()=>say('But strangers heard the boom, and they came to counter the raid.')],
 [31.2,shot('h1','r1',16)],[31.7,shot('h2','r1',14)],[32.3,shot('h1','r1',17)],[32.9,shot('own','r1',20)],[33,()=>snd('down')],
 [33.8,shot('h2','r2',15)],[34.4,slash('r2','own',9)],[34.7,shot('h1','r2',18)],[35.3,shot('own','r2',21)],[35.4,()=>snd('down')],
 [36,()=>{emp=false;snd('heal');toast('Your turrets are back on','#8ff0b0');say('The turrets come back on. One raider runs off with the loot.')}],[36.6,gunFrom(1,'r4',12)],[37.2,gunFrom(1,'r4',12)],
 [40.6,()=>{timer=4;say('No boom for 15 minutes. The raid is over, and the base locks for the night.')}],
 [44.4,()=>{byId('breach').gone=0;snd('metal');spray(410,520,10,0,1,12,'dust');timer=null;mapOn=false;say('Now the owner can rebuild, and insurance pays 70% of it.')}]];
function reset(){S=0;did.clear();emp=coreOff=mapOn=false;timer=null;charge=lob=null;pops=[];bits=[];for(const b of BOX){b.gone=0;if(b.glo)b.gl=b.glo}for(const id in CAST){CAST[id].hot=CAST[id].l=0;delete CAST[id].dir}}
const VIEW=[[0,412,430],[4,408,470],[8,408,480],[15,408,480],[18,412,440],[30,420,450],[36,408,470],[41,408,450],[49,412,440]];
function scene(dt){S+=dt;if(S>LEN)reset();placeCast(S);SCRIPT.forEach(([t,f],i)=>{if(S>=t&&!did.has(i)){did.add(i);f()}});flash=Math.max(0,flash-dt*2.2);fly(dt);for(const p of pops){p.a-=dt;if(p.z)p.z+=p.t?26*dt:0}pops=pops.filter(p=>p.a>0);if(timer!==null)timer=Math.max(0,timer-dt);if(lob)lob.t+=dt/.8;
 for(const l of LAMPS)l.off=l.b&&(emp||coreOff);const i=Math.max(1,VIEW.findIndex(k=>k[0]>S)),[p,q]=[VIEW[i-1],VIEW[i]||VIEW[i-1]],f=Math.max(0,Math.min(1,(S-p[0])/((q[0]-p[0])||1))),e=f*f*(3-2*f),low=innerHeight>innerWidth?18:0;hero.x=X(p[1]+(q[1]-p[1])*e,p[2]+(q[2]-p[2])*e);hero.y=Y(p[1]+(q[1]-p[1])*e,p[2]+(q[2]-p[2])*e)+low;
 const c=timer===null?(S>44.4?'Raid over':'9:00 PM'):`Raid ${timer/60|0}:${String(Math.floor(timer%60)).padStart(2,'0')}`;if(CLK.textContent!==c){CLK.textContent=c;CLK.className=timer!==null?'hot':''}$('mini').style.opacity=mapOn?1:0;if(mapOn)miniMap();const k=S>LEN-.7?(S-LEN+.7)/.7:S<.5?1-S*2:0;$('fade').style.opacity=k}
function miniMap(){const c=MAP,w=120,p=(u,v)=>[60+(u-v)*.075,16+(u+v)/2*.105];c.clearRect(0,0,w,w);c.fillStyle='#14121af0';c.fillRect(0,0,w,w);c.strokeStyle='#4a4554';c.lineWidth=1;for(let i=0;i<=4;i++){let a=p(i*220,0),b=p(i*220,880);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();a=p(0,i*220);b=p(880,i*220);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}const[x,y]=p(410,410),f=S*1.2%1;c.strokeStyle=`rgba(255,90,74,${1-f})`;c.lineWidth=3;c.beginPath();c.arc(x,y,4+f*26,0,7);c.stroke();c.fillStyle='#ff5a4a';c.beginPath();c.arc(x,y,5,0,7);c.fill();c.fillStyle='#ffce78';for(const id of['h1','h2']){const a=CAST[id],s=S<27.6?[880+(27.6-S)*0,560]:[a.u,a.v],[m,n]=p(...s);if(S>19&&S<45){c.beginPath();c.arc(Math.min(114,m),n,3,0,7);c.fill()}}}
// extra marks: the lobbed EMP, the ticking charge, turret eyes
function sceneOver(at,k){if(lob){const u=lob.u0+(lob.u-lob.u0)*lob.t,v=lob.v0+(lob.v-lob.v0)*lob.t,[x,y]=at(u,v,28+Math.sin(lob.t*Math.PI)*56);og.fillStyle='#0b090e';og.fillRect(x-5*k,y-5*k,10*k,10*k);og.fillStyle=lob.c;og.fillRect(x-3*k,y-3*k,6*k,6*k)}
 if(charge){const[x,y]=at(410,522,20),on=(S*(S>14.5?10:4)|0)&1;og.fillStyle='#0b090e';og.fillRect(x-9*k,y-8*k,18*k,14*k);og.fillStyle='#c98a4a';og.fillRect(x-7*k,y-6*k,14*k,10*k);og.fillStyle=on?'#ff3a2a':'#5a1a16';og.fillRect(x-2*k,y-3*k,4*k,4*k)}
 for(const b of BOX)if(b.tur){const[x,y]=at(b.u0+12,b.v1,61);og.fillStyle=emp?(S>33&&(S*12|0)&1?'#ffce78':'#3a3440'):'#8ff0b0';og.fillRect(x-2*k,y-2*k,4*k,4*k)}if(flash>.55){og.fillStyle=`rgba(255,240,210,${(flash-.55)*1.6})`;og.fillRect(0,0,ov.width,ov.height)}}
let lt=0;function playScene(t){const dt=Math.min(.05,(t-lt)/1000||0);lt=t;if(!paused)scene(dt);draw(t);requestAnimationFrame(playScene)}
window.sceneLoop=t=>{sheets={r:tint([1.55,.6,.56]),h:tint([1.6,1.3,.62]),o:img.hero};lt=t;scene(0);playScene(t)};
$('again').onclick=()=>{reset();paused=false;$('hold').textContent='Pause'};$('hold').onclick=()=>{paused=!paused;$('hold').textContent=paused?'Play':'Pause'};
