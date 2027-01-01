// Neon Roots, three.js test: the ground, buildings and lamps are real 3D. Characters and street clutter are the same pixel art.
// The map comes from uptown.json. World axes: x = u, z = v, y = height. The camera sees exactly what the 2D game shows:
// screen x = u - v, screen y = (u + v) / 2 - height.
import * as THREE from 'three';
import{RELIEF,wall}from'./relief.js';
import{makeEffects}from'./effects.js';
import{mixLights}from'./mixlights.js';
import{solidProp,solidCar,wetGround,reflect,forget,shine}from'./solid.js';
const SOLID=!!window.NRPLAY&&!window.NRCORNER; // real 3D street things: the playable game only
import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
const $=i=>document.getElementById(i),R2=Math.SQRT2,HK=Math.sqrt(2/3); // HK: screen pixels of height to world height
const load=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()});
const picture=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const R=(a,b,s)=>{let n=Math.imul(a+101,73856093)^Math.imul(b+57,19349663)^Math.imul(s+13,83492791);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const tex=c=>{const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;return t};

let renderer;try{renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'})}catch(e){$('wait').textContent='The 3D test could not start on this phone';throw e}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.BasicShadowMap;renderer.shadowMap.autoUpdate=false;
const effects=makeEffects(renderer);let fx=true;
const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,1,8000),DIR=new THREE.Vector3(Math.sqrt(3/8),.5,Math.sqrt(3/8));
scene.background=new THREE.Color('#14121a');
const amb=new THREE.AmbientLight(),moon=new THREE.DirectionalLight();scene.add(amb,moon,moon.target);
moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-600,right:600,top:600,bottom:-600,near:1,far:3000});moon.shadow.bias=-.0006;moon.shadow.normalBias=.8;

const EXT=window.NRX||null; // a test page (the cutter) plugs in here; the plain 3D test has nothing plugged in
let sharp=false,mixed=null,night=true,near=false,K=3,vw=1,vh=1,M,A,IMG={};
function size(){const d=devicePixelRatio||1,w=innerWidth*d,h=innerHeight*d,n=Math.max(1,Math.round(Math.min(w,h)/390));K=near?n+1:n; // the same two locked views as the game
  vw=Math.ceil(w/K);vh=Math.ceil(h/K);const X=EXT&&EXT.sharp||sharp?K:1;renderer.setSize(vw*X,vh*X,false);effects.size(vw*X,vh*X,X);const c=$('c');c.style.width=vw*K/d+'px';c.style.height=vh*K/d+'px';
  cam.left=-vw/2/R2;cam.right=vw/2/R2;cam.top=vh/2/R2;cam.bottom=-vh/2/R2;cam.updateProjectionMatrix()}
// a zone's own things go into one group, so leaving the zone takes all of them away at once
let root=scene,world=null;
const mesh=(geo,mat,x,y,z,shadow=1)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=!!shadow;root.add(m);return m};
// a flat four-cornered face. Corners go top left, top right, bottom left, bottom right
function quad(p,uv=[0,1,1,1,0,0,1,0]){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p.flat(),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex([0,2,1,2,3,1]);g.computeVertexNormals();return g}

// GROUND: the painted street, laid flat. Picture pixel (px,py) is screen (px+x, py+y), and u = sy + sx/2, v = sy - sx/2
function ground(){const G=M.ground,at=(px,py)=>{const x=px+G.x,y=py+G.y;return[y+x/2,0,y-x/2]};
  const t=tex(IMG.ground),m=new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide});
  const g=mesh(quad([at(0,0),at(G.w,0),at(0,G.h),at(G.w,G.h)]),m,0,0,0);g.castShadow=false;if(SOLID)wetGround(g)}

// BUILDINGS: a 3D box for each one. Its three visible faces are unfolded from the building's own picture, so the art is unchanged
const FACES={};
function face(art,tint,which,w,d,H){const k=[art,tint,which].join();if(FACES[k])return FACES[k];
  const src=IMG['b_'+art],sc=canvas(src.width,src.height),sq=sc.getContext('2d',{willReadFrequently:true});sq.drawImage(src,0,0);const s=sq.getImageData(0,0,src.width,src.height).data;
  const S=M.scale,[ax,ay]=M.art[art],Hs=H*S,len=which==='s'?w:which==='e'?d:w,tw=Math.round(len/S),th=Math.round(which==='r'?d/S:H),
    a=canvas(tw,th),e=canvas(tw,th),qa=a.getContext('2d'),qe=e.getContext('2d'),ia=qa.createImageData(tw,th),ie=qe.createImageData(tw,th);
  for(let j=0;j<th;j++)for(let i=0;i<tw;i++){const fi=(i+.5)/tw,fj=(j+.5)/th;let du,dv,h; // du, dv: offsets from the front corner
    if(which==='s'){du=(fi-1)*w;dv=0;h=(1-fj)*Hs}else if(which==='e'){du=0;dv=-fi*d;h=(1-fj)*Hs}else{du=(fi-1)*w;dv=(fj-1)*d;h=Hs}
    const x=Math.floor(ax+(du-dv)/S),y=Math.floor(ay+((du+dv)/2-h)/S),o=(j*tw+i)*4;let r=34,g=31,b=40;
    if(x>=0&&y>=0&&x<src.width&&y<src.height&&s[(y*src.width+x)*4+3]){const p=(y*src.width+x)*4;r=s[p];g=s[p+1];b=s[p+2]}
    const hi=Math.max(r,g,b),sp=hi-Math.min(r,g,b),lit=which!=='r'&&(art!=='ramen'||r>200?(r>205&&g>120&&sp>55)||(g>150&&b>150&&sp>60)||(b>125&&r>75&&b-g>62)||(r>185&&sp>105):r-b>70&&r>150);
    if(!lit&&tint){r=Math.min(255,r*tint[0]);g=Math.min(255,g*tint[1]);b=Math.min(255,b*tint[2])}
    ia.data.set([r,g,b,255],o);ie.data.set(lit?[r,g,b,255]:[0,0,0,255],o)}
  qa.putImageData(ia,0,0);qe.putImageData(ie,0,0);return FACES[k]=[tex(a),tex(e),a,e]}
