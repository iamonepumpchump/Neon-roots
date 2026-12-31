// The mix: the pixel world keeps its art, and gets the smooth version's lights. Crisp neon signs, light under the lamps, a glow round lanterns
import*as THREE from'three';
const HK=Math.sqrt(2/3);
export function mixLights(A,cut){const group=new THREE.Group,M=A.M;let own=m=>m; // cut: lets a sign open together with its building
  const pic=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
  const sign=(text,col,up)=>pic(up?128:512,up?512:128,q=>{const w=q.canvas.width,h=q.canvas.height;q.textAlign='center';q.textBaseline='middle';q.font=`700 ${up?92:98}px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP",sans-serif`;const all=()=>{if(up)[...text].forEach((c,j)=>q.fillText(c,w/2,h*(j+.5)/text.length));else q.fillText(text,w/2,h/2)};q.shadowColor=col;q.shadowBlur=24;q.fillStyle=col;all();all();q.shadowBlur=0;q.globalAlpha=.6;q.fillStyle='#fff';all()});
  const board=new THREE.MeshLambertMaterial({color:'#1c1a24'}),plate=(x,y,z,w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),own(board.clone()));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;group.add(m)};
  const face=(t,x,y,z,w,h,e)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),own(new THREE.MeshBasicMaterial({map:t,transparent:true,color:new THREE.Color(1.6,1.6,1.6)})));m.position.set(x,y,z);if(e)m.rotation.y=Math.PI/2;group.add(m)};
  const bar=(x,y,z,w,h,d,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),own(new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(1.5)})));m.position.set(x,y,z);group.add(m)};
  const S={gear:['ギア','#4ff0f0'],bar:['カラオケ','#ff6ad8'],bar2:['バー','#ff6ad8'],ramen:['ラーメン','#ff8a4a'],fix:['修理','#ffb04a']};
  for(const b of M.buildings){const s=S[b.art];if(!s||b.art==='ramen'&&b.name)continue; // the ramen shop is locked: its own sign stays
    if(cut)own=cut(b);else if(b.u1<-300||b.u0>760||b.v1<-420||b.v0>620)continue;const w=b.u1-b.u0,x=b.u0+w*SX[b.art],y=SY[b.art],W=w*(b.art==='gear'?.52:.64),tall=b.art==='gear'?40:22;plate(x,y+tall/2-11,b.v1+5,W,tall,7);bar(x,y-12,b.v1+5.6,W+1.5,1.3,8,s[1]);const fw=b.art==='gear'?W*1.25:W*.96;face(sign(s[0],s[1]),x,y+tall/2-10.5,b.v1+8.8,fw,fw*.25);
    plate(b.u1+6,y+34,b.v1-22,7,66,20);face(sign(s[0],s[1],1),b.u1+9.8,y+34,b.v1-22,17,62,1)}
  const halo=pic(128,128,q=>{const g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(.25,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,128,128)});
  const glow=(x,y,z,r,c,o)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(x+9,y+7,z+9);m.scale.set(r,r,1);group.add(m)};
  for(const{o,p}of A.clutter){const k=p.size,q=o.position;if(p.cell===7)glow(q.x-1.5*k,33*k*HK,q.z+1.5*k,74*k,'#ff9a3a',.6);if(p.cell===5)glow(q.x,30*k*HK,q.z,80*k,'#7fd8ff',.3);if(p.cell===8)glow(q.x,30*k*HK,q.z,84*k,'#ff9a4a',.26)}
  // a soft cone of light under each street lamp
  const cone=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 q;varying float e;void main(){q=uv;vec3 n=normalize(normalMatrix*normal);e=abs(n.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'varying vec2 q;varying float e;void main(){gl_FragColor=vec4(vec3(1.0,.8,.5)*.2*q.y*q.y*smoothstep(0.0,.9,e),1.0);}'}),geo=new THREE.CylinderGeometry(6,40,82,36,1,true);
  for(const[u,v]of M.lamps){const m=new THREE.Mesh(geo,cone);m.position.set(u+13,41,v-6);group.add(m);glow(u+13,82,v-6,46,'#ffd890',.55)}
  return{group,free(){halo.dispose();cone.dispose();geo.dispose();group.traverse(o=>{if(o.isSprite)o.material.dispose()})}}}
const SX={gear:.45,bar:.42,bar2:.42,ramen:.5,fix:.5},SY={gear:92,bar:92,bar2:92,ramen:92,fix:88};
