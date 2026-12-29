// made by sound_build.py from look/feel.js. Do not edit.
function tone(S,t,type,f0,f1,len,v){const o=S.C.createOscillator(),a=S.C.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+len);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(a);a.connect(S.out);o.start(t);o.stop(t+len+.02)}
function hiss(S,t,type,f0,f1,len,v,q=1){const o=S.C.createBufferSource(),b=S.C.createBiquadFilter(),a=S.C.createGain();o.buffer=S.noise;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+len);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(b);b.connect(a);a.connect(S.out);o.start(t,Math.random()*.2);o.stop(t+len+.02)}
const VOICES={
 charge:(S,t)=>{tone(S,t,'sawtooth',70,240,.9,.22);tone(S,t,'sine',45,120,1,.5)},
 swing:(S,t,r)=>hiss(S,t,'bandpass',700*r,2400*r,.12,1.5,.8),
 swingBig:(S,t,r)=>hiss(S,t,'bandpass',350*r,1700*r,.18,1.9,.7),
 hit:(S,t,r)=>{tone(S,t,'sine',190*r,55,.11,.9);hiss(S,t,'lowpass',2600*r,300,.07,.7);hiss(S,t,'highpass',3000,5000,.025,.35)},
 hitBig:(S,t,r)=>{tone(S,t,'sine',150*r,34,.24,1.1);tone(S,t,'triangle',90*r,40,.12,.6);hiss(S,t,'lowpass',3600*r,200,.14,.95);hiss(S,t,'highpass',2500,6000,.04,.5)},
 metal:(S,t,r)=>{tone(S,t,'square',540*r,430*r,.1,.1);tone(S,t,'triangle',1310*r,1180*r,.16,.16);tone(S,t,'sine',170*r,60,.09,.7);hiss(S,t,'highpass',3500,6500,.05,.4)},
 down:(S,t,r)=>{tone(S,t,'sine',120*r,30,.34,1);hiss(S,t,'lowpass',1800,120,.26,.7);hiss(S,t+.16,'lowpass',700,120,.12,.55)},
 boom:(S,t)=>{tone(S,t,'sine',100,24,.5,1.2);hiss(S,t,'lowpass',4200,90,.42,1)},
 gun:(S,t,r)=>{hiss(S,t,'lowpass',5200*r,400,.09,.8);tone(S,t,'square',320*r,70,.06,.25)},
 zap:(S,t,r)=>{tone(S,t,'sawtooth',900*r,180,.12,.3);hiss(S,t,'bandpass',3200,900,.09,.25,2)},
 hurt:(S,t,r)=>{tone(S,t,'sine',130*r,42,.17,.9);hiss(S,t,'lowpass',900,150,.12,.6)},
 miss:(S,t,r)=>hiss(S,t,'bandpass',1800*r,900,.09,1.3,.9),
 grab:(S,t)=>{tone(S,t,'triangle',620,640,.06,.18);tone(S,t+.06,'triangle',930,960,.09,.18)},
 heal:(S,t)=>{tone(S,t,'sine',420,440,.18,.2);tone(S,t+.09,'sine',630,660,.26,.2)}};
VOICES.thud=(S,t,r)=>{tone(S,t,'sine',78*r,26,.42,1.3);tone(S,t,'triangle',52*r,30,.3,.8);hiss(S,t,'lowpass',520,70,.3,.9)};
VOICES.crack=(S,t,r)=>{hiss(S,t,'highpass',1800*r,5200,.05,1.1);tone(S,t,'square',210*r,48,.09,.45);tone(S,t+.02,'sine',62*r,24,.3,1.2)};
VOICES.warn=(S,t)=>{tone(S,t,'sawtooth',190,420,.5,.16);tone(S,t+.5,'square',520,500,.12,.12)};
export{VOICES};
