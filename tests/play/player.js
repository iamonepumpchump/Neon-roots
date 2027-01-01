// One player in one browser window, with a phone's screen. Walking and buttons go through the real joystick and buttons;
// playDbg and cutterDbg, which the game already offers, are only for setting a scene and for reading what happened.
const assert=require('assert');
const DAY=26*60000;
class Player{
  // save: what the phone already has stored. query: the end of the link. night: start after dark
  constructor(env,browser,{save={},query='',night=false,paint=false}={}){Object.assign(this,{env,browser,save,query,night,paint,errors:[]})}
  async open(){this.context=await this.browser.newContext({viewport:{width:390,height:844}});const p=this.page=await this.context.newPage();p.on('pageerror',e=>this.errors.push(e.message));
    await p.addInitScript(({save,server,shift,DAY,paint})=>{
      // the 3D picture is only painted when somebody will look at it. Everything else runs as on a phone, many times quicker
      window.painting=paint;for(const k of['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']){const P=WebGL2RenderingContext.prototype,f=P[k];P[k]=function(...a){if(window.painting)f.apply(this,a)}}
      window.NR_SERVER=server;const WS=window.WebSocket;window.lines=[];window.WebSocket=class extends WS{constructor(...a){super(...a);lines.push(this)}};window.skyShift=shift-Date.now()%DAY; // always the same time of day
      addEventListener('pagehide',e=>{if(window.pulledOut)e.stopImmediatePropagation()});document.addEventListener('visibilitychange',e=>{if(window.pulledOut)e.stopImmediatePropagation()},true);
      if(!localStorage.testing){localStorage.testing=1;localStorage.nrqual=0;localStorage.nrgore=0;for(const k in save)localStorage.setItem(k,typeof save[k]==='string'?save[k]:JSON.stringify(save[k]))}},{save:this.save,server:this.env.server.url,shift:this.night?14*60000:60000,DAY,paint:this.paint});
    await p.goto(this.env.url+this.query);await this.started()}
  started(){return this.until(()=>window.playDbg&&document.getElementById('hud').style.display==='block',0,30000,'the game never finished opening')}
  async picture(path){await this.ev(()=>{window.painting=true});await this.wait(600);return this.page.screenshot({path,timeout:8000})}
  close(){return this.context?.close().catch(()=>{})}
  // suddenly: as if the battery died, so nothing gets a last chance to save
  async reload(suddenly){if(suddenly)await this.ev(()=>{window.pulledOut=1});await this.page.reload();await this.started()}
  ev(fn,arg){return this.page.evaluate(fn,arg)}
  wait(ms){return this.page.waitForTimeout(ms)}
  async until(fn,arg,ms,why){try{const h=await this.page.waitForFunction(fn,arg,{timeout:ms,polling:80});return await h.jsonValue()}catch(e){if(e.name==='TimeoutError')throw Error(why);throw e}}
  text(id){return this.page.locator('#'+id).textContent()}
  state(){return this.ev(()=>{const D=playDbg,F=D.F;return{zone:D.zid,u:F.me.u,v:F.me.v,hp:F.hp(),down:F.isDown(),weapon:F.wk(),busy:D.P.busy,bag:{...D.L.D.bag},credits:D.L.D.credits,marker:D.marker}})}
  saved(k){return this.ev(k=>JSON.parse(localStorage.getItem(k)||'null'),k)}
  async go(u,v){await this.ev(([u,v])=>playDbg.go(u,v),[u,v])}
  // the blue seconds after arriving, when nothing can hurt him
  noShield(){return this.ev(()=>playDbg.shield(0))}
  travel(zone,u,v){return this.ev(a=>playDbg.travel(...a),u===undefined?[zone]:[zone,u,v]).then(async ok=>{assert(ok,'could not get to '+zone);await this.arrived(zone)})}
  arrived(zone,ms=20000){return this.until(z=>playDbg.zid===z&&!playDbg.P.busy,zone,ms,'did not arrive in '+zone)}
  // push the joystick toward a place on the map until he is there, or until `done` says so
  async walk(u,v,{near=14,secs=20,done}={}){const m=this.page.mouse,X=170,Y=520,end=Date.now()+secs*1000;await m.move(X,Y);await m.down();let s;
    try{while(Date.now()<end){s=await this.state();if(done?await done(s):Math.hypot(u-s.u,v-s.v)<near)return true;const du=u-s.u,dv=v-s.v,a=Math.atan2((du+dv)/2/.62,du-dv);await m.move(X+Math.cos(a)*60,Y+Math.sin(a)*60);await this.wait(70)}return false}finally{await m.up()}}
  async press(id,ms=60){const b=await this.page.locator('#'+id).boundingBox();assert(b,'the button '+id+' is not on the screen');const m=this.page.mouse;await m.move(b.x+b.width/2,b.y+b.height/2);await m.down();if(typeof ms==='function')try{await ms()}finally{await m.up()}else{await this.wait(ms);await m.up()}}
  // hold the yellow button until something has happened
  async use(words,fn,arg,why){await this.until(w=>{const b=document.getElementById('use');return b.style.display==='flex'&&b.textContent.includes(w)},words,6000,'the button "'+words+'" never showed up');await this.press('use',()=>this.until(fn,arg,25000,why))}
  // nobody else about, so nothing interrupts
  clear(){return this.ev(()=>{const{F}=playDbg;for(const c of playDbg.camps){c.due=9e15;if(c.f){F.removeFoe(c.f);c.f=null}}})}
  // stands him on open ground as close as he can get to a place, never inside something
  near(u,v){return this.ev(([u,v])=>{const{F}=playDbg;for(let r=0;r<130;r+=4)for(let a=0;a<16;a++){const x=u+Math.cos(a*.393)*r,y=v+Math.sin(a*.393)*r;if(F.free(x,y)){playDbg.go(x,y);return[x,y]}}throw Error('no open ground near '+u+','+v)},[u,v])}
  // opens a shop, bench or stash of this kind in the zone he is in
  async station(kind){const at=await this.ev(k=>{const s=playDbg.Z.spots.find(s=>s.kind===k);return s&&[s.u,s.v]},kind);assert(at,'there is no '+kind+' here');await this.near(...at);await this.until(()=>document.getElementById('use').style.display==='flex',0,6000,'no button at the '+kind);await this.press('use');await this.until(k=>playDbg.L.isOpen()===k,kind,4000,'the '+kind+' did not open')}
  tap(what){return this.page.locator('#sheetb [data-a="'+what+'"]').click({timeout:4000})}
  // clears the street and puts one enemy next to him, so a fight is always the same fight
  foe(id,du,dv,o={}){return this.ev(async([id,du,dv,o])=>{const{F}=playDbg;await F.sheet(id);for(const c of playDbg.camps){c.due=9e15;if(c.f){F.removeFoe(c.f);c.f=null}}const f=F.camp(id,F.me.u+du,F.me.v+dv),c=playDbg.camps[0];Object.assign(c,{f,due:0,was:false,bored:0});if(o.hp)f.hp=f.max=o.hp;if(o.still)f.k={...f.k,dmg:0,sp:0};window.foe=f;return f.hp},[id,du,dv,o])}
}
module.exports={Player};