const flatMat=c=>new THREE.MeshLambertMaterial({color:c}),STEEL=flatMat('#6a6674'),DARK=flatMat('#3a3742'),RUST=flatMat('#7a5238');
const BOXG=new THREE.BoxGeometry(1,1,1),CYL=new THREE.CylinderGeometry(1,1,1,10);
// awnings: which rows of the front wall picture are the awning
const AWNING={gear:[66,86],bar:[73,92],bar2:[73,92],ramen:[68,83]},TANK={bar:1,bar2:1,homes:1,flats:1,hotel:1};
const blocks=[];
// THE CUTAWAY (playable game): round the courier, whatever stands in front of him is cut down to a low wall, so the street shows.
// HOLE: where he is on the picture and how wide the opening is. Each building opens and closes on its own (on: 0 to 1)
const rows=[],CUTAWAY=!!window.NRPLAY,STUB=11*HK,HOLE={value:new THREE.Vector3(0,0,150)};
// FOES: up to four enemies near him who are standing behind something get a small opening of their own
const FOES={value:[0,1,2,3].map(()=>new THREE.Vector3())},slots=[0,1,2,3].map(()=>({f:null,r:0})),NONE={value:new THREE.Vector4()},shut=()=>({value:0,foe:{value:new THREE.Vector4()}});
function opens(m,on,stub=STUB){const before=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{before.call(m,s,r);s.uniforms.hole=HOLE;s.uniforms.holeOn=on;s.uniforms.foes=FOES;s.uniforms.foeOn=on.foe||NONE;s.uniforms.stub={value:stub};
    s.vertexShader='varying vec3 vWhere;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWhere=(modelMatrix*vec4(transformed,1.0)).xyz;');
    s.fragmentShader='varying vec3 vWhere;uniform vec3 hole,foes[4];uniform vec4 foeOn;uniform float holeOn,stub;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
      if(vWhere.y>stub&&(holeOn>.01||dot(foeOn,foeOn)>.0)){vec2 at=vec2(vWhere.x-vWhere.z,(vWhere.x+vWhere.z)*.5-vWhere.y/${HK.toFixed(6)});float q=9.0;
        if(holeOn>.01)q=length((at-hole.xy)/vec2(1.0,.94))/(hole.z*holeOn);
        for(int i=0;i<4;i++)if(foeOn[i]>.5&&foes[i].z>1.0)q=min(q,length((at-foes[i].xy)/vec2(.8,1.0))/foes[i].z);
        if(q<1.0){vec2 g=mod(floor(at),4.0);float b=mod(g.x*2.0+g.y*3.0+step(2.0,g.x)*step(2.0,g.y)*1.0+g.x*g.y*5.0,16.0)/16.0;if(b>=(q-.88)/.12)discard;}}`)};
  m.customProgramCacheKey=()=>'cut'+(before===atFeet?'feet':'');return m}
// the low wall and dark floor that stay when a building is cut open
// (a dim tiled floor, so it reads as the inside of a building and not a hole)
const FLOOR=new THREE.MeshLambertMaterial({map:(()=>{const c=canvas(32,32),q=c.getContext('2d');q.fillStyle='#4b4356';q.fillRect(0,0,32,32);q.fillStyle='#443c4f';q.fillRect(0,0,16,16);q.fillRect(16,16,16,16);q.fillStyle='#352e40';q.fillRect(0,0,32,1);q.fillRect(0,16,32,1);q.fillRect(0,0,1,32);q.fillRect(16,0,1,32);for(let i=0;i<9;i++)q.fillRect(Math.random()*30|0,Math.random()*30|0,2,1);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})()}),RIM=new THREE.MeshLambertMaterial({color:'#7d7488'});
function footprint(b){const w=b.u1-b.u0,d=b.v1-b.v0,x=(b.u0+b.u1)/2,z=(b.v0+b.v1)/2,rim=[[x,b.v0+3,w,4],[x,b.v1-3,w,4],[b.u0+3,z,4,d],[b.u1-3,z,4,d]].map(([a,c,sx,sz])=>shape(BOXG,a,STUB/2,c,sx,STUB,sz));
  const floor=quad([[b.u0+1,1,b.v0+1],[b.u1-1,1,b.v0+1],[b.u0+1,1,b.v1-1],[b.u1-1,1,b.v1-1]]),t=floor.attributes.uv;for(let i=0;i<t.count;i++)t.setXY(i,t.getX(i)*w/42,t.getY(i)*d/42);mesh(floor,FLOOR,0,0,0);mesh(mergeGeometries(rim),RIM,0,0,0,0)}
const block=(b,h,mats)=>{if(b.keep)return;const on=shut();if(CUTAWAY){for(const m of mats)opens(m,on);footprint(b)}blocks.push({b,h,mats,fade:1,on})};
// many small shapes of one colour are joined into one, which keeps phones quick
const shape=(geo,x,y,z,sx,sy,sz)=>geo.clone().scale(sx,sy,sz).translate(x,y,z);
function building(b){const w=b.u1-b.u0,d=b.v1-b.v0,art=b.art,H=M.height[art],h=H*M.scale*HK,mats=[],{u0,v0,u1,v1}=b;
  const own=m=>{mats.push(m);return m},skin=which=>{const[map,glow]=face(art,b.tint,which,w,d,H);return own(new THREE.MeshLambertMaterial({map,emissiveMap:glow,emissive:0xffffff,side:THREE.DoubleSide,forceSinglePass:true}))};
  for(const side of['s','e']){const m=skin(side);m.vertexColors=true;const{width:tw,height:th}=m.map.image,across=side==='s'?w:d;
    mesh(wall((RELIEF[art]||{})[side]||[],tw,th,side==='s'?(x,y,o)=>[u0+x/tw*across,h*(1-y/th),v1+o]:(x,y,o)=>[u1+o,h*(1-y/th),v1-x/tw*across]),m,0,0,0)}
  mesh(quad([[u0,h,v0],[u1,h,v0],[u0,h,v1],[u1,h,v1]]),skin('r'),0,0,0);
  const dark=[],tank=[];
  for(const[x,z,sx,sz]of[[(u0+u1)/2,v1-2,w,4],[(u0+u1)/2,v0+2,w,4],[u1-2,(v0+v1)/2,4,d],[u0+2,(v0+v1)/2,4,d]])dark.push(shape(BOXG,x,h+3,z,sx,6,sz));
  dark.push(shape(CYL,u1-w*.18,h+30,v0+d*.18,1.2,60,1.2),shape(BOXG,u1-w*.18,h+52,v0+d*.18,18,1.5,1.5));
  if(TANK[art]){const x=u0+w*.3,z=v0+d*.3;for(const[i,j]of[[-9,-9],[9,-9],[-9,9],[9,9]])dark.push(shape(BOXG,x+i,h+9,z+j,3,18,3));tank.push(shape(CYL,x,h+34,z,15,34,15),shape(CYL,x,h+53,z,16,4,16))}
  mesh(mergeGeometries(dark),own(new THREE.MeshLambertMaterial({color:'#2e2b36'})),0,0,0);
  if(tank.length)mesh(mergeGeometries(tank),own(new THREE.MeshLambertMaterial({color:'#564c55'})),0,0,0);
  if(AWNING[art]){const[y0,y1]=AWNING[art],[,,pic,glow]=face(art,b.tint,'s',w,d,H),crop=c=>{const o=canvas(c.width,y1-y0);o.getContext('2d').drawImage(c,0,y0,c.width,y1-y0,0,0,c.width,y1-y0);return tex(o)};
    const out=14,top=(H-y0)*M.scale*HK,low=((H-y1)*M.scale+out/2)*HK,m=own(new THREE.MeshLambertMaterial({map:crop(pic),emissiveMap:crop(glow),emissive:0xffffff,side:THREE.DoubleSide,forceSinglePass:true}));
    mesh(quad([[u0+1,top,v1+.5],[u1-1,top,v1+.5],[u0+1,low,v1+out],[u1-1,low,v1+out]]),m,0,0,0)}
  block(b,h,mats)}

// PEOPLE AND CLUTTER: the same pixel art, standing upright and facing the camera
const BASE=new Map; // one upload of each picture, however many stand on screen
// Standing art is lit exactly like the ground under it: the same lamps, moon and night colour, measured at its feet.
// Its own lit parts (lanterns, screens, neon) keep glowing
const GLOWS=new Map;
function glows(sheet){let t=GLOWS.get(sheet);if(t)return t;const c=canvas(sheet.width,sheet.height),q=c.getContext('2d',{willReadFrequently:true});q.drawImage(sheet,0,0);const im=q.getImageData(0,0,c.width,c.height),a=im.data;
  for(let j=0;j<a.length;j+=4){const r=a[j],g=a[j+1],b=a[j+2],sp=Math.max(r,g,b)-Math.min(r,g,b),lit=a[j+3]&&((r>215&&g>140&&sp>70)||(g>190&&b>190&&sp>90));if(!lit)a[j]=a[j+1]=a[j+2]=0;a[j+3]=255}
  q.putImageData(im,0,0);GLOWS.set(sheet,t=tex(c));return t}
function atFeet(shader){shader.vertexShader=shader.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n{vec4 w=modelMatrix*vec4(transformed,1.0);w.y=1.0;vViewPosition=-(viewMatrix*w).xyz;}')}
function stand(sheet,fw,fh,foot,shine){let base=BASE.get(sheet);if(!base)BASE.set(sheet,base=tex(sheet));const t=base.clone(),w=fw/R2,h=fh*HK,g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2-(fh-foot)*HK,0);
  for(let i=0,n=g.attributes.normal;i<n.count;i++)n.setXYZ(i,0,1,0);
  const m=new THREE.MeshLambertMaterial({map:t,alphaTest:.5});if(shine){const e=glows(sheet).clone();e.repeat=t.repeat;e.offset=t.offset;m.emissiveMap=e;m.emissive.setScalar(1)}
  m.onBeforeCompile=atFeet;m.customProgramCacheKey=()=>'feet';const o=new THREE.Mesh(g,m);o.rotation.y=Math.PI/4;root.add(o);return o}
const BLOB=new THREE.CircleGeometry(1,16),SHADE=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.42,depthWrite:false});
const blob=r=>{const o=mesh(BLOB,SHADE,0,.6,0,0);o.rotation.x=-Math.PI/2;o.scale.set(r,r,1);return o};
const frame=(o,col,row,cols,rows)=>{const t=o.material.map;t.repeat.set(1/cols,1/rows);t.offset.set(col/cols,1-(row+1)/rows)};
const people=[],clutter=[],parked=[];
const CUT={}; // a street prop's picture, cut once and shared
function cut(p){const bike=p.cell===13,i=bike?R(p.u,p.v,6)*8|0:p.cell,s=Math.round(64*p.size),k=[bike,i,s].join();if(CUT[k])return CUT[k];const c=canvas(s,s),q=c.getContext('2d');q.imageSmoothingEnabled=false;
  if(bike)q.drawImage(IMG.bikes,i*64,0,64,64,0,0,s,s);else q.drawImage(IMG.items,(i%8)*64,(i>>3)*64,64,64,0,0,s,s);return CUT[k]=c}
// a standing picture is stood on its lowest painted row, moved toward the camera to match, so the ground never cuts off its bottom edge
function ground_(c,foot){const a=c.getContext("2d",{willReadFrequently:true}).getImageData(0,0,c.width,c.height).data;let y=c.height-1;for(;y>0;y--){let hit=0;for(let x=0;x<c.width&&!hit;x++)hit=a[(y*c.width+x)*4+3]>127;if(hit)break}return{row:y+1,by:Math.max(0,y+1-foot)}}
// parked hover cars, painted the same colours as the game
const PAINT=[null,[1.9,.72,.68],[.6,1.2,1.6],[1.75,1.7,1.6],[1.7,1.4,.6]];
const CARS={};
function carPic(d,model,paint){const id=[d,model,paint].join();if(CARS[id])return CARS[id];const T=PAINT[paint],c=CARS[id]=canvas(128,128),q=c.getContext('2d',{willReadFrequently:true});q.drawImage(IMG.cars,d*128,model*128,128,128,0,0,128,128);
  if(T){const im=q.getImageData(0,0,128,128),a=im.data;for(let j=0;j<a.length;j+=4){if(!a[j+3])continue;const r=a[j],g=a[j+1],b=a[j+2];if((g>150&&b>150&&r<190)||(r>215&&g>200)||(r>190&&g<110&&b<110))continue;a[j]=Math.min(255,r*T[0]);a[j+1]=Math.min(255,g*T[1]);a[j+2]=Math.min(255,b*T[2])}q.putImageData(im,0,0)}return c}
function car(p){const dir=p.dir??(p.al?[2,5]:[0,3])[R(p.u,p.v,4)*2|0],c=carPic(dir,p.model,R(p.u,p.v,5)*5|0),{row,by}=ground_(c,74),o=stand(c,128,128,row-(row<74?74-row:0),1);o.position.set(p.u+by,0,p.v+by);blob(44).position.set(p.u,.5,p.v);parked.push(o);if(SOLID)solidCar(o,dir)}
// townspeople: four designs, each in three colour versions, as in the game
const SWAP=[[(r,g,b)=>r>g*1.7&&r>b*1.25&&r<175,[[.5,.62,.42],[.62,.5,.3]]],[(r,g,b)=>r>150&&r>g*1.5&&g<150&&b<90,[[.8,.74,.28],[.36,.56,.78]]],[(r,g,b)=>b>r+18&&b>g&&b<150,[[.98,.78,.62],[.76,.78,.76]]],[(r,g,b)=>g>90&&b>110&&r<110&&g>r*1.6,[[1.1,.42,.78],[1.05,.86,.36]]]];
function looks(){return SWAP.flatMap(([is,cols],k)=>[IMG['p'+k],...cols.map(t=>{const i=IMG['p'+k],c=canvas(i.width,i.height),q=c.getContext('2d',{willReadFrequently:true});q.drawImage(i,0,0);const im=q.getImageData(0,0,c.width,c.height),a=im.data;
  for(let j=0;j<a.length;j+=4)if(a[j+3]&&is(a[j],a[j+1],a[j+2])){const m=Math.max(a[j],a[j+1],a[j+2]);for(let n=0;n<3;n++)a[j+n]=Math.min(255,m*t[n])}q.putImageData(im,0,0);return c})])}
function prop(p){const c=cut(p),s=c.width;
  const{row,by}=ground_(c,s-p.r),o=stand(c,s,s,by?row:s-p.r,1);o.position.set(p.u+by,0,p.v+by);blob(s*.24).position.set(p.u,.5,p.v);clutter.push({o,p});if(SOLID)solidProp(o,p)}
function person(sheet,u,v,o={}){const m=stand(sheet,88,88,74),s=blob(9),p={m,s,u,v,dir:0,t:0,...o};people.push(p);return p}

// LIGHT: lamp posts are real poles with real lamps. Only the closest few shine at once, so phones keep up
const spots=[],pool=[];
const poles=[],feet=[],bulbs=[],bulbGlow=new THREE.MeshBasicMaterial({color:'#ffe6a6'});
function lamp([u,v]){poles.push(shape(BOXG,u,43,v,4,86,4),shape(BOXG,u+6,86,v-3,16,3,3));feet.push(shape(BOXG,u,3,v,9,6,9),shape(BOXG,u+13,86,v-6,12,4,11));bulbs.push(shape(BOXG,u+13,83,v-6,8,3,7));spots.push([u+30,92,v-18,'#ffc978',14000,1])}
function posts(){poles.length=feet.length=bulbs.length=0;M.lamps.forEach(lamp);if(!M.lamps.length)return;mesh(mergeGeometries(poles),new THREE.MeshLambertMaterial({color:'#6a6674'}),0,0,0);mesh(mergeGeometries(feet),new THREE.MeshLambertMaterial({color:'#3a3742'}),0,0,0);mesh(mergeGeometries(bulbs),bulbGlow,0,0,0,0)}
const rgb=s=>new THREE.Color(`rgb(${s})`);
let you,pick=[];
function lights(){for(let i=0;i<18;i++){const l=new THREE.PointLight(0xffffff,0,260,1.7);scene.add(l);pool.push(l)}you=new THREE.PointLight('#ffd9a0',0,190,1.6);scene.add(you)}
// gloom: 1 is the full night (the approved look), 0 is midday, in between is dusk and dawn
let gloom=1;const lerp=(a,b)=>a+(b-a)*gloom,tint=(o,a,b)=>o.color.set(a).lerp(TINT.set(b),gloom),TINT=new THREE.Color();
function mood(){if(!EXT)gloom=night?1:0;const g=(o,a,b)=>{if(o.emissiveMap)o.emissiveIntensity=lerp(a,b)};for(const c of clutter)g(c.o.material,.05,.7);for(const c of parked)g(c.material,.05,.8);if($('day'))$('day').textContent=night?'Day':'Night';
  tint(amb,'#f2eee6','#8f8cc4');tint(moon,EXT?'#ffe0ac':'#fff0d8','#9db4ff');if(EXT){const s=1-Math.abs(gloom*2-1);moon.color.lerp(TINT.set(dawn?'#ff9d8c':'#ff8240'),s*.8);amb.color.lerp(TINT.set(dawn?'#e8b0c4':'#ffa878'),s*.42)}if(!EXT){amb.intensity=lerp(2.2,1.6);moon.intensity=lerp(1.7,.9)}
  for(const b of blocks)for(const m of b.mats)g(m,.12,.85);bulbGlow.color.setRGB(lerp(1,1.25),lerp(.79,1),lerp(.38,.5));if(SOLID){shine(lerp(.07,1));mixed?.shine(gloom)}}
let dawn=false,sunAt=.5;function setGloom(x,early,at){dawn=!!early;sunAt=at??.5;x=Math.round(Math.max(0,Math.min(1,x))*500)/500;if(x===gloom)return;gloom=x;mood()}

// PLAY: the game's joystick, speeds and walls
const keys={};let st=null;const hero={x:0,y:0,dir:0,st:0,t:0},uv=(x,y)=>[y+x/2,y-x/2];
const SQ=64;let solid=null;
function solids(){solid=new Map;const put=(a,b,c,d)=>{for(let i=Math.floor(a/SQ);i<=Math.floor(c/SQ);i++)for(let j=Math.floor(b/SQ);j<=Math.floor(d/SQ);j++){const k=i*4096+j;(solid.get(k)||solid.set(k,[]).get(k)).push([a,b,c,d])}};
  for(const b of M.buildings)put(b.u0-9,b.v0-9,b.u1+9,b.v1+9);for(const l of M.lamps)put(l[0]-8,l[1]-8,l[0]+8,l[1]+8);for(const p of M.props)put(p.u-p.r-5,p.v-p.r-5,p.u+p.r+5,p.v+p.r+5);for(const{box:b}of M.cars)put(b[0]-5,b[1]-5,b[2]+5,b[3]+5);
  for(const p of M.sprites||[])put(p.u-p.r-5,p.v-p.r-5,p.u+p.r+5,p.v+p.r+5);for(const[a,b,c,d]of M.low||[])put(a-5,b-5,c+5,d+5);for(const g of M.gates||[])for(const[a,b,c,d]of g.solid||[])put(a-5,b-5,c+5,d+5)}
function blocked(x,y){const[u,v]=uv(x,y),L=M.limit;if(u<L.u0||u>L.u1||v<L.v0||v>L.v1)return true;if(M.shut)for(const b of M.shut)if(u>b[0]&&u<b[2]&&v>b[1]&&v<b[3])return true;
  if(solid){const l=solid.get(Math.floor(u/SQ)*4096+Math.floor(v/SQ));if(l)for(const b of l)if(u>b[0]&&u<b[2]&&v>b[1]&&v<b[3])return true;return false}
  return M.buildings.some(b=>u>b.u0-9&&u<b.u1+9&&v>b.v0-9&&v<b.v1+9)||M.lamps.some(l=>Math.abs(u-l[0])<8&&Math.abs(v-l[1])<8)||M.props.some(p=>Math.abs(u-p.u)<p.r+5&&Math.abs(v-p.v)<p.r+5)||M.cars.some(({box:b})=>u>b[0]-5&&u<b[2]+5&&v>b[1]-5&&v<b[3]+5)}
function step(dt){let x=0,y=0,m=0;if(st){x=st.dx;y=st.dy;m=Math.hypot(x,y)}
  const k=keys,kx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0),ky=(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0);if(kx||ky){x=kx;y=ky;m=k.shift?1:.5}
  const go=m>=.15,r=m>.72?2:1,a=Math.atan2(y,x),sp=r===2?125:56;if(go)hero.dir=((2-Math.round(a/(Math.PI/4)))%8+8)%8;
  let vx=go?Math.cos(a)*sp:0,vy=go?Math.sin(a)*sp:0;
  // on the fight page he picks up speed and settles, a tenth of a second each way
  if(EXT&&EXT.push)[vx,vy]=[hero.vx,hero.vy]=EXT.push(dt,vx,vy,go);else if(EXT){const k=Math.min(1,dt*(go?16:22));vx=hero.vx=(hero.vx||0)+(vx-(hero.vx||0))*k;vy=hero.vy=(hero.vy||0)+(vy-(hero.vy||0))*k}
  const now=Math.hypot(vx,vy);if(now<(go?1:12)){hero.st=0;hero.t=0;hero.vx=hero.vy=0;return}hero.st=go?r:now>80?2:1;
  const nx=vx*dt,ny=vy*.62*dt,px=hero.x,py=hero.y;
  if(!blocked(hero.x+nx,hero.y+ny)){hero.x+=nx;hero.y+=ny}else{const s=Math.hypot(nx,ny);let best=null;
    for(const[wx,wy]of[[.894,.447],[-.894,-.447],[.894,-.447],[-.894,.447]]){const p=(nx*wx+ny*wy)/s;if(p>.2&&(!best||p>best[2])&&!blocked(hero.x+wx*s*p,hero.y+wy*s*p))best=[wx*s*p,wy*s*p,p]}
    if(best){hero.x+=best[0];hero.y+=best[1]}}hero.t+=dt*(hero.st===2?12:9)*(EXT?Math.max(.55,Math.min(1,now/(hero.st===2?125:56))):1);const q=EXT&&EXT.stride&&EXT.stride(hero.x-px,hero.y-py);if(q!==undefined&&q!==false&&q!==null)hero.t=q}
const heading=(x,y)=>((2-Math.round(Math.atan2(y,x)/(Math.PI/4)))%8+8)%8;
function walk(dt){for(const p of people){if(!p.path)continue;p.go=false;if(p.rest>0){p.rest-=dt;continue}const T=p.path[p.i],a=T[0]-p.u,b=T[1]-p.v,m=Math.hypot(a,b);
  if(m<3){const n=p.path.length;if(n>2)p.i=(p.i+1)%n;else p.i=1-p.i;if(Math.random()<.35)p.rest=1+Math.random()*3;continue}
  p.u+=a/m*p.sp*dt;p.v+=b/m*p.sp*dt;p.dir=heading(a-b,(a+b)/2);p.t+=dt*7;p.go=true}}
let last=0,lamps=0,fps=60,shot=null;
function tick(now){let dt=Math.min(.05,(now-last)/1000||0);const real=dt;last=now;if(EXT)dt=EXT.time(dt);if(!EXT||!EXT.rooted())step(dt);else hero.vx=hero.vy=0;walk(dt);const dim=EXT?EXT.dim:1;if(EXT){amb.intensity=lerp(2.7,1.6)*dim;moon.intensity=lerp(2.9,.9)*dim}
  const[u,v]=uv(hero.x,hero.y);you.position.set(u+6,46,v+6);you.intensity=EXT?9000*dim*gloom:night?9000*dim:0;
  people[0].u=u;people[0].v=v;
  for(const p of people){const c=p.hero?(hero.st?1+(hero.st-1)*8+Math.floor(hero.t)%8:0):p.go?1+Math.floor(p.t)%8:0;frame(p.m,c,p.hero?hero.dir:p.dir,p.m.material.map.image.width/88,p.m.material.map.image.height/88);p.m.position.set(p.u,0,p.v);p.s.position.set(p.u,.7,p.v)}
  if(EXT)EXT.update(dt,real,now);
  // look at the player, snapped to whole game pixels so the art does not shimmer
  const G=M.ground;let sx=Math.round(Math.max(G.x+vw/2,Math.min(G.x+G.w-vw/2,hero.x))),sy=Math.round(Math.max(M.top+vh/2,Math.min(G.y+G.h-vh/2,hero.y-34)));if(EXT)[sx,sy]=EXT.view(sx,sy,hero,cam);const[cu,cv]=uv(sx,sy);const tn=EXT&&EXT.turn||0;if(tn){const a=Math.PI/4+tn;cam.position.set(cu+Math.sin(a)*2598,1500,cv+Math.cos(a)*2598)}else cam.position.set(cu,0,cv).addScaledVector(DIR,3000);cam.lookAt(cu,0,cv);
  if((lamps-=dt)<=0){lamps=.2;
    const rank=s=>Math.max(Math.abs(s[0]-s[2]-sx)/(vw/2+180),Math.abs((s[0]+s[2])/2-s[1]-sy)/(vh/2+180))*(s[5]?1:1.8),want=new Set(spots.map(s=>[rank(s),s]).sort((a,b)=>a[0]-b[0]).slice(0,EXT?EXT.lamps:pool.length).map(x=>x[1]));
    for(const l of pool)if(l.userData.s&&!want.has(l.userData.s))l.userData.leaving=true;else l.userData.leaving=false;
    const held=new Set(pool.map(l=>l.userData.s));
    for(const s of want)if(!held.has(s)){const l=pool.slice(0,EXT?EXT.lamps:pool.length).find(l=>!l.userData.s);if(!l)break;l.userData={s};l.position.set(s[0],s[1],s[2]);l.color.set(s[3])}
    if(EXT){const a=sunAt*2-1,h=Math.sin(sunAt*Math.PI);moon.position.set(u+lerp(-a*470,-260),lerp(230+430*h,620),v+lerp(330+90*h,420))}else moon.position.set(u-260,620,v+420);moon.target.position.set(u,0,v);renderer.shadowMap.needsUpdate=true}
  for(const l of pool){const d=l.userData,to=d.s&&!d.leaving&&night?d.s[4]*dim*(EXT?gloom:1):0;l.intensity+=(to-l.intensity)*Math.min(1,dt*7);if(d.leaving&&l.intensity<200){l.userData={};l.intensity=0}}
  // a building in front of the player turns see-through
  if(CUTAWAY){const hx=u-v,hy=(u+v)/2;let hid=0;
    for(const k of blocks){const b=k.b,x0=b.u0-b.v1,x1=b.u1-b.v0,y0=(b.u0+b.v0)/2-k.h/HK-70,y1=(b.u1+b.v1)/2,front=u<b.u1+4&&v<b.v1+4&&hx>x0-220&&hx<x1+220&&hy>y0-220&&hy<y1+220;if(front&&hx>x0-14&&hx<x1+14&&hy>y0&&hy-60<y1)hid=1;
      k.to=front?1:0;
      // coming up to a free corner on the side he can see: it starts to open before he turns it
      if(!front&&k.ends)for(const[cu,cv]of k.ends){const q=1-(Math.hypot(u-cu,v-cv)-30)/50;if(q>0){k.row.near=Math.max(k.row.near||0,Math.min(1,q))}}}
    for(const k of blocks){const o=k.on;if(k.row&&k.row.near&&k.to<1){const b=k.b;if(Math.abs((b.u0+b.u1)/2-u)<240&&Math.abs((b.v0+b.v1)/2-v)<240)k.to=Math.max(k.to,k.row.near)}o.value+=(k.to-o.value)*Math.min(1,real*8);if(o.value<.01&&!k.to)o.value=0}
    for(const r of rows)r.near=0;
    const over=(k,U,V)=>{const b=k.b,x=U-V,y=(U+V)/2;return U<b.u1+2&&V<b.v1+2&&x>b.u0-b.v1-10&&x<b.u1-b.v0+10&&y>(b.u0+b.v0)/2-k.h/HK&&y-58<(b.u1+b.v1)/2},lost=f=>blocks.some(k=>over(k,f.u,f.v));
    const seen=EXT&&EXT.watch?EXT.watch(u,v).filter(lost):[];
    for(const s of slots){const ok=s.f&&seen.includes(s.f);s.r+=((ok?(s.f.boss?92:50):0)-s.r)*Math.min(1,real*8);if(s.f&&!ok&&s.r<2){s.f=null;s.r=0}}
    for(const f of seen)if(!slots.some(s=>s.f===f)){const s=slots.find(s=>!s.f);if(!s)break;s.f=f}
    slots.forEach((s,i)=>{const h=FOES.value[i],f=s.f;h.z=s.r;if(f)h.set(f.u-f.v,(f.u+f.v)/2-(f.boss?52:28),s.r);for(const k of blocks)k.on.foe.value.setComponent(i,f&&over(k,f.u,f.v)?1:0);});
    HOLE.value.x=hx;HOLE.value.y=hy-24;HOLE.value.z+=((hid?128:90)-HOLE.value.z)*Math.min(1,real*6)}
  else for(const k of blocks){const b=k.b,hx=u-v,hy=(u+v)/2,x0=b.u0-b.v1,x1=b.u1-b.v0,y0=(b.u0+b.v0)/2-k.h/HK,y1=(b.u1+b.v1)/2,cover=u<b.u1&&v<b.v1&&hx>x0-8&&hx<x1+8&&hy>y0+4&&hy-60<y1,want=cover?.28:1;
    if(Math.abs(k.fade-want)>.005){k.fade+=(want-k.fade)*.18;const clear=k.fade<.98;for(const m of k.mats){if(m.transparent!==clear){m.transparent=clear;m.depthWrite=!clear;m.needsUpdate=true}m.opacity=clear?k.fade:1}}}
  if(SOLID)reflect(renderer,scene,cam,vw,vh,EXT.low||M.inside?0:EXT.lamps<14?1:2,sharp?K:1);
  if(EXT?!EXT.low:fx)effects.render(scene,cam,EXT?gloom:night?1:0);else{renderer.setRenderTarget(null);renderer.render(scene,cam)}if(EXT)EXT.draw(cam);fps+=((dt?1/dt:60)-fps)*.05;requestAnimationFrame(tick)}

// containers and booths, drawn in code
const CORR={};function corr(c){const k=c.join();if(CORR[k])return CORR[k];const o=canvas(64,27),q=o.getContext('2d'),r=(f,x,w)=>{q.fillStyle=`rgb(${c.map(z=>Math.min(255,z*f|0))})`;q.fillRect(x,0,w,27)};for(let x=0;x<64;x+=4){r(1,x,2);r(.72,x+2,1);r(.86,x+3,1)}q.fillStyle='#0b090e';q.fillRect(0,0,64,1);q.fillRect(0,26,64,1);q.fillRect(0,0,1,27);q.fillRect(63,0,1,27);
  for(let i=0;i<14;i++){q.fillStyle='#5a3a26aa';q.fillRect(Math.random()*62|0,18+Math.random()*7|0,1+Math.random()*3|0,1+Math.random()*3|0)}const t=tex(o);t.wrapS=t.wrapT=THREE.RepeatWrapping;return CORR[k]=t}
// the walls inside Precinct 9: dirty concrete panels, a dark blue band and a thin painted line
function panel(h){const k='p9'+h;if(CORR[k])return CORR[k];const o=canvas(64,h),q=o.getContext('2d'),r=(c,x,y,w,d)=>{q.fillStyle=c;q.fillRect(x,y,w,d)};r('#77798a',0,0,64,h);r('#9a9cae',0,0,64,2);const b=Math.min(26,h*.55|0);r('#333f5c',0,h-b,64,b);r('#4a7cb0',0,h-b-2,64,2);r('#20202a',0,h-3,64,3);for(const x of[0,32])r('#4b4c5b',x,2,1,h-5);
  for(let i=0;i<h*.7;i++)r(['#5d5f6f','#686a7b','#8a8c9e','#2a334a'][i%4],Math.random()*63|0,3+Math.random()*(h-8)|0,1+Math.random()*3|0,1);if(h>60){r('#262733',10,12,44,22);r('#3f5f7c',12,14,40,18);r('#6f9fbe',14,15,9,16);r('#262733',31,14,2,18)}
  const t=tex(o);t.wrapS=THREE.RepeatWrapping;return CORR[k]=t}
function crate(b){if(b.skin==='glass'){const w=b.u1-b.u0,d=b.v1-b.v0,h=b.h*HK,x=(b.u0+b.u1)/2,y=(b.v0+b.v1)/2;mesh(BOXG,STEEL,x,7,y).scale.set(w,14,d);mesh(BOXG,STEEL,x,h,y).scale.set(w,2.5,d);mesh(BOXG,new THREE.MeshLambertMaterial({color:'#7fc8e8',transparent:true,opacity:.3,depthWrite:false}),x,14+(h-14)/2,y,0).scale.set(w*.5,h-14,d*.98);return}
  const w=b.u1-b.u0,d=b.v1-b.v0,h=b.h*HK,z0=(b.z||0)*HK,n=Math.round(b.h/54)||1,mats=[],mk=o=>{const m=new THREE.MeshLambertMaterial(o);mats.push(m);return m};
  const side=L=>{if(b.skin){const t=panel(b.h).clone();t.repeat.set(Math.max(.2,L/64),1);t.needsUpdate=true;return mk({map:t})}if(!b.cor)return mk({color:`rgb(${b.c})`});const t=corr(b.c).clone();t.repeat.set(Math.max(.5,L/130),n);t.needsUpdate=true;return mk({map:t})},top=mk({color:b.skin?'#8b90a6':`rgb(${b.c.map(z=>z*.62+18|0)})`}),e=side(d),s=side(w);
  mesh(BOXG,[e,e,top,top,s,s],(b.u0+b.u1)/2,z0+h/2,(b.v0+b.v1)/2).scale.set(w,h,d);
  if(b.lit){const g=new THREE.MeshBasicMaterial({color:b.hot?'#ff9a3a':'#9fe0ff'});mats.push(g);mesh(BOXG,g,(b.u0+b.u1)/2,z0+h*.62,b.v1+.6,0).scale.set(w*.6,h*.26,1);mesh(BOXG,g,b.u1+.6,z0+h*.62,(b.v0+b.v1)/2,0).scale.set(1,h*.26,d*.6);spots.push([b.u1+18,z0+h*.7,b.v1+18,new THREE.Color(b.hot?'#ff9a4a':'#8fc8ff'),9000])}
  block(b,h,mats)}
// A GATE: two posts, a beam and its name in lights. A closed one has a barrier across the road
const DANGER={safe:'#59b7ff',carry:'#ffc93c',all:'#ff5a4a'};
function sign(text,color){const o=canvas(128,24),q=o.getContext('2d');q.fillStyle='#0b090e';q.fillRect(0,0,128,24);q.fillStyle='#1d1a26';q.fillRect(2,2,124,20);q.font='bold 13px system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle=color;q.fillText(text.toUpperCase(),64,13,116);const t=tex(o);t.magFilter=THREE.LinearFilter;return t}
function gate(g){const along=g.out[0]==='v',inn=g.out[1]==='+'?-1:1,at=(along?g.v:g.u)+inn*34,mid=along?g.u:g.v,half=g.w/2+8,col=g.open?DANGER[g.danger]||'#8ff0b0':'#8d86a0',H=g.h||92,box=(m,a,h,b,x,y,z,s)=>mesh(BOXG,m,...(along?[x,y,z]:[z,y,x]),s).scale.set(...(along?[a,h,b]:[b,h,a]));
  g.solid=[];for(const k of[-1,1]){const p=mid+k*half;box(DARK,12,H,12,p,H/2,at);box(STEEL,16,8,16,p,4,at);box(new THREE.MeshBasicMaterial({color:col}),2.5,H*.6,2.5,p-k*7,H*.5,at+7,0);g.solid.push(along?[p-6,at-6,p+6,at+6]:[at-6,p-6,at+6,p+6])}
  box(DARK,half*2+12,16,14,mid,H,at);const S=new THREE.MeshBasicMaterial({map:sign(g.label||g.to,col)}),face=mesh(new THREE.PlaneGeometry(Math.min(g.w+4,112),21),S,0,0,0,0);if(along)face.position.set(mid,H+1,at+7.6);else{face.position.set(at+7.6,H+1,mid);face.rotation.y=Math.PI/2}
  spots.push([...(along?[mid,54,at+26]:[at+26,54,mid]),new THREE.Color(col),15000,1]);
  if(!g.open){const n=Math.round(g.w/44);for(let i=0;i<n;i++){const p=mid+(i-(n-1)/2)*g.w/n;sprite({file:'s_barrier.png',u:along?p:at,v:along?at:p,foot:31})}g.solid.push(along?[mid-half,at-7,mid+half,at+7]:[at-7,mid-half,at+7,mid+half])}}
const FILES={},file=async f=>{if(FILES[f])return;const i=await picture(f),c=canvas(i.width,i.height);c.getContext('2d').drawImage(i,0,0);FILES[f]=c};
function sprite(p){const i=FILES[p.file],o=stand(i,i.width,i.height,p.foot<0?i.height+p.foot:p.foot),by=p.big?40:0;o.position.set(p.u+by,0,p.v+by);if(p.big){o.geometry.translate(0,-by*HK,0);if(CUTAWAY){const on=shut();opens(o.material,on,-1e4);blocks.push({b:{u0:p.u-p.r,v0:p.v-p.r,u1:p.u+p.r*.4,v1:p.v+p.r*.4},h:120,mats:[],fade:1,on})}}else blob(14).position.set(p.u,.5,p.v)}
// everything that belongs to one map
// fetch a map's pictures before anything is taken away, so a bad signal never leaves an empty street
async function prepare(map){if(map.ground_file&&!map.pic)map.pic=await picture(map.ground_file);if(map.gates)await Promise.all([...new Set((map.sprites||[]).map(p=>p.file).concat('s_barrier.png'))].map(file));return map}
async function build(map){await prepare(map);M=map;world=new THREE.Group;root=world;if(M.pic){IMG.ground=M.pic;delete M.pic}
  ground();M.buildings.forEach(b=>b.plain||building(b));if(M.boxes&&!M.walled){M.walled=1;M.buildings.push(...M.boxes.map(b=>({...b,plain:1})))}if(M.boxes)for(const b of M.boxes)crate(b);for(const b of M.deco||[])crate(b);posts(); // deco: pieces that are only looked at (z: how high they start). Nobody bumps into them
  for(const g of M.glows||[])spots.push([...g]);for(const b of M.buildings)if(b.glow)spots.push([b.u1-46,44,b.v1+30,rgb(b.glow),19000,1]);
  for(const p of M.props){prop(p);if(p.light)spots.push([p.u+8,30,p.v+8,rgb(p.light),7000])}
  (M.sprites||[]).forEach(sprite);(M.gates||[]).forEach(gate);
  let n=0;const skins=SKINS||(SKINS=looks());
  M.paths.forEach((path,k)=>{for(let j=0;j<M.count[k];j++){n++;const i=R(k,j,1)*path.length|0,a=path[i],b=path[(i+1)%path.length],t=R(k,j,2);person(skins[n*5%skins.length],a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,{path,i:(i+1)%path.length,sp:30+R(k,j,3)*16,rest:0})}});
  M.stand.forEach(([u,v,dir],i)=>person(skins[(i*3+1)%skins.length],u,v,{dir}));
  M.cars.forEach(car);if(CUTAWAY)joined();if(M.gates)solids();if(SOLID){mixed=mixLights({M,clutter},b=>{const k=blocks.find(k=>k.b===b);return m=>k?opens(m,k.on):m});mixed.group.visible=sharp;world.add(mixed.group)}root=scene;scene.add(world)}
// his switch in the menu: the pixel world, or the pixel world with the smooth lights at full sharpness
function smoothLights(on){sharp=on;if(mixed)mixed.group.visible=on;size();const t=on?THREE.PCFShadowMap:THREE.BasicShadowMap;if(renderer.shadowMap.type!==t){renderer.shadowMap.type=t;if(moon.shadow.map){moon.shadow.map.dispose();moon.shadow.map=null}scene.traverse(o=>{for(const m of[o.material].flat())if(m)m.needsUpdate=true});renderer.shadowMap.needsUpdate=true}return K}
function joined(){const L=blocks.filter(k=>k.b.v1-k.b.v0>1),inside=(u,v,me)=>L.some(k=>k!==me&&u>k.b.u0-3&&u<k.b.u1+3&&v>k.b.v0-3&&v<k.b.v1+3);rows.length=0;
  for(const k of L){const{b}=k;k.ends=[];if(!inside(b.u1-6,b.v0-10,k)&&!inside(b.u1+10,b.v0+6,k))k.ends.push([b.u1,b.v0]);if(!inside(b.u0-10,b.v1-6,k)&&!inside(b.u0+6,b.v1+10,k))k.ends.push([b.u0,b.v1])}
  for(const k of L){if(k.row)continue;const r={};rows.push(r);const q=[k];k.row=r;while(q.length){const a=q.pop().b;for(const o of L)if(!o.row&&o.b.u0<a.u1+3&&o.b.u1>a.u0-3&&o.b.v0<a.v1+3&&o.b.v1>a.v0-3){o.row=r;q.push(o)}}}}
let SKINS=null;
// leaving a zone: take its things away and give the memory back. Pictures shared between zones stay
function unbuild(){scene.remove(world);forget();mixed?.free();mixed=null;const kept=new Set(Object.values(FACES).flatMap(f=>[f[0],f[1]])),mats=new Set([STEEL,DARK,RUST,SHADE,bulbGlow,FLOOR,RIM]);world.traverse(o=>{if(!o.isMesh)return;if(o.geometry!==BOXG&&o.geometry!==BLOB)o.geometry.dispose();for(const m of[o.material].flat())if(!mats.has(m)){for(const t of[m.map,m.emissiveMap])if(t&&!kept.has(t))t.dispose();m.dispose()}});
  rows.length=blocks.length=spots.length=clutter.length=parked.length=0;for(const s of slots){s.f=null;s.r=0}people.splice(1);for(const l of pool){l.userData={};l.intensity=0}world=null}
async function travel(map){await prepare(map);unbuild();await build(map);hero.vx=hero.vy=0;hero.st=0;lamps=0;mood();renderer.shadowMap.needsUpdate=true;return M}

async function start(){const first=window.NRPLAY&&window.NRPLAY.first();
  [M,A]=await Promise.all([first?first.map:load('uptown.json'),load('../look/assets4.json')]);if(first)delete A.ground;
  await Promise.all(Object.keys(A).map(async k=>IMG[k]=await picture(A[k])));
  size();lights();person(IMG.hero,0,0,{hero:1});await build(M);const s=first?first.at:M.start;hero.x=s[0]-s[1];hero.y=(s[0]+s[1])/2;
  mood();$('wait').remove();if(EXT)EXT.ready({scene,renderer,cam,M,IMG,hero,people,pool,spots,clutter,parked,stand,blob,frame,uv,blocked,size,setGloom,smoothLights,travel,prepare,load,zoom:()=>{near=!near;size();return near},scale:()=>K});requestAnimationFrame(tick);window.ready=1;
  window.dbg={hero,fps:()=>fps,info:()=>renderer.info,go:(u,v)=>{hero.x=u-v;hero.y=(u+v)/2;lamps=0}}}

const c=$('c'),show=(e,x,y)=>{e.style.display='block';e.style.left=x+'px';e.style.top=y+'px'};
c.addEventListener('pointerdown',e=>{if(st)return;st={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};show($('stick'),st.x,st.y);show($('knob'),st.x,st.y)});
addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;let dx=e.clientX-st.x,dy=e.clientY-st.y,m=Math.hypot(dx,dy);if(m>60){dx*=60/m;dy*=60/m}st.dx=dx/60;st.dy=dy/60;show($('knob'),st.x+dx,st.y+dy)});
const drop=()=>{st=null;$('stick').style.display=$('knob').style.display='none'},end=e=>{if(st&&e.pointerId===st.id)drop()};addEventListener('blur',()=>{drop();for(const k in keys)delete keys[k]});addEventListener('pointerup',end);addEventListener('pointercancel',end);
addEventListener('keydown',e=>keys[e.key.toLowerCase()]=1);addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);
document.addEventListener('contextmenu',e=>e.preventDefault());
// the phone browser must never zoom the page
const zoomed=()=>!!window.visualViewport&&visualViewport.scale>1.01,holdZoom=e=>{if(!zoomed()&&e.cancelable)e.preventDefault()};
for(const n of['gesturestart','gesturechange','dblclick'])document.addEventListener(n,holdZoom,{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1||!e.target.closest('button'))holdZoom(e)},{passive:false});
let tap=0;document.addEventListener('touchend',e=>{const n=performance.now();if(n-tap<350){holdZoom(e);const b=e.target.closest&&e.target.closest('button');if(b)b.click()}tap=n},{passive:false});
if(!EXT){$('fx').onclick=()=>{fx=!fx;$('fx').textContent=fx?'Effects off':'Effects on'};
$('day').onclick=()=>{night=!night;lamps=0;mood()};$('zoom').onclick=()=>{near=!near;$('zoom').textContent=near?'Zoom out':'Zoom in';size()};}
addEventListener('resize',()=>{if(!zoomed())size()});
start().catch(e=>{$('wait').textContent='The 3D test could not load on this phone';console.error(e)});
