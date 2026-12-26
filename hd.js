/* ---------- HD-2D renderer (test): 3D scenery, pixel sprites, lights, glow and depth blur ---------- */
const glc=document.createElement('canvas');glc.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1';document.body.prepend(glc);
const gl=glc.getContext('webgl2',{antialias:false});
let HQ=true;try{HQ=localStorage.getItem('neonhdfx')!=='low'}catch(e){}
const UP=.6,EL=Math.PI/6,CE=Math.cos(EL),SE=Math.sin(EL),S2=Math.SQRT1_2;
const RT=[S2,0,-S2],FW=[-CE*S2,-SE,-CE*S2],UV=[-SE*S2,CE,-SE*S2];
const cam={eye:[0,0,0],f:700,W:360,H:700};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function project(X,Y,Z){const d=[X-cam.eye[0],Y-cam.eye[1],Z-cam.eye[2]],z=Math.max(.5,dot(d,FW));return[cam.W/2+dot(d,RT)*cam.f/z,cam.H*.44-dot(d,UV)*cam.f/z,z]}
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};return{p,u:n=>u[n]??(u[n]=gl.getUniformLocation(p,n))}};
/* kind: 0 lit with pixel texture, 1 glowing, 2 textured (sprite or sign), 3 silhouette */
const world=prog(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec3 t;
 uniform vec3 eye,R,U,F;uniform vec2 S;uniform float fl;out vec3 P,N,C,T;
 void main(){vec3 d=a-eye;float z=dot(d,F);gl_Position=vec4(dot(d,R)*2.*fl/S.x,dot(d,U)*2.*fl/S.y+.12*z,z*1.1429-42.857,z);P=a;N=n;C=c;T=t;}`,
`in vec3 P,N,C,T;uniform sampler2D tx;uniform vec4 LP[20];uniform vec3 LC[20];uniform vec3 me;out vec4 o;
 float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
 void main(){int k=int(T.z+.5);
  if(k==2||k==3){vec4 s=texture(tx,T.xy);if(s.a<.5)discard;if(k==3){o=vec4(C,.45);return;}vec3 l=vec3(.85);for(int i=0;i<20;i++){float d=distance(P,LP[i].xyz)/LP[i].w;if(d<1.)l+=LC[i]*(1.-d)*(1.-d)*.45;}o=vec4(s.rgb*l*C,1.);return;}
  if(k==1){o=vec4(C,1.);return;}
  vec3 q=floor(P*8.-N*.01);float brick=1.;vec3 col=C*(.86+.28*h(q));
  if(abs(N.y)<.5){float row=floor(P.y*7.);float u=(abs(N.x)>.5?P.z:P.x)*3.5+mod(row,2.)*.5;if(fract(P.y*7.)<.14||fract(u)<.07)brick=.68;col*=.75+.3*clamp(P.y/2.,0.,1.);}
  else{vec2 g=abs(fract(P.xz)-.5);if(max(g.x,g.y)>.468)brick=.62;}
  vec3 l=vec3(.50,.50,.70)+vec3(.45,.42,.5)*max(dot(N,normalize(vec3(.3,.8,.6))),0.);
  for(int i=0;i<20;i++){vec3 d=LP[i].xyz-P;float r=length(d)/LP[i].w;if(r<1.){float nd=max(dot(N,normalize(d)),0.)*.7+.3;float wet=abs(N.y)>.5&&h(floor(P*3.))>.72?1.7:1.;l+=LC[i]*(1.-r)*(1.-r)*nd*wet;}}
  float far=clamp((distance(P.xz,me.xz)-9.)/12.,0.,1.);o=vec4(col*brick*l*(1.-.6*far),1.);}`);
const QUAD=`out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const blur=prog(QUAD,`in vec2 v;uniform sampler2D tx;uniform vec2 d;uniform float cut;out vec4 o;void main(){vec3 s=vec3(0);float w[5]=float[](.23,.19,.12,.06,.02);
 for(int i=-4;i<=4;i++){vec3 c=texture(tx,v+d*float(i)).rgb;c=max(c-cut,0.)/(1.-cut);s+=c*w[abs(i)];}o=vec4(s/1.01,1);}`);
const post=prog(QUAD,`in vec2 v;uniform sampler2D tx,soft,bloom;uniform float time,hq;out vec4 o;
 void main(){vec3 c=texture(tx,v).rgb;if(hq>.5){float tilt=clamp(max(smoothstep(.70,.98,v.y),smoothstep(.30,.02,v.y)),0.,1.);c=mix(c,texture(soft,v).rgb,tilt);c+=texture(bloom,v).rgb*.75;
   vec2 g=gl_FragCoord.xy/vec2(7.,46.);g.x+=gl_FragCoord.y*.035;float r=fract(sin(floor(g.x)*91.7)*4373.);float y=fract(g.y+time*(1.6+r)+r*7.);if(r>.82&&y<.35&&fract(g.x)<.18)c+=vec3(.09,.11,.17);}
  float d=distance(v,vec2(.5,.52));c*=1.-.55*smoothstep(.35,.8,d);o=vec4(c,1);}`);
let fbo={};
function target_(w,h,depth){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [p,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,p,v);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
 if(depth){const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r)}return{t,f,w,h}}
