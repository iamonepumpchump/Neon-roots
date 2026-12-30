// Deaths and loose pieces, run by Rapier. A body is the victim's own picture cut into head, chest, two arms and two legs,
// pinned at the joints and dropped. It moves in the flat of the picture; its slide toward or away from the camera is
// carried separately. This is for looks only: nothing here decides who is hit or where a living body stands
import * as THREE from 'three';
const HK=Math.sqrt(2/3),R2=Math.SQRT2,S=1/16; // S: Rapier units per screen pixel
let R=null;const dolls=[],loose=[];let debrisWorld=null,scene=null,openAt=null,lowAt=null,onThud=null;
export const ready=()=>!!R;
export async function initRagdoll(api){scene=api.scene;openAt=api.open;lowAt=api.low;onThud=api.thud;
  await new Promise((ok,no)=>{if(window.RAPIER)return ok();const s=document.createElement('script');s.src='rapier.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  const RP=window.RAPIER;await RP.init();R=RP;
  debrisWorld=new R.World({x:0,y:-22,z:0});debrisWorld.timestep=1/60;
  const fixed=(x,y,z,hx,hy,hz)=>debrisWorld.createCollider(R.ColliderDesc.cuboid(hx*S,hy*S,hz*S).setTranslation(x*S,y*S,z*S).setFriction(.8).setRestitution(.2));
  const L=api.M.limit;fixed((L.u0+L.u1)/2,-20,(L.v0+L.v1)/2,(L.u1-L.u0),20,(L.v1-L.v0));
  for(const b of api.M.buildings)fixed((b.u0+b.u1)/2,60,(b.v0+b.v1)/2,(b.u1-b.u0)/2,60,(b.v1-b.v0)/2);
  for(const{box:b}of api.M.cars)fixed((b[0]+b[2])/2,10,(b[1]+b[3])/2,(b[2]-b[0])/2,10,(b[3]-b[1])/2)}
// the parts, as fractions of the figure: x across its width, y down from the top of the head
const CUT=[['head',.24,.76,0,.24],['chest',.26,.74,.21,.6],['armL',0,.3,.23,.64],['armR',.7,1,.23,.64],['legL',.12,.52,.57,1],['legR',.48,.88,.57,1]];
const JOINT={head:[.5,.22,-.7,.7],armL:[.27,.27,-2.6,2.6],armR:[.73,.27,-2.6,2.6],legL:[.38,.59,-1.5,1.5],legR:[.62,.59,-1.5,1.5]};
function bounds(c){const d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height).data;let x0=c.width,x1=0,y0=c.height,y1=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>127){x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1)}return x1>x0?[x0,y0,x1,y1]:[0,0,c.width,c.height]}
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function lit(src,tex){const m=src.clone();m.map=tex;m.emissiveMap=null;m.emissive.setScalar(0);m.transparent=false;m.alphaTest=.5;m.onBeforeCompile=src.onBeforeCompile;m.customProgramCacheKey=src.customProgramCacheKey;return m}
// o: the standing mesh, sheet/col/row/fw/fh: which picture it shows. blow: {du,dv,push,up,spin,style,limb}
export function ragdoll(o,sheet,col,row,fw,fh,foot,scale,u,v,blow){if(!R)return null;
  const pic=canvas(fw,fh);pic.getContext('2d',{willReadFrequently:true}).drawImage(sheet,col*fw,row*fh,fw,fh,0,0,fw,fh);const[bx0,by0,bx1,by1]=bounds(pic),W=bx1-bx0,H=by1-by0;
  const world=new R.World({x:0,y:-36,z:0});world.timestep=1/60;world.numSolverIterations=5;
  const ground=world.createCollider(R.ColliderDesc.cuboid(200,2,4).setTranslation(0,-2,0).setFriction(.9).setCollisionGroups(0x00020001));void ground;
  const edge={};
  // walls to either side on screen: how far until the map stops him. Crates and cars are low, so dead
  // bodies drape over them. Someone who will get up again is kept on this side of everything
  for(const s of[-1,1])for(let d=6;d<260;d+=5){const a=u+s*d*.707,b=v-s*d*.707;if(openAt(a,b))continue;const low=!blow.living&&lowAt(a,b),h=low?18:160,w=low?6:40;world.createCollider(R.ColliderDesc.cuboid(w*S/2,h*S/2,4).setTranslation(s*(d+w/2)*S,h*S/2,0).setFriction(low?.9:.3).setCollisionGroups(0x00020001));edge[s]??=d;if(!low)break}
  const joints={},parts={},meshes=[],fly=blow.style==='fly';
  for(const[name,a,b,c,d]of CUT){const px=bx0+Math.round(a*W),py=by0+Math.round(c*H),pw=Math.max(2,Math.round((b-a)*W)),ph=Math.max(2,Math.round((d-c)*H));
    const cut=canvas(pw,ph),q=cut.getContext('2d');q.drawImage(pic,px,py,pw,ph,0,0,pw,ph);
    if(name==='chest'){} // arms were cut from the sides, so take them out of the chest's outer edge only where an arm covers it
    const tex=new THREE.CanvasTexture(cut);tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;tex.colorSpace=THREE.SRGBColorSpace;
    const geo=new THREE.PlaneGeometry(pw*scale/R2,ph*scale*HK);for(let i=0;i<4;i++)geo.attributes.normal.setXYZ(i,0,1,0);
    const mesh=new THREE.Mesh(geo,lit(o.material,tex));mesh.rotation.order='YXZ';scene.add(mesh);
    const x=(px+pw/2-fw/2)*scale,y=(foot-(py+ph/2))*scale;
    const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x*S,Math.max(y,ph*scale*.4)*S,0).setLinearDamping(.25).setAngularDamping(1.6).setCcdEnabled(true));
    world.createCollider(R.ColliderDesc.cuboid(pw*scale*S*.36,ph*scale*S*.46,.2).setFriction(name.startsWith('arm')?.05:.7).setRestitution(blow.bounce||.1).setDensity(name==='chest'?2:name.startsWith('arm')?.25:1).setCollisionGroups(0x00010002),body);
    parts[name]={body,x,y,w:pw*scale,h:ph*scale};meshes.push({mesh,body,name,x,y,h:ph*scale,w:pw*scale,z:name==='armL'||name==='legL'?-.6:name==='head'?.8:name==='chest'?0:.5})}
  const chest=parts.chest;
  for(const name in JOINT){if(blow.limb===name)continue;const[jx,jy,lo,hi]=JOINT[name],x=(bx0+jx*W-fw/2)*scale,y=(foot-(by0+jy*H))*scale,p=parts[name];
    joints[name]={x,y};const j=R.JointData.revolute({x:(x-chest.x)*S,y:(y-chest.y)*S,z:0},{x:(x-p.x)*S,y:(y-p.y)*S,z:0},{x:0,y:0,z:1});
    const joint=world.createImpulseJoint(j,chest.body,p.body,true);joint.setLimits(lo,hi);joint.setContactsEnabled(false)}
  // the blow: split into across the screen (inside the picture) and toward or away from us (the whole body slides)
  const sx=(blow.du-blow.dv)*.707,deep=(blow.du+blow.dv)*.707,push=blow.push*.72,up=blow.up||0,j=()=>Math.random()*2-1,lean=Math.random()<.5?-1:1;
  for(const name in parts){const b=parts[name].body,high=name==='head'||name==='chest'||name.startsWith('arm');let vx=sx*push,vy=up,w=j()*2;
    if(blow.style==='crumple'){vx=vx*.15+lean*(high?46:-52);vy=high?-40:0;w=-lean*(high?2.6:-2)+j()}
    else if(blow.style==='slide'){vx*=high?.6:1.35}
    else if(blow.style==='spin'){vx*=high?1:.35;w=(sx>=0?-1:1)*(high?9:6)+j()*3;vy+=40}
    else if(blow.style==='fold'){vx*=high?1.3:.3}
    else if(fly){w=(sx>=0?-1:1)*5+j()*4}
    else vx*=high?1.2:.45; // topple: the top goes first
    b.setLinvel({x:vx*S,y:vy*S,z:0},true);b.setAngvel({x:0,y:0,z:w},true)}
  if(blow.limb&&parts[blow.limb]){const b=parts[blow.limb].body;b.setLinvel({x:(sx*push*1.5+j()*60)*S,y:(120+up)*S,z:0},true);b.setAngvel({x:0,y:0,z:j()*14},true)}
  const doll={world,meshes,u,v,gu:deep*.707*push*(blow.style==='crumple'?.15:1),gv:deep*.707*push*(blow.style==='crumple'?.15:1),t:0,hit:false,style:blow.style,edge,joints,up:null,onWall:blow.onWall,vx:0};
  dolls.push(doll);o.visible=false;place(doll);return doll}
