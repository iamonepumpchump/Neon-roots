# balance bot: runs docks fights many times. lazy = hold Attack only; steps = also steps out of wind-ups (0.25s reaction); full = steps, abilities, bandages
from playwright.sync_api import sync_playwright
import json,sys
JS='''([weapon,N])=>{const PACKS={'north 1 (drones)':[1100,470],'north 2':[800,262],'crane side':[600,290],'bridge':[490,510],'west':[200,284],'south':[820,1045],'boss':[300,945]};
 const dead=die;die=()=>{down=1};const out={};const keepSack=JSON.stringify(sack);
 const freeAt=(a,b)=>{for(let i=0;i<900;i++){const r=110+i*.3,u=a+Math.cos(i*2.4)*r,v=b+Math.sin(i*2.4)*r;if(!blocked(X(u,v),Y(u,v))&&sees2([u,v],[a,b]))return[u,v]}return[a,b]};
 night=false;lit=true;
 for(const name in PACKS)for(const bot of['lazy','full','noult']){const R={hp:0,t:0,die:0,n:0};for(let n=0;n<N;n++){
  sack.eq.weapon=weapon+'|0|1.5|1';loadout();sack.band=3;sack.gren=0;sack.stim=0;sack.extra='gren';loadout();
  foes.forEach(f=>{f.dead=0;f.gone=0;f.hp=f.max;f.u=f.hu;f.v=f.hv;f.mad=0;f.stun=f.slow=f.shove=f.wind=0;f.cd=Math.random()});
  const[a,b]=PACKS[name],[u,v]=freeAt(a,b);hero.x=X(u,v);hero.y=Y(u,v);st=null;hero.st=0;down=0;P.hp=maxHp();P.sh=maxSh();P.shield=0;P.cd.fill(0);P.stop=P.slow=P.root=P.lunge=P.swing=0;P.use=null;P.mend.band=P.mend.pack=0;shots=[];piles=[];target=manual=null;P.on=true;
  foes.filter(f=>Math.hypot(f.hu-a,f.hv-b)<110).forEach(f=>rouse(f));const mine=foes.filter(f=>f.mad);
  let t=0,seen=null,flee=0,dir=null;const dt=1/30;
  while(t<60&&!down){const h=hu();
   if(!target||target.dead){const m=foes.filter(f=>f.mad&&!f.dead).sort((x,y)=>dT(h,[x.u,x.v])-dT(h,[y.u,y.v]))[0];if(m)target=m}
   if(bot!=='lazy'){const w=foes.find(f=>f.mad&&!f.dead&&f.wind>.25&&!KINDS[f.kind].shoots&&dT(h,[f.u,f.v])<KINDS[f.kind].reach+.1);if(w&&flee<=0){flee=.3;const dx=hero.x-X(w.u,w.v),dy=hero.y-Y(w.u,w.v),m=Math.hypot(dx,dy)||1;dir={dx:dx/m,dy:dy/m}}
    if(flee>0){flee-=dt;st=dir;P.on=false}else{st=null;hero.st=0;P.on=true}}
   if(bot!=='lazy'){const e=pick(6);if(e){const d=dT(h,[e.u,e.v]);for(const i of bot==='noult'?[0,1,4,5]:[0,1,3,4,5]){const s=AB[i];if(s.locked||P.cd[i]>0)continue;if(s.kind==='self'){if(d<3)quick(i)}else if(s.kind==='nova'){if(d<=s.r)quick(i)}else if(s.kind==='dash'){if(!s.back&&d>1.5&&d<s.range)quick(i)}else if(d<=s.range)quick(i)}}if(P.hp<maxHp()*.6&&!P.use&&!(P.mend.band>0)&&sack.band&&!foes.some(f=>f.mad&&!f.dead&&dT(hu(),[f.u,f.v])<2))useMed('band')}
   mine.forEach(f=>{if(!f.dead&&!f.mad)f.mad=1});if(st)step(dt);fight(dt);t+=dt;if(t>1&&!mine.some(f=>!f.dead))break}
  R.n=mine.length;R.hp+=down?100:100*(1-(P.hp+P.sh)/(maxHp()+maxSh()));R.t+=t;R.die+=down;st=null}
  out[name+' | '+bot]=[R.n,Math.round(R.hp/N),+(R.t/N).toFixed(1),R.die]}
 die=dead;down=0;Object.assign(sack,JSON.parse(keepSack));return out}'''
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('file:///home/claude/neon-roots/docks.html'); g.wait_for_function('window.ready',timeout=60000)
    for w in sys.argv[1:] or ['pipe']:
        r=g.evaluate(JS,[w,12]); print(f'--- {w}: [enemies, % health+shield lost, seconds, deaths of 12]')
        for k,v in r.items(): print(f'{k:28}{v}')
    print(er); b.close()