function sizes(w,h){if(fbo.w===w&&fbo.h===h)return;glc.width=w;glc.height=h;const q=(a,b,d)=>target_(Math.max(1,a|0),Math.max(1,b|0),d);fbo={w,h,main:q(w,h,true),a:q(w/4,h/4),b:q(w/4,h/4),c:q(w/4,h/4),d:q(w/4,h/4)}}
/* geometry */
const rgb_=s=>{s=s.slice(1);if(s.length<6)s=[...s.slice(0,3)].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)/255)};
const lift=(c,k)=>c.map(v=>v*k);
function quad_(A,p,n,c,kind=0,uv=[[0,1],[1,1],[1,0],[0,0]]){for(const i of[0,1,2,0,2,3])A.push(p[i][0],p[i][1],p[i][2],n[0],n[1],n[2],c[0],c[1],c[2],uv[i][0],uv[i][1],kind)}
/* a box over map x0..x1, y0..y1, from height z0 to z1 (world units). Only the faces the camera can see */
function box_(A,x0,y0,x1,y1,z0,z1,top,side,kind=0){quad_(A,[[x0,z1,y0],[x1,z1,y0],[x1,z1,y1],[x0,z1,y1]],[0,1,0],top,kind);
 quad_(A,[[x0,z0,y1],[x1,z0,y1],[x1,z1,y1],[x0,z1,y1]],[0,0,1],side,kind);quad_(A,[[x1,z0,y1],[x1,z0,y0],[x1,z1,y0],[x1,z1,y1]],[1,0,0],lift(side,.82),kind)}