// the street light falls on a tilted picture as if it still stood, so bodies do not turn black as they roll
export function upright(mesh,roll){if(mesh.userData.roll===roll)return;mesh.userData.roll=roll;const n=mesh.geometry.attributes.normal,x=Math.sin(roll),y=Math.cos(roll);for(let i=0;i<n.count;i++)n.setXYZ(i,x,y,0);n.needsUpdate=true}
// getting up: every joint turns back to standing while the feet stay on the ground. q runs 0 to 1
const turn=b=>{const q=b.rotation();let a=2*Math.atan2(q.z,q.w);return Math.atan2(Math.sin(a),Math.cos(a))};
export function rise(d,q,wobble=0,to){if(!d.up){const c=d.meshes[1].body.translation(),ou=d.u+c.x/S*.707,ov=d.v-c.x/S*.707;d.up={u0:d.u,v0:d.v,du:to?to.u-ou:0,dv:to?to.v-ov:0,cx:c.x/S,cy:c.y/S,a:Object.fromEntries(d.meshes.map(m=>[m.name,turn(m.body)]))}}
  d.u=d.up.u0+d.up.du*q;d.v=d.up.v0+d.up.dv*q;const ch=d.meshes[1],late=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x),pose={},ang=name=>d.up.a[name]*(1-ease(late(name.startsWith('leg')?q*1.5:name==='chest'?q*1.15:(q-.15)/.85)))+wobble*(name==='chest'?1:name==='head'?-1.5:.6);
  const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)],ca=ang('chest');let low=1e9;
  for(const m of d.meshes){const a=ang(m.name);let x=0,y=0;if(m!==ch){const J=d.joints[m.name]||{x:m.x,y:m.y},p=rot(J.x-ch.x,J.y-ch.y,ca),r=rot(J.x-m.x,J.y-m.y,a);x=p[0]-r[0];y=p[1]-r[1]}pose[m.name]=[x,y,a];low=Math.min(low,y-Math.abs(Math.cos(a))*m.h/2-Math.abs(Math.sin(a))*m.w/2*.6)}
  for(const m of d.meshes){const[x,y,a]=pose[m.name];m.at=[d.up.cx+x,y-low,a];const r=Math.round(a/(Math.PI/24))*(Math.PI/24),X=Math.round(d.up.cx+x),n=m.z*.5;m.mesh.position.set(d.u+X*.707+n,Math.round(y-low)*HK,d.v-X*.707+n);m.mesh.rotation.set(0,Math.PI/4,r,'YXZ');upright(m.mesh,r)}
  d.cu=d.u+d.up.cx*.707;d.cv=d.v-d.up.cx*.707}
