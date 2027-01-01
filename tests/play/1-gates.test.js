const assert=require('assert'),fs=require('fs'),path=require('path');
const ZONES=path.join(__dirname,'../../three');
group('Opening the game',()=>{
  test('the file phones load was built from the current code',({app,committed})=>{assert(app.equals(fs.readFileSync(committed)),'three/play_app.js is older than the code. Run three/build.sh (with three 0.188.0 and esbuild 0.28.2) and save the result')});
  test('a new player starts in Uptown with full health',async({player})=>{const p=await player(),s=await p.state();assert.equal(s.zone,'uptown');assert.equal(s.hp,200);assert.equal(await p.text('zname'),'Uptown');assert.equal(s.weapon,'pipe')});
});
group('Gates',()=>{
  test('every open gate leads to a real place, and a way back',()=>{const seen={},q=['uptown'];
    const load=id=>{const f=path.join(ZONES,'zone_'+id+'.json');assert(fs.existsSync(f),'a gate is open to '+id+', but that zone does not exist');return JSON.parse(fs.readFileSync(f))};
    while(q.length){const id=q.shift();if(seen[id])continue;const m=seen[id]=load(id);for(const g of m.gates.filter(g=>g.open)){const to=load(g.to),e=to.gates.find(x=>x.id===g.at);assert(e,`${id} gate ${g.id} arrives at "${g.at}", which ${g.to} does not have`);assert(e.open,`${id} gate ${g.id} arrives at a closed gate`);
        const[u,v]=e.arrive,L=to.limit;assert(u>L.u0&&u<L.u1&&v>L.v0&&v<L.v1,`${g.to} gate ${e.id} puts him outside the map`);assert(Math.hypot(u-e.u,v-e.v)>60,`${g.to} gate ${e.id} puts him so close that it takes him straight back`);
        for(const b of to.buildings)assert(!(u>b.u0-9&&u<b.u1+9&&v>b.v0-9&&v<b.v1+9),`${g.to} gate ${e.id} puts him inside a building`);q.push(g.to)}}
    assert(seen.home&&seen.precinct,'Home Block and Precinct 9 should both be reachable from Uptown')});
  test('walk from Uptown to Home Block and back',async({player})=>{const p=await player();await p.go(220,600);
    await p.walk(220,790,{done:s=>s.zone==='home'||s.busy});await p.arrived('home');let s=await p.state();assert(Math.hypot(s.u-850,s.v-110)<40,`came out at ${s.u|0},${s.v|0}, not at the checkpoint`);assert.equal(await p.text('zname'),'Home Block');
    await p.wait(700);assert.equal((await p.state()).zone,'home','he was sent straight back');
    await p.walk(850,-40,{done:s=>s.zone==='uptown'||s.busy});await p.arrived('uptown');s=await p.state();assert(Math.hypot(s.u-220,s.v-640)<40,`came back at ${s.u|0},${s.v|0}`)});
  test('closed gates stay closed',async({player})=>{const p=await player();for(const zone of['uptown','home']){if(zone!=='uptown')await p.travel(zone);
      for(const g of await p.ev(()=>playDbg.Z.gates.filter(g=>!g.open).map(g=>({u:g.u,v:g.v,out:g.out,id:g.id})))){const k=g.out[1]==='+'?1:-1,on=g.out[0]==='u'?[k,0]:[0,k];await p.go(g.u-on[0]*90,g.v-on[1]*90);await p.walk(g.u+on[0]*60,g.v+on[1]*60,{secs:3});const s=await p.state();
        assert.equal(s.zone,zone,`the closed gate ${g.id} let him through`);assert((s.u-g.u)*on[0]+(s.v-g.v)*on[1]<-25,`he walked through the barrier at ${zone} ${g.id}`);assert.equal(await p.text('gd'),'Not open yet')}}});
  test('a weak signal at the gate leaves him where he is, then lets him through',async({player})=>{const p=await player();await p.page.route(/zone_home\.(json|png)/,r=>r.abort());await p.go(220,690);
    await p.walk(220,790,{secs:3});let s=await p.state();assert.equal(s.zone,'uptown');assert(!s.busy,'the screen stayed dark');await p.page.unroute(/zone_home\.(json|png)/);await p.walk(220,790,{done:s=>s.zone==='home'||s.busy});await p.arrived('home')});
  test('both doors into Precinct 9 work, and lead back to the street',async({player})=>{const p=await player();await p.travel('home');for(const[u,back]of[[1277,140],[1563,896]]){await p.go(u,1215);await p.walk(u,1120,{done:s=>s.zone==='precinct'||s.busy});await p.arrived('precinct');let s=await p.state();assert(Math.hypot(s.u-back,s.v-510)<40,`came in at ${s.u|0},${s.v|0}`);
      await p.walk(back,650,{done:s=>s.zone==='home'||s.busy});await p.arrived('home');s=await p.state();assert(Math.hypot(s.u-u,s.v-1215)<40,`came out at ${s.u|0},${s.v|0}`)}});
});