const meshVAO=()=>{const vao=gl.createVertexArray(),buf=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);[[3,0],[3,3],[3,6],[3,9]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,48,o*4)});return{vao,buf,n:0}};
const fill=(m,A,use)=>{gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),use);m.n=A.length/12};
const still=meshVAO(),moving=meshVAO(),screenVAO=gl.createVertexArray();
const texOf=(cv_,smooth)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv_);const f=smooth?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
const canvas_=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return c};
const signs={};
function signTex(text,col){return signs[text+col]||(signs[text+col]=texOf(canvas_(256,48,s=>{s.fillStyle='#140e22';s.fillRect(0,0,256,48);s.strokeStyle=col;s.lineWidth=3;s.strokeRect(2,2,252,44);s.font='800 30px system-ui';s.textAlign='center';s.textBaseline='middle';s.shadowColor=col;s.shadowBlur=10;s.fillStyle=col;s.fillText(text,128,26,236)}),true))}
/* pixel sprites, drawn once per look */
const sprites={};
function spriteTex(body,shape,step){const key=body+shape+step;if(sprites[key])return sprites[key];
 const base=canvas_(28,40,s=>{const r=(x,y,w,h,c)=>{s.fillStyle=c;s.fillRect(x,y,w,h)},c=rgb_(body),tone=k=>'rgb('+c.map(v=>Math.min(255,v*255*k)|0)+')';
  if(shape==='drone'){const b=step*2;r(5,14+b,18,15,tone(1));r(5,14+b,18,4,tone(1.4));r(5,25+b,18,4,tone(.65));r(9,19+b,10,5,'#140e22');r(11,20+b,6,3,'#ff5a5a');r(1,19+b,4,6,'#8a8fb0');r(23,19+b,4,6,'#8a8fb0');r(13,8+b,2,6,'#8a8fb0');r(12,6+b,4,3,'#5ff4ff');r(8,30+b,4,3,'#5ff4ff');r(16,30+b,4,3,'#5ff4ff');return}
  if(shape==='dummy'){r(12,24,4,15,'#6a4c2c');r(6,36,16,3,'#6a4c2c');r(7,14,14,14,tone(1));r(2,17,24,4,'#8a6a42');r(9,4,10,10,tone(1.25));r(11,8,2,2,'#140e22');r(15,8,2,2,'#140e22');r(11,18,6,6,'#d05050');return}
  const skin='#f0bc96',l=step===1?2:0,rr=step===2?2:0;r(8,31,4,7-l,'#302c50');r(16,31,4,7-rr,'#242040');r(6,37-l,7,2,'#14101f');r(15,37-rr,7,2,'#14101f');
  r(6,18,16,13,tone(1));r(6,18,5,13,tone(1.4));r(17,18,5,13,tone(.65));r(4,28,20,4,tone(.9));r(13,18,2,13,'#5ff4ff');r(6,27,16,2,'#1c1430');
  r(2,19,4,10+rr,tone(1.2));r(22,19,4,10+l,tone(.7));r(2,29+rr,4,3,skin);r(22,29+l,4,3,'#c88a70');
  r(6,7,16,10,skin);r(10,16,8,2,'#c88a70');r(6,0,16,3,'#2a1c46');r(4,3,20,7,'#2a1c46');r(4,7,4,8,'#2a1c46');r(8,1,8,2,'#6a48a0');r(8,6,6,4,'#2a1c46');r(8,11,14,3,shape==='punk'?'#ff4f6a':'#5ff4ff');r(18,11,2,3,'#fff');
  if(shape==='punk'){r(12,0,4,6,'#ff3f6a')}});
 const out=canvas_(30,42,o=>{for(const [x,y] of[[0,1],[2,1],[1,0],[1,2]])o.drawImage(base,x,y);o.globalCompositeOperation='source-in';o.fillStyle='#0c0714';o.fillRect(0,0,30,42);o.globalCompositeOperation='source-over';o.drawImage(base,1,1)});
 return sprites[key]=texOf(out)}
/* what colour a floor tile is: same scheme as the flat game */
function floorColor(x,y,h){const v=venueAt(x,y),a=(x+y)%2;
 if(!h&&porch(x,y))return a?'#2f8a6c':'#349a78';
 if(v){const t=v.id&&v.id===G.home?theme():v;if(!h)return t.floor[a];return H[y][x]===3||v.kind==='home'?t.wall:'#7a5236'}
 if(southStair(x,y))return h===1?'#8a8ac0':'#a4a4dc';if(h===2)return'#7a7aa8';if(h)return'#6a6a98';
 if(inPlaza(x,y))return y<SAFE_Y?(a?'#4a7a76':'#528580'):(a?'#656a88':'#70759a');if(road(x,y))return a?'#6a6a92':'#74749e';
 if(y>18)return x<14?(a?'#6a5a44':'#766450'):x<28?(a?'#40624e':'#4a705a'):(a?'#50506e':'#5a5a7a');
 return x<18?(a?'#42506a':'#485874'):x>24?(a?'#5c4256':'#664a60'):(a?'#426256':'#4a6c60')}
