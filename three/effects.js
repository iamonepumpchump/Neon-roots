// The finishing effects: glow around lights and a soft blur toward the top and bottom of the screen
import * as THREE from 'three';
export function makeEffects(renderer){
  const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),scene=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));scene.add(quad);
  const target=(depth)=>new THREE.WebGLRenderTarget(2,2,{type:THREE.HalfFloatType,depthBuffer:depth});
  const main=target(true),half=[target(),target()],quarter=[target(),target()],eighth=[target(),target()];
  const mat=(frag,u)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+frag});
  const bright=mat('uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=texture2D(t,v+px*vec2(float(i/2)*2.-1.,float(i-i/2*2)*2.-1.)).rgb;float m=max(c.r,max(c.g,c.b));s+=c*smoothstep(cut,cut+.35,m);}gl_FragColor=vec4(s*.25,1.);}',{t:{value:null},px:{value:new THREE.Vector2},cut:{value:.6}});
  const blur=mat('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new THREE.Vector2}});
  const copy=mat('uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}',{t:{value:null}});
  const out=mat(`uniform sampler2D t,soft,glow,wide;uniform float amount;
    vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
    void main(){float away=abs(v.y-.48),k=smoothstep(.36,.5,away);vec3 c=mix(texture2D(t,v).rgb,texture2D(soft,v).rgb,k);
      c+=(texture2D(glow,v).rgb*.3+texture2D(wide,v).rgb*.35)*amount;
      c*=1.-.3*smoothstep(.35,.75,length((v-.5)*vec2(.9,1.)));gl_FragColor=vec4(srgb(clamp(c,0.,1.)),1.);}`,{t:{value:main.texture},soft:{value:half[0].texture},glow:{value:quarter[0].texture},wide:{value:eighth[0].texture},amount:{value:1}});
  const pass=(m,to)=>{quad.material=m;renderer.setRenderTarget(to);renderer.render(scene,cam)};
  const smear=(pair,w,h)=>{blur.uniforms.t.value=pair[0].texture;blur.uniforms.d.value.set(1/w,0);pass(blur,pair[1]);blur.uniforms.t.value=pair[1].texture;blur.uniforms.d.value.set(0,1/h);pass(blur,pair[0])};
  let vw=2,vh=2;
  return{
    size(w,h,x=1){vw=w;vh=h;main.samples=x>1?4:0;main.setSize(w,h);for(const[pair,n]of[[half,2],[quarter,4],[eighth,8]])for(const t of pair)t.setSize(Math.ceil(w/n/x),Math.ceil(h/n/x))},
    render(world,view,night){renderer.setRenderTarget(main);renderer.render(world,view);
      copy.uniforms.t.value=main.texture;pass(copy,half[0]);smear(half,half[0].width,half[0].height);
      bright.uniforms.t.value=main.texture;bright.uniforms.px.value.set(1/vw,1/vh);bright.uniforms.cut.value=.9-.08*night;pass(bright,quarter[0]);smear(quarter,quarter[0].width,quarter[0].height);
      copy.uniforms.t.value=quarter[0].texture;pass(copy,eighth[0]);smear(eighth,eighth[0].width,eighth[0].height);
      out.uniforms.amount.value=.4+.6*night;pass(out,null)}}}
