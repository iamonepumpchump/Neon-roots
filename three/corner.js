// Side by side test (Dec 30): one Uptown corner with the street things as real 3D shapes. Not part of the game.
// The shapes wear the same pixel pictures, thrown onto them from the game's own camera, so straight on the art is unchanged.
import*as THREE from'three';
import{smoothCorner}from'./smooth.js';
import{mixLights}from'./mixlights.js';
import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
const $=i=>document.getElementById(i),HK=Math.sqrt(2/3),Q=new URLSearchParams(location.search);
let A=null,mode=Q.get('look')||'mix',mix=null,solid3=mode!=='flat',clean=null,oldThings=[],yaw=0,pitch=0,sway=Q.get('still')===null,clock=0,made=[],ground=null,mirror=null,uni={soft:{value:0},on:{value:1},refl:{value:null},res:{value:new THREE.Vector2(1,1)},wet:{value:null}};
window.NRCORNER=true;window.NRPLAY={first(){return{map:fetch('zone_uptown.json?4').then(r=>r.json()).then(m=>{m.gates=[];m.sprites=[];
  m.props=m.props.filter(p=>!(p.u>200&&p.u<450&&p.v>40&&p.v<330));const add=(cell,u,v,size,light=null)=>m.props.push({cell,u,v,size,light,r:12});
  add(6,268,128,1.2);add(12,306,96,1);add(10,342,140,1.2);add(6,392,70,1.1);add(12,410,112,1);add(7,246,60,1.1,'150,90,30');add(5,438,-62,1.25,'30,96,104');add(30,226,150,1);
  m.cars=m.cars.filter(c=>!(c.u>200&&c.u<520&&c.v<330));m.cars.push({model:2,al:1,dir:2,u:330,v:206,box:[290,188,370,224]},{model:1,al:1,dir:2,u:196,v:206,box:[156,188,236,224]});return m}),at:[300,60]}}};

// ---------- shapes. Everything is measured in picture pixels: a front corner (fx,fy) on the picture, then sizes ----------
const box=(fx,fy,w,d,h,e=0)=>({fx,fy,e,g:()=>new THREE.BoxGeometry(w,h*HK,d).toNonIndexed().translate(-w/2,h*HK/2,-d/2)});
const tube=(fx,fy,r,h,e=0,n=12,r2=r)=>({fx,fy:fy-r*.7,e,g:()=>new THREE.CylinderGeometry(r2,r,h*HK,n).toNonIndexed().translate(0,h*HK/2,0)});
const lump=(fx,fy,r,h,e=0)=>({fx,fy:fy-r*.7,e,g:()=>new THREE.IcosahedronGeometry(1,1).scale(r,h*HK/2,r).translate(0,h*HK*.42,0)});
// a side outline pulled across the width. along: 'u' or 'v'. The outline runs from the back to the nose, which is the front corner
function pull(fx,fy,L,W,pts,along,nose=1){const s=new THREE.Shape(pts.map(([a,h])=>new THREE.Vector2(nose>0?a-L:-a,h*HK)));return{fx,fy,e:0,g:()=>{const g=new THREE.ExtrudeGeometry(s,{depth:W,bevelEnabled:false});g.translate(0,0,-W);if(along==='v')g.applyMatrix4(new THREE.Matrix4().set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1));return g.index?g.toNonIndexed():g}}}
const SHAPES={ // for a 64 pixel cell
  6:[box(17.5,59,14.5,14.5,17.5),box(45.5,59,14.5,14.5,17.5),box(33,36,15,15,16,0)],
  5:[box(41,61,15,23,41)],7:[tube(39,20,6,.1),tube(43,61,1.6,54),lump(29,40,9,25,0)],8:[box(37,57,46,12,18),box(37,24,50,14,8,0)],
  9:[box(30,60,8,22,48)],10:[lump(16,58,13,26),box(44,58,16,18,17),lump(38,31,8,16),lump(27,46,9,16)],12:[tube(32,61,14,41)],30:[box(32,62,16,14,46)],29:[box(33,58,38,16,16),box(33,26,40,16,8)],11:[tube(31,61,9,14)]};
const HIGH={'6,2':21,'7,0':0,'7,2':16,'8,1':32,'10,2':22,'10,3':8,'29,1':30}; // parts that sit up off the ground, by how many pixels
const CARP=[[0,5],[0,19],[7,24],[22,29],[42,29],[55,19],[78,14],[82,5]];