const LAMPS=[[12.4,8.4],[30.8,8.4],[12.4,19.4],[30.8,19.4],[13.5,13],[30,13]];
let meshKey='',signList=[];
function buildStill(){const A=[],room=cur();signList=[];
 for(let y=0;y<N;y++)for(let x=0;x<COLS;x++){const v=venueAt(x,y);if(!shown(x,y)||(v&&v!==room))continue;let h=vh(x,y);const z=h*UP,col=rgb_(floorColor(x,y,h));
  if(!h){quad_(A,[[x,0,y],[x+1,0,y],[x+1,0,y+1],[x,0,y+1]],[0,1,0],col);continue}box_(A,x,y,x+1,y+1,0,z,col,lift(col,.8))}
 for(const v of VENUES){if(v===room||room)continue;const x0=v.x,y0=v.y,x1=v.x+v.w,y1=v.y+v.d,z=v.h*UP,wall=rgb_(v.face?v.face[0]:v.wall),roof=rgb_(v.roof),neonC=rgb_(v.neon||'#4ff0ff');
  box_(A,x0,y0,x1,y1,0,z,roof,lift(wall,1.2));box_(A,x0-.12,y0-.12,x1+.12,y1+.12,z,z+.22,lift(roof,1.15),roof);
  box_(A,x0-.02,y1,x1+.02,y1+.06,z-.16,z-.06,neonC,neonC,1);box_(A,x1,y0,x1+.06,y1,z-.16,z-.06,neonC,neonC,1);
  const win=[1,.78,.45],dark=[.1,.06,.12];
  const front=(u0,u1,a,b,c,k)=>quad_(A,[[u0,a,y1+.03],[u1,a,y1+.03],[u1,b,y1+.03],[u0,b,y1+.03]],[0,0,1],c,k);
  const side=(u0,u1,a,b,c,k)=>quad_(A,[[x1+.03,a,u1],[x1+.03,a,u0],[x1+.03,b,u0],[x1+.03,b,u1]],[1,0,0],c,k);
  if(!v.noFront)front(v.door,v.door+2,0,1.25,dark,1);if(v.side!==undefined)side(v.y+v.side,v.y+v.side+2,0,1.25,dark,1);
  for(let u=x0+.45;u+.8<=x1-.3;u+=1.35){for(let q=.35;q+.6<z-.4;q+=1.3){if(q<1&&!v.noFront&&u+.8>v.door-.1&&u<v.door+2.1)continue;front(u,u+.8,q,q+.6,((u*7+q*5|0)%4)?win:[.16,.2,.32],1)}}
  for(let u=y0+.5;u+.7<=y1-.3;u+=1.4){for(let q=.4;q+.6<z-.4;q+=1.3){if(q<1&&v.side!==undefined&&u+.7>v.y+v.side-.1&&u<v.y+v.side+2.1)continue;side(u,u+.7,q,q+.6,((u*11+q*3|0)%3)?win:[.16,.2,.32],1)}}
  box_(A,x0+.5,y0+.5,x0+1.7,y0+1.5,z+.22,z+.7,[.55,.57,.65],[.42,.44,.52]);
  const sw=Math.min(v.w-1,5),cx=v.noFront?x0+v.w/2:Math.max(x0+sw/2+.2,Math.min(x1-sw/2-.2,v.door+1)),sy=Math.min(1.45,z-.9);
  signList.push({tex:signTex(v.sign||'NEON ROOTS GEAR',v.neon||'#4ff0ff'),p:[[cx-sw/2,sy,y1+.1],[cx+sw/2,sy,y1+.1],[cx+sw/2,sy+sw*.19,y1+.1],[cx-sw/2,sy+sw*.19,y1+.1]]})}
 if(room){if(PLANS[room.id])for(let j=room.y+1;j<room.y+room.d-1;j++)for(let i=room.x+1;i<room.x+room.w-1;i++){const c=PROP[j][i];if(!c)continue;const col={S:'#565a78',C:'#8a6a42',K:'#b5524a',F:'#c99a20',L:'#4a6a78',D:'#8a5a9a'}[c]||'#666688';box_(A,i+.08,j+.08,i+.92,j+.92,0,{S:1.1,C:.55,K:1,F:.9,L:1.3,D:.55}[c]||.6,lift(rgb_(col),1.2),rgb_(col))}
  if(room.kind==='shop')for(const s of STANDS){const c=rgb_(s.col);box_(A,s.x-.3,s.y-.3,s.x+.3,s.y+.3,0,.45,[.3,.3,.42],[.22,.22,.32]);box_(A,s.x-.14,s.y-.14,s.x+.14,s.y+.14,.55,.85,c,c,1)}
  if(room.kind==='home')for(const [id,label,ax,ay] of stations(room))box_(A,ax-.4,ay-.35,ax+.4,ay+.35,0,id==='bed'?.35:.8,[.5,.9,.75],[.2,.4,.4])}
 fill(still,A,gl.STATIC_DRAW)}
function lights(){const L=[],add=(x,z,y,r,c,k)=>L.push({p:[x,z,y,r],c:lift(rgb_(c),k),d:Math.hypot(x-P.x,y-P.y)});const room=cur();
 if(room){add(room.x+room.w/2,2.6,room.y+room.d/2,8,room.neon||'#4ff0ff',.7);add(room.x+2,2,room.y+2,5,'#ffcc88',.8)}
 else{for(const v of VENUES){add(v.x+v.w/2,1.7,v.y+v.d+1,5,v.neon||'#4ff0ff',1.25);add(v.x+v.w+1,1.3,v.y+v.d/2,4.5,'#ffb060',1)}for(const [x,y] of LAMPS)add(x,2.2,y,5.5,'#6fe8ff',1.1)}
 add(P.x,1.6,P.y,4,'#9fd8ff',.45);return L.sort((a,b)=>a.d-b.d).slice(0,20)}