// hit again while already down or flying
export function kickDoll(d,du,dv,push,up){if(d.up)for(const{body,at}of d.meshes)if(at){body.setTranslation({x:at[0]*S,y:at[1]*S,z:0},true);body.setRotation({x:0,y:0,z:Math.sin(at[2]/2),w:Math.cos(at[2]/2)},true);body.setLinvel({x:0,y:0,z:0},true)}d.up=null;d.t=0;d.calm=0;d.hit=false;const sx=(du-dv)*.707,deep=(du+dv)*.5;d.gu+=deep*push*.6;d.gv+=deep*push*.6;for(const{body:b}of d.meshes){const l=b.linvel();b.setLinvel({x:l.x+sx*push*.7*S,y:l.y+(up+30+Math.random()*50)*S,z:0},true);b.setAngvel({x:0,y:0,z:(Math.random()-.5)*12},true)}}
function place(d){if(d.up)return;for(const{mesh,body,z}of d.meshes){const p=body.translation(),q=body.rotation(),a=2*Math.atan2(q.z,q.w),x=Math.round(p.x/S),y=Math.round(p.y/S),n=z*.5;
    mesh.position.set(d.u+x*.707+n,y*HK,d.v-x*.707+n);const r=Math.round(a/(Math.PI/24))*(Math.PI/24);mesh.rotation.set(0,Math.PI/4,r,'YXZ');upright(mesh,r)}
  const c=d.meshes[1].body.translation().x/S;d.cu=d.u+c*.707;d.cv=d.v-c*.707} // angles in steps, to keep the pixels clean
