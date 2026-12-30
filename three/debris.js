// Loose plates, helmets, pipes and scrap, run by Rapier: real boxes that bounce off the ground, walls and cars. For looks only
import * as THREE from 'three';
const S=1/16; // S: Rapier units per screen pixel
let R=null,debrisWorld=null,scene=null;const loose=[];
export const ready=()=>!!R;
export async function initDebris(api){scene=api.scene;
  await new Promise((ok,no)=>{if(window.RAPIER)return ok();const s=document.createElement('script');s.src='rapier.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  const RP=window.RAPIER;await RP.init();R=RP;
  debrisWorld=new R.World({x:0,y:-22,z:0});debrisWorld.timestep=1/60;
  walls(api.M)}
// the walls loose pieces bounce off. Called again for each new zone
let built=[];
export function walls(M){if(!R)return;const api={M};clearPhysics();for(const c of built)debrisWorld.removeCollider(c,false);built=[];
  const fixed=(x,y,z,hx,hy,hz)=>built[built.length]=debrisWorld.createCollider(R.ColliderDesc.cuboid(hx*S,hy*S,hz*S).setTranslation(x*S,y*S,z*S).setFriction(.8).setRestitution(.2));
  const L=api.M.limit;fixed((L.u0+L.u1)/2,-20,(L.v0+L.v1)/2,(L.u1-L.u0),20,(L.v1-L.v0));
  for(const b of api.M.buildings)fixed((b.u0+b.u1)/2,60,(b.v0+b.v1)/2,(b.u1-b.u0)/2,60,(b.v1-b.v0)/2);
  for(const{box:b}of api.M.cars)fixed((b[0]+b[2])/2,10,(b[1]+b[3])/2,(b[2]-b[0])/2,10,(b[3]-b[1])/2)}
const BOX=new THREE.BoxGeometry(1,1,1),MATS={};
export function piece(u,v,y,size,color,du,dv,speed,max){if(!R)return;const[sx,sy,sz]=size,m=new THREE.Mesh(BOX,MATS[color]||(MATS[color]=new THREE.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.08})));m.scale.set(sx,sy,sz);scene.add(m);
  const body=debrisWorld.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(u*S,y*S,v*S).setCcdEnabled(true));debrisWorld.createCollider(R.ColliderDesc.cuboid(sx*S/2,sy*S/2,sz*S/2).setRestitution(.35).setFriction(.7),body);
  const r=()=>Math.random()-.5;body.setLinvel({x:(du*speed+r()*speed)*S,y:(60+Math.random()*90)*S,z:(dv*speed+r()*speed)*S},true);body.setAngvel({x:r()*24,y:r()*24,z:r()*24},true);
  loose.push({m,body,t:0,was:0});while(loose.length>max)drop(0)}
function drop(i){const p=loose.splice(i,1)[0];scene.remove(p.m);debrisWorld.removeRigidBody(p.body)}
export function shovePieces(u,v,r,force){if(!R)return;for(const p of loose){const t=p.body.translation(),x=t.x/S-u,z=t.z/S-v,d=Math.hypot(x,z)||1;if(d<r)p.body.applyImpulse({x:x/d*force*p.body.mass()*S,y:force*.7*p.body.mass()*S,z:z/d*force*p.body.mass()*S},true)}}
export function clearPhysics(){while(loose.length)drop(0)}
export const counts=()=>({loose:loose.length});
// the street light falls on a tilted picture as if it still stood, so bodies do not turn black as they roll
export function upright(mesh,roll){if(mesh.userData.roll===roll)return;mesh.userData.roll=roll;const n=mesh.geometry.attributes.normal,x=Math.sin(roll),y=Math.cos(roll);for(let i=0;i<n.count;i++)n.setXYZ(i,x,y,0);n.needsUpdate=true}
let acc=0;
export function stepPhysics(dt,H=1/60){if(!R)return;acc=Math.min(acc+dt,.1);debrisWorld.timestep=H;while(acc>=H){acc-=H;if(loose.length)debrisWorld.step()}
  for(let i=loose.length-1;i>=0;i--){const p=loose[i];p.t+=dt;const t=p.body.translation(),q=p.body.rotation();p.m.position.set(t.x/S,t.y/S,t.z/S);p.m.quaternion.set(q.x,q.y,q.z,q.w);p.m.visible=p.t<7||(p.t*10|0)%2===0;if(p.t>8||t.y<-5)drop(i)}}
