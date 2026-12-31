// Real 3D street things for the playable game (his yes, Dec 30). The shapes wear the same pixel pictures, thrown onto them from
// the game's own camera, so straight on the art is unchanged. Also the ground: light catches the joints, and puddles mirror the street.
import*as THREE from'three';
import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
const HK=Math.sqrt(2/3);
// ---------- shapes. Everything is measured in picture pixels: a front corner (fx,fy) on the picture, then sizes ----------
const box=(fx,fy,w,d,h,e=0)=>({fx,fy,e,g:()=>new THREE.BoxGeometry(w,h*HK,d).toNonIndexed().translate(-w/2,h*HK/2,-d/2)});
const tube=(fx,fy,r,h,e=0,n=12,r2=r)=>({fx,fy:fy-r*.7,e,g:()=>new THREE.CylinderGeometry(r2,r,h*HK,n).toNonIndexed().translate(0,h*HK/2,0)});
const lump=(fx,fy,r,h,e=0)=>({fx,fy:fy-r*.7,e,g:()=>new THREE.IcosahedronGeometry(1,1).scale(r,h*HK/2,r).translate(0,h*HK*.42,0)});
// a side outline pulled across the width. along: 'u' or 'v'. nose: does the nose (1) or the tail (-1) sit at the front corner
function pull(fx,fy,L,W,pts,along,nose=1){const P=pts.map(([a,h])=>new THREE.Vector2(nose>0?a-L:-a,h*HK));if(nose<0)P.reverse();const s=new THREE.Shape(P);return{fx,fy,e:0,g:()=>{let g=new THREE.ExtrudeGeometry(s,{depth:W,bevelEnabled:false});if(g.index)g=g.toNonIndexed();g.translate(0,0,-W);if(along==='v'){const a=g.attributes.position;for(let i=0;i<a.count;i+=3){const p=[0,2,1].map(k=>[a.getZ(i+k),a.getY(i+k),a.getX(i+k)]);p.forEach((q,k)=>a.setXYZ(i+k,...q))}}return g}}}
const SHAPES={ // for a 64 pixel cell
  6:[box(17.5,59,14.5,14.5,17.5),box(45.5,59,14.5,14.5,17.5),box(33,36,15,15,16,0)],
  5:[box(41,61,15,23,41)],7:[tube(39,20,6,.1),tube(43,61,1.6,54),lump(29,40,9,25,0)],8:[box(37,57,46,12,18),box(37,24,50,14,8,0)],
  9:[box(30,60,8,22,48)],10:[lump(16,58,13,26),box(44,58,16,18,17),lump(38,31,8,16),lump(27,46,9,16)],12:[tube(32,61,14,41)],30:[box(32,62,16,14,46)],29:[box(33,58,38,16,16),box(33,26,40,16,8)],11:[tube(31,61,9,14)]};
const HIGH={'6,2':21,'7,0':0,'7,2':16,'8,1':32,'10,2':22,'10,3':8,'29,1':30}; // parts that sit up off the ground, by how many pixels
const CARP=[[0,5],[0,19],[7,24],[22,29],[42,29],[55,19],[78,14],[82,5]];


