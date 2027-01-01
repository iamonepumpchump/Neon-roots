const assert=require('assert');
// an open bit of street in Home Block, away from the safe ground at the gates
const street=async player=>{const p=await player();await p.travel('home',850,330);await p.noShield();return p};
group('Fighting',()=>{
  test('nobody can fight in Uptown',async({player})=>{const p=await player();await p.press('a0');await p.wait(300);assert.equal(await p.ev(()=>cutterDbg.cd[0]),0,'a skill went off');await p.ev(()=>cutterDbg.hit(50));assert.equal((await p.state()).hp,200,'he was hurt')});
  test('an enemy sees him, comes over and hurts him',async({player})=>{const p=await street(player);await p.foe('stray',100,0);await p.until(()=>foe.mad,0,8000,'the Stray never noticed him');
    // the shield takes the first blows, then his health
    const sh=await p.ev(()=>playDbg.L.D.sh);await p.until(sh=>playDbg.L.D.sh<sh||playDbg.F.hp()<200,sh,15000,'the Stray never landed a blow');await p.until(()=>playDbg.F.hp()<200,0,40000,'his health never went down')});
  test('the attack button beats an enemy, who drops a bag he can pick up',async({player})=>{const p=await street(player);await p.foe('stray',40,0);await p.press('atk',()=>p.until(()=>foe.dead,0,20000,'holding Attack never beat the Stray'));
    const had=(await p.state()).credits,b=await p.until(()=>{const b=playDbg.L.bodies().find(b=>b.kind==='bag');return b&&!(b.wait>0)&&[b.u,b.v]},0,8000,'no bag was dropped');await p.walk(...b,{near:8,done:async s=>s.credits>had});assert((await p.state()).credits>had,'walking over the bag gave nothing')});
  test('the guard dog leaps where its circle was, misses when he steps out, and can be harvested',async({player})=>{const p=await player();await p.travel('home',250,1230);await p.noShield();await p.foe('dog',0,80);
    const[u,v]=await p.until(()=>foe.wind&&foe.wind.leap&&[foe.wind.u,foe.wind.v],0,20000,'the dog never got ready to leap');const was=(await p.state()).hp;await p.go(u+70,v);
    await p.until(()=>foe.hop,0,5000,'the dog never leapt');await p.until(()=>!foe.hop,0,5000,'the dog never landed');assert.equal((await p.state()).hp,was,'a dodged leap still hurt him');
    await p.ev(()=>playDbg.F.strike(foe,999,0,{}));await p.until(()=>playDbg.L.bodies().some(b=>b.kind==='body'&&!(b.wait>0)),0,8000,'the dog left nothing to harvest');const at=await p.ev(()=>[foe.u+20,foe.v]);await p.go(...at);
    await p.use('Guard dog',()=>playDbg.L.D.bag.armor>0&&playDbg.L.D.bag.wire>0,0,'harvesting the dog gave no parts')});
  for(const w of['pipe','cutter','pistol','bow','rod','hook'])test('weapon works: '+w,async({player})=>{const p=await street(player);await p.ev(w=>playDbg.F.equip(w),w);
    const full=await p.foe('stray',34,0,{hp:5000,still:1});await p.press('atk',()=>p.until(h=>foe.hp<h,full,6000,'the attack button does no damage'));await p.wait(900);
    for(const[i,id]of['a0','a1','a3'].entries()){await p.ev(()=>{const{F}=playDbg;foe.hp=5000;foe.u=F.me.u+34;foe.v=F.me.v;foe.vx=foe.vy=0;cutterDbg.cd.fill(0)});await p.wait(100);await p.press(id);await p.until(i=>cutterDbg.cd[i]>0,i,3000,'skill '+(i+1)+' did not go off');await p.wait(1500)}});
  test('the pipe bomb hurts enemies near it',async({player})=>{const p=await street(player);await p.foe('stray',90,0,{hp:5000,still:1});await p.press('a2');await p.until(()=>foe.hp<5000,0,6000,'the bomb did nothing')});
  test('safe ground by the gate: no harm, and enemies give up',async({player})=>{const p=await street(player);await p.foe('stray',60,0);await p.until(()=>foe.mad,0,8000,'the Stray never noticed him');await p.go(850,60);await p.noShield();await p.ev(()=>cutterDbg.hit(80));const s=await p.state();assert.equal(s.hp,200,'he was hurt on safe ground');await p.until(()=>!foe.mad,0,8000,'the Stray kept hunting him')});
  test('a beaten enemy stays gone when he leaves and comes back',async({player})=>{const p=await player();await p.travel('home',850,330);const i=await p.ev(()=>{const c=playDbg.camps.find(c=>c.f&&c.id==='stray');playDbg.F.strike(c.f,9999,0,{});return c.i});await p.until(i=>playDbg.camps[i].due>0,i,5000,'the game did not note that it was beaten');
    await p.travel('uptown');await p.travel('home');assert(await p.ev(i=>!playDbg.camps[i].f,i),'it was back at once');const left=await p.ev(i=>playDbg.camps[i].due-Date.now(),i);assert(left>0&&left<=60000,'it should be back within a minute, not '+Math.round(left/1000)+' s')});
});
