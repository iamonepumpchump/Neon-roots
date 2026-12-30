// Writes numbers.gen.js from look/combat.js and look/feel.js, so the cutter test always uses the game's own numbers and sounds
import{readFileSync as read,writeFileSync as write}from'fs';
const[look,out]=process.argv.slice(2),c=read(look+'/combat.js','utf8'),f=read(look+'/feel.js','utf8');
const line=re=>{const m=c.match(re);if(!m)throw Error('not found in combat.js: '+re);return m[0]};
const Sk=(n,kind,cd,o)=>({n,kind,cd,...o}),cutter=Function('Sk','return({'+line(/^ cutter:\{.*\},?$/m).trim().replace(/,$/,'')+'}).cutter')(Sk);
const mob=id=>{const m=c.match(new RegExp("\\['"+id+"','([^']*)',(\\d+),(\\d+),([\\d.]+),([\\d.]+)"));if(!m)throw Error('no mob '+id);return{id,n:m[1],hp:+m[2],dmg:+m[3],sp:+m[4],reach:+m[5]}};
// bosses are listed as name, attack, health, speed
const big=id=>{const m=c.match(new RegExp("\\['"+id+"','([^']*)','\\w+',(\\d+),([\\d.]+)"));if(!m)throw Error('no boss '+id);return{id,n:m[1],hp:+m[2],dmg:18,sp:+m[3],reach:2.1}};
const sound=f.slice(f.indexOf('let sfx='),f.indexOf('const soundLabel'));if(sound.length<500)throw Error('feel.js sounds not found');
const one=id=>Function('Sk','return({'+line(new RegExp('^ '+id+':\\{.*\\},?$','m')).trim().replace(/,$/,'')+'}).'+id)(Sk);
const weapons=Object.fromEntries(['cutter','pipe','pistol','bow','rod','hook'].map(id=>[id,one(id)]));
write(out,`export const WEAPONS=${JSON.stringify(weapons)},T=28,CUTTER=${JSON.stringify(cutter)},MOBS=${JSON.stringify([...['punk','crusher',...'scavenger riot diver cultist stalker bearer seller monk footman maiden guard_s rifle crawler sawchief twin lord captain sniper handler priest van giant knight mech'.split(' ')].map(mob),...'oni shogun vendor warden titan komainu widow leviathan lantern fox sentinel'.split(' ').map(big)])};
${sound}
VOICES.thud=(S,t,r)=>{tone(S,t,'sine',78*r,26,.42,1.3);tone(S,t,'triangle',52*r,30,.3,.8);hiss(S,t,'lowpass',520,70,.3,.9)};
VOICES.crack=(S,t,r)=>{hiss(S,t,'highpass',1800*r,5200,.05,1.1);tone(S,t,'square',210*r,48,.09,.45);tone(S,t+.02,'sine',62*r,24,.3,1.2)};
VOICES.warn=(S,t)=>{tone(S,t,'sawtooth',190,420,.5,.16);tone(S,t+.5,'square',520,500,.12,.12)};
VOICES.charge=(S,t)=>{tone(S,t,'sawtooth',70,620,.55,.22);hiss(S,t,'bandpass',300,3600,.55,.9,1.2)};
export{snd,wake};export const isLoud=()=>loud;export const setLoud=v=>{loud=v;if(v)wake();else if(sfx)sfx.C.suspend()};
`);
