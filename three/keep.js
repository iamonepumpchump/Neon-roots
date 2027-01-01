// Backup code for the playable page. Progress lives in the phone's browser; this also keeps a copy on the server under a secret code,
// and the code brings it back on any phone. No accounts. Only one phone writes a backup at a time: restoring on another phone hands it over.
const KEYS=['nrplay1','nrplay1bag','nrplay1dead','nrplay1p9'],ABC='abcdefghjkmnpqrstuvwxyz23456789',EVERY=30000;
const API=(window.NR_SERVER||'wss://neon-roots-server.onrender.com').replace(/^ws/,'http');
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const fresh=()=>{const a=new Uint8Array(12);crypto.getRandomValues(a);return[...a].map(x=>ABC[x%31]).join('')};
const ask=async(path,body)=>{const c=new AbortController,t=setTimeout(()=>c.abort(),90000);try{const r=await fetch(API+path,{method:'POST',body:JSON.stringify(body),signal:c.signal});return{code:r.status,...(await r.json().catch(()=>({})))}}finally{clearTimeout(t)}};
// A restored backup waits under its own name and is put in place here, before the game reads anything. Writing it straight in
// would be undone, because the game saves what it holds as the page closes.
{const d=get('nrplay1in');if(d){try{const o=JSON.parse(d);if(o&&o.v===1&&o.s)for(const k of KEYS)set(k,typeof o.s[k]==='string'?o.s[k]:null)}catch(e){}set('nrplay1in',null)}}
export function makeKeep({flush,halt,say,changed}){
  let code=get('nrplay1key'),dev=get('nrplay1dev'),sent=get('nrplay1sent')||'',state=get('nrplay1moved')?'moved':sent?'ok':'new',at=0,busy=false;
  if(!code||!/^[a-z0-9]{8,24}$/.test(code)){code=fresh();set('nrplay1key',code)}if(!dev){dev=fresh();set('nrplay1dev',dev)}
  const pack=()=>{const s={};for(const k of KEYS){const v=get(k);if(v)s[k]=v}return Object.keys(s).length?JSON.stringify({v:1,s}):''};
  const to=(s)=>{state=s;changed&&changed()};
  // sends the copy when something has changed since the last one the server confirmed
  async function save(force){if(busy||state==='moved'||document.hidden)return;flush();const d=pack();if(!d||d===sent&&!force){return}busy=true;
    try{const r=await ask('/psave',{k:code,dev,d});if(r.code===200){sent=d;set('nrplay1sent',d);at=Date.now();to('ok')}else if(r.code===409){set('nrplay1moved','1');to('moved');say('This game is now on another phone. Backups are off here','#ffce78')}else to('fail')}catch(e){to('fail')}finally{busy=false}}
  // brings a backup onto this phone. What was here is replaced, and this phone becomes the one that writes it
  async function restore(c){c=String(c||'').trim().toLowerCase().replace(/[^a-z0-9]/g,'');if(!/^[a-z0-9]{8,24}$/.test(c))return'That is not a backup code';if(busy)return'One moment';busy=true;
    try{const r=await ask('/pload',{k:c,dev});if(r.code===404)return'No backup with that code';if(r.code!==200||typeof r.d!=='string')return'Could not reach the server. Try again';
      let o;try{o=JSON.parse(r.d)}catch(e){}if(!o||o.v!==1||!o.s)return'That backup cannot be read';
      halt();set('nrplay1in',r.d);set('nrplay1key',c);set('nrplay1sent',r.d);set('nrplay1moved',null);location.reload();return''}
    catch(e){return'Could not reach the server. Try again'}finally{busy=false}}
  setTimeout(()=>save(),6000);setInterval(()=>save(),EVERY);
  return{code:()=>code,save,restore,
    status:()=>state==='moved'?'Off: this game is on another phone now':state==='fail'?'Server not reached. Trying again soon':state==='new'?'Not backed up yet':at?'Backed up '+Math.max(1,Math.round((Date.now()-at)/60000))+' min ago':'Backed up'}}