// the same picture on the same foot line makes the same shape, so each is built once per zone and shared
const made=new Map;let ids=0;const idOf=new WeakMap,id=o=>idOf.get(o)||(idOf.set(o,++ids),ids);
function solidify(o,parts,s,glow){o.geometry.computeBoundingBox();const key=id(o.material.map.image)+','+Math.round(o.geometry.boundingBox.min.y*100);let K=made.get(key);if(!K){const map=o.material.map,img=map.image;const foot=s+o.geometry.boundingBox.min.y/HK,gs=[],cover=document.createElement('canvas');cover.width=cover.height=s;const q=cover.getContext('2d');q.fillStyle='#fff';
  for(const p of parts){const x=p.fx-s/2,sum=2*(p.fy-foot+p.e),du=(sum+x)/2,dv=(sum-x)/2,g=p.g();g.translate(du,p.e*HK,dv);const a=g.attributes.position,uv=new Float32Array(a.count*2),pt=[];g.computeVertexNormals();const n=g.attributes.normal;
    for(let i=0;i<a.count;i++){const X=a.getX(i),Y=a.getY(i),Z=a.getZ(i),px=s/2+X-Z,py=foot+(X+Z)/2-Y/HK;uv[i*2]=px/s;uv[i*2+1]=1-py/s;pt.push([px,py]);const v=new THREE.Vector3(n.getX(i)*.75,n.getY(i)*.75+.6,n.getZ(i)*.75).normalize();n.setXYZ(i,v.x,v.y,v.z)}
    g.setAttribute('uv',new THREE.BufferAttribute(uv,2));for(let i=0;i<pt.length;i+=3){q.beginPath();q.moveTo(...pt[i]);q.lineTo(...pt[i+1]);q.lineTo(...pt[i+2]);q.closePath();q.fill();q.strokeStyle='#fff';q.lineWidth=.6;q.stroke()}
    for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);gs.push(g)}

  const base=o.material.map.clone(),em=o.material.emissiveMap?o.material.emissiveMap.clone():null;base.needsUpdate=true;if(em)em.needsUpdate=true;
  const mat=new THREE.MeshLambertMaterial({map:base,alphaTest:.5,emissiveMap:em,emissive:em?0xffffff:0,emissiveIntensity:glow});
  // a thin card behind, only for the pixels no shape covers. Left out when there are hardly any
  const c=document.createElement('canvas');c.width=c.height=s;const w=c.getContext('2d',{willReadFrequently:true});w.drawImage(img,0,0);const all=w.getImageData(0,0,s,s).data;w.globalCompositeOperation='destination-out';w.drawImage(cover,0,0);const left=w.getImageData(0,0,s,s).data;let n=0,l=0;for(let i=3;i<all.length;i+=4){n+=all[i]>127;l+=left[i]>127}
  let card=null;if(l>n*.012){const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;card=[o.geometry.clone().translate(0,-9*HK,0),new THREE.MeshLambertMaterial({map:t,alphaTest:.5})]}
  made.set(key,K={geo:mergeGeometries(gs),mat,card})}
  const m=new THREE.Mesh(K.geo,K.mat);m.position.copy(o.position);m.castShadow=m.receiveShadow=true;o.parent.add(m);
  if(K.card){const c=new THREE.Mesh(...K.card);c.position.copy(o.position).add(new THREE.Vector3(-9,0,-9));c.rotation.y=Math.PI/4;c.castShadow=true;o.parent.add(c)}
  o.material.visible=false} // the flat picture stays, unseen: the gold harvest edge hangs on it
export function solidProp(o,p){const S=SHAPES[p.cell];if(!S)return;const s=o.material.map.image.width,k=s/64;solidify(o,S.map((x,i)=>({...x,fx:x.fx*k,fy:x.fy*k,e:(HIGH[p.cell+','+i]||0)*k,g:()=>x.g().scale(k,k,k)})),s,.7)}
const spans=new WeakMap;function span(c){let r=spans.get(c);if(r)return r;const a=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height).data;let x0=c.width,x1=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(a[(y*c.width+x)*4+3]>127){if(x<x0)x0=x;if(x>x1)x1=x}spans.set(c,r=[x0,x1+1]);return r}
export function solidCar(o,dir){if(![0,2,3,5].includes(dir))return;const[x0,x1]=span(o.material.map.image),all=x1-x0,W=all*.28,L=all-W,u=dir===2||dir===5;o.geometry.computeBoundingBox();const foot=128+o.geometry.boundingBox.min.y/HK;
  solidify(o,[pull(u?x1-W:x0+W,foot-3,L,W,CARP.map(([a,h])=>[a*L/82,h]),u?'u':'v',dir===2||dir===0?1:-1)],128,.8)}
