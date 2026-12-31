(()=>{var Sf=0,eu=1,bf=2;var nu=0,Ha=1,wf=2,Pr=3,os=0,xn=1,ln=2,Ls=0,Lr=1,Ds=2,iu=3,su=4,Ef=5;var Ns=100,Tf=101,Af=102,Rf=103,Cf=104,If=200,Pf=201,Lf=202,Df=203,ru=204,au=205,Nf=206,Uf=207,Ff=208,Of=209,Bf=210,zf=211,kf=212,Gf=213,Hf=214,al=0,ol=1,ll=2,pr=3,cl=4,hl=5,ul=6,dl=7,Hl=0,Vf=1,Wf=2,Gn=0,ou=1,lu=2,cu=3,hu=4,uu=5,du=6,fu=7;var pu=300,zi=301,ls=302,Va=303,Wa=304,Ui=1e3,ci=1001,fl=1002,xe=1003,Vl=1004;var mu=1005;var Qe=1006,Xf=1007;var Us=1008;var Sn=1009,gu=1010,_u=1011,Dr=1012,Wl=1013,ei=1014,bn=1015,vn=1016,Xl=1017,ql=1018,Fs=1020,xu=35902,vu=35899,yu=1021,Mu=1022,ni=1023,ui=1026,gi=1027,Su=1028,Yl=1029,cs=1030,Zl=1031;var Jl=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,$l=35840,Kl=35841,Ql=35842,jl=35843,tc=36196,ec=37492,nc=37496,ic=37488,sc=37489,Ja=37490,rc=37491,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,vc=37821,yc=36492,Mc=36494,Sc=36495,bc=36283,wc=36284,$a=36285,Ec=36286;var pa=2300,pl=2301,sl=2302,Hh=2303,Vh=2400,Wh=2401,Xh=2402;var qf=3200;var Tc=0,Yf=1,ki="",$e="srgb",ma="srgb-linear",ga="linear",ve="srgb";var rl=7680;var Zf=519,Jf=512,$f=513,Kf=514,bu=515,Qf=516,jf=517,wu=518,Eu=519,Tu=35044;var Au="300 es",Bn=2e3,mr=2001;function og(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lg.Float16Array=Float16Array);function cg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=_a("canvas");return n.style.display="block",n}var Bd={},gr=null;function xa(...n){let t="THREE."+n.shift();gr?gr("log",t,...n):console.log(t,...n)}function ep(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=ep(n);let t="THREE."+n.shift();if(gr)gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=ep(n);let t="THREE."+n.shift();if(gr)gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hi(...n){let t=n.join(" ");t in Bd||(Bd[t]=!0,Zt(...n))}function np(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ip={[al]:al,[ll]:ul,[cl]:cl,[pr]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:pr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ph=Math.PI/180,ml=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function hg(n,t){return(n%t+t)%t}function mh(n,t,e){return(1-e)*n+e*t}function Ac(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Rc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function rp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var _t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new U,zd=new fi,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],m=s[3],g=s[6],x=s[1],S=s[4],y=s[7],R=s[2],b=s[5],_=s[8];return r[0]=a*v+o*x+l*R,r[3]=a*m+o*S+l*b,r[6]=a*g+o*y+l*_,r[1]=c*v+h*x+d*R,r[4]=c*m+h*S+d*b,r[7]=c*g+h*y+d*_,r[2]=u*v+f*x+p*R,r[5]=u*m+f*S+p*b,r[8]=u*g+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_h=new jt,kd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let n={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ma]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:kd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:kd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var fe=ug();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$s===void 0&&($s=_a("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ni(e[i]/255)*255):e[i]=Ni(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xh(s[a].image)):r.push(xh(s[a]))}else r=xh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var fg=0,vh=new U,gn=class n extends di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ci,s=ci,r=Qe,a=Us,o=ni,l=Sn,c=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=hs(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=pu;gn.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,R=(g+1)/2,b=(h+u)/4,_=(d+v)/4,E=(p+m)/4;return S>y&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=_/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=E/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends _l{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,i){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),$i.crossVectors(i,Cn),$i.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),$i.crossVectors(i,Cn)),$i.normalize(),To.crossVectors(Cn,$i),s[0]=$i.x,s[4]=To.x,s[8]=Cn.x,s[1]=$i.y,s[5]=To.y,s[9]=Cn.y,s[2]=$i.z,s[6]=To.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],S=i[7],y=i[11],R=i[15],b=s[0],_=s[4],E=s[8],P=s[12],C=s[1],D=s[5],z=s[9],L=s[13],G=s[2],B=s[6],X=s[10],k=s[14],st=s[3],J=s[7],q=s[11],vt=s[15];return r[0]=a*b+o*C+l*G+c*st,r[4]=a*_+o*D+l*B+c*J,r[8]=a*E+o*z+l*X+c*q,r[12]=a*P+o*L+l*k+c*vt,r[1]=h*b+d*C+u*G+f*st,r[5]=h*_+d*D+u*B+f*J,r[9]=h*E+d*z+u*X+f*q,r[13]=h*P+d*L+u*k+f*vt,r[2]=p*b+v*C+m*G+g*st,r[6]=p*_+v*D+m*B+g*J,r[10]=p*E+v*z+m*X+g*q,r[14]=p*P+v*L+m*k+g*vt,r[3]=x*b+S*C+y*G+R*st,r[7]=x*_+S*D+y*B+R*J,r[11]=x*E+S*z+y*X+R*q,r[15]=x*P+S*L+y*k+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*f-c*u,S=o*f-c*d,y=o*u-l*d,R=a*f-c*h,b=a*u-l*h,_=a*d-o*h;return e*(v*x-m*S+g*y)-i*(p*x-m*R+g*b)+s*(p*S-v*R+g*_)-r*(p*y-v*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-i*a,S=e*l-s*a,y=e*c-r*a,R=i*l-s*o,b=i*c-r*o,_=s*c-r*l,E=h*v-d*p,P=h*m-u*p,C=h*g-f*p,D=d*m-u*v,z=d*g-f*v,L=u*g-f*m,G=x*L-S*z+y*D+R*C-b*P+_*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/G;return t[0]=(o*L-l*z+c*D)*B,t[1]=(s*z-i*L-r*D)*B,t[2]=(v*_-m*b+g*R)*B,t[3]=(u*b-d*_-f*R)*B,t[4]=(l*C-a*L-c*P)*B,t[5]=(e*L-s*C+r*P)*B,t[6]=(m*y-p*_-g*S)*B,t[7]=(h*_-u*y+f*S)*B,t[8]=(a*z-o*C+c*E)*B,t[9]=(i*C-e*z-r*E)*B,t[10]=(p*b-v*y+g*x)*B,t[11]=(d*y-h*b-f*x)*B,t[12]=(o*P-a*D-l*E)*B,t[13]=(e*D-i*P+s*E)*B,t[14]=(v*S-p*R-m*x)*B,t[15]=(h*R-d*S+u*x)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,m=a*d,g=o*d,x=l*c,S=l*h,y=l*d,R=i.x,b=i.y,_=i.z;return s[0]=(1-(v+g))*R,s[1]=(f+y)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(u+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+S)*_,s[9]=(m-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,d=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,e.setFromRotationMatrix($n),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Bn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Bn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===mr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ks=new U,$n=new we,pg=new U(0,0,0),mg=new U(1,1,1),$i=new U,To=new U,Cn=new U,Hd=new we,Vd=new fi,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,Wd=new U,Qs=new fi,Ci=new we,Ao=new U,sa=new U,_g=new U,xg=new fi,Xd=new U(1,0,0),qd=new U(0,1,0),Yd=new U(0,0,1),Zd={type:"added"},vg={type:"removed"},js={type:"childadded",child:null},yh={type:"childremoved",child:null},Mh=!0,Sh=!0,_n=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Fi,i=new fi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new jt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=Sh,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Xd,t)}rotateY(t){return this.rotateOnAxis(qd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Wd.copy(t).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xd,t)}translateY(t){return this.translateOnAxis(qd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(sa,Ao,this.up):Ci.lookAt(Ao,sa,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),js.child=t,this.dispatchEvent(js),js.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh=t}};_n.DEFAULT_UP=new U(0,1,0);var Ke=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function bh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=hg(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bh(a,r,t+1/3),this.g=bh(a,r,t),this.b=bh(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=ap[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return fe.workingToColorSpace(on.copy(this),t),Math.round(ce(on.r*255,0,255))*65536+Math.round(ce(on.g*255,0,255))*256+Math.round(ce(on.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=$e){fe.workingToColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Ms),Kn.s===0&&(Kn.h=Ms.h),Ms.s===0&&(Ms.h=Kn.h);let i=mh(Kn.h,Ms.h,e),s=mh(Kn.s,Ms.s,e),r=mh(Kn.l,Ms.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new te;te.NAMES=ap;var As=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new U,Ii=new U,wh=new U,Pi=new U,tr=new U,er=new U,Jd=new U,Eh=new U,Th=new U,Ah=new U,Rh=new ye,Ch=new ye,Ih=new ye,vr=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Ii.subVectors(i,e),wh.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Ii),l=Qn.dot(wh),c=Ii.dot(Ii),h=Ii.dot(wh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,i),Ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Ii.subVectors(t,e),Qn.cross(Ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Qn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),er.subVectors(r,i),Eh.subVectors(t,i);let l=tr.dot(Eh),c=er.dot(Eh);if(l<=0&&c<=0)return e.copy(i);Th.subVectors(t,s);let h=tr.dot(Th),d=er.dot(Th);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(tr,a);Ah.subVectors(t,r);let f=tr.dot(Ah),p=er.dot(Ah);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(er,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Jd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Jd,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(i).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ts=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ra),Co.subVectors(this.max,ra),nr.subVectors(t.a,ra),ir.subVectors(t.b,ra),sr.subVectors(t.c,ra),!Ph(Mg,nr,ir,sr,Co)))return!1;Ki.subVectors(ir,nr),Qi.subVectors(sr,ir),Ss.subVectors(nr,sr);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-Ss.z,Ss.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,Ss.z,0,-Ss.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-Ss.y,Ss.x,0];return Ph(e,nr,ir,sr,Co)?(Io.crossVectors(Ki,Qi),e=[Io.x,Io.y,Io.z],Ph(e,nr,ir,sr,Co)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],jn=new U,Ro=new ts,nr=new U,ir=new U,sr=new U,Ki=new U,Qi=new U,Ss=new U,ra=new U,Co=new U,Io=new U,bs=new U,Mg=[1,0,0,0,1,0,0,0,1];function Ph(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new U,Po=new _t,Sg=0,Ge=class extends di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.array)}};var yr=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mr=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},bg=new ts,aa=new U,Lh=new U,Rs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Lh)),this.expandByPoint(aa.copy(t.center).sub(Lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wg=0,On=new we,Dh=new _n,rr=new U,In=new ts,oa=new ts,oi=new U,Lo=new U,Do=new U,Ee=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(og(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Lo.addVectors(this.boundingBox.min,In.min),Do.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Lo),this.boundingBox.expandByPoint(Do)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Lo.addVectors(In.min,oa.min),Do.addVectors(In.max,oa.max),In.expandByPoint(Lo),In.expandByPoint(Do)):(In.expandByPoint(oa.min),In.expandByPoint(oa.max))}In.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)oi.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(t,c),oi.add(rr)),s=Math.max(s,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new U,l[P]=new U;let h=new U,d=new U,u=new U,f=new _t,p=new _t,v=new _t,m=new U,g=new U;function x(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let z=1/(p.x*v.y-v.x*p.y);isFinite(z)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(z),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(z),o[P].add(m),o[C].add(m),o[D].add(m),l[P].add(g),l[C].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let D=S[P],z=D.start,L=D.count;for(let G=z,B=Math.min(t.count,z+L);G<B;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new U,R=new U,b=new U,_=new U;function E(P){b.fromBufferAttribute(s,P),_.copy(b);let C=o[P];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),R.crossVectors(_,C);let z=R.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,z)}for(let P=0,C=i.count;P<C;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ge(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function $d(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=hs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var mn=new U,Sr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Rc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.data.array)}},Nh=new U,Eg=new U,Tg=new jt,ti=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nh.subVectors(i,e).cross(Eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tg.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ag=0,pi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Lr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cs=class extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ar,la=new U,or=new U,lr=new U,cr=new _t,ca=new _t,op=new we,No=new U,ha=new U,Uo=new U,Kd=new _t,Uh=new _t,Qd=new _t,br=class extends _n{constructor(t=new Cs){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ma(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Sr(i,3,0,!1)),ar.setAttribute("uv",new Sr(i,2,3,!1))}this.geometry=ar,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-lr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Fo(No.set(-.5,-.5,0),lr,a,or,s,r),Fo(ha.set(.5,-.5,0),lr,a,or,s,r),Fo(Uo.set(.5,.5,0),lr,a,or,s,r),Kd.set(0,0),Uh.set(1,0),Qd.set(1,1);let o=t.ray.intersectTriangle(No,ha,Uo,!1,la);if(o===null&&(Fo(ha.set(-.5,.5,0),lr,a,or,s,r),Uh.set(0,1),o=t.ray.intersectTriangle(No,Uo,ha,!1,la),o===null))return;let l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:vr.getInterpolation(la,No,ha,Uo,Kd,Uh,Qd,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Fo(n,t,e,i,s,r){cr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ca.x=r*cr.x-s*cr.y,ca.y=s*cr.x+r*cr.y):ca.copy(cr),n.copy(t),n.x+=ca.x,n.y+=ca.y,n.applyMatrix4(op)}var Di=new U,Fh=new U,Oo=new U,Bo=new U,Sa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fh.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oo),o=Bo.dot(this.direction),l=-Bo.dot(Oo),c=Bo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fh).addScaledVector(Oo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,x=i.y-a.y,S=i.z-a.z,y=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,E,P,C,D,z,L,G,B,X,k,st;if(y>=R&&y>=b?(P=l,z=d,B=p,st=g,l>=0?(_=c,E=h,C=u,D=f,L=v,G=m,X=x,k=S):(_=h,E=c,C=f,D=u,L=m,G=v,X=S,k=x)):R>=b?(P=c,z=u,B=v,st=x,c>=0?(_=h,E=l,C=f,D=d,L=m,G=p,X=S,k=g):(_=l,E=h,C=d,D=f,L=p,G=m,X=g,k=S)):(P=h,z=f,B=m,st=S,h>=0?(_=l,E=c,C=d,D=u,L=p,G=v,X=g,k=x):(_=c,E=l,C=u,D=d,L=v,G=p,X=x,k=g)),P===0)return null;let J=_/P,q=E/P,vt=1/P,St=C-J*z,Ft=D-q*z,tt=L-J*B,Tt=G-q*B,Lt=X-J*st,kt=k-q*st,wt=Lt*Tt-kt*tt,Vt=St*kt-Ft*Lt,Me=tt*Ft-Tt*St;if(s){if(wt<0||Vt<0||Me<0)return null}else if((wt<0||Vt<0||Me<0)&&(wt>0||Vt>0||Me>0))return null;let Ht=wt+Vt+Me;if(Ht===0)return null;let Kt=vt*(wt*z+Vt*B+Me*st);return(Ht>0?Kt<0:Kt>0)?null:this.at(Kt/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new we,ws=new Sa,zo=new Rs,tf=new U,ko=new U,Go=new U,Ho=new U,ef=new U,nf=new U,sf=new U,Vo=new _t,Wo=new _t,Xo=new _t,Oh=new ye,qo=new ye,rf=new U,Yo=new U,ae=class extends _n{constructor(t=new Ee,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){qo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Oh.fromBufferAttribute(a[c],e),o?qo.addScaledVector(Oh,d):qo.addScaledVector(Oh.sub(i),d))}i.add(qo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(zo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(zo,tf)===null||ws.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(jd.copy(r).invert(),ws.copy(t.ray).applyMatrix4(jd),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,R=S;y<R;y+=3){let b=o.getX(y),_=o.getX(y+1),E=o.getX(y+2);s=Zo(this,g,t,i,c,h,d,b,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=Zo(this,a,t,i,c,h,d,x,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,R=S;y<R;y+=3){let b=y,_=y+1,E=y+2;s=Zo(this,g,t,i,c,h,d,b,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=m,S=m+1,y=m+2;s=Zo(this,a,t,i,c,h,d,x,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rg(n,t,e,i,s,r,a,o){let l;if(t.side===xn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;Yo.copy(o),Yo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:n}}function Zo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ko),n.getVertexAttribute("position",l,Go),n.getVertexAttribute("position",c,Ho);let h=Rg(n,t,e,i,ko,Go,Ho,rf);if(h){let d=new U;vr.getBarycoord(rf,ko,Go,Ho,d),s&&(n.getVertexAttribute("uv",o,Vo),n.getVertexAttribute("uv",l,Wo),n.getVertexAttribute("uv",c,Xo),h.uv=new _t().addScaledVector(Vo,d.x).addScaledVector(Wo,d.y).addScaledVector(Xo,d.z)),r&&(n.getVertexAttribute("uv1",o,Vo),n.getVertexAttribute("uv1",l,Wo),n.getVertexAttribute("uv1",c,Xo),h.uv1=new _t().addScaledVector(Vo,d.x).addScaledVector(Wo,d.y).addScaledVector(Xo,d.z)),a&&(n.getVertexAttribute("normal",o,ef),n.getVertexAttribute("normal",l,nf),n.getVertexAttribute("normal",c,sf),h.normal=new U().addScaledVector(ef,d.x).addScaledVector(nf,d.y).addScaledVector(sf,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};vr.getNormal(ko,Go,Ho,u.normal),h.face=u,h.barycoord=d}return h}var vl=class extends gn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=xe,h=xe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=new Rs,Cg=new _t(.5,.5),Jo=new U,es=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],S=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,g-p,R-x).normalize(),s[1].setComponents(c+a,f+h,g+p,R+x).normalize(),s[2].setComponents(c+o,f+d,g+v,R+S).normalize(),s[3].setComponents(c-o,f-d,g-v,R-S).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,g-m,R-y).normalize();else if(s[4].setComponents(c-l,f-u,g-m,R-y).normalize(),e===Bn)s[5].setComponents(c+l,f+u,g+m,R+y).normalize();else if(e===mr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Cg.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jo.x=s.normal.x>0?t.max.x:t.min.x,Jo.y=s.normal.y>0?t.max.y:t.min.y,Jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new we,yl=class n{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new es),i[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var wr=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},of=new we,qh=new Sa,$o=new Rs,Ko=new U,ba=class extends _n{constructor(t=new Ee,e=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;of.copy(s).invert(),qh.copy(t.ray).applyMatrix4(of);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){let m=c.getX(p);Ko.fromBufferAttribute(d,m),lf(Ko,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)Ko.fromBufferAttribute(d,p),lf(Ko,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lf(n,t,e,i,s,r,a){let o=qh.distanceSqToPoint(n);if(o<e){let l=new U;qh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wa=class extends gn{constructor(t=[],e=zi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mi=class extends gn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends gn{constructor(t,e,i=ei,s,r,a,o=xe,l=xe,c,h=ui,d=1){if(h!==ui&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Oi{constructor(t,e=ei,i=zi,s,r,a=xe,o=xe,l,c=ui){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function p(v,m,g,x,S,y,R,b,_,E,P){let C=y/_,D=R/E,z=y/2,L=R/2,G=b/2,B=_+1,X=E+1,k=0,st=0,J=new U;for(let q=0;q<X;q++){let vt=q*D-L;for(let St=0;St<B;St++){let Ft=St*C-z;J[v]=Ft*x,J[m]=vt*S,J[g]=G,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[g]=b>0?1:-1,h.push(J.x,J.y,J.z),d.push(St/_),d.push(1-q/E),k+=1}}for(let q=0;q<E;q++)for(let vt=0;vt<_;vt++){let St=u+vt+B*q,Ft=u+vt+B*(q+1),tt=u+(vt+1)+B*(q+1),Tt=u+(vt+1)+B*q;l.push(St,Ft,Tt),l.push(Ft,tt,Tt),st+=6}o.addGroup(f,st,P),f+=st,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class n extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Is=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],m=i/2,g=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function x(){let y=new U,R=new U,b=0,_=(e-t)/i;for(let E=0;E<=r;E++){let P=[],C=E/r,D=C*(e-t)+t;for(let z=0;z<=s;z++){let L=z/s,G=L*l+o,B=Math.sin(G),X=Math.cos(G);R.x=D*B,R.y=-C*i+m,R.z=D*X,d.push(R.x,R.y,R.z),y.set(B,_,X).normalize(),u.push(y.x,y.y,y.z),f.push(L,1-C),P.push(p++)}v.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let C=v[P][E],D=v[P+1][E],z=v[P+1][E+1],L=v[P][E+1];(t>0||P!==0)&&(h.push(C,D,L),b+=3),(e>0||P!==r-1)&&(h.push(D,z,L),b+=3)}c.addGroup(g,b,0),g+=b}function S(y){let R=p,b=new _t,_=new U,E=0,P=y===!0?t:e,C=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let D=p;for(let z=0;z<=s;z++){let G=z/s*l+o,B=Math.cos(G),X=Math.sin(G);_.x=P*X,_.y=m*C,_.z=P*B,d.push(_.x,_.y,_.z),u.push(0,C,0),b.x=B*.5+.5,b.y=X*.5*C+.5,f.push(b.x,b.y),p++}for(let z=0;z<s;z++){let L=R+z,G=D+z;y===!0?h.push(G,G+1,L):h.push(G+1,G,L),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ml=class n extends Ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new U,y=new U,R=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],y),f(e[b+2],R),l(S,y,R,x)}function l(x,S,y,R){let b=R+1,_=[];for(let E=0;E<=b;E++){_[E]=[];let P=x.clone().lerp(y,E/b),C=S.clone().lerp(y,E/b),D=b-E;for(let z=0;z<=D;z++)z===0&&E===b?_[E][z]=P:_[E][z]=P.clone().lerp(C,z/D)}for(let E=0;E<b;E++)for(let P=0;P<2*(b-E)-1;P++){let C=Math.floor(P/2);P%2===0?(u(_[E][C+1]),u(_[E+1][C]),u(_[E][C])):(u(_[E][C+1]),u(_[E+1][C+1]),u(_[E+1][C]))}}function c(x){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new U;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=m(x)/2/Math.PI+.5,R=g(x)/Math.PI+.5;a.push(y,1-R)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){let S=a[x+0],y=a[x+2],R=a[x+4],b=Math.max(S,y,R),_=Math.min(S,y,R);b>.9&&_<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let x=new U,S=new U,y=new U,R=new U,b=new _t,_=new _t,E=new _t;for(let P=0,C=0;P<r.length;P+=9,C+=6){x.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),R.copy(x).add(S).add(y).divideScalar(3);let D=m(R);v(b,C+0,x,D),v(_,C+2,S,D),v(E,C+4,y,D)}}function v(x,S,y,R){R<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new we;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends Ln{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends Er{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var cf=new U,hf=new U,Bh=new Ru,zh=new Ru,kh=new Ru,bl=class extends Ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(hf.subVectors(s[0],s[1]).add(s[0]),c=hf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Bh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,m),zh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,m),kh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),zh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),kh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Bh.calc(l),zh.calc(l),kh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Ig(n,t){let e=1-n;return e*e*t}function Pg(n,t){return 2*(1-n)*n*t}function Lg(n,t){return n*n*t}function da(n,t,e,i){return Ig(n,t)+Pg(n,e)+Lg(n,i)}function Dg(n,t){let e=1-n;return e*e*e*t}function Ng(n,t){let e=1-n;return 3*e*e*n*t}function Ug(n,t){return 3*(1-n)*n*n*t}function Fg(n,t){return n*n*n*t}function fa(n,t,e,i,s){return Dg(n,t)+Ng(n,e)+Ug(n,i)+Fg(n,s)}var Aa=class extends Ln{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Ln{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y),fa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends Ln{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends Ln{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Ln{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends Ln{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y),da(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(uf(o,l.x,c.x,h.x,d.x),uf(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:bl,CubicBezierCurve:Aa,CubicBezierCurve3:wl,EllipseCurve:Er,LineCurve:Ra,LineCurve3:El,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Tl,SplineCurve:Ia}),Al=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Yh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pa=class extends Al{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ra(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ca(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Aa(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Er(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tr=class extends Pa{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Pa().fromJSON(s))}return this}};function Og(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=lp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Hg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],p=n[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return La(r,a,e,o,l,c,0),a}function lp(n,t,e,i,s){let r;if(s===jg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=df(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=df(a/i|0,n[a],n[a+1],r);return r&&Ar(r,r.next)&&(Na(r),r=r.next),r}function Ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function La(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Yg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?zg(n,i,s,r):Bg(n)){t.push(l.i,n.i,c.i),Na(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=kg(Ps(n),t),La(n,t,e,i,s,r,2)):a===2&&Gg(n,t,e,i,s,r):La(Ps(n),t,e,i,s,r,1);break}}}function Bg(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ua(s,o,r,l,a,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),g=Zh(f,p,t,e,i),x=Zh(v,m,t,e,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=g&&y&&y.z<=x;){if(S.x>=f&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ua(o,h,l,d,c,u,S.x,S.y)&&Ne(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ua(o,h,l,d,c,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ua(o,h,l,d,c,u,S.x,S.y)&&Ne(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ua(o,h,l,d,c,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function kg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ar(i,s)&&hp(i,e,e.next,s)&&Da(i,s)&&Da(s,i)&&(t.push(i.i,e.i,s.i),Na(e),Na(e.next),e=n=s),e=e.next}while(e!==n);return Ps(e)}function Gg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$g(a,o)){let l=up(a,o);a=Ps(a,a.next),l=Ps(l,l.next),La(a,t,e,i,s,r,0),La(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Hg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=lp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Jg(c))}s.sort(Vg);for(let r=0;r<s.length;r++)e=Wg(s[r],e);return e}function Vg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wg(n,t){let e=Xg(n,t);if(!e)return t;let i=up(e,n);return Ps(i,i.next),Ps(e,e.next)}function Xg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ar(n,e))return e;do{if(Ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&cp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Da(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&qg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function qg(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function Yg(n,t,e,i){let s=n;do s.z===0&&(s.z=Zh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zg(s)}function Zg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Zh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Jg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ua(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&cp(n,t,e,i,s,r,a,o)}function $g(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Kg(n,t)&&(Da(n,t)&&Da(t,n)&&Qg(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||Ar(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ar(n,t){return n.x===t.x&&n.y===t.y}function hp(n,t,e,i){let s=jo(Ne(n,t,e)),r=jo(Ne(n,t,i)),a=jo(Ne(e,i,n)),o=jo(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Qo(n,e,t)||r===0&&Qo(n,i,t)||a===0&&Qo(e,n,i)||o===0&&Qo(e,t,i))}function Qo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jo(n){return n>0?1:n<0?-1:0}function Kg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Da(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function Qg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function up(n,t){let e=Jh(n.i,n.x,n.y),i=Jh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function df(n,t,e,i){let s=Jh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var $h=class{static triangulate(t,e,i=2){return Og(t,e,i)}},Ts=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ff(t),pf(i,t);let a=t.length;e.forEach(ff);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,pf(i,e[l]);let o=$h.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ff(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ua=class n extends Ee{constructor(t=new Tr([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:t0,S,y=!1,R,b,_,E;if(g){S=g.getSpacedPoints(h),y=!0,u=!1;let lt=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,lt),b=new U,_=new U,E=new U}u||(m=0,f=0,p=0,v=0);let P=o.extractPoints(c),C=P.shape,D=P.holes;!Ts.isClockWise(C)&&(C=C.reverse());for(let lt=0,bt=D.length;lt<bt;lt++){let xt=D[lt];Ts.isClockWise(xt)&&(D[lt]=xt.reverse())}function L(lt){let xt=10000000000000001e-36,Dt=lt[0];for(let Et=1;Et<=lt.length;Et++){let Qt=Et%lt.length,Bt=lt[Qt],se=Bt.x-Dt.x,ue=Bt.y-Dt.y,W=se*se+ue*ue,T=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Dt.x),Math.abs(Dt.y)),$=xt*T*T;if(W<=$){lt.splice(Qt,1),Et--;continue}Dt=Bt}}L(C),D.forEach(L);let G=D.length,B=C;for(let lt=0;lt<G;lt++){let bt=D[lt];C=C.concat(bt)}function X(lt,bt,xt){return bt||qt("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(bt,xt)}let k=C.length;function st(lt,bt,xt){let Dt,Et,Qt,Bt=lt.x-bt.x,se=lt.y-bt.y,ue=xt.x-lt.x,W=xt.y-lt.y,T=Bt*Bt+se*se,$=Bt*W-se*ue;if(Math.abs($)>Number.EPSILON){let Y=Math.sqrt(T),it=Math.sqrt(ue*ue+W*W),O=bt.x-se/Y,Q=bt.y+Bt/Y,ct=xt.x-W/it,ot=xt.y+ue/it,A=((ct-O)*W-(ot-Q)*ue)/(Bt*W-se*ue);Dt=O+Bt*A-lt.x,Et=Q+se*A-lt.y;let M=Dt*Dt+Et*Et;if(M<=2)return new _t(Dt,Et);Qt=Math.sqrt(M/2)}else{let Y=!1;Bt>Number.EPSILON?ue>Number.EPSILON&&(Y=!0):Bt<-Number.EPSILON?ue<-Number.EPSILON&&(Y=!0):Math.sign(se)===Math.sign(W)&&(Y=!0),Y?(Dt=-se,Et=Bt,Qt=Math.sqrt(T)):(Dt=Bt,Et=se,Qt=Math.sqrt(T/2))}return new _t(Dt/Qt,Et/Qt)}let J=[];for(let lt=0,bt=B.length,xt=bt-1,Dt=lt+1;lt<bt;lt++,xt++,Dt++)xt===bt&&(xt=0),Dt===bt&&(Dt=0),J[lt]=st(B[lt],B[xt],B[Dt]);let q=[],vt,St=J.concat();for(let lt=0,bt=G;lt<bt;lt++){let xt=D[lt];vt=[];for(let Dt=0,Et=xt.length,Qt=Et-1,Bt=Dt+1;Dt<Et;Dt++,Qt++,Bt++)Qt===Et&&(Qt=0),Bt===Et&&(Bt=0),vt[Dt]=st(xt[Dt],xt[Qt],xt[Bt]);q.push(vt),St=St.concat(vt)}let Ft;if(m===0)Ft=Ts.triangulateShape(B,D);else{let lt=[],bt=[];for(let xt=0;xt<m;xt++){let Dt=xt/m,Et=f*Math.cos(Dt*Math.PI/2),Qt=p*Math.sin(Dt*Math.PI/2)+v;for(let Bt=0,se=B.length;Bt<se;Bt++){let ue=X(B[Bt],J[Bt],Qt);Vt(ue.x,ue.y,-Et),Dt===0&&lt.push(ue)}for(let Bt=0,se=G;Bt<se;Bt++){let ue=D[Bt];vt=q[Bt];let W=[];for(let T=0,$=ue.length;T<$;T++){let Y=X(ue[T],vt[T],Qt);Vt(Y.x,Y.y,-Et),Dt===0&&W.push(Y)}Dt===0&&bt.push(W)}}Ft=Ts.triangulateShape(lt,bt)}let tt=Ft.length,Tt=p+v;for(let lt=0;lt<k;lt++){let bt=u?X(C[lt],St[lt],Tt):C[lt];y?(_.copy(R.normals[0]).multiplyScalar(bt.x),b.copy(R.binormals[0]).multiplyScalar(bt.y),E.copy(S[0]).add(_).add(b),Vt(E.x,E.y,E.z)):Vt(bt.x,bt.y,0)}for(let lt=1;lt<=h;lt++)for(let bt=0;bt<k;bt++){let xt=u?X(C[bt],St[bt],Tt):C[bt];y?(_.copy(R.normals[lt]).multiplyScalar(xt.x),b.copy(R.binormals[lt]).multiplyScalar(xt.y),E.copy(S[lt]).add(_).add(b),Vt(E.x,E.y,E.z)):Vt(xt.x,xt.y,d/h*lt)}for(let lt=m-1;lt>=0;lt--){let bt=lt/m,xt=f*Math.cos(bt*Math.PI/2),Dt=p*Math.sin(bt*Math.PI/2)+v;for(let Et=0,Qt=B.length;Et<Qt;Et++){let Bt=X(B[Et],J[Et],Dt);Vt(Bt.x,Bt.y,d+xt)}for(let Et=0,Qt=D.length;Et<Qt;Et++){let Bt=D[Et];vt=q[Et];for(let se=0,ue=Bt.length;se<ue;se++){let W=X(Bt[se],vt[se],Dt);y?Vt(W.x,W.y+S[h-1].y,S[h-1].x+xt):Vt(W.x,W.y,d+xt)}}}Lt(),kt();function Lt(){let lt=s.length/3;if(u){let bt=0,xt=k*bt;for(let Dt=0;Dt<tt;Dt++){let Et=Ft[Dt];Me(Et[2]+xt,Et[1]+xt,Et[0]+xt)}bt=h+m*2,xt=k*bt;for(let Dt=0;Dt<tt;Dt++){let Et=Ft[Dt];Me(Et[0]+xt,Et[1]+xt,Et[2]+xt)}}else{for(let bt=0;bt<tt;bt++){let xt=Ft[bt];Me(xt[2],xt[1],xt[0])}for(let bt=0;bt<tt;bt++){let xt=Ft[bt];Me(xt[0]+k*h,xt[1]+k*h,xt[2]+k*h)}}i.addGroup(lt,s.length/3-lt,0)}function kt(){let lt=s.length/3,bt=0;wt(B,bt),bt+=B.length;for(let xt=0,Dt=D.length;xt<Dt;xt++){let Et=D[xt];wt(Et,bt),bt+=Et.length}i.addGroup(lt,s.length/3-lt,1)}function wt(lt,bt){let xt=lt.length;for(;--xt>=0;){let Dt=xt,Et=xt-1;Et<0&&(Et=lt.length-1);for(let Qt=0,Bt=h+m*2;Qt<Bt;Qt++){let se=k*Qt,ue=k*(Qt+1),W=bt+Dt+se,T=bt+Et+se,$=bt+Et+ue,Y=bt+Dt+ue;Ht(W,T,$,Y)}}}function Vt(lt,bt,xt){l.push(lt),l.push(bt),l.push(xt)}function Me(lt,bt,xt){Kt(lt),Kt(bt),Kt(xt);let Dt=s.length/3,Et=x.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);he(Et[0]),he(Et[1]),he(Et[2])}function Ht(lt,bt,xt,Dt){Kt(lt),Kt(bt),Kt(Dt),Kt(bt),Kt(xt),Kt(Dt);let Et=s.length/3,Qt=x.generateSideWallUV(i,s,Et-6,Et-3,Et-2,Et-1);he(Qt[0]),he(Qt[1]),he(Qt[3]),he(Qt[1]),he(Qt[2]),he(Qt[3])}function Kt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function he(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return e0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yh[s.type]().fromJSON(s)),new n(i,t.options)}},t0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,a),new _t(o,l),new _t(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _t(a,1-l),new _t(c,1-d),new _t(u,1-p),new _t(v,1-g)]:[new _t(o,1-l),new _t(h,1-d),new _t(f,1-p),new _t(m,1-g)]}};function e0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fa=class n extends Ml{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var zn=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let S=0;S<c;S++){let y=S*d-r;p.push(y,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let S=x+c*g,y=x+c*(g+1),R=x+1+c*(g+1),b=x+1+c*g;f.push(S,y,b),f.push(y,R,b)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Rr=class n extends Ee{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new U,p=new _t;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,S=x,y=x+i+1,R=x+i+2,b=x+1;o.push(S,y,b),o.push(y,R,b)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(mf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function cn(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let s in i)t[s]=i[s]}return t}function mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function n0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Cu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var dp={clone:Os,merge:cn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=n0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rl=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xe=class extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cl=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wh:r=t,o=2*e-i;break;case Xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:a=t,l=2*i-e;break;case Xh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+x*a[c+R]+S*a[l+R]+y*a[d+R];return r}},Ll=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Dl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nl=class extends is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*u+p*2,x=d[g],S=d[g+1],y=t*u+p*2,R=h[y],b=h[y+1],_=a0(i,e,x,R,s);r[p]=fp(_,v,S,b,m)}return r}};function fp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function r0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function a0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=fp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=r0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),tl(t.settings)&&(i.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case Hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;tl(this.settings)&&(gf(this.settings.inTangents,t),gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;tl(this.settings)&&(_f(this.settings.inTangents,t),_f(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&cg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function _f(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=pl;var ss=class extends Dn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=pa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)fi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Dn{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=pa;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new zl,kl=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Gh=new we,xf=new U,vf=new U,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},el=new U,nl=new fi,li=new U,za=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(el,nl,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new U,yf=new _t,Mf=new _t,Mn=class extends za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,yf,Mf),e.subVectors(Mf,yf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ph*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kh=class extends Ba{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends Cr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Bi=class extends za{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qh=class extends Ba{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ga=class extends Cr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ur=-90,dr=1,Ir=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(ur,dr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(ur,dr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(ur,dr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Gl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Iu="\\[\\]\\.:\\/",o0=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",l0="[^"+Iu.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Pu),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),f0=new RegExp("^"+c0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],jh=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(i)||il.includes(e.objectIndex)||il.includes(s)||il.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=jh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Lu(n,t,e,i){let s=m0(i);switch(e){case yu:return n*t;case Su:return n*t/s.components*s.byteLength;case Yl:return n*t/s.components*s.byteLength;case cs:return n*t*2/s.components*s.byteLength;case Zl:return n*t*2/s.components*s.byteLength;case Mu:return n*t*3/s.components*s.byteLength;case ni:return n*t*4/s.components*s.byteLength;case Jl:return n*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:case jl:return Math.max(n,16)*Math.max(t,8)/4;case $l:case Ql:return Math.max(n,8)*Math.max(t,8)/2;case tc:case ec:case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nc:case Ja:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yc:case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $a:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m0(n){switch(n){case Sn:case gu:return{byteLength:1,components:1};case Dr:case _u:case vn:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case ei:case Wl:case bn:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function S0(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,F0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,O0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Y0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,p_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,y_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,M_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ox=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_x=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ix=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Px=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ux=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Kx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:b0,alphahash_pars_fragment:w0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:G0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:X0,common:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:Z0,displacementmap_vertex:J0,emissivemap_fragment:$0,emissivemap_pars_fragment:K0,colorspace_fragment:Q0,colorspace_pars_fragment:j0,envmap_fragment:t_,envmap_common_pars_fragment:e_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:a_,fog_fragment:o_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:d_,lights_pars_begin:f_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:__,lights_phong_pars_fragment:x_,lights_physical_fragment:v_,lights_physical_pars_fragment:y_,lights_fragment_begin:M_,lights_fragment_maps:S_,lights_fragment_end:b_,lightprobes_pars_fragment:w_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:I_,map_particle_fragment:P_,map_particle_pars_fragment:L_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:N_,morphinstance_vertex:U_,morphcolor_vertex:F_,morphnormal_vertex:O_,morphtarget_pars_vertex:B_,morphtarget_vertex:z_,normal_fragment_begin:k_,normal_fragment_maps:G_,normal_pars_fragment:H_,normal_pars_vertex:V_,normal_vertex:W_,normalmap_pars_fragment:X_,clearcoat_normal_fragment_begin:q_,clearcoat_normal_fragment_maps:Y_,clearcoat_pars_fragment:Z_,iridescence_pars_fragment:J_,opaque_fragment:$_,packing:K_,premultiplied_alpha_fragment:Q_,project_vertex:j_,dithering_fragment:tx,dithering_pars_fragment:ex,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ax,shadowmask_pars_fragment:ox,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:_x,uv_pars_fragment:xx,uv_pars_vertex:vx,uv_vertex:yx,worldpos_vertex:Mx,background_vert:Sx,background_frag:bx,backgroundCube_vert:wx,backgroundCube_frag:Ex,cube_vert:Tx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distance_vert:Ix,distance_frag:Px,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:Ux,meshbasic_vert:Fx,meshbasic_frag:Ox,meshlambert_vert:Bx,meshlambert_frag:zx,meshmatcap_vert:kx,meshmatcap_frag:Gx,meshnormal_vert:Hx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:Yx,meshtoon_vert:Zx,meshtoon_frag:Jx,points_vert:$x,points_frag:Kx,shadow_vert:Qx,shadow_frag:jx,sprite_vert:tv,sprite_frag:ev},ja=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Ls});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=Qe),new Ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new ae(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zi||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lc(n,t,e){return new ja(n,{minFilter:Us,generateMipmaps:t,type:vn,colorSpace:ma,depthBuffer:e})}function Ur(n,t,e){return new kn({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:xn,blending:Ls,depthTest:!1,depthWrite:!1})}function mp(n){return Ur(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gp(n){return Ur(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nv=256,_p=256,iv=512,Uu=class{constructor(t){this._cubeMapGenerator=new Pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ac(6/r),16),nv),o=Math.min(2*a,_p),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Lc(a,!1,!1),i.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ac(s),_p),iv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sv(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},xi={basic:{uniforms:cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:cn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:cn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:cn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:cn([It.points,It.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:cn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:cn([It.common,It.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:cn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:cn([It.sprite,It.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:cn([It.common,It.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:cn([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};xi.physical={uniforms:cn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Cc={r:0,b:0,g:0},rv=new we,Op=new jt;Op.set(-1,0,0,0,1,0,0,0,1);function av(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===zi||_===ls||_===Va||_===Wa)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(R):b=t.get(b)}return b}function m(R){let b=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let E=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==E){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Uu(n)),_.renderTarget=p.fromTexture(b,E,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(R){let b=!1,_=v(R);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(R,b){let _=v(b);_&&_.isCubeTexture?(c===void 0&&(c=new ae(new Pn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Os(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Op),c.material.toneMapped=fe.getTransfer(_.colorSpace)!==ve,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ae(new zn(2,2),new kn({name:"BackgroundMaterial",uniforms:Os(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=fe.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,b){R.getRGB(Cc,Cu(n)),e.buffers.color.setClear(Cc.r,Cc.g,Cc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:g,addToRenderList:x,dispose:y}}function ov(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,z,L,G,B){let X=!1,k=d(D,G,L,z);r!==k&&(r=k,c(r.object)),X=f(D,G,L,B),X&&p(D,G,L,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(D,z,L,G),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,z,L,G){let B=G.wireframe===!0,X=i[z.id];X===void 0&&(X={},i[z.id]=X);let k=D.isInstancedMesh===!0?D.id:0,st=X[k];st===void 0&&(st={},X[k]=st);let J=st[L.id];J===void 0&&(J={},st[L.id]=J);let q=J[B];return q===void 0&&(q=u(l()),J[B]=q),q}function u(D){let z=[],L=[],G=[];for(let B=0;B<e;B++)z[B]=0,L[B]=0,G[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:G,object:D,attributes:{},index:null}}function f(D,z,L,G){let B=r.attributes,X=z.attributes,k=0,st=L.getAttributes();for(let J in st)if(st[J].location>=0){let vt=B[J],St=X[J];if(St===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),vt===void 0||vt.attribute!==St||St&&vt.data!==St.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function p(D,z,L,G){let B={},X=z.attributes,k=0,st=L.getAttributes();for(let J in st)if(st[J].location>=0){let vt=X[J];vt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor));let St={};St.attribute=vt,vt&&vt.data&&(St.data=vt.data),B[J]=St,k++}r.attributes=B,r.attributesNum=k,r.index=G}function v(){let D=r.newAttributes;for(let z=0,L=D.length;z<L;z++)D[z]=0}function m(D){g(D,0)}function g(D,z){let L=r.newAttributes,G=r.enabledAttributes,B=r.attributeDivisors;L[D]=1,G[D]===0&&(n.enableVertexAttribArray(D),G[D]=1),B[D]!==z&&(n.vertexAttribDivisor(D,z),B[D]=z)}function x(){let D=r.newAttributes,z=r.enabledAttributes;for(let L=0,G=z.length;L<G;L++)z[L]!==D[L]&&(n.disableVertexAttribArray(L),z[L]=0)}function S(D,z,L,G,B,X,k){k===!0?n.vertexAttribIPointer(D,z,L,B,X):n.vertexAttribPointer(D,z,L,G,B,X)}function y(D,z,L,G){v();let B=G.attributes,X=L.getAttributes(),k=z.defaultAttributeValues;for(let st in X){let J=X[st];if(J.location>=0){let q=B[st];if(q===void 0&&(st==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),st==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){let vt=q.normalized,St=q.itemSize,Ft=t.get(q);if(Ft===void 0)continue;let tt=Ft.buffer,Tt=Ft.type,Lt=Ft.bytesPerElement,kt=Tt===n.INT||Tt===n.UNSIGNED_INT||q.gpuType===Wl;if(q.isInterleavedBufferAttribute){let wt=q.data,Vt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Me=q.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Ht=0;Ht<J.locationSize;Ht++)g(J.location+Ht,wt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Ht=0;Ht<J.locationSize;Ht++)m(J.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Ht=0;Ht<J.locationSize;Ht++)S(J.location+Ht,St/J.locationSize,Tt,vt,Vt*Lt,(Me+St/J.locationSize*Ht)*Lt,kt)}else{if(q.isInstancedBufferAttribute){for(let wt=0;wt<J.locationSize;wt++)g(J.location+wt,q.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let wt=0;wt<J.locationSize;wt++)m(J.location+wt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let wt=0;wt<J.locationSize;wt++)S(J.location+wt,St/J.locationSize,Tt,vt,St*Lt,St/J.locationSize*wt*Lt,kt)}}else if(k!==void 0){let vt=k[st];if(vt!==void 0)switch(vt.length){case 2:n.vertexAttrib2fv(J.location,vt);break;case 3:n.vertexAttrib3fv(J.location,vt);break;case 4:n.vertexAttrib4fv(J.location,vt);break;default:n.vertexAttrib1fv(J.location,vt)}}}}x()}function R(){P();for(let D in i){let z=i[D];for(let L in z){let G=z[L];for(let B in G){let X=G[B];for(let k in X)h(X[k].object),delete X[k];delete G[B]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let z=i[D.id];for(let L in z){let G=z[L];for(let B in G){let X=G[B];for(let k in X)h(X[k].object),delete X[k];delete G[B]}}delete i[D.id]}function _(D){for(let z in i){let L=i[z];for(let G in L){let B=L[G];if(B[D.id]===void 0)continue;let X=B[D.id];for(let k in X)h(X[k].object),delete X[k];delete B[D.id]}}}function E(D){for(let z in i){let L=i[z],G=D.isInstancedMesh===!0?D.id:0,B=L[G];if(B!==void 0){for(let X in B){let k=B[X];for(let st in k)h(k[st].object),delete k[st];delete B[X]}delete L[G],Object.keys(L).length===0&&delete i[z]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function lv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ni&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Sn&&_!==bn&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:R,samples:b}}function hv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ti,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,S=x*4,y=g.clippingState||null;l.value=y,y=h(p,u,S,f);for(let R=0;R!==S;++R)y[R]=e[R];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=f;S!==v;++S,y+=4)a.copy(d[S]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var xp=256,uv=3,dv=20,Bp=256,zp=16,fv=3,pv=new U,mv=new te,Dc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=pv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(mv));let m=new Ir(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xp,Ac(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===ls?this._setSize(t.image.length===0?xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Lc(t,!1,!1),i=Math.log2(t)-uv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gv(),this._integrationMaterial=_v());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-fv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function gv(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _v(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xv(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Va||f===Wa)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new ja(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Va||f===Wa,v=f===zi||f===ls;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Dc(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Dc(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Va?u.mapping=zi:f===Wa&&(u.mapping=ls),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function yv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hi("WebGLRenderer: "+i+" extension not supported."),s}}}function Mv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,S=m.count>=65535?Mr:yr,y=new S(Math.ceil(x/3)*6,1),R=y.array;if(v!==null){let _=v.array;g=v.version;for(let E=0,P=0;E<x;E+=3){let C=_[E+0],D=_[E+1],z=_[E+2];R[P++]=C,R[P++]=D,R[P++]=D,R[P++]=z,R[P++]=z,R[P++]=C}}else{g=m.version;for(let _=0,E=0;_<x;_+=3){let P=_+0,C=_+1,D=_+2;R[E++]=P,R[E++]=C,R[E++]=C,R[E++]=D,R[E++]=D,R[E++]=P}}y.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Sv(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wv(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*R*4*d),_=new va(b,y,R,d);_.type=bn,_.needsUpdate=!0;let E=S*4;for(let C=0;C<d;C++){let D=m[C],z=g[C],L=x[C],G=y*R*4*C;for(let B=0;B<D.count;B++){let X=B*E;f===!0&&(s.fromBufferAttribute(D,B),b[G+X+0]=s.x,b[G+X+1]=s.y,b[G+X+2]=s.z,b[G+X+3]=0),p===!0&&(s.fromBufferAttribute(z,B),b[G+X+4]=s.x,b[G+X+5]=s.y,b[G+X+6]=s.z,b[G+X+7]=0),v===!0&&(s.fromBufferAttribute(L,B),b[G+X+8]=s.x,b[G+X+9]=s.y,b[G+X+10]=s.z,b[G+X+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new _t(y,R)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Ev(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tv={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function Av(n,t,e,i,s,r){let a=new je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let d=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,d),f=new Bi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,S=[],y=!1,R=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let E=0;E<S.length;E++){let P=S[E];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,E=a.height;S.length>0&&o===null&&(o=new je(_,E,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new je(_,E,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Oi(_,E),r===!0&&(c.format=gi,c.type=Fs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<S.length;C++){let D=S[C];D.setSize&&D.setSize(_,E),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Gn&&S.length===0)return!1;if(x=_,_!==null){let E=_.width,P=_.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Gn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),E=(_-R)/1e3;R=_;let P=a,C=o;for(let D=0;D<S.length;D++){let z=S[D];z.enabled!==!1&&(z.render(b,C,P,E),z.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},fe.getTransfer(p)===ve&&(d.defines.SRGB_TRANSFER="");let D=Tv[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(x),b.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var kp=new gn,Gp=new Oi(1,1),Hp=new Ea(1),Vp=new va,Wp=new xl,Xp=new wa,vp=[],yp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),bp=new Float32Array(4);function Fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uc(n,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),Ye(e,i)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Sp.set(i),n.uniformMatrix3fv(this.addr,!1,Sp),Ye(e,i)}}function Nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Mp.set(i),n.uniformMatrix4fv(this.addr,!1,Mp),Ye(e,i)}}function Uv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Fc(n){return n.version===0&&(n.compareFunction=Eu,n.needsUpdate=!0),n}function Vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fc(Gp):r=kp,e.setTexture2D(t||r,s)}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wp,s)}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fc(Hp):r=Xp,e.setTextureCube(t||r,s)}function qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vp,s)}function Yv(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Gv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(n,t){n.uniform1fv(this.addr,t)}function Jv(n,t){let e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function $v(n,t){let e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function Kv(n,t){let e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function Qv(n,t){let e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jv(n,t){let e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ty(n,t){let e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ey(n,t){n.uniform1iv(this.addr,t)}function ny(n,t){n.uniform2iv(this.addr,t)}function iy(n,t){n.uniform3iv(this.addr,t)}function sy(n,t){n.uniform4iv(this.addr,t)}function ry(n,t){n.uniform1uiv(this.addr,t)}function ay(n,t){n.uniform2uiv(this.addr,t)}function oy(n,t){n.uniform3uiv(this.addr,t)}function ly(n,t){n.uniform4uiv(this.addr,t)}function cy(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Fc(Gp):a=kp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hy(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wp,r[a])}function uy(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Fc(Hp):a=Xp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dy(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vp,r[a])}function fy(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Kv;case 35674:return Qv;case 35675:return jv;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},Ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fy(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function wp(n,t){n.seq.push(t),n.map[t.id]=t}function py(n,t,e){let i=n.name,s=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),a=Du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wp(e,c===void 0?new Fu(o,n,t):new Ou(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Bu(o),wp(e,d)),e=d}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);py(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ep(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var my=37297,gy=0;function _y(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tp=new jt;function xy(n){fe._getMatrix(Tp,fe.workingColorSpace,n);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ap(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_y(n.getShaderSource(t),o)}else return r}function vy(n,t){let e=xy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[hu]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};function My(n,t){let e=yy[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new U;function Sy(){fe.getLuminanceCoefficients(Ic);let n=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function wy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ey(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Qa(n){return n!==""}function Rp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(n){return n.replace(Ty,Ay)}function Ay(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(Ry,Cy)}function Cy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Iy={[Ha]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Py(n){return Iy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[ls]:"ENVMAP_MODE_REFRACTION"};function Dy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ny={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function Uy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[n.combine]||"ENVMAP_BLENDING_NONE"}function Fy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Py(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dy(e),d=Uy(e),u=by(e),f=wy(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qa).join(`
`),m.length>0&&(m+=`
`)):(v=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),m=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Gn?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,vy("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),a=zu(a),a=Rp(a,e),a=Cp(a,e),o=zu(o),o=Rp(o,e),o=Cp(o,e),a=Ip(a),o=Ip(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,S=g+m+o,y=Ep(s,s.VERTEX_SHADER,x),R=Ep(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(R)||"",G=D.trim(),B=z.trim(),X=L.trim(),k=!0,st=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,R);else{let J=Ap(s,y,"vertex"),q=Ap(s,R,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+J+`
`+q)}else G!==""?Zt("WebGLProgram: Program Info Log:",G):(B===""||X==="")&&(st=!1);st&&(C.diagnostics={runnable:k,programLog:G,vertexShader:{log:B,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(R),_=new Nr(s,p),E=Ey(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,my)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=R,this}var Oy=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Gu(t),e.set(t,i)),i}},Gu=class{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}};function By(n){return n===cs||n===Ja||n===$a}function zy(n,t,e,i,s,r){let a=new ya,o=new ku,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,P,C,D,z){let L=C.fog,G=D.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||B,X),st=u[_.type],J=i.precision;_.precision!==null&&(J=i.getMaxPrecision(_.precision),J!==_.precision&&Zt("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=q!==void 0?q.length:0,St=0;G.morphAttributes.position!==void 0&&(St=1),G.morphAttributes.normal!==void 0&&(St=2),G.morphAttributes.color!==void 0&&(St=3);let Ft,tt,Tt,Lt;if(st){let Ct=xi[st];Ft=Ct.vertexShader,tt=Ct.fragmentShader}else{Ft=_.vertexShader,tt=_.fragmentShader;let Ct=o.getVertexShaderStage(_),ne=o.getFragmentShaderStage(_);o.update(_,Ct,ne),Tt=Ct.id,Lt=ne.id}let kt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Vt=D.isInstancedMesh===!0,Me=D.isBatchedMesh===!0,Ht=!!_.map,Kt=!!_.matcap,he=!!k,lt=he&&k.isPMREMTexture===!0,bt=!!_.aoMap,xt=!!_.lightMap,Dt=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,Qt=!!_.displacementMap,Bt=!!_.emissiveMap,se=!!_.metalnessMap,ue=!!_.roughnessMap,W=_.anisotropy>0,T=_.clearcoat>0,$=_.diffuseRoughness>0,Y=_.dispersion>0,it=_.retroreflectivity>0,O=_.iridescence>0,Q=_.sheen>0,ct=_.transmission>0,ot=W&&!!_.anisotropyMap,A=T&&!!_.clearcoatMap,M=T&&!!_.clearcoatNormalMap,F=T&&!!_.clearcoatRoughnessMap,rt=$&&!!_.diffuseRoughnessMap,j=O&&!!_.iridescenceMap,ut=O&&!!_.iridescenceThicknessMap,ht=Q&&!!_.sheenColorMap,Z=Q&&!!_.sheenRoughnessMap,et=!!_.specularMap,gt=!!_.specularColorMap,Mt=!!_.specularIntensityMap,I=ct&&!!_.transmissionMap,nt=ct&&!!_.thicknessMap,at=!!_.gradientMap,pt=!!_.alphaMap,mt=_.alphaTest>0,yt=!!_.alphaHash,Wt=!!_.extensions,dt=Gn;_.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let ee=lt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,zt={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:tt,defines:_.defines,customVertexShaderID:Tt,customFragmentShaderID:Lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:Me,batchingColor:Me&&D._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&D.instanceColor!==null,instancingMorph:Vt&&D.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ht,matcap:Kt,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:lt,envMapMaxLod:lt?ee.length-1:null,envMapSize:lt?ee[0].width:null,aoMap:bt,lightMap:xt,bumpMap:Dt,normalMap:Et,displacementMap:Qt,emissiveMap:Bt,normalMapObjectSpace:Et&&_.normalMapType===Yf,normalMapTangentSpace:Et&&_.normalMapType===Tc,packedNormalMap:Et&&_.normalMapType===Tc&&By(_.normalMap.format),metalnessMap:se,roughnessMap:ue,anisotropy:W,anisotropyMap:ot,clearcoat:T,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:$,diffuseRoughnessMap:rt,dispersion:Y,retroreflection:it,iridescence:O,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:Q,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:et,specularColorMap:gt,specularIntensityMap:Mt,transmission:ct,transmissionMap:I,thicknessMap:nt,gradientMap:at,opaque:_.transparent===!1&&_.blending===Lr&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:yt,combine:_.combine,mapUv:Ht&&f(_.map.channel),aoMapUv:bt&&f(_.aoMap.channel),lightMapUv:xt&&f(_.lightMap.channel),bumpMapUv:Dt&&f(_.bumpMap.channel),normalMapUv:Et&&f(_.normalMap.channel),displacementMapUv:Qt&&f(_.displacementMap.channel),emissiveMapUv:Bt&&f(_.emissiveMap.channel),metalnessMapUv:se&&f(_.metalnessMap.channel),roughnessMapUv:ue&&f(_.roughnessMap.channel),anisotropyMapUv:ot&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:et&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:Mt&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:nt&&f(_.thicknessMap.channel),alphaMapUv:pt&&f(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||W),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Ht||pt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:St,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:Ht&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)E.push(P),E.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let E=u[_.type],P;if(E){let C=xi[E];P=dp.clone(C.uniforms)}else P=_.uniforms;return P}function S(_,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new Fy(n,E,_,s),c.push(P),h.set(E,P)),P}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:b}}function ky(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Gy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function l(u,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let S=o(u,f,p,v,m,g);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(u,f,p,v,m,g){let x=o(u,f,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||Gy),i.length>1&&i.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Hy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Dp,n.set(i,[a])):s>=r.length?(a=new Dp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new te};break;case"SpotLight":e={position:new U,direction:new U,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Wy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xy=0;function qy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Yy(n){let t=new Vy,e=Wy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new we,a=new we;function o(c){let h=0,d=0,u=0,f=0,p=0,v=0,m=0,g=0,x=0,S=0,y=0,R=0,b=0,_=0,E=0,P=0;c.sort(qy);for(let D=0,z=c.length;D<z;D++){let L=c[D],G=L.color,B=L.intensity,X=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cs?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*B,d+=G.g*B,u+=G.b*B;else if(L.isSunLight){let st=t.get(L);if(st.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,q=e.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=k;let vt=J.getViewportCount();for(let St=0;St<vt;St++)i.sunShadowMatrix[v+St]=J.getMatrix(St),i.sunShadowCascade[v+St]=J._cascadeData[St];v+=vt,p++}i.sun[f]=st,f++}else if(L.isDirectionalLight){let st=t.get(L);if(st.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,q=e.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=L.shadow.matrix,R++}i.directional[m]=st,m++}else if(L.isSpotLight){let st=t.get(L);st.position.setFromMatrixPosition(L.matrixWorld),st.color.copy(G).multiplyScalar(B),st.distance=X,st.coneCos=Math.cos(L.angle),st.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),st.decay=L.decay,i.spot[x]=st;let J=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,J.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[x]=J.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=k,_++}x++}else if(L.isRectAreaLight){let st=t.get(L);st.color.copy(G).multiplyScalar(B),st.halfWidth.set(L.width*.5,0,0),st.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=st,S++}else if(L.isPointLight){let st=t.get(L);if(st.color.copy(L.color).multiplyScalar(L.intensity),st.distance=L.distance,st.decay=L.decay,L.castShadow){let J=L.shadow,q=e.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=L.shadow.matrix,b++}i.point[g]=st,g++}else if(L.isHemisphereLight){let st=t.get(L);st.skyColor.copy(L.color).multiplyScalar(B),st.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[y]=st,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==R||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=S,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=R,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=E,i.version=Xy++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(y.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Np(n){let t=new Yy(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Np(n),t.set(s,[o])):r>=a.length?(o=new Np(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ky=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Qy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Up=new we,Ka=new U,Nu=new U;function jy(n,t,e){let i=new es,s=new _t,r=new _t,a=new ye,o=new Cl,l=new Il,c={},h=e.maxTextureSize,d={[os]:xn,[xn]:os,[ln]:ln},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Jy,fragmentShader:$y}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let g=this.type;this.render=function(b,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===wf&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ls),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(B=>B.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,B=b.length;G<B;G++){let X=b[G],k=X.shadow;if(k===void 0){Zt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let st=k.getFrameExtents();s.multiply(st),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,k.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=J,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Pr){if(X.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new je(s.x,s.y,{format:cs,type:vn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Oi(s.x,s.y,bn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=ui,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xe,k.map.depthTexture.magFilter=xe}else X.isPointLight?(k.map=new ja(s.x),k.map.depthTexture=new Ea(s.x,ei)):(k.map=new je(s.x,s.y),k.map.depthTexture=new Oi(s.x,s.y,ei)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=ui,this.type===Ha?(k.map.depthTexture.compareFunction=J?wu:bu,k.map.depthTexture.minFilter=Qe,k.map.depthTexture.magFilter=Qe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xe,k.map.depthTexture.magFilter=xe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,E);let vt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let St=0;St<q;St++){let Ft=k.getCamera(St);if(X.isPointLight){let tt=k.camera,Tt=k.matrix,Lt=X.distance||tt.far;Lt!==tt.far&&(tt.far=Lt,tt.updateProjectionMatrix()),Ka.setFromMatrixPosition(X.matrixWorld),tt.position.copy(Ka),Nu.copy(tt.position),Nu.add(Ky[St]),tt.up.copy(Qy[St]),tt.lookAt(Nu),tt.updateMatrixWorld(),Tt.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Up.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Up,tt.coordinateSystem,tt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,St),n.clear();else{St===0&&(n.setRenderTarget(k.map),n.clear());let tt=k.getViewport(St);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),z.viewport(a)}i=k.getFrustum(St),y(_,E,Ft,X,vt,this.type)}k.isPointLightShadow!==!0&&this.type===Pr&&x(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,D)};function x(b,_){let E=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new je(s.x,s.y,{format:cs,type:vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,E,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,E,f,v,null)}function S(b,_,E,P){let C=null,D=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=C.uuid,L=_.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let B=G[L];B===void 0&&(B=C.clone(),G[L]=B,_.addEventListener("dispose",R)),C=B}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Pr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=n.properties.get(C);z.light=E}return C}function y(b,_,E,P,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Pr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let G=t.update(b),B=b.material;if(Array.isArray(B)){let X=G.groups;for(let k=0,st=X.length;k<st;k++){let J=X[k],q=B[J.materialIndex];if(q&&q.visible){let vt=S(b,q,P,D);b.onBeforeShadow(n,b,_,E,G,vt,J),n.renderBufferDirect(E,null,G,vt,b,J),b.onAfterShadow(n,b,_,E,G,vt,J)}}}else if(B.visible){let X=S(b,B,P,D);b.onBeforeShadow(n,b,_,E,G,X,null),n.renderBufferDirect(E,null,G,X,b,null),b.onAfterShadow(n,b,_,E,G,X,null)}}let L=b.children;for(let G=0,B=L.length;G<B;G++)y(L[G],_,E,P,C,D)}function R(b){b.target.removeEventListener("dispose",R);for(let E in c){let P=c[E],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function tM(n,t){function e(){let I=!1,nt=new ye,at=null,pt=new ye(0,0,0,0);return{setMask:function(mt){at!==mt&&!I&&(n.colorMask(mt,mt,mt,mt),at=mt)},setLocked:function(mt){I=mt},setClear:function(mt,yt,Wt,dt,ee){ee===!0&&(mt*=dt,yt*=dt,Wt*=dt),nt.set(mt,yt,Wt,dt),pt.equals(nt)===!1&&(n.clearColor(mt,yt,Wt,dt),pt.copy(nt))},reset:function(){I=!1,at=null,pt.set(-1,0,0,0)}}}function i(){let I=!1,nt=!1,at=null,pt=null,mt=null;return{setReversed:function(yt){if(nt!==yt){let Wt=t.get("EXT_clip_control");yt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),nt=yt;let dt=mt;mt=null,this.setClear(dt)}},getReversed:function(){return nt},setTest:function(yt){yt?wt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(yt){at!==yt&&!I&&(n.depthMask(yt),at=yt)},setFunc:function(yt){if(nt&&(yt=ip[yt]),pt!==yt){switch(yt){case al:n.depthFunc(n.NEVER);break;case ol:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=yt}},setLocked:function(yt){I=yt},setClear:function(yt){mt!==yt&&(mt=yt,nt&&(yt=1-yt),n.clearDepth(yt))},reset:function(){I=!1,at=null,pt=null,mt=null,nt=!1}}}function s(){let I=!1,nt=null,at=null,pt=null,mt=null,yt=null,Wt=null,dt=null,ee=null;return{setTest:function(zt){I||(zt?wt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(zt){nt!==zt&&!I&&(n.stencilMask(zt),nt=zt)},setFunc:function(zt,Ct,ne){(at!==zt||pt!==Ct||mt!==ne)&&(n.stencilFunc(zt,Ct,ne),at=zt,pt=Ct,mt=ne)},setOp:function(zt,Ct,ne){(yt!==zt||Wt!==Ct||dt!==ne)&&(n.stencilOp(zt,Ct,ne),yt=zt,Wt=Ct,dt=ne)},setLocked:function(zt){I=zt},setClear:function(zt){ee!==zt&&(n.clearStencil(zt),ee=zt)},reset:function(){I=!1,nt=null,at=null,pt=null,mt=null,yt=null,Wt=null,dt=null,ee=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,R=null,b=null,_=null,E=new te(0,0,0),P=0,C=!1,D=null,z=null,L=null,G=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=st>=2);let q=null,vt={},St=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),tt=new ye().fromArray(St),Tt=new ye().fromArray(Ft);function Lt(I,nt,at,pt){let mt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(I,yt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<at;Wt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(nt+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return yt}let kt={};kt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(n.DEPTH_TEST),a.setFunc(pr),Et(!1),Qt(eu),wt(n.CULL_FACE),xt(Ls);function wt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Vt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Me(I,nt){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===nt&&u[n.READ_FRAMEBUFFER]===nt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,nt),u[n.DRAW_FRAMEBUFFER]=nt,u[n.READ_FRAMEBUFFER]=nt,!0):u[I]===nt?!1:(n.bindFramebuffer(I,nt),u[I]=nt,!0)}function Ht(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function Kt(I,nt){let at=p,pt=!1;if(I){at=f.get(nt),at===void 0&&(at=[],f.set(nt,at));let mt=I.textures;if(at.length!==mt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Wt=mt.length;yt<Wt;yt++)at[yt]=n.COLOR_ATTACHMENT0+yt;at.length=mt.length,pt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,pt=!0);pt&&n.drawBuffers(at)}function he(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let lt={[Ns]:n.FUNC_ADD,[Tf]:n.FUNC_SUBTRACT,[Af]:n.FUNC_REVERSE_SUBTRACT};lt[Rf]=n.MIN,lt[Cf]=n.MAX;let bt={[If]:n.ZERO,[Pf]:n.ONE,[Lf]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[Bf]:n.SRC_ALPHA_SATURATE,[Ff]:n.DST_COLOR,[Nf]:n.DST_ALPHA,[Df]:n.ONE_MINUS_SRC_COLOR,[au]:n.ONE_MINUS_SRC_ALPHA,[Of]:n.ONE_MINUS_DST_COLOR,[Uf]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[kf]:n.ONE_MINUS_CONSTANT_COLOR,[Gf]:n.CONSTANT_ALPHA,[Hf]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(I,nt,at,pt,mt,yt,Wt,dt,ee,zt){if(I===Ls){m===!0&&(Vt(n.BLEND),m=!1);return}if(m===!1&&(wt(n.BLEND),m=!0),I!==Ef){if(I!==g||zt!==C){if((x!==Ns||R!==Ns)&&(n.blendEquation(n.FUNC_ADD),x=Ns,R=Ns),zt)switch(I){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",I);break}S=null,y=null,b=null,_=null,E.set(0,0,0),P=0,g=I,C=zt}return}mt=mt||nt,yt=yt||at,Wt=Wt||pt,(nt!==x||mt!==R)&&(n.blendEquationSeparate(lt[nt],lt[mt]),x=nt,R=mt),(at!==S||pt!==y||yt!==b||Wt!==_)&&(n.blendFuncSeparate(bt[at],bt[pt],bt[yt],bt[Wt]),S=at,y=pt,b=yt,_=Wt),(dt.equals(E)===!1||ee!==P)&&(n.blendColor(dt.r,dt.g,dt.b,ee),E.copy(dt),P=ee),g=I,C=!1}function Dt(I,nt){I.side===ln?Vt(n.CULL_FACE):wt(n.CULL_FACE);let at=I.side===xn;nt&&(at=!at),Et(at),I.blending===Lr&&I.transparent===!1?xt(Ls):xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pt=I.stencilWrite;o.setTest(pt),pt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function Qt(I){I!==Sf?(wt(n.CULL_FACE),I!==z&&(I===eu?n.cullFace(n.BACK):I===bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),z=I}function Bt(I){I!==L&&(k&&n.lineWidth(I),L=I)}function se(I,nt,at){I?(wt(n.POLYGON_OFFSET_FILL),(G!==nt||B!==at)&&(G=nt,B=at,a.getReversed()&&(nt=-nt,at=-at),n.polygonOffset(nt,at))):Vt(n.POLYGON_OFFSET_FILL)}function ue(I){I?wt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function W(I){I===void 0&&(I=n.TEXTURE0+X-1),q!==I&&(n.activeTexture(I),q=I)}function T(I,nt,at){at===void 0&&(q===null?at=n.TEXTURE0+X-1:at=q);let pt=vt[at];pt===void 0&&(pt={type:void 0,texture:void 0},vt[at]=pt),(pt.type!==I||pt.texture!==nt)&&(q!==at&&(n.activeTexture(at),q=at),n.bindTexture(I,nt||kt[I]),pt.type=I,pt.texture=nt)}function $(){let I=vt[q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Y(){try{n.compressedTexImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function O(){try{n.texSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Q(){try{n.texSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function A(){try{n.texStorage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function F(){try{n.texImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function rt(){try{n.texImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function j(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function ut(I,nt){d[I]!==nt&&(n.pixelStorei(I,nt),d[I]=nt)}function ht(I){tt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function Z(I){Tt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Tt.copy(I))}function et(I,nt){let at=c.get(nt);at===void 0&&(at=new WeakMap,c.set(nt,at));let pt=at.get(I);pt===void 0&&(pt=n.getUniformBlockIndex(nt,I.name),n.uniformBlockBinding(nt,pt,pt),at.set(I,pt))}function gt(I,nt,at){let mt=c.get(nt).get(I);l[mt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,at),l[mt]=at)}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,vt={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,R=null,b=null,_=null,E=new te(0,0,0),P=0,C=!1,D=null,z=null,L=null,G=null,B=null,tt.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Vt,bindFramebuffer:Me,getBoundFramebuffer:Ht,drawBuffers:Kt,useProgram:he,setBlending:xt,setMaterial:Dt,setFlipSided:Et,setCullFace:Qt,setLineWidth:Bt,setPolygonOffset:se,setScissorTest:ue,activeTexture:W,bindTexture:T,unbindTexture:$,compressedTexImage2D:Y,compressedTexImage3D:it,texImage2D:F,texImage3D:rt,pixelStorei:ut,getParameter:j,updateUBOMapping:et,uniformBlockBinding:gt,texStorage2D:A,texStorage3D:M,texSubImage2D:O,texSubImage3D:Q,compressedTexSubImage2D:ct,compressedTexSubImage3D:ot,scissor:ht,viewport:Z,reset:Mt}}function eM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):_a("canvas")}function x(A,M,F){let rt=1,j=ot(A);if((j.width>F||j.height>F)&&(rt=F/Math.max(j.width,j.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ut=Math.floor(rt*j.width),ht=Math.floor(rt*j.height);u===void 0&&(u=g(ut,ht));let Z=M?g(ut,ht):u;return Z.width=ut,Z.height=ht,Z.getContext("2d").drawImage(A,0,0,ut,ht),Zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+ht+")."),Z}else return"data"in A&&Zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function S(A){return A.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,M,F,rt,j,ut=!1){if(A!==null){if(n[A]!==void 0)return n[A];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;rt&&(ht=t.get("EXT_texture_norm16"),ht||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===n.RED&&(F===n.FLOAT&&(Z=n.R32F),F===n.HALF_FLOAT&&(Z=n.R16F),F===n.UNSIGNED_BYTE&&(Z=n.R8),F===n.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),F===n.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),M===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.R8UI),F===n.UNSIGNED_SHORT&&(Z=n.R16UI),F===n.UNSIGNED_INT&&(Z=n.R32UI),F===n.BYTE&&(Z=n.R8I),F===n.SHORT&&(Z=n.R16I),F===n.INT&&(Z=n.R32I)),M===n.RG&&(F===n.FLOAT&&(Z=n.RG32F),F===n.HALF_FLOAT&&(Z=n.RG16F),F===n.UNSIGNED_BYTE&&(Z=n.RG8),F===n.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),F===n.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RG8UI),F===n.UNSIGNED_SHORT&&(Z=n.RG16UI),F===n.UNSIGNED_INT&&(Z=n.RG32UI),F===n.BYTE&&(Z=n.RG8I),F===n.SHORT&&(Z=n.RG16I),F===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),F===n.UNSIGNED_INT&&(Z=n.RGB32UI),F===n.BYTE&&(Z=n.RGB8I),F===n.SHORT&&(Z=n.RGB16I),F===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),F===n.UNSIGNED_INT&&(Z=n.RGBA32UI),F===n.BYTE&&(Z=n.RGBA8I),F===n.SHORT&&(Z=n.RGBA16I),F===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(F===n.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),F===n.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){let et=ut?ga:fe.getTransfer(j);F===n.FLOAT&&(Z=n.RGBA32F),F===n.HALF_FLOAT&&(Z=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Z=et===ve?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),F===n.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,M){let F;return A?M===null||M===ei||M===Fs?F=n.DEPTH24_STENCIL8:M===bn?F=n.DEPTH32F_STENCIL8:M===Dr&&(F=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ei||M===Fs?F=n.DEPTH_COMPONENT24:M===bn?F=n.DEPTH_COMPONENT32F:M===Dr&&(F=n.DEPTH_COMPONENT16),F}function E(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==xe&&A.minFilter!==Qe?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){let M=new WeakRef(A);i.get(A).__ref=M,p.add(M),v.register(A,M,M)}function C(A){let M=i.get(A).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function D(A){L(A.target)}function z(A){G(A.target)}function L(A){A.removeEventListener("dispose",D),C(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function G(A){A.removeEventListener("dispose",z),C(A),st(A)}function B(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):L(M))}p.clear(),d.clear()}function X(A){let M=i.get(A);if(M.__webglInit===void 0)return;let F=A.source,rt=f.get(F);if(rt){let j=rt[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(A),Object.keys(rt).length===0&&f.delete(F)}i.remove(A)}function k(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let F=A.source,rt=f.get(F);delete rt[M.__cacheKey],a.memory.textures--}function st(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=A.depthTexture;if(F&&F.renderTarget===A&&L(F),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ut=0;ut<M.__webglFramebuffer[j].length;ut++)n.deleteFramebuffer(M.__webglFramebuffer[j][ut]);else n.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)n.deleteFramebuffer(M.__webglFramebuffer[j]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=A.textures;for(let j=0,ut=rt.length;j<ut;j++){let ht=i.get(rt[j]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(rt[j])}i.remove(A)}let J=0;function q(){J=0}function vt(){return J}function St(A){J=A}function Ft(){let A=J;return A>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,A}function tt(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Tt(A,M){let F=i.get(A);if(A.isVideoTexture&&Q(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let rt=A.image;if(rt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(F,A,M);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+M)}function Lt(A,M){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){xt(F,A,M);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+M)}function kt(A,M){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){xt(F,A,M);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+M)}function wt(A,M){let F=i.get(A);if(A.version>0&&F.__version!==A.version){Dt(F,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+M)}let Vt={[Ui]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[fl]:n.MIRRORED_REPEAT},Me={[xe]:n.NEAREST,[Vl]:n.NEAREST_MIPMAP_NEAREST,[mu]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[Xf]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},Ht={[Jf]:n.NEVER,[Eu]:n.ALWAYS,[$f]:n.LESS,[bu]:n.LEQUAL,[Kf]:n.EQUAL,[wu]:n.GEQUAL,[Qf]:n.GREATER,[jf]:n.NOTEQUAL};function Kt(A,M){let F=M.magFilter,rt=M.minFilter;if(M.type===bn&&M.format!==ui&&M.format!==gi&&t.has("OES_texture_float_linear")===!1&&((F!==xe||rt!==xe&&rt!==Vl)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=xe,rt=rt!==xe&&rt!==Qe&&M.mipmaps.length>0?Vl:xe),n.texParameteri(A,n.TEXTURE_WRAP_S,Vt[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Vt[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Vt[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Me[F]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Me[rt]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xe||M.minFilter!==mu&&M.minFilter!==Us||M.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function he(A,M){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),P(M));let rt=M.source,j=f.get(rt);j===void 0&&(j={},f.set(rt,j));let ut=tt(M);if(ut!==A.__cacheKey){j[ut]===void 0&&(j[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[ut].usedTimes++;let ht=j[A.__cacheKey];ht!==void 0&&(j[A.__cacheKey].usedTimes--,ht.usedTimes===0&&k(M)),A.__cacheKey=ut,A.__webglTexture=j[ut].texture}return F}function lt(A,M,F){return Math.floor(Math.floor(A/F)/M)}function bt(A,M,F,rt){let ut=A.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,F,rt,M.data);else{ut.sort((Mt,I)=>Mt.start-I.start);let ht=0;for(let Mt=1;Mt<ut.length;Mt++){let I=ut[ht],nt=ut[Mt],at=I.start+I.count,pt=lt(nt.start,M.width,4),mt=lt(I.start,M.width,4);nt.start<=at+1&&pt===mt&&lt(nt.start+nt.count-1,M.width,4)===pt?I.count=Math.max(I.count,nt.start+nt.count-I.start):(++ht,ut[ht]=nt)}ut.length=ht+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,I=ut.length;Mt<I;Mt++){let nt=ut[Mt],at=Math.floor(nt.start/4),pt=Math.ceil(nt.count/4),mt=at%M.width,yt=Math.floor(at/M.width),Wt=pt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,mt,yt,Wt,dt,F,rt,M.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function xt(A,M,F){let rt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=n.TEXTURE_3D);let j=he(A,M),ut=M.source;e.bindTexture(rt,A.__webglTexture,n.TEXTURE0+F);let ht=i.get(ut);if(ut.version!==ht.__version||j===!0){if(e.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let dt=fe.getPrimaries(fe.workingColorSpace),ee=M.colorSpace===ki?null:fe.getPrimaries(M.colorSpace),zt=M.colorSpace===ki||dt===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let et=x(M.image,!1,s.maxTextureSize);et=ct(M,et);let gt=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),I=b(M.internalFormat,gt,Mt,M.normalized,M.colorSpace,M.isVideoTexture);Kt(rt,M);let nt,at=M.mipmaps,pt=M.isVideoTexture!==!0,mt=ht.__version===void 0||j===!0,yt=ut.dataReady,Wt=E(M,et);if(M.isDepthTexture)I=_(M.format===gi,M.type),mt&&(pt?e.texStorage2D(n.TEXTURE_2D,1,I,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,I,et.width,et.height,0,gt,Mt,null));else if(M.isDataTexture)if(at.length>0){pt&&mt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,at[0].width,at[0].height);for(let dt=0,ee=at.length;dt<ee;dt++)nt=at[dt],pt?yt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,nt.width,nt.height,gt,Mt,nt.data):e.texImage2D(n.TEXTURE_2D,dt,I,nt.width,nt.height,0,gt,Mt,nt.data);M.generateMipmaps=!1}else pt?(mt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,et.width,et.height),yt&&bt(M,et,gt,Mt)):e.texImage2D(n.TEXTURE_2D,0,I,et.width,et.height,0,gt,Mt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,at[0].width,at[0].height,et.depth);for(let dt=0,ee=at.length;dt<ee;dt++)if(nt=at[dt],M.format!==ni)if(gt!==null)if(pt){if(yt)if(M.layerUpdates.size>0){let zt=Lu(nt.width,nt.height,M.format,M.type);for(let Ct of M.layerUpdates){let ne=nt.data.subarray(Ct*zt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*zt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Ct,nt.width,nt.height,1,gt,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,nt.width,nt.height,et.depth,gt,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,I,nt.width,nt.height,et.depth,0,nt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,nt.width,nt.height,et.depth,gt,Mt,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,I,nt.width,nt.height,et.depth,0,gt,Mt,nt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pt&&mt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,at[0].width,at[0].height);for(let dt=0,ee=at.length;dt<ee;dt++)nt=at[dt],M.format!==ni?gt!==null?pt?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,nt.width,nt.height,gt,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,I,nt.width,nt.height,0,nt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?yt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,nt.width,nt.height,gt,Mt,nt.data):e.texImage2D(n.TEXTURE_2D,dt,I,nt.width,nt.height,0,gt,Mt,nt.data)}else if(M.isDataArrayTexture)if(pt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,et.width,et.height,et.depth),yt)if(M.layerUpdates.size>0){let dt=Lu(et.width,et.height,M.format,M.type);for(let ee of M.layerUpdates){let zt=et.data.subarray(ee*dt/et.data.BYTES_PER_ELEMENT,(ee+1)*dt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,et.width,et.height,1,gt,Mt,zt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Mt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,et.width,et.height,et.depth,0,gt,Mt,et.data);else if(M.isData3DTexture)pt?(mt&&e.texStorage3D(n.TEXTURE_3D,Wt,I,et.width,et.height,et.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Mt,et.data)):e.texImage3D(n.TEXTURE_3D,0,I,et.width,et.height,et.depth,0,gt,Mt,et.data);else if(M.isFramebufferTexture){if(mt)if(pt)e.texStorage2D(n.TEXTURE_2D,Wt,I,et.width,et.height);else{let dt=et.width,ee=et.height;for(let zt=0;zt<Wt;zt++)e.texImage2D(n.TEXTURE_2D,zt,I,dt,ee,0,gt,Mt,null),dt>>=1,ee>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let dt=n.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==dt){dt.appendChild(et),d.add(M),dt.onpaint=ne=>{let ze=ne.changedElements;for(let Zn of d)ze.includes(Zn.image)&&(Zn.needsUpdate=!0)},dt.requestPaint();return}let ee;try{ee=dt.getElementImageDefaultSize(et)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;dt.requestPaint();return}let zt=Math.ceil(ee.width),Ct=Math.ceil(ee.height);if(zt===0||Ct===0)return;(mt||A.__width!==zt||A.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,zt,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=zt,A.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:zt,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(pt&&mt){let dt=ot(at[0]);e.texStorage2D(n.TEXTURE_2D,Wt,I,dt.width,dt.height)}for(let dt=0,ee=at.length;dt<ee;dt++)nt=at[dt],pt?yt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,gt,Mt,nt):e.texImage2D(n.TEXTURE_2D,dt,I,gt,Mt,nt);M.generateMipmaps=!1}else if(pt){if(mt){let dt=ot(et);e.texStorage2D(n.TEXTURE_2D,Wt,I,dt.width,dt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Mt,et)}else e.texImage2D(n.TEXTURE_2D,0,I,gt,Mt,et);S(M)&&M.mipmapsAutoUpdate===!0&&y(rt),ht.__version=ut.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Dt(A,M,F){if(M.image.length!==6)return;let rt=he(A,M),j=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+F);let ut=i.get(j);if(j.version!==ut.__version||rt===!0){e.activeTexture(n.TEXTURE0+F);let ht=fe.getPrimaries(fe.workingColorSpace),Z=M.colorSpace===ki?null:fe.getPrimaries(M.colorSpace),et=M.colorSpace===ki||ht===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let Ct=0;Ct<6;Ct++)!gt&&!Mt?I[Ct]=x(M.image[Ct],!0,s.maxCubemapSize):I[Ct]=Mt?M.image[Ct].image:M.image[Ct],I[Ct]=ct(M,I[Ct]);let nt=I[0],at=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),mt=b(M.internalFormat,at,pt,M.normalized,M.colorSpace),yt=M.isVideoTexture!==!0,Wt=ut.__version===void 0||rt===!0,dt=j.dataReady,ee=E(M,nt);Kt(n.TEXTURE_CUBE_MAP,M);let zt;if(M.isDepthTexture){if(mt=_(M.format===gi,M.type),Wt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,mt,nt.width,nt.height,0,at,pt,null)}else if(gt){yt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,mt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){zt=I[Ct].mipmaps;for(let ne=0;ne<zt.length;ne++){let ze=zt[ne];M.format!==ni?at!==null?yt?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,ze.width,ze.height,at,ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,mt,ze.width,ze.height,0,ze.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,0,0,ze.width,ze.height,at,pt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne,mt,ze.width,ze.height,0,at,pt,ze.data)}}}else{if(zt=M.mipmaps,yt&&Wt){zt.length>0&&ee++;let Ct=ot(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,mt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Mt){yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,I[Ct].width,I[Ct].height,at,pt,I[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,mt,I[Ct].width,I[Ct].height,0,at,pt,I[Ct].data);for(let ne=0;ne<zt.length;ne++){let Zn=zt[ne].image[Ct].image;yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,Zn.width,Zn.height,at,pt,Zn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,mt,Zn.width,Zn.height,0,at,pt,Zn.data)}}else{yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,at,pt,I[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,mt,at,pt,I[Ct]);for(let ne=0;ne<zt.length;ne++){let ze=zt[ne];yt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,0,0,at,pt,ze.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ne+1,mt,at,pt,ze.image[Ct])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ut.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Et(A,M,F,rt,j,ut){let ht=r.convert(F.format,F.colorSpace),Z=r.convert(F.type),et=b(F.internalFormat,ht,Z,F.normalized,F.colorSpace),gt=i.get(M),Mt=i.get(F);if(Mt.__renderTarget=M,!gt.__hasExternalTextures){let I=Math.max(1,M.width>>ut),nt=Math.max(1,M.height>>ut);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,et,I,nt,M.depth,0,ht,Z,null):e.texImage2D(j,ut,et,I,nt,0,ht,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),O(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,j,Mt.__webglTexture,0,it(M)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,j,Mt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(A,M,F){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let rt=M.depthTexture,j=rt&&rt.isDepthTexture?rt.type:null,ut=_(M.stencilBuffer,j),ht=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;O(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(M),ut,M.width,M.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(M),ut,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ut,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,A)}else{let rt=M.textures;for(let j=0;j<rt.length;j++){let ut=rt[j],ht=r.convert(ut.format,ut.colorSpace),Z=r.convert(ut.type),et=b(ut.internalFormat,ht,Z,ut.normalized,ut.colorSpace);O(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(M),et,M.width,M.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(M),et,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,et,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(A,M,F){let rt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let ut=rt?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),rt?wt(M.depthTexture,0):Tt(M.depthTexture,0);let ht=j.__webglTexture,Z=it(M),et=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,gt=M.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ui)O(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,et,ht,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,gt,et,ht,0);else if(M.depthTexture.format===gi)O(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,et,ht,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,gt,et,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(A){let M=i.get(A),F=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let rt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",j)};rt.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=rt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let rt=0;rt<6;rt++)Bt(M.__webglFramebuffer[rt],A,rt);else A.texture.mipmaps.length>0?Bt(M.__webglFramebuffer[0],A,0):Bt(M.__webglFramebuffer,A,0);else if(F){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=n.createRenderbuffer(),Qt(M.__webglDepthbuffer[rt],A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ut)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Qt(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(A,M,F){let rt=i.get(A);M!==void 0&&Et(rt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&se(A)}function W(A){let M=A.texture,F=i.get(A),rt=i.get(M);A.addEventListener("dispose",z),P(A);let j=A.textures,ut=A.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=M.version,a.memory.textures++),ut){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let et=0;et<M.mipmaps.length;et++)F.__webglFramebuffer[Z][et]=n.createFramebuffer()}else F.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)F.__webglFramebuffer[Z]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(ht)for(let Z=0,et=j.length;Z<et;Z++){let gt=i.get(j[Z]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&O(A)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let et=j[Z];F.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let gt=r.convert(et.format,et.colorSpace),Mt=r.convert(et.type),I=b(et.internalFormat,gt,Mt,et.normalized,et.colorSpace,A.isXRRenderTarget===!0),nt=it(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,I,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)Et(F.__webglFramebuffer[Z][et],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,et);else Et(F.__webglFramebuffer[Z],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,et=j.length;Z<et;Z++){let gt=j[Z],Mt=i.get(gt),I=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Mt.__webglTexture),Kt(I,gt),Et(F.__webglFramebuffer,A,gt,n.COLOR_ATTACHMENT0+Z,I,0),S(gt)&&y(I)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,rt.__webglTexture),Kt(Z,M),M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)Et(F.__webglFramebuffer[et],A,M,n.COLOR_ATTACHMENT0,Z,et);else Et(F.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,Z,0);S(M)?y(Z):M.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&se(A)}function T(A){let M=A.textures;for(let F=0,rt=M.length;F<rt;F++){let j=M[F];if(S(j)&&j.mipmapsAutoUpdate===!0){let ut=R(A),ht=i.get(j).__webglTexture;e.bindTexture(ut,ht),y(ut),e.unbindTexture()}}}let $=[];function Y(A){if(A.samples>0){if(O(A)===!1){let M=A.textures,F=A.width,rt=A.height,j=n.COLOR_BUFFER_BIT,ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(A),Z=M.length>1;if(Z)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[gt]);let Mt=i.get(M[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,F,rt,0,0,F,rt,j,n.NEAREST),l===!0&&($.length=0,$.push(n.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&$.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,ht.__webglColorRenderbuffer[gt]);let Mt=i.get(M[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function it(A){return Math.min(s.maxSamples,A.samples)}function O(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Q(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function ct(A,M){let F=A.colorSpace,rt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==ma&&F!==ki&&(fe.getTransfer(F)===ve?(rt!==ni||j!==Sn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",F)),M}function ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=q,this.getTextureUnits=vt,this.setTextureUnits=St,this.setTexture2D=Tt,this.setTexture2DArray=Lt,this.setTexture3D=kt,this.setTextureCube=wt,this.rebindTextures=ue,this.setupRenderTarget=W,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=O,this.dispose=B}function nM(n,t){function e(i,s=ki){let r,a=fe.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gu)return n.BYTE;if(i===_u)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===ei)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===vn)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===Mu)return n.RGB;if(i===ni)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===Su)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===Za)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Kl||i===Ql||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===Ja||i===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===ec)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ja)return r.COMPRESSED_RG11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===_c||i===xc||i===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ac)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===Mc||i===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yc)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===wc||i===$a||i===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new kn({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends di{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Hu,g={},x=e.getContextAttributes(),S=null,y=null,R=[],b=[],_=new _t,E=null,P=null,C=new Mn;C.viewport=new ye;let D=new Mn;D.viewport=new ye;let z=[C,D],L=new Gl,G=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Tt=R[tt];return Tt===void 0&&(Tt=new xr,R[tt]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(tt){let Tt=R[tt];return Tt===void 0&&(Tt=new xr,R[tt]=Tt),Tt.getGripSpace()},this.getHand=function(tt){let Tt=R[tt];return Tt===void 0&&(Tt=new xr,R[tt]=Tt),Tt.getHandSpace()};function X(tt){let Tt=b.indexOf(tt.inputSource);if(Tt===-1)return;let Lt=R[Tt];Lt!==void 0&&(Lt.update(tt.inputSource,tt.frame,c||a),Lt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let tt=0;tt<R.length;tt++){let Tt=b[tt];Tt!==null&&(b[tt]=null,R[tt].disconnect(Tt))}G=null,B=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(S),f=null,u=null,d=null,s=null,y=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),P!==null){let tt=P.camera;tt.fov=P.fov,tt.zoom=P.zoom,tt.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,kt=null,wt=null;x.depth&&(wt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=x.stencil?gi:ui,kt=x.stencil?Fs:ei);let Vt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new je(u.textureWidth,u.textureHeight,{format:ni,type:Sn,depthTexture:new Oi(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new je(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(tt){for(let Tt=0;Tt<tt.removed.length;Tt++){let Lt=tt.removed[Tt],kt=b.indexOf(Lt);kt>=0&&(b[kt]=null,R[kt].disconnect(Lt))}for(let Tt=0;Tt<tt.added.length;Tt++){let Lt=tt.added[Tt],kt=b.indexOf(Lt);if(kt===-1){for(let Vt=0;Vt<R.length;Vt++)if(Vt>=b.length){b.push(Lt),kt=Vt;break}else if(b[Vt]===null){b[Vt]=Lt,kt=Vt;break}if(kt===-1)break}let wt=R[kt];wt&&wt.connect(Lt)}}function J(tt,Tt){Tt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Tt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Tt=tt.near,Lt=tt.far;m.texture!==null&&(m.depthNear>0&&(Tt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),L.near=D.near=C.near=Tt,L.far=D.far=C.far=Lt,(G!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,B=L.far),L.layers.mask=tt.layers.mask|6,C.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let kt=tt.parent,wt=L.cameras;J(L,kt);for(let Vt=0;Vt<wt.length;Vt++)J(wt[Vt],kt);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&tt.isPerspectiveCamera&&(P={camera:tt,fov:tt.fov,zoom:tt.zoom}),q(tt,L,kt)};function q(tt,Tt,Lt){Lt===null?tt.matrix.copy(Tt.matrixWorld):(tt.matrix.copy(Lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Tt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Tt.projectionMatrix),tt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ml*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(tt){return g[tt]};let vt=null;function St(tt,Tt){if(h=Tt.getViewerPose(c||a),p=Tt,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let kt=!1;Lt.length!==L.cameras.length&&(L.cameras.length=0,kt=!0);for(let Ht=0;Ht<Lt.length;Ht++){let Kt=Lt[Ht],he=null;if(f!==null)he=f.getViewport(Kt);else{let bt=d.getViewSubImage(u,Kt);he=bt.viewport,Ht===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let lt=z[Ht];lt===void 0&&(lt=new Mn,lt.layers.enable(Ht),lt.viewport=new ye,z[Ht]=lt),lt.matrix.fromArray(Kt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Kt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(he.x,he.y,he.width,he.height),Ht===0&&(L.matrix.copy(lt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),kt===!0&&L.cameras.push(lt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Ht=d.getDepthInformation(Lt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Ht=0;Ht<Lt.length;Ht++){let Kt=Lt[Ht].camera;if(Kt){let he=g[Kt];he||(he=new Ta,g[Kt]=he);let lt=d.getCameraImage(Kt);he.sourceTexture=lt}}}}for(let Lt=0;Lt<R.length;Lt++){let kt=b[Lt],wt=R[Lt];kt!==null&&wt!==void 0&&wt.update(kt,Tt,c||a)}vt&&vt(tt,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),p=null}let Ft=new Fp;Ft.setAnimationLoop(St),this.setAnimationLoop=function(tt){vt=tt},this.dispose=function(){}}},rM=new we,qp=new jt;qp.set(-1,0,0,0,1,0,0,0,1);function aM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Cu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oM(n,t,e,i){let s={},r={};function a(x,S){let y=S.program;i.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(x,R);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let S=n.createBuffer(),y=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,R),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,_=y.length;b<_;b++){let E=y[b];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)h(E[P],b,P,R);else h(E,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,y,R){if(u(x,S,y,R)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let E=0;for(let P=0;P<_.length;P++){let C=_[P],D=v(C,!0);d(C,x.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,x.__data)}}function d(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function u(x,S,y,R){let b=x.value,_=S+"_"+y;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let E=R[_],P=!1;for(let C=0;C<b.length;C++)f(b[C],E,C)===!0&&(P=!0);return P}return f(b,R,_)}function f(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let R=S[y];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(x){let S=x.uniforms,y=0,R=16;for(let _=0,E=S.length;_<E;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,D=P.length;C<D;C++){let z=P[C],L=Array.isArray(z.value)?z.value:[z.value],G=Array.isArray(S[_])||Array.isArray(z.value),B=y;for(let k=0,st=L.length;k<st;k++){let J=L[k],q=v(J,G),vt=y%R,St=vt%q.boundary,Ft=vt+St;y+=St,Ft!==0&&R-Ft<q.storage&&(y+=R-Ft),k===0&&(B=y),y+=q.storage}let X=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new X((y-B)/Float32Array.BYTES_PER_ELEMENT),z.__offset=B}}let b=y%R;return b>0&&(y+=R-b),x.__size=y,x.__cache={},this}function v(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let S=x.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var lM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function cM(){return _i===null&&(_i=new vl(lM,16,16,cs,vn),_i.name="DFG_LUT",_i.minFilter=Qe,_i.magFilter=Qe,_i.wrapS=ci,_i.wrapT=ci,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Nc=class{constructor(t={}){let{canvas:e=tp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([Jl,Zl,Yl]),g=new Set([Sn,ei,Dr,Fs,Xl,ql]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,z=null,L=null,G=null,B=null;this._outputColorSpace=$e;let X=0,k=0,st=null,J=-1,q=null,vt=new ye,St=new ye,Ft=null,tt=new te(0),Tt=0,Lt=e.width,kt=e.height,wt=1,Vt=null,Me=null,Ht=new ye(0,0,Lt,kt),Kt=new ye(0,0,Lt,kt),he=!1,lt=new es,bt=new yl,xt=!1,Dt=!1,Et=new we,Qt=new U,Bt=new ye,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function W(){return st===null?wt:1}let T=i;function $(w,N){return e.getContext(w,N)}let Y,it,O,Q,ct,ot,A,M,F,rt,j,ut,ht,Z,et,gt,Mt,I,nt,at,pt,mt,yt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),T===null){let N="webgl2";if(T=$(N,w),T===null)throw $(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(w){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),qt("WebGLRenderer: "+w.message),w}function Wt(){Y=new yv(T),Y.init(),pt=new nM(T,Y),it=new cv(T,Y,t,pt),O=new tM(T,Y),it.reversedDepthBuffer&&u&&O.buffers.depth.setReversed(!0),L=T.createFramebuffer(),G=T.createFramebuffer(),B=T.createFramebuffer(),Q=new bv(T),ct=new ky,ot=new eM(T,Y,O,ct,it,pt,Q),A=new vv(C),M=new S0(T),mt=new ov(T,M),F=new Mv(T,M,Q,mt),rt=new Ev(T,F,M,mt,Q),I=new wv(T,it,ot),et=new hv(ct),j=new zy(C,A,Y,it,mt,et),ut=new aM(C,ct),ht=new Hy,Z=new Zy(Y),Mt=new av(C,A,O,rt,p,l),gt=new jy(C,rt,it),yt=new oM(T,Q,it,O),nt=new lv(T,Y,Q),at=new Sv(T,Y,Q),Q.programs=j.programs,C.capabilities=it,C.extensions=Y,C.properties=ct,C.renderLists=ht,C.shadowMap=gt,C.state=O,C.info=Q}v!==Sn&&(P=new Av(v,e.width,e.height,o,s,r));let dt=new Vu(C,T);this.xr=dt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=Y.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Y.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(w){w===void 0||w===wt||(wt=w,this.setSize(Lt,kt,!1))},this.getSize=function(w){return w.set(Lt,kt)},this.setSize=function(w,N,K=!0){if(dt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=w,kt=N,e.width=Math.floor(w*wt),e.height=Math.floor(N*wt),K===!0&&(e.style.width=w+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Lt*wt,kt*wt).floor()},this.setDrawingBufferSize=function(w,N,K){Lt=w,kt=N,wt=K,e.width=Math.floor(w*K),e.height=Math.floor(N*K),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===Sn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(vt)},this.getViewport=function(w){return w.copy(Ht)},this.setViewport=function(w,N,K,H){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,N,K,H),O.viewport(vt.copy(Ht).multiplyScalar(W()).round())},this.getScissor=function(w){return w.copy(Kt)},this.setScissor=function(w,N,K,H){w.isVector4?Kt.set(w.x,w.y,w.z,w.w):Kt.set(w,N,K,H),O.scissor(St.copy(Kt).multiplyScalar(W()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){O.setScissorTest(he=w)},this.setOpaqueSort=function(w){Vt=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,K=!0){let H=0;if(w){let V=!1;if(st!==null){let At=st.texture.format;V=m.has(At)}if(V){let At=st.texture.type,Nt=g.has(At),Rt=Mt.getClearColor(),Pt=Mt.getClearAlpha(),Xt=Rt.r,Jt=Rt.g,de=Rt.b;Nt?(x[0]=Xt,x[1]=Jt,x[2]=de,x[3]=Pt,T.clearBufferuiv(T.COLOR,0,x)):(S[0]=Xt,S[1]=Jt,S[2]=de,S[3]=Pt,T.clearBufferiv(T.COLOR,0,S))}else H|=T.COLOR_BUFFER_BIT}N&&(H|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&T.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),P!==null&&P.dispose(),Mt.dispose(),ht.dispose(),Z.dispose(),ot.dispose(),ct.dispose(),A.dispose(),rt.dispose(),F.dispose(),mt.dispose(),yt.dispose(),j.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Rd),dt.removeEventListener("sessionend",Cd),xs.stop()};function ee(w){w.preventDefault(),xa("WebGLRenderer: Context Lost."),D=!0}function zt(){xa("WebGLRenderer: Context Restored."),D=!1;let w=Q.autoReset,N=gt.enabled,K=gt.autoUpdate,H=gt.needsUpdate,V=gt.type;Wt(),Q.autoReset=w,gt.enabled=N,gt.autoUpdate=K,gt.needsUpdate=H,gt.type=V}function Ct(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ne(w){let N=w.target;N.removeEventListener("dispose",ne),ze(N)}function ze(w){Zn(w),ct.remove(w)}function Zn(w){let N=ct.get(w).programs;N!==void 0&&(N.forEach(function(K){j.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,K,H,V,At){N===null&&(N=se);let Nt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Rt=sg(w,N,K,H,V);O.setMaterial(H,Nt);let Pt=K.index,Xt=1;if(H.wireframe===!0){if(Pt=F.getWireframeAttribute(K),Pt===void 0)return;Xt=2}let Jt=K.drawRange,de=K.attributes.position,Ot=Jt.start*Xt,le=(Jt.start+Jt.count)*Xt;At!==null&&(Ot=Math.max(Ot,At.start*Xt),le=Math.min(le,(At.start+At.count)*Xt)),Pt!==null?(Ot=Math.max(Ot,0),le=Math.min(le,Pt.count)):de!=null&&(Ot=Math.max(Ot,0),le=Math.min(le,de.count));let Fe=le-Ot;if(Fe<0||Fe===1/0)return;mt.setup(V,H,Rt,K,Pt);let Te,be=nt;if(Pt!==null&&(Te=M.get(Pt),be=at,be.setIndex(Te)),V.isMesh)H.wireframe===!0?(O.setLineWidth(H.wireframeLinewidth*W()),be.setMode(T.LINES)):be.setMode(T.TRIANGLES);else if(V.isLine){let sn=H.linewidth;sn===void 0&&(sn=1),O.setLineWidth(sn*W()),V.isLineSegments?be.setMode(T.LINES):V.isLineLoop?be.setMode(T.LINE_LOOP):be.setMode(T.LINE_STRIP)}else V.isPoints?be.setMode(T.POINTS):V.isSprite&&be.setMode(T.TRIANGLES);if(V.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let sn=V._multiDrawStarts,Ut=V._multiDrawCounts,pn=V._multiDrawCount,_e=Pt?M.get(Pt).bytesPerElement:1,vs=ct.get(H).currentProgram.getUniforms();for(let rn=0;rn<pn;rn++)vs.setValue(T,"_gl_DrawID",rn),be.render(sn[rn]/_e,Ut[rn])}else if(V.isInstancedMesh)be.renderInstances(Ot,Fe,V.count);else if(K.isInstancedBufferGeometry){let sn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ut=Math.min(K.instanceCount,sn);be.renderInstances(Ot,Fe,Ut)}else be.render(Ot,Fe)};function Ad(w,N,K,H){z!==null&&w.isNodeMaterial&&z.setObject(H,w),xt===!0&&et.setState(w,K,!1),w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=xn,w.needsUpdate=!0,ia(w,N,H),w.side=os,w.needsUpdate=!0,ia(w,N,H),w.side=ln):ia(w,N,H)}this.compile=function(w,N,K=null){K===null&&(K=w),z!==null&&z.renderStart(w,N,K),b=Z.get(K),b.init(N),E.push(b),K.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),w!==K&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Dt=this.localClippingEnabled,xt=et.init(this.clippingPlanes,Dt),xt===!0&&et.setGlobalState(this.clippingPlanes,N),z!==null&&gt.render(b.state.shadowsArray,K,N);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let At=V.material;if(At)if(Array.isArray(At))for(let Nt=0;Nt<At.length;Nt++){let Rt=At[Nt];Ad(Rt,K,N,V),H.add(Rt)}else Ad(At,K,N,V),H.add(At)}),b=E.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(w,N,K=null){let H=this.compile(w,N,K);return new Promise(V=>{function At(){if(H.forEach(function(Nt){let Pt=ct.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&H.delete(Nt)}),H.size===0){V(w);return}setTimeout(At,10)}Y.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let dh=null;function ng(w){dh&&dh(w)}function Rd(){xs.stop()}function Cd(){xs.start()}let xs=new Fp;xs.setAnimationLoop(ng),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(w){dh=w,dt.setAnimationLoop(w),w===null?xs.stop():xs.start()},dt.addEventListener("sessionstart",Rd),dt.addEventListener("sessionend",Cd),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(w,N);let K=dt.enabled===!0&&dt.isPresenting===!0,H=P!==null&&(st===null||K)&&P.begin(C,st);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(N),N=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,st),b=Z.get(w,E.length),b.init(N),b.state.textureUnits=ot.getTextureUnits(),E.push(b),Et.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?bt.setFromArrayCamera(N):lt.setFromProjectionMatrix(Et,Bn,N.reversedDepth),Dt=this.localClippingEnabled,xt=et.init(this.clippingPlanes,Dt),R=ht.get(w,_.length),R.init(),_.push(R),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&fh(Nt,N,-1/0,C.sortObjects)}fh(w,N,0,C.sortObjects),R.finish(),z!==null&&z.updateLights(b.state.lightsArray),C.sortObjects===!0&&R.sort(Vt,Me),ue=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ue&&Mt.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),xt===!0&&et.beginShadows();let V=b.state.shadowsArray;if(gt.render(V,w,N),xt===!0&&et.endShadows(),(H&&P.hasRenderPass())===!1){let Nt=R.opaque,Rt=R.transmissive;if(b.setupLights(),N.isArrayCamera){let Pt=N.cameras;if(Rt.length>0)for(let Xt=0,Jt=Pt.length;Xt<Jt;Xt++){let de=Pt[Xt];Pd(Nt,Rt,w,de)}ue&&Mt.render(w);for(let Xt=0,Jt=Pt.length;Xt<Jt;Xt++){let de=Pt[Xt];Id(R,w,de,de.viewport)}}else Rt.length>0&&Pd(Nt,Rt,w,N),ue&&Mt.render(w),Id(R,w,N)}st!==null&&k===0&&(ot.updateMultisampleRenderTarget(st),ot.updateRenderTargetMipmap(st)),H&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),mt.resetDefaultState(),J=-1,q=null,E.pop(),E.length>0?(b=E[E.length-1],ot.setTextureUnits(b.state.textureUnits),xt===!0&&et.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,z!==null&&z.renderEnd()};function fh(w,N,K,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Nt=N.isArrayCamera?bt:lt;if(!w.frustumCulled||w.intersectsFrustum(Nt)){H&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let Rt=rt.update(w),Pt=w.material;Pt.visible&&R.push(w,Rt,Pt,K,Bt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=N.isArrayCamera?bt:lt;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let Rt=rt.update(w),Pt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Bt.copy(Rt.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(Pt)){let Xt=Rt.groups;for(let Jt=0,de=Xt.length;Jt<de;Jt++){let Ot=Xt[Jt],le=Pt[Ot.materialIndex];le&&le.visible&&R.push(w,Rt,le,K,Bt.z,Ot,N)}}else Pt.visible&&R.push(w,Rt,Pt,K,Bt.z,null,N)}}}let At=w.children;for(let Nt=0,Rt=At.length;Nt<Rt;Nt++)fh(At[Nt],N,K,H)}function Id(w,N,K,H){let{opaque:V,transmissive:At,transparent:Nt}=w;b.setupLightsView(K),xt===!0&&et.setGlobalState(C.clippingPlanes,K),H&&O.viewport(vt.copy(H)),V.length>0&&wo(V,N,K),At.length>0&&wo(At,N,K),Nt.length>0&&wo(Nt,N,K),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Pd(w,N,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ot=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new je(1,1,{generateMipmaps:!0,type:Ot?vn:Sn,minFilter:Us,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let At=b.state.transmissionRenderTarget[H.id],Nt=H.viewport||vt;At.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let Rt=C.getRenderTarget(),Pt=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(tt),Tt=C.getClearAlpha(),Tt<1&&C.setClearColor(16777215,.5),C.clear(),ue&&Mt.render(K);let Jt=C.toneMapping;C.toneMapping=Gn;let de=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),xt===!0&&et.setGlobalState(C.clippingPlanes,H),wo(w,K,H),ot.updateMultisampleRenderTarget(At),ot.updateRenderTargetMipmap(At),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let le=0,Fe=N.length;le<Fe;le++){let Te=N[le],{object:be,geometry:sn,material:Ut,group:pn}=Te;if(Ut.side===ln&&be.layers.test(H.layers)){let _e=Ut.side;Ut.side=xn,Ut.needsUpdate=!0,Ld(be,K,H,sn,Ut,pn),Ut.side=_e,Ut.needsUpdate=!0,Ot=!0}}Ot===!0&&(ot.updateMultisampleRenderTarget(At),ot.updateRenderTargetMipmap(At))}C.setRenderTarget(Rt,Pt,Xt),C.setClearColor(tt,Tt),de!==void 0&&(H.viewport=de),C.toneMapping=Jt}function wo(w,N,K){let H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,At=w.length;V<At;V++){let Nt=w[V],{object:Rt,geometry:Pt,group:Xt}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&H!==null&&(Jt=H),Rt.layers.test(K.layers)&&Ld(Rt,N,K,Pt,Jt,Xt)}}function Ld(w,N,K,H,V,At){z!==null&&V.isNodeMaterial&&z.setObject(w,V),w.onBeforeRender(C,N,K,H,V,At),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(C,N,K,H,w,At),V.transparent===!0&&V.side===ln&&V.forceSinglePass===!1?(V.side=xn,V.needsUpdate=!0,C.renderBufferDirect(K,N,H,V,w,At),V.side=os,V.needsUpdate=!0,C.renderBufferDirect(K,N,H,V,w,At),V.side=ln):C.renderBufferDirect(K,N,H,V,w,At),w.onAfterRender(C,N,K,H,V,At)}function Dd(w){let N=0;for(let K of w)K.texture!==null&&N++;return N}function ia(w,N,K){N.isScene!==!0&&(N=se);let H=ct.get(w),V=b.state.lights,At=b.state.shadowsArray,Nt=V.state.version,Rt=j.getParameters(w,V.state,At,N,K,b.state.lightProbeGridArray),Pt=j.getProgramCacheKey(Rt),Xt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Jt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=A.get(w.envMap||H.environment,Jt),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",ne),Xt=new Map,H.programs=Xt,H.programVariants=new Map);let de=Xt.get(Pt);if(de!==void 0){if(H.currentProgram===de&&H.lightsStateVersion===Nt)return Ud(w,Rt),de}else Rt.uniforms=j.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,K,Rt),w.onBeforeCompile(Rt,C),de=j.acquireProgram(Rt,Pt),Xt.set(Pt,de),H.uniforms=Rt.uniforms;let Ot=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=et.uniform),Ud(w,Rt),H.needsLights=ag(w),H.lightsStateVersion=Nt,H.needsLights&&(Ot.ambientLightColor.value=V.state.ambient,Ot.sunLights.value=V.state.sun,Ot.sunLightShadows.value=V.state.sunShadow,Ot.directionalLights.value=V.state.directional,Ot.directionalLightShadows.value=V.state.directionalShadow,Ot.spotLights.value=V.state.spot,Ot.spotLightShadows.value=V.state.spotShadow,Ot.rectAreaLights.value=V.state.rectArea,Ot.ltc_1.value=V.state.rectAreaLTC1,Ot.ltc_2.value=V.state.rectAreaLTC2,Ot.pointLights.value=V.state.point,Ot.pointLightShadows.value=V.state.pointShadow,Ot.hemisphereLights.value=V.state.hemi,Ot.sunShadowMatrix.value=V.state.sunShadowMatrix,Ot.sunShadowCascade.value=V.state.sunShadowCascade,Ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ot.spotLightMatrix.value=V.state.spotLightMatrix,Ot.spotLightMap.value=V.state.spotLightMap,Ot.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Dd(b.state.lightProbeGridArray),H.currentProgram=de,H.uniformsList=null,de}function ig(w,N,K,H,V){let At=ct.get(w),Nt=At.currentProgram.id+","+H+","+V,Rt=At.programVariants.get(Nt);return Rt===void 0?(Rt=ia(w,N,K),At.programVariants.set(Nt,Rt)):(At.currentProgram=Rt,At.uniformsList=null,At.outputColorSpace=H,At.toneMapping=V),Rt}function Nd(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Ud(w,N){let K=ct.get(w);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function sg(w,N,K,H,V){N.isScene!==!0&&(N=se),ot.resetTextureUnits();let At=N.fog,Nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,Rt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fe.workingColorSpace,Pt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Xt=A.get(H.envMap||Nt,Pt),Jt=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,de=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ot=!!K.morphAttributes.position,le=!!K.morphAttributes.normal,Fe=!!K.morphAttributes.color,Te=Gn;H.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Te=C.toneMapping);let be=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,sn=be!==void 0?be.length:0,Ut=ct.get(H),pn=b.state.lights;if(xt===!0&&(Dt===!0||w!==q)){let Ce=w===q&&H.id===J;et.setState(H,w,Ce)}let _e=!1,vs=!1;H.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==pn.state.version||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==Xt||H.fog===!0&&Ut.fog!==At||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==et.numPlanes||Ut.numIntersection!==et.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==de||Ut.morphTargets!==Ot||Ut.morphNormals!==le||Ut.morphColors!==Fe||Ut.morphTargetsCount!==sn||Ut.numLightProbeGrids!==Dd(b.state.lightProbeGridArray)?_e=!0:(Ut.outputColorSpace!==Rt||Ut.toneMapping!==Te)&&(vs=!0):(_e=!0,Ut.__version=H.version);let rn=Ut.currentProgram;(_e===!0||vs===!0)&&(rn=vs===!0?ig(H,N,V,Rt,Te):ia(H,N,V),z&&H.isNodeMaterial&&z.onUpdateProgram(H,rn,Ut));let Eo=!1,Ji=!1,ys=!1,ge=rn.getUniforms(),Ze=Ut.uniforms;if(O.useProgram(rn.program)&&(Eo=!0,Ji=!0,ys=!0),H.id!==J&&(J=H.id,Ji=!0),Eo||q!==w){O.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ge.setValue(T,"projectionMatrix",w.projectionMatrix),ge.setValue(T,"viewMatrix",w.matrixWorldInverse);let We=ge.map.cameraPosition;We!==void 0&&We.setValue(T,Qt.setFromMatrixPosition(w.matrixWorld)),it.logarithmicDepthBuffer&&ge.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,Ji=!0,ys=!0)}if(Ut.needsLights&&(pn.state.sunShadowMap.length>0&&ge.setValue(T,"sunShadowMap",pn.state.sunShadowMap,ot),pn.state.directionalShadowMap.length>0&&ge.setValue(T,"directionalShadowMap",pn.state.directionalShadowMap,ot),pn.state.spotShadowMap.length>0&&ge.setValue(T,"spotShadowMap",pn.state.spotShadowMap,ot),pn.state.pointShadowMap.length>0&&ge.setValue(T,"pointShadowMap",pn.state.pointShadowMap,ot)),V.isSkinnedMesh){ge.setOptional(T,V,"bindMatrix"),ge.setOptional(T,V,"bindMatrixInverse");let Ce=V.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ge.setValue(T,"boneTexture",Ce.boneTexture,ot))}V.isBatchedMesh&&(ge.setOptional(T,V,"batchingTexture"),ge.setValue(T,"batchingTexture",V._matricesTexture,ot),ge.setOptional(T,V,"batchingIdTexture"),ge.setValue(T,"batchingIdTexture",V._indirectTexture,ot),ge.setOptional(T,V,"batchingColorTexture"),V._colorsTexture!==null&&ge.setValue(T,"batchingColorTexture",V._colorsTexture,ot));let Jn=K.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&I.update(V,K,rn),(Ji||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,ge.setValue(T,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=cM()),Ji){if(ge.setValue(T,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&rg(Ze,ys),At&&H.fog===!0&&ut.refreshFogUniforms(Ze,At),ut.refreshMaterialUniforms(Ze,H,wt,kt,b.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ce=y,We=0;for(let ai of b.state.lightProbeGridArray)ai.texture!==null&&(Ce.textures[We]=ai.texture,Ce.min[We]=ai.boundingBox.min,Ce.max[We]=ai.boundingBox.max,Ce.resolution[We]=ai.resolution,Ce.intensity[We]=ai.intensity,We++);for(let ai in Ce)Ce[ai].length=We;Ze.probesSH.value=Ce.textures,Ze.probesMin.value=Ce.min,Ze.probesMax.value=Ce.max,Ze.probesResolution.value=Ce.resolution,Ze.probesIntensity.value=Ce.intensity}Nr.upload(T,Nd(Ut),Ze,ot)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Nr.upload(T,Nd(Ut),Ze,ot),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(T,"center",V.center),ge.setValue(T,"modelViewMatrix",V.modelViewMatrix),ge.setValue(T,"normalMatrix",V.normalMatrix),ge.setValue(T,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ce=H.uniformsGroups;for(let We=0,ai=Ce.length;We<ai;We++){let Od=Ce[We];yt.update(Od,rn),yt.bind(Od,rn)}}return rn}function rg(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function ag(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(w,N,K){let H=ct.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ct.get(w.texture).__webglTexture=N,ct.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let K=ct.get(w);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,K=0){st=w,X=N,k=K;let H=null,V=!1,At=!1;if(w){let Rt=ct.get(w);if(Rt.__useDefaultFramebuffer!==void 0){O.bindFramebuffer(T.FRAMEBUFFER,Rt.__webglFramebuffer),vt.copy(w.viewport),St.copy(w.scissor),Ft=w.scissorTest,O.viewport(vt),O.scissor(St),O.setScissorTest(Ft),J=-1;return}else if(Rt.__webglFramebuffer===void 0)ot.setupRenderTarget(w);else if(Rt.__hasExternalTextures)ot.rebindTextures(w,ct.get(w.texture).__webglTexture,ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Jt=w.depthTexture;if(Rt.__boundDepthTexture!==Jt){if(Jt!==null&&ct.has(Jt)&&(w.width!==Jt.image.width||w.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(At=!0);let Xt=ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?H=Xt[N][K]:H=Xt[N],V=!0):w.samples>0&&ot.useMultisampledRTT(w)===!1?H=ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[K]:H=Xt,vt.copy(w.viewport),St.copy(w.scissor),Ft=w.scissorTest}else vt.copy(Ht).multiplyScalar(wt).round(),St.copy(Kt).multiplyScalar(wt).round(),Ft=he;if(K!==0&&(H=L),O.bindFramebuffer(T.FRAMEBUFFER,H)&&O.drawBuffers(w,H),O.viewport(vt),O.scissor(St),O.setScissorTest(Ft),V){let Rt=ct.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,K)}else if(At){let Rt=N;for(let Pt=0;Pt<w.textures.length;Pt++){let Xt=ct.get(w.textures[Pt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,K,Rt)}}else if(w!==null&&K!==0){let Rt=ct.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,K)}J=-1};function Fd(w){let N=ct.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=it.textureFormatReadable(w.format),N.__typeReadable=it.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,K,H,V,At,Nt,Rt=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Xt=O.getBoundFramebuffer(T.READ_FRAMEBUFFER);O.bindFramebuffer(T.READ_FRAMEBUFFER,Pt);try{let Jt=w.textures[Rt],de=Jt.format,Ot=Jt.type;w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Rt);let le=Fd(Jt);if(le.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&K>=0&&K<=w.height-V&&T.readPixels(N,K,H,V,pt.convert(de),pt.convert(Ot),At)}finally{O.bindFramebuffer(T.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,N,K,H,V,At,Nt,Rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(N>=0&&N<=w.width-H&&K>=0&&K<=w.height-V){let Xt=O.getBoundFramebuffer(T.READ_FRAMEBUFFER);O.bindFramebuffer(T.READ_FRAMEBUFFER,Pt);let Jt=w.textures[Rt],de=Jt.format,Ot=Jt.type;w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Rt);let le=Fd(Jt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.bufferData(T.PIXEL_PACK_BUFFER,At.byteLength,T.STREAM_READ),T.readPixels(N,K,H,V,pt.convert(de),pt.convert(Ot),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),O.bindFramebuffer(T.READ_FRAMEBUFFER,Xt);let Te=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await np(T,Te,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,At),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Fe),T.deleteSync(Te),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,K=0){let H=Math.pow(2,-K),V=Math.floor(w.image.width*H),At=Math.floor(w.image.height*H),Nt=N!==null?N.x:0,Rt=N!==null?N.y:0;ot.setTexture2D(w,0),O.activeTexture(T.TEXTURE0),T.copyTexSubImage2D(T.TEXTURE_2D,K,0,0,Nt,Rt,V,At),O.unbindTexture()},this.copyTextureToTexture=function(w,N,K=null,H=null,V=0,At=0){let Nt,Rt,Pt,Xt,Jt,de,Ot,le,Fe,Te=w.isCompressedTexture?w.mipmaps[At]:w.image;if(K!==null)Nt=K.max.x-K.min.x,Rt=K.max.y-K.min.y,Pt=K.isBox3?K.max.z-K.min.z:1,Xt=K.min.x,Jt=K.min.y,de=K.isBox3?K.min.z:0;else{let ge=Math.pow(2,-V);Nt=Math.floor(w.width*ge),Rt=Math.floor(w.height*ge),w.isDataArrayTexture?Pt=Te.depth:w.isData3DTexture?Pt=Math.floor(Te.depth*ge):Pt=1,Xt=0,Jt=0,de=0}H!==null?(Ot=H.x,le=H.y,Fe=H.z):(Ot=0,le=0,Fe=0);let be=pt.convert(N.format),sn=pt.convert(N.type),Ut;N.isData3DTexture?(ot.setTexture3D(N,0),Ut=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ot.setTexture2DArray(N,0),Ut=T.TEXTURE_2D_ARRAY):(ot.setTexture2D(N,0),Ut=T.TEXTURE_2D),O.activeTexture(T.TEXTURE0),O.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);let pn=O.getParameter(T.UNPACK_ROW_LENGTH),_e=O.getParameter(T.UNPACK_IMAGE_HEIGHT),vs=O.getParameter(T.UNPACK_SKIP_PIXELS),rn=O.getParameter(T.UNPACK_SKIP_ROWS),Eo=O.getParameter(T.UNPACK_SKIP_IMAGES);O.pixelStorei(T.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(T.UNPACK_SKIP_PIXELS,Xt),O.pixelStorei(T.UNPACK_SKIP_ROWS,Jt),O.pixelStorei(T.UNPACK_SKIP_IMAGES,de);let Ji=w.isDataArrayTexture||w.isData3DTexture,ys=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ge=ct.get(w),Ze=ct.get(N),Jn=ct.get(ge.__renderTarget),Ce=ct.get(Ze.__renderTarget);O.bindFramebuffer(T.READ_FRAMEBUFFER,Jn.__webglFramebuffer),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let We=0;We<Pt;We++)Ji&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(w).__webglTexture,V,de+We),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(N).__webglTexture,At,Fe+We)),T.blitFramebuffer(Xt,Jt,Xt+Nt,Jt+Rt,Ot,le,Ot+Nt,le+Rt,T.DEPTH_BUFFER_BIT,T.NEAREST);O.bindFramebuffer(T.READ_FRAMEBUFFER,null),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||ct.has(w)){let ge=ct.get(w),Ze=ct.get(N);O.bindFramebuffer(T.READ_FRAMEBUFFER,G),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,B);for(let Jn=0;Jn<Pt;Jn++)Ji?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ge.__webglTexture,V,de+Jn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ge.__webglTexture,V),ys?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ze.__webglTexture,At,Fe+Jn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ze.__webglTexture,At),V!==0?T.blitFramebuffer(Xt,Jt,Xt+Nt,Jt+Rt,Ot,le,Ot+Nt,le+Rt,T.COLOR_BUFFER_BIT,T.NEAREST):ys?T.copyTexSubImage3D(Ut,At,Ot,le,Fe+Jn,Xt,Jt,Nt,Rt):T.copyTexSubImage2D(Ut,At,Ot,le,Xt,Jt,Nt,Rt);O.bindFramebuffer(T.READ_FRAMEBUFFER,null),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else ys?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(Ut,At,Ot,le,Fe,Nt,Rt,Pt,be,sn,Te.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(Ut,At,Ot,le,Fe,Te.width,Te.height,Pt,be,Te.data):T.texSubImage3D(Ut,At,Ot,le,Fe,Nt,Rt,Pt,be,sn,Te):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,At,Ot,le,Nt,Rt,be,sn,Te.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,At,Ot,le,Te.width,Te.height,be,Te.data):T.texSubImage2D(T.TEXTURE_2D,At,Ot,le,Nt,Rt,be,sn,Te);O.pixelStorei(T.UNPACK_ROW_LENGTH,pn),O.pixelStorei(T.UNPACK_IMAGE_HEIGHT,_e),O.pixelStorei(T.UNPACK_SKIP_PIXELS,vs),O.pixelStorei(T.UNPACK_SKIP_ROWS,rn),O.pixelStorei(T.UNPACK_SKIP_IMAGES,Eo),At===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&T.generateMipmap(Ut),O.unbindTexture()},this.initRenderTarget=function(w){ct.get(w).__webglFramebuffer===void 0&&ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ot.setTextureCube(w,0):w.isData3DTexture?ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ot.setTexture2DArray(w,0):ot.setTexture2D(w,0),O.unbindTexture()},this.resetState=function(){X=0,k=0,st=null,O.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Wu={cutter:{slot:"weapon",atk:2,rate:.42,range:1.7,mult:.75,sk:[{n:"Slash",kind:"nova",cd:2.5,r:1.5,dmg:18},{n:"Dash Cut",kind:"dash",cd:7,range:3.5,dmg:18,slow:1.5}],ult:{n:"Flurry",kind:"nova",cd:30,r:2,dmg:110}},pipe:{slot:"weapon",atk:2,rate:.6,range:1.9,mult:1,sk:[{n:"Swing",kind:"nova",cd:3,r:1.7,dmg:20},{n:"Step",kind:"dash",cd:8,range:3,dmg:12,slow:2}],ult:{n:"Smash",kind:"nova",cd:32,r:2.8,dmg:90,stun:1}},pistol:{slot:"weapon",gun:12,atk:2,rate:.55,range:5,mult:.8,sk:[{n:"Quick Shot",kind:"line",cd:3,range:6,dmg:22,slow:1.2},{n:"Blast",kind:"nova",cd:7,r:1.7,dmg:24,stun:.4}],ult:{n:"Full Clip",kind:"line",cd:30,range:8,dmg:100}},bow:{slot:"weapon",gun:8,atk:2,rate:.85,range:6.5,mult:1.35,sk:[{n:"Pierce",kind:"line",cd:5,range:8,dmg:30},{n:"Pin",kind:"line",cd:9,range:7,dmg:10,slow:3}],ult:{n:"Nail Rain",kind:"area",cd:34,range:7,r:3,dmg:100}},rod:{slot:"weapon",atk:2,rate:.7,range:3,mult:1,sk:[{n:"Zap",kind:"area",cd:5,range:4.5,r:1.3,dmg:22,stun:.4},{n:"Static",kind:"nova",cd:10,r:2.6,dmg:10,slow:3}],ult:{n:"Surge",kind:"nova",cd:40,r:3.5,dmg:70,stun:2}},hook:{slot:"weapon",atk:2,rate:.65,range:3,mult:1.05,sk:[{n:"Yank",kind:"nova",cd:9,r:3.5,dmg:12,pull:1},{n:"Spin",kind:"nova",cd:4,r:1.8,dmg:24}],ult:{n:"Reel In",kind:"nova",cd:35,r:5,dmg:80,pull:1,stun:1}}},Oe=28;var Xu=[{id:"punk",n:"Horned punk",hp:120,dmg:15,sp:2.6,reach:1.3},{id:"crusher",n:"Crusher loader",hp:800,dmg:26,sp:1.5,reach:1.4},{id:"scavenger",n:"Junk scavenger",hp:110,dmg:11,sp:2.3,reach:1.2},{id:"riot",n:"Riot guard",hp:150,dmg:15,sp:2.1,reach:1.3},{id:"diver",n:"Dock diver",hp:170,dmg:16,sp:1.7,reach:1.8},{id:"cultist",n:"Pipe cultist",hp:120,dmg:13,sp:2,reach:1.3},{id:"stalker",n:"Masked stalker",hp:95,dmg:14,sp:3.2,reach:1.2},{id:"bearer",n:"Lantern bearer",hp:120,dmg:12,sp:2,reach:1.5},{id:"seller",n:"Crooked seller",hp:110,dmg:10,sp:2,reach:4.6},{id:"monk",n:"Shrine monk",hp:140,dmg:14,sp:2.2,reach:1.7},{id:"footman",n:"Chrome footman",hp:160,dmg:17,sp:2.2,reach:1.4},{id:"maiden",n:"Masked maiden",hp:95,dmg:11,sp:2.3,reach:4.8},{id:"guard_s",n:"Shock guard",hp:150,dmg:16,sp:2.2,reach:1.4},{id:"rifle",n:"Rifle android",hp:100,dmg:13,sp:1.8,reach:5},{id:"crawler",n:"Core crawler",hp:90,dmg:11,sp:2.8,reach:1.1},{id:"sawchief",n:"Saw-arm chief",hp:600,dmg:24,sp:2.6,reach:1.3},{id:"twin",n:"Twin-blade assassin",hp:420,dmg:24,sp:3.3,reach:1.3},{id:"lord",n:"Crowned blade lord",hp:850,dmg:34,sp:1.9,reach:1.6},{id:"captain",n:"Shield captain",hp:700,dmg:24,sp:1.7,reach:1.4},{id:"sniper",n:"Sniper",hp:420,dmg:55,sp:1.4,reach:6.5},{id:"handler",n:"K9 handler",hp:550,dmg:18,sp:2.1,reach:1.5},{id:"priest",n:"Junk priest",hp:500,dmg:16,sp:1.8,reach:1.5},{id:"van",n:"Armoured van bot",hp:900,dmg:22,sp:1.6,reach:1.5},{id:"giant",n:"Scrap giant",hp:850,dmg:28,sp:1.3,reach:4.6},{id:"knight",n:"Shield knight",hp:720,dmg:30,sp:1.3,reach:1.6},{id:"mech",n:"Cannon mech",hp:600,dmg:26,sp:1.2,reach:5},{id:"oni",n:"Neon Oni",hp:1600,dmg:18,sp:2.1,reach:2.1},{id:"shogun",n:"Chrome Shogun",hp:2300,dmg:18,sp:1.5,reach:2.1},{id:"vendor",n:"Vendor Mech",hp:1800,dmg:18,sp:1.3,reach:2.1},{id:"warden",n:"Block Warden",hp:1800,dmg:18,sp:1.2,reach:2.1},{id:"titan",n:"Harbor Titan",hp:2e3,dmg:18,sp:1.1,reach:2.1},{id:"komainu",n:"Stone Komainu",hp:1800,dmg:18,sp:1.9,reach:2.1},{id:"widow",n:"Wire Widow",hp:1600,dmg:18,sp:1.8,reach:2.1},{id:"leviathan",n:"Rust Leviathan",hp:2100,dmg:18,sp:1,reach:2.1},{id:"lantern",n:"Lantern Tyrant",hp:1700,dmg:18,sp:1.4,reach:2.1},{id:"fox",n:"Paper Fox",hp:1500,dmg:18,sp:2.4,reach:2.1},{id:"sentinel",n:"Core Sentinel",hp:2100,dmg:18,sp:1.1,reach:2.1}],wn=null,to=!0;try{to=localStorage.getItem("nrsound")!=="off"}catch{}function qu(){if(to)try{if(!wn){navigator.audioSession&&(navigator.audioSession.type="ambient");let n=new(window.AudioContext||window.webkitAudioContext);wn=hM(n)}wn.C.state!=="running"&&wn.C.resume()}catch{}}function hM(n){let t=n.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=6,t.attack.value=.002,t.release.value=.12;let e=n.createGain();e.gain.value=1.3,t.connect(e),e.connect(n.destination);let i=n.createBuffer(1,n.sampleRate*.5|0,n.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;return{C:n,out:t,noise:i,last:{}}}function Pe(n,t,e,i,s,r,a){let o=n.C.createOscillator(),l=n.C.createGain();o.type=e,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+r),l.gain.setValueAtTime(a,t),l.gain.exponentialRampToValueAtTime(.001,t+r),o.connect(l),l.connect(n.out),o.start(t),o.stop(t+r+.02)}function en(n,t,e,i,s,r,a,o=1){let l=n.C.createBufferSource(),c=n.C.createBiquadFilter(),h=n.C.createGain();l.buffer=n.noise,c.type=e,c.Q.value=o,c.frequency.setValueAtTime(i,t),c.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+r),h.gain.setValueAtTime(a,t),h.gain.exponentialRampToValueAtTime(.001,t+r),l.connect(c),c.connect(h),h.connect(n.out),l.start(t,Math.random()*.2),l.stop(t+r+.02)}var eo={charge:(n,t)=>{Pe(n,t,"sawtooth",70,240,.9,.22),Pe(n,t,"sine",45,120,1,.5)},swing:(n,t,e)=>en(n,t,"bandpass",700*e,2400*e,.12,1.5,.8),swingBig:(n,t,e)=>en(n,t,"bandpass",350*e,1700*e,.18,1.9,.7),hit:(n,t,e)=>{Pe(n,t,"sine",190*e,55,.11,.9),en(n,t,"lowpass",2600*e,300,.07,.7),en(n,t,"highpass",3e3,5e3,.025,.35)},hitBig:(n,t,e)=>{Pe(n,t,"sine",150*e,34,.24,1.1),Pe(n,t,"triangle",90*e,40,.12,.6),en(n,t,"lowpass",3600*e,200,.14,.95),en(n,t,"highpass",2500,6e3,.04,.5)},metal:(n,t,e)=>{Pe(n,t,"square",540*e,430*e,.1,.1),Pe(n,t,"triangle",1310*e,1180*e,.16,.16),Pe(n,t,"sine",170*e,60,.09,.7),en(n,t,"highpass",3500,6500,.05,.4)},down:(n,t,e)=>{Pe(n,t,"sine",120*e,30,.34,1),en(n,t,"lowpass",1800,120,.26,.7),en(n,t+.16,"lowpass",700,120,.12,.55)},boom:(n,t)=>{Pe(n,t,"sine",100,24,.5,1.2),en(n,t,"lowpass",4200,90,.42,1)},gun:(n,t,e)=>{en(n,t,"lowpass",5200*e,400,.09,.8),Pe(n,t,"square",320*e,70,.06,.25)},zap:(n,t,e)=>{Pe(n,t,"sawtooth",900*e,180,.12,.3),en(n,t,"bandpass",3200,900,.09,.25,2)},hurt:(n,t,e)=>{Pe(n,t,"sine",130*e,42,.17,.9),en(n,t,"lowpass",900,150,.12,.6)},miss:(n,t,e)=>en(n,t,"bandpass",1800*e,900,.09,1.3,.9),grab:(n,t)=>{Pe(n,t,"triangle",620,640,.06,.18),Pe(n,t+.06,"triangle",930,960,.09,.18)},heal:(n,t)=>{Pe(n,t,"sine",420,440,.18,.2),Pe(n,t+.09,"sine",630,660,.26,.2)}};function Le(n,t=.03){if(!to||!wn||wn.C.state!=="running")return;let e=wn.C.currentTime;e-(wn.last[n]||-9)<t||(wn.last[n]=e,eo[n](wn,e,.92+Math.random()*.16))}for(let n of["pointerdown","touchend","keydown"])addEventListener(n,qu,!0);document.addEventListener("visibilitychange",()=>{wn&&(document.hidden?wn.C.suspend():qu())});eo.thud=(n,t,e)=>{Pe(n,t,"sine",78*e,26,.42,1.3),Pe(n,t,"triangle",52*e,30,.3,.8),en(n,t,"lowpass",520,70,.3,.9)};eo.crack=(n,t,e)=>{en(n,t,"highpass",1800*e,5200,.05,1.1),Pe(n,t,"square",210*e,48,.09,.45),Pe(n,t+.02,"sine",62*e,24,.3,1.2)};eo.warn=(n,t)=>{Pe(n,t,"sawtooth",190,420,.5,.16),Pe(n,t+.5,"square",520,500,.12,.12)};eo.charge=(n,t)=>{Pe(n,t,"sawtooth",70,620,.55,.22),en(n,t,"bandpass",300,3600,.55,.9,1.2)};var Yp=()=>to,Zp=n=>{to=n,n?qu():wn&&wn.C.suspend()};function Yu(n){let{T:t,HAND:e,TAU:i,rnd:s,hdr:r,add:a,live:o,flash:l,glow:c,ring:h,sparks:d,smoke:u,scorch:f,burst:p,streak:v,slashArc:m,strike:g,snd:x,jab:S,after:y,task:R,play:b,look:_,say:E,freeze:P,dim:C,low:D,foes:z,around:L,free:G}=n,B=()=>n.me(),X=(W,T,$,Y)=>({u:W+Math.cos(Y)*$,v:T+Math.sin(Y)*$}),k=(W,T)=>Math.hypot(W.u-T.u,W.v-T.v)/t,st=()=>z.filter(W=>!W.dead),J=(W,T)=>n.api().M.buildings.some($=>W>$.u0&&W<$.u1&&T>$.v0&&T<$.v1),q=(W,T,$,Y,it,O,Q=0,ct=0,ot=$)=>{let A=new ae(new Pn(T,ot,$),new tn({color:O?r(it,O):it}));return A.position.set(Y+T/2,Q,ct),W.add(A),A};function vt(W){let T=new Ke;if(W==="cutter"&&(q(T,19,3.4,6,"#0b090e"),q(T,17,1.8,7,"#c9c6d4"),q(T,10,.8,13,"#8ffcff",2,1)),W==="pipe"&&(q(T,30,3.6,3,"#0b090e"),q(T,28,2.4,4,"#8d93a3"),q(T,6,5.4,27,"#0b090e"),q(T,4,4,28,"#b9c0d0"),q(T,7,3,4,"#8a5a3a"),q(T,14,.7,10,"#ffb060",1.6,1.6)),W==="pistol"&&(q(T,13,4,5,"#0b090e",0,1,0,5),q(T,11,2.6,6,"#6b6f80",0,1.4,0,3),q(T,4,3,7,"#3a2a24",0,-2,0,5),q(T,2,1.6,17,"#ffce78",2.4,1.6)),W==="bow"&&(q(T,17,3,5,"#3a2a24"),q(T,15,1.4,6,"#c9c6d4",0,1.6),q(T,2.4,20,17,"#0b090e",0,0,0,2.4),q(T,1.4,18,17.5,"#b08050",0,0,0,1.6),q(T,8,.9,16,"#9fe8ff",1.8,1.8)),W==="rod"&&(q(T,22,3,4,"#0b090e"),q(T,19,1.8,5,"#4a5068"),q(T,6,4.6,24,"#0b090e"),q(T,5,3.4,24.5,"#7fd8ff",2.6),q(T,2,5,17,"#7fd8ff",1.8)),W==="hook"){for(let $=0;$<4;$++)q(T,3,$%2?3:1.2,6+$*3.4,"#aab0c0",0,0,0,$%2?1.2:3);q(T,7,2.4,20,"#c9c6d4"),q(T,2.4,2.4,25,"#c9c6d4",0,0,4,2.4),q(T,6,2,20,"#ffce78",1.4,0,5)}return T.visible=!1,T}let St=new Pn(1,1,1),Ft=(W,T)=>new tn({color:T?r(W,T):W,transparent:!0});function tt(W,T,{color:$="#7fd8ff",life:Y=.2,width:it=5,ya:O=e,yb:Q=e,jit:ct=13}={}){let ot=D()?6:11,A=new Float32Array((ot+1)*6),M=[];for(let ht=0;ht<ot;ht++){let Z=ht*2;M.push(Z,Z+1,Z+2,Z+1,Z+3,Z+2)}let F=new Ke,rt=[[it,$,1.5],[it*.32,"#ffffff",1.6]].map(([ht,Z,et])=>{let gt=new Ee;gt.setAttribute("position",new Ge(A.slice(),3)),gt.setIndex(M);let Mt=new ae(gt,a({color:r(Z,et)}));return Mt.frustumCulled=!1,Mt.userData.w=ht,F.add(Mt),Mt}),j=0,ut=ht=>{if(ht>=j){j=ht+.2;let Z=T.u-W.u,et=T.v-W.v,gt=Math.hypot(Z,et)||1,Mt=-et/gt,I=Z/gt,nt=[];for(let at=0;at<=ot;at++){let pt=at/ot,mt=at&&at<ot?s(-ct,ct):0,yt=at&&at<ot?s(-ct,ct)*.6:0;nt.push([W.u+Z*pt+Mt*mt,O+(Q-O)*pt+yt,W.v+et*pt+I*mt])}for(let at of rt){let pt=at.geometry.attributes.position,mt=at.userData.w/2;nt.forEach(([yt,Wt,dt],ee)=>{pt.setXYZ(ee*2,yt+Mt*mt,Wt+mt*.7,dt+I*mt),pt.setXYZ(ee*2+1,yt-Mt*mt,Wt-mt*.7,dt-I*mt)}),pt.needsUpdate=!0}}for(let Z of rt)Z.material.opacity=ht<.5?1:(1-ht)*2};ut(0),o(F,Y,ut)}let Tt=(W,T,$)=>{tt({u:W-40,v:T-40},{u:W,v:T},{ya:260,yb:4,width:$?11:7,jit:$?24:15,life:$?.32:.22}),h(W,T,$?46:28,"#bfefff",.25,1.3),c(W,T,$?90:55,"#4fb8ff",.35,.8),l(W,T,"#9fdcff",$?22e3:15e3,.22,230),d(W,T,6,1,0,$?18:9,["#e8fbff","#7fd8ff"],1.1,i),f(W,T,s(0,i),$?60:34)};function Lt(W,T=.09,$=.1,Y=.14,it="#ffce78"){let O=new Ke,Q=[];for(let F=0;F<34;F++){let rt=new ae(St,Ft(F%2?"#aab0c0":"#6b6f80"));O.add(rt),Q.push(rt)}let ct=new ae(St,Ft(it,1.7)),ot=new ae(St,Ft(it,1.7));O.add(ct,ot);let A=T+$+Y,M=F=>{let rt=F*A,j=rt<T?rt/T:rt<T+$?1:1-(rt-T-$)/Y,ut=B(),ht=W(),Z=ht.u-ut.u,et=ht.v-ut.v,gt=Math.hypot(Z,et)*Math.max(0,j),Mt=Math.atan2(et,Z),I=Math.min(34,gt/6|0),nt=(1-j)*14;Q.forEach((mt,yt)=>{if(mt.visible=yt<I,yt<I){let Wt=(yt+1)/(I+1);mt.position.set(ut.u+Math.cos(Mt)*gt*Wt,e-Math.sin(Wt*Math.PI)*nt,ut.v+Math.sin(Mt)*gt*Wt),mt.rotation.y=-Mt,mt.scale.set(6.5,yt%2?3.6:1.4,yt%2?1.4:3.6)}});let at=ut.u+Math.cos(Mt)*gt,pt=ut.v+Math.sin(Mt)*gt;ct.position.set(at,e,pt),ct.rotation.y=-Mt,ct.scale.set(9,3,3),ot.position.set(at+Math.cos(Mt+2.2)*5,e,pt+Math.sin(Mt+2.2)*5),ot.rotation.y=-(Mt+2.2),ot.scale.set(8,2.4,2.4)};M(0),o(O,A,M)}function kt(W,T,$,Y,it,O=16){let Q=new Ke,ct=new ae(St,Ft("#d8dbe6")),ot=new ae(St,Ft("#9fe8ff",1.8));return ct.scale.set(O,2,2),ot.scale.set(3,4,4),ot.position.x=O/2,Q.add(ct,ot),Q.position.set(W,$,T),Q.rotation.order="YZX",Q.rotation.y=-Y,Q.rotation.z=it,Q}let wt=(W,T,$,Y=2.4)=>{let it=kt(W,T,6,$,-1.1);o(it,Y,O=>{for(let Q of it.children)Q.material.opacity=O<.7?1:(1-O)/.3})},Vt=(W,T,$)=>{let Y=new ae(St,Ft("#ffce78",1.2)),it=$+2+s(-.4,.4),O=s(30,60);Y.scale.set(4,2,2);let Q=e,ct=s(60,100),ot=W,A=T,M=0;o(Y,.9,F=>{let rt=(F-M)*.9;M=F,ct-=380*rt,Q=Math.max(1,Q+ct*rt),Q>1&&(ot+=Math.cos(it)*O*rt,A+=Math.sin(it)*O*rt,Y.rotation.x+=rt*18),Y.position.set(ot,Q,A),Y.material.opacity=F<.7?1:(1-F)/.3})},Me=(W,T,$,Y)=>{let it=X(W,T,22,$);p(it.u,it.v,Y?44:28,!0),l(it.u,it.v,"#ffc070",Y?2e4:11e3,.12,190),u(it.u,it.v,Y?3:1,8,"#8a8490"),Vt(W,T,$),S(-Math.cos($),-Math.sin($),Y?7:3.5)};function Ht(W,T,{speed:$=900,dmg:Y,pierce:it,color:O="#ffe2a0",width:Q=4,len:ct=34,slow:ot=0,big:A=!0,body:M,onEnd:F}){let rt=B(),j=rt.u+Math.cos(W)*14,ut=rt.v+Math.sin(W)*14,ht=new Set,Z=0,et=M?M(j,ut):null;et&&o(et,T/$+.05,()=>{let gt=X(j,ut,Z,W);et.position.set(gt.u,e,gt.v)}),R(gt=>{let Mt=$*gt;for(let nt=0;nt<Mt;nt+=6){Z+=Math.min(6,Mt-nt);let at=X(j,ut,Z,W),pt=Z>=T||J(at.u,at.v);for(let mt of st())if(!ht.has(mt)&&Math.hypot(mt.u-at.u,mt.v-at.v)<(mt.heavy?24:15)){ht.add(mt),g(mt,Y,A),ot&&(mt.slow=ot),it||(pt=!0);break}if(pt)return v(X(j,ut,Math.max(0,Z-ct*2),W),at,O,Q,.16,e,1.2),d(at.u,at.v,e,-Math.cos(W),-Math.sin(W),6,["#fff4dc",O],.8),et&&(et.visible=!1),F&&F(at,ht),!0}let I=X(j,ut,Z,W);return v(X(j,ut,Math.max(0,Z-ct),W),I,O,Q,.07,e,1.3),!1})}let Kt=(W,T)=>{W.dead||(W.stun=Math.max(W.stun,W.heavy?T*.5:T),n.unwarn(W))},he=(W,T=1.1)=>{!W.dead&&!W.heavy&&(W.shove=0,W.pull=T*t,n.unwarn(W))};function lt(W,T,$,Y){for(let it=0;it<(D()?5:9);it++){let O=it/9*i+s(-.3,.3),Q=X(W,T,$*.55,O);f(Q.u,Q.v,O,$*s(.7,1.1)),v({u:W,v:T},X(W,T,$*s(.7,1.15),O),Y,4,.3,3,1)}for(let it=0;it<(D()?6:16);it++){let O=new ae(St,Ft(it%3?"#6d6878":"#4a4652")),Q=s(0,i),ct=s(40,150),ot=s(2,5);O.scale.set(ot,ot,ot);let A=W,M=T,F=3,rt=s(90,210),j=0;o(O,.8,ut=>{let ht=(ut-j)*.8;j=ut,rt-=520*ht,F=Math.max(1,F+rt*ht),F>1&&(A+=Math.cos(Q)*ct*ht,M+=Math.sin(Q)*ct*ht,O.rotation.x+=ht*9,O.rotation.z+=ht*7),O.position.set(A,F,M),O.material.opacity=ut<.6?1:(1-ut)/.4})}h(W,T,$,Y,.35,1.3),h(W,T,$*1.35,"#ffffff",.45,.8),u(W,T,D()?5:13,22,"#8a8290")}let bt={melee:(W,T,$,Y,it)=>{n.swing(Y,it,$?.26:.2),m(B().u,B().v,Y-it/2,it,n.range()*t*($?1.12:.95),$?.3:.22,{big:$,color:"#ffb060",k:1.1}),$&&(lt(W.u,W.v,26,"#ffb060"),l(W.u,W.v,"#ff9a40",18e3,.2,180))},fire(W,T,$){let{u:Y,v:it}=B();if(W===0){let O=$.r*t;n.root(.36),b("slash",{w:.16}),x("charge"),y(.16,()=>{n.swing(T,5.8,.26),x("swingBig"),x("thud"),m(Y,it,T-2.4,5.8,O*1.1,.38,{big:!0,color:"#ff9a40",k:1.2}),m(Y,it,T-2.8,5,O*.75,.3,{color:"#ffd9a0",y:e-9}),lt(Y,it,O*.8,"#ffb060"),l(Y,it,"#ff9a40",2e4,.3,250);for(let Q of L(Y,it,$.r))g(Q,$.dmg,!0)})}else if(W===1){let O=n.dashTo(T,$.range,"#ffb060");if(!O)return!1;n.swing(T,2.4,.2),x("swingBig"),x("thud"),v({u:Y,v:it},O,"#ffb060",26,.4,e-14,.9);for(let Q=1;Q<=4;Q++){let ct={u:Y+(O.u-Y)*Q/4,v:it+(O.v-it)*Q/4};y(.03*Q,()=>{u(ct.u,ct.v,2,15,"#8a8290"),f(ct.u,ct.v,T,34)})}y(.1,()=>{for(let Q of O.seen)g(Q,$.dmg,!0),Q.slow=$.slow;h(O.u,O.v,30,"#ffb060",.3)})}else{let O=$.r*t;n.root(1.05),b("slash",{w:.55}),x("charge"),E("SMASH","#ffb060"),C(.4),n.hop(.55,34),n.swing(T,.001,.55),h(Y,it,O,"#ffb060",.55,1.1),y(.55,()=>{C(1),n.swing(T+2,-4,.14),P(.3),x("boom"),x("thud"),x("crack"),x("hitBig"),S(0,1,24),p(Y,it,130,!0),lt(Y,it,O,"#ffb060"),lt(Y,it,O*.55,"#fff0c8"),c(Y,it,O*1.8,"#ff8a30",.7,.7),l(Y,it,"#ffc070",26e3,.55,380,60);for(let Q of L(Y,it,$.r))g(Q,$.dmg,!0),Kt(Q,$.stun)})}}},xt={basic(W,T,$){b("slash",{w:0}),n.swing($,0,.18),Me(B().u,B().v,$),x("gun",0),Ht($,Math.min(n.range()*t,k(B(),W)*t+30),{dmg:T,big:!1,speed:1100,width:3})},fire(W,T,$){let{u:Y,v:it}=B();if(W===0)n.root(.22),b("slash",{w:0,hold:.1}),n.swing(T,0,.25),Me(Y,it,T,!0),x("gun"),x("crack"),Ht(T,$.range*t,{dmg:$.dmg,slow:$.slow,speed:1200,width:8,len:60,color:"#ffce78"});else if(W===1){let O=$.r*t;n.root(.3),b("slash",{w:.06,hold:.1}),y(.06,()=>{n.swing(T,i,.2),x("boom"),x("gun"),P(.12),S(0,1,14);for(let Q=0;Q<8;Q++){let ct=T+Q*i/8,ot=X(Y,it,O*.55,ct);p(ot.u,ot.v,30,!0),v(X(Y,it,12,ct),X(Y,it,O*1.1,ct),"#ffb860",9,.18,e,1.2),Vt(Y,it,ct)}h(Y,it,O,"#ffb860",.3),h(Y,it,O*.7,"#ffffff",.22),c(Y,it,O*1.6,"#ff9a30",.35,.7),l(Y,it,"#ffc070",22e3,.28,260),u(Y,it,D()?4:10,16),f(Y,it,T,O*1.6);for(let Q of L(Y,it,$.r))g(Q,$.dmg,!0),Kt(Q,$.stun)})}else{n.root(.28+10*.075),b("slash",{w:.2,hold:10*.075}),E("FULL CLIP","#ffce78"),x("charge"),n.swing(T,0,.28+10*.075);for(let Q=0;Q<10;Q++)y(.2+Q*.075,()=>{let ct=T+s(-.07,.07);b("slash",{w:0,hold:.1}),Me(B().u,B().v,ct,Q===9),x("gun",0),Q===9&&(x("boom"),P(.2)),Ht(ct,$.range*t,{dmg:$.dmg/10,pierce:!0,speed:1400,width:Q===9?10:5,len:70,color:Q%2?"#ff8a3a":"#ffe2a0"})})}}},Dt=W=>(T,$)=>kt(T,$,e,W,0,20),Et={basic(W,T,$){b("slash",{w:.1}),n.swing($,0,.3),x("charge",0),y(.1,()=>{x("swing"),S(-Math.cos($),-Math.sin($),2.5),Ht($,Math.min(n.range()*t,k(B(),W)*t+30),{dmg:T,big:!1,speed:780,width:2.5,color:"#cfeeff",body:Dt($),onEnd:Y=>wt(Y.u,Y.v,$)})})},fire(W,T,$){let{u:Y,v:it}=B();if(W<2){let O=W===1,Q=O?"#7fb8ff":"#9ffff0";n.root(.4),b("slash",{w:.22,hold:.1}),n.swing(T,0,.42),x("charge"),c(Y+Math.cos(T)*16,it+Math.sin(T)*16,22,Q,.22,1),y(.22,()=>{x("swing"),x("crack"),P(.07),S(-Math.cos(T),-Math.sin(T),8),l(Y,it,Q,13e3,.15,170),h(Y+Math.cos(T)*18,it+Math.sin(T)*18,20,Q,.2),Ht(T,$.range*t,{dmg:$.dmg,pierce:!O,slow:$.slow||0,speed:O?900:1250,width:O?6:11,len:O?46:110,color:Q,body:(ct,ot)=>{let A=kt(ct,ot,e,T,0,O?24:34);return A.scale.setScalar(1.4),A},onEnd:(ct,ot)=>{if(wt(ct.u,ct.v,T,3),O)for(let A of ot){h(A.u,A.v,24,Q,.5);for(let M=0;M<3;M++){let F=M*i/3;wt(A.u+Math.cos(F)*13,A.v+Math.sin(F)*13,F+Math.PI,$.slow)}}}})})}else{let O=n.spot(T,$.range),Q=$.r*t,ct=D()?22:48,ot=5;n.root(.6),b("slash",{w:.4,hold:.15}),E("NAIL RAIN","#9fe8ff"),x("charge"),n.swing(T,0,.55),C(.45),h(O.u,O.v,Q,"#9fe8ff",.9,1.4),c(O.u,O.v,Q*1.2,"#2a7fff",1.8,.5);for(let A=0;A<ct;A++)y(.4+A*1.1/ct,()=>{let M=s(0,i),F=Math.sqrt(Math.random())*Q,rt=O.u+Math.cos(M)*F,j=O.v+Math.sin(M)*F,ut=kt(rt,j,230,0,-1.45,22);o(ut,.16,ht=>ut.position.set(rt-30*(1-ht),6+224*(1-ht),j-30*(1-ht))),y(.16,()=>{wt(rt,j,s(-.5,.5),s(1.4,2.6)),d(rt,j,4,1,0,3,["#e8fbff","#9fe8ff"],.6,i),A%4===0&&(x("hit",0),u(rt,j,1,9),l(rt,j,"#9fdcff",9e3,.14,150))})});for(let A=0;A<ot;A++)y(.62+A*.24,()=>{let M=A===ot-1;for(let F of L(O.u,O.v,$.r))g(F,$.dmg/ot,M),M||Kt(F,.2);S(0,1,M?12:4),M&&(C(1),x("boom"),P(.16),h(O.u,O.v,Q*1.2,"#e8fbff",.4))})}}},Qt=(W,T,$)=>st().filter(Y=>Y!==W&&!$.has(Y)&&k(Y,W)<=T).sort((Y,it)=>k(Y,W)-k(it,W))[0];function Bt(W,T){tt(B(),W,{width:T,ya:e+4});let $=new Set([W]),Y=W;for(let it=0;it<2;it++){let O=Qt(Y,2.2,$);if(!O)break;$.add(O),tt(Y,O,{width:T*.55}),d(O.u,O.v,e,1,0,5,["#e8fbff","#7fd8ff"],.7,i),O.flash=.1,Y=O}}return{model:vt,shared:St,sets:{pipe:bt,pistol:xt,bow:Et,rod:{basic(W,T,$){b("slash",{w:.05}),n.swing($,0,.25),y(.05,()=>{W.dead||(x("zap"),Bt(W,6),l(W.u,W.v,"#7fd8ff",12e3,.15,170),g(W,T,!1))})},fire(W,T,$){let{u:Y,v:it}=B(),O=$.r*t;if(W===0){let Q=n.spot(T,$.range);n.root(.34),b("slash",{w:.16,hold:.1}),n.swing(T,0,.36),x("charge"),h(Q.u,Q.v,O,"#7fd8ff",.2,1.2),tt(B(),Q,{width:2.5,life:.16,ya:e+4,yb:8}),y(.18,()=>{x("boom"),x("zap"),P(.14),S(0,1,12),Tt(Q.u,Q.v,!0),h(Q.u,Q.v,O,"#bfefff",.3);for(let ct of L(Q.u,Q.v,$.r))tt(Q,ct,{width:4,ya:8}),g(ct,$.dmg,!0),Kt(ct,$.stun)})}else if(W===1)n.root(.3),b("slash",{w:.1,hold:.1}),y(.1,()=>{x("zap"),x("swingBig"),S(0,1,8),h(Y,it,O,"#7fd8ff",.4,1.6),l(Y,it,"#7fd8ff",18e3,.3,260);for(let Q of L(Y,it,$.r))tt({u:Y,v:it},Q,{width:6,life:.3}),g(Q,$.dmg,!0),Q.slow=$.slow;for(let Q=0;Q<(D()?6:14);Q++)y(Q*(D()?.47:.2),()=>{let ct=s(0,i),ot=X(Y,it,s(.2,1)*O,ct);tt(ot,X(ot.u,ot.v,s(20,44),s(0,i)),{width:3,ya:4,yb:4,jit:7,life:.16}),c(ot.u,ot.v,22,"#3a9fff",.2,.7)});h(Y,it,O,"#3a7fbf",2.8,.6)});else{n.root(1.5),b("slash",{w:.6,hold:.8}),E("SURGE","#7fd8ff"),x("charge"),C(.18),n.swing(T,0,1.5);for(let Q=0;Q<8;Q++)y(Q*.07,()=>{let ct=s(0,i),ot=X(Y,it,s(50,90),ct);tt(ot,{u:Y,v:it},{width:3,ya:s(0,60),yb:e,life:.14})});for(let Q=0;Q<(D()?7:14);Q++)y(.6+Q*.05,()=>{let ct=Q*2.4,ot=X(Y,it,O*Math.sqrt((Q+.5)/14),ct);Tt(ot.u,ot.v,Q%5===0),Q%2&&x("zap",0),S(s(-1,1),s(-1,1),7)});y(1.3,()=>{C(1),P(.3),x("boom"),x("thud"),x("zap"),S(0,1,22),h(Y,it,O,"#e8fbff",.55,1.4),c(Y,it,O*1.7,"#4fb8ff",.7,.5),l(Y,it,"#cfefff",24e3,.55,400,80);for(let Q of L(Y,it,$.r))tt({u:Y,v:it},Q,{width:8,life:.34}),Tt(Q.u,Q.v,!0),g(Q,$.dmg,!0),Kt(Q,$.stun)})}}},hook:{basic(W,T,$){b("slash",{w:.05,hold:.08});let Y={u:W.u,v:W.v};Lt(()=>W.dead?Y:W,.09,.04,.13),x("swing"),y(.09,()=>{W.dead||(x("metal"),g(W,T,!1),W.shove=0)})},fire(W,T,$){let{u:Y,v:it}=B(),O=$.r*t;if(W===0){n.root(.55),b("slash",{w:.14,hold:.25}),x("swingBig");let Q=L(Y,it,$.r),ct=Q.length?Q.map(ot=>()=>ot):[0,1,2,3,4].map(ot=>()=>X(Y,it,O,T+ot*i/5));for(let ot of ct)Lt(ot,.14,.16,.2);h(Y,it,O,"#ffce78",.3,.8),y(.15,()=>{x("metal"),P(.08);for(let ot of Q)g(ot,$.dmg,!1),he(ot)}),y(.32,()=>{S(0,1,12),h(Y,it,34,"#ffce78",.3,1.5),u(Y,it,D()?3:8,15)})}else if(W===1){n.root(.5),b("slash",{w:.06,hold:.36}),x("swingBig");for(let Q of[0,Math.PI])Lt(()=>X(B().u,B().v,O,T+Q+n.clock()*17),.08,.3,.08,Q?"#ff9a6a":"#ffce78");m(Y,it,T,i*1.9,O,.45,{big:!0,color:"#ffce78",k:1}),m(Y,it,T+Math.PI,i*1.9,O,.45,{color:"#ff7a4a",y:e-6}),y(.2,()=>{x("metal"),h(Y,it,O,"#ffce78",.3),l(Y,it,"#ffc070",16e3,.3,240),S(0,1,11);for(let Q of L(Y,it,$.r))g(Q,$.dmg,!0)}),y(.34,()=>{x("swing"),u(Y,it,D()?3:9,14)})}else{n.root(1.35),b("slash",{w:.3,hold:.8}),E("REEL IN","#ffce78"),x("charge"),C(.25);let Q=L(Y,it,$.r),ct=Q.length?Q.map(ot=>()=>ot):Array.from({length:8},(ot,A)=>()=>X(Y,it,O,A*i/8));for(let ot of ct)Lt(ot,.3,.5,.28);h(Y,it,O,"#ffce78",.5,1.1);for(let ot of Q)Kt(ot,1.4),y(.3,()=>{ot.dead||(p(ot.u,ot.v,30),x("metal",0))});y(.62,()=>{x("swingBig"),x("charge");for(let ot of Q)he(ot,.9)}),y(1.05,()=>{C(1),P(.3),x("boom"),x("thud"),x("crack"),x("hitBig"),S(0,1,22),p(Y,it,110,!0),lt(Y,it,2.2*t,"#ffce78"),c(Y,it,3.4*t,"#ff9a30",.6,.7),l(Y,it,"#ffd9a0",24e3,.5,340,60);for(let ot of Q)g(ot,$.dmg,!0),Kt(ot,$.stun)})}}}}}}var Ue=n=>document.getElementById(n),nm=Math.sqrt(2/3),Un=Math.PI*2,un=31*nm,Be=(n,t)=>n+Math.random()*(t-n),Jp=(n,t,e)=>Math.max(t,Math.min(e,n)),Gt,ft,ao=0,Nn=0,De=0,no=1,Vi=1,us=1,Gs=1,dn=!1,Bs=200,Gc=0,He=null,Re=null,Jr=!1,oo=0,$p=-9,kr=0,Tn=0,uM=0,vi=null,io=Yp(),Gi=null,me=null,Xr=[],ii=null,hn=null,Kp=0;function Qu(){hn&&(ft.u=hn.u+hn.du,ft.v=hn.v+hn.dv,Gt.hero.x=ft.u-ft.v,Gt.hero.y=(ft.u+ft.v)/2,hn=null)}var ju=1.85,Hc=(n,t)=>Xr.push({t:n,fn:t}),qr=()=>me?.k==="down",Si=(n,t)=>{me={k:n,t:0,w:0,...t},fo()};function dM(){let n=me.t;if(me.k==="slash"){if(n<me.w)return n<me.w*.5?0:1;let t=n-me.w;return t>.22+(me.hold||0)?-1:t<.06?2:t<.14+(me.hold||0)?3:4}return me.k==="dash"?n<.18?5+Math.min(2,n/.06|0):n<.28?8:-1:me.k==="hurt"?n<.3?9+Math.min(2,n/.1|0):-1:n<.6?12+(n/.1|0):n<1.5?17:n<ju?14-Math.min(2,(n-1.5)/.117|0):-1}function fo(){if(!ii)return;let n=me?dM():-1;n<0&&(me=null),ii.visible=!!me,ft.m.visible=!me,me&&(Gt.frame(ii,n,Gt.hero.dir,18,8),ii.position.set(ft.u,0,ft.v),ii.material.emissive.copy(ft.m.material.emissive))}var im=1,$r=0,Ae={u:.707,v:.707},Mi=[0,0,0],ho=[],yn=[],Bc=[],Gr=[],bi=(n,t)=>Math.hypot(n.u-t.u,n.v-t.v)/Oe,td={cutter:"Box Cutter",pipe:"Street Pipe",pistol:"Scrap Pistol",bow:"Nail Bow",rod:"Shock Rod",hook:"Chain Hook"},Hi="cutter",En=Wu.cutter,zs=null,Vr=[],lo={},Wr=0,Qp=1,jp=0,sm=()=>ho.splice(0,3,En.sk[0],En.sk[1],En.ult);sm();var po=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);let i=new mi(e);return i.magFilter=i.minFilter=xe,i.generateMipmaps=!1,i},fM=po(64,(n,t)=>{let e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#777"),e.addColorStop(1,"#000"),n.fillStyle=e,n.fillRect(0,0,t,t)}),pM=po(16,n=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){let i=Math.hypot(e-7.5,t-7.5)/7.5;i<1&&Math.random()>i*.6&&(n.fillStyle=`rgba(255,255,255,${1-i*.6})`,n.fillRect(e,t,1,1))}}),Zu=po(64,n=>{for(let t=0;t<520;t++){let e=Be(0,Un),i=Math.abs(Be(-1,1))*Be(.3,1),s=32+Math.cos(e)*i*30,r=32+Math.sin(e)*i*7;n.fillStyle=`rgba(6,4,8,${Be(.35,.8)*(1-i*.6)})`,n.fillRect(s|0,r|0,2,2)}}),mM=po(64,n=>{n.fillStyle="#fff",n.beginPath();for(let t=0;t<18;t++){let e=t/18*Un,i=t%2?7+Math.random()*3:21+Math.random()*11;n.lineTo(32+Math.cos(e)*i,32+Math.sin(e)*i)}n.fill()}),fs=n=>new tn({transparent:!0,blending:Ds,depthWrite:!1,side:ln,forceSinglePass:!0,...n}),Xi=(n,t)=>new te(n).multiplyScalar(t);function Ei(n,t,e,i){Gt.scene.add(n),Bc.push({mesh:n,t:0,life:t,step:e,keep:i})}var Vc=new zn(1,1).rotateX(-Math.PI/2);function Kr(n,t,e,i,s,r=1){let a=new ae(Vc,fs({map:fM,color:Xi(i,r*.34)}));a.position.set(n,1.4,t),a.scale.set(e*2,1,e*2),Ei(a,s,o=>a.material.opacity=1-o)}function Wc(n,t,e,i){for(let[s,r,a]of[["#ff8a20",1,.17],["#ffe6b0",.45,.11]]){let o=new br(new Cs({map:mM,color:Xi(s,i?.4:.36),transparent:!0,blending:Ds,depthWrite:!1,depthTest:!1}));o.position.set(n,un,t),o.material.rotation=Math.random()*Un,Ei(o,a,l=>{o.scale.setScalar(e*r*(.55+.6*Math.min(1,l*3))),o.material.opacity=l<.5?1:(1-l)*2})}}function Hs(n,t,e,i){let s=new ae(Vc,new tn({map:Zu,transparent:!0,depthWrite:!1}));s.position.set(n,.8+Math.random()*.2,t),s.rotation.y=-e,s.scale.set(i,1,i*.75),Ei(s,9,a=>s.material.opacity=a<.6?1:(1-a)/.4);let r=new ae(Vc,fs({map:Zu.userData.hot||(Zu.userData.hot=po(64,a=>{for(let o=0;o<64;o++)a.fillStyle=`rgba(255,255,255,${1-Math.abs(o-32)/32})`,a.fillRect(o,31+(Math.random()*3|0)-1,1,2)})),color:Xi("#ff6a20",.55)}));r.position.set(n,1.1,t),r.rotation.y=-e,r.scale.set(i*.8,1,i*.8),Ei(r,1.1,a=>r.material.opacity=1-a)}function Oc(n,t){let i=[],s=[],r=[];for(let o=0;o<=28;o++){let l=o/28,c=-n*(1-l),h=Math.pow(l,1.6),d=1-(1-t)*Math.pow(Math.sin(l*Math.PI*.82),.8);if(i.push(Math.cos(c),0,Math.sin(c),Math.cos(c)*d,0,Math.sin(c)*d),s.push(h,h,h,h*.12,h*.12,h*.12),o<28){let u=o*2;r.push(u,u+2,u+1,u+2,u+3,u+1)}}let a=new Ee;return a.setAttribute("position",new re(i,3)),a.setAttribute("color",new re(s,3)),a.setIndex(r),a}var Ju={big:[Oc(3.6,.5),Oc(3.3,.91)],small:[Oc(2.2,.66),Oc(2,.94)]};function ds(n,t,e,i,s,r,{color:a="#2ff3ff",big:o=!1,y:l=un,tilt:c=0,k:h=1.05}={}){let d=new Ke,u=Ju[o?"big":"small"],f=Math.sign(i)||1;[[u[0],a,h],[u[1],"#d8ffff",h*.95]].forEach(([p,v,m])=>{let g=new ae(p,fs({vertexColors:!0,color:Xi(v,m)}));g.scale.set(s,1,s*f),d.add(g)}),d.position.set(n,l,t),d.rotation.order="YXZ",d.rotation.x=c,Ei(d,r,p=>{let v=1-Math.pow(1-Math.min(1,p*1.7),3);d.rotation.y=-(e+i*v);for(let m of d.children)m.material.opacity=p<.45?1:(1-p)/.55})}function ks(n,t,e,i,s,r=un,a=1.05){let o=t.u-n.u,l=t.v-n.v,c=Math.hypot(o,l)||1,h=-l/c*i/2,d=o/c*i/2,u=n.u+o*.65,f=n.v+l*.65,p=new Ee;p.setAttribute("position",new re([n.u,r,n.v,u+h,r,f+d,t.u,r,t.v,u-h,r,f-d],3)),p.setAttribute("color",new re([.05,.05,.05,1,1,1,.7,.7,.7,1,1,1],3)),p.setIndex([0,1,2,0,2,3]);let v=new ae(p,fs({vertexColors:!0,color:Xi(e,a)}));return v.frustumCulled=!1,Ei(v,s,m=>v.material.opacity=1-m*m),v}var uo=[];function Wi(n,t,e,i,s=.3,r=230,a=34){let o=dn?1:3,l=uo.slice(0,o).find(c=>c.t>=c.life)||uo.slice(0,o).sort((c,h)=>c.left()-h.left())[0];l&&(Object.assign(l,{t:0,life:s,power:i*.28}),l.o.position.set(n,a,t),l.o.color.set(e),l.o.distance=r)}var Xc=260,yi={pos:new Float32Array(Xc*3),col:new Float32Array(Xc*3),p:[],next:0},Br;function Vs(n,t,e,i,s,r,a,o=1,l=1.9){dn&&(r=Math.ceil(r*.4));for(let c=0;c<r;c++){let h=Math.atan2(s,i)+Be(-l,l)/2,d=Be(60,210)*o,u=new te(a[Math.random()*a.length|0]).multiplyScalar(2);yi.p[yi.next]={u:n,v:t,y:e+Be(-6,6),x:Math.cos(h)*d,z:Math.sin(h)*d,w:Be(20,150)*o,a:Be(.25,.75),c:u},yi.next=(yi.next+1)%Xc}}function wi(n,t,e,i=16,s="#77707f"){dn&&(e=Math.ceil(e*.4));for(let r=0;r<e;r++){let a=new br(new Cs({map:pM,color:s,transparent:!0,depthWrite:!1,opacity:.4})),o=Be(-16,16),l=Be(-16,16),c=i*Be(.7,1.3),h=Be(16,34),d=Be(.6,1.3);a.position.set(n+o*.3,6,t+l*.3),Ei(a,d,u=>{a.position.set(n+o*(.3+u),6+h*u,t+l*(.3+u)),a.scale.setScalar(c*(.6+u*1.2)),a.material.opacity=.42*(1-u)})}}function Ws(n,t,e,i,s=.35,r=1.4){let a=new Rr(.9,1,48).rotateX(-Math.PI/2),o=new ae(a,fs({color:Xi(i,r)}));o.position.set(n,2,t),Ei(o,s,l=>{let c=e*(.35+.65*(1-Math.pow(1-l,3)));o.scale.set(c,1,c),o.material.opacity=1-l})}function ed(n,t,e,i=.28){let s=ii?.visible?ii:ft.m,r=s.material.map,a=r.clone();a.offset.copy(r.offset),a.repeat.copy(r.repeat);let o=new ae(s.geometry,fs({map:a,alphaTest:.05,color:Xi(e,.45)}));o.material.userData.own=a,o.position.set(n,0,t),o.rotation.y=Math.PI/4,Ei(o,i,l=>o.material.opacity=.75*(1-l))}var Hr,co=0,rm=0,am=0,om=.2;function Xs(n,t,e){rm=n-t/2,am=t,om=co=e}function jr(n,t,e){if(vi&&performance.now()-vi.t<90&&vi.a>e)return;let i=n-t,s=(n+t)/2,r=Math.hypot(i,s)||1;vi={x:i/r,y:s/r,a:e,t:performance.now()}}var qc=(n,t="#ffce78")=>Gi={t:n,c:t,a:1.6},nd=(n,t,e,i,s,r=62)=>Gr.push({u:n,v:t,t:e,c:i,big:s,a:.9,z:r}),gM=[[0,150,40],[1,40,160],[0,170,150],[1,-130,30],[2,60,-150]];function _M(n,t,e){let i=Xu[n],s=Gt.mobs[n],r=s.height,a=Gt.stand(s,64,r,r-6),o=n===2?1.3:1;a.scale.set(o,o,o),a.material.transparent=!1;let l={kind:n,k:i,heavy:n===2,o:a,s:o,shadow:Gt.blob(10*o),h:r,home:[t,e],u:0,v:0,hp:i.hp,max:i.hp,dir:0,cd:Be(.5,1.5),wind:null,stun:0,slow:0,flash:0,dead:0,shove:0,way:[1,0],t:Be(0,9)};return yn.push(l),l}function id(n){let[t,e]=Gt.uv(Gt.hero.x,Gt.hero.y),i=t+n.home[0],s=e+n.home[1];for(let r=0;r<300&&!Yr(i,s);r++){let a=r*1.2;i=t+n.home[0]+Math.cos(r*2.4)*a,s=e+n.home[1]+Math.sin(r*2.4)*a}Object.assign(n,{u:i,v:s,hp:n.max,dead:0,pull:0,pulled:0,wind:null,stun:0,slow:0,shove:0,cd:Be(.8,1.8)}),n.o.visible=!0,n.o.rotation.set(0,Math.PI/4,0),n.shadow.visible=!0}var Yr=(n,t)=>!Gt.blocked(n-t,(n+t)/2);function so(n,t,e){Yr(n.u+t,n.v+e)?(n.u+=t,n.v+=e):Yr(n.u+t,n.v)?n.u+=t:Yr(n.u,n.v+e)&&(n.v+=e)}var lm=(n,t)=>((2-Math.round(Math.atan2((n+t)/2,n-t)/(Math.PI/4)))%8+8)%8;function xM(n,t,e,i){let s=new Ke,r=(h,d)=>new tn({color:d,transparent:!0,opacity:h,depthWrite:!1}),a=new ae(new ns(e,40).rotateX(-Math.PI/2),r(.34,"#ff1a14")),o=new ae(new ns(e,40).rotateX(-Math.PI/2),r(.62,"#ff2a18")),l=new ae(new Rr(e-4,e,48).rotateX(-Math.PI/2),fs({color:Xi("#ff4434",1.8)}));return o.position.y=.2,l.position.y=.4,s.add(a,o,l),s.position.set(n,1.6,t),Gt.scene.add(s),{G:s,u:n,v:t,r:e,t:0,time:i,fill:o}}var Qr=n=>{n.wind&&(Gt.scene.remove(n.wind.G),n.wind.G.traverse(t=>{t.geometry&&(t.geometry.dispose(),t.material.dispose())}),n.wind=null)};function cm(n,t){if(!qr()){Bs-=n,(!me||me.k==="hurt")&&Si("hurt"),Gc=.28,nd(ft.u,ft.v,"-"+n,"#ff7a6a"),jr(ft.u-t.u,ft.v-t.v,n>=18?5:3),Le("hurt");try{navigator.vibrate&&navigator.vibrate(12)}catch{}if(Bs<=0){Bs=0,$r=0;for(let e of yn)e.pull=0;Xr=[],Vr=[],Wr=0,Vi=1,Qu(),Gt.hero.st=0,Re=null,Ue("cancel").style.display="none",He&&(He=null,Vi=Gs=1),Tn=ju,Si("down"),Le("down"),qc("You went down","#ff7a6a")}}}function vM(n,t){if(n.dead){n.dead+=De;let s=Math.min(1,n.dead/.4),r=n.way[0]-n.way[1]>=0?-1:1;n.o.rotation.set(0,Math.PI/4,r*s*1.45,"YXZ"),n.dead<.4&&so(n,n.way[0]*(1-s)*150*De,n.way[1]*(1-s)*150*De),n.o.visible=n.dead<.9||n.dead<1.4&&(n.dead*14|0)%2===0,n.shadow.visible=n.o.visible,n.dead>5&&id(n)}else{if(n.flash-=De,n.slow-=t,n.cd-=t,n.shove>.3){let s=n.shove*Math.min(1,De*16);n.shove-=s,so(n,n.way[0]*s,n.way[1]*s)}if(n.pull){let s=Math.hypot(ft.u-n.u,ft.v-n.v)||1,r=Math.min(s-n.pull,420*De);r<=.5||(n.pulled=(n.pulled||0)+De)>.45?(n.pull=0,n.pulled=0):so(n,(ft.u-n.u)/s*r,(ft.v-n.v)/s*r)}if(!(He&&He.caught.has(n)))if(n.stun>0)n.stun-=t;else if(n.wind){let s=n.wind;s.t+=t;let r=Math.min(1,s.t/s.time);s.fill.scale.set(r,1,r),n.o.scale.set(n.s*(1+r*.1),n.s*(1-r*.08),n.s),s.t>=s.time&&(Math.hypot(ft.u-s.u,ft.v-s.v)<=s.r+4&&cm(n.heavy?45:n.k.dmg,n),n.heavy?(Le("thud"),jr(0,1,7),Ws(s.u,s.v,s.r*1.15,"#ff7a3a",.4),Wi(s.u,s.v,"#ff6a30",26e3,.3),wi(s.u,s.v,9,22),Vs(s.u,s.v,6,1,0,26,["#ffce78","#ff6a3a"],.9,Un),Hs(s.u,s.v,Be(0,Un),s.r*1.6)):(Le("swing"),ds(n.u,n.v,Math.atan2(s.v-n.v,s.u-n.u)-1,2,26,.18,{color:"#ff5a3a",k:1.2})),Qr(n),n.cd=n.heavy?2.6:Be(1.3,2))}else{let s=bi(n,ft),r=(ft.u-n.u)/(s*Oe||1),a=(ft.v-n.v)/(s*Oe||1);n.dir=lm(r,a);let o=n.heavy?n.k.reach+.5:n.k.reach;if(s<9&&s>o-.2){let l=0,c=0;for(let u of yn)if(u!==n&&!u.dead){let f=Math.hypot(n.u-u.u,n.v-u.v);f<26&&f>0&&(l+=(n.u-u.u)/f*.8,c+=(n.v-u.v)/f*.8)}let h=Math.hypot(r+l,a+c)||1,d=n.k.sp*(n.slow>0?.45:1)*Oe*t*.8;so(n,(r+l)/h*d,(a+c)/h*d),n.t+=De*n.k.sp*3.2}if(s<=o&&n.cd<=0&&!yn.some(l=>l!==n&&l.wind&&!n.heavy&&!l.heavy)){let l=n.heavy?1.3*Oe:Math.min(s,1)*Oe,c=(n.heavy?1.5:.75)*Oe;n.wind=xM(n.u+r*l,n.v+a*l,c,n.heavy?1.15:.6),n.heavy&&(Le("warn"),nd(n.u,n.v,"!","#ff5a4a",!0,100))}}}let e=!n.dead&&!n.wind&&bi(n,ft)<9?Math.abs(Math.sin(n.t*1.6))*3:0;if(n.hop=Math.max(0,(n.hop||0)-De),n.o.position.set(n.u,e+Math.sin(n.hop/.26*Math.PI)*13,n.v),n.shadow.position.set(n.u,.7,n.v),n.squash=(n.squash||0)-De,!n.wind){let s=Math.max(0,n.squash||0)/.2;n.o.scale.set(n.s*(1+s*.22),n.s*(1-s*.18),n.s)}Gt.frame(n.o,n.dir,0,8,1);let i=n.o.material;n.flash>0?i.emissive.setRGB(.18,.18,.23):n.wind&&(n.wind.t*9|0)%2===0?i.emissive.setRGB(.55,.03,0):i.emissive.setRGB(0,0,0),i.color.set(n.slow>0?"#8fc4ff":"#ffffff")}function qs(n,t,e,i){if(n.dead)return;t=Math.round(t*Be(.92,1.08)),n.hp-=t;let s=Math.hypot(n.u-ft.u,n.v-ft.v)||1,r=(n.u-ft.u)/s,a=(n.v-ft.v)/s;if(n.way=[r,a],n.flash=.08,i||Wc(n.u-r*8,n.v-a*8,e?44:28,e),He||(Nn=Math.max(Nn,e?.19:.09),e&&!n.heavy&&(n.hop=.26),n.heavy?e&&(n.stun=Math.max(n.stun,.08)):(n.shove=i?68:e?54:18,n.stun=Math.max(n.stun,i?.7:e?.45:.12),e&&Qr(n))),nd(n.u,n.v,""+t,e?"#ffce78":"#ffe9b8",e),jr(r,a,e?14:5.5),n.squash=e?.24:.12,e){let o={u:n.u-r*26-a*14,v:n.v-a*26+r*14},l={u:n.u+r*30+a*14,v:n.v+a*30-r*14};ks(o,l,"#ffce78",7,.22,un,.7),Ws(n.u,n.v,34,"#fff0c8",.22,.65),wi(n.u,n.v,2,11)}if(Vs(n.u,n.v,un,r,a,e?18:8,["#fff4dc","#2ff3ff","#ffce78"],e?1.3:1),!i&&(Le(e?"hitBig":"hit"),e||Le("crack"),e)){Le("thud"),Le("crack");try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(22)}catch{}}n.hp<=0&&(n.hp=0,n.dead=.001,Qr(n),n.shove=0,Nn=Math.max(Nn,He?0:.17),Wc(n.u,n.v,66,!0),Le("down"),wi(n.u,n.v,5),Vs(n.u,n.v,un,r,a,20,["#ffce78","#2ff3ff","#ff5ad0"],1.4))}var $u=(n,t,e)=>yn.filter(i=>!i.dead&&Math.hypot(i.u-n,i.v-t)/Oe<=e+.3),sd=n=>yn.filter(t=>!t.dead&&bi(t,ft)<=n).sort((t,e)=>bi(t,ft)-bi(e,ft))[0];function Zr(n,t){let e=Math.hypot(n,t)||1;Ae.u=n/e,Ae.v=t/e,Gt.hero.dir=lm(Ae.u,Ae.v)}var Yc=()=>Math.atan2(Ae.v,Ae.u);function hm(n,t){let e=ft.u,i=ft.v,s=e,r=i,a={u:e,v:i},o=new Set,l=Gt.M.limit;for(let c=0;c<t*Oe&&(s+=Math.cos(n)*5,r+=Math.sin(n)*5,!(s<l.u0||s>l.u1||r<l.v0||r>l.v1||Gt.M.buildings.some(h=>s>h.u0-7&&s<h.u1+7&&r>h.v0-7&&r<h.v1+7)));c+=5)if(Yr(s,r)){a={u:s,v:r};for(let h of yn)!h.dead&&!o.has(h)&&bi(a,h)<1&&o.add(h)}return a.u===e&&a.v===i&&!o.size?null:{...a,seen:o}}function yM(n,t){let e=hm(n,t);if(!e)return null;Tn=.24,Gt.hero.st=0,hn={u:ft.u,v:ft.v,du:e.u-ft.u,dv:e.v-ft.v,t:0},Si("dash"),me.t=.07,fo(),me.t=0;for(let i=1;i<=(dn?2:4);i++){let s=i/5;ed(ft.u+(e.u-ft.u)*s,ft.v+(e.v-ft.v)*s,"#ffb060",.16+s*.2)}return e}function Ku(n,t,e,i){let s=ho[n];if(Mi[n]>0||He||$r>0||!Gt||qr())return;Qu(),Mi[n]=s.cd,Zr(t,e);let r=Yc(),a=ft.u,o=ft.v;if(Hi!=="cutter"){im=i??1,zs.sets[Hi].fire(n,r,s)===!1&&(Mi[n]=.3);return}if(n===0){let l=s.r*Oe;Tn=.24,Si("slash",{w:.09}),Hc(.09,()=>{Xs(r,5.6,.24),Le("swingBig"),ds(a,o,r-2.2,5.6,l*1.08,.34,{big:!0}),ds(a,o,r-2.6,5.2,l*.8,.3,{color:"#ff4fd8",y:un-7,k:1.2}),Ws(a,o,l,"#2ff3ff",.3),Kr(a,o,l*1.7,"#2ff3ff",.45,.55),Wi(a,o,"#4ff6ff",19e3,.34,260);for(let c=0;c<3;c++){let h=r+(c-1)*1.5;Hs(a+Math.cos(h)*l*.75,o+Math.sin(h)*l*.75,h+Math.PI/2,l*.9)}wi(a+Ae.u*l*.6,o+Ae.v*l*.6,dn?2:5,12),Vs(a+Ae.u*l*.8,o+Ae.v*l*.8,un,-Ae.v,Ae.u,16,["#2ff3ff","#fff"],1.1);for(let c of $u(a,o,s.r))qs(c,s.dmg,!0)})}else if(n===1){let l=hm(r,s.range);if(!l){Mi[n]=.3;return}let c=l.seen,h=Math.hypot(l.u-a,l.v-o);Le("swingBig"),Le("zap"),Tn=.22,Xs(r,2.6,.2),Gt.hero.st=0,hn={u:a,v:o,du:l.u-a,dv:l.v-o,t:0},Si("dash"),me.t=.07,fo(),me.t=0,ks({u:a,v:o},l,"#2ff3ff",22,.42),ks({u:a,v:o},l,"#d8ffff",3,.3,un+1,1.3),ks({u:a-Ae.v*7,v:o+Ae.u*7},{u:l.u-Ae.v*7,v:l.v+Ae.u*7},"#ff4fd8",7,.5,un-9);for(let d=1;d<=(dn?2:5);d++){let u=d/(dn?3:6);ed(a+(l.u-a)*u,o+(l.v-o)*u,d%2?"#2ff3ff":"#ff4fd8",.18+u*.25)}for(let d=0;d<3;d++){let u=(d+.5)/3;Kr(a+(l.u-a)*u,o+(l.v-o)*u,46,"#2ff3ff",.5,.7)}Hs(a+(l.u-a)/2,o+(l.v-o)/2,r,h*1.05),Wi((a+l.u)/2,(o+l.v)/2,"#4ff6ff",24e3,.45,240),Wi(l.u,l.v,"#ff6ae0",18e3,.3),wi(a,o,4,13),Vs(l.u,l.v,6,-Ae.u,-Ae.v,20,["#2ff3ff","#fff4dc"],1),jr(Ae.u,Ae.v,4),Hc(.08,()=>{for(let d of c)d.slow=s.slow,ds(d.u,d.v,r+1.2,-2.4,22,.22,{color:"#ffffff"}),qs(d,s.dmg,!0)})}else{Gt.hero.st=0,He={t:0,caught:new Set($u(a,o,s.r)),hit:0,u:a,v:o,r:s.r*Oe,a:r,dmg:s.dmg};for(let l of He.caught)Qr(l),l.shove=0;Vi=.22,Gs=1.3,Si("slash",{w:Zc}),Le("charge"),qc("FLURRY","#2ff3ff"),Ws(a,o,He.r,"#2ff3ff",.55,1.8)}}var ro=6,Zc=.55,zc=.11,MM=Zc+ro*zc+.22;function SM(n){let t=He;if(t.t+=n,t.hit<ro&&t.t>=Zc+t.hit*zc){let e=t.hit++,i=[...t.caught].filter(h=>!h.dead),s=t.a+e*2.4,r=i[e%(i.length||1)],a=r||{u:t.u+Math.cos(s)*t.r*.6,v:t.v+Math.sin(s)*t.r*.6},o=e%2?"#ff4fd8":"#2ff3ff",l={u:a.u-Math.cos(s)*46,v:a.v-Math.sin(s)*46},c={u:a.u+Math.cos(s)*46,v:a.v+Math.sin(s)*46};ks(l,c,o,13,.34,un+Be(-9,9)),ks(l,c,"#d8ffff",2,.22,un,1.3),ed(c.u,c.v,o,.3),Wi(a.u,a.v,o,26e3,.16,200),Kr(a.u,a.v,40,o,.3,.8),Hs(a.u,a.v,s,54),Zr(a.u-ft.u,a.v-ft.v),Si("slash",{hold:zc}),Xs(Yc(),(e%2?-1:1)*3,.1),Le("swing",0);for(let h of i)qs(h,t.dmg*.4/ro,!1,h!==r);r&&(Nn=.03)}if(t.hit>=ro&&!t.done&&t.t>=Zc+ro*zc+.16){t.done=!0;let{u:e,v:i,r:s}=t;Vi=1,Nn=.3,Wc(e,i,110,!0),Le("boom"),Le("thud"),Le("hitBig"),Le("crack"),jr(.3,1,22),Xs(t.a,Un,.3),Si("slash",{hold:.2}),ds(e,i,t.a,Un*1.1,s*1.15,.5,{big:!0,k:1.15}),ds(e,i,t.a+Math.PI,Un,s*.85,.45,{color:"#ff4fd8",big:!0,y:un-10}),Ws(e,i,s*1.45,"#bff6ff",.5,1.1),Ws(e,i,s*1.1,"#ff4fd8",.6),Kr(e,i,s*2.2,"#2ff3ff",.7,.55),Wi(e,i,"#bffaff",24e3,.55,380,70),Wi(e-30,i+30,"#ff6ae0",14e3,.45,300),Vs(e,i,un,1,0,60,["#2ff3ff","#ff5ad0","#fff"],1.5,Un),wi(e,i,14,24);for(let a=0;a<8;a++){let o=t.a+a*Un/8;Hs(e+Math.cos(o)*s*.6,i+Math.sin(o)*s*.6,o,s*1.1)}let r=t.caught;He=null;for(let a of r)qs(a,t.dmg*.6,!0,!0);Tn=.2,Gs=1;return}t.t>MM&&(He=null,Vi=1,Gs=1)}var bM=(n,t)=>{for(let e=1;e<20;e++){let i=n.u+(t.u-n.u)*e/20,s=n.v+(t.v-n.v)*e/20;if(Gt.M.buildings.some(r=>i>r.u0&&i<r.u1&&s>r.v0&&s<r.v1))return!1}return!0};function wM(n){if(!Jr||He||$r>0||qr())return;let t=sd(7);if(!t)return;let e=bi(t,ft),i=(t.u-ft.u)/(e*Oe||1),s=(t.v-ft.v)/(e*Oe||1),r=En.range+(t.heavy?.4:0),a=Hi==="cutter"||Hi==="pipe";if(e>r||!a&&!bM(ft,t)){if(Gt.hero.st)return;let d={u:ft.u,v:ft.v};so(d,i*4*Oe*n,s*4*Oe*n),Gt.hero.x=d.u-d.v,Gt.hero.y=(d.u+d.v)/2,Zr(i,s),ft.walk=.1;return}if(oo>0)return;if(!a){let d=Math.round((14+En.atk)*En.mult);oo=En.rate,Zr(i,s),Tn=Math.max(Tn,.18),zs.sets[Hi].basic(t,d,Yc());return}kr=ao-$p<En.rate+.7?(kr+1)%3:0,$p=ao;let o=kr===2,l=kr===1?-1:1,c=(14+En.atk)*En.mult*[.85,.85,1.3][kr];oo=En.rate,Zr(i,s);let h=o?.11:.06;Tn=Math.max(Tn,h+.1),Si("slash",{w:h}),Hc(h,()=>{let d=Yc(),u=l*(o?3.6:2.6);if(Hi==="pipe"){bi(t,ft)<=r+.7?(zs.sets.pipe.melee(t,c,o,d,u),Le(o?"swingBig":"swing"),qs(t,c,o)):(Xs(d,u,.2),Le("swing"));return}Xs(d,u,o?.25:.18),ds(ft.u,ft.v,d-u/2,u,En.range*Oe*(o?1.1:.92),o?.28:.2,{big:o,color:o?"#9ffcff":"#2ff3ff",tilt:o?0:l*.18}),Wi(ft.u+i*22,ft.v+s*22,"#4ff6ff",o?16e3:8e3,.16,170),o&&(Kr(t.u,t.v,48,"#2ff3ff",.3,.7),Hs(t.u,t.v,d+1.3,46),wi(t.u,t.v,2,11)),Le(o?"swingBig":"swing"),bi(t,ft)<=r+.7&&qs(t,c,o)})}var EM=(n,t)=>{let e=t+n/2,i=t-n/2,s=Math.hypot(e,i)||1;return[e/s,i/s]},tm=(n,t)=>{let e=t.getBoundingClientRect();return t.style.display!=="none"&&n.clientX>=e.left&&n.clientX<=e.right&&n.clientY>=e.top&&n.clientY<=e.bottom};function um(n,t,e,i){let s=null,r,a;n.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),s=l.pointerId;try{n.setPointerCapture(s)}catch{}r=l.clientX,a=l.clientY,t()}),n.addEventListener("pointermove",l=>{l.pointerId===s&&e(l.clientX-r,l.clientY-a,l)});let o=(l,c)=>{s===null||l&&l.pointerId!==s||(s=null,i(c,l))};n.addEventListener("pointerup",l=>o(l,!1)),n.addEventListener("pointercancel",l=>o(l,!0)),n.addEventListener("lostpointercapture",l=>o(l,!0)),addEventListener("blur",()=>o(null,!0))}um(Ue("atk"),()=>Jr=!0,()=>{},()=>Jr=!1);function kc(n){let t=ho[n],e=sd(t.range||(t.r>2?t.r:2.5));if(e)return Ku(n,e.u-ft.u,e.v-ft.v,t.range?Math.min(1,bi(e,ft)/t.range):1);Ku(n,Ae.u,Ae.v,1)}[["a0",0],["a1",1],["a3",2]].forEach(([n,t])=>um(Ue(n),()=>{Mi[t]>0||!Gt||(Re={i:t,on:!1,du:Ae.u,dv:Ae.v},Ue("cancel").style.display="flex")},(e,i,s)=>{!Re||Re.i!==t||(Math.hypot(e,i)>26?([Re.du,Re.dv]=EM(e,i),Re.on=!0,Re.pw=Math.min(1,(Math.hypot(e,i)-26)/60)):Re.on=!1,Re.off=tm(s,Ue("cancel")))},(e,i)=>{if(!Re||Re.i!==t)return;let s=Re;Re=null;let r=e||tm(i,Ue("cancel"));Ue("cancel").style.display="none",r||(s.on?Ku(t,s.du,s.dv,s.pw):kc(t))}));addEventListener("keydown",n=>{if(n.repeat||!Gt)return;let t=n.key.toLowerCase();t===" "?Jr=!0:t==="1"?kc(0):t==="2"?kc(1):t==="4"&&kc(2)});addEventListener("keyup",n=>{n.key===" "&&(Jr=!1)});var zr,pe;function dm(){Qu(),me=null,Xr=[],Vr=[],Wr=0,co=0;for(let n of yn)n.pull=0;Tn=Gc=$r=0,fo(),Mi.fill(0),He=null,Re=null,Ue("cancel").style.display="none",no=Vi=us=Gs=1,Bs=200;for(let n of yn)Qr(n),id(n)}var fm=()=>{if(Gt)for(let n=0;n<Gt.pool.length;n++){let t=Gt.pool[n];t.visible=n<TM.lamps,t.visible||(t.userData={},t.intensity=0)}uo.forEach((n,t)=>n.o.visible=t<(dn?1:3)),Gt&&(Gt.renderer.shadowMap.enabled=!dn),Gt&&Gt.scene.traverse(n=>{n.material&&(n.material.needsUpdate=!0)}),Ue("quality").textContent=dn?"Effects: low":"Effects: high"},TM=window.NRX={get low(){return dn},get lamps(){return dn?6:14},get dim(){return no},time(n){return n*=window.cutterSlow||1,De=n,Nn>0&&(Nn-=n,De=n*.04),n},rooted:()=>!!He||Tn>0||qr(),async ready(n){Gt=n,ft=n.people[0],zr=Ue("ov"),pe=zr.getContext("2d");for(let i=0;i<3;i++){let s=new as(16777215,0,230,1.6);n.scene.add(s),uo.push({o:s,t:1,life:0,power:0,left(){return this.life-this.t}})}Br=new Ee,Br.setAttribute("position",new Ge(yi.pos,3)),Br.setAttribute("color",new Ge(yi.col,3));let t=new ba(Br,new wr({size:2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,blending:Ds,depthWrite:!1}));t.frustumCulled=!1,n.scene.add(t),zs=Yu({T:Oe,HAND:un,TAU:Un,rnd:Be,hdr:Xi,add:fs,live:Ei,flash:Wi,glow:Kr,ring:Ws,sparks:Vs,smoke:wi,scorch:Hs,burst:Wc,streak:ks,slashArc:ds,strike:qs,snd:Le,jab:jr,after:Hc,play:Si,look:Zr,say:qc,around:$u,free:Yr,foes:yn,unwarn:Qr,me:()=>ft,api:()=>Gt,low:()=>dn,clock:()=>ao,range:()=>En.range,task:i=>Vr.push(i),freeze:i=>Nn=Math.max(Nn,i),dim:i=>Vi=i,root:i=>$r=Tn=Math.max(Tn,i),swing:Xs,dashTo:yM,hop:(i,s)=>{Wr=Qp=i,jp=s},spot:(i,s)=>{let r=s*Oe*Math.max(.2,im);return{u:ft.u+Math.cos(i)*r,v:ft.v+Math.sin(i)*r}}});for(let i in td)lo[i]=zs.model(i),n.scene.add(lo[i]);Hr=lo[Hi],em.add(zs.shared),n.mobs=await Promise.all(Xu.map(i=>new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=r,a.src="../look/mobs/"+i.id+".png"})));for(let i of n.people)i.path&&(i.m.visible=i.s.visible=!1,i.path=null);for(let[i,s,r]of gM)_M(i,s,r);for(let i of yn)id(i);fm();let e=await new Promise((i,s)=>{let r=new Image;r.onload=()=>i(r),r.onerror=s,r.src="courier_fight.png"});ii=n.stand(e,88,88,74),ii.visible=!1,window.cutterDbg={foes:yn,cd:Mi,me:ft,equip:pm,act:()=>me,hit:i=>cm(i,{u:ft.u-20,v:ft.v}),hp:()=>Bs,go:(i,s)=>{Gt.hero.x=i-s,Gt.hero.y=(i+s)/2,ft.u=i,ft.v=s}},window.cutterReady=1},update(n,t){if(!Gt||!yn.length)return;t*=window.cutterSlow||1,ao+=n;let[e,i]=Gt.uv(Gt.hero.x,Gt.hero.y);ft.u=e,ft.v=i,oo-=n,Tn-=n,$r-=n,uM-=n,Gc-=n;for(let s=0;s<3;s++)Mi[s]=Math.max(0,Mi[s]-n);if(Gt.hero.st&&!Jr){let s=Gt.hero.dir,r=[[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]][s],a=Math.hypot(...r);Ae.u=r[0]/a,Ae.v=r[1]/a}if(wM(n),hn){hn.t+=n;let s=Math.min(1,hn.t/.15),r=1-(1-s)*(1-s);ft.u=hn.u+hn.du*r,ft.v=hn.v+hn.dv*r,Gt.hero.x=ft.u-ft.v,Gt.hero.y=(ft.u+ft.v)/2,s>=1&&(hn=null,wi(ft.u,ft.v,3,11))}for(let s=Xr.length-1;s>=0;s--)(Xr[s].t-=n)<=0&&Xr.splice(s,1)[0].fn();for(let s=Vr.length-1;s>=0;s--)Vr[s](Nn>0?De:n)&&Vr.splice(s,1);He&&SM(t),Gt.hero.st===2&&!me&&!dn&&(Kp-=n)<=0&&(Kp=.24,wi(ft.u,ft.v,1,6,"#6d6878"));for(let s of yn)vM(s,n);if(ft.walk-=n,ft.walk>0&&!Gt.hero.st&&Gt.frame(ft.m,9+(ao*11|0)%8,Gt.hero.dir,ft.m.material.map.image.width/88,ft.m.material.map.image.height/88),ft.m.position.set(ft.u,0,ft.v),ft.m.material.emissive.setRGB(Gc>0?.45:0,0,0),me&&(me.t+=He?t:qr()?n:De,Gt.hero.st&&!He&&(me.k==="hurt"&&me.t>.12||me.k==="slash"&&me.t>me.w+.12)?me=null:qr()&&me.t>=ju&&(Bs=200,qc("Back on your feet","#9fe8ff"))),fo(),Wr>0){Wr-=n;let s=Math.sin(Math.PI*Jp(1-Wr/Qp,0,1))*jp;ii?.visible&&(ii.position.y=s),ft.m.position.y=s}if(co>0){co-=De;let s=1-Math.max(0,co)/om,r=rm+am*(1-Math.pow(1-s,3));Hr.visible=!0,Hr.position.set(ft.u,un+ft.m.position.y,ft.v),Hr.rotation.y=-r}else Hr.visible=!1;for(let s of uo)s.t+=Nn>0?De:t,s.o.intensity=s.t<s.life?s.power*(1-s.t/s.life):0;for(let s=Bc.length-1;s>=0;s--){let r=Bc[s];r.t+=Nn>0?De:He?t:n;let a=r.t/r.life;a>=1?(Gt.scene.remove(r.mesh),r.mesh.traverse(o=>{o.material&&(o.material.userData.own?.dispose(),o.material.dispose(),o.geometry&&!em.has(o.geometry)&&!o.isSprite&&o.geometry.dispose())}),Bc.splice(s,1)):r.step(a)}for(let s=0;s<Xc;s++){let r=yi.p[s];if(!r||r.a<=0){yi.pos[s*3+1]=-999;continue}r.a-=De,r.u+=r.x*De,r.v+=r.z*De,r.w-=420*De,r.y+=r.w*De,r.y<1&&(r.y=1,r.w*=-.35,r.x*=.5,r.z*=.5);let a=Math.min(1,r.a*4);yi.pos.set([r.u,r.y,r.v],s*3),yi.col.set([r.c.r*a,r.c.g*a,r.c.b*a],s*3)}Br.attributes.position.needsUpdate=Br.attributes.color.needsUpdate=!0,no+=(Vi-no)*Math.min(1,t*(Vi<no?9:5)),us+=(Gs-us)*Math.min(1,t*(Gs>us?6:4));for(let s of Gr)s.a-=De,s.z+=26*De;for(let s=Gr.length-1;s>=0;s--)Gr[s].a<=0&&Gr.splice(s,1);Gi&&(Gi.a-=t)<=0&&(Gi=null)},view(n,t,e,i){i.zoom!==us&&(i.zoom=us,i.updateProjectionMatrix());let r=Jp((us-1)/.3,0,1);if(n+=(e.x-n)*r,t+=(e.y-26-t)*r,vi){let a=(performance.now()-vi.t)/1e3;if(a>.28)vi=null;else{let o=vi.a*Math.exp(-Math.max(0,a)*13)*Math.cos(Math.max(0,a)*42);n+=Math.round(vi.x*o),t+=Math.round(vi.y*o)}}return[Math.round(n),Math.round(t)]},draw(n){if(!pe)return;let t=devicePixelRatio||1,e=Math.round(innerWidth*t),i=Math.round(innerHeight*t);(zr.width!==e||zr.height!==i)&&(zr.width=e,zr.height=i),pe.clearRect(0,0,e,i);let s=Gt.scale()*us,r=Ue("c"),a=parseFloat(r.style.width)*t,o=parseFloat(r.style.height)*t,l=new U,c=(d,u,f=0)=>(l.set(d,f*nm,u).project(n),[(l.x+1)/2*a,(1-l.y)/2*o]);for(let d of yn)if(!d.dead){let[u,f]=c(d.u,d.v,(d.h-4)*d.s+6),p=(d.heavy?44:28)*s;pe.fillStyle="#0b090e",pe.fillRect(u-p/2-s,f-s,p+2*s,5*s),pe.fillStyle="#d8483c",pe.fillRect(u-p/2,f,p*d.hp/d.max,3*s)}if(Re){let d=Re.off?"#ff6a6a":"#9fe8ff",u=Re.i,f=ho[u],p=f.kind==="line"||f.kind==="dash",v=f.kind==="area",m=(f.kind==="nova"?f.r:f.range)*Oe;pe.strokeStyle=d+"aa",pe.lineWidth=2*t,pe.beginPath();for(let g=0;g<=40;g++){let x=g/40*Un,[S,y]=c(ft.u+Math.cos(x)*m,ft.v+Math.sin(x)*m);g?pe.lineTo(S,y):pe.moveTo(S,y)}if(pe.stroke(),v){let g=!Re.on&&sd(f.range),x=m*(Re.on?Math.max(.2,Re.pw):1),S=g?g.u:ft.u+Re.du*x,y=g?g.v:ft.v+Re.dv*x;pe.beginPath();for(let R=0;R<=32;R++){let b=R/32*Un,[_,E]=c(S+Math.cos(b)*f.r*Oe,y+Math.sin(b)*f.r*Oe);R?pe.lineTo(_,E):pe.moveTo(_,E)}pe.stroke()}if(Re.on&&!v){let[g,x]=c(ft.u,ft.v),[S,y]=c(ft.u+Re.du*m,ft.v+Re.dv*m);pe.lineCap="round",pe.strokeStyle=d+(p?"66":"cc"),pe.lineWidth=p?18*s:3*t,pe.beginPath(),pe.moveTo(g,x),pe.lineTo(S,y),pe.stroke()}}pe.textAlign="center",pe.lineJoin="round";let h=(d,u,f,p,v)=>{pe.font=`800 ${v*t}px system-ui,sans-serif`,pe.lineWidth=4*t,pe.strokeStyle="#0b090e",pe.strokeText(d,u,f),pe.fillStyle=p,pe.fillText(d,u,f)};for(let d of Gr){let[u,f]=c(d.u,d.v,d.z);pe.globalAlpha=Math.min(1,d.a*2.5);let p=Math.max(0,1-(.9-d.a)/.12);h(d.t,u,f,d.c,(d.big?21:15)*(1+p*(d.big?1.1:.6))),pe.globalAlpha=1}Gi&&(pe.globalAlpha=Math.min(1,Gi.a*2),h(Gi.t,e/2,i*.24,Gi.c,Gi.t==="FLURRY"?30:16),pe.globalAlpha=1),Ue("hpfill").style.width=Math.max(0,Bs/2)+"%",ho.forEach((d,u)=>{let f=Ue(["a0","a1","a3"][u]),p=Mi[u],v=p>0?Math.ceil(p)+"":d.n;f.dataset.t!==v&&(f.dataset.t=v,f.innerHTML="<i></i><b></b>",f.lastChild.textContent=v),f.firstChild.style.background=p>0?`conic-gradient(#000c ${p/d.cd}turn,#0000 0)`:"none"})}},em=new Set([Vc,...Ju.big,...Ju.small]);Ue("sound").textContent=io?"Sound off":"Sound on";Ue("quality").onclick=()=>{dn=!dn,fm()};Ue("sound").onclick=()=>{io=!io,Zp(io),Ue("sound").textContent=io?"Sound off":"Sound on"};function pm(n){dm(),Hi=n,En=Wu[n],sm(),oo=0,kr=0;for(let t of Object.values(lo))t.visible=!1;Hr=lo[n],Ue("wep").textContent="Weapon: "+td[n];for(let t of["a0","a1","a3"])Ue(t).dataset.t=""}Ue("wep").onclick=()=>{if(Gt&&zs){let n=Object.keys(td);pm(n[(n.indexOf(Hi)+1)%n.length])}};Ue("zoom3").onclick=()=>{Gt&&(Ue("zoom3").textContent=Gt.zoom()?"Zoom out":"Zoom in")};Ue("again").onclick=dm;var Se=(n,t,e,i)=>[n,t,e,i,-4],ps=(n,t,e,i,s=-3)=>t.flatMap(r=>n.map(a=>[a,r,a+e,r+i,s])),mm={s:[[8,31,52,43,6],[10,44,50,61,-4],[7,62,52,74,5],[5,95,47,130,-10],[53,95,69,130,-6],[0,0,77,5,4]],e:[[10,37,23,92,8],[25,39,66,62,-5],[46,13,66,23,-4],[18,8,36,27,4],[55,101,66,116,3],[9,99,19,116,4],[22,100,32,115,3],[35,97,46,130,-5],[8,28,68,33,4],[8,64,68,69,4],[0,0,77,5,4]]},gm={bar:mm,bar2:mm,gear:{s:[[19,47,55,66,6],[9,23,52,40,-4],[10,88,54,116,-10],[58,88,68,125,-7],[0,0,77,4,4],[0,54,77,57,2]],e:[[14,33,64,55,-5],[47,4,68,16,-4],[12,6,37,21,5],[36,87,50,121,-5],[55,91,68,108,3],[10,89,32,111,-4],[6,22,68,27,4],[6,66,70,70,3],[6,78,70,82,3],[59,113,70,122,2],[0,0,77,4,4]]},ramen:{s:[[52,22,66,70,8],[8,33,51,52,-4],[54,89,69,125,-6],[7,95,27,105,3],[0,0,77,4,4]],e:[[11,66,70,82,6],[12,31,69,57,-5],[46,4,66,14,-4],[14,4,34,21,5],[36,87,49,123,-5],[54,91,66,108,3],[10,89,33,110,-4],[8,22,71,27,4],[8,58,71,62,4],[59,115,70,123,2],[0,0,77,4,4]]},fix:{s:[[20,2,51,23,6],[13,38,68,101,-12],[10,27,69,37,6],[7,66,10,101,3],[68,66,72,101,3],[0,0,77,2,4]],e:[[31,62,49,101,-8],[61,61,70,80,-4],[13,8,26,29,5],[11,63,23,80,5],[23,64,28,78,4],[55,3,73,19,5],[0,0,5,101,4],[23,39,77,46,4]]},homes:{s:[Se(9,20,23,39),Se(39,20,52,39),Se(9,57,23,75),Se(39,57,52,75),Se(9,98,23,116),Se(39,98,52,116),[0,128,26,137,9],[7,137,22,167,-6],[28,140,42,156,4],[49,139,57,154,4],[0,11,77,15,4],[0,48,77,50,2],[0,85,77,87,2],[0,122,77,124,2],[0,0,77,11,2]],e:[[3,21,14,91,9],[36,47,77,61,11],[36,88,77,101,11],Se(19,21,29,39),Se(18,58,29,76),Se(10,95,29,115),Se(51,24,69,47),Se(52,63,68,88),Se(53,105,70,120),[40,107,53,121,7],[40,122,55,135,7],[35,11,74,23,8],[10,132,31,142,3],[0,0,77,11,2]]},flats:{s:[[5,11,46,42,6],Se(7,49,34,62),Se(61,33,70,53),Se(8,78,33,90),Se(7,108,33,122),Se(41,106,66,122),Se(8,135,33,148),Se(41,135,66,148),[5,103,35,107,6],[39,103,68,107,6],[5,130,35,134,6],[39,130,68,134,6],[5,149,36,156,9],[38,123,49,130,6],[47,73,69,97,4],[0,0,77,5,4]],e:[[3,37,14,100,9],Se(9,18,33,34),Se(45,19,70,35),Se(16,48,33,62),Se(45,48,69,62),Se(16,76,30,93),Se(45,76,69,93),Se(9,111,33,122),Se(45,110,69,123),Se(9,139,33,151),Se(45,133,70,145),[7,11,36,17,8],[43,11,74,17,8],[43,36,74,41,7],[7,104,36,109,7],[43,128,74,132,7],[29,33,37,44,6],[27,61,36,73,6],[10,121,22,131,6],[31,121,38,131,5],[64,121,73,130,6],[64,150,74,160,6],[0,0,77,5,4]]},office:{s:[[44,32,52,96,8],[4,69,15,77,6],...ps([3,12,20,28,36],[27,40,51,87,103,112,123,135,146,157,168,181],7,6),...ps([3,12,20,28,36],[64,76],7,6),[0,20,59,23,3],[0,190,59,193,3],[0,0,59,5,4]],e:[[0,62,64,68,4],[0,78,64,84,4],[0,108,64,113,4],[6,5,26,23,7],[54,12,62,28,4],...ps([5,14,30,39,52],[27,38,49],8,6),...ps([5,14,22,30,39,52],[93,122,134,145,156,168,180],7,6),[48,146,64,167,7],[13,190,27,203,-5],[42,189,60,203,-5],[0,0,64,5,4]]},hotel:{s:[[18,16,47,54,3],[2,88,56,100,9],[0,61,77,65,4],[2,0,8,222,4],[17,100,22,222,4],[36,100,43,222,4],[55,0,62,222,4],[70,0,75,222,4],...ps([10,28,47],[108,142,175],6,18),...ps([10,28,47],[213],6,9)],e:[[5,76,17,130,8],[34,158,70,166,10],[0,59,77,63,4],[8,0,12,222,4],[25,0,29,222,4],[43,0,47,222,4],[60,0,64,222,4],...ps([16,34,52],[18],7,19),...ps([16,34,52],[70,108,142,187],7,17)]}};function _m(n,t,e,i){let s=new Set([0,t]),r=new Set([0,e]);for(let[v,m,g,x]of n)s.add(Math.min(v,t)),s.add(Math.min(g,t)),r.add(Math.min(m,e)),r.add(Math.min(x,e));let a=[...s].sort((v,m)=>v-m),o=[...r].sort((v,m)=>v-m),l=(v,m)=>{if(v<0||m<0||v>=a.length-1||m>=o.length-1)return 0;let g=(a[v]+a[v+1])/2,x=(o[m]+o[m+1])/2,S=n.find(([y,R,b,_])=>g>y&&g<b&&x>R&&x<_);return S?S[4]:0},c=[],h=[],d=[],u=[],f=(v,m,g)=>{let x=c.length/3;v.forEach((S,y)=>{c.push(...S),h.push(m[y][0]/t,1-m[y][1]/e),d.push(g,g,g)}),u.push(x,x+2,x+1,x+2,x+3,x+1)};for(let v=0;v<a.length-1;v++)for(let m=0;m<o.length-1;m++){let g=a[v],x=a[v+1],S=o[m],y=o[m+1],R=l(v,m);f([i(g,S,R),i(x,S,R),i(g,y,R),i(x,y,R)],[[g,S],[x,S],[g,y],[x,y]],1);for(let[b,_,E,P,C,D,z,L,G]of[[v-1,m,g,S,g,y,.5,.5,0],[v+1,m,x,S,x,y,.5,-.5,0],[v,m-1,g,S,x,S,.9,0,.5],[v,m+1,g,y,x,y,.35,0,-.5]]){let B=l(b,_);R<=B||f([i(E,P,R),i(C,D,R),i(E,P,B),i(C,D,B)],[[E+L,P+G],[C+L,D+G],[E+L,P+G],[C+L,D+G]],z)}}let p=new Ee;return p.setAttribute("position",new re(c,3)),p.setAttribute("uv",new re(h,2)),p.setAttribute("color",new re(d,3)),p.setIndex(u),p.computeVertexNormals(),p}function xm(n){let t=new Bi(-1,1,1,-1,0,1),e=new As,i=new ae(new zn(2,2));e.add(i);let s=x=>new je(2,2,{type:vn,depthBuffer:x}),r=s(!0),a=[s(),s()],o=[s(),s()],l=[s(),s()],c=(x,S)=>new kn({uniforms:S,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;"+x}),h=c("uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=texture2D(t,v+px*vec2(float(i/2)*2.-1.,float(i-i/2*2)*2.-1.)).rgb;float m=max(c.r,max(c.g,c.b));s+=c*smoothstep(cut,cut+.35,m);}gl_FragColor=vec4(s*.25,1.);}",{t:{value:null},px:{value:new _t},cut:{value:.6}}),d=c("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new _t}}),u=c("uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}",{t:{value:null}}),f=c(`uniform sampler2D t,soft,glow,wide;uniform float amount;
    vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
    void main(){float away=abs(v.y-.48),k=smoothstep(.36,.5,away);vec3 c=mix(texture2D(t,v).rgb,texture2D(soft,v).rgb,k);
      c+=(texture2D(glow,v).rgb*.3+texture2D(wide,v).rgb*.35)*amount;
      c*=1.-.3*smoothstep(.35,.75,length((v-.5)*vec2(.9,1.)));gl_FragColor=vec4(srgb(clamp(c,0.,1.)),1.);}`,{t:{value:r.texture},soft:{value:a[0].texture},glow:{value:o[0].texture},wide:{value:l[0].texture},amount:{value:1}}),p=(x,S)=>{i.material=x,n.setRenderTarget(S),n.render(e,t)},v=(x,S,y)=>{d.uniforms.t.value=x[0].texture,d.uniforms.d.value.set(1/S,0),p(d,x[1]),d.uniforms.t.value=x[1].texture,d.uniforms.d.value.set(0,1/y),p(d,x[0])},m=2,g=2;return{size(x,S,y=1){m=x,g=S,r.samples=y>1?4:0,r.setSize(x,S);for(let[R,b]of[[a,2],[o,4],[l,8]])for(let _ of R)_.setSize(Math.ceil(x/b/y),Math.ceil(S/b/y))},render(x,S,y){n.setRenderTarget(r),n.render(x,S),u.uniforms.t.value=r.texture,p(u,a[0]),v(a,a[0].width,a[0].height),h.uniforms.t.value=r.texture,h.uniforms.px.value.set(1/m,1/g),h.uniforms.cut.value=y?.82:.9,p(h,o[0]),v(o,o[0].width,o[0].height),u.uniforms.t.value=o[0].texture,p(u,l[0]),v(l,l[0].width,l[0].height),f.uniforms.amount.value=y?1:.4,p(f,null)}}}function qi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=vm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);let p=vm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function vm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ge(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var AM=new Float64Array(1),Ew=new Int32Array(AM.buffer);var Hn=Math.sqrt(2/3),si=(n,t,e,i,s,r=0)=>({fx:n,fy:t,e:r,g:()=>new Pn(e,s*Hn,i).toNonIndexed().translate(-e/2,s*Hn/2,-i/2)}),Jc=(n,t,e,i,s=0,r=12,a=e)=>({fx:n,fy:t-e*.7,e:s,g:()=>new Is(a,e,i*Hn,r).toNonIndexed().translate(0,i*Hn/2,0)}),$c=(n,t,e,i,s=0)=>({fx:n,fy:t-e*.7,e:s,g:()=>new Fa(1,1).scale(e,i*Hn/2,e).translate(0,i*Hn*.42,0)});function RM(n,t,e,i,s,r,a=1){let o=s.map(([c,h])=>new _t(a>0?c-e:-c,h*Hn));a<0&&o.reverse();let l=new Tr(o);return{fx:n,fy:t,e:0,g:()=>{let c=new Ua(l,{depth:i,bevelEnabled:!1});if(c.index&&(c=c.toNonIndexed()),c.translate(0,0,-i),r==="v"){let h=c.attributes.position;for(let d=0;d<h.count;d+=3)[0,2,1].map(f=>[h.getZ(d+f),h.getY(d+f),h.getX(d+f)]).forEach((f,p)=>h.setXYZ(d+p,...f))}return c}}}var CM={6:[si(17.5,59,14.5,14.5,17.5),si(45.5,59,14.5,14.5,17.5),si(33,36,15,15,16,0)],5:[si(41,61,15,23,41)],7:[Jc(39,20,6,.1),Jc(43,61,1.6,54),$c(29,40,9,25,0)],8:[si(37,57,46,12,18),si(37,24,50,14,8,0)],9:[si(30,60,8,22,48)],10:[$c(16,58,13,26),si(44,58,16,18,17),$c(38,31,8,16),$c(27,46,9,16)],12:[Jc(32,61,14,41)],30:[si(32,62,16,14,46)],29:[si(33,58,38,16,16),si(33,26,40,16,8)],11:[Jc(31,61,9,14)]},IM={"6,2":21,"7,0":0,"7,2":16,"8,1":32,"10,2":22,"10,3":8,"29,1":30},PM=[[0,5],[0,19],[7,24],[22,29],[42,29],[55,19],[78,14],[82,5]],Qc=new Map,ym=0,Mm=new WeakMap,LM=n=>Mm.get(n)||(Mm.set(n,++ym),ym);function bm(n,t,e,i){n.geometry.computeBoundingBox();let s=LM(n.material.map.image)+","+Math.round(n.geometry.boundingBox.min.y*100),r=Qc.get(s);if(!r){let o=n.material.map,l=o.image,c=e+n.geometry.boundingBox.min.y/Hn,h=[],d=document.createElement("canvas");d.width=d.height=e;let u=d.getContext("2d");u.fillStyle="#fff";for(let _ of t){let E=_.fx-e/2,P=2*(_.fy-c+_.e),C=(P+E)/2,D=(P-E)/2,z=_.g();z.translate(C,_.e*Hn,D);let L=z.attributes.position,G=new Float32Array(L.count*2),B=[];z.computeVertexNormals();let X=z.attributes.normal;for(let k=0;k<L.count;k++){let st=L.getX(k),J=L.getY(k),q=L.getZ(k),vt=e/2+st-q,St=c+(st+q)/2-J/Hn;G[k*2]=vt/e,G[k*2+1]=1-St/e,B.push([vt,St]);let Ft=new U(X.getX(k)*.75,X.getY(k)*.75+.6,X.getZ(k)*.75).normalize();X.setXYZ(k,Ft.x,Ft.y,Ft.z)}z.setAttribute("uv",new Ge(G,2));for(let k=0;k<B.length;k+=3)u.beginPath(),u.moveTo(...B[k]),u.lineTo(...B[k+1]),u.lineTo(...B[k+2]),u.closePath(),u.fill(),u.strokeStyle="#fff",u.lineWidth=.6,u.stroke();for(let k of Object.keys(z.attributes))["position","normal","uv"].includes(k)||z.deleteAttribute(k);h.push(z)}let f=n.material.map.clone(),p=n.material.emissiveMap?n.material.emissiveMap.clone():null;f.needsUpdate=!0,p&&(p.needsUpdate=!0);let v=new Xe({map:f,alphaTest:.5,emissiveMap:p,emissive:p?16777215:0,emissiveIntensity:i}),m=document.createElement("canvas");m.width=m.height=e;let g=m.getContext("2d",{willReadFrequently:!0});g.drawImage(l,0,0);let x=g.getImageData(0,0,e,e).data;g.globalCompositeOperation="destination-out",g.drawImage(d,0,0);let S=g.getImageData(0,0,e,e).data,y=0,R=0;for(let _=3;_<x.length;_+=4)y+=x[_]>127,R+=S[_]>127;let b=null;if(R>y*.012){let _=new mi(m);_.magFilter=_.minFilter=xe,_.generateMipmaps=!1,_.colorSpace=$e,b=[n.geometry.clone().translate(0,-9*Hn,0),new Xe({map:_,alphaTest:.5})]}Qc.set(s,r={geo:qi(h),mat:v,card:b})}let a=new ae(r.geo,r.mat);if(a.position.copy(n.position),a.castShadow=a.receiveShadow=!0,n.parent.add(a),r.card){let o=new ae(...r.card);o.position.copy(n.position).add(new U(-9,0,-9)),o.rotation.y=Math.PI/4,o.castShadow=!0,n.parent.add(o)}n.material.visible=!1}function wm(n,t){let e=CM[t.cell];if(!e)return;let i=n.material.map.image.width,s=i/64;bm(n,e.map((r,a)=>({...r,fx:r.fx*s,fy:r.fy*s,e:(IM[t.cell+","+a]||0)*s,g:()=>r.g().scale(s,s,s)})),i,.7)}var Sm=new WeakMap;function DM(n){let t=Sm.get(n);if(t)return t;let e=n.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,n.width,n.height).data,i=n.width,s=0;for(let r=0;r<n.height;r++)for(let a=0;a<n.width;a++)e[(r*n.width+a)*4+3]>127&&(a<i&&(i=a),a>s&&(s=a));return Sm.set(n,t=[i,s+1]),t}function Em(n,t){if(![0,2,3,5].includes(t))return;let[e,i]=DM(n.material.map.image),s=i-e,r=s*.28,a=s-r,o=t===2||t===5;n.geometry.computeBoundingBox();let l=128+n.geometry.boundingBox.min.y/Hn;bm(n,[RM(o?i-r:e+r,l-3,a,r,PM.map(([c,h])=>[c*a/82,h]),o?"u":"v",t===2||t===0?1:-1)],128,.8)}var Tm=()=>{for(let n of Qc.values())n.geo.dispose(),n.mat.map.dispose(),n.mat.emissiveMap?.dispose(),n.mat.dispose(),n.card&&(n.card[0].dispose(),n.card[1].map.dispose(),n.card[1].dispose());Qc.clear()},gs={on:{value:1},refl:{value:null},res:{value:new _t(1,1)},wet:{value:null}},Kc=null,ms=null,rd=0;function NM(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<13;a++){let o=s()*256,l=s()*256,c=9+s()*17;for(let h=0;h<7;h++){let d=o+(s()-.5)*c*1.7,u=l+(s()-.5)*c*1.7,f=c*(.35+s()*.5);for(let p of[-256,0,256])for(let v of[-256,0,256]){let m=e.createRadialGradient(d+p,u+v,0,d+p,u+v,f);m.addColorStop(0,"rgba(255,255,255,.75)"),m.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=m,e.fillRect(d+p-f,u+v-f,f*2,f*2)}}}let r=new mi(t);return r.wrapS=r.wrapT=Ui,r}function Am(n){Kc=n;let t=n.material;gs.wet.value||=NM();let e=t.map.image;t.onBeforeCompile=i=>{Object.assign(i.uniforms,{on:gs.on,refl:gs.refl,res:gs.res,wet:gs.wet,px:{value:new _t(1/e.width,1/e.height)}}),i.vertexShader=`varying vec3 vW;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.0)).xyz;`),i.fragmentShader=`varying vec3 vW;uniform float on;uniform sampler2D refl,wet;uniform vec2 res,px;
`+i.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
float lum(vec2 d){return dot(texture2D(map,vMapUv+d*px).rgb,vec3(.33));}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float gx=lum(vec2(1.0,0.0))-lum(vec2(-1.0,0.0)),gy=-(lum(vec2(0.0,1.0))-lum(vec2(0.0,-1.0)));vec3 wn=normalize(vec3(-(gx+gy*.5)*7.0*on,1.0,-(-gx+gy*.5)*7.0*on));normal=normalize((viewMatrix*vec4(wn,0.0)).xyz);`).replace("#include <opaque_fragment>",`float w=smoothstep(.42,.6,texture2D(wet,vW.xz/620.0).r)*on;vec2 at=gl_FragCoord.xy/res+vec2(gx,gy)*.02;vec3 rf=texture2D(refl,at).rgb;outgoingLight=mix(outgoingLight,outgoingLight*.42+rf*.8,w);
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"wet"}function Rm(n,t,e,i,s,r){if(gs.on.value=r?1:0,!r||!Kc||(rd=(rd+1)%(r===1?3:2),rd&&ms))return;let a=Math.ceil(i/2),o=Math.ceil(s/2);(!ms||ms.width!==a||ms.height!==o)&&(ms?.dispose(),ms=new je(a,o,{type:vn,magFilter:xe,minFilter:xe}),gs.refl.value=ms.texture),gs.res.value.set(i,s);let l=n.shadowMap.needsUpdate,c=n.toneMapping;n.shadowMap.needsUpdate=!1,Kc.visible=!1,t.scale.y=-1,t.updateMatrixWorld(!0),n.toneMapping=Gn,n.setRenderTarget(ms),n.clear(),n.render(t,e),n.setRenderTarget(null),n.toneMapping=c,t.scale.y=1,t.updateMatrixWorld(!0),Kc.visible=!0,n.shadowMap.needsUpdate=l}var lh=!!window.NRPLAY&&!window.NRCORNER,Je=n=>document.getElementById(n),mo=Math.SQRT2,Wn=Math.sqrt(2/3),ad=n=>fetch(n).then(t=>{if(!t.ok)throw Error(n);return t.json()}),Md=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),Xn=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},ea=(n,t,e)=>{let i=Math.imul(n+101,73856093)^Math.imul(t+57,19349663)^Math.imul(e+13,83492791);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Zi=n=>{let t=new mi(n);return t.magFilter=t.minFilter=xe,t.generateMipmaps=!1,t.colorSpace=$e,t},Fn;try{Fn=new Nc({canvas:Je("c"),antialias:!1,powerPreference:"high-performance"})}catch(n){throw Je("wait").textContent="The 3D test could not start on this phone",n}Fn.shadowMap.enabled=!0;Fn.shadowMap.type=nu;Fn.shadowMap.autoUpdate=!1;var Om=xm(Fn),th=!0,qn=new As,An=new Bi(-1,1,1,-1,1,8e3),UM=new U(Math.sqrt(3/8),.5,Math.sqrt(3/8));qn.background=new te("#14121a");var nh=new Ga,Yn=new ka;qn.add(nh,Yn,Yn.target);Yn.castShadow=!0;Yn.shadow.mapSize.set(2048,2048);Object.assign(Yn.shadow.camera,{left:-600,right:600,top:600,bottom:-600,near:1,far:3e3});Yn.shadow.bias=-6e-4;Yn.shadow.normalBias=.8;var oe=window.NRX||null,fn=!0,Zs=!1,Ys=3,Ti=1,Ai=1,$t,jc,ri={};function xo(){let n=devicePixelRatio||1,t=innerWidth*n,e=innerHeight*n,i=Math.max(1,Math.round(Math.min(t,e)/390));Ys=Zs?i+1:i,Ti=Math.ceil(t/Ys),Ai=Math.ceil(e/Ys);let s=oe&&oe.sharp?Ys:1;Fn.setSize(Ti*s,Ai*s,!1),Om.size(Ti*s,Ai*s,s);let r=Je("c");r.style.width=Ti*Ys/n+"px",r.style.height=Ai*Ys/n+"px",An.left=-Ti/2/mo,An.right=Ti/2/mo,An.top=Ai/2/mo,An.bottom=-Ai/2/mo,An.updateProjectionMatrix()}var ih=qn,na=null,nn=(n,t,e,i,s,r=1)=>{let a=new ae(n,t);return a.position.set(e,i,s),a.castShadow=a.receiveShadow=!!r,ih.add(a),a};function sh(n,t=[0,1,1,1,0,0,1,0]){let e=new Ee;return e.setAttribute("position",new re(n.flat(),3)),e.setAttribute("uv",new re(t,2)),e.setIndex([0,2,1,2,3,1]),e.computeVertexNormals(),e}function FM(){let n=$t.ground,t=(r,a)=>{let o=r+n.x,l=a+n.y;return[l+o/2,0,l-o/2]},e=Zi(ri.ground),i=new Xe({map:e,side:ln}),s=nn(sh([t(0,0),t(n.w,0),t(0,n.h),t(n.w,n.h)]),i,0,0,0);s.castShadow=!1,lh&&Am(s)}var eh={};function Cm(n,t,e,i,s,r){let a=[n,t,e].join();if(eh[a])return eh[a];let o=ri["b_"+n],l=Xn(o.width,o.height),c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0);let h=c.getImageData(0,0,o.width,o.height).data,d=$t.scale,[u,f]=$t.art[n],p=r*d,v=e==="s"?i:e==="e"?s:i,m=Math.round(v/d),g=Math.round(e==="r"?s/d:r),x=Xn(m,g),S=Xn(m,g),y=x.getContext("2d"),R=S.getContext("2d"),b=y.createImageData(m,g),_=R.createImageData(m,g);for(let E=0;E<g;E++)for(let P=0;P<m;P++){let C=(P+.5)/m,D=(E+.5)/g,z,L,G;e==="s"?(z=(C-1)*i,L=0,G=(1-D)*p):e==="e"?(z=0,L=-C*s,G=(1-D)*p):(z=(C-1)*i,L=(D-1)*s,G=p);let B=Math.floor(u+(z-L)/d),X=Math.floor(f+((z+L)/2-G)/d),k=(E*m+P)*4,st=34,J=31,q=40;if(B>=0&&X>=0&&B<o.width&&X<o.height&&h[(X*o.width+B)*4+3]){let tt=(X*o.width+B)*4;st=h[tt],J=h[tt+1],q=h[tt+2]}let vt=Math.max(st,J,q),St=vt-Math.min(st,J,q),Ft=e!=="r"&&(n!=="ramen"||st>200?st>205&&J>120&&St>55||J>150&&q>150&&St>60||q>125&&st>75&&q-J>62||st>185&&St>105:st-q>70&&st>150);!Ft&&t&&(st=Math.min(255,st*t[0]),J=Math.min(255,J*t[1]),q=Math.min(255,q*t[2])),b.data.set([st,J,q,255],k),_.data.set(Ft?[st,J,q,255]:[0,0,0,255],k)}return y.putImageData(b,0,0),R.putImageData(_,0,0),eh[a]=[Zi(x),Zi(S),x,S]}var Sd=n=>new Xe({color:n}),Bm=Sd("#6a6674"),ud=Sd("#3a3742"),OM=Sd("#7a5238"),Rn=new Pn(1,1,1),od=new Is(1,1,1,10),Im={gear:[66,86],bar:[73,92],bar2:[73,92],ramen:[68,83]},BM={bar:1,bar2:1,homes:1,flats:1,hotel:1},Ri=[],rh=[],ch=!!window.NRPLAY,dd=11*Wn,go={value:new U(0,0,150)},zm={value:[0,1,2,3].map(()=>new U)},_o=[0,1,2,3].map(()=>({f:null,r:0})),zM={value:new ye},km=()=>({value:0,foe:{value:new ye}});function Gm(n,t,e=dd){let i=n.onBeforeCompile;return n.onBeforeCompile=(s,r)=>{i.call(n,s,r),s.uniforms.hole=go,s.uniforms.holeOn=t,s.uniforms.foes=zm,s.uniforms.foeOn=t.foe||zM,s.uniforms.stub={value:e},s.vertexShader=`varying vec3 vWhere;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vWhere=(modelMatrix*vec4(transformed,1.0)).xyz;`),s.fragmentShader=`varying vec3 vWhere;uniform vec3 hole,foes[4];uniform vec4 foeOn;uniform float holeOn,stub;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      if(vWhere.y>stub&&(holeOn>.01||dot(foeOn,foeOn)>.0)){vec2 at=vec2(vWhere.x-vWhere.z,(vWhere.x+vWhere.z)*.5-vWhere.y/${Wn.toFixed(6)});float q=9.0;
        if(holeOn>.01)q=length((at-hole.xy)/vec2(1.0,.94))/(hole.z*holeOn);
        for(int i=0;i<4;i++)if(foeOn[i]>.5&&foes[i].z>1.0)q=min(q,length((at-foes[i].xy)/vec2(.8,1.0))/foes[i].z);
        if(q<1.0){vec2 g=mod(floor(at),4.0);float b=mod(g.x*2.0+g.y*3.0+step(2.0,g.x)*step(2.0,g.y)*1.0+g.x*g.y*5.0,16.0)/16.0;if(b>=(q-.88)/.12)discard;}}`)},n.customProgramCacheKey=()=>"cut"+(i===Xm?"feet":""),n}var Hm=new Xe({map:(()=>{let n=Xn(32,32),t=n.getContext("2d");t.fillStyle="#4b4356",t.fillRect(0,0,32,32),t.fillStyle="#443c4f",t.fillRect(0,0,16,16),t.fillRect(16,16,16,16),t.fillStyle="#352e40",t.fillRect(0,0,32,1),t.fillRect(0,16,32,1),t.fillRect(0,0,1,32),t.fillRect(16,0,1,32);for(let i=0;i<9;i++)t.fillRect(Math.random()*30|0,Math.random()*30|0,2,1);let e=Zi(n);return e.wrapS=e.wrapT=Ui,e})()}),Vm=new Xe({color:"#7d7488"});function kM(n){let t=n.u1-n.u0,e=n.v1-n.v0,i=(n.u0+n.u1)/2,s=(n.v0+n.v1)/2,r=[[i,n.v0+3,t,4],[i,n.v1-3,t,4],[n.u0+3,s,4,e],[n.u1-3,s,4,e]].map(([l,c,h,d])=>Vn(Rn,l,dd/2,c,h,dd,d)),a=sh([[n.u0+1,1,n.v0+1],[n.u1-1,1,n.v0+1],[n.u0+1,1,n.v1-1],[n.u1-1,1,n.v1-1]]),o=a.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*t/42,o.getY(l)*e/42);nn(a,Hm,0,0,0),nn(qi(r),Vm,0,0,0,0)}var Wm=(n,t,e)=>{if(n.keep)return;let i=km();if(ch){for(let s of e)Gm(s,i);kM(n)}Ri.push({b:n,h:t,mats:e,fade:1,on:i})},Vn=(n,t,e,i,s,r,a)=>n.clone().scale(s,r,a).translate(t,e,i);function GM(n){let t=n.u1-n.u0,e=n.v1-n.v0,i=n.art,s=$t.height[i],r=s*$t.scale*Wn,a=[],{u0:o,v0:l,u1:c,v1:h}=n,d=v=>(a.push(v),v),u=v=>{let[m,g]=Cm(i,n.tint,v,t,e,s);return d(new Xe({map:m,emissiveMap:g,emissive:16777215,side:ln,forceSinglePass:!0}))};for(let v of["s","e"]){let m=u(v);m.vertexColors=!0;let{width:g,height:x}=m.map.image,S=v==="s"?t:e;nn(_m((gm[i]||{})[v]||[],g,x,v==="s"?(y,R,b)=>[o+y/g*S,r*(1-R/x),h+b]:(y,R,b)=>[c+b,r*(1-R/x),h-y/g*S]),m,0,0,0)}nn(sh([[o,r,l],[c,r,l],[o,r,h],[c,r,h]]),u("r"),0,0,0);let f=[],p=[];for(let[v,m,g,x]of[[(o+c)/2,h-2,t,4],[(o+c)/2,l+2,t,4],[c-2,(l+h)/2,4,e],[o+2,(l+h)/2,4,e]])f.push(Vn(Rn,v,r+3,m,g,6,x));if(f.push(Vn(od,c-t*.18,r+30,l+e*.18,1.2,60,1.2),Vn(Rn,c-t*.18,r+52,l+e*.18,18,1.5,1.5)),BM[i]){let v=o+t*.3,m=l+e*.3;for(let[g,x]of[[-9,-9],[9,-9],[-9,9],[9,9]])f.push(Vn(Rn,v+g,r+9,m+x,3,18,3));p.push(Vn(od,v,r+34,m,15,34,15),Vn(od,v,r+53,m,16,4,16))}if(nn(qi(f),d(new Xe({color:"#2e2b36"})),0,0,0),p.length&&nn(qi(p),d(new Xe({color:"#564c55"})),0,0,0),Im[i]){let[v,m]=Im[i],[,,g,x]=Cm(i,n.tint,"s",t,e,s),S=E=>{let P=Xn(E.width,m-v);return P.getContext("2d").drawImage(E,0,v,E.width,m-v,0,0,E.width,m-v),Zi(P)},y=14,R=(s-v)*$t.scale*Wn,b=((s-m)*$t.scale+y/2)*Wn,_=d(new Xe({map:S(g),emissiveMap:S(x),emissive:16777215,side:ln,forceSinglePass:!0}));nn(sh([[o+1,R,h+.5],[c-1,R,h+.5],[o+1,b,h+y],[c-1,b,h+y]]),_,0,0,0)}Wm(n,r,a)}var Pm=new Map,Lm=new Map;function HM(n){let t=Lm.get(n);if(t)return t;let e=Xn(n.width,n.height),i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a+=4){let o=r[a],l=r[a+1],c=r[a+2],h=Math.max(o,l,c)-Math.min(o,l,c);r[a+3]&&(o>215&&l>140&&h>70||l>190&&c>190&&h>90)||(r[a]=r[a+1]=r[a+2]=0),r[a+3]=255}return i.putImageData(s,0,0),Lm.set(n,t=Zi(e)),t}function Xm(n){n.vertexShader=n.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
{vec4 w=modelMatrix*vec4(transformed,1.0);w.y=1.0;vViewPosition=-(viewMatrix*w).xyz;}`)}function So(n,t,e,i,s){let r=Pm.get(n);r||Pm.set(n,r=Zi(n));let a=r.clone(),o=t/mo,l=e*Wn,c=new zn(o,l);c.translate(0,l/2-(e-i)*Wn,0);for(let u=0,f=c.attributes.normal;u<f.count;u++)f.setXYZ(u,0,1,0);let h=new Xe({map:a,alphaTest:.5});if(s){let u=HM(n).clone();u.repeat=a.repeat,u.offset=a.offset,h.emissiveMap=u,h.emissive.setScalar(1)}h.onBeforeCompile=Xm,h.customProgramCacheKey=()=>"feet";let d=new ae(c,h);return d.rotation.y=Math.PI/4,ih.add(d),d}var qm=new ns(1,16),Ym=new tn({color:0,transparent:!0,opacity:.42,depthWrite:!1}),bo=n=>{let t=nn(qm,Ym,0,.6,0,0);return t.rotation.x=-Math.PI/2,t.scale.set(n,n,1),t},Zm=(n,t,e,i,s)=>{let r=n.material.map;r.repeat.set(1/i,1/s),r.offset.set(t/i,1-(e+1)/s)},Js=[],hh=[],uh=[],ld={};function VM(n){let t=n.cell===13,e=t?ea(n.u,n.v,6)*8|0:n.cell,i=Math.round(64*n.size),s=[t,e,i].join();if(ld[s])return ld[s];let r=Xn(i,i),a=r.getContext("2d");return a.imageSmoothingEnabled=!1,t?a.drawImage(ri.bikes,e*64,0,64,64,0,0,i,i):a.drawImage(ri.items,e%8*64,(e>>3)*64,64,64,0,0,i,i),ld[s]=r}function Jm(n,t){let e=n.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,n.width,n.height).data,i=n.height-1;for(;i>0;i--){let s=0;for(let r=0;r<n.width&&!s;r++)s=e[(i*n.width+r)*4+3]>127;if(s)break}return{row:i+1,by:Math.max(0,i+1-t)}}var WM=[null,[1.9,.72,.68],[.6,1.2,1.6],[1.75,1.7,1.6],[1.7,1.4,.6]],cd={};function XM(n,t,e){let i=[n,t,e].join();if(cd[i])return cd[i];let s=WM[e],r=cd[i]=Xn(128,128),a=r.getContext("2d",{willReadFrequently:!0});if(a.drawImage(ri.cars,n*128,t*128,128,128,0,0,128,128),s){let o=a.getImageData(0,0,128,128),l=o.data;for(let c=0;c<l.length;c+=4){if(!l[c+3])continue;let h=l[c],d=l[c+1],u=l[c+2];d>150&&u>150&&h<190||h>215&&d>200||h>190&&d<110&&u<110||(l[c]=Math.min(255,h*s[0]),l[c+1]=Math.min(255,d*s[1]),l[c+2]=Math.min(255,u*s[2]))}a.putImageData(o,0,0)}return r}function qM(n){let t=n.dir??(n.al?[2,5]:[0,3])[ea(n.u,n.v,4)*2|0],e=XM(t,n.model,ea(n.u,n.v,5)*5|0),{row:i,by:s}=Jm(e,74),r=So(e,128,128,i-(i<74?74-i:0),1);r.position.set(n.u+s,0,n.v+s),bo(44).position.set(n.u,.5,n.v),uh.push(r),lh&&Em(r,t)}var YM=[[(n,t,e)=>n>t*1.7&&n>e*1.25&&n<175,[[.5,.62,.42],[.62,.5,.3]]],[(n,t,e)=>n>150&&n>t*1.5&&t<150&&e<90,[[.8,.74,.28],[.36,.56,.78]]],[(n,t,e)=>e>n+18&&e>t&&e<150,[[.98,.78,.62],[.76,.78,.76]]],[(n,t,e)=>t>90&&e>110&&n<110&&t>n*1.6,[[1.1,.42,.78],[1.05,.86,.36]]]];function ZM(){return YM.flatMap(([n,t],e)=>[ri["p"+e],...t.map(i=>{let s=ri["p"+e],r=Xn(s.width,s.height),a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);let o=a.getImageData(0,0,r.width,r.height),l=o.data;for(let c=0;c<l.length;c+=4)if(l[c+3]&&n(l[c],l[c+1],l[c+2])){let h=Math.max(l[c],l[c+1],l[c+2]);for(let d=0;d<3;d++)l[c+d]=Math.min(255,h*i[d])}return a.putImageData(o,0,0),r})])}function JM(n){let t=VM(n),e=t.width,{row:i,by:s}=Jm(t,e-n.r),r=So(t,e,e,s?i:e-n.r,1);r.position.set(n.u+s,0,n.v+s),bo(e*.24).position.set(n.u,.5,n.v),hh.push({o:r,p:n}),lh&&wm(r,n)}function fd(n,t,e,i={}){let s=So(n,88,88,74),r=bo(9),a={m:s,s:r,u:t,v:e,dir:0,t:0,...i};return Js.push(a),a}var _s=[],Yi=[],pd=[],md=[],gd=[],bd=new tn({color:"#ffe6a6"});function $M([n,t]){pd.push(Vn(Rn,n,43,t,4,86,4),Vn(Rn,n+6,86,t-3,16,3,3)),md.push(Vn(Rn,n,3,t,9,6,9),Vn(Rn,n+13,86,t-6,12,4,11)),gd.push(Vn(Rn,n+13,83,t-6,8,3,7)),_s.push([n+30,92,t-18,"#ffc978",14e3,1])}function KM(){pd.length=md.length=gd.length=0,$t.lamps.forEach($M),$t.lamps.length&&(nn(qi(pd),new Xe({color:"#6a6674"}),0,0,0),nn(qi(md),new Xe({color:"#3a3742"}),0,0,0),nn(qi(gd),bd,0,0,0,0))}var Dm=n=>new te(`rgb(${n})`),ah;function QM(){for(let n=0;n<18;n++){let t=new as(16777215,0,260,1.7);qn.add(t),Yi.push(t)}ah=new as("#ffd9a0",0,190,1.6),qn.add(ah)}function wd(){for(let n of hh)n.o.material.emissiveMap&&(n.o.material.emissiveIntensity=fn?.7:.05);for(let n of uh)n.material.emissiveMap&&(n.material.emissiveIntensity=fn?.8:.05);Je("day")&&(Je("day").textContent=fn?"Day":"Night"),nh.color.set(fn?"#8f8cc4":"#f2eee6"),nh.intensity=fn?1.6:2.2,Yn.color.set(fn?"#9db4ff":"#fff0d8"),Yn.intensity=fn?.9:1.7;for(let n of Ri)for(let t of n.mats)t.emissiveMap&&(t.emissiveIntensity=fn?.85:.12);bd.color.setRGB(fn?1.25:1,fn?1:.79,fn?.5:.38)}var yo={},Ve=null,Yt={x:0,y:0,dir:0,st:0,t:0},oh=(n,t)=>[t+n/2,t-n/2],ta=64,vo=null;function jM(){vo=new Map;let n=(t,e,i,s)=>{for(let r=Math.floor(t/ta);r<=Math.floor(i/ta);r++)for(let a=Math.floor(e/ta);a<=Math.floor(s/ta);a++){let o=r*4096+a;(vo.get(o)||vo.set(o,[]).get(o)).push([t,e,i,s])}};for(let t of $t.buildings)n(t.u0-9,t.v0-9,t.u1+9,t.v1+9);for(let t of $t.lamps)n(t[0]-8,t[1]-8,t[0]+8,t[1]+8);for(let t of $t.props)n(t.u-t.r-5,t.v-t.r-5,t.u+t.r+5,t.v+t.r+5);for(let{box:t}of $t.cars)n(t[0]-5,t[1]-5,t[2]+5,t[3]+5);for(let t of $t.sprites||[])n(t.u-t.r-5,t.v-t.r-5,t.u+t.r+5,t.v+t.r+5);for(let t of $t.gates||[])for(let[e,i,s,r]of t.solid||[])n(e-5,i-5,s+5,r+5)}function _d(n,t){let[e,i]=oh(n,t),s=$t.limit;if(e<s.u0||e>s.u1||i<s.v0||i>s.v1)return!0;if(vo){let r=vo.get(Math.floor(e/ta)*4096+Math.floor(i/ta));if(r){for(let a of r)if(e>a[0]&&e<a[2]&&i>a[1]&&i<a[3])return!0}return!1}return $t.buildings.some(r=>e>r.u0-9&&e<r.u1+9&&i>r.v0-9&&i<r.v1+9)||$t.lamps.some(r=>Math.abs(e-r[0])<8&&Math.abs(i-r[1])<8)||$t.props.some(r=>Math.abs(e-r.u)<r.r+5&&Math.abs(i-r.v)<r.r+5)||$t.cars.some(({box:r})=>e>r[0]-5&&e<r[2]+5&&i>r[1]-5&&i<r[3]+5)}function t1(n){let t=0,e=0,i=0;Ve&&(t=Ve.dx,e=Ve.dy,i=Math.hypot(t,e));let s=yo,r=(s.d||s.arrowright?1:0)-(s.a||s.arrowleft?1:0),a=(s.s||s.arrowdown?1:0)-(s.w||s.arrowup?1:0);(r||a)&&(t=r,e=a,i=s.shift?1:.5);let o=i>=.15,l=i>.72?2:1,c=Math.atan2(e,t),h=l===2?125:56;o&&(Yt.dir=((2-Math.round(c/(Math.PI/4)))%8+8)%8);let d=o?Math.cos(c)*h:0,u=o?Math.sin(c)*h:0;if(oe&&oe.push)[d,u]=[Yt.vx,Yt.vy]=oe.push(n,d,u,o);else if(oe){let S=Math.min(1,n*(o?16:22));d=Yt.vx=(Yt.vx||0)+(d-(Yt.vx||0))*S,u=Yt.vy=(Yt.vy||0)+(u-(Yt.vy||0))*S}let f=Math.hypot(d,u);if(f<(o?1:12)){Yt.st=0,Yt.t=0,Yt.vx=Yt.vy=0;return}Yt.st=o?l:f>80?2:1;let p=d*n,v=u*.62*n,m=Yt.x,g=Yt.y;if(!_d(Yt.x+p,Yt.y+v))Yt.x+=p,Yt.y+=v;else{let S=Math.hypot(p,v),y=null;for(let[R,b]of[[.894,.447],[-.894,-.447],[.894,-.447],[-.894,.447]]){let _=(p*R+v*b)/S;_>.2&&(!y||_>y[2])&&!_d(Yt.x+R*S*_,Yt.y+b*S*_)&&(y=[R*S*_,b*S*_,_])}y&&(Yt.x+=y[0],Yt.y+=y[1])}Yt.t+=n*(Yt.st===2?12:9)*(oe?Math.max(.55,Math.min(1,f/(Yt.st===2?125:56))):1);let x=oe&&oe.stride&&oe.stride(Yt.x-m,Yt.y-g);x!==void 0&&x!==!1&&x!==null&&(Yt.t=x)}var e1=(n,t)=>((2-Math.round(Math.atan2(t,n)/(Math.PI/4)))%8+8)%8;function n1(n){for(let t of Js){if(!t.path)continue;if(t.go=!1,t.rest>0){t.rest-=n;continue}let e=t.path[t.i],i=e[0]-t.u,s=e[1]-t.v,r=Math.hypot(i,s);if(r<3){let a=t.path.length;a>2?t.i=(t.i+1)%a:t.i=1-t.i,Math.random()<.35&&(t.rest=1+Math.random()*3);continue}t.u+=i/r*t.sp*n,t.v+=s/r*t.sp*n,t.dir=e1(i-s,(i+s)/2),t.t+=n*7,t.go=!0}}var Nm=0,Mo=0,xd=60;function $m(n){let t=Math.min(.05,(n-Nm)/1e3||0),e=t;Nm=n,oe&&(t=oe.time(t)),!oe||!oe.rooted()?t1(t):Yt.vx=Yt.vy=0,n1(t);let i=oe?oe.dim:1;oe&&(nh.intensity=1.6*i,Yn.intensity=.9*i);let[s,r]=oh(Yt.x,Yt.y);ah.position.set(s+6,46,r+6),ah.intensity=fn?9e3*i:0,Js[0].u=s,Js[0].v=r;for(let u of Js){let f=u.hero?Yt.st?1+(Yt.st-1)*8+Math.floor(Yt.t)%8:0:u.go?1+Math.floor(u.t)%8:0;Zm(u.m,f,u.hero?Yt.dir:u.dir,u.m.material.map.image.width/88,u.m.material.map.image.height/88),u.m.position.set(u.u,0,u.v),u.s.position.set(u.u,.7,u.v)}oe&&oe.update(t,e,n);let a=$t.ground,o=Math.round(Math.max(a.x+Ti/2,Math.min(a.x+a.w-Ti/2,Yt.x))),l=Math.round(Math.max($t.top+Ai/2,Math.min(a.y+a.h-Ai/2,Yt.y-34)));oe&&([o,l]=oe.view(o,l,Yt,An));let[c,h]=oh(o,l),d=oe&&oe.turn||0;if(d){let u=Math.PI/4+d;An.position.set(c+Math.sin(u)*2598,1500,h+Math.cos(u)*2598)}else An.position.set(c,0,h).addScaledVector(UM,3e3);if(An.lookAt(c,0,h),(Mo-=t)<=0){Mo=.2;let u=v=>Math.max(Math.abs(v[0]-v[2]-o)/(Ti/2+180),Math.abs((v[0]+v[2])/2-v[1]-l)/(Ai/2+180))*(v[5]?1:1.8),f=new Set(_s.map(v=>[u(v),v]).sort((v,m)=>v[0]-m[0]).slice(0,oe?oe.lamps:Yi.length).map(v=>v[1]));for(let v of Yi)v.userData.s&&!f.has(v.userData.s)?v.userData.leaving=!0:v.userData.leaving=!1;let p=new Set(Yi.map(v=>v.userData.s));for(let v of f)if(!p.has(v)){let m=Yi.slice(0,oe?oe.lamps:Yi.length).find(g=>!g.userData.s);if(!m)break;m.userData={s:v},m.position.set(v[0],v[1],v[2]),m.color.set(v[3])}Yn.position.set(s-260,620,r+420),Yn.target.position.set(s,0,r),Fn.shadowMap.needsUpdate=!0}for(let u of Yi){let f=u.userData,p=f.s&&!f.leaving&&fn?f.s[4]*i:0;u.intensity+=(p-u.intensity)*Math.min(1,t*7),f.leaving&&u.intensity<200&&(u.userData={},u.intensity=0)}if(ch){let u=s-r,f=(s+r)/2,p=0;for(let x of Ri){let S=x.b,y=S.u0-S.v1,R=S.u1-S.v0,b=(S.u0+S.v0)/2-x.h/Wn-70,_=(S.u1+S.v1)/2,E=s<S.u1+4&&r<S.v1+4&&u>y-220&&u<R+220&&f>b-220&&f<_+220;if(E&&u>y-14&&u<R+14&&f>b&&f-60<_&&(p=1),x.to=E?1:0,!E&&x.ends)for(let[P,C]of x.ends){let D=1-(Math.hypot(s-P,r-C)-30)/50;D>0&&(x.row.near=Math.max(x.row.near||0,Math.min(1,D)))}}for(let x of Ri){let S=x.on;if(x.row&&x.row.near&&x.to<1){let y=x.b;Math.abs((y.u0+y.u1)/2-s)<240&&Math.abs((y.v0+y.v1)/2-r)<240&&(x.to=Math.max(x.to,x.row.near))}S.value+=(x.to-S.value)*Math.min(1,e*8),S.value<.01&&!x.to&&(S.value=0)}for(let x of rh)x.near=0;let v=(x,S,y)=>{let R=x.b,b=S-y,_=(S+y)/2;return S<R.u1+2&&y<R.v1+2&&b>R.u0-R.v1-10&&b<R.u1-R.v0+10&&_>(R.u0+R.v0)/2-x.h/Wn&&_-58<(R.u1+R.v1)/2},m=x=>Ri.some(S=>v(S,x.u,x.v)),g=oe&&oe.watch?oe.watch(s,r).filter(m):[];for(let x of _o){let S=x.f&&g.includes(x.f);x.r+=((S?x.f.boss?92:50:0)-x.r)*Math.min(1,e*8),x.f&&!S&&x.r<2&&(x.f=null,x.r=0)}for(let x of g)if(!_o.some(S=>S.f===x)){let S=_o.find(y=>!y.f);if(!S)break;S.f=x}_o.forEach((x,S)=>{let y=zm.value[S],R=x.f;y.z=x.r,R&&y.set(R.u-R.v,(R.u+R.v)/2-(R.boss?52:28),x.r);for(let b of Ri)b.on.foe.value.setComponent(S,R&&v(b,R.u,R.v)?1:0)}),go.value.x=u,go.value.y=f-24,go.value.z+=((p?128:90)-go.value.z)*Math.min(1,e*6)}else for(let u of Ri){let f=u.b,p=s-r,v=(s+r)/2,m=f.u0-f.v1,g=f.u1-f.v0,x=(f.u0+f.v0)/2-u.h/Wn,S=(f.u1+f.v1)/2,y=s<f.u1&&r<f.v1&&p>m-8&&p<g+8&&v>x+4&&v-60<S,R=y?.28:1;if(Math.abs(u.fade-R)>.005){u.fade+=(R-u.fade)*.18;let b=u.fade<.98;for(let _ of u.mats)_.transparent!==b&&(_.transparent=b,_.depthWrite=!b,_.needsUpdate=!0),_.opacity=b?u.fade:1}}lh&&Rm(Fn,qn,An,Ti,Ai,oe.low?0:oe.lamps<14?1:2),(oe?!oe.low:th)?Om.render(qn,An,fn):(Fn.setRenderTarget(null),Fn.render(qn,An)),oe&&oe.draw(An),xd+=((t?1/t:60)-xd)*.05,requestAnimationFrame($m)}var hd={};function i1(n){let t=n.join();if(hd[t])return hd[t];let e=Xn(64,27),i=e.getContext("2d"),s=(a,o,l)=>{i.fillStyle=`rgb(${n.map(c=>Math.min(255,c*a|0))})`,i.fillRect(o,0,l,27)};for(let a=0;a<64;a+=4)s(1,a,2),s(.72,a+2,1),s(.86,a+3,1);i.fillStyle="#0b090e",i.fillRect(0,0,64,1),i.fillRect(0,26,64,1),i.fillRect(0,0,1,27),i.fillRect(63,0,1,27);for(let a=0;a<14;a++)i.fillStyle="#5a3a26aa",i.fillRect(Math.random()*62|0,18+Math.random()*7|0,1+Math.random()*3|0,1+Math.random()*3|0);let r=Zi(e);return r.wrapS=r.wrapT=Ui,hd[t]=r}function s1(n){let t=n.u1-n.u0,e=n.v1-n.v0,i=n.h*Wn,s=Math.round(n.h/54)||1,r=[],a=d=>{let u=new Xe(d);return r.push(u),u},o=d=>{if(!n.cor)return a({color:`rgb(${n.c})`});let u=i1(n.c).clone();return u.repeat.set(Math.max(.5,d/130),s),u.needsUpdate=!0,a({map:u})},l=a({color:`rgb(${n.c.map(d=>d*.62+18|0)})`}),c=o(e),h=o(t);if(nn(Rn,[c,c,l,l,h,h],(n.u0+n.u1)/2,i/2,(n.v0+n.v1)/2).scale.set(t,i,e),n.lit){let d=new tn({color:n.hot?"#ff9a3a":"#9fe0ff"});r.push(d),nn(Rn,d,(n.u0+n.u1)/2,i*.62,n.v1+.6,0).scale.set(t*.6,i*.26,1),nn(Rn,d,n.u1+.6,i*.62,(n.v0+n.v1)/2,0).scale.set(1,i*.26,e*.6),_s.push([n.u1+18,i*.7,n.v1+18,new te(n.hot?"#ff9a4a":"#8fc8ff"),9e3])}Wm(n,i,r)}var r1={safe:"#59b7ff",carry:"#ffc93c",all:"#ff5a4a"};function a1(n,t){let e=Xn(128,24),i=e.getContext("2d");i.fillStyle="#0b090e",i.fillRect(0,0,128,24),i.fillStyle="#1d1a26",i.fillRect(2,2,124,20),i.font="bold 13px system-ui,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle=t,i.fillText(n.toUpperCase(),64,13,116);let s=Zi(e);return s.magFilter=Qe,s}function o1(n){let t=n.out[0]==="v",e=n.out[1]==="+"?-1:1,i=(t?n.v:n.u)+e*34,s=t?n.u:n.v,r=n.w/2+8,a=n.open?r1[n.danger]||"#8ff0b0":"#8d86a0",o=92,l=(d,u,f,p,v,m,g,x)=>nn(Rn,d,...t?[v,m,g]:[g,m,v],x).scale.set(...t?[u,f,p]:[p,f,u]);n.solid=[];for(let d of[-1,1]){let u=s+d*r;l(ud,12,o,12,u,o/2,i),l(Bm,16,8,16,u,4,i),l(new tn({color:a}),2.5,o*.6,2.5,u-d*7,o*.5,i+7,0),n.solid.push(t?[u-6,i-6,u+6,i+6]:[i-6,u-6,i+6,u+6])}l(ud,r*2+12,16,14,s,o,i);let c=new tn({map:a1(n.label||n.to,a)}),h=nn(new zn(Math.min(n.w+4,112),21),c,0,0,0,0);if(t?h.position.set(s,o+1,i+7.6):(h.position.set(i+7.6,o+1,s),h.rotation.y=Math.PI/2),_s.push([...t?[s,54,i+26]:[i+26,54,s],new te(a),15e3,1]),!n.open){let d=Math.round(n.w/44);for(let u=0;u<d;u++){let f=s+(u-(d-1)/2)*n.w/d;Km({file:"s_barrier.png",u:t?f:i,v:t?i:f,foot:31})}n.solid.push(t?[s-r,i-7,s+r,i+7]:[i-7,s-r,i+7,s+r])}}var vd={},l1=async n=>{if(vd[n])return;let t=await Md(n),e=Xn(t.width,t.height);e.getContext("2d").drawImage(t,0,0),vd[n]=e};function Km(n){let t=vd[n.file],e=So(t,t.width,t.height,n.foot<0?t.height+n.foot:n.foot),i=n.big?40:0;if(e.position.set(n.u+i,0,n.v+i),n.big){if(e.geometry.translate(0,-i*Wn,0),ch){let s=km();Gm(e.material,s,-1e4),Ri.push({b:{u0:n.u-n.r,v0:n.v-n.r,u1:n.u+n.r*.4,v1:n.v+n.r*.4},h:120,mats:[],fade:1,on:s})}}else bo(14).position.set(n.u,.5,n.v)}async function Ed(n){return n.ground_file&&!n.pic&&(n.pic=await Md(n.ground_file)),n.gates&&await Promise.all([...new Set((n.sprites||[]).map(t=>t.file).concat("s_barrier.png"))].map(l1)),n}async function Qm(n){if(await Ed(n),$t=n,na=new Ke,ih=na,$t.pic&&(ri.ground=$t.pic,delete $t.pic),FM(),$t.buildings.forEach(i=>i.plain||GM(i)),$t.boxes&&!$t.walled&&($t.walled=1,$t.buildings.push(...$t.boxes.map(i=>({...i,plain:1})))),$t.boxes)for(let i of $t.boxes)s1(i);KM();for(let i of $t.buildings)i.glow&&_s.push([i.u1-46,44,i.v1+30,Dm(i.glow),19e3,1]);for(let i of $t.props)JM(i),i.light&&_s.push([i.u+8,30,i.v+8,Dm(i.light),7e3]);($t.sprites||[]).forEach(Km),($t.gates||[]).forEach(o1);let t=0,e=Um||(Um=ZM());$t.paths.forEach((i,s)=>{for(let r=0;r<$t.count[s];r++){t++;let a=ea(s,r,1)*i.length|0,o=i[a],l=i[(a+1)%i.length],c=ea(s,r,2);fd(e[t*5%e.length],o[0]+(l[0]-o[0])*c,o[1]+(l[1]-o[1])*c,{path:i,i:(a+1)%i.length,sp:30+ea(s,r,3)*16,rest:0})}}),$t.stand.forEach(([i,s,r],a)=>fd(e[(a*3+1)%e.length],i,s,{dir:r})),$t.cars.forEach(qM),ch&&c1(),$t.gates&&jM(),ih=qn,qn.add(na)}function c1(){let n=Ri.filter(e=>e.b.v1-e.b.v0>1),t=(e,i,s)=>n.some(r=>r!==s&&e>r.b.u0-3&&e<r.b.u1+3&&i>r.b.v0-3&&i<r.b.v1+3);rh.length=0;for(let e of n){let{b:i}=e;e.ends=[],!t(i.u1-6,i.v0-10,e)&&!t(i.u1+10,i.v0+6,e)&&e.ends.push([i.u1,i.v0]),!t(i.u0-10,i.v1-6,e)&&!t(i.u0+6,i.v1+10,e)&&e.ends.push([i.u0,i.v1])}for(let e of n){if(e.row)continue;let i={};rh.push(i);let s=[e];for(e.row=i;s.length;){let r=s.pop().b;for(let a of n)!a.row&&a.b.u0<r.u1+3&&a.b.u1>r.u0-3&&a.b.v0<r.v1+3&&a.b.v1>r.v0-3&&(a.row=i,s.push(a))}}}var Um=null;function h1(){qn.remove(na),Tm();let n=new Set(Object.values(eh).flatMap(e=>[e[0],e[1]])),t=new Set([Bm,ud,OM,Ym,bd,Hm,Vm]);na.traverse(e=>{if(e.isMesh){e.geometry!==Rn&&e.geometry!==qm&&e.geometry.dispose();for(let i of[e.material].flat())if(!t.has(i)){for(let s of[i.map,i.emissiveMap])s&&!n.has(s)&&s.dispose();i.dispose()}}}),rh.length=Ri.length=_s.length=hh.length=uh.length=0;for(let e of _o)e.f=null,e.r=0;Js.splice(1);for(let e of Yi)e.userData={},e.intensity=0;na=null}async function u1(n){return await Ed(n),h1(),await Qm(n),Yt.vx=Yt.vy=0,Yt.st=0,Mo=0,wd(),Fn.shadowMap.needsUpdate=!0,$t}async function d1(){let n=window.NRPLAY&&window.NRPLAY.first();[$t,jc]=await Promise.all([n?n.map:ad("uptown.json"),ad("../look/assets4.json")]),n&&delete jc.ground,await Promise.all(Object.keys(jc).map(async e=>ri[e]=await Md(jc[e]))),xo(),QM(),fd(ri.hero,0,0,{hero:1}),await Qm($t);let t=n?n.at:$t.start;Yt.x=t[0]-t[1],Yt.y=(t[0]+t[1])/2,wd(),Je("wait").remove(),oe&&oe.ready({scene:qn,renderer:Fn,cam:An,M:$t,IMG:ri,hero:Yt,people:Js,pool:Yi,spots:_s,clutter:hh,parked:uh,stand:So,blob:bo,frame:Zm,uv:oh,blocked:_d,size:xo,travel:u1,prepare:Ed,load:ad,zoom:()=>(Zs=!Zs,xo(),Zs),scale:()=>Ys}),requestAnimationFrame($m),window.ready=1,window.dbg={hero:Yt,fps:()=>xd,info:()=>Fn.info,go:(e,i)=>{Yt.x=e-i,Yt.y=(e+i)/2,Mo=0}}}var f1=Je("c"),yd=(n,t,e)=>{n.style.display="block",n.style.left=t+"px",n.style.top=e+"px"};f1.addEventListener("pointerdown",n=>{Ve||(Ve={id:n.pointerId,x:n.clientX,y:n.clientY,dx:0,dy:0},yd(Je("stick"),Ve.x,Ve.y),yd(Je("knob"),Ve.x,Ve.y))});addEventListener("pointermove",n=>{if(!Ve||n.pointerId!==Ve.id)return;let t=n.clientX-Ve.x,e=n.clientY-Ve.y,i=Math.hypot(t,e);i>60&&(t*=60/i,e*=60/i),Ve.dx=t/60,Ve.dy=e/60,yd(Je("knob"),Ve.x+t,Ve.y+e)});var jm=()=>{Ve=null,Je("stick").style.display=Je("knob").style.display="none"},tg=n=>{Ve&&n.pointerId===Ve.id&&jm()};addEventListener("blur",()=>{jm();for(let n in yo)delete yo[n]});addEventListener("pointerup",tg);addEventListener("pointercancel",tg);addEventListener("keydown",n=>yo[n.key.toLowerCase()]=1);addEventListener("keyup",n=>delete yo[n.key.toLowerCase()]);document.addEventListener("contextmenu",n=>n.preventDefault());var eg=()=>!!window.visualViewport&&visualViewport.scale>1.01,Td=n=>{!eg()&&n.cancelable&&n.preventDefault()};for(let n of["gesturestart","gesturechange","dblclick"])document.addEventListener(n,Td,{passive:!1});document.addEventListener("touchmove",n=>{(n.touches.length>1||!n.target.closest("button"))&&Td(n)},{passive:!1});var Fm=0;document.addEventListener("touchend",n=>{let t=performance.now();if(t-Fm<350){Td(n);let e=n.target.closest&&n.target.closest("button");e&&e.click()}Fm=t},{passive:!1});oe||(Je("fx").onclick=()=>{th=!th,Je("fx").textContent=th?"Effects off":"Effects on"},Je("day").onclick=()=>{fn=!fn,Mo=0,wd()},Je("zoom").onclick=()=>{Zs=!Zs,Je("zoom").textContent=Zs?"Zoom out":"Zoom in",xo()});addEventListener("resize",()=>{eg()||xo()});d1().catch(n=>{Je("wait").textContent="The 3D test could not load on this phone",console.error(n)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
