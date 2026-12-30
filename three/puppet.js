// A standing picture cut into legs, body and head, each nudged by whole pixels: lean, breathing, bobbing and the
// late swing of hair and hoods. Nothing is stretched or blurred
import * as THREE from 'three';
const R2=Math.SQRT2,HK=Math.sqrt(2/3);
export function puppet(mesh,fw,fh,foot,tall){
  const old=mesh.geometry,rows=[[0,foot-tall*.76],[foot-tall*.76,foot-tall*.4],[foot-tall*.4,fh]]; // picture rows: head, body, legs
  const g=new THREE.BufferGeometry(),pos=new Float32Array(36),uv=new Float32Array(24),nor=new Float32Array(36),ix=[];
  rows.forEach(([a,b],k)=>{const top=1-a/fh,low=1-b/fh;uv.set([0,top,1,top,0,low,1,low],k*8);for(let i=0;i<4;i++)nor.set([0,1,0],k*12+i*3);const n=k*4;ix.push(n,n+2,n+1,n+2,n+3,n+1)});
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setIndex(ix);
  let was='';const set=(lean=0,bob=0,head=0,dip=0)=>{lean=Math.round(lean);bob=Math.round(bob);head=Math.round(head);dip=Math.round(dip);const key=[lean,bob,head,dip].join();if(key===was)return;was=key;
    rows.forEach(([a,b],k)=>{const dx=(k===0?lean+head:k===1?Math.round(lean/2):0)/R2,up=(k===0?bob-dip:k===1?bob-dip:0),y1=(foot-a+up)*HK,y0=(foot-b+(k===2?0:up)-(k<2?1:0))*HK,w=fw/R2/2;
      const z=(2-k)*.25;pos.set([-w+dx,y1,z, w+dx,y1,z, -w+dx,y0,z, w+dx,y0,z],k*12)});g.attributes.position.needsUpdate=true};
  set();g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,fh/2,0),fh*2);mesh.geometry=g;old.dispose();return set}