/* upright pictures that face the camera */
function billboard(x,y,z,w,h,flip){const hx=S2*w/2,p=[[x-hx,z,y+hx],[x+hx,z,y-hx],[x+hx,z+h,y-hx],[x-hx,z+h,y+hx]];return{p,uv:flip?[[1,1],[0,1],[0,0],[1,0]]:[[0,1],[1,1],[1,0],[0,0]]}}
const walk=new Map();
/* PixelLab art. Sheets are cut into one texture per frame; 8 facings run south, south-west, west ... south-east */
const TEX={};for(const [k,a] of Object.entries(ART)){TEX[k]=[];const im=new Image();im.onload=()=>a.blank.forEach((_,i)=>TEX[k][i]=texOf(canvas_(a.s,a.s,c=>c.drawImage(im,i%a.cols*a.s,(i/a.cols|0)*a.s,a.s,a.s,0,0,a.s,a.s))));im.src=a.src}
const dirOf=(dx,dy)=>((Math.round(Math.atan2(-(dx-dy),dx+dy)/(Math.PI/4))%8)+8)%8;
const HUMAN={punk:[0,2.05],slinger:[1,2.05],enforcer:[2,2.3],kingpin:[3,2.7]};
const THING={drone:[0,1.15],heavy:[1,1.6],prime:[2,1.8],foreman:[3,3],dummy:[4,1.5]};
['w00','w01','w02','w03','w04','w05','w10','w11','w12','w13','w14','w15'].forEach((t,i)=>THING[t]=[16+i,3.1]);
/* street decorations: you can walk through them. [item on the sheet, x, y, width] */
const PROPS=[[5,14.4,6.6,1.7],[6,24.5,8.5,1.5],[8,30.6,18.9,2.4],[9,18.4,19.6,1.1],[10,12.4,18.2,1.4],[11,24.4,19.5,1.2],[11,18.6,8.4,1.2],[12,12.3,14.3,1],[13,31,10.8,1.8],[15,21.5,23,5],[31,19,23.2,1.3],[31,24,23.2,1.3],[29,30.6,15.5,1.8],[30,14.4,11,1.3]];
/* one picture standing on the ground: sheet, frame, place, canvas width in tiles, lift above the floor */
function stand_(sheet,i,x,y,w,lift_=0){const tex=TEX[sheet][i];if(!tex)return null;const h=w/CE,z=hAt(x,y)*UP;return{tex,...billboard(x,y,z-h*ART[sheet].blank[i]+lift_,w,h,false),size:h*.86,z}}
function actors(){const list=[],room=cur();const add=(o,e)=>{if(o)list.push({...o,e,me:e===P})};
 for(const e of[...alive().filter(f=>seen(f.x,f.y,f.fl)),P]){let w=walk.get(e);if(!w)walk.set(e,w={x:e.x,y:e.y,t:-9,dir:0});const dx=e.x-w.x,dy=e.y-w.y;if(Math.abs(dx)+Math.abs(dy)>.004){w.t=clock;w.dir=dirOf(dx,dy);w.x=e.x;w.y=e.y}
  const moving_=clock-w.t<.12,bob=moving_?Math.abs(Math.sin(clock*11))*.09:0;
  if(e===P)add(stand_('hero',dirOf(P.fx,P.fy),e.x,e.y,2.05,bob),e);
  else if(HUMAN[e.type]){const [row,size]=HUMAN[e.type];add(stand_('mobs',row*8+(!moving_&&e.mad?dirOf(P.x-e.x,P.y-e.y):w.dir),e.x,e.y,size,bob),e)}
  else{const [i,size]=THING[e.type]||THING.drone,hover=/drone|prime|w01|w05/.test(e.type)||i<3?.3+Math.sin(clock*3+e.x*7)*.09:bob;add(stand_('items',i,e.x,e.y,size,hover),e)}}
 if(room&&room.keeper&&room.kind!=='home'){const i={shop:0,bar:1,food:2}[room.kind];if(i!==undefined)add(stand_('keep',i,room.keeper.x,room.keeper.y,2.05),{x:room.keeper.x,y:room.keeper.y})}
 if(!room){for(const [i,x,y,w] of PROPS)add(stand_('items',i,x,y,w),{prop:1});LAMPS.forEach(([x,y],k)=>add(stand_('items',k<2?7:14,x,y,k<2?1.7:2.4),{prop:1}))}
 return list}