// throws the picture onto the shapes, and keeps a thin card behind them for the odd pixels that stick out
function solidify(o,parts,s){const map=o.material.map,img=map.image;o.geometry.computeBoundingBox();const foot=s+o.geometry.boundingBox.min.y/HK,P=o.position,gs=[],cover=document.createElement('canvas');cover.width=cover.height=s;const q=cover.getContext('2d');q.fillStyle='#fff';
  for(const p of parts){const x=p.fx-s/2,sum=2*(p.fy-foot+p.e),du=(sum+x)/2,dv=(sum-x)/2,g=p.g();g.translate(du,p.e*HK,dv);const a=g.attributes.position,uv=new Float32Array(a.count*2),pt=[];g.computeVertexNormals();const n=g.attributes.normal;
    for(let i=0;i<a.count;i++){const X=a.getX(i),Y=a.getY(i),Z=a.getZ(i),px=s/2+X-Z,py=foot+(X+Z)/2-Y/HK;uv[i*2]=px/s;uv[i*2+1]=1-py/s;pt.push([px,py]);const v=new THREE.Vector3(n.getX(i)*.75,n.getY(i)*.75+.6,n.getZ(i)*.75).normalize();n.setXYZ(i,v.x,v.y,v.z)}
    g.setAttribute('uv',new THREE.BufferAttribute(uv,2));for(let i=0;i<pt.length;i+=3){q.beginPath();q.moveTo(...pt[i]);q.lineTo(...pt[i+1]);q.lineTo(...pt[i+2]);q.closePath();q.fill();q.strokeStyle='#fff';q.lineWidth=.6;q.stroke()}
    for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);gs.push(g)}
  const mat=new THREE.MeshLambertMaterial({map,alphaTest:.5,emissiveMap:o.material.emissiveMap,emissive:o.material.emissive}),m=new THREE.Mesh(mergeGeometries(gs),mat);m.position.copy(P);m.castShadow=m.receiveShadow=true;
  // the card: only the pixels no shape covers
  const c=document.createElement('canvas');c.width=c.height=s;const w=c.getContext('2d');w.drawImage(img,0,0);w.globalCompositeOperation='destination-out';w.drawImage(cover,0,0);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;
  const back=9,card=new THREE.Mesh(o.geometry.clone().translate(0,-back*HK,0),new THREE.MeshLambertMaterial({map:t,alphaTest:.5}));card.position.copy(P).add(new THREE.Vector3(-back,0,-back));card.rotation.y=Math.PI/4;card.castShadow=true;
  o.parent.add(m,card);made.push({o,m,card})}