export const shine=k=>{for(const K of made.values())K.mat.emissiveIntensity=(K.glow??=K.mat.emissiveIntensity)*k};
export const forget=()=>{for(const K of made.values()){K.geo.dispose();K.mat.map.dispose();K.mat.emissiveMap?.dispose();K.mat.dispose();if(K.card){K.card[0].dispose();K.card[1].map.dispose();K.card[1].dispose()}}made.clear()};

// ---------- the ground ----------
const uni={soft:{value:0},on:{value:1},refl:{value:null},res:{value:new THREE.Vector2(1,1)},wet:{value:null}};let ground=null,mirror=null,turn=0;
function wetMap(){const n=256,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,n,n);let seed=7;const r=()=>(seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<13;i++){const x=r()*n,y=r()*n,a=9+r()*17;for(let j=0;j<7;j++){const u=x+(r()-.5)*a*1.7,v=y+(r()-.5)*a*1.7,b=a*(.35+r()*.5);for(const X of[-n,0,n])for(const Y of[-n,0,n]){const g=q.createRadialGradient(u+X,v+Y,0,u+X,v+Y,b);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(u+X-b,v+Y-b,b*2,b*2)}}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
export function wetGround(g){ground=g;const m=g.material;uni.wet.value||=wetMap();const im=m.map.image;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{soft:uni.soft,on:uni.on,refl:uni.refl,res:uni.res,wet:uni.wet,px:{value:new THREE.Vector2(1/im.width,1/im.height)}});
    s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    s.fragmentShader='varying vec3 vW;uniform float on,soft;uniform sampler2D refl,wet;uniform vec2 res,px;\n'+s.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\nfloat lum(vec2 d){return dot(texture2D(map,vMapUv+d*px).rgb,vec3(.33));}').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      float gx=lum(vec2(1.0,0.0))-lum(vec2(-1.0,0.0)),gy=-(lum(vec2(0.0,1.0))-lum(vec2(0.0,-1.0)));vec3 wn=normalize(vec3(-(gx+gy*.5)*7.0*on,1.0,-(-gx+gy*.5)*7.0*on));normal=normalize((viewMatrix*vec4(wn,0.0)).xyz);`)
      .replace('#include <opaque_fragment>',`float w=smoothstep(.42,.6,texture2D(wet,vW.xz/620.0).r)*on;vec2 at=gl_FragCoord.xy/res+vec2(gx,gy)*.02;vec3 rf=texture2D(refl,at).rgb;if(soft>.5){w=smoothstep(.36,.62,texture2D(wet,vW.xz/620.0).r)*on*.9;at=gl_FragCoord.xy/res;rf=vec3(0.0);for(int i=-2;i<3;i++)rf+=texture2D(refl,at+vec2(0.0,float(i)*.0016)).rgb*.2;rf*=1.15;}outgoingLight=mix(outgoingLight,outgoingLight*.42+rf*.8,w);
      #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'wet'}
// the street upside down, for the puddles. level: 0 none, 1 every third picture, 2 every other. Half size: it is only seen in water
export function reflect(r,S,cam,vw,vh,level,X=1){uni.soft.value=X>1?1:0;uni.res.value.set(vw*X,vh*X);uni.on.value=level?1:0;if(!level||!ground)return;turn=(turn+1)%(level===1?3:2);if(turn&&mirror)return;const n=X>1?1:2,w=Math.ceil(vw/n),h=Math.ceil(vh/n);if(!mirror||mirror.width!==w||mirror.height!==h){mirror?.dispose();mirror=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,magFilter:THREE.NearestFilter,minFilter:THREE.NearestFilter});uni.refl.value=mirror.texture}
  const due=r.shadowMap.needsUpdate,t=r.toneMapping;r.shadowMap.needsUpdate=false;ground.visible=false;S.scale.y=-1;S.updateMatrixWorld(true);r.toneMapping=THREE.NoToneMapping;r.setRenderTarget(mirror);r.clear();r.render(S,cam);r.setRenderTarget(null);r.toneMapping=t;S.scale.y=1;S.updateMatrixWorld(true);ground.visible=true;r.shadowMap.needsUpdate=due}
