(()=>{var Df=0,uh=1,Nf=2;var hh=0,ao=1,Uf=2,ua=3,Os=0,An=1,tn=2,hr=0,Bs=1,us=2,dh=3,fh=4,Ff=5;var dr=100,Of=101,Bf=102,kf=103,zf=104,Gf=200,Hf=201,Vf=202,Wf=203,ph=204,mh=205,Xf=206,qf=207,Yf=208,Zf=209,Jf=210,$f=211,Kf=212,jf=213,Qf=214,Tl=0,Al=1,Rl=2,Kr=3,Cl=4,Il=5,Pl=6,Ll=7,nc=0,tp=1,ep=2,Oi=0,gh=1,xh=2,_h=3,vh=4,yh=5,Mh=6,bh=7;var Sh=300,hs=301,ks=302,oo=303,lo=304,Dl=1e3,Pi=1001,Nl=1002,Ae=1003,ic=1004;var wh=1005;var bn=1006,np=1007;var fr=1008;var Un=1009,Eh=1010,Th=1011,ha=1012,sc=1013,gi=1014,Fn=1015,Jn=1016,rc=1017,ac=1018,pr=1020,Ah=35902,Rh=35899,Ch=1021,Ih=1022,xi=1023,Di=1026,Bi=1027,Ph=1028,oc=1029,zs=1030,lc=1031;var cc=1033,co=33776,uo=33777,ho=33778,fo=33779,uc=35840,hc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,xc=37488,_c=37489,po=37490,vc=37491,yc=37808,Mc=37809,bc=37810,Sc=37811,wc=37812,Ec=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,Bc=36284,mo=36285,kc=36286;var Ga=2300,Ul=2301,wl=2302,eh=2303,nh=2400,ih=2401,sh=2402;var ip=3200;var zc=0,sp=1,ds="",Mn="srgb",Ha="srgb-linear",Va="linear",ve="srgb";var El=7680;var rp=519,ap=512,op=513,lp=514,Lh=515,cp=516,up=517,Dh=518,Nh=519,Uh=35044;var Fh="300 es",Qn=2e3,jr=2001;function D0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var N0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N0.Float16Array=Float16Array);function U0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Wa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function hp(){let e=Wa("canvas");return e.style.display="block",e}var ef={},Qr=null;function Xa(...e){let t="THREE."+e.shift();Qr?Qr("log",t,...e):console.log(t,...e)}function dp(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Vt(...e){e=dp(e);let t="THREE."+e.shift();if(Qr)Qr("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function zt(...e){e=dp(e);let t="THREE."+e.shift();if(Qr)Qr("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Li(...e){let t=e.join(" ");t in ef||(ef[t]=!0,Vt(...e))}function fp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var pp={[Tl]:Tl,[Rl]:Pl,[Cl]:Cl,[Kr]:Il,[Al]:Al,[Pl]:Rl,[Ll]:Ll,[Il]:Kr},Ni=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Iu=Math.PI/180,Fl=180/Math.PI;function mr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[n&63|128]+fn[n>>8&255]+"-"+fn[n>>16&255]+fn[n>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function de(e,t,n){return Math.max(t,Math.min(n,e))}function F0(e,t){return(e%t+t)%t}function Pu(e,t,n){return(1-n)*e+n*t}function Gc(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Hc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Hc(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function gp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Hc(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=de(this.x,t.x,n.x),this.y=de(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=de(this.x,t,n),this.y=de(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ui=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=h}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[n]=o*p+u*h+l*f-c*d,t[n+1]=l*p+u*d+c*h-o*f,t[n+2]=c*p+u*f+o*d-l*h,t[n+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(nf.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=de(this.x,t.x,n.x),this.y=de(this.y,t.y,n.y),this.z=de(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=de(this.x,t,n),this.y=de(this.y,t,n),this.z=de(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lu.copy(this).projectOnVector(t),this.sub(Lu)}reflect(t){return this.sub(Lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lu=new z,nf=new Ui,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],v=s[0],g=s[3],m=s[6],_=s[1],A=s[4],b=s[7],R=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*g+o*A+l*S,r[6]=a*m+o*b+l*x,r[1]=c*v+u*_+h*R,r[4]=c*g+u*A+h*S,r[7]=c*m+u*b+h*x,r[2]=d*v+f*_+p*R,r[5]=d*g+f*A+p*S,r[8]=d*m+f*b+p*x,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*a*u-n*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=n*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(u*n-s*l)*v,t[5]=(s*r-o*n)*v,t[6]=f*v,t[7]=(i*l-c*n)*v,t[8]=(a*n-i*r)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Du.makeScale(t,n)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Du.makeRotation(-t)),this}translate(t,n){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Du.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Du=new Yt,sf=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let e={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ha]:{primaries:t,whitePoint:i,transfer:Va,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),e}var he=O0();function ss(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $r(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Dr,Ol=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Dr===void 0&&(Dr=Wa("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Dr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Wa("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ss(n[i]/255)*255):n[i]=ss(n[i]);return{data:n,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B0=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nu(s[a].image)):r.push(Nu(s[a]))}else r=Nu(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Nu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ol.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var k0=0,Uu=new z,Sn=class e extends Ni{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Pi,s=Pi,r=bn,a=fr,o=xi,l=Un,c=e.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=mr(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uu).x}get height(){return this.source.getSize(Uu).y}get depth(){return this.source.getSize(Uu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Vt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Vt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dl:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dl:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Sh;Sn.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=de(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(c+1)/2,b=(f+1)/2,R=(m+1)/2,S=(u+d)/4,x=(h+v)/4,w=(p+g)/4;return A>b&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=S/i,r=x/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=w/r),this.set(i,s,r,n),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=de(this.x,t.x,n.x),this.y=de(this.y,t.y,n.y),this.z=de(this.z,t.z,n.z),this.w=de(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=de(this.x,t,n),this.y=de(this.y,t,n),this.z=de(this.z,t,n),this.w=de(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Ni{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Re(0,0,t,n),this.scissorTest=!1,this.viewport=new Re(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Bl{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},qa=class extends Sn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Sn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Le=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,o,l,c,u,h,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,u,h,d,f,p,v,g)}set(t,n,i,s,r,a,o,l,c,u,h,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),a=1/Nr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,p=o*u,v=o*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=f+p*c,n[5]=d-v*c,n[9]=-o*l,n[2]=v-d*c,n[6]=p+f*c,n[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;n[0]=d+v*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*h,n[5]=a*u,n[9]=-o,n[2]=f*o-p,n[6]=v+d*o,n[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;n[0]=d-v*o,n[4]=-a*h,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*u,n[9]=v-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,p=o*u,v=o*h;n[0]=l*u,n[4]=p*c-f,n[8]=d*c+v,n[1]=l*h,n[5]=v*c+d,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;n[0]=l*u,n[4]=v-d*h,n[8]=p*h+f,n[1]=h,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*h+p,n[10]=d-v*h}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+v,n[5]=a*u,n[9]=f*h-p,n[2]=p*h-f,n[6]=o*u,n[10]=v*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(z0,t,G0)}lookAt(t,n,i){let s=this.elements;return Xn.subVectors(t,n),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Es.crossVectors(i,Xn),Es.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Es.crossVectors(i,Xn)),Es.normalize(),Zo.crossVectors(Xn,Es),s[0]=Es.x,s[4]=Zo.x,s[8]=Xn.x,s[1]=Es.y,s[5]=Zo.y,s[9]=Xn.y,s[2]=Es.z,s[6]=Zo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],A=i[7],b=i[11],R=i[15],S=s[0],x=s[4],w=s[8],L=s[12],C=s[1],N=s[5],O=s[9],P=s[13],B=s[2],k=s[6],Z=s[10],W=s[14],at=s[3],J=s[7],q=s[11],Et=s[15];return r[0]=a*S+o*C+l*B+c*at,r[4]=a*x+o*N+l*k+c*J,r[8]=a*w+o*O+l*Z+c*q,r[12]=a*L+o*P+l*W+c*Et,r[1]=u*S+h*C+d*B+f*at,r[5]=u*x+h*N+d*k+f*J,r[9]=u*w+h*O+d*Z+f*q,r[13]=u*L+h*P+d*W+f*Et,r[2]=p*S+v*C+g*B+m*at,r[6]=p*x+v*N+g*k+m*J,r[10]=p*w+v*O+g*Z+m*q,r[14]=p*L+v*P+g*W+m*Et,r[3]=_*S+A*C+b*B+R*at,r[7]=_*x+A*N+b*k+R*J,r[11]=_*w+A*O+b*Z+R*q,r[15]=_*L+A*P+b*W+R*Et,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*f-c*d,A=o*f-c*h,b=o*d-l*h,R=a*f-c*u,S=a*d-l*u,x=a*h-o*u;return n*(v*_-g*A+m*b)-i*(p*_-g*R+m*S)+s*(p*A-v*R+m*x)-r*(p*b-v*S+g*x)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return n*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=n*o-i*a,A=n*l-s*a,b=n*c-r*a,R=i*l-s*o,S=i*c-r*o,x=s*c-r*l,w=u*v-h*p,L=u*g-d*p,C=u*m-f*p,N=h*g-d*v,O=h*m-f*v,P=d*m-f*g,B=_*P-A*O+b*N+R*C-S*L+x*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(o*P-l*O+c*N)*k,t[1]=(s*O-i*P-r*N)*k,t[2]=(v*x-g*S+m*R)*k,t[3]=(d*S-h*x-f*R)*k,t[4]=(l*C-a*P-c*L)*k,t[5]=(n*P-s*C+r*L)*k,t[6]=(g*b-p*x-m*A)*k,t[7]=(u*x-d*b+f*A)*k,t[8]=(a*O-o*C+c*w)*k,t[9]=(i*C-n*O-r*w)*k,t[10]=(p*S-v*b+m*_)*k,t[11]=(h*b-u*S-f*_)*k,t[12]=(o*L-a*N-l*w)*k,t[13]=(n*N-i*L+s*w)*k,t[14]=(v*A-p*R-g*_)*k,t[15]=(u*R-h*A+d*_)*k,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,v=a*u,g=a*h,m=o*h,_=l*c,A=l*u,b=l*h,R=i.x,S=i.y,x=i.z;return s[0]=(1-(v+m))*R,s[1]=(f+b)*R,s[2]=(p-A)*R,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+A)*x,s[9]=(g-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),l=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,n.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,r,a,o=Qn,l=!1){let c=this.elements,u=2*r/(n-t),h=2*r/(i-s),d=(n+t)/(n-t),f=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Qn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===jr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=Qn,l=!1){let c=this.elements,u=2/(n-t),h=2/(i-s),d=-(n+t)/(n-t),f=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Qn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===jr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Nr=new z,hi=new Le,z0=new z(0,0,0),G0=new z(1,1,1),Es=new z,Zo=new z,Xn=new z,af=new Le,of=new Ui,rs=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},H0=0,lf=new z,Ur=new Ui,Qi=new Le,Jo=new z,Na=new z,V0=new z,W0=new Ui,cf=new z(1,0,0),uf=new z(0,1,0),hf=new z(0,0,1),df={type:"added"},X0={type:"removed"},Fr={type:"childadded",child:null},Fu={type:"childremoved",child:null},Ou=!0,Bu=!0,En=class e extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new rs,i=new Ui,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Yt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Ou,this.matrixWorldAutoUpdate=Bu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ur.setFromAxisAngle(t,n),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,n){return Ur.setFromAxisAngle(t,n),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,n){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Jo.copy(t):Jo.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Na,Jo,this.up):Qi.lookAt(Jo,Na,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(X0),Fu.child=t,this.dispatchEvent(Fu),Fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,V0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,W0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu=t}};En.DEFAULT_UP=new z(0,1,0);var sn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},sr={h:0,s:0,l:0};function ku(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Jt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=he.workingColorSpace){if(t=F0(t,1),n=de(n,0,1),i=de(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=ku(a,r,t+1/3),this.g=ku(a,r,t),this.b=ku(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,n=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Mn){let i=xp[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return he.workingToColorSpace(pn.copy(this),t),Math.round(de(pn.r*255,0,255))*65536+Math.round(de(pn.g*255,0,255))*256+Math.round(de(pn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(pn.copy(this),n);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(pn.copy(this),n),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Mn){he.workingToColorSpace(pn.copy(this),t);let n=pn.r,i=pn.g,s=pn.b;return t!==Mn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+n,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(di),t.getHSL(sr),di.s===0&&(di.h=sr.h),sr.s===0&&(sr.h=di.h);let i=Pu(di.h,sr.h,n),s=Pu(di.s,sr.s,n),r=Pu(di.l,sr.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Jt;Jt.NAMES=xp;var cr=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},fi=new z,ts=new z,zu=new z,es=new z,Or=new z,Br=new z,ff=new z,Gu=new z,Hu=new z,Vu=new z,Wu=new Re,Xu=new Re,qu=new Re,na=class e{constructor(t=new z,n=new z,i=new z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),fi.subVectors(t,n),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){fi.subVectors(s,n),ts.subVectors(i,n),zu.subVectors(t,n);let a=fi.dot(fi),o=fi.dot(ts),l=fi.dot(zu),c=ts.dot(ts),u=ts.dot(zu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return Wu.setScalar(0),Xu.setScalar(0),qu.setScalar(0),Wu.fromBufferAttribute(t,n),Xu.fromBufferAttribute(t,i),qu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wu,r.x),a.addScaledVector(Xu,r.y),a.addScaledVector(qu,r.z),a}static isFrontFacing(t,n,i,s){return fi.subVectors(i,n),ts.subVectors(t,n),fi.cross(ts).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),fi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Br.subVectors(r,i),Gu.subVectors(t,i);let l=Or.dot(Gu),c=Br.dot(Gu);if(l<=0&&c<=0)return n.copy(i);Hu.subVectors(t,s);let u=Or.dot(Hu),h=Br.dot(Hu);if(u>=0&&h<=u)return n.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Or,a);Vu.subVectors(t,r);let f=Or.dot(Vu),p=Br.dot(Vu);if(p>=0&&f<=p)return n.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Br,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return ff.subVectors(r,s),o=(h-u)/(h-u+(f-p)),n.copy(s).addScaledVector(ff,o);let m=1/(g+v+d);return a=v*m,o=d*m,n.copy(i).addScaledVector(Or,a).addScaledVector(Br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cs=class{constructor(t=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(pi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(pi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=pi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ua),Ko.subVectors(this.max,Ua),kr.subVectors(t.a,Ua),zr.subVectors(t.b,Ua),Gr.subVectors(t.c,Ua),!Yu(Y0,kr,zr,Gr,Ko)))return!1;Ts.subVectors(zr,kr),As.subVectors(Gr,zr),rr.subVectors(kr,Gr);let n=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-rr.z,rr.y,Ts.z,0,-Ts.x,As.z,0,-As.x,rr.z,0,-rr.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-rr.y,rr.x,0];return Yu(n,kr,zr,Gr,Ko)?(jo.crossVectors(Ts,As),n=[jo.x,jo.y,jo.z],Yu(n,kr,zr,Gr,Ko)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new z,new z,new z,new z,new z,new z,new z,new z],pi=new z,$o=new Cs,kr=new z,zr=new z,Gr=new z,Ts=new z,As=new z,rr=new z,Ua=new z,Ko=new z,jo=new z,ar=new z,Y0=[1,0,0,0,1,0,0,0,1];function Yu(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ar.fromArray(e,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=n.dot(ar),u=i.dot(ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ve=new z,Qo=new kt,Z0=0,Ge=class extends Ni{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Uh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Qo.fromBufferAttribute(this,n),Qo.applyMatrix3(t),this.setXY(n,Qo.x,Qo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.applyMatrix3(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.applyMatrix4(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.applyNormalMatrix(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ve.fromBufferAttribute(this,n),Ve.transformDirection(t),this.setXYZ(n,Ve.x,Ve.y,Ve.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):mp(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):gp(t,this.array)}};var ia=class extends Ge{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var sa=class extends Ge{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var pe=class extends Ge{constructor(t,n,i){super(new Float32Array(t),n,i)}},J0=new Cs,Fa=new z,Zu=new z,as=class{constructor(t=new z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):J0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fa.subVectors(t,this.center);let n=Fa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fa.copy(t.center).add(Zu)),this.expandByPoint(Fa.copy(t.center).sub(Zu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$0=0,jn=new Le,Ju=new En,Hr=new z,qn=new Cs,Oa=new Cs,Ci=new z,tl=new z,el=new z,Ce=class e extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(D0(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,n,i){return jn.makeTranslation(t,n,i),this.applyMatrix4(jn),this}scale(t,n,i){return jn.makeScale(t,n,i),this.applyMatrix4(jn),this}lookAt(t){return Ju.lookAt(t),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(tl.addVectors(this.boundingBox.min,qn.min),el.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(tl),this.boundingBox.expandByPoint(el)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(tl.addVectors(qn.min,Oa.min),el.addVectors(qn.max,Oa.max),qn.expandByPoint(tl),qn.expandByPoint(el)):(qn.expandByPoint(Oa.min),qn.expandByPoint(Oa.max))}qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ci));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ci.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(t,c),Ci.add(Hr)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new z,l[L]=new z;let u=new z,h=new z,d=new z,f=new kt,p=new kt,v=new kt,g=new z,m=new z;function _(L,C,N){c[L]=c[C]=c[N]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,N),h.sub(u),d.sub(u),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(O),o[L].add(g),o[C].add(g),o[N].add(g),l[L].add(m),l[C].add(m),l[N].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,C=A.length;L<C;++L){let N=A[L],O=N.start,P=N.count;for(let B=O,k=Math.min(t.count,O+P);B<k;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new z,R=new z,S=new z,x=new z;function w(L){S.fromBufferAttribute(s,L),x.copy(S);let C=o[L];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),R.crossVectors(x,C);let O=R.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,O)}for(let L=0,C=i.count;L<C;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ge(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ci.fromBufferAttribute(t,n),Ci.normalize(),t.setXYZ(n,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Ge(d,u,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=pf(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[n]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=pf(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function pf(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=mr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var yn=new z,ra=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Hc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyMatrix4(t),this.setXYZ(n,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyNormalMatrix(t),this.setXYZ(n,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.transformDirection(t),this.setXYZ(n,yn.x,yn.y,yn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Ge(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):mp(t,this.data.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):gp(t,this.data.array)}},$u=new z,K0=new z,j0=new Yt,mi=class{constructor(t=new z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=$u.subVectors(i,n).cross(K0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||j0.getNormalMatrix(t),s=this.coplanarPoint($u).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Q0=0,Fi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Bs,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Vt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Vt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},os=class extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vr,Ba=new z,Wr=new z,Xr=new z,qr=new kt,ka=new kt,_p=new Le,nl=new z,za=new z,il=new z,mf=new kt,Ku=new kt,gf=new kt,Is=class extends En{constructor(t=new os){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new Ce;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Za(n,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new ra(i,3,0,!1)),Vr.setAttribute("uv",new ra(i,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,n){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),_p.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sl(nl.set(-.5,-.5,0),Xr,a,Wr,s,r),sl(za.set(.5,-.5,0),Xr,a,Wr,s,r),sl(il.set(.5,.5,0),Xr,a,Wr,s,r),mf.set(0,0),Ku.set(1,0),gf.set(1,1);let o=t.ray.intersectTriangle(nl,za,il,!1,Ba);if(o===null&&(sl(za.set(-.5,.5,0),Xr,a,Wr,s,r),Ku.set(0,1),o=t.ray.intersectTriangle(nl,il,za,!1,Ba),o===null))return;let l=t.ray.origin.distanceTo(Ba);l<t.near||l>t.far||n.push({distance:l,point:Ba.clone(),uv:na.getInterpolation(Ba,nl,za,il,mf,Ku,gf,new kt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let n=super.toJSON(t);return n.object.center=this.center.toArray(),n.object.count=this.count,n}};function sl(e,t,n,i,s,r){qr.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(ka.x=r*qr.x-s*qr.y,ka.y=s*qr.x+r*qr.y):ka.copy(qr),e.copy(t),e.x+=ka.x,e.y+=ka.y,e.applyMatrix4(_p)}var is=new z,ju=new z,rl=new z,al=new z,Ja=class{constructor(t=new z,n=new z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=is.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,n),is.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){ju.copy(t).add(n).multiplyScalar(.5),rl.copy(n).sub(t).normalize(),al.copy(this.origin).sub(ju);let r=t.distanceTo(n)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),l=-al.dot(rl),c=al.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ju).addScaledVector(rl,d),f}intersectSphere(t,n){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=n.x-a.x,v=n.y-a.y,g=n.z-a.z,m=i.x-a.x,_=i.y-a.y,A=i.z-a.z,b=Math.abs(l),R=Math.abs(c),S=Math.abs(u),x,w,L,C,N,O,P,B,k,Z,W,at;if(b>=R&&b>=S?(L=l,O=h,k=p,at=m,l>=0?(x=c,w=u,C=d,N=f,P=v,B=g,Z=_,W=A):(x=u,w=c,C=f,N=d,P=g,B=v,Z=A,W=_)):R>=S?(L=c,O=d,k=v,at=_,c>=0?(x=u,w=l,C=f,N=h,P=g,B=p,Z=A,W=m):(x=l,w=u,C=h,N=f,P=p,B=g,Z=m,W=A)):(L=u,O=f,k=g,at=A,u>=0?(x=l,w=c,C=h,N=d,P=p,B=v,Z=m,W=_):(x=c,w=l,C=d,N=h,P=v,B=p,Z=_,W=m)),L===0)return null;let J=x/L,q=w/L,Et=1/L,wt=C-J*O,Gt=N-q*O,it=P-J*k,St=B-q*k,Ct=Z-J*at,Nt=W-q*at,bt=Ct*St-Nt*it,qt=wt*Nt-Gt*Ct,Ue=it*Gt-St*wt;if(s){if(bt<0||qt<0||Ue<0)return null}else if((bt<0||qt<0||Ue<0)&&(bt>0||qt>0||Ue>0))return null;let Ft=bt+qt+Ue;if(Ft===0)return null;let ce=Et*(bt*O+qt*k+Ue*at);return(Ft>0?ce<0:ce>0)?null:this.at(ce/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xf=new Le,or=new Ja,ol=new as,_f=new z,ll=new z,cl=new z,ul=new z,vf=new z,yf=new z,Mf=new z,hl=new kt,dl=new kt,fl=new kt,Qu=new Re,pl=new Re,bf=new z,ml=new z,$t=class extends En{constructor(t=new Ce,n=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){pl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Qu.fromBufferAttribute(a[c],n),o?pl.addScaledVector(Qu,h):pl.addScaledVector(Qu.sub(i),h))}i.add(pl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(ol.containsPoint(or.origin)===!1&&(or.intersectSphere(ol,_f)===null||or.origin.distanceToSquared(_f)>(t.far-t.near)**2))&&(xf.copy(r).invert(),or.copy(t.ray).applyMatrix4(xf),!(i.boundingBox!==null&&or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,or)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,R=A;b<R;b+=3){let S=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);s=gl(this,m,t,i,c,u,h,S,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=gl(this,a,t,i,c,u,h,_,A,b),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,R=A;b<R;b+=3){let S=b,x=b+1,w=b+2;s=gl(this,m,t,i,c,u,h,S,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=g,A=g+1,b=g+2;s=gl(this,a,t,i,c,u,h,_,A,b),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function tg(e,t,n,i,s,r,a,o){let l;if(t.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Os,o),l===null)return null;ml.copy(o),ml.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ml);return c<n.near||c>n.far?null:{distance:c,point:ml.clone(),object:e}}function gl(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,ll),e.getVertexAttribute("position",l,cl),e.getVertexAttribute("position",c,ul);let u=tg(e,t,n,i,ll,cl,ul,bf);if(u){let h=new z;na.getBarycoord(bf,ll,cl,ul,h),s&&(e.getVertexAttribute("uv",o,hl),e.getVertexAttribute("uv",l,dl),e.getVertexAttribute("uv",c,fl),u.uv=new kt().addScaledVector(hl,h.x).addScaledVector(dl,h.y).addScaledVector(fl,h.z)),r&&(e.getVertexAttribute("uv1",o,hl),e.getVertexAttribute("uv1",l,dl),e.getVertexAttribute("uv1",c,fl),u.uv1=new kt().addScaledVector(hl,h.x).addScaledVector(dl,h.y).addScaledVector(fl,h.z)),a&&(e.getVertexAttribute("normal",o,vf),e.getVertexAttribute("normal",l,yf),e.getVertexAttribute("normal",c,Mf),u.normal=new z().addScaledVector(vf,h.x).addScaledVector(yf,h.y).addScaledVector(Mf,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};na.getNormal(ll,cl,ul,d.normal),u.face=d,u.barycoord=h}return u}var zl=class extends Sn{constructor(t=null,n=1,i=1,s,r,a,o,l,c=Ae,u=Ae,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=new as,eg=new kt(.5,.5),xl=new z,Ps=class{constructor(t=new mi,n=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Qn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],A=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,m-p,R-_).normalize(),s[1].setComponents(c+a,f+u,m+p,R+_).normalize(),s[2].setComponents(c+o,f+h,m+v,R+A).normalize(),s[3].setComponents(c-o,f-h,m-v,R-A).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,m-g,R-b).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-b).normalize(),n===Qn)s[5].setComponents(c+l,f+d,m+g,R+b).normalize();else if(n===jr)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let n=eg.distanceTo(t.center);return lr.radius=.7071067811865476+n,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sf=new Le,Gl=class e{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];Sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(Sf,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Ps),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var aa=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wf=new Le,rh=new Ja,_l=new as,vl=new z,$a=class extends En{constructor(t=new Ce,n=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,t.ray.intersectsSphere(_l)===!1)return;wf.copy(s).invert(),rh.copy(t.ray).applyMatrix4(wf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);vl.fromBufferAttribute(h,g),Ef(vl,g,l,s,t,n,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,v=f;p<v;p++)vl.fromBufferAttribute(h,p),Ef(vl,p,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ef(e,t,n,i,s,r,a){let o=rh.distanceSqToPoint(e);if(o<n){let l=new z;rh.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends Sn{constructor(t=[],n=hs,i,s,r,a,o,l,c,u){super(t,n,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ur=class extends Sn{constructor(t,n,i,s,r,a,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends Sn{constructor(t,n,i=gi,s,r,a,o=Ae,l=Ae,c,u=Di,h=1){if(u!==Di&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},ja=class extends ls{constructor(t,n=gi,i=hs,s,r,a=Ae,o=Ae,l,c=Di){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,n,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Tn=class e extends Ce{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,n,t,a,r,0),p("z","y","x",1,-1,i,n,-t,a,r,1),p("x","z","y",1,1,t,i,n,s,a,2),p("x","z","y",1,-1,t,i,-n,s,a,3),p("x","y","z",1,-1,t,n,i,s,r,4),p("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(h,2));function p(v,g,m,_,A,b,R,S,x,w,L){let C=b/x,N=R/w,O=b/2,P=R/2,B=S/2,k=x+1,Z=w+1,W=0,at=0,J=new z;for(let q=0;q<Z;q++){let Et=q*N-P;for(let wt=0;wt<k;wt++){let Gt=wt*C-O;J[v]=Gt*_,J[g]=Et*A,J[m]=B,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=S>0?1:-1,u.push(J.x,J.y,J.z),h.push(wt/x),h.push(1-q/w),W+=1}}for(let q=0;q<w;q++)for(let Et=0;Et<x;Et++){let wt=d+Et+k*q,Gt=d+Et+k*(q+1),it=d+(Et+1)+k*(q+1),St=d+(Et+1)+k*q;l.push(wt,Gt,St),l.push(Gt,it,St),at+=6}o.addGroup(f,at,L),f+=at,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ls=class e extends Ce{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],l=[],c=new z,u=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){let f=i+h/n*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=n;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},to=class e extends Ce{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,v=[],g=i/2,m=0;_(),a===!1&&(t>0&&A(!0),n>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function _(){let b=new z,R=new z,S=0,x=(n-t)/i;for(let w=0;w<=r;w++){let L=[],C=w/r,N=C*(n-t)+t;for(let O=0;O<=s;O++){let P=O/s,B=P*l+o,k=Math.sin(B),Z=Math.cos(B);R.x=N*k,R.y=-C*i+g,R.z=N*Z,h.push(R.x,R.y,R.z),b.set(k,x,Z).normalize(),d.push(b.x,b.y,b.z),f.push(P,1-C),L.push(p++)}v.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let C=v[L][w],N=v[L+1][w],O=v[L+1][w+1],P=v[L][w+1];(t>0||L!==0)&&(u.push(C,N,P),S+=3),(n>0||L!==r-1)&&(u.push(N,O,P),S+=3)}c.addGroup(m,S,0),m+=S}function A(b){let R=p,S=new kt,x=new z,w=0,L=b===!0?t:n,C=b===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let N=p;for(let O=0;O<=s;O++){let B=O/s*l+o,k=Math.cos(B),Z=Math.sin(B);x.x=L*Z,x.y=g*C,x.z=L*k,h.push(x.x,x.y,x.z),d.push(0,C,0),S.x=k*.5+.5,S.y=Z*.5*C+.5,f.push(S.x,S.y),p++}for(let O=0;O<s;O++){let P=R+O,B=N+O;b===!0?u.push(B,B+1,P):u.push(B+1,B,P),w+=3}c.addGroup(m,w,b===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yn=class e extends Ce{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=n/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*d-a;for(let A=0;A<c;A++){let b=A*h-r;p.push(b,-_,0),v.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let A=_+c*m,b=_+c*(m+1),R=_+1+c*(m+1),S=_+1+c*m;f.push(A,b,S),f.push(b,R,S)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},oa=class e extends Ce{constructor(t=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,d=(n-t)/s,f=new z,p=new kt;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/n+1)/2,p.y=(f.y/n+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<s;v++){let g=v*(i+1);for(let m=0;m<i;m++){let _=m+g,A=_,b=_+i+1,R=_+i+2,S=_+1;o.push(A,b,S),o.push(b,R,S)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function gr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Tf(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Tf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function mn(e){let t={};for(let n=0;n<e.length;n++){let i=gr(e[n]);for(let s in i)t[s]=i[s]}return t}function Tf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ng(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Oh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var vp={clone:gr,merge:mn},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hl=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qe=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vl=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function yl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ds=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xl=class extends Ds{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*n-i;break;case sh:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*i-n;break;case sh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(s-n),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*v+.5*p,b=f*g-f*v;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+_*a[c+R]+A*a[l+R]+b*a[h+R];return r}},ql=class extends Ds{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Yl=class extends Ds{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends Ds{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-n)/(s-n),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*d+p*2,_=h[m],A=h[m+1],b=t*d+p*2,R=u[b],S=u[b+1],x=ag(i,n,_,R,s);r[p]=yp(x,v,A,S,g)}return r}};function yp(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function rg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function ag(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=yp(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=rg(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(n,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),yl(t.settings)&&(i.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Ga:n=this.InterpolantFactoryMethodDiscrete;break;case Ul:n=this.InterpolantFactoryMethodLinear;break;case wl:n=this.InterpolantFactoryMethodSmooth;break;case eh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;yl(this.settings)&&(Af(this.settings.inTangents,t),Af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;yl(this.settings)&&(Rf(this.settings.inTangents,t),Rf(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&U0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let v=n[h+p];if(v!==n[d+p]||v!==n[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Af(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Rf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Ul;var Ns=class extends Zn{constructor(t,n,i){super(t,n,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ga;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}};Jl.prototype.ValueTypeName="color";var $l=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}};$l.prototype.ValueTypeName="number";var Kl=class extends Ds{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)Ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Zn{constructor(t,n,i){super(t,n,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Ga;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new Ql,tc=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var th=new Le,Cf=new z,If=new z,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Cf.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cf),If.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(If),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===jr||t.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ml=new z,bl=new Ui,Ii=new z,io=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ml,bl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(Ml,bl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new z,Pf=new kt,Lf=new kt,Nn=class extends io{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Fl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Iu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(Iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,n){return this.getViewBounds(t,Pf,Lf),n.subVectors(Lf,Pf)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Iu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var ah=class extends no{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends la{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},cs=class extends io{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},oh=class extends no{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends la{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},ro=class extends la{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Zr=-90,Jr=1,ca=class extends En{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Zr,Jr,t,n);s.layers=this.layers,this.add(s);let r=new Nn(Zr,Jr,t,n);r.layers=this.layers,this.add(r);let a=new Nn(Zr,Jr,t,n);a.layers=this.layers,this.add(a);let o=new Nn(Zr,Jr,t,n);o.layers=this.layers,this.add(o);let l=new Nn(Zr,Jr,t,n);l.layers=this.layers,this.add(l);let c=new Nn(Zr,Jr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ec=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",og=new RegExp("["+Bh+"]","g"),kh="[^"+Bh+"]",lg="[^"+Bh.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",kh),ug=/(WCOD+)?/.source.replace("WCOD",lg),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),fg=new RegExp("^"+cg+ug+hg+dg+"$"),pg=["material","materials","bones","map"],Sl=["__proto__","constructor","prototype"],lh=class{constructor(t,n,i){let s=i||Ne.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ne=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(og,"")}static parseTrackName(t){let n=fg.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sl.includes(i)||Sl.includes(n.objectIndex)||Sl.includes(s)||Sl.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=n.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=lh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var ch=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};function zh(e,t,n,i){let s=mg(i);switch(n){case Ch:return e*t;case Ph:return e*t/s.components*s.byteLength;case oc:return e*t/s.components*s.byteLength;case zs:return e*t*2/s.components*s.byteLength;case lc:return e*t*2/s.components*s.byteLength;case Ih:return e*t*3/s.components*s.byteLength;case xi:return e*t*4/s.components*s.byteLength;case cc:return e*t*4/s.components*s.byteLength;case co:case uo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ho:case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(e,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(e,8)*Math.max(t,8)/2;case pc:case mc:case xc:case _c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gc:case po:case vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oc:case Bc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mo:case kc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function mg(e){switch(e){case Un:case Eh:return{byteLength:1,components:1};case ha:case Th:case Jn:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case gi:case sc:case Fn:return{byteLength:4,components:1};case Ah:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vp(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function bg(e){let t=new WeakMap;function n(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=e.HALF_FLOAT;else if(u instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=e.SHORT;else if(u instanceof Uint32Array)p=e.UNSIGNED_INT;else if(u instanceof Int32Array)p=e.INT;else if(u instanceof Int8Array)p=e.BYTE;else if(u instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let g=d[p];e.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ANISOTROPY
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,yx=`uniform sampler2D dfgLUT;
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
}`,Mx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform float backgroundBlurriness;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,C_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,P_=`#define DISTANCE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,k_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,H_=`#define NORMAL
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
}`,V_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,J_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,ie={alphahash_fragment:Sg,alphahash_pars_fragment:wg,alphamap_fragment:Eg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Ig,batching_pars_vertex:Pg,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Ng,bsdfs:Ug,iridescence_fragment:Fg,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Gg,color_fragment:Hg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:$g,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:tx,envmap_common_pars_fragment:ex,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ax,fog_fragment:ox,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:ux,lights_lambert_fragment:hx,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:_x,lights_physical_fragment:vx,lights_physical_pars_fragment:yx,lights_fragment_begin:Mx,lights_fragment_maps:bx,lights_fragment_end:Sx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Rx,map_fragment:Cx,map_pars_fragment:Ix,map_particle_fragment:Px,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Ux,morphcolor_vertex:Fx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Bx,morphtarget_vertex:kx,normal_fragment_begin:zx,normal_fragment_maps:Gx,normal_pars_fragment:Hx,normal_pars_vertex:Vx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Jx,opaque_fragment:$x,packing:Kx,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:t_,dithering_pars_fragment:e_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:a_,shadowmask_pars_fragment:o_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:u_,skinnormal_vertex:h_,specularmap_fragment:d_,specularmap_pars_fragment:f_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:x_,uv_pars_fragment:__,uv_pars_vertex:v_,uv_vertex:y_,worldpos_vertex:M_,background_vert:b_,background_frag:S_,backgroundCube_vert:w_,backgroundCube_frag:E_,cube_vert:T_,cube_frag:A_,depth_vert:R_,depth_frag:C_,distance_vert:I_,distance_frag:P_,equirect_vert:L_,equirect_frag:D_,linedashed_vert:N_,linedashed_frag:U_,meshbasic_vert:F_,meshbasic_frag:O_,meshlambert_vert:B_,meshlambert_frag:k_,meshmatcap_vert:z_,meshmatcap_frag:G_,meshnormal_vert:H_,meshnormal_frag:V_,meshphong_vert:W_,meshphong_frag:X_,meshphysical_vert:q_,meshphysical_frag:Y_,meshtoon_vert:Z_,meshtoon_frag:J_,points_vert:$_,points_frag:K_,shadow_vert:j_,shadow_frag:Q_,sprite_vert:tv,sprite_frag:ev},_o=class extends wn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:hr});r.uniforms.tEquirect.value=n;let a=new $t(s,r),o=n.minFilter;return n.minFilter===fr&&(n.minFilter=bn),new ca(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},Xc=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new ca(1,10,null),this._boxMesh=new $t(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===hs||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qc(e,t,n){return new _o(e,{minFilter:fr,generateMipmaps:t,type:Jn,colorSpace:Ha,depthBuffer:n})}function fa(e,t,n){return new ti({name:e,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:n,side:An,blending:hr,depthTest:!1,depthWrite:!1})}function bp(e){return fa(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sp(e){return fa(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nv=256,wp=256,iv=512,Vh=class{constructor(t){this._cubeMapGenerator=new Xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Gc(6/r),16),nv),o=Math.min(2*a,wp),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=qc(a,!1,!1),i.texture.minFilter=bn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sv());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===hs||t.mapping===ks?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(Gc(s),wp),iv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sv(){return fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},zi={basic:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:mn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:mn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:mn([At.points,At.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:mn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:mn([At.common,At.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:mn([At.sprite,At.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:mn([At.common,At.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:mn([At.lights,At.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};zi.physical={uniforms:mn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Vc={r:0,b:0,g:0},rv=new Le,Wp=new Yt;Wp.set(-1,0,0,0,1,0,0,0,1);function av(e,t,n,i,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function v(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let x=S.mapping;(x===hs||x===ks||x===oo||x===lo)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let w=R.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Vh(e)),x.renderTarget=p.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(R){let S=!1,x=v(R);x===null?A(a,o):x&&x.isColor&&(A(x,1),S=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(R,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new $t(new Tn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:gr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wp),c.material.toneMapped=he.getTransfer(x.colorSpace)!==ve,(u!==x||h!==x.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=e.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $t(new Yn(2,2),new ti({name:"BackgroundMaterial",uniforms:gr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=e.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,S){R.getRGB(Vc,Oh(e)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:m,addToRenderList:_,dispose:b}}function ov(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,O,P,B,k){let Z=!1,W=h(N,B,P,O);r!==W&&(r=W,c(r.object)),Z=f(N,B,P,k),Z&&p(N,B,P,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(N,O,P,B),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function c(N){return e.bindVertexArray(N)}function u(N){return e.deleteVertexArray(N)}function h(N,O,P,B){let k=B.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let W=N.isInstancedMesh===!0?N.id:0,at=Z[W];at===void 0&&(at={},Z[W]=at);let J=at[P.id];J===void 0&&(J={},at[P.id]=J);let q=J[k];return q===void 0&&(q=d(l()),J[k]=q),q}function d(N){let O=[],P=[],B=[];for(let k=0;k<n;k++)O[k]=0,P[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,O,P,B){let k=r.attributes,Z=O.attributes,W=0,at=P.getAttributes();for(let J in at)if(at[J].location>=0){let Et=k[J],wt=Z[J];if(wt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),Et===void 0||Et.attribute!==wt||wt&&Et.data!==wt.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function p(N,O,P,B){let k={},Z=O.attributes,W=0,at=P.getAttributes();for(let J in at)if(at[J].location>=0){let Et=Z[J];Et===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Et=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Et=N.instanceColor));let wt={};wt.attribute=Et,Et&&Et.data&&(wt.data=Et.data),k[J]=wt,W++}r.attributes=k,r.attributesNum=W,r.index=B}function v(){let N=r.newAttributes;for(let O=0,P=N.length;O<P;O++)N[O]=0}function g(N){m(N,0)}function m(N,O){let P=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;P[N]=1,B[N]===0&&(e.enableVertexAttribArray(N),B[N]=1),k[N]!==O&&(e.vertexAttribDivisor(N,O),k[N]=O)}function _(){let N=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==N[P]&&(e.disableVertexAttribArray(P),O[P]=0)}function A(N,O,P,B,k,Z,W){W===!0?e.vertexAttribIPointer(N,O,P,k,Z):e.vertexAttribPointer(N,O,P,B,k,Z)}function b(N,O,P,B){v();let k=B.attributes,Z=P.getAttributes(),W=O.defaultAttributeValues;for(let at in Z){let J=Z[at];if(J.location>=0){let q=k[at];if(q===void 0&&(at==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),at==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let Et=q.normalized,wt=q.itemSize,Gt=t.get(q);if(Gt===void 0)continue;let it=Gt.buffer,St=Gt.type,Ct=Gt.bytesPerElement,Nt=St===e.INT||St===e.UNSIGNED_INT||q.gpuType===sc;if(q.isInterleavedBufferAttribute){let bt=q.data,qt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ue=q.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Ft=0;Ft<J.locationSize;Ft++)m(J.location+Ft,bt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ft=0;Ft<J.locationSize;Ft++)g(J.location+Ft);e.bindBuffer(e.ARRAY_BUFFER,it);for(let Ft=0;Ft<J.locationSize;Ft++)A(J.location+Ft,wt/J.locationSize,St,Et,qt*Ct,(Ue+wt/J.locationSize*Ft)*Ct,Nt)}else{if(q.isInstancedBufferAttribute){for(let bt=0;bt<J.locationSize;bt++)m(J.location+bt,q.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let bt=0;bt<J.locationSize;bt++)g(J.location+bt);e.bindBuffer(e.ARRAY_BUFFER,it);for(let bt=0;bt<J.locationSize;bt++)A(J.location+bt,wt/J.locationSize,St,Et,wt*Ct,wt/J.locationSize*bt*Ct,Nt)}}else if(W!==void 0){let Et=W[at];if(Et!==void 0)switch(Et.length){case 2:e.vertexAttrib2fv(J.location,Et);break;case 3:e.vertexAttrib3fv(J.location,Et);break;case 4:e.vertexAttrib4fv(J.location,Et);break;default:e.vertexAttrib1fv(J.location,Et)}}}}_()}function R(){L();for(let N in i){let O=i[N];for(let P in O){let B=O[P];for(let k in B){let Z=B[k];for(let W in Z)u(Z[W].object),delete Z[W];delete B[k]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let P in O){let B=O[P];for(let k in B){let Z=B[k];for(let W in Z)u(Z[W].object),delete Z[W];delete B[k]}}delete i[N.id]}function x(N){for(let O in i){let P=i[O];for(let B in P){let k=P[B];if(k[N.id]===void 0)continue;let Z=k[N.id];for(let W in Z)u(Z[W].object),delete Z[W];delete k[N.id]}}}function w(N){for(let O in i){let P=i[O],B=N.isInstancedMesh===!0?N.id:0,k=P[B];if(k!==void 0){for(let Z in k){let W=k[Z];for(let at in W)u(W[at].object),delete W[at];delete k[Z]}delete P[B],Object.keys(P).length===0&&delete i[O]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function lv(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){u!==0&&(e.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==xi&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Un&&x!==Fn&&!w&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:b,maxSamples:R,samples:S}}function uv(e){let t=this,n=null,i=0,s=!1,r=!1,a=new mi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=e.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,A=_*4,b=m.clippingState||null;l.value=b,b=u(p,d,A,f);for(let R=0;R!==A;++R)b[R]=n[R];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,b=f;A!==v;++A,b+=4)a.copy(h[A]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ep=256,hv=3,dv=20,Xp=256,qp=16,fv=3,pv=new z,mv=new Jt,Yc=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=pv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(mv));let g=new ca(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Ep,Gc(t))}_fromTexture(t,n){t.mapping===hs||t.mapping===ks?this._setSize(t.image.length===0?Ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=qc(t,!1,!1),i=Math.log2(t)-hv;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qc(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gv(),this._integrationMaterial=xv());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/qp);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-fv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(Xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=_v());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function gv(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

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
	`)}function xv(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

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
	`)}function _v(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function vv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===oo||f===lo)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new _o(p.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===oo||f===lo,v=f===hs||f===ks;if(p||v){let g=n.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Yc(e)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Yc(e)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===oo?d.mapping=hs:f===lo&&(d.mapping=ks),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function h(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function yv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function Mv(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),n.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,A=g.count>=65535?sa:ia,b=new A(Math.ceil(_/3)*6,1),R=b.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,L=0;w<_;w+=3){let C=x[w+0],N=x[w+1],O=x[w+2];R[L++]=C,R[L++]=N,R[L++]=N,R[L++]=O,R[L++]=O,R[L++]=C}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let L=x+0,C=x+1,N=x+2;R[w++]=L,R[w++]=C,R[w++]=C,R[w++]=N,R[w++]=N,R[w++]=L}}b.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function bv(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){e.drawElements(i,d,r,h*a),n.update(d,i,1)}function c(h,d,f){f!==0&&(e.drawElementsInstanced(i,d,r,h*a,f),n.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];n.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Sv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function wv(e,t,n){let i=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),v===!0&&(A=3);let b=o.attributes.position.count*A,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*R*4*h),x=new qa(S,b,R,h);x.type=Fn,x.needsUpdate=!0;let w=A*4;for(let C=0;C<h;C++){let N=g[C],O=m[C],P=_[C],B=b*R*4*C;for(let k=0;k<N.count;k++){let Z=k*w;f===!0&&(s.fromBufferAttribute(N,k),S[B+Z+0]=s.x,S[B+Z+1]=s.y,S[B+Z+2]=s.z,S[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(O,k),S[B+Z+4]=s.x,S[B+Z+5]=s.y,S[B+Z+6]=s.z,S[B+Z+7]=0),v===!0&&(s.fromBufferAttribute(P,k),S[B+Z+8]=s.x,S[B+Z+9]=s.y,S[B+Z+10]=s.z,S[B+Z+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new kt(b,R)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Ev(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}var Tv={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function Av(e,t,n,i,s,r){let a=new wn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ce;u.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pe([0,2,0,0,2,0],2));let h=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(u,h),f=new cs(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,A=[],b=!1,R=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<A.length;w++){let L=A[w];L.setSize&&L.setSize(S,x)}},this.setEffects=function(S){A=S,b=A.length>0&&A[0].isRenderPass===!0;let x=a.width,w=a.height;A.length>0&&o===null&&(o=new wn(x,w,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(x,w,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ls(x,w),r===!0&&(c.format=Bi,c.type=pr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<A.length;C++){let N=A[C];N.setSize&&N.setSize(x,w),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===Oi&&A.length===0)return!1;if(_=x,x!==null){let w=x.width,L=x.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Oi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),w=(x-R)/1e3;R=x;let L=a,C=o;for(let N=0;N<A.length;N++){let O=A[N];O.enabled!==!1&&(O.render(S,C,L,w),O.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},he.getTransfer(p)===ve&&(h.defines.SRGB_TRANSFER="");let N=Tv[v];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Yp=new Sn,Zp=new ls(1,1),Jp=new ja(1),$p=new qa,Kp=new kl,jp=new Ka,Tp=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Ip=new Float32Array(4);function pa(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function $e(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ke(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Jc(e,t){let n=Ap[t];n===void 0&&(n=new Int32Array(t),Ap[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Rv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2fv(this.addr,t),Ke(n,t)}}function Iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($e(n,t))return;e.uniform3fv(this.addr,t),Ke(n,t)}}function Pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4fv(this.addr,t),Ke(n,t)}}function Lv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ke(n,t)}else{if($e(n,i))return;Ip.set(i),e.uniformMatrix2fv(this.addr,!1,Ip),Ke(n,i)}}function Dv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ke(n,t)}else{if($e(n,i))return;Cp.set(i),e.uniformMatrix3fv(this.addr,!1,Cp),Ke(n,i)}}function Nv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ke(n,t)}else{if($e(n,i))return;Rp.set(i),e.uniformMatrix4fv(this.addr,!1,Rp),Ke(n,i)}}function Uv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2iv(this.addr,t),Ke(n,t)}}function Ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($e(n,t))return;e.uniform3iv(this.addr,t),Ke(n,t)}}function Bv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4iv(this.addr,t),Ke(n,t)}}function kv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function zv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2uiv(this.addr,t),Ke(n,t)}}function Gv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($e(n,t))return;e.uniform3uiv(this.addr,t),Ke(n,t)}}function Hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4uiv(this.addr,t),Ke(n,t)}}function $c(e){return e.version===0&&(e.compareFunction=Nh,e.needsUpdate=!0),e}function Vv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=$c(Zp):r=Yp,n.setTexture2D(t||r,s)}function Wv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Kp,s)}function Xv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=$c(Jp):r=jp,n.setTextureCube(t||r,s)}function qv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||$p,s)}function Yv(e){switch(e){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Gv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(e,t){e.uniform1fv(this.addr,t)}function Jv(e,t){let n=pa(t,this.size,2);e.uniform2fv(this.addr,n)}function $v(e,t){let n=pa(t,this.size,3);e.uniform3fv(this.addr,n)}function Kv(e,t){let n=pa(t,this.size,4);e.uniform4fv(this.addr,n)}function jv(e,t){let n=pa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Qv(e,t){let n=pa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ty(e,t){let n=pa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ey(e,t){e.uniform1iv(this.addr,t)}function ny(e,t){e.uniform2iv(this.addr,t)}function iy(e,t){e.uniform3iv(this.addr,t)}function sy(e,t){e.uniform4iv(this.addr,t)}function ry(e,t){e.uniform1uiv(this.addr,t)}function ay(e,t){e.uniform2uiv(this.addr,t)}function oy(e,t){e.uniform3uiv(this.addr,t)}function ly(e,t){e.uniform4uiv(this.addr,t)}function cy(e,t,n){let i=this.cache,s=t.length,r=Jc(n,s);$e(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=$c(Zp):a=Yp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function uy(e,t,n){let i=this.cache,s=t.length,r=Jc(n,s);$e(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Kp,r[a])}function hy(e,t,n){let i=this.cache,s=t.length,r=Jc(n,s);$e(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=$c(Jp):a=jp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function dy(e,t,n){let i=this.cache,s=t.length,r=Jc(n,s);$e(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||$p,r[a])}function fy(e){switch(e){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return dy}}var Wh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Yv(n.type)}},Xh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=fy(n.type)}},qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Pp(e,t){e.seq.push(t),e.map[t.id]=t}function py(e,t,n){let i=e.name,s=i.length;for(Gh.lastIndex=0;;){let r=Gh.exec(i),a=Gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pp(n,c===void 0?new Wh(o,e,t):new Xh(o,e,t));break}else{let h=n.map[o];h===void 0&&(h=new qh(o),Pp(n,h)),n=h}}}var da=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);py(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function Lp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var my=37297,gy=0;function xy(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Dp=new Yt;function _y(e){he._getMatrix(Dp,he.workingColorSpace,e);let t=`mat3( ${Dp.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case Va:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Np(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+xy(e.getShaderSource(t),o)}else return r}function vy(e,t){let n=_y(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[gh]:"Linear",[xh]:"Reinhard",[_h]:"Cineon",[vh]:"ACESFilmic",[Mh]:"AgX",[bh]:"Neutral",[yh]:"Custom"};function My(e,t){let n=yy[t];return n===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Wc=new z;function by(){he.getLuminanceCoefficients(Wc);let e=Wc.x.toFixed(4),t=Wc.y.toFixed(4),n=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function wy(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Ey(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xo(e){return e!==""}function Up(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(e){return e.replace(Ty,Ay)}function Ay(e,t){let n=ie[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yh(n)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(e){return e.replace(Ry,Cy)}function Cy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Iy={[ao]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function Py(e){return Iy[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[ks]:"ENVMAP_MODE_REFRACTION"};function Dy(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ny={[nc]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};function Uy(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[e.combine]||"ENVMAP_BLENDING_NONE"}function Fy(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Py(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dy(n),h=Uy(n),d=Sy(n),f=wy(r),p=s.createProgram(),v,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(xo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(v=[Bp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[Bp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Oi?"#define TONE_MAPPING":"",n.toneMapping!==Oi?ie.tonemapping_pars_fragment:"",n.toneMapping!==Oi?My("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,vy("linearToOutputTexel",n.outputColorSpace),by(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xo).join(`
`)),a=Yh(a),a=Up(a,n),a=Fp(a,n),o=Yh(o),o=Up(o,n),o=Fp(o,n),a=Op(a),o=Op(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,A=m+g+o,b=Lp(s,s.VERTEX_SHADER,_),R=Lp(s,s.FRAGMENT_SHADER,A);s.attachShader(p,b),s.attachShader(p,R),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(R)||"",B=N.trim(),k=O.trim(),Z=P.trim(),W=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,b,R);else{let J=Np(s,b,"vertex"),q=Np(s,R,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+J+`
`+q)}else B!==""?Vt("WebGLProgram: Program Info Log:",B):(k===""||Z==="")&&(at=!1);at&&(C.diagnostics={runnable:W,programLog:B,vertexShader:{log:k,prefix:v},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(b),s.deleteShader(R),x=new da(s,p),w=Ey(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,my)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}var Oy=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Jh(t),n.set(t,i)),i}},Jh=class{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}};function By(e){return e===zs||e===po||e===mo}function ky(e,t,n,i,s,r){let a=new Ya,o=new Zh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,L,C,N,O){let P=C.fog,B=N.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||k,Z),at=d[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Et=q!==void 0?q.length:0,wt=0;B.morphAttributes.position!==void 0&&(wt=1),B.morphAttributes.normal!==void 0&&(wt=2),B.morphAttributes.color!==void 0&&(wt=3);let Gt,it,St,Ct;if(at){let Tt=zi[at];Gt=Tt.vertexShader,it=Tt.fragmentShader}else{Gt=x.vertexShader,it=x.fragmentShader;let Tt=o.getVertexShaderStage(x),ne=o.getFragmentShaderStage(x);o.update(x,Tt,ne),St=Tt.id,Ct=ne.id}let Nt=e.getRenderTarget(),bt=e.state.buffers.depth.getReversed(),qt=N.isInstancedMesh===!0,Ue=N.isBatchedMesh===!0,Ft=!!x.map,ce=!!x.matcap,Ee=!!W,Qt=Ee&&W.isPMREMTexture===!0,Ye=!!x.aoMap,Fe=!!x.lightMap,Ln=!!x.bumpMap&&x.wireframe===!1,Ie=!!x.normalMap,Vn=!!x.displacementMap,Ze=!!x.emissiveMap,Dn=!!x.metalnessMap,Wn=!!x.roughnessMap,nt=x.anisotropy>0,E=x.clearcoat>0,$=x.diffuseRoughness>0,et=x.dispersion>0,st=x.retroreflectivity>0,F=x.iridescence>0,j=x.sheen>0,ht=x.transmission>0,lt=nt&&!!x.anisotropyMap,T=E&&!!x.clearcoatMap,y=E&&!!x.clearcoatNormalMap,U=E&&!!x.clearcoatRoughnessMap,rt=$&&!!x.diffuseRoughnessMap,K=F&&!!x.iridescenceMap,ut=F&&!!x.iridescenceThicknessMap,ct=j&&!!x.sheenColorMap,X=j&&!!x.sheenRoughnessMap,Q=!!x.specularMap,gt=!!x.specularColorMap,vt=!!x.specularIntensityMap,I=ht&&!!x.transmissionMap,tt=ht&&!!x.thicknessMap,ot=!!x.gradientMap,pt=!!x.alphaMap,mt=x.alphaTest>0,_t=!!x.alphaHash,Ut=!!x.extensions,dt=Oi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(dt=e.toneMapping);let Kt=Qt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Dt={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:it,defines:x.defines,customVertexShaderID:St,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Ue,batchingColor:Ue&&N._colorsTexture!==null,instancing:qt,instancingColor:qt&&N.instanceColor!==null,instancingMorph:qt&&N.morphTexture!==null,outputColorSpace:Nt===null?e.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:ce,envMap:Ee,envMapMode:Ee&&W.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Kt.length-1:null,envMapSize:Qt?Kt[0].width:null,aoMap:Ye,lightMap:Fe,bumpMap:Ln,normalMap:Ie,displacementMap:Vn,emissiveMap:Ze,normalMapObjectSpace:Ie&&x.normalMapType===sp,normalMapTangentSpace:Ie&&x.normalMapType===zc,packedNormalMap:Ie&&x.normalMapType===zc&&By(x.normalMap.format),metalnessMap:Dn,roughnessMap:Wn,anisotropy:nt,anisotropyMap:lt,clearcoat:E,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:$,diffuseRoughnessMap:rt,dispersion:et,retroreflection:st,iridescence:F,iridescenceMap:K,iridescenceThicknessMap:ut,sheen:j,sheenColorMap:ct,sheenRoughnessMap:X,specularMap:Q,specularColorMap:gt,specularIntensityMap:vt,transmission:ht,transmissionMap:I,thicknessMap:tt,gradientMap:ot,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:_t,combine:x.combine,mapUv:Ft&&f(x.map.channel),aoMapUv:Ye&&f(x.aoMap.channel),lightMapUv:Fe&&f(x.lightMap.channel),bumpMapUv:Ln&&f(x.bumpMap.channel),normalMapUv:Ie&&f(x.normalMap.channel),displacementMapUv:Vn&&f(x.displacementMap.channel),emissiveMapUv:Ze&&f(x.emissiveMap.channel),metalnessMapUv:Dn&&f(x.metalnessMap.channel),roughnessMapUv:Wn&&f(x.roughnessMap.channel),anisotropyMapUv:lt&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:vt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:tt&&f(x.thicknessMap.channel),alphaMapUv:pt&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ie||nt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ft||pt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:Ze&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tn,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ut&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&x.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=d[x.type],L;if(w){let C=zi[w];L=vp.clone(C.uniforms)}else L=x.uniforms;return L}function A(x,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new Fy(e,w,x,s),c.push(L),u.set(w,L)),L}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:S}}function zy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Gy(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function kp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function zp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let _=e[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},e[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=m),t++,_}function l(d,f,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let A=o(d,f,p,v,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):n.push(A)}function c(d,f,p,v,g,m){let _=o(d,f,p,v,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):n.unshift(_)}function u(d,f){n.length>1&&n.sort(d||Gy),i.length>1&&i.sort(f||kp),s.length>1&&s.sort(f||kp)}function h(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Hy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new zp,e.set(i,[a])):s>=r.length?(a=new zp,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Vy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Jt};break;case"SpotLight":n={position:new z,direction:new z,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":n={color:new Jt,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function Wy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Xy=0;function qy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Yy(e){let t=new Vy,n=Wy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Le,a=new Le;function o(c){let u=0,h=0,d=0,f=0,p=0,v=0,g=0,m=0,_=0,A=0,b=0,R=0,S=0,x=0,w=0,L=0;c.sort(qy);for(let N=0,O=c.length;N<O;N++){let P=c[N],B=P.color,k=P.intensity,Z=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zs?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*k,h+=B.g*k,d+=B.b*k;else if(P.isSunLight){let at=t.get(P);if(at.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,q=n.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=W;let Et=J.getViewportCount();for(let wt=0;wt<Et;wt++)i.sunShadowMatrix[v+wt]=J.getMatrix(wt),i.sunShadowCascade[v+wt]=J._cascadeData[wt];v+=Et,p++}i.sun[f]=at,f++}else if(P.isDirectionalLight){let at=t.get(P);if(at.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,q=n.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=P.shadow.matrix,R++}i.directional[g]=at,g++}else if(P.isSpotLight){let at=t.get(P);at.position.setFromMatrixPosition(P.matrixWorld),at.color.copy(B).multiplyScalar(k),at.distance=Z,at.coneCos=Math.cos(P.angle),at.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),at.decay=P.decay,i.spot[_]=at;let J=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,J.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[_]=J.matrix,P.castShadow){let q=n.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=W,x++}_++}else if(P.isRectAreaLight){let at=t.get(P);at.color.copy(B).multiplyScalar(k),at.halfWidth.set(P.width*.5,0,0),at.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=at,A++}else if(P.isPointLight){let at=t.get(P);if(at.color.copy(P.color).multiplyScalar(P.intensity),at.distance=P.distance,at.decay=P.decay,P.castShadow){let J=P.shadow,q=n.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=P.shadow.matrix,S++}i.point[m]=at,m++}else if(P.isHemisphereLight){let at=t.get(P);at.skyColor.copy(P.color).multiplyScalar(k),at.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[b]=at,b++}}A>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==A||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==R||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=A,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=R,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=w,i.version=Xy++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let b=c[_];if(b.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(b.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Gp(e){let t=new Yy(e),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):n.push(h)}function o(h){i.push(h)}function l(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zy(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gp(e),t.set(s,[o])):r>=a.length?(o=new Gp(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Jy=`void main() {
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
}`,Ky=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],jy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Hp=new Le,go=new z,Hh=new z;function Qy(e,t,n){let i=new Ps,s=new kt,r=new kt,a=new Re,o=new Vl,l=new Wl,c={},u=n.maxTextureSize,h={[Os]:An,[An]:Os,[tn]:tn},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Jy,fragmentShader:$y}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let m=this.type;this.render=function(S,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Uf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let L=e.getRenderTarget(),C=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),O=e.state;O.setBlending(hr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=S.length;B<k;B++){let Z=S[B],W=Z.shadow;if(W===void 0){Vt("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let at=W.getFrameExtents();s.multiply(at),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,W.mapSize.y=r.y));let J=e.state.buffers.depth.getReversed();if(W.camera._reversedDepth=J,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ua){if(Z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new wn(s.x,s.y,{format:zs,type:Jn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new ls(s.x,s.y,Fn),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=Di,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ae,W.map.depthTexture.magFilter=Ae}else Z.isPointLight?(W.map=new _o(s.x),W.map.depthTexture=new ja(s.x,gi)):(W.map=new wn(s.x,s.y),W.map.depthTexture=new ls(s.x,s.y,gi)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=Di,this.type===ao?(W.map.depthTexture.compareFunction=J?Dh:Lh,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ae,W.map.depthTexture.magFilter=Ae);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,w);let Et=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let wt=0;wt<q;wt++){let Gt=W.getCamera(wt);if(Z.isPointLight){let it=W.camera,St=W.matrix,Ct=Z.distance||it.far;Ct!==it.far&&(it.far=Ct,it.updateProjectionMatrix()),go.setFromMatrixPosition(Z.matrixWorld),it.position.copy(go),Hh.copy(it.position),Hh.add(Ky[wt]),it.up.copy(jy[wt]),it.lookAt(Hh),it.updateMatrixWorld(),St.makeTranslation(-go.x,-go.y,-go.z),Hp.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Hp,it.coordinateSystem,it.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)e.setRenderTarget(W.map,wt),e.clear();else{wt===0&&(e.setRenderTarget(W.map),e.clear());let it=W.getViewport(wt);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),O.viewport(a)}i=W.getFrustum(wt),b(x,w,Gt,Z,Et,this.type)}W.isPointLightShadow!==!0&&this.type===ua&&_(W,w),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(L,C,N)};function _(S,x){let w=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:zs,type:Jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(x,null,w,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(x,null,w,f,v,null)}function A(S,x,w,L){let C=null,N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=w.isPointLight===!0?l:o,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,P=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let k=B[P];k===void 0&&(k=C.clone(),B[P]=k,x.addEventListener("dispose",R)),C=k}if(C.visible=x.visible,C.wireframe=x.wireframe,L===ua?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=e.properties.get(C);O.light=w}return C}function b(S,x,w,L,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ua)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let B=t.update(S),k=S.material;if(Array.isArray(k)){let Z=B.groups;for(let W=0,at=Z.length;W<at;W++){let J=Z[W],q=k[J.materialIndex];if(q&&q.visible){let Et=A(S,q,L,N);S.onBeforeShadow(e,S,x,w,B,Et,J),e.renderBufferDirect(w,null,B,Et,S,J),S.onAfterShadow(e,S,x,w,B,Et,J)}}}else if(k.visible){let Z=A(S,k,L,N);S.onBeforeShadow(e,S,x,w,B,Z,null),e.renderBufferDirect(w,null,B,Z,S,null),S.onAfterShadow(e,S,x,w,B,Z,null)}}let P=S.children;for(let B=0,k=P.length;B<k;B++)b(P[B],x,w,L,C,N)}function R(S){S.target.removeEventListener("dispose",R);for(let w in c){let L=c[w],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function t1(e,t){function n(){let I=!1,tt=new Re,ot=null,pt=new Re(0,0,0,0);return{setMask:function(mt){ot!==mt&&!I&&(e.colorMask(mt,mt,mt,mt),ot=mt)},setLocked:function(mt){I=mt},setClear:function(mt,_t,Ut,dt,Kt){Kt===!0&&(mt*=dt,_t*=dt,Ut*=dt),tt.set(mt,_t,Ut,dt),pt.equals(tt)===!1&&(e.clearColor(mt,_t,Ut,dt),pt.copy(tt))},reset:function(){I=!1,ot=null,pt.set(-1,0,0,0)}}}function i(){let I=!1,tt=!1,ot=null,pt=null,mt=null;return{setReversed:function(_t){if(tt!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),tt=_t;let dt=mt;mt=null,this.setClear(dt)}},getReversed:function(){return tt},setTest:function(_t){_t?bt(e.DEPTH_TEST):qt(e.DEPTH_TEST)},setMask:function(_t){ot!==_t&&!I&&(e.depthMask(_t),ot=_t)},setFunc:function(_t){if(tt&&(_t=pp[_t]),pt!==_t){switch(_t){case Tl:e.depthFunc(e.NEVER);break;case Al:e.depthFunc(e.ALWAYS);break;case Rl:e.depthFunc(e.LESS);break;case Kr:e.depthFunc(e.LEQUAL);break;case Cl:e.depthFunc(e.EQUAL);break;case Il:e.depthFunc(e.GEQUAL);break;case Pl:e.depthFunc(e.GREATER);break;case Ll:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pt=_t}},setLocked:function(_t){I=_t},setClear:function(_t){mt!==_t&&(mt=_t,tt&&(_t=1-_t),e.clearDepth(_t))},reset:function(){I=!1,ot=null,pt=null,mt=null,tt=!1}}}function s(){let I=!1,tt=null,ot=null,pt=null,mt=null,_t=null,Ut=null,dt=null,Kt=null;return{setTest:function(Dt){I||(Dt?bt(e.STENCIL_TEST):qt(e.STENCIL_TEST))},setMask:function(Dt){tt!==Dt&&!I&&(e.stencilMask(Dt),tt=Dt)},setFunc:function(Dt,Tt,ne){(ot!==Dt||pt!==Tt||mt!==ne)&&(e.stencilFunc(Dt,Tt,ne),ot=Dt,pt=Tt,mt=ne)},setOp:function(Dt,Tt,ne){(_t!==Dt||Ut!==Tt||dt!==ne)&&(e.stencilOp(Dt,Tt,ne),_t=Dt,Ut=Tt,dt=ne)},setLocked:function(Dt){I=Dt},setClear:function(Dt){Kt!==Dt&&(e.clearStencil(Dt),Kt=Dt)},reset:function(){I=!1,tt=null,ot=null,pt=null,mt=null,_t=null,Ut=null,dt=null,Kt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,A=null,b=null,R=null,S=null,x=null,w=new Jt(0,0,0),L=0,C=!1,N=null,O=null,P=null,B=null,k=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,at=0,J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=at>=2);let q=null,Et={},wt=e.getParameter(e.SCISSOR_BOX),Gt=e.getParameter(e.VIEWPORT),it=new Re().fromArray(wt),St=new Re().fromArray(Gt);function Ct(I,tt,ot,pt){let mt=new Uint8Array(4),_t=e.createTexture();e.bindTexture(I,_t),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ut=0;Ut<ot;Ut++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(tt,0,e.RGBA,1,1,pt,0,e.RGBA,e.UNSIGNED_BYTE,mt):e.texImage2D(tt+Ut,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,mt);return _t}let Nt={};Nt[e.TEXTURE_2D]=Ct(e.TEXTURE_2D,e.TEXTURE_2D,1),Nt[e.TEXTURE_CUBE_MAP]=Ct(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[e.TEXTURE_2D_ARRAY]=Ct(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Nt[e.TEXTURE_3D]=Ct(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(e.DEPTH_TEST),a.setFunc(Kr),Ie(!1),Vn(uh),bt(e.CULL_FACE),Fe(hr);function bt(I){u[I]!==!0&&(e.enable(I),u[I]=!0)}function qt(I){u[I]!==!1&&(e.disable(I),u[I]=!1)}function Ue(I,tt){return I===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===tt&&d[e.READ_FRAMEBUFFER]===tt?!1:(e.bindFramebuffer(e.FRAMEBUFFER,tt),d[e.DRAW_FRAMEBUFFER]=tt,d[e.READ_FRAMEBUFFER]=tt,!0):d[I]===tt?!1:(e.bindFramebuffer(I,tt),d[I]=tt,!0)}function Ft(I){return I===e.FRAMEBUFFER&&(I=e.DRAW_FRAMEBUFFER),d[I]||null}function ce(I,tt){let ot=p,pt=!1;if(I){ot=f.get(tt),ot===void 0&&(ot=[],f.set(tt,ot));let mt=I.textures;if(ot.length!==mt.length||ot[0]!==e.COLOR_ATTACHMENT0){for(let _t=0,Ut=mt.length;_t<Ut;_t++)ot[_t]=e.COLOR_ATTACHMENT0+_t;ot.length=mt.length,pt=!0}}else ot[0]!==e.BACK&&(ot[0]=e.BACK,pt=!0);pt&&e.drawBuffers(ot)}function Ee(I){return v!==I?(e.useProgram(I),v=I,!0):!1}let Qt={[dr]:e.FUNC_ADD,[Of]:e.FUNC_SUBTRACT,[Bf]:e.FUNC_REVERSE_SUBTRACT};Qt[kf]=e.MIN,Qt[zf]=e.MAX;let Ye={[Gf]:e.ZERO,[Hf]:e.ONE,[Vf]:e.SRC_COLOR,[ph]:e.SRC_ALPHA,[Jf]:e.SRC_ALPHA_SATURATE,[Yf]:e.DST_COLOR,[Xf]:e.DST_ALPHA,[Wf]:e.ONE_MINUS_SRC_COLOR,[mh]:e.ONE_MINUS_SRC_ALPHA,[Zf]:e.ONE_MINUS_DST_COLOR,[qf]:e.ONE_MINUS_DST_ALPHA,[$f]:e.CONSTANT_COLOR,[Kf]:e.ONE_MINUS_CONSTANT_COLOR,[jf]:e.CONSTANT_ALPHA,[Qf]:e.ONE_MINUS_CONSTANT_ALPHA};function Fe(I,tt,ot,pt,mt,_t,Ut,dt,Kt,Dt){if(I===hr){g===!0&&(qt(e.BLEND),g=!1);return}if(g===!1&&(bt(e.BLEND),g=!0),I!==Ff){if(I!==m||Dt!==C){if((_!==dr||R!==dr)&&(e.blendEquation(e.FUNC_ADD),_=dr,R=dr),Dt)switch(I){case Bs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case us:e.blendFunc(e.ONE,e.ONE);break;case dh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case fh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:zt("WebGLState: Invalid blending: ",I);break}else switch(I){case Bs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case us:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case dh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",I);break}A=null,b=null,S=null,x=null,w.set(0,0,0),L=0,m=I,C=Dt}return}mt=mt||tt,_t=_t||ot,Ut=Ut||pt,(tt!==_||mt!==R)&&(e.blendEquationSeparate(Qt[tt],Qt[mt]),_=tt,R=mt),(ot!==A||pt!==b||_t!==S||Ut!==x)&&(e.blendFuncSeparate(Ye[ot],Ye[pt],Ye[_t],Ye[Ut]),A=ot,b=pt,S=_t,x=Ut),(dt.equals(w)===!1||Kt!==L)&&(e.blendColor(dt.r,dt.g,dt.b,Kt),w.copy(dt),L=Kt),m=I,C=!1}function Ln(I,tt){I.side===tn?qt(e.CULL_FACE):bt(e.CULL_FACE);let ot=I.side===An;tt&&(ot=!ot),Ie(ot),I.blending===Bs&&I.transparent===!1?Fe(hr):Fe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pt=I.stencilWrite;o.setTest(pt),pt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Dn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?bt(e.SAMPLE_ALPHA_TO_COVERAGE):qt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(I){N!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),N=I)}function Vn(I){I!==Df?(bt(e.CULL_FACE),I!==O&&(I===uh?e.cullFace(e.BACK):I===Nf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qt(e.CULL_FACE),O=I}function Ze(I){I!==P&&(W&&e.lineWidth(I),P=I)}function Dn(I,tt,ot){I?(bt(e.POLYGON_OFFSET_FILL),(B!==tt||k!==ot)&&(B=tt,k=ot,a.getReversed()&&(tt=-tt,ot=-ot),e.polygonOffset(tt,ot))):qt(e.POLYGON_OFFSET_FILL)}function Wn(I){I?bt(e.SCISSOR_TEST):qt(e.SCISSOR_TEST)}function nt(I){I===void 0&&(I=e.TEXTURE0+Z-1),q!==I&&(e.activeTexture(I),q=I)}function E(I,tt,ot){ot===void 0&&(q===null?ot=e.TEXTURE0+Z-1:ot=q);let pt=Et[ot];pt===void 0&&(pt={type:void 0,texture:void 0},Et[ot]=pt),(pt.type!==I||pt.texture!==tt)&&(q!==ot&&(e.activeTexture(ot),q=ot),e.bindTexture(I,tt||Nt[I]),pt.type=I,pt.texture=tt)}function $(){let I=Et[q];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{e.compressedTexImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function st(){try{e.compressedTexImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function F(){try{e.texSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function j(){try{e.texSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function ht(){try{e.compressedTexSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function lt(){try{e.compressedTexSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function T(){try{e.texStorage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function y(){try{e.texStorage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function U(){try{e.texImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function rt(){try{e.texImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function K(I){return h[I]!==void 0?h[I]:e.getParameter(I)}function ut(I,tt){h[I]!==tt&&(e.pixelStorei(I,tt),h[I]=tt)}function ct(I){it.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),it.copy(I))}function X(I){St.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function Q(I,tt){let ot=c.get(tt);ot===void 0&&(ot=new WeakMap,c.set(tt,ot));let pt=ot.get(I);pt===void 0&&(pt=e.getUniformBlockIndex(tt,I.name),e.uniformBlockBinding(tt,pt,pt),ot.set(I,pt))}function gt(I,tt,ot){let mt=c.get(tt).get(I);l[mt]!==ot&&(e.bindBufferBase(e.UNIFORM_BUFFER,mt,ot),l[mt]=ot)}function vt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Et={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,A=null,b=null,R=null,S=null,x=null,w=new Jt(0,0,0),L=0,C=!1,N=null,O=null,P=null,B=null,k=null,it.set(0,0,e.canvas.width,e.canvas.height),St.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:qt,bindFramebuffer:Ue,getBoundFramebuffer:Ft,drawBuffers:ce,useProgram:Ee,setBlending:Fe,setMaterial:Ln,setFlipSided:Ie,setCullFace:Vn,setLineWidth:Ze,setPolygonOffset:Dn,setScissorTest:Wn,activeTexture:nt,bindTexture:E,unbindTexture:$,compressedTexImage2D:et,compressedTexImage3D:st,texImage2D:U,texImage3D:rt,pixelStorei:ut,getParameter:K,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:T,texStorage3D:y,texSubImage2D:F,texSubImage3D:j,compressedTexSubImage2D:ht,compressedTexSubImage3D:lt,scissor:ct,viewport:X,reset:vt}}function e1(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(T=>p.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return g?new OffscreenCanvas(T,y):Wa("canvas")}function _(T,y,U){let rt=1,K=lt(T);if((K.width>U||K.height>U)&&(rt=U/Math.max(K.width,K.height)),rt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ut=Math.floor(rt*K.width),ct=Math.floor(rt*K.height);d===void 0&&(d=m(ut,ct));let X=y?m(ut,ct):d;return X.width=ut,X.height=ct,X.getContext("2d").drawImage(T,0,0,ut,ct),Vt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ut+"x"+ct+")."),X}else return"data"in T&&Vt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function A(T){return T.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){e.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(T,y,U,rt,K,ut=!1){if(T!==null){if(e[T]!==void 0)return e[T];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ct;rt&&(ct=t.get("EXT_texture_norm16"),ct||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=y;if(y===e.RED&&(U===e.FLOAT&&(X=e.R32F),U===e.HALF_FLOAT&&(X=e.R16F),U===e.UNSIGNED_BYTE&&(X=e.R8),U===e.UNSIGNED_SHORT&&ct&&(X=ct.R16_EXT),U===e.SHORT&&ct&&(X=ct.R16_SNORM_EXT)),y===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.R8UI),U===e.UNSIGNED_SHORT&&(X=e.R16UI),U===e.UNSIGNED_INT&&(X=e.R32UI),U===e.BYTE&&(X=e.R8I),U===e.SHORT&&(X=e.R16I),U===e.INT&&(X=e.R32I)),y===e.RG&&(U===e.FLOAT&&(X=e.RG32F),U===e.HALF_FLOAT&&(X=e.RG16F),U===e.UNSIGNED_BYTE&&(X=e.RG8),U===e.UNSIGNED_SHORT&&ct&&(X=ct.RG16_EXT),U===e.SHORT&&ct&&(X=ct.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.RG8UI),U===e.UNSIGNED_SHORT&&(X=e.RG16UI),U===e.UNSIGNED_INT&&(X=e.RG32UI),U===e.BYTE&&(X=e.RG8I),U===e.SHORT&&(X=e.RG16I),U===e.INT&&(X=e.RG32I)),y===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.RGB8UI),U===e.UNSIGNED_SHORT&&(X=e.RGB16UI),U===e.UNSIGNED_INT&&(X=e.RGB32UI),U===e.BYTE&&(X=e.RGB8I),U===e.SHORT&&(X=e.RGB16I),U===e.INT&&(X=e.RGB32I)),y===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),U===e.UNSIGNED_INT&&(X=e.RGBA32UI),U===e.BYTE&&(X=e.RGBA8I),U===e.SHORT&&(X=e.RGBA16I),U===e.INT&&(X=e.RGBA32I)),y===e.RGB&&(U===e.UNSIGNED_SHORT&&ct&&(X=ct.RGB16_EXT),U===e.SHORT&&ct&&(X=ct.RGB16_SNORM_EXT),U===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),y===e.RGBA){let Q=ut?Va:he.getTransfer(K);U===e.FLOAT&&(X=e.RGBA32F),U===e.HALF_FLOAT&&(X=e.RGBA16F),U===e.UNSIGNED_BYTE&&(X=Q===ve?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT&&ct&&(X=ct.RGBA16_EXT),U===e.SHORT&&ct&&(X=ct.RGBA16_SNORM_EXT),U===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(T,y){let U;return T?y===null||y===gi||y===pr?U=e.DEPTH24_STENCIL8:y===Fn?U=e.DEPTH32F_STENCIL8:y===ha&&(U=e.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gi||y===pr?U=e.DEPTH_COMPONENT24:y===Fn?U=e.DEPTH_COMPONENT32F:y===ha&&(U=e.DEPTH_COMPONENT16),U}function w(T,y){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ae&&T.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function L(T){let y=new WeakRef(T);i.get(T).__ref=y,p.add(y),v.register(T,y,y)}function C(T){let y=i.get(T).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function N(T){P(T.target)}function O(T){B(T.target)}function P(T){T.removeEventListener("dispose",N),C(T),Z(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function B(T){T.removeEventListener("dispose",O),C(T),at(T)}function k(){for(let T of p){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):P(y))}p.clear(),h.clear()}function Z(T){let y=i.get(T);if(y.__webglInit===void 0)return;let U=T.source,rt=f.get(U);if(rt){let K=rt[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&W(T),Object.keys(rt).length===0&&f.delete(U)}i.remove(T)}function W(T){let y=i.get(T);e.deleteTexture(y.__webglTexture);let U=T.source,rt=f.get(U);delete rt[y.__cacheKey],a.memory.textures--}function at(T){let y=i.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let U=T.depthTexture;if(U&&U.renderTarget===T&&P(U),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ut=0;ut<y.__webglFramebuffer[K].length;ut++)e.deleteFramebuffer(y.__webglFramebuffer[K][ut]);else e.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)e.deleteFramebuffer(y.__webglFramebuffer[K]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let rt=T.textures;for(let K=0,ut=rt.length;K<ut;K++){let ct=i.get(rt[K]);ct.__webglTexture&&(e.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(rt[K])}i.remove(T)}let J=0;function q(){J=0}function Et(){return J}function wt(T){J=T}function Gt(){let T=J;return T>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,T}function it(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function St(T,y){let U=i.get(T);if(T.isVideoTexture&&j(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){let rt=T.image;if(rt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(U,T,y);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+y)}function Ct(T,y){let U=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){Fe(U,T,y);return}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+y)}function Nt(T,y){let U=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){Fe(U,T,y);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+y)}function bt(T,y){let U=i.get(T);if(T.version>0&&U.__version!==T.version){Ln(U,T,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+y)}let qt={[Dl]:e.REPEAT,[Pi]:e.CLAMP_TO_EDGE,[Nl]:e.MIRRORED_REPEAT},Ue={[Ae]:e.NEAREST,[ic]:e.NEAREST_MIPMAP_NEAREST,[wh]:e.NEAREST_MIPMAP_LINEAR,[bn]:e.LINEAR,[np]:e.LINEAR_MIPMAP_NEAREST,[fr]:e.LINEAR_MIPMAP_LINEAR},Ft={[ap]:e.NEVER,[Nh]:e.ALWAYS,[op]:e.LESS,[Lh]:e.LEQUAL,[lp]:e.EQUAL,[Dh]:e.GEQUAL,[cp]:e.GREATER,[up]:e.NOTEQUAL};function ce(T,y){let U=y.magFilter,rt=y.minFilter;if(y.type===Fn&&y.format!==Di&&y.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((U!==Ae||rt!==Ae&&rt!==ic)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Ae,rt=rt!==Ae&&rt!==bn&&y.mipmaps.length>0?ic:Ae),e.texParameteri(T,e.TEXTURE_WRAP_S,qt[y.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,qt[y.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,qt[y.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,Ue[U]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Ue[rt]),y.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ae||y.minFilter!==wh&&y.minFilter!==fr||y.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ee(T,y){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",N),L(y));let rt=y.source,K=f.get(rt);K===void 0&&(K={},f.set(rt,K));let ut=it(y);if(ut!==T.__cacheKey){K[ut]===void 0&&(K[ut]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0),K[ut].usedTimes++;let ct=K[T.__cacheKey];ct!==void 0&&(K[T.__cacheKey].usedTimes--,ct.usedTimes===0&&W(y)),T.__cacheKey=ut,T.__webglTexture=K[ut].texture}return U}function Qt(T,y,U){return Math.floor(Math.floor(T/U)/y)}function Ye(T,y,U,rt){let ut=T.updateRanges;if(ut.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,U,rt,y.data);else{ut.sort((vt,I)=>vt.start-I.start);let ct=0;for(let vt=1;vt<ut.length;vt++){let I=ut[ct],tt=ut[vt],ot=I.start+I.count,pt=Qt(tt.start,y.width,4),mt=Qt(I.start,y.width,4);tt.start<=ot+1&&pt===mt&&Qt(tt.start+tt.count-1,y.width,4)===pt?I.count=Math.max(I.count,tt.start+tt.count-I.start):(++ct,ut[ct]=tt)}ut.length=ct+1;let X=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),gt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let vt=0,I=ut.length;vt<I;vt++){let tt=ut[vt],ot=Math.floor(tt.start/4),pt=Math.ceil(tt.count/4),mt=ot%y.width,_t=Math.floor(ot/y.width),Ut=pt,dt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(e.UNPACK_SKIP_ROWS,_t),n.texSubImage2D(e.TEXTURE_2D,0,mt,_t,Ut,dt,U,rt,y.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,X),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,gt)}}function Fe(T,y,U){let rt=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=e.TEXTURE_3D);let K=Ee(T,y),ut=y.source;n.bindTexture(rt,T.__webglTexture,e.TEXTURE0+U);let ct=i.get(ut);if(ut.version!==ct.__version||K===!0){if(n.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let dt=he.getPrimaries(he.workingColorSpace),Kt=y.colorSpace===ds?null:he.getPrimaries(y.colorSpace),Dt=y.colorSpace===ds||dt===Kt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=_(y.image,!1,s.maxTextureSize);Q=ht(y,Q);let gt=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),I=S(y.internalFormat,gt,vt,y.normalized,y.colorSpace,y.isVideoTexture);ce(rt,y);let tt,ot=y.mipmaps,pt=y.isVideoTexture!==!0,mt=ct.__version===void 0||K===!0,_t=ut.dataReady,Ut=w(y,Q);if(y.isDepthTexture)I=x(y.format===Bi,y.type),mt&&(pt?n.texStorage2D(e.TEXTURE_2D,1,I,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,I,Q.width,Q.height,0,gt,vt,null));else if(y.isDataTexture)if(ot.length>0){pt&&mt&&n.texStorage2D(e.TEXTURE_2D,Ut,I,ot[0].width,ot[0].height);for(let dt=0,Kt=ot.length;dt<Kt;dt++)tt=ot[dt],pt?_t&&n.texSubImage2D(e.TEXTURE_2D,dt,0,0,tt.width,tt.height,gt,vt,tt.data):n.texImage2D(e.TEXTURE_2D,dt,I,tt.width,tt.height,0,gt,vt,tt.data);y.generateMipmaps=!1}else pt?(mt&&n.texStorage2D(e.TEXTURE_2D,Ut,I,Q.width,Q.height),_t&&Ye(y,Q,gt,vt)):n.texImage2D(e.TEXTURE_2D,0,I,Q.width,Q.height,0,gt,vt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pt&&mt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ut,I,ot[0].width,ot[0].height,Q.depth);for(let dt=0,Kt=ot.length;dt<Kt;dt++)if(tt=ot[dt],y.format!==xi)if(gt!==null)if(pt){if(_t)if(y.layerUpdates.size>0){let Dt=zh(tt.width,tt.height,y.format,y.type);for(let Tt of y.layerUpdates){let ne=tt.data.subarray(Tt*Dt/tt.data.BYTES_PER_ELEMENT,(Tt+1)*Dt/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,dt,0,0,Tt,tt.width,tt.height,1,gt,ne)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,Q.depth,gt,tt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,dt,I,tt.width,tt.height,Q.depth,0,tt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?_t&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,Q.depth,gt,vt,tt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,dt,I,tt.width,tt.height,Q.depth,0,gt,vt,tt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pt&&mt&&n.texStorage2D(e.TEXTURE_2D,Ut,I,ot[0].width,ot[0].height);for(let dt=0,Kt=ot.length;dt<Kt;dt++)tt=ot[dt],y.format!==xi?gt!==null?pt?_t&&n.compressedTexSubImage2D(e.TEXTURE_2D,dt,0,0,tt.width,tt.height,gt,tt.data):n.compressedTexImage2D(e.TEXTURE_2D,dt,I,tt.width,tt.height,0,tt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?_t&&n.texSubImage2D(e.TEXTURE_2D,dt,0,0,tt.width,tt.height,gt,vt,tt.data):n.texImage2D(e.TEXTURE_2D,dt,I,tt.width,tt.height,0,gt,vt,tt.data)}else if(y.isDataArrayTexture)if(pt){if(mt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ut,I,Q.width,Q.height,Q.depth),_t)if(y.layerUpdates.size>0){let dt=zh(Q.width,Q.height,y.format,y.type);for(let Kt of y.layerUpdates){let Dt=Q.data.subarray(Kt*dt/Q.data.BYTES_PER_ELEMENT,(Kt+1)*dt/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Kt,Q.width,Q.height,1,gt,vt,Dt)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,vt,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,gt,vt,Q.data);else if(y.isData3DTexture)pt?(mt&&n.texStorage3D(e.TEXTURE_3D,Ut,I,Q.width,Q.height,Q.depth),_t&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,vt,Q.data)):n.texImage3D(e.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,gt,vt,Q.data);else if(y.isFramebufferTexture){if(mt)if(pt)n.texStorage2D(e.TEXTURE_2D,Ut,I,Q.width,Q.height);else{let dt=Q.width,Kt=Q.height;for(let Dt=0;Dt<Ut;Dt++)n.texImage2D(e.TEXTURE_2D,Dt,I,dt,Kt,0,gt,vt,null),dt>>=1,Kt>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let dt=e.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==dt){dt.appendChild(Q),h.add(y),dt.onpaint=ne=>{let He=ne.changedElements;for(let ci of h)He.includes(ci.image)&&(ci.needsUpdate=!0)},dt.requestPaint();return}let Kt;try{Kt=dt.getElementImageDefaultSize(Q)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;dt.requestPaint();return}let Dt=Math.ceil(Kt.width),Tt=Math.ceil(Kt.height);if(Dt===0||Tt===0)return;(mt||T.__width!==Dt||T.__height!==Tt)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Dt,Tt,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=Dt,T.__height=Tt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:Dt,height:Tt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ot.length>0){if(pt&&mt){let dt=lt(ot[0]);n.texStorage2D(e.TEXTURE_2D,Ut,I,dt.width,dt.height)}for(let dt=0,Kt=ot.length;dt<Kt;dt++)tt=ot[dt],pt?_t&&n.texSubImage2D(e.TEXTURE_2D,dt,0,0,gt,vt,tt):n.texImage2D(e.TEXTURE_2D,dt,I,gt,vt,tt);y.generateMipmaps=!1}else if(pt){if(mt){let dt=lt(Q);n.texStorage2D(e.TEXTURE_2D,Ut,I,dt.width,dt.height)}_t&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,gt,vt,Q)}else n.texImage2D(e.TEXTURE_2D,0,I,gt,vt,Q);A(y)&&y.mipmapsAutoUpdate===!0&&b(rt),ct.__version=ut.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ln(T,y,U){if(y.image.length!==6)return;let rt=Ee(T,y),K=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+U);let ut=i.get(K);if(K.version!==ut.__version||rt===!0){n.activeTexture(e.TEXTURE0+U);let ct=he.getPrimaries(he.workingColorSpace),X=y.colorSpace===ds?null:he.getPrimaries(y.colorSpace),Q=y.colorSpace===ds||ct===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=y.isCompressedTexture||y.image[0].isCompressedTexture,vt=y.image[0]&&y.image[0].isDataTexture,I=[];for(let Tt=0;Tt<6;Tt++)!gt&&!vt?I[Tt]=_(y.image[Tt],!0,s.maxCubemapSize):I[Tt]=vt?y.image[Tt].image:y.image[Tt],I[Tt]=ht(y,I[Tt]);let tt=I[0],ot=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),mt=S(y.internalFormat,ot,pt,y.normalized,y.colorSpace),_t=y.isVideoTexture!==!0,Ut=ut.__version===void 0||rt===!0,dt=K.dataReady,Kt=w(y,tt);ce(e.TEXTURE_CUBE_MAP,y);let Dt;if(y.isDepthTexture){if(mt=x(y.format===Bi,y.type),Ut)if(_t)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,mt,tt.width,tt.height);else for(let Tt=0;Tt<6;Tt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,tt.width,tt.height,0,ot,pt,null)}else if(gt){_t&&Ut&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Kt,mt,tt.width,tt.height);for(let Tt=0;Tt<6;Tt++){Dt=I[Tt].mipmaps;for(let ne=0;ne<Dt.length;ne++){let He=Dt[ne];y.format!==xi?ot!==null?_t?dt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,He.width,He.height,ot,He.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,mt,He.width,He.height,0,He.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?dt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,He.width,He.height,ot,pt,He.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,mt,He.width,He.height,0,ot,pt,He.data)}}}else{if(Dt=y.mipmaps,_t&&Ut){Dt.length>0&&Kt++;let Tt=lt(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Kt,mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(vt){_t?dt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,I[Tt].width,I[Tt].height,ot,pt,I[Tt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,I[Tt].width,I[Tt].height,0,ot,pt,I[Tt].data);for(let ne=0;ne<Dt.length;ne++){let ci=Dt[ne].image[Tt].image;_t?dt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,ci.width,ci.height,ot,pt,ci.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,mt,ci.width,ci.height,0,ot,pt,ci.data)}}else{_t?dt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ot,pt,I[Tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,ot,pt,I[Tt]);for(let ne=0;ne<Dt.length;ne++){let He=Dt[ne];_t?dt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,ot,pt,He.image[Tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,mt,ot,pt,He.image[Tt])}}}A(y)&&y.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),ut.__version=K.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ie(T,y,U,rt,K,ut){let ct=r.convert(U.format,U.colorSpace),X=r.convert(U.type),Q=S(U.internalFormat,ct,X,U.normalized,U.colorSpace),gt=i.get(y),vt=i.get(U);if(vt.__renderTarget=y,!gt.__hasExternalTextures){let I=Math.max(1,y.width>>ut),tt=Math.max(1,y.height>>ut);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?n.texImage3D(K,ut,Q,I,tt,y.depth,0,ct,X,null):n.texImage2D(K,ut,Q,I,tt,0,ct,X,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),F(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,rt,K,vt.__webglTexture,0,st(y)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,rt,K,vt.__webglTexture,ut),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Vn(T,y,U){if(e.bindRenderbuffer(e.RENDERBUFFER,T),y.depthBuffer){let rt=y.depthTexture,K=rt&&rt.isDepthTexture?rt.type:null,ut=x(y.stencilBuffer,K),ct=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;F(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(y),ut,y.width,y.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(y),ut,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,ut,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,T)}else{let rt=y.textures;for(let K=0;K<rt.length;K++){let ut=rt[K],ct=r.convert(ut.format,ut.colorSpace),X=r.convert(ut.type),Q=S(ut.internalFormat,ct,X,ut.normalized,ut.colorSpace);F(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(y),Q,y.width,y.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(y),Q,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Q,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ze(T,y,U){let rt=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(y.depthTexture);K.__renderTarget=y;let ut=rt?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||ut.width!==y.width||ut.height!==y.height)&&(ut.width=y.width,ut.height=y.height,y.depthTexture.needsUpdate=!0),rt?bt(y.depthTexture,0):St(y.depthTexture,0);let ct=K.__webglTexture,X=st(y),Q=rt?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,gt=y.depthTexture.format===Bi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===Di)F(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,gt,Q,ct,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,gt,Q,ct,0);else if(y.depthTexture.format===Bi)F(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,gt,Q,ct,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,gt,Q,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dn(T){let y=i.get(T),U=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let rt=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),rt){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,rt.removeEventListener("dispose",K)};rt.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=rt}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let rt=0;rt<6;rt++)Ze(y.__webglFramebuffer[rt],T,rt);else T.texture.mipmaps.length>0?Ze(y.__webglFramebuffer[0],T,0):Ze(y.__webglFramebuffer,T,0);else if(U){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]===void 0)y.__webglDepthbuffer[rt]=e.createRenderbuffer(),Vn(y.__webglDepthbuffer[rt],T,!1);else{let K=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer[rt];e.bindRenderbuffer(e.RENDERBUFFER,ut),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ut)}}else if(T.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Vn(y.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ut),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ut)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Wn(T,y,U){let rt=i.get(T);y!==void 0&&Ie(rt.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&Dn(T)}function nt(T){let y=T.texture,U=i.get(T),rt=i.get(y);T.addEventListener("dispose",O),L(T);let K=T.textures,ut=T.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(rt.__webglTexture===void 0&&(rt.__webglTexture=e.createTexture()),rt.__version=y.version,a.memory.textures++),ut){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let Q=0;Q<y.mipmaps.length;Q++)U.__webglFramebuffer[X][Q]=e.createFramebuffer()}else U.__webglFramebuffer[X]=e.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)U.__webglFramebuffer[X]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ct)for(let X=0,Q=K.length;X<Q;X++){let gt=i.get(K[X]);gt.__webglTexture===void 0&&(gt.__webglTexture=e.createTexture(),a.memory.textures++)}if(T.samples>0&&F(T)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let Q=K[X];U.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[X]);let gt=r.convert(Q.format,Q.colorSpace),vt=r.convert(Q.type),I=S(Q.internalFormat,gt,vt,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),tt=st(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,I,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,U.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),Vn(U.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ut){n.bindTexture(e.TEXTURE_CUBE_MAP,rt.__webglTexture),ce(e.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ie(U.__webglFramebuffer[X][Q],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Q);else Ie(U.__webglFramebuffer[X],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);A(y)?b(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}else if(ct){for(let X=0,Q=K.length;X<Q;X++){let gt=K[X],vt=i.get(gt),I=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(I,vt.__webglTexture),ce(I,gt),Ie(U.__webglFramebuffer,T,gt,e.COLOR_ATTACHMENT0+X,I,0),A(gt)&&b(I)}n.unbindTexture()}else{let X=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(X=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(X,rt.__webglTexture),ce(X,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ie(U.__webglFramebuffer[Q],T,y,e.COLOR_ATTACHMENT0,X,Q);else Ie(U.__webglFramebuffer,T,y,e.COLOR_ATTACHMENT0,X,0);A(y)?b(X):y.mipmaps.length>0&&e.texParameteri(X,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}T.depthBuffer&&Dn(T)}function E(T){let y=T.textures;for(let U=0,rt=y.length;U<rt;U++){let K=y[U];if(A(K)&&K.mipmapsAutoUpdate===!0){let ut=R(T),ct=i.get(K).__webglTexture;n.bindTexture(ut,ct),b(ut),n.unbindTexture()}}}let $=[];function et(T){if(T.samples>0){if(F(T)===!1){let y=T.textures,U=T.width,rt=T.height,K=e.COLOR_BUFFER_BIT,ut=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=i.get(T),X=y.length>1;if(X)for(let gt=0;gt<y.length;gt++)n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let gt=0;gt<y.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ct.__webglColorRenderbuffer[gt]);let vt=i.get(y[gt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,vt,0)}e.blitFramebuffer(0,0,U,rt,0,0,U,rt,K,e.NEAREST),l===!0&&($.length=0,$.push(e.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&$.push(ut),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,$))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let gt=0;gt<y.length;gt++){n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.RENDERBUFFER,ct.__webglColorRenderbuffer[gt]);let vt=i.get(y[gt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.TEXTURE_2D,vt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function st(T){return Math.min(s.maxSamples,T.samples)}function F(T){let y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function j(T){let y=a.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function ht(T,y){let U=T.colorSpace,rt=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==Ha&&U!==ds&&(he.getTransfer(U)===ve?(rt!==xi||K!==Un)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",U)),y}function lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=q,this.getTextureUnits=Et,this.setTextureUnits=wt,this.setTexture2D=St,this.setTexture2DArray=Ct,this.setTexture3D=Nt,this.setTextureCube=bt,this.rebindTextures=Wn,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Dn,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=F,this.dispose=k}function n1(e,t){function n(i,s=ds){let r,a=he.getTransfer(s);if(i===Un)return e.UNSIGNED_BYTE;if(i===rc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return e.BYTE;if(i===Th)return e.SHORT;if(i===ha)return e.UNSIGNED_SHORT;if(i===sc)return e.INT;if(i===gi)return e.UNSIGNED_INT;if(i===Fn)return e.FLOAT;if(i===Jn)return e.HALF_FLOAT;if(i===Ch)return e.ALPHA;if(i===Ih)return e.RGB;if(i===xi)return e.RGBA;if(i===Di)return e.DEPTH_COMPONENT;if(i===Bi)return e.DEPTH_STENCIL;if(i===Ph)return e.RED;if(i===oc)return e.RED_INTEGER;if(i===zs)return e.RG;if(i===lc)return e.RG_INTEGER;if(i===cc)return e.RGBA_INTEGER;if(i===co||i===uo||i===ho||i===fo)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===hc||i===dc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc||i===xc||i===_c||i===po||i===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pc||i===mc)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xc)return r.COMPRESSED_R11_EAC;if(i===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===Uc||i===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nc)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oc||i===Bc||i===mo||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Qa(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ti({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new $t(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends Ni{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new $h,m={},_=n.getContextAttributes(),A=null,b=null,R=[],S=[],x=new kt,w=null,L=null,C=new Nn;C.viewport=new Re;let N=new Nn;N.viewport=new Re;let O=[C,N],P=new ec,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let St=R[it];return St===void 0&&(St=new ea,R[it]=St),St.getTargetRaySpace()},this.getControllerGrip=function(it){let St=R[it];return St===void 0&&(St=new ea,R[it]=St),St.getGripSpace()},this.getHand=function(it){let St=R[it];return St===void 0&&(St=new ea,R[it]=St),St.getHandSpace()};function Z(it){let St=S.indexOf(it.inputSource);if(St===-1)return;let Ct=R[St];Ct!==void 0&&(Ct.update(it.inputSource,it.frame,c||a),Ct.dispatchEvent({type:it.type,data:it.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",at);for(let it=0;it<R.length;it++){let St=S[it];St!==null&&(S[it]=null,R[it].disconnect(St))}B=null,k=null,g.reset();for(let it in m)delete m[it];if(t.setRenderTarget(A),f=null,d=null,h=null,s=null,b=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),L!==null){let it=L.camera;it.fov=L.fov,it.zoom=L.zoom,it.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Nt=null,bt=null;_.depth&&(bt=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ct=_.stencil?Bi:Di,Nt=_.stencil?pr:gi);let qt={colorFormat:n.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new wn(d.textureWidth,d.textureHeight,{format:xi,type:Un,depthTexture:new ls(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new wn(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function at(it){for(let St=0;St<it.removed.length;St++){let Ct=it.removed[St],Nt=S.indexOf(Ct);Nt>=0&&(S[Nt]=null,R[Nt].disconnect(Ct))}for(let St=0;St<it.added.length;St++){let Ct=it.added[St],Nt=S.indexOf(Ct);if(Nt===-1){for(let qt=0;qt<R.length;qt++)if(qt>=S.length){S.push(Ct),Nt=qt;break}else if(S[qt]===null){S[qt]=Ct,Nt=qt;break}if(Nt===-1)break}let bt=R[Nt];bt&&bt.connect(Ct)}}function J(it,St){St===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(St.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let St=it.near,Ct=it.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),P.near=N.near=C.near=St,P.far=N.far=C.far=Ct,(B!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,k=P.far),P.layers.mask=it.layers.mask|6,C.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Nt=it.parent,bt=P.cameras;J(P,Nt);for(let qt=0;qt<bt.length;qt++)J(bt[qt],Nt);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&it.isPerspectiveCamera&&(L={camera:it,fov:it.fov,zoom:it.zoom}),q(it,P,Nt)};function q(it,St,Ct){Ct===null?it.matrix.copy(St.matrixWorld):(it.matrix.copy(Ct.matrixWorld),it.matrix.invert(),it.matrix.multiply(St.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(St.projectionMatrix),it.projectionMatrixInverse.copy(St.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Fl*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(it){return m[it]};let Et=null;function wt(it,St){if(u=St.getViewerPose(c||a),p=St,u!==null){let Ct=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Nt=!1;Ct.length!==P.cameras.length&&(P.cameras.length=0,Nt=!0);for(let Ft=0;Ft<Ct.length;Ft++){let ce=Ct[Ft],Ee=null;if(f!==null)Ee=f.getViewport(ce);else{let Ye=h.getViewSubImage(d,ce);Ee=Ye.viewport,Ft===0&&(t.setRenderTargetTextures(b,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(b))}let Qt=O[Ft];Qt===void 0&&(Qt=new Nn,Qt.layers.enable(Ft),Qt.viewport=new Re,O[Ft]=Qt),Qt.matrix.fromArray(ce.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ce.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ft===0&&(P.matrix.copy(Qt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Nt===!0&&P.cameras.push(Qt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Ft=h.getDepthInformation(Ct[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let Ft=0;Ft<Ct.length;Ft++){let ce=Ct[Ft].camera;if(ce){let Ee=m[ce];Ee||(Ee=new Qa,m[ce]=Ee);let Qt=h.getCameraImage(ce);Ee.sourceTexture=Qt}}}}for(let Ct=0;Ct<R.length;Ct++){let Nt=S[Ct],bt=R[Ct];Nt!==null&&bt!==void 0&&bt.update(Nt,St,c||a)}Et&&Et(it,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),p=null}let Gt=new Vp;Gt.setAnimationLoop(wt),this.setAnimationLoop=function(it){Et=it},this.dispose=function(){}}},r1=new Le,Qp=new Yt;Qp.set(-1,0,0,0,1,0,0,0,1);function a1(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Oh(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),A=_.envMap,b=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o1(e,t,n,i){let s={},r={};function a(_,A){let b=A.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,A){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let R=A.program;i.updateUBOMapping(_,R);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let A=e.createBuffer(),b=_.__size,R=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,b,R),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],b=_.uniforms,R=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let S=0,x=b.length;S<x;S++){let w=b[S];if(Array.isArray(w))for(let L=0,C=w.length;L<C;L++)u(w[L],S,L,R);else u(w,S,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(_,A,b,R){if(d(_,A,b,R)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let L=0;L<x.length;L++){let C=x[L],N=v(C,!0);h(C,_.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,_.__data)}}function h(_,A,b){typeof _=="number"||typeof _=="boolean"?A[b]=_:_.isMatrix3?(A[b]=_.elements[0],A[b+1]=_.elements[1],A[b+2]=_.elements[2],A[b+3]=0,A[b+4]=_.elements[3],A[b+5]=_.elements[4],A[b+6]=_.elements[5],A[b+7]=0,A[b+8]=_.elements[6],A[b+9]=_.elements[7],A[b+10]=_.elements[8],A[b+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-b),b):_.toArray(A,b)}function d(_,A,b,R){let S=_.value,x=A+"_"+b;if(Array.isArray(S)){R[x]===void 0&&(R[x]=[]);let w=R[x],L=!1;for(let C=0;C<S.length;C++)f(S[C],w,C)===!0&&(L=!0);return L}return f(S,R,x)}function f(_,A,b){if(A[b]===void 0)return typeof _=="number"||typeof _=="boolean"?A[b]=_:ArrayBuffer.isView(_)?A[b]=_.slice():A[b]=_.clone(),!0;{let R=A[b];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return A[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(_){let A=_.uniforms,b=0,R=16;for(let x=0,w=A.length;x<w;x++){let L=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,N=L.length;C<N;C++){let O=L[C],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(A[x])||Array.isArray(O.value),k=b;for(let W=0,at=P.length;W<at;W++){let J=P[W],q=v(J,B),Et=b%R,wt=Et%q.boundary,Gt=Et+wt;b+=wt,Gt!==0&&R-Gt<q.storage&&(b+=R-Gt),W===0&&(k=b),b+=q.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((b-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let S=b%R;return S>0&&(b+=R-S),_.__size=b,_.__cache={},this}function v(_,A){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let A=_.target;A.removeEventListener("dispose",g),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let _ in s)e.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function c1(){return ki===null&&(ki=new zl(l1,16,16,zs,Jn),ki.name="DFG_LUT",ki.minFilter=bn,ki.magFilter=bn,ki.wrapS=Pi,ki.wrapT=Pi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Zc=class{constructor(t={}){let{canvas:n=hp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([cc,lc,oc]),m=new Set([Un,gi,ha,pr,rc,ac]),_=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,x=[],w=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,O=null,P=null,B=null,k=null;this._outputColorSpace=Mn;let Z=0,W=0,at=null,J=-1,q=null,Et=new Re,wt=new Re,Gt=null,it=new Jt(0),St=0,Ct=n.width,Nt=n.height,bt=1,qt=null,Ue=null,Ft=new Re(0,0,Ct,Nt),ce=new Re(0,0,Ct,Nt),Ee=!1,Qt=new Ps,Ye=new Gl,Fe=!1,Ln=!1,Ie=new Le,Vn=new z,Ze=new Re,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function nt(){return at===null?bt:1}let E=i;function $(M,D){return n.getContext(M,D)}let et,st,F,j,ht,lt,T,y,U,rt,K,ut,ct,X,Q,gt,vt,I,tt,ot,pt,mt,_t;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Kt,!1),n.addEventListener("webglcontextrestored",Dt,!1),n.addEventListener("webglcontextcreationerror",Tt,!1),E===null){let D="webgl2";if(E=$(D,M),E===null)throw $(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(M){throw n.removeEventListener("webglcontextlost",Kt,!1),n.removeEventListener("webglcontextrestored",Dt,!1),n.removeEventListener("webglcontextcreationerror",Tt,!1),zt("WebGLRenderer: "+M.message),M}function Ut(){et=new yv(E),et.init(),pt=new n1(E,et),st=new cv(E,et,t,pt),F=new t1(E,et),st.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),P=E.createFramebuffer(),B=E.createFramebuffer(),k=E.createFramebuffer(),j=new Sv(E),ht=new zy,lt=new e1(E,et,F,ht,st,pt,j),T=new vv(C),y=new bg(E),mt=new ov(E,y),U=new Mv(E,y,j,mt),rt=new Ev(E,U,y,mt,j),I=new wv(E,st,lt),Q=new uv(ht),K=new ky(C,T,et,st,mt,Q),ut=new a1(C,ht),ct=new Hy,X=new Zy(et),vt=new av(C,T,F,rt,p,l),gt=new Qy(C,rt,st),_t=new o1(E,j,st,F),tt=new lv(E,et,j),ot=new bv(E,et,j),j.programs=K.programs,C.capabilities=st,C.extensions=et,C.properties=ht,C.renderLists=ct,C.shadowMap=gt,C.state=F,C.info=j}v!==Un&&(L=new Av(v,n.width,n.height,o,s,r));let dt=new Kh(C,E);this.xr=dt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let M=et.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=et.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(M){M===void 0||M===bt||(bt=M,this.setSize(Ct,Nt,!1))},this.getSize=function(M){return M.set(Ct,Nt)},this.setSize=function(M,D,Y=!0){if(dt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=M,Nt=D,n.width=Math.floor(M*bt),n.height=Math.floor(D*bt),Y===!0&&(n.style.width=M+"px",n.style.height=D+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(Ct*bt,Nt*bt).floor()},this.setDrawingBufferSize=function(M,D,Y){Ct=M,Nt=D,bt=Y,n.width=Math.floor(M*Y),n.height=Math.floor(D*Y),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(v===Un){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Et)},this.getViewport=function(M){return M.copy(Ft)},this.setViewport=function(M,D,Y,H){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,D,Y,H),F.viewport(Et.copy(Ft).multiplyScalar(nt()).round())},this.getScissor=function(M){return M.copy(ce)},this.setScissor=function(M,D,Y,H){M.isVector4?ce.set(M.x,M.y,M.z,M.w):ce.set(M,D,Y,H),F.scissor(wt.copy(ce).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(M){F.setScissorTest(Ee=M)},this.setOpaqueSort=function(M){qt=M},this.setTransparentSort=function(M){Ue=M},this.getClearColor=function(M){return M.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,Y=!0){let H=0;if(M){let V=!1;if(at!==null){let yt=at.texture.format;V=g.has(yt)}if(V){let yt=at.texture.type,It=m.has(yt),Mt=vt.getClearColor(),Rt=vt.getClearAlpha(),Ot=Mt.r,Ht=Mt.g,ue=Mt.b;It?(_[0]=Ot,_[1]=Ht,_[2]=ue,_[3]=Rt,E.clearBufferuiv(E.COLOR,0,_)):(A[0]=Ot,A[1]=Ht,A[2]=ue,A[3]=Rt,E.clearBufferiv(E.COLOR,0,A))}else H|=E.COLOR_BUFFER_BIT}D&&(H|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&E.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){n.removeEventListener("webglcontextlost",Kt,!1),n.removeEventListener("webglcontextrestored",Dt,!1),n.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),vt.dispose(),ct.dispose(),X.dispose(),lt.dispose(),ht.dispose(),T.dispose(),rt.dispose(),U.dispose(),mt.dispose(),_t.dispose(),K.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Xd),dt.removeEventListener("sessionend",qd),er.stop()};function Kt(M){M.preventDefault(),Xa("WebGLRenderer: Context Lost."),N=!0}function Dt(){Xa("WebGLRenderer: Context Restored."),N=!1;let M=j.autoReset,D=gt.enabled,Y=gt.autoUpdate,H=gt.needsUpdate,V=gt.type;Ut(),j.autoReset=M,gt.enabled=D,gt.autoUpdate=Y,gt.needsUpdate=H,gt.type=V}function Tt(M){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ne(M){let D=M.target;D.removeEventListener("dispose",ne),He(D)}function He(M){ci(M),ht.remove(M)}function ci(M){let D=ht.get(M).programs;D!==void 0&&(D.forEach(function(Y){K.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,Y,H,V,yt){D===null&&(D=Dn);let It=V.isMesh&&V.matrixWorld.determinantAffine()<0,Mt=I0(M,D,Y,H,V);F.setMaterial(H,It);let Rt=Y.index,Ot=1;if(H.wireframe===!0){if(Rt=U.getWireframeAttribute(Y),Rt===void 0)return;Ot=2}let Ht=Y.drawRange,ue=Y.attributes.position,Lt=Ht.start*Ot,le=(Ht.start+Ht.count)*Ot;yt!==null&&(Lt=Math.max(Lt,yt.start*Ot),le=Math.min(le,(yt.start+yt.count)*Ot)),Rt!==null?(Lt=Math.max(Lt,0),le=Math.min(le,Rt.count)):ue!=null&&(Lt=Math.max(Lt,0),le=Math.min(le,ue.count));let ze=le-Lt;if(ze<0||ze===1/0)return;mt.setup(V,H,Mt,Y,Rt);let Pe,Te=tt;if(Rt!==null&&(Pe=y.get(Rt),Te=ot,Te.setIndex(Pe)),V.isMesh)H.wireframe===!0?(F.setLineWidth(H.wireframeLinewidth*nt()),Te.setMode(E.LINES)):Te.setMode(E.TRIANGLES);else if(V.isLine){let hn=H.linewidth;hn===void 0&&(hn=1),F.setLineWidth(hn*nt()),V.isLineSegments?Te.setMode(E.LINES):V.isLineLoop?Te.setMode(E.LINE_LOOP):Te.setMode(E.LINE_STRIP)}else V.isPoints?Te.setMode(E.POINTS):V.isSprite&&Te.setMode(E.TRIANGLES);if(V.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let hn=V._multiDrawStarts,Pt=V._multiDrawCounts,vn=V._multiDrawCount,_e=Rt?y.get(Rt).bytesPerElement:1,nr=ht.get(H).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)nr.setValue(E,"_gl_DrawID",dn),Te.render(hn[dn]/_e,Pt[dn])}else if(V.isInstancedMesh)Te.renderInstances(Lt,ze,V.count);else if(Y.isInstancedBufferGeometry){let hn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pt=Math.min(Y.instanceCount,hn);Te.renderInstances(Lt,ze,Pt)}else Te.render(Lt,ze)};function Wd(M,D,Y,H){O!==null&&M.isNodeMaterial&&O.setObject(H,M),Fe===!0&&Q.setState(M,Y,!1),M.transparent===!0&&M.side===tn&&M.forceSinglePass===!1?(M.side=An,M.needsUpdate=!0,Da(M,D,H),M.side=Os,M.needsUpdate=!0,Da(M,D,H),M.side=tn):Da(M,D,H)}this.compile=function(M,D,Y=null){Y===null&&(Y=M),O!==null&&O.renderStart(M,D,Y),S=X.get(Y),S.init(D),w.push(S),Y.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),M!==Y&&M.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ln=this.localClippingEnabled,Fe=Q.init(this.clippingPlanes,Ln),Fe===!0&&Q.setGlobalState(this.clippingPlanes,D),O!==null&&gt.render(S.state.shadowsArray,Y,D);let H=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let Mt=yt[It];Wd(Mt,Y,D,V),H.add(Mt)}else Wd(yt,Y,D,V),H.add(yt)}),S=w.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(M,D,Y=null){let H=this.compile(M,D,Y);return new Promise(V=>{function yt(){if(H.forEach(function(It){let Rt=ht.get(It).currentProgram;(Rt===void 0||Rt.isReady())&&H.delete(It)}),H.size===0){V(M);return}setTimeout(yt,10)}et.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ru=null;function R0(M){Ru&&Ru(M)}function Xd(){er.stop()}function qd(){er.start()}let er=new Vp;er.setAnimationLoop(R0),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(M){Ru=M,dt.setAnimationLoop(M),M===null?er.stop():er.start()},dt.addEventListener("sessionstart",Xd),dt.addEventListener("sessionend",qd),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(M,D);let Y=dt.enabled===!0&&dt.isPresenting===!0,H=L!==null&&(at===null||Y)&&L.begin(C,at);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(D),D=dt.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,D,at),S=X.get(M,w.length),S.init(D),S.state.textureUnits=lt.getTextureUnits(),w.push(S),Ie.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ye.setFromArrayCamera(D):Qt.setFromProjectionMatrix(Ie,Qn,D.reversedDepth),Ln=this.localClippingEnabled,Fe=Q.init(this.clippingPlanes,Ln),R=ct.get(M,x.length),R.init(),x.push(R),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&Cu(It,D,-1/0,C.sortObjects)}Cu(M,D,0,C.sortObjects),R.finish(),O!==null&&O.updateLights(S.state.lightsArray),C.sortObjects===!0&&R.sort(qt,Ue),Wn=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Wn&&vt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&Q.beginShadows();let V=S.state.shadowsArray;if(gt.render(V,M,D),Fe===!0&&Q.endShadows(),(H&&L.hasRenderPass())===!1){let It=R.opaque,Mt=R.transmissive;if(S.setupLights(),D.isArrayCamera){let Rt=D.cameras;if(Mt.length>0)for(let Ot=0,Ht=Rt.length;Ot<Ht;Ot++){let ue=Rt[Ot];Zd(It,Mt,M,ue)}Wn&&vt.render(M);for(let Ot=0,Ht=Rt.length;Ot<Ht;Ot++){let ue=Rt[Ot];Yd(R,M,ue,ue.viewport)}}else Mt.length>0&&Zd(It,Mt,M,D),Wn&&vt.render(M),Yd(R,M,D)}at!==null&&W===0&&(lt.updateMultisampleRenderTarget(at),lt.updateRenderTargetMipmap(at)),H&&L.end(C),M.isScene===!0&&M.onAfterRender(C,M,D),mt.resetDefaultState(),J=-1,q=null,w.pop(),w.length>0?(S=w[w.length-1],lt.setTextureUnits(S.state.textureUnits),Fe===!0&&Q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,O!==null&&O.renderEnd()};function Cu(M,D,Y,H){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let It=D.isArrayCamera?Ye:Qt;if(!M.frustumCulled||M.intersectsFrustum(It)){H&&Ze.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ie);let Mt=rt.update(M),Rt=M.material;Rt.visible&&R.push(M,Mt,Rt,Y,Ze.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let It=D.isArrayCamera?Ye:Qt;if(!M.frustumCulled||M.intersectsFrustum(It)){let Mt=rt.update(M),Rt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ze.copy(M.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ze.copy(Mt.boundingSphere.center)),Ze.applyMatrix4(M.matrixWorld).applyMatrix4(Ie)),Array.isArray(Rt)){let Ot=Mt.groups;for(let Ht=0,ue=Ot.length;Ht<ue;Ht++){let Lt=Ot[Ht],le=Rt[Lt.materialIndex];le&&le.visible&&R.push(M,Mt,le,Y,Ze.z,Lt,D)}}else Rt.visible&&R.push(M,Mt,Rt,Y,Ze.z,null,D)}}}let yt=M.children;for(let It=0,Mt=yt.length;It<Mt;It++)Cu(yt[It],D,Y,H)}function Yd(M,D,Y,H){let{opaque:V,transmissive:yt,transparent:It}=M;S.setupLightsView(Y),Fe===!0&&Q.setGlobalState(C.clippingPlanes,Y),H&&F.viewport(Et.copy(H)),V.length>0&&qo(V,D,Y),yt.length>0&&qo(yt,D,Y),It.length>0&&qo(It,D,Y),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Zd(M,D,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Lt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new wn(1,1,{generateMipmaps:!0,type:Lt?Jn:Un,minFilter:fr,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let yt=S.state.transmissionRenderTarget[H.id],It=H.viewport||Et;yt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let Mt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor(it),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),Wn&&vt.render(Y);let Ht=C.toneMapping;C.toneMapping=Oi;let ue=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Fe===!0&&Q.setGlobalState(C.clippingPlanes,H),qo(M,Y,H),lt.updateMultisampleRenderTarget(yt),lt.updateRenderTargetMipmap(yt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let le=0,ze=D.length;le<ze;le++){let Pe=D[le],{object:Te,geometry:hn,material:Pt,group:vn}=Pe;if(Pt.side===tn&&Te.layers.test(H.layers)){let _e=Pt.side;Pt.side=An,Pt.needsUpdate=!0,Jd(Te,Y,H,hn,Pt,vn),Pt.side=_e,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(lt.updateMultisampleRenderTarget(yt),lt.updateRenderTargetMipmap(yt))}C.setRenderTarget(Mt,Rt,Ot),C.setClearColor(it,St),ue!==void 0&&(H.viewport=ue),C.toneMapping=Ht}function qo(M,D,Y){let H=D.isScene===!0?D.overrideMaterial:null;for(let V=0,yt=M.length;V<yt;V++){let It=M[V],{object:Mt,geometry:Rt,group:Ot}=It,Ht=It.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),Mt.layers.test(Y.layers)&&Jd(Mt,D,Y,Rt,Ht,Ot)}}function Jd(M,D,Y,H,V,yt){O!==null&&V.isNodeMaterial&&O.setObject(M,V),M.onBeforeRender(C,D,Y,H,V,yt),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(C,D,Y,H,M,yt),V.transparent===!0&&V.side===tn&&V.forceSinglePass===!1?(V.side=An,V.needsUpdate=!0,C.renderBufferDirect(Y,D,H,V,M,yt),V.side=Os,V.needsUpdate=!0,C.renderBufferDirect(Y,D,H,V,M,yt),V.side=tn):C.renderBufferDirect(Y,D,H,V,M,yt),M.onAfterRender(C,D,Y,H,V,yt)}function $d(M){let D=0;for(let Y of M)Y.texture!==null&&D++;return D}function Da(M,D,Y){D.isScene!==!0&&(D=Dn);let H=ht.get(M),V=S.state.lights,yt=S.state.shadowsArray,It=V.state.version,Mt=K.getParameters(M,V.state,yt,D,Y,S.state.lightProbeGridArray),Rt=K.getProgramCacheKey(Mt),Ot=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=T.get(M.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Ot===void 0&&(M.addEventListener("dispose",ne),Ot=new Map,H.programs=Ot,H.programVariants=new Map);let ue=Ot.get(Rt);if(ue!==void 0){if(H.currentProgram===ue&&H.lightsStateVersion===It)return jd(M,Mt),ue}else Mt.uniforms=K.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,Y,Mt),M.onBeforeCompile(Mt,C),ue=K.acquireProgram(Mt,Rt),Ot.set(Rt,ue),H.uniforms=Mt.uniforms;let Lt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),jd(M,Mt),H.needsLights=L0(M),H.lightsStateVersion=It,H.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=$d(S.state.lightProbeGridArray),H.currentProgram=ue,H.uniformsList=null,ue}function C0(M,D,Y,H,V){let yt=ht.get(M),It=yt.currentProgram.id+","+H+","+V,Mt=yt.programVariants.get(It);return Mt===void 0?(Mt=Da(M,D,Y),yt.programVariants.set(It,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=V),Mt}function Kd(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=da.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function jd(M,D){let Y=ht.get(M);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function I0(M,D,Y,H,V){D.isScene!==!0&&(D=Dn),lt.resetTextureUnits();let yt=D.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,Mt=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:he.workingColorSpace,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ot=T.get(H.envMap||It,Rt),Ht=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ue=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,ze=!!Y.morphAttributes.color,Pe=Oi;H.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Pe=C.toneMapping);let Te=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,hn=Te!==void 0?Te.length:0,Pt=ht.get(H),vn=S.state.lights;if(Fe===!0&&(Ln===!0||M!==q)){let De=M===q&&H.id===J;Q.setState(H,M,De)}let _e=!1,nr=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==vn.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Ot||H.fog===!0&&Pt.fog!==yt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==Ht||Pt.vertexTangents!==ue||Pt.morphTargets!==Lt||Pt.morphNormals!==le||Pt.morphColors!==ze||Pt.morphTargetsCount!==hn||Pt.numLightProbeGrids!==$d(S.state.lightProbeGridArray)?_e=!0:(Pt.outputColorSpace!==Mt||Pt.toneMapping!==Pe)&&(nr=!0):(_e=!0,Pt.__version=H.version);let dn=Pt.currentProgram;(_e===!0||nr===!0)&&(dn=nr===!0?C0(H,D,V,Mt,Pe):Da(H,D,V),O&&H.isNodeMaterial&&O.onUpdateProgram(H,dn,Pt));let Yo=!1,ws=!1,ir=!1,ge=dn.getUniforms(),je=Pt.uniforms;if(F.useProgram(dn.program)&&(Yo=!0,ws=!0,ir=!0),H.id!==J&&(J=H.id,ws=!0),Yo||q!==M){F.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ge.setValue(E,"projectionMatrix",M.projectionMatrix),ge.setValue(E,"viewMatrix",M.matrixWorldInverse);let Je=ge.map.cameraPosition;Je!==void 0&&Je.setValue(E,Vn.setFromMatrixPosition(M.matrixWorld)),st.logarithmicDepthBuffer&&ge.setValue(E,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(E,"isOrthographic",M.isOrthographicCamera===!0),q!==M&&(q=M,ws=!0,ir=!0)}if(Pt.needsLights&&(vn.state.sunShadowMap.length>0&&ge.setValue(E,"sunShadowMap",vn.state.sunShadowMap,lt),vn.state.directionalShadowMap.length>0&&ge.setValue(E,"directionalShadowMap",vn.state.directionalShadowMap,lt),vn.state.spotShadowMap.length>0&&ge.setValue(E,"spotShadowMap",vn.state.spotShadowMap,lt),vn.state.pointShadowMap.length>0&&ge.setValue(E,"pointShadowMap",vn.state.pointShadowMap,lt)),V.isSkinnedMesh){ge.setOptional(E,V,"bindMatrix"),ge.setOptional(E,V,"bindMatrixInverse");let De=V.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ge.setValue(E,"boneTexture",De.boneTexture,lt))}V.isBatchedMesh&&(ge.setOptional(E,V,"batchingTexture"),ge.setValue(E,"batchingTexture",V._matricesTexture,lt),ge.setOptional(E,V,"batchingIdTexture"),ge.setValue(E,"batchingIdTexture",V._indirectTexture,lt),ge.setOptional(E,V,"batchingColorTexture"),V._colorsTexture!==null&&ge.setValue(E,"batchingColorTexture",V._colorsTexture,lt));let ui=Y.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&I.update(V,Y,dn),(ws||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,ge.setValue(E,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(je.envMapIntensity.value=D.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=c1()),ws){if(ge.setValue(E,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&P0(je,ir),yt&&H.fog===!0&&ut.refreshFogUniforms(je,yt),ut.refreshMaterialUniforms(je,H,bt,Nt,S.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let De=b,Je=0;for(let Ri of S.state.lightProbeGridArray)Ri.texture!==null&&(De.textures[Je]=Ri.texture,De.min[Je]=Ri.boundingBox.min,De.max[Je]=Ri.boundingBox.max,De.resolution[Je]=Ri.resolution,De.intensity[Je]=Ri.intensity,Je++);for(let Ri in De)De[Ri].length=Je;je.probesSH.value=De.textures,je.probesMin.value=De.min,je.probesMax.value=De.max,je.probesResolution.value=De.resolution,je.probesIntensity.value=De.intensity}da.upload(E,Kd(Pt),je,lt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(da.upload(E,Kd(Pt),je,lt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(E,"center",V.center),ge.setValue(E,"modelViewMatrix",V.modelViewMatrix),ge.setValue(E,"normalMatrix",V.normalMatrix),ge.setValue(E,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let De=H.uniformsGroups;for(let Je=0,Ri=De.length;Je<Ri;Je++){let tf=De[Je];_t.update(tf,dn),_t.bind(tf,dn)}}return dn}function P0(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function L0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(M,D,Y){let H=ht.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ht.get(M.texture).__webglTexture=D,ht.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let Y=ht.get(M);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,Y=0){at=M,Z=D,W=Y;let H=null,V=!1,yt=!1;if(M){let Mt=ht.get(M);if(Mt.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(E.FRAMEBUFFER,Mt.__webglFramebuffer),Et.copy(M.viewport),wt.copy(M.scissor),Gt=M.scissorTest,F.viewport(Et),F.scissor(wt),F.setScissorTest(Gt),J=-1;return}else if(Mt.__webglFramebuffer===void 0)lt.setupRenderTarget(M);else if(Mt.__hasExternalTextures)lt.rebindTextures(M,ht.get(M.texture).__webglTexture,ht.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(Mt.__boundDepthTexture!==Ht){if(Ht!==null&&ht.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(M)}}let Rt=M.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let Ot=ht.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?H=Ot[D][Y]:H=Ot[D],V=!0):M.samples>0&&lt.useMultisampledRTT(M)===!1?H=ht.get(M).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[Y]:H=Ot,Et.copy(M.viewport),wt.copy(M.scissor),Gt=M.scissorTest}else Et.copy(Ft).multiplyScalar(bt).round(),wt.copy(ce).multiplyScalar(bt).round(),Gt=Ee;if(Y!==0&&(H=P),F.bindFramebuffer(E.FRAMEBUFFER,H)&&F.drawBuffers(M,H),F.viewport(Et),F.scissor(wt),F.setScissorTest(Gt),V){let Mt=ht.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+D,Mt.__webglTexture,Y)}else if(yt){let Mt=D;for(let Rt=0;Rt<M.textures.length;Rt++){let Ot=ht.get(M.textures[Rt]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Rt,Ot.__webglTexture,Y,Mt)}}else if(M!==null&&Y!==0){let Mt=ht.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Mt.__webglTexture,Y)}J=-1};function Qd(M){let D=ht.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=st.textureFormatReadable(M.format),D.__typeReadable=st.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,Y,H,V,yt,It,Mt=0){if(!(M&&M.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&It!==void 0&&(Rt=Rt[It]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Ot=F.getBoundFramebuffer(E.READ_FRAMEBUFFER);F.bindFramebuffer(E.READ_FRAMEBUFFER,Rt);try{let Ht=M.textures[Mt],ue=Ht.format,Lt=Ht.type;M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Mt);let le=Qd(Ht);if(le.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-H&&Y>=0&&Y<=M.height-V&&E.readPixels(D,Y,H,V,pt.convert(ue),pt.convert(Lt),yt)}finally{F.bindFramebuffer(E.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(M,D,Y,H,V,yt,It,Mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&It!==void 0&&(Rt=Rt[It]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(D>=0&&D<=M.width-H&&Y>=0&&Y<=M.height-V){let Ot=F.getBoundFramebuffer(E.READ_FRAMEBUFFER);F.bindFramebuffer(E.READ_FRAMEBUFFER,Rt);let Ht=M.textures[Mt],ue=Ht.format,Lt=Ht.type;M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Mt);let le=Qd(Ht);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,ze),E.bufferData(E.PIXEL_PACK_BUFFER,yt.byteLength,E.STREAM_READ),E.readPixels(D,Y,H,V,pt.convert(ue),pt.convert(Lt),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(E.READ_FRAMEBUFFER,Ot);let Pe=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await fp(E,Pe,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,ze),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,yt),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(ze),E.deleteSync(Pe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,Y=0){let H=Math.pow(2,-Y),V=Math.floor(M.image.width*H),yt=Math.floor(M.image.height*H),It=D!==null?D.x:0,Mt=D!==null?D.y:0;lt.setTexture2D(M,0),F.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,Y,0,0,It,Mt,V,yt),F.unbindTexture()},this.copyTextureToTexture=function(M,D,Y=null,H=null,V=0,yt=0){let It,Mt,Rt,Ot,Ht,ue,Lt,le,ze,Pe=M.isCompressedTexture?M.mipmaps[yt]:M.image;if(Y!==null)It=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Ht=Y.min.y,ue=Y.isBox3?Y.min.z:0;else{let ge=Math.pow(2,-V);It=Math.floor(M.width*ge),Mt=Math.floor(M.height*ge),M.isDataArrayTexture?Rt=Pe.depth:M.isData3DTexture?Rt=Math.floor(Pe.depth*ge):Rt=1,Ot=0,Ht=0,ue=0}H!==null?(Lt=H.x,le=H.y,ze=H.z):(Lt=0,le=0,ze=0);let Te=pt.convert(D.format),hn=pt.convert(D.type),Pt;D.isData3DTexture?(lt.setTexture3D(D,0),Pt=E.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(lt.setTexture2DArray(D,0),Pt=E.TEXTURE_2D_ARRAY):(lt.setTexture2D(D,0),Pt=E.TEXTURE_2D),F.activeTexture(E.TEXTURE0),F.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(E.UNPACK_ALIGNMENT,D.unpackAlignment);let vn=F.getParameter(E.UNPACK_ROW_LENGTH),_e=F.getParameter(E.UNPACK_IMAGE_HEIGHT),nr=F.getParameter(E.UNPACK_SKIP_PIXELS),dn=F.getParameter(E.UNPACK_SKIP_ROWS),Yo=F.getParameter(E.UNPACK_SKIP_IMAGES);F.pixelStorei(E.UNPACK_ROW_LENGTH,Pe.width),F.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Pe.height),F.pixelStorei(E.UNPACK_SKIP_PIXELS,Ot),F.pixelStorei(E.UNPACK_SKIP_ROWS,Ht),F.pixelStorei(E.UNPACK_SKIP_IMAGES,ue);let ws=M.isDataArrayTexture||M.isData3DTexture,ir=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let ge=ht.get(M),je=ht.get(D),ui=ht.get(ge.__renderTarget),De=ht.get(je.__renderTarget);F.bindFramebuffer(E.READ_FRAMEBUFFER,ui.__webglFramebuffer),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Je=0;Je<Rt;Je++)ws&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ht.get(M).__webglTexture,V,ue+Je),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ht.get(D).__webglTexture,yt,ze+Je)),E.blitFramebuffer(Ot,Ht,Ot+It,Ht+Mt,Lt,le,Lt+It,le+Mt,E.DEPTH_BUFFER_BIT,E.NEAREST);F.bindFramebuffer(E.READ_FRAMEBUFFER,null),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||ht.has(M)){let ge=ht.get(M),je=ht.get(D);F.bindFramebuffer(E.READ_FRAMEBUFFER,B),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,k);for(let ui=0;ui<Rt;ui++)ws?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ge.__webglTexture,V,ue+ui):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ge.__webglTexture,V),ir?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,je.__webglTexture,yt,ze+ui):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,je.__webglTexture,yt),V!==0?E.blitFramebuffer(Ot,Ht,Ot+It,Ht+Mt,Lt,le,Lt+It,le+Mt,E.COLOR_BUFFER_BIT,E.NEAREST):ir?E.copyTexSubImage3D(Pt,yt,Lt,le,ze+ui,Ot,Ht,It,Mt):E.copyTexSubImage2D(Pt,yt,Lt,le,Ot,Ht,It,Mt);F.bindFramebuffer(E.READ_FRAMEBUFFER,null),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ir?M.isDataTexture||M.isData3DTexture?E.texSubImage3D(Pt,yt,Lt,le,ze,It,Mt,Rt,Te,hn,Pe.data):D.isCompressedArrayTexture?E.compressedTexSubImage3D(Pt,yt,Lt,le,ze,Pe.width,Pe.height,Rt,Te,Pe.data):E.texSubImage3D(Pt,yt,Lt,le,ze,It,Mt,Rt,Te,hn,Pe):M.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,yt,Lt,le,It,Mt,Te,hn,Pe.data):M.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,yt,Lt,le,Pe.width,Pe.height,Te,Pe.data):E.texSubImage2D(E.TEXTURE_2D,yt,Lt,le,It,Mt,Te,hn,Pe);F.pixelStorei(E.UNPACK_ROW_LENGTH,vn),F.pixelStorei(E.UNPACK_IMAGE_HEIGHT,_e),F.pixelStorei(E.UNPACK_SKIP_PIXELS,nr),F.pixelStorei(E.UNPACK_SKIP_ROWS,dn),F.pixelStorei(E.UNPACK_SKIP_IMAGES,Yo),yt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&E.generateMipmap(Pt),F.unbindTexture()},this.initRenderTarget=function(M){ht.get(M).__webglFramebuffer===void 0&&lt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?lt.setTextureCube(M,0):M.isData3DTexture?lt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?lt.setTexture2DArray(M,0):lt.setTexture2D(M,0),F.unbindTexture()},this.resetState=function(){Z=0,W=0,at=null,F.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}};var jh={cutter:{slot:"weapon",atk:2,rate:.42,range:1.7,mult:.75,sk:[{n:"Slash",kind:"nova",cd:2.5,r:1.5,dmg:18},{n:"Dash Cut",kind:"dash",cd:7,range:3.5,dmg:18,slow:1.5}],ult:{n:"Flurry",kind:"nova",cd:30,r:2,dmg:110}},pipe:{slot:"weapon",atk:2,rate:.6,range:1.9,mult:1,sk:[{n:"Swing",kind:"nova",cd:3,r:1.7,dmg:20},{n:"Step",kind:"dash",cd:8,range:3,dmg:12,slow:2}],ult:{n:"Smash",kind:"nova",cd:32,r:2.8,dmg:90,stun:1}},pistol:{slot:"weapon",gun:12,atk:2,rate:.55,range:5,mult:.8,sk:[{n:"Quick Shot",kind:"line",cd:3,range:6,dmg:22,slow:1.2},{n:"Blast",kind:"nova",cd:7,r:1.7,dmg:24,stun:.4}],ult:{n:"Full Clip",kind:"line",cd:30,range:8,dmg:100}},bow:{slot:"weapon",gun:8,atk:2,rate:.85,range:6.5,mult:1.35,sk:[{n:"Pierce",kind:"line",cd:5,range:8,dmg:30},{n:"Pin",kind:"line",cd:9,range:7,dmg:10,slow:3}],ult:{n:"Nail Rain",kind:"area",cd:34,range:7,r:3,dmg:100}},rod:{slot:"weapon",atk:2,rate:.7,range:3,mult:1,sk:[{n:"Zap",kind:"area",cd:5,range:4.5,r:1.3,dmg:22,stun:.4},{n:"Static",kind:"nova",cd:10,r:2.6,dmg:10,slow:3}],ult:{n:"Surge",kind:"nova",cd:40,r:3.5,dmg:70,stun:2}},hook:{slot:"weapon",atk:2,rate:.65,range:3,mult:1.05,sk:[{n:"Yank",kind:"nova",cd:9,r:3.5,dmg:12,pull:1},{n:"Spin",kind:"nova",cd:4,r:1.8,dmg:24}],ult:{n:"Reel In",kind:"nova",cd:35,r:5,dmg:80,pull:1,stun:1}}},te=28;var Qh=[{id:"punk",n:"Horned punk",hp:120,dmg:15,sp:2.6,reach:1.3},{id:"crusher",n:"Crusher loader",hp:800,dmg:26,sp:1.5,reach:1.4},{id:"scavenger",n:"Junk scavenger",hp:110,dmg:11,sp:2.3,reach:1.2},{id:"riot",n:"Riot guard",hp:150,dmg:15,sp:2.1,reach:1.3},{id:"diver",n:"Dock diver",hp:170,dmg:16,sp:1.7,reach:1.8},{id:"cultist",n:"Pipe cultist",hp:120,dmg:13,sp:2,reach:1.3},{id:"stalker",n:"Masked stalker",hp:95,dmg:14,sp:3.2,reach:1.2},{id:"bearer",n:"Lantern bearer",hp:120,dmg:12,sp:2,reach:1.5},{id:"seller",n:"Crooked seller",hp:110,dmg:10,sp:2,reach:4.6},{id:"monk",n:"Shrine monk",hp:140,dmg:14,sp:2.2,reach:1.7},{id:"footman",n:"Chrome footman",hp:160,dmg:17,sp:2.2,reach:1.4},{id:"maiden",n:"Masked maiden",hp:95,dmg:11,sp:2.3,reach:4.8},{id:"guard_s",n:"Shock guard",hp:150,dmg:16,sp:2.2,reach:1.4},{id:"rifle",n:"Rifle android",hp:100,dmg:13,sp:1.8,reach:5},{id:"crawler",n:"Core crawler",hp:90,dmg:11,sp:2.8,reach:1.1},{id:"sawchief",n:"Saw-arm chief",hp:600,dmg:24,sp:2.6,reach:1.3},{id:"twin",n:"Twin-blade assassin",hp:420,dmg:24,sp:3.3,reach:1.3},{id:"lord",n:"Crowned blade lord",hp:850,dmg:34,sp:1.9,reach:1.6},{id:"captain",n:"Shield captain",hp:700,dmg:24,sp:1.7,reach:1.4},{id:"sniper",n:"Sniper",hp:420,dmg:55,sp:1.4,reach:6.5},{id:"handler",n:"K9 handler",hp:550,dmg:18,sp:2.1,reach:1.5},{id:"priest",n:"Junk priest",hp:500,dmg:16,sp:1.8,reach:1.5},{id:"van",n:"Armoured van bot",hp:900,dmg:22,sp:1.6,reach:1.5},{id:"giant",n:"Scrap giant",hp:850,dmg:28,sp:1.3,reach:4.6},{id:"knight",n:"Shield knight",hp:720,dmg:30,sp:1.3,reach:1.6},{id:"mech",n:"Cannon mech",hp:600,dmg:26,sp:1.2,reach:5},{id:"oni",n:"Neon Oni",hp:1600,dmg:18,sp:2.1,reach:2.1},{id:"shogun",n:"Chrome Shogun",hp:2300,dmg:18,sp:1.5,reach:2.1},{id:"vendor",n:"Vendor Mech",hp:1800,dmg:18,sp:1.3,reach:2.1},{id:"warden",n:"Block Warden",hp:1800,dmg:18,sp:1.2,reach:2.1},{id:"titan",n:"Harbor Titan",hp:2e3,dmg:18,sp:1.1,reach:2.1},{id:"komainu",n:"Stone Komainu",hp:1800,dmg:18,sp:1.9,reach:2.1},{id:"widow",n:"Wire Widow",hp:1600,dmg:18,sp:1.8,reach:2.1},{id:"leviathan",n:"Rust Leviathan",hp:2100,dmg:18,sp:1,reach:2.1},{id:"lantern",n:"Lantern Tyrant",hp:1700,dmg:18,sp:1.4,reach:2.1},{id:"fox",n:"Paper Fox",hp:1500,dmg:18,sp:2.4,reach:2.1},{id:"sentinel",n:"Core Sentinel",hp:2100,dmg:18,sp:1.1,reach:2.1}],On=null,vo=!0;try{vo=localStorage.getItem("nrsound")!=="off"}catch{}function td(){if(vo)try{if(!On){navigator.audioSession&&(navigator.audioSession.type="ambient");let e=new(window.AudioContext||window.webkitAudioContext);On=u1(e)}On.C.state!=="running"&&On.C.resume()}catch{}}function u1(e){let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=6,t.attack.value=.002,t.release.value=.12;let n=e.createGain();n.gain.value=1.3,t.connect(n),n.connect(e.destination);let i=e.createBuffer(1,e.sampleRate*.5|0,e.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;return{C:e,out:t,noise:i,last:{}}}function Oe(e,t,n,i,s,r,a){let o=e.C.createOscillator(),l=e.C.createGain();o.type=n,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+r),l.gain.setValueAtTime(a,t),l.gain.exponentialRampToValueAtTime(.001,t+r),o.connect(l),l.connect(e.out),o.start(t),o.stop(t+r+.02)}function an(e,t,n,i,s,r,a,o=1){let l=e.C.createBufferSource(),c=e.C.createBiquadFilter(),u=e.C.createGain();l.buffer=e.noise,c.type=n,c.Q.value=o,c.frequency.setValueAtTime(i,t),c.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+r),u.gain.setValueAtTime(a,t),u.gain.exponentialRampToValueAtTime(.001,t+r),l.connect(c),c.connect(u),u.connect(e.out),l.start(t,Math.random()*.2),l.stop(t+r+.02)}var yo={charge:(e,t)=>{Oe(e,t,"sawtooth",70,240,.9,.22),Oe(e,t,"sine",45,120,1,.5)},swing:(e,t,n)=>an(e,t,"bandpass",700*n,2400*n,.12,1.5,.8),swingBig:(e,t,n)=>an(e,t,"bandpass",350*n,1700*n,.18,1.9,.7),hit:(e,t,n)=>{Oe(e,t,"sine",190*n,55,.11,.9),an(e,t,"lowpass",2600*n,300,.07,.7),an(e,t,"highpass",3e3,5e3,.025,.35)},hitBig:(e,t,n)=>{Oe(e,t,"sine",150*n,34,.24,1.1),Oe(e,t,"triangle",90*n,40,.12,.6),an(e,t,"lowpass",3600*n,200,.14,.95),an(e,t,"highpass",2500,6e3,.04,.5)},metal:(e,t,n)=>{Oe(e,t,"square",540*n,430*n,.1,.1),Oe(e,t,"triangle",1310*n,1180*n,.16,.16),Oe(e,t,"sine",170*n,60,.09,.7),an(e,t,"highpass",3500,6500,.05,.4)},down:(e,t,n)=>{Oe(e,t,"sine",120*n,30,.34,1),an(e,t,"lowpass",1800,120,.26,.7),an(e,t+.16,"lowpass",700,120,.12,.55)},boom:(e,t)=>{Oe(e,t,"sine",100,24,.5,1.2),an(e,t,"lowpass",4200,90,.42,1)},gun:(e,t,n)=>{an(e,t,"lowpass",5200*n,400,.09,.8),Oe(e,t,"square",320*n,70,.06,.25)},zap:(e,t,n)=>{Oe(e,t,"sawtooth",900*n,180,.12,.3),an(e,t,"bandpass",3200,900,.09,.25,2)},hurt:(e,t,n)=>{Oe(e,t,"sine",130*n,42,.17,.9),an(e,t,"lowpass",900,150,.12,.6)},miss:(e,t,n)=>an(e,t,"bandpass",1800*n,900,.09,1.3,.9),grab:(e,t)=>{Oe(e,t,"triangle",620,640,.06,.18),Oe(e,t+.06,"triangle",930,960,.09,.18)},heal:(e,t)=>{Oe(e,t,"sine",420,440,.18,.2),Oe(e,t+.09,"sine",630,660,.26,.2)}};function tm(e,t=.03){if(!vo||!On||On.C.state!=="running")return;let n=On.C.currentTime;n-(On.last[e]||-9)<t||(On.last[e]=n,yo[e](On,n,.92+Math.random()*.16))}for(let e of["pointerdown","touchend","keydown"])addEventListener(e,td,!0);document.addEventListener("visibilitychange",()=>{On&&(document.hidden?On.C.suspend():td())});yo.thud=(e,t,n)=>{Oe(e,t,"sine",78*n,26,.42,1.3),Oe(e,t,"triangle",52*n,30,.3,.8),an(e,t,"lowpass",520,70,.3,.9)};yo.crack=(e,t,n)=>{an(e,t,"highpass",1800*n,5200,.05,1.1),Oe(e,t,"square",210*n,48,.09,.45),Oe(e,t+.02,"sine",62*n,24,.3,1.2)};yo.warn=(e,t)=>{Oe(e,t,"sawtooth",190,420,.5,.16),Oe(e,t+.5,"square",520,500,.12,.12)};yo.charge=(e,t)=>{Oe(e,t,"sawtooth",70,620,.55,.22),an(e,t,"bandpass",300,3600,.55,.9,1.2)};var Mo=()=>vo,em=e=>{vo=e,e?td():On&&On.C.suspend()};var h1=["master","effects","ambience","music","interface"],d1={street:{len:.35,wet:.55},"card room":{len:.18,wet:1.8},warehouse:{len:1.8,wet:.85},"open harbor":{len:1.1,wet:.35},subway:{len:2.4,wet:1}},f1=16;function nm(e,t,n=[]){let i=t.x-e.x,s=t.y-e.y,r=Math.hypot(i,s),a=n.some(c=>p1(e,t,c)),o=r>30?0:1/(1+(r/7)**2),l=Math.max(900,18e3*Math.exp(-r/11));return a&&(o*=.45,l=Math.min(l,650)),{d:r,wall:a,gain:o,cut:l,pan:Math.max(-1,Math.min(1,i/9))*.85}}function p1(e,t,n){let i=0,s=1,r=t.x-e.x,a=t.y-e.y;for(let[o,l]of[[-r,e.x-n.x],[r,n.x+n.w-e.x],[-a,e.y-n.y],[a,n.y+n.h-e.y]]){if(o===0){if(l<0)return!1;continue}let c=l/o;if(o<0){if(c>s)return!1;c>i&&(i=c)}else{if(c<i)return!1;c<s&&(s=c)}}return!0}function im(){let e=new(window.AudioContext||window.webkitAudioContext),t=e.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=4,t.ratio.value=12,t.attack.value=.002,t.release.value=.14;let n=e.createGain();n.gain.value=.7,t.connect(n),n.connect(e.destination);let i={};i.master=e.createGain(),i.master.connect(t);for(let f of h1.slice(1))i[f]=e.createGain(),i[f].connect(i.master);let s={};for(let f of["ambience","music"])s[f]=e.createGain(),i[f].disconnect(),i[f].connect(s[f]),s[f].connect(i.master);let r=e.createConvolver(),a=e.createGain();r.connect(a),a.connect(i.effects);let o=0;function l(f){let p=()=>{let{len:v,wet:g}=d1[f],m=e.sampleRate*v|0,_=e.createBuffer(2,m,e.sampleRate);for(let A=0;A<2;A++){let b=_.getChannelData(A);for(let R=0;R<m;R++)b[R]=(Math.random()*2-1)*(1-R/m)**3}r.buffer=_,a.gain.setTargetAtTime(g,e.currentTime,.02)};clearTimeout(o),r.buffer?(a.gain.setTargetAtTime(0,e.currentTime,.012),o=setTimeout(p,70)):p()}l("street");let c=[],u={};function h(f=.3,p=.5){let v=e.currentTime;for(let g of Object.values(s))g.gain.cancelScheduledValues(v),g.gain.setTargetAtTime(f,v,.02),g.gain.setTargetAtTime(1,v+p,.3)}function d(f,p,{bus:v="effects",priority:g=1,at:m=null,vol:_=1,ducks:A=!1,rate:b=1,delay:R=0}={}){if(m&&m.gain<=.01)return!1;if(e.state!=="running"){let O=performance.now();return m||e.resume().then(()=>{e.state==="running"&&performance.now()-O<250&&d(f,p,{bus:v,priority:g,at:m,vol:_,ducks:A,rate:b,delay:R})}),!1}if(c.length>=f1){let O=c.reduce((P,B)=>B.priority<P.priority?B:P);if(O.priority>g)return!1;O.stop()}let S=Math.random()*p.length|0;p.length>1&&S===u[f]&&(S=(S+1)%p.length),u[f]=S;let x=e.createBufferSource(),w=e.createGain(),L=e.currentTime;x.buffer=p[S],x.playbackRate.value=b*(.96+Math.random()*.08),w.gain.value=_*(.9+Math.random()*.2)*(m?m.gain:1);let C=x;if(m){let O=e.createBiquadFilter();if(O.type="lowpass",O.frequency.value=m.cut,C.connect(O),C=O,e.createStereoPanner){let P=e.createStereoPanner();P.pan.value=m.pan,C.connect(P),C=P}}C.connect(w),w.connect(i[v]),v==="effects"&&w.connect(r);let N={priority:g,stop(){c=c.filter(O=>O!==N),w.gain.setTargetAtTime(0,e.currentTime,.008),x.stop(e.currentTime+.04)}};return c.push(N),x.onended=()=>{c=c.filter(O=>O!==N),w.disconnect()},x.start(L+R),A&&h(),N}return{C:e,bus:i,play:d,room:l,duck:h,stopAll(){for(let f of[...c])f.stop()},count:()=>c.length,volume(f,p){i[f].gain.setTargetAtTime(p,e.currentTime,.03)},wake(){try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}e.state!=="running"&&e.resume()}}}var We=null,ma=null,ei=null,rm={},_r={},ed={},m1={"junk-wind-slam":6,"junk-wind-charge":6,"crusher-wind":5,"punk-wind":5,"junk-enter":5,"junk-slam":5,"junk-phase":5,hurt:4,down:6,boom:4,"ult-end":4,fuse:4,loot:3,cut:3,cutm:3,cutbig:3},g1={"punk-step":.6,"crusher-step":.8,ring:.7},x1=["boom","ult-end","junk-slam","junk-enter","junk-phase"];async function sm(){for(let[e,t]of Object.entries(rm))_r[e]||(_r[e]=(await Promise.all(t.map(n=>n.byteLength?new Promise(i=>We.C.decodeAudioData(n,i,()=>i(null))):null))).filter(Boolean))}function nd(){ei||!_r.ambience?.length||!ma().loud||(ei=We.C.createBufferSource(),ei.buffer=_r.ambience[0],ei.loop=!0,ei.loopStart=.06,ei.loopEnd=ei.buffer.duration-.06,ei.connect(We.bus.ambience),ei.start())}function am(){We?.stopAll()}async function om(e){ma=e;let t={},n=(r,a)=>fetch(r,a).then(o=>o.ok?o:Promise.reject()),i=async()=>{try{t=await(await n("sounds/fight/list.json",{cache:"no-cache"})).json()}catch{return}await Promise.all(Object.entries(t).map(async([r,a])=>rm[r]=await Promise.all(Array.from({length:a},(o,l)=>n(`sounds/fight/${r}-${l}.mp3?1`).then(c=>c.arrayBuffer()).catch(()=>new ArrayBuffer(0)))))),We&&(await sm(),nd())},s=()=>{ma().loud&&(We||(We=im(),We.volume("ambience",.55),We.room("street"),sm().then(nd)),We.wake(),nd())};addEventListener("pointerdown",s,!0),addEventListener("touchend",s,!0),addEventListener("keydown",s,!0),addEventListener("click",()=>{if(ma().loud)return s();We&&(We.stopAll(),ei&&(ei.stop(),ei=null),We.C.suspend())}),document.addEventListener("visibilitychange",()=>{We&&(document.hidden?We.C.suspend():ma().loud&&We.wake())}),window.soundDbg={played:{},engine:()=>We,bufs:_r},await i()}function lm(e,t,{rate:n=1,delay:i=0,gap:s=.04}={}){if(!We||!_r[e]?.length)return null;let r=We.C.currentTime;if(e in ed&&r-ed[e]<s)return null;let a=null;if(t){let{me:l,T:c,blocked:u}=ma(),h=(t.u-l.u)/c,d=(t.v-l.v)/c;a=nm({x:0,y:0},{x:h-d,y:(h+d)/2});for(let f=1;f<12;f++)if(u(l.u+(t.u-l.u)*f/12,l.v+(t.v-l.v)*f/12)){a.gain*=.45,a.cut=Math.min(a.cut,650);break}}let o=We.play(e,_r[e],{at:a,rate:n,delay:i,priority:m1[e]??1,vol:g1[e]??1,ducks:x1.includes(e)});return o&&(ed[e]=r,window.soundDbg.played[e]=(window.soundDbg.played[e]||0)+1),o||null}function id(e){let{T:t,HAND:n,TAU:i,rnd:s,hdr:r,add:a,live:o,flash:l,glow:c,ring:u,sparks:h,smoke:d,scorch:f,burst:p,streak:v,slashArc:g,strike:m,snd:_,jab:A,after:b,task:R,play:S,look:x,say:w,freeze:L,dim:C,low:N,foes:O,around:P,free:B}=e,k=()=>e.me(),Z=(nt,E,$,et)=>({u:nt+Math.cos(et)*$,v:E+Math.sin(et)*$}),W=(nt,E)=>Math.hypot(nt.u-E.u,nt.v-E.v)/t,at=()=>O.filter(nt=>!nt.dead),J=(nt,E)=>e.api().M.buildings.some($=>nt>$.u0&&nt<$.u1&&E>$.v0&&E<$.v1),q=(nt,E,$,et,st,F,j=0,ht=0,lt=$)=>{let T=new $t(new Tn(E,lt,$),new rn({color:F?r(st,F):st}));return T.position.set(et+E/2,j,ht),nt.add(T),T};function Et(nt){let E=new sn;if(nt==="cutter"&&(q(E,19,3.4,6,"#0b090e"),q(E,17,1.8,7,"#c9c6d4"),q(E,10,.8,13,"#8ffcff",2,1)),nt==="pipe"&&(q(E,30,3.6,3,"#0b090e"),q(E,28,2.4,4,"#8d93a3"),q(E,6,5.4,27,"#0b090e"),q(E,4,4,28,"#b9c0d0"),q(E,7,3,4,"#8a5a3a"),q(E,14,.7,10,"#ffb060",1.6,1.6)),nt==="pistol"&&(q(E,13,4,5,"#0b090e",0,1,0,5),q(E,11,2.6,6,"#6b6f80",0,1.4,0,3),q(E,4,3,7,"#3a2a24",0,-2,0,5),q(E,2,1.6,17,"#ffce78",2.4,1.6)),nt==="bow"&&(q(E,17,3,5,"#3a2a24"),q(E,15,1.4,6,"#c9c6d4",0,1.6),q(E,2.4,20,17,"#0b090e",0,0,0,2.4),q(E,1.4,18,17.5,"#b08050",0,0,0,1.6),q(E,8,.9,16,"#9fe8ff",1.8,1.8)),nt==="rod"&&(q(E,22,3,4,"#0b090e"),q(E,19,1.8,5,"#4a5068"),q(E,6,4.6,24,"#0b090e"),q(E,5,3.4,24.5,"#7fd8ff",2.6),q(E,2,5,17,"#7fd8ff",1.8)),nt==="hook"){for(let $=0;$<4;$++)q(E,3,$%2?3:1.2,6+$*3.4,"#aab0c0",0,0,0,$%2?1.2:3);q(E,7,2.4,20,"#c9c6d4"),q(E,2.4,2.4,25,"#c9c6d4",0,0,4,2.4),q(E,6,2,20,"#ffce78",1.4,0,5)}return E.visible=!1,E}let wt=new Tn(1,1,1),Gt=(nt,E)=>new rn({color:E?r(nt,E):nt,transparent:!0});function it(nt,E,{color:$="#7fd8ff",life:et=.2,width:st=5,ya:F=n,yb:j=n,jit:ht=13}={}){let lt=N()?6:11,T=new Float32Array((lt+1)*6),y=[];for(let ct=0;ct<lt;ct++){let X=ct*2;y.push(X,X+1,X+2,X+1,X+3,X+2)}let U=new sn,rt=[[st,$,1.5],[st*.32,"#ffffff",1.6]].map(([ct,X,Q])=>{let gt=new Ce;gt.setAttribute("position",new Ge(T.slice(),3)),gt.setIndex(y);let vt=new $t(gt,a({color:r(X,Q)}));return vt.frustumCulled=!1,vt.userData.w=ct,U.add(vt),vt}),K=0,ut=ct=>{if(ct>=K){K=ct+.2;let X=E.u-nt.u,Q=E.v-nt.v,gt=Math.hypot(X,Q)||1,vt=-Q/gt,I=X/gt,tt=[];for(let ot=0;ot<=lt;ot++){let pt=ot/lt,mt=ot&&ot<lt?s(-ht,ht):0,_t=ot&&ot<lt?s(-ht,ht)*.6:0;tt.push([nt.u+X*pt+vt*mt,F+(j-F)*pt+_t,nt.v+Q*pt+I*mt])}for(let ot of rt){let pt=ot.geometry.attributes.position,mt=ot.userData.w/2;tt.forEach(([_t,Ut,dt],Kt)=>{pt.setXYZ(Kt*2,_t+vt*mt,Ut+mt*.7,dt+I*mt),pt.setXYZ(Kt*2+1,_t-vt*mt,Ut-mt*.7,dt-I*mt)}),pt.needsUpdate=!0}}for(let X of rt)X.material.opacity=ct<.5?1:(1-ct)*2};ut(0),o(U,et,ut)}let St=(nt,E,$)=>{it({u:nt-40,v:E-40},{u:nt,v:E},{ya:260,yb:4,width:$?11:7,jit:$?24:15,life:$?.32:.22}),u(nt,E,$?46:28,"#bfefff",.25,1.3),c(nt,E,$?90:55,"#4fb8ff",.35,.8),l(nt,E,"#9fdcff",$?22e3:15e3,.22,230),h(nt,E,6,1,0,$?18:9,["#e8fbff","#7fd8ff"],1.1,i),f(nt,E,s(0,i),$?60:34)};function Ct(nt,E=.09,$=.1,et=.14,st="#ffce78"){let F=new sn,j=[];for(let U=0;U<34;U++){let rt=new $t(wt,Gt(U%2?"#aab0c0":"#6b6f80"));F.add(rt),j.push(rt)}let ht=new $t(wt,Gt(st,1.7)),lt=new $t(wt,Gt(st,1.7));F.add(ht,lt);let T=E+$+et,y=U=>{let rt=U*T,K=rt<E?rt/E:rt<E+$?1:1-(rt-E-$)/et,ut=k(),ct=nt(),X=ct.u-ut.u,Q=ct.v-ut.v,gt=Math.hypot(X,Q)*Math.max(0,K),vt=Math.atan2(Q,X),I=Math.min(34,gt/6|0),tt=(1-K)*14;j.forEach((mt,_t)=>{if(mt.visible=_t<I,_t<I){let Ut=(_t+1)/(I+1);mt.position.set(ut.u+Math.cos(vt)*gt*Ut,n-Math.sin(Ut*Math.PI)*tt,ut.v+Math.sin(vt)*gt*Ut),mt.rotation.y=-vt,mt.scale.set(6.5,_t%2?3.6:1.4,_t%2?1.4:3.6)}});let ot=ut.u+Math.cos(vt)*gt,pt=ut.v+Math.sin(vt)*gt;ht.position.set(ot,n,pt),ht.rotation.y=-vt,ht.scale.set(9,3,3),lt.position.set(ot+Math.cos(vt+2.2)*5,n,pt+Math.sin(vt+2.2)*5),lt.rotation.y=-(vt+2.2),lt.scale.set(8,2.4,2.4)};y(0),o(F,T,y)}function Nt(nt,E,$,et,st,F=16){let j=new sn,ht=new $t(wt,Gt("#d8dbe6")),lt=new $t(wt,Gt("#9fe8ff",1.8));return ht.scale.set(F,2,2),lt.scale.set(3,4,4),lt.position.x=F/2,j.add(ht,lt),j.position.set(nt,$,E),j.rotation.order="YZX",j.rotation.y=-et,j.rotation.z=st,j}let bt=(nt,E,$,et=2.4)=>{let st=Nt(nt,E,6,$,-1.1);o(st,et,F=>{for(let j of st.children)j.material.opacity=F<.7?1:(1-F)/.3})},qt=(nt,E,$)=>{let et=new $t(wt,Gt("#ffce78",1.2)),st=$+2+s(-.4,.4),F=s(30,60);et.scale.set(4,2,2);let j=n,ht=s(60,100),lt=nt,T=E,y=0;o(et,.9,U=>{let rt=(U-y)*.9;y=U,ht-=380*rt,j=Math.max(1,j+ht*rt),j>1&&(lt+=Math.cos(st)*F*rt,T+=Math.sin(st)*F*rt,et.rotation.x+=rt*18),et.position.set(lt,j,T),et.material.opacity=U<.7?1:(1-U)/.3})},Ue=(nt,E,$,et)=>{let st=Z(nt,E,22,$);p(st.u,st.v,et?44:28,!0),l(st.u,st.v,"#ffc070",et?2e4:11e3,.12,190),d(st.u,st.v,et?3:1,8,"#8a8490"),qt(nt,E,$),A(-Math.cos($),-Math.sin($),et?7:3.5)};function Ft(nt,E,{speed:$=900,dmg:et,pierce:st,color:F="#ffe2a0",width:j=4,len:ht=34,slow:lt=0,big:T=!0,body:y,onEnd:U}){let rt=k(),K=rt.u+Math.cos(nt)*14,ut=rt.v+Math.sin(nt)*14,ct=new Set,X=0,Q=y?y(K,ut):null;Q&&o(Q,E/$+.05,()=>{let gt=Z(K,ut,X,nt);Q.position.set(gt.u,n,gt.v)}),R(gt=>{let vt=$*gt;for(let tt=0;tt<vt;tt+=6){X+=Math.min(6,vt-tt);let ot=Z(K,ut,X,nt),pt=X>=E||J(ot.u,ot.v);for(let mt of at())if(!ct.has(mt)&&Math.hypot(mt.u-ot.u,mt.v-ot.v)<(mt.heavy?24:15)){ct.add(mt),m(mt,et,T),lt&&(mt.slow=lt),st||(pt=!0);break}if(pt)return v(Z(K,ut,Math.max(0,X-ht*2),nt),ot,F,j,.16,n,1.2),h(ot.u,ot.v,n,-Math.cos(nt),-Math.sin(nt),6,["#fff4dc",F],.8),Q&&(Q.visible=!1),U&&U(ot,ct),!0}let I=Z(K,ut,X,nt);return v(Z(K,ut,Math.max(0,X-ht),nt),I,F,j,.07,n,1.3),!1})}let ce=(nt,E)=>{nt.dead||(nt.stun=Math.max(nt.stun,nt.heavy?E*.5:E),e.unwarn(nt))},Ee=(nt,E=1.1)=>{!nt.dead&&!nt.heavy&&(nt.shove=0,nt.pull=E*t,e.unwarn(nt))};function Qt(nt,E,$,et){for(let st=0;st<(N()?5:9);st++){let F=st/9*i+s(-.3,.3),j=Z(nt,E,$*.55,F);f(j.u,j.v,F,$*s(.7,1.1)),v({u:nt,v:E},Z(nt,E,$*s(.7,1.15),F),et,4,.3,3,1)}for(let st=0;st<(N()?6:16);st++){let F=new $t(wt,Gt(st%3?"#6d6878":"#4a4652")),j=s(0,i),ht=s(40,150),lt=s(2,5);F.scale.set(lt,lt,lt);let T=nt,y=E,U=3,rt=s(90,210),K=0;o(F,.8,ut=>{let ct=(ut-K)*.8;K=ut,rt-=520*ct,U=Math.max(1,U+rt*ct),U>1&&(T+=Math.cos(j)*ht*ct,y+=Math.sin(j)*ht*ct,F.rotation.x+=ct*9,F.rotation.z+=ct*7),F.position.set(T,U,y),F.material.opacity=ut<.6?1:(1-ut)/.4})}u(nt,E,$,et,.35,1.3),u(nt,E,$*1.35,"#ffffff",.45,.8),d(nt,E,N()?5:13,22,"#8a8290")}let Ye={melee:(nt,E,$,et,st)=>{e.swing(et,st,$?.26:.2),g(k().u,k().v,et-st/2,st,e.range()*t*($?1.12:.95),$?.3:.22,{big:$,color:"#ffb060",k:1.1}),$&&(Qt(nt.u,nt.v,26,"#ffb060"),l(nt.u,nt.v,"#ff9a40",18e3,.2,180))},fire(nt,E,$){let{u:et,v:st}=k();if(nt===0){let F=$.r*t;e.root(.36),S("slash",{w:.16}),_("charge"),b(.16,()=>{e.swing(E,5.8,.26),_("swingBig"),_("thud"),g(et,st,E-2.4,5.8,F*1.1,.38,{big:!0,color:"#ff9a40",k:1.2}),g(et,st,E-2.8,5,F*.75,.3,{color:"#ffd9a0",y:n-9}),Qt(et,st,F*.8,"#ffb060"),l(et,st,"#ff9a40",2e4,.3,250);for(let j of P(et,st,$.r))m(j,$.dmg,!0)})}else if(nt===1){let F=e.dashTo(E,$.range,"#ffb060");if(!F)return!1;e.swing(E,2.4,.2),_("swingBig"),_("thud"),v({u:et,v:st},F,"#ffb060",26,.4,n-14,.9);for(let j=1;j<=4;j++){let ht={u:et+(F.u-et)*j/4,v:st+(F.v-st)*j/4};b(.03*j,()=>{d(ht.u,ht.v,2,15,"#8a8290"),f(ht.u,ht.v,E,34)})}b(.1,()=>{for(let j of F.seen)m(j,$.dmg,!0),j.slow=$.slow;u(F.u,F.v,30,"#ffb060",.3)})}else{let F=$.r*t;e.root(1.05),S("slash",{w:.55}),_("charge"),w("SMASH","#ffb060"),C(.4),e.hop(.55,34),e.swing(E,.001,.55),u(et,st,F,"#ffb060",.55,1.1),b(.55,()=>{C(1),e.swing(E+2,-4,.14),L(.3),_("boom"),_("thud"),_("crack"),_("hitBig"),A(0,1,24),p(et,st,130,!0),Qt(et,st,F,"#ffb060"),Qt(et,st,F*.55,"#fff0c8"),c(et,st,F*1.8,"#ff8a30",.7,.7),l(et,st,"#ffc070",26e3,.55,380,60);for(let j of P(et,st,$.r))m(j,$.dmg,!0),ce(j,$.stun)})}}},Fe={basic(nt,E,$){S("slash",{w:0}),e.swing($,0,.18),Ue(k().u,k().v,$),_("gun",0),Ft($,Math.min(e.range()*t,W(k(),nt)*t+30),{dmg:E,big:!1,speed:1100,width:3})},fire(nt,E,$){let{u:et,v:st}=k();if(nt===0)e.root(.22),S("slash",{w:0,hold:.1}),e.swing(E,0,.25),Ue(et,st,E,!0),_("gun"),_("crack"),Ft(E,$.range*t,{dmg:$.dmg,slow:$.slow,speed:1200,width:8,len:60,color:"#ffce78"});else if(nt===1){let F=$.r*t;e.root(.3),S("slash",{w:.06,hold:.1}),b(.06,()=>{e.swing(E,i,.2),_("boom"),_("gun"),L(.12),A(0,1,14);for(let j=0;j<8;j++){let ht=E+j*i/8,lt=Z(et,st,F*.55,ht);p(lt.u,lt.v,30,!0),v(Z(et,st,12,ht),Z(et,st,F*1.1,ht),"#ffb860",9,.18,n,1.2),qt(et,st,ht)}u(et,st,F,"#ffb860",.3),u(et,st,F*.7,"#ffffff",.22),c(et,st,F*1.6,"#ff9a30",.35,.7),l(et,st,"#ffc070",22e3,.28,260),d(et,st,N()?4:10,16),f(et,st,E,F*1.6);for(let j of P(et,st,$.r))m(j,$.dmg,!0),ce(j,$.stun)})}else{e.root(.28+10*.075),S("slash",{w:.2,hold:10*.075}),w("FULL CLIP","#ffce78"),_("charge"),e.swing(E,0,.28+10*.075);for(let j=0;j<10;j++)b(.2+j*.075,()=>{let ht=E+s(-.07,.07);S("slash",{w:0,hold:.1}),Ue(k().u,k().v,ht,j===9),_("gun",0),j===9&&(_("boom"),L(.2)),Ft(ht,$.range*t,{dmg:$.dmg/10,pierce:!0,speed:1400,width:j===9?10:5,len:70,color:j%2?"#ff8a3a":"#ffe2a0"})})}}},Ln=nt=>(E,$)=>Nt(E,$,n,nt,0,20),Ie={basic(nt,E,$){S("slash",{w:.1}),e.swing($,0,.3),_("charge",0),b(.1,()=>{_("swing"),A(-Math.cos($),-Math.sin($),2.5),Ft($,Math.min(e.range()*t,W(k(),nt)*t+30),{dmg:E,big:!1,speed:780,width:2.5,color:"#cfeeff",body:Ln($),onEnd:et=>bt(et.u,et.v,$)})})},fire(nt,E,$){let{u:et,v:st}=k();if(nt<2){let F=nt===1,j=F?"#7fb8ff":"#9ffff0";e.root(.4),S("slash",{w:.22,hold:.1}),e.swing(E,0,.42),_("charge"),c(et+Math.cos(E)*16,st+Math.sin(E)*16,22,j,.22,1),b(.22,()=>{_("swing"),_("crack"),L(.07),A(-Math.cos(E),-Math.sin(E),8),l(et,st,j,13e3,.15,170),u(et+Math.cos(E)*18,st+Math.sin(E)*18,20,j,.2),Ft(E,$.range*t,{dmg:$.dmg,pierce:!F,slow:$.slow||0,speed:F?900:1250,width:F?6:11,len:F?46:110,color:j,body:(ht,lt)=>{let T=Nt(ht,lt,n,E,0,F?24:34);return T.scale.setScalar(1.4),T},onEnd:(ht,lt)=>{if(bt(ht.u,ht.v,E,3),F)for(let T of lt){u(T.u,T.v,24,j,.5);for(let y=0;y<3;y++){let U=y*i/3;bt(T.u+Math.cos(U)*13,T.v+Math.sin(U)*13,U+Math.PI,$.slow)}}}})})}else{let F=e.spot(E,$.range),j=$.r*t,ht=N()?22:48,lt=5;e.root(.6),S("slash",{w:.4,hold:.15}),w("NAIL RAIN","#9fe8ff"),_("charge"),e.swing(E,0,.55),C(.45),u(F.u,F.v,j,"#9fe8ff",.9,1.4),c(F.u,F.v,j*1.2,"#2a7fff",1.8,.5);for(let T=0;T<ht;T++)b(.4+T*1.1/ht,()=>{let y=s(0,i),U=Math.sqrt(Math.random())*j,rt=F.u+Math.cos(y)*U,K=F.v+Math.sin(y)*U,ut=Nt(rt,K,230,0,-1.45,22);o(ut,.16,ct=>ut.position.set(rt-30*(1-ct),6+224*(1-ct),K-30*(1-ct))),b(.16,()=>{bt(rt,K,s(-.5,.5),s(1.4,2.6)),h(rt,K,4,1,0,3,["#e8fbff","#9fe8ff"],.6,i),T%4===0&&(_("hit",0),d(rt,K,1,9),l(rt,K,"#9fdcff",9e3,.14,150))})});for(let T=0;T<lt;T++)b(.62+T*.24,()=>{let y=T===lt-1;for(let U of P(F.u,F.v,$.r))m(U,$.dmg/lt,y),y||ce(U,.2);A(0,1,y?12:4),y&&(C(1),_("boom"),L(.16),u(F.u,F.v,j*1.2,"#e8fbff",.4))})}}},Vn=(nt,E,$)=>at().filter(et=>et!==nt&&!$.has(et)&&W(et,nt)<=E).sort((et,st)=>W(et,nt)-W(st,nt))[0];function Ze(nt,E){it(k(),nt,{width:E,ya:n+4});let $=new Set([nt]),et=nt;for(let st=0;st<2;st++){let F=Vn(et,2.2,$);if(!F)break;$.add(F),it(et,F,{width:E*.55}),h(F.u,F.v,n,1,0,5,["#e8fbff","#7fd8ff"],.7,i),F.flash=.1,et=F}}return{model:Et,shared:wt,sets:{pipe:Ye,pistol:Fe,bow:Ie,rod:{basic(nt,E,$){S("slash",{w:.05}),e.swing($,0,.25),b(.05,()=>{nt.dead||(_("zap"),Ze(nt,6),l(nt.u,nt.v,"#7fd8ff",12e3,.15,170),m(nt,E,!1))})},fire(nt,E,$){let{u:et,v:st}=k(),F=$.r*t;if(nt===0){let j=e.spot(E,$.range);e.root(.34),S("slash",{w:.16,hold:.1}),e.swing(E,0,.36),_("charge"),u(j.u,j.v,F,"#7fd8ff",.2,1.2),it(k(),j,{width:2.5,life:.16,ya:n+4,yb:8}),b(.18,()=>{_("boom"),_("zap"),L(.14),A(0,1,12),St(j.u,j.v,!0),u(j.u,j.v,F,"#bfefff",.3);for(let ht of P(j.u,j.v,$.r))it(j,ht,{width:4,ya:8}),m(ht,$.dmg,!0),ce(ht,$.stun)})}else if(nt===1)e.root(.3),S("slash",{w:.1,hold:.1}),b(.1,()=>{_("zap"),_("swingBig"),A(0,1,8),u(et,st,F,"#7fd8ff",.4,1.6),l(et,st,"#7fd8ff",18e3,.3,260);for(let j of P(et,st,$.r))it({u:et,v:st},j,{width:6,life:.3}),m(j,$.dmg,!0),j.slow=$.slow;for(let j=0;j<(N()?6:14);j++)b(j*(N()?.47:.2),()=>{let ht=s(0,i),lt=Z(et,st,s(.2,1)*F,ht);it(lt,Z(lt.u,lt.v,s(20,44),s(0,i)),{width:3,ya:4,yb:4,jit:7,life:.16}),c(lt.u,lt.v,22,"#3a9fff",.2,.7)});u(et,st,F,"#3a7fbf",2.8,.6)});else{e.root(1.5),S("slash",{w:.6,hold:.8}),w("SURGE","#7fd8ff"),_("charge"),C(.18),e.swing(E,0,1.5);for(let j=0;j<8;j++)b(j*.07,()=>{let ht=s(0,i),lt=Z(et,st,s(50,90),ht);it(lt,{u:et,v:st},{width:3,ya:s(0,60),yb:n,life:.14})});for(let j=0;j<(N()?7:14);j++)b(.6+j*.05,()=>{let ht=j*2.4,lt=Z(et,st,F*Math.sqrt((j+.5)/14),ht);St(lt.u,lt.v,j%5===0),j%2&&_("zap",0),A(s(-1,1),s(-1,1),7)});b(1.3,()=>{C(1),L(.3),_("boom"),_("thud"),_("zap"),A(0,1,22),u(et,st,F,"#e8fbff",.55,1.4),c(et,st,F*1.7,"#4fb8ff",.7,.5),l(et,st,"#cfefff",24e3,.55,400,80);for(let j of P(et,st,$.r))it({u:et,v:st},j,{width:8,life:.34}),St(j.u,j.v,!0),m(j,$.dmg,!0),ce(j,$.stun)})}}},hook:{basic(nt,E,$){S("slash",{w:.05,hold:.08});let et={u:nt.u,v:nt.v};Ct(()=>nt.dead?et:nt,.09,.04,.13),_("swing"),b(.09,()=>{nt.dead||(_("metal"),m(nt,E,!1),nt.shove=0)})},fire(nt,E,$){let{u:et,v:st}=k(),F=$.r*t;if(nt===0){e.root(.55),S("slash",{w:.14,hold:.25}),_("swingBig");let j=P(et,st,$.r),ht=j.length?j.map(lt=>()=>lt):[0,1,2,3,4].map(lt=>()=>Z(et,st,F,E+lt*i/5));for(let lt of ht)Ct(lt,.14,.16,.2);u(et,st,F,"#ffce78",.3,.8),b(.15,()=>{_("metal"),L(.08);for(let lt of j)m(lt,$.dmg,!1),Ee(lt)}),b(.32,()=>{A(0,1,12),u(et,st,34,"#ffce78",.3,1.5),d(et,st,N()?3:8,15)})}else if(nt===1){e.root(.5),S("slash",{w:.06,hold:.36}),_("swingBig");for(let j of[0,Math.PI])Ct(()=>Z(k().u,k().v,F,E+j+e.clock()*17),.08,.3,.08,j?"#ff9a6a":"#ffce78");g(et,st,E,i*1.9,F,.45,{big:!0,color:"#ffce78",k:1}),g(et,st,E+Math.PI,i*1.9,F,.45,{color:"#ff7a4a",y:n-6}),b(.2,()=>{_("metal"),u(et,st,F,"#ffce78",.3),l(et,st,"#ffc070",16e3,.3,240),A(0,1,11);for(let j of P(et,st,$.r))m(j,$.dmg,!0)}),b(.34,()=>{_("swing"),d(et,st,N()?3:9,14)})}else{e.root(1.35),S("slash",{w:.3,hold:.8}),w("REEL IN","#ffce78"),_("charge"),C(.25);let j=P(et,st,$.r),ht=j.length?j.map(lt=>()=>lt):Array.from({length:8},(lt,T)=>()=>Z(et,st,F,T*i/8));for(let lt of ht)Ct(lt,.3,.5,.28);u(et,st,F,"#ffce78",.5,1.1);for(let lt of j)ce(lt,1.4),b(.3,()=>{lt.dead||(p(lt.u,lt.v,30),_("metal",0))});b(.62,()=>{_("swingBig"),_("charge");for(let lt of j)Ee(lt,.9)}),b(1.05,()=>{C(1),L(.3),_("boom"),_("thud"),_("crack"),_("hitBig"),A(0,1,22),p(et,st,110,!0),Qt(et,st,2.2*t,"#ffce78"),c(et,st,3.4*t,"#ff9a30",.6,.7),l(et,st,"#ffd9a0",24e3,.5,340,60);for(let lt of j)m(lt,$.dmg,!0),ce(lt,$.stun)})}}}}}}var cm=.016666666666666666,bo={courier:{mass:1,accel:1500,brake:1900,turn:40,grip:.8,balance:60,bounce:.15},courierF:{mass:.9,accel:1600,brake:2e3,turn:40,grip:.8,balance:55,bounce:.15},tank:{mass:1.55,accel:1150,brake:1400,turn:40,grip:.9,balance:110,bounce:.05},stray:{mass:.85,accel:420,brake:520,turn:6,grip:.5,balance:34,bounce:.3,stride:44,loose:1},runner:{mass:.75,accel:900,brake:380,turn:5,grip:.25,balance:26,bounce:.35,stride:40,loose:.6},punk:{mass:1,accel:700,brake:800,turn:9,grip:.6,balance:50,bounce:.25,stride:34},guard:{mass:1.7,accel:520,brake:900,turn:6,grip:.95,balance:110,bounce:.1,stride:40},brute:{mass:2.8,accel:110,brake:130,turn:2.6,grip:.9,balance:170,bounce:.08,stride:40},drone:{mass:.6,accel:260,brake:120,turn:4,grip:.15,balance:30,bounce:.6,stride:40,hover:1},crusher:{mass:2.6,accel:200,brake:260,turn:3.2,grip:.9,balance:150,bounce:.08,stride:36},man:{mass:1,accel:650,brake:760,turn:8,grip:.6,balance:48,bounce:.25,stride:38},elite:{mass:1.9,accel:430,brake:560,turn:6,grip:.85,balance:130,bounce:.12,stride:38},boss:{mass:5,accel:170,brake:240,turn:3,grip:1,balance:210,bounce:.05,stride:36},junk:{mass:9,accel:110,brake:170,turn:2,grip:1,balance:230,bounce:.04,stride:34}},So={cut:{push:150,jolt:1,lift:0,name:"blade"},pipe:{push:300,jolt:1.9,lift:30,name:"pipe"},bullet:{push:85,jolt:.8,lift:0,name:"bullet"},nail:{push:120,jolt:1,lift:0,name:"nail"},hook:{push:-190,jolt:1.3,lift:40,name:"hook"},shock:{push:25,jolt:1.7,lift:0,name:"shock"},blast:{push:430,jolt:4,lift:260,name:"explosion"},slam:{push:320,jolt:3,lift:200,name:"slam"},bump:{push:140,jolt:1,lift:0,name:"bump"}};function um(e,t,n,i){let s=e*n+t*i;return s<-.5?"front":s>.5?"back":"side"}var hm={front:1,side:1.2,back:1.5};function sd(e){let t=(2-e)*Math.PI/4,n=Math.cos(t),i=Math.sin(t),s=i+n/2,r=i-n/2,a=Math.hypot(s,r);return[s/a,r/a]}var rd=(e,t)=>Math.hypot(e-t,(e+t)*.8);var dm=Math.SQRT2,fm=Math.sqrt(2/3);function ad(e,t,n,i,s){let r=e.geometry,a=[[0,i-s*.76],[i-s*.76,i-s*.4],[i-s*.4,n]],o=new Ce,l=new Float32Array(36),c=new Float32Array(24),u=new Float32Array(36),h=[];a.forEach(([p,v],g)=>{let m=1-p/n,_=1-v/n;c.set([0,m,1,m,0,_,1,_],g*8);for(let b=0;b<4;b++)u.set([0,1,0],g*12+b*3);let A=g*4;h.push(A,A+2,A+1,A+2,A+3,A+1)}),o.setAttribute("position",new Ge(l,3)),o.setAttribute("uv",new Ge(c,2)),o.setAttribute("normal",new Ge(u,3)),o.setIndex(h);let d="",f=(p=0,v=0,g=0,m=0)=>{p=Math.round(p),v=Math.round(v),g=Math.round(g),m=Math.round(m);let _=[p,v,g,m].join();_!==d&&(d=_,a.forEach(([A,b],R)=>{let S=(R===0?p+g:R===1?Math.round(p/2):0)/dm,x=R===0||R===1?v-m:0,w=(i-A+x)*fm,L=(i-b+(R===2?0:x)-(R<2?1:0))*fm,C=t/dm/2,N=(2-R)*.25;l.set([-C+S,w,N,C+S,w,N,-C+S,L,N,C+S,L,N],R*12)}),o.attributes.position.needsUpdate=!0)};return f(),o.boundingSphere=new as(new z(0,n/2,0),n*2),e.geometry=o,r.dispose(),f}var wo={scavenger:{body:"man",radius:11,poise:0,voice:"punk"},riot:{body:"guard",radius:11,poise:0,voice:"punk"},diver:{body:"guard",radius:11,poise:0,voice:"punk"},cultist:{body:"man",radius:11,poise:0,voice:"punk"},stalker:{body:"runner",radius:11,poise:0,voice:"punk"},bearer:{body:"man",radius:11,poise:0,voice:"punk"},seller:{body:"man",radius:11,poise:0,voice:"punk",gun:4.6},monk:{body:"man",radius:11,poise:0,voice:"punk"},footman:{body:"guard",radius:11,poise:0,voice:"punk"},maiden:{body:"runner",radius:11,poise:0,voice:"punk",gun:4.8},guard_s:{body:"guard",radius:11,poise:0,voice:"crusher",metal:!0},rifle:{body:"man",radius:11,poise:0,voice:"crusher",metal:!0,gun:5},crawler:{body:"runner",radius:11,poise:0,voice:"crusher",metal:!0},sawchief:{body:"elite",radius:15,poise:90,voice:"punk",elite:!0},twin:{body:"elite",radius:15,poise:90,voice:"punk",elite:!0},lord:{body:"elite",radius:15,poise:90,voice:"punk",elite:!0},captain:{body:"elite",radius:15,poise:90,voice:"punk",elite:!0},sniper:{body:"elite",radius:15,poise:90,voice:"punk",elite:!0,gun:6.5},handler:{body:"elite",radius:15,poise:90,voice:"punk",elite:!0},priest:{body:"elite",radius:15,poise:90,voice:"punk",elite:!0},van:{body:"crusher",radius:15,poise:90,voice:"crusher",elite:!0,metal:!0},giant:{body:"crusher",radius:15,poise:90,voice:"crusher",elite:!0,metal:!0},knight:{body:"crusher",radius:15,poise:90,voice:"crusher",elite:!0,metal:!0},mech:{body:"crusher",radius:15,poise:90,voice:"crusher",elite:!0,metal:!0,gun:5},oni:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9},shogun:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9},vendor:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9,metal:!0},warden:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9},titan:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9,metal:!0},liquidator:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9,n:"The Liquidator",hp:2200,dmg:30,sp:1.6},kogane:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9,n:"Chairman Kogane",hp:2200,dmg:30,sp:1.6},komainu:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9,metal:!0},widow:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9},leviathan:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9,metal:!0},lantern:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9},fox:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9},sentinel:{body:"boss",radius:24,poise:230,voice:"crusher",elite:!0,big:1.6,tier:2,reach:1.9,metal:!0}},pm={scavenger:{rows:27,foot:86,tall:61,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:38,up:3},riot:{rows:27,foot:86,tall:59,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:36,up:3},diver:{rows:27,foot:86,tall:60,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:32,up:3},cultist:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:48,up:3},stalker:{rows:27,foot:86,tall:59,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:42,up:3},bearer:{rows:27,foot:86,tall:60,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:44,up:3},seller:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:34,up:3},sawchief:{rows:27,foot:86,tall:61,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:38,up:3},maiden:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:34,up:3},monk:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:24,up:3},footman:{rows:27,foot:86,tall:61,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:24,up:3},guard_s:{rows:27,foot:86,tall:60,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:40,up:3},rifle:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:46,up:3},twin:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:46,up:3},lord:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:56,up:3},captain:{rows:27,foot:86,tall:60,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:36,up:3},sniper:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:42,up:3},handler:{rows:27,foot:86,tall:61,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:20,up:3},van:{rows:27,foot:86,tall:52,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:20,up:3},giant:{rows:27,foot:86,tall:58,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:36,up:3},priest:{rows:27,foot:86,tall:60,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:26,up:3},oni:{rows:31,foot:86,tall:59,walk:[1,8],atk:[9,10],hit:[19,5],die:[24,7],stride:38,up:4},shogun:{rows:32,foot:86,tall:61,walk:[1,8],atk:[9,10],hit:[19,5],die:[24,8],stride:30,up:4},vendor:{rows:31,foot:86,tall:61,walk:[1,8],atk:[9,10],hit:[19,5],die:[24,7],stride:24,up:4},warden:{rows:31,foot:86,tall:60,walk:[1,8],atk:[9,10],hit:[19,5],die:[24,7],stride:28,up:4},knight:{rows:27,foot:86,tall:56,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:28,up:3},mech:{rows:27,foot:86,tall:62,walk:[1,6],atk:[7,8],hit:[15,5],die:[20,7],stride:20,up:3},titan:{rows:32,foot:86,tall:62,walk:[1,8],atk:[9,10],hit:[19,5],die:[24,8],stride:36,up:4},liquidator:{rows:31,foot:86,tall:62,walk:[1,8],atk:[9,10],hit:[19,5],die:[24,7],stride:28,up:4},kogane:{rows:31,foot:86,tall:62,walk:[1,8],atk:[9,10],hit:[19,5],die:[24,7],stride:34,up:4},komainu:{rows:24,foot:86,tall:61,walk:[1,9],atk:[10,9],hit:[19,5],stride:30,up:4,one:1},widow:{rows:24,foot:86,tall:55,walk:[1,9],atk:[10,9],hit:[19,5],stride:30,up:4,one:1},leviathan:{rows:24,foot:86,tall:61,walk:[1,9],atk:[10,9],hit:[19,5],stride:30,up:4,one:1},lantern:{rows:16,foot:86,tall:55,walk:[1,1],atk:[2,9],hit:[11,5],stride:30,up:4,one:1},fox:{rows:16,foot:86,tall:60,walk:[1,1],atk:[2,9],hit:[11,5],stride:30,up:4,one:1},sentinel:{rows:16,foot:86,tall:55,walk:[1,1],atk:[2,9],hit:[11,5],stride:30,up:4,one:1},crawler:{rows:24,foot:86,tall:41,walk:[1,9],atk:[10,9],hit:[19,5],stride:30,up:4,one:1}};var Be=1/16,fs=null,Gs=null,od=null,ps=[],ld=()=>!!fs;async function gm(e){od=e.scene,await new Promise((s,r)=>{if(window.RAPIER)return s();let a=document.createElement("script");a.src="rapier.js",a.onload=s,a.onerror=r,document.head.appendChild(a)});let t=window.RAPIER;await t.init(),fs=t,Gs=new fs.World({x:0,y:-22,z:0}),Gs.timestep=1/60;let n=(s,r,a,o,l,c)=>Gs.createCollider(fs.ColliderDesc.cuboid(o*Be,l*Be,c*Be).setTranslation(s*Be,r*Be,a*Be).setFriction(.8).setRestitution(.2)),i=e.M.limit;n((i.u0+i.u1)/2,-20,(i.v0+i.v1)/2,i.u1-i.u0,20,i.v1-i.v0);for(let s of e.M.buildings)n((s.u0+s.u1)/2,60,(s.v0+s.v1)/2,(s.u1-s.u0)/2,60,(s.v1-s.v0)/2);for(let{box:s}of e.M.cars)n((s[0]+s[2])/2,10,(s[1]+s[3])/2,(s[2]-s[0])/2,10,(s[3]-s[1])/2)}var _1=new Tn(1,1,1),mm={};function Gi(e,t,n,i,s,r,a,o,l){if(!fs)return;let[c,u,h]=i,d=new $t(_1,mm[s]||(mm[s]=new Qe({color:s,emissive:s,emissiveIntensity:.08})));d.scale.set(c,u,h),od.add(d);let f=Gs.createRigidBody(fs.RigidBodyDesc.dynamic().setTranslation(e*Be,n*Be,t*Be).setCcdEnabled(!0));Gs.createCollider(fs.ColliderDesc.cuboid(c*Be/2,u*Be/2,h*Be/2).setRestitution(.35).setFriction(.7),f);let p=()=>Math.random()-.5;for(f.setLinvel({x:(r*o+p()*o)*Be,y:(60+Math.random()*90)*Be,z:(a*o+p()*o)*Be},!0),f.setAngvel({x:p()*24,y:p()*24,z:p()*24},!0),ps.push({m:d,body:f,t:0,was:0});ps.length>l;)cd(0)}function cd(e){let t=ps.splice(e,1)[0];od.remove(t.m),Gs.removeRigidBody(t.body)}function Hi(e,t,n,i){if(fs)for(let s of ps){let r=s.body.translation(),a=r.x/Be-e,o=r.z/Be-t,l=Math.hypot(a,o)||1;l<n&&s.body.applyImpulse({x:a/l*i*s.body.mass()*Be,y:i*.7*s.body.mass()*Be,z:o/l*i*s.body.mass()*Be},!0)}}function ud(){for(;ps.length;)cd(0)}var xm=()=>({loose:ps.length});function _m(e,t){if(e.userData.roll===t)return;e.userData.roll=t;let n=e.geometry.attributes.normal,i=Math.sin(t),s=Math.cos(t);for(let r=0;r<n.count;r++)n.setXYZ(r,i,s,0);n.needsUpdate=!0}var Kc=0;function vm(e,t=1/60){if(fs){for(Kc=Math.min(Kc+e,.1),Gs.timestep=t;Kc>=t;)Kc-=t,ps.length&&Gs.step();for(let n=ps.length-1;n>=0;n--){let i=ps[n];i.t+=e;let s=i.body.translation(),r=i.body.rotation();i.m.position.set(s.x/Be,s.y/Be,s.z/Be),i.m.quaternion.set(r.x,r.y,r.z,r.w),i.m.visible=i.t<7||(i.t*10|0)%2===0,(i.t>8||s.y<-5)&&cd(n)}}}var ym={swing:"swing",swingBig:"swingbig",hit:"cut",hitBig:"cutbig",zap:"dash",thud:"thud",hurt:"hurt",grab:"loot"};function br(e,t){Mo()&&(ym[e]?Wt(ym[e],null,{gap:t}):e!=="metal"&&e!=="crack"&&tm(e,t))}function Wt(e,t,n){return Mo()?lm(e,t,n):null}var oe=e=>document.getElementById(e),Dm=Math.sqrt(2/3),fe=Math.PI*2,ye=31*Dm,ft=(e,t)=>e+Math.random()*(t-e),Cn=(e,t,n)=>Math.max(t,Math.min(n,e)),xt,G,gn=0,Xe=0,Zt=0,To=1,qi=1,Hs=1,ri=1,$n=!1,Xi=200,nu=0,Me=null,re=null,Er=!1,Io=0,Mm=-9,xa=0,In=0,v1=0,_i=null,Ao=Mo(),ms=null,se=null,Sr=[],kn=null,iu=[],on=null,bm=0;function bd(){on&&(G.u=on.u+on.du,G.v=on.v+on.dv,xt.hero.x=G.u-G.v,xt.hero.y=(G.u+G.v)/2,on=null)}var ee=!0,zo=1,Go=1,Po=1,Ji=0,Bt={skid:0,plant:0,tired:0,jolt:0,recoil:0,rdir:[0,0],fr:0,head:0,headV:0,lvx:0,foot:0,shape:[0,0,0,0]},su=[],y1=["courier","courierF","tank","tank"],Sd=()=>bo[y1[Ji]],Nm=[{rows:24,slash:[0,5],pistol:[5,6],bow:[11,8],rod:[19,8],hook:[27,8],dash:[35,4],hurt:[39,3],down:[42,6]},{rows:28,slash:[0,8],pistol:[8,6],bow:[14,8],rod:[22,8],hook:[30,8],dash:[38,6],hurt:[44,5],down:[49,7]},{rows:28,slash:[0,8],pistol:[8,6],bow:[14,8],rod:[22,8],hook:[30,8],dash:[38,6],hurt:[44,5],down:[49,7]},{rows:28,slash:[0,8],pistol:[8,6],bow:[14,8],rod:[22,8],hook:[30,8],dash:[38,6],hurt:[44,5],down:[49,7]}],M1={pistol:11,bow:9,rod:3},b1={cutter:"slash",pipe:"slash",pistol:"pistol",bow:"bow",rod:"rod",hook:"hook"},S1={slash5:{w:[0,1],s:2,h:[3],r:[4]},slash:{w:[0,1,2],s:3,h:[4,5],r:[6,7]},pistol:{w:[0,1],s:2,h:[3],r:[4]},bow:{w:[1,2,3],s:4,h:[4],r:[5,6]},rod:{w:[0,1,2],s:3,h:[4],r:[5,6]},hook:{w:[0,1,2],s:3,h:[4],r:[5,6]}},ru=1.85,Uo=(e,t)=>Sr.push({t:e,fn:t}),Si=()=>se?.k==="down",wi=(e,t)=>{se={k:e,t:0,w:0,a:b1[ni],...t},Ta()},hd=(e,t)=>e[Math.max(0,Math.min(e.length-1,t*e.length|0))];function w1(){let e=se.t,t=Nm[Ji];if(se.k==="slash"){let[r,a]=t[se.a],o=S1[se.a==="slash"&&a===5?"slash5":se.a];if(e<se.w)return r+hd(o.w,e/se.w*1.25);let l=e-se.w,c=se.hold||0;return l>.3+c?-1:l<.05?r+o.s:l<.18+c?r+hd(o.h,(l-.05)/(.13+c)):r+hd(o.r,(l-.18-c)/.12)}if(se.k==="dash"){let[r,a]=t.dash;return e<.28?r+Math.min(a-1,e/.28*a|0):-1}if(se.k==="hurt"){let[r,a]=t.hurt;return e<.3?r+(a===3?Math.min(2,e/.1|0):[2,3,3,4,0][e/.06|0]??0):-1}let[n,i]=t.down,s=.5;return e<s?n+Math.min(i-1,Math.pow(e/s,1.6)*i|0):e<1.25?n+i-1:e<ru?n+Math.max(0,Math.round((i-1)*(1-(e-1.25)/(ru-1.25)))):-1}function Ta(){if(kn=iu[Ji],!kn)return;let e=se?w1():-1;e<0&&(se=null);for(let t of iu)t&&(t.visible=!!se&&t===kn);G.m.visible=!se,se&&(xt.frame(kn,xt.hero.dir+8*(e%2),e>>1,16,Nm[Ji].rows),kn.position.set(G.u,0,G.v),kn.material.emissive.copy(G.m.material.emissive))}var Um=1,Tr=0,xe={u:.707,v:.707},vi=[0,0,0],Fo=[],Ro=[],_a=[],yi=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v)/te,wd={cutter:"Box Cutter",pipe:"Street Pipe",pistol:"Scrap Pistol",bow:"Nail Bow",rod:"Shock Rod",hook:"Chain Hook"},ni="cutter",Rn=jh.cutter,ba=null,vr=[],Lo={},yr=0,Sm=1,wm=0,Fm=()=>Fo.splice(0,3,Rn.sk[0],Rn.sk[1],Rn.ult);Fm();var vs=(e,t)=>{let n=document.createElement("canvas");n.width=n.height=e,t(n.getContext("2d"),e);let i=new ur(n);return i.magFilter=i.minFilter=Ae,i.generateMipmaps=!1,i},Om=vs(64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"#fff"),n.addColorStop(.35,"#777"),n.addColorStop(1,"#000"),e.fillStyle=n,e.fillRect(0,0,t,t)}),Bm=vs(16,e=>{for(let t=0;t<16;t++)for(let n=0;n<16;n++){let i=Math.hypot(n-7.5,t-7.5)/7.5;i<1&&Math.random()>i*.6&&(e.fillStyle=`rgba(255,255,255,${1-i*.6})`,e.fillRect(n,t,1,1))}}),Do=vs(64,e=>{for(let t=0;t<520;t++){let n=ft(0,fe),i=Math.abs(ft(-1,1))*ft(.3,1),s=32+Math.cos(n)*i*30,r=32+Math.sin(n)*i*7;e.fillStyle=`rgba(6,4,8,${ft(.35,.8)*(1-i*.6)})`,e.fillRect(s|0,r|0,2,2)}}),E1=vs(64,e=>{e.fillStyle="#fff",e.beginPath();for(let t=0;t<18;t++){let n=t/18*fe,i=t%2?7+Math.random()*3:21+Math.random()*11;e.lineTo(32+Math.cos(n)*i,32+Math.sin(n)*i)}e.fill()}),$s=e=>new rn({transparent:!0,blending:us,depthWrite:!1,side:tn,forceSinglePass:!0,...e}),ai=(e,t)=>new Jt(e).multiplyScalar(t);function Hn(e,t,n,i){xt.scene.add(e),Ro.push({mesh:e,t:0,life:t,step:n,keep:i})}var Oo=new Yn(1,1).rotateX(-Math.PI/2);function Ar(e,t,n,i,s,r=1){let a=new $t(Oo,$s({map:Om,color:ai(i,r*.34)}));a.position.set(e,1.4,t),a.scale.set(n*2,1,n*2),Hn(a,s,o=>a.material.opacity=1-o)}function $i(e,t,n,i){for(let[s,r,a]of[["#ff8a20",1,.17],["#ffe6b0",.45,.11]]){let o=new Is(new os({map:E1,color:ai(s,i?.4:.36),transparent:!0,blending:us,depthWrite:!1,depthTest:!1}));o.position.set(e,ye,t),o.material.rotation=Math.random()*fe,Hn(o,a,l=>{o.scale.setScalar(n*r*(.55+.6*Math.min(1,l*3))),o.material.opacity=l<.5?1:(1-l)*2})}}function Bo(e,t,n,i){let s=new $t(Oo,new rn({map:Do,transparent:!0,depthWrite:!1}));s.position.set(e,.8+Math.random()*.2,t),s.rotation.y=-n,s.scale.set(i,1,i*.75),Hn(s,9,a=>s.material.opacity=a<.6?1:(1-a)/.4);let r=new $t(Oo,$s({map:Do.userData.hot||(Do.userData.hot=vs(64,a=>{for(let o=0;o<64;o++)a.fillStyle=`rgba(255,255,255,${1-Math.abs(o-32)/32})`,a.fillRect(o,31+(Math.random()*3|0)-1,1,2)})),color:ai("#ff6a20",.55)}));r.position.set(e,1.1,t),r.rotation.y=-n,r.scale.set(i*.8,1,i*.8),Hn(r,1.1,a=>r.material.opacity=1-a)}function jc(e,t){let i=[],s=[],r=[];for(let o=0;o<=28;o++){let l=o/28,c=-e*(1-l),u=Math.pow(l,1.6),h=1-(1-t)*Math.pow(Math.sin(l*Math.PI*.82),.8);if(i.push(Math.cos(c),0,Math.sin(c),Math.cos(c)*h,0,Math.sin(c)*h),s.push(u,u,u,u*.12,u*.12,u*.12),o<28){let d=o*2;r.push(d,d+2,d+1,d+2,d+3,d+1)}}let a=new Ce;return a.setAttribute("position",new pe(i,3)),a.setAttribute("color",new pe(s,3)),a.setIndex(r),a}var md={big:[jc(3.6,.5),jc(3.3,.91)],small:[jc(2.2,.66),jc(2,.94)]};function xs(e,t,n,i,s,r,{color:a="#2ff3ff",big:o=!1,y:l=ye,tilt:c=0,k:u=1.05}={}){let h=new sn,d=md[o?"big":"small"],f=Math.sign(i)||1;[[d[0],a,u],[d[1],"#d8ffff",u*.95]].forEach(([p,v,g])=>{let m=new $t(p,$s({vertexColors:!0,color:ai(v,g)}));m.scale.set(s,1,s*f),h.add(m)}),h.position.set(e,l,t),h.rotation.order="YXZ",h.rotation.x=c,Hn(h,r,p=>{let v=1-Math.pow(1-Math.min(1,p*1.7),3);h.rotation.y=-(n+i*v);for(let g of h.children)g.material.opacity=p<.45?1:(1-p)/.55})}function Yi(e,t,n,i,s,r=ye,a=1.05){let o=t.u-e.u,l=t.v-e.v,c=Math.hypot(o,l)||1,u=-l/c*i/2,h=o/c*i/2,d=e.u+o*.65,f=e.v+l*.65,p=new Ce;p.setAttribute("position",new pe([e.u,r,e.v,d+u,r,f+h,t.u,r,t.v,d-u,r,f-h],3)),p.setAttribute("color",new pe([.05,.05,.05,1,1,1,.7,.7,.7,1,1,1],3)),p.setIndex([0,1,2,0,2,3]);let v=new $t(p,$s({vertexColors:!0,color:ai(n,a)}));return v.frustumCulled=!1,Hn(v,s,g=>v.material.opacity=1-g*g),v}var ko=[];function Pn(e,t,n,i,s=.3,r=230,a=34){let o=$n?1:3,l=ko.slice(0,o).find(c=>c.t>=c.life)||ko.slice(0,o).sort((c,u)=>c.left()-u.left())[0];l&&(Object.assign(l,{t:0,life:s,power:i*.28}),l.o.position.set(e,a,t),l.o.color.set(n),l.o.distance=r)}var au=260,gs={pos:new Float32Array(au*3),col:new Float32Array(au*3),p:[],next:0},dd;function un(e,t,n,i,s,r,a,o=1,l=1.9){$n&&(r=Math.ceil(r*.4));for(let c=0;c<r;c++){let u=Math.atan2(s,i)+ft(-l,l)/2,h=ft(60,210)*o,d=new Jt(a[Math.random()*a.length|0]).multiplyScalar(2);gs.p[gs.next]={u:e,v:t,y:n+ft(-6,6),x:Math.cos(u)*h,z:Math.sin(u)*h,w:ft(20,150)*o,a:ft(.25,.75),c:d},gs.next=(gs.next+1)%au}}function me(e,t,n,i=16,s="#77707f"){$n&&(n=Math.ceil(n*.4));for(let r=0;r<n;r++){let a=new Is(new os({map:Bm,color:s,transparent:!0,depthWrite:!1,opacity:.4})),o=ft(-16,16),l=ft(-16,16),c=i*ft(.7,1.3),u=ft(16,34),h=ft(.6,1.3);a.position.set(e+o*.3,6,t+l*.3),Hn(a,h,d=>{a.position.set(e+o*(.3+d),6+u*d,t+l*(.3+d)),a.scale.setScalar(c*(.6+d*1.2)),a.material.opacity=.42*(1-d)})}}function ln(e,t,n,i,s=.35,r=1.4){let a=new oa(.9,1,48).rotateX(-Math.PI/2),o=new $t(a,$s({color:ai(i,r)}));o.position.set(e,2,t),Hn(o,s,l=>{let c=n*(.35+.65*(1-Math.pow(1-l,3)));o.scale.set(c,1,c),o.material.opacity=1-l})}function Ed(e,t,n,i=.28){let s=kn?.visible?kn:G.m,r=s.material.map,a=r.clone();a.offset.copy(r.offset),a.repeat.copy(r.repeat);let o=new $t(s.geometry,$s({map:a,alphaTest:.05,color:ai(n,.45)}));o.material.userData.own=a,o.position.set(e,0,t),o.rotation.y=Math.PI/4,Hn(o,i,l=>o.material.opacity=.75*(1-l))}var va,Sa=0,km=0,zm=0,Gm=.2;function Rr(e,t,n){km=e-t/2,zm=t,Gm=Sa=n}function ke(e,t,n){if(n*=Po,n<.05||_i&&performance.now()-_i.t<90&&_i.a>n)return;let i=e-t,s=(e+t)/2,r=Math.hypot(i,s)||1;_i={x:i/r,y:s/r,a:n,t:performance.now()}}var _s=(e,t="#ffce78")=>ms={t:e,c:t,a:1.6},ii=(e,t,n,i,s,r=62)=>_a.push({u:e,v:t,t:n,c:i,big:s,a:.9,z:r}),Td=(e,t)=>{try{let n=localStorage.getItem(e);return n===null?t:+n}catch{return t}},Ad=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},en=Td("nrgore",2),xn=Td("nrqual",2),wr=e=>Math.ceil(e*[.4,.7,1][xn]),ou=320,Mi={pos:new Float32Array(ou*3),col:new Float32Array(ou*3),p:[],next:0},gd,gu=Array.from({length:4},()=>vs(32,e=>{e.fillStyle="#fff";for(let t=0;t<26;t++){let n=ft(0,fe),i=Math.pow(Math.random(),1.8)*14,s=Math.max(1,(1-i/14)*6+ft(-1,1))|0;e.fillRect(16+Math.cos(n)*i-s/2|0,16+Math.sin(n)*i-s/2|0,s,s)}})),fd=vs(32,e=>{e.fillStyle="#fff",e.beginPath();for(let t=0;t<20;t++){let n=t/20*fe,i=11+Math.random()*4;e.lineTo(16+Math.cos(n)*i,16+Math.sin(n)*i)}e.fill()}),T1=vs(32,e=>{e.fillStyle="#fff";for(let t=0;t<40;t++)e.fillRect(ft(4,26)|0,13+t%2*6|0,3,1)}),Cr=vs(64,e=>{e.strokeStyle="#fff",e.lineWidth=2;for(let t=0;t<9;t++){let n=t/9*fe+ft(-.2,.2),i=32,s=32;e.beginPath(),e.moveTo(i,s);for(let r=0;r<4;r++)n+=ft(-.6,.6),i+=Math.cos(n)*7.5,s+=Math.sin(n)*7.5,e.lineTo(i,s);e.stroke()}}),Ws=[];function Gn(e,t,n,i,s,r,a=.85,o=0){let l=new $t(Oo,new rn({map:e,color:s,transparent:!0,depthWrite:!1,opacity:a}));l.position.set(t,.75+Math.random()*.3,n),l.rotation.y=ft(0,fe),l.scale.set(i,1,i),Ws.push(l),Ws.length>[25,45,70][xn]&&(Ws.shift().userData.gone=!0),l.userData.blood=e!==Cr&&e!==Do,Hn(l,r,c=>{if(l.userData.gone&&(l.visible=!1),o&&!l.userData.gone){let u=i*(.35+.65*Math.min(1,c*r/o));l.scale.set(u,1,u)}l.material.opacity=c<.75?a:a*(1-c)/.25})}var A1=["#8e1414","#b51d1d","#6d0d10"],R1=["#15131a","#2a2620","#0d0c10"];function Xs(e,t,n,i,s=ye){let r=e.metal;if(r&&un(e.u,e.v,s,n,i,wr(t),["#ffce78","#fff4dc","#ff8a3a"],1.1),!en){r||(un(e.u,e.v,s,n,i,wr(t*.6),["#fff4dc","#cfc8d8"],.8),me(e.u,e.v,2,9,"#8b8390"));return}let a=r?R1:A1,o=wr(t*(en===2?1.6:.6));for(let l=0;l<o;l++){let c=Math.atan2(i,n)+ft(-.55,.55),u=ft(30,190);Mi.p[Mi.next]={u:e.u,v:e.v,y:s+ft(-7,7),x:Math.cos(c)*u,z:Math.sin(c)*u,w:ft(-10,110),a:ft(.5,.9),c:new Jt(a[Math.random()*3|0]),mark:Math.random()<(en===2?.22:.08)},Mi.next=(Mi.next+1)%ou}}function Hm(){Mi.p.length=0;for(let e of Ws)e.userData.blood&&(e.userData.gone=!0)}function C1(){for(let e=0;e<ou;e++){let t=Mi.p[e];if(!t||t.a<=0){Mi.pos[e*3+1]=-999;continue}if(t.a-=Zt,t.u+=t.x*Zt,t.v+=t.z*Zt,t.w-=480*Zt,t.y+=t.w*Zt,t.y<=1){t.mark&&Gn(gu[Math.random()*4|0],t.u,t.v,ft(8,17),t.c,ft(9,14)),t.a=0;continue}Mi.pos.set([t.u,t.y,t.v],e*3),Mi.col.set([t.c.r,t.c.g,t.c.b],e*3)}gd.attributes.position.needsUpdate=gd.attributes.color.needsUpdate=!0}var Zi=[],xu=new Tn(1,1,1),Em={};function si(e,t,n,i,s,r=0,a=0,o=1){i=wr(i);for(let l=0;l<i;l++){let c=s[Math.random()*s.length|0],u=new $t(xu,Em[c]||(Em[c]=new Qe({color:c,emissive:c,emissiveIntensity:.18}))),h=ft(2.5,5.5);u.scale.set(h,h*ft(.6,1.6),h),u.position.set(e,n,t),xt.scene.add(u);let d=ft(0,fe),f=ft(30,130)*o;Zi.push({m:u,x:Math.cos(d)*f+r*90*o,z:Math.sin(d)*f+a*90*o,w:ft(80,230)*o,t:ft(5,7),r:ft(-12,12),h:h/2})}for(;Zi.length>[25,45,70][xn];)xt.scene.remove(Zi.shift().m)}function I1(){for(let e=Zi.length-1;e>=0;e--){let t=Zi[e],n=t.m;if((t.t-=Zt)<=0){xt.scene.remove(n),Zi.splice(e,1);continue}if(t.w||n.position.y>t.h+.5){t.w-=520*Zt;let i=n.position.x+t.x*Zt,s=n.position.z+t.z*Zt;Ei(i,s)?(n.position.x=i,n.position.z=s):(t.x*=-.4,t.z*=-.4),n.position.y+=t.w*Zt,n.rotation.x+=t.r*Zt,n.rotation.z+=t.r*.7*Zt,n.position.y<t.h&&(n.position.y=t.h,t.w=t.w<-70?-t.w*.35:0,t.x*=.55,t.z*=.55)}n.visible=t.t>1||(t.t*12|0)%2===0}}var ae=[],Kn=[],wa=[],P1={stray:{n:"Stray",hp:70,dmg:12,sp:2.5,reach:1.15,mass:.85,metal:!1,radius:11,poise:0,voice:"punk"},brute:{n:"Dock brute",hp:720,dmg:32,sp:1.9,reach:1.7,mass:2.8,metal:!1,radius:19,poise:110,elite:!0,big:1.25,voice:"crusher"},punk:{n:"Horned punk",mass:1,metal:!1,radius:12,poise:0},crusher:{n:"Crusher loader",mass:2.6,metal:!0,radius:17,poise:70,elite:!0},junk:{n:"Junk King",mass:8,metal:!0,radius:30,poise:230,boss:!0,hp:900,dmg:18,sp:1.3,reach:2.1},...wo},Vm=[["stray",150,40],["brute",30,170],["junk",-210,-230]],L1=[],lu={};function Rd(e,t,n){let i=P1[e],s={...Qh.find(v=>v.id===e)||{},...i},r=B1[e],a=lu[e],o=96,l=96,c=r.foot,u=r.tall,h=xt.stand(a,l,o,c),d=i.big||(i.boss?1.6:i.elite?1.3:1);h.material.transparent=!1;let f=bo[e]||bo[i.body]||bo.punk,p={id:e,k:s,o:h,s:d,stride:r.stride||f.stride,fw:l,h:o,tall:u,foot:c,anim:r,img:a,body:f,metal:i.metal,mass:f.mass,boss:!!i.boss,heavy:!!(i.elite||i.boss),shadow:xt.blob(i.radius*.85),home:[t,n],max:s.hp,t:ft(0,9),pace:ft(.9,1.1),set:ad(h,l,o,c,u)};return ae.push(p),p}function Mr(e){if(e.gone=!0,Me?.caught?.delete?.(e),zn===e&&(zn=null,ri=1,Ir=0),ys(e),e.halves)for(let n of e.halves)xt.scene.remove(n),n.geometry.dispose(),n.material.map.dispose(),n.material.dispose();xt.scene.remove(e.o),xt.scene.remove(e.shadow),e.o.geometry.dispose(),e.o.material.map.dispose(),e.o.material.dispose();let t=ae.indexOf(e);t>=0&&ae.splice(t,1)}var ya=e=>new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=n,i.src=e});async function xd(e,t=1){if(!lu[e])try{lu[e]=await ya("m_"+e+".png")}catch{return _s("That picture did not load")}for(let n=0;n<t;n++){let i=ft(0,fe),s=e==="junk"?230:ft(110,230),r=Rd(e,Math.cos(i)*s,Math.sin(i)*s);r.extra=!0,Vs(r)}}function Wm(e,t){let[n,i]=xt.uv(xt.hero.x,xt.hero.y),s=n+e,r=i+t;for(let a=0;a<400&&!Ei(s,r);a++){let o=a*1.2;s=n+e+Math.cos(a*2.4)*o,r=i+t+Math.sin(a*2.4)*o}return[s,r]}function Vs(e){let[t,n]=Wm(...e.home);if(ys(e),e.halves){for(let i of e.halves)xt.scene.remove(i),i.geometry.dispose(),i.material.map.dispose(),i.material.dispose();e.halves=null}Object.assign(e,{pull:0,pullT:0,stumble:!1,skid:0,short:0,twirl:0,fall:null,tip:0,tipV:0,phase:"",turn:null,turnT:0,wait:0,hurtMax:.42,hitHard:0,lying:0,mvx:0,mvy:0,bal:e.body.balance,balT:0,walked:0,lean:0,leanV:0,jerk:0,tired:0,stage:0,react:0,u:t,v:n,hp:e.max,dead:0,dir:0,cd:ft(.8,1.8),stun:0,slow:0,flash:0,vx:0,vy:0,z:e.boss?260:0,vz:0,roll:0,spin:0,state:null,st:0,guard:0,poise:0,charge:null,rage:!1,roar:0,death:null,dt:0,pooled:!1,next:"slam",step:0,mad:!1,landed:!1,side:0,act:0,hurtT:0,prone:0,moving:!1}),xt.frame(e.o,0,0,8,e.anim.rows),e.o.visible=!0,e.shadow.visible=!0}var Ei=(e,t)=>!xt.blocked(e-t,(e+t)/2)&&!Kn.some(n=>!n.gone&&Math.abs(e-n.u)<9&&Math.abs(t-n.v)<9),bi=(e,t)=>!xt.blocked(e-t,(e+t)/2);function Ea(e,t,n){Ei(e.u+t,e.v+n)?(e.u+=t,e.v+=n):Ei(e.u+t,e.v)?e.u+=t:Ei(e.u,e.v+n)&&(e.v+=n)}function Tm(e,t,n){if(!Math.hypot(t,n))return;if(Ei(e.u+t,e.v+n)){e.u+=t,e.v+=n,(e.clear=(e.clear||0)+1)>20&&(e.side=0);return}e.clear=0;let s=e.side||(e.side=Math.random()<.5?1:-1);for(let r of[.5,1,1.57,2.1,2.6,-.5,-1,-1.57,-2.1]){let a=Math.cos(r*s),o=Math.sin(r*s),l=t*a-n*o,c=t*o+n*a;if(Ei(e.u+l*2,e.v+c*2)){e.u+=l,e.v+=c,r<0&&(e.side=-s);return}}}function Cd(e,t,n){bi(e.u+t,e.v+n)?(e.u+=t,e.v+=n):bi(e.u+t,e.v)?e.u+=t:bi(e.u,e.v+n)&&(e.v+=n)}var qs=(e,t)=>((2-Math.round(Math.atan2((e+t)/2,e-t)/(Math.PI/4)))%8+8)%8,cu=(e,t)=>new rn({color:t,transparent:!0,opacity:e,depthWrite:!1,side:tn});function Qc(e,t,n,i){let s=new sn,r=new $t(new Ls(n,40).rotateX(-Math.PI/2),cu(.3,"#ff1a14")),a=new $t(new Ls(n,40).rotateX(-Math.PI/2),cu(.55,"#ff2a18")),o=new $t(new oa(n-4,n,48).rotateX(-Math.PI/2),$s({color:ai("#ff4434",1.8)}));return a.position.y=.2,o.position.y=.4,s.add(r,a,o),s.position.set(e,1.6,t),xt.scene.add(s),{G:s,u:e,v:t,r:n,t:0,time:i,fill:a}}function D1(e,t,n,i,s,r){let a=new sn,o=u=>new Yn(i,s).rotateX(-Math.PI/2).translate(i/2,0,0),l=new $t(o(),cu(.3,"#ff1a14")),c=new $t(o(),cu(.55,"#ff2a18"));return c.position.y=.3,a.add(l,c),a.position.set(e,1.6,t),a.rotation.y=-n,xt.scene.add(a),{G:a,u:e,v:t,a:n,len:i,wide:s,t:0,time:r,fill:c,lane:!0}}var _u=e=>{xt.scene.remove(e.G),e.G.traverse(t=>{t.geometry&&(t.geometry.dispose(),t.material.dispose())})},ys=e=>{e.sw&&(e.sw.stop?.(),e.sw=null),e.wind&&(_u(e.wind),e.wind=null)},Bn={x:0,y:0};function Ys(e,t,n){if(Si())return;Xi-=e,(!se||se.k==="hurt")&&wi("hurt"),nu=.28,ii(G.u,G.v,"-"+e,"#ff7a6a");let i=Math.hypot(G.u-t.u,G.v-t.v)||1,s=(G.u-t.u)/i,r=(G.v-t.v)/i;ke(s,r,e>=25?10:4),Wt("hurt");try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(e>=25?30:12)}catch{}Xs({u:G.u,v:G.v,metal:!1},e>=25?16:7,s,r);let a=(n??(e>=25?260:90))*(ee?Go/Math.sqrt(Sd().mass):1);if(ee&&(Bt.jolt=(s-r>0?1:-1)*(e>=25?5:2)),Bn.x=s*a,Bn.y=r*a,Xi<=0||n>=300){let o=Xi<=0;o&&(Xi=0),Sr=[],vr=[],yr=0,Tr=0,bd(),xt.hero.st=0,re=null,oe("cancel").style.display="none",Me&&(Me=null,qi=ri=1),qi=1,In=ru,xt.hero.dir=qs(-s,-r),wi("down"),se.died=o,Wt("down"),o&&_s("You went down","#ff7a6a")}}function cn(e,t,n,i={}){if(e.dead||e.gone)return;n===!0&&(n=1),n=n||0;let s=i.from||G,r=!i.from||i.from===G,a=i.kind||(r?N1[ni]:"cut");if(ee)return F1(e,t,n,i,s,a);t=Math.max(1,Math.round(t*ft(.92,1.08))),e.hp-=t;let o=Math.hypot(e.u-s.u,e.v-s.v)||1,l=(e.u-s.u)/o,c=(e.v-s.v)/o,u=n>0;if(e.prone=e.state==="down"?Cn(Math.min((e.stMax-e.st)/.45,e.st/.45),0,1):0,e.flash=.08,e.squash=u?.24:.12,e.mad=!0,e.boss||e.k.elite?(e.poise+=t,e.poise>=e.k.poise&&e.guard<=0&&!e.state?(e.poise=0,n=1,ii(e.u,e.v,"BROKEN","#9fe8ff",!0,e.boss?120:90),Wt("cutm",e,{rate:.8}),ln(e.u,e.v,e.boss?70:48,"#9fe8ff",.35,1.2)):n=0):(e.guard>0||e.state==="down"&&n<2)&&(n=0),i.quiet||$i(e.u-l*8,e.v-c*8,u?44:28,u),!Me&&!i.still&&(Xe=Math.max(Xe,u?.14:.07)),ii(e.u,e.v,""+t,u?"#ffce78":"#ffe9b8",u,e.boss?84:62),a==="cut"&&ke(l,c,u?12:4.5),Xs(e,u?18:7,l,c,e.boss?44:ye),u&&(ln(e.u,e.v,34,"#fff0c8",.22,.65),a==="cut")){let h={u:e.u-l*26-c*14,v:e.v-c*26+l*14},d={u:e.u+l*30+c*14,v:e.v+c*30-l*14};Yi(h,d,"#ffce78",7,.22,ye,.7)}if(i.quiet||(a==="cut"?(Wt(u?"cutbig":e.metal?"cutm":"cut",e),e.boss?Wt("junk-hurt",e,{gap:.45}):e.hp>0&&Wt(e.id+"-hurt",e,{gap:.3})):Wt("thud",e)),n>0){ys(e),e.charge=null;let h=[0,190,330,420][n]/Math.sqrt(e.mass);e.vx=l*h,e.vy=c*h,n===1?(e.state="stagger",e.st=e.boss?1.5:e.k.elite?.9:.45):(e.state="down",e.st=n===3?1.5:1.15,e.stMax=e.st+e.prone*.45,e.vz=n===3?250:120,e.spin=(l-c>=0?-1:1)*(n===3?11:6))}else!e.heavy&&e.state!=="down"&&(e.vx+=l*70,e.vy+=c*70,i.quiet||(e.stun=Math.max(e.stun,.12),e.sw&&(e.sw.stop?.(),e.sw=null)));(!e.heavy||n>0)&&(e.hurtT=.42),e.hp<=0&&Xm(e,a,l,c,u||n>1)}var N1={cutter:"cut",pipe:"pipe",pistol:"bullet",bow:"nail",rod:"shock",hook:"hook"},U1={cut:1};function F1(e,t,n,i,s,r){let a=So[r]||So.cut,o=s===G;t=Math.max(1,Math.round(t*ft(.92,1.08))),e.hp-=t;let l=Math.hypot(e.u-s.u,e.v-s.v)||1,c=(e.u-s.u)/l,u=(e.v-s.v)/l,h=um(...sd(e.dir),c,u),d=n>0,f=e.mass*zo,p=1+n*.45,v=e.state==="down";e.prone=v?Cn(Math.min((e.stMax-e.st)/.45,e.st/.45),0,1):0,e.flash=.08,e.squash=d?.2:.1,e.mad=!0;let g=t*a.jolt*hm[h]*(1+n*.35)*(e.tired>0?1.5:1);e.guard<=0&&!v&&(e.bal-=g),e.balT=1.1;let m=g/e.body.balance,_=0;if(e.guard<=0&&!v?(_=e.heavy?0:m>.5?3:m>.22?2:1,n===1&&(_=Math.max(_,e.heavy?0:3)),e.bal<=0&&(e.bal=e.body.balance,_=e.heavy?3:4,e.heavy&&e.hp>0&&(ii(e.u,e.v,"BROKEN","#9fe8ff",!0,e.boss?120:90),Wt("cutm",e,{rate:.8}),ln(e.u,e.v,e.boss?70:48,"#9fe8ff",.35,1.2))),n>=2&&!e.heavy&&(_=n===3?5:4),a.lift>=200&&!e.boss&&(_=Math.max(_,e.heavy?n>=2?4:3:5))):n>=2&&!e.boss&&!v&&(_=4),(e.boss||!e.anim.die)&&_>3&&(_=3),i.quiet||$i(e.u-c*8,e.v-u*8,d?44:28,d),!Me&&!i.still&&(Xe=Math.max(Xe,d||_>=3?.14:r==="bullet"?.025:.07)),ii(e.u,e.v,""+t,d?"#ffce78":"#ffe9b8",d,e.boss?84:62),o&&(r==="cut"||r==="pipe")&&ke(c,u,d||_>=4?12:r==="pipe"?7:4.5),r==="shock"?(e.jerk=.35,un(e.u,e.v,ye,c,u,9,["#e8fbff","#7fd8ff"],.9,fe)):r==="bullet"||r==="nail"?(Xs(e,d?9:4,c,u,e.boss?44:ye+4),e.metal&&un(e.u,e.v,ye,-c,-u,6,["#fff4dc","#ffce78"],1.3,.8)):r==="pipe"?(Xs(e,d?12:5,c,u,e.boss?44:ye),me(e.u,e.v,2,9,"#cfc8d8"),d&&Hi(e.u,e.v,50,120)):Xs(e,d?18:7,c,u,e.boss?44:ye),d&&(ln(e.u,e.v,34,"#fff0c8",.22,.65),U1[r])){let w={u:e.u-c*26-u*14,v:e.v-u*26+c*14},L={u:e.u+c*30+u*14,v:e.v+u*30-c*14};Yi(w,L,"#ffce78",7,.22,ye,.7)}i.quiet||(r==="cut"?(Wt(d?"cutbig":e.metal?"cutm":"cut",e),e.boss?Wt("junk-hurt",e,{gap:.45}):e.hp>0&&Wt((e.k.voice||e.id)+"-hurt",e,{gap:.3})):Wt("thud",e));let A=a.push*Go*p*Math.min(1.25,.6+t/60)/f*(e.boss?.5:e.heavy?.75:1),b=c-u>=0?1:-1,R=a.push<0,S=c*A,x=u*A;if(!R||!e.heavy&&l>30){e.vx+=S,e.vy+=x;let w=Math.hypot(e.vx,e.vy),L=235;w>L&&(e.vx*=L/w,e.vy*=L/w)}if(e.side3=h,_>=2?(ys(e),e.charge=null,e.mvx=e.mvy=0,_===2?e.state!=="down"&&(e.state="stagger",e.st=Math.max(e.st||0,.34)):_===3?(e.state="stagger",e.st=e.boss?1.5:e.k.elite?.9:.62,e.heavy||(e.vx+=c*50,e.vy+=u*50)):(e.state="down",e.st=_===5?1.5:1.15+Math.max(0,e.mass-1)*.35,e.stMax=e.st+e.prone*.45,e.vz=_===5?235*Math.min(1.1,1.6/f):60,e.spin=(c-u>=0?-1:1)*(_===5?11:6),e.hp>0&&Zm(e,h,c,u,_===5?"fly":""))):_===1&&!e.heavy&&(e.stun=Math.max(e.stun,.1),e.sw&&(e.sw.stop?.(),e.sw=null)),e.react=_,(!e.heavy||_>=2)&&(e.hurtMax=e.hurtT=_>=3?.5:_===2?.36:.22,e.hitHard=_),_>=2&&_<4&&!e.boss&&h==="side"&&No(e,qs(-c,-u)),e.boss){let w=e.hp<e.max*.25?3:e.hp<e.max*.5?2:e.hp<e.max*.75?1:0;for(;e.stage<w;){e.stage++,Wt("junk-hurt",e,{rate:.7}),ke(c,u,10);for(let L=0;L<5;L++)Gi(e.u,e.v,ft(30,70),[ft(9,16),ft(2,4),ft(8,13)],Vi[Math.random()*4|0],c,u,110,[12,24,40][xn]);me(e.u,e.v,8,18,"#3a343f")}}o&&!i.quiet&&(r==="cut"?(Bt.recoil=-2,Bt.rdir=[c,u]):r==="pipe"?(Bt.recoil=d?6:4,Bt.rdir=[c,u]):r==="bullet"&&(Bt.recoil=-4,Bt.rdir=[c,u])),e.hp<=0&&Xm(e,r,c,u,d||_>=3,n)}var Zs=["#4a3b34","#2e2a33","#5d4a3a","#77707f"],Vi=["#7a5238","#6a6674","#3a3742","#c9a04a"],O1=["#7a1216","#9b2a22","#4c1013"];function Xm(e,t,n,i,s,r=0){e.hp=0,e.dead=.001,e.pull=0,ys(e),e.charge=null;let a=e.state;e.state=null;let o=e.boss?44:ye;if(e.boss){e.death="boss",e.vx=e.vy=0,e.next=0,Ir=1.5,ri=1.28,zn=e,_s(e.k.n.toUpperCase()+" FALLS","#ffce78"),Wt("junk-die",e),Xe=.35;return}if(Xe=Math.max(Xe,Me?0:.15),$i(e.u,e.v,66,!0),Wt((e.k.voice||e.id)+"-die",e),!e.anim.die){e.death="apart",e.vx=e.vy=0;return}if(ee){let l=So[t]||So.cut,u=r>=2||l.lift>=200?"fly":t==="bullet"||t==="nail"?"spin":t==="shock"?"crumple":e.side3==="back"?"slide":e.side3==="side"?"spin":s?"topple":"crumple";if(u===Rm){let d={crumple:"topple",topple:"spin",spin:"slide",slide:"topple",fly:"spin"}[u];Math.random()<.7&&(u=d)}Rm=u;let h=Math.min(330,Math.max(100,Math.abs(l.push))*(1+r*.4)*Go/Math.sqrt(e.mass*zo))*(u==="crumple"?.18:u==="slide"?1.25:1);{e.o.scale.set(e.s,e.s,e.s),e.vx=n*h,e.vy=i*h,u==="fly"&&(e.vz=ft(170,240)/Math.sqrt(e.mass));let d=!!e.fall;e.death="drawn",Zm(e,e.side3||"front",n,i,u),d||(t==="shock"?e.wait=.45:u==="topple"&&(t==="bullet"||t==="nail")&&(e.wait=.22)),Xs(e,26,n,i,o);let f=[12,24,40][xn];if(e.id!=="stray"&&Gi(e.u,e.v,48*e.s,[7,6,7],e.metal?"#6a6674":"#4a3b34",n,i,h*.7,f),e.id!=="stray"&&Gi(e.u,e.v,24,[18,2.5,2.5],"#5d6270",n,i,h*.45,f),e.metal){for(let p=0;p<6;p++)Gi(e.u,e.v,ft(14,40),[ft(4,9),ft(2,3),ft(4,8)],Vi[Math.random()*4|0],n,i,h*.6,f);un(e.u,e.v,o,n,i,30,["#ffce78","#2ff3ff","#fff"],1.5,fe),me(e.u,e.v,7,16),e.short=1.6}return}}if(e.death=t==="blast"?"thrown":t==="slam"||t==="bump"?"crumple":s&&(en||e.metal)?"cut":"topple",Xs(e,34,n,i,o),e.death==="thrown"){let l=ft(230,300)/Math.sqrt(e.mass);e.vx=n*l,e.vy=i*l,e.vz=ft(250,310),e.spin=(n-i>=0?-1:1)*ft(11,16),en===2&&!e.metal&&si(e.u,e.v,o,9,O1,n,i)}else e.death==="cut"?(k1(e,n,i),e.vx=e.vy=0):(e.vx=n*(e.death==="crumple"?30:170),e.vy=i*(e.death==="crumple"?30:170),e.spin=(n-i>=0?-1:1)*(e.death==="crumple"?2.5:5));e.metal?(si(e.u,e.v,o,18,Vi,n,i,1.2),un(e.u,e.v,o,n,i,30,["#ffce78","#2ff3ff","#fff"],1.5,fe),me(e.u,e.v,7,16),ke(n,i,11)):en||me(e.u,e.v,7,14,"#8b8390")}var Am={},Rm="",B1={stray:{rows:37,foot:86,tall:58,walk:[1,8],atk:[9,8],up:3,hit:[17,5],die:[22,7],front:[29,8]},brute:{rows:37,foot:86,tall:62,walk:[1,8],atk:[9,8],up:3,hit:[17,5],die:[22,7],front:[29,8]},junk:{rows:32,foot:86,tall:59,walk:[1,8],atk:[9,10],up:4,hit:[19,5],die:[24,8]},punk:{rows:28,foot:72,tall:55,walk:[1,6],atk:[7,8],up:4,hit:[15,6],die:[21,7]},crusher:{rows:28,foot:73,tall:57,walk:[1,6],atk:[7,8],up:4,hit:[15,6],die:[21,7]},...pm};function qm(e){let t=e.anim,n=e.wind,i=(o,l)=>o[0]+Cn(l*o[1]|0,0,o[1]-1),s=()=>{let o=t.walk[1],l=(ee?(e.charge?.5:1)*e.walked/(e.stride*e.s)*o:e.t*1.3)|0;return t.walk[0]+(l%o+o)%o};if(ee&&e.fall){if(e.wait>0)return t.hit[0]+(e.jerk>0||e.death&&e.wait>.2?2+(gn*22|0)%2:3);let o=t[e.fall]||t.die;return o[0]+Cn(Math.round(e.tip*(o[1]-1)),0,o[1]-1)}if(!ee&&e.state==="down")return t.die?t.die[0]+Math.round((t.die[1]-1)*Cn(Math.min((e.stMax-e.st)/.45,e.st/.45),0,1)):t.hit[0]+2;let r=t.atk[1]-1,a=n?n.lane?t.atk[0]+Math.min(1,n.t*4|0):n.time-n.t<.07?t.atk[0]+t.up:t.atk[0]+Math.min(t.up-1,n.t/n.time*1.7*t.up|0):e.act>0?t.atk[0]+(o=>o<.6?t.up+1+(o*4|0)%2*(o>.15?1:0):Math.min(r,r-1+((o-.6)*5|0)))(1-e.act/(e.actMax||.4)):null;if(e.heavy&&a!==null&&e.state!=="stagger")return a;if(e.hurtT>0){let o=1-e.hurtT/e.hurtMax,l=t.hit[0];return e.side3==="back"&&t.front?t.front[0]+(o<.7?1:0):e.hitHard<2?l+(o<.45?2:o<.75?1:0):o<.34?l+(o<.08?2:3):ee&&e.stumble?s():l+(o<.75?4:0)}return ee&&e.state==="stagger"?e.stumble?s():e.heavy?t.hit[0]+((gn*2.2|0)%2?4:0):t.hit[0]+(e.st>.12?4:0):e.state==="stagger"?t.hit[0]+4:a!==null?a:e.moving?s():0}function No(e,t){e.turn=t,e.turnT=0}function Ym(e,t){if(e.turn===null||(e.turnT-=t)>0)return;if(e.twirl>0){e.twirl--,e.dir=(e.dir+1)%8,e.turnT=.045;return}let n=((e.turn-e.dir)%8+12)%8-4;if(!n){e.turn=null;return}e.dir=(e.dir+(n>0?1:7))%8,e.turnT=e.mass>2?.07:.04}function Zm(e,t,n,i,s){let r=e.anim,a=e.fall&&e.tip>.8;if(e.act=0,e.stumble=!1,e.wait=0,a){e.phase="lie",e.lying=0,e.tip=1,e.vz<60&&(e.vz=70);return}let o=!1;for(let c=8;c<40;c+=6)bi(e.u+n*c,e.v+i*c)||(o=!0);e.phase="fall",e.lying=0,e.tip=Math.max(e.tip,.08);let l=Math.sqrt(e.mass);r.front&&(t==="back"||s==="slide"&&t!=="front")?(e.fall="front",No(e,qs(n,i)),e.tipV=2.2/l):r.front&&(o||s==="crumple")?(e.fall="front",No(e,qs(-n,-i)),e.tipV=.5/l):(e.fall="die",No(e,qs(-n,-i)),e.tipV=(s==="fly"?3.4:1.9)/l,s==="spin"?(e.twirl=4+(Math.random()*3|0),e.tipV*=.6):t==="back"&&!r.front&&(e.turn=null))}function _d(e,t){let n=e.anim;if(e.turnT-=0,Ym(e,t),!(e.wait>0&&(e.wait-=t,e.wait>0))){if(e.phase==="fall"){let i=e.z>5;if(e.tipV+=(e.mass>2?8:13)*Math.sin(Math.max(.1,e.tip)*Math.PI/2)*t,e.tip+=e.tipV*t,i&&(e.tip=Math.min(e.tip,.74)),e.tip>=1){e.tip=1,e.phase="lie",e.lying=0;let s=e.mass>2;Wt("thud",e,{rate:s?.75:1}),me(e.u,e.v,s?8:3,s?17:10),Hi(e.u,e.v,s?70:34,s?160:70),ke(0,1,s?9:2.5),e.vz=Math.max(e.vz,s?26:48),en&&!e.metal&&(e.dead||e.hp<e.max*.5)&&Gn(gu[Math.random()*4|0],e.u,e.v,20,"#7a1216",11)}}else if(e.phase==="lie"){e.lying+=t;let i=e.mass>2?1.15:.72;!e.dead&&e.st<=i&&e.z<=0&&(e.phase="rise",e.riseT=0,e.riseMax=Math.max(.3,e.st),e.fall==="die"&&n.front&&(e.fall="front",e.dir=(e.dir+4)%8,me(e.u,e.v,2,8)))}else if(e.phase==="rise"){e.riseT+=t;let i=Math.min(1,e.riseT/e.riseMax),s=i<.35?i/.35*.4:i<.55?.4:.4+(i-.55)/.45*.6;e.tip=1-s}}}function k1(e,t,n){let i=e.id+e.dir,s=Am[i];s||(s=Am[i]=[0,1].map(r=>{let a=document.createElement("canvas");a.width=e.fw,a.height=e.h;let o=a.getContext("2d"),l=e.h*.55;return o.beginPath(),r?(o.moveTo(0,0),o.lineTo(e.fw,0),o.lineTo(e.fw,l-9),o.lineTo(0,l+7)):(o.moveTo(0,l+7),o.lineTo(e.fw,l-9),o.lineTo(e.fw,e.h),o.lineTo(0,e.h)),o.closePath(),o.clip(),o.drawImage(e.img,e.dir*e.fw,0,e.fw,e.h,0,0,e.fw,e.h),a})),e.halves=s.map(r=>{let a=xt.stand(r,e.fw,e.h,e.foot);return a.scale.set(e.s,e.s,e.s),a.material.transparent=!1,a.position.set(e.u,0,e.v),a}),e.cut=[t,n],e.o.visible=!1,xs(e.u,e.v,Math.atan2(n,t)-1.3,2.6,34,.2,{color:"#ffffff"}),Yi({u:e.u-22,v:e.v+22},{u:e.u+22,v:e.v-22},"#ffffff",5,.18,ye,1.4)}function Ma(e,t,n,i,s,r){let a=Math.sin(s)*r,o=r*(1-Math.cos(s));e.position.set(t+a*.707,i+o,n-a*.707),e.rotation.set(0,Math.PI/4,s,"YXZ"),_m(e,s)}function vd(e,t){let n=Math.hypot(e.vx,e.vy);if((e.z>0||e.vz>0)&&(e.vz-=720*t,e.z+=e.vz*t,e.roll+=e.spin*t,e.z<=0&&(e.z=0,e.vz<-140?(e.boss?e.landed||(e.landed=!0,X1(e)):(Wt("thud",e),me(e.u,e.v,3,10),!e.metal&&en&&Gn(gu[Math.random()*4|0],e.u,e.v,22,"#7a1216",11)),e.vz=-e.vz*.28,e.spin*=.35,e.vx*=.6,e.vy*=.6):e.vz=0)),n<4){e.vx=e.vy=0;return}let i=e.u+e.vx*t,s=e.v+e.vy*t;if(Ei(i,s))e.u=i,e.v=s;else{let r=!Ei(i,e.v);n>150&&!e.boss?z1(e,n,r):Ea(e,e.vx*t,e.vy*t);let a=ee?e.body.bounce:.18;r?e.vx*=-a:e.vy*=-a}for(let r of Kn)!r.gone&&!r.lit&&n>150&&Math.hypot(r.u-e.u,r.v-e.v)<19&&Pr(r,.25);if(n>150){for(let r of ae)if(r!==e&&!r.dead&&r.z<20&&Math.hypot(r.u-e.u,r.v-e.v)<(e.k.radius+r.k.radius)*.8&&!(e.bumped===r&&e.bumpT>0)){e.bumped=r,e.bumpT=.4;let a=Math.round(n/22);Wt("thud",e),$i((e.u+r.u)/2,(e.v+r.v)/2,36,!0),ke(e.vx,e.vy,6);let o=e.vx,l=e.vy;e.vx*=.35,e.vy*=.35,cn(r,a,r.mass<=e.mass?2:0,{kind:"bump",from:{u:e.u,v:e.v},quiet:!0}),r.dead||(r.vx=o*.6/Math.sqrt(r.mass),r.vy=l*.6/Math.sqrt(r.mass)),e.dead||cn(e,a,0,{kind:"bump",from:{u:r.u,v:r.v},quiet:!0,still:!0})}}if(ee){if(e.z<=0){let r=Math.max(0,1-(e.fall||e.state==="stagger"?560:900)*t/Math.max(n,1));e.vx*=r,e.vy*=r}}else{let r=Math.exp(-t*(e.z>0?.6:6.5));e.vx*=r,e.vy*=r}}function z1(e,t,n){let i=ee?0:Math.round(t/14),s=n?Math.sign(e.vx):0,r=n?0:Math.sign(e.vy);if(Xe=Math.max(Xe,Me?0:.12),Wt("thud",e),Wt(e.metal?"cutm":"cut",e,{rate:.8}),ke(s,r,11),$i(e.u+s*9,e.v+r*9,56,!0),me(e.u+s*7,e.v+r*7,6,14,"#9a93a6"),si(e.u+s*7,e.v+r*7,ye,5,Zs,-s,-r,.6),Gn(Cr,e.u+s*6,e.v+r*6,34,"#0b090e",8),ii(e.u,e.v,ee?"CRUNCH":"SLAM","#ffce78",!1,88),en&&!e.metal&&G1(e.u+s*8,e.v+r*8,s,r),ee){e.fall==="die"&&e.phase==="fall"&&e.anim.front&&(e.fall="front",e.tip=Math.min(e.tip,.2),e.tipV=.4,e.turn=null,e.dir=qs(-s,-r)),!e.dead&&e.state?(e.st+=.55,e.stMax&&(e.stMax+=.55)):!e.dead&&!e.boss&&(e.state="stagger",e.st=.8,ys(e)),Hi(e.u,e.v,40,90);return}e.dead||cn(e,i,0,{kind:"slam",from:{u:e.u-s*10,v:e.v-r*10},quiet:!0,still:!0})}function G1(e,t,n,i){if(n>0||i>0)return;let s=new $t(new Yn(30,30),new rn({map:gu[Math.random()*4|0],color:"#7a1216",transparent:!0,depthWrite:!1,side:tn}));s.position.set(e+n*1,ye*.9,t+i*1),s.userData.blood=!0,Ws.push(s),n&&(s.rotation.y=Math.PI/2),Hn(s,10,r=>{s.userData.gone&&(s.visible=!1),s.material.opacity=r<.7?.9:(1-r)*3,s.position.y=ye*.9-r*8})}var uu=["#fff2b0","#ffb030","#ff6a1a","#d8321a"];function H1(){let e=document.createElement("canvas");e.width=20,e.height=28;let t=e.getContext("2d"),n=(i,s,r,a,o)=>{t.fillStyle=o,t.fillRect(i,s,r,a)};n(2,3,16,24,"#0b090e"),n(3,4,14,22,"#8a3a22"),n(3,4,4,22,"#a8502c"),n(14,4,3,22,"#5c2416"),n(3,8,14,2,"#3a2218"),n(3,20,14,2,"#3a2218");for(let i=0;i<14;i++)n(3+i,13+(i>>1&1),1,3,i>>1&1?"#e8c23a":"#2a2620");return n(4,3,12,2,"#c0703a"),e}var Cm;function Jm(){for(let[e,[t,n]]of L1.entries()){let i=Kn[e];if(!i){let a=xt.stand(Cm||(Cm=H1()),20,28,27);a.material.transparent=!1,i=Kn[e]={o:a,shadow:xt.blob(9)}}i.gone=!0;let[s,r]=Wm(t,n);Object.assign(i,{u:s,v:r,gone:!1,lit:0}),i.o.visible=i.shadow.visible=!0,i.o.position.set(s,0,r),i.shadow.position.set(s,.6,r)}}var Pr=(e,t)=>{!e.gone&&!e.lit&&(e.lit=t)};function pd(e,t){let n=!1;for(let i=1;i<20;i++){let s=e.u+(t.u-e.u)*i/20,r=e.v+(t.v-e.v)*i/20;if(xt.M.buildings.some(a=>s>a.u0&&s<a.u1&&r>a.v0&&r<a.v1))return 0;xt.M.cars.some(({box:a})=>s>a[0]&&s<a[2]&&r>a[1]&&r<a[3])&&(n=!0)}return n?.5:1}function vu(e,t,n,i){let s={u:e,v:t},r=Math.hypot(e-G.u,t-G.v)/te,a=Cn(1-(r-1)/9,.15,1);Pn(e,t,"#fff0c0",36e3,.5,420,60),Pn(e,t,"#ff6a20",26e3,.9,300,26),Ar(e,t,n*2.6,"#ff8a30",.7,1.1),$i(e,t,n*2.4,!0);for(let c=0;c<wr(14);c++){let u=new Is(new os({map:Bm,color:ai(uu[c%4],1.3),transparent:!0,depthWrite:!1,blending:us})),h=ft(0,fe),d=ft(.1,.55)*n,f=ft(14,64),p=ft(.7,1.2)*n*.8,v=ft(.3,.62);Hn(u,v,g=>{let m=1-(1-g)*(1-g);u.position.set(e+Math.cos(h)*d*m,8+f*m,t+Math.sin(h)*d*m),u.scale.setScalar(p*(.4+m)),u.material.opacity=g<.45?.95:(1-g)*1.7})}ln(e,t,n*1.15,"#fff2c8",.26,1.6),ln(e,t,n*1.6,"#ff9a40",.45,.9),un(e,t,ye,1,0,wr(46),uu,1.9,fe),si(e,t,12,16,["#2e2a33","#5d4a3a","#77707f","#8a3a22"],0,0,1.25);for(let c=0;c<wr(3);c++)Uo(c*.12,()=>me(e+ft(-n,n)*.4,t+ft(-n,n)*.4,5,n*.45,"#4a444f"));Gn(Do,e,t,n*2.1,"#ffffff",14,1),Gn(Cr,e,t,n*1.5,"#0b090e",14),Wt("boom",{u:e,v:t}),r<3&&Wt("ring",null,{delay:.15}),ke(G.u-e||.3,G.v-t||1,24*a),Xe=Math.max(Xe,Me?0:.1*a);for(let c of ae)if(!c.dead){let u=Math.max(0,Math.hypot(c.u-e,c.v-t)-c.k.radius*.6),h=u<=n?pd(s,c):0;h&&cn(c,i*h*(1-.45*u/n),u<n*.55?3:2,{kind:"blast",from:s,quiet:!0,still:!0})}let o=Math.hypot(G.u-e,G.v-t),l=o<=n+4?pd(s,G):0;l&&Ys(Math.round(i*.5*l),s,o<n*.6?330:220);for(let c of Kn)!c.gone&&Math.hypot(c.u-e,c.v-t)<=n+10&&pd(s,c)&&Pr(c,.16+ft(0,.1));for(let c of Zi){let u=c.m.position.x-e,h=c.m.position.z-t,d=Math.hypot(u,h)||1;d<n*1.4&&(c.x+=u/d*140,c.z+=h/d*140,c.w+=110)}}function V1(e){for(let t of Kn)if(t.gone&&(t.wait-=e)<=0&&Math.hypot(t.u-G.u,t.v-G.v)>2*te&&!ae.some(n=>!n.dead&&Math.hypot(n.u-t.u,n.v-t.v)<30)&&(t.gone=!1,t.o.visible=t.shadow.visible=!0,me(t.u,t.v,4,12,"#9fe8ff")),!t.gone&&t.lit){t.lit-=e;let n=(gn*14|0)%2;t.o.material.emissive.setRGB(n?.8:.2,n?.25:0,0),Math.random()<.4&&un(t.u,t.v,24,0,-1,1,uu,.4,fe),t.lit<=0&&(t.gone=!0,t.wait=12,t.lit=0,t.o.visible=t.shadow.visible=!1,t.o.material.emissive.setRGB(0,0,0),vu(t.u,t.v,2*te,55))}}var Wi=0;function yd(e,t,n){if(Wi>0||Me||Si()||!xt)return;Wi=6,Js(e,t),wi("slash",{w:.1,a:"hook"});let i=4.5*te*Math.max(.3,n),s=G.u,r=G.v;for(let o=6;o<=i;o+=6){let l=G.u+xe.u*o,c=G.v+xe.v*o;if(!bi(l,c)&&xt.M.buildings.some(u=>l>u.u0&&l<u.u1&&c>u.v0&&c<u.v1))break;s=l,r=c}let a=new $t(xu,new Qe({color:"#8d8d99",emissive:"#331100"}));a.scale.set(9,4,4),xt.scene.add(a),wa.push({o:a,t:0,u0:G.u,v0:G.v,u:s,v:r,w:null}),Wt("throw")}function W1(e){for(let t=wa.length-1;t>=0;t--){let n=wa[t];n.t+=e;let i=Math.min(1,n.t/.35);if(n.o.position.set(n.u0+(n.u-n.u0)*i,3+Math.sin(i*Math.PI)*46+(1-i)*ye,n.v0+(n.v-n.v0)*i),i<1)n.o.rotation.z+=e*18;else{n.w||(n.w=Qc(n.u,n.v,2*te,.9),Wt("fuse",n)),n.w.t+=e;let s=Math.min(1,n.w.t/n.w.time);n.w.fill.scale.set(s,1,s),n.o.material.emissive.setRGB((n.w.t*12|0)%2?1:.1,.1,0),s>=1&&(_u(n.w),xt.scene.remove(n.o),n.o.material.dispose(),wa.splice(t,1),vu(n.u,n.v,2*te,65))}}}var zn=null,Ir=0;function X1(e){Wt("junk-enter",e),ke(0,1,18),ln(e.u,e.v,90,"#ffb060",.45,1.2),ln(e.u,e.v,130,"#ff5a3a",.6,.8),me(e.u,e.v,14,24),Gn(Cr,e.u,e.v,120,"#0b090e",20),si(e.u,e.v,4,14,Zs,0,0,1.1),Math.hypot(G.u-e.u,G.v-e.v)<2.4*te&&Ys(15,e,260);for(let t of ae)t!==e&&!t.dead&&Math.hypot(t.u-e.u,t.v-e.v)<2.4*te&&cn(t,4,2,{kind:"bump",from:e,quiet:!0,still:!0})}function q1(e,t,n,i){if(e.boss){if(e.next==="charge"&&t>2){let o=Math.atan2(i,n),l=0;for(;l<8*te&&bi(e.u+n*(l+12),e.v+i*(l+12));)l+=8;if(l>2*te){e.wind=D1(e.u,e.v,o,l,46,e.rage?.8:1.1),e.sw=Wt("junk-wind-charge",e,{rate:1.1/e.wind.time}),ii(e.u,e.v,"!","#ff5a4a",!0,120),e.next="slam";return}}t<3.4&&(e.wind=Qc(e.u,e.v,3*te,e.rage?1.15:1.6),e.wind.slam=!0,e.sw=Wt("junk-wind-slam",e,{rate:1.6/e.wind.time}),ii(e.u,e.v,"!","#ff5a4a",!0,120)),e.next="charge";return}if(e.k.gun){if(t>e.k.gun)return;e.wind=Qc(G.u,G.v,.7*te,e.k.elite?1.3:.9),e.wind.shot=!0,e.sw=Wt((e.k.voice||e.id)+"-wind",e),e.k.elite&&ii(e.u,e.v,"!","#ff5a4a",!0,96);return}let s=e.k.elite?e.k.reach+.5:e.k.reach;if(t>s)return;let r=e.k.elite?1.3*te:Math.min(t,1)*te,a=(e.k.elite?1.5:.75)*te;e.wind=Qc(e.u+n*r,e.v+i*r,a,e.k.elite?1.15:.55),e.sw=Wt((e.k.voice||e.id)+"-wind",e),e.k.elite&&ii(e.u,e.v,"!","#ff5a4a",!0,96)}function Y1(e,t){if(t.lane)e.charge={du:Math.cos(t.a),dv:Math.sin(t.a),left:t.len,hit:!1},Wt("junk-charge",e);else if(t.shot){let n=Math.atan2(t.v-e.v,t.u-e.u),i={u:e.u+Math.cos(n)*22,v:e.v+Math.sin(n)*22};$i(i.u,i.v,e.k.elite?40:26,!0),Pn(i.u,i.v,"#ffc070",12e3,.14,180),Yi(i,t,"#ffe2a0",e.k.elite?6:4,.16,ye+8,1.3),un(t.u,t.v,6,Math.cos(n),Math.sin(n),8,["#fff4dc","#ffce78"],.8),me(i.u,i.v,2,8),br("gun"),e.vx-=Math.cos(n)*(e.heavy?25:55),e.vy-=Math.sin(n)*(e.heavy?25:55),Math.hypot(G.u-t.u,G.v-t.v)<=t.r+4&&Ys(e.k.dmg,e)}else if(t.slam){let{u:n,v:i,r:s}=t;if(Hi(n,i,s*1.6,240),ee&&ld())for(let r=0;r<8;r++){let a=ft(0,fe);Gi(n+Math.cos(a)*s*.4,i+Math.sin(a)*s*.4,6,[ft(4,9),ft(3,6),ft(4,9)],Zs[r%4],Math.cos(a),Math.sin(a),150,[12,24,40][xn])}Wt("junk-slam",{u:n,v:i}),Pn(n,i,"#ff6a30",3e4,.35,330),ke(0,1,16),ln(n,i,s*1.1,"#ff7a3a",.45),ln(n,i,s*.7,"#fff0c8",.3),me(n,i,14,26),un(n,i,6,1,0,34,["#ffce78","#ff6a3a"],1.1,fe),Gn(Cr,n,i,s*2,"#0b090e",16),si(n,i,6,18,Zs,0,0,1.2),Math.hypot(G.u-n,G.v-i)<=s+4&&Ys(70,e,340);for(let r of ae)r!==e&&!r.dead&&Math.hypot(r.u-n,r.v-i)<=s&&cn(r,12,3,{kind:"blast",from:{u:n,v:i},quiet:!0,still:!0});for(let r of Kn)!r.gone&&Math.hypot(r.u-n,r.v-i)<=s&&Pr(r,.3)}else if(Math.hypot(G.u-t.u,G.v-t.v)<=t.r+4&&Ys(e.id==="crusher"?45:e.k.dmg,e),e.k.elite){Wt("crusher-attack",e),Hi(t.u,t.v,t.r*1.5,150),ke(0,1,8),ln(t.u,t.v,t.r*1.15,"#ff7a3a",.4),Pn(t.u,t.v,"#ff6a30",26e3,.3),me(t.u,t.v,9,22),Gn(Cr,t.u,t.v,t.r*1.7,"#0b090e",9),si(t.u,t.v,5,8,Zs);for(let n of ae)n!==e&&!n.dead&&!n.heavy&&Math.hypot(n.u-t.u,n.v-t.v)<=t.r&&cn(n,8,2,{kind:"bump",from:e,quiet:!0,still:!0})}else Wt("punk-attack",e),xs(e.u,e.v,Math.atan2(t.v-e.v,t.u-e.u)-1,2,26,.18,{color:"#ff5a3a",k:1.2}),e.vx+=(t.u-e.u)*6,e.vy+=(t.v-e.v)*6;ee&&e.heavy&&(e.tired=t.slam?1.2:t.lane?0:.7),e.cd=e.boss?e.rage?1.4:2.4:e.k.elite?2.6:ft(1.3,2)}function Z1(e,t){e.dead+=Zt;let n=e.dead;if(e.death==="apart"){let i=e.anim.hit[0];if(xt.frame(e.o,e.dir,i+1+(n*16|0)%3,8,e.anim.rows),e.set(0,0,0,0),Ma(e.o,e.u+ft(-1,1)*n*3,e.v,0,0,0),e.o.material.emissive.setRGB(0,0,0),n>.8&&e.o.visible){e.o.visible=e.shadow.visible=!1;let s=e.k.tier===2?16:6;for(let r=0;r<s;r++){let a=r/s*fe;Gi(e.u,e.v,ft(8,34)*e.s,[ft(5,13),ft(2,6),ft(5,11)],(e.metal?Vi:Zs)[r%4],Math.cos(a),Math.sin(a),ft(50,140),[12,24,40][xn])}me(e.u,e.v,e.k.tier===2?18:7,20,"#8b8390"),si(e.u,e.v,24,e.k.tier===2?22:9,e.metal?Vi:Zs,0,0,1),Wt("thud",e),ke(0,1,e.k.tier===2?12:3)}n>4&&(e.extra?Mr(e):Vs(e));return}if(e.death==="drawn"){e.jerk-=Zt,vd(e,Zt),_d(e,Zt),e.o.scale.set(e.s,e.s,e.s),e.set(0,0,0,0),Ma(e.o,e.u,e.v,e.z,0,0),xt.frame(e.o,e.dir,qm(e),8,e.anim.rows),e.o.material.emissive.setRGB(0,0,0),e.o.visible=n<4.4||(n*12|0)%2===0,e.shadow.position.set(e.u,.7,e.v),e.shadow.scale.setScalar(1+e.tip*.5),e.shadow.visible=n<4.4,e.short>0&&(e.short-=Zt,Math.random()<.3&&un(e.u+ft(-10,10),e.v+ft(-10,10),ft(4,24),0,-1,3,["#9fe8ff","#fff"],.7,fe)),e.phase==="lie"&&e.lying>.25&&!e.pooled&&en&&(e.pooled=!0,Gn(fd,e.u,e.v,e.heavy?58:36,e.metal?"#0d0c10":"#5c0c10",13,.8,1.6)),n>5.2&&(e.shadow.scale.setScalar(1),e.extra?Mr(e):Vs(e));return}if(e.death==="boss"){if(e.o.position.set(e.u+ft(-3,3),0,e.v+ft(-3,3)),e.o.material.emissive.setRGB((n*10|0)%2?.13:.02,.02,0),n<2&&(e.next-=Zt)<=0){e.next=.09+Math.max(0,.2-n*.09);let i=e.u+ft(-26,26),s=e.v+ft(-26,26),r=ft(12,66);if($i(i,s,ft(30,56),!0),Pn(i,s,"#ffb060",17e3,.2),un(i,s,r,1,0,14,uu,1.2,fe),si(i,s,r,3,Vi),ee){let a=ft(0,fe);Gi(i,s,r,[ft(9,17),ft(2,4),ft(8,14)],Vi[Math.random()*4|0],Math.cos(a),Math.sin(a),90,[12,24,40][xn])}Wt("junk-hurt",{u:i,v:s},{gap:.15}),ke(ft(-1,1),ft(-1,1),7)}if(ee){let i=Cn((n-.55)/.22,0,1),s=Cn((n-1.35)/.2,0,1);e.set(0,0,0,0);let r=e.anim.die;xt.frame(e.o,e.dir,n<.55?e.anim.hit[0]+2+(n*14|0)%2:r[0]+Math.min(r[1]-1,(i*.45+s*.55)*r[1]|0),8,e.anim.rows),(n-Zt<.77&&n>=.77||n-Zt<1.55&&n>=1.55)&&(ke(0,1,11),me(e.u,e.v,9,20),Wt("junk-step",e),Hi(e.u,e.v,70,120))}if(n>=2&&e.o.visible){if(e.o.visible=e.shadow.visible=!1,ee){for(let i=0;i<14;i++){let s=i/14*fe;Gi(e.u,e.v,ft(20,60),[ft(7,18),ft(2,5),ft(7,14)],Vi[i%4],Math.cos(s),Math.sin(s),ft(120,260),[12,24,40][xn])}Gi(e.u,e.v,90,[13,7,13],"#d8d8dc",.2,.2,60,[12,24,40][xn])}vu(e.u,e.v,3*te,30),si(e.u,e.v,40,44,Vi,0,0,1.7),en&&Gn(fd,e.u,e.v,110,"#0d0c10",22,.8,2.5),J1(e.u,e.v),ri=1,zn=null}n>9&&(e.extra?Mr(e):Vs(e));return}if(e.death==="cut"){let[i,s]=e.halves||[];if(i){let r=Math.min(1,n/.7),a=r*r,o=e.cut[0]-e.cut[1]>=0?1:-1,l=e.tall*e.s*.4;Ma(i,e.u+e.cut[0]*26*r,e.v+e.cut[1]*26*r,Math.max(-l*.9,Math.sin(r*Math.PI)*12-a*l*.9),-o*a*1.5,l),Ma(s,e.u,e.v,0,o*Math.max(0,r-.45)*2.6,l*.3),n<.55&&Math.random()<.5&&Xs(e,3,e.cut[0]*.3,e.cut[1]*.3,e.h*.45),i.visible=s.visible=n<3.5||n<4.2&&(n*12|0)%2===0}}else{if(n<1.6&&vd(e,Zt),e.z<=0&&e.vz===0){let s=Math.sign(e.spin||1)*(Math.PI/2+Math.round((Math.abs(e.roll)-Math.PI/2)/Math.PI)*Math.PI);e.roll+=(s-e.roll)*Math.min(1,Zt*14)}let i=e.anim&&e.anim.die;e.o.scale.set(e.s,e.s,e.s),Ma(e.o,e.u,e.v,e.z,i?0:e.roll,e.tall*e.s*.42),i&&xt.frame(e.o,e.dir,i[0]+Math.min(i[1]-1,Math.round((i[1]-1)*e.prone)+n/.1|0),8,e.anim.rows),e.o.visible=n<3.5||n<4.2&&(n*12|0)%2===0,e.o.material.emissive.setRGB(0,0,0)}e.shadow.position.set(e.u,.7,e.v),e.shadow.visible=n<3.5&&e.death!=="cut",n>.45&&!e.pooled&&en&&(e.pooled=!0,Gn(fd,e.u,e.v,e.heavy?58:36,e.metal?"#0d0c10":"#5c0c10",13,.8,1.6)),n>7&&(e.extra?Mr(e):Vs(e))}function J1(e,t){for(let n=0;n<14;n++){let i=["#ffce78","#2ff3ff","#c46bff","#8ff0b0"][n%4],s=new Is(new os({map:Om,color:ai(i,1.4),transparent:!0,blending:us,depthWrite:!1})),r=n/14*fe+ft(-.2,.2),a=ft(34,86),o=ft(60,110);s.scale.setScalar(13),Hn(s,6,l=>{let c=Math.min(1,l*6/.8),u=e+Math.cos(r)*a*c,h=t+Math.sin(r)*a*c;s.position.set(u,4+Math.sin(c*Math.PI)*o,h),s.material.opacity=l<.8?1:(1-l)*5,s.scale.setScalar(11+Math.sin(l*60+n)*2.5)})}Wt("loot",{u:e,v:t})}function Im(e,t,n,i){let s=e.body,r=Math.hypot(e.mvx,e.mvy),a=Math.hypot(t,n),o=Math.max(.5,zo),l=t,c=n;if(r>8&&a>8){let v=Math.atan2(e.mvy,e.mvx),g=Math.atan2(n,t),m=Math.atan2(Math.sin(g-v),Math.cos(g-v));Math.abs(m)>2&&r>55&&s.grip<.7&&(e.skid||(e.skid=.32,me(e.u,e.v,3,9,"#8b8390")));let _=Cn(m,-s.turn*i/o,s.turn*i/o),A=v+_;l=Math.cos(A)*a,c=Math.sin(A)*a}e.skid>0&&(e.skid=Math.max(0,e.skid-i),l=c=0);let u=(Math.hypot(l,c)>r?s.accel:s.brake*(e.skid>0?s.grip+.3:1))/o,h=l-e.mvx,d=c-e.mvy,f=Math.hypot(h,d),p=u*i;f<=p?(e.mvx=l,e.mvy=c):(e.mvx+=h/f*p,e.mvy+=d/f*p)}function Pm(e,t){if(e.dead)return Z1(e,t);ee&&(e.balT-=t,e.balT<=0&&(e.bal=Math.min(e.body.balance,e.bal+e.body.balance*.4*t)),e.jerk-=Zt,e.tired-=t);let n=e.u,i=e.v;if(Ym(e,t),e.flash-=Zt,e.slow-=t,e.cd-=t,e.guard-=t,e.squash=(e.squash||0)-Zt,e.bumpT-=t,e.boss&&!e.rage&&e.hp<e.max*.5&&(e.rage=!0,e.roar=1.1,e.act=0,e.tired=0,ys(e),e.charge=null,e.state=null,e.roll=0,Wt("junk-phase",e),_s("ENRAGED","#ff5a3a"),ke(0,1,14),ln(e.u,e.v,100,"#ff3a2a",.6,1.4),Pn(e.u,e.v,"#ff3a2a",3e4,.8,360),si(e.u,e.v,50,14,Vi),Math.hypot(G.u-e.u,G.v-e.v)<3*te&&Ys(5,e,280)),e.act-=t,e.hurtT-=t,e.moving=!1,(e.vx||e.vy||e.z>0||e.vz)&&vd(e,t),e.dead)return;let s=yi(e,G),r=(G.u-e.u)/(s*te||1),a=(G.v-e.v)/(s*te||1),o=0,l=0;if(e.pull&&!(Me&&Me.caught.has(e))){let c=Math.hypot(G.u-e.u,G.v-e.v);c<=e.pull||c<20||(e.pullT=(e.pullT||0)+t)>.6?e.pull=e.pullT=0:Ea(e,(G.u-e.u)/c*520*t,(G.v-e.v)/c*520*t)}if(e.roar>0)e.roar-=t;else if(Me&&Me.caught.has(e))ee&&e.fall&&_d(e,t);else if(ee&&e.state==="down")e.st-=t,e.fall?_d(e,t):(e.state=null,e.roll=e.spin=0),e.st<=0&&e.phase!=="rise"&&(e.st=.01),e.phase==="rise"&&e.riseT>=e.riseMax&&(e.fall=null,e.phase="",e.tip=0,e.turn=null,e.guard=1.6,e.state=null,e.roll=e.spin=0,e.cd=Math.max(e.cd,.5));else if(e.state){if(e.st-=t,e.state==="down"){if(e.z<=0&&e.st>.3){let c=Math.sign(e.spin||1),u=c*(Math.PI/2+Math.round((Math.abs(e.roll)-Math.PI/2)/Math.PI)*Math.PI);e.roll+=(u-e.roll)*Math.min(1,t*14)}else if(e.st<=.3)if(ee&&e.mass>2){let c=Math.floor(e.st/.1);e.roll*=c===1?1:Math.max(0,1-t*6)}else ee&&e.id==="stray"?(e.roll*=Math.max(0,1-t*8),e.roll+=Math.sin(gn*30)*.02):e.roll*=Math.max(0,1-t*14)}else e.roll=ee?0:Math.sin(gn*(e.boss?9:26))*(e.boss?.12:.22);e.st<=0&&(e.guard=e.state==="down"?1.6:e.boss?3:1.2,e.state=null,e.roll=0,e.spin=0,e.stumble=!1,e.cd=Math.max(e.cd,.5))}else if(e.charge){e.moving=!0,e.t+=t*14;let c=e.charge,u=Math.min(c.left,430*t),h=e.u+c.du*u,d=e.v+c.dv*u;c.left-=u,l=.2*(c.du-c.dv>0?-1:1),Math.random()<.6&&me(e.u,e.v,1,14),Hi(e.u,e.v,50,200),bi(h,d)?(e.u=h,e.v=d):(c.left=0,ke(c.du,c.dv,18),Wt("junk-stun",e),me(e.u,e.v,10,20),Gn(Cr,e.u+c.du*20,e.v+c.dv*20,80,"#0b090e",16),si(e.u+c.du*20,e.v+c.dv*20,20,18,Zs,-c.du,-c.dv),e.state="stagger",e.st=1.6,ii(e.u,e.v,"STUNNED","#9fe8ff",!0,120)),!c.hit&&Math.hypot(G.u-e.u,G.v-e.v)<34&&(c.hit=!0,Ys(40,e,380));for(let f of ae)f!==e&&!f.dead&&f.state!=="down"&&Math.hypot(f.u-e.u,f.v-e.v)<34&&cn(f,14,3,{kind:"bump",from:e,quiet:!0,still:!0});for(let f of Kn)!f.gone&&Math.hypot(f.u-e.u,f.v-e.v)<30&&Pr(f,.05);c.left<=0&&(e.charge=null,e.cd=e.rage?1.2:2)}else if(!(ee&&e.tired>0)){if(!e.pull)if(e.stun>0)e.stun-=t;else if(!e.mad)(e.hum=(e.hum??ft(1,4))-t)<=0&&(e.hum=ft(4,8),Wt((e.k.voice||e.id)+"-idle",e)),s<5.5&&!Si()&&(e.mad=!0,e.boss||Wt((e.k.voice||e.id)+"-notice",e),ii(e.u,e.v,"!","#ff8a7a",!0,e.boss?120:80));else if(e.wind){let c=e.wind;c.t+=t;let u=Math.min(1,c.t/c.time);c.lane?c.fill.scale.set(u,1,1):c.fill.scale.set(u,1,u),c.t>=c.time&&(_u(c),e.wind=null,e.act=e.actMax=c.lane?0:ee&&e.heavy?e.boss?1.3:.9:.4,Y1(e,c))}else{let c=qs(r,a);ee?e.dir!==c&&e.turn!==c&&No(e,c):e.dir=c;let u=e.k.gun?e.k.gun*.8:e.boss?2.1:e.k.elite?e.k.reach+.5:e.k.reach,h=e.k.sp*(e.slow>0?.45:1)*(e.rage?1.5:1);if(s<11&&s>u-.2){let d=0,f=0;for(let m of ae)if(m!==e&&!m.dead){let _=Math.hypot(e.u-m.u,e.v-m.v),A=e.k.radius+m.k.radius;if(_<A&&_>0){let b=2*m.mass/(m.mass+e.mass);d+=(e.u-m.u)/_*b,f+=(e.v-m.v)/_*b}}let p=e.id==="punk"?1+.55*Math.sin(e.t*2.3):e.rage?.55+.75*Math.max(0,Math.sin(e.t*2.1)):1,v=Math.hypot(r+d,a+f)||1,g=h*p*te*t*.8;if(ee){let m=(r+d)/v,_=(a+f)/v;if(e.body.loose){let b=Math.sin(gn*(3.1+e.pace)+e.home[0])*.45*e.body.loose;[m,_]=[m-_*b,_+m*b]}let A=h*p*te*.8*(e.id==="stray"?e.pace:1);Im(e,m*A,_*A,t),Tm(e,e.mvx*t,e.mvy*t),e.going=!0}else Tm(e,(r+d)/v*g,(a+f)/v*g);if(e.moving=!0,e.t+=t*h*3.2,e.heavy){o=Math.abs(Math.sin(e.t*1.3))*(e.boss?5:3),l=Math.sin(e.t*1.3)*.05+(e.rage?Math.max(0,Math.sin(e.t*2.1))*.1:0);let m=e.t*1.3/Math.PI|0;m!==e.step&&(e.step=m,Wt(e.boss?"junk-step":"crusher-step",e),s<7&&(ke(0,1,e.boss?3.5:1.6),me(e.u,e.v,e.boss?3:2,e.boss?14:9)))}else{o=Math.abs(Math.sin(e.t*2))*3,l=Math.sin(e.t*2)*.09;let m=e.t*2/Math.PI|0;m!==e.step&&(e.step=m,Wt("punk-step",e))}}e.cd<=0&&!(!e.heavy&&ae.filter(d=>d!==e&&!d.dead&&d.wind&&!d.heavy).length>(e.id==="stray"?1:0))&&q1(e,s,r,a)}}if(ee){!e.going&&(e.mvx||e.mvy)&&(Im(e,0,0,t),!e.state&&!e.wind?Ea(e,e.mvx*t,e.mvy*t):e.mvx=e.mvy=0),e.going=!1;let c=rd(e.u-n,e.v-i)+(e.shoved||0);if(e.shoved=0,!e.vx&&!e.vy)e.walked+=c,e.moving=c>t*6,e.stumble=!1;else if(e.z<=0&&!e.fall){let[u,h]=sd(e.dir);e.stumble=c>t*22&&!e.boss,e.walked+=c*(u*e.vx+h*e.vy<0?-1:1)}}if(!bi(e.u,e.v)&&!e.boss){let c=6;for(;c<90&&!bi(e.u,e.v);){for(let u=0;u<8;u++){let h=e.u+Math.cos(u*.785)*c,d=e.v+Math.sin(u*.785)*c;if(bi(h,d)){e.u=h,e.v=d;break}}c+=6}}$1(e,o,l,r,a)}function $1(e,t,n,i,s){let r=e.wind,a=r?Math.min(1,r.t/r.time):0,o=1,l=1,c=0,u=0;if(ee&&(t=0,n=0),r)if(r.slam){let p=Math.min(1,a*1.6),v=Math.max(0,a-.75)*4;o=1+.14*p-.2*v,l=1-.14*p+.28*v,u=v*20,a>.4&&(t+=ft(-1,1)*2*a)}else r.lane?(o=1+.1*a,l=1-.1*a,c=a*9,n=-.16*a*(i-s>0?-1:1)):(o=1+a*.12,l=1-a*.1,c=a*(e.id==="punk"?8:4));if(e.roar>0){let p=Math.sin(Math.min(1,(1.1-e.roar)*3)*Math.PI/2);o=1-.08*p,l=1+.18*p,t=ft(-2,2)}let h=Math.max(0,e.squash)/.24;o*=1+h*.2,l*=1-h*.16,e.anim&&(t=0,n=0,e.roar>0||(o=1+h*.2,l=1-h*.16,e.boss||(u=0)));let d=0;if(ee){o=1+(o-1)*.45,l=1+(l-1)*.45;let p=e.moving&&!e.state,v=e.walked/(e.stride*e.s),g=0,m=0;if(d=0,p){let _=Math.floor(v*2);_!==e.foot2&&(e.foot2=_,e.heavy&&Math.hypot(G.u-e.u,G.v-e.v)<190&&(me(e.u,e.v,e.boss?2:1,e.boss?13:8),e.boss&&(ke(0,1,2.6),Hi(e.u,e.v,60,70))))}else!e.fall&&!e.state&&!r&&Math.sin(gn*(e.tired>0?9:e.body.mass>2?1.7:2.4)+e.home[0])>(e.tired>0?0:.55)&&(g=1);e.stage>=2&&p&&Math.sin(v*fe)>0&&(m=2),r&&!r.lane&&r.t/r.time>.55&&(g=(gn*24|0)%2),e.set(0,e.fall?0:g,0,m),c=0,e.fall&&(o=l=1)}else e.set(0,0,0,0);e.o.scale.set(e.s*o,e.s*l,e.s),Ma(e.o,e.u-i*c,e.v-s*c,e.z+t+u,d,e.tall*e.s*.42),e.shadow.position.set(e.u,.7,e.v),e.o.visible=!0,e.shadow.scale.setScalar(1+e.tip*.5),xt.frame(e.o,e.dir,qm(e),8,e.anim.rows);let f=e.o.material;e.flash>0?f.emissive.setRGB(.22,.22,.28):r&&(r.t*9|0)%2===0?f.emissive.setRGB(.24,.03,0):e.rage?f.emissive.setRGB(.09+.07*Math.sin(gn*8),0,0):e.guard>0&&(gn*10|0)%2?f.emissive.setRGB(0,.03,.07):f.emissive.setRGB(0,0,0),f.color.set(e.slow>0?"#8fc4ff":"#ffffff"),e.boss&&e.hp<e.max*.75&&Math.random()<(e.rage?.3:.07)&&un(e.u+ft(-18,18),e.v+ft(-18,18),ft(20,70),0,-1,2,["#ffce78","#9fe8ff"],.6,fe),e.boss&&e.rage&&Math.random()<.08&&me(e.u,e.v,1,12,"#3a343f")}var Eo=0;function K1(){for(let e of ae)e.cu=e.u,e.cv=e.v;j1();for(let e of ae)(e.u!==e.cu||e.v!==e.cv)&&(e.shoved=rd(e.u-e.cu,e.v-e.cv))}function j1(){for(let e=0;e<ae.length;e++){let t=ae[e];if(t.dead||t.z>14)continue;for(let a=e+1;a<ae.length;a++){let o=ae[a];if(o.dead||o.z>14)continue;let l=o.u-t.u,c=o.v-t.v,u=(t.k.radius+o.k.radius)*.95,h=Math.hypot(l,c);if(h>=u)continue;let d=h>.01?l/h:Math.cos(e),f=h>.01?c/h:Math.sin(e),p=Math.min(u-h,3),v=t.mass/(t.mass+o.mass);Ea(o,d*p*v,f*p*v),Ea(t,-d*p*(1-v),-f*p*(1-v)),t.mass>o.mass*2&&Math.hypot(t.mvx,t.mvy)>25?o.leanV+=(d-f>0?1:-1)*22:o.mass>t.mass*2&&Math.hypot(o.mvx,o.mvy)>25&&(t.leanV-=(d-f>0?1:-1)*22)}if(Si()||on||Me)continue;let n=G.u-t.u,i=G.v-t.v,s=t.k.radius*.8+7,r=Math.hypot(n,i);if(r<s&&r>.01&&t.state!=="down"){let a=Math.min(s-r,2),o=t.mass/(t.mass+Sd().mass),l={u:G.u,v:G.v};Cd(l,n/r*a*o,i/r*a*o),G.u=l.u,G.v=l.v,xt.hero.x=l.u-l.v,xt.hero.y=(l.u+l.v)/2,Ea(t,-n/r*a*(1-o),-i/r*a*(1-o))}}}function Q1(e){let t=su[Ji];if(!t)return;if(!ee){t.set(0,0,0,0);return}let n=xt.hero,i=n.vx||0,s=Math.hypot(i,n.vy||0),r=n.st===2,a=!n.st,o=Xi<70,l=Ji>=2,c=0,u=0,h=0;if(Bt.tired=Cn(Bt.tired+(r?e/6:-e/4),0,1),Bt.skid-=e,Bt.plant-=e,Bt.jolt*=Math.exp(-e*9),Bt.recoil*=Math.exp(-Zt*11),a){let g=2.2+Bt.tired*5+(o?2:0);Math.sin(gn*g)>(Bt.tired>.4?0:.5)&&(u=1),(Bt.tired>.45||o)&&(h+=1,c+=(n.dir>=1&&n.dir<=3?1:n.dir>=5?-1:0)*2)}else{c+=r?Cn(i/125,-1,1):0;let g=Bt.fr/8;u=r&&Math.abs(Math.sin(g*fe))>.6?1:0,o&&Math.sin(g*fe)>.1&&(h+=2);let m=Math.floor(g*2);m!==Bt.foot&&(Bt.foot=m,r&&me(G.u,G.v,1,l?9:5,"#6d6878"),l&&(ke(0,1,r?1.4:.8),Hi(G.u,G.v,26,50)))}Bt.skid>0?c+=Bt.lvx>0?2:-2:Bt.plant>0&&(c-=Bt.lvx>0?1:-1),a&&ae.some(g=>g.wind&&!g.wind.lane&&Math.hypot(G.u-g.wind.u,G.v-g.wind.v)<g.wind.r+8)&&(h+=1),c+=Bt.jolt;let[d,f]=Bt.rdir,p=(i-(Bt.pvx||0))/Math.max(e,.001);Bt.pvx=i,Bt.headV+=(-Bt.head*230-Bt.headV*15-Cn(p,-2500,2500)*.12)*e,Bt.head=Cn(Bt.head+Bt.headV*e,-3,3),t.set(c,u,l?0:Bt.head,h),Bt.shape=[c,u,Bt.head,h];let v=kn.visible?kn:G.m;v.position.x+=d*Bt.recoil,v.position.z+=f*Bt.recoil}function $m(e){Ji=e,G.m.visible=!1,G.m=su[e].m,se=null,Bt.tired=0,Ta()}var Md=(e,t,n)=>ae.filter(i=>!i.dead&&Math.hypot(i.u-e,i.v-t)-i.k.radius*.6<=(n+.3)*te),yu=e=>ae.filter(t=>!t.dead&&yi(t,G)<=e).sort((t,n)=>yi(t,G)-yi(n,G))[0],Km=(e,t,n)=>{for(let i of Kn)!i.gone&&Math.hypot(i.u-e,i.v-t)<=(n+.3)*te&&Pr(i,.35)};function Js(e,t){let n=Math.hypot(e,t)||1;xe.u=e/n,xe.v=t/n,xt.hero.dir=qs(xe.u,xe.v)}var hu=()=>Math.atan2(xe.v,xe.u);function jm(e,t){let n=G.u,i=G.v,s=n,r=i,a={u:n,v:i},o=new Set,l=xt.M.limit;for(let c=0;c<t*te&&(s+=Math.cos(e)*5,r+=Math.sin(e)*5,!(s<l.u0||s>l.u1||r<l.v0||r>l.v1||xt.M.buildings.some(u=>s>u.u0-7&&s<u.u1+7&&r>u.v0-7&&r<u.v1+7)));c+=5)if(Ei(s,r)){a={u:s,v:r};for(let u of ae)!u.dead&&!o.has(u)&&yi(a,u)<1&&o.add(u)}return a.u===n&&a.v===i&&!o.size?null:{...a,seen:o}}function tM(e,t){let n=jm(e,t);if(!n)return null;In=.24,xt.hero.st=0,on={u:G.u,v:G.v,du:n.u-G.u,dv:n.v-G.v,t:0},wi("dash"),se.t=.07,Ta(),se.t=0;for(let i=1;i<=($n?2:4);i++){let s=i/5;Ed(G.u+(n.u-G.u)*s,G.v+(n.v-G.v)*s,"#ffb060",.16+s*.2)}return n}function du(e,t,n,i){let s=Fo[e];if(vi[e]>0||Me||Tr>0||!xt||Si())return;bd(),vi[e]=s.cd,Js(t,n);let r=hu(),a=G.u,o=G.v;if(ni!=="cutter"){Um=i??1,ba.sets[ni].fire(e,r,s)===!1&&(vi[e]=.3);return}if(e===0){let l=s.r*te;In=.24,wi("slash",{w:.09}),Uo(.09,()=>{Rr(r,5.6,.24),br("swingBig"),xs(a,o,r-2.2,5.6,l*1.08,.34,{big:!0}),xs(a,o,r-2.6,5.2,l*.8,.3,{color:"#ff4fd8",y:ye-7,k:1.2}),ln(a,o,l,"#2ff3ff",.3),Km(a,o,s.r),Ar(a,o,l*1.7,"#2ff3ff",.45,.55),Pn(a,o,"#4ff6ff",19e3,.34,260);for(let c=0;c<3;c++){let u=r+(c-1)*1.5;Bo(a+Math.cos(u)*l*.75,o+Math.sin(u)*l*.75,u+Math.PI/2,l*.9)}me(a+xe.u*l*.6,o+xe.v*l*.6,$n?2:5,12),un(a+xe.u*l*.8,o+xe.v*l*.8,ye,-xe.v,xe.u,16,["#2ff3ff","#fff"],1.1);for(let c of Md(a,o,s.r))cn(c,s.dmg,1)})}else if(e===1){let l=jm(r,s.range);if(!l){vi[e]=.3;return}let c=l.seen,u=Math.hypot(l.u-a,l.v-o);Wt("dash"),In=.22,Rr(r,2.6,.2),xt.hero.st=0,on={u:a,v:o,du:l.u-a,dv:l.v-o,t:0},wi("dash"),se.t=.07,Ta(),se.t=0,Yi({u:a,v:o},l,"#2ff3ff",22,.42),Yi({u:a,v:o},l,"#d8ffff",3,.3,ye+1,1.3),Yi({u:a-xe.v*7,v:o+xe.u*7},{u:l.u-xe.v*7,v:l.v+xe.u*7},"#ff4fd8",7,.5,ye-9);for(let h=1;h<=($n?2:5);h++){let d=h/($n?3:6);Ed(a+(l.u-a)*d,o+(l.v-o)*d,h%2?"#2ff3ff":"#ff4fd8",.18+d*.25)}for(let h=0;h<3;h++){let d=(h+.5)/3;Ar(a+(l.u-a)*d,o+(l.v-o)*d,46,"#2ff3ff",.5,.7)}Bo(a+(l.u-a)/2,o+(l.v-o)/2,r,u*1.05),Pn((a+l.u)/2,(o+l.v)/2,"#4ff6ff",24e3,.45,240),Pn(l.u,l.v,"#ff6ae0",18e3,.3),me(a,o,4,13),un(l.u,l.v,6,-xe.u,-xe.v,20,["#2ff3ff","#fff4dc"],1),ke(xe.u,xe.v,4),Uo(.08,()=>{for(let h of c)h.dead||(h.slow=s.slow,xs(h.u,h.v,r+1.2,-2.4,22,.22,{color:"#ffffff"}),cn(h,s.dmg,1))})}else{xt.hero.st=0,Me={t:0,caught:new Set(Md(a,o,s.r)),hit:0,u:a,v:o,r:s.r*te,a:r,dmg:s.dmg};for(let l of Me.caught)ys(l),l.charge=null,l.vx=l.vy=0;qi=.22,ri=1.3,wi("slash",{w:fu}),Wt("ult-up"),_s("FLURRY","#2ff3ff"),ln(a,o,Me.r,"#2ff3ff",.55,1.8)}}var Co=6,fu=.55,tu=.11,eM=fu+Co*tu+.22;function nM(e){let t=Me;if(t.t+=e,t.hit<Co&&t.t>=fu+t.hit*tu){let n=t.hit++,i=[...t.caught].filter(u=>!u.dead),s=t.a+n*2.4,r=i[n%(i.length||1)],a=r||{u:t.u+Math.cos(s)*t.r*.6,v:t.v+Math.sin(s)*t.r*.6},o=n%2?"#ff4fd8":"#2ff3ff",l={u:a.u-Math.cos(s)*46,v:a.v-Math.sin(s)*46},c={u:a.u+Math.cos(s)*46,v:a.v+Math.sin(s)*46};Yi(l,c,o,13,.34,ye+ft(-9,9)),Yi(l,c,"#d8ffff",2,.22,ye,1.3),Ed(c.u,c.v,o,.3),Pn(a.u,a.v,o,26e3,.16,200),Ar(a.u,a.v,40,o,.3,.8),Bo(a.u,a.v,s,54),Js(a.u-G.u,a.v-G.v),wi("slash",{hold:tu}),Rr(hu(),(n%2?-1:1)*3,.1),br("swing",0);for(let u of i)cn(u,t.dmg*.4/Co,0,{quiet:u!==r,still:!0});r&&(Xe=.03)}if(t.hit>=Co&&!t.done&&t.t>=fu+Co*tu+.16){t.done=!0;let{u:n,v:i,r:s}=t;qi=1,Xe=.3,$i(n,i,110,!0),Wt("ult-end"),ke(.3,1,22),Rr(t.a,fe,.3),wi("slash",{hold:.2}),xs(n,i,t.a,fe*1.1,s*1.15,.5,{big:!0,k:1.15}),xs(n,i,t.a+Math.PI,fe,s*.85,.45,{color:"#ff4fd8",big:!0,y:ye-10}),ln(n,i,s*1.45,"#bff6ff",.5,1.1),ln(n,i,s*1.1,"#ff4fd8",.6),Ar(n,i,s*2.2,"#2ff3ff",.7,.55),Pn(n,i,"#bffaff",24e3,.55,380,70),Pn(n-30,i+30,"#ff6ae0",14e3,.45,300),un(n,i,ye,1,0,60,["#2ff3ff","#ff5ad0","#fff"],1.5,fe),me(n,i,14,24);for(let a=0;a<8;a++){let o=t.a+a*fe/8;Bo(n+Math.cos(o)*s*.6,i+Math.sin(o)*s*.6,o,s*1.1)}let r=t.caught;Me=null,Km(n,i,t.r/te);for(let a of r)cn(a,t.dmg*.6,3,{quiet:!0,still:!0});In=.2,ri=zn?1.28:1;return}t.t>eM&&(Me=null,qi=1,ri=1)}function iM(e){if(!Er||Me||Tr>0||Si())return;let t=yu(7)||Kn.find(d=>!d.gone&&!d.lit&&yi(d,G)<=Rn.range);if(!t)return;let n=!t.k,i=yi(t,G),s=(t.u-G.u)/(i*te||1),r=(t.v-G.v)/(i*te||1),a=Rn.range+(t.boss?.8:t.heavy?.4:0);if(i>a){if(xt.hero.st)return;let d={u:G.u,v:G.v};Cd(d,s*4*te*e,r*4*te*e),xt.hero.x=d.u-d.v,xt.hero.y=(d.u+d.v)/2,Js(s,r),G.walk=.1;return}if(Io>0)return;if(!(ni==="cutter"||ni==="pipe")){let d=Math.round((14+Rn.atk)*Rn.mult);Io=Rn.rate,Js(s,r),In=Math.max(In,.18),ba.sets[ni].basic(t,d,hu());return}xa=gn-Mm<Rn.rate+.7?(xa+1)%3:0,Mm=gn;let l=xa===2,c=xa===1?-1:1,u=(14+Rn.atk)*Rn.mult*[.85,.85,1.3][xa];Io=Rn.rate,Js(s,r);let h=l?.11:.06;In=Math.max(In,h+.1),wi("slash",{w:h}),Uo(h,()=>{let d=hu(),f=c*(l?3.6:2.6);if(ni==="pipe"){yi(t,G)<=a+.7?(ba.sets.pipe.melee(t,u,l,d,f),br(l?"swingBig":"swing"),cn(t,u,l?1:0)):(Rr(d,f,.2),br("swing"));return}Rr(d,f,l?.25:.18),xs(G.u,G.v,d-f/2,f,Rn.range*te*(l?1.1:.92),l?.28:.2,{big:l,color:l?"#9ffcff":"#2ff3ff",tilt:l?0:c*.18}),Pn(G.u+s*22,G.v+r*22,"#4ff6ff",l?16e3:8e3,.16,170),l&&(Ar(t.u,t.v,48,"#2ff3ff",.3,.7),me(t.u,t.v,2,11)),br(l?"swingBig":"swing"),yi(t,G)<=a+.7&&(n?Pr(t,.35):cn(t,u,l?1:0))})}var Qm=(e,t)=>{let n=t+e/2,i=t-e/2,s=Math.hypot(n,i)||1;return[n/s,i/s]},pu=(e,t)=>{let n=t.getBoundingClientRect();return t.style.display!=="none"&&e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom};function Id(e,t,n,i){let s=null,r,a;e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),s=l.pointerId;try{e.setPointerCapture(s)}catch{}r=l.clientX,a=l.clientY,t()}),e.addEventListener("pointermove",l=>{l.pointerId===s&&n(l.clientX-r,l.clientY-a,l)});let o=(l,c)=>{s===null||l&&l.pointerId!==s||(s=null,i(c,l))};e.addEventListener("pointerup",l=>o(l,!1)),e.addEventListener("pointercancel",l=>o(l,!0)),e.addEventListener("lostpointercapture",l=>o(l,!0)),addEventListener("blur",()=>o(null,!0))}Id(oe("atk"),()=>Er=!0,()=>{},()=>Er=!1);Id(oe("a2"),()=>{Wi>0||!xt||(re={i:3,on:!1,du:xe.u,dv:xe.v,pw:1},oe("cancel").style.display="flex")},(e,t,n)=>{!re||re.i!==3||(Math.hypot(e,t)>26?([re.du,re.dv]=Qm(e,t),re.on=!0,re.pw=Math.min(1,(Math.hypot(e,t)-26)/60)):re.on=!1,re.off=pu(n,oe("cancel")))},(e,t)=>{if(!re||re.i!==3)return;let n=re;re=null;let i=e||pu(t,oe("cancel"));oe("cancel").style.display="none",i||(n.on?yd(n.du,n.dv,n.pw):Pd())});var Pd=()=>{let e=yu(5);if(e)return yd(e.u-G.u,e.v-G.v,Math.min(1,yi(e,G)/4.5));yd(xe.u,xe.v,.8)};function eu(e){let t=Fo[e],n=yu(t.range||(t.r>2?t.r:2.5));if(n)return du(e,n.u-G.u,n.v-G.v,t.range?Math.min(1,yi(n,G)/t.range):1);du(e,xe.u,xe.v,1)}[["a0",0],["a1",1],["a3",2]].forEach(([e,t])=>Id(oe(e),()=>{vi[t]>0||!xt||(re={i:t,on:!1,du:xe.u,dv:xe.v},oe("cancel").style.display="flex")},(n,i,s)=>{!re||re.i!==t||(Math.hypot(n,i)>26?([re.du,re.dv]=Qm(n,i),re.on=!0,re.pw=Math.min(1,(Math.hypot(n,i)-26)/60)):re.on=!1,re.off=pu(s,oe("cancel")))},(n,i)=>{if(!re||re.i!==t)return;let s=re;re=null;let r=n||pu(i,oe("cancel"));oe("cancel").style.display="none",r||(s.on?du(t,s.du,s.dv,s.pw):eu(t))}));addEventListener("keydown",e=>{if(e.repeat||!xt)return;let t=e.key.toLowerCase();t===" "?Er=!0:t==="1"?eu(0):t==="2"?eu(1):t==="3"?Pd():t==="4"&&eu(2)});addEventListener("keyup",e=>{e.key===" "&&(Er=!1)});var ga,jt;function sM(){am(),ud();for(let e of[...ae])e.extra?Mr(e):e.pull=0;bd(),se=null,Sr=[],vr=[],yr=0,Bt.tired=Bt.recoil=Bt.jolt=0,Sa=0,In=nu=Tr=Wi=Ir=0,zn=null,Bn.x=Bn.y=0,Ta(),vi.fill(0),Me=null,re=null,oe("cancel").style.display="none",To=qi=Hs=ri=1,Xi=200;for(let e of wa)e.w&&_u(e.w),xt.scene.remove(e.o);wa.length=0;for(let e of Zi)xt.scene.remove(e.m);Zi.length=0,Mi.p.length=0;for(let e of Ws)e.userData.gone=!0;Ws.length=0;for(let e of Kn)e.gone=!0;if(Jm(),!ae.length)for(let[e,t,n]of Vm)Rd(e,t,n);for(let e of ae)Vs(e)}var rM=["Effects: low","Effects: medium","Effects: high"],aM=["Gore: off","Gore: low","Gore: full"],mu=()=>{if($n=xn===0,xt){for(let e=0;e<xt.pool.length;e++){let t=xt.pool[e];t.visible=e<oM.lamps,t.visible||(t.userData={},t.intensity=0)}ko.forEach((e,t)=>e.o.visible=t<($n?1:3)),xt.renderer.shadowMap.enabled=!$n,xt.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})}oe("quality").textContent=rM[xn],oe("gore").textContent=aM[en]},oM=window.NRX={get low(){return $n},get lamps(){return[6,10,14][xn]},get dim(){return To},time(e){return e*=window.cutterSlow||1,Zt=e,Ir>0&&(Ir-=e,Zt=e*.45),Xe>0&&(Xe-=e,Zt=e*.04),e},rooted:()=>!!Me||In>0||Si(),phys:()=>ee,push(e,t,n,i){let s=xt.hero,r=s.vx||0,a=s.vy||0;if(!ee){let f=Math.min(1,e*(i?16:22));return[r+(t-r)*f,a+(n-a)*f]}let o=Sd(),l=Math.hypot(r,a);i&&l>95&&Bt.skid<=0&&(r*t+a*n)/(l*(Math.hypot(t,n)||1))<-.2&&(Bt.skid=.15,Bt.lvx=r,me(G.u,G.v,4,9,"#8b8390"),Gn(T1,G.u,G.v,13,"#0b090e",5,.5),Wt("step",null)),!i&&l>95&&!(Bt.plant>0)&&(Bt.plant=.16,Bt.lvx=r,me(G.u,G.v,2,7,"#6d6878"));let c=(i?Bt.skid>0?o.accel*(.75+o.grip*.4):o.accel:o.brake)*e,u=t-r,h=n-a,d=Math.hypot(u,h);return d<=c?[t,n]:[r+u/d*c,a+h/d*c]},stride(e,t){if(!ee)return;let n=xt.hero.st===2;return Bt.fr+=Math.hypot(e,t*1.6)/[n?9:4.8,n?10:6,n?7.4:4.75,n?5.2:3.4][Ji],Xi<70?Bt.fr+.9*Math.sin(Bt.fr/8*fe):Bt.fr},async ready(e){xt=e,G=e.people[0],ga=oe("ov"),jt=ga.getContext("2d");for(let i=0;i<3;i++){let s=new Fs(16777215,0,230,1.6);e.scene.add(s),ko.push({o:s,t:1,life:0,power:0,left(){return this.life-this.t}})}let t=(i,s,r)=>{let a=new Ce;a.setAttribute("position",new Ge(i.pos,3)),a.setAttribute("color",new Ge(i.col,3));let o=new $a(a,new aa({size:s,sizeAttenuation:!1,vertexColors:!0,transparent:!0,blending:r,depthWrite:!1}));return o.frustumCulled=!1,e.scene.add(o),a};dd=t(gs,2,us),gd=t(Mi,2,Bs),ba=id({T:te,HAND:ye,TAU:fe,rnd:ft,hdr:ai,add:$s,live:Hn,flash:Pn,glow:Ar,ring:ln,sparks:un,smoke:me,scorch:Bo,burst:$i,streak:Yi,slashArc:xs,strike:cn,snd:br,jab:ke,after:Uo,play:wi,look:Js,say:_s,around:Md,free:Ei,foes:ae,unwarn:ys,me:()=>G,api:()=>xt,low:()=>$n,clock:()=>gn,range:()=>Rn.range,task:i=>vr.push(i),freeze:i=>Xe=Math.max(Xe,i),dim:i=>qi=i,root:i=>Tr=In=Math.max(In,i),swing:Rr,dashTo:tM,hop:(i,s)=>{yr=Sm=i,wm=s},spot:(i,s)=>{let r=s*te*Math.max(.2,Um);return{u:G.u+Math.cos(i)*r,v:G.v+Math.sin(i)*r}}});for(let i in wd)Lo[i]=i==="cutter"?lM():ba.model(i),e.scene.add(Lo[i]);va=Lo[ni],Lm.add(ba.shared);for(let[i,s]of[["stray","stray"],["brute","brute"],["junk","junkking"],["punk","punk"],["crusher","crusher"]])lu[i]=await ya(s+"_anim.png");for(let i of e.people)i.path&&(i.m.visible=i.s.visible=!1,i.path=null);Jm();for(let[i,s,r]of Vm)Rd(i,s,r);for(let i of ae)Vs(i);mu();for(let i of["man","woman","tank","womantank"]){let s=e.stand(await ya(i+"_fight.png"),96,96,86);s.visible=!1,iu.push(s)}kn=iu[0];let n=[await ya("female_sheet.png"),await ya("tank_sheet.png"),await ya("womantank_sheet.png")];su=[G.m,...n.map(i=>{let s=e.stand(i,88,88,74);return s.visible=!1,s})].map((i,s)=>({m:i,set:ad(i,88,88,74,64)})),gm({scene:e.scene,M:e.M}).catch(i=>console.warn("No physics library, so no loose pieces",i)),om(()=>({me:G,T:te,loud:Mo(),blocked:(i,s)=>xt.M.buildings.some(r=>i>r.u0&&i<r.u1&&s>r.v0&&s<r.v1)})),window.cutterDbg={foes:ae,barrels:Kn,cd:vi,me:G,act:()=>se,hit:i=>Ys(i,{u:G.u-20,v:G.v}),hp:()=>Xi,strike:(i,s,r,a)=>cn(ae[i],s,r,{kind:a}),boom:(i,s)=>vu(i,s,2*te,65),light:i=>Pr(Kn[i],.05),bomb:()=>Pd(),gore:i=>{en=i,i||Hm(),mu()},go:(i,s)=>{xt.hero.x=i-s,xt.hero.y=(i+s)/2,G.u=i,G.v=s},phys:Bt,heroes:()=>su,kick:()=>_i,equip:t0,dress:$m,spawn:xd,setPhys:i=>{ee=i},tune:(i,s,r)=>{zo=i,Go=s,Po=r},ready:ld,strike2:(i,s,r,a)=>cn(ae[i],s,r,a),fire:du,look:Js,attack:i=>Er=i,open:bi,counts:()=>({...xm(),marks:Ws.length,bits:Zi.length,fx:Ro.length,objects:(()=>{let i=0;return xt.scene.traverse(()=>i++),i})()})},window.cutterReady=1},update(e,t){if(!xt||!kn)return;t*=window.cutterSlow||1,gn+=e;let[n,i]=xt.uv(xt.hero.x,xt.hero.y);G.u=n,G.v=i,Io-=e,In-=e,Tr-=e,v1-=e,nu-=e;for(let s=0;s<3;s++)vi[s]=Math.max(0,vi[s]-e);if(xt.hero.st&&!Er){let s=xt.hero.dir,r=[[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]][s],a=Math.hypot(...r);xe.u=r[0]/a,xe.v=r[1]/a}if(iM(e),Wi=Math.max(0,Wi-e),Bn.x||Bn.y){let s={u:G.u,v:G.v};Cd(s,Bn.x*e,Bn.y*e),G.u=s.u,G.v=s.v,xt.hero.x=s.u-s.v,xt.hero.y=(s.u+s.v)/2;let r=Math.exp(-e*7);Bn.x*=r,Bn.y*=r,Math.hypot(Bn.x,Bn.y)<6&&(Bn.x=Bn.y=0)}if(on){on.t+=e;let s=Math.min(1,on.t/.15),r=1-(1-s)*(1-s);G.u=on.u+on.du*r,G.v=on.v+on.dv*r,xt.hero.x=G.u-G.v,xt.hero.y=(G.u+G.v)/2,s>=1&&(on=null,me(G.u,G.v,3,11))}for(let s=Sr.length-1;s>=0;s--)(Sr[s].t-=e)<=0&&Sr.splice(s,1)[0].fn();V1(e),W1(e);for(let s=vr.length-1;s>=0;s--)vr[s](Xe>0?Zt:e)&&vr.splice(s,1);if(Me&&nM(t),xt.hero.st===2&&!se&&!$n&&(bm-=e)<=0&&(bm=.24,me(G.u,G.v,1,6,"#6d6878")),ee){let s=Zt,r=e>0?Zt/e:0;Eo=Math.min(Eo+e,.1);let a=cm*Math.min(1,window.cutterSlow||1);for(;Eo>=a;){Eo-=a,Zt=a*r;for(let l of[...ae])l.pu=l.u,l.pv=l.v,Pm(l,a);K1();for(let l of ae)l.bx=l.o.position.x,l.bz=l.o.position.z}Zt=s,vm(Zt,a);let o=1-Eo/a;for(let l of ae)if(!l.dead&&l.bx!==void 0){let c=l.pu-l.u,u=l.pv-l.v;Math.abs(c)+Math.abs(u)<16&&(l.o.position.x=l.bx+c*o,l.o.position.z=l.bz+u*o)}}else for(let s of[...ae])Pm(s,e);if(C1(),I1(),G.walk-=e,G.walk>0&&!xt.hero.st&&xt.frame(G.m,9+(gn*11|0)%8,xt.hero.dir,G.m.material.map.image.width/88,G.m.material.map.image.height/88),G.m.position.set(G.u,0,G.v),G.m.material.emissive.setRGB(nu>0?.2:0,0,0),se&&(se.t+=Me?t:Si()?e:Zt,xt.hero.st&&!Me&&(se.k==="hurt"&&se.t>.12||se.k==="slash"&&se.t>se.w+.12)?se=null:Si()&&se.t>=ru&&se.died&&(se.died=!1,Xi=200,_s("Back on your feet","#9fe8ff"))),Ta(),Q1(e),yr>0){yr-=e;let s=Math.sin(Math.PI*Cn(1-yr/Sm,0,1))*wm;kn.visible&&(kn.position.y=s),G.m.position.y=s}if(Sa>0){Sa-=Zt;let s=1-Math.max(0,Sa)/Gm,r=km+zm*(1-Math.pow(1-s,3));va.visible=!0,va.position.set(G.u,ye+(M1[ni]||0)+G.m.position.y,G.v),va.rotation.y=-r}else va.visible=!1;for(let s of ko)s.t+=Xe>0?Zt:t,s.o.intensity=s.t<s.life?s.power*(1-s.t/s.life):0;for(let s=Ro.length-1;s>=0;s--){let r=Ro[s];r.t+=Xe>0?Zt:Me?t:e;let a=r.t/r.life;a>=1?(xt.scene.remove(r.mesh),r.mesh.traverse(o=>{o.material&&(o.material.userData.own?.dispose(),o.material.dispose(),o.geometry&&!Lm.has(o.geometry)&&!o.isSprite&&o.geometry.dispose())}),Ro.splice(s,1)):r.step(a)}for(let s=0;s<au;s++){let r=gs.p[s];if(!r||r.a<=0){gs.pos[s*3+1]=-999;continue}r.a-=Zt,r.u+=r.x*Zt,r.v+=r.z*Zt,r.w-=420*Zt,r.y+=r.w*Zt,r.y<1&&(r.y=1,r.w*=-.35,r.x*=.5,r.z*=.5);let a=Math.min(1,r.a*4);gs.pos.set([r.u,r.y,r.v],s*3),gs.col.set([r.c.r*a,r.c.g*a,r.c.b*a],s*3)}dd.attributes.position.needsUpdate=dd.attributes.color.needsUpdate=!0,To+=(qi-To)*Math.min(1,t*(qi<To?9:5)),Hs+=(ri-Hs)*Math.min(1,t*(ri>Hs?6:4));for(let s of _a)s.a-=Zt,s.z+=26*Zt;for(let s=_a.length-1;s>=0;s--)_a[s].a<=0&&_a.splice(s,1);ms&&(ms.a-=t)<=0&&(ms=null)},view(e,t,n,i){i.zoom!==Hs&&(i.zoom=Hs,i.updateProjectionMatrix());let r=Cn((Hs-1)/.3,0,1),a=zn?(zn.u-zn.v+n.x)/2:n.x,o=zn?((zn.u+zn.v)/2+n.y)/2:n.y;if(e+=(a-e)*r,t+=(o-26-t)*r,_i){let l=(performance.now()-_i.t)/1e3;if(l>.28)_i=null;else{let c=_i.a*Math.exp(-Math.max(0,l)*13)*Math.cos(Math.max(0,l)*42);e+=Math.round(_i.x*c),t+=Math.round(_i.y*c)}}return[Math.round(e),Math.round(t)]},draw(e){if(!jt)return;let t=devicePixelRatio||1,n=Math.round(innerWidth*t),i=Math.round(innerHeight*t);(ga.width!==n||ga.height!==i)&&(ga.width=n,ga.height=i),jt.clearRect(0,0,n,i);let s=xt.scale()*Hs,r=oe("c"),a=parseFloat(r.style.width)*t,o=parseFloat(r.style.height)*t,l=new z,c=(h,d,f=0)=>(l.set(h,f*Dm,d).project(e),[(l.x+1)/2*a,(1-l.y)/2*o]);for(let h of ae)if(!h.dead&&h.z<60){let[d,f]=c(h.u,h.v,(h.tall+5)*h.s+6),p=(h.boss?86:h.heavy?44:28)*s;h.boss&&(jt.textAlign="center",jt.font=`800 ${12*t}px system-ui,sans-serif`,jt.lineWidth=3*t,jt.strokeStyle="#0b090e",jt.strokeText(h.k.n,d,f-5*s),jt.fillStyle=h.rage?"#ff7a5a":"#ffce78",jt.fillText(h.k.n,d,f-5*s)),jt.fillStyle="#0b090e",jt.fillRect(d-p/2-s,f-s,p+2*s,5*s),jt.fillStyle="#d8483c",jt.fillRect(d-p/2,f,p*h.hp/h.max,3*s)}if(re){let h=re.off?"#ff6a6a":"#9fe8ff",d=re.i,f=d===3?{kind:"area",range:4.5,r:2}:Fo[d],p=f.kind==="line"||f.kind==="dash",v=f.kind==="area",g=(f.kind==="nova"?f.r:f.range)*te;jt.strokeStyle=h+"aa",jt.lineWidth=2*t,jt.beginPath();for(let m=0;m<=40;m++){let _=m/40*fe,[A,b]=c(G.u+Math.cos(_)*g,G.v+Math.sin(_)*g);m?jt.lineTo(A,b):jt.moveTo(A,b)}if(jt.stroke(),v){let m=!re.on&&yu(d===3?5:f.range),_=g*(re.on?Math.max(.2,re.pw):1),A=m?m.u:G.u+re.du*_,b=m?m.v:G.v+re.dv*_;jt.beginPath();for(let R=0;R<=32;R++){let S=R/32*fe,[x,w]=c(A+Math.cos(S)*f.r*te,b+Math.sin(S)*f.r*te);R?jt.lineTo(x,w):jt.moveTo(x,w)}jt.stroke()}if(re.on&&!v){let[m,_]=c(G.u,G.v),[A,b]=c(G.u+re.du*g,G.v+re.dv*g);jt.lineCap="round",jt.strokeStyle=h+(p?"66":"cc"),jt.lineWidth=p?18*s:3*t,jt.beginPath(),jt.moveTo(m,_),jt.lineTo(A,b),jt.stroke()}}jt.textAlign="center",jt.lineJoin="round";let u=(h,d,f,p,v)=>{jt.font=`800 ${v*t}px system-ui,sans-serif`,jt.lineWidth=4*t,jt.strokeStyle="#0b090e",jt.strokeText(h,d,f),jt.fillStyle=p,jt.fillText(h,d,f)};for(let h of _a){let[d,f]=c(h.u,h.v,h.z);jt.globalAlpha=Math.min(1,h.a*2.5);let p=Math.max(0,1-(.9-h.a)/.12);u(h.t,d,f,h.c,(h.big?21:15)*(1+p*(h.big?1.1:.6))),jt.globalAlpha=1}ms&&(jt.globalAlpha=Math.min(1,ms.a*2),u(ms.t,n/2,i*.24,ms.c,ms.t==="FLURRY"?30:16),jt.globalAlpha=1),oe("hpfill").style.width=Math.max(0,Xi/2)+"%";{let h=oe("a2"),d=Wi>0?Math.ceil(Wi)+"":`Pipe
Bomb`;h.dataset.t!==d&&(h.dataset.t=d,h.innerHTML="<i></i><b></b>",h.lastChild.textContent=d),h.firstChild.style.background=Wi>0?`conic-gradient(#000c ${Wi/6}turn,#0000 0)`:"none"}oe("name").textContent="Fight test \xB7 "+Math.round(window.dbg?.fps()||0)+" fps",Fo.forEach((h,d)=>{let f=oe(["a0","a1","a3"][d]),p=vi[d],v=p>0?Math.ceil(p)+"":h.n;f.dataset.t!==v&&(f.dataset.t=v,f.innerHTML="<i></i><b></b>",f.lastChild.textContent=v),f.firstChild.style.background=p>0?`conic-gradient(#000c ${p/h.cd}turn,#0000 0)`:"none"})}};function lM(){let e=new sn,t=(n,i,s,r,a)=>{let o=new $t(xu,new rn({color:a?ai(r,a):r}));o.scale.set(n,i,3),o.position.set(s,0,0),e.add(o)};return t(19,3.4,6,"#0b090e"),t(17,1.8,7,"#c9c6d4"),t(10,.8,13,"#8ffcff",2),e.visible=!1,e}var Lm=new Set([Oo,xu,...md.big,...md.small]);oe("sound").textContent=Ao?"Sound off":"Sound on";oe("quality").onclick=()=>{xn=(xn+2)%3,Ad("nrqual",xn),mu()};oe("gore").onclick=()=>{en=(en+2)%3,Ad("nrgore",en),en||Hm(),mu()};oe("sound").onclick=()=>{Ao=!Ao,em(Ao),oe("sound").textContent=Ao?"Sound off":"Sound on"};function t0(e){qi=1,In=0,Sr=[],vr=[],yr=0,Sa=0,ni=e,Rn=jh[e],Fm(),Io=0,xa=0,vi.fill(0),Tr=0;for(let t of Object.values(Lo))t.visible=!1;va=Lo[e],oe("pweapon").textContent="Weapon: "+wd[e];for(let t of["a0","a1","a3"])oe(t).dataset.t=""}{let e=oe("panel"),t=(i,s)=>{oe(i).onclick=()=>{window.cutterReady&&s(oe(i))}};e.addEventListener("pointerdown",i=>i.stopPropagation()),oe("test").onclick=()=>{let i=e.style.display!=="block";e.style.display=i?"block":"none",oe("test").textContent=i?"Close":"Test"};for(let i of e.querySelectorAll("[data-spawn]"))i.onclick=()=>{if(!window.cutterReady)return;let[s,r]=i.dataset.spawn.split(",");if(ae.filter(a=>!a.dead).length+ +r>32)return _s("That is plenty for now");xd(s,+r)};{let i=oe("pmob"),s=[["Mobs",r=>!r.elite],["Elites",r=>r.elite&&r.tier!==2],["Bosses",r=>r.tier===2]];for(let[r,a]of s){let o=document.createElement("optgroup");o.label=r;for(let l in wo)if(a(wo[l])){let c=document.createElement("option");c.value=l,c.textContent=wo[l].n||Qh.find(u=>u.id===l)?.n||l,o.appendChild(c)}i.appendChild(o)}t("padd",()=>{if(ae.filter(r=>!r.dead).length>31)return _s("That is plenty for now");xd(i.value)})}t("pclear",()=>{for(let i of[...ae])Mr(i);zn=null,ri=1,Ir=0}),t("pweapon",()=>{let i=Object.keys(wd);!Me&&!Si()&&t0(i[(i.indexOf(ni)+1)%i.length])}),t("pwho",i=>{Si()||Me||($m((Ji+1)%4),i.textContent="Courier: "+["man","woman","tank armour","tank armour, woman"][Ji])}),t("pslow",i=>{window.cutterSlow=window.cutterSlow===.25?1:.25,i.textContent="Slow motion: "+(window.cutterSlow===.25?"on":"off")}),t("pphys",i=>{ee=!ee,zn=null,ri=1,Ir=0,ud();for(let s of[...ae]){let r=!!s.fall||s.state==="down";s.roll=s.spin=0,s.fall=null,s.phase="",s.tip=0,s.shadow.scale.setScalar(1),s.dead?s.extra?Mr(s):Vs(s):r&&(s.state=null,s.st=0)}G.m.rotation.set(0,Math.PI/4,0,"YXZ"),i.textContent="New physics: "+(ee?"on":"off")}),Po=Td("nrshake",1);let n=(i,s,r,a)=>{let o=oe(i),l=oe(i+"t");o.value=s;let c=()=>{r(+o.value),l.textContent=a+" "+Math.round(o.value*100)+"%"};o.oninput=c,c()};n("sweight",1,i=>zo=i,"Enemy weight"),n("sknock",1,i=>Go=i,"Knockback"),n("sshake",Po,i=>{Po=i,Ad("nrshake",i)},"Screen shake")}oe("zoom3").onclick=()=>{xt&&(oe("zoom3").textContent=xt.zoom()?"Zoom out":"Zoom in")};oe("again").onclick=sM;var Se=(e,t,n,i)=>[e,t,n,i,-4],Ks=(e,t,n,i,s=-3)=>t.flatMap(r=>e.map(a=>[a,r,a+n,r+i,s])),e0={s:[[8,31,52,43,6],[10,44,50,61,-4],[7,62,52,74,5],[5,95,47,130,-10],[53,95,69,130,-6],[0,0,77,5,4]],e:[[10,37,23,92,8],[25,39,66,62,-5],[46,13,66,23,-4],[18,8,36,27,4],[55,101,66,116,3],[9,99,19,116,4],[22,100,32,115,3],[35,97,46,130,-5],[8,28,68,33,4],[8,64,68,69,4],[0,0,77,5,4]]},n0={bar:e0,bar2:e0,gear:{s:[[19,47,55,66,6],[9,23,52,40,-4],[10,88,54,116,-10],[58,88,68,125,-7],[0,0,77,4,4],[0,54,77,57,2]],e:[[14,33,64,55,-5],[47,4,68,16,-4],[12,6,37,21,5],[36,87,50,121,-5],[55,91,68,108,3],[10,89,32,111,-4],[6,22,68,27,4],[6,66,70,70,3],[6,78,70,82,3],[59,113,70,122,2],[0,0,77,4,4]]},ramen:{s:[[52,22,66,70,8],[8,33,51,52,-4],[54,89,69,125,-6],[7,95,27,105,3],[0,0,77,4,4]],e:[[11,66,70,82,6],[12,31,69,57,-5],[46,4,66,14,-4],[14,4,34,21,5],[36,87,49,123,-5],[54,91,66,108,3],[10,89,33,110,-4],[8,22,71,27,4],[8,58,71,62,4],[59,115,70,123,2],[0,0,77,4,4]]},fix:{s:[[20,2,51,23,6],[13,38,68,101,-12],[10,27,69,37,6],[7,66,10,101,3],[68,66,72,101,3],[0,0,77,2,4]],e:[[31,62,49,101,-8],[61,61,70,80,-4],[13,8,26,29,5],[11,63,23,80,5],[23,64,28,78,4],[55,3,73,19,5],[0,0,5,101,4],[23,39,77,46,4]]},homes:{s:[Se(9,20,23,39),Se(39,20,52,39),Se(9,57,23,75),Se(39,57,52,75),Se(9,98,23,116),Se(39,98,52,116),[0,128,26,137,9],[7,137,22,167,-6],[28,140,42,156,4],[49,139,57,154,4],[0,11,77,15,4],[0,48,77,50,2],[0,85,77,87,2],[0,122,77,124,2],[0,0,77,11,2]],e:[[3,21,14,91,9],[36,47,77,61,11],[36,88,77,101,11],Se(19,21,29,39),Se(18,58,29,76),Se(10,95,29,115),Se(51,24,69,47),Se(52,63,68,88),Se(53,105,70,120),[40,107,53,121,7],[40,122,55,135,7],[35,11,74,23,8],[10,132,31,142,3],[0,0,77,11,2]]},flats:{s:[[5,11,46,42,6],Se(7,49,34,62),Se(61,33,70,53),Se(8,78,33,90),Se(7,108,33,122),Se(41,106,66,122),Se(8,135,33,148),Se(41,135,66,148),[5,103,35,107,6],[39,103,68,107,6],[5,130,35,134,6],[39,130,68,134,6],[5,149,36,156,9],[38,123,49,130,6],[47,73,69,97,4],[0,0,77,5,4]],e:[[3,37,14,100,9],Se(9,18,33,34),Se(45,19,70,35),Se(16,48,33,62),Se(45,48,69,62),Se(16,76,30,93),Se(45,76,69,93),Se(9,111,33,122),Se(45,110,69,123),Se(9,139,33,151),Se(45,133,70,145),[7,11,36,17,8],[43,11,74,17,8],[43,36,74,41,7],[7,104,36,109,7],[43,128,74,132,7],[29,33,37,44,6],[27,61,36,73,6],[10,121,22,131,6],[31,121,38,131,5],[64,121,73,130,6],[64,150,74,160,6],[0,0,77,5,4]]},office:{s:[[44,32,52,96,8],[4,69,15,77,6],...Ks([3,12,20,28,36],[27,40,51,87,103,112,123,135,146,157,168,181],7,6),...Ks([3,12,20,28,36],[64,76],7,6),[0,20,59,23,3],[0,190,59,193,3],[0,0,59,5,4]],e:[[0,62,64,68,4],[0,78,64,84,4],[0,108,64,113,4],[6,5,26,23,7],[54,12,62,28,4],...Ks([5,14,30,39,52],[27,38,49],8,6),...Ks([5,14,22,30,39,52],[93,122,134,145,156,168,180],7,6),[48,146,64,167,7],[13,190,27,203,-5],[42,189,60,203,-5],[0,0,64,5,4]]},hotel:{s:[[18,16,47,54,3],[2,88,56,100,9],[0,61,77,65,4],[2,0,8,222,4],[17,100,22,222,4],[36,100,43,222,4],[55,0,62,222,4],[70,0,75,222,4],...Ks([10,28,47],[108,142,175],6,18),...Ks([10,28,47],[213],6,9)],e:[[5,76,17,130,8],[34,158,70,166,10],[0,59,77,63,4],[8,0,12,222,4],[25,0,29,222,4],[43,0,47,222,4],[60,0,64,222,4],...Ks([16,34,52],[18],7,19),...Ks([16,34,52],[70,108,142,187],7,17)]}};function i0(e,t,n,i){let s=new Set([0,t]),r=new Set([0,n]);for(let[v,g,m,_]of e)s.add(Math.min(v,t)),s.add(Math.min(m,t)),r.add(Math.min(g,n)),r.add(Math.min(_,n));let a=[...s].sort((v,g)=>v-g),o=[...r].sort((v,g)=>v-g),l=(v,g)=>{if(v<0||g<0||v>=a.length-1||g>=o.length-1)return 0;let m=(a[v]+a[v+1])/2,_=(o[g]+o[g+1])/2,A=e.find(([b,R,S,x])=>m>b&&m<S&&_>R&&_<x);return A?A[4]:0},c=[],u=[],h=[],d=[],f=(v,g,m)=>{let _=c.length/3;v.forEach((A,b)=>{c.push(...A),u.push(g[b][0]/t,1-g[b][1]/n),h.push(m,m,m)}),d.push(_,_+2,_+1,_+2,_+3,_+1)};for(let v=0;v<a.length-1;v++)for(let g=0;g<o.length-1;g++){let m=a[v],_=a[v+1],A=o[g],b=o[g+1],R=l(v,g);f([i(m,A,R),i(_,A,R),i(m,b,R),i(_,b,R)],[[m,A],[_,A],[m,b],[_,b]],1);for(let[S,x,w,L,C,N,O,P,B]of[[v-1,g,m,A,m,b,.5,.5,0],[v+1,g,_,A,_,b,.5,-.5,0],[v,g-1,m,A,_,A,.9,0,.5],[v,g+1,m,b,_,b,.35,0,-.5]]){let k=l(S,x);R<=k||f([i(w,L,R),i(C,N,R),i(w,L,k),i(C,N,k)],[[w+P,L+B],[C+P,N+B],[w+P,L+B],[C+P,N+B]],O)}}let p=new Ce;return p.setAttribute("position",new pe(c,3)),p.setAttribute("uv",new pe(u,2)),p.setAttribute("color",new pe(h,3)),p.setIndex(d),p.computeVertexNormals(),p}function s0(e){let t=new cs(-1,1,1,-1,0,1),n=new cr,i=new $t(new Yn(2,2));n.add(i);let s=_=>new wn(2,2,{type:Jn,depthBuffer:_}),r=s(!0),a=[s(),s()],o=[s(),s()],l=[s(),s()],c=(_,A)=>new ti({uniforms:A,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;"+_}),u=c("uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=texture2D(t,v+px*vec2(float(i/2)*2.-1.,float(i-i/2*2)*2.-1.)).rgb;float m=max(c.r,max(c.g,c.b));s+=c*smoothstep(cut,cut+.35,m);}gl_FragColor=vec4(s*.25,1.);}",{t:{value:null},px:{value:new kt},cut:{value:.6}}),h=c("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new kt}}),d=c("uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}",{t:{value:null}}),f=c(`uniform sampler2D t,soft,glow,wide;uniform float amount;
    vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
    void main(){float away=abs(v.y-.48),k=smoothstep(.36,.5,away);vec3 c=mix(texture2D(t,v).rgb,texture2D(soft,v).rgb,k);
      c+=(texture2D(glow,v).rgb*.3+texture2D(wide,v).rgb*.35)*amount;
      c*=1.-.3*smoothstep(.35,.75,length((v-.5)*vec2(.9,1.)));gl_FragColor=vec4(srgb(clamp(c,0.,1.)),1.);}`,{t:{value:r.texture},soft:{value:a[0].texture},glow:{value:o[0].texture},wide:{value:l[0].texture},amount:{value:1}}),p=(_,A)=>{i.material=_,e.setRenderTarget(A),e.render(n,t)},v=(_,A,b)=>{h.uniforms.t.value=_[0].texture,h.uniforms.d.value.set(1/A,0),p(h,_[1]),h.uniforms.t.value=_[1].texture,h.uniforms.d.value.set(0,1/b),p(h,_[0])},g=2,m=2;return{size(_,A){g=_,m=A,r.setSize(_,A);for(let[b,R]of[[a,2],[o,4],[l,8]])for(let S of b)S.setSize(Math.ceil(_/R),Math.ceil(A/R))},render(_,A,b){e.setRenderTarget(r),e.render(_,A),d.uniforms.t.value=r.texture,p(d,a[0]),v(a,a[0].width,a[0].height),u.uniforms.t.value=r.texture,u.uniforms.px.value.set(1/g,1/m),u.uniforms.cut.value=b?.82:.9,p(u,o[0]),v(o,o[0].width,o[0].height),d.uniforms.t.value=o[0].texture,p(d,l[0]),v(l,l[0].width,l[0].height),f.uniforms.amount.value=b?1:.4,p(f,null)}}}function Aa(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=o;let c=0;for(let u=0;u<e.length;++u){let h=e[u],d=0,f=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(n)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(n){let u=0,h=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=e[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=r0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][d]);let p=r0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function r0(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let u=e[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Fn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*n}let a=new t(r),o=new Ge(a,n,i),l=0;for(let c=0;c<e.length;++c){let u=e[c];if(u.isInterleavedBufferAttribute){let h=l/n;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<n;p++){let v=u.getComponent(d,p);o.setComponent(d+h,p,v)}}else a.set(u.array,l);l+=u.count*n}return s!==void 0&&(o.gpuType=s),o}var cM=new Float64Array(1),yE=new Int32Array(cM.buffer);var nn=e=>document.getElementById(e),Ho=Math.SQRT2,Ca=Math.sqrt(2/3),a0=e=>fetch(e).then(t=>{if(!t.ok)throw Error(e);return t.json()}),uM=e=>new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=n,i.src=e}),tr=(e,t)=>{let n=document.createElement("canvas");return n.width=e,n.height=t,n},Ia=(e,t,n)=>{let i=Math.imul(e+101,73856093)^Math.imul(t+57,19349663)^Math.imul(n+13,83492791);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},La=e=>{let t=new ur(e);return t.magFilter=t.minFilter=Ae,t.generateMipmaps=!1,t.colorSpace=Mn,t},Ai;try{Ai=new Zc({canvas:nn("c"),antialias:!1,powerPreference:"high-performance"})}catch(e){throw nn("wait").textContent="The 3D test could not start on this phone",e}Ai.shadowMap.enabled=!0;Ai.shadowMap.type=hh;Ai.shadowMap.autoUpdate=!1;var p0=s0(Ai),Mu=!0,Ss=new cr,oi=new cs(-1,1,1,-1,1,8e3),hM=new z(Math.sqrt(3/8),.5,Math.sqrt(3/8));Ss.background=new Jt("#14121a");var bu=new ro,li=new so;Ss.add(bu,li,li.target);li.castShadow=!0;li.shadow.mapSize.set(2048,2048);Object.assign(li.shadow.camera,{left:-600,right:600,top:600,bottom:-600,near:1,far:3e3});li.shadow.bias=-6e-4;li.shadow.normalBias=.8;var be=window.NRX||null,_n=!0,Lr=!1,Ra=3,Ms=1,bs=1,we,Ld,ji={};function Vo(){let e=devicePixelRatio||1,t=innerWidth*e,n=innerHeight*e,i=Math.max(1,Math.round(Math.min(t,n)/390));Ra=Lr?i+1:i,Ms=Math.ceil(t/Ra),bs=Math.ceil(n/Ra),Ai.setSize(Ms,bs,!1),p0.size(Ms,bs);let s=nn("c");s.style.width=Ms*Ra/e+"px",s.style.height=bs*Ra/e+"px",oi.left=-Ms/2/Ho,oi.right=Ms/2/Ho,oi.top=bs/2/Ho,oi.bottom=-bs/2/Ho,oi.updateProjectionMatrix()}var Ki=(e,t,n,i,s,r=1)=>{let a=new $t(e,t);return a.position.set(n,i,s),a.castShadow=a.receiveShadow=!!r,Ss.add(a),a};function Od(e,t=[0,1,1,1,0,0,1,0]){let n=new Ce;return n.setAttribute("position",new pe(e.flat(),3)),n.setAttribute("uv",new pe(t,2)),n.setIndex([0,2,1,2,3,1]),n.computeVertexNormals(),n}function dM(){let e=we.ground,t=(s,r)=>{let a=s+e.x,o=r+e.y;return[o+a/2,0,o-a/2]},n=La(ji.ground),i=new Qe({map:n,side:tn});Ki(Od([t(0,0),t(e.w,0),t(0,e.h),t(e.w,e.h)]),i,0,0,0).castShadow=!1}var Dd={};function o0(e,t,n,i,s,r){let a=[e,t,n].join();if(Dd[a])return Dd[a];let o=ji["b_"+e],l=tr(o.width,o.height),c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0);let u=c.getImageData(0,0,o.width,o.height).data,h=we.scale,[d,f]=we.art[e],p=r*h,v=n==="s"?i:n==="e"?s:i,g=Math.round(v/h),m=Math.round(n==="r"?s/h:r),_=tr(g,m),A=tr(g,m),b=_.getContext("2d"),R=A.getContext("2d"),S=b.createImageData(g,m),x=R.createImageData(g,m);for(let w=0;w<m;w++)for(let L=0;L<g;L++){let C=(L+.5)/g,N=(w+.5)/m,O,P,B;n==="s"?(O=(C-1)*i,P=0,B=(1-N)*p):n==="e"?(O=0,P=-C*s,B=(1-N)*p):(O=(C-1)*i,P=(N-1)*s,B=p);let k=Math.floor(d+(O-P)/h),Z=Math.floor(f+((O+P)/2-B)/h),W=(w*g+L)*4,at=34,J=31,q=40;if(k>=0&&Z>=0&&k<o.width&&Z<o.height&&u[(Z*o.width+k)*4+3]){let it=(Z*o.width+k)*4;at=u[it],J=u[it+1],q=u[it+2]}let Et=Math.max(at,J,q),wt=Et-Math.min(at,J,q),Gt=n!=="r"&&(e!=="ramen"||at>200?at>205&&J>120&&wt>55||J>150&&q>150&&wt>60||q>125&&at>75&&q-J>62||at>185&&wt>105:at-q>70&&at>150);!Gt&&t&&(at=Math.min(255,at*t[0]),J=Math.min(255,J*t[1]),q=Math.min(255,q*t[2])),S.data.set([at,J,q,255],W),x.data.set(Gt?[at,J,q,255]:[0,0,0,255],W)}return b.putImageData(S,0,0),R.putImageData(x,0,0),Dd[a]=[La(_),La(A),_,A]}var Gd=e=>new Qe({color:e}),EE=Gd("#6a6674"),TE=Gd("#3a3742"),AE=Gd("#7a5238"),Qs=new Tn(1,1,1),Nd=new to(1,1,1,10),l0={gear:[66,86],bar:[73,92],bar2:[73,92],ramen:[68,83]},fM={bar:1,bar2:1,homes:1,flats:1,hotel:1},Hd=[],Ti=(e,t,n,i,s,r,a)=>e.clone().scale(s,r,a).translate(t,n,i);function pM(e){let t=e.u1-e.u0,n=e.v1-e.v0,i=e.art,s=we.height[i],r=s*we.scale*Ca,a=[],{u0:o,v0:l,u1:c,v1:u}=e,h=v=>(a.push(v),v),d=v=>{let[g,m]=o0(i,e.tint,v,t,n,s);return h(new Qe({map:g,emissiveMap:m,emissive:16777215,side:tn,forceSinglePass:!0}))};for(let v of["s","e"]){let g=d(v);g.vertexColors=!0;let{width:m,height:_}=g.map.image,A=v==="s"?t:n;Ki(i0((n0[i]||{})[v]||[],m,_,v==="s"?(b,R,S)=>[o+b/m*A,r*(1-R/_),u+S]:(b,R,S)=>[c+S,r*(1-R/_),u-b/m*A]),g,0,0,0)}Ki(Od([[o,r,l],[c,r,l],[o,r,u],[c,r,u]]),d("r"),0,0,0);let f=[],p=[];for(let[v,g,m,_]of[[(o+c)/2,u-2,t,4],[(o+c)/2,l+2,t,4],[c-2,(l+u)/2,4,n],[o+2,(l+u)/2,4,n]])f.push(Ti(Qs,v,r+3,g,m,6,_));if(f.push(Ti(Nd,c-t*.18,r+30,l+n*.18,1.2,60,1.2),Ti(Qs,c-t*.18,r+52,l+n*.18,18,1.5,1.5)),fM[i]){let v=o+t*.3,g=l+n*.3;for(let[m,_]of[[-9,-9],[9,-9],[-9,9],[9,9]])f.push(Ti(Qs,v+m,r+9,g+_,3,18,3));p.push(Ti(Nd,v,r+34,g,15,34,15),Ti(Nd,v,r+53,g,16,4,16))}if(Ki(Aa(f),h(new Qe({color:"#2e2b36"})),0,0,0),p.length&&Ki(Aa(p),h(new Qe({color:"#564c55"})),0,0,0),l0[i]){let[v,g]=l0[i],[,,m,_]=o0(i,e.tint,"s",t,n,s),A=w=>{let L=tr(w.width,g-v);return L.getContext("2d").drawImage(w,0,v,w.width,g-v,0,0,w.width,g-v),La(L)},b=14,R=(s-v)*we.scale*Ca,S=((s-g)*we.scale+b/2)*Ca,x=h(new Qe({map:A(m),emissiveMap:A(_),emissive:16777215,side:tn,forceSinglePass:!0}));Ki(Od([[o+1,R,u+.5],[c-1,R,u+.5],[o+1,S,u+b],[c-1,S,u+b]]),x,0,0,0)}Hd.push({b:e,h:r,mats:a,fade:1})}var c0=new Map,u0=new Map;function mM(e){let t=u0.get(e);if(t)return t;let n=tr(e.width,e.height),i=n.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let s=i.getImageData(0,0,n.width,n.height),r=s.data;for(let a=0;a<r.length;a+=4){let o=r[a],l=r[a+1],c=r[a+2],u=Math.max(o,l,c)-Math.min(o,l,c);r[a+3]&&(o>215&&l>140&&u>70||l>190&&c>190&&u>90)||(r[a]=r[a+1]=r[a+2]=0),r[a+3]=255}return i.putImageData(s,0,0),u0.set(e,t=La(n)),t}function gM(e){e.vertexShader=e.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
{vec4 w=modelMatrix*vec4(transformed,1.0);w.y=1.0;vViewPosition=-(viewMatrix*w).xyz;}`)}function Tu(e,t,n,i,s){let r=c0.get(e);r||c0.set(e,r=La(e));let a=r.clone(),o=t/Ho,l=n*Ca,c=new Yn(o,l);c.translate(0,l/2-(n-i)*Ca,0);for(let d=0,f=c.attributes.normal;d<f.count;d++)f.setXYZ(d,0,1,0);let u=new Qe({map:a,alphaTest:.5});if(s){let d=mM(e).clone();d.repeat=a.repeat,d.offset=a.offset,u.emissiveMap=d,u.emissive.setScalar(1)}u.onBeforeCompile=gM,u.customProgramCacheKey=()=>"feet";let h=new $t(c,u);return h.rotation.y=Math.PI/4,Ss.add(h),h}var xM=new Ls(1,16),_M=new rn({color:0,transparent:!0,opacity:.42,depthWrite:!1}),Au=e=>{let t=Ki(xM,_M,0,.6,0,0);return t.rotation.x=-Math.PI/2,t.scale.set(e,e,1),t},m0=(e,t,n,i,s)=>{let r=e.material.map;r.repeat.set(1/i,1/s),r.offset.set(t/i,1-(n+1)/s)},Pa=[],g0=[],x0=[],Ud={};function vM(e){let t=e.cell===13,n=t?Ia(e.u,e.v,6)*8|0:e.cell,i=Math.round(64*e.size),s=[t,n,i].join();if(Ud[s])return Ud[s];let r=tr(i,i),a=r.getContext("2d");return a.imageSmoothingEnabled=!1,t?a.drawImage(ji.bikes,n*64,0,64,64,0,0,i,i):a.drawImage(ji.items,n%8*64,(n>>3)*64,64,64,0,0,i,i),Ud[s]=r}function _0(e,t){let n=e.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,e.width,e.height).data,i=e.height-1;for(;i>0;i--){let s=0;for(let r=0;r<e.width&&!s;r++)s=n[(i*e.width+r)*4+3]>127;if(s)break}return{row:i+1,by:Math.max(0,i+1-t)}}var yM=[null,[1.9,.72,.68],[.6,1.2,1.6],[1.75,1.7,1.6],[1.7,1.4,.6]];function MM(e){let t=e.dir??(e.al?[2,5]:[0,3])[Ia(e.u,e.v,4)*2|0],n=yM[Ia(e.u,e.v,5)*5|0],i=tr(128,128),s=i.getContext("2d",{willReadFrequently:!0});if(s.drawImage(ji.cars,t*128,e.model*128,128,128,0,0,128,128),n){let l=s.getImageData(0,0,128,128),c=l.data;for(let u=0;u<c.length;u+=4){if(!c[u+3])continue;let h=c[u],d=c[u+1],f=c[u+2];d>150&&f>150&&h<190||h>215&&d>200||h>190&&d<110&&f<110||(c[u]=Math.min(255,h*n[0]),c[u+1]=Math.min(255,d*n[1]),c[u+2]=Math.min(255,f*n[2]))}s.putImageData(l,0,0)}let{row:r,by:a}=_0(i,74),o=Tu(i,128,128,r-(r<74?74-r:0),1);o.position.set(e.u+a,0,e.v+a),Au(44).position.set(e.u,.5,e.v),x0.push(o)}var bM=[[(e,t,n)=>e>t*1.7&&e>n*1.25&&e<175,[[.5,.62,.42],[.62,.5,.3]]],[(e,t,n)=>e>150&&e>t*1.5&&t<150&&n<90,[[.8,.74,.28],[.36,.56,.78]]],[(e,t,n)=>n>e+18&&n>t&&n<150,[[.98,.78,.62],[.76,.78,.76]]],[(e,t,n)=>t>90&&n>110&&e<110&&t>e*1.6,[[1.1,.42,.78],[1.05,.86,.36]]]];function SM(){return bM.flatMap(([e,t],n)=>[ji["p"+n],...t.map(i=>{let s=ji["p"+n],r=tr(s.width,s.height),a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);let o=a.getImageData(0,0,r.width,r.height),l=o.data;for(let c=0;c<l.length;c+=4)if(l[c+3]&&e(l[c],l[c+1],l[c+2])){let u=Math.max(l[c],l[c+1],l[c+2]);for(let h=0;h<3;h++)l[c+h]=Math.min(255,u*i[h])}return a.putImageData(o,0,0),r})])}function wM(e){let t=vM(e),n=t.width,{row:i,by:s}=_0(t,n-e.r),r=Tu(t,n,n,s?i:n-e.r,1);r.position.set(e.u+s,0,e.v+s),Au(n*.24).position.set(e.u,.5,e.v),g0.push({o:r,p:e})}function Fd(e,t,n,i={}){let s=Tu(e,88,88,74),r=Au(9),a={m:s,s:r,u:t,v:n,dir:0,t:0,...i};return Pa.push(a),a}var Wo=[],js=[],v0=[],y0=[],M0=[],b0=new rn({color:"#ffe6a6"});function EM([e,t]){v0.push(Ti(Qs,e,43,t,4,86,4),Ti(Qs,e+6,86,t-3,16,3,3)),y0.push(Ti(Qs,e,3,t,9,6,9),Ti(Qs,e+13,86,t-6,12,4,11)),M0.push(Ti(Qs,e+13,83,t-6,8,3,7)),Wo.push([e+30,92,t-18,"#ffc978",14e3,1])}function TM(){we.lamps.forEach(EM),Ki(Aa(v0),new Qe({color:"#6a6674"}),0,0,0),Ki(Aa(y0),new Qe({color:"#3a3742"}),0,0,0),Ki(Aa(M0),b0,0,0,0,0)}var h0=e=>new Jt(`rgb(${e})`),Su;function AM(){for(let e=0;e<18;e++){let t=new Fs(16777215,0,260,1.7);Ss.add(t),js.push(t)}Su=new Fs("#ffd9a0",0,190,1.6),Ss.add(Su)}function S0(){for(let e of g0)e.o.material.emissiveMap&&(e.o.material.emissiveIntensity=_n?.7:.05);for(let e of x0)e.material.emissiveMap&&(e.material.emissiveIntensity=_n?.8:.05);nn("day")&&(nn("day").textContent=_n?"Day":"Night"),bu.color.set(_n?"#8f8cc4":"#f2eee6"),bu.intensity=_n?1.6:2.2,li.color.set(_n?"#9db4ff":"#fff0d8"),li.intensity=_n?.9:1.7;for(let e of Hd)for(let t of e.mats)t.emissiveMap&&(t.emissiveIntensity=_n?.85:.12);b0.color.setRGB(_n?1.25:1,_n?1:.79,_n?.5:.38)}var Xo={},qe=null,Xt={x:0,y:0,dir:0,st:0,t:0},wu=(e,t)=>[t+e/2,t-e/2];function Bd(e,t){let[n,i]=wu(e,t),s=we.limit;return n<s.u0||n>s.u1||i<s.v0||i>s.v1?!0:we.buildings.some(r=>n>r.u0-9&&n<r.u1+9&&i>r.v0-9&&i<r.v1+9)||we.lamps.some(r=>Math.abs(n-r[0])<8&&Math.abs(i-r[1])<8)||we.props.some(r=>Math.abs(n-r.u)<r.r+5&&Math.abs(i-r.v)<r.r+5)||we.cars.some(({box:r})=>n>r[0]-5&&n<r[2]+5&&i>r[1]-5&&i<r[3]+5)}function RM(e){let t=0,n=0,i=0;qe&&(t=qe.dx,n=qe.dy,i=Math.hypot(t,n));let s=Xo,r=(s.d||s.arrowright?1:0)-(s.a||s.arrowleft?1:0),a=(s.s||s.arrowdown?1:0)-(s.w||s.arrowup?1:0);(r||a)&&(t=r,n=a,i=s.shift?1:.5);let o=i>=.15,l=i>.72?2:1,c=Math.atan2(n,t),u=l===2?125:56;o&&(Xt.dir=((2-Math.round(c/(Math.PI/4)))%8+8)%8);let h=o?Math.cos(c)*u:0,d=o?Math.sin(c)*u:0;if(be&&be.push)[h,d]=[Xt.vx,Xt.vy]=be.push(e,h,d,o);else if(be){let A=Math.min(1,e*(o?16:22));h=Xt.vx=(Xt.vx||0)+(h-(Xt.vx||0))*A,d=Xt.vy=(Xt.vy||0)+(d-(Xt.vy||0))*A}let f=Math.hypot(h,d);if(f<(o?1:12)){Xt.st=0,Xt.t=0,Xt.vx=Xt.vy=0;return}Xt.st=o?l:f>80?2:1;let p=h*e,v=d*.62*e,g=Xt.x,m=Xt.y;if(!Bd(Xt.x+p,Xt.y+v))Xt.x+=p,Xt.y+=v;else{let A=Math.hypot(p,v),b=null;for(let[R,S]of[[.894,.447],[-.894,-.447],[.894,-.447],[-.894,.447]]){let x=(p*R+v*S)/A;x>.2&&(!b||x>b[2])&&!Bd(Xt.x+R*A*x,Xt.y+S*A*x)&&(b=[R*A*x,S*A*x,x])}b&&(Xt.x+=b[0],Xt.y+=b[1])}Xt.t+=e*(Xt.st===2?12:9)*(be?Math.max(.55,Math.min(1,f/(Xt.st===2?125:56))):1);let _=be&&be.stride&&be.stride(Xt.x-g,Xt.y-m);_!==void 0&&_!==!1&&_!==null&&(Xt.t=_)}var CM=(e,t)=>((2-Math.round(Math.atan2(t,e)/(Math.PI/4)))%8+8)%8;function IM(e){for(let t of Pa){if(!t.path)continue;if(t.go=!1,t.rest>0){t.rest-=e;continue}let n=t.path[t.i],i=n[0]-t.u,s=n[1]-t.v,r=Math.hypot(i,s);if(r<3){let a=t.path.length;a>2?t.i=(t.i+1)%a:t.i=1-t.i,Math.random()<.35&&(t.rest=1+Math.random()*3);continue}t.u+=i/r*t.sp*e,t.v+=s/r*t.sp*e,t.dir=CM(i-s,(i+s)/2),t.t+=e*7,t.go=!0}}var d0=0,Eu=0,kd=60;function w0(e){let t=Math.min(.05,(e-d0)/1e3||0),n=t;d0=e,be&&(t=be.time(t)),!be||!be.rooted()?RM(t):Xt.vx=Xt.vy=0,IM(t);let i=be?be.dim:1;be&&(bu.intensity=1.6*i,li.intensity=.9*i);let[s,r]=wu(Xt.x,Xt.y);Su.position.set(s+6,46,r+6),Su.intensity=_n?9e3*i:0,Pa[0].u=s,Pa[0].v=r;for(let h of Pa){let d=h.hero?Xt.st?1+(Xt.st-1)*8+Math.floor(Xt.t)%8:0:h.go?1+Math.floor(h.t)%8:0;m0(h.m,d,h.hero?Xt.dir:h.dir,h.m.material.map.image.width/88,h.m.material.map.image.height/88),h.m.position.set(h.u,0,h.v),h.s.position.set(h.u,.7,h.v)}be&&be.update(t,n,e);let a=we.ground,o=Math.round(Math.max(a.x+Ms/2,Math.min(a.x+a.w-Ms/2,Xt.x))),l=Math.round(Math.max(we.top+bs/2,Math.min(a.y+a.h-bs/2,Xt.y-34)));be&&([o,l]=be.view(o,l,Xt,oi));let[c,u]=wu(o,l);if(oi.position.set(c,0,u).addScaledVector(hM,3e3),oi.lookAt(c,0,u),(Eu-=t)<=0){Eu=.2;let h=p=>Math.max(Math.abs(p[0]-p[2]-o)/(Ms/2+180),Math.abs((p[0]+p[2])/2-p[1]-l)/(bs/2+180))*(p[5]?1:1.8),d=new Set(Wo.map(p=>[h(p),p]).sort((p,v)=>p[0]-v[0]).slice(0,be?be.lamps:js.length).map(p=>p[1]));for(let p of js)p.userData.s&&!d.has(p.userData.s)?p.userData.leaving=!0:p.userData.leaving=!1;let f=new Set(js.map(p=>p.userData.s));for(let p of d)if(!f.has(p)){let v=js.slice(0,be?be.lamps:js.length).find(g=>!g.userData.s);if(!v)break;v.userData={s:p},v.position.set(p[0],p[1],p[2]),v.color.set(p[3])}li.position.set(s-260,620,r+420),li.target.position.set(s,0,r),Ai.shadowMap.needsUpdate=!0}for(let h of js){let d=h.userData,f=d.s&&!d.leaving&&_n?d.s[4]*i:0;h.intensity+=(f-h.intensity)*Math.min(1,t*7),d.leaving&&h.intensity<200&&(h.userData={},h.intensity=0)}for(let h of Hd){let d=h.b,f=s-r,p=(s+r)/2,v=d.u0-d.v1,g=d.u1-d.v0,m=(d.u0+d.v0)/2-h.h/Ca,_=(d.u1+d.v1)/2,A=s<d.u1&&r<d.v1&&f>v-8&&f<g+8&&p>m+4&&p-60<_,b=A?.28:1;if(Math.abs(h.fade-b)>.005){h.fade+=(b-h.fade)*.18;let R=h.fade<.98;for(let S of h.mats)S.transparent!==R&&(S.transparent=R,S.depthWrite=!R,S.needsUpdate=!0),S.opacity=R?h.fade:1}}(be?!be.low:Mu)?p0.render(Ss,oi,_n):(Ai.setRenderTarget(null),Ai.render(Ss,oi)),be&&be.draw(oi),kd+=((t?1/t:60)-kd)*.05,requestAnimationFrame(w0)}async function PM(){[we,Ld]=await Promise.all([a0("uptown.json"),a0("../look/assets4.json")]),await Promise.all(Object.keys(Ld).map(async n=>ji[n]=await uM(Ld[n]))),Vo(),dM(),we.buildings.forEach(pM),AM(),TM();for(let n of we.buildings)n.glow&&Wo.push([n.u1-46,44,n.v1+30,h0(n.glow),19e3,1]);for(let n of we.props)wM(n),n.light&&Wo.push([n.u+8,30,n.v+8,h0(n.light),7e3]);Xt.x=we.start[0]-we.start[1],Xt.y=(we.start[0]+we.start[1])/2,Fd(ji.hero,0,0,{hero:1});let e=0,t=SM();we.paths.forEach((n,i)=>{for(let s=0;s<we.count[i];s++){e++;let r=Ia(i,s,1)*n.length|0,a=n[r],o=n[(r+1)%n.length],l=Ia(i,s,2);Fd(t[e*5%t.length],a[0]+(o[0]-a[0])*l,a[1]+(o[1]-a[1])*l,{path:n,i:(r+1)%n.length,sp:30+Ia(i,s,3)*16,rest:0})}}),we.stand.forEach(([n,i,s],r)=>Fd(t[(r*3+1)%t.length],n,i,{dir:s})),we.cars.forEach(MM),S0(),nn("wait").remove(),be&&be.ready({scene:Ss,renderer:Ai,cam:oi,M:we,IMG:ji,hero:Xt,people:Pa,pool:js,spots:Wo,stand:Tu,blob:Au,frame:m0,uv:wu,blocked:Bd,size:Vo,zoom:()=>(Lr=!Lr,Vo(),Lr),scale:()=>Ra}),requestAnimationFrame(w0),window.ready=1,window.dbg={hero:Xt,fps:()=>kd,info:()=>Ai.info.render,go:(n,i)=>{Xt.x=n-i,Xt.y=(n+i)/2,Eu=0}}}var LM=nn("c"),zd=(e,t,n)=>{e.style.display="block",e.style.left=t+"px",e.style.top=n+"px"};LM.addEventListener("pointerdown",e=>{qe||(qe={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0},zd(nn("stick"),qe.x,qe.y),zd(nn("knob"),qe.x,qe.y))});addEventListener("pointermove",e=>{if(!qe||e.pointerId!==qe.id)return;let t=e.clientX-qe.x,n=e.clientY-qe.y,i=Math.hypot(t,n);i>60&&(t*=60/i,n*=60/i),qe.dx=t/60,qe.dy=n/60,zd(nn("knob"),qe.x+t,qe.y+n)});var E0=()=>{qe=null,nn("stick").style.display=nn("knob").style.display="none"},T0=e=>{qe&&e.pointerId===qe.id&&E0()};addEventListener("blur",()=>{E0();for(let e in Xo)delete Xo[e]});addEventListener("pointerup",T0);addEventListener("pointercancel",T0);addEventListener("keydown",e=>Xo[e.key.toLowerCase()]=1);addEventListener("keyup",e=>delete Xo[e.key.toLowerCase()]);document.addEventListener("contextmenu",e=>e.preventDefault());var A0=()=>!!window.visualViewport&&visualViewport.scale>1.01,Vd=e=>{!A0()&&e.cancelable&&e.preventDefault()};for(let e of["gesturestart","gesturechange","dblclick"])document.addEventListener(e,Vd,{passive:!1});document.addEventListener("touchmove",e=>{(e.touches.length>1||!e.target.closest("button"))&&Vd(e)},{passive:!1});var f0=0;document.addEventListener("touchend",e=>{let t=performance.now();if(t-f0<350){Vd(e);let n=e.target.closest&&e.target.closest("button");n&&n.click()}f0=t},{passive:!1});be||(nn("fx").onclick=()=>{Mu=!Mu,nn("fx").textContent=Mu?"Effects off":"Effects on"},nn("day").onclick=()=>{_n=!_n,Eu=0,S0()},nn("zoom").onclick=()=>{Lr=!Lr,nn("zoom").textContent=Lr?"Zoom out":"Zoom in",Vo()});addEventListener("resize",()=>{A0()||Vo()});PM().catch(e=>{nn("wait").textContent="The 3D test could not load on this phone",console.error(e)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
