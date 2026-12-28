(()=>{var Px=Object.defineProperty;var Do=(n,t)=>{for(var e in t)Px(n,e,{get:t[e],enumerable:!0})};var om=0,Zu=1,am=2;var ga=1,lm=2,eo=3,Os=0,Mn=1,Vn=2,fr=0,no=1,Ju=2,Ku=3,ju=4,cm=5;var dr=100,hm=101,um=102,fm=103,dm=104,pm=200,mm=201,gm=202,xm=203,Qu=204,tf=205,vm=206,_m=207,ym=208,bm=209,Mm=210,Sm=211,wm=212,Tm=213,Am=214,Gl=0,Vl=1,Hl=2,Vr=3,Wl=4,Xl=5,ql=6,Yl=7,ef=0,Em=1,Cm=2,$i=0,nf=1,sf=2,rf=3,of=4,af=5,lf=6,cf=7;var hf=300,ps=301,Bs=302,xa=303,va=304,$l=1e3,Hi=1001,Zl=1002,Be=1003,wc=1004;var uf=1005;var fn=1006,Rm=1007;var pr=1008;var ii=1009,ff=1010,df=1011,io=1012,Tc=1013,Ci=1014,di=1015,Ri=1016,Ac=1017,Ec=1018,mr=1020,pf=35902,mf=35899,gf=1021,xf=1022,Pi=1023,Xi=1026,Zi=1027,vf=1028,Cc=1029,Ji=1030,Rc=1031;var Pc=1033,_a=33776,ya=33777,ba=33778,Ma=33779,Ic=35840,Lc=35841,Dc=35842,Nc=35843,Uc=36196,Fc=37492,Oc=37496,Bc=37488,kc=37489,Sa=37490,zc=37491,Gc=37808,Vc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,$c=37815,Zc=37816,Jc=37817,Kc=37818,jc=37819,Qc=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,wa=36285,oh=36286;var Go=2300,Jl=2301,kl=2302,ku=2303,zu=2400,Gu=2401,Vu=2402;var Pm=3200;var _f=0,Im=1,ms="",Qn="srgb",cr="srgb-linear",Vo="linear",Te="srgb";var zl=7680;var Lm=519,Dm=512,Nm=513,Um=514,yf=515,Fm=516,Om=517,bf=518,Mf=519,Bm=35044;var Sf="300 es",hi=2e3,Ho=2001;function Ix(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Lx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lx.Float16Array=Float16Array);function Dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function km(){let n=Wo("canvas");return n.style.display="block",n}var Pp={},Hr=null;function wf(...n){let t="THREE."+n.shift();Hr?Hr("log",t,...n):console.log(t,...n)}function zm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=zm(n);let t="THREE."+n.shift();if(Hr)Hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=zm(n);let t="THREE."+n.shift();if(Hr)Hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Wi(...n){let t=n.join(" ");t in Pp||(Pp[t]=!0,Yt(...n))}function Gm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vm={[Gl]:Gl,[Hl]:ql,[Wl]:Wl,[Vr]:Xl,[Vl]:Vl,[ql]:Hl,[Yl]:Yl,[Xl]:Vr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var du=Math.PI/180,Kl=180/Math.PI;function so(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function Nx(n,t){return(n%t+t)%t}function pu(n,t,e){return(1-e)*n+e*t}function ah(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Tf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ux(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Fx(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==p||h!==m){let g=l*f+c*p+h*m+u*y;g<0&&(f=-f,p=-p,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let S=Math.acos(g),C=Math.sin(S);x=Math.sin(x*S)/C,a=Math.sin(a*S)/C,l=l*x+f*a,c=c*x+p*a,h=h*x+m*a,u=u*x+y*a}else{l=l*x+f*a,c=c*x+p*a,h=h*x+m*a,u=u*x+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-a*p,t[e+2]=c*m+h*p+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ip.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ip.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new k,Ip=new ui,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],y=s[0],g=s[3],x=s[6],S=s[1],C=s[4],w=s[7],A=s[2],_=s[5],d=s[8];return r[0]=o*y+a*S+l*A,r[3]=o*g+a*C+l*_,r[6]=o*x+a*w+l*d,r[1]=c*y+h*S+u*A,r[4]=c*g+h*C+u*_,r[7]=c*x+h*w+u*d,r[2]=f*y+p*S+m*A,r[5]=f*g+p*C+m*_,r[8]=f*x+p*w+m*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,m=e*u+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gu=new Qt,Lp=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dp=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ox(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:Vo,toXYZ:Lp,fromXYZ:Dp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:Lp,fromXYZ:Dp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),n}var ve=Ox();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cr,jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cr===void 0&&(Cr=Wo("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bx=0,Wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=so(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var kx=0,vu=new k,zn=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hi,s=Hi,r=fn,o=pr,a=Pi,l=ii,c=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=so(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $l:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $l:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=hf;zn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,w=(p+1)/2,A=(x+1)/2,_=(h+f)/4,d=(u+y)/4,v=(m+g)/4;return C>w&&C>A?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=_/i,r=d/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=_/s,r=v/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=d/r,s=v/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-y)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xo=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,m,y,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,y=c*u;e[0]=f+y*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zx,t,Gx)}lookAt(t,e,i){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Cs.crossVectors(i,Kn),Cs.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Cs.crossVectors(i,Kn)),Cs.normalize(),fl.crossVectors(Kn,Cs),s[0]=Cs.x,s[4]=fl.x,s[8]=Kn.x,s[1]=Cs.y,s[5]=fl.y,s[9]=Kn.y,s[2]=Cs.z,s[6]=fl.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],y=i[6],g=i[10],x=i[14],S=i[3],C=i[7],w=i[11],A=i[15],_=s[0],d=s[4],v=s[8],M=s[12],b=s[1],E=s[5],I=s[9],P=s[13],U=s[2],D=s[6],W=s[10],F=s[14],H=s[3],V=s[7],Y=s[11],it=s[15];return r[0]=o*_+a*b+l*U+c*H,r[4]=o*d+a*E+l*D+c*V,r[8]=o*v+a*I+l*W+c*Y,r[12]=o*M+a*P+l*F+c*it,r[1]=h*_+u*b+f*U+p*H,r[5]=h*d+u*E+f*D+p*V,r[9]=h*v+u*I+f*W+p*Y,r[13]=h*M+u*P+f*F+p*it,r[2]=m*_+y*b+g*U+x*H,r[6]=m*d+y*E+g*D+x*V,r[10]=m*v+y*I+g*W+x*Y,r[14]=m*M+y*P+g*F+x*it,r[3]=S*_+C*b+w*U+A*H,r[7]=S*d+C*E+w*D+A*V,r[11]=S*v+C*I+w*W+A*Y,r[15]=S*M+C*P+w*F+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],y=t[7],g=t[11],x=t[15],S=l*p-c*f,C=a*p-c*u,w=a*f-l*u,A=o*p-c*h,_=o*f-l*h,d=o*u-a*h;return e*(y*S-g*C+x*w)-i*(m*S-g*A+x*_)+s*(m*C-y*A+x*d)-r*(m*w-y*_+g*d)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],y=t[13],g=t[14],x=t[15],S=e*a-i*o,C=e*l-s*o,w=e*c-r*o,A=i*l-s*a,_=i*c-r*a,d=s*c-r*l,v=h*y-u*m,M=h*g-f*m,b=h*x-p*m,E=u*g-f*y,I=u*x-p*y,P=f*x-p*g,U=S*P-C*I+w*E+A*b-_*M+d*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(a*P-l*I+c*E)*D,t[1]=(s*I-i*P-r*E)*D,t[2]=(y*d-g*_+x*A)*D,t[3]=(f*_-u*d-p*A)*D,t[4]=(l*b-o*P-c*M)*D,t[5]=(e*P-s*b+r*M)*D,t[6]=(g*w-m*d-x*C)*D,t[7]=(h*d-f*w+p*C)*D,t[8]=(o*I-a*b+c*v)*D,t[9]=(i*b-e*I-r*v)*D,t[10]=(m*_-y*w+x*S)*D,t[11]=(u*w-h*_-p*S)*D,t[12]=(a*M-o*E-l*v)*D,t[13]=(e*E-i*M+s*v)*D,t[14]=(y*C-m*A-g*S)*D,t[15]=(h*A-u*C+f*S)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,m=r*u,y=o*h,g=o*u,x=a*u,S=l*c,C=l*h,w=l*u,A=i.x,_=i.y,d=i.z;return s[0]=(1-(y+x))*A,s[1]=(p+w)*A,s[2]=(m-C)*A,s[3]=0,s[4]=(p-w)*_,s[5]=(1-(f+x))*_,s[6]=(g+S)*_,s[7]=0,s[8]=(m+C)*d,s[9]=(g-S)*d,s[10]=(1-(f+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Rr.set(s[0],s[1],s[2]).length(),a=Rr.set(s[4],s[5],s[6]).length(),l=Rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let c=1/o,h=1/a,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ho)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===hi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ho)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new k,Si=new Vt,zx=new k(0,0,0),Gx=new k(1,1,1),Cs=new k,fl=new k,Kn=new k,Np=new Vt,Up=new ui,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Np.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Np,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Up.setFromEuler(this),this.setFromQuaternion(Up,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vx=0,Fp=new k,Pr=new ui,os=new Vt,dl=new k,No=new k,Hx=new k,Wx=new ui,Op=new k(1,0,0),Bp=new k(0,1,0),kp=new k(0,0,1),zp={type:"added"},Xx={type:"removed"},Ir={type:"childadded",child:null},_u={type:"childremoved",child:null},yu=!0,bu=!0,Yi=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new ti,i=new ui,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Qt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=yu,this.matrixWorldAutoUpdate=bu,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(Op,t)}rotateY(t){return this.rotateOnAxis(Bp,t)}rotateZ(t){return this.rotateOnAxis(kp,t)}translateOnAxis(t,e){return Fp.copy(t).applyQuaternion(this.quaternion),this.position.add(Fp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Op,t)}translateY(t){return this.translateOnAxis(Bp,t)}translateZ(t){return this.translateOnAxis(kp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dl.copy(t):dl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(No,dl,this.up):os.lookAt(dl,No,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(os),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zp),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xx),_u.child=t,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zp),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,Hx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Wx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu=t}};Yi.DEFAULT_UP=new k(0,1,0);var ar=class extends Yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},qx={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ar;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Mu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Nx(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Mu(o,r,t+1/3),this.g=Mu(o,r,t),this.b=Mu(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Qn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qn){let i=Hm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qn){return ve.workingToColorSpace(Ln.copy(this),t),Math.round(he(Ln.r*255,0,255))*65536+Math.round(he(Ln.g*255,0,255))*256+Math.round(he(Ln.b*255,0,255))}getHexString(t=Qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Ln.copy(this),e);let i=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Qn){ve.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,s=Ln.b;return t!==Qn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(nr),wi.s===0&&(wi.h=nr.h),nr.s===0&&(nr.h=wi.h);let i=pu(wi.h,nr.h,e),s=pu(wi.s,nr.s,e),r=pu(wi.l,nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new be;be.NAMES=Hm;var qr=class extends Yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new k,as=new k,Su=new k,ls=new k,Lr=new k,Dr=new k,Gp=new k,wu=new k,Tu=new k,Au=new k,Eu=new He,Cu=new He,Ru=new He,Yo=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ti.subVectors(s,e),as.subVectors(i,e),Su.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(as),l=Ti.dot(Su),c=as.dot(as),h=as.dot(Su),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Eu.setScalar(0),Cu.setScalar(0),Ru.setScalar(0),Eu.fromBufferAttribute(t,e),Cu.fromBufferAttribute(t,i),Ru.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eu,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(t,e,i,s){return Ti.subVectors(i,e),as.subVectors(t,e),Ti.cross(as).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ti.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,i),Dr.subVectors(r,i),wu.subVectors(t,i);let l=Lr.dot(wu),c=Dr.dot(wu);if(l<=0&&c<=0)return e.copy(i);Tu.subVectors(t,s);let h=Lr.dot(Tu),u=Dr.dot(Tu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Lr,o);Au.subVectors(t,r);let p=Lr.dot(Au),m=Dr.dot(Au);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Dr,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Gp.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Gp,a);let x=1/(g+y+f);return o=y*x,a=f*x,e.copy(i).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(t.matrixWorld),this.union(pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Uo),ml.subVectors(this.max,Uo),Nr.subVectors(t.a,Uo),Ur.subVectors(t.b,Uo),Fr.subVectors(t.c,Uo),!Pu(Yx,Nr,Ur,Fr,ml)))return!1;Rs.subVectors(Ur,Nr),Ps.subVectors(Fr,Ur),ir.subVectors(Nr,Fr);let e=[0,-Rs.z,Rs.y,0,-Ps.z,Ps.y,0,-ir.z,ir.y,Rs.z,0,-Rs.x,Ps.z,0,-Ps.x,ir.z,0,-ir.x,-Rs.y,Rs.x,0,-Ps.y,Ps.x,0,-ir.y,ir.x,0];return Pu(e,Nr,Ur,Fr,ml)?(gl.crossVectors(Rs,Ps),e=[gl.x,gl.y,gl.z],Pu(e,Nr,Ur,Fr,ml)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new k,new k,new k,new k,new k,new k,new k,new k],Ai=new k,pl=new fi,Nr=new k,Ur=new k,Fr=new k,Rs=new k,Ps=new k,ir=new k,Uo=new k,ml=new k,gl=new k,sr=new k,Yx=[1,0,0,0,1,0,0,0,1];function Pu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){sr.fromArray(n,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=i.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new k,xl=new at,$x=0,bn=class extends qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$x++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bm,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Tf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xl.fromBufferAttribute(this,e),xl.applyMatrix3(t),this.setXY(e,xl.x,xl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ux(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fx(t,this.array)}};var $o=class extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zo=class extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zx=new fi,Fo=new k,Iu=new k,Ls=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fo.subVectors(t,this.center);let e=Fo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Iu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fo.copy(t.center).add(Iu)),this.expandByPoint(Fo.copy(t.center).sub(Iu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jx=0,ci=new Vt,Lu=new Yi,Or=new k,jn=new fi,Oo=new fi,Gi=new k,vl=new k,_l=new k,We=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ix(t)?Zo:$o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Lu.lookAt(t),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(vl.addVectors(this.boundingBox.min,jn.min),_l.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(vl),this.boundingBox.expandByPoint(_l)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(vl.addVectors(jn.min,Oo.min),_l.addVectors(jn.max,Oo.max),jn.expandByPoint(vl),jn.expandByPoint(_l)):(jn.expandByPoint(Oo.min),jn.expandByPoint(Oo.max))}jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Gi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gi.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(t,c),Gi.add(Or)),s=Math.max(s,i.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new bn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let M=0;M<i.count;M++)a[M]=new k,l[M]=new k;let h=new k,u=new k,f=new k,p=new at,m=new at,y=new at,g=new k,x=new k;function S(M,b,E){c[M]=c[b]=c[E]=1,h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,E),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),y.fromBufferAttribute(r,E),u.sub(h),f.sub(h),m.sub(p),y.sub(p);let I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(I),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(I),a[M].add(g),a[b].add(g),a[E].add(g),l[M].add(x),l[b].add(x),l[E].add(x))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let M=0,b=C.length;M<b;++M){let E=C[M],I=E.start,P=E.count;for(let U=I,D=Math.min(t.count,I+P);U<D;U+=3)S(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new k,A=new k,_=new k,d=new k;function v(M){_.fromBufferAttribute(s,M),d.copy(_);let b=a[M];w.copy(b),w.sub(_.multiplyScalar(_.dot(b))).normalize(),w.lengthSq()===0&&(Math.abs(d.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(d,w).normalize()),A.crossVectors(d,b);let I=A.dot(l[M])<0?-1:1;o.setXYZW(M,w.x,w.y,w.z,I)}for(let M=0,b=i.count;M<b;++M)c[M]&&v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let x=0;x<h;x++)f[m++]=c[p++]}return new bn(f,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Du=new k,Kx=new k,jx=new Qt,Ei=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Du.subVectors(i,e).cross(Kx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jx.getNormalMatrix(t),s=this.coplanarPoint(Du).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qx=0,hr=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=so(),this.name="",this.type="Material",this.blending=no,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=tf,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hs=new k,Nu=new k,yl=new k,bl=new k,ec=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Nu.copy(t).add(e).multiplyScalar(.5),yl.copy(e).sub(t).normalize(),bl.copy(this.origin).sub(Nu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yl),a=bl.dot(this.direction),l=-bl.dot(yl),c=bl.lengthSq(),h=Math.abs(1-o*o),u,f,p,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nu).addScaledVector(yl,f),p}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,S=i.y-o.y,C=i.z-o.z,w=Math.abs(l),A=Math.abs(c),_=Math.abs(h),d,v,M,b,E,I,P,U,D,W,F,H;if(w>=A&&w>=_?(M=l,I=u,D=m,H=x,l>=0?(d=c,v=h,b=f,E=p,P=y,U=g,W=S,F=C):(d=h,v=c,b=p,E=f,P=g,U=y,W=C,F=S)):A>=_?(M=c,I=f,D=y,H=S,c>=0?(d=h,v=l,b=p,E=u,P=g,U=m,W=C,F=x):(d=l,v=h,b=u,E=p,P=m,U=g,W=x,F=C)):(M=h,I=p,D=g,H=C,h>=0?(d=l,v=c,b=u,E=f,P=m,U=y,W=x,F=S):(d=c,v=l,b=f,E=u,P=y,U=m,W=S,F=x)),M===0)return null;let V=d/M,Y=v/M,it=1/M,ht=b-V*I,Et=E-Y*I,J=P-V*D,mt=U-Y*D,Ct=W-V*H,Ot=F-Y*H,yt=Ct*mt-Ot*J,zt=ht*Ot-Et*Ct,Pe=J*Et-mt*ht;if(s){if(yt<0||zt<0||Pe<0)return null}else if((yt<0||zt<0||Pe<0)&&(yt>0||zt>0||Pe>0))return null;let Ht=yt+zt+Pe;if(Ht===0)return null;let ce=it*(yt*I+zt*D+Pe*H);return(Ht>0?ce<0:ce>0)?null:this.at(ce/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yr=class extends hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vp=new Vt,rr=new ec,Ml=new Ls,Hp=new k,Sl=new k,wl=new k,Tl=new k,Wp=new k,Xp=new k,qp=new k,Al=new at,El=new at,Cl=new at,Uu=new He,Rl=new He,Yp=new k,Pl=new k,Ke=class extends Yi{constructor(t=new We,e=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Rl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Uu.fromBufferAttribute(o[c],e),a?Rl.addScaledVector(Uu,u):Rl.addScaledVector(Uu.sub(i),u))}i.add(Rl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Ml.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Ml,Hp)===null||rr.origin.distanceToSquared(Hp)>(t.far-t.near)**2))&&(Vp.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Vp),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=o[g.materialIndex],S=Math.max(g.start,p.start),C=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let w=S,A=C;w<A;w+=3){let _=a.getX(w),d=a.getX(w+1),v=a.getX(w+2);s=Il(this,x,t,i,c,h,u,_,d,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let S=a.getX(g),C=a.getX(g+1),w=a.getX(g+2);s=Il(this,o,t,i,c,h,u,S,C,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=o[g.materialIndex],S=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=S,A=C;w<A;w+=3){let _=w,d=w+1,v=w+2;s=Il(this,x,t,i,c,h,u,_,d,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let S=g,C=g+1,w=g+2;s=Il(this,o,t,i,c,h,u,S,C,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function t1(n,t,e,i,s,r,o,a){let l;if(t.side===Mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Os,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:n}}function Il(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Sl),n.getVertexAttribute("position",l,wl),n.getVertexAttribute("position",c,Tl);let h=t1(n,t,e,i,Sl,wl,Tl,Yp);if(h){let u=new k;Yo.getBarycoord(Yp,Sl,wl,Tl,u),s&&(n.getVertexAttribute("uv",a,Al),n.getVertexAttribute("uv",l,El),n.getVertexAttribute("uv",c,Cl),h.uv=new at().addScaledVector(Al,u.x).addScaledVector(El,u.y).addScaledVector(Cl,u.z)),r&&(n.getVertexAttribute("uv1",a,Al),n.getVertexAttribute("uv1",l,El),n.getVertexAttribute("uv1",c,Cl),h.uv1=new at().addScaledVector(Al,u.x).addScaledVector(El,u.y).addScaledVector(Cl,u.z)),o&&(n.getVertexAttribute("normal",a,Wp),n.getVertexAttribute("normal",l,Xp),n.getVertexAttribute("normal",c,qp),h.normal=new k().addScaledVector(Wp,u.x).addScaledVector(Xp,u.y).addScaledVector(qp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Yo.getNormal(Sl,wl,Tl,f.normal),h.face=f,h.barycoord=u}return h}var $r=class extends zn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Be,h=Be,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var or=new Ls,e1=new at(.5,.5),Ll=new k,fs=class{constructor(t=new Ei,e=new Ei,i=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],S=r[12],C=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,x-m,A-S).normalize(),s[1].setComponents(c+o,p+h,x+m,A+S).normalize(),s[2].setComponents(c+a,p+u,x+y,A+C).normalize(),s[3].setComponents(c-a,p-u,x-y,A-C).normalize(),i)s[4].setComponents(l,f,g,w).normalize(),s[5].setComponents(c-l,p-f,x-g,A-w).normalize();else if(s[4].setComponents(c-l,p-f,x-g,A-w).normalize(),e===hi)s[5].setComponents(c+l,p+f,x+g,A+w).normalize();else if(e===Ho)s[5].setComponents(l,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=e1.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ll.x=s.normal.x>0?t.max.x:t.min.x,Ll.y=s.normal.y>0?t.max.y:t.min.y,Ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$p=new Vt,nc=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix($p,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Jo=class extends zn{constructor(t=[],e=ps,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ko=class extends zn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends zn{constructor(t,e,i=Ci,s,r,o,a=Be,l=Be,c,h=Xi,u=1){if(h!==Xi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jo=class extends ds{constructor(t,e=Ci,i=ps,s,r,o=Be,a=Be,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},te=class n extends We{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(y,g,x,S,C,w,A,_,d,v,M){let b=w/d,E=A/v,I=w/2,P=A/2,U=_/2,D=d+1,W=v+1,F=0,H=0,V=new k;for(let Y=0;Y<W;Y++){let it=Y*E-P;for(let ht=0;ht<D;ht++){let Et=ht*b-I;V[y]=Et*S,V[g]=it*C,V[x]=U,c.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[x]=_>0?1:-1,h.push(V.x,V.y,V.z),u.push(ht/d),u.push(1-Y/v),F+=1}}for(let Y=0;Y<v;Y++)for(let it=0;it<d;it++){let ht=f+it+D*Y,Et=f+it+D*(Y+1),J=f+(it+1)+D*(Y+1),mt=f+(it+1)+D*Y;l.push(ht,Et,mt),l.push(Et,J,mt),H+=6}a.addGroup(p,H,M),p+=H,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var me=class n extends We{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,y=[],g=i/2,x=0;S(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(p,2));function S(){let w=new k,A=new k,_=0,d=(e-t)/i;for(let v=0;v<=r;v++){let M=[],b=v/r,E=b*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,U=P*l+a,D=Math.sin(U),W=Math.cos(U);A.x=E*D,A.y=-b*i+g,A.z=E*W,u.push(A.x,A.y,A.z),w.set(D,d,W).normalize(),f.push(w.x,w.y,w.z),p.push(P,1-b),M.push(m++)}y.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){let b=y[M][v],E=y[M+1][v],I=y[M+1][v+1],P=y[M][v+1];(t>0||M!==0)&&(h.push(b,E,P),_+=3),(e>0||M!==r-1)&&(h.push(E,I,P),_+=3)}c.addGroup(x,_,0),x+=_}function C(w){let A=m,_=new at,d=new k,v=0,M=w===!0?t:e,b=w===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;let E=m;for(let I=0;I<=s;I++){let U=I/s*l+a,D=Math.cos(U),W=Math.sin(U);d.x=M*W,d.y=g*b,d.z=M*D,u.push(d.x,d.y,d.z),f.push(0,b,0),_.x=D*.5+.5,_.y=W*.5*b+.5,p.push(_.x,_.y),m++}for(let I=0;I<s;I++){let P=A+I,U=E+I;w===!0?h.push(U,U+1,P):h.push(U+1,U,P),v+=3}c.addGroup(x,v,w===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class n extends me{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ic=class n extends We{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let C=new k,w=new k,A=new k;for(let _=0;_<e.length;_+=3)p(e[_+0],C),p(e[_+1],w),p(e[_+2],A),l(C,w,A,S)}function l(S,C,w,A){let _=A+1,d=[];for(let v=0;v<=_;v++){d[v]=[];let M=S.clone().lerp(w,v/_),b=C.clone().lerp(w,v/_),E=_-v;for(let I=0;I<=E;I++)I===0&&v===_?d[v][I]=M:d[v][I]=M.clone().lerp(b,I/E)}for(let v=0;v<_;v++)for(let M=0;M<2*(_-v)-1;M++){let b=Math.floor(M/2);M%2===0?(f(d[v][b+1]),f(d[v+1][b]),f(d[v][b])):(f(d[v][b+1]),f(d[v+1][b+1]),f(d[v+1][b]))}}function c(S){let C=new k;for(let w=0;w<r.length;w+=3)C.x=r[w+0],C.y=r[w+1],C.z=r[w+2],C.normalize().multiplyScalar(S),r[w+0]=C.x,r[w+1]=C.y,r[w+2]=C.z}function h(){let S=new k;for(let C=0;C<r.length;C+=3){S.x=r[C+0],S.y=r[C+1],S.z=r[C+2];let w=g(S)/2/Math.PI+.5,A=x(S)/Math.PI+.5;o.push(w,1-A)}m(),u()}function u(){for(let S=0;S<o.length;S+=6){let C=o[S+0],w=o[S+2],A=o[S+4],_=Math.max(C,w,A),d=Math.min(C,w,A);_>.9&&d<.1&&(C<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),A<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,C){let w=S*3;C.x=t[w+0],C.y=t[w+1],C.z=t[w+2]}function m(){let S=new k,C=new k,w=new k,A=new k,_=new at,d=new at,v=new at;for(let M=0,b=0;M<r.length;M+=9,b+=6){S.set(r[M+0],r[M+1],r[M+2]),C.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),_.set(o[b+0],o[b+1]),d.set(o[b+2],o[b+3]),v.set(o[b+4],o[b+5]),A.copy(S).add(C).add(w).divideScalar(3);let E=g(A);y(_,b+0,S,E),y(d,b+2,C,E),y(v,b+4,w,E)}}function y(S,C,w,A){A<0&&S.x===1&&(o[C]=S.x-1),w.x===0&&w.z===0&&(o[C]=A/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new Vt;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends ei{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends Jr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Af(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Zp=new k,Jp=new k,Fu=new Af,Ou=new Af,Bu=new Af,rc=class extends ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jp.subVectors(s[0],s[1]).add(s[0]),c=Jp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Fu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,y,g),Ou.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,y,g),Bu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ou.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Fu.calc(l),Ou.calc(l),Bu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function n1(n,t){let e=1-n;return e*e*t}function i1(n,t){return 2*(1-n)*n*t}function s1(n,t){return n*n*t}function ko(n,t,e,i){return n1(n,t)+i1(n,e)+s1(n,i)}function r1(n,t){let e=1-n;return e*e*e*t}function o1(n,t){let e=1-n;return 3*e*e*n*t}function a1(n,t){return 3*(1-n)*n*n*t}function l1(n,t){return n*n*n*t}function zo(n,t,e,i,s){return r1(n,t)+o1(n,e)+a1(n,i)+l1(n,s)}var ea=class extends ei{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends ei{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y),zo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends ei{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends ei{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends ei{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends ei{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y),ko(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Kp(a,l.x,c.x,h.x,u.x),Kp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Hu=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:ea,CubicBezierCurve3:oc,EllipseCurve:Jr,LineCurve:na,LineCurve3:ac,QuadraticBezierCurve:ia,QuadraticBezierCurve3:lc,SplineCurve:sa}),cc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Hu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends cc{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new na(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ia(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ea(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Jr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kr=class extends ra{constructor(t){super(t),this.uuid=so(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}};function c1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=p1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return oa(r,o,e,a,l,c,0),o}function Wm(n,t,e,i,s){let r;if(s===T1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=jp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=jp(o/i|0,n[o],n[o+1],r);return r&&jr(r,r.next)&&(la(r),r=r.next),r}function ur(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jr(e,e.next)||Je(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function oa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?u1(n,i,s,r):h1(n)){t.push(l.i,n.i,c.i),la(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=f1(ur(n),t),oa(n,t,e,i,s,r,2)):o===2&&d1(n,t,e,i,s,r):oa(ur(n),t,e,i,s,r,1);break}}}function h1(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&Bo(s,a,r,l,o,c,m.x,m.y)&&Je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function u1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(h,u,f),y=Math.max(a,l,c),g=Math.max(h,u,f),x=Wu(p,m,t,e,i),S=Wu(y,g,t,e,i),C=n.prevZ,w=n.nextZ;for(;C&&C.z>=x&&w&&w.z<=S;){if(C.x>=p&&C.x<=y&&C.y>=m&&C.y<=g&&C!==s&&C!==o&&Bo(a,h,l,u,c,f,C.x,C.y)&&Je(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Bo(a,h,l,u,c,f,w.x,w.y)&&Je(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=x;){if(C.x>=p&&C.x<=y&&C.y>=m&&C.y<=g&&C!==s&&C!==o&&Bo(a,h,l,u,c,f,C.x,C.y)&&Je(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=S;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Bo(a,h,l,u,c,f,w.x,w.y)&&Je(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function f1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!jr(i,s)&&qm(i,e,e.next,s)&&aa(i,s)&&aa(s,i)&&(t.push(i.i,e.i,s.i),la(e),la(e.next),e=n=s),e=e.next}while(e!==n);return ur(e)}function d1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M1(o,a)){let l=Ym(o,a);o=ur(o,o.next),l=ur(l,l.next),oa(o,t,e,i,s,r,0),oa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function p1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Wm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(b1(c))}s.sort(m1);for(let r=0;r<s.length;r++)e=g1(s[r],e);return e}function m1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function g1(n,t){let e=x1(n,t);if(!e)return t;let i=Ym(e,n);return ur(i,i.next),ur(e,e.next)}function x1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(jr(n,e))return e;do{if(jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Xm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);aa(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&v1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function v1(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function _1(n,t,e,i){let s=n;do s.z===0&&(s.z=Wu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y1(s)}function y1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Wu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function b1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Bo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Xm(n,t,e,i,s,r,o,a)}function M1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S1(n,t)&&(aa(n,t)&&aa(t,n)&&w1(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||jr(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jr(n,t){return n.x===t.x&&n.y===t.y}function qm(n,t,e,i){let s=Nl(Je(n,t,e)),r=Nl(Je(n,t,i)),o=Nl(Je(e,i,n)),a=Nl(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&Dl(n,e,t)||r===0&&Dl(n,i,t)||o===0&&Dl(e,n,i)||a===0&&Dl(e,t,i))}function Dl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Nl(n){return n>0?1:n<0?-1:0}function S1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function aa(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function w1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ym(n,t){let e=Xu(n.i,n.x,n.y),i=Xu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jp(n,t,e,i){let s=Xu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function la(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qu=class{static triangulate(t,e,i=2){return c1(t,e,i)}},lr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qp(t),tm(i,t);let o=t.length;e.forEach(Qp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,tm(i,e[l]);let a=qu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function tm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ca=class n extends We{constructor(t=new Kr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:A1,C,w=!1,A,_,d,v;if(x){C=x.getSpacedPoints(h),w=!0,f=!1;let nt=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,nt),_=new k,d=new k,v=new k}f||(g=0,p=0,m=0,y=0);let M=a.extractPoints(c),b=M.shape,E=M.holes;!lr.isClockWise(b)&&(b=b.reverse());for(let nt=0,dt=E.length;nt<dt;nt++){let ct=E[nt];lr.isClockWise(ct)&&(E[nt]=ct.reverse())}function P(nt){let ct=10000000000000001e-36,Pt=nt[0];for(let _t=1;_t<=nt.length;_t++){let ee=_t%nt.length,Bt=nt[ee],fe=Bt.x-Pt.x,ge=Bt.y-Pt.y,Me=fe*fe+ge*ge,G=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Pt.x),Math.abs(Pt.y)),ln=ct*G*G;if(Me<=ln){nt.splice(ee,1),_t--;continue}Pt=Bt}}P(b),E.forEach(P);let U=E.length,D=b;for(let nt=0;nt<U;nt++){let dt=E[nt];b=b.concat(dt)}function W(nt,dt,ct){return dt||Xt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(dt,ct)}let F=b.length;function H(nt,dt,ct){let Pt,_t,ee,Bt=nt.x-dt.x,fe=nt.y-dt.y,ge=ct.x-nt.x,Me=ct.y-nt.y,G=Bt*Bt+fe*fe,ln=Bt*Me-fe*ge;if(Math.abs(ln)>Number.EPSILON){let de=Math.sqrt(G),Ie=Math.sqrt(ge*ge+Me*Me),ut=dt.x-fe/de,Qe=dt.y+Bt/de,Wt=ct.x-Me/Ie,jt=ct.y+ge/Ie,L=((Wt-ut)*Me-(jt-Qe)*ge)/(Bt*Me-fe*ge);Pt=ut+Bt*L-nt.x,_t=Qe+fe*L-nt.y;let T=Pt*Pt+_t*_t;if(T<=2)return new at(Pt,_t);ee=Math.sqrt(T/2)}else{let de=!1;Bt>Number.EPSILON?ge>Number.EPSILON&&(de=!0):Bt<-Number.EPSILON?ge<-Number.EPSILON&&(de=!0):Math.sign(fe)===Math.sign(Me)&&(de=!0),de?(Pt=-fe,_t=Bt,ee=Math.sqrt(G)):(Pt=Bt,_t=fe,ee=Math.sqrt(G/2))}return new at(Pt/ee,_t/ee)}let V=[];for(let nt=0,dt=D.length,ct=dt-1,Pt=nt+1;nt<dt;nt++,ct++,Pt++)ct===dt&&(ct=0),Pt===dt&&(Pt=0),V[nt]=H(D[nt],D[ct],D[Pt]);let Y=[],it,ht=V.concat();for(let nt=0,dt=U;nt<dt;nt++){let ct=E[nt];it=[];for(let Pt=0,_t=ct.length,ee=_t-1,Bt=Pt+1;Pt<_t;Pt++,ee++,Bt++)ee===_t&&(ee=0),Bt===_t&&(Bt=0),it[Pt]=H(ct[Pt],ct[ee],ct[Bt]);Y.push(it),ht=ht.concat(it)}let Et;if(g===0)Et=lr.triangulateShape(D,E);else{let nt=[],dt=[];for(let ct=0;ct<g;ct++){let Pt=ct/g,_t=p*Math.cos(Pt*Math.PI/2),ee=m*Math.sin(Pt*Math.PI/2)+y;for(let Bt=0,fe=D.length;Bt<fe;Bt++){let ge=W(D[Bt],V[Bt],ee);zt(ge.x,ge.y,-_t),Pt===0&&nt.push(ge)}for(let Bt=0,fe=U;Bt<fe;Bt++){let ge=E[Bt];it=Y[Bt];let Me=[];for(let G=0,ln=ge.length;G<ln;G++){let de=W(ge[G],it[G],ee);zt(de.x,de.y,-_t),Pt===0&&Me.push(de)}Pt===0&&dt.push(Me)}}Et=lr.triangulateShape(nt,dt)}let J=Et.length,mt=m+y;for(let nt=0;nt<F;nt++){let dt=f?W(b[nt],ht[nt],mt):b[nt];w?(d.copy(A.normals[0]).multiplyScalar(dt.x),_.copy(A.binormals[0]).multiplyScalar(dt.y),v.copy(C[0]).add(d).add(_),zt(v.x,v.y,v.z)):zt(dt.x,dt.y,0)}for(let nt=1;nt<=h;nt++)for(let dt=0;dt<F;dt++){let ct=f?W(b[dt],ht[dt],mt):b[dt];w?(d.copy(A.normals[nt]).multiplyScalar(ct.x),_.copy(A.binormals[nt]).multiplyScalar(ct.y),v.copy(C[nt]).add(d).add(_),zt(v.x,v.y,v.z)):zt(ct.x,ct.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){let dt=nt/g,ct=p*Math.cos(dt*Math.PI/2),Pt=m*Math.sin(dt*Math.PI/2)+y;for(let _t=0,ee=D.length;_t<ee;_t++){let Bt=W(D[_t],V[_t],Pt);zt(Bt.x,Bt.y,u+ct)}for(let _t=0,ee=E.length;_t<ee;_t++){let Bt=E[_t];it=Y[_t];for(let fe=0,ge=Bt.length;fe<ge;fe++){let Me=W(Bt[fe],it[fe],Pt);w?zt(Me.x,Me.y+C[h-1].y,C[h-1].x+ct):zt(Me.x,Me.y,u+ct)}}}Ct(),Ot();function Ct(){let nt=s.length/3;if(f){let dt=0,ct=F*dt;for(let Pt=0;Pt<J;Pt++){let _t=Et[Pt];Pe(_t[2]+ct,_t[1]+ct,_t[0]+ct)}dt=h+g*2,ct=F*dt;for(let Pt=0;Pt<J;Pt++){let _t=Et[Pt];Pe(_t[0]+ct,_t[1]+ct,_t[2]+ct)}}else{for(let dt=0;dt<J;dt++){let ct=Et[dt];Pe(ct[2],ct[1],ct[0])}for(let dt=0;dt<J;dt++){let ct=Et[dt];Pe(ct[0]+F*h,ct[1]+F*h,ct[2]+F*h)}}i.addGroup(nt,s.length/3-nt,0)}function Ot(){let nt=s.length/3,dt=0;yt(D,dt),dt+=D.length;for(let ct=0,Pt=E.length;ct<Pt;ct++){let _t=E[ct];yt(_t,dt),dt+=_t.length}i.addGroup(nt,s.length/3-nt,1)}function yt(nt,dt){let ct=nt.length;for(;--ct>=0;){let Pt=ct,_t=ct-1;_t<0&&(_t=nt.length-1);for(let ee=0,Bt=h+g*2;ee<Bt;ee++){let fe=F*ee,ge=F*(ee+1),Me=dt+Pt+fe,G=dt+_t+fe,ln=dt+_t+ge,de=dt+Pt+ge;Ht(Me,G,ln,de)}}}function zt(nt,dt,ct){l.push(nt),l.push(dt),l.push(ct)}function Pe(nt,dt,ct){ce(nt),ce(dt),ce(ct);let Pt=s.length/3,_t=S.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);_e(_t[0]),_e(_t[1]),_e(_t[2])}function Ht(nt,dt,ct,Pt){ce(nt),ce(dt),ce(Pt),ce(dt),ce(ct),ce(Pt);let _t=s.length/3,ee=S.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);_e(ee[0]),_e(ee[1]),_e(ee[3]),_e(ee[1]),_e(ee[2]),_e(ee[3])}function ce(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function _e(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return E1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hu[s.type]().fromJSON(s)),new n(i,t.options)}},A1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(f,1-m),new at(y,1-x)]:[new at(a,1-l),new at(h,1-u),new at(p,1-m),new at(g,1-x)]}};function E1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ds=class n extends ic{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ha=class n extends We{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,f=new at,p=new k,m=new k,y=new k,g=0,x=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,x=t[S+1].y-t[S].y,p.x=x*1,p.y=-g,p.z=x*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[S+1].x-t[S].x,x=t[S+1].y-t[S].y,p.x=x*1,p.y=-g,p.z=x*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let S=0;S<=e;S++){let C=i+S*h*s,w=Math.sin(C),A=Math.cos(C);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*w,u.y=t[_].y,u.z=t[_].x*A,o.push(u.x,u.y,u.z),f.x=S/e,f.y=_/(t.length-1),a.push(f.x,f.y);let d=l[3*_+0]*w,v=l[3*_+1],M=l[3*_+0]*A;c.push(d,v,M)}}for(let S=0;S<e;S++)for(let C=0;C<t.length-1;C++){let w=C+S*t.length,A=w,_=w+t.length,d=w+t.length+1,v=w+1;r.push(A,_,v),r.push(d,v,_)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ua=class n extends We{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let S=x*f-o;for(let C=0;C<c;C++){let w=C*u-r;m.push(w,-S,0),y.push(0,0,1),g.push(C/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<a;S++){let C=S+c*x,w=S+c*(x+1),A=S+1+c*(x+1),_=S+1+c*x;p.push(C,w,_),p.push(w,A,_)}this.setIndex(p),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},fa=class n extends We{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new k,m=new at;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let y=0;y<s;y++){let g=y*(i+1);for(let x=0;x<i;x++){let S=x+g,C=S,w=S+i+1,A=S+i+2,_=S+1;a.push(C,w,_),a.push(w,A,_)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Gn=class n extends We{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,p=[],m=[],y=[],g=[];for(let x=0;x<=i;x++){let S=[],C=x/i,w=o+C*a,A=t*Math.cos(w),_=Math.sqrt(t*t-A*A),d=0;x===0&&o===0?d=.5/e:x===i&&l===Math.PI&&(d=-.5/e);for(let v=0;v<=e;v++){let M=v/e,b=s+M*r;u.x=-_*Math.cos(b),u.y=A,u.z=_*Math.sin(b),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(M+d,1-C),S.push(c++)}h.push(S)}for(let x=0;x<i;x++)for(let S=0;S<e;S++){let C=h[x][S+1],w=h[x][S],A=h[x+1][S],_=h[x+1][S+1];(x!==0||o>0)&&p.push(C,w,_),(x!==i-1||l<Math.PI)&&p.push(w,A,_)}this.setIndex(p),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(em(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(em(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function em(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function C1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ef(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var $m={clone:gr,merge:Un},R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=P1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=C1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hc=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uc=class extends hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=t,a=2*e-i;break;case Vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gu:o=t,l=2*i-e;break;case Vu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,x=-f*g+2*f*y-f*m,S=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,C=(-1-p)*g+(1.5+p)*y+.5*m,w=p*g-p*y;for(let A=0;A!==a;++A)r[A]=x*o[h+A]+S*o[c+A]+C*o[l+A]+w*o[u+A];return r}},pc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},mc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gc=class extends Ns{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let f=a*2,p=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=p*f+m*2,S=u[x],C=u[x+1],w=t*f+m*2,A=h[w],_=h[w+1],d=L1(i,e,S,A,s);r[m]=Zm(d,y,C,_,g)}return r}};function Zm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function I1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function L1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Zm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=I1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ul(t.settings)&&(i.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break;case ku:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ul(this.settings)&&(nm(this.settings.inTangents,t),nm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ul(this.settings)&&(im(this.settings.inTangents,t),im(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function im(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Jl;var Us=class extends ni{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Go;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="color";var vc=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="number";var _c=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},da=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ni{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Go;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};yc.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jm=new bc,Mc=class{constructor(t){this.manager=t!==void 0?t:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fl=new k,Ol=new ui,Vi=new k,pa=class extends Yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fl,Ol,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fl,Ol,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Is=new k,sm=new at,rm=new at,Dn=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(du*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kl*2*Math.atan(Math.tan(du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,sm,rm),e.subVectors(rm,sm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(du*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qr=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ma=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var kr=-90,zr=1,to=class extends Yi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(kr,zr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(kr,zr,t,e);r.layers=this.layers,this.add(r);let o=new Dn(kr,zr,t,e);o.layers=this.layers,this.add(o);let a=new Dn(kr,zr,t,e);a.layers=this.layers,this.add(a);let l=new Dn(kr,zr,t,e);l.layers=this.layers,this.add(l);let c=new Dn(kr,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cf="\\[\\]\\.:\\/",D1=new RegExp("["+Cf+"]","g"),Rf="[^"+Cf+"]",N1="[^"+Cf.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",Rf),F1=/(WCOD+)?/.source.replace("WCOD",N1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),k1=new RegExp("^"+U1+F1+O1+B1+"$"),z1=["material","materials","bones","map"],Bl=["__proto__","constructor","prototype"],Yu=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D1,"")}static parseTrackName(t){let e=k1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);z1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bl.includes(i)||Bl.includes(e.objectIndex)||Bl.includes(s)||Bl.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Yu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var US=new Float32Array(1);var $u=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Pf(n,t,e,i){let s=G1(i);switch(e){case gf:return n*t;case vf:return n*t/s.components*s.byteLength;case Cc:return n*t/s.components*s.byteLength;case Ji:return n*t*2/s.components*s.byteLength;case Rc:return n*t*2/s.components*s.byteLength;case xf:return n*t*3/s.components*s.byteLength;case Pi:return n*t*4/s.components*s.byteLength;case Pc:return n*t*4/s.components*s.byteLength;case _a:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ba:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Nc:return Math.max(n,16)*Math.max(t,8)/4;case Ic:case Dc:return Math.max(n,8)*Math.max(t,8)/2;case Uc:case Fc:case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Sa:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wa:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G1(n){switch(n){case ii:case ff:return{byteLength:1,components:1};case io:case df:case Ri:return{byteLength:2,components:1};case Ac:case Ec:return{byteLength:2,components:4};case Ci:case Tc:case di:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function v0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function H1(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let y=f[p],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var W1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X1=`#ifdef USE_ALPHAHASH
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
#endif`,q1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J1=`#ifdef USE_AOMAP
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
#endif`,K1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j1=`#ifdef USE_BATCHING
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
#endif`,Q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iv=`#ifdef USE_IRIDESCENCE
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
#endif`,sv=`#ifdef USE_BUMPMAP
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dv=`#define PI 3.141592653589793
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
} // validated`,pv=`vec3 transformedNormal = objectNormal;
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
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_v="gl_FragColor = linearToOutputTexel( gl_FragColor );",yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pv=`#ifdef USE_GRADIENTMAP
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
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Uv=`#ifdef USE_ANISOTROPY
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
#endif`,Fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zv=`PhysicalMaterial material;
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
#endif`,Gv=`uniform sampler2D dfgLUT;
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
}`,Vv=`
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qv=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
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
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform float backgroundBlurriness;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`uniform float scale;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define LAMBERT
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
}`,ay=`#define MATCAP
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
}`,ly=`#define MATCAP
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
}`,cy=`#define NORMAL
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
}`,hy=`#define NORMAL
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
}`,uy=`#define PHONG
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
}`,fy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,py=`#define STANDARD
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
}`,my=`#define TOON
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
}`,gy=`#define TOON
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
}`,xy=`uniform float size;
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
}`,vy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,yy=`uniform vec3 color;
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
}`,by=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:W1,alphahash_pars_fragment:X1,alphamap_fragment:q1,alphamap_pars_fragment:Y1,alphatest_fragment:$1,alphatest_pars_fragment:Z1,aomap_fragment:J1,aomap_pars_fragment:K1,batching_pars_vertex:j1,batching_vertex:Q1,begin_vertex:tv,beginnormal_vertex:ev,bsdfs:nv,iridescence_fragment:iv,bumpmap_pars_fragment:sv,clipping_planes_fragment:rv,clipping_planes_pars_fragment:ov,clipping_planes_pars_vertex:av,clipping_planes_vertex:lv,color_fragment:cv,color_pars_fragment:hv,color_pars_vertex:uv,color_vertex:fv,common:dv,defaultnormal_vertex:pv,displacementmap_pars_vertex:mv,displacementmap_vertex:gv,emissivemap_fragment:xv,emissivemap_pars_fragment:vv,colorspace_fragment:_v,colorspace_pars_fragment:yv,envmap_fragment:bv,envmap_common_pars_fragment:Mv,envmap_pars_fragment:Sv,envmap_pars_vertex:wv,envmap_physical_pars_fragment:Uv,envmap_vertex:Tv,fog_vertex:Av,fog_pars_vertex:Ev,fog_fragment:Cv,fog_pars_fragment:Rv,gradientmap_pars_fragment:Pv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Lv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Nv,lights_toon_fragment:Fv,lights_toon_pars_fragment:Ov,lights_phong_fragment:Bv,lights_phong_pars_fragment:kv,lights_physical_fragment:zv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Vv,lights_fragment_maps:Hv,lights_fragment_end:Wv,lightprobes_pars_fragment:Xv,logdepthbuf_fragment:qv,logdepthbuf_pars_fragment:Yv,logdepthbuf_pars_vertex:$v,logdepthbuf_vertex:Zv,map_fragment:Jv,map_pars_fragment:Kv,map_particle_fragment:jv,map_particle_pars_fragment:Qv,metalnessmap_fragment:t_,metalnessmap_pars_fragment:e_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:o_,normal_fragment_begin:a_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:v_,premultiplied_alpha_fragment:__,project_vertex:y_,dithering_fragment:b_,dithering_pars_fragment:M_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:T_,shadowmap_pars_vertex:A_,shadowmap_vertex:E_,shadowmask_pars_fragment:C_,skinbase_vertex:R_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:N_,tonemapping_fragment:U_,tonemapping_pars_fragment:F_,transmission_fragment:O_,transmission_pars_fragment:B_,uv_pars_fragment:k_,uv_pars_vertex:z_,uv_vertex:G_,worldpos_vertex:V_,background_vert:H_,background_frag:W_,backgroundCube_vert:X_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:$_,depth_vert:Z_,depth_frag:J_,distance_vert:K_,distance_frag:j_,equirect_vert:Q_,equirect_frag:ty,linedashed_vert:ey,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:sy,meshlambert_vert:ry,meshlambert_frag:oy,meshmatcap_vert:ay,meshmatcap_frag:ly,meshnormal_vert:cy,meshnormal_frag:hy,meshphong_vert:uy,meshphong_frag:fy,meshphysical_vert:dy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:xy,points_frag:vy,shadow_vert:_y,shadow_frag:yy,sprite_vert:by,sprite_frag:My},Ea=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:fr});r.uniforms.tEquirect.value=e;let o=new Ke(s,r),a=e.minFilter;return e.minFilter===pr&&(e.minFilter=fn),new to(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},hh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new to(1,10,null),this._boxMesh=new Ke(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ps||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Km(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uh(n,t,e){return new Ea(n,{minFilter:pr,generateMipmaps:t,type:Ri,colorSpace:cr,depthBuffer:e})}function oo(n,t,e){return new Xn({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Mn,blending:fr,depthTest:!1,depthWrite:!1})}function Km(n){return oo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jm(n){return oo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sy=256,Qm=256,wy=512,Df=class{constructor(t){this._cubeMapGenerator=new hh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ah(6/r),16),Sy),a=Math.min(2*o,Qm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=uh(o,!1,!1),i.texture.minFilter=fn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ty());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ps||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ah(s),Qm),wy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ty(){return oo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ji={basic:{uniforms:Un([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Un([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Un([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Un([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Un([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new be(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Un([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Un([wt.points,wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Un([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Un([wt.common,wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Un([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Un([wt.sprite,wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Un([wt.common,wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Un([wt.lights,wt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ji.physical={uniforms:Un([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var lh={r:0,b:0,g:0},Ay=new Vt,_0=new Qt;_0.set(-1,0,0,0,1,0,0,0,1);function Ey(n,t,e,i,s,r){let o=new be(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,m=null;function y(A){let _=A.isScene===!0?A.background:null;if(_&&_.isTexture){let d=_.mapping;(d===ps||d===Bs||d===xa||d===va)&&A.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(A):_=t.get(_)}return _}function g(A){let _=A.background,d=p.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(A,d));let v=A.backgroundBlurriness;if(d.texture!==_||d.version!==_.pmremVersion||d.blurriness!==v){let M=_.image;if(!(M&&(_.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;m===null&&(m=new Df(n)),d.renderTarget=m.fromTexture(_,v,d.renderTarget),d.texture!==_&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),_.addEventListener("dispose",d.onTextureDispose),d.texture=_),d.version=_.pmremVersion,d.blurriness=v}return d.renderTarget.texture}function x(A){let _=!1,d=y(A);d===null?C(o,a):d&&d.isColor&&(C(d,1),_=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,_){let d=y(_);d&&d.isCubeTexture?(c===void 0&&(c=new Ke(new te(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:gr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(_.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_0),c.material.toneMapped=ve.getTransfer(d.colorSpace)!==Te,(h!==d||u!==d.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=d,u=d.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ke(new ua(2,2),new Xn({name:"BackgroundMaterial",uniforms:gr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ve.getTransfer(d.colorSpace)!==Te,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||u!==d.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=d,u=d.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function C(A,_){A.getRGB(lh,Ef(n)),e.buffers.color.setClear(lh.r,lh.g,lh.b,_,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,_=1){o.set(A),a=_,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,C(o,a)},render:x,addToRenderList:S,dispose:w}}function Cy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(E,I,P,U,D){let W=!1,F=u(E,U,P,I);r!==F&&(r=F,c(r.object)),W=p(E,U,P,D),W&&m(E,U,P,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,w(E,I,P,U),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,I,P,U){let D=U.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let F=E.isInstancedMesh===!0?E.id:0,H=W[F];H===void 0&&(H={},W[F]=H);let V=H[P.id];V===void 0&&(V={},H[P.id]=V);let Y=V[D];return Y===void 0&&(Y=f(l()),V[D]=Y),Y}function f(E){let I=[],P=[],U=[];for(let D=0;D<e;D++)I[D]=0,P[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:E,attributes:{},index:null}}function p(E,I,P,U){let D=r.attributes,W=I.attributes,F=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let it=D[V],ht=W[V];if(ht===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function m(E,I,P,U){let D={},W=I.attributes,F=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let it=W[V];it===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(it=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(it=E.instanceColor));let ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),D[V]=ht,F++}r.attributes=D,r.attributesNum=F,r.index=U}function y(){let E=r.newAttributes;for(let I=0,P=E.length;I<P;I++)E[I]=0}function g(E){x(E,0)}function x(E,I){let P=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;P[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),D[E]!==I&&(n.vertexAttribDivisor(E,I),D[E]=I)}function S(){let E=r.newAttributes,I=r.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==E[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function C(E,I,P,U,D,W,F){F===!0?n.vertexAttribIPointer(E,I,P,D,W):n.vertexAttribPointer(E,I,P,U,D,W)}function w(E,I,P,U){y();let D=U.attributes,W=P.getAttributes(),F=I.defaultAttributeValues;for(let H in W){let V=W[H];if(V.location>=0){let Y=D[H];if(Y===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),Y!==void 0){let it=Y.normalized,ht=Y.itemSize,Et=t.get(Y);if(Et===void 0)continue;let J=Et.buffer,mt=Et.type,Ct=Et.bytesPerElement,Ot=mt===n.INT||mt===n.UNSIGNED_INT||Y.gpuType===Tc;if(Y.isInterleavedBufferAttribute){let yt=Y.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Pe=Y.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ht=0;Ht<V.locationSize;Ht++)x(V.location+Ht,yt.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ht=0;Ht<V.locationSize;Ht++)g(V.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ht=0;Ht<V.locationSize;Ht++)C(V.location+Ht,ht/V.locationSize,mt,it,zt*Ct,(Pe+ht/V.locationSize*Ht)*Ct,Ot)}else{if(Y.isInstancedBufferAttribute){for(let yt=0;yt<V.locationSize;yt++)x(V.location+yt,Y.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let yt=0;yt<V.locationSize;yt++)g(V.location+yt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let yt=0;yt<V.locationSize;yt++)C(V.location+yt,ht/V.locationSize,mt,it,ht*Ct,ht/V.locationSize*yt*Ct,Ot)}}else if(F!==void 0){let it=F[H];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(V.location,it);break;case 3:n.vertexAttrib3fv(V.location,it);break;case 4:n.vertexAttrib4fv(V.location,it);break;default:n.vertexAttrib1fv(V.location,it)}}}}S()}function A(){M();for(let E in i){let I=i[E];for(let P in I){let U=I[P];for(let D in U){let W=U[D];for(let F in W)h(W[F].object),delete W[F];delete U[D]}}delete i[E]}}function _(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let P in I){let U=I[P];for(let D in U){let W=U[D];for(let F in W)h(W[F].object),delete W[F];delete U[D]}}delete i[E.id]}function d(E){for(let I in i){let P=i[I];for(let U in P){let D=P[U];if(D[E.id]===void 0)continue;let W=D[E.id];for(let F in W)h(W[F].object),delete W[F];delete D[E.id]}}}function v(E){for(let I in i){let P=i[I],U=E.isInstancedMesh===!0?E.id:0,D=P[U];if(D!==void 0){for(let W in D){let F=D[W];for(let H in F)h(F[H].object),delete F[H];delete D[W]}delete P[U],Object.keys(P).length===0&&delete i[I]}}}function M(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function Ry(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Py(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Pi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let v=d===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==ii&&d!==di&&!v&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:w,maxSamples:A,samples:_}}function Iy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ei,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,C=S*4,w=x.clippingState||null;l.value=w,w=h(m,f,C,p);for(let A=0;A!==C;++A)w[A]=e[A];x.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let C=0,w=p;C!==y;++C,w+=4)o.copy(u[C]).applyMatrix4(S,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var t0=256,Ly=3,Dy=20,y0=256,b0=16,Ny=3,Uy=new k,Fy=new be,fh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Uy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Fy));let g=new to(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(t0,ah(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Bs?this._setSize(t.image.length===0?t0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=uh(t,!1,!1),i=Math.log2(t)-Ly;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Oy(),this._integrationMaterial=By());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/b0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Ny)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(y0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ky());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Oy(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y0}u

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
	`)}function By(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function ky(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dy}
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
	`)}function zy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===xa||p===va)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new Ea(m.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===xa||p===va,y=p===ps||p===Bs;if(m||y){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new fh(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let S=f.image;return m&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new fh(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,p){return p===xa?f.mapping=ps:p===va&&(f.mapping=Bs),f}function l(f){let p=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Gy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wi("WebGLRenderer: "+i+" extension not supported."),s}}}function Vy(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let S=y!==null?y.count:g.count-1,C=g.count>=65535?Zo:$o,w=new C(Math.ceil(S/3)*6,1),A=w.array;if(y!==null){let d=y.array;x=y.version;for(let v=0,M=0;v<S;v+=3){let b=d[v+0],E=d[v+1],I=d[v+2];A[M++]=b,A[M++]=E,A[M++]=E,A[M++]=I,A[M++]=I,A[M++]=b}}else{x=g.version;for(let d=0,v=0;d<S;d+=3){let M=d+0,b=d+1,E=d+2;A[v++]=M,A[v++]=b,A[v++]=b,A[v++]=E,A[v++]=E,A[v++]=M}}w.version=x;let _=r.get(m);_&&t.remove(_),r.set(m,w)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Hy(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xy(n,t,e){let i=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],C=0;p===!0&&(C=1),m===!0&&(C=2),y===!0&&(C=3);let w=a.attributes.position.count*C,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*A*4*u),d=new Xo(_,w,A,u);d.type=di,d.needsUpdate=!0;let v=C*4;for(let b=0;b<u;b++){let E=g[b],I=x[b],P=S[b],U=w*A*4*b;for(let D=0;D<E.count;D++){let W=D*v;p===!0&&(s.fromBufferAttribute(E,D),_[U+W+0]=s.x,_[U+W+1]=s.y,_[U+W+2]=s.z,_[U+W+3]=0),m===!0&&(s.fromBufferAttribute(I,D),_[U+W+4]=s.x,_[U+W+5]=s.y,_[U+W+6]=s.z,_[U+W+7]=0),y===!0&&(s.fromBufferAttribute(P,D),_[U+W+8]=s.x,_[U+W+9]=s.y,_[U+W+10]=s.z,_[U+W+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:d,size:new at(w,A)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function qy(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Yy={[nf]:"LINEAR_TONE_MAPPING",[sf]:"REINHARD_TONE_MAPPING",[rf]:"CINEON_TONE_MAPPING",[of]:"ACES_FILMIC_TONE_MAPPING",[lf]:"AGX_TONE_MAPPING",[cf]:"NEUTRAL_TONE_MAPPING",[af]:"CUSTOM_TONE_MAPPING"};function $y(n,t,e,i,s,r){let o=new Nn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new We;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(h,u),p=new Qr(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,S=null,C=[],w=!1,A=performance.now();this.setSize=function(_,d){o.setSize(_,d),a!==null&&a.setSize(_,d),l!==null&&l.setSize(_,d);for(let v=0;v<C.length;v++){let M=C[v];M.setSize&&M.setSize(_,d)}},this.setEffects=function(_){C=_,w=C.length>0&&C[0].isRenderPass===!0;let d=o.width,v=o.height;C.length>0&&a===null&&(a=new Nn(d,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(d,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&C.some(b=>b.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ds(d,v),r===!0&&(c.format=Zi,c.type=mr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let b=0;b<C.length;b++){let E=C[b];E.setSize&&E.setSize(d,v),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(_,d){if(g||_.toneMapping===$i&&C.length===0)return!1;if(S=d,d!==null){let v=d.width,M=d.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return w===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=$i,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=x,g=!0;let d=performance.now(),v=(d-A)/1e3;A=d;let M=o,b=a;for(let E=0;E<C.length;E++){let I=C[E];I.enabled!==!1&&(I.render(_,b,M,v),I.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(m!==_.outputColorSpace||y!==_.toneMapping){m=_.outputColorSpace,y=_.toneMapping,u.defines={},ve.getTransfer(m)===Te&&(u.defines.SRGB_TRANSFER="");let E=Yy[y];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(S),_.render(f,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var M0=new zn,S0=new ds(1,1),w0=new jo(1),T0=new Xo,A0=new tc,E0=new Jo,e0=[],n0=[],i0=new Float32Array(16),s0=new Float32Array(9),r0=new Float32Array(4);function ao(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ph(n,t){let e=n0[t];e===void 0&&(e=new Int32Array(t),n0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function Ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function Qy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;r0.set(i),n.uniformMatrix2fv(this.addr,!1,r0),pn(e,i)}}function tb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;s0.set(i),n.uniformMatrix3fv(this.addr,!1,s0),pn(e,i)}}function eb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;i0.set(i),n.uniformMatrix4fv(this.addr,!1,i0),pn(e,i)}}function nb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function ob(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function mh(n){return n.version===0&&(n.compareFunction=Mf,n.needsUpdate=!0),n}function hb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mh(S0):r=M0,e.setTexture2D(t||r,s)}function ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||A0,s)}function fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mh(w0):r=E0,e.setTextureCube(t||r,s)}function db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||T0,s)}function pb(n){switch(n){case 5126:return Zy;case 35664:return Jy;case 35665:return Ky;case 35666:return jy;case 35674:return Qy;case 35675:return tb;case 35676:return eb;case 5124:case 35670:return nb;case 35667:case 35671:return ib;case 35668:case 35672:return sb;case 35669:case 35673:return rb;case 5125:return ob;case 36294:return ab;case 36295:return lb;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return ub;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return db}}function mb(n,t){n.uniform1fv(this.addr,t)}function gb(n,t){let e=ao(t,this.size,2);n.uniform2fv(this.addr,e)}function xb(n,t){let e=ao(t,this.size,3);n.uniform3fv(this.addr,e)}function vb(n,t){let e=ao(t,this.size,4);n.uniform4fv(this.addr,e)}function _b(n,t){let e=ao(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yb(n,t){let e=ao(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function bb(n,t){let e=ao(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mb(n,t){n.uniform1iv(this.addr,t)}function Sb(n,t){n.uniform2iv(this.addr,t)}function wb(n,t){n.uniform3iv(this.addr,t)}function Tb(n,t){n.uniform4iv(this.addr,t)}function Ab(n,t){n.uniform1uiv(this.addr,t)}function Eb(n,t){n.uniform2uiv(this.addr,t)}function Cb(n,t){n.uniform3uiv(this.addr,t)}function Rb(n,t){n.uniform4uiv(this.addr,t)}function Pb(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=mh(S0):o=M0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ib(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||A0,r[o])}function Lb(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=mh(w0):o=E0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Db(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||T0,r[o])}function Nb(n){switch(n){case 5126:return mb;case 35664:return gb;case 35665:return xb;case 35666:return vb;case 35674:return _b;case 35675:return yb;case 35676:return bb;case 5124:case 35670:return Mb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Tb;case 5125:return Ab;case 36294:return Eb;case 36295:return Cb;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Db}}var Nf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pb(e.type)}},Uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nb(e.type)}},Ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},If=/(\w+)(\])?(\[|\.)?/g;function o0(n,t){n.seq.push(t),n.map[t.id]=t}function Ub(n,t,e){let i=n.name,s=i.length;for(If.lastIndex=0;;){let r=If.exec(i),o=If.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){o0(e,c===void 0?new Nf(a,n,t):new Uf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ff(a),o0(e,u)),e=u}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ub(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function a0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fb=37297,Ob=0;function Bb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var l0=new Qt;function kb(n){ve._getMatrix(l0,ve.workingColorSpace,n);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case Vo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function c0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bb(n.getShaderSource(t),a)}else return r}function zb(n,t){let e=kb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gb={[nf]:"Linear",[sf]:"Reinhard",[rf]:"Cineon",[of]:"ACESFilmic",[lf]:"AgX",[cf]:"Neutral",[af]:"Custom"};function Vb(n,t){let e=Gb[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new k;function Hb(){ve.getLuminanceCoefficients(ch);let n=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Xb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function h0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(n){return n.replace(Yb,$b)}function $b(n,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Of(e)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f0(n){return n.replace(Zb,Jb)}function Jb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Kb={[ga]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function jb(n){return Kb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qb={[Bs]:"ENVMAP_MODE_REFRACTION"};function tM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eM={[ef]:"ENVMAP_BLENDING_MULTIPLY",[Em]:"ENVMAP_BLENDING_MIX",[Cm]:"ENVMAP_BLENDING_ADD"};function nM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eM[n.combine]||"ENVMAP_BLENDING_NONE"}function iM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tM(e),u=nM(e),f=Wb(e),p=Xb(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Aa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(y=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?ae.tonemapping_pars_fragment:"",e.toneMapping!==$i?Vb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,zb("linearToOutputTexel",e.outputColorSpace),Hb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Of(o),o=h0(o,e),o=u0(o,e),a=Of(a),a=h0(a,e),a=u0(a,e),o=f0(o),a=f0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+y+o,C=x+g+a,w=a0(s,s.VERTEX_SHADER,S),A=a0(s,s.FRAGMENT_SHADER,C);s.attachShader(m,w),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(b){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(A)||"",U=E.trim(),D=I.trim(),W=P.trim(),F=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,A);else{let V=c0(s,w,"vertex"),Y=c0(s,A,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+V+`
`+Y)}else U!==""?Yt("WebGLProgram: Program Info Log:",U):(D===""||W==="")&&(H=!1);H&&(b.diagnostics={runnable:F,programLog:U,vertexShader:{log:D,prefix:y},fragmentShader:{log:W,prefix:g}})}s.deleteShader(w),s.deleteShader(A),d=new ro(s,m),v=qb(s,m)}let d;this.getUniforms=function(){return d===void 0&&_(this),d};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,Fb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ob++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}var sM=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kf(t),e.set(t,i)),i}},kf=class{constructor(t){this.id=sM++,this.code=t,this.usedTimes=0}};function rM(n){return n===Ji||n===Sa||n===wa}function oM(n,t,e,i,s,r){let o=new qo,a=new Bf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function m(d,v,M,b,E,I){let P=b.fog,U=E.geometry,D=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=t.get(d.envMap||D,W),H=f[d.type],V=i.precision;d.precision!==null&&(V=i.getMaxPrecision(d.precision),V!==d.precision&&Yt("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=Y!==void 0?Y.length:0,ht=0;U.morphAttributes.position!==void 0&&(ht=1),U.morphAttributes.normal!==void 0&&(ht=2),U.morphAttributes.color!==void 0&&(ht=3);let Et,J,mt,Ct;if(H){let St=ji[H];Et=St.vertexShader,J=St.fragmentShader}else{Et=d.vertexShader,J=d.fragmentShader;let St=a.getVertexShaderStage(d),oe=a.getFragmentShaderStage(d);a.update(d,St,oe),mt=St.id,Ct=oe.id}let Ot=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),zt=E.isInstancedMesh===!0,Pe=E.isBatchedMesh===!0,Ht=!!d.map,ce=!!d.matcap,_e=!!F,nt=_e&&F.isPMREMTexture===!0,dt=!!d.aoMap,ct=!!d.lightMap,Pt=!!d.bumpMap&&d.wireframe===!1,_t=!!d.normalMap,ee=!!d.displacementMap,Bt=!!d.emissiveMap,fe=!!d.metalnessMap,ge=!!d.roughnessMap,Me=d.anisotropy>0,G=d.clearcoat>0,ln=d.diffuseRoughness>0,de=d.dispersion>0,Ie=d.retroreflectivity>0,ut=d.iridescence>0,Qe=d.sheen>0,Wt=d.transmission>0,jt=Me&&!!d.anisotropyMap,L=G&&!!d.clearcoatMap,T=G&&!!d.clearcoatNormalMap,X=G&&!!d.clearcoatRoughnessMap,st=ln&&!!d.diffuseRoughnessMap,tt=ut&&!!d.iridescenceMap,ft=ut&&!!d.iridescenceThicknessMap,gt=Qe&&!!d.sheenColorMap,j=Qe&&!!d.sheenRoughnessMap,Q=!!d.specularMap,pt=!!d.specularColorMap,It=!!d.specularIntensityMap,O=Wt&&!!d.transmissionMap,K=Wt&&!!d.thicknessMap,rt=!!d.gradientMap,lt=!!d.alphaMap,bt=d.alphaTest>0,Mt=!!d.alphaHash,qt=!!d.extensions,ot=$i;d.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ot=n.toneMapping);let re=nt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ft={shaderID:H,shaderType:d.type,shaderName:d.name,vertexShader:Et,fragmentShader:J,defines:d.defines,customVertexShaderID:mt,customFragmentShaderID:Ct,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:Pe,batchingColor:Pe&&E._colorsTexture!==null,instancing:zt,instancingColor:zt&&E.instanceColor!==null,instancingMorph:zt&&E.morphTexture!==null,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ht,matcap:ce,envMap:_e,envMapMode:_e&&F.mapping,envMapPMREM:nt,envMapMaxLod:nt?re.length-1:null,envMapSize:nt?re[0].width:null,aoMap:dt,lightMap:ct,bumpMap:Pt,normalMap:_t,displacementMap:ee,emissiveMap:Bt,normalMapObjectSpace:_t&&d.normalMapType===Im,normalMapTangentSpace:_t&&d.normalMapType===_f,packedNormalMap:_t&&d.normalMapType===_f&&rM(d.normalMap.format),metalnessMap:fe,roughnessMap:ge,anisotropy:Me,anisotropyMap:jt,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ln,diffuseRoughnessMap:st,dispersion:de,retroreflection:Ie,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:Qe,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pt,specularIntensityMap:It,transmission:Wt,transmissionMap:O,thicknessMap:K,gradientMap:rt,opaque:d.transparent===!1&&d.blending===no&&d.alphaToCoverage===!1,alphaMap:lt,alphaTest:bt,alphaHash:Mt,combine:d.combine,mapUv:Ht&&p(d.map.channel),aoMapUv:dt&&p(d.aoMap.channel),lightMapUv:ct&&p(d.lightMap.channel),bumpMapUv:Pt&&p(d.bumpMap.channel),normalMapUv:_t&&p(d.normalMap.channel),displacementMapUv:ee&&p(d.displacementMap.channel),emissiveMapUv:Bt&&p(d.emissiveMap.channel),metalnessMapUv:fe&&p(d.metalnessMap.channel),roughnessMapUv:ge&&p(d.roughnessMap.channel),anisotropyMapUv:jt&&p(d.anisotropyMap.channel),clearcoatMapUv:L&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(d.sheenRoughnessMap.channel),specularMapUv:Q&&p(d.specularMap.channel),specularColorMapUv:pt&&p(d.specularColorMap.channel),specularIntensityMapUv:It&&p(d.specularIntensityMap.channel),transmissionMapUv:O&&p(d.transmissionMap.channel),thicknessMapUv:K&&p(d.thicknessMap.channel),alphaMapUv:lt&&p(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_t||Me),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(Ht||lt),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&_t===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ht,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ht&&d.map.isVideoTexture===!0&&ve.getTransfer(d.map.colorSpace)===Te,decodeVideoTextureEmissive:Bt&&d.emissiveMap.isVideoTexture===!0&&ve.getTransfer(d.emissiveMap.colorSpace)===Te,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Vn,flipSided:d.side===Mn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:qt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&d.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function y(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let M in d.defines)v.push(M),v.push(d.defines[M]);return d.isRawShaderMaterial===!1&&(g(v,d),x(v,d)),v.push(d.customProgramCacheKey),v.join()}function g(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function x(d,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function S(d){let v=f[d.type],M;if(v){let b=ji[v];M=$m.clone(b.uniforms)}else M=d.uniforms;return M}function C(d,v){let M=h.get(v);return M!==void 0?++M.usedTimes:(M=new iM(n,v,d,s),c.push(M),h.set(v,M)),M}function w(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){a.remove(d)}function _(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:S,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:_}}function aM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function p0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function m0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,y,g,x){let S=n[t];return S===void 0?(S={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:x},n[t]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=m,S.materialVariant=o(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=g,S.group=x),t++,S}function l(f,p,m,y,g,x,S){S.reversedDepth===!0&&(g=-g);let C=a(f,p,m,y,g,x);m.transmission>0?i.push(C):m.transparent===!0?s.push(C):e.push(C)}function c(f,p,m,y,g,x){let S=a(f,p,m,y,g,x);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(f,p){e.length>1&&e.sort(f||lM),i.length>1&&i.sort(p||p0),s.length>1&&s.sort(p||p0)}function u(){for(let f=t,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function cM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new m0,n.set(i,[o])):s>=r.length?(o=new m0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function hM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new be};break;case"SpotLight":e={position:new k,direction:new k,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function uM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fM=0;function dM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pM(n){let t=new hM,e=uM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Vt,o=new Vt;function a(c){let h=0,u=0,f=0,p=0,m=0,y=0,g=0,x=0,S=0,C=0,w=0,A=0,_=0,d=0,v=0,M=0;c.sort(dM);for(let E=0,I=c.length;E<I;E++){let P=c[E],U=P.color,D=P.intensity,W=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ji?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*D,u+=U.g*D,f+=U.b*D;else if(P.isSunLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Y=e.get(P);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=F;let it=V.getViewportCount();for(let ht=0;ht<it;ht++)i.sunShadowMatrix[y+ht]=V.getMatrix(ht),i.sunShadowCascade[y+ht]=V._cascadeData[ht];y+=it,m++}i.sun[p]=H,p++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Y=e.get(P);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=P.shadow.matrix,A++}i.directional[g]=H,g++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(U).multiplyScalar(D),H.distance=W,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[S]=H;let V=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,V.updateMatrices(P),P.castShadow&&M++),i.spotLightMatrix[S]=V.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.spotShadow[S]=Y,i.spotShadowMap[S]=F,d++}S++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(U).multiplyScalar(D),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[C]=H,C++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let V=P.shadow,Y=e.get(P);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=P.shadow.matrix,_++}i.point[x]=H,x++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(D),H.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[w]=H,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let b=i.hash;(b.sunLength!==p||b.directionalLength!==g||b.pointLength!==x||b.spotLength!==S||b.rectAreaLength!==C||b.hemiLength!==w||b.numSunShadows!==m||b.numDirectionalShadows!==A||b.numPointShadows!==_||b.numSpotShadows!==d||b.numSpotMaps!==v)&&(i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=C,i.point.length=x,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+v-M,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=M,b.sunLength=p,b.directionalLength=g,b.pointLength=x,b.spotLength=S,b.rectAreaLength=C,b.hemiLength=w,b.numSunShadows=m,b.numDirectionalShadows=A,b.numPointShadows=_,b.numSpotShadows=d,b.numSpotMaps=v,i.version=fM++)}function l(c,h){let u=0,f=0,p=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let w=c[S];if(w.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(x),u++}else if(w.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),f++}else if(w.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(w.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(x),p++}else if(w.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function g0(n){let t=new pM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function mM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new g0(n),t.set(s,[a])):r>=o.length?(a=new g0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var gM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xM=`uniform sampler2D shadow_pass;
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
}`,vM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],_M=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],x0=new Vt,Ta=new k,Lf=new k;function yM(n,t,e){let i=new fs,s=new at,r=new at,o=new He,a=new uc,l=new fc,c={},h=e.maxTextureSize,u={[Os]:Mn,[Mn]:Os,[Vn]:Vn},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:gM,fragmentShader:xM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new We;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ke(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let x=this.type;this.render=function(_,d,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===lm&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let M=n.getRenderTarget(),b=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending(fr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=x!==this.type;P&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(D=>D.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,D=_.length;U<D;U++){let W=_[U],F=W.shadow;if(F===void 0){Yt("WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===eo){if(W.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Nn(s.x,s.y,{format:Ji,type:Ri,minFilter:fn,magFilter:fn,generateMipmaps:!1}),F.map.texture.name=W.name+".shadowMap",F.map.depthTexture=new ds(s.x,s.y,di),F.map.depthTexture.name=W.name+".shadowMapDepth",F.map.depthTexture.format=Xi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Be,F.map.depthTexture.magFilter=Be}else W.isPointLight?(F.map=new Ea(s.x),F.map.depthTexture=new jo(s.x,Ci)):(F.map=new Nn(s.x,s.y),F.map.depthTexture=new ds(s.x,s.y,Ci)),F.map.depthTexture.name=W.name+".shadowMap",F.map.depthTexture.format=Xi,this.type===ga?(F.map.depthTexture.compareFunction=V?bf:yf,F.map.depthTexture.minFilter=fn,F.map.depthTexture.magFilter=fn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Be,F.map.depthTexture.magFilter=Be);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();W.isPointLight!==!0&&F.updateMatrices(W,v);let it=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let ht=0;ht<Y;ht++){let Et=F.getCamera(ht);if(W.isPointLight){let J=F.camera,mt=F.matrix,Ct=W.distance||J.far;Ct!==J.far&&(J.far=Ct,J.updateProjectionMatrix()),Ta.setFromMatrixPosition(W.matrixWorld),J.position.copy(Ta),Lf.copy(J.position),Lf.add(vM[ht]),J.up.copy(_M[ht]),J.lookAt(Lf),J.updateMatrixWorld(),mt.makeTranslation(-Ta.x,-Ta.y,-Ta.z),x0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(x0,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ht),n.clear();else{ht===0&&(n.setRenderTarget(F.map),n.clear());let J=F.getViewport(ht);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),I.viewport(o)}i=F.getFrustum(ht),w(d,v,Et,W,it,this.type)}F.isPointLightShadow!==!0&&this.type===eo&&S(F,v),F.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,E)};function S(_,d){let v=t.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new Nn(s.x,s.y,{format:Ji,type:Ri}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(d,null,v,f,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(d,null,v,p,y,null)}function C(_,d,v,M){let b=null,E=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)b=E;else if(b=v.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let I=b.uuid,P=d.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let D=U[P];D===void 0&&(D=b.clone(),U[P]=D,d.addEventListener("dispose",A)),b=D}if(b.visible=d.visible,b.wireframe=d.wireframe,M===eo?b.side=d.shadowSide!==null?d.shadowSide:d.side:b.side=d.shadowSide!==null?d.shadowSide:u[d.side],b.alphaMap=d.alphaMap,b.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,b.map=d.map,b.clipShadows=d.clipShadows,b.clippingPlanes=d.clippingPlanes,b.clipIntersection=d.clipIntersection,b.displacementMap=d.displacementMap,b.displacementScale=d.displacementScale,b.displacementBias=d.displacementBias,b.wireframeLinewidth=d.wireframeLinewidth,b.linewidth=d.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=v}return b}function w(_,d,v,M,b,E){if(_.visible===!1)return;if(_.layers.test(b)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===eo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let U=t.update(_),D=_.material;if(Array.isArray(D)){let W=U.groups;for(let F=0,H=W.length;F<H;F++){let V=W[F],Y=D[V.materialIndex];if(Y&&Y.visible){let it=C(_,Y,M,E);_.onBeforeShadow(n,_,d,v,U,it,V),n.renderBufferDirect(v,null,U,it,_,V),_.onAfterShadow(n,_,d,v,U,it,V)}}}else if(D.visible){let W=C(_,D,M,E);_.onBeforeShadow(n,_,d,v,U,W,null),n.renderBufferDirect(v,null,U,W,_,null),_.onAfterShadow(n,_,d,v,U,W,null)}}let P=_.children;for(let U=0,D=P.length;U<D;U++)w(P[U],d,v,M,b,E)}function A(_){_.target.removeEventListener("dispose",A);for(let v in c){let M=c[v],b=_.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function bM(n,t){function e(){let O=!1,K=new He,rt=null,lt=new He(0,0,0,0);return{setMask:function(bt){rt!==bt&&!O&&(n.colorMask(bt,bt,bt,bt),rt=bt)},setLocked:function(bt){O=bt},setClear:function(bt,Mt,qt,ot,re){re===!0&&(bt*=ot,Mt*=ot,qt*=ot),K.set(bt,Mt,qt,ot),lt.equals(K)===!1&&(n.clearColor(bt,Mt,qt,ot),lt.copy(K))},reset:function(){O=!1,rt=null,lt.set(-1,0,0,0)}}}function i(){let O=!1,K=!1,rt=null,lt=null,bt=null;return{setReversed:function(Mt){if(K!==Mt){let qt=t.get("EXT_clip_control");Mt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),K=Mt;let ot=bt;bt=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(Mt){Mt?yt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!O&&(n.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(K&&(Mt=Vm[Mt]),lt!==Mt){switch(Mt){case Gl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Hl:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){bt!==Mt&&(bt=Mt,K&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){O=!1,rt=null,lt=null,bt=null,K=!1}}}function s(){let O=!1,K=null,rt=null,lt=null,bt=null,Mt=null,qt=null,ot=null,re=null;return{setTest:function(Ft){O||(Ft?yt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!O&&(n.stencilMask(Ft),K=Ft)},setFunc:function(Ft,St,oe){(rt!==Ft||lt!==St||bt!==oe)&&(n.stencilFunc(Ft,St,oe),rt=Ft,lt=St,bt=oe)},setOp:function(Ft,St,oe){(Mt!==Ft||qt!==St||ot!==oe)&&(n.stencilOp(Ft,St,oe),Mt=Ft,qt=St,ot=oe)},setLocked:function(Ft){O=Ft},setClear:function(Ft){re!==Ft&&(n.clearStencil(Ft),re=Ft)},reset:function(){O=!1,K=null,rt=null,lt=null,bt=null,Mt=null,qt=null,ot=null,re=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],y=null,g=!1,x=null,S=null,C=null,w=null,A=null,_=null,d=null,v=new be(0,0,0),M=0,b=!1,E=null,I=null,P=null,U=null,D=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=H>=2);let Y=null,it={},ht=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),J=new He().fromArray(ht),mt=new He().fromArray(Et);function Ct(O,K,rt,lt){let bt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(O,Mt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<rt;qt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(K+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Mt}let Ot={};Ot[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(n.DEPTH_TEST),o.setFunc(Vr),_t(!1),ee(Zu),yt(n.CULL_FACE),ct(fr);function yt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function zt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Pe(O,K){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[O]===K?!1:(n.bindFramebuffer(O,K),f[O]=K,!0)}function Ht(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function ce(O,K){let rt=m,lt=!1;if(O){rt=p.get(K),rt===void 0&&(rt=[],p.set(K,rt));let bt=O.textures;if(rt.length!==bt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,qt=bt.length;Mt<qt;Mt++)rt[Mt]=n.COLOR_ATTACHMENT0+Mt;rt.length=bt.length,lt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,lt=!0);lt&&n.drawBuffers(rt)}function _e(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let nt={[dr]:n.FUNC_ADD,[hm]:n.FUNC_SUBTRACT,[um]:n.FUNC_REVERSE_SUBTRACT};nt[fm]=n.MIN,nt[dm]=n.MAX;let dt={[pm]:n.ZERO,[mm]:n.ONE,[gm]:n.SRC_COLOR,[Qu]:n.SRC_ALPHA,[Mm]:n.SRC_ALPHA_SATURATE,[ym]:n.DST_COLOR,[vm]:n.DST_ALPHA,[xm]:n.ONE_MINUS_SRC_COLOR,[tf]:n.ONE_MINUS_SRC_ALPHA,[bm]:n.ONE_MINUS_DST_COLOR,[_m]:n.ONE_MINUS_DST_ALPHA,[Sm]:n.CONSTANT_COLOR,[wm]:n.ONE_MINUS_CONSTANT_COLOR,[Tm]:n.CONSTANT_ALPHA,[Am]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(O,K,rt,lt,bt,Mt,qt,ot,re,Ft){if(O===fr){g===!0&&(zt(n.BLEND),g=!1);return}if(g===!1&&(yt(n.BLEND),g=!0),O!==cm){if(O!==x||Ft!==b){if((S!==dr||A!==dr)&&(n.blendEquation(n.FUNC_ADD),S=dr,A=dr),Ft)switch(O){case no:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ju:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ju:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ku:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}C=null,w=null,_=null,d=null,v.set(0,0,0),M=0,x=O,b=Ft}return}bt=bt||K,Mt=Mt||rt,qt=qt||lt,(K!==S||bt!==A)&&(n.blendEquationSeparate(nt[K],nt[bt]),S=K,A=bt),(rt!==C||lt!==w||Mt!==_||qt!==d)&&(n.blendFuncSeparate(dt[rt],dt[lt],dt[Mt],dt[qt]),C=rt,w=lt,_=Mt,d=qt),(ot.equals(v)===!1||re!==M)&&(n.blendColor(ot.r,ot.g,ot.b,re),v.copy(ot),M=re),x=O,b=!1}function Pt(O,K){O.side===Vn?zt(n.CULL_FACE):yt(n.CULL_FACE);let rt=O.side===Mn;K&&(rt=!rt),_t(rt),O.blending===no&&O.transparent===!1?ct(fr):ct(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let lt=O.stencilWrite;a.setTest(lt),lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(O){E!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),E=O)}function ee(O){O!==om?(yt(n.CULL_FACE),O!==I&&(O===Zu?n.cullFace(n.BACK):O===am?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),I=O}function Bt(O){O!==P&&(F&&n.lineWidth(O),P=O)}function fe(O,K,rt){O?(yt(n.POLYGON_OFFSET_FILL),(U!==K||D!==rt)&&(U=K,D=rt,o.getReversed()&&(K=-K,rt=-rt),n.polygonOffset(K,rt))):zt(n.POLYGON_OFFSET_FILL)}function ge(O){O?yt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function Me(O){O===void 0&&(O=n.TEXTURE0+W-1),Y!==O&&(n.activeTexture(O),Y=O)}function G(O,K,rt){rt===void 0&&(Y===null?rt=n.TEXTURE0+W-1:rt=Y);let lt=it[rt];lt===void 0&&(lt={type:void 0,texture:void 0},it[rt]=lt),(lt.type!==O||lt.texture!==K)&&(Y!==rt&&(n.activeTexture(rt),Y=rt),n.bindTexture(O,K||Ot[O]),lt.type=O,lt.texture=K)}function ln(){let O=it[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Ie(){try{n.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ut(){try{n.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Qe(){try{n.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function L(){try{n.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function X(){try{n.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function st(){try{n.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function tt(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function ft(O,K){u[O]!==K&&(n.pixelStorei(O,K),u[O]=K)}function gt(O){J.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function j(O){mt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),mt.copy(O))}function Q(O,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let lt=rt.get(O);lt===void 0&&(lt=n.getUniformBlockIndex(K,O.name),n.uniformBlockBinding(K,lt,lt),rt.set(O,lt))}function pt(O,K,rt){let bt=c.get(K).get(O);l[bt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,rt),l[bt]=rt)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,it={},f={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,S=null,C=null,w=null,A=null,_=null,d=null,v=new be(0,0,0),M=0,b=!1,E=null,I=null,P=null,U=null,D=null,J.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:zt,bindFramebuffer:Pe,getBoundFramebuffer:Ht,drawBuffers:ce,useProgram:_e,setBlending:ct,setMaterial:Pt,setFlipSided:_t,setCullFace:ee,setLineWidth:Bt,setPolygonOffset:fe,setScissorTest:ge,activeTexture:Me,bindTexture:G,unbindTexture:ln,compressedTexImage2D:de,compressedTexImage3D:Ie,texImage2D:X,texImage3D:st,pixelStorei:ft,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:pt,texStorage2D:L,texStorage3D:T,texSubImage2D:ut,texSubImage3D:Qe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:jt,scissor:gt,viewport:j,reset:It}}function MM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return g?new OffscreenCanvas(L,T):Wo("canvas")}function S(L,T,X){let st=1,tt=jt(L);if((tt.width>X||tt.height>X)&&(st=X/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ft=Math.floor(st*tt.width),gt=Math.floor(st*tt.height);f===void 0&&(f=x(ft,gt));let j=T?x(ft,gt):f;return j.width=ft,j.height=gt,j.getContext("2d").drawImage(L,0,0,ft,gt),Yt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+gt+")."),j}else return"data"in L&&Yt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),L;return L}function C(L){return L.type===di&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,T,X,st,tt,ft=!1){if(L!==null){if(n[L]!==void 0)return n[L];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8),X===n.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),X===n.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),T===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8),X===n.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),X===n.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),X===n.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Q=ft?Vo:ve.getTransfer(tt);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=Q===Te?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),X===n.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function d(L,T){let X;return L?T===null||T===Ci||T===mr?X=n.DEPTH24_STENCIL8:T===di?X=n.DEPTH32F_STENCIL8:T===io&&(X=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===mr?X=n.DEPTH_COMPONENT24:T===di?X=n.DEPTH_COMPONENT32F:T===io&&(X=n.DEPTH_COMPONENT16),X}function v(L,T){return C(L)===!0||L.isFramebufferTexture&&L.minFilter!==Be&&L.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){let T=new WeakRef(L);i.get(L).__ref=T,m.add(T),y.register(L,T,T)}function b(L){let T=i.get(L).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function E(L){P(L.target)}function I(L){U(L.target)}function P(L){L.removeEventListener("dispose",E),b(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function U(L){L.removeEventListener("dispose",I),b(L),H(L)}function D(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):P(T))}m.clear(),u.clear()}function W(L){let T=i.get(L);if(T.__webglInit===void 0)return;let X=L.source,st=p.get(X);if(st){let tt=st[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(L),Object.keys(st).length===0&&p.delete(X)}i.remove(L)}function F(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let X=L.source,st=p.get(X);delete st[T.__cacheKey],o.memory.textures--}function H(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&P(X),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let ft=0;ft<T.__webglFramebuffer[tt].length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[tt][ft]);else n.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)n.deleteFramebuffer(T.__webglFramebuffer[tt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=L.textures;for(let tt=0,ft=st.length;tt<ft;tt++){let gt=i.get(st[tt]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(st[tt])}i.remove(L)}let V=0;function Y(){V=0}function it(){return V}function ht(L){V=L}function Et(){let L=V;return L>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function J(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function mt(L,T){let X=i.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let st=L.image;if(st===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(X,L,T);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function Ct(L,T){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ct(X,L,T);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function Ot(L,T){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ct(X,L,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function yt(L,T){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Pt(X,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let zt={[$l]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},Pe={[Be]:n.NEAREST,[wc]:n.NEAREST_MIPMAP_NEAREST,[uf]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Rm]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},Ht={[Dm]:n.NEVER,[Mf]:n.ALWAYS,[Nm]:n.LESS,[yf]:n.LEQUAL,[Um]:n.EQUAL,[bf]:n.GEQUAL,[Fm]:n.GREATER,[Om]:n.NOTEQUAL};function ce(L,T){let X=T.magFilter,st=T.minFilter;if(T.type===di&&T.format!==Xi&&T.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((X!==Be||st!==Be&&st!==wc)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Be,st=st!==Be&&st!==fn&&T.mipmaps.length>0?wc:Be),n.texParameteri(L,n.TEXTURE_WRAP_S,zt[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,zt[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,zt[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Pe[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Pe[st]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Be||T.minFilter!==uf&&T.minFilter!==pr||T.type===di&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function _e(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E),M(T));let st=T.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let ft=J(T);if(ft!==L.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),tt[ft].usedTimes++;let gt=tt[L.__cacheKey];gt!==void 0&&(tt[L.__cacheKey].usedTimes--,gt.usedTimes===0&&F(T)),L.__cacheKey=ft,L.__webglTexture=tt[ft].texture}return X}function nt(L,T,X){return Math.floor(Math.floor(L/X)/T)}function dt(L,T,X,st){let ft=L.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,st,T.data);else{ft.sort((It,O)=>It.start-O.start);let gt=0;for(let It=1;It<ft.length;It++){let O=ft[gt],K=ft[It],rt=O.start+O.count,lt=nt(K.start,T.width,4),bt=nt(O.start,T.width,4);K.start<=rt+1&&lt===bt&&nt(K.start+K.count-1,T.width,4)===lt?O.count=Math.max(O.count,K.start+K.count-O.start):(++gt,ft[gt]=K)}ft.length=gt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let It=0,O=ft.length;It<O;It++){let K=ft[It],rt=Math.floor(K.start/4),lt=Math.ceil(K.count/4),bt=rt%T.width,Mt=Math.floor(rt/T.width),qt=lt,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,bt,Mt,qt,ot,X,st,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function ct(L,T,X){let st=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=n.TEXTURE_3D);let tt=_e(L,T),ft=T.source;e.bindTexture(st,L.__webglTexture,n.TEXTURE0+X);let gt=i.get(ft);if(ft.version!==gt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=ve.getPrimaries(ve.workingColorSpace),re=T.colorSpace===ms?null:ve.getPrimaries(T.colorSpace),Ft=T.colorSpace===ms||ot===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=S(T.image,!1,s.maxTextureSize);Q=Wt(T,Q);let pt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),O=_(T.internalFormat,pt,It,T.normalized,T.colorSpace,T.isVideoTexture);ce(st,T);let K,rt=T.mipmaps,lt=T.isVideoTexture!==!0,bt=gt.__version===void 0||tt===!0,Mt=ft.dataReady,qt=v(T,Q);if(T.isDepthTexture)O=d(T.format===Zi,T.type),bt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,O,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,O,Q.width,Q.height,0,pt,It,null));else if(T.isDataTexture)if(rt.length>0){lt&&bt&&e.texStorage2D(n.TEXTURE_2D,qt,O,rt[0].width,rt[0].height);for(let ot=0,re=rt.length;ot<re;ot++)K=rt[ot],lt?Mt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,pt,It,K.data):e.texImage2D(n.TEXTURE_2D,ot,O,K.width,K.height,0,pt,It,K.data);T.generateMipmaps=!1}else lt?(bt&&e.texStorage2D(n.TEXTURE_2D,qt,O,Q.width,Q.height),Mt&&dt(T,Q,pt,It)):e.texImage2D(n.TEXTURE_2D,0,O,Q.width,Q.height,0,pt,It,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,O,rt[0].width,rt[0].height,Q.depth);for(let ot=0,re=rt.length;ot<re;ot++)if(K=rt[ot],T.format!==Pi)if(pt!==null)if(lt){if(Mt)if(T.layerUpdates.size>0){let Ft=Pf(K.width,K.height,T.format,T.type);for(let St of T.layerUpdates){let oe=K.data.subarray(St*Ft/K.data.BYTES_PER_ELEMENT,(St+1)*Ft/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,St,K.width,K.height,1,pt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,pt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,O,K.width,K.height,Q.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,pt,It,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,O,K.width,K.height,Q.depth,0,pt,It,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{lt&&bt&&e.texStorage2D(n.TEXTURE_2D,qt,O,rt[0].width,rt[0].height);for(let ot=0,re=rt.length;ot<re;ot++)K=rt[ot],T.format!==Pi?pt!==null?lt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,pt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,O,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Mt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,pt,It,K.data):e.texImage2D(n.TEXTURE_2D,ot,O,K.width,K.height,0,pt,It,K.data)}else if(T.isDataArrayTexture)if(lt){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,O,Q.width,Q.height,Q.depth),Mt)if(T.layerUpdates.size>0){let ot=Pf(Q.width,Q.height,T.format,T.type);for(let re of T.layerUpdates){let Ft=Q.data.subarray(re*ot/Q.data.BYTES_PER_ELEMENT,(re+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,Q.width,Q.height,1,pt,It,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,It,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,pt,It,Q.data);else if(T.isData3DTexture)lt?(bt&&e.texStorage3D(n.TEXTURE_3D,qt,O,Q.width,Q.height,Q.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,It,Q.data)):e.texImage3D(n.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,pt,It,Q.data);else if(T.isFramebufferTexture){if(bt)if(lt)e.texStorage2D(n.TEXTURE_2D,qt,O,Q.width,Q.height);else{let ot=Q.width,re=Q.height;for(let Ft=0;Ft<qt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,O,ot,re,0,pt,It,null),ot>>=1,re>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),u.add(T),ot.onpaint=oe=>{let cn=oe.changedElements;for(let bi of u)cn.includes(bi.image)&&(bi.needsUpdate=!0)},ot.requestPaint();return}let re;try{re=ot.getElementImageDefaultSize(Q)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ot.requestPaint();return}let Ft=Math.ceil(re.width),St=Math.ceil(re.height);if(Ft===0||St===0)return;(bt||L.__width!==Ft||L.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,St,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ft,L.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ft,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(lt&&bt){let ot=jt(rt[0]);e.texStorage2D(n.TEXTURE_2D,qt,O,ot.width,ot.height)}for(let ot=0,re=rt.length;ot<re;ot++)K=rt[ot],lt?Mt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,pt,It,K):e.texImage2D(n.TEXTURE_2D,ot,O,pt,It,K);T.generateMipmaps=!1}else if(lt){if(bt){let ot=jt(Q);e.texStorage2D(n.TEXTURE_2D,qt,O,ot.width,ot.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,It,Q)}else e.texImage2D(n.TEXTURE_2D,0,O,pt,It,Q);C(T)&&T.mipmapsAutoUpdate===!0&&w(st),gt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Pt(L,T,X){if(T.image.length!==6)return;let st=_e(L,T),tt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let ft=i.get(tt);if(tt.version!==ft.__version||st===!0){e.activeTexture(n.TEXTURE0+X);let gt=ve.getPrimaries(ve.workingColorSpace),j=T.colorSpace===ms?null:ve.getPrimaries(T.colorSpace),Q=T.colorSpace===ms||gt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,It=T.image[0]&&T.image[0].isDataTexture,O=[];for(let St=0;St<6;St++)!pt&&!It?O[St]=S(T.image[St],!0,s.maxCubemapSize):O[St]=It?T.image[St].image:T.image[St],O[St]=Wt(T,O[St]);let K=O[0],rt=r.convert(T.format,T.colorSpace),lt=r.convert(T.type),bt=_(T.internalFormat,rt,lt,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,qt=ft.__version===void 0||st===!0,ot=tt.dataReady,re=v(T,K);ce(n.TEXTURE_CUBE_MAP,T);let Ft;if(T.isDepthTexture){if(bt=d(T.format===Zi,T.type),qt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,bt,K.width,K.height,0,rt,lt,null)}else if(pt){Mt&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,bt,K.width,K.height);for(let St=0;St<6;St++){Ft=O[St].mipmaps;for(let oe=0;oe<Ft.length;oe++){let cn=Ft[oe];T.format!==Pi?rt!==null?Mt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,0,0,cn.width,cn.height,rt,cn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,bt,cn.width,cn.height,0,cn.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,0,0,cn.width,cn.height,rt,lt,cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,bt,cn.width,cn.height,0,rt,lt,cn.data)}}}else{if(Ft=T.mipmaps,Mt&&qt){Ft.length>0&&re++;let St=jt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,bt,St.width,St.height)}for(let St=0;St<6;St++)if(It){Mt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,O[St].width,O[St].height,rt,lt,O[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,bt,O[St].width,O[St].height,0,rt,lt,O[St].data);for(let oe=0;oe<Ft.length;oe++){let bi=Ft[oe].image[St].image;Mt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,0,0,bi.width,bi.height,rt,lt,bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,bt,bi.width,bi.height,0,rt,lt,bi.data)}}else{Mt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,lt,O[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,bt,rt,lt,O[St]);for(let oe=0;oe<Ft.length;oe++){let cn=Ft[oe];Mt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,0,0,rt,lt,cn.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,bt,rt,lt,cn.image[St])}}}C(T)&&T.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ft.__version=tt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _t(L,T,X,st,tt,ft){let gt=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=_(X.internalFormat,gt,j,X.normalized,X.colorSpace),pt=i.get(T),It=i.get(X);if(It.__renderTarget=T,!pt.__hasExternalTextures){let O=Math.max(1,T.width>>ft),K=Math.max(1,T.height>>ft);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,Q,O,K,T.depth,0,gt,j,null):e.texImage2D(tt,ft,Q,O,K,0,gt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,tt,It.__webglTexture,0,Ie(T)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,tt,It.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(L,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let st=T.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ft=d(T.stencilBuffer,tt),gt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(T),ft,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(T),ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ft,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,L)}else{let st=T.textures;for(let tt=0;tt<st.length;tt++){let ft=st[tt],gt=r.convert(ft.format,ft.colorSpace),j=r.convert(ft.type),Q=_(ft.internalFormat,gt,j,ft.normalized,ft.colorSpace);ut(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(T),Q,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(L,T,X){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(T.depthTexture);tt.__renderTarget=T;let ft=st?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),st?yt(T.depthTexture,0):mt(T.depthTexture,0);let gt=tt.__webglTexture,j=Ie(T),Q=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pt=T.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xi)ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,Q,gt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pt,Q,gt,0);else if(T.depthTexture.format===Zi)ut(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,Q,gt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pt,Q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(L){let T=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let st=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=st}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let st=0;st<6;st++)Bt(T.__webglFramebuffer[st],L,st);else L.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],L,0):Bt(T.__webglFramebuffer,L,0);else if(X){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=n.createRenderbuffer(),ee(T.__webglDepthbuffer[st],L,!1);else{let tt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ft)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ee(T.__webglDepthbuffer,L,!1);else{let tt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(L,T,X){let st=i.get(L);T!==void 0&&_t(st.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&fe(L)}function Me(L){let T=L.texture,X=i.get(L),st=i.get(T);L.addEventListener("dispose",I),M(L);let tt=L.textures,ft=L.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=T.version,o.memory.textures++),ft){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=n.createFramebuffer()}else X.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)X.__webglFramebuffer[j]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(gt)for(let j=0,Q=tt.length;j<Q;j++){let pt=i.get(tt[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ut(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];X.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let pt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),O=_(Q.internalFormat,pt,It,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),K=Ie(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,O,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,X.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ce(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)_t(X.__webglFramebuffer[j][Q],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else _t(X.__webglFramebuffer[j],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);C(T)?w(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,Q=tt.length;j<Q;j++){let pt=tt[j],It=i.get(pt),O=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,It.__webglTexture),ce(O,pt),_t(X.__webglFramebuffer,L,pt,n.COLOR_ATTACHMENT0+j,O,0),C(pt)&&w(O)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),ce(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)_t(X.__webglFramebuffer[Q],L,T,n.COLOR_ATTACHMENT0,j,Q);else _t(X.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,j,0);C(T)?w(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&fe(L)}function G(L){let T=L.textures;for(let X=0,st=T.length;X<st;X++){let tt=T[X];if(C(tt)&&tt.mipmapsAutoUpdate===!0){let ft=A(L),gt=i.get(tt).__webglTexture;e.bindTexture(ft,gt),w(ft),e.unbindTexture()}}}let ln=[];function de(L){if(L.samples>0){if(ut(L)===!1){let T=L.textures,X=L.width,st=L.height,tt=n.COLOR_BUFFER_BIT,ft=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(L),j=T.length>1;if(j)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let It=i.get(T[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,X,st,0,0,X,st,tt,n.NEAREST),l===!0&&(ln.length=0,ln.push(n.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ln.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let It=i.get(T[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ie(L){return Math.min(s.maxSamples,L.samples)}function ut(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qe(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Wt(L,T){let X=L.colorSpace,st=L.format,tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==cr&&X!==ms&&(ve.getTransfer(X)===Te?(st!==Pi||tt!==ii)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",X)),T}function jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=Y,this.getTextureUnits=it,this.setTextureUnits=ht,this.setTexture2D=mt,this.setTexture2DArray=Ct,this.setTexture3D=Ot,this.setTextureCube=yt,this.rebindTextures=ge,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ut,this.dispose=D}function SM(n,t){function e(i,s=ms){let r,o=ve.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ff)return n.BYTE;if(i===df)return n.SHORT;if(i===io)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===gf)return n.ALPHA;if(i===xf)return n.RGB;if(i===Pi)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===vf)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===Ji)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===_a||i===ya||i===ba||i===Ma)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ic||i===Lc||i===Dc||i===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uc||i===Fc||i===Oc||i===Bc||i===kc||i===Sa||i===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uc||i===Fc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sa)return r.COMPRESSED_RG11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===Zc||i===Jc||i===Kc||i===jc||i===Qc||i===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===nh||i===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===wa||i===oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`,zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xn({vertexShader:wM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new zf,x={},S=e.getContextAttributes(),C=null,w=null,A=[],_=[],d=new at,v=null,M=null,b=new Dn;b.viewport=new He;let E=new Dn;E.viewport=new He;let I=[b,E],P=new Sc,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=A[J];return mt===void 0&&(mt=new Xr,A[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=A[J];return mt===void 0&&(mt=new Xr,A[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=A[J];return mt===void 0&&(mt=new Xr,A[J]=mt),mt.getHandSpace()};function W(J){let mt=_.indexOf(J.inputSource);if(mt===-1)return;let Ct=A[mt];Ct!==void 0&&(Ct.update(J.inputSource,J.frame,c||o),Ct.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let J=0;J<A.length;J++){let mt=_[J];mt!==null&&(_[J]=null,A[J].disconnect(mt))}U=null,D=null,g.reset();for(let J in x)delete x[J];if(t.setRenderTarget(C),p=null,f=null,u=null,s=null,w=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(d.width,d.height,!1),M!==null){let J=M.camera;J.fov=M.fov,J.zoom=M.zoom,J.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ot=null,yt=null;S.depth&&(yt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=S.stencil?Zi:Xi,Ot=S.stencil?mr:Ci);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Nn(f.textureWidth,f.textureHeight,{format:Pi,type:ii,depthTexture:new ds(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(J){for(let mt=0;mt<J.removed.length;mt++){let Ct=J.removed[mt],Ot=_.indexOf(Ct);Ot>=0&&(_[Ot]=null,A[Ot].disconnect(Ct))}for(let mt=0;mt<J.added.length;mt++){let Ct=J.added[mt],Ot=_.indexOf(Ct);if(Ot===-1){for(let zt=0;zt<A.length;zt++)if(zt>=_.length){_.push(Ct),Ot=zt;break}else if(_[zt]===null){_[zt]=Ct,Ot=zt;break}if(Ot===-1)break}let yt=A[Ot];yt&&yt.connect(Ct)}}function V(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,Ct=J.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),P.near=E.near=b.near=mt,P.far=E.far=b.far=Ct,(U!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,D=P.far),P.layers.mask=J.layers.mask|6,b.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let Ot=J.parent,yt=P.cameras;V(P,Ot);for(let zt=0;zt<yt.length;zt++)V(yt[zt],Ot);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),M===null&&J.isPerspectiveCamera&&(M={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,P,Ot)};function Y(J,mt,Ct){Ct===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(Ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Kl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(J){return x[J]};let it=null;function ht(J,mt){if(h=mt.getViewerPose(c||o),m=mt,h!==null){let Ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Ot=!1;Ct.length!==P.cameras.length&&(P.cameras.length=0,Ot=!0);for(let Ht=0;Ht<Ct.length;Ht++){let ce=Ct[Ht],_e=null;if(p!==null)_e=p.getViewport(ce);else{let dt=u.getViewSubImage(f,ce);_e=dt.viewport,Ht===0&&(t.setRenderTargetTextures(w,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(w))}let nt=I[Ht];nt===void 0&&(nt=new Dn,nt.layers.enable(Ht),nt.viewport=new He,I[Ht]=nt),nt.matrix.fromArray(ce.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ce.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(_e.x,_e.y,_e.width,_e.height),Ht===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ot===!0&&P.cameras.push(nt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Ht=u.getDepthInformation(Ct[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<Ct.length;Ht++){let ce=Ct[Ht].camera;if(ce){let _e=x[ce];_e||(_e=new Qo,x[ce]=_e);let nt=u.getCameraImage(ce);_e.sourceTexture=nt}}}}for(let Ct=0;Ct<A.length;Ct++){let Ot=_[Ct],yt=A[Ct];Ot!==null&&yt!==void 0&&yt.update(Ot,mt,c||o)}it&&it(J,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}let Et=new v0;Et.setAnimationLoop(ht),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},AM=new Vt,C0=new Qt;C0.set(-1,0,0,0,1,0,0,0,1);function EM(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Ef(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,S,C,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&p(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,S,C):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Mn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Mn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=t.get(x),C=S.envMap,w=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(C0),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,C){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=C*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let S=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CM(n,t,e,i){let s={},r={};function o(S,C){let w=C.program;i.uniformBlockBinding(S,w,s[S.id])}function a(S,C){let w=s[S.id];w===void 0&&(m(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",g));let A=C.program;i.updateUBOMapping(S,A);let _=t.render.frame;r[S.id]!==_&&(c(S),r[S.id]=_)}function l(S){let C=n.createBuffer(),w=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],w=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let _=0,d=w.length;_<d;_++){let v=w[_];if(Array.isArray(v))for(let M=0,b=v.length;M<b;M++)h(v[M],_,M,A);else h(v,_,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,C,w,A){if(f(S,C,w,A)===!0){let _=S.__offset,d=S.value;if(Array.isArray(d)){let v=0;for(let M=0;M<d.length;M++){let b=d[M],E=y(b,!0);u(b,S.__data,v),v+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,S.__data)}}function u(S,C,w){typeof S=="number"||typeof S=="boolean"?C[w]=S:S.isMatrix3?(C[w]=S.elements[0],C[w+1]=S.elements[1],C[w+2]=S.elements[2],C[w+3]=0,C[w+4]=S.elements[3],C[w+5]=S.elements[4],C[w+6]=S.elements[5],C[w+7]=0,C[w+8]=S.elements[6],C[w+9]=S.elements[7],C[w+10]=S.elements[8],C[w+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-w),w):S.toArray(C,w)}function f(S,C,w,A){let _=S.value,d=C+"_"+w;if(Array.isArray(_)){A[d]===void 0&&(A[d]=[]);let v=A[d],M=!1;for(let b=0;b<_.length;b++)p(_[b],v,b)===!0&&(M=!0);return M}return p(_,A,d)}function p(S,C,w){if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:ArrayBuffer.isView(S)?C[w]=S.slice():C[w]=S.clone(),!0;{let A=C[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return C[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function m(S){let C=S.uniforms,w=0,A=16;for(let d=0,v=C.length;d<v;d++){let M=Array.isArray(C[d])?C[d]:[C[d]];for(let b=0,E=M.length;b<E;b++){let I=M[b],P=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(C[d])||Array.isArray(I.value),D=w;for(let F=0,H=P.length;F<H;F++){let V=P[F],Y=y(V,U),it=w%A,ht=it%Y.boundary,Et=it+ht;w+=ht,Et!==0&&A-Et<Y.storage&&(w+=A-Et),F===0&&(D=w),w+=Y.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((w-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let _=w%A;return _>0&&(w+=A-_),S.__size=w,S.__cache={},this}function y(S,C){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(S){let C=S.target;C.removeEventListener("dispose",g),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function x(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:x}}var RM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function PM(){return Ki===null&&(Ki=new $r(RM,16,16,Ji,Ri),Ki.name="DFG_LUT",Ki.minFilter=fn,Ki.magFilter=fn,Ki.wrapS=Hi,Ki.wrapT=Hi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var dh=class{constructor(t={}){let{canvas:e=km(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=p,g=new Set([Pc,Rc,Cc]),x=new Set([ii,Ci,io,mr,Ac,Ec]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,_=null,d=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,E=!1,I=null,P=null,U=null,D=null;this._outputColorSpace=Qn;let W=0,F=0,H=null,V=-1,Y=null,it=new He,ht=new He,Et=null,J=new be(0),mt=0,Ct=e.width,Ot=e.height,yt=1,zt=null,Pe=null,Ht=new He(0,0,Ct,Ot),ce=new He(0,0,Ct,Ot),_e=!1,nt=new fs,dt=new nc,ct=!1,Pt=!1,_t=new Vt,ee=new k,Bt=new He,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Me(){return H===null?yt:1}let G=i;function ln(R,z){return e.getContext(R,z)}let de,Ie,ut,Qe,Wt,jt,L,T,X,st,tt,ft,gt,j,Q,pt,It,O,K,rt,lt,bt,Mt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",St,!1),G===null){let z="webgl2";if(G=ln(z,R),G===null)throw ln(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(R){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Xt("WebGLRenderer: "+R.message),R}function qt(){de=new Gy(G),de.init(),lt=new SM(G,de),Ie=new Py(G,de,t,lt),ut=new bM(G,de),Ie.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),P=G.createFramebuffer(),U=G.createFramebuffer(),D=G.createFramebuffer(),Qe=new Wy(G),Wt=new aM,jt=new MM(G,de,ut,Wt,Ie,lt,Qe),L=new zy(b),T=new H1(G),bt=new Cy(G,T),X=new Vy(G,T,Qe,bt),st=new qy(G,X,T,bt,Qe),O=new Xy(G,Ie,jt),Q=new Iy(Wt),tt=new oM(b,L,de,Ie,bt,Q),ft=new EM(b,Wt),gt=new cM,j=new mM(de),It=new Ey(b,L,ut,st,m,l),pt=new yM(b,st,Ie),Mt=new CM(G,Qe,Ie,ut),K=new Ry(G,de,Qe),rt=new Hy(G,de,Qe),Qe.programs=tt.programs,b.capabilities=Ie,b.extensions=de,b.properties=Wt,b.renderLists=gt,b.shadowMap=pt,b.state=ut,b.info=Qe}y!==ii&&(M=new $y(y,e.width,e.height,a,s,r));let ot=new Gf(b,G);this.xr=ot,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=de.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=de.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(R){R===void 0||R===yt||(yt=R,this.setSize(Ct,Ot,!1))},this.getSize=function(R){return R.set(Ct,Ot)},this.setSize=function(R,z,Z=!0){if(ot.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=R,Ot=z,e.width=Math.floor(R*yt),e.height=Math.floor(z*yt),Z===!0&&(e.style.width=R+"px",e.style.height=z+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Ct*yt,Ot*yt).floor()},this.setDrawingBufferSize=function(R,z,Z){Ct=R,Ot=z,yt=Z,e.width=Math.floor(R*Z),e.height=Math.floor(z*Z),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(y===ii){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(it)},this.getViewport=function(R){return R.copy(Ht)},this.setViewport=function(R,z,Z,q){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,z,Z,q),ut.viewport(it.copy(Ht).multiplyScalar(Me()).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,z,Z,q){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,z,Z,q),ut.scissor(ht.copy(ce).multiplyScalar(Me()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(R){ut.setScissorTest(_e=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){Pe=R},this.getClearColor=function(R){return R.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,Z=!0){let q=0;if(R){let $=!1;if(H!==null){let xt=H.texture.format;$=g.has(xt)}if($){let xt=H.texture.type,Lt=x.has(xt),vt=It.getClearColor(),At=It.getClearAlpha(),Gt=vt.r,Kt=vt.g,xe=vt.b;Lt?(S[0]=Gt,S[1]=Kt,S[2]=xe,S[3]=At,G.clearBufferuiv(G.COLOR,0,S)):(C[0]=Gt,C[1]=Kt,C[2]=xe,C[3]=At,G.clearBufferiv(G.COLOR,0,C))}else q|=G.COLOR_BUFFER_BIT}z&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),M!==null&&M.dispose(),It.dispose(),gt.dispose(),j.dispose(),jt.dispose(),Wt.dispose(),L.dispose(),st.dispose(),X.dispose(),bt.dispose(),Mt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",yp),ot.removeEventListener("sessionend",bp),Qs.stop()};function re(R){R.preventDefault(),wf("WebGLRenderer: Context Lost."),E=!0}function Ft(){wf("WebGLRenderer: Context Restored."),E=!1;let R=Qe.autoReset,z=pt.enabled,Z=pt.autoUpdate,q=pt.needsUpdate,$=pt.type;qt(),Qe.autoReset=R,pt.enabled=z,pt.autoUpdate=Z,pt.needsUpdate=q,pt.type=$}function St(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let z=R.target;z.removeEventListener("dispose",oe),cn(z)}function cn(R){bi(R),Wt.remove(R)}function bi(R){let z=Wt.get(R).programs;z!==void 0&&(z.forEach(function(Z){tt.releaseProgram(Z)}),(R.isShaderMaterial||R.isNodeMaterial)&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,Z,q,$,xt){z===null&&(z=fe);let Lt=$.isMesh&&$.matrixWorld.determinantAffine()<0,vt=Ex(R,z,Z,q,$);ut.setMaterial(q,Lt);let At=Z.index,Gt=1;if(q.wireframe===!0){if(At=X.getWireframeAttribute(Z),At===void 0)return;Gt=2}let Kt=Z.drawRange,xe=Z.attributes.position,Ut=Kt.start*Gt,pe=(Kt.start+Kt.count)*Gt;xt!==null&&(Ut=Math.max(Ut,xt.start*Gt),pe=Math.min(pe,(xt.start+xt.count)*Gt)),At!==null?(Ut=Math.max(Ut,0),pe=Math.min(pe,At.count)):xe!=null&&(Ut=Math.max(Ut,0),pe=Math.min(pe,xe.count));let tn=pe-Ut;if(tn<0||tn===1/0)return;bt.setup($,q,vt,Z,At);let Oe,Le=K;if(At!==null&&(Oe=T.get(At),Le=rt,Le.setIndex(Oe)),$.isMesh)q.wireframe===!0?(ut.setLineWidth(q.wireframeLinewidth*Me()),Le.setMode(G.LINES)):Le.setMode(G.TRIANGLES);else if($.isLine){let Rn=q.linewidth;Rn===void 0&&(Rn=1),ut.setLineWidth(Rn*Me()),$.isLineSegments?Le.setMode(G.LINES):$.isLineLoop?Le.setMode(G.LINE_LOOP):Le.setMode(G.LINE_STRIP)}else $.isPoints?Le.setMode(G.POINTS):$.isSprite&&Le.setMode(G.TRIANGLES);if($.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Le.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Rn=$._multiDrawStarts,Dt=$._multiDrawCounts,kn=$._multiDrawCount,we=At?T.get(At).bytesPerElement:1,tr=Wt.get(q).currentProgram.getUniforms();for(let Pn=0;Pn<kn;Pn++)tr.setValue(G,"_gl_DrawID",Pn),Le.render(Rn[Pn]/we,Dt[Pn])}else if($.isInstancedMesh)Le.renderInstances(Ut,tn,$.count);else if(Z.isInstancedBufferGeometry){let Rn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,Rn);Le.renderInstances(Ut,tn,Dt)}else Le.render(Ut,tn)};function _p(R,z,Z,q){I!==null&&R.isNodeMaterial&&I.setObject(q,R),ct===!0&&Q.setState(R,Z,!1),R.transparent===!0&&R.side===Vn&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Lo(R,z,q),R.side=Os,R.needsUpdate=!0,Lo(R,z,q),R.side=Vn):Lo(R,z,q)}this.compile=function(R,z,Z=null){Z===null&&(Z=R),I!==null&&I.renderStart(R,z,Z),_=j.get(Z),_.init(z),v.push(_),Z.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),R!==Z&&R.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),Pt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Pt),ct===!0&&Q.setGlobalState(this.clippingPlanes,z),I!==null&&pt.render(_.state.shadowsArray,Z,z);let q=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let vt=xt[Lt];_p(vt,Z,z,$),q.add(vt)}else _p(xt,Z,z,$),q.add(xt)}),_=v.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(R,z,Z=null){let q=this.compile(R,z,Z);return new Promise($=>{function xt(){if(q.forEach(function(Lt){let At=Wt.get(Lt).currentProgram;(At===void 0||At.isReady())&&q.delete(Lt)}),q.size===0){$(R);return}setTimeout(xt,10)}de.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let uu=null;function Tx(R){uu&&uu(R)}function yp(){Qs.stop()}function bp(){Qs.start()}let Qs=new v0;Qs.setAnimationLoop(Tx),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(R){uu=R,ot.setAnimationLoop(R),R===null?Qs.stop():Qs.start()},ot.addEventListener("sessionstart",yp),ot.addEventListener("sessionend",bp),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(R,z);let Z=ot.enabled===!0&&ot.isPresenting===!0,q=M!==null&&(H===null||Z)&&M.begin(b,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,z,H),_=j.get(R,v.length),_.init(z),_.state.textureUnits=jt.getTextureUnits(),v.push(_),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?dt.setFromArrayCamera(z):nt.setFromProjectionMatrix(_t,hi,z.reversedDepth),Pt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Pt),A=gt.get(R,d.length),A.init(),d.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Lt=b.xr.getDepthSensingMesh();Lt!==null&&fu(Lt,z,-1/0,b.sortObjects)}fu(R,z,0,b.sortObjects),A.finish(),I!==null&&I.updateLights(_.state.lightsArray),b.sortObjects===!0&&A.sort(zt,Pe),ge=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ge&&It.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Q.beginShadows();let $=_.state.shadowsArray;if(pt.render($,R,z),ct===!0&&Q.endShadows(),(q&&M.hasRenderPass())===!1){let Lt=A.opaque,vt=A.transmissive;if(_.setupLights(),z.isArrayCamera){let At=z.cameras;if(vt.length>0)for(let Gt=0,Kt=At.length;Gt<Kt;Gt++){let xe=At[Gt];Sp(Lt,vt,R,xe)}ge&&It.render(R);for(let Gt=0,Kt=At.length;Gt<Kt;Gt++){let xe=At[Gt];Mp(A,R,xe,xe.viewport)}}else vt.length>0&&Sp(Lt,vt,R,z),ge&&It.render(R),Mp(A,R,z)}H!==null&&F===0&&(jt.updateMultisampleRenderTarget(H),jt.updateRenderTargetMipmap(H)),q&&M.end(b),R.isScene===!0&&R.onAfterRender(b,R,z),bt.resetDefaultState(),V=-1,Y=null,v.pop(),v.length>0?(_=v[v.length-1],jt.setTextureUnits(_.state.textureUnits),ct===!0&&Q.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,I!==null&&I.renderEnd()};function fu(R,z,Z,q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let Lt=z.isArrayCamera?dt:nt;if(!R.frustumCulled||R.intersectsFrustum(Lt)){q&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);let vt=st.update(R),At=R.material;At.visible&&A.push(R,vt,At,Z,Bt.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Lt=z.isArrayCamera?dt:nt;if(!R.frustumCulled||R.intersectsFrustum(Lt)){let vt=st.update(R),At=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Bt.copy(vt.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(At)){let Gt=vt.groups;for(let Kt=0,xe=Gt.length;Kt<xe;Kt++){let Ut=Gt[Kt],pe=At[Ut.materialIndex];pe&&pe.visible&&A.push(R,vt,pe,Z,Bt.z,Ut,z)}}else At.visible&&A.push(R,vt,At,Z,Bt.z,null,z)}}}let xt=R.children;for(let Lt=0,vt=xt.length;Lt<vt;Lt++)fu(xt[Lt],z,Z,q)}function Mp(R,z,Z,q){let{opaque:$,transmissive:xt,transparent:Lt}=R;_.setupLightsView(Z),ct===!0&&Q.setGlobalState(b.clippingPlanes,Z),q&&ut.viewport(it.copy(q)),$.length>0&&hl($,z,Z),xt.length>0&&hl(xt,z,Z),Lt.length>0&&hl(Lt,z,Z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Sp(R,z,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[q.id]===void 0){let Ut=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[q.id]=new Nn(1,1,{generateMipmaps:!0,type:Ut?Ri:ii,minFilter:pr,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let xt=_.state.transmissionRenderTarget[q.id],Lt=q.viewport||it;xt.setSize(Lt.z*b.transmissionResolutionScale,Lt.w*b.transmissionResolutionScale);let vt=b.getRenderTarget(),At=b.getActiveCubeFace(),Gt=b.getActiveMipmapLevel();b.setRenderTarget(xt),b.getClearColor(J),mt=b.getClearAlpha(),mt<1&&b.setClearColor(16777215,.5),b.clear(),ge&&It.render(Z);let Kt=b.toneMapping;b.toneMapping=$i;let xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),_.setupLightsView(q),ct===!0&&Q.setGlobalState(b.clippingPlanes,q),hl(R,Z,q),jt.updateMultisampleRenderTarget(xt),jt.updateRenderTargetMipmap(xt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let pe=0,tn=z.length;pe<tn;pe++){let Oe=z[pe],{object:Le,geometry:Rn,material:Dt,group:kn}=Oe;if(Dt.side===Vn&&Le.layers.test(q.layers)){let we=Dt.side;Dt.side=Mn,Dt.needsUpdate=!0,wp(Le,Z,q,Rn,Dt,kn),Dt.side=we,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(jt.updateMultisampleRenderTarget(xt),jt.updateRenderTargetMipmap(xt))}b.setRenderTarget(vt,At,Gt),b.setClearColor(J,mt),xe!==void 0&&(q.viewport=xe),b.toneMapping=Kt}function hl(R,z,Z){let q=z.isScene===!0?z.overrideMaterial:null;for(let $=0,xt=R.length;$<xt;$++){let Lt=R[$],{object:vt,geometry:At,group:Gt}=Lt,Kt=Lt.material;Kt.allowOverride===!0&&q!==null&&(Kt=q),vt.layers.test(Z.layers)&&wp(vt,z,Z,At,Kt,Gt)}}function wp(R,z,Z,q,$,xt){I!==null&&$.isNodeMaterial&&I.setObject(R,$),R.onBeforeRender(b,z,Z,q,$,xt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(b,z,Z,q,R,xt),$.transparent===!0&&$.side===Vn&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,b.renderBufferDirect(Z,z,q,$,R,xt),$.side=Os,$.needsUpdate=!0,b.renderBufferDirect(Z,z,q,$,R,xt),$.side=Vn):b.renderBufferDirect(Z,z,q,$,R,xt),R.onAfterRender(b,z,Z,q,$,xt)}function Tp(R){let z=0;for(let Z of R)Z.texture!==null&&z++;return z}function Lo(R,z,Z){z.isScene!==!0&&(z=fe);let q=Wt.get(R),$=_.state.lights,xt=_.state.shadowsArray,Lt=$.state.version,vt=tt.getParameters(R,$.state,xt,z,Z,_.state.lightProbeGridArray),At=tt.getProgramCacheKey(vt),Gt=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Kt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,Kt),q.envMapRotation=q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",oe),Gt=new Map,q.programs=Gt,q.programVariants=new Map);let xe=Gt.get(At);if(xe!==void 0){if(q.currentProgram===xe&&q.lightsStateVersion===Lt)return Ep(R,vt),xe}else vt.uniforms=tt.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Z,vt),R.onBeforeCompile(vt,b),xe=tt.acquireProgram(vt,At),Gt.set(At,xe),q.uniforms=vt.uniforms;let Ut=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=Q.uniform),Ep(R,vt),q.needsLights=Rx(R),q.lightsStateVersion=Lt,q.needsLights&&(Ut.ambientLightColor.value=$.state.ambient,Ut.sunLights.value=$.state.sun,Ut.sunLightShadows.value=$.state.sunShadow,Ut.directionalLights.value=$.state.directional,Ut.directionalLightShadows.value=$.state.directionalShadow,Ut.spotLights.value=$.state.spot,Ut.spotLightShadows.value=$.state.spotShadow,Ut.rectAreaLights.value=$.state.rectArea,Ut.ltc_1.value=$.state.rectAreaLTC1,Ut.ltc_2.value=$.state.rectAreaLTC2,Ut.pointLights.value=$.state.point,Ut.pointLightShadows.value=$.state.pointShadow,Ut.hemisphereLights.value=$.state.hemi,Ut.sunShadowMatrix.value=$.state.sunShadowMatrix,Ut.sunShadowCascade.value=$.state.sunShadowCascade,Ut.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ut.spotLightMatrix.value=$.state.spotLightMatrix,Ut.spotLightMap.value=$.state.spotLightMap,Ut.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Tp(_.state.lightProbeGridArray),q.currentProgram=xe,q.uniformsList=null,xe}function Ax(R,z,Z,q,$){let xt=Wt.get(R),Lt=xt.currentProgram.id+","+q+","+$,vt=xt.programVariants.get(Lt);return vt===void 0?(vt=Lo(R,z,Z),xt.programVariants.set(Lt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=$),vt}function Ap(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=ro.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Ep(R,z){let Z=Wt.get(R);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Ex(R,z,Z,q,$){z.isScene!==!0&&(z=fe),jt.resetTextureUnits();let xt=z.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,vt=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ve.workingColorSpace,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Gt=L.get(q.envMap||Lt,At),Kt=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,xe=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!Z.morphAttributes.position,pe=!!Z.morphAttributes.normal,tn=!!Z.morphAttributes.color,Oe=$i;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Oe=b.toneMapping);let Le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Rn=Le!==void 0?Le.length:0,Dt=Wt.get(q),kn=_.state.lights;if(ct===!0&&(Pt===!0||R!==Y)){let Ge=R===Y&&q.id===V;Q.setState(q,R,Ge)}let we=!1,tr=!1;q.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==kn.state.version||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==Gt||q.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==Kt||Dt.vertexTangents!==xe||Dt.morphTargets!==Ut||Dt.morphNormals!==pe||Dt.morphColors!==tn||Dt.morphTargetsCount!==Rn||Dt.numLightProbeGrids!==Tp(_.state.lightProbeGridArray)?we=!0:(Dt.outputColorSpace!==vt||Dt.toneMapping!==Oe)&&(tr=!0):(we=!0,Dt.__version=q.version);let Pn=Dt.currentProgram;(we===!0||tr===!0)&&(Pn=tr===!0?Ax(q,z,$,vt,Oe):Lo(q,z,$),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Pn,Dt));let ul=!1,Es=!1,er=!1,ye=Pn.getUniforms(),mn=Dt.uniforms;if(ut.useProgram(Pn.program)&&(ul=!0,Es=!0,er=!0),q.id!==V&&(V=q.id,Es=!0),ul||Y!==R){ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(G,"projectionMatrix",R.projectionMatrix),ye.setValue(G,"viewMatrix",R.matrixWorldInverse);let un=ye.map.cameraPosition;un!==void 0&&un.setValue(G,ee.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&ye.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ye.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Es=!0,er=!0)}if(Dt.needsLights&&(kn.state.sunShadowMap.length>0&&ye.setValue(G,"sunShadowMap",kn.state.sunShadowMap,jt),kn.state.directionalShadowMap.length>0&&ye.setValue(G,"directionalShadowMap",kn.state.directionalShadowMap,jt),kn.state.spotShadowMap.length>0&&ye.setValue(G,"spotShadowMap",kn.state.spotShadowMap,jt),kn.state.pointShadowMap.length>0&&ye.setValue(G,"pointShadowMap",kn.state.pointShadowMap,jt)),$.isSkinnedMesh){ye.setOptional(G,$,"bindMatrix"),ye.setOptional(G,$,"bindMatrixInverse");let Ge=$.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ye.setValue(G,"boneTexture",Ge.boneTexture,jt))}$.isBatchedMesh&&(ye.setOptional(G,$,"batchingTexture"),ye.setValue(G,"batchingTexture",$._matricesTexture,jt),ye.setOptional(G,$,"batchingIdTexture"),ye.setValue(G,"batchingIdTexture",$._indirectTexture,jt),ye.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&ye.setValue(G,"batchingColorTexture",$._colorsTexture,jt));let Mi=Z.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&O.update($,Z,Pn),(Es||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,ye.setValue(G,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(mn.envMapIntensity.value=z.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=PM()),Es){if(ye.setValue(G,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&Cx(mn,er),xt&&q.fog===!0&&ft.refreshFogUniforms(mn,xt),ft.refreshMaterialUniforms(mn,q,yt,Ot,_.state.transmissionRenderTarget[R.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ge=w,un=0;for(let zi of _.state.lightProbeGridArray)zi.texture!==null&&(Ge.textures[un]=zi.texture,Ge.min[un]=zi.boundingBox.min,Ge.max[un]=zi.boundingBox.max,Ge.resolution[un]=zi.resolution,Ge.intensity[un]=zi.intensity,un++);for(let zi in Ge)Ge[zi].length=un;mn.probesSH.value=Ge.textures,mn.probesMin.value=Ge.min,mn.probesMax.value=Ge.max,mn.probesResolution.value=Ge.resolution,mn.probesIntensity.value=Ge.intensity}ro.upload(G,Ap(Dt),mn,jt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ro.upload(G,Ap(Dt),mn,jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ye.setValue(G,"center",$.center),ye.setValue(G,"modelViewMatrix",$.modelViewMatrix),ye.setValue(G,"normalMatrix",$.normalMatrix),ye.setValue(G,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Ge=q.uniformsGroups;for(let un=0,zi=Ge.length;un<zi;un++){let Rp=Ge[un];Mt.update(Rp,Pn),Mt.bind(Rp,Pn)}}return Pn}function Cx(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Rx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,z,Z){let q=Wt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Wt.get(R.texture).__webglTexture=z,Wt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let Z=Wt.get(R);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,Z=0){H=R,W=z,F=Z;let q=null,$=!1,xt=!1;if(R){let vt=Wt.get(R);if(vt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(G.FRAMEBUFFER,vt.__webglFramebuffer),it.copy(R.viewport),ht.copy(R.scissor),Et=R.scissorTest,ut.viewport(it),ut.scissor(ht),ut.setScissorTest(Et),V=-1;return}else if(vt.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(vt.__hasExternalTextures)jt.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Kt=R.depthTexture;if(vt.__boundDepthTexture!==Kt){if(Kt!==null&&Wt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}let At=R.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let Gt=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?q=Gt[z][Z]:q=Gt[z],$=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?q=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[Z]:q=Gt,it.copy(R.viewport),ht.copy(R.scissor),Et=R.scissorTest}else it.copy(Ht).multiplyScalar(yt).round(),ht.copy(ce).multiplyScalar(yt).round(),Et=_e;if(Z!==0&&(q=P),ut.bindFramebuffer(G.FRAMEBUFFER,q)&&ut.drawBuffers(R,q),ut.viewport(it),ut.scissor(ht),ut.setScissorTest(Et),$){let vt=Wt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,Z)}else if(xt){let vt=z;for(let At=0;At<R.textures.length;At++){let Gt=Wt.get(R.textures[At]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+At,Gt.__webglTexture,Z,vt)}}else if(R!==null&&Z!==0){let vt=Wt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vt.__webglTexture,Z)}V=-1};function Cp(R){let z=Wt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Ie.textureFormatReadable(R.format),z.__typeReadable=Ie.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,Z,q,$,xt,Lt,vt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let Gt=ut.getBoundFramebuffer(G.READ_FRAMEBUFFER);ut.bindFramebuffer(G.READ_FRAMEBUFFER,At);try{let Kt=R.textures[vt],xe=Kt.format,Ut=Kt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);let pe=Cp(Kt);if(pe.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-q&&Z>=0&&Z<=R.height-$&&G.readPixels(z,Z,q,$,lt.convert(xe),lt.convert(Ut),xt)}finally{ut.bindFramebuffer(G.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,z,Z,q,$,xt,Lt,vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(z>=0&&z<=R.width-q&&Z>=0&&Z<=R.height-$){let Gt=ut.getBoundFramebuffer(G.READ_FRAMEBUFFER);ut.bindFramebuffer(G.READ_FRAMEBUFFER,At);let Kt=R.textures[vt],xe=Kt.format,Ut=Kt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);let pe=Cp(Kt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,tn),G.bufferData(G.PIXEL_PACK_BUFFER,xt.byteLength,G.STREAM_READ),G.readPixels(z,Z,q,$,lt.convert(xe),lt.convert(Ut),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(G.READ_FRAMEBUFFER,Gt);let Oe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Gm(G,Oe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,tn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(tn),G.deleteSync(Oe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,Z=0){let q=Math.pow(2,-Z),$=Math.floor(R.image.width*q),xt=Math.floor(R.image.height*q),Lt=z!==null?z.x:0,vt=z!==null?z.y:0;jt.setTexture2D(R,0),ut.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Lt,vt,$,xt),ut.unbindTexture()},this.copyTextureToTexture=function(R,z,Z=null,q=null,$=0,xt=0){let Lt,vt,At,Gt,Kt,xe,Ut,pe,tn,Oe=R.isCompressedTexture?R.mipmaps[xt]:R.image;if(Z!==null)Lt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,Kt=Z.min.y,xe=Z.isBox3?Z.min.z:0;else{let ye=Math.pow(2,-$);Lt=Math.floor(R.width*ye),vt=Math.floor(R.height*ye),R.isDataArrayTexture?At=Oe.depth:R.isData3DTexture?At=Math.floor(Oe.depth*ye):At=1,Gt=0,Kt=0,xe=0}q!==null?(Ut=q.x,pe=q.y,tn=q.z):(Ut=0,pe=0,tn=0);let Le=lt.convert(z.format),Rn=lt.convert(z.type),Dt;z.isData3DTexture?(jt.setTexture3D(z,0),Dt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(jt.setTexture2DArray(z,0),Dt=G.TEXTURE_2D_ARRAY):(jt.setTexture2D(z,0),Dt=G.TEXTURE_2D),ut.activeTexture(G.TEXTURE0),ut.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),ut.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ut.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let kn=ut.getParameter(G.UNPACK_ROW_LENGTH),we=ut.getParameter(G.UNPACK_IMAGE_HEIGHT),tr=ut.getParameter(G.UNPACK_SKIP_PIXELS),Pn=ut.getParameter(G.UNPACK_SKIP_ROWS),ul=ut.getParameter(G.UNPACK_SKIP_IMAGES);ut.pixelStorei(G.UNPACK_ROW_LENGTH,Oe.width),ut.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Oe.height),ut.pixelStorei(G.UNPACK_SKIP_PIXELS,Gt),ut.pixelStorei(G.UNPACK_SKIP_ROWS,Kt),ut.pixelStorei(G.UNPACK_SKIP_IMAGES,xe);let Es=R.isDataArrayTexture||R.isData3DTexture,er=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let ye=Wt.get(R),mn=Wt.get(z),Mi=Wt.get(ye.__renderTarget),Ge=Wt.get(mn.__renderTarget);ut.bindFramebuffer(G.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let un=0;un<At;un++)Es&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,$,xe+un),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(z).__webglTexture,xt,tn+un)),G.blitFramebuffer(Gt,Kt,Gt+Lt,Kt+vt,Ut,pe,Ut+Lt,pe+vt,G.DEPTH_BUFFER_BIT,G.NEAREST);ut.bindFramebuffer(G.READ_FRAMEBUFFER,null),ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Wt.has(R)){let ye=Wt.get(R),mn=Wt.get(z);ut.bindFramebuffer(G.READ_FRAMEBUFFER,U),ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let Mi=0;Mi<At;Mi++)Es?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ye.__webglTexture,$,xe+Mi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,$),er?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mn.__webglTexture,xt,tn+Mi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mn.__webglTexture,xt),$!==0?G.blitFramebuffer(Gt,Kt,Gt+Lt,Kt+vt,Ut,pe,Ut+Lt,pe+vt,G.COLOR_BUFFER_BIT,G.NEAREST):er?G.copyTexSubImage3D(Dt,xt,Ut,pe,tn+Mi,Gt,Kt,Lt,vt):G.copyTexSubImage2D(Dt,xt,Ut,pe,Gt,Kt,Lt,vt);ut.bindFramebuffer(G.READ_FRAMEBUFFER,null),ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else er?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Dt,xt,Ut,pe,tn,Lt,vt,At,Le,Rn,Oe.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Dt,xt,Ut,pe,tn,Oe.width,Oe.height,At,Le,Oe.data):G.texSubImage3D(Dt,xt,Ut,pe,tn,Lt,vt,At,Le,Rn,Oe):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xt,Ut,pe,Lt,vt,Le,Rn,Oe.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xt,Ut,pe,Oe.width,Oe.height,Le,Oe.data):G.texSubImage2D(G.TEXTURE_2D,xt,Ut,pe,Lt,vt,Le,Rn,Oe);ut.pixelStorei(G.UNPACK_ROW_LENGTH,kn),ut.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we),ut.pixelStorei(G.UNPACK_SKIP_PIXELS,tr),ut.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),ut.pixelStorei(G.UNPACK_SKIP_IMAGES,ul),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Dt),ut.unbindTexture()},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){W=0,F=0,H=null,ut.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var R0=[[52.37667,4.89757,"Haringpakkerssteeg","","\u201CHerring Packers\u2019 Alley\u201D, about 3.5 m wide."],[52.3789,4.9003,"Amsterdam Centraal","1889","Pierre Cuypers\u2019 neo-Renaissance station, built on artificial islands and thousands of timber piles."],[52.3764,4.901,"Basilica of St Nicholas","1887","The main Catholic church of the old centre, dedicated to the patron saint of sailors and of Amsterdam."],[52.3761,4.9028,"Schreierstoren","c. 1487","A surviving tower of the medieval city wall. Henry Hudson sailed from here in 1609."],[52.3743,4.8982,"Oude Kerk","1306","Amsterdam\u2019s oldest building. Rembrandt\u2019s wife Saskia is buried inside."],[52.3727,4.9004,"De Waag","1488","Once a city gate, later a weigh house. Rembrandt\u2019s Anatomy Lesson of Dr Tulp was commissioned by the surgeons\u2019 guild that met here."],[52.3732,4.8914,"Royal Palace","1655","Jacob van Campen\u2019s town hall for the richest city in Europe. It stands on 13,659 wooden piles."],[52.374,4.8916,"Nieuwe Kerk","15th century","The \u201Cnew\u201D church, only about 600 years old. Dutch monarchs are inaugurated here."],[52.3728,4.8937,"National Monument","1956","A 22 m pillar by J.J.P. Oud, the focus of Remembrance Day on 4 May."],[52.3751,4.8964,"Beurs van Berlage","1903","H.P. Berlage\u2019s plain brick stock exchange, a starting point for modern Dutch architecture."],[52.3745,4.884,"Westerkerk","1631","Hendrick de Keyser\u2019s church has the tallest church tower in Amsterdam, about 87 m. Rembrandt was buried here in 1669."],[52.3752,4.884,"Anne Frank House","1635","Anne Frank and seven others hid in the back annexe from 1942 until 1944. It has been a museum since 1960."],[52.3795,4.8862,"Noorderkerk","1623","Built for the Jordaan\u2019s working families on a Greek-cross plan, so everyone sat close to the pulpit."],[52.378,4.8936,"Ronde Lutherse Kerk","1671","A round Lutheran church with a copper dome, now used as a concert and event space."],[52.3735,4.89,"Magna Plaza","1899","The former main post office, so ornate that locals mocked its style as \u201Cpost-office Gothic\u201D."],[52.3694,4.89,"Begijnhof","14th century","A hidden courtyard of almshouses. One of the city\u2019s two surviving wooden-fronted houses is here."],[52.3669,4.8932,"Munttoren","1620","The remains of a medieval gate, topped with a spire by Hendrick de Keyser. Coins were minted here in the 1670s."],[52.3668,4.8914,"Bloemenmarkt","1862","The flower market on the Singel, on what were originally flower sellers\u2019 barges."],[52.3663,4.8947,"Tuschinski Theatre","1921","A wildly decorated Art Deco cinema created by Abraham Tuschinski."],[52.366,4.8966,"Rembrandtplein","","Formerly the butter market. The Rembrandt statue is the oldest standing statue in the city."],[52.3694,4.9012,"Rembrandt House","1606","Rembrandt lived and worked here from 1639 until his bankruptcy forced him out in 1658."],[52.37,4.9004,"Zuiderkerk","1611","The first church in Amsterdam built specifically for Protestant worship."],[52.3721,4.9049,"Montelbaanstoren","1516","A defensive tower on the Oudeschans that Rembrandt sketched. Its decorative top was added in 1606."],[52.3675,4.9013,"Stopera","1986","City hall and opera house in one building, fiercely protested when it was planned."],[52.3672,4.9055,"Portuguese Synagogue","1675","Still lit by candles in its huge brass chandeliers. It has no electric lighting in the main hall."],[52.3653,4.9024,"Amstelhof","1683","Built as a home for elderly women, and a museum since 2009."],[52.3636,4.9024,"Magere Brug","1934","The \u201CSkinny Bridge\u201D, a wooden drawbridge. There has been a bridge on this spot since the 17th century."],[52.3624,4.904,"Royal Theatre Carr\xE9","1887","Built as a permanent home for Oscar Carr\xE9\u2019s circus."],[52.36,4.8852,"Rijksmuseum","1885","The national museum, also by Pierre Cuypers. Home of The Night Watch."],[52.3584,4.8811,"Van Gogh Museum","1973","The world\u2019s largest Van Gogh collection, in a building designed by Gerrit Rietveld."],[52.358,4.8798,"Stedelijk Museum","1895","Modern art and design. The white 2012 extension is nicknamed \u201Cthe bathtub\u201D."],[52.3563,4.8791,"Concertgebouw","1888","Its Main Hall is famed for having some of the finest acoustics in the world."],[52.358,4.8686,"Vondelpark","1865","The city\u2019s best-known park, named after the poet Joost van den Vondel."],[52.3642,4.8823,"Leidseplein theatre","1894","The city theatre, now ITA, on the square where the road from Leiden arrived."],[52.3622,4.8839,"Paradiso","1968","A former church turned legendary music venue."],[52.3738,4.9123,"NEMO Science Museum","1997","Renzo Piano\u2019s green ship\u2019s bow rises above the road tunnel under the IJ. The roof is a public square."],[52.3717,4.9149,"National Maritime Museum","1656","The former naval storehouse of the Admiralty of Amsterdam."],[52.3754,4.9042,"Scheepvaarthuis","1916","Built for shipping companies, and the first great building of the Amsterdam School. Now a hotel."],[52.3843,4.9012,"EYE Filmmuseum","2012","The angular white film museum across the IJ, by Delugan Meissl."],[52.3838,4.902,"A\u2019DAM Toren","1971","Shell\u2019s former office tower. Today it has a swing over the edge of the roof."],[52.3781,4.9133,"Muziekgebouw","2005","A glass concert hall for contemporary music on the edge of the IJ."],[52.366,4.9165,"Artis","1838","The oldest zoo in the Netherlands."],[52.3667,4.9264,"De Gooyer windmill","1725","One of the tallest wooden windmills in the country. There is a brewery next door."],[52.3847,4.8829,"Haarlemmerpoort","1840","A neoclassical city gate, built for the entry of King Willem II."]];var P0=`
precision highp float;
uniform float uTime,uNight,uFog,uClip,uClipOn,uShOn,uWet;
uniform vec3 uSun,uSunCol,uSky,uHor,uAmb,uEye;
uniform sampler2D tLight; uniform sampler2D tShadow; uniform mat4 uShM;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 skyc(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uSky,pow(clamp(y*1.6,0.,1.),.55));float s=max(dot(d,uSun),0.);c+=uSunCol*(pow(s,350.)*2.5+pow(s,10.)*.16)*step(-.06,uSun.y);return c;}
vec2 lightAt(vec3 w){return texture2D(tLight,(vec2(w.x+LOX,-w.z+LOY))/vec2(LSX,LSY)).rg;}
float unpk(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}
float shadow(vec3 w,vec3 n){ if(uShOn<.5)return 1.; vec4 p=uShM*vec4(w+n*.12,1.);vec3 q=p.xyz*.5+.5; vec2 e=abs(q.xy-.5)*2.;float ed=max(e.x,e.y); if(ed>.98||q.z>1.)return 1.;
 float s=0.;vec2 o=vec2(1./SHR);vec2 r=vec2(h1(gl_FragCoord.xy),h1(gl_FragCoord.yx+3.))-.5;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=step(q.z-.0009,unpk(texture2D(tShadow,q.xy+(vec2(i,j)+r)*o*1.1)));
 return mix(s/9.,1.,smoothstep(.8,.98,ed));}
vec3 fogit(vec3 c,vec3 w){float d=distance(w,uEye);float x=d*uFog;float f=1.-exp(-pow(x,3.2)-.13*x);vec3 v=normalize(w-uEye);v.y=max(v.y,.0);return mix(c,mix(uHor,skyc(normalize(v+vec3(0,.02,0))),.35),f);}
vec3 shade(vec3 alb,vec3 n,vec3 w,float ao,float lamp){float d=max(dot(n,uSun),0.)*step(0.,uSun.y);float sh=d>0.?shadow(w,n):0.;
 vec3 amb=uAmb*(.62+.38*n.y)*ao; vec3 bounce=uSunCol*.10*ao*(1.-uNight)*max(uSun.y,0.);
 return alb*(uSunCol*d*sh+amb+bounce+vec3(1.,.62,.28)*lamp*uNight*.95);}
vec3 tone(vec3 c){c=max(c,0.)*.58;c=c*(2.2*c+.05)/(c*(2.1*c+.55)+.12);return pow(clamp(c,0.,1.),vec3(1./2.2));}
void clipit(vec3 w){if(uClipOn>.5&&w.y<uClip)discard;}
`,I0="vec4 pk(float d){vec4 e=vec4(1.,255.,65025.,16581375.)*d;e=fract(e);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);return e;}",L0=`
attribute vec4 aP;attribute vec4 aU;attribute vec4 aM;varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;
void main(){vH=aM.zw;vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vU=aU*.01;vU.z-=5.;vK=vec3(aP.w,aM.xy);gl_Position=projectionMatrix*viewMatrix*w;}`,D0=`
varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;
float box(vec2 p,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,p)-smoothstep(b-w,b+w,p);return s.x*s.y;}
vec3 brickc(float s,float era){float r=h1(vec2(s,3.7)),k=h1(vec2(s,9.1));vec3 c;
 if(era>1965.){c=r<.35?vec3(.42,.27,.2):r<.6?vec3(.55,.5,.44):r<.8?vec3(.33,.31,.3):vec3(.56,.42,.3);}
 else if(era>1880.){c=r<.5?vec3(.36,.19,.14):r<.8?vec3(.43,.25,.17):vec3(.5,.36,.24);}
 else{c=r<.34?vec3(.28,.17,.135):r<.58?vec3(.19,.155,.145):r<.74?vec3(.36,.2,.15):r<.86?vec3(.62,.58,.5):vec3(.42,.31,.24);}
 if(era<1915.)c*=vec3(.90,.80,.78);return c*(.82+.36*k);}
vec3 dec(float v){v=floor(v+.5);vec3 q=vec3(floor(v/2048.)/31.,mod(floor(v/32.),64.)/63.,mod(v,32.)/31.);return q*q;}
void main(){clipit(vW);
 if(vK.x<21.5&&vH.y>.5&&vU.z<3.3&&abs(vU.x-vH.x/255.*vU.y)<vH.y*.05)discard;
 vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;
 float kind=floor(vK.x+.5);float seed=floor(vK.y+.5),era=1500.+vK.z*2.;vec2 L2=lightAt(vW+n*1.2);
 float ao=mix(L2.r,1.,clamp(vU.z/20.,0.,1.));float lamp=L2.g*exp(-max(vU.z-3.5,0.)*.28);
 if(kind>4.5&&kind<5.5)kind=1.;
 vec3 alb;vec3 em=vec3(0.);float gl=0.;
 if(kind>21.5){ /* measured fronts: 22 wall, 23 window or door, 24 painted or stone */
  float u=vU.x,v=vU.z;
  if(kind<22.5){alb=dec(vU.y*100.);float lum=dot(alb,vec3(.33));vec2 bw=fwidth(vec2(u,v))+1e-4;float fa=1.-smoothstep(.007,.03,max(bw.x,bw.y));vec2 bq=vec2(u/.21,v/.06);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=fract(bq);float mort=1.-(smoothstep(0.,.07,bf.x)*smoothstep(0.,.2,bf.y));float br=1.-smoothstep(.30,.42,lum);
   alb*=mix(1.,.80+.40*mix(.5,h1(floor(bq)+seed),fa),br);alb=mix(alb,alb*.55+vec3(.13,.12,.105),mort*fa*.55*br);alb*=.86+.24*fbm(vec2(u*.4+seed,v*.22));
   if(vH.x>2.5&&vH.x<3.5){alb=dec(vU.y*100.)*(.88+.2*fbm(vec2(u*.5+seed,v*.4)));em+=uNight*alb*vec3(1.25,.80,.30)*(.20+.80*exp(-max(v,0.)*.10));}
   else if(vH.x>1.5){vec2 sq=vec2(u/1.15+.5*mod(floor(v/.55),2.),v/.55),sf=fract(sq);alb=dec(vU.y*100.)*(.88+.24*mix(.5,h1(floor(sq)+seed),smoothstep(.25,.03,bw.x)))*mix(1.,.72,(1.-smoothstep(0.,.02,sf.x)*smoothstep(0.,.04,sf.y))*smoothstep(.14,.02,bw.x))*(.80+.36*fbm(vec2(u*.35+seed,v*.16)));if(vH.x>4.5)em+=uNight*alb*vec3(1.5,.90,.32)*(.13+.95*exp(-fract((v-.7)/4.4)*2.6));else if(vH.x>3.5)em+=uNight*alb*vec3(1.05,.66,.40)*(.26+.85*exp(-max(v,0.)*.11));}
   else if(vH.x>.5){float b=max(vU.w,1.);float x=abs(fract(u/b-.5+.5)-.5);x=(.5-x)*b;float on=step(b*.5,u)*step(u,b*4.5);float z1=max(v-4.55,0.);float c1=step(4.5,v)*on*(1.-smoothstep(.50+z1*.055,.85+z1*.075,x))*(1.15*exp(-z1*.34)+.20);float z2=max(3.7-v,0.);float c2=step(v,3.7)*step(.9,v)*on*(1.-smoothstep(.35+z2*.12,.75+z2*.22,x))*exp(-z2*.55);em+=uNight*(vec3(.012,.95,.11)*c1*(.10+alb*3.9)+vec3(.12,.62,.50)*c2*(.4+alb*2.));}}
  else if(kind<23.5){vec2 sz=vec2(vU.y,vU.w),p=vec2(u,v);float ty=floor(vK.z+.5);vec2 w=fwidth(p)+1e-4;vec3 fc=dec(floor(vH.x+.5)+floor(vH.y+.5)*256.);float det=1.-smoothstep(.04,.16,max(w.x,w.y));
   if(ty>7.5&&ty<8.5){float ar=sz.x*.5,yy=p.y-(sz.y-ar);if(yy>0.&&length(vec2(p.x-ar,yy))>ar)discard;}else if(ty>8.5&&length(p-sz*.5)>sz.x*.5)discard;
   float fw=ty<1.5?.085:ty<2.5?.055:.10;vec2 e=min(p,sz-p);float fr=1.-smoothstep(fw,fw+max(w.x,w.y),min(e.x,e.y));if(ty>7.5){float ar=sz.x*.5,yy=p.y-(sz.y-ar),rd=ty>8.5?length(p-sz*.5):yy>0.?length(vec2(p.x-ar,yy)):abs(p.x-ar);fr=smoothstep(ar-fw-max(w.x,w.y),ar-fw,rd);if(ty<8.5)fr=max(fr,1.-smoothstep(fw,fw+w.y,p.y));}float ba=0.;vec2 q=p/sz;
   if(ty<.5){ba=max(ba,1.-smoothstep(.035,.035+w.y,abs(p.y-sz.y*.62)));if(sz.x>.95)ba=max(ba,1.-smoothstep(.022,.022+w.x,abs(p.x-sz.x*.5)));}
   else if(ty<1.5){ba=1.-smoothstep(.03,.03+w.x,abs(p.x-sz.x*.5));}
   else if(ty<2.5){ba=1.-smoothstep(.03,.03+w.y,abs(p.y-sz.y*.80));}
   else if(ty>7.5){ba=max(1.-smoothstep(.028,.028+w.x,abs(p.x-sz.x*.5)),1.-smoothstep(.035,.035+w.y,abs(p.y-(ty>8.5?sz.y*.5:sz.y-sz.x*.5))));}
   else if(ty>4.5){ba=max(1.-smoothstep(.05,.05+w.x,abs(abs(p.x-sz.x*.5)-sz.x*.17)),1.-smoothstep(.04,.04+w.y,abs(p.y-sz.y*.66)));}
   else if(ty>3.5&&ty<4.5){vec2 g=abs(fract(p/vec2(sz.x/3.,sz.y/3.))-.5)*vec2(sz.x,sz.y)/3.;ba=1.-smoothstep(.02,.02+max(w.x,w.y),min(sz.x/6.-g.x,sz.y/6.-g.y));}
   if(ty>5.5&&ty<7.5){vec2 g2=p/vec2(max(sz.x/2.,.4),.62);vec2 gf=abs(fract(g2)-.5);float ld=1.-smoothstep(.0,.05+max(w.x,w.y)*1.6,.5-max(gf.x,gf.y));float dia=1.-smoothstep(.02,.06+max(w.x,w.y),abs(abs(fract(p.x/sz.x)-.5)*1.5+abs(fract(p.y/1.24)-.5)-.36));float rr=h1(floor(g2)+seed);vec3 gc=ty>6.5?vec3(.20,.11,.05):mix(vec3(.34,.24,.09),vec3(.20,.25,.20),step(.72,rr));float on=clamp(fr+max(ld,dia*.8)*det,0.,1.);alb=mix(gc,fc*mix(1.,.6,ty-6.),on);gl=(1.-on)*.45;em+=uNight*(1.-on)*(ty>6.5?vec3(1.15,.62,.20)*(.55+.6*rr):mix(vec3(1.05,.62,.15),vec3(.75,.55,.25),step(.72,rr))*(.7+.4*rr));}
   else if(ty>2.5&&ty<3.5){float dr=step(p.y,2.12);float gz=dr*step(1.05,p.y)*step(.22,p.x)*step(p.x,sz.x-.22)*step(p.y,1.92)+(1.-dr)*step(2.24,p.y)*step(fw,p.x)*step(p.x,sz.x-fw)*step(p.y,sz.y-fw);float pn=dr*step(.2,p.y)*step(p.y,.9)*step(.22,p.x)*step(p.x,sz.x-.22);alb=fc*(1.-.22*pn);alb=mix(alb,vec3(.03,.035,.04),gz);gl=gz;em+=gz*uNight*vec3(1.,.68,.34)*.45;}
   else{float on=clamp(fr+ba,0.,1.);float g=1.-on;float r=h1(vec2(seed,floor(vW.x*.6)+floor(vW.z*.6)*7.+floor(vW.y*.4)*3.));float shade0=.55+.45*smoothstep(0.,.22,sz.y-p.y);vec3 gc=vec3(.03,.038,.045);if(ty<1.5){float cu=step(.42,r)*step(.55-.25*r,abs(q.x-.5)*2.);gc=mix(gc,vec3(.42,.40,.36),cu*.6);}else if(ty<2.5){gc=mix(vec3(.05,.045,.04),vec3(.20,.155,.105)*(.35+1.1*ns(vec2(u*5.+seed,v*4.))),(1.-smoothstep(sz.y*.35,sz.y*.62,p.y))*.6);}
    alb=mix(gc,fc,on*mix(.6,1.,det))*mix(1.,shade0,.8);gl=g;float lit=ty>1.5&&ty<7.5?1.:step(.5,h1(vec2(r,3.)));em+=g*uNight*lit*mix(vec3(1.,.58,.25),vec3(1.,.8,.52),r)*(ty>1.5?.62:.5);}
   if(ty>3.5&&ty<4.5)em*=1.5;}
  else{alb=dec(vU.y*100.);if(floor(vK.z+.5)==1.){float s=step(.5,fract(u/.36));alb=mix(vec3(.03,.16,.07),vec3(.68,.68,.62),s);em+=alb*uNight*vec3(.05,.34,.10);}else alb*=.9+.16*ns(vW.xz*3.+vW.y*2.);{float md=floor(vK.z+.5);if(md==2.)em+=uNight*alb*vec3(.05,.55,.12);else if(md==3.)em+=uNight*vec3(1.7,1.0,.36);else if(md==4.)em+=uNight*alb*vec3(1.25,.80,.30)*(.20+.80*exp(-max(v,0.)*.10));else if(md==6.)em+=uNight*alb*vec3(1.05,.66,.40)*(.26+.85*exp(-max(v,0.)*.11));else if(md==5.)em+=uNight*vec3(.75,.42,.10);else if(md==7.)em+=uNight*alb*vec3(1.5,.90,.32)*(.22+.72*exp(-fract((v-.7)/4.4)*2.6));else if(md==8.)em+=uNight*alb*vec3(1.,.8,.5)*.7;else if(md==9.)em+=uNight*vec3(1.3,.55,.16);}}
 }else if(kind>5.5&&kind<12.5){
  float u=vU.x,L=max(vU.y,.1),v=vU.z,H=max(vU.w,3.);vec2 w=fwidth(vec2(u,v))+.004;float fa=1.-smoothstep(.007,.03,max(w.x,w.y));vec3 trim=vec3(.60,.55,.46);
  vec2 bq=vec2(u/.215,v/.062);bq.x+=.5*mod(floor(bq.y),2.);float bid=mix(.5,h1(floor(bq)+seed),fa);vec2 bf=fract(bq);float mort=(1.-smoothstep(0.,.07,bf.x)*smoothstep(0.,.2,bf.y))*fa;
  float wt=0.,fr=0.,arch=0.;float grime=.86+.24*fbm(vec2(u*.3+seed,v*.2));
  if(kind<6.5||kind<9.5&&kind>8.5||kind<7.5){vec3 bc=kind<6.5?(h1(vec2(seed,3.))<.6?vec3(.34,.20,.15):vec3(.40,.27,.18)):kind<7.5?vec3(.37,.165,.115):vec3(.40,.22,.15);alb=mix(bc*(.84+.32*bid),vec3(.42,.38,.33),mort*.5);}
  else if(kind<8.5){alb=vec3(.50,.455,.385);vec2 q=vec2(u/1.3+.5*mod(floor(v/.62),2.),v/.62);vec2 f=fract(q);alb*=(.9+.2*mix(.5,h1(floor(q)),smoothstep(.2,.02,w.x)))*mix(1.,.8,(1.-smoothstep(0.,.03,f.x)*smoothstep(0.,.05,f.y))*smoothstep(.12,.02,w.x));}
  else if(kind<10.5){alb=vec3(.70,.71,.72);vec2 q=vec2(u+v*.6,u-v*.6)/2.6;vec2 f=abs(fract(q)-.5);float s=smoothstep(.47,.49,max(f.x,f.y))*smoothstep(.5,.05,w.x);alb*=(1.-.28*s)*(.95+.1*h1(floor(q)));}
  else if(kind<11.5){alb=vec3(.20,.36,.31)*(.85+.3*h1(vec2(floor(u/.9),floor(v/2.4))));float f=fract(u/.9);alb*=1.-.35*(1.-smoothstep(0.,.07,f))*smoothstep(.4,.05,w.x);}
  else alb=vec3(.20,.22,.24);
  float gh=0.,bay=4.4,fh=H,ww=1.05,y0=3.,y1=H*.76,ah=1.6,tall=step(24.,H)*step(L,16.);bool win=v>0.&&L>2.4;
  if(kind<6.5){bay=mix(4.7,3.9,tall);if(tall>.5){fh=9.5;y0=3.2;y1=6.;ww=.72;ah=1.1;if(v>H-2.)win=false;}}
  else if(kind<7.5){bay=3.3;fh=5.1;y0=1.25;y1=3.3;ww=.78;ah=.85;float b1=fract(v/1.28);alb=mix(alb,trim,(1.-smoothstep(.10,.10+w.y,abs(b1-.5)*1.28))*.62*smoothstep(.6,.1,w.y));float b2=fract(v/fh);alb=mix(alb,trim,(1.-smoothstep(.055,.06+w.y/fh,b2))*.95);if(v>H-.4)win=false;}
  else if(kind<8.5){bay=4.2;fh=v<5.?5.:8.;float vv=v<5.?v:mod(v-5.,8.);gh=0.;y0=v<5.?1.4:1.1;y1=v<5.?3.3:4.5;ww=.72;ah=.0;v=v<5.?v:vv+5.*0.;float pi=abs(fract(u/ (L/max(1.,floor(L/bay+.4))))-.5);if(vU.z>5.)alb=mix(alb,alb*1.22,smoothstep(.40,.41,pi));alb=mix(alb,alb*1.2,step(fh-.7,v)*step(5.,vU.z));if(vU.z>H-.9)win=false;}
  else if(kind<9.5){bay=4.6;fh=4.4;y0=1.5;y1=3.1;ww=1.0;ah=0.;if(H<12.)bay=3.4;if(v>H-.6)win=false;alb=mix(alb,trim,(1.-smoothstep(.16,.16+w.y,abs(v-4.4)))*.6);}
  else if(kind<10.5){win=false;float band=smoothstep(3.0,3.05,v)*(1.-smoothstep(6.4,6.45,v));wt=band*step(6.,L);fr=wt*(1.-smoothstep(.05,.05+w.x,abs(fract(u/2.2)-.5)*2.2));wt-=fr;}
  else if(kind<11.5){win=false;float band=(1.-smoothstep(3.6,3.65,v))*step(.2,v);wt=band*step(5.,L);fr=wt*(1.-smoothstep(.05,.05+w.x,abs(fract(u/2.4)-.5)*2.4));wt-=fr;}
  else {win=false;vec2 q=vec2(u/1.5,v/3.4);vec2 f=fract(q);float g=smoothstep(.04,.04+w.x/1.5,f.x)*smoothstep(.22,.22+w.y/3.4,f.y);wt=mix(.74,g,smoothstep(.9,.2,w.x));}
  vec2 id=vec2(0.);
  if(win){float nc=max(1.,floor(L/bay+.4)),cw=L/nc,x=(fract(u/cw)-.5)*cw;id=vec2(floor(u/cw),kind<6.5&&tall<.5?0.:floor(vU.z/fh));float vv=(kind<6.5&&tall<.5)||(kind<8.5&&kind>7.5)?v:mod(v,fh);ww=min(ww,cw*.36);
   float k=clamp((vv-(y1))/max(ah,.01),0.,1.);float hw=ah>0.?(kind<6.5?ww*(1.-pow(k,1.7)):ww*sqrt(max(1.-k*k,0.))):ww;float top=y1+ah;float in_=smoothstep(y0-w.y,y0,vv)*(1.-smoothstep(top-w.y*.5,top+w.y*.5,vv))*(1.-smoothstep(hw-w.x*.5,hw+w.x*.5,abs(x)));
   float o2=smoothstep(y0-.2,y0-.2+w.y,vv)*(1.-smoothstep(top+.22,top+.22+w.y,vv))*(1.-smoothstep(hw+.2,hw+.2+w.x,abs(x)));float sm=smoothstep(.9,.15,w.x);alb=mix(alb,trim,(o2-in_*o2)*.85*mix(.5,1.,sm));
   float m1=1.-smoothstep(.045,.045+w.x,abs(abs(x)-(kind<6.5?ww*.34:kind<9.5&&kind>8.5?ww*.36:99.)));float m2=1.-smoothstep(.05,.05+w.x,abs(x)+(kind<8.5&&kind>6.5?0.:9.));float m3=1.-smoothstep(.04,.04+w.y,abs(fract(vv/(kind<6.5?1.25:1.1))-.5)*(kind<6.5?1.25:1.1));fr=in_*clamp(m1+m2+m3,0.,1.)*sm;wt=in_-fr;
   if(kind>8.5&&kind<9.5&&h1(id+seed)<.22){wt=0.;fr=0.;}}
  if(vU.z<.8&&kind<9.5)alb=mix(alb,vec3(.30,.29,.27),.8);
  if(kind<9.5)alb=mix(alb,trim,smoothstep(H-.55,H-.5,vU.z)*(1.-smoothstep(H,H+.05,vU.z))*.9);
  alb*=grime;alb=mix(alb,kind<8.5?vec3(.52,.49,.42):kind<9.5?vec3(.55,.53,.47):vec3(.12),clamp(fr,0.,1.));float gls=clamp(wt,0.,1.);alb=mix(alb,vec3(.03,.036,.045),gls);gl=gls;
  float r=h1(id+seed*1.3);vec3 gc=kind<6.5?mix(vec3(1.,.55,.22),vec3(.5,.6,1.),step(.5,h1(floor(vec2(u*1.6,v*.8))+seed)))*.38:vec3(1.,.74,.42)*(kind>11.5?step(.55,h1(floor(vec2(u/1.5,vU.z/3.4))+seed))*.8:step(.4,r)*.75);em+=gls*uNight*gc;
 }else if(kind<1.5){
  float u=vU.x,L=vU.y,v=vU.z,H=max(vU.w,2.);vec3 bc=brickc(seed,era);
  vec2 bw=fwidth(vec2(u,v));float fa=1.-smoothstep(.007,.03,max(bw.x,bw.y));
  vec2 bq=vec2(u/.215,v/.062);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=fract(bq);float mort=1.-(smoothstep(0.,.07,bf.x)*smoothstep(0.,.2,bf.y));
  alb=bc*(.86+.28*mix(.5,h1(floor(bq)+seed),fa));alb=mix(alb,vec3(.42,.39,.35)*(.5+bc),mort*fa*.55);
  alb*=.86+.24*fbm(vec2(u*.35+seed,v*.22));
  if(kind<.5&&v>0.){
   bool mod_=era>1955.;float gh=H>6.?(era<1955.?3.7:3.2):0.;float nf=max(1.,floor((H-gh-.35)/(mod_?2.8:3.05)));float fh=max((H-gh-.35)/nf,2.2);
   float cwT=mod_?2.6:1.75;float nc=max(1.,floor(L/cwT+.35));float cw=L/nc;vec2 c=vec2(u/cw,(v-gh)/fh);vec2 id=floor(c),f=fract(c);vec2 fw=fwidth(c)+.002;float det=1.-smoothstep(.25,.8,max(fw.x,fw.y));
   bool ground=gh>0.&&v<gh;
   vec3 white=vec3(.72,.70,.64);if(h1(vec2(seed,5.))<.18)white=vec3(.10,.16,.12);
   if(!ground&&v<H-.3&&L>1.1){
    float up=1.-.03*id.y;vec2 a=mod_?vec2(.13,.24):vec2(.5-.31,.17),b=mod_?vec2(.87,.80):vec2(.5+.31,.17+.66*up);
    float sill=box(f,vec2(a.x-.05,a.y-.05),vec2(b.x+.05,a.y),fw);float lint=mod_?0.:box(f,vec2(a.x-.03,b.y),vec2(b.x+.03,b.y+.055),fw);
    float o=box(f,a,b,fw);vec2 q=(f-a)/(b-a);vec2 qw=fw/(b-a);float fr=o-box(q,vec2(.09,.055),vec2(.91,.945),qw);
    float mu=mod_?1.-smoothstep(.025,.025+qw.x,abs(q.x-.5)):max(1.-smoothstep(.022,.022+qw.x,abs(q.x-.5)),1.-smoothstep(.02,.02+qw.y,abs(q.y-.62)));
    alb=mix(alb,vec3(.55,.52,.47),(sill*.8+lint*.45)*(.4+.6*det));float g=o*(1.-clamp(fr+mu*o,0.,1.));alb=mix(alb,white,clamp(fr+mu*o,0.,1.)*mix(.55,1.,det));gl=g;
    float r=h1(id+seed*1.7);float cur=step(.45,r)*step(abs(q.x-.5)*2.,1.)*step(.72-.3*r,abs(q.x-.5)*2.);
    vec3 gc=mix(vec3(.035,.045,.05),vec3(.4,.38,.34),cur*.6);alb=mix(alb,gc,g);
    float on=step(.62,h1(id*1.3+seed*.37+floor(uTime*.004)));em+=g*on*uNight*mix(vec3(1.,.62,.28),vec3(1.,.82,.56),r)*(.55+.4*r)*(1.-cur*.45);
   }else if(ground&&L>1.4){
    float ng=max(1.,floor(L/2.7+.4));float gw=L/ng;float x=u/gw;float gi=floor(x),gf=fract(x);float gy=v/gh;vec2 w2=vec2(fwidth(x),fwidth(gy))+.002;
    float dr=step(h1(vec2(gi,seed)),.36);float shop=vH.y<.5?step(.5,mod(floor(floor(vH.x+.5)/2.),2.)):0.;
    vec2 a=dr>.5?vec2(.28,.02):shop>.5?vec2(.08,.14):vec2(.24,.26),b=dr>.5?vec2(.72,.76):shop>.5?vec2(.92,.80):vec2(.76,.78);float o=box(vec2(gf,gy),a,b,w2);vec2 q=(vec2(gf,gy)-a)/(b-a);vec2 qw=w2/(b-a);
    float fr=o-box(q,vec2(.06,.04),vec2(.94,.96),qw);float bar=o*(1.-smoothstep(.015,.015+qw.y,abs(q.y-.78)));
    vec3 dc=h1(vec2(seed,31.))<.5?vec3(.04,.1,.07):h1(vec2(seed,33.))<.5?vec3(.25,.05,.04):vec3(.05,.07,.12);
    alb=mix(alb,vec3(.5,.47,.42),shop*box(vec2(.5,gy),vec2(0.,.86),vec2(1.,.97),w2)*.8);alb=mix(alb,vec3(.24,.23,.22),1.-smoothstep(.09,.095,gy));
    alb=mix(alb,white,clamp(fr+bar,0.,1.));float inn=o*(1.-clamp(fr+bar,0.,1.));float door=dr*step(q.y,.78);alb=mix(alb,mix(vec3(.04,.045,.05),dc,door),inn);gl=inn*(1.-door);
    em+=gl*uNight*step(.42,h1(vec2(gi+4.,seed)))*mix(vec3(1.,.7,.36),vec3(1.,.9,.72),shop)*(.45+.55*shop);
   }
   if(!mod_)alb=mix(alb,vec3(.66,.63,.56),smoothstep(H-.42,H-.4,v)*(1.-smoothstep(H-.02,H,v))*.85);
  }
 }else if(kind>19.5&&kind<20.5){ /* old house front */
  float u=vU.x,L=max(vU.y,.5),v=vU.z,H=max(vU.w,4.);vec3 bc=brickc(seed,era);float fl=vH.y<.5?floor(vH.x+.5):0.;bool stoop=mod(fl,2.)>.5,shop=mod(floor(fl/2.),2.)>.5;float right=mod(floor(fl/4.),2.),hue=floor(fl/16.);
  vec2 bw=fwidth(vec2(u,v))+1e-4;float fa=1.-smoothstep(.007,.03,max(bw.x,bw.y));vec2 bq=vec2(u/.2,v/.058);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=fract(bq);float mort=1.-(smoothstep(0.,.07,bf.x)*smoothstep(0.,.2,bf.y));
  if(h1(vec2(seed,51.))<.09)bc=mix(vec3(.60,.57,.50),vec3(.10,.11,.11),step(.5,h1(vec2(seed,52.))));
  alb=bc*(.86+.28*mix(.5,h1(floor(bq)+seed),fa));alb=mix(alb,vec3(.42,.39,.35)*(.5+bc),mort*fa*.5);alb*=.84+.26*fbm(vec2(u*.4+seed,v*.2));
  vec3 white=h1(vec2(seed,5.))<.78?vec3(.70,.68,.61):vec3(.42,.40,.33);vec3 door=h1(vec2(seed,31.))<.5?vec3(.03,.085,.055):h1(vec2(seed,33.))<.4?vec3(.20,.035,.03):h1(vec2(seed,34.))<.5?vec3(.035,.05,.09):vec3(.03,.03,.03);
  float n=clamp(floor(L/1.95+.5),2.,7.),cw=L/n,x=u/cw,ci=floor(x),cx=(fract(x)-.5)*cw,dc=right>.5?n-1.:0.;float sm=smoothstep(.55,.08,bw.x);
  float base=stoop?1.0:.12,gfh=shop?3.75:3.75;float rem=H-base-gfh-.45;float nf=max(0.,floor(rem/2.95+.25));float W=0.;for(int i=0;i<6;i++)if(float(i)<nf)W+=1.16-.12*float(i);
  float y0=base,fh=gfh,fi=0.;if(v>base+gfh){float y=base+gfh;fi=9.;for(int i=0;i<6;i++){if(float(i)>=nf)break;float h=rem*(1.16-.12*float(i))/max(W,.01);if(v<y+h){y0=y;fh=h;fi=float(i)+1.;break;}y+=h;}}
  float f=v-y0,hw=cw*.335,wt=0.,fr=0.;vec2 id=vec2(ci,fi);
  #define RG(a,b,q,w) (smoothstep(a-w*.5,a+w*.5,q)*(1.-smoothstep(b-w*.5,b+w*.5,q)))
  if(v>0.&&fi<8.5&&!(shop&&fi<.5)){
   if(fi<.5&&ci==dc){float d=RG(-hw*.92,hw*.92,cx,bw.x)*RG(0.,3.05,f,bw.y),in_=RG(-hw*.92+.11,hw*.92-.11,cx,bw.x)*RG(0.,2.94,f,bw.y);alb=mix(alb,white,d*(1.-in_));float tr=RG(2.28,2.9,f,bw.y)*in_;float leaf=in_*(1.-RG(2.18,3.,f,bw.y));alb=mix(alb,white,in_*RG(2.18,2.28,f,bw.y));vec2 pq=vec2(abs(cx)/hw,fract(f/.95));alb=mix(alb,door*(1.-.35*RG(.2,.72,pq.x,.06)*RG(.12,.88,pq.y,.06)*sm),leaf);wt=tr;}
   else{float s0=.62,s1=fh-.62;if(fi<.5){s0=stoop?.55:.75;s1=3.05;}float o=RG(-hw,hw,cx,bw.x)*RG(s0,s1,f,bw.y),in_=RG(-hw+.085,hw-.085,cx,bw.x)*RG(s0+.085,s1-.085,f,bw.y);float sl=RG(-hw-.1,hw+.1,cx,bw.x)*RG(s0-.13,s0,f,bw.y);float li=RG(-hw-.06,hw+.06,cx,bw.x)*RG(s1,s1+.2,f,bw.y);alb=mix(alb,vec3(.50,.47,.41),sl*.9);alb=mix(alb,bc*1.35,li*.7*sm);alb=mix(alb,white,o*(1.-in_));
    float pn=era<1800.?3.:2.;float px_=abs(fract((cx+hw)/(2.*hw)*pn)-.0);px_=min(px_,1.-px_)*2.*hw/pn;float ph=(s1-s0)/(era<1800.?5.:3.);float py=fract((f-s0)/ph);py=min(py,1.-py)*ph;float mid=1.-smoothstep(.05,.05+bw.y,abs(f-mix(s0,s1,.5)));float mu=max(max(1.-smoothstep(.017,.017+bw.x,px_),1.-smoothstep(.017,.017+bw.y,py))*sm,mid);fr=in_*mu;wt=in_-fr;}
   if(stoop&&v<base&&ci!=dc){float o=RG(-hw*.9,hw*.9,cx,bw.x)*RG(.22,.86,v,bw.y),i2=RG(-hw*.9+.07,hw*.9-.07,cx,bw.x)*RG(.29,.79,v,bw.y);alb=mix(alb,white,o-i2*o);wt=i2;id.y=-1.;}
   if(v<(stoop?1.0:.45)&&wt<.01&&fr<.01)alb=mix(alb,vec3(.27,.27,.26),.82*(1.-step(.5,float(ci==dc&&fi<.5&&!stoop))));
  }else if(shop&&fi<.5&&v>0.){
   vec3 wd=hue<3.?vec3(.035,.07,.05):hue<5.?vec3(.05,.05,.055):hue<7.?vec3(.22,.05,.04):hue<9.?vec3(.05,.08,.16):hue<12.?vec3(.55,.52,.45):vec3(.25,.15,.08);float gw=(L-.36)/max(2.,floor(L/1.75+.5));float gx=(u-.18)/gw;float gi=floor(gx),gf=(fract(gx)-.5)*gw;float nn=max(2.,floor(L/1.75+.5));float dr=float(gi==(right>.5?nn-1.:0.));alb=wd*(.9+.2*ns(vec2(u*9.,v*2.)));
   float s0=mix(.62,.06,dr),in_=RG(-gw*.5+.07,gw*.5-.07,gf,bw.x)*RG(s0,2.72,v,bw.y)*RG(.18,L-.18,u,bw.x);float bar=1.-smoothstep(.03,.03+bw.y,abs(v-2.15));float dp=dr*(1.-RG(.75,2.6,v,bw.y));fr=0.;alb=mix(alb,wd*1.7+.03,in_*max(bar,dp));wt=in_*(1.-max(bar,dp));
   float fas=RG(2.86,3.42,v,bw.y);alb=mix(alb,wd*1.35+.02,fas);alb=mix(alb,white,RG(3.42,3.56,v,bw.y));if(v>3.56)alb=bc*.95;id=vec2(gi,-2.);em+=wt*uNight*mix(vec3(1.,.70,.38),vec3(1.,.92,.78),h1(vec2(seed,gi)))*(.75+.3*ns(vec2(u*5.,v*4.)))*step(.12,h1(vec2(seed,61.)));
  }
  alb=mix(alb,white,clamp(fr,0.,1.));gl=clamp(wt,0.,1.);float r=h1(id+seed*1.7);float cur=step(.4,r)*step(.62+.3*r,abs(cx)/hw)*step(.5,fi+.0);if(shop&&fi<.5){float sh_=floor(v/.42),it=h1(vec2(floor(u/.17)+sh_*7.,sh_+seed));vec3 g=mix(vec3(.045,.042,.04),mix(vec3(.24,.17,.10),vec3(.20,.21,.20),it),step(.42,it)*(1.-smoothstep(.20+.18*it,.22+.18*it,fract(v/.42)))*(1.-smoothstep(1.7,1.8,v))*.6);g=mix(vec3(.07,.062,.055),g,smoothstep(.10,.02,bw.x));alb=mix(alb,g,gl);}
  else{alb=mix(alb,mix(vec3(.03,.04,.045),vec3(.42,.40,.35),cur*.7),gl);float on=step(.6,h1(id*1.3+seed*.37+floor(uTime*.004)));em+=gl*on*uNight*mix(vec3(1.,.62,.28),vec3(1.,.82,.56),r)*(.55+.4*r)*(1.-cur*.45);}
 }else if(kind>3.5&&kind<4.5){ /* gable */
  float u=vU.x,v=vU.z,H=vU.w;vec3 bc=brickc(seed,era);if(h1(vec2(seed,51.))<.09)bc=mix(vec3(.60,.57,.50),vec3(.10,.11,.11),step(.5,h1(vec2(seed,52.))));vec2 bw=fwidth(vec2(u,v))+1e-4;float fa=1.-smoothstep(.007,.03,max(bw.x,bw.y));vec2 bq=vec2(u/.2,v/.058);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=fract(bq);float mort=1.-(smoothstep(0.,.07,bf.x)*smoothstep(0.,.2,bf.y));
  alb=bc*(.86+.28*mix(.5,h1(floor(bq)+seed),fa));alb=mix(alb,vec3(.42,.39,.35)*(.5+bc),mort*fa*.5);alb*=.84+.26*fbm(vec2(u*.4+seed,v*.2));
  if(mod(floor(vH.x+.5),2.)>.5){float x=abs(u-vU.y*.5),y=v-H;float o=(1.-smoothstep(.5,.5+bw.x,x))*smoothstep(.22,.22+bw.y,y)*(1.-smoothstep(1.62,1.62+bw.y,y)),i2=(1.-smoothstep(.41,.41+bw.x,x))*smoothstep(.31,.31+bw.y,y)*(1.-smoothstep(1.53,1.53+bw.y,y));alb=mix(alb,vec3(.68,.66,.59),o-o*i2);bool hat=h1(vec2(seed,71.))<.5;float mu=max(1.-smoothstep(.02,.02+bw.x,x),1.-smoothstep(.02,.02+bw.y,abs(y-.95)));alb=mix(alb,hat?vec3(.035,.09,.06)*(1.-.4*mu):mix(vec3(.03,.04,.045),vec3(.68,.66,.59),mu),i2);gl=hat?0.:i2*(1.-mu);em+=gl*uNight*step(.72,h1(vec2(seed,72.)))*vec3(1.,.68,.34)*.7;}
 }else if(kind>15.5&&kind<16.5){alb=(h1(vec2(seed,5.))<.78?vec3(.68,.66,.59):vec3(.44,.41,.34))*(.88+.2*ns(vW.xz*3.+vW.y));}
 else if(kind>16.5&&kind<17.5){alb=vec3(.045,.05,.045);}
 else if(kind>17.5&&kind<18.5){alb=vec3(.31,.32,.33)*(.8+.35*ns(vW.xz*2.3+vW.y*3.));}
 else if(kind>20.5){float hue=floor(vH.x/16.);vec3 a=hue<4.?vec3(.06,.18,.12):hue<7.?vec3(.33,.05,.05):hue<10.?vec3(.07,.11,.26):hue<13.?vec3(.55,.50,.40):vec3(.05,.05,.055);float s=step(.5,fract(vU.x/.5));alb=mod(hue,2.)<.5?mix(a,vec3(.62,.60,.54),s*smoothstep(.4,.05,fwidth(vU.x))):a;em+=a*uNight*.25;}
 else if(kind>14.5){alb=vec3(.70,.71,.72)*(.95+.1*h1(floor(vW.xz/2.6)));ao=1.;lamp=0.;}
 else if(kind>12.5){vec2 g=normalize(n.xz+1e-4);float ac=dot(vW.xz,vec2(-g.y,g.x)),dn=vW.y;float w=max(fwidth(ac),fwidth(dn));alb=kind<13.5?vec3(.135,.145,.165)*(.85+.3*mix(.5,h1(floor(vec2(ac/.3+.5*mod(floor(dn/.2),2.),dn/.2))),smoothstep(.12,.02,w))):vec3(.23,.42,.35)*(1.-.3*(1.-smoothstep(0.,.1,fract(ac/.7)))*smoothstep(.3,.05,w));alb*=.82+.34*fbm(vW.xz*.3+seed);ao=1.;lamp=0.;}
 else if(kind<2.5){alb=mix(vec3(.23,.23,.23),vec3(.36,.35,.33),h1(vec2(seed,2.)))*(.8+.35*fbm(vW.xz*.4));ao=1.;lamp=0.;}
 else{float r=h1(vec2(seed,8.));alb=r<.52?vec3(.36,.15,.09):r<.8?vec3(.17,.17,.18):vec3(.27,.13,.1);vec2 g=normalize(n.xz+1e-4);float dn=dot(vW.xz,g)/max(n.y,.2),ac=dot(vW.xz,vec2(-g.y,g.x));
  float w=max(fwidth(dn),fwidth(ac));float d=1.-smoothstep(.04,.16,w);alb*=1.-d*(.34*(1.-smoothstep(0.,.25,fract(dn/.32)))+.22*abs(fract(ac/.24)-.5));alb*=.8+.36*fbm(vW.xz*.7+seed);ao=1.;lamp=0.;}
 vec3 c=shade(alb,n,vW,ao,lamp)+em;
 if(gl>.01){vec3 r=reflect(-V,n);float fz=.10+.75*pow(1.-max(dot(n,V),0.),4.);r.y=abs(r.y)+.08;vec3 rc=skyc(normalize(r));rc*=mix(.35,1.,ao);c=mix(c,rc,fz*gl*(1.-uNight*.7));}
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,N0=`
attribute vec4 aP;varying vec3 vW;varying float vC;varying vec4 vS;uniform mat4 uRefM;
void main(){vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vC=aP.w;vS=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,U0=`
varying vec3 vW;varying float vC;varying vec4 vS;uniform sampler2D tRef;uniform float uRefOn;
float brick(vec2 p,vec2 s,float fa,out float id){vec2 q=p/s;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);id=mix(.5,h1(floor(q)),fa);return mix(1.,smoothstep(0.,.08,f.x)*smoothstep(0.,.16,f.y),fa);}
void main(){float c=floor(vC+.5);if(c>12.5&&c<13.5){float a=0.;}clipit(vW);
 vec3 V=normalize(uEye-vW);float px=max(length(dFdx(vW)),length(dFdy(vW)));float fa=1.-smoothstep(.006,.027,px);vec2 p=vW.xz;p=mat2(.8,.6,-.6,.8)*p;
 vec2 L2=lightAt(vW);float ao=L2.r,lamp=L2.g;vec3 n=vec3(0,1,0);vec3 alb;float id=.5,m=1.,alp=1.;
 if(c>7.5&&c<8.5){
  float d=distance(vW,uEye);float fd=1./(1.+d*.02);vec2 q=vW.xz;vec2 e=vec2(.18,0.);float t=uTime;
  #define WH(a) (fbm((a)*.55+vec2(t*.16,t*.11))*.6+fbm((a)*1.9-vec2(t*.25,-t*.2))*.25)
  float h0=WH(q);n=normalize(vec3((h0-WH(q+e.xy))*.75*fd,1.,(h0-WH(q+e.yx))*.75*fd));
  float fz=.035+.965*pow(1.-max(dot(n,V),0.),5.);vec3 r=reflect(-V,n);r.y=abs(r.y);vec3 rc=skyc(normalize(r))*mix(.55,1.,ao);
  if(uRefOn>.5){vec2 s=vS.xy/vS.w*.5+.5;s+=n.xz*.09;vec3 t3=texture2D(tRef,clamp(s,.002,.998)).rgb;t3=pow(t3,vec3(2.2))*.95;rc=mix(rc,t3,1.-smoothstep(200.,420.,d));}
  vec3 deep=vec3(.030,.046,.036)*(uAmb*1.6+uSunCol*.35);float sh=shadow(vW,vec3(0,1,0));
  vec3 col=mix(deep,rc,clamp(fz*1.15+.05,0.,1.));col+=uSunCol*pow(max(dot(r,uSun),0.),260.)*1.6*sh*step(0.,uSun.y);col+=vec3(1.,.6,.28)*lamp*uNight*.12;
  gl_FragColor=vec4(tone(fogit(col,vW)),1.);return;}
 if(c>8.5&&c<9.5){vec3 dn=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(dn,V)<0.)dn=-dn;n=dn;float al=dot(vW.xz,vec2(-n.z,n.x));m=brick(vec2(al,vW.y),vec2(.22,.065),fa,id);alb=vec3(.23,.17,.14)*(.75+.5*id)*(.55+.45*m);
  alb=mix(alb,vec3(.4,.39,.36),smoothstep(-.22,-.2,vW.y-1.)*0.);alb=mix(alb,vec3(.07,.10,.05),1.-smoothstep(-.35,.15,vW.y));ao*=.8;}
 else if(c>12.5&&c<13.5){vec3 dn=abs(cross(dFdx(vW),dFdy(vW)));float al=dn.x>dn.z?vW.z:vW.x;float w=fwidth(al)+1e-4;float f=abs(fract(al/.15)-.5)*.15,g=abs(fract(al/1.8)-.5)*1.8;
  float bar=1.-smoothstep(.011,.011+w,f),post=1.-smoothstep(.035,.035+w,g);alp=mix(max(bar,post),.24,smoothstep(.03,.09,w));if(alp<.12)discard;alb=vec3(.03,.045,.04);n=normalize(vec3(V.x,.5,V.z));}
 else if(c>13.5){vec3 dn=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(dn,V)<0.)dn=-dn;n=dn;alb=vec3(.34,.29,.25);}
 else if(c<.5){alb=vec3(.115,.115,.12)*(.85+.3*ns(p*.7))*(.92+.16*mix(.5,h1(floor(p*60.)),fa));}
 else if(c<1.5){m=brick(p,vec2(.2,.1),fa,id);alb=vec3(.27,.175,.145)*(.75+.5*id)*(.6+.4*m);}
 else if(c<2.5){vec2 s=vec2(.2,.066);m=brick(p,s,fa,id);alb=vec3(.31,.235,.20)*(.78+.44*id)*(.62+.38*m);}
 else if(c<3.5){alb=vec3(.33,.105,.075)*(.88+.24*ns(p*1.1));}
 else if(c<4.5){m=brick(p.yx,vec2(.2,.1),fa,id);alb=vec3(.21,.16,.145)*(.75+.5*id)*(.6+.4*m);}
 else if(c<5.5){alb=vec3(.2,.19,.18)*(.7+.6*ns(p*3.));}
 else if(c<6.5){float g=fbm(p*.35);alb=mix(vec3(.10,.165,.04),vec3(.19,.24,.07),g)*(.72+.5*mix(.5,ns(p*14.),fa));}
 else if(c<7.5){float g=fbm(p*.13);m=brick(p,vec2(.3,.3),fa,id);alb=mix(vec3(.27,.25,.22)*(.8+.35*id)*(.7+.3*m),vec3(.13,.18,.06),smoothstep(.52,.62,g));}
 else if(c<10.5){alb=vec3(.33,.28,.2)*(.75+.5*fbm(p*1.3));}
 else if(c<11.5){float s=fract(p.x/.16);alb=vec3(.27,.22,.17)*(.7+.4*h1(vec2(floor(p.x/.16),1.)))*mix(1.,smoothstep(0.,.1,s),fa);}
 else{alb=vec3(.075,.12,.03)*(.6+.8*fbm(p*1.6));}
 alb*=.9+.2*fbm(vW.xz*.11);
 gl_FragColor=vec4(tone(fogit(shade(alb,n,vW,ao,lamp),vW)),alp);}`,xh=`
attribute vec4 aI;attribute vec4 aJ;attribute vec3 color;varying vec3 vW,vN,vCo;varying float vG;uniform float uTime,uSway;uniform vec2 uHide;uniform float uZ;
void main(){float a=aJ.x;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));vec3 p=position*vec3(aJ.y,aJ.z,mix(aJ.y,aI.w,uZ));vec3 n=normal;p.xz=R*p.xz;n.xz=R*n.xz;
 vec3 w=aI.xyz+p;w.xz+=uSway*vec2(sin(uTime*1.1+aI.x+p.y*.3),cos(uTime*.9+aI.z))*.045*max(p.y-2.,0.)*.35;
 if(uHide.y>0.){float d=distance(aI.xz,cameraPosition.xz);if(d<uHide.x||d>uHide.y)w=vec3(0,-999.,0);}
 vW=w;vN=n;vCo=color;vG=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Vf=`
varying vec3 vW,vN,vCo;varying float vG;uniform float uKind;
void main(){clipit(vW);vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L2=lightAt(vW);vec3 a=vCo;float ao=mix(L2.r,1.,.55),lamp=L2.g;vec3 em=vec3(0.);
 if(uKind<.5){ /*tree*/ if(vCo.g>vCo.r*1.05){float t=floor(vG*4.);a*=.72*(t<1.?vec3(.95,1.,.75):t<2.?vec3(1.2,1.12,.7):t<3.?vec3(1.05,1.05,1.05):vec3(.85,.95,.8));float px=length(fwidth(vW));vec3 b3=pow(abs(n),vec3(3.));b3/=b3.x+b3.y+b3.z;float q=dot(b3,vec3(ns(vW.yz*4.3),ns(vW.xz*4.3),ns(vW.xy*4.3)))*.55+dot(b3,vec3(ns(vW.yz*11.),ns(vW.xz*11.),ns(vW.xy*11.)))*.45;a*=mix(1.,.45+1.1*q,1.-smoothstep(.05,.5,px));n=normalize(n+vec3(q-.5,.25,.5-q)*.9);}lamp*=exp(-max(vW.y-5.,0.)*.3);}
 else if(uKind<1.5){vec3 t=vG<.25?vec3(.10,.16,.22):vG<.5?vec3(.25,.08,.06):vG<.75?vec3(.09,.17,.11):vec3(.16,.15,.14);if(vCo.r>.95){a=t;}if(vCo.g>.95){float q=fract(vG*7.31);a=q<.22?vec3(.52,.50,.44):q<.4?vec3(.20,.24,.20):q<.55?vec3(.36,.24,.15):q<.7?vec3(.16,.21,.29):q<.85?vec3(.33,.13,.10):vec3(.40,.40,.38);}if(vCo.b>.95){a=vec3(.03);em=vec3(1.,.66,.33)*uNight*.8*step(.35,fract(vG*3.7+floor(vW.x*.3)*.37));}}
 else{if(vCo.r>.95){a=vec3(.8,.75,.6);em=vec3(1.,.72,.38)*uNight*2.4;}}
 vec3 c=shade(a,n,vW,ao,lamp)+em;if(uKind<.5&&vCo.g>vCo.r*1.05)c+=a*uSunCol*pow(max(dot(-V,uSun),0.),3.)*.5*ao;
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`;var F0="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",O0=`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=skyc(d);if(d.y>0.){vec2 q=d.xz/(d.y+.12);float f=fbm(q*1.5+uTime*.004),g=fbm(q*3.7-uTime*.006);float m=smoothstep(.46,.78,f*.75+g*.3)*smoothstep(0.,.16,d.y);
 vec3 cc=mix(uHor*1.05+uSunCol*.28,uAmb*1.1,smoothstep(.4,.9,f));c=mix(c,cc,m*.75*(1.-uNight*.7));
 vec2 sp=floor(vec2(atan(d.z,d.x)*220.,d.y*320.));c+=vec3(.7)*step(.9975,h1(sp))*uNight*(1.-m)*smoothstep(.05,.3,d.y);}
 c+=uSunCol*smoothstep(.99965,.9998,dot(d,uSun))*6.*step(-.02,uSun.y);gl_FragColor=vec4(tone(c),1.);}`;var Ld={};Do(Ld,{FL:()=>ad,_c:()=>eS,_j:()=>tS,_t:()=>nS,add:()=>ka,adj:()=>Uh,cardText:()=>Ad,clearSel:()=>vd,dirText:()=>ug,drawMap:()=>Md,drawStops:()=>Sd,focusPlace:()=>Td,follow:()=>Rh,gpxText:()=>hg,inPassage:()=>Bh,init:()=>md,labels:()=>wd,latlon:()=>Ih,markLabels:()=>Rd,nav:()=>Nh,nextTab:()=>za,onStop:()=>_d,open:()=>bd,placeAt:()=>Id,press:()=>xd,removeStop:()=>yd,render:()=>ke,resume:()=>Cd,routeHere:()=>xo,setTab:()=>ns,shiftStop:()=>Fh,shownPlaces:()=>Pd,streetAt:()=>Ed,take:()=>Oh,tick:()=>_o,tour:()=>$t,tourKey:()=>is});var Sh={};Do(Sh,{atLen:()=>k0,corners:()=>Zf,edge:()=>FM,init:()=>qf,matrix:()=>Yf,nameOf:()=>DM,named:()=>OM,nearest:()=>Li,ptsOf:()=>Ia,route:()=>Pa,street:()=>Ra,turns:()=>$f,within:()=>BM});var ks,Sn,xr,Ii,Wf=new Map,yh=60,LM=1.35,B0=(n,t)=>n*4096+t,bh=n=>Math.floor((n+4e3)/yh);function qf(n){Ii=n.names,ks=n.g.n;let t=ks.length/2;xr=Array.from({length:t},()=>[]),Sn=n.g.e.map(([e,i,s,r,o,a,l],c)=>{let h=[[ks[e*2]/10,ks[e*2+1]/10]];for(let m=0;m<l.length;m+=2)h.push([l[m]/10,l[m+1]/10]);h.push([ks[i*2]/10,ks[i*2+1]/10]);let u=[0];for(let m=1;m<h.length;m++)u.push(u[m-1]+Math.hypot(h[m][0]-h[m-1][0],h[m][1]-h[m-1][1]));let f=u[u.length-1],p={a:e,b:i,nm:s,k:r,sec:a,p:h,c:u,len:f,w:r==1?a*LM*1.15:f*o/100};xr[e].push(c),i!=e&&xr[i].push(c);for(let m=1;m<h.length;m++){let y=Math.max(1,Math.ceil((u[m]-u[m-1])/(yh*.6)));for(let g=0;g<=y;g++){let x=h[m-1][0]+(h[m][0]-h[m-1][0])*g/y,S=h[m-1][1]+(h[m][1]-h[m-1][1])*g/y,C=B0(bh(x),bh(S)),w=Wf.get(C);w||Wf.set(C,w=new Set),w.add(c)}}return p})}var DM=n=>Ii[n];function Li(n,t,e=200,i=s=>s.k!=1){let s=null,r=Math.ceil(e/yh);for(let o=0;o<=r&&!(s&&s.d<(o-1)*yh);o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!=o)continue;let c=Wf.get(B0(bh(n)+a,bh(t)+l));if(c)for(let h of c){let u=Sn[h];if(i(u))for(let f=1;f<u.p.length;f++){let[p,m]=u.p[f-1],[y,g]=u.p[f],x=y-p,S=g-m,C=x*x+S*S||1e-9,w=((n-p)*x+(t-m)*S)/C;w=w<0?0:w>1?1:w;let A=p+x*w,_=m+S*w,d=Math.hypot(A-n,_-t);(!s||d<s.d)&&(s={d,e:h,s:u.c[f-1]+Math.sqrt(C)*w,x:A,z:_})}}}return s&&s.d<=e?s:null}function Ra(n,t){let e=Li(n,t,45,i=>i.k!=1&&i.nm);return e?Ii[Sn[e.e].nm]:""}function NM(n,t,e){let i=t<=e,s=Math.min(t,e),r=Math.max(t,e),o=[],a=l=>{let c=1;for(;c<n.c.length-1&&n.c[c]<l;)c++;let h=(l-n.c[c-1])/(n.c[c]-n.c[c-1]||1);return[n.p[c-1][0]+(n.p[c][0]-n.p[c-1][0])*h,n.p[c-1][1]+(n.p[c][1]-n.p[c-1][1])*h]};o.push(a(s));for(let l=0;l<n.c.length;l++)n.c[l]>s+.01&&n.c[l]<r-.01&&o.push(n.p[l]);return o.push(a(r)),i?o:o.reverse()}var Hn,Mh;function Xf(n,t){let e=xr.length;Hn=new Float64Array(e).fill(1e18),Mh=new Int32Array(e).fill(-1);let i=[],s=[],r=(u,f)=>{let p=i.length;for(i.push(u),s.push(f);p;){let m=p-1>>1;if(s[m]<=f)break;i[p]=i[m],s[p]=s[m],p=m}i[p]=u,s[p]=f},o=()=>{let u=i[0],f=s[0],p=i.pop(),m=s.pop();if(i.length){let y=0;for(;;){let g=y*2+1;if(g>=i.length||(g+1<i.length&&s[g+1]<s[g]&&g++,s[g]>=m))break;i[y]=i[g],s[y]=s[g],y=g}i[y]=p,s[y]=m}return[u,f]},a=Sn[n.e],l=a.w/(a.len||1);Hn[a.a]=n.s*l,r(a.a,Hn[a.a]);let c=(a.len-n.s)*l;c<Hn[a.b]&&(Hn[a.b]=c,r(a.b,c));let h=new Set;if(t)for(let u of t)h.add(Sn[u.e].a),h.add(Sn[u.e].b);for(;i.length;){let[u,f]=o();if(!(f>Hn[u])){if(t&&(h.delete(u),!h.size))break;for(let p of xr[u]){let m=Sn[p],y=m.a==u?m.b:m.a,g=f+m.w;g<Hn[y]&&(Hn[y]=g,Mh[y]=p,r(y,g))}}}}function UM(n,t){let e=Sn[t.e],i=e.w/(e.len||1),s=Math.min(Hn[e.a]+t.s*i,Hn[e.b]+(e.len-t.s)*i);return n.e==t.e&&(s=Math.min(s,Math.abs(n.s-t.s)*i)),s}function Yf(n){return n.map(t=>(Xf(t,n),n.map(e=>UM(t,e))))}function Pa(n,t){if(!n||!t)return null;let e=Sn[t.e],i=Sn[n.e],s=e.w/(e.len||1);if(n.e==t.e){Xf(n,[t]);let l=Math.min(Hn[e.a]+t.s*s,Hn[e.b]+(e.len-t.s)*s);if(Math.abs(n.s-t.s)*s<=l)return[vh(e,n.s,t.s)]}else Xf(n,[t]);let r=Hn[e.a]+t.s*s<=Hn[e.b]+(e.len-t.s)*s?e.a:e.b;if(Hn[r]>1e17)return null;let o=[vh(e,r==e.a?0:e.len,t.s)],a=0;for(;Mh[r]>=0&&a++<2e4;){let l=Sn[Mh[r]],c=l.a==r?l.b:l.a;o.push(vh(l,c==l.a?0:l.len,c==l.a?l.len:0)),r=c}return o.push(vh(i,n.s,r==i.a?0:i.len)),o.reverse().filter(l=>l.len>.05)}function vh(n,t,e){return{pts:NM(n,t,e),len:Math.abs(t-e),nm:n.nm,k:n.k,sec:n.k==1?n.sec*Math.abs(t-e)/(n.len||1):0}}var Ia=n=>{let t=[];for(let e of n)for(let i of e.pts)(!t.length||Math.hypot(i[0]-t[t.length-1][0],i[1]-t[t.length-1][1])>.05)&&t.push(i);return t},Hf=(n,t)=>Math.atan2(t[0]-n[0],-(t[1]-n[1]));function _h(n,t,e,i){let s=n[t],r=t,o=0;for(;i?r>0:r<n.length-1;){let a=n[i?r-1:r+1],l=Math.hypot(a[0]-s[0],a[1]-s[1]);if(o+l>=e){let c=(e-o)/(l||1);return[s[0]+(a[0]-s[0])*c,s[1]+(a[1]-s[1])*c]}o+=l,s=a,r+=i?-1:1}return s}function $f(n){let t=[],e=[],i=0,s=[];for(let a of n){let l=a.k==1?"~"+Ii[a.nm]:a.k==2?Ii[a.nm]?Ii[a.nm]:"^":Ii[a.nm],c=Math.max(0,t.length-1);for(let u of a.pts)(!t.length||Math.hypot(u[0]-t[t.length-1][0],u[1]-t[t.length-1][1])>.05)&&t.push(u);let h=s[s.length-1];h&&h.nm==l?(h.len+=a.len,h.sec+=a.sec):s.push({nm:l,len:a.len,i:c,sec:a.sec,s:i}),i+=a.len}let r=!0;for(;r;){r=!1;for(let a=0;a<s.length;a++){let l=s[a];if(l.nm[0]=="~"||l.nm=="^"&&l.len>=8)continue;let c=s[a-1],h=s[a+1];if(c&&h&&c.nm==h.nm&&l.len<40){c.len+=l.len+h.len,s.splice(a,2),r=!0;break}if((!l.nm||l.nm=="^")&&l.len<30||l.len<9){if(h&&h.nm[0]!="~"){h.len+=l.len,h.s=l.s,h.pre=(h.pre||0)+l.len,h.i=l.i,s.splice(a,1),r=!0;break}if(c&&c.nm[0]!="~"){c.len+=l.len,s.splice(a,1),r=!0;break}}}}let o=["north","north-east","east","south-east","south","south-west","west","north-west"];return s.map((a,l)=>{let c=t[a.i],h=a.nm[0]=="~",u=h?a.nm.slice(1):a.nm=="^"?"the passage":a.nm||"the footpath",f;if(h)f=`Take the ferry (${u}), about ${Math.round(a.sec/60)} min including the wait`;else if(l==0)f=`Head ${o[(Math.round(Hf(c,_h(t,a.i,15))/(Math.PI/4))+8)%8]} on ${u}`;else if(s[l-1].nm[0]=="~")f=`Leave the ferry and follow ${u}`;else{let p=a.i,m=Hf(_h(t,p,14,!0),c),g=((Hf(_h(t,p,a.pre||0),_h(t,p,(a.pre||0)+14))-m)*180/Math.PI+540)%360-180,x=a.nm=="^"?"go through":"onto";f=Math.abs(g)<28?a.nm=="^"?`Go through ${u}`:`Continue on ${u}`:`${Math.abs(g)<60?"Bear":Math.abs(g)>135?"Turn sharp":"Turn"} ${g>0?"right ":"left "}${a.nm=="^"?"through":"onto"} ${u}`}return{t:f,len:a.len,x:c[0],z:c[1],s:a.s,ferry:h}})}function Zf(n){let t=xr.length,e=f=>ks[f*2]/10,i=f=>ks[f*2+1]/10,s=new Map,r=(f,p)=>Math.floor((f+4e3)/20)+","+Math.floor((p+4e3)/20),o=[];for(let f=0;f<t;f++){let p=new Set;for(let m of xr[f])Sn[m].nm&&Sn[m].k!=1&&p.add(Sn[m].nm);p.size>=2&&o.push({x:e(f),z:i(f),nm:p})}let a=[],l=(f,p)=>{let m=Math.floor((f+4e3)/20),y=Math.floor((p+4e3)/20),g=null,x=17;for(let S=-1;S<=1;S++)for(let C=-1;C<=1;C++)for(let w of s.get(m+S+","+(y+C))||[]){let A=Math.hypot(w.x-f,w.z-p);A<x&&(x=A,g=w)}return g};for(let f of o){let p=l(f.x,f.z);if(p){for(let g of f.nm)p.nm.add(g);p.p.push([f.x,f.z]);continue}p={x:f.x,z:f.z,nm:new Set(f.nm),p:[[f.x,f.z]],pl:[]},a.push(p);let m=r(p.x,p.z),y=s.get(m);y||s.set(m,y=[]),y.push(p)}for(let f of a)f.x=f.p.reduce((p,m)=>p+m[0],0)/f.p.length,f.z=f.p.reduce((p,m)=>p+m[1],0)/f.p.length;let c=f=>f.c==3?-9:f.c==5?-3:0,h=new Map;for(let f of n){if(f.c==4||f.c==6||f.c>6)continue;let p=Math.floor(f.x/40)+","+Math.floor(f.z/40),m=h.get(p);m||h.set(p,m=[]),m.push(f)}let u=(f,p)=>Li(f.x,f.z,26,m=>m.nm==p&&m.k!=1)?.d??99;for(let f of a){let p=Math.floor(f.x/40),m=Math.floor(f.z/40),y=[];for(let x=-1;x<=1;x++)for(let S=-1;S<=1;S++)for(let C of h.get(p+x+","+(m+S))||[]){let w=Math.min(...f.p.map(_=>Math.hypot(_[0]-C.x,_[1]-C.z)));if(w>30)continue;let A=[...f.nm].map(_=>[u(C,_),_]).sort((_,d)=>_[0]-d[0]);A.length<2||A[1][0]>19||y.push([w*.6+A[1][0]+c(C),C,A])}y.sort((x,S)=>x[0]-S[0]);let g=[];for(let[x,S,C]of y){let w=Math.atan2(S.z-f.z,S.x-f.x);if(!g.some(A=>Math.abs((A-w+Math.PI*3)%(Math.PI*2)-Math.PI)<1.05)&&(g.push(w),f.pl.push(S),(!S.cr||S.cr.s>x)&&(S.cr={s:x,x:f.x,z:f.z,a:Ii[C[0][1]],b:Ii[C[1][1]]}),g.length>=4))break}}return a}var FM=n=>Sn[n],Ca=null;function OM(n){if(!Ca){Ca=new Map;for(let t of Sn)if(t.k!=1&&t.nm){let e=Ii[t.nm],i=Ca.get(e);i||Ca.set(e,i=[]),i.push(t)}}return Ca.get(n)||[]}function k0(n,t){let e=1;for(;e<n.c.length-1&&n.c[e]<t;)e++;let i=Math.min(1,Math.max(0,(t-n.c[e-1])/(n.c[e]-n.c[e-1]||1)));return[n.p[e-1][0]+(n.p[e][0]-n.p[e-1][0])*i,n.p[e-1][1]+(n.p[e][1]-n.p[e-1][1])*i]}function BM(n,t,e,i){let s=[];for(let r of Sn)if(!(r.k==1||!r.nm))for(let o=0;o<=r.len;o+=60){let[a,l]=k0(r,o);a>n&&a<e&&l>t&&l<i&&s.push({n:Ii[r.nm],x:a,z:l})}return s}var z0=(n,t,e,i,s,r=0)=>{let o=n/2+r,a=[];for(let l of[-1,1])a.push([[[t/2+r*1.3,0,i],[t/2-e-r*1.1,0,i],[-t/2-e-r*.9,l*o,i],[-t/2+r*.9,l*o,i]],s]);return a},Jf={gap:2.6,h:.3},kM=[...z0(1.05,.42,.3,-.012,1,.07),...z0(1.05,.42,.3,0,0)];function G0(n,t){let e=[],i=[],s=[],r=[];for(let h of t){if(!h)continue;let u=[],f=0;for(let g of h.parts)for(let x of g.pts){let S=u[u.length-1],C=S?Math.hypot(x[0]-S[0],x[1]-S[1]):0;S&&C<.05||(f+=C,u.push([x[0],x[1],f,g.k==1]))}if(u.length<2)continue;let p=1,m=g=>{for(g=Math.max(0,Math.min(f,g));p<u.length-1&&u[p][2]<g;)p++;for(;p>1&&u[p-1][2]>g;)p--;let x=u[p-1],S=u[p],C=(g-x[2])/(S[2]-x[2]||1);return[x[0]+(S[0]-x[0])*C,x[1]+(S[1]-x[1])*C,S[3]]},y=0;for(let g=Jf.gap*.5;g<f;g+=Jf.gap,y++){let x=m(g-.9),S=m(g+.9),C=m(g),w=Math.hypot(S[0]-x[0],S[1]-x[1]);if(w<.4)continue;let A=(S[0]-x[0])/w,_=(S[1]-x[1])/w,d=(b,E)=>C[2]?-.3:n.terr(b,E),v=d(C[0],C[1])+Jf.h,M=(d(S[0],S[1])-d(x[0],x[1]))/w;for(let[b,E]of kM){let I=e.length/3;for(let[P,U,D]of b)e.push(C[0]+A*P-_*U,v+D+P*M,C[1]+_*P+A*U),i.push(C[0],v,C[1]),s.push(g+P*.6,E,A,_);r.push(I,I+1,I+2,I,I+2,I+3)}}}if(!r.length)return null;let o=new We;o.setAttribute("position",new se(e,3)),o.setAttribute("aC",new se(i,3)),o.setAttribute("aD",new se(s,4)),o.setIndex(r);let a=`attribute vec3 aC;attribute vec4 aD;varying vec3 vW;varying vec3 vD;varying vec3 vL;uniform float uTime;uniform vec3 uEye;void main(){vec3 o=position-aC;float far=distance(aC,uEye);float s=clamp(far/32.,1.,9.);
    float w=fract(aD.x/15.6-uTime*.42);float p=smoothstep(.72,.92,w)*(1.-smoothstep(.92,1.,w));s*=1.+.16*p;vec3 m=vec3(0.,.05*p,0.);
    vL=o;vec3 q=aC+o*s+m*min(s,2.);vW=q;vD=vec3(aD.y,p,far);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,l="varying vec3 vW;varying vec3 vD;varying vec3 vL;void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));float a=1.;vec3 k=vD.x>.5?vec3(.10,.045,.01):mix(vec3(1.,.42,.05),vec3(1.,.86,.45),vD.y);k*=mix(1.,vD.x>.5?.5:1.05,uNight);a=.95;float f=1.-exp(-pow(distance(vW,uEye)*uFog*.7,2.6));a*=smoothstep(.2,.9,vD.z);if(a<.02)discard;gl_FragColor=vec4(pow(mix(k,uHor,f*.6),vec3(1./2.2)),a);}",c=new Ke(o,n.mat(a,l,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return c.frustumCulled=!1,c.renderOrder=7,c}var ad={};Do(ad,{bar:()=>ho,course:()=>q0,fix:()=>id,forget:()=>Th,near:()=>Di,next:()=>K0,press:()=>rd,saved:()=>od,sim:()=>ed,start:()=>nd,state:()=>GM,stop:()=>gs,tick:()=>sd});var La=n=>document.querySelector(n),Qi=(n,t,e)=>Math.min(e,Math.max(t,n)),vr=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);t===null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{return null}},B=null,gn=null,lo=null,Qf=null,X0=0,zs=vr("ams-speak")=="1",wh=0,GM=()=>B;function q0(n){let t=[],e=[],i=n.sum.seq,s=a=>n.w.stops[i[a]],r=[{s:0,x:s(0)[0],z:s(0)[1],n:s(0)[2]}],o=0;return n.legs.forEach((a,l)=>{let c=o;for(let u of a.dirs)e.push([c+u.s,u]);a.parts.forEach(u=>u.pts.forEach(f=>{let p=t[t.length-1],m=p?Math.hypot(f[0]-p[0],f[1]-p[1]):0;(!p||m>.05)&&(o+=m,t.push([f[0],f[1],o,u.k==1]))}));let h=s(l+1);e.push([o,{t:"Arrive at "+h[2],stop:1}]),r.push({s:o,x:h[0],z:h[1],n:h[2]})}),{pts:t,marks:e,len:o,stops:r}}function Di(n,t,e,i=-1e9,s=1e9,r=null){let o=null;for(let a=1;a<n.length;a++){let l=n[a-1],c=n[a];if(c[2]<i||l[2]>s)continue;let h=c[0]-l[0],u=c[1]-l[1],f=h*h+u*u||1e-9,p=Qi(((t-l[0])*h+(e-l[1])*u)/f,0,1),m=Qi(l[2]+(c[2]-l[2])*p,i,s);p=(m-l[2])/(c[2]-l[2]||1);let y=Math.hypot(l[0]+h*p-t,l[1]+u*p-e),g=y+(r==null?0:Math.abs(m-r)*.14);(!o||g<o.c)&&(o={s:m,d:y,c:g})}return o}var Y0=(n,t=0)=>{Object.assign(B,q0(n),{v:n,s:t,S:t,k:0,offT:0,off:!1,skipT:0,said:new Set,ver:(B.ver||0)+1}),gn.changed()};function nd(n,t,e,i,s){gs(!0),gn=n,B={live:!0,practice:e,v:null,pts:[],marks:[],stops:[],len:0,s:0,S:0,sp:0,yo:0,po:0,k:0,rate:1,raw:null,t:0,wait:!0,done:!1,name:t.w.name},Y0(t),i!=null&&(B.want=i,B.since=s||0),wh++,document.body.classList.add("live"),document.body.classList.toggle("prac",!!e);let r=B.pts[0],o=B.pts.find(a=>a[2]>8)||B.pts[B.pts.length-1];return B.yaw=Math.atan2(r[0]-o[0],r[1]-o[1]),gn.goto(r[0],r[1],B.yaw),$0(),zs&&co(e?"Practice walk":"Following your walk"),e?(B.W={s:0,ex:0,ez:0,pts:B.pts,len:B.len,ver:B.ver},X0=setInterval(()=>ed(1),1e3),ed(0)):Z0(),ho(!0),B}function gs(n){if(!B)return;clearInterval(X0),lo!=null&&navigator.geolocation.clearWatch(lo),lo=null,Qf?.release?.().catch(()=>{}),Qf=null;try{speechSynthesis.cancel()}catch{}B.practice||vr("ams-live",null);let t=[B.s?td(B.s):B.pts[0]||[0,0]][0];B=null,document.body.classList.remove("live","prac"),gn&&gn.ended(t,n)}var $0=async()=>{try{Qf=await navigator.wakeLock?.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>{B&&document.hidden&&Da(),B&&!document.hidden&&($0(),B.practice||Z0())});function Z0(){if(!navigator.geolocation){gn.toast("This device cannot share its location"),gs();return}lo!=null&&navigator.geolocation.clearWatch(lo);let n=wh;lo=navigator.geolocation.watchPosition(t=>{if(!B||n!=wh)return;let e=gn.local(t.coords.latitude,t.coords.longitude);e&&id(e[0],e[1],t.coords.accuracy||20,Date.now()/1e3)},t=>{!B||n!=wh||t.code==1&&(gn.toast("Location is switched off for this app. Allow it in your phone settings"),gs())},{enableHighAccuracy:!0,maximumAge:1e3,timeout:3e4})}function id(n,t,e,i){if(!B||B.done)return;let s=B.t?i-B.t:0,r=B.t?Qi(s,.2,20):1;if(s>20&&(B.gap={a:B.S-40,b:B.S+s*2.3+90,e:B.S+s*1.25,n:0}),B.t=i,B.at=performance.now(),B.r=e,!gn.inside(n,t)){if(B.wait){let c=Math.hypot(n,t)/1e3;gn.toast(`You are ${c<10?c.toFixed(1):Math.round(c)} km from Centraal. Use the practice walk until you are in Amsterdam`),gs()}else B.weak=!0;return}if(B.weak=e>90,B.weak)return;if(B.raw={x:n,z:t,r:e},B.wait){B.wait=!1;let c=Di(B.pts,n,t),h=c.s;if(B.want!=null){let u=Di(B.pts,n,t,B.want-60,B.want+150+B.since*2.3);u&&u.d<60&&(h=u.s)}else for(let u=0;u<=c.s;u+=10){let f=Di(B.pts,n,t,u,u+10);if(f&&f.d<c.d+10){h=f.s;break}}if(c.d>Math.max(45,e+20)){Kf(!0);return}B.s=B.S=h,Da();return}if(B.gap){let c=B.gap,h=Di(B.pts,n,t,c.a,Math.min(B.len,c.b));if(h&&h.d<=Qi(e+14,24,50)){let p=h.s,m=1e9;for(let y=Math.max(0,c.a);y<Math.min(B.len,c.b);y+=12){let g=Di(B.pts,n,t,y,y+12);if(g&&g.d<h.d+e*.8+4){let x=g.d+Math.abs(g.s-c.e)*.05;x<m&&(m=x,p=g.s)}}B.S=p,Math.abs(B.s-p)>70&&(B.s=p);for(let y of B.marks)y[0]<p-5&&B.said.add(Math.floor(y[0])+"a").add(Math.floor(y[0])+"b");B.gap=null,B.sp=0,B.offT=B.skipT=0,B.off=!1,B.len-B.S<Math.max(8,Math.min(e,24)*.5)&&V0(),Da();return}if(++c.n<6)return;let f=Di(B.pts,n,t,B.S,Math.min(B.len,c.b));f&&f.d<150&&(B.S=f.s),B.gap=null,Kf(!1);return}let o=B.S+B.sp*r,a=Di(B.pts,n,t,B.S-30-e*.5,B.S+40+e+r*3*B.rate,o),l=Qi(e+9,20,50);if(a&&a.d<=l){B.offT=B.skipT=0,B.off=!1;let c=Qi(15/(e+8),.3,.85);a.s<B.S&&(c*=.45);let h=B.S;B.S=Qi(B.S+(a.s-B.S)*c+Math.max(0,B.sp*r*(1-c)*.8),0,B.len),B.sp+=(Qi((B.S-h)/r,0,2.4*B.rate)-B.sp)*.3,B.len-B.S<Math.max(8,Math.min(e,24)*.5)&&V0()}else{let c=Di(B.pts,n,t);c.d<18&&c.s>B.S+50?(B.skipT+=r,B.skipT>4&&(B.S=B.s=c.s,B.offT=B.skipT=0,B.off=!1)):B.skipT=0,B.offT+=r,B.sp*=.6,B.offT>4&&!B.off&&(B.off=!0,ho(!0)),B.offT>9&&Kf(!1)}(B.kt=(B.kt||0)+1)%10==0&&Da()}var Da=()=>{B&&!B.practice&&B.v&&vr("ams-live",JSON.stringify({w:B.v.w,s:Math.round(B.S),t:Date.now()}))};function Kf(n){let t=B.raw,e=B.stops.filter((s,r)=>n||r>0&&s.s>B.S+4).map(s=>[s.x,s.z,s.n,0]);if(!e.length||!t)return;let i=gn.plan({...B.v.w,stops:[[t.x,t.z,"Where you are",0],...e],loop:!1});if(!i||i.sum.bad||!i.legs.length){B.offT=0;return}Y0(i),Da(),n||(gn.toast("New way from here"),co("New way from here"))}function V0(){B.done=!0,B.S=B.len,co("You have arrived"),ho(!0),B.practice||vr("ams-live",null)}function co(n){if(zs)try{let t=new SpeechSynthesisUtterance(n);t.lang="en-GB",t.rate=1,speechSynthesis.cancel(),speechSynthesis.speak(t)}catch{}}function td(n){let t=B.pts;n=Qi(n,0,B.len);let e=B.k||0;for((!t[e]||t[e][2]>n)&&(e=0);e<t.length-2&&t[e+1][2]<n;)e++;B.k=e;let i=t[e],s=t[e+1]||i,r=(n-i[2])/(s[2]-i[2]||1);return[i[0]+(s[0]-i[0])*r,i[1]+(s[1]-i[1])*r,s[3]]}var J0=0;function sd(n,t){let e=gn.P;if(!B.pts.length)return;let i=Math.min(2.5,(performance.now()-(B.at||0))/1e3),s=Math.min(B.len,B.S+(B.wait||B.done||B.off||B.gap?0:B.sp*i)),r=s-B.s,o=B.s;B.s+=Math.abs(r)>70?r:r*(1-Math.exp(-n*1.3));let a=Math.max(0,(B.s-o)/Math.max(n,.001)),l=td(B.s),c=td(B.s+7),h=B.len-B.s<1?B.yaw:Math.atan2(l[0]-c[0],l[1]-c[1]),u=(h-B.yaw+Math.PI*5)%(Math.PI*2)-Math.PI;B.yaw+=u*(1-Math.exp(-n*1.9)),B.yo=(B.yo-t.lx*2.4*n)*(t.lx?1:Math.exp(-n*.35)),B.po=Qi((B.po-t.ly*1.6*n)*(t.ly?1:Math.exp(-n*.35)),-1.1,1.2),e.yaw=B.yaw+B.yo,e.pitch=-.05+B.po;let f=l[2]?.9:gn.terr(l[0],l[1])+.04;e.x=l[0],e.z=l[1],e.y+=(f-e.y)*(1-Math.exp(-n*9)),Math.abs(f-e.y)>3&&(e.y=f),e.fly=!1,e.vx=Math.min(1.6,a),e.vz=0,e.bob+=Math.min(1.8,a)*n*1.3,e.ground=!0,performance.now()-J0>300&&ho()}var jf=n=>n<14?"Now":n<100?Math.round(n/10)*10+" m":n<950?Math.round(n/20)*20+" m":(n/1e3).toFixed(1)+" km",VM=n=>/^Turn sharp/.test(n)?/left/.test(n)?-135:135:/^Turn/.test(n)?/left/.test(n)?-90:90:/^Bear/.test(n)?/left/.test(n)?-45:45:0,H0=n=>{let t=n.indexOf(", by ");return t<0?[n,""]:[n.slice(0,t),"by "+n.slice(t+5)]};function K0(){let n=B.marks.filter(t=>!/^(Continue|Head)/.test(t[1].t)&&t[0]>B.s+(t[1].stop?0:3)&&t[0]>1);return n.length?{m:n[0],d:n[0][0]-B.s,then:n[1]}:null}function ho(n){if(!B)return;J0=performance.now();let t=K0(),e=(performance.now()-(B.at||0))/1e3>18,i=(p,m)=>{let y=La(p);y.textContent!=m&&(y.textContent=m)},s="way",r=0,o="",a="",l="",c="";if(B.done)s="end",o="You have arrived",a=B.stops[B.stops.length-1].n;else if(B.wait)s="wait",o="Finding you",a="This is quicker with open sky above you";else if(B.gap)s="wait",o="Catching up",a="Finding how far you have walked";else if(B.off)s="off",o="Off the route",a="Looking for a new way from where you are";else if(t){let[p,m]=H0(t.m[1].t);o=jf(t.d),a=p,l=m,s=t.m[1].stop?"end":t.m[1].ferry?"boat":"way",r=VM(p);let y=Math.floor(t.m[0]);if(t.then&&t.d<120){let[g,x]=H0(t.then[1].t);c=`Then ${jf(t.then[0]-t.m[0])=="Now"?"straight away":"after "+jf(t.then[0]-t.m[0])}: ${g}${x?", "+x:""}`}t.d<45&&t.d>18&&!B.said.has(y+"a")?(B.said.add(y+"a"),co(`In ${Math.round(t.d/10)*10} metres, ${p}${m?", "+m:""}`)):t.d<=14&&!B.said.has(y+"b")&&(B.said.add(y+"a").add(y+"b"),co(p))}La("#live").className=s+(t&&t.d<18&&!B.done&&!B.off&&!B.wait?" now":""),La("#lvi g").setAttribute("transform",`rotate(${r} 24 24)`),i("#lvd",o),i("#lvn",a),i("#lvb",l),i("#lvx",c);let h=B.len-B.s,u=gn.pace(B.v.w),f=h/(u/3.6)/60;La("#lvp i").style.width=(B.len?B.s/B.len*100:0)+"%",i("#lvs",B.done?"":`${h<950?Math.round(h/10)*10+" m":(h/1e3).toFixed(1)+" km"} to go, arrive ${gn.clock(f)}`),i("#lvg",B.practice?`Practice walk${B.rate>1?", "+B.rate+" times speed":""}`:B.wait?"":e||B.weak?"Weak signal. Carry on by the last direction":`Position good to about ${Math.round(B.r)} m`),i("#lvk",zs?"Voice on":"Voice off"),La("#lvk").setAttribute("aria-pressed",zs),i("#lve",B.done?"Finish":"End"),i("#lvr",B.rate>1?"Slower":"Faster")}function rd(n){if(B){if(n=="voice"&&(zs=!zs,vr("ams-speak",zs?"1":"0"),zs&&co("Voice on")),n=="end"){gs();return}n=="rate"&&(B.rate=B.rate>1?1:5),n=="wrong"&&HM(),ho(!0)}}var W0=()=>{let n=0;for(let t=0;t<6;t++)n+=Math.random();return(n-3)/.707};function ed(n){if(!B||!B.practice||B.done)return;let t=B.W;if(t.ver!=B.ver){t.ver=B.ver,t.pts=B.pts,t.len=B.len,t.lost=!1;let i=Di(B.pts,t.x,t.z);t.s=i?i.s:0}let e=Math.max(1,n*B.rate);for(let i=0;i<e;i++){t.s=Math.min(t.len,t.s+1.35*Math.min(1,n)),t.ex=t.ex*.88+W0()*2.6,t.ez=t.ez*.88+W0()*2.6;let s=t.pts,r=1;for(;r<s.length-1&&s[r][2]<t.s;)r++;let o=s[r-1],a=s[r],l=(t.s-o[2])/(a[2]-o[2]||1);if(t.x=o[0]+(a[0]-o[0])*l,t.z=o[1]+(a[1]-o[1])*l,B.vt=(B.vt||1e3)+1,id(t.x+t.ex,t.z+t.ez,7+Math.abs(t.ex)+Math.random()*5,B.vt),!B||B.done||t.ver!=B.ver)break}}function HM(){let n=B.W;if(!n||n.lost||n.x==null)return;let t=null,e=Li(n.x,n.z,60);for(let i=0;i<16&&e;i++){let s=i*Math.PI/8,r=Li(n.x+Math.cos(s)*130,n.z+Math.sin(s)*130,50);if(!r)continue;let o=Pa(e,r);if(!o)continue;let a=[],l=0;for(let h of Ia(o)){let u=a[a.length-1];l+=u?Math.hypot(h[0]-u[0],h[1]-u[1]):0,a.push([h[0],h[1],l])}if(l<70||l>260)continue;let c=0;for(let h=0;h<=l;h+=8){let u=1;for(;u<a.length-1&&a[u][2]<h;)u++;let f=a[u-1],p=a[u],m=(h-f[2])/(p[2]-f[2]||1);c+=Di(B.pts,f[0]+(p[0]-f[0])*m,f[1]+(p[1]-f[1])*m).d}c/=l/8,(!t||c>t.far)&&(t={far:c,p:a,s:l})}if(!t||t.far<14){gn.toast("No wrong turning near here. Try a little further on");return}n.pts=t.p,n.len=t.s,n.s=0,n.lost=!0,gn.toast("Taking a wrong turn")}var od=()=>{try{let n=JSON.parse(vr("ams-live")||"null");return n&&Date.now()-n.t<3*36e5&&n.w.stops.length>1?n:null}catch{return null}},Th=()=>vr("ams-live",null);var et,si,ud,Ue=n=>document.querySelector(n),pi=(n,t,e)=>Math.min(e,Math.max(t,n)),le=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Ba=[["food","Restaurants",1],["cafe","Caf\xE9s and bars",1],["shop","Shops",0],["sight","Sights and museums",1],["use","Toilets, water, pharmacies",0],["hotel","Hotels",0],["tram","Trams, metro and ferries",1],["num","House numbers",0]],_s=[["Slow",3.6],["Relaxed",4.4],["Steady",5],["Brisk",5.8]],Ye={},Ne=[],qn=0,yr=[],Se=null,$e="go",vn=-1,Ni=[],Hs=new Map;var $t=null,Ws=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,""),ri=()=>Ne[qn];function WM(){try{let n=JSON.parse(localStorage.getItem("ams-walks")||"{}");Ne=n.walks||[],qn=pi(n.cur||0,0,Math.max(0,Ne.length-1)),Ye=n.show||{},Ye.corner==null&&(Ye.corner=1),po=(n.recent||[]).filter(t=>t&&t.t&&t.f),Ui=n.jp??1}catch{}Ne.length||(Ne=[Ah()]);for(let[n,,t]of Ba)n in Ye||(Ye[n]=t);Ye.corner==null&&(Ye.corner=1)}var Na=()=>{try{localStorage.setItem("ams-walks",JSON.stringify({walks:Ne,cur:qn,show:Ye,recent:po,jp:Ui}))}catch{}},Ah=()=>{let n=1;for(;Ne.some(t=>t.name=="Walk "+n);)n++;return{name:"Walk "+n,stops:[],pace:1,start:600,loop:!1}},Ih=(n,t)=>{let e=n/1e3,i=t/1e3,s=52.3789,r=4.9003,o=0;for(let a=0;a<4;a++)for(let l=0;l<4-a;l++){let c=e**a*i**l;s+=ud[0][o]*c,r+=ud[1][o]*c,o++}return[s,r]};async function md(n,t){et=n,si=t,ud=si.ll,qf(si),Ni=si.places.map(e=>({n:e[0],c:e[1],x:e[2]/10,z:e[3]/10,k:e[4],h:e[5],a:e[6],o:e[7]}));for(let e of si.stops)Ni.push({n:e[0],c:6,x:e[3]/10,z:e[4]/10,k:e[1]=="Tram"?"Tram stop":e[1]=="Metro"?"Metro station":"Ferry",l:e[2]});for(let e of Ni){let i=(e.x/50|0)+","+(e.z/50|0),s=Hs.get(i);s||Hs.set(i,s=[]),s.push(e)}Ni=Ni.filter(e=>!(e.c==3&&et.lms.some(i=>Math.hypot(i.x-e.x,i.z-e.z)<90&&(Ws(e.n).includes(Ws(i.n))||Ws(i.n).includes(Ws(e.n)))))),Hs.clear();for(let e of Ni){let i=(e.x/50|0)+","+(e.z/50|0),s=Hs.get(i);s||Hs.set(i,s=[]),s.push(e)}eg=Zf(Ni),WM(),ZM(),jM(),wn()}var eg=[],XM=45;function ng(n,t){let e=null,i=30;for(let s of Ch(n,t,30)){if(!s.cr)continue;let r=Math.hypot(s.x-n,s.z-t);Math.hypot(s.cr.x-n,s.cr.z-t)<24&&r<i&&(i=r,e=s)}return e}var qM=n=>{for(let t of n)if(/^(Turn|Bear|Sharp)/.test(t.t)&&!t.by){let e=ng(t.x,t.z);e&&(t.by=e.n,t.t+=`, by ${e.n}`)}return n},es=n=>(n=Math.round(n),String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),Fi=n=>n<950?Math.round(n/10)*10+" m":(n/1e3).toFixed(1)+" km",xs=n=>n<60?Math.max(1,Math.round(n))+" min":Math.floor(n/60)+" h "+String(Math.round(n%60)).padStart(2,"0"),ig=(n,t)=>Li(n,t,90,e=>e.k!=1&&e.k!=5)||Li(n,t,250);function Lh(n){let t=_s[n.pace][1]/3.6,e=[],i=n.stops.map(f=>ig(f[0],f[1])),s=n.stops.map((f,p)=>p);n.loop&&s.length>1&&s.push(0);let r=n.start,o=0,a=0,l=0,c=0,h=!1,u=[r];for(let f=1;f<s.length;f++){let p=Pa(i[s[f-1]],i[s[f]]);if(!p){h=!0,e.push(null),u.push(r);continue}let m=0,y=0;for(let x of p)x.k==1?y+=x.sec/60:m+=x.len;let g=m/t/60;r+=(n.stops[s[f-1]][3]||0)*(f>1,1),c+=n.stops[s[f-1]][3]||0,r+=g+y,o+=m,a+=g,l+=y,e.push({parts:p,d:m,m:g+y,dirs:qM($f(p)),pts:Ia(p)}),u.push(r)}return s.length&&!n.loop&&(c+=n.stops[s[s.length-1]][3]||0,r+=n.stops[s[s.length-1]][3]||0),{w:n,legs:e,sum:{dist:o,walk:a,ferry:l,stay:c,end:r,arr:u,seq:s,bad:h}}}function wn(){Xs=!1;let n=Lh(ri());yr=n.legs,Se=n.sum,go(),Na(),$e=="walk"&&ke()}var Xs=!1,xn=null,De={k:"here"},sn=null,po=[],Tn=null,Ui=1,br=()=>$t&&$t.live?$t.v:Xs&&xn?xn:{w:ri(),legs:yr,sum:Se},sg=()=>De.k=="pt"||De.k=="gps"&&De.x!=null?[De.x,De.z,De.n]:[et.P.x,et.P.z,"Where I am standing"];function ts(n){if(xn=null,sn){let t=sg();if(xn=Lh({name:`To ${sn.n}`,stops:[[t[0],t[1],t[2],0],[sn.x,sn.z,sn.n,0]],pace:Ui,start:et.X.nowMin(),loop:!1}),!n&&!xn.sum.bad){let e=s=>s&&Math.round(s.x/8)+","+Math.round(s.z/8),i={f:De.k=="pt"?{...De}:{k:De.k},t:{...sn}};po=[i,...po.filter(s=>!(e(s.t)==e(i.t)&&s.f.k==i.f.k&&e(s.f)==e(i.f)))].slice(0,8)}}Xs=!0,go(),Na()}function Dh(n){De=n,Tn=null,qs=Ue("#find").value="",ts(),ns("route"),Ga()}function fd(n){et.toast("Finding you"),et.X.fix().then(t=>{Dh({k:"gps",x:t.x,z:t.z,n:"My real location"})}).catch(t=>{et.toast(t.message),De.k=="gps"&&(De={k:"here"},ts(!0),$e=="route"&&ke())})}function rg(n,t,e){sn={x:+n.toFixed(1),z:+t.toFixed(1),n:e||Ua(n,t)},Tn=null,qs=Ue("#find").value="",De.k=="gps"&&De.x==null&&fd(),ts(),ns("route"),Ga()}function xo(n,t,e){if(!et.inside(n,t)){et.toast("That is outside this map");return}if(!Li(n,t,250)){et.toast("No footpath near there");return}$e=="route"&&Tn=="from"?Dh({k:"pt",x:+n.toFixed(1),z:+t.toFixed(1),n:e||Ua(n,t)}):rg(n,t,e)}var YM=()=>{let n=document.body.classList;n.toggle("rt",$e=="route"&&!Tn),n.toggle("ask",$e=="route"&&!!Tn),Ue("#proute").textContent=$e=="route"&&Tn?Tn=="from"?"Start here":"Finish here":"Route here"},j0=n=>{Tn=n,qs=Ue("#find").value="",vn=-1,ns("route"),Ue("#list").scrollTop=0};function $M(n){if(Tn){n.appendChild(le("h3","",Tn=="from"?"Where do you start?":"Where are you going?")),qs.trim()||(Tn=="from"&&(ue(n,"My real location","GPS",()=>fd()),ue(n,"Where I am standing","In the app",()=>Dh({k:"here"}))),n.appendChild(le("p","note","Search above, choose below, or move the map to the spot.")));let s=gd();for(let[r,o,a,l]of s)ue(n,r,o,()=>xo(a,l,r));s.length||n.appendChild(le("p","","Nothing by that name in this area.")),ue(n,"Cancel","",()=>{Tn=null,ns("route")});return}let t=ue(n,De.k=="here"?"Where I am standing":De.k=="gps"?"My real location":De.n,"Change",()=>j0("from"),"end");if(t.prepend(le("i","","A")),De.k=="here"){let s=Ra(et.P.x,et.P.z);s&&t.querySelector(".a").appendChild(le("small","",s))}if(ue(n,sn?sn.n:"Choose where to go",sn?"Change":"",()=>j0("to"),"end"+(sn?"":" act")).prepend(le("i","","B")),xn&&xn.sum.bad&&n.appendChild(le("p","bad","There is no way to walk between these two.")),xn&&!xn.sum.bad){let s=xn.sum,r=le("div","sum");r.appendChild(le("strong","",Fi(s.dist))),r.appendChild(le("strong","",xs(s.end-xn.w.start))),r.appendChild(le("span","",`${s.ferry?xs(s.ferry)+" of that on a ferry. ":""}Leave now and arrive about ${es(s.end)}, Amsterdam time.`)),n.appendChild(r),ue(n,"Preview on foot",pg(xn.legs),()=>Fa(!1),"act go"),ue(n,"Preview from the air","",()=>Fa(!0),"act"),fg(n),ue(n,"Swap start and finish","",()=>{let a=sg();De={k:"pt",x:sn.x,z:sn.z,n:sn.n},sn={x:+a[0].toFixed(1),z:+a[1].toFixed(1),n:a[2]=="Where I am standing"||a[2]=="My real location"?Ua(a[0],a[1]):a[2]},ts(),ke()});let o=ue(n,"Pace",`${_s[Ui][0]}, ${_s[Ui][1]} km/h`,()=>{Ui=(Ui+1)%4,ts(!0),ke()});o._adj=a=>{Ui=pi(Ui+a,0,3),ts(!0),ke()},ue(n,"Save as a walk","",()=>{let a={...Ah(),name:xn.w.name.slice(0,60),pace:Ui,stops:xn.w.stops.map((l,c)=>c?[...l]:[+l[0].toFixed(1),+l[1].toFixed(1),De.k=="pt"?l[2]:Ua(l[0],l[1]),0])};Ne.length==1&&!Ne[0].stops.length&&(Ne=[]),Ne.push(a),qn=Ne.length-1,wn(),ns("walk"),et.toast("Saved with your walks")}),n.appendChild(le("h3","","Directions"));for(let a of xn.legs)for(let l of a.dirs)ue(n,l.t,l.ferry?"":Fi(l.len),()=>et.focus(l.x,l.z,""),"dir")}let i=po.filter(s=>!(sn&&s.t.x==sn.x&&s.t.z==sn.z&&s.f.k==De.k&&s.f.x==(De.k=="pt"?De.x:void 0)));if(i.length){n.appendChild(le("h3","","Recent"));for(let s of i)ue(n,s.t.n,"from "+(s.f.k=="pt"?s.f.n:s.f.k=="gps"?"my real location":"where I stand"),()=>{if(sn={...s.t},s.f.k=="gps"){De={k:"gps"},ts(!0),fd();return}De={...s.f},ts(),ke(),Ga()})}}function ka(n,t,e){let i=ri();if(i.stops.length>=40){et.toast("That is the most stops one walk can hold");return}if(!et.inside(n,t)){et.toast("That is outside this map");return}if(!Li(n,t,250)){et.toast("No footpath near there");return}i.stops.push([+n.toFixed(1),+t.toFixed(1),e||Ua(n,t),0]),et.toast(`${vs(i.stops.length-1)}  ${i.stops[i.stops.length-1][2]} added to ${i.name}`),wn()}var vs=n=>n<26?String.fromCharCode(65+n):String(n+1);function Ua(n,t){let e=null,i=22;for(let s of et.lms){let r=Math.hypot(s.x-n,s.z-t);r<Math.max(i,38)&&(!e||r<i)&&(e=s.n,i=Math.min(r,22))}for(let s of Ch(n,t,18)){let r=Math.hypot(s.x-n,s.z-t);Ye[Ba[s.c][0]]&&r<i&&(i=r,e=s.n)}return e||Ra(n,t)||"Point on the map"}function og(){let n=ri();if(n.stops.length<4){et.toast("Add at least four stops first");return}let t=n.stops.map(u=>ig(u[0],u[1]));if(t.some(u=>!u))return;let e=Yf(t),i=t.length,s=u=>{let f=0;for(let p=1;p<i;p++)f+=e[u[p-1]][u[p]];return f+(n.loop?e[u[i-1]][u[0]]:0)},r=[0],o=new Set([...Array(i).keys()].slice(1));for(;o.size;){let u=r[r.length-1],f=-1;for(let p of o)(f<0||e[u][p]<e[u][f])&&(f=p);r.push(f),o.delete(f)}let a=Math.min(s(r)),l=!0,c=[...Array(i).keys()];for(s(c)<=a&&(r=c,a=s(c));l;){l=!1;for(let u=1;u<i;u++)for(let f=u;f<i;f++)for(let p of[0,1]){let m;if(p==0)m=r.slice(0,u).concat(r.slice(u,f+1).reverse(),r.slice(f+1));else{m=r.slice();let[g]=m.splice(u,1);m.splice(f,0,g)}let y=s(m);y<a-.5&&(r=m,a=y,l=!0)}}let h=Se.dist;n.stops=r.map(u=>n.stops[u]),wn(),et.toast(h-Se.dist>20?`Reordered. ${Fi(h-Se.dist)} shorter`:"Already in the shortest order")}var qs="";function ZM(){for(let n of document.querySelectorAll("#tabs button[data-t]"))n.onclick=()=>{ns(n.dataset.t)};Ue("#find").oninput=n=>{qs=n.target.value,$e!="go"&&!($e=="route"&&Tn)?ns("go"):ke()};for(let n of document.querySelectorAll("#lvf button[data-k]"))n.onclick=()=>n.dataset.k=="map"?et.openMenu():rd(n.dataset.k);Ue("#pgo").onclick=()=>{if($t&&$t.live){et.toast("End the walk first");return}et.goto()},Ue("#proute").onclick=()=>xo(et.mapC.x,et.mapC.z,et.pickName()),Ue("#padd").onclick=()=>ka(et.mapC.x,et.mapC.z,et.pickName())}function ns(n){n!="route"&&(Tn=null);let t=Xs;n=="walk"&&(Xs=!1),n=="route"&&(Xs=!0,$e!="route"&&sn&&De.k=="here"&&ts(!0)),$e=n,vn=-1,t!=Xs&&go(),YM();for(let e of document.querySelectorAll("#tabs button[data-t]"))e.classList.toggle("on",e.dataset.t==n);n=="show"&&et.X.check().then(()=>{$e=="show"&&ke()}),Ue("#find").style.display=n=="go"||Tn?"":"none",ke()}var za=n=>{let t=["go","route","walk","show"];ns(t[(t.indexOf($e)+n+3)%3])},ue=(n,t,e,i,s)=>{let r=le("button","row "+(s||""));return r.appendChild(le("span","a",t)),e&&r.appendChild(le("span","b",e)),r.onclick=i,n.appendChild(r),r};function gd(){let n=Ws(qs.trim()),t=[];if(!n)return et.lms.map(o=>[o.n,"",o.x,o.z]);let e=n.match(/^(.*\D)\s*(\d+)\s*[a-z]?$/);if(e){let o=e[1].trim();for(let a in si.hn){let l=Ws(a);if(!l.startsWith(o))continue;let c=si.hn[a],h=null;for(let u=0;u<c.length;u+=3)(h==null||Math.abs(c[u]-e[2])<Math.abs(c[h]-e[2]))&&(h=u);h!=null&&t.push([a+" "+c[h],c[h]==e[2]?"Address":"Nearest number",c[h+1]/10,c[h+2]/10,l.length])}if(t.sort((a,l)=>a[4]-l[4]),t.length)return t.slice(0,12)}let i=o=>{o=Ws(o);let a=o.indexOf(n);return a<0?-1:(a==0?0:o[a-1]==" "?1:3)+o.length/200},s=[];for(let o of et.lms){let a=i(o.n);a>=0&&s.push([a-.6,o.n,"Landmark",o.x,o.z])}et.H.names.forEach((o,a)=>{let l=i(o);if(l>=0){let c=et.H.lab.filter(u=>u[0]==a),h=c[c.length>>1];h&&s.push([l-.3,o,"Street or water",h[1],h[2]])}});for(let o of Ni){let a=i(o.n);a>=0&&s.push([a,o.n,o.k+(o.l&&o.l.length?" "+o.l.join(", "):""),o.x,o.z])}if(s.length<4)for(let o of Ni)Ws(o.k).includes(n)&&s.push([2+Math.hypot(o.x-et.mapC.x,o.z-et.mapC.z)/1e4,o.n,o.k,o.x,o.z]);let r=new Set;return s.sort((o,a)=>o[0]-a[0]).filter(o=>{let a=o[1]+o[2]+Math.round(o[3]/60)+Math.round(o[4]/60);return r.has(a)?!1:(r.add(a),!0)}).slice(0,50).map(o=>o.slice(1))}var Gs=0;function ke(){let n=Ue("#list"),t=n.scrollTop;n.innerHTML="";let e=ri();if($e=="go"){let i=gd();for(let[s,r,o,a]of i)ue(n,s,r,()=>{et.focus(o,a,s),vn=-1,Eh()});i.length||n.appendChild(le("p","","Nothing by that name in this area."))}if($e=="route"&&$M(n),$e=="show"){ue(n,"Places on corners",Ye.corner?"First":"Off",()=>{Ye.corner=Ye.corner?0:1,Na(),ke()},Ye.corner?"yes":"");for(let[i,s]of Ba)ue(n,s,Ye[i]?"On":"Off",()=>{Ye[i]=Ye[i]?0:1,Na(),ke()},Ye[i]?"yes":"");n.appendChild(le("p","note","Names appear beside you as you walk, and on the map when you zoom in. Opening hours come from OpenStreetMap volunteers, so check before a special trip.")),n.appendChild(le("h3","","This app"));{let i=ue(n,"Time of day",et.X.clock(),()=>{et.X.time(1),ke()});i._adj=s=>{et.X.time(s*.5),ke()}}{let i=et.X.db,s=et.X.ready();ue(n,"Use without internet",i.busy?`Saving, ${Math.round(i.have)} of ${Math.round(i.mb)} MB`:i.err?i.err:s?"Ready":i.none?"Not available in this browser":`Save ${Math.max(1,Math.round(i.mb-i.have))} MB`,()=>{if(!i.none){if(s){et.toast("The whole city is saved on this device");return}et.X.saveAll(()=>{$e=="show"&&ke()}),ke()}},s?"yes":"")}et.X.phone&&ue(n,"Swipe the screen to look",et.X.swipe()?"On":"Off",()=>{et.X.swipe(!et.X.swipe()),ke()},et.X.swipe()?"yes":""),ue(n,"Look up and down",et.ST.inv?"Inverted":"Normal",()=>{et.ST.inv=!et.ST.inv,et.saveSt(),ke()}),ue(n,"Graphics",et.QL().n,()=>{et.setQ((et.ST.q+1)%3),ke()}),ue(n,"Speed report","",()=>et.X.report())}if($e=="walk"){let i=le("input","name");if(i.value=e.name,i.setAttribute("aria-label","Name of this walk"),i.onchange=()=>{e.name=i.value.trim()||e.name,Na(),ke()},i.onkeydown=r=>{r.code=="Enter"&&i.blur(),r.stopPropagation()},n.appendChild(i),e.stops.length||n.appendChild(le("p","note","Move the map to where you want to start, then add a stop. Add a second stop and the route appears.")),Se&&e.stops.length>1){let r=le("div","sum");r.appendChild(le("strong","",Fi(Se.dist))),r.appendChild(le("strong","",xs(Se.end-e.start)));let o=[`${xs(Se.walk)} walking`];Se.stay&&o.push(`${xs(Se.stay)} at stops`),Se.ferry&&o.push(`${xs(Se.ferry)} on ferries`),r.appendChild(le("span","",`${es(e.start)} to ${es(Se.end)}. ${o.join(", ")}.`)),Se.bad&&r.appendChild(le("span","bad","One stop cannot be reached on foot.")),n.appendChild(r)}e.stops.forEach((r,o)=>{let a=ue(n,r[2],"",()=>{et.focus(r[0],r[1],r[2]),et.padOn()||a.classList.toggle("open")},"stop");a.dataset.i=o,a.prepend(le("i","",vs(o)));let l=le("span","b",(Se.arr[o]!=null&&e.stops.length>1?es(Se.arr[o]):"")+(r[3]?`, stay ${r[3]} min`:""));a.appendChild(l);let c=le("div","tools"),h=(u,f,p)=>{let m=le("u","",u);m.title=f,m.setAttribute("role","button"),m.setAttribute("aria-label",f),m.onclick=y=>{y.stopPropagation(),p()},c.appendChild(m)};h("\u22125","Stay 5 minutes less",()=>ld(o,-5)),h("+5","Stay 5 minutes longer",()=>ld(o,5)),h("\u2191","Move earlier",()=>dd(o,-1)),h("\u2193","Move later",()=>dd(o,1)),h("Remove","Remove this stop",()=>ag(o)),a.appendChild(c),a._adj=u=>ld(o,u*5)});let s=ue(n,"Pace",`${_s[e.pace][0]}, ${_s[e.pace][1]} km/h`,()=>{e.pace=(e.pace+1)%4,wn()});if(s._adj=r=>{e.pace=pi(e.pace+r,0,3),wn()},s=ue(n,"Set off at",es(e.start),()=>{e.start=(e.start+30)%1440,wn()}),s._adj=r=>{e.start=(e.start+r*15+1440)%1440,wn()},ue(n,"Finish back at the start",e.loop?"Yes":"No",()=>{e.loop=!e.loop,wn()}),e.stops.length>1&&!Se.bad){ue(n,"Preview on foot","",()=>Fa(!1),"act"),ue(n,"Preview from the air","",()=>Fa(!0),"act"),fg(n),e.stops.length>3&&ue(n,"Find the shortest order","",og),ue(n,"Save for phone maps","GPX file",JM),ue(n,"Save the directions","Text file",KM),ue(n,"Send to another device","Link or code",()=>et.X.send(e)),n.appendChild(le("h3","","Directions"));let r=0;yr.forEach((o,a)=>{n.appendChild(le("h4","",`${vs(Se.seq[a])} to ${vs(Se.seq[a+1])}, ${Fi(o.d)}, ${xs(o.m)}`));for(let l of o.dirs)ue(n,l.t,l.ferry?"":Fi(l.len),()=>et.focus(l.x,l.z,""),"dir")})}n.appendChild(le("h3","","Your walks")),Ne.forEach((r,o)=>ue(n,r.name,o==qn?"Open":r.stops.length+(r.stops.length==1?" stop":" stops"),()=>{qn=o,Gs=0,wn(),ke(),Ga()},o==qn?"yes":"")),ue(n,"Start a new walk","",()=>{Ne.push(Ah()),qn=Ne.length-1,wn(),ke()}),ue(n,"Bring in a walk","Link or GPX file",()=>et.X.bring()),ue(n,Gs?"Press again to delete "+e.name:"Delete this walk","",()=>{if(!Gs){Gs=1,ke(),setTimeout(()=>{Gs&&(Gs=0,$e=="walk"&&ke())},4e3);return}Gs=0,Ne.splice(qn,1),Ne.length||(Ne=[Ah()]),qn=pi(qn,0,Ne.length-1),wn(),ke()},Gs?"warn":"")}n.scrollTop=t,Eh()}var ld=(n,t)=>{let e=ri().stops[n];e[3]=pi((e[3]||0)+t,0,240),wn()},dd=(n,t)=>{let e=ri().stops,i=n+t;i<0||i>=e.length||([e[n],e[i]]=[e[i],e[n]],vn>=0&&(vn+=t),wn())},ag=n=>{ri().stops.splice(n,1),wn()},vo=()=>[...document.querySelectorAll("#list .row")];function Eh(){let n=vo();vn>=n.length&&(vn=n.length-1),n.forEach((t,e)=>t.classList.toggle("sel",e==vn))}function Nh(n){let t=vo();if(!t.length)return;vn=pi(vn+n,0,t.length-1),Eh(),t[vn].scrollIntoView({block:"nearest"});let e=t[vn];if(e.dataset.i!=null){let i=ri().stops[e.dataset.i];et.focus(i[0],i[1],i[2],1)}}function Uh(n){let t=vo()[vn];return t&&t._adj?(t._adj(n),!0):!1}function xd(){let n=vo()[vn];return n?(n.click(),!0):!1}function vd(){vn>=0&&(vn=-1,Eh())}var _d=()=>{let n=vo()[vn];return n&&n.dataset.i!=null?+n.dataset.i:-1},Fh=n=>{let t=_d();return t<0?!1:(dd(t,n),vo()[vn]?.scrollIntoView({block:"nearest"}),!0)},yd=()=>{let n=_d();return n<0?!1:(ag(n),!0)};function bd(){$e=$e||"go",Tn=null,qs=Ue("#find").value="",$e=="route"&&sn&&De.k=="here"&&!($t&&$t.live)&&ts(!0),ns($e)}function Ga(){let n=br().w.stops;if(Xs&&xn)for(let a of xn.legs)a&&(n=n.concat(a.pts));if(!n.length)return;let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let a of n)t=Math.min(t,a[0]),e=Math.max(e,a[0]),i=Math.min(i,a[1]),s=Math.max(s,a[1]);et.mapC.x=(t+e)/2,et.mapC.z=(i+s)/2,et.stopGlide();let r=Ue("#map").clientWidth,o=Ue("#map").clientHeight;et.mapC.s=pi(Math.min(r*.82/(e-t+60),o*.78/(s-i+60))/.6,.25,6)}function lg(n,t,e){let i=le("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3),et.toast(`Saved ${n} to your Downloads folder`)}var cg=()=>ri().name.replace(/[^\p{L}\d ._-]/gu,"").trim()||"Walk",cd=n=>n.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]);function hg(){let n=ri(),t=(i,s)=>{let[r,o]=Ih(i,s);return`lat="${r.toFixed(6)}" lon="${o.toFixed(6)}"`},e=`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Amsterdam walk planner" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${cd(n.name)}</name><desc>${Fi(Se.dist)}, ${xs(Se.end-n.start)}. Map data (c) OpenStreetMap contributors</desc></metadata>
`;n.stops.forEach((i,s)=>{e+=`<wpt ${t(i[0],i[1])}><name>${vs(s)} ${cd(i[2])}</name>${i[3]?`<desc>Stay ${i[3]} min</desc>`:""}</wpt>
`}),e+=`<trk><name>${cd(n.name)}</name>
`;for(let i of yr)e+=`<trkseg>
`+i.pts.map(s=>`<trkpt ${t(s[0],s[1])}/>`).join(`
`)+`
</trkseg>
`;return e+`</trk>
</gpx>
`}function ug(){let n=ri(),t=`${n.name}\r
${Fi(Se.dist)}, ${xs(Se.end-n.start)} in all, ${es(n.start)} to ${es(Se.end)} at ${_s[n.pace][1]} km/h\r
`;return yr.forEach((e,i)=>{let s=n.stops[Se.seq[i]],r=n.stops[Se.seq[i+1]];t+=`\r
${vs(Se.seq[i])}  ${s[2]}${i==0?"":", arrive "+es(Se.arr[i])}${s[3]?`, stay ${s[3]} min`:""}\r
`;for(let o of e.dirs)t+=`   ${o.t}${o.ferry?"":", "+Fi(o.len)}\r
`;i==yr.length-1&&(t+=`\r
${vs(Se.seq[i+1])}  ${r[2]}, arrive ${es(Se.arr[i+1])}\r
`)}),t+`\r
Map data (c) OpenStreetMap contributors\r
`}var JM=()=>lg(cg()+".gpx","application/gpx+xml",hg()),KM=()=>lg(cg()+" directions.txt","text/plain",ug()),Q0=["#ff8a5c","#ffd166","#c792ea","#7bdff2","#a5e887","#9fb4ff","#ff6fae"];function Md(n,t,e,i,s,r){let o=(l,c,h=20)=>l>-h&&c>-h&&l<s+h&&c<r+h;if(Ye.tram){n.strokeStyle="#ffffff55",n.lineWidth=pi(i*1.1,1,2.5),n.beginPath();for(let l of si.trams)if(o(t(l[0]/10),e(l[1]/10),500)){n.moveTo(t(l[0]/10),e(l[1]/10));for(let c=2;c<l.length;c+=2)n.lineTo(t(l[c]/10),e(l[c+1]/10))}n.stroke()}if(i>1){n.font='500 12px "Segoe UI",system-ui',n.textAlign="center";let l=[];for(let c of et.H.lab){let h=t(c[1]),u=e(c[2]);if(!o(h,u))continue;let f=et.H.names[c[0]],p=f.length*6.4;l.some(m=>Math.abs(m[0]-h)<(m[2]+p)/2+8&&Math.abs(m[1]-u)<16||m[3]==f&&Math.hypot(m[0]-h,m[1]-u)<260)||(l.push([h,u,p,f]),n.lineWidth=3,n.strokeStyle="#15181cb0",n.strokeText(f,h,u),n.fillStyle=c[3]?"#bfe0ff":"#e9e4da",n.fillText(f,h,u))}}let a=br().legs;if(a.length){for(let[l,c]of[["#15181c",9],["#ff9d1f",5]]){n.strokeStyle=l,n.lineWidth=c,n.lineJoin=n.lineCap="round";for(let h of a)if(h)for(let u of h.parts)n.setLineDash(u.k==1&&c==5?[4,9]:[]),n.beginPath(),u.pts.forEach((f,p)=>p?n.lineTo(t(f[0]),e(f[1])):n.moveTo(t(f[0]),e(f[1]))),n.stroke()}n.setLineDash([])}if(i>.55){let l=[],c=Math.hypot(s,r);for(let h of Ni){if(!Ye[Ba[h.c][0]]||h.c==5&&i<1.2||i<1.1&&h.c!=6&&h.c!=3)continue;let u=t(h.x),f=e(h.z);if(o(u,f)&&(n.fillStyle="#15181c",n.beginPath(),n.arc(u,f,4.6,0,7),n.fill(),n.fillStyle=Q0[h.c],n.beginPath(),n.arc(u,f,3.4,0,7),n.fill(),i>2.1||h.c==6&&i>1.1)){let p=h.n+(h.l&&h.l.length?"  "+h.l.join(" "):""),m=p.length*6.2;if(l.some(y=>Math.abs(y[0]-u)<(y[2]+m)/2+4&&Math.abs(y[1]-f)<14))continue;l.push([u,f,m]),n.font='500 12px "Segoe UI",system-ui',n.textAlign="center",n.lineWidth=3,n.strokeStyle="#15181c",n.strokeText(p,u,f-8),n.fillStyle=Q0[h.c],n.fillText(p,u,f-8)}}}}function Sd(n,t,e,i){if($t&&$t.live&&$t.raw){let s=$t.raw,r=t(s.x),o=e(s.z);n.fillStyle="#3d8bff33",n.beginPath(),n.arc(r,o,Math.max(9,s.r*(i||1)),0,7),n.fill(),n.fillStyle="#3d8bff",n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.arc(r,o,7,0,7),n.fill(),n.stroke()}br().w.stops.forEach((s,r)=>{let o=t(s[0]),a=e(s[1]);n.fillStyle="#fff",n.strokeStyle="#15181c",n.lineWidth=2,n.beginPath(),n.arc(o,a,12,0,7),n.fill(),n.stroke(),n.fillStyle="#15181c",n.font='700 13px "Segoe UI",system-ui',n.textAlign="center",n.fillText(vs(r),o,a+4.5)})}var Vs,_r=[],fo=[],pd=[],mo=[];function go(){Vs&&(et.scene.remove(Vs),Vs.geometry.dispose(),Vs.material.dispose(),Vs=null),pd.forEach(n=>n.e.remove()),pd=br().w.stops.map((n,t)=>{let e=le("div","pin");return e.appendChild(le("b","",vs(t))),e.appendChild(le("span","",n[2])),Ue("#tags").appendChild(e),{e,x:n[0],z:n[1],y:et.terr(n[0],n[1])+4.6}}),Vs=G0(et,br().legs),Vs&&et.scene.add(Vs)}function jM(){let n="varying vec3 vW;varying vec3 vC;",t="attribute vec3 color;"+n+"void main(){vW=position;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",e=n+"void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vC;if(vC.r<.2){vec2 b=n.y>.5||n.y<-.5?vW.xz:vec2(dot(vW.xz,vec2(-n.z,n.x)),vW.y);a=vec3(.30,.22,.17)*(.8+.4*h1(floor(b/vec2(.22,.07))));}vec3 c=shade(a,n,vW,max(L.r,.35),L.g)+(vC.r<.2?a*vec3(1.,.72,.42)*.42:vec3(0.));gl_FragColor=vec4(tone(fogit(c,vW)),1.);}",i=(s,r,o,a)=>{let l=new We;l.setAttribute("position",new se(s,3)),l.setAttribute("color",new se(r,3)),l.setIndex(o);let c=new Ke(l,et.mat(t,e,{},a));return c.frustumCulled=!1,c.renderOrder=3,et.scene.add(c),c};{let s=[],r=[],o=[];for(let a of si.trams){let l=[];for(let c=0;c<a.length;c+=2){let h=[a[c]/10,a[c+1]/10],u=l[l.length-1];if(u){let f=Math.ceil(Math.hypot(h[0]-u[0],h[1]-u[1])/8);for(let p=1;p<=f;p++)l.push([u[0]+(h[0]-u[0])*p/f,u[1]+(h[1]-u[1])*p/f])}else l.push(h)}for(let c of[-.72,.72]){let h=s.length/3;l.forEach((u,f)=>{let p=l[Math.max(0,f-1)],m=l[Math.min(l.length-1,f+1)],y=m[0]-p[0],g=m[1]-p[1],x=Math.hypot(y,g)||1,S=-g/x,C=y/x;for(let w of[-.03,.03]){let A=u[0]+S*(c+w),_=u[1]+C*(c+w);s.push(A,et.terr(A,_)+.075,_),r.push(.3,.3,.31)}if(f){let w=h+f*2;o.push(w-2,w-1,w,w-1,w+1,w)}})}}et.ST.rails=i(s,r,o,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})}{let s=[],r=[],o=[],a=(l,c,h,u,f)=>{let p=s.length/3;s.push(...l,...c,...h,...u);for(let m=0;m<4;m++)r.push(...f);o.push(p,p+1,p+2,p,p+2,p+3)};for(let[l,c]of si.pas){let h=[];for(let y=0;y<l.length;y+=2)h.push([l[y]/10,l[y+1]/10]);let u=h.map((y,g)=>{let x=h[Math.max(0,g-1)],S=h[Math.min(h.length-1,g+1)],C=S[0]-x[0],w=S[1]-x[1],A=Math.hypot(C,w)||1,_=c/2-.02;return[[y[0]-w/A*_,y[1]+C/A*_],[y[0]+w/A*_,y[1]-C/A*_],et.terr(y[0],y[1])]}),f=[.1,.1,.1],p=[.33,.27,.23],m=3.26;for(let y=1;y<u.length;y++){let[g,x,S]=u[y-1],[C,w,A]=u[y];a([g[0],S,g[1]],[C[0],A,C[1]],[C[0],A+m,C[1]],[g[0],S+m,g[1]],f),a([x[0],S,x[1]],[w[0],A,w[1]],[w[0],A+m,w[1]],[x[0],S+m,x[1]],f),a([g[0],S+m,g[1]],[C[0],A+m,C[1]],[w[0],A+m,w[1]],[x[0],S+m,x[1]],f),a([g[0],S+.03,g[1]],[C[0],A+.03,C[1]],[w[0],A+.03,w[1]],[x[0],S+.03,x[1]],p)}}i(s,r,o)}for(let s=0;s<14;s++){let r=le("div","poi");Ue("#tags").appendChild(r),_r.push(r)}for(let s=0;s<16;s++){let r=le("div","num");Ue("#tags").appendChild(r),fo.push(r)}for(let s in si.hn){let r=si.hn[s];for(let o=0;o<r.length;o+=3){let a=r[o+1]/10,l=r[o+2]/10,c="n"+(a/50|0)+","+(l/50|0),h=Hs.get(c);h||Hs.set(c,h=[]),h.push([r[o],a,l])}}}function Ch(n,t,e,i=""){let s=[],r=Math.ceil(e/50);for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){let l=Hs.get(i+((n/50|0)+o)+","+((t/50|0)+a));l&&s.push(...l)}return s}var uo=new k;function hd(n,t,e,i,s,r){return uo.set(t,e,i).project(et.cam),uo.z>1||Math.abs(uo.x)>1||Math.abs(uo.y)>.95?null:[(uo.x*.5+.5)*s,(-uo.y*.5+.5)*r]}function wd(n){let t=et.P,e=innerWidth,i=innerHeight,s=c=>{c._o&&(c.style.opacity=0,c._o=0)},r=(c,h,u=1)=>{c.style.transform=`translate(-50%,-100%) translate(${h[0]|0}px,${h[1]|0}px)`,c._o!=u&&(c.style.opacity=u,c._o=u)};for(let c of pd){let h=Math.hypot(c.x-t.x,c.z-t.z),u=!n&&h<(t.fly||$t&&$t.air?2500:600)&&hd(c.e,c.x,c.y,c.z,e,i);u?r(c.e,u):s(c.e)}if(mo=[],n||t.y-et.terr(t.x,t.z)>45){_r.forEach(s),fo.forEach(s);return}let o=[];for(let c of Ch(t.x,t.z,90)){let h=Ye.corner&&c.cr;if(!h&&!Ye[Ba[c.c][0]])continue;let u=Math.hypot(c.x-t.x,c.z-t.z);u>(c.c==6||h?88:42)||u<1.5||o.push([u,c,h?u-XM:u])}o.sort((c,h)=>c[2]-h[2]);let a=[],l=0;for(let[c,h]of o){if(l>=_r.length)break;let u=et.terr(h.x,h.z)+(h.c==6?3.4:2.9),f=hd(0,h.x,u,h.z,e,i);if(!f)continue;let p=h.n.length*7+30;if(a.some(y=>Math.abs(y[0]-f[0])<(y[2]+p)/2&&Math.abs(y[1]-f[1])<24)||!tg(h.x,h.z,c))continue;a.push([f[0],f[1],p]);let m=_r[l++];m._p!=h&&(m._p=h,m.className="poi k"+h.c+(h.cr&&Ye.corner?" crn":""),m.textContent=h.n,h.l&&h.l.length&&m.appendChild(le("span","",h.l.join("  ")))),r(m,f),mo.push([h,f,c,m])}for(;l<_r.length;l++)s(_r[l]);if(l=0,Ye.num){let c=[];for(let u of Ch(t.x,t.z,26,"n")){let f=Math.hypot(u[1]-t.x,u[2]-t.z);f<26&&c.push([f,u])}c.sort((u,f)=>u[0]-f[0]);let h=[];for(let[u,f]of c){if(l>=fo.length)break;let p=hd(0,f[1],et.terr(f[1],f[2])+1.9,f[2],e,i);if(!p||h.some(y=>Math.abs(y[0]-p[0])<30&&Math.abs(y[1]-p[1])<20)||!tg(f[1],f[2],u))continue;h.push(p);let m=fo[l++];m._n!=f[0]&&(m._n=f[0],m.textContent=f[0]),r(m,p)}}for(;l<fo.length;l++)s(fo[l])}function tg(n,t,e){let i=et.P,s=Math.ceil(e/1.2),r=0;for(let o=1;o<s;o++){let a=o/s;if(et.cell(i.x+(n-i.x)*a,i.z+(t-i.z)*a)==1&&(r+=e/s,r>9))return!1}return!0}function Td(){let n=null,t=1e9;for(let[e,i,s]of mo){let r=Math.abs(i[0]-innerWidth/2)+Math.abs(i[1]-innerHeight/2)*.6+s*6;s<30&&r<t&&Math.abs(i[0]-innerWidth/2)<innerWidth*.22&&(t=r,n=e)}return n}var Ad=n=>[n.n,n.k+(n.l&&n.l.length?", line "+n.l.join(", "):""),[n.cr?`On the corner of ${n.cr.a} and ${n.cr.b}`:"",n.a,n.o?"Outdoor seating":"",n.h?"Hours: "+n.h.replace(/;\s*/g,"; ").replace(/\bPH off\b/,"closed on public holidays"):""].filter(Boolean).join(`
`)||"No more details on the map."],Ed=(n,t)=>Ra(n,t),QM=()=>({P:et.P,terr:et.terr,inside:et.inside,toast:et.toast,local:et.X.local,plan:Lh,pace:n=>_s[n.pace][1],clock:n=>es(et.X.nowMin()+n),changed:()=>go(),goto:(n,t,e)=>{et.closeMenu(),et.fade(()=>{et.P.x=n,et.P.z=t,et.P.y=et.terr(n,t),et.P.yaw=e,et.P.fly=!1})},ended:n=>{$t=null,go(),et.P.pitch=0,et.place(n[0],n[1],null)}});function Rh(n,t,e,i){if($t&&!$t.live&&is("stop"),t=t||br(),!t.legs.length||t.sum.bad)return;$t=nd(QM(),t,n,e,i),go()}function fg(n){ue(n,"Follow it for real","Uses your location",()=>Rh(!1),"act"),ue(n,"Practise following it","Works anywhere",()=>Rh(!0),"act")}function Cd(){let n=od(),t=Ue("#resume");if(!n){Th();return}Ue("#rsn").textContent=n.w.name,t.classList.add("on"),Ue("#rsy").onclick=()=>{t.classList.remove("on");let e=Lh(n.w);e.sum.bad||Rh(!1,e,n.s,(Date.now()-n.t)/1e3)},Ue("#rsx").onclick=()=>{t.classList.remove("on"),Th()}}var dg=(n,t)=>{let e=1e9;for(let i of t)e=Math.min(e,i>n?i-n:(n-i)*2.2);return e<14?4:Math.min(20,4+(e-14)*.36)},pg=n=>{let t=0,e=0;for(let i of n){let s=i.dirs.map(r=>r.s).concat(i.d);for(let r=0;r<i.d;r+=4)t+=4/(_s[Ui][1]/3.6*dg(r,s))}return t<75?`about ${Math.max(10,Math.round(t/10)*10)} seconds`:`about ${Math.round(t/60)} min`};function Fa(n){$t&&$t.live&&gs(!0);let{w:t,legs:e,sum:i}=br(),s=[],r=[],o=0;e.forEach((a,l)=>{let c=o;for(let u of a.dirs)r.push([c+u.s,u]);let h=0;a.parts.forEach(u=>u.pts.forEach((f,p)=>{let m=s[s.length-1],y=m?Math.hypot(f[0]-m[0],f[1]-m[1]):0;(!m||y>.05)&&(o+=y,s.push([f[0],f[1],o,u.k==1]))})),r.push([o,{t:"Arrive at "+t.stops[i.seq[l+1]][2],stop:1}])}),$t={pts:s,marks:r,len:o,s:0,air:n,sp:n?16:4,auto:!n,v:4,pace:_s[t.pace][1],end:t.stops[i.seq[i.seq.length-1]],pause:!1,yo:0,po:0,k:0},et.closeMenu(),et.fade(()=>{let a=Oa(0),l=Oa(8);et.P.yaw=Math.atan2(a[0]-l[0],a[1]-l[1]),et.P.fly=!1,$t.yaw=et.P.yaw,_o(0,{lx:0,ly:0},1)}),document.body.classList.add("tour"),Ph()}function Oa(n){let t=$t.pts;n=pi(n,0,$t.len);let e=$t.k;for(t[e][2]>n&&(e=0);e<t.length-2&&t[e+1][2]<n;)e++;$t.k=e;let i=t[e],s=t[e+1]||i,r=(n-i[2])/(s[2]-i[2]||1);return[i[0]+(s[0]-i[0])*r,i[1]+(s[1]-i[1])*r,s[3]]}function _o(n,t,e){if($t.live){sd(n,t);return}let i=et.P,s=$t;if(!s.pause){if(s.auto){let h=dg(s.s,s.marks.map(u=>u[0]));s.v+=(h-s.v)*(1-Math.exp(-n*2.5)),s.sp=s.v}s.s=Math.min(s.len,s.s+n*s.pace/3.6*s.sp*(1+(t.run||0)*2))}let r=Oa(s.s),o=Oa(s.s+(s.air?45:6+s.sp*.8)),a=s.s>=s.len-.5?s.end&&Math.hypot(s.end[0]-r[0],s.end[1]-r[1])>1.5?Math.atan2(r[0]-s.end[0],r[1]-s.end[1]):s.yaw:Math.atan2(r[0]-o[0],r[1]-o[1]),l=(a-s.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;s.yaw+=e?l:l*(1-Math.exp(-n*(s.air?1.6:2.2+s.sp*.2))),s.yo=(s.yo-t.lx*2.2*n)*(t.lx?1:Math.exp(-n*.9)),s.po=pi((s.po-t.ly*1.4*n)*(t.ly?1:Math.exp(-n*.9)),-1,1.1),i.yaw=s.yaw+s.yo,i.pitch=(s.air?-.62:-.03)+s.po;let c=et.terr(r[0],r[1]);if(s.air){i.x=r[0]+Math.sin(s.yaw)*48,i.z=r[1]+Math.cos(s.yaw)*48;let h=c+52;i.y=e?h:i.y+(h-i.y)*(1-Math.exp(-n*2)),i.fly=!0}else{i.x=r[0],i.z=r[1];let h=r[2]?.9:c+.04;i.y=e?h:i.y+(h-i.y)*(1-Math.exp(-n*9)),i.fly=!1,i.vx=s.pause?0:1.2,i.vz=0,i.bob+=s.pause?0:n*2.2,i.ground=!0}((s.f=(s.f||0)+1)%8==0||e)&&Ph(),s.s>=s.len&&!s.pause&&(s.pause=!0,Ph())}function Ph(){let n=$t,t=Ue("#tour");if(!n)return;let e=n.marks.find(a=>a[0]>n.s+1),i=[...n.marks].reverse().find(a=>a[0]<=n.s+1),s=n.len-n.s,r=e&&e[0]-n.s<Math.max(25,n.sp*6),o=r?n.marks[n.marks.indexOf(e)+1]:e;Ue("#tnow").textContent=n.s>=n.len?"You have arrived":r?e[1].t:i?i[1].t:"",Ue("#tnext").textContent=n.s>=n.len?"":o?`Then in ${Fi(o[0]-n.s)}: ${o[1].t}`:"",Ue("#tleft").textContent=`${Fi(s)} to go`,Ue("#tsp").textContent=n.pause?"Paused":n.auto?"Quick, slower at turns":n.sp+"\xD7 walking speed",Ue("#tbar i").style.width=n.s/n.len*100+"%"}function is(n){let t=$t;if(!t)return;if(t.live){n=="stop"&&gs();return}let e=[1,2,4,8,16,32];if(n=="pause"&&(t.s>=t.len&&(t.s=0,t.k=0),t.pause=!t.pause),(n=="slow"||n=="fast")&&(t.auto?(t.auto=!1,t.sp=n=="slow"?4:16):t.sp=e[pi(e.indexOf(t.sp)+(n=="slow"?-1:1),0,5)]),n=="air"&&(t.air=!t.air,t.auto=!t.air,t.sp=t.air?16:4,t.v=4,t.yo=t.po=0,_o(0,{lx:0,ly:0},1)),n=="back"&&(t.s=Math.max(0,([...t.marks].reverse().find(i=>i[0]<t.s-6)||[0])[0]),t.k=0),n=="next"&&(t.s=(t.marks.find(i=>i[0]>t.s+3)||[t.len])[0]),n=="stop"){let i=Oa(t.s);$t=null,document.body.classList.remove("tour"),et.P.pitch=0,et.place(i[0],i[1],null),et.toast("Preview ended. Carry on from here");return}Ph()}var tS={from:Dh,to:rg,get j(){return xn},get recent(){return po},ask:()=>Tn,tab:()=>$e,lasts:pg},eS={list:()=>eg,by:ng},nS={W:ri,add:ka,calc:wn,get sum(){return Se},get legs(){return yr},get walks(){return Ne},shortest:og,places:()=>Ni,search:n=>(qs=n,gd()),startTour:Fa,show:()=>Ye,R:Sh,shown:()=>mo,setCur:n=>{qn=n}};function Oh(n){if(n.stops=n.stops.filter(i=>et.inside(i[0],i[1])),!n.stops.length){et.toast("That walk is outside this map");return}let t=JSON.stringify(n.stops),e=Ne.findIndex(i=>JSON.stringify(i.stops)==t);if(e>=0)qn=e;else{let i=n.name,s=2;for(;Ne.some(r=>r.name==i);)i=n.name+" "+s++;n.name=i,Ne.length==1&&!Ne[0].stops.length&&(Ne=[]),Ne.push(n),qn=Ne.length-1}wn(),$e="walk",ke(),Ga(),et.toast(n.name+" is ready under Map, Walk")}function Bh(n,t){for(let[e,i]of si.pas)for(let s=0;s<e.length-2;s+=2){let r=e[s]/10,o=e[s+1]/10,a=e[s+2]/10-r,l=e[s+3]/10-o,c=pi(((n-r)*a+(t-o)*l)/(a*a+l*l||1),0,1);if(Math.hypot(r+a*c-n,o+l*c-t)<i/2+4)return!0}return!1}function Rd(n,t){for(let e of _r){let i=e._o;e.classList.toggle("gone",!!n&&i&&e._p==n),e.classList.toggle("cand",!!t&&i&&e._p==t)}}var Pd=()=>mo.map(n=>[n[0],n[1][0]]),Id=n=>{let t=mo.find(e=>n(e[3]));return t?t[0]:null};var yo=[.56,.51,.43],ne=[.68,.64,.56],Re=[.34,.37,.4],Oi=[.17,.18,.2],mg=[.24,.44,.37],kh=[.36,.19,.14],Xe=[.8,.55,.13],Ys=[.045,.045,.05],Yn=[.8,.8,.76],zh=[.09,.2,.48],_n=[.45,.44,.4],Gh=(n,t)=>n/2/Math.cos(Math.PI/t);function gg(n,t,e,i){let s=[],r,o,a=[],l=_=>{let d=n.tw[_];return d?(s.length=0,o=e(d[0],d[1]),r=-d[2],d):null},c=(_,d,v)=>s.push([_,d,v]),h=(_,d)=>i(_,d[0],o,d[1],r,s.slice()),u=(_,d,v,M,b,E,I)=>{let P=new me(Math.max(.01,Gh(M,b)),Gh(v,b),d-_,b,1);c(P,E,t(0,(_+d)/2,0,1,1,1,I??Math.PI/b))},f=(_,d,v,M,b,E,I)=>{let P=new me(1,1,1,4,1).rotateY(Math.PI/4),U=P.attributes.position;for(let D=0;D<U.count;D++){let W=U.getY(D)>0,F=Math.sign(Math.round(U.getX(D)*10)),H=Math.sign(Math.round(U.getZ(D)*10));U.setXYZ(D,F*(W?v:_)/2,W?E:b,H*(W?M:d)/2)}c(P,I,t(0,0,0))},p=(_,d,v,M,b,E)=>{let I=_/d*Math.PI*2;c(b,E,new Vt().makeRotationY(I).multiply(t(0,M,v)))},m=(_,d,v,M,b,E=0,I=Ys)=>{for(let P=0;P<_;P++)p(P+E,_,d,v+b/2,new te(M,b,.16),I),p(P+E,_,d,v+b,new me(M/2,M/2,.16,16).rotateX(Math.PI/2),I)},y=(_,d,v,M,b=0,E=zh)=>{for(let I=0;I<_;I++){p(I+b,_,d,v,new me(M*1.1,M*1.1,.14,28).rotateX(Math.PI/2),Xe),p(I+b,_,d+.06,v,new me(M,M,.14,28).rotateX(Math.PI/2),E);let P=E==zh?Xe:Ys;p(I+b,_,d+.15,v+M*.33,new te(M*.1,M*.72,.05),P);let U=(I+b)/_*Math.PI*2;c(new te(M*.1,M*.55,.05),P,new Vt().makeRotationY(U).multiply(t(0,v,d+.15)).multiply(new Vt().makeRotationZ(-2.1)).multiply(t(0,M*.24,0)))}},g=(_,d,v,M,b,E,I=.5)=>{for(let P=0;P<_;P++){let U=(P+I)/_*Math.PI*2;c(new me(b,b*1.1,M-v,8),E,t(Math.sin(U)*d,(v+M)/2,Math.cos(U)*d))}},x=(_,d,v=28)=>c(new ha(_.map(M=>new at(M[0],M[1])),v),d,t(0,0,0)),S=(_,d,v,M,b,E=16)=>{let I=d-_;x([[v*.82,_],[v,_+I*.18],[v*.97,_+I*.34],[v*.72,_+I*.56],[v*.42,_+I*.76],[M,d]],b,E)},C=(_,d,v=1)=>{c(new me(.05*v,.11*v,d-_,6),Re,t(0,(_+d)/2,0)),c(new Gn(.38*v,12,8),Xe,t(0,_+(d-_)*.35,0)),c(new te(1.1*v,.5*v,.07),Xe,t(.1,d-.1,0))},w=(_,d,v,M=ne)=>{u(d,d+.25,_,_,v,M),u(d+.85,d+1.05,_,_,v,M);let b=Gh(_,v)*.965,E=v*4;for(let I=0;I<v;I++)for(let P=0;P<4;P++){let U=(I+.5)/v*6.2832,D=(I+1.5)/v*6.2832,W=P/4;c(new te(.14,.7,.14),M,t(Math.sin(U)*b*(1-W)+Math.sin(D)*b*W,d+.55,Math.cos(U)*b*(1-W)+Math.cos(D)*b*W))}},A;if(A=l("wester")){u(39.6,40.7,12.4,12.4,4,ne),w(12,40.7,4),u(40.5,51.4,9.4,9.4,4,yo);for(let _ of[-1,1])for(let d of[-1,1])c(new me(.55,.6,10.3,12),ne,t(_*4.85,45.9,d*4.85));m(4,4.72,41.8,3.3,6.4),u(51.2,52.3,11.2,11.2,4,ne),w(10.6,52.3,4),u(52.2,62.6,7.9,7.7,4,_n);for(let _ of[-1,1])for(let d of[-1,1])c(new me(.42,.46,9.2,10),ne,t(_*4.1,57,d*4.1));y(4,3.98,60,1.75),m(4,3.96,53.2,2.4,3.6),u(62.4,63.6,9.2,9.2,4,Re),u(63.6,65,7.6,6,8,Re),u(64.5,71.4,4.7,4.6,8,_n),g(8,2.85,64.8,71.2,.24,ne),m(8,2.36,65.6,1.1,3.6),u(71.2,72.2,6.6,6.4,8,Re),u(72.2,73.4,5.4,3.6,8,Re),u(73,77.2,2.7,2.7,8,_n),g(8,1.6,73.2,77.2,.14,ne),u(77.1,77.6,4.1,4.1,8,Xe),x([[1.75,77.6],[2.35,78.6],[2.5,79.6],[2.2,80.7],[1.4,81.6],[.4,82.1]],zh,24);for(let _=0;_<8;_++){let d=_*Math.PI/4;for(let[v,M]of[[2.2,78.3],[2.55,79.5],[2.25,80.7],[1.4,81.6]])c(new Gn(.2,8,6),Xe,t(Math.sin(d)*v,M,Math.cos(d)*v))}c(new Gn(.62,14,10),Xe,t(0,82.6,0)),C(82.8,86.6,1.1),h("wester",A)}(A=l("oude"))&&(u(29.7,30.7,10.6,10.6,4,ne),w(10,30.7,4),u(30.5,40.6,7.7,7.5,8,yo),m(8,3.86,31.6,1.5,4.2),y(4,3.95,38.6,1.35),u(40.4,41.3,8.9,8.9,8,ne),u(41.3,43.4,8,5.6,8,Re),u(43.2,49.4,4,4,8,_n),g(8,2.55,43.4,49.4,.24,ne),m(8,2.03,43.8,1,3.4),u(49.2,49.9,6.2,6.2,8,Re),S(49.9,54.6,2.75,1,Re),u(54.4,58.6,1.9,1.8,8,_n),g(8,1.2,54.6,58.6,.1,ne),u(58.5,58.9,2.9,2.9,8,Re),S(58.9,61.8,1.25,.2,Re),C(61.6,67),h("oude",A));for(let _ of["nic1","nic2"])if(A=l(_)){u(32.6,33.4,6.9,6.9,4,ne);for(let d=0;d<4;d++){let v=new me(.01,2.2,3.4,4).rotateY(Math.PI/4);v.scale(1,1,.35),p(d,4,2.9,35,v,kh),p(d,4,3.55,34.2,new me(.75,.75,.1,16).rotateX(Math.PI/2),Ys)}u(33.4,37,6.4,5.2,4,Oi),u(36.6,50.4,5.3,.25,8,Oi);for(let d of[-1,1])for(let v of[-1,1])u(33.4,38,0,0,4,Oi);c(new Gn(.3,8,6),Xe,t(0,50.6,0)),c(new te(.14,2.4,.14),Xe,t(0,51.8,0)),c(new te(1.1,.14,.14),Xe,t(0,52.2,0)),h(_,A)}if(A=l("nicd")){u(36.4,37.4,14.6,14.6,8,ne),x([[6.7,37.3],[6.9,38.4],[6.65,40.6],[5.9,43],[4.6,45.2],[2.9,46.9],[1.9,47.5]],Oi,8);for(let _=0;_<8;_++){let d=_/8*6.2832;for(let[v,M]of[[6.8,39.2],[6.1,42.4],[4.4,45.4]])c(new Gn(.2,6,5),Xe,t(Math.sin(d)*v,M,Math.cos(d)*v))}m(8,6.55,38.6,1.1,1.2,.5),u(47.3,48,4.6,4.6,8,ne),u(47.8,51.6,2.8,2.7,8,yo),m(8,1.42,48.3,.7,1.9),g(8,1.75,48,51.6,.14,ne),u(51.5,52,4.2,4.2,8,ne),S(52,55,1.7,.2,Oi,8),c(new Gn(.42,10,8),Xe,t(0,55.3,0)),c(new te(.2,2.9,.2),Xe,t(0,57,0)),c(new te(1.5,.2,.2),Xe,t(0,57.5,0)),h("nicd",A)}for(let _ of["cs1","cs2"])if(A=l(_)){let d=A[3],v=A[4];f(d+.9,v+.9,d+.9,v+.9,25.5,26.4,ne),f(d+.7,v+.7,d*.42,v*.3,26.4,33.6,Oi),f(d*.42+.3,v*.3+.3,d*.42+.3,v*.3+.3,33.5,33.9,Xe);for(let M of[-1,1]){c(new me(.05,.16,2.4,6),Xe,t(M*d*.19,35,0));for(let b of[-1,1])c(new me(.02,.5,2.6,8),Oi,t(M*(d/2+.1),27.6,b*(v/2+.1)))}for(let M=0;M<4;M++){let b=(M%2?d:v)/2+.12;y(1,0,0,.001),s.splice(-4);let E=M*Math.PI/2,I=new Vt().makeRotationY(E);for(let[P,U,D]of[[2.25,0,Xe],[2.02,.08,_=="cs1"?[.88,.87,.82]:[.88,.87,.82]]])c(new me(P,P,.16,32).rotateX(Math.PI/2),D,I.clone().multiply(t(0,21.6,b+U)));for(let[P,U]of[[1.6,.4],[1.15,-1.9]])c(new te(.16,P,.06),Ys,I.clone().multiply(t(0,21.6,b+.2)).multiply(new Vt().makeRotationZ(U)).multiply(t(0,P*.42,0)))}h(_,A)}for(let _ of["rij1","rij2"])if(A=l(_)){let d=A[3],v=A[4];f(d+.9,v+.9,d+.9,v+.9,33.4,34.3,ne),f(d+.6,v+.6,d*.42,v*.1,34.3,50,Oi),f(d*.42+.3,.7,d*.42+.3,.7,49.8,50.4,Xe);for(let M of[-1,1]){c(new me(.05,.22,4.2,6),Xe,t(M*d*.21,52.3,0)),c(new Gn(.3,8,6),Xe,t(M*d*.21,52,0));for(let b of[-1,1]){let E=new me(.02,1.5,3,4).rotateY(Math.PI/4);c(new te(1.7,2.4,1.2),ne,t(M*d*.2,36.4,b*(v/2-.55))),c(E,Oi,t(M*d*.2,38.9,b*(v/2-.55),.85,.8,.7)),c(new te(.9,1.4,.1),Ys,t(M*d*.2,36.5,b*(v/2+.08))),c(new me(.02,.75,4.4,8),Oi,t(M*(d/2),36.4,b*(v/2)))}}h(_,A)}for(let _ of["rijs1","rijs2","rijs3","rijs4"])if(A=l(_)){let d=A[3],v=A[4];f(d+.7,v+.7,d+.7,v+.7,30.4,31.2,ne),f(d+.5,v+.5,d*.32,v*.08,31.2,42,Oi),f(d*.32+.2,.5,d*.32+.2,.5,41.9,42.3,Xe);for(let M of[-1,1])c(new me(.04,.16,2.6,6),Xe,t(M*d*.16,43.4,0));h(_,A)}if(A=l("paleis")){u(29.8,33,10.6,10.6,4,yo),u(33,33.8,11.4,11.4,8,ne),u(33.6,40.4,7.4,7.4,8,yo),m(8,3.75,34.4,1.6,3.8),g(16,4.7,33.8,40.3,.34,ne),u(40.2,41.3,11,11,16,ne),x([[5,41.2],[4.95,42.4],[4.4,44.3],[3.3,46],[1.9,47.1],[1.4,47.3]],Re,32);for(let v=0;v<8;v++){let M=v*Math.PI/4;c(new me(.55,.55,.3,14).rotateX(Math.PI/2),Ys,new Vt().makeRotationY(M).multiply(t(0,43.2,4.72)))}u(47.2,47.7,3.6,3.6,8,ne),u(47.6,50.6,2,2,8,_n),g(8,1.3,47.7,50.6,.12,ne),u(50.5,50.9,3.2,3.2,8,ne),S(50.9,52.8,1.2,.15,Re),c(new me(.05,.1,2.6,6),Re,t(0,53.6,0));let _=new te(2,.45,.5,6,1,1),d=_.attributes.position;for(let v=0;v<d.count;v++){let M=d.getX(v);d.setY(v,d.getY(v)+M*M*.28),d.setZ(v,d.getZ(v)*(1-.5*Math.abs(M)))}c(_,Xe,t(0,55,0));for(let v of[-.5,.15,.7])c(new te(.06,1.6-Math.abs(v-.15)*.6,.06),Xe,t(v,55.9,0));for(let v of[-.5,.15])c(new te(.5,.55,.05),Xe,t(v,56.1,0));h("paleis",A)}if((A=l("munt"))&&(u(13,13.9,6.6,6.6,8,ne),w(6.2,13.9,8),u(13.6,19.6,4.8,4.7,8,kh),m(8,2.43,14.2,.9,1.8),y(4,2.5,17.7,1.25,0,zh),u(19.4,20.2,6,6,8,ne),u(20.2,21.2,5.2,4,8,Re),u(21,26.2,2.6,2.6,8,_n),g(8,1.75,21.2,26.2,.2,ne),u(26,26.6,4.6,4.6,8,Re),S(26.6,29.4,1.95,.8,Re),u(29.2,32,1.4,1.4,8,_n),g(8,.92,29.4,32,.09,ne),u(31.9,32.3,2.3,2.3,8,Re),S(32.3,36,.95,.1,Re),C(35.6,40.5,.9),h("munt",A)),(A=l("montel"))&&(u(20.4,21.3,10.8,10.8,8,ne),w(10.4,21.3,8),u(21.1,27,7,6.9,8,kh),m(8,3.52,21.8,1.2,2.2),y(4,3.6,25.5,1.3),u(26.8,27.6,8.2,8.2,8,ne),u(27.6,29,7.2,5,8,Re),u(28.8,33.6,3.4,3.4,8,_n),g(8,2.25,29,33.6,.22,ne),u(33.4,34,5.4,5.4,8,Re),S(34,37.2,2.3,.8,Re),u(37,39.6,1.5,1.5,8,_n),g(8,.95,37.2,39.6,.09,ne),u(39.5,39.9,2.4,2.4,8,Re),S(39.9,42.6,1,.12,Re),C(42.2,46.5,.9),h("montel",A)),A=l("luther")){u(21.4,22.4,26.6,26.6,24,ne),x([[12.7,22.3],[12.6,24],[11.9,26.6],[10.4,29.2],[8.1,31.6],[5.4,33.5],[3.2,34.4]],mg,48);for(let _=0;_<24;_++){let d=_/24*6.2832;for(let[v,M,b,E]of[[12.72,22.5,11.95,26.6],[11.95,26.6,8.15,31.6],[8.15,31.6,3.3,34.4]]){let I=b-v,P=E-M,U=Math.hypot(I,P);c(new te(.22,U,.18),[.3,.52,.44],new Vt().makeRotationY(d).multiply(t(0,(M+E)/2,(v+b)/2+.03)).multiply(new Vt().makeRotationX(Math.atan2(I,P))))}}u(34.2,35.2,7,7,8,ne),u(35,40.6,4.6,4.6,8,_n),m(8,2.33,35.6,1.3,3),g(8,2.85,35.2,40.6,.22,ne),u(40.4,41.2,6.8,6.8,8,ne),x([[2.9,41.1],[2.7,42.3],[1.7,43.6],[.3,44.4]],mg,24),C(44.2,47.4,1),h("luther",A)}if(A=l("zuider")){u(30.4,31.4,11.4,11.4,4,ne),w(10.9,31.4,4),u(31.2,40.6,7.9,7.9,4,yo);for(let _ of[-1,1])for(let d of[-1,1])c(new me(.5,.55,8.9,12),ne,t(_*4.3,36,d*4.3));m(4,3.97,32.4,2.9,5),u(40.4,41.5,9.8,9.8,4,ne),u(41.4,47,6.2,6.2,4,_n),y(4,3.12,44.4,1.8),u(46.8,47.7,7.6,7.6,4,Re),u(47.7,48.8,6,4.6,8,Re),u(48.6,54,3.1,3.1,8,_n),g(8,2.05,48.8,54,.22,ne),u(53.8,54.4,5,5,8,Re),S(54.4,58,2.1,.6,Re),u(57.8,60.4,1.1,1.1,8,_n),S(60.2,63.4,.95,.12,Re),C(63,68,1),h("zuider",A)}if(A=l("gooyer")){r=.62;let _=[.17,.23,.16];u(-1.5,7.2,11.2,10.6,8,kh),m(4,5.35,.1,1.9,2.4,0,_);for(let v=0;v<8;v++)p(v,8,5.32,4.4,new te(1,1.5,.12),ne);u(7.1,7.4,16.4,16.4,8,_n),u(8.25,8.4,16.3,16.3,8,Yn),s.pop();for(let v=0;v<8;v++){let M=(v+.5)/8*6.2832,b=(v+1.5)/8*6.2832,E=Gh(16.2,8),I=Math.sin(M)*E,P=Math.cos(M)*E,U=Math.sin(b)*E,D=Math.cos(b)*E,W=Math.hypot(U-I,D-P),F=Math.atan2(-(D-P),U-I);for(let H of[7.85,8.35])c(new te(W,.09,.09),Yn,t((I+U)/2,H,(P+D)/2,1,1,1,F));c(new te(.12,1.1,.12),Yn,t(I,7.9,P)),c(new te(.18,4.4,.18),_n,new Vt().makeTranslation(I*.84,5.3,P*.84).multiply(new Vt().makeRotationFromEuler(new ti(P*.075,0,-I*.075))))}u(7.3,20.2,9.8,6,8,_);for(let v of[11,15.4])for(let M=0;M<4;M++)p(M,4,v==11?4.45:3.8,v,new te(.8,1.2,.12),Yn);u(20,20.6,6.7,6.7,16,Yn);let d=new Gn(1,18,10,0,6.2832,0,1.62);c(d,[.23,.19,.13],t(0,20.5,-.2,3.25,3.6,4.1)),c(new me(.38,.38,2.6,10).rotateX(Math.PI/2),Ys,t(0,22,4.3));for(let v=0;v<4;v++){let M=new Vt().makeTranslation(0,22,5.45).multiply(new Vt().makeRotationZ(v*Math.PI/2+.42)),b=(E,I,P,U,D)=>c(E,I,M.clone().multiply(t(P,U,D)));b(new te(.34,13.3,.3),[.42,.12,.09],0,6.65,0);for(let E=0;E<16;E++)b(new te(2.1,.07,.07),_n,.95,2.2+E*.72,.02);for(let E of[.75,1.35,1.98])b(new te(.07,10.9,.07),_n,E,7.6,.02);b(new te(.5,11,.05),[.62,.6,.54],-.35,7.6,0)}for(let v of[-1,1])c(new te(.2,15,.2),Yn,new Vt().makeTranslation(v*1.4,14.6,-6.6).multiply(new Vt().makeRotationX(.36)));h("gooyer",A)}if(A=l("magere")){for(let _ of[-1,1]){let d=_*8.2;for(let v of[-1,1])c(new te(.5,7.6,.5),Yn,t(d,3.8,v*3.1)),c(new te(.24,3,.24),Yn,new Vt().makeTranslation(d+_*.9,6.1,v*3.1).multiply(new Vt().makeRotationZ(-_*.7))),c(new te(13.6,.44,.32),Yn,new Vt().makeTranslation(d-_*.6,8,v*2.45).multiply(new Vt().makeRotationZ(0))),c(new te(.07,7.4,.07),Ys,t(d-_*7.1,4.2,v*2.45));c(new te(.44,.5,7.2),Yn,t(d,7.45,0)),c(new te(.3,.34,5.1),Yn,t(d-_*7.1,8,0)),c(new te(1.5,.75,5.3),Yn,t(d+_*5.4,8,0)),c(new te(.2,.24,5),Yn,t(d-_*3.4,8,0));for(let v=0;v<9;v++)c(new Gn(.12,6,5),[.94,.86,.62],t(d,7.05,-2.8+v*.7))}for(let _ of[-1,1])for(let d of[-1,1])c(new te(26,.1,.1),Yn,t(d*13.4,1.15,_*4.1));h("magere",A)}}function xg(n){let t=(i,s,r,o,a)=>[new te(i,s,r),o,a],e=[t(1,1.05,1,[1,.4,.4],n(0,-.42,0)),t(1.005,.12,1.03,[.5,.46,.4],n(0,.1,0)),t(.86,2.25,.84,[.2,1,.2],n(-.02,1.25,0)),t(.9,.12,.92,[.16,.16,.17],n(-.02,2.42,0)),t(.1,.35,.4,[.25,.22,.2],n(.18,2.6,.08))];for(let i of[-1,1])for(let s=0;s<5;s++){let r=-.36+s*.17;if(s==3&&i==1){e.push(t(.055,1.75,.012,[.3,.1,.07],n(r,1.05,i*.424)));continue}e.push(t(.115,1,.01,[.72,.7,.64],n(r,1.45,i*.423)),t(.1,.86,.012,[.2,.2,1],n(r,1.45,i*.425)))}return e.push(t(.012,1,.5,[.2,.2,1],n(.412,1.4,0))),e}var je=n=>document.querySelector(n),bo=document.body.classList,Ud=(n,t,e)=>Math.min(e,Math.max(t,n)),gi=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},ie={sx:0,sy:0,run:0,lx:0,ly:0,dx:0,dy:0,up:0,dn:0},ys=null,bs=null,mi=null,Mr=null,Hh=gi("ams-swipe")=="1",_g=()=>Hh,yg=n=>{Hh=n,gi("ams-swipe",n?"1":"0")},bg=()=>!!mi&&mi.far&&Hh||!!bs&&!!(ie.lx||ie.ly);function Mo(n){bo.contains("tch")!=n&&(bo.toggle("tch",n),n||(ys=mi=bs=null,ie.sx=ie.sy=ie.run=ie.lx=ie.ly=ie.up=ie.dn=0,Vh("#base"),Vh("#base2")),Mr.changed(n))}var Vh=n=>{let t=je(n);t.classList.remove("on","run"),t.firstElementChild.style.transform="translate(-50%,-50%)"};function vg(n){bo.toggle("bare",n),gi("ams-bare",n?"1":"0"),je("#eye").setAttribute("aria-label",n?"Show the controls":"Hide the controls")}var Dd=n=>{je("#help").classList.toggle("on",n),n||gi("ams-help","1")};function Mg(n){Mr=n;let t=je("#pad"),e=je("#base"),i=je("#base2");vg(gi("ams-bare")=="1"),n.phone&&(bo.add("phone"),Mo(!0),!gi("ams-help")&&!n.quiet&&Dd(!0)),addEventListener("pointerdown",h=>{h.pointerType=="touch"?Mo(!0):h.pointerType=="mouse"&&!n.phone&&Mo(!1)},!0);let s=h=>{let u=h.getBoundingClientRect();return u.width?[u.left+u.width/2,u.top+u.height/2]:null},r=(h,u,f)=>{let p=s(h);return p?Math.hypot(u-p[0],f-p[1]):1e9},o=62,a=(h,u,f)=>{let m=u-h.x0,y=f-h.y0,g=Math.hypot(m,y),x=Math.min(g,50*1.2),S=g?x/g:0,C=Ud((g-5)/45,0,1),w=g?m/g:0,A=g?y/g:0;if(h.b.firstElementChild.style.transform=`translate(calc(-50% + ${m*S}px),calc(-50% + ${y*S}px))`,h==ys)ie.sx=w*C,ie.sy=A*C,ie.run=Ud((g-50*1.1)/(50*.35),0,1),h.b.classList.toggle("run",ie.run>.3);else{let _=Math.pow(C,1.6);ie.lx=w*_*.85,ie.ly=A*_*.7}};t.addEventListener("pointerdown",h=>{h.preventDefault(),t.setPointerCapture(h.pointerId);let u=h.clientX,f=h.clientY,p=n.touring()?1e9:r(e,u,f),m=r(i,u,f),y=g=>{let x=s(g);return g.classList.add("on"),{id:h.pointerId,b:g,x0:x[0],y0:x[1]}};if(p<o&&p<=m){ys||(ys=y(e),a(ys,u,f));return}if(m<o){bs||(bs=y(i),a(bs,u,f));return}mi||(mi={id:h.pointerId,x:u,y:f,x0:u,y0:f,t:performance.now(),far:!1,near:Math.min(p,m)<o+26})}),t.addEventListener("pointermove",h=>{for(let f of[ys,bs])if(f&&h.pointerId==f.id){a(f,h.clientX,h.clientY);return}let u=mi&&h.pointerId==mi.id?mi:null;u&&(!u.far&&Math.hypot(h.clientX-u.x0,h.clientY-u.y0)>9&&(u.far=!0,u.x=h.clientX,u.y=h.clientY),u.far&&(Hh&&(ie.dx+=h.clientX-u.x,ie.dy+=h.clientY-u.y),u.x=h.clientX,u.y=h.clientY))});let l=h=>{if(ys&&h.pointerId==ys.id){ys=null,ie.sx=ie.sy=ie.run=0,Vh("#base");return}if(bs&&h.pointerId==bs.id){bs=null,ie.lx=ie.ly=0,Vh("#base2");return}let u=mi&&h.pointerId==mi.id?mi:null;u&&(mi=null,!u.far&&!u.near&&h.type=="pointerup"&&performance.now()-u.t<350&&n.tap(u.x0,u.y0))};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l);let c=(h,u)=>{let f=je(h);f.addEventListener("pointerdown",p=>{p.preventDefault(),f.setPointerCapture(p.pointerId),u(1)});for(let p of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(p,()=>u(0))};c("#tup",h=>ie.up=h),c("#tdn",h=>ie.dn=h),je("#tfly").onclick=()=>n.fly(),je("#near").onclick=()=>n.info(),je("#card").onclick=()=>n.info(),je("#eye").onclick=()=>vg(!bo.contains("bare")),je("#thelp").onclick=()=>Dd(!0),je("#helpx").onclick=()=>Dd(!1);for(let h of["gesturestart","gesturechange","dblclick"])document.addEventListener(h,u=>u.preventDefault(),{passive:!1});document.addEventListener("contextmenu",h=>{bo.contains("tch")&&h.preventDefault()}),Nd("1"),addEventListener("pagehide",()=>Nd("0")),document.addEventListener("visibilitychange",()=>Nd(document.hidden?"0":"1")),je("#repx").onclick=()=>je("#repbox").classList.remove("on"),je("#repc").onclick=async()=>{let h=je("#rep").textContent;try{await navigator.clipboard.writeText(h),je("#repc").textContent="Copied"}catch{let f=document.createRange();f.selectNodeContents(je("#rep"));let p=getSelection();p.removeAllRanges(),p.addRange(f),je("#repc").textContent="Press and hold to copy"}setTimeout(()=>je("#repc").textContent="Copy",2500)}}function Sg(n,t,e,i,s){(ie.sx||ie.sy)&&(t.mx=ie.sx,t.my=ie.sy,t.run=Math.max(t.run,ie.run)),(ie.lx||ie.ly)&&(t.lx=ie.lx,t.ly=ie.ly),ie.up&&(t.up=1),ie.dn&&(t.dn=1),(ie.dx||ie.dy)&&(i?(t.lx=ie.dx*.0058/2.2/Math.max(e,.008),t.ly=ie.dy*.0058/1.4/Math.max(e,.008)):(n.yaw+=ie.dx*.0058,n.pitch=Ud(n.pitch+ie.dy*.0058*(s?-1:1),-1.5,1.5)),ie.dx=ie.dy=0)}var rn={t:0,n:0,slow:0,worst:0,fps:[],crash:+(gi("ams-crash")||0)},Fd="",Nd=n=>gi("ams-run",n);gi("ams-run")=="1"&&(rn.crash++,gi("ams-crash",rn.crash),Fd=gi("ams-last")||"");function wg(n){if(n>1e3){rn.t=rn.n=0;return}if(rn.t+=n,rn.n++,n>50&&rn.slow++,rn.worst=Math.max(rn.worst,n),rn.t>1e3){rn.fps.push(Math.round(rn.n*1e3/rn.t)),rn.fps.length>1800&&rn.fps.shift(),rn.t=rn.n=0;let t=Mr.now();gi("ams-last",`${t.street}, ${t.fly?"flying":"walking"}, ${t.tiles} tiles, ${t.tris}M`)}}function Tg(){let n=[...rn.fps].sort((i,s)=>i-s),t=Mr.stats(),e=i=>n.length?n[Math.floor((n.length-1)*i)]:"-";je("#rep").textContent=`Amsterdam ${Mr.build}, ${Mr.phone?"phone":"computer"} settings
Screen ${innerWidth}x${innerHeight} @${devicePixelRatio}, ${Mr.home?"own window":"browser tab"}
GPU ${t.gpu}
Load ${t.load}s
Speed: usual ${e(.5)} fps, low ${e(.05)} fps, worst frame ${Math.round(rn.worst)} ms, stutters ${rn.slow}, over ${n.length}s
Now: ${t.street}, ${t.fly?"flying":"walking"}, ${t.tris}M triangles, ${t.tiles} tiles, sharpness ${t.px}x, ${t.q}, reach ${t.dk}
Unexpected restarts: ${rn.crash}${Fd?" (last at "+Fd+")":""}
${navigator.userAgent}`,je("#repbox").classList.add("on")}var Hd={};Do(Hd,{bring:()=>Gd,close:()=>Wa,decode:()=>Xh,encode:()=>Ig,gpx:()=>Lg,link:()=>kd,received:()=>Vd,send:()=>zd});var So=function(n,t){let s=n,r=Va[t],o=null,a=0,l=null,c=[],h={},u=function(d,v){a=s*4+17,o=(function(M){let b=new Array(M);for(let E=0;E<M;E+=1){b[E]=new Array(M);for(let I=0;I<M;I+=1)b[E][I]=null}return b})(a),f(0,0),f(a-7,0),f(0,a-7),y(),m(),x(d,v),s>=7&&g(d),l==null&&(l=w(s,r,c)),S(l,v)},f=function(d,v){for(let M=-1;M<=7;M+=1)if(!(d+M<=-1||a<=d+M))for(let b=-1;b<=7;b+=1)v+b<=-1||a<=v+b||(0<=M&&M<=6&&(b==0||b==6)||0<=b&&b<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=b&&b<=4?o[d+M][v+b]=!0:o[d+M][v+b]=!1)},p=function(){let d=0,v=0;for(let M=0;M<8;M+=1){u(!0,M);let b=Zs.getLostPoint(h);(M==0||d>b)&&(d=b,v=M)}return v},m=function(){for(let d=8;d<a-8;d+=1)o[d][6]==null&&(o[d][6]=d%2==0);for(let d=8;d<a-8;d+=1)o[6][d]==null&&(o[6][d]=d%2==0)},y=function(){let d=Zs.getPatternPosition(s);for(let v=0;v<d.length;v+=1)for(let M=0;M<d.length;M+=1){let b=d[v],E=d[M];if(o[b][E]==null)for(let I=-2;I<=2;I+=1)for(let P=-2;P<=2;P+=1)I==-2||I==2||P==-2||P==2||I==0&&P==0?o[b+I][E+P]=!0:o[b+I][E+P]=!1}},g=function(d){let v=Zs.getBCHTypeNumber(s);for(let M=0;M<18;M+=1){let b=!d&&(v>>M&1)==1;o[Math.floor(M/3)][M%3+a-8-3]=b}for(let M=0;M<18;M+=1){let b=!d&&(v>>M&1)==1;o[M%3+a-8-3][Math.floor(M/3)]=b}},x=function(d,v){let M=r<<3|v,b=Zs.getBCHTypeInfo(M);for(let E=0;E<15;E+=1){let I=!d&&(b>>E&1)==1;E<6?o[E][8]=I:E<8?o[E+1][8]=I:o[a-15+E][8]=I}for(let E=0;E<15;E+=1){let I=!d&&(b>>E&1)==1;E<8?o[8][a-E-1]=I:E<9?o[8][15-E-1+1]=I:o[8][15-E-1]=I}o[a-8][8]=!d},S=function(d,v){let M=-1,b=a-1,E=7,I=0,P=Zs.getMaskFunction(v);for(let U=a-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let D=0;D<2;D+=1)if(o[b][U-D]==null){let W=!1;I<d.length&&(W=(d[I]>>>E&1)==1),P(b,U-D)&&(W=!W),o[b][U-D]=W,E-=1,E==-1&&(I+=1,E=7)}if(b+=M,b<0||a<=b){b-=M,M=-M;break}}},C=function(d,v){let M=0,b=0,E=0,I=new Array(v.length),P=new Array(v.length);for(let F=0;F<v.length;F+=1){let H=v[F].dataCount,V=v[F].totalCount-H;b=Math.max(b,H),E=Math.max(E,V),I[F]=new Array(H);for(let Et=0;Et<I[F].length;Et+=1)I[F][Et]=255&d.getBuffer()[Et+M];M+=H;let Y=Zs.getErrorCorrectPolynomial(V),ht=Ha(I[F],Y.getLength()-1).mod(Y);P[F]=new Array(Y.getLength()-1);for(let Et=0;Et<P[F].length;Et+=1){let J=Et+ht.getLength()-P[F].length;P[F][Et]=J>=0?ht.getAt(J):0}}let U=0;for(let F=0;F<v.length;F+=1)U+=v[F].totalCount;let D=new Array(U),W=0;for(let F=0;F<b;F+=1)for(let H=0;H<v.length;H+=1)F<I[H].length&&(D[W]=I[H][F],W+=1);for(let F=0;F<E;F+=1)for(let H=0;H<v.length;H+=1)F<P[H].length&&(D[W]=P[H][F],W+=1);return D},w=function(d,v,M){let b=Ag.getRSBlocks(d,v),E=Eg();for(let P=0;P<M.length;P+=1){let U=M[P];E.put(U.getMode(),4),E.put(U.getLength(),Zs.getLengthInBits(U.getMode(),d)),U.write(E)}let I=0;for(let P=0;P<b.length;P+=1)I+=b[P].dataCount;if(E.getLengthInBits()>I*8)throw"code length overflow. ("+E.getLengthInBits()+">"+I*8+")";for(E.getLengthInBits()+4<=I*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=I*8||(E.put(236,8),E.getLengthInBits()>=I*8));)E.put(17,8);return C(E,b)};h.addData=function(d,v){v=v||"Byte";let M=null;switch(v){case"Numeric":M=sS(d);break;case"Alphanumeric":M=rS(d);break;case"Byte":M=oS(d);break;case"Kanji":M=aS(d);break;default:throw"mode:"+v}c.push(M),l=null},h.isDark=function(d,v){if(d<0||a<=d||v<0||a<=v)throw d+","+v;return o[d][v]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let d=1;for(;d<40;d++){let v=Ag.getRSBlocks(d,r),M=Eg();for(let E=0;E<c.length;E++){let I=c[E];M.put(I.getMode(),4),M.put(I.getLength(),Zs.getLengthInBits(I.getMode(),d)),I.write(M)}let b=0;for(let E=0;E<v.length;E++)b+=v[E].dataCount;if(M.getLengthInBits()<=b*8)break}s=d}u(!1,p())},h.createTableTag=function(d,v){d=d||2,v=typeof v>"u"?d*4:v;let M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+v+"px;",M+='">',M+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){M+="<tr>";for(let E=0;E<h.getModuleCount();E+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+d+"px;",M+=" height: "+d+"px;",M+=" background-color: ",M+=h.isDark(b,E)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},h.createSvgTag=function(d,v,M,b){let E={};typeof arguments[0]=="object"&&(E=arguments[0],d=E.cellSize,v=E.margin,M=E.alt,b=E.title),d=d||2,v=typeof v>"u"?d*4:v,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let I=h.getModuleCount()*d+v*2,P,U,D,W,F="",H;for(H="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=E.scalable?"":' width="'+I+'px" height="'+I+'px"',F+=' viewBox="0 0 '+I+" "+I+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=b.text||M.text?' role="img" aria-labelledby="'+A([b.id,M.id].join(" ").trim())+'"':"",F+=">",F+=b.text?'<title id="'+A(b.id)+'">'+A(b.text)+"</title>":"",F+=M.text?'<description id="'+A(M.id)+'">'+A(M.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',D=0;D<h.getModuleCount();D+=1)for(W=D*d+v,P=0;P<h.getModuleCount();P+=1)h.isDark(D,P)&&(U=P*d+v,F+="M"+U+","+W+H);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},h.createDataURL=function(d,v){d=d||2,v=typeof v>"u"?d*4:v;let M=h.getModuleCount()*d+v*2,b=v,E=M-v;return uS(M,M,function(I,P){if(b<=I&&I<E&&b<=P&&P<E){let U=Math.floor((I-b)/d),D=Math.floor((P-b)/d);return h.isDark(D,U)?0:1}else return 1})},h.createImgTag=function(d,v,M){d=d||2,v=typeof v>"u"?d*4:v;let b=h.getModuleCount()*d+v*2,E="";return E+="<img",E+=' src="',E+=h.createDataURL(d,v),E+='"',E+=' width="',E+=b,E+='"',E+=' height="',E+=b,E+='"',M&&(E+=' alt="',E+=A(M),E+='"'),E+="/>",E};let A=function(d){let v="";for(let M=0;M<d.length;M+=1){let b=d.charAt(M);switch(b){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=b;break}}return v},_=function(d){d=typeof d>"u"?2:d;let M=h.getModuleCount()*1+d*2,b=d,E=M-d,I,P,U,D,W,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},H={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},V="";for(I=0;I<M;I+=2){for(U=Math.floor((I-b)/1),D=Math.floor((I+1-b)/1),P=0;P<M;P+=1)W="\u2588",b<=P&&P<E&&b<=I&&I<E&&h.isDark(U,Math.floor((P-b)/1))&&(W=" "),b<=P&&P<E&&b<=I+1&&I+1<E&&h.isDark(D,Math.floor((P-b)/1))?W+=" ":W+="\u2588",V+=d<1&&I+1>=E?H[W]:F[W];V+=`
`}return M%2&&d>0?V.substring(0,V.length-M-1)+Array(M+1).join("\u2580"):V.substring(0,V.length-1)};return h.createASCII=function(d,v){if(d=d||1,d<2)return _(v);d-=1,v=typeof v>"u"?d*2:v;let M=h.getModuleCount()*d+v*2,b=v,E=M-v,I,P,U,D,W=Array(d+1).join("\u2588\u2588"),F=Array(d+1).join("  "),H="",V="";for(I=0;I<M;I+=1){for(U=Math.floor((I-b)/d),V="",P=0;P<M;P+=1)D=1,b<=P&&P<E&&b<=I&&I<E&&h.isDark(U,Math.floor((P-b)/d))&&(D=0),V+=D?W:F;for(U=0;U<d;U+=1)H+=V+`
`}return H.substring(0,H.length-1)},h.renderTo2dContext=function(d,v){v=v||2;let M=h.getModuleCount();for(let b=0;b<M;b++)for(let E=0;E<M;E++)d.fillStyle=h.isDark(b,E)?"black":"white",d.fillRect(E*v,b*v,v,v)},h};So.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};So.createStringToBytes=function(n,t){let e=(function(){let s=cS(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),f=String.fromCharCode(l<<8|c),p=h<<8|u;a[f]=p,o+=1}if(o!=t)throw o+" != "+t;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var Fn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Va={L:1,M:0,Q:3,H:2},$s={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Zs=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case $s.PATTERN000:return function(a,l){return(a+l)%2==0};case $s.PATTERN001:return function(a,l){return a%2==0};case $s.PATTERN010:return function(a,l){return l%3==0};case $s.PATTERN011:return function(a,l){return(a+l)%3==0};case $s.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case $s.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case $s.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case $s.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Ha([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Ha([1,Js.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Fn.MODE_NUMBER:return 10;case Fn.MODE_ALPHA_NUM:return 9;case Fn.MODE_8BIT_BYTE:return 8;case Fn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Fn.MODE_NUMBER:return 12;case Fn.MODE_ALPHA_NUM:return 11;case Fn.MODE_8BIT_BYTE:return 16;case Fn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Fn.MODE_NUMBER:return 14;case Fn.MODE_ALPHA_NUM:return 13;case Fn.MODE_8BIT_BYTE:return 16;case Fn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1){let p=0,m=o.isDark(u,f);for(let y=-1;y<=1;y+=1)if(!(u+y<0||a<=u+y))for(let g=-1;g<=1;g+=1)f+g<0||a<=f+g||y==0&&g==0||m==o.isDark(u+y,f+g)&&(p+=1);p>5&&(l+=3+p-5)}for(let u=0;u<a-1;u+=1)for(let f=0;f<a-1;f+=1){let p=0;o.isDark(u,f)&&(p+=1),o.isDark(u+1,f)&&(p+=1),o.isDark(u,f+1)&&(p+=1),o.isDark(u+1,f+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(u,f)&&!o.isDark(u,f+1)&&o.isDark(u,f+2)&&o.isDark(u,f+3)&&o.isDark(u,f+4)&&!o.isDark(u,f+5)&&o.isDark(u,f+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,u)&&!o.isDark(f+1,u)&&o.isDark(f+2,u)&&o.isDark(f+3,u)&&o.isDark(f+4,u)&&!o.isDark(f+5,u)&&o.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1)o.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Js=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),Ha=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Js.gexp(Js.glog(i.getAt(o))+Js.glog(s.getAt(a)));return Ha(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Js.glog(i.getAt(0))-Js.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Js.gexp(Js.glog(s.getAt(a))+r);return Ha(o,0).mod(s)},i},Ag=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},i=function(s,r){switch(r){case Va.L:return n[(s-1)*4+0];case Va.M:return n[(s-1)*4+1];case Va.Q:return n[(s-1)*4+2];case Va.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],f=o[c*3+2];for(let p=0;p<h;p+=1)l.push(t(u,f))}return l},e})(),Eg=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},sS=function(n){let t=Fn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(o){return e.length},i.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},rS=function(n){let t=Fn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},oS=function(n){let t=Fn.MODE_8BIT_BYTE,e=n,i=So.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},aS=function(n){let t=Fn.MODE_KANJI,e=n,i=So.stringToBytes;(function(o,a){let l=i(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Cg=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},lS=function(){let n=0,t=0,e=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)i+="="}},s.toString=function(){return i},s},cS=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|o(l.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},hS=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,f=0,p={};return p.write=function(m,y){if(m>>>y)throw"length over";for(;u+y>=8;)h.writeByte(255&(m<<u|f)),y-=8-u,m>>>=8-u,f=0,u=0;f=m<<u|f,u=u+y},p.flush=function(){u>0&&h.writeByte(f)},p},a=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,p=l();for(let S=0;S<h;S+=1)p.add(String.fromCharCode(S));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(u));let m=Cg(),y=o(m);y.write(h,f);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let S=String.fromCharCode(s[g]);g+=1,p.contains(x+S)?x=x+S:(y.write(p.indexOf(x),f),p.size()<4095&&(p.size()==1<<f&&(f+=1),p.add(x+S)),x=S)}return y.write(p.indexOf(x),f),y.write(u,f),y.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return r},uS=function(n,t,e){let i=hS(n,t);for(let a=0;a<t;a+=1)for(let l=0;l<n;l+=1)i.setPixel(l,a,e(l,a));let s=Cg();i.write(s);let r=lS(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Rg=So,n3=So.stringToBytes;var Ae=n=>document.querySelector(n),Pg=async(n,t)=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer());async function Ig(n){let t=JSON.stringify([1,n.name,n.pace,n.start,n.loop?1:0,...n.stops.map(s=>[Math.round(s[0]*10),Math.round(s[1]*10),s[2],s[3]||0])]),e=await Pg(new TextEncoder().encode(t),new CompressionStream("deflate-raw")),i="";for(let s of e)i+=String.fromCharCode(s);return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var Od=(n,t,e,i)=>Number.isFinite(+n)?Math.min(e,Math.max(t,+n)):i,Wh=(n,t)=>String(n??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,80)||t;async function Xh(n){let t=String(n).match(/(?:#w=|^\s*)([\w-]{12,})\s*$/);if(!t)return null;try{let e=Uint8Array.from(atob(t[1].replace(/-/g,"+").replace(/_/g,"/")),r=>r.charCodeAt(0)),i=JSON.parse(new TextDecoder().decode(await Pg(e,new DecompressionStream("deflate-raw"))));if(!Array.isArray(i)||i[0]!==1)return null;let s=i.slice(5,45).filter(r=>Array.isArray(r)&&Number.isFinite(r[0])&&Number.isFinite(r[1]));return{name:Wh(i[1],"Walk"),pace:Math.round(Od(i[2],0,3,1)),start:Math.round(Od(i[3],0,1439,600)),loop:!!i[4],stops:s.map(r=>[r[0]/10,r[1]/10,Wh(r[2],"Stop"),Od(r[3],0,240,0)])}}catch{return null}}function Lg(n,t){let e=new DOMParser().parseFromString(n,"application/xml"),i=u=>[...e.getElementsByTagName(u)],s=(u,f)=>u.getElementsByTagName(f)[0]?.textContent||"",r=i("wpt");if(r.length||(r=i("rtept")),!r.length)return null;let o=u=>t(+u.getAttribute("lat"),+u.getAttribute("lon")),a=r.slice(0,40).map(u=>{let f=o(u),p=s(u,"desc").match(/Stay (\d+) min/);return f&&[+f[0].toFixed(1),+f[1].toFixed(1),Wh(s(u,"name").replace(/^([A-Z]|\d+) /,""),"Stop"),p?Math.min(240,+p[1]):0]}).filter(Boolean);if(!a.length)return null;let l=i("trkpt"),c=l.length&&o(l[l.length-1]),h=!!c&&a.length>1&&Math.hypot(c[0]-a[0][0],c[1]-a[0][1])<60&&Math.hypot(c[0]-a.at(-1)[0],c[1]-a.at(-1)[1])>80;return{name:Wh(s(i("metadata")[0]||i("trk")[0]||e.documentElement,"name"),"Walk"),pace:1,start:600,loop:h,stops:a}}var Bd=(n,t)=>{Ae("#sh2").textContent=n,Ae("#shp").textContent=t,Ae("#sharebox").classList.add("on"),Ae("#qr").style.display="none";for(let e of["#shcopy","#shsend","#shin","#shfile","#shadd"])Ae(e).style.display="none";Ae("#sherr").textContent=""},Dg=async n=>{try{await navigator.clipboard.writeText(n),Ae("#shcopy").textContent="Copied"}catch{Ae("#shin").style.display="",Ae("#shin").value=n,Ae("#shin").select(),Ae("#shcopy").textContent="Press and hold the text to copy"}setTimeout(()=>Ae("#shcopy").textContent="Copy the link",2500)},kd=async n=>location.origin+location.pathname+"#w="+await Ig(n);async function zd(n){let t=await kd(n);Bd("Send "+n.name,"");let e=Ae("#qr");if(t.length<1100){let i=Rg(0,"L");i.addData(t),i.make();let s=i.getModuleCount(),r=Math.max(3,Math.floor(480/(s+8)));e.width=e.height=(s+8)*r;let o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,e.width,e.height),o.fillStyle="#000";for(let a=0;a<s;a++)for(let l=0;l<s;l++)i.isDark(a,l)&&o.fillRect((l+4)*r,(a+4)*r,r,r);e.style.display="",Ae("#shp").textContent="Point the camera of the other device at this code, or send it the link."}else Ae("#shp").textContent="This walk is too long for a scannable code, so send the link instead.";Ae("#shcopy").style.display="",Ae("#shcopy").onclick=()=>Dg(t),navigator.share&&(Ae("#shsend").style.display="",Ae("#shsend").onclick=()=>navigator.share({title:n.name,url:t}).catch(()=>{}))}function Gd(n,t){Bd("Bring in a walk","Paste a walk link, or choose a GPX file saved by this app.");for(let i of["#shin","#shfile","#shadd"])Ae(i).style.display="";Ae("#shin").value="";let e=()=>Ae("#sherr").textContent="No walk found in that. Copy the whole link and try again.";Ae("#shadd").onclick=async()=>{let i=await Xh(Ae("#shin").value);if(!i||!i.stops.length)return e();Wa(),n(i)},Ae("#shfile input").onchange=async i=>{let s=i.target.files[0];if(i.target.value="",!s)return;let r=null;try{r=Lg(await s.text(),t)}catch{}if(!r){Ae("#sherr").textContent="No stops found in that file.";return}Wa(),n(r)}}async function Vd(n){Bd(n.name+" has arrived","It is ready under Map, Walk. If you use the Home Screen app, that keeps its own list: copy the link, then in the app choose Walk, Bring in a walk.");let t=await kd(n);Ae("#shcopy").style.display="",Ae("#shcopy").onclick=()=>Dg(t)}var Wa=()=>{Ae("#sharebox").classList.remove("on"),Ae("#shin").blur()};var Zd={};Do(Zd,{blob:()=>Xd,check:()=>wo,get:()=>Wd,ready:()=>qd,saveAll:()=>Yd,state:()=>An,tidy:()=>$d});var Bi={"core00.bin":["core00.8c178afb.bin",89840,"b"],"core01.bin":["core01.b4a1c8ae.bin",85442,"b"],"core02.bin":["core02.1d89b923.bin",168961,"b"],"core03.bin":["core03.a0020de9.bin",196071,"b"],"core04.bin":["core04.0f82d907.bin",169449,"b"],"core05.bin":["core05.51a66a15.bin",201072,"b"],"core06.bin":["core06.8e958ccd.bin",185543,"b"],"core07.bin":["core07.0dc07b1d.bin",173449,"b"],"core08.bin":["core08.ec85ce7e.bin",133111,"b"],"core09.bin":["core09.d26c33dc.bin",158527,"b"],"core10.bin":["core10.204aebc3.bin",155591,"b"],"core11.bin":["core11.5578b663.bin",150521,"b"],"core12.bin":["core12.70336ae7.bin",110202,"b"],"core13.bin":["core13.62d1fe24.bin",65695,"b"],"core14.bin":["core14.ee221ed4.bin",64876,"b"],"core15.bin":["core15.93f269b2.bin",109152,"b"],"core16.bin":["core16.43330712.bin",127935,"b"],"core17.bin":["core17.2e927aac.bin",245368,"b"],"core18.bin":["core18.198c8776.bin",200644,"b"],"core19.bin":["core19.c38da8a1.bin",228052,"b"],"core20.bin":["core20.a82ec790.bin",231230,"b"],"core21.bin":["core21.0bcdd6ac.bin",205997,"b"],"core22.bin":["core22.6aa3ddfe.bin",155365,"b"],"core23.bin":["core23.12797152.bin",122173,"b"],"core24.bin":["core24.9bb229f6.bin",128396,"b"],"core25.bin":["core25.fce37105.bin",118221,"b"],"core26.bin":["core26.59468241.bin",88101,"b"],"core27.bin":["core27.fd354769.bin",49207,"b"],"core28.bin":["core28.9ff442c6.bin",44570,"b"],"core29.bin":["core29.d663cc61.bin",487162,"b"],"core30.bin":["core30.eabd44ac.bin",999329,"b"],"core31.bin":["core31.a3fa0dd6.bin",1052070,"b"],"core32.bin":["core32.26203b86.bin",895803,"b"],"core33.bin":["core33.e9c20c5e.bin",740883,"b"],"core34.bin":["core34.c941b716.bin",605457,"b"],"core35.bin":["core35.559d51ad.bin",293984,"b"],"core36.bin":["core36.eb7752ac.bin",544355,"b"],"head.json":["head.6f7a8473.json",131432,"b"],"map.jpg":["map.180abecd.jpg",1560354,"b"],"streets.bin":["streets.c1f520fa.bin",990201,"b"],"t0_0.bin":["t0_0.2fefe068.bin",508302,"b"],"t0_1.bin":["t0_1.03ec1674.bin",709134,"b"],"t0_2.bin":["t0_2.722dc372.bin",558504,"b"],"t10_3.bin":["t10_3.298878c1.bin",323847,"b"],"t10_4.bin":["t10_4.c13cd9bd.bin",334843,"b"],"t10_5.bin":["t10_5.eae2946e.bin",228657,"b"],"t10_6.bin":["t10_6.25e5f7e8.bin",24688,"b"],"t10_7.bin":["t10_7.c6b6803b.bin",241052,"b"],"t10_8.bin":["t10_8.d22e1d00.bin",120501,"b"],"t10_9.bin":["t10_9.6d15f01f.bin",301,"b"],"t11_4.bin":["t11_4.1bfc7796.bin",258,"b"],"t11_5.bin":["t11_5.e9d6a1c0.bin",19096,"b"],"t11_6.bin":["t11_6.12e0de89.bin",308,"b"],"t11_7.bin":["t11_7.6f9fa1f4.bin",409,"b"],"t1_0.bin":["t1_0.58d68103.bin",798513,"b"],"t1_1.bin":["t1_1.242e1573.bin",650189,"b"],"t1_2.bin":["t1_2.f10f9008.bin",945242,"b"],"t1_4.bin":["t1_4.cee98007.bin",604,"b"],"t1_5.bin":["t1_5.67d9c292.bin",10439,"b"],"t1_6.bin":["t1_6.9ec1c026.bin",23733,"b"],"t1_7.bin":["t1_7.f73161fb.bin",1463,"b"],"t2_0.bin":["t2_0.5402b477.bin",975066,"b"],"t2_1.bin":["t2_1.32c2787a.bin",594467,"b"],"t2_2.bin":["t2_2.bf00a64c.bin",792891,"b"],"t2_3.bin":["t2_3.b22fd763.bin",351803,"b"],"t2_4.bin":["t2_4.19f86278.bin",700523,"b"],"t2_5.bin":["t2_5.3b44dd14.bin",748174,"b"],"t2_6.bin":["t2_6.8e8f615d.bin",800037,"b"],"t2_7.bin":["t2_7.897f189e.bin",559366,"b"],"t2_8.bin":["t2_8.316c3c96.bin",117665,"b"],"t2_9.bin":["t2_9.bdc3349f.bin",766,"b"],"t3_0.bin":["t3_0.cb641511.bin",959656,"b"],"t3_1.bin":["t3_1.1b4b877c.bin",1133924,"b"],"t3_10.bin":["t3_10.5252000e.bin",52,"b"],"t3_2.bin":["t3_2.da55efcb.bin",1081036,"b"],"t3_3.bin":["t3_3.b9fd0ad0.bin",1160779,"b"],"t3_4.bin":["t3_4.f4ca966f.bin",1366738,"b"],"t3_5.bin":["t3_5.73033f45.bin",1346431,"b"],"t3_6.bin":["t3_6.0e2bbfac.bin",857549,"b"],"t3_7.bin":["t3_7.69288459.bin",520050,"b"],"t3_8.bin":["t3_8.fd6fce70.bin",694494,"b"],"t3_9.bin":["t3_9.3b9964f5.bin",391312,"b"],"t4_0.bin":["t4_0.a74a2aaa.bin",837842,"b"],"t4_1.bin":["t4_1.e97cbba5.bin",785317,"b"],"t4_10.bin":["t4_10.f3b4a11a.bin",2416,"b"],"t4_2.bin":["t4_2.82c42bde.bin",1706509,"b"],"t4_3.bin":["t4_3.258a9989.bin",1787055,"b"],"t4_4.bin":["t4_4.bd5d178b.bin",1799687,"b"],"t4_5.bin":["t4_5.1424bcdc.bin",1697928,"b"],"t4_6.bin":["t4_6.8ba6b6fb.bin",1611034,"b"],"t4_7.bin":["t4_7.278faf5d.bin",894714,"b"],"t4_8.bin":["t4_8.086523b0.bin",512422,"b"],"t4_9.bin":["t4_9.99518d4d.bin",134762,"b"],"t5_1.bin":["t5_1.708e4207.bin",554004,"b"],"t5_10.bin":["t5_10.182901e1.bin",19951,"b"],"t5_2.bin":["t5_2.abd766ba.bin",1665956,"b"],"t5_3.bin":["t5_3.4ff26021.bin",1864009,"b"],"t5_4.bin":["t5_4.eba45294.bin",2019086,"b"],"t5_5.bin":["t5_5.38e46240.bin",2238364,"b"],"t5_6.bin":["t5_6.53a2137f.bin",1004339,"b"],"t5_7.bin":["t5_7.f1c78890.bin",303053,"b"],"t5_8.bin":["t5_8.c1461578.bin",126800,"b"],"t5_9.bin":["t5_9.4cfc9d65.bin",16208,"b"],"t6_1.bin":["t6_1.0f7270a9.bin",469759,"b"],"t6_10.bin":["t6_10.41e0eb04.bin",47079,"b"],"t6_2.bin":["t6_2.ba2c7d75.bin",1357777,"b"],"t6_3.bin":["t6_3.7e7dd0d4.bin",1120092,"b"],"t6_4.bin":["t6_4.3379c421.bin",2045333,"b"],"t6_5.bin":["t6_5.09f98102.bin",1360225,"b"],"t6_6.bin":["t6_6.9f24469b.bin",107408,"b"],"t6_7.bin":["t6_7.e98b83da.bin",383721,"b"],"t6_8.bin":["t6_8.80b28c62.bin",177401,"b"],"t6_9.bin":["t6_9.a154b7e0.bin",197553,"b"],"t7_1.bin":["t7_1.244dcfcc.bin",258676,"b"],"t7_10.bin":["t7_10.d4dd6bdd.bin",166129,"b"],"t7_2.bin":["t7_2.788b1f4f.bin",927681,"b"],"t7_3.bin":["t7_3.673140f0.bin",856628,"b"],"t7_4.bin":["t7_4.7e7c8e0b.bin",790877,"b"],"t7_5.bin":["t7_5.569e70fe.bin",206755,"b"],"t7_6.bin":["t7_6.5ac02138.bin",79684,"b"],"t7_7.bin":["t7_7.1b1c72d6.bin",424325,"b"],"t7_8.bin":["t7_8.c94fa13b.bin",710498,"b"],"t7_9.bin":["t7_9.a3f8db91.bin",312677,"b"],"t8_1.bin":["t8_1.636d579a.bin",68770,"b"],"t8_10.bin":["t8_10.0451fb29.bin",155405,"b"],"t8_2.bin":["t8_2.e4b1a33c.bin",614271,"b"],"t8_3.bin":["t8_3.0431071c.bin",636437,"b"],"t8_4.bin":["t8_4.db3e9b16.bin",380529,"b"],"t8_5.bin":["t8_5.5935f854.bin",125998,"b"],"t8_6.bin":["t8_6.996529cb.bin",121677,"b"],"t8_7.bin":["t8_7.7530bf27.bin",611006,"b"],"t8_8.bin":["t8_8.b89d48fa.bin",581774,"b"],"t8_9.bin":["t8_9.8b95d51f.bin",617339,"b"],"t9_2.bin":["t9_2.6c27d7ee.bin",227375,"b"],"t9_3.bin":["t9_3.6920c7a6.bin",485419,"b"],"t9_4.bin":["t9_4.4efaef4d.bin",477698,"b"],"t9_5.bin":["t9_5.4ca469ba.bin",104553,"b"],"t9_6.bin":["t9_6.4565e60b.bin",154839,"b"],"t9_7.bin":["t9_7.ea050650.bin",511537,"b"],"t9_8.bin":["t9_8.7b5afb55.bin",372575,"b"],"t9_9.bin":["t9_9.3ba2fc45.bin",99474,"b"]};var Yh="ams-data",qh=n=>"data/"+Bi[n][0];async function Ng(n){let t=qh(n),e=null;try{e=await caches.open(Yh);let s=await e.match(t);if(s)return s}catch{}let i=await fetch(t);if(!i.ok)throw new Error("Could not fetch "+n+" ("+i.status+")");return e&&e.put(t,i.clone()).catch(()=>{}),i}var Wd=async(n,t)=>{let e=await Ng(n);return t?e[t]():new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},Xd=async n=>URL.createObjectURL(await(await Ng(n)).blob()),Ug=n=>Object.keys(Bi).filter(t=>Bi[t][2]=="b"||Bi[t][2]==(n?"p":"a")),An={mb:0,have:0,busy:!1,err:""};async function wo(n){let t=Ug(n);An.mb=t.reduce((e,i)=>e+Bi[i][1],0)/1e6;try{let e=await caches.open(Yh),i=new Set((await e.keys()).map(r=>r.url.split("/").pop()));An.have=t.reduce((r,o)=>r+(i.has(Bi[o][0])?Bi[o][1]:0),0)/1e6;let s=!1;for(let r of await caches.keys())r=="ams-app"&&(s=!!await(await caches.open(r)).match("./"));An.app=s}catch{An.none=!0}return An}var qd=()=>An.have>An.mb-.001&&An.app;async function Yd(n,t){if(!An.busy){An.busy=!0,An.err="";try{navigator.storage?.persist?.().catch(()=>{}),await wo(n);let e=await caches.open(Yh),i=Ug(n),s=[];for(let l of i)await e.match(qh(l))||s.push(l);let r=0,o=async()=>{for(;r<s.length;){let l=s[r++],c=await fetch(qh(l));if(!c.ok)throw new Error(l);await e.put(qh(l),c),An.have+=Bi[l][1]/1e6,t()}};await Promise.all([o(),o(),o()]);let a=new Set(Object.values(Bi).map(l=>l[0]));for(let l of await e.keys())a.has(l.url.split("/").pop())||await e.delete(l);await wo(n)}catch(e){An.err=e.name=="QuotaExceededError"?"Not enough free space":"Stopped. Press to carry on",await wo(n)}An.busy=!1,t()}}function $d(){try{localStorage.removeItem("ams-photo"),caches.delete("ams-photos").catch(()=>{})}catch{}navigator.onLine&&setTimeout(async()=>{try{let n=await caches.open(Yh),t=new Set(Object.values(Bi).map(e=>e[0]));for(let e of await n.keys())/(photo|shops|sky|alley|fronts)[^/]*$/.test(e.url)&&!t.has(e.url.split("/").pop())&&await n.delete(e)}catch{}},8e3)}var Jt=n=>document.querySelector(n),ze=(n,t,e)=>Math.min(e,Math.max(t,n)),Ze=(n,t,e)=>n+(t-n)*e,al=new URLSearchParams(location.search),Rt,tp,Tt={q:1};try{let n=JSON.parse(localStorage.getItem("ams")||"{}");n.q>=0&&(Tt.q=n.q),Tt.inv=!!n.inv}catch{}var up=!1,Kg=()=>{try{localStorage.setItem("ams",JSON.stringify({q:Tt.q,inv:Tt.inv}))}catch{}};var Fg=new URLSearchParams(location.search).get("phone"),on=Fg!=null?Fg=="1":/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,Kh=Wd,Sr=(n,t)=>{Jt("#bar i").style.width=n*100+"%",Jt("#ltxt").textContent=t};async function dS(){Tt.t0=performance.now(),window.AMS={},Sr(.05,"Fetching the map of the city"),Rt=await Kh("head.json","json"),Sr(.12,"Fetching the ground, trees and rooftops"),tp=new Uint8Array(Rt.coreRaw);{let n=0,t=0,e=async()=>{for(;n<Rt.coreN;){let i=n++;tp.set(await Kh(`core${String(i).padStart(2,"0")}.bin`),i*Rt.corePc),Sr(.12+.38*++t/Rt.coreN,"Fetching the ground, trees and rooftops")}};await Promise.all([e(),e(),e(),e()])}Sr(.5,"Learning the streets"),Tt.sd=JSON.parse(new TextDecoder().decode(await Kh("streets.bin"))),AMS.map=await Xd("map.jpg"),Sr(.65,"Laying out the map")}var pS=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),Ks=(n,t,e)=>new e(tp.buffer,n,t),el=Jt("#c"),qe=new dh({canvas:el,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:al.has("shot")});qe.outputColorSpace=cr;qe.autoClear=!1;qe.info.autoReset=!1;var Ee=new Dn(68,1,.08,9e3),Zn=new qr,Qh=new qr;Zn.matrixAutoUpdate=!1;var Ce={uTime:{value:0},uNight:{value:0},uFog:{value:6e-4},uClip:{value:-.38},uClipOn:{value:0},uShOn:{value:1},uWet:{value:0},uSun:{value:new k(0,1,0)},uSunCol:{value:new k},uSky:{value:new k},uHor:{value:new k},uAmb:{value:new k},uEye:{value:new k},tLight:{value:null},tShadow:{value:null},uShM:{value:new Vt},tRef:{value:null},uRefM:{value:new Vt},uRefOn:{value:0}},jg,wr=(n,t,e={},i={})=>new Xn({vertexShader:n,fragmentShader:jg+P0+t,uniforms:Object.assign({},Ce,e),side:Vn,...i}),tu=on?1024:2048,Er=[],Qg=[],tx=[],ex=[],Za,ws,au,jh,Ya,Co,ep,ll=(n,t)=>[n+Rt.ox-Rt.x0,-t+Rt.oy-Rt.y0],On={x:-455.46,z:695.6},np=[];function nx(n,t){let e=Math.hypot(n-On.x,t-On.z);return e>18.5?0:.13*Math.min(6,1+Math.floor((18.5-e)/2.1))}function nn(n,t){return fp(n,t)+nx(n,t)}function fp(n,t){let[e,i]=ll(n,t);e=ze(e/10,0,Co-1.001),i=ze(i/10,0,ep-1.001);let s=e|0,r=i|0,o=e-s,a=i-r,l=r*Co+s;return((Ya[l]*(1-o)+Ya[l+1]*o)*(1-a)+(Ya[l+Co]*(1-o)+Ya[l+Co+1]*o)*a)/100}function Bn(n,t){let[e,i]=ll(n,t),s=e*2|0,r=i*2|0;if(e<0||i<0||s>=ws||r>=au)return 0;let o=Za[r*(ws>>2)+(s>>2)]>>(s&3)*2&3;return o==3?0:o}function ix(n,t){let[e,i]=ll(n,t),s=e*2|0,r=i*2|0;return e<0||i<0||s>=ws||r>=au?!1:(Za[r*(ws>>2)+(s>>2)]>>(s&3)*2&3)==3}function js(n,t){let[e,i]=ll(n,t),s=e|0,r=i|0;return e<0||i<0||s>=ws>>1||r>=au>>1?0:jh[r*(ws>>1)+s]*.4-3}function Jn(n,t){let e=n+Rt.ox,i=-t+Rt.oy;return n*n+t*t<(Rt.R-15)**2||e>Rt.park[0]+15&&e<Rt.park[2]-15&&i>Rt.park[1]+15&&i<Rt.park[3]-15}var Ja=(n,t)=>{let e=Bn(n,t);return e==1?js(n,t):e==2?-.4:nn(n,t)+.04};function Og(n,t,e){let i=new We;i.setAttribute("aP",new bn(n,4));for(let s in t)i.setAttribute(s,new bn(t[s],4));return i.setIndex(new bn(e,1)),i}function mS(){let[n,t,e]=Rt.mask;ws=t,au=e,Za=Ks(n,t*e/4,Uint8Array),jh=Ks(Rt.roof[0],Rt.roof[1]*Rt.roof[2],Uint8Array),[,Co,ep]=Rt.ter,Ya=Ks(Rt.ter[0],Co*ep,Int16Array),jg=`#define SHR ${tu}.
#define LOX ${(Rt.ox-Rt.x0).toFixed(1)}
#define LOY ${(Rt.oy-Rt.y0).toFixed(1)}
#define LSX ${(Rt.light[1]*2).toFixed(1)}
#define LSY ${(Rt.light[2]*2).toFixed(1)}
`;let i=new $r(Ks(Rt.light[0],Rt.light[1]*Rt.light[2]*2,Uint8Array),Rt.light[1],Rt.light[2],Ji);i.minFilter=i.magFilter=fn,i.needsUpdate=!0,Ce.tLight.value=i;let s=wr(L0,D0),r=wr(N0,U0,{},{alphaToCoverage:!0}),o=Rt.C,a=(_,d)=>[Rt.x0+(_+.5)*o-Rt.ox,-(Rt.y0+(d+.5)*o-Rt.oy)];Tt.mb=s,Tt.mg=r,Tt.at=a;function l(_,d,v,M,b,E,I){let P=new Ke(_,d),[U,D]=a(v,M);P.position.set(U,0,D),P.updateMatrixWorld(),P.matrixAutoUpdate=!1,P.frustumCulled=!1,P.renderOrder=I?0:1,Zn.add(P),Er.push({me:P,b:I,x:U,z:D,box:new fi(new k(U-o/2-45,b,D-o/2-45),new k(U+o/2+45,Math.max(E,b+1),D+o/2+45))})}{let d=[],v=[];for(let U=0;U<5600;U+=20)for(let D=0;D<5400;D+=20){let W=U+Rt.x0-Rt.ox,F=-(D+Rt.y0-Rt.oy);if(!Jn(W+20/2,F-20/2))continue;let H=!1;for(let Y=-5;Y<=25&&!H;Y+=5)for(let it=-5;it<=25;it+=5)if(Bn(W+Y,F-it)==2){H=!0;break}if(H)continue;let V=d.length/3;for(let[Y,it]of[[0,0],[20,0],[20,20],[0,20]])d.push(W+Y,nn(W+Y,F-it)-.13,F-it);v.push(V,V+1,V+2,V,V+2,V+3)}let M=new We;M.setAttribute("aP",new bn(new Float32Array(d.length/3*4).map((U,D)=>D%4==3?2:d[(D>>2)*3+D%4]*100),4)),M.setIndex(v);let b=new Ke(M,r);b.frustumCulled=!1,b.renderOrder=2,Zn.add(b);let E=new We,I=9e5;E.setAttribute("aP",new bn(new Float32Array([-I,-250,-I,6,I,-250,-I,6,I,-250,I,6,-I,-250,I,6]),4)),E.setIndex([0,1,2,0,2,3]);let P=new Ke(E,r);P.frustumCulled=!1,P.renderOrder=3,Zn.add(P),Tt.far=P}let c=_=>{let d=[],v=[],M=[];for(let[E,I,P]of _){let U=E.index?E.toNonIndexed():E;U=U.clone(),P&&U.applyMatrix4(P),U.computeVertexNormals();let D=U.attributes.position.array,W=U.attributes.normal.array;for(let F=0;F<D.length;F+=3)d.push(D[F],D[F+1],D[F+2]),v.push(W[F],W[F+1],W[F+2]),M.push(...I)}let b=new We;return b.setAttribute("position",new se(d,3)),b.setAttribute("normal",new se(v,3)),b.setAttribute("color",new se(M,3)),b},h=(_,d,v,M=1,b=M,E=M,I=0)=>new Vt().compose(new k(_,d,v),new ui().setFromAxisAngle(new k(0,1,0),I),new k(M,b,E)),u=5,f=()=>(u=u*16807%2147483647)/2147483647,p=(_,d)=>{let v=new Ds(1,_).toNonIndexed(),M=v.attributes.position;for(let b=0;b<M.count;b++){let E=M.getX(b),I=M.getY(b),P=M.getZ(b),U=1+d*(Math.sin(E*5.1+I*3.3)*Math.cos(P*4.7+E)+.5*Math.sin(I*9+P*7));M.setXYZ(b,E*U,I*U,P*U)}return v},m=_=>{let d=_.attributes.position.array,v=_.attributes.normal.array,M=_.attributes.color.array;for(let b=0;b<d.length;b+=3)if(M[b+1]>M[b]*1.05){let E=d[b],I=(d[b+1]-.64)*1.1,P=d[b+2],U=Math.hypot(E,I,P)||1;v[b]=Ze(v[b],E/U,.7),v[b+1]=Ze(v[b+1],I/U,.7),v[b+2]=Ze(v[b+2],P/U,.7)}return _},y=[.115,.175,.045],g=[.13,.105,.085],x=[[new me(.013,.022,.5,7,1,!0),g,h(0,.25,0)]],S=[[0,.7,0,.25],[.15,.6,.05,.18],[-.13,.62,.1,.19],[.02,.58,-.16,.18],[-.06,.84,-.03,.16],[.1,.78,.09,.15],[-.12,.74,-.1,.16]];for(let[_,d,v,M]of S)x.push([p(2,.13),y,h(_,d,v,M,M*.86,M,f()*6)]);for(let _=0;_<4;_++){let d=_*1.7+.4;x.push([new me(.005,.01,.26,4,1,!0),g,new Vt().makeTranslation(Math.cos(d)*.055,.5,Math.sin(d)*.055).multiply(new Vt().makeRotationFromEuler(new ti(Math.sin(d)*.42,0,-Math.cos(d)*.42)))])}let C=[[new me(.018,.022,.45,3,1,!0),g,h(0,.22,0)],[p(1,.12),y,h(0,.68,0,.31,.28,.31)]],w=(_,d,v)=>wr(xh,Vf,{uKind:{value:_},uSway:{value:d},uHide:{value:v},uZ:{value:0}});Tt.hn=new at(0,170),Tt.hf=new at(170,1500),qa("trees",Ks(Rt.trees[0],Rt.trees[1]*4,Float32Array),4,(_,d)=>{let v=ze(_[d+2],4,24)*(.88+.24*Xa(_[d]*.37)),M=v*(_[d+3]==2?1.1:_[d+3]==0?.95:.85)*(.9+.25*Xa(_[d+1]*.71));return[_[d],nn(_[d],_[d+1]),_[d+1],v,Xa(_[d]*1.3+_[d+1])*6.28,M,v,(_[d+3]+Xa(_[d]*3.1)*.99)/4]},[[m(c(x)),w(0,1,Tt.hn),1],[m(c(C)),w(0,1,Tt.hf),0]],Qg,26),qa("hboats",Ks(Rt.hboats[0],Rt.hboats[1]*6,Float32Array),6,(_,d)=>[_[d],-.45,_[d+1],_[d+4],-_[d+2],_[d+3],.94+.22*Xa(_[d]*.77),_[d+5]],[[c(xg(h)),wr(xh,Vf,{uKind:{value:1},uSway:{value:0},uHide:{value:new at(0,0)},uZ:{value:1}}),1]],tx,4),gg(Rt,h,nn,(_,d,v,M,b,E)=>{let I=[];qa(_,new Float32Array([d,M]),2,()=>[d,v,M,1,b,1,1,0],[[c(E),w(2,0,new at(0,0)),1]],I,90),np.push(...I)});let A=[[new me(.045,.08,3.7,6,1,!0),[.05,.07,.06],h(0,1.85,0)],[new me(.19,.11,.42,6),[1,.8,.5],h(0,3.9,0)],[new ta(.25,.24,6),[.05,.07,.06],h(0,4.23,0)]];qa("lamps",Ks(Rt.lamps[0],Rt.lamps[1]*2,Float32Array),2,(_,d)=>[_[d],nn(_[d],_[d+1]),_[d+1],4,0,1,1,0],[[c(A),w(2,0,new at(0,0)),1]],ex,5);{let _=[.66,.62,.55],d=[.4,.36,.32],v=[.5,.47,.41],M=fp(On.x,On.z),b=[];for(let H=0;H<6;H++){let V=18.5-H*2.1;b.push([new me(V,V,.5,72),H%2?d:[.44,.4,.35],h(0,.13*(H+1)-.25,0)])}let E=.78;b.push([new me(2.6,2.8,.7,40),_,h(0,E+.35,0)],[new me(1,1.85,20.3,40),_,h(0,E+10.85,0)],[new me(1.12,1,.35,40),v,h(0,E+21.1,0)]);let I=-86*Math.PI/180,P=41*Math.PI/180,U=(H,V,Y)=>{let it=new Kr;return it.absarc(0,0,V,I,P,!1),it.absarc(0,0,H,P,I,!0),new ca(it,{depth:Y,bevelEnabled:!1,curveSegments:40}).rotateX(-Math.PI/2)};b.push([U(6.7,7.6,3.6),_,h(0,E-.3,0)],[U(6.55,7.75,.22),v,h(0,E+3.3,0)]);for(let H=0;H<11;H++){let V=Ze(I,P,(H+.5)/11);b.push([new te(.12,1.5,.75),v,new Vt().makeRotationY(V).multiply(h(6.68,E+1.7,0))])}let D=158*Math.PI/180,W=(H,V,Y)=>[Math.cos(H)*V,Y,-Math.sin(H)*V];for(let H of[-1,1]){let V=D+H*.62,Y=W(V,8.6,0),it=nx(On.x+Y[0],On.z+Y[2]),ht=new Vt().makeTranslation(Y[0],it,Y[2]).multiply(new Vt().makeRotationY(D)),Et=(J,mt,Ct,Ot,yt=1,zt=1,Pe=1)=>b.push([J,_,ht.clone().multiply(h(mt,Ct,Ot,yt,zt,Pe))]);Et(new me(1,1.05,1.3,28),0,.65,0),Et(new Ds(1,2),-.1,1.72,0,.95,.42,.45),Et(new Ds(1,2),.72,2.12,0,.42,.46,.42),Et(new Ds(1,1),1.08,2.02,0,.2,.17,.2);for(let J of[-.24,.24])Et(new te(.75,.18,.18),.75,1.4,J)}qa("monument",new Float32Array([On.x,On.z]),2,()=>[On.x,M,On.z,1,0,1,1,0],[[c(b),w(2,0,new at(0,0)),1]],np,26);let F=(H,V,Y)=>{let[it,ht]=ll(H,V),Et=it*2|0,J=ht*2|0,mt=J*(ws>>2)+(Et>>2),Ct=(Et&3)*2;Za[mt]=Za[mt]&~(3<<Ct)|1<<Ct;let Ot=(ht|0)*(ws>>1)+(it|0);jh[Ot]=Math.max(jh[Ot],Math.ceil((Y+3)/.4))};for(let H=-10;H<=10;H+=.25)for(let V=-10;V<=10;V+=.25){let Y=Math.hypot(H,V),it=Math.atan2(-V,H);if(Y<2.5)F(On.x+H,On.z+V,M+22);else if(Y>6.6&&Y<7.7&&it>I&&it<P)F(On.x+H,On.z+V,M+4.3);else for(let ht of[-1,1]){let Et=W(D+ht*.62,8.6,0);Math.hypot(H-Et[0],V-Et[2])<.9&&F(On.x+H,On.z+V,M+2.4)}}}Qh.add(new Ke(new Gn(100,32,20),wr(F0,O0,{},{side:Mn,depthWrite:!1,depthTest:!1}))),Qh.children[0].frustumCulled=!1}var Ts=new Map,eu=0,Bg=0,Ro=(n,t,e)=>Math.hypot(Math.max(Math.abs(n[0]-t)-250,0),Math.max(Math.abs(n[1]-e)-250,0)),gS=()=>{let n=1e9;for(let t of Rt.tiles)Ts.get(t[2])?.ok||(n=Math.min(n,Ro(t,N.x,N.z)));return Math.max(n,140)};function Po(){let n=on?N.fly?2500:1650:1e6,t=on?2:4,e=N.x+N.vx*2,i=N.z+N.vz*2;for(let[r,o]of Ts)if(o.ok&&Ro(o.t,e,i)>n+260){for(let a of o.c)Zn.remove(a.me),a.me.geometry.dispose(),Er.splice(Er.indexOf(a),1);Ts.delete(r)}if(eu>=t)return;let s=Rt.tiles.filter(r=>!Ts.has(r[2])&&Ro(r,e,i)<n).sort((r,o)=>Ro(r,N.x,N.z)-Ro(o,N.x,N.z));for(let r of s.slice(0,t-eu))xS(r)}async function xS(n){let t={t:n,ok:!1,c:[]};Ts.set(n[2],t),eu++;try{let e=await Kh(n[2]),i=(o,a,l)=>new l(e.buffer,o,a),s=Rt.C,r=(o,a,l,c,h,u,f)=>{for(let x in o.attributes)o.attributes[x].onUpload(function(){this.array=null});o.index.onUpload(function(){this.array=null});let p=new Ke(o,a),[m,y]=Tt.at(l,c);p.position.set(m,0,y),p.updateMatrixWorld(),p.matrixAutoUpdate=!1,p.frustumCulled=!1,p.visible=!1,p.renderOrder=f?0:1,Zn.add(p);let g={me:p,b:f,x:m,z:y,box:new fi(new k(m-s/2-45,h,y-s/2-45),new k(m+s/2+45,Math.max(u,h+1),y+s/2+45))};Er.push(g),t.c.push(g)};for(let[o,a,l,c,h,u,f,p,m,y]of n[4])r(Og(i(h,l*4,Int16Array),{aU:i(u,l*4,Uint16Array),aM:i(f,l*4,Uint8Array)},l>65535?i(p,c,Uint32Array):i(p,c,Uint16Array)),Tt.mb,o,a,m/100,y/100,1);for(let[o,a,l,c,h,u]of n[5])r(Og(i(h,l*4,Int16Array),{},l>65535?i(u,c,Uint32Array):i(u,c,Uint16Array)),Tt.mg,o,a,-2,4,0);t.ok=!0}catch{Ts.delete(n[2]),Tt.te||(Tt.te=1,an("Part of the city did not load. Trying again"),setTimeout(()=>Tt.te=0,8e3)),await new Promise(i=>setTimeout(i,2500))}eu--}var sx=()=>Rt.tiles.every(n=>Ro(n,N.x,N.z)>210||Ts.get(n[2])?.ok),Xa=n=>(n=Math.abs(n),n-Math.floor(n));function qa(n,t,e,i,s,r,o){let l=new Map;for(let c=0;c<t.length;c+=e){let h=Math.floor(t[c]/250)+","+Math.floor(t[c+1]/250),u=l.get(h);u||l.set(h,u=[]),u.push(i(t,c))}for(let[c,h]of l){let[u,f]=c.split(",").map(Number),p=new Float32Array(h.length*4),m=new Float32Array(h.length*4);h.forEach((S,C)=>{p.set(S.slice(0,4),C*4),m.set(S.slice(4),C*4)});let y=new Zr(p,4),g=new Zr(m,4),x={x:(u+.5)*250,z:(f+.5)*250,m:[],box:new fi(new k(u*250-12,-2,f*250-12),new k((u+1)*250+12,o+3,(f+1)*250+12))};for(let[S,C,w]of s){let A=new ma;for(let d in S.attributes)A.setAttribute(d,S.attributes[d]);A.setAttribute("aI",y),A.setAttribute("aJ",g),A.instanceCount=h.length;let _=new Ke(A,C);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.sh=w,_.visible=!1,Zn.add(_),x.m.push(_)}r.push(x)}}var vS=[[-163.95,208.35,28.75,-.7,-.714,9.6,2,"VICTORIA",'700 112px Rockwell,"Roboto Slab",Georgia,"Times New Roman",serif',[.6,.17,.055],[1.5,.5,.18],1.5],[-165.15,207.15,26.85,-.7,-.714,5.4,1.45,"HOTEL",'700 112px Rockwell,"Roboto Slab",Georgia,"Times New Roman",serif',[.6,.17,.055],[1.5,.5,.18],1.5],[-152.88,215.81,17.62,.04,-1,2.3,.42,"HOTEL",'700 110px Georgia,"Times New Roman",serif',[.62,.44,.12],[.1,.045,.01],1.5],[-154.39,212.62,17.62,-.66,-.75,2.9,.4,"VICTORIA",'700 110px Georgia,"Times New Roman",serif',[.62,.44,.12],[.1,.045,.01],1.5],[-198.67,401.15,9.86,-.553,.833,5.2,1,"The Grasshopper",'italic 600 118px "Snell Roundhand","Segoe Script","Brush Script MT","Dancing Script",cursive',[.8,.8,.76],[.92,1.15,1.5],1],[-198.62,401.18,13.86,-.553,.833,13.6,1.05,"\u201EDE COST GAET VOOR DE BAET UYT.\u201D",'500 92px "Hoefler Text","Palatino Linotype",Palatino,Georgia,serif',[.035,.03,.025],[.012,.03,.014],0],[-200.28,410.35,14.42,.832,.555,4.6,.6,"\u201EOMNIBUS IDEM\u201D",'500 92px "Hoefler Text","Palatino Linotype",Palatino,Georgia,serif',[.035,.03,.025],[.012,.03,.014],0],[-200.25,410.3,6,.832,.555,4.6,.62,"THE GRASSHOPPER",'800 92px "Avenir Next","Segoe UI",Arial,sans-serif',[.1,.42,.13],[.1,1.6,.22],1],[-449.75,650.5,20.75,.766,.643,14.2,1.95,"DE BIJENKORF",'900 100px "Avenir Next","Montserrat","Segoe UI Black","Arial Black",Arial,sans-serif',[.92,.92,.9],[1.35,1.35,1.3],2],[-411.6,704.7,23.35,-.6,.8,23,1.55,"GRAND HOTEL KRASNAPOLSKY",'600 92px "Avenir Next","Century Gothic","Segoe UI",Arial,sans-serif',[.78,.78,.75],[1.4,1.15,.75],3],[-390.51,1396.14,6.13,-.9095,-.4158,5.7,.62,"THEATER TUSCHINSKI",'800 92px "Copperplate","Avenir Next Condensed","Segoe UI",Arial,sans-serif',[.7,.5,.14],[1.35,.85,.25],3],[-389.97,1394.96,5.13,-.9095,-.4158,2.3,.5,"PATH\xC9",'800 92px "Avenir Next","Segoe UI",Arial,sans-serif',[.8,.6,.18],[1.6,1.1,.35],3]];function _S(){for(let[n,t,e,i,s,r,o,a,l,c,h,u]of vS){let f=u>1?e+nn(n,t):e,p=document.createElement("canvas");p.width=1024,p.height=Math.round(1024*o/r);let m=p.getContext("2d");m.font=l,m.textAlign="center",m.textBaseline="middle";let y=Math.min(1e3/m.measureText(a).width,p.height*.86/110);m.translate(512,p.height/2),m.scale(y,y),u&&(m.shadowColor="#0f0",m.shadowBlur=26*y,m.fillStyle="#0f0",m.fillText(a,0,0),m.shadowBlur=0),m.fillStyle="#fff",m.globalCompositeOperation="source-over",m.fillText(a,0,0);let g=new Ko(p);g.anisotropy=qe.capabilities.getMaxAnisotropy();let x=new We,S=v=>[n+i*r/2*v,t+s*r/2*v],[C,w]=S(-1),[A,_]=S(1);x.setAttribute("position",new se([C,f-o/2,w,A,f-o/2,_,A,f+o/2,_,C,f+o/2,w],3)),x.setAttribute("uv",new se([0,0,1,0,1,1,0,1],2)),x.setIndex([0,1,2,0,2,3]);let d=new Ke(x,wr("varying vec3 vW;varying vec2 vT;void main(){vW=position;vT=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vW;varying vec2 vT;uniform sampler2D tA;uniform vec3 uD,uG2;void main(){clipit(vW);vec4 t=texture2D(tA,vT);float core=t.r,halo=max(t.a-core,0.);float a=mix(core,max(core,halo*.55),uNight);if(a<.03)discard;vec3 day=uD*(uAmb*.95+uSunCol*.2);vec3 c=mix(day,uG2*mix(.45,1.,core),uNight);gl_FragColor=vec4(tone(fogit(c,vW)),a);}",{tA:{value:g},uD:{value:new k(...c)},uG2:{value:new k(...h)}},{transparent:!0,depthWrite:!1,side:Vn}));d.frustumCulled=!1,d.renderOrder=6,d.box=new Ls(new k(n,f,t),r),Zn.add(d),rx.push(d)}}var rx=[],ki=+(al.get("t")||(on?17.5:21.4)),li=ki;function yS(){let n=(ki-13.6)/24*Math.PI*2,t=.33,e=.914,i=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),s=-Math.cos(t)*Math.sin(n),r=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n),o=Ce.uSun.value.set(s,i,-r).normalize(),a=o.y,l=ze((a+.09)/.28,0,1),c=Math.exp(-(((a-.03)/.13)**2));Ce.uNight.value=1-ze((a+.1)/.15,0,1);let h=ze((a+.02)/.2,0,1);Ce.uSunCol.value.set(2.5,Ze(1.15,2.25,h),Ze(.45,1.9,h)).multiplyScalar(ze((a+.015)/.09,0,1)),Ce.uSky.value.set(Ze(.006,.1,l),Ze(.01,.25,l),Ze(.028,.6,l)).lerp(new k(.16,.2,.42),c*.5),Ce.uHor.value.set(Ze(.03,.5,l),Ze(.03,.63,l),Ze(.052,.78,l)).lerp(new k(1.05,.52,.26),c*.62),Ce.uAmb.value.set(Ze(.03,.62,l),Ze(.036,.72,l),Ze(.062,.88,l)).lerp(new k(.5,.4,.44),c*.45)}var kg=new Nn(tu,tu,{minFilter:Be,magFilter:Be});Ce.tShadow.value=null;var ip=new Nn(960,540,{minFilter:fn,magFilter:fn}),En=new Qr(-150,150,150,-150,1,700),Wn=new Dn;En.matrixWorldAutoUpdate=!0;var ox,Ao;function bS(){let n="precision highp float;"+I0+"void main(){gl_FragColor=pk(min(gl_FragCoord.z,.99999));}";ox=new Xn({vertexShader:"attribute vec4 aP;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz*.01,1.);}",fragmentShader:n,side:Vn}),Ao=t=>new Xn({vertexShader:xh.replace("cameraPosition","uEye").replace("uniform vec2 uHide;","uniform vec2 uHide;uniform vec3 uEye;"),fragmentShader:n,side:Vn,uniforms:{uTime:Ce.uTime,uSway:{value:t?0:1},uHide:{value:new at(0,t?0:170)},uEye:Ce.uEye,uZ:{value:t==2?1:0}}}),Ao=[Ao(0),Ao(1),Ao(2)]}var To=new fs,zg=new Vt,en=new k,$h=(n,t,e)=>Math.hypot(Math.max(Math.abs(n.x-t)-125,0),Math.max(Math.abs(n.z-e)-125,0));function dp(n,t,e){zg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),To.setFromProjectionMatrix(zg);let i=N.x,s=N.z;for(let o of Er)o.me.visible=(e!=1||o.b)&&$h(o,i,s)<t&&To.intersectsBox(o.box);let r=[170,1500*rs().tree][e==2,1];for(let o of Qg){let a=$h(o,i,s),l=a<Math.min(t,r)&&To.intersectsBox(o.box);o.m[0].visible=l&&a<170&&e!=2,o.m[1].visible=l&&e!=1&&(e==2||a+355>170)}for(let o of[tx,ex])for(let a of o){let l=$h(a,i,s);a.m[0].visible=l<Math.min(t,e==1?120:700)&&To.intersectsBox(a.box)}for(let o of np)o.m[0].visible=$h(o,i,s)<t&&To.intersectsBox(o.box);for(let o of rx)o.visible=e!=1&&Math.hypot(o.box.center.x-i,o.box.center.z-s)<Math.min(t,600)&&To.intersectsSphere(o.box)}var MS=on?[{n:"Battery saver",sh:0,ref:0,d:.65,tree:.3,px:[.9,1.4]},{n:"Balanced",sh:1,ref:1,d:.9,tree:.4,px:[1.2,2.3]},{n:"Best looking",sh:1,ref:1,d:1.05,tree:.6,px:[1.6,3]}]:[{n:"Battery saver",sh:0,ref:0,d:.55,tree:.5,px:[.55,.8]},{n:"Balanced",sh:1,ref:1,d:.8,tree:.8,px:[.7,1]},{n:"Best looking",sh:1,ref:1,d:1.15,tree:1.2,px:[.85,1.25]}],rs=()=>MS[Tt.q],oi=on?1.8:1,nl=0;function SS(){let n=Ce.uSun.value;if(!rs().sh||n.y<.02||N.y>260){Ce.uShOn.value=0;return}Ce.uShOn.value=1,Ce.tShadow.value=null;let t=on?ze(80+(N.y-nn(N.x,N.z))*1.5,80,220):ze(110+(N.y-nn(N.x,N.z))*2,110,420);En.left=En.bottom=-t,En.right=En.top=t,En.near=1,En.far=1200,En.updateProjectionMatrix();let e=t*2/tu*8,i=t*.55;en.set(N.x-Math.sin(N.yaw)*i,0,N.z-Math.cos(N.yaw)*i),en.x=Math.round(en.x/e)*e,en.z=Math.round(en.z/e)*e,En.position.copy(en).addScaledVector(n,600),En.lookAt(en),En.updateMatrixWorld(),En.matrixWorldInverse.copy(En.matrixWorld).invert(),dp(En,t*2.2,1);let s=[];Zn.traverse(r=>{if(r.isMesh&&r.visible){let o=null;r.geometry.attributes.aM?o=ox:r.geometry.attributes.aI&&r.sh&&(o=Ao[r.material.uniforms.uZ.value?2:r.material.uniforms.uKind.value==0?0:1]),s.push([r,r.material,r.visible]),o?r.material=o:r.visible=!1}}),qe.setRenderTarget(kg),qe.setClearColor(16777215,1),qe.clear(),qe.render(Zn,En),qe.setRenderTarget(null);for(let[r,o,a]of s)r.material=o,r.visible=a;Ce.uShM.value.multiplyMatrices(En.projectionMatrix,En.matrixWorldInverse),Ce.tShadow.value=kg.texture}function wS(){for(let n=0;n<=120;n+=12)for(let t=0;t<16;t++)if(Bn(N.x+Math.cos(t*.3927)*n,N.z+Math.sin(t*.3927)*n)==2)return!0;return!1}var Jd=null,Gg=0,Vg=0;function TS(){if(Ce.uRefOn.value=0,!rs().ref||N.y>90||((Jd===null||Math.hypot(N.x-Gg,N.z-Vg)>6)&&(Jd=wS(),Gg=N.x,Vg=N.z),!Jd))return;let n=-.4;Ce.tRef.value=null,Wn.fov=Ee.fov,Wn.aspect=Ee.aspect,Wn.near=.1,Wn.far=Ee.far,Wn.updateProjectionMatrix(),Wn.position.set(Ee.position.x,2*n-Ee.position.y,Ee.position.z);let t=new ti(-N.pitch,N.yaw,0,"YXZ");Wn.quaternion.setFromEuler(t),Wn.updateMatrixWorld(),Wn.matrixWorldInverse.copy(Wn.matrixWorld).invert(),dp(Wn,on?260:420,2),Ce.uClipOn.value=1,Tt.far.visible=!1;let e=[];for(let i of Er)!i.b&&i.me.visible&&(i.me.visible=!0);qe.setRenderTarget(ip),qe.setClearColor(0,1),qe.clear(),qe.render(Qh,Wn),qe.render(Zn,Wn),qe.setRenderTarget(null),Ce.uClipOn.value=0,Tt.far.visible=!0,Ce.tRef.value=ip.texture,Ce.uRefOn.value=1,Ce.uRefM.value.multiplyMatrices(Wn.projectionMatrix,Wn.matrixWorldInverse)}var N={x:0,y:3,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,fly:!1,ground:!0,bob:0,eye:1.68};function As(n,t,e,i=.32){if(!Jn(n,t))return!0;for(let s=0;s<8;s++){let r=n+Math.cos(s*.7854)*i,o=t+Math.sin(s*.7854)*i,a=Bn(r,o);if(a==2&&e<3.2||a==1&&js(r,o)>e+.75)return!0}return!1}function Io(n,t,e){let i=null;for(let s=0;s<90&&!i;s+=.5)for(let r=0;r<Math.max(1,s*8);r++){let o=n+Math.cos(r/(s*8||1)*6.283)*s,a=t+Math.sin(r/(s*8||1)*6.283)*s;if(ix(o,a)&&!As(o,a,nn(o,a))){let l=0;for(let c=0;c<8;c++)Bn(o+Math.cos(c*.785)*1.2,a+Math.sin(c*.785)*1.2)==0&&l++;if(l>=6){i=[o,a];break}}}return i?(xi=null,[N.x,N.z]=i,N.y=nn(...i)+.04,N.vx=N.vy=N.vz=0,N.fly=!1,N.ground=!0,e!=null&&(N.yaw=e,N.pitch=0),!0):!1}var Cn={},Nt={mx:0,my:0,lx:0,ly:0,run:0,up:0,dn:0},Hg=[],Ar=null,vi=!1,Wg=(n,t,e=.14)=>{let i=Math.hypot(n,t);if(i<e)return[0,0];let s=Math.min(1,(i-e)/(1-e))/i;return[n*s,t*s]};function AS(n){let t=navigator.getGamepads?[...navigator.getGamepads()].filter(s=>s&&s.connected&&s.buttons.length>=12):[],e=t.find(s=>s.buttons.some(r=>r.pressed)||s.axes.some(r=>Math.abs(r)>.4))||t.find(s=>Ar&&s.index==Ar.index)||t[0];Ar=e||null;let i=[];if(e){for(let s=0;s<17;s++){let r=!!(e.buttons[s]&&e.buttons[s].pressed);i[s]=r&&!Hg[s],Hg[s]=r,r&&!vi&&(vi=!0,Mo(!1),ru())}!vi&&e.axes.some(s=>Math.abs(s)>.5)&&(vi=!0,Mo(!1),ru())}return[e,i]}var lu=()=>document.body.classList.contains("tch"),Fe=!1,Zt={x:0,z:0,s:1.5};function ax(n){let[t,e]=AS(n);if(Nt.mx=Nt.my=Nt.lx=Nt.ly=Nt.run=Nt.up=Nt.dn=Nt.level=0,t){[Nt.mx,Nt.my]=Wg(t.axes[0],t.axes[1]);let[s,r]=Wg(t.axes[2]||0,t.axes[3]||0),o=Math.hypot(s,r);Nt.lx=s*o**.6,Nt.ly=r*o**.6;let a=l=>t.buttons[l]?t.buttons[l].value||+t.buttons[l].pressed:0;Nt.run=a(7),Nt.up=a(0),Nt.dn=Math.max(a(6),a(2))}if((Cn.KeyW||Cn.ArrowUp)&&(Nt.my=-1),(Cn.KeyS||Cn.ArrowDown)&&(Nt.my=1),(Cn.KeyA||Cn.ArrowLeft)&&(Nt.mx=-1),(Cn.KeyD||Cn.ArrowRight)&&(Nt.mx=1),Cn.ShiftLeft&&(Nt.run=1),Cn.Space&&(Nt.up=1),Cn.KeyC&&(Nt.dn=1),Fe||(Sg(N,Nt,n,$t,Tt.inv),ES(n)),$t&&$t.live){if(_o(n,Nt),!$t)return;(e[9]||e[8])&&yi(),Fe&&Jg(n,e);return}if($t){if(e[0]&&is("pause"),e[1]||e[9]||e[8]){is("stop");return}e[3]&&is("air"),(e[4]||e[14])&&is(e[4]?"slow":"back"),(e[5]||e[15])&&is(e[5]?"fast":"next"),$t&&_o(n,Nt);return}if((e[9]||e[8])&&yi(),Fe){Jg(n,e);return}if(e[2]&&Jt("#card").classList.contains("on")){mx();return}e[3]&&pp(),e[1]&&sl(),e[14]&&(li-=1),e[15]&&(li+=1),e[12]&&xx(),e[13]&&su((Tt.q+1)%3);{let s=Jt("#card").classList.contains("on");e[4]&&(s?iu(-1):rp(-1)),e[5]&&(s?iu(1):rp(1))}e[0]&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1);let i=Ee.fov/68;N.yaw-=Nt.lx*2.5*i*n,N.pitch=ze(N.pitch-Nt.ly*(Tt.inv?-1:1)*1.9*i*n,-1.5,1.5)}var xi=null,Ms=null,Zh=new k;function lx(n,t){if($t||Fe)return;Zh.set(n/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(Ee).sub(Ee.position).normalize();let e=Ee.position,i=null,s=e.x,r=e.z;for(let o=.4;o<(N.fly?900:160);o+=N.fly?1:.2){let a=e.x+Zh.x*o,l=e.y+Zh.y*o,c=e.z+Zh.z*o;if(!Jn(a,c))break;let h=Bn(a,c);if(h==1&&js(a,c)>l){i=[s,r];break}if(l<=(h==2?-.4:nn(a,c))){if(h==2&&!N.fly){an("That is water");return}i=[a,c];break}h!=1&&(s=a,r=c)}if(!i){an("Tap the ground to walk there");return}ux(i[0],i[1])}var cx=(n,t,e,i,s)=>{let r=Math.ceil(Math.hypot(e-n,i-t)/.4);for(let o=1;o<r;o++)if(As(n+(e-n)*o/r,t+(i-t)*o/r,nn(n+(e-n)*o/r,t+(i-t)*o/r),s))return!1;return!0};function hx(n,t,e,i){let r=Math.hypot(e-n,i-t),o=Math.ceil((r*.35+50)/.5),a=Math.round(Math.min(n,e)/.5)-o,l=Math.round(Math.min(t,i)/.5)-o,c=Math.round(Math.max(n,e)/.5)+o-a,h=Math.round(Math.max(t,i)/.5)+o-l;if(c*h>25e5)return null;let u=new Float32Array(c*h).fill(1e9),f=new Int32Array(c*h).fill(-1),p=new Uint8Array(c*h),m=D=>{if(!p[D]){let W=(D%c+a)*.5,F=((D/c|0)+l)*.5,H=nn(W,F);p[D]=As(W,F,H)?1:As(W,F,H,.6)?2:3}return p[D]>1},y=(D,W)=>{let F=Math.round(D/.5)-a,H=Math.round(W/.5)-l,V=-1,Y=9;for(let it=-3;it<=3;it++)for(let ht=-3;ht<=3;ht++){let Et=(H+it)*c+F+ht,J=Math.hypot((F+ht+a)*.5-D,(H+it+l)*.5-W);J<Y&&m(Et)&&(Y=J,V=Et)}return V},g=y(n,t),x=y(e,i);if(g<0||x<0)return null;let S=x%c,C=x/c|0,w=D=>Math.hypot(D%c-S,(D/c|0)-C),A=[],_=[],d=(D,W)=>{let F=A.length;for(A.push(W),_.push(D);F;){let H=F-1>>1;if(_[H]<=D)break;_[F]=_[H],A[F]=A[H],F=H}_[F]=D,A[F]=W},v=()=>{let D=A[0],W=_.pop(),F=A.pop(),H=A.length;if(H){let V=0;for(;;){let Y=V*2+1;if(Y>=H||(Y+1<H&&_[Y+1]<_[Y]&&Y++,_[Y]>=W))break;_[V]=_[Y],A[V]=A[Y],V=Y}_[V]=W,A[V]=F}return D};u[g]=0,d(w(g),g);let M=0,b=new Uint8Array(c*h);for(;A.length&&M++<9e5;){let D=v();if(b[D])continue;if(b[D]=1,D==x)break;let W=D%c,F=D/c|0;for(let H=-1;H<=1;H++)for(let V=-1;V<=1;V++){if(!V&&!H||W+V<1||F+H<1||W+V>=c-1||F+H>=h-1)continue;let Y=D+H*c+V;if(b[Y]||!m(Y)||V&&H&&(!m(D+V)||!m(D+H*c)))continue;let it=u[D]+(V&&H?1.4142:1)*(p[Y]==2?3:1);it<u[Y]-1e-4&&(u[Y]=it,f[Y]=D,d(it+w(Y),Y))}}if(!b[x])return null;let E=[[e,i]];for(let D=x;D!=g;D=f[D])E.push([(D%c+a)*.5,((D/c|0)+l)*.5]);E.reverse();let I=[],P=[n,t],U=0;for(;U<E.length;){let D=U;for(let W=64;W>=1;W>>=1)for(;D+W<E.length&&cx(P[0],P[1],...E[D+W],.5);)D+=W;I.push(P=E[D]),U=D+1}return I}function ux(n,t){let e=[[n,t]];if(!N.fly){for(let s=0;s<3&&As(n,t,nn(n,t));s+=.3){let r=Math.atan2(N.z-t,N.x-n);n+=Math.cos(r)*.3,t+=Math.sin(r)*.3}if(e=[[n,t]],!cx(N.x,N.z,n,t,.45)){let s=hx(N.x,N.z,n,t);if(!s){an("No way to walk there from here");return}e=s}}xi={pts:e,i:0,free:!1,st:0,bx:N.x,bz:N.z,re:N.fly};let i=e[e.length-1];Ms||(Ms=new Ke(new fa(.28,.4,28).rotateX(-Math.PI/2),new Yr({color:16758087,transparent:!0,opacity:.9,depthTest:!0})),Ms.frustumCulled=!1,Ms.renderOrder=5,Zn.add(Ms)),Ms.position.set(i[0],nn(i[0],i[1])+.09,i[1]),Ms.visible=!N.fly}function ES(n){if(!xi){Ms&&(Ms.visible=!1);return}if(Nt.mx||Nt.my||Nt.up||Nt.dn||$t||Fe){xi=null;return}bg()&&(xi.free=!0);let t=xi,e=0,i=t.pts[t.i];for(let u=t.i,f=[N.x,N.z];u<t.pts.length;u++)e+=Math.hypot(t.pts[u][0]-f[0],t.pts[u][1]-f[1]),f=t.pts[u];let s=Math.hypot(i[0]-N.x,i[1]-N.z),r=t.i==t.pts.length-1;if(s<(N.fly?4:r?.35:.4)){if(r){xi=null;return}t.i++;return}let o=(i[0]-N.x)/s,a=(i[1]-N.z)/s;if(!t.free&&s>1.5){let u=Math.atan2(-o,-a),f=((u-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;N.yaw+=f*(1-Math.exp(-n*2.4)),N.fly||(N.pitch*=Math.exp(-n*.8))}let l=Math.sin(N.yaw),c=Math.cos(N.yaw),h=ze(s/(N.fly?25:.8),.35,1);if(Nt.mx=(o*c-a*l)*h,Nt.my=(o*l+a*c)*h,Nt.run=N.fly?0:ze((e-6)/25,0,.55),N.fly?Nt.level=1:s<2.5&&(Nt.run=Math.min(Nt.run,.08)),t.st+=n,t.st>1.5){if(Math.hypot(N.x-t.bx,N.z-t.bz)<.35){if(t.re){xi=null;return}let u=t.pts[t.pts.length-1],f=(t.tr=(t.tr||0)+1)<4&&hx(N.x,N.z,u[0],u[1]);if(!f){xi=null;return}t.pts=f,t.i=0}t.st=0,t.bx=N.x,t.bz=N.z}}function pp(){N.fly=!N.fly,N.fly?(N.vy=5,N.ground=!1,an(!vi&&lu()?"Flying. Look up or down and push, or hold Up and Down":vi?"Flying \u2014 A up, LT down, RT faster, Y to land":"Flying. Space up, C down, Shift faster, F to land")):an("Coming down"),document.body.classList.toggle("fly",N.fly),xi=null}function fx(n){if(Fe||$t)return;let t=Math.sin(N.yaw),e=Math.cos(N.yaw);if(N.fly){let i=Math.max(1,N.y-Ja(N.x,N.z)),s=Ze(7+i*.12,32+i*.75,Nt.run)*Math.min(1,Math.hypot(Nt.mx,Nt.my)),r=Nt.level?1:Math.cos(N.pitch),o=Nt.level?0:Math.sin(N.pitch),a=Math.hypot(Nt.mx,Nt.my)||1,l=Nt.mx/a,c=Nt.my/a,h=(l*e+c*t*r)*s,u=(-l*t+c*e*r)*s,f=-c*o*s+(Nt.up-Nt.dn)*(6+i*.25+Nt.run*18),p=1-Math.exp(-n*3.2);N.vx+=(h-N.vx)*p,N.vy+=(f-N.vy)*p,N.vz+=(u-N.vz)*p;let m=N.x+N.vx*n,y=N.z+N.vz*n;N.y=Math.min(N.y+N.vy*n,on?400:1400),Jn(m,N.z)||(m=N.x,N.vx=0,qg()),Jn(m,y)||(y=N.z,N.vz=0,qg());let g=(S,C)=>{let w=-9;for(let A=0;A<8;A++){let _=S+Math.cos(A*.785)*.45,d=C+Math.sin(A*.785)*.45;Bn(_,d)==1&&(w=Math.max(w,js(_,d)))}return w>N.y+1.2};g(m,N.z)&&!g(N.x,N.z)&&(m=N.x,N.vx=0),g(m,y)&&!g(N.x,N.z)&&(y=N.z,N.vz=0),N.x=m,N.z=y;let x=Ja(N.x,N.z)+(Bn(N.x,N.z)==2?.6:.25);N.y<x&&(N.y=Ze(N.y,x,1-Math.exp(-n*14)),N.vy=Math.max(0,N.vy))}else{let i=Math.min(1,Math.hypot(Nt.mx,Nt.my)),s=Ze(1.9,7.5,Nt.run)*i,r=Math.hypot(Nt.mx,Nt.my)||1,o=Nt.mx/r,a=Nt.my/r,l=(o*e+a*t)*s,c=(-o*t+a*e)*s,h=1-Math.exp(-n*(N.ground?11:2.5));N.vx+=(l-N.vx)*h,N.vz+=(c-N.vz)*h;let u=Math.max(1,Math.ceil(Math.hypot(N.vx,N.vz)*n/.15));for(let p=0;p<u;p++){let m=N.x+N.vx*n/u,y=N.z+N.vz*n/u;if(!As(m,y,N.y))N.x=m,N.z=y;else if(!As(m,N.z,N.y))N.x=m;else if(!As(N.x,y,N.y))N.z=y;else break}let f=Ja(N.x,N.z);if(Bn(N.x,N.z)==2&&N.y<4&&N.y<.4){N.fly=!0,N.y=.6,N.vy=4,an("You were about to get wet. Flying again.");return}N.vy-=(N.y-f>25?6:14)*n,N.vy=Math.max(N.vy,-28),N.y+=N.vy*n,N.y<=f?(N.y=N.ground?Ze(N.y,f,.4)<f-.3?f:Ze(N.y,f,1-Math.exp(-n*18)):f,N.vy<0&&(N.vy=0),N.ground=!0):N.y>f+.35?N.ground=!1:N.ground&&(N.y=Ze(N.y,f,1-Math.exp(-n*18))),N.bob+=Math.hypot(N.vx,N.vz)*n*1.9}}var Xg=0;function qg(){performance.now()-Xg>4e3&&(Xg=performance.now(),an("That is the edge of the map"))}var Yg;function an(n){let t=Jt("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Yg),Yg=setTimeout(()=>t.classList.remove("on"),2800)}var $n=[],nu=null,Tr=!1;function CS(){let n=Rt.lmk;R0.forEach((t,e)=>{let[i,s]=n[e],r=t[2]=="National Monument"?fp(i,s)+23:Math.max(nn(i,s)+7,Bn(i,s)==1?js(i,s):0),o=document.createElement("div");o.className="tag",o.innerHTML=`<b>${t[2]}</b><span></span>`,Jt("#tags").appendChild(o),$n.push({x:i,z:s,y:r+3,n:t[2],yr:t[3],t:t[4],e:o,s:o.lastChild})})}var sp="",$g=0;function mp(n,t){if(up){let s=Ed(n,t);if(s)return s}let e=1e9,i="";for(let s of Rt.lab){let r=s[3]?1.9:1,o=((s[1]-n)**2+(s[2]-t)**2)*r;o<e&&(e=o,i=s[0])}return e<48400?Rt.names[i]:""}function RS(n){let t=Ee.position.x,e=Ee.position.y,i=Ee.position.z,s=Math.hypot(n.x-t,n.z-i),r=Math.ceil(s/3);for(let o=1;o<r;o++){let a=o/r;if(s*(1-a)<30)break;let l=Ze(t,n.x,a),c=Ze(i,n.z,a);if(Bn(l,c)==1&&js(l,c)>Ze(e,n.y,a))return!1}return!0}function dx(){let n=innerWidth,t=innerHeight;nu=null;let e=510,i=[];for(let r of $n){let o=Math.hypot(r.x-N.x,r.z-N.z,(r.y-N.y)*.5);en.set(r.x,r.y,r.z).project(Ee);{let l=en.z<1&&Math.abs(en.x)<1,c=o*(l?1:3);o<170&&c<e&&(e=c,nu=r)}let a=N.fly?1500+N.y*2:430;r.on=!Fe&&!Tr&&!($t&&!$t.air&&o>120)&&en.z<1&&o<a&&o>14&&Math.abs(en.x)<.94&&Math.abs(en.y)<.82,r.d=o,r.on&&!N.fly&&(((nl+r.x|0)%4==0||r.los==null)&&(r.los=RS(r)),r.on=r.los),r.sx=(en.x*.5+.5)*n,r.sy=(-en.y*.5+.5)*t,r.on?i.push(r):r.e.style.opacity=0}i.sort((r,o)=>r.d-o.d);let s=[];i.forEach((r,o)=>{if(o>9||s.some(a=>Math.abs(a.sx-r.sx)<170&&Math.abs(a.sy-r.sy)<44)){r.e.style.opacity=0;return}s.push(r),r.e.style.opacity=ze(1.25-r.d/(N.fly?2600:430),.35,1),r.e.style.transform=`translate(-50%,-100%) translate(${r.sx|0}px,${r.sy|0}px)`,r.s.textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":Math.round(r.d/10)*10+" m"})}var cu=()=>up&&Td()||nu,px=n=>n.yr!=null;function il(n){let t=Jt("#card"),[e,i,s]=px(n)?[n.n,n.yr,n.t]:Ad(n);Jt("#card h2").textContent=e,Jt("#card small").textContent=i,Jt("#card p").textContent=s,t.classList.add("on"),Tt.cardL=n,Jt("#mark b").textContent=e,Jt("#chint").innerHTML=vi?"<b>LB</b> <b>RB</b> other places here, <b>X</b> route here, <b>B</b> closes":lu()?"Tap another name to read about it. Tap here to close.":"<b>Q</b> other places here, <b>E</b> closes",hu()}function sl(){if(Jt("#card").classList.contains("on")){cl();return}let n=cu();if(!n){an("Nothing to tell you about here");return}il(n)}function mx(){let n=Tt.cardL;n&&(cl(),Fe||yi(),xo(n.x,n.z,n.n))}Jt("#cgo").onclick=n=>{n.stopPropagation(),mx()};function cl(){Jt("#card").classList.remove("on"),Tt.cardL=null,hu()}function iu(n){let t=[...Pd(),...$n.filter(i=>i.on&&i.d<430).map(i=>[i,i.sx])].sort((i,s)=>i[1]-s[1]).map(i=>i[0]);if(!t.length)return;let e=t.indexOf(Tt.cardL);il(t[e<0?0:(e+n+t.length)%t.length])}function PS(n){let t=n.x-N.x,e=n.z-N.z,i=Math.hypot(t,e),s=((Math.atan2(-t,-e)-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,r=Math.abs(s),o=r<.3?"straight ahead":r>2.5?"behind you":r<1.1?s>0?"ahead on the left":"ahead on the right":s>0?"on your left":"on your right";return(i<950?Math.max(5,Math.round(i/5)*5)+" m":(i/1e3).toFixed(1)+" km")+", "+o}function hu(){let n=Jt("#mark"),t=Jt("#card").classList.contains("on")&&!Fe&&!Tr&&Tt.cardL,e=cu();for(let y of $n)y.e.classList.toggle("cand",!t&&y==e),y.e.classList.toggle("gone",y==t);if(Rd(t||null,t?null:e),n.classList.toggle("on",!!t),!t)return;let i=innerWidth,s=innerHeight,r=px(t)?t.y:nn(t.x,t.z)+3.1;en.set(t.x,r,t.z).applyMatrix4(Ee.matrixWorldInverse);let o=en.z>-.1,a=en.x,l=en.y;en.set(t.x,r,t.z).project(Ee);let c=(en.x*.5+.5)*i,h=(-en.y*.5+.5)*s,u=n.offsetWidth/2+10,f=Math.max(64,n.offsetHeight+58),p="";(o||c<u||c>i-u)&&(p=(o?a:c-i/2)<0?"l":"r",o&&(h=s*.45)),c=p=="l"?u:p=="r"?i-u:c,h=ze(h,f,s*.62),n.className="on "+p,n.style.transform=`translate(-50%,-100%) translate(${c|0}px,${h|0}px)`;let m=PS(t);Jt("#cdir").textContent!=m&&(Jt("#cdir").textContent=m)}function gx(n,t){for(let i of $n)if(i.on&&+i.e.style.opacity>0&&Kd(i.e,n,t))return il(i),!0;let e=Id(i=>Kd(i,n,t));return e?(il(e),!0):Tt.cardL&&Kd(Jt("#mark"),n,t)?(cl(),!0):!1}var Kd=(n,t,e)=>{let i=n.getBoundingClientRect(),s=10;return i.width&&t>i.left-s&&t<i.right+s&&e>i.top-s&&e<i.bottom+s};function xx(){Tr=!Tr,document.body.classList.toggle("clean",Tr),Tr&&an("Clean view. D-pad up to bring the labels back")}function su(n){Tt.q=n,Tt.cap=0,oi=rs().px[1],tl(),Kg(),an("Graphics: "+rs().n)}var Eo=0;function rp(n){do Eo=(Eo+n+$n.length)%$n.length;while(!Jn($n[Eo].x,$n[Eo].z));gp(Eo)}function gp(n){let t=$n[n];Eo=n,cl(),xp(()=>{if(n==0){op();return}let e=t.x,i=t.z,s=null,r=Bh(e,i)?40:Math.max(8,t.y-3-nn(e,i)),o=ze(r*1.5,26,95);for(let a=20;a<=125;a+=5)for(let l=0;l<24;l++){let c=l*.2618,h=e+Math.sin(c)*a,u=i+Math.cos(c)*a;if(!ix(h,u)||!Jn(h,u)||Bh(h,u))continue;let f=0;for(;f<a&&Bn(h-Math.sin(c)*f,u-Math.cos(c)*f)!=1;)f+=1;let p=a-f,m=0;for(let x=0;x<8;x++)Bn(h+Math.cos(x*.785)*3,u+Math.sin(x*.785)*3)!=1&&m++;let y=0;for(let x=0;x<8;x++)Bn(h+Math.cos(x*.785)*9,u+Math.sin(x*.785)*9)!=1&&y++;let g=(y<4?-25:0)-Math.max(0,o-a)*.5+Math.min(f,o)-p*.9+m*1.5-Math.abs(f-o)*.35;(!s||g>s[0])&&(s=[g,h,u])}s?Io(s[1],s[2]):Io(e,i),N.yaw=Math.atan2(N.x-e,N.z-i),N.pitch=ze(Math.atan2(t.y-3-N.y,Math.hypot(N.x-e,N.z-i))*.55,.02,.55)}),an(t.n)}function xp(n){Jt("#fade").classList.add("on"),setTimeout(async()=>{n();{let t=performance.now();for(Po();!sx()&&performance.now()-t<9e3;)await new Promise(e=>setTimeout(e,60)),Po()}setTimeout(()=>Jt("#fade").classList.remove("on"),120)},240)}function op(){let[n,t]=[-201.63,256.35],[e,i]=[-216.33,240.64];Io(n,t),N.yaw=Math.atan2(n-e,t-i),N.pitch=.06}function ru(){let n=vi;Jt("#keys").innerHTML=n?"<b>Y</b>fly / land<b>RT</b>faster<b>B</b>about this place<b>LB RB</b>next landmark<b>\u2630</b>map<b>\u25C4 \u25BA</b>time of day":"<b>WASD</b>move<b>mouse</b>look<b>Shift</b>faster<b>F</b>fly / land<b>E</b>about this place<b>M</b>map<b>[&nbsp;]</b>time of day"}var vx,_i=Jt("#map"),kt=_i.getContext("2d");function yi(){Fe=!Fe,document.body.classList.toggle("menu",Fe),Fe?(document.pointerLockElement&&document.exitPointerLock(),Zt.x=N.x,Zt.z=N.z,ss=null,bd()):(Jt("#find").blur(),_x())}var ss=null,ai=null,yn=null,Ka=null,$a=!1,rl=(n,t)=>{let e=(t-4.9003)*67900,i=-(n-52.3789)*111250;if(!(Math.hypot(e,i)<25e3))return isFinite(e+i)?[e,i,1]:null;for(let s=0;s<6;s++){let[r,o]=Ih(e,i);e+=(t-o)*67900,i-=(n-r)*111250}return[e,i]};function _x(){Ka!=null&&(navigator.geolocation.clearWatch(Ka),Ka=null),yn=null,$a=!1}function yx(){if(yn){Jn(yn.x,yn.z)?ap(yn.x,yn.z,"You are here"):Zg();return}if(!navigator.geolocation){an("This device cannot share its location");return}$a=!0,an("Finding you"),Ka==null&&(Ka=navigator.geolocation.watchPosition(n=>{let t=rl(n.coords.latitude,n.coords.longitude);if(!t)return;let e=!yn;yn={x:t[0],z:t[1],r:n.coords.accuracy||20},e&&$a&&($a=!1,Jn(yn.x,yn.z)?ap(yn.x,yn.z,"You are here"):Zg())},n=>{$a=!1,_x(),an(n.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")},{enableHighAccuracy:!0,maximumAge:5e3,timeout:2e4}))}var IS=()=>new Promise((n,t)=>{if(!navigator.geolocation)return t(new Error("This device cannot share its location"));navigator.geolocation.getCurrentPosition(e=>{let i=rl(e.coords.latitude,e.coords.longitude);if(!i||!Jn(i[0],i[1])){let s=i?Math.hypot(i[0],i[1])/1e3:0;return t(new Error(`You are ${s?s<10?s.toFixed(1)+" km":Math.round(s)+" km":"far"} from Centraal, outside this map. Starting from where you stand in the app`))}n({x:i[0],z:i[1]})},e=>t(new Error(e.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")),{enableHighAccuracy:!0,maximumAge:15e3,timeout:15e3})});function Zg(){let n=Math.hypot(yn.x,yn.z)/1e3;an(`You are ${n<10?n.toFixed(1):Math.round(n)} km from Centraal, outside this map`)}Jt("#me").onclick=()=>yx();function ap(n,t,e,i){ss=e?{x:n,z:t,n:e}:null,ai=[n,t],!i&&Zt.s<1.6&&(Zt.s=2.2)}var ol=()=>ss&&Math.hypot(ss.x-Zt.x,ss.z-Zt.z)<12?ss.n:null;function Jg(n,t){let e=1100/Zt.s*n;if(ai){let i=1-Math.exp(-n*11);Zt.x+=(ai[0]-Zt.x)*i,Zt.z+=(ai[1]-Zt.z)*i,Math.hypot(ai[0]-Zt.x,ai[1]-Zt.z)<.3&&([Zt.x,Zt.z]=ai,ai=null)}if(Ar){(Nt.mx||Nt.my)&&(ai=null,vd()),Zt.x+=Nt.mx*e,Zt.z+=Nt.my*e,Zt.s=ze(Zt.s*Math.exp(-Nt.ly*1.6*n),.25,8),jd-=n;let i=s=>Ar.buttons[s]&&Ar.buttons[s].pressed;for(let[s,r]of[[13,()=>Nh(1)],[12,()=>Nh(-1)],[14,()=>Uh(-1)],[15,()=>Uh(1)]])i(s)&&(t[s]||jd<0)&&(jd=t[s]?.35:.08,r());t[0]&&(xd()||bx()),t[2]&&!yd()&&ka(Zt.x,Zt.z,ol()),t[7]&&xo(Zt.x,Zt.z,ol()),t[1]&&yi(),t[3]&&za(1),t[4]&&!Fh(-1)&&za(-1),t[5]&&!Fh(1)&&za(1)}Fe&&Mx()}var jd=0;function bx(){let n=Zt.x,t=Zt.z,e=ol(),i=$n.findIndex(s=>s.n==e);if(!Jn(n,t)){an("That is outside the map");return}if(yi(),i>=0){gp(i);return}xp(()=>{Io(n,t)||an("No dry land there")})}function Mx(){let n=_i.clientWidth,t=_i.clientHeight,e=Zt.s*.6,i=Math.min(2,devicePixelRatio||1);_i.width=n*i,_i.height=t*i,kt.setTransform(i,0,0,i,0,0),Zt.x=ze(Zt.x,-3300,2400),Zt.z=ze(Zt.z,-2400,3100),kt.fillStyle="#24282e",kt.fillRect(0,0,n,t);let s=a=>(a-Zt.x)*e+n/2,r=a=>(a-Zt.z)*e+t/2;kt.imageSmoothingEnabled=!0,kt.drawImage(vx,s(Rt.x0-Rt.ox),r(-(Rt.y1-Rt.oy)),(Rt.x1-Rt.x0)*e,(Rt.y1-Rt.y0)*e),Md(kt,s,r,e,n,t),kt.font='600 13px "Segoe UI",system-ui',kt.textAlign="center";for(let a of $n){let l=s(a.x),c=r(a.z);l<-50||c<0||l>n+50||c>t||(kt.fillStyle="#ffb547",kt.beginPath(),kt.arc(l,c,4,0,7),kt.fill(),e>.5&&(kt.lineWidth=3,kt.strokeStyle="#15181c",kt.strokeText(a.n,l,c-9),kt.fillStyle="#fff",kt.fillText(a.n,l,c-9)))}if(Sd(kt,s,r,e),yn){let a=s(yn.x),l=r(yn.z);kt.fillStyle="#3d8bff33",kt.beginPath(),kt.arc(a,l,Math.max(8,yn.r*e),0,7),kt.fill(),kt.fillStyle="#3d8bff",kt.strokeStyle="#fff",kt.lineWidth=3,kt.beginPath(),kt.arc(a,l,8,0,7),kt.fill(),kt.stroke()}kt.save(),kt.translate(s(N.x),r(N.z)),kt.rotate(-N.yaw),kt.fillStyle="#ff4d3d",kt.strokeStyle="#fff",kt.lineWidth=2,kt.beginPath(),kt.moveTo(0,-12),kt.lineTo(8,9),kt.lineTo(0,5),kt.lineTo(-8,9),kt.closePath(),kt.fill(),kt.stroke(),kt.restore(),kt.strokeStyle="#fff",kt.lineWidth=2,kt.beginPath(),kt.arc(n/2,t/2,11,0,7),kt.moveTo(n/2-18,t/2),kt.lineTo(n/2-6,t/2),kt.moveTo(n/2+6,t/2),kt.lineTo(n/2+18,t/2),kt.moveTo(n/2,t/2-18),kt.lineTo(n/2,t/2-6),kt.moveTo(n/2,t/2+6),kt.lineTo(n/2,t/2+18),kt.stroke();let o=Jn(Zt.x,Zt.z);{let a=ai?ss?ss.n:Jt("#pname").textContent:o?ol()||mp(Zt.x,Zt.z)||"Here":"Outside the map";Jt("#pname").textContent!=a&&(Jt("#pname").textContent=a),Jt("#under").classList.toggle("no",!o)}}var Ss=new Map,ja=0,Qa=0;_i.onpointerdown=n=>{Ss.set(n.pointerId,[n.clientX,n.clientY]),_i.setPointerCapture?.(n.pointerId),Ss.size==1&&(ja=0),Qa=0};_i.onpointermove=n=>{let t=Ss.get(n.pointerId);if(!t)return;let e=Zt.s*.6;if(Ss.size==1){let i=n.clientX-t[0],s=n.clientY-t[1];ja+=Math.abs(i)+Math.abs(s),ja>6&&(ai=null,Zt.x-=i/e,Zt.z-=s/e)}if(Ss.set(n.pointerId,[n.clientX,n.clientY]),Ss.size==2){ja=99;let[i,s]=[...Ss.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);Qa&&(Zt.s=ze(Zt.s*r/Qa,.25,8)),Qa=r}};_i.onpointerup=_i.onpointercancel=n=>{if(Ss.size==1&&ja<=6&&n.type=="pointerup"){let t=_i.getBoundingClientRect(),e=Zt.s*.6;ss=null,ai=[Zt.x+(n.clientX-t.left-t.width/2)/e,Zt.z+(n.clientY-t.top-t.height/2)/e]}Ss.delete(n.pointerId),Qa=0};_i.onwheel=n=>{Zt.s=ze(Zt.s*Math.exp(-n.deltaY*.0012),.25,8),n.preventDefault()};addEventListener("keydown",n=>{if(n.target.id=="find"){n.code=="Escape"&&yi(),n.code=="Enter"&&(Jt("#list .row")?.click(),Jt("#find").blur());return}if(n.target.tagName!="INPUT"&&!Cn[n.code]&&(Cn[n.code]=!0,(n.code=="KeyM"||n.code=="Escape"&&Fe)&&yi(),!Fe)){if($t&&!$t.live){let t={Space:"pause",Escape:"stop",KeyF:"air",BracketLeft:"slow",BracketRight:"fast",KeyN:"next",KeyB:"back"}[n.code];t&&is(t),n.preventDefault();return}n.code=="KeyF"&&pp(),n.code=="KeyE"&&sl(),n.code=="KeyQ"&&(Jt("#card").classList.contains("on")?iu(1):sl()),n.code=="BracketLeft"&&(li-=1),n.code=="BracketRight"&&(li+=1),n.code=="KeyH"&&xx(),n.code=="KeyG"&&su((Tt.q+1)%3),n.code=="KeyN"&&rp(1),n.code=="Space"&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1),["Space","ArrowUp","ArrowDown"].includes(n.code)&&n.preventDefault()}});addEventListener("keyup",n=>{Cn[n.code]=!1});addEventListener("blur",()=>{for(let n in Cn)Cn[n]=!1});el.onclick=()=>{!on&&!document.body.classList.contains("tch")&&!Fe&&!al.has("shot")&&el.requestPointerLock?.()};addEventListener("mousemove",n=>{document.pointerLockElement==el&&!Fe&&(N.yaw-=n.movementX*.0021,N.pitch=ze(N.pitch-n.movementY*.0021*(Tt.inv?-1:1),-1.5,1.5))});document.querySelectorAll("#tour button").forEach(n=>n.onclick=()=>is(n.dataset.k));Jt("#mclose").onclick=()=>yi();Jt("#open").onclick=()=>yi();function lp(){let n=innerWidth,t=innerHeight;qe.setPixelRatio(Math.min(oi,on?devicePixelRatio:1.5)),qe.setSize(n,t,!1),Ee.aspect=n/t,Ee.updateProjectionMatrix();let e=on?1:rs().ref==1?.5:1;ip.setSize(Math.max(2,n*e|0),Math.max(2,t*e|0))}addEventListener("resize",()=>{tl(),Fe&&ou()});var cp=0,Qd=0,Jh=0,hp=!1,tl=()=>{hp=!0};function ou(){hp&&(hp=!1,lp()),nl++,Ce.uTime.value=performance.now()/1e3%3600;let n=Math.max(0,N.y-2);Ee.position.set(N.x,N.y+(N.fly?.6:N.eye+Math.sin(N.bob*3.14)*.022*Math.min(1,Math.hypot(N.vx,N.vz)/2)),N.z),Ee.rotation.set(N.pitch,N.yaw,0,"YXZ"),Ee.near=ze(.08+n*.012,.08,3),Ee.updateProjectionMatrix(),Ee.updateMatrixWorld(),Ce.uEye.value.copy(Ee.position);let t=Math.min(gS(),(on?N.fly?ze(1450+n*12,1450,2500):1450:ze(1e3+n*42,1e3,7e3))*rs().d*(Tt.dk||1));Ce.uFog.value=on||t<900?1.65/t:1.35/ze(t*1.15,900,8500),qe.info.reset(),yS(),SS(),Ce.uEye.value.copy(Ee.position),TS(),dp(Ee,t,0),qe.setClearColor(0,1),qe.clear(),qe.render(Qh,Ee),qe.render(Zn,Ee)}function Sx(n){requestAnimationFrame(Sx);let t=n-cp;cp=n;let e=Math.min(.05,t/1e3);if(ax(e),Math.abs(li-ki)>.001&&(ki+=(li-ki)*(1-Math.exp(-e*2.2)),li>=24&&ki>=24&&(ki-=24,li-=24),li<0&&ki<0&&(ki+=24,li+=24)),fx(e),on&&!Fe&&$t&&$t.live&&(Tt.odd=!Tt.odd)||(!Fe||nl%10==0)&&ou(),nl%2==0&&(dx(),wd(Fe||Tr),hu()),n-$g>350){$g=n;let i=mp(N.x,N.z);i!=sp&&(sp=i,Jt("#st").textContent=i);let s=(ki+24)%24;Jt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly&&"  \xB7  "+Math.max(0,N.y-nn(N.x,N.z))|0||""),Jt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly?`  \xB7  ${Math.max(0,Math.round(N.y-nn(N.x,N.z)))} m up`:"");let r=cu(),o=r?r.n:"";Jt("#near").textContent=o&&!Jt("#card").classList.contains("on")?!vi&&lu()?o:`${vi?"B":"E"}  ${o}`:"",Jt("#card").classList.contains("on")&&Tt.cardL&&Math.hypot(Tt.cardL.x-N.x,Tt.cardL.z-N.z)>(Tt.cardL.yr==null?100:450)&&cl()}if(n-Bg>250&&(Bg=n,Po(),document.body.classList.toggle("fly",N.fly&&!$t),Jt("#tfly").textContent=N.fly?"Land":"Fly"),Fe||wg(t),t<200&&!Fe&&(Qd+=t,Jh++,Jh>=45)){let i=Qd/Jh,[s,r]=rs().px;Tt.ms=i,on&&!Tt.half&&i>31&&i<36&&oi<=s&&(Tt.hc=(Tt.hc||0)+1)>4&&(Tt.half=1,Tt.dk=1,oi=(s+r)/2,tl());let o=Tt.half?37:18.6,a=Tt.half?34.5:16.9;i>o&&oi>s?(Tt.rise&&performance.now()-Tt.rise<12e3&&(Tt.cap=Math.max(s,oi-.1)),oi=Math.max(s,oi-.1),tl()):i>o&&oi<=s?Tt.dk=Math.max(.6,(Tt.dk||1)-.08):i<a&&(Tt.dk||1)<1?Tt.dk=Math.min(1,Tt.dk+.04):i<a&&oi<Math.min(r,Tt.cap||9)-.01&&(Tt.up=(Tt.up||0)+1)>6&&(oi=Math.min(r,Tt.cap||9,oi+.15),Tt.up=0,Tt.rise=performance.now(),tl()),i>a+.6&&(Tt.up=0),Qd=Jh=0}}var vp={build:"15",phone:on,quiet:al.has("shot"),home:!!navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,touring:()=>!!$t,fly:()=>pp(),tap:(n,t)=>{gx(n,t)||lx(n,t)},changed:n=>{n&&(vi=!1),ru()},now:()=>({street:sp||"the alley",fly:N.fly,tiles:[...Ts.values()].filter(n=>n.ok).length,tris:(qe.info.render.triangles/1e6).toFixed(2),px:oi.toFixed(1)}),stats:()=>({...vp.now(),q:rs().n,dk:(Tt.dk||1).toFixed(2)+(Tt.half?", 30 fps mode":""),load:Tt.load,gpu:(()=>{try{let n=qe.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"?"}})()})};el.addEventListener("webglcontextlost",n=>{n.preventDefault(),Jt("#lost").classList.add("on")});Jt("#again").onclick=()=>location.reload();Jt("#shx").onclick=()=>Wa();"serviceWorker"in navigator&&location.protocol!="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});async function wx(){if(!location.hash.startsWith("#w="))return;let n=await Xh(location.hash);if(history.replaceState(null,"",location.pathname+location.search),!n||!n.stops.length){an("That walk link is damaged");return}Oh(n),on&&!vp.home&&Vd(n)}addEventListener("hashchange",wx);var LS=()=>{let n=(li+24)%24;return String(n|0).padStart(2,"0")+":"+String(Math.round(n%1*60)).padStart(2,"0")},DS={local:(n,t)=>rl(n,t),swipe:n=>n===void 0?_g():yg(n),nowMin:()=>{try{let[n,t]=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).split(":");return+n*60+ +t}catch{return 600}},fix:IS,phone:on,send:n=>zd(n),bring:()=>Gd(n=>Oh(n),(n,t)=>{let e=rl(n,t);return e&&!e[2]?e:null}),report:()=>Tg(),clock:LS,time:n=>{li+=n},db:An,ready:qd,check:()=>wo(on),saveAll:n=>Yd(on,n)};(async()=>{try{await dS(),vx=await pS(AMS.map),mS(),bS(),_S(),CS(),await md({P:N,H:Rt,U:Ce,ST:Tt,scene:Zn,cam:Ee,terr:nn,surf:Ja,cell:Bn,roofH:js,inside:Jn,place:Io,fade:xp,toast:an,mat:wr,lms:$n,mapC:Zt,focus:ap,stopGlide:()=>{ai=null,ss=null},pickName:ol,goto:bx,closeMenu:()=>{Fe&&yi()},openMenu:()=>{Fe||(yi(),Zt.s=2.6)},padOn:()=>vi&&!!Ar,saveSt:Kg,setQ:su,QL:rs,X:DS,isMenu:()=>Fe},Tt.sd),up=!0,lp(),ru(),op(),window.G={choose:il,others:iu,tapLabel:gx,marker:hu,cand:cu,get near(){return nu},tapWalk:lx,goTo:ux,local:rl,whereAmI:yx,SH:Hd,DB:Zd,get auto(){return xi},stop:()=>{xi=null},touchy:lu,stream:()=>Po(),tilesInfo:()=>[Ts.size,Er.length],get hb(){return Ks(Rt.hboats[0],Rt.hboats[1]*6,Float32Array)},PL:Ld,H:Rt,P:N,U:Ce,ST:Tt,R:qe,cam:Ee,draw:ou,step:fx,control:ax,place:Io,lms:$n,goLM:gp,cell:Bn,terr:nn,roofH:js,inside:Jn,street:mp,setHour:n=>{ki=li=n},setQ:su,toggleMenu:yi,tags:dx,mapC:Zt,drawMap:Mx,size:lp,inp:Nt,K:Cn,info:sl,fr:()=>nl,list,start:op,blocked:As,surf:Ja},Sr(.97,"Opening the door");{Mg({...vp,info:()=>sl()}),N.vx=N.vz=0,Po();for(let n=0;!sx()&&n<900;n++)await new Promise(t=>setTimeout(t,60)),Po(),n%8==0&&Sr(.7+.25*Math.min(1,n/80),"Laying out the first streets");Tt.load=((performance.now()-Tt.t0)/1e3).toFixed(1)}ou(),Jt("#load").classList.add("off"),al.has("shot")?window.READY=1:requestAnimationFrame(n=>{cp=n,Sx(n)}),$d(),Cd(),wx(),setTimeout(()=>{Jt("#sharebox.on,#help.on")||an("Haringpakkerssteeg, Amsterdam")},900)}catch(n){console.error(n),Jt("#ltxt").textContent="Could not start: "+(n.message||n)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
