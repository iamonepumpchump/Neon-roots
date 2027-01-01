// Precinct 9: the first building you fight through. The rooms come from zone_precinct.py. Here: furniture, doors, the alarm, loot spots,
// what changes on each run, and how guards find their way from room to room. One run lasts until five minutes after you leave.
import*as THREE from'three';
const HK=Math.sqrt(2/3),AGAIN=300000,NEVER=9e15;
const rand=seed=>()=>(seed=(seed*16807+11)%2147483647)/2147483647;
const pix=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;return t};
const M_={},mat=(k,o)=>M_[k]||(M_[k]=new THREE.MeshLambertMaterial(typeof o==='function'?{map:o()}:o)),plain=c=>mat(c,{color:c}),neon=(k,c)=>M_['n'+k]||(M_['n'+k]=new THREE.MeshBasicMaterial({color:new THREE.Color(c)}));
const speck=(q,w,h,c,n,s)=>{const r=rand(s);q.fillStyle=c;for(let i=0;i<n;i++)q.fillRect(r()*w|0,r()*h|0,1+r()*3|0,1+r()*2|0)};
const T={
  wood:()=>pix(66,30,(q,w,h)=>{q.fillStyle='#6d5240';q.fillRect(0,0,w,h);q.fillStyle='#5d4536';for(let y=5;y<h;y+=7)q.fillRect(0,y,w,1);q.fillStyle='#87684f';q.fillRect(0,0,w,1);speck(q,w,h,'#4a372c',22,5);q.fillStyle='#cfc8b8';q.fillRect(8,6,11,14);q.fillRect(23,12,10,12);q.fillStyle='#8d8778';for(let y=8;y<18;y+=3)q.fillRect(10,y,7,1)}),
  drawer:()=>pix(66,20,(q,w,h)=>{q.fillStyle='#544034';q.fillRect(0,0,w,h);q.fillStyle='#2a2028';for(const x of[2,44]){q.strokeStyle='#2a2028';q.strokeRect(x+.5,2.5,19,7);q.strokeRect(x+.5,10.5,19,7);q.fillRect(x+8,5,5,2);q.fillRect(x+8,13,5,2)}q.fillStyle='#2e2329';q.fillRect(23,3,20,17)}),
  steel:()=>pix(38,44,(q,w,h)=>{q.fillStyle='#59626f';q.fillRect(0,0,w,h);for(let y=1;y<h;y+=14){q.strokeStyle='#23232d';q.strokeRect(1.5,y+.5,w-4,12);q.fillStyle='#8f9aa8';q.fillRect(2,y+1,w-5,1);q.fillStyle='#c9ced6';q.fillRect(14,y+5,10,2);q.fillStyle='#d8cfa8';q.fillRect(15,y+8,8,2)}speck(q,w,h,'#7a5238',12,3)}),
  locker:()=>pix(84,60,(q,w,h)=>{for(let i=0;i<6;i++){const x=i*14;q.fillStyle=i%5===2?'#4b5c78':'#46566e';q.fillRect(x,0,14,h);q.fillStyle='#22222d';q.fillRect(x,0,1,h);q.fillStyle='#6f84a4';q.fillRect(x+1,1,1,h-2);q.fillStyle='#262838';for(let y=6;y<16;y+=3)q.fillRect(x+4,y,7,1);q.fillStyle='#c9ced6';q.fillRect(x+10,30,2,5);q.fillStyle='#d8cfa8';q.fillRect(x+5,20,5,3)}q.fillStyle='#22222d';q.fillRect(0,h-2,w,2);speck(q,w,h,'#7a5238',26,8)}),
  counter:()=>pix(150,30,(q,w,h)=>{q.fillStyle='#33405a';q.fillRect(0,0,w,h);q.fillStyle='#4a7cb0';q.fillRect(0,7,w,3);q.fillStyle='#1f2636';for(let x=0;x<w;x+=25)q.fillRect(x,0,1,h);q.fillRect(0,h-4,w,4);speck(q,w,h,'#5b6a86',24,4);q.fillStyle='#d8d2c4';q.font='bold 13px sans-serif';q.textAlign='center';q.fillText('9',75,24)}),
  gear:()=>pix(30,22,(q,w,h)=>{q.fillStyle='#4f5b45';q.fillRect(0,0,w,h);q.fillStyle='#39422f';q.fillRect(0,7,w,1);q.fillRect(5,0,2,h);q.fillRect(23,0,2,h);q.fillStyle='#c9a23a';q.fillRect(11,9,8,5);q.fillStyle='#7d8b6c';q.fillRect(0,0,w,1)}),
  bench:()=>pix(80,30,(q,w,h)=>{q.fillStyle='#5a4a44';q.fillRect(0,0,w,h);q.fillStyle='#c8453a';q.fillRect(6,5,16,9);q.fillStyle='#a4acba';q.fillRect(30,6,18,2);q.fillRect(34,12,3,9);q.fillRect(56,5,3,14);q.fillStyle='#ffc93c';q.fillRect(64,8,9,5);speck(q,w,h,'#2e2630',20,6)}),
  bars:()=>pix(60,46,(q,w,h)=>{q.fillStyle='#9aa3b4';for(let x=1;x<w;x+=8){q.fillRect(x,0,3,h)}q.fillStyle='#5f6778';for(let x=3;x<w;x+=8)q.fillRect(x,0,1,h);for(const y of[0,20,h-4]){q.fillStyle='#7c8494';q.fillRect(0,y,w,4)}q.fillStyle='#c99a34';q.fillRect(w-14,16,9,11)}),
  door:()=>pix(84,60,(q,w,h)=>{q.fillStyle='#4a4f5c';q.fillRect(0,0,w,h);q.fillStyle='#363a46';for(let y=8;y<h;y+=9)q.fillRect(0,y,w,2);q.fillStyle='#6b7280';for(let y=10;y<h;y+=9)q.fillRect(0,y,w,1);q.fillStyle='#22222b';q.fillRect(41,0,2,h);for(let x=0;x<w;x++)for(let y=48;y<56;y++){q.fillStyle=(x+y)/5&1?'#c99a34':'#26232b';q.fillRect(x,y,1,1)}speck(q,w,h,'#7a5238',20,2)})};