export function removeDoll(d){const i=dolls.indexOf(d);if(i<0)return;dolls.splice(i,1);for(const{mesh}of d.meshes){scene.remove(mesh);mesh.material.map.dispose();mesh.material.dispose();mesh.geometry.dispose()}d.world.free()}
export const fadeDoll=(d,on)=>{for(const{mesh}of d.meshes)mesh.visible=on};
// loose plates, helmets, pipes: real boxes that bounce off the ground, walls and cars, then settle
const BOX=new THREE.BoxGeometry(1,1,1),MATS={};
export function piece(u,v,y,size,color,du,dv,speed,max){if(!R)return;const[sx,sy,sz]=size,m=new THREE.Mesh(BOX,MATS[color]||(MATS[color]=new THREE.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.08})));m.scale.set(sx,sy,sz);scene.add(m);
  const body=debrisWorld.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(u*S,y*S,v*S).setCcdEnabled(true));debrisWorld.createCollider(R.ColliderDesc.cuboid(sx*S/2,sy*S/2,sz*S/2).setRestitution(.35).setFriction(.7),body);
  const r=()=>Math.random()-.5;body.setLinvel({x:(du*speed+r()*speed)*S,y:(60+Math.random()*90)*S,z:(dv*speed+r()*speed)*S},true);body.setAngvel({x:r()*24,y:r()*24,z:r()*24},true);
  loose.push({m,body,t:0,was:0});while(loose.length>max)drop(0)}
function drop(i){const p=loose.splice(i,1)[0];scene.remove(p.m);debrisWorld.removeRigidBody(p.body)}
export function shovePieces(u,v,r,force){if(!R)return;for(const p of loose){const t=p.body.translation(),x=t.x/S-u,z=t.z/S-v,d=Math.hypot(x,z)||1;if(d<r)p.body.applyImpulse({x:x/d*force*p.body.mass()*S,y:force*.7*p.body.mass()*S,z:z/d*force*p.body.mass()*S},true)}}
export function clearPhysics(){while(dolls.length)removeDoll(dolls[0]);while(loose.length)drop(0)}
export const counts=()=>({dolls:dolls.length,loose:loose.length});
let acc=0;
export function stepPhysics(dt,H=1/60){if(!R)return;acc=Math.min(acc+dt,.1);debrisWorld.timestep=H;
  while(acc>=H){acc-=H;
    for(const d of dolls){d.t+=H;d.world.timestep=H;if(d.t>2.6||d.up)continue;
      const nu=d.u+d.gu*H,nv=d.v+d.gv*H;const ox=d.meshes[1].body.translation().x/S*.707;if(openAt(nu+ox,nv-ox)){d.u=nu;d.v=nv}else{if(!d.hit&&Math.hypot(d.gu,d.gv)>90){d.hit=true;(d.onWall||onThud)(d.cu,d.cv)}d.gu*=-.15;d.gv*=-.15}
      const drag=Math.exp(-(d.style==='slide'?2.2:4.5)*H);d.gu*=drag;d.gv*=drag;
      const c=d.meshes[1].body,was=c.linvel().y,wasX=c.linvel().x/S;d.vx=wasX;let quiet=true;for(const{body:b}of d.meshes){const l=b.linvel();if(Math.abs(l.x)+Math.abs(l.y)>.5||Math.abs(b.angvel().z)>.4)quiet=false}d.calm=quiet?(d.calm||0)+1:0;if(d.calm>14&&d.t>.6){d.t=9;d.vx=0;d.gu=d.gv=0;continue}d.world.step();for(const{body:b}of d.meshes){const l=b.linvel(),w=b.angvel();b.setLinvel({x:l.x,y:l.y,z:0},false);b.setAngvel({x:0,y:0,z:w.z},false);if(b.translation().y<13*S)b.setLinearDamping(d.style==='slide'?2:3.6)}if(was<-120*S&&c.linvel().y>was*.3&&c.translation().y<20*S)onThud(d.cu,d.cv,true);
      const cx=c.translation().x/S,wall=d.edge[Math.sign(wasX)];if(!d.hit&&wall&&Math.abs(wasX)>85&&Math.abs(cx)>wall-13&&Math.abs(c.linvel().x/S)<Math.abs(wasX)*.7){d.hit=true;for(const{body:b}of d.meshes){const l=b.linvel();b.setLinvel({x:-Math.sign(wasX)*Math.min(Math.abs(l.x),40*S),y:l.y,z:0},true)}(d.onWall||onThud)(d.cu,d.cv)}}
    if(loose.length){debrisWorld.step()}}
  for(const d of dolls)place(d);
  for(let i=loose.length-1;i>=0;i--){const p=loose[i];p.t+=dt;const t=p.body.translation(),q=p.body.rotation();p.m.position.set(t.x/S,t.y/S,t.z/S);p.m.quaternion.set(q.x,q.y,q.z,q.w);p.m.visible=p.t<7||(p.t*10|0)%2===0;if(p.t>8||t.y<-5)drop(i)}}