let flatTex;
const hex7=c=>/^#[0-9a-f]{3,8}$/i.test(c)?rgb_(c):[1,1,1];
circle=function(x,y,z,r,fill_,stroke){const pts=[];for(let i=0;i<28;i++){const a=i/28*6.2832;pts.push(project(x+Math.cos(a)*r,z*UP+.02,y+Math.sin(a)*r))}g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill_){g.fillStyle=fill_;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke()}};
iso=(x,y,z=0)=>{const p=project(x,z*UP,y);return[p[0],p[1]]};
function overlay(list){const W=innerWidth,Hh=innerHeight,dpr=devicePixelRatio||1;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(Hh*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(Hh*dpr)}
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,Hh);g.textAlign='center';const room=cur(),z=hAt(P.x,P.y),[px,py]=iso(P.x,P.y,z);
 if(!room)for(const b of bosses)circle(b.hx,b.hy,0,LEASH,null,KIND[b.type].col+'66');
 if(!room)for(const q of zones){circle(q.x,q.y,0,q.r,'#ff303033','#ff5050');circle(q.x,q.y,0,q.r*(1-q.t/q.T),'#ff303066')}
 circle(P.x,P.y,z,.42,null,'#2fd4ffaa');if(target&&!target.dead)circle(target.x,target.y,hAt(target.x,target.y),.55,null,'#ffd23f');
 for(const a of list){const e=a.e;if(!KIND[e.type]&&e!==P)continue;const [sx,sy]=project(e.x,a.z+a.size,e.y),k=KIND[e.type];
  if(e!==P){if(e.poison)circle(e.x,e.y,hAt(e.x,e.y),.45,null,'#8dff6a');if(e.burn)circle(e.x,e.y,hAt(e.x,e.y),.38,null,'#ff9a3c');if(e.stun>0){g.fillStyle='#ffd23f';g.font='12px system-ui';const f_=iso(e.x,e.y,hAt(e.x,e.y));g.fillText('stunned',f_[0],f_[1]+16)}}
  if(e===P&&P.shield>0)circle(P.x,P.y,z,.7,'#7ff3','#7ff');
  if(e!==P&&!k.world&&dist(P,e)>6&&e.hp>=e.max&&!e.mad)continue;g.fillStyle='#000a';g.fillRect(sx-17,sy-8,34,5);g.fillStyle=e===P?'#4f8':'#f55';g.fillRect(sx-17,sy-8,34*Math.max(0,e.hp)/e.max,5);
  if(e!==P){const mood=k.temper;g.fillStyle=mood?(e.mad?'#ffb347':'#9fe8b0'):e.lv>P.lv+2?'#ff8a8a':'#ccd';g.font='13px system-ui';g.fillText(k.n+' '+(e.type==='dummy'?'':e.lv),sx,sy-11)}}
 const q=iso(P.x+P.fx*.8,P.y+P.fy*.8,z);g.strokeStyle='#2fd4ff';g.lineWidth=3;g.beginPath();g.moveTo(px,py);g.lineTo(q[0],q[1]);g.stroke();
 for(const d of drops){if(!seen(d.x,d.y,d.fl))continue;const [x,y]=iso(d.x,d.y,hAt(d.x,d.y)),c=RARITY[d.rar][1],b=Math.sin(clock*4+d.x)*2;g.shadowColor=c;g.shadowBlur=10;poly([[x-7,y-9+b],[x,y-16+b],[x+7,y-9+b],[x,y-2+b]],c,'#101018');g.shadowBlur=0;
  if((d.rar<(G.auto||0)||weight()+dropWeight(d)>CAP)&&dist(P,d)<=REACH){g.fillStyle=c;g.font='bold 11px system-ui';g.fillText('Tap: '+dropName(d),x,y-22)}}
 for(const b of G.bodies||[])if(seen(b.x,b.y,b.fl))drawBody(b);
 if(room){const tag=(t,x,y,h,c)=>{const p=iso(x,y,h/UP);g.font='bold 11px system-ui';g.fillStyle=c;g.shadowColor=c;g.shadowBlur=6;g.fillText(t,p[0],p[1]);g.shadowBlur=0};
  if(room.kind==='farm')room.stairs.forEach(([dx,dy],i)=>{if(i>=room.floors-1||fl(P)!==i&&fl(P)!==i+1)return;tag(fl(P)===i?'▲ STAIRS':'▼ STAIRS',room.x+dx+.5,room.y+dy+.5,.2,fl(P)===i?'#7fffb0':'#ffd23f')});
  else if(room.kind==='home')for(const [id,label,ax,ay] of stations(room))tag(label,ax,ay,1.3,'#7fffb0');else tag(room.who,room.keeper.x,room.keeper.y,1.9,'#7fffb0')}
 if(pull){g.strokeStyle='#ffd23f';g.lineWidth=3;g.setLineDash([8,6]);g.beginPath();g.moveTo(px,py);if(manual){const e_=iso(manual.x,manual.y,hAt(manual.x,manual.y));g.lineTo(e_[0],e_[1])}else g.lineTo(px+pull[0]*90,py+pull[1]*90);g.stroke();g.setLineDash([]);circle(P.x,P.y,z,10,null,'#ffd23f44')}
 if(manual&&!manual.dead&&shown(manual.x,manual.y)){const [ex,ey]=iso(manual.x,manual.y,hAt(manual.x,manual.y)),h=KIND[manual.type].tall+38+Math.sin(clock*6)*3;poly([[ex-8,ey-h-10],[ex+8,ey-h-10],[ex,ey-h]],'#ffd23f','#000')}
 if((G.bodies||[]).length&&!room){const b=G.bodies[0],[bx,by]=iso(b.x,b.y,hAt(b.x,b.y)),dx=bx-px,dy=by-py,m=Math.hypot(dx,dy);if(m>110){const ux=dx/m,uy=dy/m,ax=px+ux*72,ay=py-16+uy*72;poly([[ax+ux*12,ay+uy*12],[ax-uy*8,ay+ux*8],[ax+uy*8,ay-ux*8]],'#fff','#101018')}}
 if(aim){const s=AB[aim.i],col=aim.cancel?'#ff6a6a':'#9fd8ff';circle(P.x,P.y,z,s.range||s.r||.9,s.kind==='nova'?col+'33':null,col+'66');
  if(aim.on&&s.range){const len=s.kind==='line'?s.range:s.range*aim.pw,x=P.x+aim.dx*len,y=P.y+aim.dy*len,e_=iso(x,y,z);g.strokeStyle=col;g.lineWidth=s.kind==='line'?10:3;g.globalAlpha=.5;g.beginPath();g.moveTo(px,py);g.lineTo(e_[0],e_[1]);g.stroke();g.globalAlpha=1;if(s.kind==='area')circle(x,y,z,s.r,col+'33',col)}}
 for(const s of shots)if(seen(s.x,s.y,P.fl)){const [x,y]=iso(s.x,s.y,s.z);g.fillStyle='#7ff';g.shadowColor='#7ff';g.shadowBlur=14;g.beginPath();g.arc(x,y-20,7,0,7);g.fill();g.shadowBlur=0}
 for(const e of fx){if(!shown(e.ring?e.ring[0]:e.line?e.line[0]:e.x,e.ring?e.ring[1]:e.line?e.line[1]:e.y))continue;if(e.ring){const [x,y,r]=e.ring;circle(x,y,hAt(x,y)%9,r,e.c+'55',e.c)}
  else if(e.line){const [a,b,c,d]=e.line,p=iso(a,b,hAt(a,b)),q_=iso(c,d,hAt(c,d));g.strokeStyle=e.c;g.lineWidth=4;g.beginPath();g.moveTo(p[0],p[1]-18);g.lineTo(q_[0],q_[1]-18);g.stroke()}
  else{const [x,y]=iso(e.x,e.y,hAt(e.x,e.y));g.fillStyle=e.c;g.font='bold 14px system-ui';g.fillText(e.t,x,y-58+e.a*16)}}}