// ---------- the ground: light catches the joints and cracks, and puddles mirror the street ----------
function wetMap(){const n=256,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,n,n);let seed=7;const r=()=>(seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<13;i++){const x=r()*n,y=r()*n,a=9+r()*17;for(let j=0;j<7;j++){const u=x+(r()-.5)*a*1.7,v=y+(r()-.5)*a*1.7,b=a*(.35+r()*.5);for(const X of[-n,0,n])for(const Y of[-n,0,n]){const g=q.createRadialGradient(u+X,v+Y,0,u+X,v+Y,b);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(u+X-b,v+Y-b,b*2,b*2)}}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function wetGround(){const m=ground.material;uni.wet.value=wetMap();const im=m.map.image;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{soft:uni.soft,on:uni.on,refl:uni.refl,res:uni.res,wet:uni.wet,px:{value:new THREE.Vector2(1/im.width,1/im.height)}});
    s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    s.fragmentShader='varying vec3 vW;uniform float on,soft;uniform sampler2D refl,wet;uniform vec2 res,px;\n'+s.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\nfloat lum(vec2 d){return dot(texture2D(map,vMapUv+d*px).rgb,vec3(.33));}').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      float gx=lum(vec2(1.0,0.0))-lum(vec2(-1.0,0.0)),gy=-(lum(vec2(0.0,1.0))-lum(vec2(0.0,-1.0)));vec3 wn=normalize(vec3(-(gx+gy*.5)*7.0*on,1.0,-(-gx+gy*.5)*7.0*on));normal=normalize((viewMatrix*vec4(wn,0.0)).xyz);`)
      .replace('#include <opaque_fragment>',`float w=smoothstep(.42,.6,texture2D(wet,vW.xz/620.0).r)*on;vec2 at=gl_FragCoord.xy/res+vec2(gx,gy)*.02;vec3 rf=texture2D(refl,at).rgb;if(soft>.5){w=smoothstep(.36,.62,texture2D(wet,vW.xz/620.0).r)*on*.9;at=gl_FragCoord.xy/res;rf=vec3(0.0);for(int i=-2;i<3;i++)rf+=texture2D(refl,at+vec2(0.0,float(i)*.0016)).rgb*.2;rf*=1.15;}outgoingLight=mix(outgoingLight,outgoingLight*.42+rf*.8,w);
      #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'wet';m.needsUpdate=true}
function reflect(cam){const r=A.renderer,s=new THREE.Vector2;r.getDrawingBufferSize(s);if(!mirror||mirror.width!==s.x||mirror.height!==s.y){mirror?.dispose();mirror=new THREE.WebGLRenderTarget(s.x,s.y,{type:THREE.HalfFloatType,magFilter:THREE.NearestFilter,minFilter:THREE.NearestFilter});uni.refl.value=mirror.texture;uni.res.value.copy(s)}
  const S=A.scene,G=mode==='smooth'?clean.ground:ground;G.visible=false;const due=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=false;S.scale.y=-1;S.updateMatrixWorld(true);const t=r.toneMapping;r.toneMapping=THREE.NoToneMapping;r.setRenderTarget(mirror);r.clear();r.render(S,cam);r.setRenderTarget(null);r.toneMapping=t;S.scale.y=1;S.updateMatrixWorld(true);G.visible=true;r.shadowMap.needsUpdate=due}

const NAME={mix:'Look: pixel + lights',smooth:'Look: smooth 3D',pixel:'Look: pixel 3D',flat:'Look: before 3D'},NEXT={mix:'pixel',pixel:'smooth',smooth:'flat',flat:'mix'};
function show(){solid3=mode!=='flat';const S=mode==='smooth';if(!clean){const world=ground.parent,keep=new Set(A.people.flatMap(p=>[p.m,p.s]));oldThings=world.children.filter(o=>!keep.has(o)&&o!==ground);clean=smoothCorner(A,uni);A.scene.add(clean.group);mix=mixLights(A);A.scene.add(mix.group)}
  const X=mode==='mix',HI=S||X;mix.group.visible=X;uni.soft.value=X?1:0;
  clean.group.visible=S;for(const o of oldThings)o.visible=!S;ground.visible=!S;window.NRX.sharp=HI;A.size();const r=A.renderer,t=HI?THREE.PCFShadowMap:THREE.BasicShadowMap;if(r.shadowMap.type!==t){A.scene.traverse(o=>{if(o.isDirectionalLight&&o.shadow.map){o.shadow.map.dispose();o.shadow.map=null}});r.shadowMap.type=t;A.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}
  if(!S)for(const x of made){x.o.visible=!solid3;x.m.visible=x.card.visible=solid3}uni.on.value=solid3?1:0;$('sway').textContent=sway?'Camera: moving':'Camera: still';$('mode').textContent=NAME[mode];A.renderer.shadowMap.needsUpdate=true}
window.NRX={low:false,lamps:14,dim:1,time:d=>d,rooted:()=>false,view:(x,y)=>[x,y],draw(){},update(dt,real){clock+=real;if(sway){yaw=Math.sin(clock*.7)*.2;pitch=Math.sin(clock*.45)*.07;$('turn').value=yaw*100}for(const p of A.people)p.m.rotation.y=Math.PI/4+yaw},
  ready(a){A=a;const{cam,scene}=a;
    a.clutter.forEach(({o,p})=>{const S=SHAPES[p.cell];if(!S||Math.hypot(p.u-300,p.v-80)>420)return;const s=o.material.map.image.width,k=s/64;solidify(o,S.map((x,i)=>{const e=HIGH[p.cell+','+i]||0;return{...x,fx:x.fx*k,fy:x.fy*k,e:e*k,g:()=>x.g().scale(k,k,k)}}),s)});
    a.parked.forEach((o,i)=>{const c=a.M.cars[i];if(c.dir!==2)return;solidify(o,[pull(66+[0,0,2,0][c.model]+22,o.userData.f||0,82,31,CARP,'u')].map(p=>({...p,fy:carFoot(o)-3})),128)});
    scene.traverse(o=>{if(o.isMesh&&o.material.map&&o.material.map.image===a.IMG.ground)ground=o});wetGround();
    const look=cam.lookAt.bind(cam);cam.lookAt=(x,y,z)=>{const t=Math.PI/4+yaw,p=Math.PI/6+pitch;cam.position.set(x+Math.sin(t)*Math.cos(p)*3000,y+Math.sin(p)*3000,z+Math.cos(t)*Math.cos(p)*3000);look(x,y,z);cam.updateMatrixWorld();if(solid3)reflect(cam)};
    const want=mode;if(want==='smooth'||want==='mix'){mode='pixel';setTimeout(()=>{if(mode==='pixel'){mode=want;show()}},700)}show();window.cornerDbg={set:(on,y,p)=>{mode=on;yaw=y;pitch=p;sway=false;show()},made,A}}};
const carFoot=o=>{o.geometry.computeBoundingBox();return 128+o.geometry.boundingBox.min.y/HK};
$('mode').onclick=()=>{mode=NEXT[mode];show()};$('sway').onclick=()=>{sway=!sway;$('sway').textContent=sway?'Camera: moving':'Camera: still';if(!sway){yaw=pitch=0;$('turn').value=0}};$('turn').oninput=e=>{sway=false;$('sway').textContent='Camera: still';yaw=e.target.value/100;pitch=0};$('turn').addEventListener('pointerdown',e=>e.stopPropagation());