const box=(g,m,x,y,z,w,h,d)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y*HK+h*HK/2,z);o.scale.y=HK;o.castShadow=o.receiveShadow=true;g.add(o);return o};
const signs={},signOver=(g,t)=>{box(g,plain('#1b1922'),0,64,-46,104,26,6);const m=new THREE.Mesh(new THREE.PlaneGeometry(98,22),signs[t]||(signs[t]=new THREE.MeshBasicMaterial({map:pix(196,44,(q,w,h)=>{q.fillStyle='#0b090e';q.fillRect(0,0,w,h);q.strokeStyle='#59c8ff';q.lineWidth=3;q.strokeRect(3,3,w-6,h-6);q.font='800 28px system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle='#bfeaff';q.fillText(t,w/2,h/2+2)})})));m.position.set(0,(64+13)*HK,-42.6);g.add(m);for(const x of[-50,50])box(g,plain('#3a3742'),x,0,-46,5,64,5)};
const faces=(side,top)=>[side,side,top,top,side,side];
const LOOTS=['desk','cabinet','lockers','gear','tools','rack','safe'],TALL={safe:42,desk:24,cabinet:46,lockers:61,gear:22,tools:26,rack:55,bunk:20},KINDS={safe:'safe',desk:'desk',cabinet:'desk',lockers:'locker',gear:'gear',tools:'gear',rack:'rack',bunk:'bunk'};
const MAKE={
  desk(g){box(g,faces(mat('drawer',T.drawer),mat('wood',T.wood)),0,0,0,66,22,30);box(g,plain('#23212b'),-2,22,-7,20,14,3);box(g,neon('scr','#6fd0ff'),-2,24,-5.2,17,10,.6);box(g,plain('#3a3742'),-2,22,4,18,1.5,7);box(g,plain('#33405a'),6,0,24,13,13,11);box(g,plain('#2a3348'),6,13,29,13,13,2)},
  cabinet(g){box(g,faces(mat('steel',T.steel),plain('#6b7480')),0,0,0,38,44,18);box(g,plain('#a8794c'),-7,44,0,14,8,11)},
  lockers(g){box(g,faces(mat('locker',T.locker),plain('#5a6c88')),0,0,0,84,60,18)},
  bench(g){box(g,plain('#5d6b86'),0,9,0,70,4,16);for(const x of[-28,28])box(g,plain('#2e2b36'),x,0,0,4,9,14)},
  barricade(g){box(g,plain('#8a93a4'),0,0,0,54,26,8);box(g,plain('#c99a34'),0,17,4.4,54,5,.8);box(g,neon('blue','#5ab4ff'),0,26,0,10,3,6);for(const x of[-22,22])box(g,plain('#3a3742'),x,0,0,5,4,18)},
  gear(g){box(g,faces(mat('gear',T.gear),plain('#66745a')),0,0,0,30,20,24)},
  counter(g){box(g,faces(mat('counter',T.counter),plain('#7d6250')),0,0,0,150,28,24);box(g,plain('#23212b'),-42,28,-3,20,14,4);box(g,neon('scr2','#8ff0b0'),-42,30,-5.4,16,9,.6);box(g,plain('#3a3742'),11,28,0,13,4,11);box(g,neon('buz','#ff5a4a'),11,32,0,6,2.5,6)},
  tools(g){box(g,faces(plain('#4b3f3c'),mat('bench',T.bench)),0,0,0,80,24,26);box(g,plain('#c8453a'),24,24,-4,20,11,12)},
  rail(g,o){box(g,plain('#4a7cb0'),0,14,0,o.w,4,5);for(let x=-o.w/2+3;x<=o.w/2-2;x+=(o.w-6)/Math.max(1,Math.round(o.w/44)))box(g,plain('#8a93a4'),x,0,0,4,18,5)},
  detector(g){for(const x of[-32,32]){box(g,plain('#8a93a4'),x,0,0,7,78,12);box(g,neon('det','#59ffb0'),x-Math.sign(x)*3.8,8,0,.8,60,3)}box(g,plain('#6b7280'),0,78,0,71,10,12);box(g,neon('det','#59ffb0'),0,81,6.4,30,4,.8)},
  steps(g){const c=['#8d92a8','#757a90','#5d6176','#454859','#2e303d','#1a1b23','#0c0c11'];c.forEach((k,i)=>{const z=41-i*13;const m=new THREE.Mesh(new THREE.BoxGeometry(112,.6,13),new THREE.MeshBasicMaterial({color:k}));m.position.set(0,1.2,z);g.add(m);const e=new THREE.Mesh(new THREE.BoxGeometry(112,.7,1.6),new THREE.MeshBasicMaterial({color:new THREE.Color('#59c8ff').multiplyScalar(1.1-i*.15)}));e.position.set(0,1.4,z+6);g.add(e)});
    for(const x of[-58,58])box(g,plain('#8a93a4'),x,0,0,4,26,96);signOver(g,'CELLS ▼')},
  stairsup(g){for(let i=0;i<6;i++)box(g,plain(['#5a5866','#5f5d6c','#646272','#696778','#6f6d7e','#757385'][i]),0,0,32-i*13,112,5+i*8,13);for(const x of[-58,58])box(g,plain('#8a93a4'),x,0,0,4,50,80);signOver(g,'STREET ▲')},
  bunk(g){box(g,plain('#4a4f5c'),0,0,0,66,10,28);box(g,plain('#8a8574'),0,10,0,62,5,25);box(g,plain('#c9c2ae'),-23,15,0,13,4,20);box(g,plain('#5d4a44'),12,15,0,34,2,25)},
  cage(g){box(g,plain('#3a3742'),0,0,0,96,3,40);box(g,plain('#5a5866'),0,34,0,96,3,40);for(let x=-46;x<=46;x+=11.5)box(g,plain('#8a93a4'),x,3,19,2,31,2);for(const z of[-8,6])box(g,plain('#8a93a4'),47,3,z,2,31,2);box(g,plain('#7a5238'),-24,3,4,14,4,10);box(g,plain('#6b4a3c'),20,3,-4,30,3,18)},
  rack(g){box(g,plain('#39404f'),0,0,0,150,54,8);for(let i=0;i<9;i++){const x=-66+i*16.5;box(g,plain(i%3?'#8a93a4':'#c99a34'),x,12,6,4,34,3);box(g,plain('#23212b'),x,14,7.5,7,10,3)}box(g,neon('rk','#59ffb0'),0,52,4.6,140,2,1)},
  safe(g){box(g,plain('#4d5a6b'),0,0,0,44,40,34);box(g,plain('#66758a'),0,4,17.4,36,32,1);box(g,plain('#c9a23a'),8,16,18.4,9,9,2);box(g,neon('sf','#ffc93c'),-10,30,18.2,10,3,1)},
  shelf(g){const c=['#a8794c','#6d5240','#c8bfa6','#5d6b86','#8a4a40'];for(const x of[-52,52])for(const z of[-8,8])box(g,plain('#59626f'),x,0,z,4,62,4);for(const[y,k]of[[4,0],[24,1],[44,2]]){box(g,plain('#6b7480'),0,y,0,108,2,20);for(let i=0;i<6;i++)box(g,plain(c[(i*3+k*2)%5]),-42+i*17,y+2,(i%2)*3-1,12+(i+k)%3*2,10+(i*5+k*3)%6,14)}},
  pipes(g,o){for(const[y,z,c]of[[4,-3,'#5f6b60'],[13,2,'#6d5a4a']]){const m=new THREE.Mesh(new THREE.CylinderGeometry(5,5,o.w,8),plain(c));m.rotation.z=Math.PI/2;m.position.set(0,y,z);m.castShadow=true;g.add(m)}for(let x=-o.w/2+20;x<o.w/2;x+=70)box(g,plain('#3a3742'),x,0,0,6,20,14)},
  lift(g){box(g,plain('#4a4f5c'),0,0,0,112,2,80);for(const x of[-58,58])for(const z of[-42,42])box(g,plain('#c99a34'),x,0,z,5,70,5);for(const z of[-42,42])box(g,plain('#6b7280'),0,66,z,116,5,5);box(g,neon('lf','#ff5a4a'),0,66,45,40,4,1)},
  van(g,o){const b=plain(o.c?'#3a4663':'#424b5c'),w=plain('#b9b4a8');box(g,b,-14,9,0,84,36,48);box(g,w,-14,22,0,84.8,7,48.8);box(g,b,40,9,0,28,24,46);box(g,plain('#8fc0d8'),36,33,0,18,9,42);box(g,plain('#23212b'),54.6,11,0,2,9,40);for(const x of[-40,40])for(const z of[-22,22])box(g,plain('#1c1a22'),x,0,z,17,14,8);box(g,neon('lr','#ff4a3a'),30,45,-10,8,4,14);box(g,neon('lb','#4a8aff'),30,45,10,8,4,14)}};
export function makePrecinct({F,me,net,store,zone,map,say,L}){
  let shelves=[],carry=[],boss=null;let R=store('nrplay1p9')||null,Q=null,pals=[],key=0,beam=null,lit=0,on=false,g=null,rooms=[],doors=[],items=[],beacons=[],lampsAt=[],side=null,callT=0,calls=0,flash=0,pre=null,syncT=0,veil=null;
  const save=()=>store('nrplay1p9',R),inside=()=>!!map()?.inside&&['precinct','precells','evidence'].includes(zone());
  const fresh=seed=>({seed:seed||1+Math.random()*2147483000|0,left:0,f:{}});
  // what this run holds, all from one number, so friends get the same building
  function pick(M){const r=rand(R.seed+({precells:7919,evidence:15013}[zone()]||0));for(let i=0;i<5;i++)r();const mix=a=>{for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
    if(M.men){const grate=r()<.5,men=new Set(mix([...Array(M.riots).keys()]).slice(0,M.men)),who=mix(['ally','ally','stash','bad']),cells=(M.cells||[]).map((c,i)=>({...c,who:who[i]}));return{live:i=>i>=M.riots||men.has(i),cells,grate,loot:new Set([...mix(M.things.filter(t=>t.id&&!t.always&&LOOTS.includes(t.k)).map(t=>t.id)).slice(0,M.lootn),...M.things.filter(t=>t.always).map(t=>t.id),...cells.filter(c=>c.who==='stash').map(c=>c.bunk)])}}
    const n=M.camps.length,el=n-M.elites+(r()<.5?0:2),men=new Set([r()<.5?0:1,...mix([...Array(n-M.elites).keys()].slice(2)).slice(0,11)]);
    const ids=mix(M.things.filter(t=>t.id&&LOOTS.includes(t.k)).map(t=>t.id)).slice(0,9),extra=mix(M.doors.filter(d=>d.lock===2).map(d=>d.id))[0];
    return{live:i=>i===el||i===el+1||men.has(i),loot:new Set(ids),extra}}
  // called when he walks in from the street
  function begin(){if(R&&R.f&&(!R.left||Date.now()-R.left<(R.done?2:1)*AGAIN)){R.left=0;save();return false}R=fresh();save();return true}
  const usable=()=>{if(!R||!R.f)R=fresh();Q=R.f[zone()]||(R.f[zone()]={open:[],broken:[],alarm:0,n:0,key:0});return R};
  const shutNow=d=>(d.lock===1||typeof d.lock==='string'||d.id===side.extra)&&!Q.open.includes(d.id);
  function build(){const M=map();usable();R.left=0;side=pick(M);rooms=M.rooms;g=new THREE.Group;items=[];
    for(const t of M.things){const o=new THREE.Group;MAKE[t.k](o,t);o.position.set(t.u,0,t.v);if(t.al==='v')o.rotation.y=Math.PI/2;g.add(o);if(t.id&&side.loot.has(t.id)){const v=t.al==='v',w=v?t.d:t.w,d=v?t.w:t.d,e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w+3,TALL[t.k]*HK,d+3)),neon('gold','#ffc93c'));e.position.set(t.u,TALL[t.k]*HK/2,t.v);e.visible=false;g.add(e);items.push({kind:KINDS[t.k],id:t.id,u:t.u,v:t.v,r:Math.max(w,d)/2+30,line:e})}}
    M.buildings=M.buildings.filter(b=>!b.door);doors=M.doors.map(d=>{const D={...d,y:0},u=d.al==='u',lk=shutNow(d),none=d.lock==='grate'&&!side.grate;D.lit=[];if(!none)for(const k of[-1,1]){const p=k*(d.w/2+3),m=box(g,plain('#7c8494'),d.u+(u?p:0),0,d.v+(u?0:p),u?7:13,50,u?13:7);D.lit.push(box(g,neon(lk?'red':'ok',lk?'#ff4a3a':'#59c8ff'),d.u+(u?p-k*3.8:0),6,d.v+(u?0:p-k*3.8),u?1:4,38,u?4:1))}
      if(lk){const cell=d.lock==='cell',o=box(g,cell?(M_.bars||(M_.bars=new THREE.MeshLambertMaterial({map:T.bars(),alphaTest:.5,side:THREE.DoubleSide}))):none?plain('#565a70'):faces(mat('door',T.door),plain('#6b7280')),d.u,0,d.v,(u?d.w:7)+(none&&u?14:0),none?44:46,(u?7:d.w)+(none&&!u?14:0));D.leaf=o;const bar=new THREE.Mesh(new THREE.BoxGeometry(u?d.w:9,4,u?9:d.w),neon('red','#ff4a3a'));bar.position.y=25;if(!cell&&!none)o.add(bar);D.y0=o.position.y;D.wall={u0:u?d.u-d.w/2:d.u-4,u1:u?d.u+d.w/2:d.u+4,v0:u?d.v-4:d.v-d.w/2,v1:u?d.v+4:d.v+d.w/2,plain:1,door:1,c:[150,60,50],h:46};M.buildings.push(D.wall)}return D});
    shelves=(M.shelves||[]).map(s=>{const o=new THREE.Group,v=s.al==='v';MAKE.shelf(o);o.position.set(s.u,0,s.v);if(v)o.rotation.y=Math.PI/2;if(Q.broken.includes(s.id)){fallen({...s,o},1);g.add(o);return{...s,o,wall:null}}g.add(o);const w={u0:s.u-(v?11:55),u1:s.u+(v?11:55),v0:s.v-(v?55:11),v1:s.v+(v?55:11),plain:1,door:1,c:[90,98,112],h:60};M.buildings.push(w);return{...s,o,wall:w}});shutAll();
    for(const p of M.panels){p.o=box(g,plain('#c99a34'),p.u,26,p.v,18,22,4);p.l=box(g,neon('pan'+p.id,'#ff3a2a'),p.u,34,p.v+2.6,9,8,1.5);if(Q.broken.includes(p.id))smashed(p)}
    F().api.scene.add(g);const sp=F().api.spots;beacons=sp.filter(s=>s[3]==='#ff2a1a');if(M.sweep){beam=new THREE.Mesh(new THREE.CircleGeometry(M.sweep.r,28),new THREE.MeshBasicMaterial({color:'#ff4a3a',transparent:true,opacity:.34,depthWrite:false}));beam.rotation.x=-Math.PI/2;beam.position.set(0,1.4,M.sweep.v);g.add(beam);const e=new THREE.Mesh(new THREE.RingGeometry(M.sweep.r-3,M.sweep.r,28),new THREE.MeshBasicMaterial({color:'#ff8a7a',transparent:true,opacity:.8,depthWrite:false}));e.position.z=.3;beam.add(e)}
    if(side.cells&&net.runs())for(const c of side.cells)if(c.who!=='stash'&&!Q.open.includes(c.door)){const ally=c.who==='ally',f=F().camp(ally?'scavenger':'sawchief',c.u,c.v);c.f=f;f.held=true;if(ally){prisoner(f);f.hp=f.max=420;f.nid='a'+c.door}else{tough(f);f.nid='x'+c.door}}
    lampsAt=sp.filter(s=>s[3]!=='#ff2a1a').map(s=>[s,s[4]]);callT=6;calls=0;pre=null;F().walls(M);on=true;
    // the Shield Captain: blocks from the front, charges, and can be made to run into the shelves
    boss=F().foes.find(f=>f.id==='captain'&&!f.dead)||null;if(boss&&zone()==='evidence'){boss.hp=boss.max=2000;boss.k={...boss.k,n:'Shield Captain',tier:2,poise:170,dmg:32,sp:1.9};boss.title='THE SHIELD CAPTAIN';boss.shield=boss.moves=true;boss.s*=1.2;boss.o.scale.set(boss.s,boss.s,boss.s)}
    // prisoners who came along
    const m=me();carry.forEach((h,i)=>join(m.u+(i?-22:22),m.v+18,h));carry=[];
    if(R.done&&zone()!=='evidence')setTimeout(()=>on&&say('Cleared out. New guards come after you leave for 10 minutes','#8ff0b0'),900)}
  // FRIEND PLAY. A prisoner in his cell is run by whoever runs the floor ('a' + the cell door). Once freed he belongs to the phone
  // that freed him ('bp' + a few letters), follows that player and rides the lift with him; the other phones see a copy.
  const prisoner=f=>{f.ally=true;f.k={...f.k,n:'Prisoner',sp:4.2,dmg:40};if(!pals.includes(f))pals.push(f);return f};
  const join=(u,v,hp)=>{const f=prisoner(F().camp('scavenger',u,v));f.max=420;f.hp=hp;f.nid='bp'+Math.random().toString(36).slice(2,8);return f};
  function free(c,mine){const had=c.f,f=had&&!had.gone&&!had.dead?had:null;if(c.who==='bad'){if(f){f.held=false;if(!f.far)f.mad=true}if(mine)say('Bad idea','#ff8a7a');return}
    if(c.who!=='ally'||had&&had.dead)return;if(mine&&f&&!f.far){f.held=false;f.nid='bp'+Math.random().toString(36).slice(2,8)}
    else{if(f){pals=pals.filter(p=>p!==f);F().removeFoe(f)}if(mine)join(f?f.u:c.u,f?f.v:c.v,f?f.hp:420)}
    c.f=null;if(mine)say('He is with you now','#59ffb0')}
  // a copy of somebody else's prisoner or inmate has arrived on this phone
  function came(f){if(!on||!f.nid)return;const t=f.nid[0];if(f.nid.startsWith('bp'))return prisoner(f);if(t!=='a'&&t!=='x')return;const c=side.cells&&side.cells.find(c=>c.door===f.nid.slice(1));if(!c)return;
    const open=Q.open.includes(c.door);if(t==='a'&&open)return F().removeFoe(f);c.f=f;f.held=!open;if(t==='a')prisoner(f);else f.k=mean(f.k)}
  const take=(z,u,v)=>{carry=allies().filter(f=>!f.far&&F().dist(f,me())<9).map(f=>f.hp);L().go(z,u,v)};
  const shutAll=()=>{map().shut=[...doors,...shelves].filter(d=>d.wall).map(d=>[d.wall.u0-9,d.wall.v0-9,d.wall.u1+9,d.wall.v1+9])};
  // a shelf comes down: it lies flat and no longer covers anybody
  const fallen=(s,k)=>{s.o.rotation.order='YXZ';s.o.rotation.x=k*1.42;s.o.position.y=k*6};
  function topple(s,quiet){if(!s.wall)return;const M=map();M.buildings=M.buildings.filter(b=>b!==s.wall);s.wall=null;shutAll();s.t=.001;F().walls(M);if(!Q.broken.includes(s.id))Q.broken.push(s.id);for(let i=0;i<8;i++)F().rip(s.u+(Math.random()-.5)*(s.al==='u'?90:20),s.v+(Math.random()-.5)*(s.al==='u'?20:90),false);L().redraw();if(!quiet)share()}
  const smashed=p=>{p.l.visible=false;p.o.material=plain('#3a3742');p.o.rotation.z=.16};
  function enter(){leave();if(inside())build()}
  function leave(){if(!on)return;on=false;const M=map();M.buildings=M.buildings.filter(b=>!b.door);M.shut=null;for(const f of[...F().foes])if((f.ally||f.held)&&!f.gone)F().removeFoe(f);pals=[];beam=null;boss=null;shelves=[];F().api.scene.remove(g);g.traverse(o=>o.geometry&&o.geometry.dispose());g=null;for(const[s,p]of lampsAt)s[4]=p;R.left=Date.now();save();if(veil)veil.style.opacity=0}
  // ---------- doors ----------
  function unlock(id,quiet){const d=doors.find(d=>d.id===id);if(!d||!d.wall)return;const M=map();M.buildings=M.buildings.filter(b=>b!==d.wall);d.wall=null;shutAll();d.going=true;for(const l of d.lit)l.material=neon('ok','#59c8ff');F().walls(M);if(!quiet)F().sfx('thud',{u:d.u,v:d.v},{rate:.7});L().redraw()}
  function share(){Q.n++;save();net.send({p:pack()})}
  const pack=()=>[R.seed,Q.open,Q.broken,Q.alarm,Q.n,Q.key];
  // a friend's phone tells what has changed. Whoever was here first decides which run it is
  function merge(p,host){if(!Array.isArray(p)||!inside()||!on)return;const[seed,open,broken,alarm,n]=p;if(!Number.isFinite(seed)||!Array.isArray(open)||!Array.isArray(broken))return;
    if(seed!==R.seed){if(!host)return;R=fresh(seed);usable();Q.open=open.map(String).slice(0,9);Q.broken=broken.map(String).slice(0,12);Q.alarm=alarm?1:0;Q.n=+n||0;save();L().again();return}
    for(const id of open.map(String))if(!Q.open.includes(id)&&doors.some(d=>d.id===id)){Q.open.push(id);unlock(id);const c=side.cells&&side.cells.find(c=>c.door===id);if(c)free(c,false)}
    for(const id of broken.map(String)){const sh=shelves.find(s=>s.id===id);if(sh){Q.broken.push(id);topple(sh,1);continue}const q=map().panels.find(q=>q.id===id);if(q&&!Q.broken.includes(id)){Q.broken.push(id);smashed(q)}}
    if(p[5])Q.key=1;if(+n>Q.n){Q.n=+n;if(!!alarm!==!!Q.alarm)alarm?ring():quiet()}save()}
  // ---------- the alarm ----------
  function ring(){if(Q.alarm)return;Q.alarm=1;callT=5;say('ALARM. Smash a yellow panel to stop it','#ff5a4a');for(const f of F().foes)if(!f.far&&!f.dead&&!f.ally&&!f.held&&F().dist(f,me())<14)f.mad=true}
  function quiet(){if(!Q.alarm)return;Q.alarm=0;say('The alarm stops','#8ff0b0')}
  function trip(){if(Q.alarm||noPanels())return;ring();share()}
  const noPanels=()=>map().panels.every(p=>Q.broken.includes(p.id));
  function smash(p){if(Q.broken.includes(p.id))return;Q.broken.push(p.id);smashed(p);for(let i=0;i<3;i++)F().rip(p.u,p.v+8,false);quiet();if(noPanels())setTimeout(()=>on&&say('No panels left. No more alarms','#8ff0b0'),1500);share()}
  // guards keep coming from the far door while it rings: three every eight seconds, seven at a time, twenty in a run
  function call(){const[size,top,all]=map().wave||[3,7,20];if(calls>=all||F().foes.filter(f=>f.nid&&f.nid[0]==='r'&&!f.dead).length>=top)return;const m=me(),far=[...map().calls].sort((a,b)=>Math.hypot(b[0]-m.u,b[1]-m.v)-Math.hypot(a[0]-m.u,a[1]-m.v))[0];
    for(let i=0;i<size;i++){const f=tough(F().camp('riot',far[0]+i*24-24,far[1]));f.nid='r'+Math.random().toString(36).slice(2,8);f.mad=true;calls++}}
  // in here they are tougher than in the street: half again the health, hit a third harder, a little quicker
  const mean=k=>({...k,dmg:k.gun?k.dmg:Math.round(k.dmg*1.35),sp:k.sp*1.12});
  function tough(f){f.k=mean(f.k);f.hp=f.max=Math.round(f.max*1.5);return f}
  // ---------- each moment ----------
  function tick(dt){if(!on||!inside())return;const m=me(),M=map();flash+=dt;
    for(const d of doors)if(d.going&&d.leaf){d.y+=dt*70;d.leaf.position.y=d.y0-d.y;if(d.y>60){g.remove(d.leaf);d.leaf=null;d.going=false}}
    for(const i of items){const s=Math.hypot(m.u-i.u,m.v-i.v)<170&&i.ok();i.line.visible=s}
    if(M.detect){const[du,dv]=M.detect;if(pre!==null&&Math.abs(m.u-du)<34&&(pre-dv)*(m.v-dv)<0)trip();pre=m.v}
    for(const s of shelves)if(s.t&&s.t<1){s.t=Math.min(1,s.t+dt*3.2);fallen(s,s.t*s.t)}
    if(boss&&!boss.dead&&zone()==='evidence'&&!boss.far){const b=boss;if(b.charge)b.ran=true;else if(b.ran){b.ran=false;const s=shelves.filter(s=>s.wall).map(s=>[Math.hypot(Math.max(s.wall.u0-b.u,0,b.u-s.wall.u1),Math.max(s.wall.v0-b.v,0,b.v-s.wall.v1)),s]).sort((a,c)=>a[0]-c[0])[0];if(s&&s[0]<34&&b.state==='stagger'){topple(s[1]);b.st=Math.max(b.st,2.6);b.hp=Math.max(1,b.hp-90);F().pop(b.u,b.v,'-90','#ffce78',true,100);say('The shelf comes down on him. Hit him now','#ffce78')}}
      if(b.mad&&b.hp<b.max*.6&&!b.called){b.called=true;if(!noPanels()){say('He hits the alarm','#ff5a4a');trip()}}
      if(b.hp<b.max*.35&&!b.hot){b.hot=true;b.k={...b.k,sp:b.k.sp*1.25};say('The Captain is angry','#ff8a7a')}}
    if(beam){const s=M.sweep,off=noPanels(),u=s.u0+(s.u1-s.u0)*(.5+.5*Math.sin(Date.now()/2600));beam.visible=!off;beam.position.x=u;lit=!off&&!Q.alarm&&Math.hypot(m.u-u,m.v-s.v)<s.r?lit+dt:0;if(lit>.35&&!F().isDown()){lit=0;trip()}}
    const k=Q.alarm?.5+.5*Math.sin(flash*7):0;for(const b of beacons)b[4]=Q.alarm?3000+30000*k:0;for(const[s,p]of lampsAt)s[4]=Q.alarm?p*.45:p;
    if(!veil){veil=document.createElement('div');veil.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 70px 12px #ff2a1a;z-index:1';document.body.appendChild(veil)}veil.style.opacity=Q.alarm?+.08+.2*k:0;
    if(net.runs()){if(Q.alarm&&(callT-=dt)<=0){callT=8;call()}if((syncT-=dt)<=0){syncT=1;if(net.here().length)net.send({p:pack()})}}}
  // ---------- things to hold the button at ----------
  function spots(ready){if(!on)return[];const A=[],M=map(),act=(id,n,verb,u,v,r,t,ok,done)=>A.push({kind:'act',id,n,verb,u,v,r,t,ok,done});
    for(const i of items){const s={kind:i.kind,id:i.id,u:i.u,v:i.v,r:i.r};i.ok=()=>ready(s);A.push(s)}
    for(const p of M.panels)act(p.id,'Alarm panel','Hold to smash',p.u,p.v+14,46,1,()=>!Q.broken.includes(p.id),()=>smash(p));
    if(M.buzzer)act('buzzer','Door buzzer','Hold to buzz',...M.buzzer,72,1.2,()=>doors.some(d=>d.wall),()=>{for(const d of doors)if(d.wall){Q.open.push(d.id);unlock(d.id)}say('The red doors open','#8ff0b0');share()});
    const shut=d=>()=>doors.some(o=>o.id===d.id&&o.wall),open=d=>{Q.open.push(d.id);unlock(d.id);share()};
    for(const d of M.doors){if(d.lock==='push')act(d.id,'The Captain is in there. Last chance to turn back','Hold to go in',d.u,d.v,52,1.4,shut(d),()=>open(d));if(d.lock==='grate'&&side.grate)act(d.id,'Something is down there','Hold to lift the grate',d.u,d.v,50,2,shut(d),()=>open(d));if(d.lock==='vent')act(d.id,'Quiet way round','Hold to open the vent',d.u,d.v,52,2,shut(d),()=>open(d));if(d.lock==='key')act(d.id+'k','Armory','Use the keycard',d.u,d.v,54,.8,()=>!!Q.key&&shut(d)(),()=>open(d));
      if(d.lock==='cell'){const c=side.cells.find(c=>c.door===d.id);act(d.id,{ally:'Prisoner. Fights for you',stash:'Empty cell',bad:'Dangerous. He hates everyone'}[c.who],c.who==='ally'?'Hold to free him':'Hold to open',d.u,d.v,46,1.8,shut(d),()=>{open(d);free(c,true)})}}
    if(M.stairs)A.push({kind:'act',mark:1,id:'down',n:'To the cells',verb:'Hold to go down',u:M.stairs[0],v:M.stairs[1]+6,r:84,t:.8,ok:()=>true,done:()=>take('precells',112,150)});
    if(M.upstairs)A.push({kind:'act',mark:1,id:'up',n:M.liftup?'To the cells':'To the street floor',verb:M.liftup?'Hold to ride up':'Hold to go up',u:M.upstairs[0],v:M.upstairs[1]+6,r:84,t:.8,ok:()=>true,done:()=>zone()==='evidence'?take('precells',1008,505):take('precinct',1036,200)});if(M.lift)A.push({kind:'act',mark:1,id:'lift',n:'To evidence. The last floor',verb:'Hold to ride down',u:M.lift[0],v:M.lift[1],r:76,t:1,ok:()=>true,done:()=>take('evidence',106,160)});
    for(const d of M.doors)if(d.lock===1||d.lock===2||d.lock==='key')act(d.id,'Loud: sets off the alarm','Hold to force it',d.u,d.v,52,3.2,()=>!(d.lock==='key'&&Q.key)&&doors.some(o=>o.id===d.id&&o.wall),()=>{Q.open.push(d.id);unlock(d.id);for(let i=0;i<3;i++)F().rip(d.u,d.v,false);share();trip()});
    return A}
  // ---------- freed prisoners: they follow him, and only fight guards who are already fighting ----------
  const allies=()=>pals.filter(f=>!f.dead&&!f.gone&&!f.held);
  function ally(f){if(f.held)return null;let t=null,q=9;for(const o of F().foes)if(!o.ally&&!o.dead&&!o.gone&&!o.held&&o.mad&&o.state!=='down'){const d=F().dist(f,o)*(o===f.prey?.8:1);if(d<q&&!wall(f,o)){q=d;t=o}}if(t&&F().dist(f,me())<13)return t;
    const m=me();f.hm=[m.u,m.v];if(F().dist(f,m)>2.7){f.back=true;f.rest=0;f.goalT=0;f.goal=[m.u,m.v]}else if(f.back){f.back=false;f.goal=null;f.rest=.6}return null}
  function killed(f){if(f.id==='captain'&&zone()==='evidence'&&on){R.done=true;if(!Q.open.includes('e5')){Q.open.push('e5');unlock('e5')}quiet();share();say('The vault is open. Then out through the tunnel','#ffce78');return false}if(f.ally){say(f.far?'A prisoner is down':'Your prisoner is down','#ff9a8a');return true}if(f.id==='handler'&&zone()==='precells'&&on&&!Q.key){Q.key=1;share();say('He had the armory keycard','#ffce78')}return false}
  // ---------- walls and ways ----------
  const cuts=(b,a,c,p)=>{let t0=0,t1=1;const dx=c.u-a.u,dy=c.v-a.v;for(const[q,r]of[[-dx,a.u-b.u0+p],[dx,b.u1+p-a.u],[-dy,a.v-b.v0+p],[dy,b.v1+p-a.v]]){if(q===0){if(r<0)return false;continue}const t=r/q;if(q<0){if(t>t1)return false;if(t>t0)t0=t}else{if(t<t0)return false;if(t<t1)t1=t}}return true};
  const wall=(a,b,p=0)=>on&&map().buildings.some(w=>cuts(w,a,b,p));
  const roomOf=p=>{let best=null,q=1e9;for(const r of rooms){const x=Math.max(r.u0-p.u,0,p.u-r.u1),y=Math.max(r.v0-p.v,0,p.v-r.v1),d=x*x+y*y;if(d<q){q=d;best=r.id}}return best};
  // null: walk straight there. Otherwise the next point on the way. If every way is locked he stays where he is
  function route(f,t){if(!on||!wall(f,t,8.5))return null;const a=roomOf(f),b=roomOf(t),open=doors.filter(d=>!d.wall);let d=null;
    // shelves: round whichever corner is the shortest way
    if(a===b&&shelves.length){let best=null,q=1e9;for(const s of shelves)if(s.wall)for(const[u,v]of[[s.wall.u0-26,s.wall.v0-26],[s.wall.u1+26,s.wall.v0-26],[s.wall.u0-26,s.wall.v1+26],[s.wall.u1+26,s.wall.v1+26]]){const c={u,v},x=Math.hypot(u-f.u,v-f.v);if(x<9||!F().free(u,v)||wall(f,c,8.5))continue;const k=x+Math.hypot(t.u-u,t.v-v)+(wall(c,t,8.5)?160:0);if(k<q){q=k;best=c}}if(best)return best}
    if(a===b){d=open.filter(d=>(d.a===a||d.b===a)).sort((p,q)=>Math.hypot(p.u-f.u,p.v-f.v)-Math.hypot(q.u-f.u,q.v-f.v))[0];return d&&Math.hypot(d.u-f.u,d.v-f.v)<60?{u:d.u+(d.al==='v'?Math.sign(t.u-d.u)*40:0),v:d.v+(d.al==='u'?Math.sign(t.v-d.v)*40:0)}:null}
    const from={[a]:null},q=[a];while(q.length&&!(b in from)){const r=q.shift();for(const o of open){const n=o.a===r?o.b:o.b===r?o.a:null;if(n&&!(n in from)){from[n]=[r,o];q.push(n)}}}
    if(!(b in from))return{u:f.u,v:f.v};let r=b;while(from[r]){d=from[r][1];if(from[r][0]===a)break;r=from[r][0]}
    const s=d.al==='v'?Math.sign(d.u-f.u)||1:Math.sign(d.v-f.v)||1,off=d.al==='v'?Math.abs(f.v-d.v):Math.abs(f.u-d.u),gap=d.al==='v'?Math.abs(f.u-d.u):Math.abs(f.v-d.v);
    const k=off<20&&gap<44?34:-24;return{u:d.u+(d.al==='v'?s*k:0),v:d.v+(d.al==='u'?s*k:0)}}
  return{tough,allies,ally,came,killed,begin,enter,leave,tick,spots,merge,wall,route,NEVER,inside,skip:i=>{usable();return!pick(map()).live(i)},alarm:()=>on&&!!Q.alarm,get floor(){return Q},get run(){return R},trip,doors:()=>doors,
    status:()=>!Q||!on?['Quiet','#9fb4d8']:Q.alarm?['ALARM','#ff5a4a']:R.done?['Cleared','#8ff0b0']:noPanels()?['Alarms broken','#8ff0b0']:['Quiet','#9fb4d8']}}