function uniforms(){gl.useProgram(world.p);gl.uniform3fv(world.u('eye'),cam.eye);gl.uniform3fv(world.u('R'),RT);gl.uniform3fv(world.u('U'),UV);gl.uniform3fv(world.u('F'),FW);gl.uniform2f(world.u('S'),cam.W,cam.H);gl.uniform1f(world.u('fl'),cam.f);
 gl.uniform3f(world.u('me'),P.x,0,P.y);const L=lights(),lp=new Float32Array(80),lc=new Float32Array(60);L.forEach((l,i)=>{lp.set(l.p,i*4);lc.set(l.c,i*3)});for(let i=L.length;i<20;i++)lp[i*4+3]=.001;gl.uniform4fv(world.u('LP[0]'),lp);gl.uniform3fv(world.u('LC[0]'),lc)}
const draw1=(tex,p,uv,c,kind)=>{const A=[];quad_(A,p,[0,1,0],c,kind,uv);fill(moving,A,gl.DYNAMIC_DRAW);gl.bindTexture(gl.TEXTURE_2D,tex);gl.drawArrays(gl.TRIANGLES,0,6)};
function scene3d(){const W=innerWidth,Hh=innerHeight,dpr=Math.min(devicePixelRatio||1,HQ?1.5:1);sizes(Math.round(W*dpr),Math.round(Hh*dpr));flatTex||(flatTex=texOf(canvas_(2,2,s=>{s.fillStyle='#fff';s.fillRect(0,0,2,2)})));
 const room=cur();zoom+=((room?(room.kind==='farm'?1:1.2):1)-zoom)*.12;const D=90,f=34*D*zoom,t=[P.x,hAt(P.x,P.y)*UP+.6,P.y];cam.W=W;cam.H=Hh;cam.f=f;cam.eye=[t[0]-FW[0]*D,t[1]-FW[1]*D,t[2]-FW[2]*D];
 const key=[room?room.id||room.kind:'',P.fl||0,G.home,G.theme,G.bench].join();if(key!==meshKey){meshKey=key;buildStill()}
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo.main.f);gl.viewport(0,0,fbo.w,fbo.h);gl.clearColor(.04,.035,.09,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);
 uniforms();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,flatTex);gl.bindVertexArray(still.vao);gl.drawArrays(gl.TRIANGLES,0,still.n);
 for(const s of signList)draw1(s.tex,s.p,[[0,1],[1,1],[1,0],[0,0]],[1.15,1.15,1.15],2);
 const list=actors();
 /* people hidden behind a building show through as a flat shape */
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.GREATER);gl.depthMask(false);for(const a of list)if(a.e===P||KIND[a.e.type])draw1(a.tex,a.p,a.uv,a.e===P?[.2,.85,1]:[1,.4,.4],3);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);for(const a of list)draw1(a.tex,a.p,a.uv,[1,1,1],2);gl.disable(gl.DEPTH_TEST);
 gl.bindVertexArray(screenVAO);
 const pass=(from,to,dx,dy,cut)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to.f);gl.viewport(0,0,to.w,to.h);gl.useProgram(blur.p);gl.bindTexture(gl.TEXTURE_2D,from.t);gl.uniform2f(blur.u('d'),dx/to.w,dy/to.h);gl.uniform1f(blur.u('cut'),cut);gl.drawArrays(gl.TRIANGLES,0,3)};
 if(HQ){pass(fbo.main,fbo.a,.8,0,0);pass(fbo.a,fbo.b,0,.8,0);pass(fbo.main,fbo.c,1.6,0,.62);pass(fbo.c,fbo.d,0,1.6,0)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,fbo.w,fbo.h);gl.useProgram(post.p);[fbo.main,fbo.b,fbo.d].forEach((q_,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,q_.t)});gl.uniform1i(post.u('tx'),0);gl.uniform1i(post.u('soft'),1);gl.uniform1i(post.u('bloom'),2);gl.uniform1f(post.u('time'),clock);gl.uniform1f(post.u('hq'),HQ?1:0);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0);
 return list}
draw=function(){const list=scene3d();overlay(list);hudText()};
{const bar=document.createElement('div');bar.style.cssText='position:fixed;left:10px;top:calc(100px + env(safe-area-inset-top,0px));display:flex;gap:6px;z-index:2';
 const b=(t,go)=>{const e=document.createElement('button');e.textContent=t;e.style.cssText='padding:6px 10px;border-radius:8px;background:#2a2a40cc;border:1px solid #8a8ab0;color:#fff;font:600 12px system-ui';e.onclick=go;bar.append(e);return e};
 const q=b(HQ?'Effects: high':'Effects: low',()=>{HQ=!HQ;q.textContent=HQ?'Effects: high':'Effects: low';try{localStorage.setItem('neonhdfx',HQ?'high':'low')}catch(e){}});b('Classic view',()=>location.href='./');document.body.append(bar)}
if(!gl)location.href='./';
