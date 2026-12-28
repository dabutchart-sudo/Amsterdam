(()=>{var y1=Object.defineProperty;var Yo=(n,t)=>{for(var e in t)y1(n,e,{get:t[e],enumerable:!0})};var Xm=0,mf=1,qm=2;var Ra=1,Ym=2,go=3,Ys=0,wn=1,Xn=2,wr=0,xo=1,gf=2,xf=3,vf=4,$m=5;var Tr=100,Zm=101,Jm=102,Km=103,jm=104,Qm=200,t0=201,e0=202,n0=203,_f=204,yf=205,i0=206,s0=207,r0=208,o0=209,a0=210,l0=211,c0=212,h0=213,u0=214,oc=0,ac=1,lc=2,no=3,cc=4,hc=5,uc=6,fc=7,bf=0,f0=1,d0=2,es=0,Mf=1,Sf=2,wf=3,Tf=4,Af=5,Ef=6,Cf=7;var Rf=300,bs=301,$s=302,Pa=303,Ia=304,dc=1e3,Ji=1001,pc=1002,Ge=1003,Hc=1004;var Pf=1005;var dn=1006,p0=1007;var Ms=1008;var ai=1009,If=1010,Lf=1011,vo=1012,Wc=1013,Ui=1014,xi=1015,Fi=1016,Xc=1017,qc=1018,Ar=1020,Nf=35902,Df=35899,Uf=1021,Ff=1022,Oi=1023,ji=1026,ns=1027,Of=1028,Yc=1029,is=1030,$c=1031;var Zc=1033,La=33776,Na=33777,Da=33778,Ua=33779,Jc=35840,Kc=35841,jc=35842,Qc=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,Fa=37490,rh=37491,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,vh=37820,_h=37821,yh=36492,bh=36494,Mh=36495,Sh=36283,wh=36284,Oa=36285,Th=36286;var ea=2300,mc=2301,sc=2302,rf=2303,of=2400,af=2401,lf=2402;var m0=3200;var Bf=0,g0=1,Ss="",ii="srgb",yr="srgb-linear",na="linear",Te="srgb";var rc=7680;var x0=519,v0=512,_0=513,y0=514,kf=515,b0=516,M0=517,zf=518,Gf=519,S0=35044;var Vf="300 es",pi=2e3,ia=2001;function b1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var M1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(M1.Float16Array=Float16Array);function S1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function w0(){let n=sa("canvas");return n.style.display="block",n}var mm={},io=null;function Hf(...n){let t="THREE."+n.shift();io?io("log",t,...n):console.log(t,...n)}function T0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=T0(n);let t="THREE."+n.shift();if(io)io("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=T0(n);let t="THREE."+n.shift();if(io)io("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ki(...n){let t=n.join(" ");t in mm||(mm[t]=!0,Yt(...n))}function A0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var E0={[oc]:oc,[lc]:uc,[cc]:cc,[no]:hc,[ac]:ac,[uc]:lc,[fc]:fc,[hc]:no},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lu=Math.PI/180,gc=180/Math.PI;function _o(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function w1(n,t){return(n%t+t)%t}function Nu(n,t,e){return(1-e)*n+e*t}function Ah(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function T1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function A1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==p||u!==m){let g=l*f+c*p+u*m+h*y;g<0&&(f=-f,p=-p,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let w=Math.acos(g),E=Math.sin(w);x=Math.sin(x*w)/E,a=Math.sin(a*w)/E,l=l*x+f*a,c=c*x+p*a,u=u*x+m*a,h=h*x+y*a}else{l=l*x+f*a,c=c*x+p*a,u=u*x+m*a,h=h*x+y*a;let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*p-c*f,t[e+1]=l*m+u*f+c*h-a*p,t[e+2]=c*m+u*p+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Du.copy(this).projectOnVector(t),this.sub(Du)}reflect(t){return this.sub(Du.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Du=new k,gm=new mi,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],m=i[8],y=s[0],g=s[3],x=s[6],w=s[1],E=s[4],b=s[7],T=s[2],_=s[5],d=s[8];return r[0]=o*y+a*w+l*T,r[3]=o*g+a*E+l*_,r[6]=o*x+a*b+l*d,r[1]=c*y+u*w+h*T,r[4]=c*g+u*E+h*_,r[7]=c*x+u*b+h*d,r[2]=f*y+p*w+m*T,r[5]=f*g+p*E+m*_,r[8]=f*x+p*b+m*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,m=e*h+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(t,e)),this}rotate(t){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-t)),this}translate(t,e){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new Qt,xm=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E1(){let n={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yr]:{primaries:t,whitePoint:i,transfer:na,toXYZ:xm,fromXYZ:vm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:xm,fromXYZ:vm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}var xe=E1();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vr===void 0&&(Vr=sa("canvas")),Vr.width=t.width,Vr.height=t.height;let s=Vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},C1=0,so=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fu(s[o].image)):r.push(Fu(s[o]))}else r=Fu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var R1=0,Ou=new k,vn=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=dn,o=Ms,a=Oi,l=ai,c=n.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=_o(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dc:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dc:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Rf;vn.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(p+1)/2,T=(x+1)/2,_=(u+f)/4,d=(h+y)/4,v=(m+g)/4;return E>b&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=_/i,r=d/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=_/s,r=v/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=d/r,s=v/r),this.set(i,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(h-y)/w,this.z=(f-u)/w,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new so(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ra=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,h,f,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,p,m,y,g)}set(t,e,i,s,r,o,a,l,c,u,h,f,p,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Hr.setFromMatrixColumn(t,0).length(),r=1/Hr.setFromMatrixColumn(t,1).length(),o=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,m=a*u,y=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,m=c*u,y=c*h;e[0]=f+y*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-m,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,m=c*u,y=c*h;e[0]=f-y*a,e[4]=-o*h,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*u,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,m=a*u,y=a*h;e[0]=l*u,e[4]=m*c-p,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*u,e[4]=y-f*h,e[8]=m*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+m,e[10]=f-y*h}else if(t.order==="XZY"){let f=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=o*u,e[9]=p*h-m,e[2]=m*h-p,e[6]=a*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P1,t,I1)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Bs.crossVectors(i,ei),Bs.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Bs.crossVectors(i,ei)),Bs.normalize(),Il.crossVectors(ei,Bs),s[0]=Bs.x,s[4]=Il.x,s[8]=ei.x,s[1]=Bs.y,s[5]=Il.y,s[9]=ei.y,s[2]=Bs.z,s[6]=Il.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],m=i[2],y=i[6],g=i[10],x=i[14],w=i[3],E=i[7],b=i[11],T=i[15],_=s[0],d=s[4],v=s[8],S=s[12],M=s[1],A=s[5],I=s[9],P=s[13],D=s[2],N=s[6],B=s[10],F=s[14],G=s[3],z=s[7],W=s[11],tt=s[15];return r[0]=o*_+a*M+l*D+c*G,r[4]=o*d+a*A+l*N+c*z,r[8]=o*v+a*I+l*B+c*W,r[12]=o*S+a*P+l*F+c*tt,r[1]=u*_+h*M+f*D+p*G,r[5]=u*d+h*A+f*N+p*z,r[9]=u*v+h*I+f*B+p*W,r[13]=u*S+h*P+f*F+p*tt,r[2]=m*_+y*M+g*D+x*G,r[6]=m*d+y*A+g*N+x*z,r[10]=m*v+y*I+g*B+x*W,r[14]=m*S+y*P+g*F+x*tt,r[3]=w*_+E*M+b*D+T*G,r[7]=w*d+E*A+b*N+T*z,r[11]=w*v+E*I+b*B+T*W,r[15]=w*S+E*P+b*F+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],m=t[3],y=t[7],g=t[11],x=t[15],w=l*p-c*f,E=a*p-c*h,b=a*f-l*h,T=o*p-c*u,_=o*f-l*u,d=o*h-a*u;return e*(y*w-g*E+x*b)-i*(m*w-g*T+x*_)+s*(m*E-y*T+x*d)-r*(m*b-y*_+g*d)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],m=t[12],y=t[13],g=t[14],x=t[15],w=e*a-i*o,E=e*l-s*o,b=e*c-r*o,T=i*l-s*a,_=i*c-r*a,d=s*c-r*l,v=u*y-h*m,S=u*g-f*m,M=u*x-p*m,A=h*g-f*y,I=h*x-p*y,P=f*x-p*g,D=w*P-E*I+b*A+T*M-_*S+d*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(a*P-l*I+c*A)*N,t[1]=(s*I-i*P-r*A)*N,t[2]=(y*d-g*_+x*T)*N,t[3]=(f*_-h*d-p*T)*N,t[4]=(l*M-o*P-c*S)*N,t[5]=(e*P-s*M+r*S)*N,t[6]=(g*b-m*d-x*E)*N,t[7]=(u*d-f*b+p*E)*N,t[8]=(o*I-a*M+c*v)*N,t[9]=(i*M-e*I-r*v)*N,t[10]=(m*_-y*b+x*w)*N,t[11]=(h*b-u*_-p*w)*N,t[12]=(a*S-o*A-l*v)*N,t[13]=(e*A-i*S+s*v)*N,t[14]=(y*E-m*T-g*w)*N,t[15]=(u*T-h*E+f*w)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,m=r*h,y=o*u,g=o*h,x=a*h,w=l*c,E=l*u,b=l*h,T=i.x,_=i.y,d=i.z;return s[0]=(1-(y+x))*T,s[1]=(p+b)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(p-b)*_,s[5]=(1-(f+x))*_,s[6]=(g+w)*_,s[7]=0,s[8]=(m+E)*d,s[9]=(g-w)*d,s[10]=(1-(f+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Hr.set(s[0],s[1],s[2]).length(),a=Hr.set(s[4],s[5],s[6]).length(),l=Hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,u=1/a,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,e.setFromRotationMatrix(Pi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=pi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ia)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=pi,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===pi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===ia)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hr=new k,Pi=new Vt,P1=new k(0,0,0),I1=new k(1,1,1),Bs=new k,Il=new k,ei=new k,_m=new Vt,ym=new mi,si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _m.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_m,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ym.setFromEuler(this),this.setFromQuaternion(ym,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},L1=0,bm=new k,Wr=new mi,ds=new Vt,Ll=new k,$o=new k,N1=new k,D1=new mi,Mm=new k(1,0,0),Sm=new k(0,1,0),wm=new k(0,0,1),Tm={type:"added"},U1={type:"removed"},Xr={type:"childadded",child:null},Bu={type:"childremoved",child:null},ku=!0,zu=!0,ts=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new si,i=new mi,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Qt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=ku,this.matrixWorldAutoUpdate=zu,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Mm,t)}rotateY(t){return this.rotateOnAxis(Sm,t)}rotateZ(t){return this.rotateOnAxis(wm,t)}translateOnAxis(t,e){return bm.copy(t).applyQuaternion(this.quaternion),this.position.add(bm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mm,t)}translateY(t){return this.translateOnAxis(Sm,t)}translateZ(t){return this.translateOnAxis(wm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ll.copy(t):Ll.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt($o,Ll,this.up):ds.lookAt(Ll,$o,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ds),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U1),Bu.child=t,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,N1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,D1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ku}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ku=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zu=t}};ts.DEFAULT_UP=new k(0,1,0);var vr=class extends ts{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},C0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Gu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ye=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=w1(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gu(o,r,t+1/3),this.g=Gu(o,r,t),this.b=Gu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let i=C0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return xe.workingToColorSpace(Un.copy(this),t),Math.round(ce(Un.r*255,0,255))*65536+Math.round(ce(Un.g*255,0,255))*256+Math.round(ce(Un.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Un.copy(this),e);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=ii){xe.workingToColorSpace(Un.copy(this),t);let e=Un.r,i=Un.g,s=Un.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(dr),Ii.s===0&&(Ii.h=dr.h),dr.s===0&&(dr.h=Ii.h);let i=Nu(Ii.h,dr.h,e),s=Nu(Ii.s,dr.s,e),r=Nu(Ii.l,dr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new ye;ye.NAMES=C0;var oo=class extends ts{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new k,ps=new k,Vu=new k,ms=new k,qr=new k,Yr=new k,Am=new k,Hu=new k,Wu=new k,Xu=new k,qu=new Ye,Yu=new Ye,$u=new Ye,aa=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),ps.subVectors(i,e),Vu.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(ps),l=Li.dot(Vu),c=ps.dot(ps),u=ps.dot(Vu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return qu.setScalar(0),Yu.setScalar(0),$u.setScalar(0),qu.fromBufferAttribute(t,e),Yu.fromBufferAttribute(t,i),$u.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qu,r.x),o.addScaledVector(Yu,r.y),o.addScaledVector($u,r.z),o}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),ps.subVectors(t,e),Li.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Li.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,i),Yr.subVectors(r,i),Hu.subVectors(t,i);let l=qr.dot(Hu),c=Yr.dot(Hu);if(l<=0&&c<=0)return e.copy(i);Wu.subVectors(t,s);let u=qr.dot(Wu),h=Yr.dot(Wu);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(qr,o);Xu.subVectors(t,r);let p=qr.dot(Xu),m=Yr.dot(Xu);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Yr,a);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Am.subVectors(r,s),a=(h-u)/(h-u+(p-m)),e.copy(s).addScaledVector(Am,a);let x=1/(g+y+f);return o=y*x,a=f*x,e.copy(i).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(t.matrixWorld),this.union(Nl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zo),Dl.subVectors(this.max,Zo),$r.subVectors(t.a,Zo),Zr.subVectors(t.b,Zo),Jr.subVectors(t.c,Zo),!Zu(O1,$r,Zr,Jr,Dl)))return!1;ks.subVectors(Zr,$r),zs.subVectors(Jr,Zr),pr.subVectors($r,Jr);let e=[0,-ks.z,ks.y,0,-zs.z,zs.y,0,-pr.z,pr.y,ks.z,0,-ks.x,zs.z,0,-zs.x,pr.z,0,-pr.x,-ks.y,ks.x,0,-zs.y,zs.x,0,-pr.y,pr.x,0];return Zu(e,$r,Zr,Jr,Dl)?(Ul.crossVectors(ks,zs),e=[Ul.x,Ul.y,Ul.z],Zu(e,$r,Zr,Jr,Dl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new k,new k,new k,new k,new k,new k,new k,new k],Ni=new k,Nl=new gi,$r=new k,Zr=new k,Jr=new k,ks=new k,zs=new k,pr=new k,Zo=new k,Dl=new k,Ul=new k,mr=new k,O1=[1,0,0,0,1,0,0,0,1];function Zu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){mr.fromArray(n,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=t.dot(mr),c=e.dot(mr),u=i.dot(mr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new k,Fl=new at,B1=0,Sn=class extends Qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=S0,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?Wf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fl.fromBufferAttribute(this,e),Fl.applyMatrix3(t),this.setXY(e,Fl.x,Fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):T1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):A1(t,this.array)}};var la=class extends Sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ca=class extends Sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends Sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},k1=new gi,Jo=new k,Ju=new k,Vs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):k1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jo.subVectors(t,this.center);let e=Jo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ju.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jo.copy(t.center).add(Ju)),this.expandByPoint(Jo.copy(t.center).sub(Ju))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z1=0,di=new Vt,Ku=new ts,Kr=new k,ni=new gi,Ko=new gi,$i=new k,Ol=new k,Bl=new k,De=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b1(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return Ku.lookAt(t),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Ol.addVectors(this.boundingBox.min,ni.min),Bl.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Ol),this.boundingBox.expandByPoint(Bl)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Ol.addVectors(ni.min,Ko.min),Bl.addVectors(ni.max,Ko.max),ni.expandByPoint(Ol),ni.expandByPoint(Bl)):(ni.expandByPoint(Ko.min),ni.expandByPoint(Ko.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$i.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($i));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$i.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(t,c),$i.add(Kr)),s=Math.max(s,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let S=0;S<i.count;S++)a[S]=new k,l[S]=new k;let u=new k,h=new k,f=new k,p=new at,m=new at,y=new at,g=new k,x=new k;function w(S,M,A){c[S]=c[M]=c[A]=1,u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,A),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),y.fromBufferAttribute(r,A),h.sub(u),f.sub(u),m.sub(p),y.sub(p);let I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(I),x.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(I),a[S].add(g),a[M].add(g),a[A].add(g),l[S].add(x),l[M].add(x),l[A].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let S=0,M=E.length;S<M;++S){let A=E[S],I=A.start,P=A.count;for(let D=I,N=Math.min(t.count,I+P);D<N;D+=3)w(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new k,T=new k,_=new k,d=new k;function v(S){_.fromBufferAttribute(s,S),d.copy(_);let M=a[S];b.copy(M),b.sub(_.multiplyScalar(_.dot(M))).normalize(),b.lengthSq()===0&&(Math.abs(d.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(d,b).normalize()),T.crossVectors(d,M);let I=T.dot(l[S])<0?-1:1;o.setXYZW(S,b.x,b.y,b.z,I)}for(let S=0,M=i.count;S<M;++S)c[S]&&v(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let x=0;x<u;x++)f[m++]=c[p++]}return new Sn(f,u,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ju=new k,G1=new k,V1=new Qt,Di=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ju.subVectors(i,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ju),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||V1.getNormalMatrix(t),s=this.coplanarPoint(ju).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H1=0,br=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=xo,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=yf,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new k,Qu=new k,kl=new k,zl=new k,yc=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qu.copy(t).add(e).multiplyScalar(.5),kl.copy(e).sub(t).normalize(),zl.copy(this.origin).sub(Qu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(kl),a=zl.dot(this.direction),l=-zl.dot(kl),c=zl.lengthSq(),u=Math.abs(1-o*o),h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qu).addScaledVector(kl,f),p}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,w=i.y-o.y,E=i.z-o.z,b=Math.abs(l),T=Math.abs(c),_=Math.abs(u),d,v,S,M,A,I,P,D,N,B,F,G;if(b>=T&&b>=_?(S=l,I=h,N=m,G=x,l>=0?(d=c,v=u,M=f,A=p,P=y,D=g,B=w,F=E):(d=u,v=c,M=p,A=f,P=g,D=y,B=E,F=w)):T>=_?(S=c,I=f,N=y,G=w,c>=0?(d=u,v=l,M=p,A=h,P=g,D=m,B=E,F=x):(d=l,v=u,M=h,A=p,P=m,D=g,B=x,F=E)):(S=u,I=p,N=g,G=E,u>=0?(d=l,v=c,M=h,A=f,P=m,D=y,B=x,F=w):(d=c,v=l,M=f,A=h,P=y,D=m,B=w,F=x)),S===0)return null;let z=d/S,W=v/S,tt=1/S,lt=M-z*I,St=A-W*I,Z=P-z*N,mt=D-W*N,Rt=B-z*G,Ot=F-W*G,yt=Rt*mt-Ot*Z,zt=lt*Ot-St*Rt,Ie=Z*St-mt*lt;if(s){if(yt<0||zt<0||Ie<0)return null}else if((yt<0||zt<0||Ie<0)&&(yt>0||zt>0||Ie>0))return null;let Ht=yt+zt+Ie;if(Ht===0)return null;let le=tt*(yt*I+zt*N+Ie*G);return(Ht>0?le<0:le>0)?null:this.at(le/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ao=class extends br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Em=new Vt,gr=new yc,Gl=new Vs,Cm=new k,Vl=new k,Hl=new k,Wl=new k,Rm=new k,Pm=new k,Im=new k,Xl=new at,ql=new at,Yl=new at,tf=new Ye,$l=new Ye,Lm=new k,Zl=new k,$e=class extends ts{constructor(t=new De,e=new ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){$l.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(tf.fromBufferAttribute(o[c],e),a?$l.addScaledVector(tf,h):$l.addScaledVector(tf.sub(i),h))}i.add($l)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),gr.copy(t.ray).recast(t.near),!(Gl.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Gl,Cm)===null||gr.origin.distanceToSquared(Cm)>(t.far-t.near)**2))&&(Em.copy(r).invert(),gr.copy(t.ray).applyMatrix4(Em),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=o[g.materialIndex],w=Math.max(g.start,p.start),E=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=w,T=E;b<T;b+=3){let _=a.getX(b),d=a.getX(b+1),v=a.getX(b+2);s=Jl(this,x,t,i,c,u,h,_,d,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let w=a.getX(g),E=a.getX(g+1),b=a.getX(g+2);s=Jl(this,o,t,i,c,u,h,w,E,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=o[g.materialIndex],w=Math.max(g.start,p.start),E=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=w,T=E;b<T;b+=3){let _=b,d=b+1,v=b+2;s=Jl(this,x,t,i,c,u,h,_,d,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let w=g,E=g+1,b=g+2;s=Jl(this,o,t,i,c,u,h,w,E,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function W1(n,t,e,i,s,r,o,a){let l;if(t.side===wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ys,a),l===null)return null;Zl.copy(a),Zl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zl);return c<e.near||c>e.far?null:{distance:c,point:Zl.clone(),object:n}}function Jl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Vl),n.getVertexAttribute("position",l,Hl),n.getVertexAttribute("position",c,Wl);let u=W1(n,t,e,i,Vl,Hl,Wl,Lm);if(u){let h=new k;aa.getBarycoord(Lm,Vl,Hl,Wl,h),s&&(n.getVertexAttribute("uv",a,Xl),n.getVertexAttribute("uv",l,ql),n.getVertexAttribute("uv",c,Yl),u.uv=new at().addScaledVector(Xl,h.x).addScaledVector(ql,h.y).addScaledVector(Yl,h.z)),r&&(n.getVertexAttribute("uv1",a,Xl),n.getVertexAttribute("uv1",l,ql),n.getVertexAttribute("uv1",c,Yl),u.uv1=new at().addScaledVector(Xl,h.x).addScaledVector(ql,h.y).addScaledVector(Yl,h.z)),o&&(n.getVertexAttribute("normal",a,Rm),n.getVertexAttribute("normal",l,Pm),n.getVertexAttribute("normal",c,Im),u.normal=new k().addScaledVector(Rm,h.x).addScaledVector(Pm,h.y).addScaledVector(Im,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};aa.getNormal(Vl,Hl,Wl,f.normal),u.face=f,u.barycoord=h}return u}var lo=class extends vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ge,u=Ge,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var co=class extends Sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var xr=new Vs,X1=new at(.5,.5),Kl=new k,_s=class{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],w=r[12],E=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,p-u,x-m,T-w).normalize(),s[1].setComponents(c+o,p+u,x+m,T+w).normalize(),s[2].setComponents(c+a,p+h,x+y,T+E).normalize(),s[3].setComponents(c-a,p-h,x-y,T-E).normalize(),i)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,p-f,x-g,T-b).normalize();else if(s[4].setComponents(c-l,p-f,x-g,T-b).normalize(),e===pi)s[5].setComponents(c+l,p+f,x+g,T+b).normalize();else if(e===ia)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=X1.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kl.x=s.normal.x>0?t.max.x:t.min.x,Kl.y=s.normal.y>0?t.max.y:t.min.y,Kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nm=new Vt,bc=class n{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _s),i[s].setFromProjectionMatrix(Nm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ha=class extends vn{constructor(t=[],e=bs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mr=class extends vn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends vn{constructor(t,e,i=Ui,s,r,o,a=Ge,l=Ge,c,u=ji,h=1){if(u!==ji&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new so(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends ys{constructor(t,e=Ui,i=bs,s,r,o=Ge,a=Ge,l,c=ji){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},te=class n extends De{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2));function m(y,g,x,w,E,b,T,_,d,v,S){let M=b/d,A=T/v,I=b/2,P=T/2,D=_/2,N=d+1,B=v+1,F=0,G=0,z=new k;for(let W=0;W<B;W++){let tt=W*A-P;for(let lt=0;lt<N;lt++){let St=lt*M-I;z[y]=St*w,z[g]=tt*E,z[x]=D,c.push(z.x,z.y,z.z),z[y]=0,z[g]=0,z[x]=_>0?1:-1,u.push(z.x,z.y,z.z),h.push(lt/d),h.push(1-W/v),F+=1}}for(let W=0;W<v;W++)for(let tt=0;tt<d;tt++){let lt=f+tt+N*W,St=f+tt+N*(W+1),Z=f+(tt+1)+N*(W+1),mt=f+(tt+1)+N*W;l.push(lt,St,mt),l.push(St,Z,mt),G+=6}a.addGroup(p,G,S),p+=G,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pe=class n extends De{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],m=0,y=[],g=i/2,x=0;w(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(p,2));function w(){let b=new k,T=new k,_=0,d=(e-t)/i;for(let v=0;v<=r;v++){let S=[],M=v/r,A=M*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,D=P*l+a,N=Math.sin(D),B=Math.cos(D);T.x=A*N,T.y=-M*i+g,T.z=A*B,h.push(T.x,T.y,T.z),b.set(N,d,B).normalize(),f.push(b.x,b.y,b.z),p.push(P,1-M),S.push(m++)}y.push(S)}for(let v=0;v<s;v++)for(let S=0;S<r;S++){let M=y[S][v],A=y[S+1][v],I=y[S+1][v+1],P=y[S][v+1];(t>0||S!==0)&&(u.push(M,A,P),_+=3),(e>0||S!==r-1)&&(u.push(A,I,P),_+=3)}c.addGroup(x,_,0),x+=_}function E(b){let T=m,_=new at,d=new k,v=0,S=b===!0?t:e,M=b===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*M,0),f.push(0,M,0),p.push(.5,.5),m++;let A=m;for(let I=0;I<=s;I++){let D=I/s*l+a,N=Math.cos(D),B=Math.sin(D);d.x=S*B,d.y=g*M,d.z=S*N,h.push(d.x,d.y,d.z),f.push(0,M,0),_.x=N*.5+.5,_.y=B*.5*M+.5,p.push(_.x,_.y),m++}for(let I=0;I<s;I++){let P=T+I,D=A+I;b===!0?u.push(D,D+1,P):u.push(D+1,D,P),v+=3}c.addGroup(x,v,b===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class n extends pe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mc=class n extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let E=new k,b=new k,T=new k;for(let _=0;_<e.length;_+=3)p(e[_+0],E),p(e[_+1],b),p(e[_+2],T),l(E,b,T,w)}function l(w,E,b,T){let _=T+1,d=[];for(let v=0;v<=_;v++){d[v]=[];let S=w.clone().lerp(b,v/_),M=E.clone().lerp(b,v/_),A=_-v;for(let I=0;I<=A;I++)I===0&&v===_?d[v][I]=S:d[v][I]=S.clone().lerp(M,I/A)}for(let v=0;v<_;v++)for(let S=0;S<2*(_-v)-1;S++){let M=Math.floor(S/2);S%2===0?(f(d[v][M+1]),f(d[v+1][M]),f(d[v][M])):(f(d[v][M+1]),f(d[v+1][M+1]),f(d[v+1][M]))}}function c(w){let E=new k;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(w),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function u(){let w=new k;for(let E=0;E<r.length;E+=3){w.x=r[E+0],w.y=r[E+1],w.z=r[E+2];let b=g(w)/2/Math.PI+.5,T=x(w)/Math.PI+.5;o.push(b,1-T)}m(),h()}function h(){for(let w=0;w<o.length;w+=6){let E=o[w+0],b=o[w+2],T=o[w+4],_=Math.max(E,b,T),d=Math.min(E,b,T);_>.9&&d<.1&&(E<.2&&(o[w+0]+=1),b<.2&&(o[w+2]+=1),T<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function p(w,E){let b=w*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function m(){let w=new k,E=new k,b=new k,T=new k,_=new at,d=new at,v=new at;for(let S=0,M=0;S<r.length;S+=9,M+=6){w.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),_.set(o[M+0],o[M+1]),d.set(o[M+2],o[M+3]),v.set(o[M+4],o[M+5]),T.copy(w).add(E).add(b).divideScalar(3);let A=g(T);y(_,M+0,w,A),y(d,M+2,E,A),y(v,M+4,b,A)}}function y(w,E,b,T){T<0&&w.x===1&&(o[E]=w.x-1),b.x===0&&b.z===0&&(o[E]=T/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function x(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new Vt;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ho=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sc=class extends ho{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Dm=new k,Um=new k,ef=new Xf,nf=new Xf,sf=new Xf,wc=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Um.subVectors(s[0],s[1]).add(s[0]),c=Um);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Dm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Dm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),ef.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,g),nf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,g),sf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(ef.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),nf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),sf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(ef.calc(l),nf.calc(l),sf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function q1(n,t){let e=1-n;return e*e*t}function Y1(n,t){return 2*(1-n)*n*t}function $1(n,t){return n*n*t}function Qo(n,t,e,i){return q1(n,t)+Y1(n,e)+$1(n,i)}function Z1(n,t){let e=1-n;return e*e*e*t}function J1(n,t){let e=1-n;return 3*e*e*n*t}function K1(n,t){return 3*(1-n)*n*n*t}function j1(n,t){return n*n*n*t}function ta(n,t,e,i,s){return Z1(n,t)+J1(n,e)+K1(n,i)+j1(n,s)}var pa=class extends ri{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends ri{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends ri{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends ri{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends ri{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends ri{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Fm(a,l.x,c.x,u.x,h.x),Fm(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:wc,CubicBezierCurve:pa,CubicBezierCurve3:Tc,EllipseCurve:ho,LineCurve:ma,LineCurve3:Ac,QuadraticBezierCurve:ga,QuadraticBezierCurve3:Ec,SplineCurve:xa}),Cc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new cf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},va=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ma(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ga(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new pa(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ho(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},uo=class extends va{constructor(t){super(t),this.uuid=_o(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new va().fromJSON(s))}return this}};function Q1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=R0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=sv(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,h=l;for(let f=e;f<s;f+=e){let p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return _a(r,o,e,a,l,c,0),o}function R0(n,t,e,i,s){let r;if(s===mv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Om(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Om(o/i|0,n[o],n[o+1],r);return r&&fo(r,r.next)&&(ba(r),r=r.next),r}function Sr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fo(e,e.next)||Qe(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function _a(n,t,e,i,s,r,o){if(!n)return;!o&&r&&cv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?ev(n,i,s,r):tv(n)){t.push(l.i,n.i,c.i),ba(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=nv(Sr(n),t),_a(n,t,e,i,s,r,2)):o===2&&iv(n,t,e,i,s,r):_a(Sr(n),t,e,i,s,r,1);break}}}function tv(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&jo(s,a,r,l,o,c,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ev(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,h,f),y=Math.max(a,l,c),g=Math.max(u,h,f),x=hf(p,m,t,e,i),w=hf(y,g,t,e,i),E=n.prevZ,b=n.nextZ;for(;E&&E.z>=x&&b&&b.z<=w;){if(E.x>=p&&E.x<=y&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&jo(a,u,l,h,c,f,E.x,E.y)&&Qe(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=p&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&jo(a,u,l,h,c,f,b.x,b.y)&&Qe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=x;){if(E.x>=p&&E.x<=y&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&jo(a,u,l,h,c,f,E.x,E.y)&&Qe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=w;){if(b.x>=p&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&jo(a,u,l,h,c,f,b.x,b.y)&&Qe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function nv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!fo(i,s)&&I0(i,e,e.next,s)&&ya(i,s)&&ya(s,i)&&(t.push(i.i,e.i,s.i),ba(e),ba(e.next),e=n=s),e=e.next}while(e!==n);return Sr(e)}function iv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fv(o,a)){let l=L0(o,a);o=Sr(o,o.next),l=Sr(l,l.next),_a(o,t,e,i,s,r,0),_a(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function sv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=R0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(uv(c))}s.sort(rv);for(let r=0;r<s.length;r++)e=ov(s[r],e);return e}function rv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ov(n,t){let e=av(n,t);if(!e)return t;let i=L0(e,n);return Sr(i,i.next),Sr(e,e.next)}function av(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(fo(n,e))return e;do{if(fo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&P0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);ya(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&lv(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function lv(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function cv(n,t,e,i){let s=n;do s.z===0&&(s.z=hf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hv(s)}function hv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function hf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function uv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function P0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function jo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&P0(n,t,e,i,s,r,o,a)}function fv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!dv(n,t)&&(ya(n,t)&&ya(t,n)&&pv(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||fo(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fo(n,t){return n.x===t.x&&n.y===t.y}function I0(n,t,e,i){let s=Ql(Qe(n,t,e)),r=Ql(Qe(n,t,i)),o=Ql(Qe(e,i,n)),a=Ql(Qe(e,i,t));return!!(s!==r&&o!==a||s===0&&jl(n,e,t)||r===0&&jl(n,i,t)||o===0&&jl(e,n,i)||a===0&&jl(e,t,i))}function jl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ql(n){return n>0?1:n<0?-1:0}function dv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&I0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ya(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function pv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function L0(n,t){let e=uf(n.i,n.x,n.y),i=uf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Om(n,t,e,i){let s=uf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ff=class{static triangulate(t,e,i=2){return Q1(t,e,i)}},_r=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Bm(t),km(i,t);let o=t.length;e.forEach(Bm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,km(i,e[l]);let a=ff.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function km(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ma=class n extends De{constructor(t=new uo([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:gv,E,b=!1,T,_,d,v;if(x){E=x.getSpacedPoints(u),b=!0,f=!1;let et=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(u,et),_=new k,d=new k,v=new k}f||(g=0,p=0,m=0,y=0);let S=a.extractPoints(c),M=S.shape,A=S.holes;!_r.isClockWise(M)&&(M=M.reverse());for(let et=0,dt=A.length;et<dt;et++){let ht=A[et];_r.isClockWise(ht)&&(A[et]=ht.reverse())}function P(et){let ht=10000000000000001e-36,Pt=et[0];for(let _t=1;_t<=et.length;_t++){let ee=_t%et.length,Bt=et[ee],ue=Bt.x-Pt.x,me=Bt.y-Pt.y,be=ue*ue+me*me,H=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Pt.x),Math.abs(Pt.y)),hn=ht*H*H;if(be<=hn){et.splice(ee,1),_t--;continue}Pt=Bt}}P(M),A.forEach(P);let D=A.length,N=M;for(let et=0;et<D;et++){let dt=A[et];M=M.concat(dt)}function B(et,dt,ht){return dt||Xt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ht)}let F=M.length;function G(et,dt,ht){let Pt,_t,ee,Bt=et.x-dt.x,ue=et.y-dt.y,me=ht.x-et.x,be=ht.y-et.y,H=Bt*Bt+ue*ue,hn=Bt*be-ue*me;if(Math.abs(hn)>Number.EPSILON){let fe=Math.sqrt(H),Le=Math.sqrt(me*me+be*be),ut=dt.x-ue/fe,en=dt.y+Bt/fe,Wt=ht.x-be/Le,Kt=ht.y+me/Le,L=((Wt-ut)*be-(Kt-en)*me)/(Bt*be-ue*me);Pt=ut+Bt*L-et.x,_t=en+ue*L-et.y;let C=Pt*Pt+_t*_t;if(C<=2)return new at(Pt,_t);ee=Math.sqrt(C/2)}else{let fe=!1;Bt>Number.EPSILON?me>Number.EPSILON&&(fe=!0):Bt<-Number.EPSILON?me<-Number.EPSILON&&(fe=!0):Math.sign(ue)===Math.sign(be)&&(fe=!0),fe?(Pt=-ue,_t=Bt,ee=Math.sqrt(H)):(Pt=Bt,_t=ue,ee=Math.sqrt(H/2))}return new at(Pt/ee,_t/ee)}let z=[];for(let et=0,dt=N.length,ht=dt-1,Pt=et+1;et<dt;et++,ht++,Pt++)ht===dt&&(ht=0),Pt===dt&&(Pt=0),z[et]=G(N[et],N[ht],N[Pt]);let W=[],tt,lt=z.concat();for(let et=0,dt=D;et<dt;et++){let ht=A[et];tt=[];for(let Pt=0,_t=ht.length,ee=_t-1,Bt=Pt+1;Pt<_t;Pt++,ee++,Bt++)ee===_t&&(ee=0),Bt===_t&&(Bt=0),tt[Pt]=G(ht[Pt],ht[ee],ht[Bt]);W.push(tt),lt=lt.concat(tt)}let St;if(g===0)St=_r.triangulateShape(N,A);else{let et=[],dt=[];for(let ht=0;ht<g;ht++){let Pt=ht/g,_t=p*Math.cos(Pt*Math.PI/2),ee=m*Math.sin(Pt*Math.PI/2)+y;for(let Bt=0,ue=N.length;Bt<ue;Bt++){let me=B(N[Bt],z[Bt],ee);zt(me.x,me.y,-_t),Pt===0&&et.push(me)}for(let Bt=0,ue=D;Bt<ue;Bt++){let me=A[Bt];tt=W[Bt];let be=[];for(let H=0,hn=me.length;H<hn;H++){let fe=B(me[H],tt[H],ee);zt(fe.x,fe.y,-_t),Pt===0&&be.push(fe)}Pt===0&&dt.push(be)}}St=_r.triangulateShape(et,dt)}let Z=St.length,mt=m+y;for(let et=0;et<F;et++){let dt=f?B(M[et],lt[et],mt):M[et];b?(d.copy(T.normals[0]).multiplyScalar(dt.x),_.copy(T.binormals[0]).multiplyScalar(dt.y),v.copy(E[0]).add(d).add(_),zt(v.x,v.y,v.z)):zt(dt.x,dt.y,0)}for(let et=1;et<=u;et++)for(let dt=0;dt<F;dt++){let ht=f?B(M[dt],lt[dt],mt):M[dt];b?(d.copy(T.normals[et]).multiplyScalar(ht.x),_.copy(T.binormals[et]).multiplyScalar(ht.y),v.copy(E[et]).add(d).add(_),zt(v.x,v.y,v.z)):zt(ht.x,ht.y,h/u*et)}for(let et=g-1;et>=0;et--){let dt=et/g,ht=p*Math.cos(dt*Math.PI/2),Pt=m*Math.sin(dt*Math.PI/2)+y;for(let _t=0,ee=N.length;_t<ee;_t++){let Bt=B(N[_t],z[_t],Pt);zt(Bt.x,Bt.y,h+ht)}for(let _t=0,ee=A.length;_t<ee;_t++){let Bt=A[_t];tt=W[_t];for(let ue=0,me=Bt.length;ue<me;ue++){let be=B(Bt[ue],tt[ue],Pt);b?zt(be.x,be.y+E[u-1].y,E[u-1].x+ht):zt(be.x,be.y,h+ht)}}}Rt(),Ot();function Rt(){let et=s.length/3;if(f){let dt=0,ht=F*dt;for(let Pt=0;Pt<Z;Pt++){let _t=St[Pt];Ie(_t[2]+ht,_t[1]+ht,_t[0]+ht)}dt=u+g*2,ht=F*dt;for(let Pt=0;Pt<Z;Pt++){let _t=St[Pt];Ie(_t[0]+ht,_t[1]+ht,_t[2]+ht)}}else{for(let dt=0;dt<Z;dt++){let ht=St[dt];Ie(ht[2],ht[1],ht[0])}for(let dt=0;dt<Z;dt++){let ht=St[dt];Ie(ht[0]+F*u,ht[1]+F*u,ht[2]+F*u)}}i.addGroup(et,s.length/3-et,0)}function Ot(){let et=s.length/3,dt=0;yt(N,dt),dt+=N.length;for(let ht=0,Pt=A.length;ht<Pt;ht++){let _t=A[ht];yt(_t,dt),dt+=_t.length}i.addGroup(et,s.length/3-et,1)}function yt(et,dt){let ht=et.length;for(;--ht>=0;){let Pt=ht,_t=ht-1;_t<0&&(_t=et.length-1);for(let ee=0,Bt=u+g*2;ee<Bt;ee++){let ue=F*ee,me=F*(ee+1),be=dt+Pt+ue,H=dt+_t+ue,hn=dt+_t+me,fe=dt+Pt+me;Ht(be,H,hn,fe)}}}function zt(et,dt,ht){l.push(et),l.push(dt),l.push(ht)}function Ie(et,dt,ht){le(et),le(dt),le(ht);let Pt=s.length/3,_t=w.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);ve(_t[0]),ve(_t[1]),ve(_t[2])}function Ht(et,dt,ht,Pt){le(et),le(dt),le(Pt),le(dt),le(ht),le(Pt);let _t=s.length/3,ee=w.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);ve(ee[0]),ve(ee[1]),ve(ee[3]),ve(ee[1]),ve(ee[2]),ve(ee[3])}function le(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ve(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return xv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cf[s.type]().fromJSON(s)),new n(i,t.options)}},gv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-h),new at(f,1-m),new at(y,1-x)]:[new at(a,1-l),new at(u,1-h),new at(p,1-m),new at(g,1-x)]}};function xv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class n extends Mc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Sa=class n extends De{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new k,f=new at,p=new k,m=new k,y=new k,g=0,x=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,p.x=x*1,p.y=-g,p.z=x*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,p.x=x*1,p.y=-g,p.z=x*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let w=0;w<=e;w++){let E=i+w*u*s,b=Math.sin(E),T=Math.cos(E);for(let _=0;_<=t.length-1;_++){h.x=t[_].x*b,h.y=t[_].y,h.z=t[_].x*T,o.push(h.x,h.y,h.z),f.x=w/e,f.y=_/(t.length-1),a.push(f.x,f.y);let d=l[3*_+0]*b,v=l[3*_+1],S=l[3*_+0]*T;c.push(d,v,S)}}for(let w=0;w<e;w++)for(let E=0;E<t.length-1;E++){let b=E+w*t.length,T=b,_=b+t.length,d=b+t.length+1,v=b+1;r.push(T,_,v),r.push(d,v,_)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var wa=class n extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],m=[],y=[],g=[];for(let x=0;x<u;x++){let w=x*f-o;for(let E=0;E<c;E++){let b=E*h-r;m.push(b,-w,0),y.push(0,0,1),g.push(E/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let w=0;w<a;w++){let E=w+c*x,b=w+c*(x+1),T=w+1+c*(x+1),_=w+1+c*x;p.push(E,b,_),p.push(b,T,_)}this.setIndex(p),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ta=class n extends De{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,f=(e-t)/s,p=new k,m=new at;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;p.x=h*Math.cos(x),p.y=h*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let y=0;y<s;y++){let g=y*(i+1);for(let x=0;x<i;x++){let w=x+g,E=w,b=w+i+1,T=w+i+2,_=w+1;a.push(E,b,_),a.push(b,T,_)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Wn=class n extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new k,f=new k,p=[],m=[],y=[],g=[];for(let x=0;x<=i;x++){let w=[],E=x/i,b=o+E*a,T=t*Math.cos(b),_=Math.sqrt(t*t-T*T),d=0;x===0&&o===0?d=.5/e:x===i&&l===Math.PI&&(d=-.5/e);for(let v=0;v<=e;v++){let S=v/e,M=s+S*r;h.x=-_*Math.cos(M),h.y=T,h.z=_*Math.sin(M),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),g.push(S+d,1-E),w.push(c++)}u.push(w)}for(let x=0;x<i;x++)for(let w=0;w<e;w++){let E=u[x][w+1],b=u[x][w],T=u[x+1][w],_=u[x+1][w+1];(x!==0||o>0)&&p.push(E,b,_),(x!==i-1||l<Math.PI)&&p.push(b,T,_)}this.setIndex(p),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zm(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Bn(n){let t={};for(let e=0;e<n.length;e++){let i=Er(n[e]);for(let s in i)t[s]=i[s]}return t}function zm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var N0={clone:Er,merge:Bn},_v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_v,this.fragmentShader=yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rc=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pc=class extends br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case af:r=t,a=2*e-i;break;case lf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case af:o=t,l=2*i-e;break;case lf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,x=-f*g+2*f*y-f*m,w=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,E=(-1-p)*g+(1.5+p)*y+.5*m,b=p*g-p*y;for(let T=0;T!==a;++T)r[T]=x*o[u+T]+w*o[c+T]+E*o[l+T]+b*o[h+T];return r}},Nc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Dc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Uc=class extends Ws{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let f=a*2,p=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=p*f+m*2,w=h[x],E=h[x+1],b=t*f+m*2,T=u[b],_=u[b+1],d=Mv(i,e,w,T,s);r[m]=D0(d,y,E,_,g)}return r}};function D0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function bv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Mv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=D0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=bv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),tc(t.settings)&&(i.settings={inTangents:jr(t.settings.inTangents,Array),outTangents:jr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case sc:e=this.InterpolantFactoryMethodSmooth;break;case rf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return rf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;tc(this.settings)&&(Gm(this.settings.inTangents,t),Gm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;tc(this.settings)&&(Vm(this.settings.inTangents,t),Vm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&S1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let m=0;m!==i;++m){let y=e[h+m];if(y!==e[f+m]||y!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,tc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Vm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=mc;var Xs=class extends oi{constructor(t,e,i){super(t,e,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ea;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};Fc.prototype.ValueTypeName="color";var Oc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="number";var Bc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Aa=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends oi{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=ea;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};kc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new zc,Gc=class{constructor(t){this.manager=t!==void 0?t:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ec=new k,nc=new mi,Zi=new k,Ea=class extends ts{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ec,nc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,nc,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ec,nc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,nc,Zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gs=new k,Hm=new at,Wm=new at,Fn=class extends Ea{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,Hm,Wm),e.subVectors(Wm,Hm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var po=class extends Ea{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ca=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qr=-90,to=1,mo=class extends ts{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Qr,to,t,e);s.layers=this.layers,this.add(s);let r=new Fn(Qr,to,t,e);r.layers=this.layers,this.add(r);let o=new Fn(Qr,to,t,e);o.layers=this.layers,this.add(o);let a=new Fn(Qr,to,t,e);a.layers=this.layers,this.add(a);let l=new Fn(Qr,to,t,e);l.layers=this.layers,this.add(l);let c=new Fn(Qr,to,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vc=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yf="\\[\\]\\.:\\/",Sv=new RegExp("["+Yf+"]","g"),$f="[^"+Yf+"]",wv="[^"+Yf.replace("\\.","")+"]",Tv=/((?:WC+[\/:])*)/.source.replace("WC",$f),Av=/(WCOD+)?/.source.replace("WCOD",wv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),Cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),Rv=new RegExp("^"+Tv+Av+Ev+Cv+"$"),Pv=["material","materials","bones","map"],ic=["__proto__","constructor","prototype"],df=class{constructor(t,e,i){let s=i||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sv,"")}static parseTrackName(t){let e=Rv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ic.includes(i)||ic.includes(e.objectIndex)||ic.includes(s)||ic.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=df;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uw=new Float32Array(1);var pf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Zf(n,t,e,i){let s=Iv(i);switch(e){case Uf:return n*t;case Of:return n*t/s.components*s.byteLength;case Yc:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case $c:return n*t*2/s.components*s.byteLength;case Ff:return n*t*3/s.components*s.byteLength;case Oi:return n*t*4/s.components*s.byteLength;case Zc:return n*t*4/s.components*s.byteLength;case La:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(n,16)*Math.max(t,8)/4;case Jc:case jc:return Math.max(n,8)*Math.max(t,8)/2;case th:case eh:case ih:case sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nh:case Fa:case rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yh:case bh:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sh:case wh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oa:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Iv(n){switch(n){case ai:case If:return{byteLength:1,components:1};case vo:case Lf:case Fi:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Ui:case Wc:case xi:return{byteLength:4,components:1};case Nf:case Df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ig(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nv(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let y=f[p],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uv=`#ifdef USE_ALPHAHASH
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
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vv=`#ifdef USE_BATCHING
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
#endif`,Hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#ifdef USE_BUMPMAP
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i_=`#define PI 3.141592653589793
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
} // validated`,s_=`vec3 transformedNormal = objectNormal;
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
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",h_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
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
}`,b_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T_=`#ifdef USE_ANISOTROPY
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
#endif`,A_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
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
#endif`,I_=`uniform sampler2D dfgLUT;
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
}`,L_=`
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,W_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y_=`#if defined( USE_MORPHCOLORS )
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
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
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
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ny=`#ifdef USE_NORMALMAP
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
#endif`,iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vy=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,Sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dy=`uniform sampler2D t2D;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform float backgroundBlurriness;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,Gy=`#define DISTANCE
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
}`,Vy=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,$y=`uniform vec3 diffuse;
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
}`,Zy=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,Ky=`#define MATCAP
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
}`,jy=`#define MATCAP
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
}`,Qy=`#define NORMAL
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
}`,tb=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,nb=`#define PHONG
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
}`,ib=`#define STANDARD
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
}`,sb=`#define STANDARD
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
}`,rb=`#define TOON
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
}`,ob=`#define TOON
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
}`,ab=`uniform float size;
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,hb=`uniform vec3 color;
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
}`,ub=`uniform float rotation;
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
}`,fb=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Dv,alphahash_pars_fragment:Uv,alphamap_fragment:Fv,alphamap_pars_fragment:Ov,alphatest_fragment:Bv,alphatest_pars_fragment:kv,aomap_fragment:zv,aomap_pars_fragment:Gv,batching_pars_vertex:Vv,batching_vertex:Hv,begin_vertex:Wv,beginnormal_vertex:Xv,bsdfs:qv,iridescence_fragment:Yv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Zv,clipping_planes_pars_fragment:Jv,clipping_planes_pars_vertex:Kv,clipping_planes_vertex:jv,color_fragment:Qv,color_pars_fragment:t_,color_pars_vertex:e_,color_vertex:n_,common:i_,defaultnormal_vertex:s_,displacementmap_pars_vertex:r_,displacementmap_vertex:o_,emissivemap_fragment:a_,emissivemap_pars_fragment:l_,colorspace_fragment:c_,colorspace_pars_fragment:h_,envmap_fragment:u_,envmap_common_pars_fragment:f_,envmap_pars_fragment:d_,envmap_pars_vertex:p_,envmap_physical_pars_fragment:T_,envmap_vertex:m_,fog_vertex:g_,fog_pars_vertex:x_,fog_fragment:v_,fog_pars_fragment:__,gradientmap_pars_fragment:y_,lightmap_pars_fragment:b_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:S_,lights_pars_begin:w_,lights_toon_fragment:A_,lights_toon_pars_fragment:E_,lights_phong_fragment:C_,lights_phong_pars_fragment:R_,lights_physical_fragment:P_,lights_physical_pars_fragment:I_,lights_fragment_begin:L_,lights_fragment_maps:N_,lights_fragment_end:D_,lightprobes_pars_fragment:U_,logdepthbuf_fragment:F_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:B_,logdepthbuf_vertex:k_,map_fragment:z_,map_pars_fragment:G_,map_particle_fragment:V_,map_particle_pars_fragment:H_,metalnessmap_fragment:W_,metalnessmap_pars_fragment:X_,morphinstance_vertex:q_,morphcolor_vertex:Y_,morphnormal_vertex:$_,morphtarget_pars_vertex:Z_,morphtarget_vertex:J_,normal_fragment_begin:K_,normal_fragment_maps:j_,normal_pars_fragment:Q_,normal_pars_vertex:ty,normal_vertex:ey,normalmap_pars_fragment:ny,clearcoat_normal_fragment_begin:iy,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:oy,opaque_fragment:ay,packing:ly,premultiplied_alpha_fragment:cy,project_vertex:hy,dithering_fragment:uy,dithering_pars_fragment:fy,roughnessmap_fragment:dy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:my,shadowmap_pars_vertex:gy,shadowmap_vertex:xy,shadowmask_pars_fragment:vy,skinbase_vertex:_y,skinning_pars_vertex:yy,skinning_vertex:by,skinnormal_vertex:My,specularmap_fragment:Sy,specularmap_pars_fragment:wy,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ay,transmission_fragment:Ey,transmission_pars_fragment:Cy,uv_pars_fragment:Ry,uv_pars_vertex:Py,uv_vertex:Iy,worldpos_vertex:Ly,background_vert:Ny,background_frag:Dy,backgroundCube_vert:Uy,backgroundCube_frag:Fy,cube_vert:Oy,cube_frag:By,depth_vert:ky,depth_frag:zy,distance_vert:Gy,distance_frag:Vy,equirect_vert:Hy,equirect_frag:Wy,linedashed_vert:Xy,linedashed_frag:qy,meshbasic_vert:Yy,meshbasic_frag:$y,meshlambert_vert:Zy,meshlambert_frag:Jy,meshmatcap_vert:Ky,meshmatcap_frag:jy,meshnormal_vert:Qy,meshnormal_frag:tb,meshphong_vert:eb,meshphong_frag:nb,meshphysical_vert:ib,meshphysical_frag:sb,meshtoon_vert:rb,meshtoon_frag:ob,points_vert:ab,points_frag:lb,shadow_vert:cb,shadow_frag:hb,sprite_vert:ub,sprite_frag:fb},za=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:wr});r.uniforms.tEquirect.value=e;let o=new $e(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=dn),new mo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Rh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mo(1,10,null),this._boxMesh=new $e(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===bs||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ph(n,t,e){return new za(n,{minFilter:Ms,generateMipmaps:t,type:Fi,colorSpace:yr,depthBuffer:e})}function bo(n,t,e){return new $n({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:wn,blending:wr,depthTest:!1,depthWrite:!1})}function F0(n){return bo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(n){return bo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var db=256,B0=256,pb=512,jf=class{constructor(t){this._cubeMapGenerator=new Rh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ah(6/r),16),db),a=Math.min(2*o,B0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ph(o,!1,!1),i.texture.minFilter=dn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mb());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bs||t.mapping===$s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ah(s),B0),pb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mb(){return bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},rs={basic:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Bn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Bn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ye(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Bn([At.points,At.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Bn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Bn([At.common,At.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Bn([At.sprite,At.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Bn([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Bn([At.lights,At.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};rs.physical={uniforms:Bn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Eh={r:0,b:0,g:0},gb=new Vt,sg=new Qt;sg.set(-1,0,0,0,1,0,0,0,1);function xb(n,t,e,i,s,r){let o=new ye(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,m=null;function y(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let d=_.mapping;(d===bs||d===$s||d===Pa||d===Ia)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(T):_=t.get(_)}return _}function g(T){let _=T.background,d=p.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(T,d));let v=T.backgroundBlurriness;if(d.texture!==_||d.version!==_.pmremVersion||d.blurriness!==v){let S=_.image;if(!(S&&(_.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;m===null&&(m=new jf(n)),d.renderTarget=m.fromTexture(_,v,d.renderTarget),d.texture!==_&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),_.addEventListener("dispose",d.onTextureDispose),d.texture=_),d.version=_.pmremVersion,d.blurriness=v}return d.renderTarget.texture}function x(T){let _=!1,d=y(T);d===null?E(o,a):d&&d.isColor&&(E(d,1),_=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(T,_){let d=y(_);d&&d.isCubeTexture?(c===void 0&&(c=new $e(new te(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Er(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(_.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sg),c.material.toneMapped=xe.getTransfer(d.colorSpace)!==Te,(u!==d||h!==d.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=d,h=d.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new $e(new wa(2,2),new $n({name:"BackgroundMaterial",uniforms:Er(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(d.colorSpace)!==Te,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||h!==d.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=d,h=d.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,_){T.getRGB(Eh,qf(n)),e.buffers.color.setClear(Eh.r,Eh.g,Eh.b,_,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),a=_,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:x,addToRenderList:w,dispose:b}}function vb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(A,I,P,D,N){let B=!1,F=h(A,D,P,I);r!==F&&(r=F,c(r.object)),B=p(A,D,P,N),B&&m(A,D,P,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(A,I,P,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,I,P,D){let N=D.wireframe===!0,B=i[I.id];B===void 0&&(B={},i[I.id]=B);let F=A.isInstancedMesh===!0?A.id:0,G=B[F];G===void 0&&(G={},B[F]=G);let z=G[P.id];z===void 0&&(z={},G[P.id]=z);let W=z[N];return W===void 0&&(W=f(l()),z[N]=W),W}function f(A){let I=[],P=[],D=[];for(let N=0;N<e;N++)I[N]=0,P[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:D,object:A,attributes:{},index:null}}function p(A,I,P,D){let N=r.attributes,B=I.attributes,F=0,G=P.getAttributes();for(let z in G)if(G[z].location>=0){let tt=N[z],lt=B[z];if(lt===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(lt=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(lt=A.instanceColor)),tt===void 0||tt.attribute!==lt||lt&&tt.data!==lt.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function m(A,I,P,D){let N={},B=I.attributes,F=0,G=P.getAttributes();for(let z in G)if(G[z].location>=0){let tt=B[z];tt===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(tt=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(tt=A.instanceColor));let lt={};lt.attribute=tt,tt&&tt.data&&(lt.data=tt.data),N[z]=lt,F++}r.attributes=N,r.attributesNum=F,r.index=D}function y(){let A=r.newAttributes;for(let I=0,P=A.length;I<P;I++)A[I]=0}function g(A){x(A,0)}function x(A,I){let P=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;P[A]=1,D[A]===0&&(n.enableVertexAttribArray(A),D[A]=1),N[A]!==I&&(n.vertexAttribDivisor(A,I),N[A]=I)}function w(){let A=r.newAttributes,I=r.enabledAttributes;for(let P=0,D=I.length;P<D;P++)I[P]!==A[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function E(A,I,P,D,N,B,F){F===!0?n.vertexAttribIPointer(A,I,P,N,B):n.vertexAttribPointer(A,I,P,D,N,B)}function b(A,I,P,D){y();let N=D.attributes,B=P.getAttributes(),F=I.defaultAttributeValues;for(let G in B){let z=B[G];if(z.location>=0){let W=N[G];if(W===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let tt=W.normalized,lt=W.itemSize,St=t.get(W);if(St===void 0)continue;let Z=St.buffer,mt=St.type,Rt=St.bytesPerElement,Ot=mt===n.INT||mt===n.UNSIGNED_INT||W.gpuType===Wc;if(W.isInterleavedBufferAttribute){let yt=W.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ie=W.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ht=0;Ht<z.locationSize;Ht++)x(z.location+Ht,yt.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ht=0;Ht<z.locationSize;Ht++)g(z.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ht=0;Ht<z.locationSize;Ht++)E(z.location+Ht,lt/z.locationSize,mt,tt,zt*Rt,(Ie+lt/z.locationSize*Ht)*Rt,Ot)}else{if(W.isInstancedBufferAttribute){for(let yt=0;yt<z.locationSize;yt++)x(z.location+yt,W.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let yt=0;yt<z.locationSize;yt++)g(z.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let yt=0;yt<z.locationSize;yt++)E(z.location+yt,lt/z.locationSize,mt,tt,lt*Rt,lt/z.locationSize*yt*Rt,Ot)}}else if(F!==void 0){let tt=F[G];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(z.location,tt);break;case 3:n.vertexAttrib3fv(z.location,tt);break;case 4:n.vertexAttrib4fv(z.location,tt);break;default:n.vertexAttrib1fv(z.location,tt)}}}}w()}function T(){S();for(let A in i){let I=i[A];for(let P in I){let D=I[P];for(let N in D){let B=D[N];for(let F in B)u(B[F].object),delete B[F];delete D[N]}}delete i[A]}}function _(A){if(i[A.id]===void 0)return;let I=i[A.id];for(let P in I){let D=I[P];for(let N in D){let B=D[N];for(let F in B)u(B[F].object),delete B[F];delete D[N]}}delete i[A.id]}function d(A){for(let I in i){let P=i[I];for(let D in P){let N=P[D];if(N[A.id]===void 0)continue;let B=N[A.id];for(let F in B)u(B[F].object),delete B[F];delete N[A.id]}}}function v(A){for(let I in i){let P=i[I],D=A.isInstancedMesh===!0?A.id:0,N=P[D];if(N!==void 0){for(let B in N){let F=N[B];for(let G in F)u(F[G].object),delete F[G];delete N[B]}delete P[D],Object.keys(P).length===0&&delete i[I]}}}function S(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function _b(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yb(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Oi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let v=d===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==ai&&d!==xi&&!v&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:_}}function bb(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Di,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,x=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let w=r?0:i,E=w*4,b=x.clippingState||null;l.value=b,b=u(m,f,E,p);for(let T=0;T!==E;++T)b[T]=e[T];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,b=p;E!==y;++E,b+=4)o.copy(h[E]).applyMatrix4(w,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var k0=256,Mb=3,Sb=20,rg=256,og=16,wb=3,Tb=new k,Ab=new ye,Ih=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Tb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Ab));let g=new mo(i,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(k0,Ah(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===$s?this._setSize(t.image.length===0?k0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ph(t,!1,!1),i=Math.log2(t)-Mb;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eb(),this._integrationMaterial=Cb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/og);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-wb)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(rg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Eb(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rg}u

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
	`)}function Cb(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:og}},`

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
	`)}function Rb(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sb}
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
	`)}function Pb(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Pa||p===Ia)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new za(m.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Pa||p===Ia,y=p===bs||p===$s;if(m||y){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Ih(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let w=f.image;return m&&w&&w.height>0||y&&w&&l(w)?(i===null&&(i=new Ih(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===Pa?f.mapping=bs:p===Ia&&(f.mapping=$s),f}function l(f){let p=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Ib(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ki("WebGLRenderer: "+i+" extension not supported."),s}}}function Lb(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let w=y!==null?y.count:g.count-1,E=g.count>=65535?ca:la,b=new E(Math.ceil(w/3)*6,1),T=b.array;if(y!==null){let d=y.array;x=y.version;for(let v=0,S=0;v<w;v+=3){let M=d[v+0],A=d[v+1],I=d[v+2];T[S++]=M,T[S++]=A,T[S++]=A,T[S++]=I,T[S++]=I,T[S++]=M}}else{x=g.version;for(let d=0,v=0;d<w;d+=3){let S=d+0,M=d+1,A=d+2;T[v++]=S,T[v++]=M,T[v++]=M,T[v++]=A,T[v++]=A,T[v++]=S}}b.version=x;let _=r.get(m);_&&t.remove(_),r.set(m,b)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function Nb(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*o,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Db(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ub(n,t,e){let i=new WeakMap,s=new Ye;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let S=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let b=a.attributes.position.count*E,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*T*4*h),d=new ra(_,b,T,h);d.type=xi,d.needsUpdate=!0;let v=E*4;for(let M=0;M<h;M++){let A=g[M],I=x[M],P=w[M],D=b*T*4*M;for(let N=0;N<A.count;N++){let B=N*v;p===!0&&(s.fromBufferAttribute(A,N),_[D+B+0]=s.x,_[D+B+1]=s.y,_[D+B+2]=s.z,_[D+B+3]=0),m===!0&&(s.fromBufferAttribute(I,N),_[D+B+4]=s.x,_[D+B+5]=s.y,_[D+B+6]=s.z,_[D+B+7]=0),y===!0&&(s.fromBufferAttribute(P,N),_[D+B+8]=s.x,_[D+B+9]=s.y,_[D+B+10]=s.z,_[D+B+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:d,size:new at(b,T)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Fb(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Ob={[Mf]:"LINEAR_TONE_MAPPING",[Sf]:"REINHARD_TONE_MAPPING",[wf]:"CINEON_TONE_MAPPING",[Tf]:"ACES_FILMIC_TONE_MAPPING",[Ef]:"AGX_TONE_MAPPING",[Cf]:"NEUTRAL_TONE_MAPPING",[Af]:"CUSTOM_TONE_MAPPING"};function Bb(n,t,e,i,s,r){let o=new On(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new De;u.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new jt([0,2,0,0,2,0],2));let h=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $e(u,h),p=new po(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,w=null,E=[],b=!1,T=performance.now();this.setSize=function(_,d){o.setSize(_,d),a!==null&&a.setSize(_,d),l!==null&&l.setSize(_,d);for(let v=0;v<E.length;v++){let S=E[v];S.setSize&&S.setSize(_,d)}},this.setEffects=function(_){E=_,b=E.length>0&&E[0].isRenderPass===!0;let d=o.width,v=o.height;E.length>0&&a===null&&(a=new On(d,v,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new On(d,v,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(M=>M.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ys(d,v),r===!0&&(c.format=ns,c.type=Ar)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let M=0;M<E.length;M++){let A=E[M];A.setSize&&A.setSize(d,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(_,d){if(g||_.toneMapping===es&&E.length===0)return!1;if(w=d,d!==null){let v=d.width,S=d.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return b===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=es,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=x,g=!0;let d=performance.now(),v=(d-T)/1e3;T=d;let S=o,M=a;for(let A=0;A<E.length;A++){let I=E[A];I.enabled!==!1&&(I.render(_,M,S,v),I.needsSwap!==!1&&(S=M,M=M===a?l:a))}if(m!==_.outputColorSpace||y!==_.toneMapping){m=_.outputColorSpace,y=_.toneMapping,h.defines={},xe.getTransfer(m)===Te&&(h.defines.SRGB_TRANSFER="");let A=Ob[y];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(w),_.render(f,p),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ag=new vn,lg=new ys(1,1),cg=new ua(1),hg=new ra,ug=new _c,fg=new ha,z0=[],G0=[],V0=new Float32Array(16),H0=new Float32Array(9),W0=new Float32Array(4);function Mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nh(n,t){let e=G0[t];e===void 0&&(e=new Int32Array(t),G0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function Gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function Vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function Hb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;W0.set(i),n.uniformMatrix2fv(this.addr,!1,W0),gn(e,i)}}function Wb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;H0.set(i),n.uniformMatrix3fv(this.addr,!1,H0),gn(e,i)}}function Xb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;V0.set(i),n.uniformMatrix4fv(this.addr,!1,V0),gn(e,i)}}function qb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Yb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function $b(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function Zb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function Jb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function jb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function Qb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function Dh(n){return n.version===0&&(n.compareFunction=Gf,n.needsUpdate=!0),n}function tM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dh(lg):r=ag,e.setTexture2D(t||r,s)}function eM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ug,s)}function nM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dh(cg):r=fg,e.setTextureCube(t||r,s)}function iM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hg,s)}function sM(n){switch(n){case 5126:return kb;case 35664:return zb;case 35665:return Gb;case 35666:return Vb;case 35674:return Hb;case 35675:return Wb;case 35676:return Xb;case 5124:case 35670:return qb;case 35667:case 35671:return Yb;case 35668:case 35672:return $b;case 35669:case 35673:return Zb;case 5125:return Jb;case 36294:return Kb;case 36295:return jb;case 36296:return Qb;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(n,t){n.uniform1fv(this.addr,t)}function oM(n,t){let e=Mo(t,this.size,2);n.uniform2fv(this.addr,e)}function aM(n,t){let e=Mo(t,this.size,3);n.uniform3fv(this.addr,e)}function lM(n,t){let e=Mo(t,this.size,4);n.uniform4fv(this.addr,e)}function cM(n,t){let e=Mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hM(n,t){let e=Mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function uM(n,t){let e=Mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fM(n,t){n.uniform1iv(this.addr,t)}function dM(n,t){n.uniform2iv(this.addr,t)}function pM(n,t){n.uniform3iv(this.addr,t)}function mM(n,t){n.uniform4iv(this.addr,t)}function gM(n,t){n.uniform1uiv(this.addr,t)}function xM(n,t){n.uniform2uiv(this.addr,t)}function vM(n,t){n.uniform3uiv(this.addr,t)}function _M(n,t){n.uniform4uiv(this.addr,t)}function yM(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Dh(lg):o=ag;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function bM(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ug,r[o])}function MM(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Dh(cg):o=fg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function SM(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hg,r[o])}function wM(n){switch(n){case 5126:return rM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return fM;case 35667:case 35671:return dM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return vM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}var Qf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sM(e.type)}},td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wM(e.type)}},ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Jf=/(\w+)(\])?(\[|\.)?/g;function X0(n,t){n.seq.push(t),n.map[t.id]=t}function TM(n,t,e){let i=n.name,s=i.length;for(Jf.lastIndex=0;;){let r=Jf.exec(i),o=Jf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){X0(e,c===void 0?new Qf(a,n,t):new td(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new ed(a),X0(e,h)),e=h}}}var yo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);TM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function q0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var AM=37297,EM=0;function CM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Y0=new Qt;function RM(n){xe._getMatrix(Y0,xe.workingColorSpace,n);let t=`mat3( ${Y0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case na:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+CM(n.getShaderSource(t),a)}else return r}function PM(n,t){let e=RM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IM={[Mf]:"Linear",[Sf]:"Reinhard",[wf]:"Cineon",[Tf]:"ACESFilmic",[Ef]:"AgX",[Cf]:"Neutral",[Af]:"Custom"};function LM(n,t){let e=IM[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ch=new k;function NM(){xe.getLuminanceCoefficients(Ch);let n=Ch.x.toFixed(4),t=Ch.y.toFixed(4),e=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function UM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function FM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ka(n){return n!==""}function Z0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function J0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(n){return n.replace(OM,BM)}function BM(n,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nd(e)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(n){return n.replace(kM,zM)}function zM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var GM={[Ra]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function VM(n){return GM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HM={[$s]:"ENVMAP_MODE_REFRACTION"};function WM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":HM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XM={[bf]:"ENVMAP_BLENDING_MULTIPLY",[f0]:"ENVMAP_BLENDING_MIX",[d0]:"ENVMAP_BLENDING_ADD"};function qM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":XM[n.combine]||"ENVMAP_BLENDING_NONE"}function YM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=VM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=WM(e),h=qM(e),f=DM(e),p=UM(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),g.length>0&&(g+=`
`)):(y=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),g=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?ae.tonemapping_pars_fragment:"",e.toneMapping!==es?LM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,PM("linearToOutputTexel",e.outputColorSpace),NM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),o=nd(o),o=Z0(o,e),o=J0(o,e),a=nd(a),a=Z0(a,e),a=J0(a,e),o=K0(o),a=K0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=x+y+o,E=x+g+a,b=q0(s,s.VERTEX_SHADER,w),T=q0(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(M){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(T)||"",D=A.trim(),N=I.trim(),B=P.trim(),F=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,T);else{let z=$0(s,b,"vertex"),W=$0(s,T,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+z+`
`+W)}else D!==""?Yt("WebGLProgram: Program Info Log:",D):(N===""||B==="")&&(G=!1);G&&(M.diagnostics={runnable:F,programLog:D,vertexShader:{log:N,prefix:y},fragmentShader:{log:B,prefix:g}})}s.deleteShader(b),s.deleteShader(T),d=new yo(s,m),v=FM(s,m)}let d;this.getUniforms=function(){return d===void 0&&_(this),d};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,AM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=EM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}var $M=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sd(t),e.set(t,i)),i}},sd=class{constructor(t){this.id=$M++,this.code=t,this.usedTimes=0}};function ZM(n){return n===is||n===Fa||n===Oa}function JM(n,t,e,i,s,r){let o=new oa,a=new id,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function m(d,v,S,M,A,I){let P=M.fog,D=A.geometry,N=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?M.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=t.get(d.envMap||N,B),G=f[d.type],z=i.precision;d.precision!==null&&(z=i.getMaxPrecision(d.precision),z!==d.precision&&Yt("WebGLProgram.getParameters:",d.precision,"not supported, using",z,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,tt=W!==void 0?W.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let St,Z,mt,Rt;if(G){let Tt=rs[G];St=Tt.vertexShader,Z=Tt.fragmentShader}else{St=d.vertexShader,Z=d.fragmentShader;let Tt=a.getVertexShaderStage(d),oe=a.getFragmentShaderStage(d);a.update(d,Tt,oe),mt=Tt.id,Rt=oe.id}let Ot=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),zt=A.isInstancedMesh===!0,Ie=A.isBatchedMesh===!0,Ht=!!d.map,le=!!d.matcap,ve=!!F,et=ve&&F.isPMREMTexture===!0,dt=!!d.aoMap,ht=!!d.lightMap,Pt=!!d.bumpMap&&d.wireframe===!1,_t=!!d.normalMap,ee=!!d.displacementMap,Bt=!!d.emissiveMap,ue=!!d.metalnessMap,me=!!d.roughnessMap,be=d.anisotropy>0,H=d.clearcoat>0,hn=d.diffuseRoughness>0,fe=d.dispersion>0,Le=d.retroreflectivity>0,ut=d.iridescence>0,en=d.sheen>0,Wt=d.transmission>0,Kt=be&&!!d.anisotropyMap,L=H&&!!d.clearcoatMap,C=H&&!!d.clearcoatNormalMap,X=H&&!!d.clearcoatRoughnessMap,it=hn&&!!d.diffuseRoughnessMap,Q=ut&&!!d.iridescenceMap,ft=ut&&!!d.iridescenceThicknessMap,gt=en&&!!d.sheenColorMap,K=en&&!!d.sheenRoughnessMap,j=!!d.specularMap,pt=!!d.specularColorMap,It=!!d.specularIntensityMap,O=Wt&&!!d.transmissionMap,J=Wt&&!!d.thicknessMap,st=!!d.gradientMap,ct=!!d.alphaMap,bt=d.alphaTest>0,wt=!!d.alphaHash,qt=!!d.extensions,rt=es;d.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(rt=n.toneMapping);let se=et?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ft={shaderID:G,shaderType:d.type,shaderName:d.name,vertexShader:St,fragmentShader:Z,defines:d.defines,customVertexShaderID:mt,customFragmentShaderID:Rt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:z,batching:Ie,batchingColor:Ie&&A._colorsTexture!==null,instancing:zt,instancingColor:zt&&A.instanceColor!==null,instancingMorph:zt&&A.morphTexture!==null,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ht,matcap:le,envMap:ve,envMapMode:ve&&F.mapping,envMapPMREM:et,envMapMaxLod:et?se.length-1:null,envMapSize:et?se[0].width:null,aoMap:dt,lightMap:ht,bumpMap:Pt,normalMap:_t,displacementMap:ee,emissiveMap:Bt,normalMapObjectSpace:_t&&d.normalMapType===g0,normalMapTangentSpace:_t&&d.normalMapType===Bf,packedNormalMap:_t&&d.normalMapType===Bf&&ZM(d.normalMap.format),metalnessMap:ue,roughnessMap:me,anisotropy:be,anisotropyMap:Kt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:hn,diffuseRoughnessMap:it,dispersion:fe,retroreflection:Le,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:ft,sheen:en,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:j,specularColorMap:pt,specularIntensityMap:It,transmission:Wt,transmissionMap:O,thicknessMap:J,gradientMap:st,opaque:d.transparent===!1&&d.blending===xo&&d.alphaToCoverage===!1,alphaMap:ct,alphaTest:bt,alphaHash:wt,combine:d.combine,mapUv:Ht&&p(d.map.channel),aoMapUv:dt&&p(d.aoMap.channel),lightMapUv:ht&&p(d.lightMap.channel),bumpMapUv:Pt&&p(d.bumpMap.channel),normalMapUv:_t&&p(d.normalMap.channel),displacementMapUv:ee&&p(d.displacementMap.channel),emissiveMapUv:Bt&&p(d.emissiveMap.channel),metalnessMapUv:ue&&p(d.metalnessMap.channel),roughnessMapUv:me&&p(d.roughnessMap.channel),anisotropyMapUv:Kt&&p(d.anisotropyMap.channel),clearcoatMapUv:L&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(d.sheenRoughnessMap.channel),specularMapUv:j&&p(d.specularMap.channel),specularColorMapUv:pt&&p(d.specularColorMap.channel),specularIntensityMapUv:It&&p(d.specularIntensityMap.channel),transmissionMapUv:O&&p(d.transmissionMap.channel),thicknessMapUv:J&&p(d.thicknessMap.channel),alphaMapUv:ct&&p(d.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_t||be),vertexNormals:!!D.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(Ht||ct),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||D.attributes.normal===void 0&&_t===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:lt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ht&&d.map.isVideoTexture===!0&&xe.getTransfer(d.map.colorSpace)===Te,decodeVideoTextureEmissive:Bt&&d.emissiveMap.isVideoTexture===!0&&xe.getTransfer(d.emissiveMap.colorSpace)===Te,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Xn,flipSided:d.side===wn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:qt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&d.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function y(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let S in d.defines)v.push(S),v.push(d.defines[S]);return d.isRawShaderMaterial===!1&&(g(v,d),x(v,d)),v.push(d.customProgramCacheKey),v.join()}function g(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function x(d,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function w(d){let v=f[d.type],S;if(v){let M=rs[v];S=N0.clone(M.uniforms)}else S=d.uniforms;return S}function E(d,v){let S=u.get(v);return S!==void 0?++S.usedTimes:(S=new YM(n,v,d,s),c.push(S),u.set(v,S)),S}function b(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function T(d){a.remove(d)}function _(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:w,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:_}}function KM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function jM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Q0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,y,g,x){let w=n[t];return w===void 0?(w={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:x},n[t]=w):(w.id=f.id,w.object=f,w.geometry=p,w.material=m,w.materialVariant=o(f),w.groupOrder=y,w.renderOrder=f.renderOrder,w.z=g,w.group=x),t++,w}function l(f,p,m,y,g,x,w){w.reversedDepth===!0&&(g=-g);let E=a(f,p,m,y,g,x);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(f,p,m,y,g,x){let w=a(f,p,m,y,g,x);m.transmission>0?i.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function u(f,p){e.length>1&&e.sort(f||jM),i.length>1&&i.sort(p||Q0),s.length>1&&s.sort(p||Q0)}function h(){for(let f=t,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function QM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new tg,n.set(i,[o])):s>=r.length?(o=new tg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function tS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ye};break;case"SpotLight":e={position:new k,direction:new k,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function eS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var nS=0;function iS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function sS(n){let t=new tS,e=eS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Vt,o=new Vt;function a(c){let u=0,h=0,f=0,p=0,m=0,y=0,g=0,x=0,w=0,E=0,b=0,T=0,_=0,d=0,v=0,S=0;c.sort(iS);for(let A=0,I=c.length;A<I;A++){let P=c[A],D=P.color,N=P.intensity,B=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===is?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=D.r*N,h+=D.g*N,f+=D.b*N;else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,W=e.get(P);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=F;let tt=z.getViewportCount();for(let lt=0;lt<tt;lt++)i.sunShadowMatrix[y+lt]=z.getMatrix(lt),i.sunShadowCascade[y+lt]=z._cascadeData[lt];y+=tt,m++}i.sun[p]=G,p++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,W=e.get(P);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=P.shadow.matrix,T++}i.directional[g]=G,g++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(D).multiplyScalar(N),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[w]=G;let z=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,z.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[w]=z.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.spotShadow[w]=W,i.spotShadowMap[w]=F,d++}w++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(D).multiplyScalar(N),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=G,E++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let z=P.shadow,W=e.get(P);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,i.pointShadow[x]=W,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=P.shadow.matrix,_++}i.point[x]=G,x++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(N),G.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[b]=G,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let M=i.hash;(M.sunLength!==p||M.directionalLength!==g||M.pointLength!==x||M.spotLength!==w||M.rectAreaLength!==E||M.hemiLength!==b||M.numSunShadows!==m||M.numDirectionalShadows!==T||M.numPointShadows!==_||M.numSpotShadows!==d||M.numSpotMaps!==v)&&(i.sun.length=p,i.directional.length=g,i.spot.length=w,i.rectArea.length=E,i.point.length=x,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+v-S,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=S,M.sunLength=p,M.directionalLength=g,M.pointLength=x,M.spotLength=w,M.rectAreaLength=E,M.hemiLength=b,M.numSunShadows=m,M.numDirectionalShadows=T,M.numPointShadows=_,M.numSpotShadows=d,M.numSpotMaps=v,i.version=nS++)}function l(c,u){let h=0,f=0,p=0,m=0,y=0,g=0,x=u.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let b=c[w];if(b.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),h++}else if(b.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(b.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function eg(n){let t=new sS(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function rS(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new eg(n),t.set(s,[a])):r>=o.length?(a=new eg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var oS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aS=`uniform sampler2D shadow_pass;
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
}`,lS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],cS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ng=new Vt,Ba=new k,Kf=new k;function hS(n,t,e){let i=new _s,s=new at,r=new at,o=new Ye,a=new Pc,l=new Ic,c={},u=e.maxTextureSize,h={[Ys]:wn,[wn]:Ys,[Xn]:Xn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:oS,fragmentShader:aS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new De;m.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let x=this.type;this.render=function(_,d,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Ym&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ra);let S=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(wr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=x!==this.type;P&&d.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=_.length;D<N;D++){let B=_[D],F=B.shadow;if(F===void 0){Yt("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===go){if(B.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new On(s.x,s.y,{format:is,type:Fi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new ys(s.x,s.y,xi),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=ji,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ge,F.map.depthTexture.magFilter=Ge}else B.isPointLight?(F.map=new za(s.x),F.map.depthTexture=new ua(s.x,Ui)):(F.map=new On(s.x,s.y),F.map.depthTexture=new ys(s.x,s.y,Ui)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=ji,this.type===Ra?(F.map.depthTexture.compareFunction=z?zf:kf,F.map.depthTexture.minFilter=dn,F.map.depthTexture.magFilter=dn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ge,F.map.depthTexture.magFilter=Ge);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let W=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,v);let tt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let lt=0;lt<W;lt++){let St=F.getCamera(lt);if(B.isPointLight){let Z=F.camera,mt=F.matrix,Rt=B.distance||Z.far;Rt!==Z.far&&(Z.far=Rt,Z.updateProjectionMatrix()),Ba.setFromMatrixPosition(B.matrixWorld),Z.position.copy(Ba),Kf.copy(Z.position),Kf.add(lS[lt]),Z.up.copy(cS[lt]),Z.lookAt(Kf),Z.updateMatrixWorld(),mt.makeTranslation(-Ba.x,-Ba.y,-Ba.z),ng.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ng,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,lt),n.clear();else{lt===0&&(n.setRenderTarget(F.map),n.clear());let Z=F.getViewport(lt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}i=F.getFrustum(lt),b(d,v,St,B,tt,this.type)}F.isPointLightShadow!==!0&&this.type===go&&w(F,v),F.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,A)};function w(_,d){let v=t.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new On(s.x,s.y,{format:is,type:Fi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(d,null,v,f,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(d,null,v,p,y,null)}function E(_,d,v,S){let M=null,A=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)M=A;else if(M=v.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let I=M.uuid,P=d.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let N=D[P];N===void 0&&(N=M.clone(),D[P]=N,d.addEventListener("dispose",T)),M=N}if(M.visible=d.visible,M.wireframe=d.wireframe,S===go?M.side=d.shadowSide!==null?d.shadowSide:d.side:M.side=d.shadowSide!==null?d.shadowSide:h[d.side],M.alphaMap=d.alphaMap,M.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,M.map=d.map,M.clipShadows=d.clipShadows,M.clippingPlanes=d.clippingPlanes,M.clipIntersection=d.clipIntersection,M.displacementMap=d.displacementMap,M.displacementScale=d.displacementScale,M.displacementBias=d.displacementBias,M.wireframeLinewidth=d.wireframeLinewidth,M.linewidth=d.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=v}return M}function b(_,d,v,S,M,A){if(_.visible===!1)return;if(_.layers.test(M)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&A===go)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let D=t.update(_),N=_.material;if(Array.isArray(N)){let B=D.groups;for(let F=0,G=B.length;F<G;F++){let z=B[F],W=N[z.materialIndex];if(W&&W.visible){let tt=E(_,W,S,A);_.onBeforeShadow(n,_,d,v,D,tt,z),n.renderBufferDirect(v,null,D,tt,_,z),_.onAfterShadow(n,_,d,v,D,tt,z)}}}else if(N.visible){let B=E(_,N,S,A);_.onBeforeShadow(n,_,d,v,D,B,null),n.renderBufferDirect(v,null,D,B,_,null),_.onAfterShadow(n,_,d,v,D,B,null)}}let P=_.children;for(let D=0,N=P.length;D<N;D++)b(P[D],d,v,S,M,A)}function T(_){_.target.removeEventListener("dispose",T);for(let v in c){let S=c[v],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}function uS(n,t){function e(){let O=!1,J=new Ye,st=null,ct=new Ye(0,0,0,0);return{setMask:function(bt){st!==bt&&!O&&(n.colorMask(bt,bt,bt,bt),st=bt)},setLocked:function(bt){O=bt},setClear:function(bt,wt,qt,rt,se){se===!0&&(bt*=rt,wt*=rt,qt*=rt),J.set(bt,wt,qt,rt),ct.equals(J)===!1&&(n.clearColor(bt,wt,qt,rt),ct.copy(J))},reset:function(){O=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let O=!1,J=!1,st=null,ct=null,bt=null;return{setReversed:function(wt){if(J!==wt){let qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),J=wt;let rt=bt;bt=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(wt){wt?yt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(wt){st!==wt&&!O&&(n.depthMask(wt),st=wt)},setFunc:function(wt){if(J&&(wt=E0[wt]),ct!==wt){switch(wt){case oc:n.depthFunc(n.NEVER);break;case ac:n.depthFunc(n.ALWAYS);break;case lc:n.depthFunc(n.LESS);break;case no:n.depthFunc(n.LEQUAL);break;case cc:n.depthFunc(n.EQUAL);break;case hc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=wt}},setLocked:function(wt){O=wt},setClear:function(wt){bt!==wt&&(bt=wt,J&&(wt=1-wt),n.clearDepth(wt))},reset:function(){O=!1,st=null,ct=null,bt=null,J=!1}}}function s(){let O=!1,J=null,st=null,ct=null,bt=null,wt=null,qt=null,rt=null,se=null;return{setTest:function(Ft){O||(Ft?yt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ft){J!==Ft&&!O&&(n.stencilMask(Ft),J=Ft)},setFunc:function(Ft,Tt,oe){(st!==Ft||ct!==Tt||bt!==oe)&&(n.stencilFunc(Ft,Tt,oe),st=Ft,ct=Tt,bt=oe)},setOp:function(Ft,Tt,oe){(wt!==Ft||qt!==Tt||rt!==oe)&&(n.stencilOp(Ft,Tt,oe),wt=Ft,qt=Tt,rt=oe)},setLocked:function(Ft){O=Ft},setClear:function(Ft){se!==Ft&&(n.clearStencil(Ft),se=Ft)},reset:function(){O=!1,J=null,st=null,ct=null,bt=null,wt=null,qt=null,rt=null,se=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,m=[],y=null,g=!1,x=null,w=null,E=null,b=null,T=null,_=null,d=null,v=new ye(0,0,0),S=0,M=!1,A=null,I=null,P=null,D=null,N=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=G>=2);let W=null,tt={},lt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Z=new Ye().fromArray(lt),mt=new Ye().fromArray(St);function Rt(O,J,st,ct){let bt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(O,wt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<st;qt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(J+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return wt}let Ot={};Ot[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(n.DEPTH_TEST),o.setFunc(no),_t(!1),ee(mf),yt(n.CULL_FACE),ht(wr);function yt(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function zt(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ie(O,J){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===J&&f[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),f[n.DRAW_FRAMEBUFFER]=J,f[n.READ_FRAMEBUFFER]=J,!0):f[O]===J?!1:(n.bindFramebuffer(O,J),f[O]=J,!0)}function Ht(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function le(O,J){let st=m,ct=!1;if(O){st=p.get(J),st===void 0&&(st=[],p.set(J,st));let bt=O.textures;if(st.length!==bt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,qt=bt.length;wt<qt;wt++)st[wt]=n.COLOR_ATTACHMENT0+wt;st.length=bt.length,ct=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ct=!0);ct&&n.drawBuffers(st)}function ve(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let et={[Tr]:n.FUNC_ADD,[Zm]:n.FUNC_SUBTRACT,[Jm]:n.FUNC_REVERSE_SUBTRACT};et[Km]=n.MIN,et[jm]=n.MAX;let dt={[Qm]:n.ZERO,[t0]:n.ONE,[e0]:n.SRC_COLOR,[_f]:n.SRC_ALPHA,[a0]:n.SRC_ALPHA_SATURATE,[r0]:n.DST_COLOR,[i0]:n.DST_ALPHA,[n0]:n.ONE_MINUS_SRC_COLOR,[yf]:n.ONE_MINUS_SRC_ALPHA,[o0]:n.ONE_MINUS_DST_COLOR,[s0]:n.ONE_MINUS_DST_ALPHA,[l0]:n.CONSTANT_COLOR,[c0]:n.ONE_MINUS_CONSTANT_COLOR,[h0]:n.CONSTANT_ALPHA,[u0]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(O,J,st,ct,bt,wt,qt,rt,se,Ft){if(O===wr){g===!0&&(zt(n.BLEND),g=!1);return}if(g===!1&&(yt(n.BLEND),g=!0),O!==$m){if(O!==x||Ft!==M){if((w!==Tr||T!==Tr)&&(n.blendEquation(n.FUNC_ADD),w=Tr,T=Tr),Ft)switch(O){case xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFunc(n.ONE,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xf:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vf:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}E=null,b=null,_=null,d=null,v.set(0,0,0),S=0,x=O,M=Ft}return}bt=bt||J,wt=wt||st,qt=qt||ct,(J!==w||bt!==T)&&(n.blendEquationSeparate(et[J],et[bt]),w=J,T=bt),(st!==E||ct!==b||wt!==_||qt!==d)&&(n.blendFuncSeparate(dt[st],dt[ct],dt[wt],dt[qt]),E=st,b=ct,_=wt,d=qt),(rt.equals(v)===!1||se!==S)&&(n.blendColor(rt.r,rt.g,rt.b,se),v.copy(rt),S=se),x=O,M=!1}function Pt(O,J){O.side===Xn?zt(n.CULL_FACE):yt(n.CULL_FACE);let st=O.side===wn;J&&(st=!st),_t(st),O.blending===xo&&O.transparent===!1?ht(wr):ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ct=O.stencilWrite;a.setTest(ct),ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ue(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(O){A!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),A=O)}function ee(O){O!==Xm?(yt(n.CULL_FACE),O!==I&&(O===mf?n.cullFace(n.BACK):O===qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),I=O}function Bt(O){O!==P&&(F&&n.lineWidth(O),P=O)}function ue(O,J,st){O?(yt(n.POLYGON_OFFSET_FILL),(D!==J||N!==st)&&(D=J,N=st,o.getReversed()&&(J=-J,st=-st),n.polygonOffset(J,st))):zt(n.POLYGON_OFFSET_FILL)}function me(O){O?yt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function be(O){O===void 0&&(O=n.TEXTURE0+B-1),W!==O&&(n.activeTexture(O),W=O)}function H(O,J,st){st===void 0&&(W===null?st=n.TEXTURE0+B-1:st=W);let ct=tt[st];ct===void 0&&(ct={type:void 0,texture:void 0},tt[st]=ct),(ct.type!==O||ct.texture!==J)&&(W!==st&&(n.activeTexture(st),W=st),n.bindTexture(O,J||Ot[O]),ct.type=O,ct.texture=J)}function hn(){let O=tt[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ut(){try{n.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function en(){try{n.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function L(){try{n.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function X(){try{n.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function it(){try{n.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Q(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function ft(O,J){h[O]!==J&&(n.pixelStorei(O,J),h[O]=J)}function gt(O){Z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function K(O){mt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),mt.copy(O))}function j(O,J){let st=c.get(J);st===void 0&&(st=new WeakMap,c.set(J,st));let ct=st.get(O);ct===void 0&&(ct=n.getUniformBlockIndex(J,O.name),n.uniformBlockBinding(J,ct,ct),st.set(O,ct))}function pt(O,J,st){let bt=c.get(J).get(O);l[bt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,st),l[bt]=st)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,tt={},f={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,w=null,E=null,b=null,T=null,_=null,d=null,v=new ye(0,0,0),S=0,M=!1,A=null,I=null,P=null,D=null,N=null,Z.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:zt,bindFramebuffer:Ie,getBoundFramebuffer:Ht,drawBuffers:le,useProgram:ve,setBlending:ht,setMaterial:Pt,setFlipSided:_t,setCullFace:ee,setLineWidth:Bt,setPolygonOffset:ue,setScissorTest:me,activeTexture:be,bindTexture:H,unbindTexture:hn,compressedTexImage2D:fe,compressedTexImage3D:Le,texImage2D:X,texImage3D:it,pixelStorei:ft,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:pt,texStorage2D:L,texStorage3D:C,texSubImage2D:ut,texSubImage3D:en,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Kt,scissor:gt,viewport:K,reset:It}}function fS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,C){return g?new OffscreenCanvas(L,C):sa("canvas")}function w(L,C,X){let it=1,Q=Kt(L);if((Q.width>X||Q.height>X)&&(it=X/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ft=Math.floor(it*Q.width),gt=Math.floor(it*Q.height);f===void 0&&(f=x(ft,gt));let K=C?x(ft,gt):f;return K.width=ft,K.height=gt,K.getContext("2d").drawImage(L,0,0,ft,gt),Yt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ft+"x"+gt+")."),K}else return"data"in L&&Yt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function E(L){return L.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){n.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,C,X,it,Q,ft=!1){if(L!==null){if(n[L]!==void 0)return n[L];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt;it&&(gt=t.get("EXT_texture_norm16"),gt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=C;if(C===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8),X===n.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),X===n.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),C===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8),X===n.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),X===n.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(X===n.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),X===n.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){let j=ft?na:xe.getTransfer(Q);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=j===Te?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),X===n.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function d(L,C){let X;return L?C===null||C===Ui||C===Ar?X=n.DEPTH24_STENCIL8:C===xi?X=n.DEPTH32F_STENCIL8:C===vo&&(X=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ui||C===Ar?X=n.DEPTH_COMPONENT24:C===xi?X=n.DEPTH_COMPONENT32F:C===vo&&(X=n.DEPTH_COMPONENT16),X}function v(L,C){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ge&&L.minFilter!==dn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function S(L){let C=new WeakRef(L);i.get(L).__ref=C,m.add(C),y.register(L,C,C)}function M(L){let C=i.get(L).__ref;C!==void 0&&(m.delete(C),y.unregister(C))}function A(L){P(L.target)}function I(L){D(L.target)}function P(L){L.removeEventListener("dispose",A),M(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function D(L){L.removeEventListener("dispose",I),M(L),G(L)}function N(){for(let L of m){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):P(C))}m.clear(),h.clear()}function B(L){let C=i.get(L);if(C.__webglInit===void 0)return;let X=L.source,it=p.get(X);if(it){let Q=it[C.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(L),Object.keys(it).length===0&&p.delete(X)}i.remove(L)}function F(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let X=L.source,it=p.get(X);delete it[C.__cacheKey],o.memory.textures--}function G(L){let C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&P(X),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let ft=0;ft<C.__webglFramebuffer[Q].length;ft++)n.deleteFramebuffer(C.__webglFramebuffer[Q][ft]);else n.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)n.deleteFramebuffer(C.__webglFramebuffer[Q]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let it=L.textures;for(let Q=0,ft=it.length;Q<ft;Q++){let gt=i.get(it[Q]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(it[Q])}i.remove(L)}let z=0;function W(){z=0}function tt(){return z}function lt(L){z=L}function St(){let L=z;return L>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,L}function Z(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function mt(L,C){let X=i.get(L);if(L.isVideoTexture&&en(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let it=L.image;if(it===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(X,L,C);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+C)}function Rt(L,C){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ht(X,L,C);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+C)}function Ot(L,C){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ht(X,L,C);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+C)}function yt(L,C){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Pt(X,L,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+C)}let zt={[dc]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},Ie={[Ge]:n.NEAREST,[Hc]:n.NEAREST_MIPMAP_NEAREST,[Pf]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[p0]:n.LINEAR_MIPMAP_NEAREST,[Ms]:n.LINEAR_MIPMAP_LINEAR},Ht={[v0]:n.NEVER,[Gf]:n.ALWAYS,[_0]:n.LESS,[kf]:n.LEQUAL,[y0]:n.EQUAL,[zf]:n.GEQUAL,[b0]:n.GREATER,[M0]:n.NOTEQUAL};function le(L,C){let X=C.magFilter,it=C.minFilter;if(C.type===xi&&C.format!==ji&&C.format!==ns&&t.has("OES_texture_float_linear")===!1&&((X!==Ge||it!==Ge&&it!==Hc)&&Ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ge,it=it!==Ge&&it!==dn&&C.mipmaps.length>0?Hc:Ge),n.texParameteri(L,n.TEXTURE_WRAP_S,zt[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,zt[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,zt[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ie[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ie[it]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ht[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ge||C.minFilter!==Pf&&C.minFilter!==Ms||C.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ve(L,C){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",A),S(C));let it=C.source,Q=p.get(it);Q===void 0&&(Q={},p.set(it,Q));let ft=Z(C);if(ft!==L.__cacheKey){Q[ft]===void 0&&(Q[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Q[ft].usedTimes++;let gt=Q[L.__cacheKey];gt!==void 0&&(Q[L.__cacheKey].usedTimes--,gt.usedTimes===0&&F(C)),L.__cacheKey=ft,L.__webglTexture=Q[ft].texture}return X}function et(L,C,X){return Math.floor(Math.floor(L/X)/C)}function dt(L,C,X,it){let ft=L.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,X,it,C.data);else{ft.sort((It,O)=>It.start-O.start);let gt=0;for(let It=1;It<ft.length;It++){let O=ft[gt],J=ft[It],st=O.start+O.count,ct=et(J.start,C.width,4),bt=et(O.start,C.width,4);J.start<=st+1&&ct===bt&&et(J.start+J.count-1,C.width,4)===ct?O.count=Math.max(O.count,J.start+J.count-O.start):(++gt,ft[gt]=J)}ft.length=gt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let It=0,O=ft.length;It<O;It++){let J=ft[It],st=Math.floor(J.start/4),ct=Math.ceil(J.count/4),bt=st%C.width,wt=Math.floor(st/C.width),qt=ct,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,bt,wt,qt,rt,X,it,C.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function ht(L,C,X){let it=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(it=n.TEXTURE_3D);let Q=ve(L,C),ft=C.source;e.bindTexture(it,L.__webglTexture,n.TEXTURE0+X);let gt=i.get(ft);if(ft.version!==gt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let rt=xe.getPrimaries(xe.workingColorSpace),se=C.colorSpace===Ss?null:xe.getPrimaries(C.colorSpace),Ft=C.colorSpace===Ss||rt===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let j=w(C.image,!1,s.maxTextureSize);j=Wt(C,j);let pt=r.convert(C.format,C.colorSpace),It=r.convert(C.type),O=_(C.internalFormat,pt,It,C.normalized,C.colorSpace,C.isVideoTexture);le(it,C);let J,st=C.mipmaps,ct=C.isVideoTexture!==!0,bt=gt.__version===void 0||Q===!0,wt=ft.dataReady,qt=v(C,j);if(C.isDepthTexture)O=d(C.format===ns,C.type),bt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,O,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,O,j.width,j.height,0,pt,It,null));else if(C.isDataTexture)if(st.length>0){ct&&bt&&e.texStorage2D(n.TEXTURE_2D,qt,O,st[0].width,st[0].height);for(let rt=0,se=st.length;rt<se;rt++)J=st[rt],ct?wt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,pt,It,J.data):e.texImage2D(n.TEXTURE_2D,rt,O,J.width,J.height,0,pt,It,J.data);C.generateMipmaps=!1}else ct?(bt&&e.texStorage2D(n.TEXTURE_2D,qt,O,j.width,j.height),wt&&dt(C,j,pt,It)):e.texImage2D(n.TEXTURE_2D,0,O,j.width,j.height,0,pt,It,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ct&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,O,st[0].width,st[0].height,j.depth);for(let rt=0,se=st.length;rt<se;rt++)if(J=st[rt],C.format!==Oi)if(pt!==null)if(ct){if(wt)if(C.layerUpdates.size>0){let Ft=Zf(J.width,J.height,C.format,C.type);for(let Tt of C.layerUpdates){let oe=J.data.subarray(Tt*Ft/J.data.BYTES_PER_ELEMENT,(Tt+1)*Ft/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Tt,J.width,J.height,1,pt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,j.depth,pt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,O,J.width,J.height,j.depth,0,J.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,j.depth,pt,It,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,O,J.width,J.height,j.depth,0,pt,It,J.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ct&&bt&&e.texStorage2D(n.TEXTURE_2D,qt,O,st[0].width,st[0].height);for(let rt=0,se=st.length;rt<se;rt++)J=st[rt],C.format!==Oi?pt!==null?ct?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,pt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,O,J.width,J.height,0,J.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?wt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,pt,It,J.data):e.texImage2D(n.TEXTURE_2D,rt,O,J.width,J.height,0,pt,It,J.data)}else if(C.isDataArrayTexture)if(ct){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,O,j.width,j.height,j.depth),wt)if(C.layerUpdates.size>0){let rt=Zf(j.width,j.height,C.format,C.type);for(let se of C.layerUpdates){let Ft=j.data.subarray(se*rt/j.data.BYTES_PER_ELEMENT,(se+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,j.width,j.height,1,pt,It,Ft)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,It,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,j.width,j.height,j.depth,0,pt,It,j.data);else if(C.isData3DTexture)ct?(bt&&e.texStorage3D(n.TEXTURE_3D,qt,O,j.width,j.height,j.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,It,j.data)):e.texImage3D(n.TEXTURE_3D,0,O,j.width,j.height,j.depth,0,pt,It,j.data);else if(C.isFramebufferTexture){if(bt)if(ct)e.texStorage2D(n.TEXTURE_2D,qt,O,j.width,j.height);else{let rt=j.width,se=j.height;for(let Ft=0;Ft<qt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,O,rt,se,0,pt,It,null),rt>>=1,se>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),h.add(C),rt.onpaint=oe=>{let un=oe.changedElements;for(let Ci of h)un.includes(Ci.image)&&(Ci.needsUpdate=!0)},rt.requestPaint();return}let se;try{se=rt.getElementImageDefaultSize(j)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;rt.requestPaint();return}let Ft=Math.ceil(se.width),Tt=Math.ceil(se.height);if(Ft===0||Tt===0)return;(bt||L.__width!==Ft||L.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ft,L.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ft,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&bt){let rt=Kt(st[0]);e.texStorage2D(n.TEXTURE_2D,qt,O,rt.width,rt.height)}for(let rt=0,se=st.length;rt<se;rt++)J=st[rt],ct?wt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,pt,It,J):e.texImage2D(n.TEXTURE_2D,rt,O,pt,It,J);C.generateMipmaps=!1}else if(ct){if(bt){let rt=Kt(j);e.texStorage2D(n.TEXTURE_2D,qt,O,rt.width,rt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,It,j)}else e.texImage2D(n.TEXTURE_2D,0,O,pt,It,j);E(C)&&C.mipmapsAutoUpdate===!0&&b(it),gt.__version=ft.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Pt(L,C,X){if(C.image.length!==6)return;let it=ve(L,C),Q=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let ft=i.get(Q);if(Q.version!==ft.__version||it===!0){e.activeTexture(n.TEXTURE0+X);let gt=xe.getPrimaries(xe.workingColorSpace),K=C.colorSpace===Ss?null:xe.getPrimaries(C.colorSpace),j=C.colorSpace===Ss||gt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=C.isCompressedTexture||C.image[0].isCompressedTexture,It=C.image[0]&&C.image[0].isDataTexture,O=[];for(let Tt=0;Tt<6;Tt++)!pt&&!It?O[Tt]=w(C.image[Tt],!0,s.maxCubemapSize):O[Tt]=It?C.image[Tt].image:C.image[Tt],O[Tt]=Wt(C,O[Tt]);let J=O[0],st=r.convert(C.format,C.colorSpace),ct=r.convert(C.type),bt=_(C.internalFormat,st,ct,C.normalized,C.colorSpace),wt=C.isVideoTexture!==!0,qt=ft.__version===void 0||it===!0,rt=Q.dataReady,se=v(C,J);le(n.TEXTURE_CUBE_MAP,C);let Ft;if(C.isDepthTexture){if(bt=d(C.format===ns,C.type),qt)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,J.width,J.height,0,st,ct,null)}else if(pt){wt&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,se,bt,J.width,J.height);for(let Tt=0;Tt<6;Tt++){Ft=O[Tt].mipmaps;for(let oe=0;oe<Ft.length;oe++){let un=Ft[oe];C.format!==Oi?st!==null?wt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe,0,0,un.width,un.height,st,un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe,bt,un.width,un.height,0,un.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe,0,0,un.width,un.height,st,ct,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe,bt,un.width,un.height,0,st,ct,un.data)}}}else{if(Ft=C.mipmaps,wt&&qt){Ft.length>0&&se++;let Tt=Kt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,se,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(It){wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,O[Tt].width,O[Tt].height,st,ct,O[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,O[Tt].width,O[Tt].height,0,st,ct,O[Tt].data);for(let oe=0;oe<Ft.length;oe++){let Ci=Ft[oe].image[Tt].image;wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe+1,0,0,Ci.width,Ci.height,st,ct,Ci.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe+1,bt,Ci.width,Ci.height,0,st,ct,Ci.data)}}else{wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,st,ct,O[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,st,ct,O[Tt]);for(let oe=0;oe<Ft.length;oe++){let un=Ft[oe];wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe+1,0,0,st,ct,un.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,oe+1,bt,st,ct,un.image[Tt])}}}E(C)&&C.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ft.__version=Q.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function _t(L,C,X,it,Q,ft){let gt=r.convert(X.format,X.colorSpace),K=r.convert(X.type),j=_(X.internalFormat,gt,K,X.normalized,X.colorSpace),pt=i.get(C),It=i.get(X);if(It.__renderTarget=C,!pt.__hasExternalTextures){let O=Math.max(1,C.width>>ft),J=Math.max(1,C.height>>ft);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ft,j,O,J,C.depth,0,gt,K,null):e.texImage2D(Q,ft,j,O,J,0,gt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,Q,It.__webglTexture,0,Le(C)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,Q,It.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(L,C,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let it=C.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ft=d(C.stencilBuffer,Q),gt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(C),ft,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(C),ft,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ft,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,L)}else{let it=C.textures;for(let Q=0;Q<it.length;Q++){let ft=it[Q],gt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),j=_(ft.internalFormat,gt,K,ft.normalized,ft.colorSpace);ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(C),j,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(C),j,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,j,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(L,C,X){let it=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(C.depthTexture);Q.__renderTarget=C;let ft=it?C.depthTexture.image[0]:C.depthTexture.image;(!Q.__webglTexture||ft.width!==C.width||ft.height!==C.height)&&(ft.width=C.width,ft.height=C.height,C.depthTexture.needsUpdate=!0),it?yt(C.depthTexture,0):mt(C.depthTexture,0);let gt=Q.__webglTexture,K=Le(C),j=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pt=C.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===ji)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,j,gt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,j,gt,0);else if(C.depthTexture.format===ns)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,j,gt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(L){let C=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let it=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),it){let Q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),C.__depthDisposeCallback=Q}C.__boundDepthTexture=it}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let it=0;it<6;it++)Bt(C.__webglFramebuffer[it],L,it);else L.texture.mipmaps.length>0?Bt(C.__webglFramebuffer[0],L,0):Bt(C.__webglFramebuffer,L,0);else if(X){C.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[it]),C.__webglDepthbuffer[it]===void 0)C.__webglDepthbuffer[it]=n.createRenderbuffer(),ee(C.__webglDepthbuffer[it],L,!1);else{let Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ft)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ee(C.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(L,C,X){let it=i.get(L);C!==void 0&&_t(it.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ue(L)}function be(L){let C=L.texture,X=i.get(L),it=i.get(C);L.addEventListener("dispose",I),S(L);let Q=L.textures,ft=L.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=C.version,o.memory.textures++),ft){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(C.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let j=0;j<C.mipmaps.length;j++)X.__webglFramebuffer[K][j]=n.createFramebuffer()}else X.__webglFramebuffer[K]=n.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<C.mipmaps.length;K++)X.__webglFramebuffer[K]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(gt)for(let K=0,j=Q.length;K<j;K++){let pt=i.get(Q[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ut(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];X.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let pt=r.convert(j.format,j.colorSpace),It=r.convert(j.type),O=_(j.internalFormat,pt,It,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),J=Le(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,O,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,X.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),le(n.TEXTURE_CUBE_MAP,C);for(let K=0;K<6;K++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)_t(X.__webglFramebuffer[K][j],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else _t(X.__webglFramebuffer[K],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(C)?b(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,j=Q.length;K<j;K++){let pt=Q[K],It=i.get(pt),O=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,It.__webglTexture),le(O,pt),_t(X.__webglFramebuffer,L,pt,n.COLOR_ATTACHMENT0+K,O,0),E(pt)&&b(O)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),le(K,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)_t(X.__webglFramebuffer[j],L,C,n.COLOR_ATTACHMENT0,K,j);else _t(X.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,K,0);E(C)?b(K):C.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ue(L)}function H(L){let C=L.textures;for(let X=0,it=C.length;X<it;X++){let Q=C[X];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ft=T(L),gt=i.get(Q).__webglTexture;e.bindTexture(ft,gt),b(ft),e.unbindTexture()}}}let hn=[];function fe(L){if(L.samples>0){if(ut(L)===!1){let C=L.textures,X=L.width,it=L.height,Q=n.COLOR_BUFFER_BIT,ft=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(L),K=C.length>1;if(K)for(let pt=0;pt<C.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<C.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let It=i.get(C[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,X,it,0,0,X,it,Q,n.NEAREST),l===!0&&(hn.length=0,hn.push(n.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&hn.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<C.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let It=i.get(C[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Le(L){return Math.min(s.maxSamples,L.samples)}function ut(L){let C=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function en(L){let C=o.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Wt(L,C){let X=L.colorSpace,it=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==yr&&X!==Ss&&(xe.getTransfer(X)===Te?(it!==Oi||Q!==ai)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",X)),C}function Kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=W,this.getTextureUnits=tt,this.setTextureUnits=lt,this.setTexture2D=mt,this.setTexture2DArray=Rt,this.setTexture3D=Ot,this.setTextureCube=yt,this.rebindTextures=me,this.setupRenderTarget=be,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ut,this.dispose=N}function dS(n,t){function e(i,s=Ss){let r,o=xe.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Df)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===If)return n.BYTE;if(i===Lf)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===Fi)return n.HALF_FLOAT;if(i===Uf)return n.ALPHA;if(i===Ff)return n.RGB;if(i===Oi)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===Of)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===is)return n.RG;if(i===$c)return n.RG_INTEGER;if(i===Zc)return n.RGBA_INTEGER;if(i===La||i===Na||i===Da||i===Ua)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Kc||i===jc||i===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===eh||i===nh||i===ih||i===sh||i===Fa||i===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===th||i===eh)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ih)return r.COMPRESSED_R11_EAC;if(i===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fa)return r.COMPRESSED_RG11_EAC;if(i===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ah)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ch)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ph)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_h)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yh||i===bh||i===Mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yh)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sh||i===wh||i===Oa||i===Th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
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

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},od=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new rd,x={},w=e.getContextAttributes(),E=null,b=null,T=[],_=[],d=new at,v=null,S=null,M=new Fn;M.viewport=new Ye;let A=new Fn;A.viewport=new Ye;let I=[M,A],P=new Vc,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=T[Z];return mt===void 0&&(mt=new ro,T[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=T[Z];return mt===void 0&&(mt=new ro,T[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=T[Z];return mt===void 0&&(mt=new ro,T[Z]=mt),mt.getHandSpace()};function B(Z){let mt=_.indexOf(Z.inputSource);if(mt===-1)return;let Rt=T[mt];Rt!==void 0&&(Rt.update(Z.inputSource,Z.frame,c||o),Rt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<T.length;Z++){let mt=_[Z];mt!==null&&(_[Z]=null,T[Z].disconnect(mt))}D=null,N=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(E),p=null,f=null,h=null,s=null,b=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(d.width,d.height,!1),S!==null){let Z=S.camera;Z.fov=S.fov,Z.zoom=S.zoom,Z.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),w.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ot=null,yt=null;w.depth&&(yt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=w.stencil?ns:ji,Ot=w.stencil?Ar:Ui);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new On(f.textureWidth,f.textureHeight,{format:Oi,type:ai,depthTexture:new ys(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new On(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Z){for(let mt=0;mt<Z.removed.length;mt++){let Rt=Z.removed[mt],Ot=_.indexOf(Rt);Ot>=0&&(_[Ot]=null,T[Ot].disconnect(Rt))}for(let mt=0;mt<Z.added.length;mt++){let Rt=Z.added[mt],Ot=_.indexOf(Rt);if(Ot===-1){for(let zt=0;zt<T.length;zt++)if(zt>=_.length){_.push(Rt),Ot=zt;break}else if(_[zt]===null){_[zt]=Rt,Ot=zt;break}if(Ot===-1)break}let yt=T[Ot];yt&&yt.connect(Rt)}}function z(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,Rt=Z.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),P.near=A.near=M.near=mt,P.far=A.far=M.far=Rt,(D!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,N=P.far),P.layers.mask=Z.layers.mask|6,M.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let Ot=Z.parent,yt=P.cameras;z(P,Ot);for(let zt=0;zt<yt.length;zt++)z(yt[zt],Ot);P.projectionMatrix.copy(M.projectionMatrix),P.projectionMatrixInverse.copy(M.projectionMatrixInverse),S===null&&Z.isPerspectiveCamera&&(S={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,P,Ot)};function W(Z,mt,Rt){Rt===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(Rt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return x[Z]};let tt=null;function lt(Z,mt){if(u=mt.getViewerPose(c||o),m=mt,u!==null){let Rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Ot=!1;Rt.length!==P.cameras.length&&(P.cameras.length=0,Ot=!0);for(let Ht=0;Ht<Rt.length;Ht++){let le=Rt[Ht],ve=null;if(p!==null)ve=p.getViewport(le);else{let dt=h.getViewSubImage(f,le);ve=dt.viewport,Ht===0&&(t.setRenderTargetTextures(b,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(b))}let et=I[Ht];et===void 0&&(et=new Fn,et.layers.enable(Ht),et.viewport=new Ye,I[Ht]=et),et.matrix.fromArray(le.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(le.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ve.x,ve.y,ve.width,ve.height),Ht===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ot===!0&&P.cameras.push(et)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let Ht=h.getDepthInformation(Rt[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let Ht=0;Ht<Rt.length;Ht++){let le=Rt[Ht].camera;if(le){let ve=x[le];ve||(ve=new fa,x[le]=ve);let et=h.getCameraImage(le);ve.sourceTexture=et}}}}for(let Rt=0;Rt<T.length;Rt++){let Ot=_[Rt],yt=T[Rt];Ot!==null&&yt!==void 0&&yt.update(Ot,mt,c||o)}tt&&tt(Z,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}let St=new ig;St.setAnimationLoop(lt),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}},gS=new Vt,dg=new Qt;dg.set(-1,0,0,0,1,0,0,0,1);function xS(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,qf(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,w,E,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&p(g,x,b)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,w,E):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===wn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===wn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let w=t.get(x),E=w.envMap,b=w.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(gS.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dg),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,w,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*w,g.scale.value=E*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,w){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let w=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vS(n,t,e,i){let s={},r={};function o(w,E){let b=E.program;i.uniformBlockBinding(w,b,s[w.id])}function a(w,E){let b=s[w.id];b===void 0&&(m(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",g));let T=E.program;i.updateUBOMapping(w,T);let _=t.render.frame;r[w.id]!==_&&(c(w),r[w.id]=_)}function l(w){let E=n.createBuffer(),b=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],b=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let _=0,d=b.length;_<d;_++){let v=b[_];if(Array.isArray(v))for(let S=0,M=v.length;S<M;S++)u(v[S],_,S,T);else u(v,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,E,b,T){if(f(w,E,b,T)===!0){let _=w.__offset,d=w.value;if(Array.isArray(d)){let v=0;for(let S=0;S<d.length;S++){let M=d[S],A=y(M,!0);h(M,w.__data,v),v+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,w.__data)}}function h(w,E,b){typeof w=="number"||typeof w=="boolean"?E[b]=w:w.isMatrix3?(E[b]=w.elements[0],E[b+1]=w.elements[1],E[b+2]=w.elements[2],E[b+3]=0,E[b+4]=w.elements[3],E[b+5]=w.elements[4],E[b+6]=w.elements[5],E[b+7]=0,E[b+8]=w.elements[6],E[b+9]=w.elements[7],E[b+10]=w.elements[8],E[b+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-b),b):w.toArray(E,b)}function f(w,E,b,T){let _=w.value,d=E+"_"+b;if(Array.isArray(_)){T[d]===void 0&&(T[d]=[]);let v=T[d],S=!1;for(let M=0;M<_.length;M++)p(_[M],v,M)===!0&&(S=!0);return S}return p(_,T,d)}function p(w,E,b){if(E[b]===void 0)return typeof w=="number"||typeof w=="boolean"?E[b]=w:ArrayBuffer.isView(w)?E[b]=w.slice():E[b]=w.clone(),!0;{let T=E[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function m(w){let E=w.uniforms,b=0,T=16;for(let d=0,v=E.length;d<v;d++){let S=Array.isArray(E[d])?E[d]:[E[d]];for(let M=0,A=S.length;M<A;M++){let I=S[M],P=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(E[d])||Array.isArray(I.value),N=b;for(let F=0,G=P.length;F<G;F++){let z=P[F],W=y(z,D),tt=b%T,lt=tt%W.boundary,St=tt+lt;b+=lt,St!==0&&T-St<W.storage&&(b+=T-St),F===0&&(N=b),b+=W.storage}let B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((b-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let _=b%T;return _>0&&(b+=T-_),w.__size=b,w.__cache={},this}function y(w,E){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(w){let E=w.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:x}}var _S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function yS(){return ss===null&&(ss=new lo(_S,16,16,is,Fi),ss.name="DFG_LUT",ss.minFilter=dn,ss.magFilter=dn,ss.wrapS=Ji,ss.wrapT=Ji,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Lh=class{constructor(t={}){let{canvas:e=w0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ai}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=p,g=new Set([Zc,$c,Yc]),x=new Set([ai,Ui,vo,Ar,Xc,qc]),w=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,d=[],v=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1,I=null,P=null,D=null,N=null;this._outputColorSpace=ii;let B=0,F=0,G=null,z=-1,W=null,tt=new Ye,lt=new Ye,St=null,Z=new ye(0),mt=0,Rt=e.width,Ot=e.height,yt=1,zt=null,Ie=null,Ht=new Ye(0,0,Rt,Ot),le=new Ye(0,0,Rt,Ot),ve=!1,et=new _s,dt=new bc,ht=!1,Pt=!1,_t=new Vt,ee=new k,Bt=new Ye,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function be(){return G===null?yt:1}let H=i;function hn(R,V){return e.getContext(R,V)}let fe,Le,ut,en,Wt,Kt,L,C,X,it,Q,ft,gt,K,j,pt,It,O,J,st,ct,bt,wt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),H===null){let V="webgl2";if(H=hn(V,R),H===null)throw hn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(R){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Xt("WebGLRenderer: "+R.message),R}function qt(){fe=new Ib(H),fe.init(),ct=new dS(H,fe),Le=new yb(H,fe,t,ct),ut=new uS(H,fe),Le.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),P=H.createFramebuffer(),D=H.createFramebuffer(),N=H.createFramebuffer(),en=new Db(H),Wt=new KM,Kt=new fS(H,fe,ut,Wt,Le,ct,en),L=new Pb(M),C=new Nv(H),bt=new vb(H,C),X=new Lb(H,C,en,bt),it=new Fb(H,X,C,bt,en),O=new Ub(H,Le,Kt),j=new bb(Wt),Q=new JM(M,L,fe,Le,bt,j),ft=new xS(M,Wt),gt=new QM,K=new rS(fe),It=new xb(M,L,ut,it,m,l),pt=new hS(M,it,Le),wt=new vS(H,en,Le,ut),J=new _b(H,fe,en),st=new Nb(H,fe,en),en.programs=Q.programs,M.capabilities=Le,M.extensions=fe,M.properties=Wt,M.renderLists=gt,M.shadowMap=pt,M.state=ut,M.info=en}y!==ai&&(S=new Bb(y,e.width,e.height,a,s,r));let rt=new od(M,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(R){R===void 0||R===yt||(yt=R,this.setSize(Rt,Ot,!1))},this.getSize=function(R){return R.set(Rt,Ot)},this.setSize=function(R,V,$=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=R,Ot=V,e.width=Math.floor(R*yt),e.height=Math.floor(V*yt),$===!0&&(e.style.width=R+"px",e.style.height=V+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(Rt*yt,Ot*yt).floor()},this.setDrawingBufferSize=function(R,V,$){Rt=R,Ot=V,yt=$,e.width=Math.floor(R*$),e.height=Math.floor(V*$),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(y===ai){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(tt)},this.getViewport=function(R){return R.copy(Ht)},this.setViewport=function(R,V,$,q){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,V,$,q),ut.viewport(tt.copy(Ht).multiplyScalar(be()).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,V,$,q){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,V,$,q),ut.scissor(lt.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(R){ut.setScissorTest(ve=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){Ie=R},this.getClearColor=function(R){return R.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,$=!0){let q=0;if(R){let Y=!1;if(G!==null){let xt=G.texture.format;Y=g.has(xt)}if(Y){let xt=G.texture.type,Lt=x.has(xt),vt=It.getClearColor(),Ct=It.getClearAlpha(),Gt=vt.r,Zt=vt.g,ge=vt.b;Lt?(w[0]=Gt,w[1]=Zt,w[2]=ge,w[3]=Ct,H.clearBufferuiv(H.COLOR,0,w)):(E[0]=Gt,E[1]=Zt,E[2]=ge,E[3]=Ct,H.clearBufferiv(H.COLOR,0,E))}else q|=H.COLOR_BUFFER_BIT}V&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),S!==null&&S.dispose(),It.dispose(),gt.dispose(),K.dispose(),Kt.dispose(),Wt.dispose(),L.dispose(),it.dispose(),X.dispose(),bt.dispose(),wt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",rm),rt.removeEventListener("sessionend",om),hr.stop()};function se(R){R.preventDefault(),Hf("WebGLRenderer: Context Lost."),A=!0}function Ft(){Hf("WebGLRenderer: Context Restored."),A=!1;let R=en.autoReset,V=pt.enabled,$=pt.autoUpdate,q=pt.needsUpdate,Y=pt.type;qt(),en.autoReset=R,pt.enabled=V,pt.autoUpdate=$,pt.needsUpdate=q,pt.type=Y}function Tt(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let V=R.target;V.removeEventListener("dispose",oe),un(V)}function un(R){Ci(R),Wt.remove(R)}function Ci(R){let V=Wt.get(R).programs;V!==void 0&&(V.forEach(function($){Q.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,$,q,Y,xt){V===null&&(V=ue);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,vt=x1(R,V,$,q,Y);ut.setMaterial(q,Lt);let Ct=$.index,Gt=1;if(q.wireframe===!0){if(Ct=X.getWireframeAttribute($),Ct===void 0)return;Gt=2}let Zt=$.drawRange,ge=$.attributes.position,Ut=Zt.start*Gt,de=(Zt.start+Zt.count)*Gt;xt!==null&&(Ut=Math.max(Ut,xt.start*Gt),de=Math.min(de,(xt.start+xt.count)*Gt)),Ct!==null?(Ut=Math.max(Ut,0),de=Math.min(de,Ct.count)):ge!=null&&(Ut=Math.max(Ut,0),de=Math.min(de,ge.count));let nn=de-Ut;if(nn<0||nn===1/0)return;bt.setup(Y,q,vt,$,Ct);let ze,Ne=J;if(Ct!==null&&(ze=C.get(Ct),Ne=st,Ne.setIndex(ze)),Y.isMesh)q.wireframe===!0?(ut.setLineWidth(q.wireframeLinewidth*be()),Ne.setMode(H.LINES)):Ne.setMode(H.TRIANGLES);else if(Y.isLine){let Ln=q.linewidth;Ln===void 0&&(Ln=1),ut.setLineWidth(Ln*be()),Y.isLineSegments?Ne.setMode(H.LINES):Y.isLineLoop?Ne.setMode(H.LINE_LOOP):Ne.setMode(H.LINE_STRIP)}else Y.isPoints?Ne.setMode(H.POINTS):Y.isSprite&&Ne.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ln=Y._multiDrawStarts,Nt=Y._multiDrawCounts,Hn=Y._multiDrawCount,we=Ct?C.get(Ct).bytesPerElement:1,ur=Wt.get(q).currentProgram.getUniforms();for(let Nn=0;Nn<Hn;Nn++)ur.setValue(H,"_gl_DrawID",Nn),Ne.render(Ln[Nn]/we,Nt[Nn])}else if(Y.isInstancedMesh)Ne.renderInstances(Ut,nn,Y.count);else if($.isInstancedBufferGeometry){let Ln=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,Ln);Ne.renderInstances(Ut,nn,Nt)}else Ne.render(Ut,nn)};function sm(R,V,$,q){I!==null&&R.isNodeMaterial&&I.setObject(q,R),ht===!0&&j.setState(R,$,!1),R.transparent===!0&&R.side===Xn&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,qo(R,V,q),R.side=Ys,R.needsUpdate=!0,qo(R,V,q),R.side=Xn):qo(R,V,q)}this.compile=function(R,V,$=null){$===null&&($=R),I!==null&&I.renderStart(R,V,$),_=K.get($),_.init(V),v.push(_),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),R!==$&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),Pt=this.localClippingEnabled,ht=j.init(this.clippingPlanes,Pt),ht===!0&&j.setGlobalState(this.clippingPlanes,V),I!==null&&pt.render(_.state.shadowsArray,$,V);let q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let vt=xt[Lt];sm(vt,$,V,Y),q.add(vt)}else sm(xt,$,V,Y),q.add(xt)}),_=v.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(R,V,$=null){let q=this.compile(R,V,$);return new Promise(Y=>{function xt(){if(q.forEach(function(Lt){let Ct=Wt.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&q.delete(Lt)}),q.size===0){Y(R);return}setTimeout(xt,10)}fe.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Pu=null;function m1(R){Pu&&Pu(R)}function rm(){hr.stop()}function om(){hr.start()}let hr=new ig;hr.setAnimationLoop(m1),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(R){Pu=R,rt.setAnimationLoop(R),R===null?hr.stop():hr.start()},rt.addEventListener("sessionstart",rm),rt.addEventListener("sessionend",om),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(R,V);let $=rt.enabled===!0&&rt.isPresenting===!0,q=S!==null&&(G===null||$)&&S.begin(M,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(V),V=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,G),_=K.get(R,v.length),_.init(V),_.state.textureUnits=Kt.getTextureUnits(),v.push(_),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?dt.setFromArrayCamera(V):et.setFromProjectionMatrix(_t,pi,V.reversedDepth),Pt=this.localClippingEnabled,ht=j.init(this.clippingPlanes,Pt),T=gt.get(R,d.length),T.init(),d.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=M.xr.getDepthSensingMesh();Lt!==null&&Iu(Lt,V,-1/0,M.sortObjects)}Iu(R,V,0,M.sortObjects),T.finish(),I!==null&&I.updateLights(_.state.lightsArray),M.sortObjects===!0&&T.sort(zt,Ie),me=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,me&&It.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ht===!0&&j.beginShadows();let Y=_.state.shadowsArray;if(pt.render(Y,R,V),ht===!0&&j.endShadows(),(q&&S.hasRenderPass())===!1){let Lt=T.opaque,vt=T.transmissive;if(_.setupLights(),V.isArrayCamera){let Ct=V.cameras;if(vt.length>0)for(let Gt=0,Zt=Ct.length;Gt<Zt;Gt++){let ge=Ct[Gt];lm(Lt,vt,R,ge)}me&&It.render(R);for(let Gt=0,Zt=Ct.length;Gt<Zt;Gt++){let ge=Ct[Gt];am(T,R,ge,ge.viewport)}}else vt.length>0&&lm(Lt,vt,R,V),me&&It.render(R),am(T,R,V)}G!==null&&F===0&&(Kt.updateMultisampleRenderTarget(G),Kt.updateRenderTargetMipmap(G)),q&&S.end(M),R.isScene===!0&&R.onAfterRender(M,R,V),bt.resetDefaultState(),z=-1,W=null,v.pop(),v.length>0?(_=v[v.length-1],Kt.setTextureUnits(_.state.textureUnits),ht===!0&&j.setGlobalState(M.clippingPlanes,_.state.camera)):_=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,I!==null&&I.renderEnd()};function Iu(R,V,$,q){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let Lt=V.isArrayCamera?dt:et;if(!R.frustumCulled||R.intersectsFrustum(Lt)){q&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);let vt=it.update(R),Ct=R.material;Ct.visible&&T.push(R,vt,Ct,$,Bt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Lt=V.isArrayCamera?dt:et;if(!R.frustumCulled||R.intersectsFrustum(Lt)){let vt=it.update(R),Ct=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Bt.copy(vt.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(Ct)){let Gt=vt.groups;for(let Zt=0,ge=Gt.length;Zt<ge;Zt++){let Ut=Gt[Zt],de=Ct[Ut.materialIndex];de&&de.visible&&T.push(R,vt,de,$,Bt.z,Ut,V)}}else Ct.visible&&T.push(R,vt,Ct,$,Bt.z,null,V)}}}let xt=R.children;for(let Lt=0,vt=xt.length;Lt<vt;Lt++)Iu(xt[Lt],V,$,q)}function am(R,V,$,q){let{opaque:Y,transmissive:xt,transparent:Lt}=R;_.setupLightsView($),ht===!0&&j.setGlobalState(M.clippingPlanes,$),q&&ut.viewport(tt.copy(q)),Y.length>0&&Rl(Y,V,$),xt.length>0&&Rl(xt,V,$),Lt.length>0&&Rl(Lt,V,$),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function lm(R,V,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[q.id]===void 0){let Ut=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[q.id]=new On(1,1,{generateMipmaps:!0,type:Ut?Fi:ai,minFilter:Ms,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let xt=_.state.transmissionRenderTarget[q.id],Lt=q.viewport||tt;xt.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);let vt=M.getRenderTarget(),Ct=M.getActiveCubeFace(),Gt=M.getActiveMipmapLevel();M.setRenderTarget(xt),M.getClearColor(Z),mt=M.getClearAlpha(),mt<1&&M.setClearColor(16777215,.5),M.clear(),me&&It.render($);let Zt=M.toneMapping;M.toneMapping=es;let ge=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),_.setupLightsView(q),ht===!0&&j.setGlobalState(M.clippingPlanes,q),Rl(R,$,q),Kt.updateMultisampleRenderTarget(xt),Kt.updateRenderTargetMipmap(xt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let de=0,nn=V.length;de<nn;de++){let ze=V[de],{object:Ne,geometry:Ln,material:Nt,group:Hn}=ze;if(Nt.side===Xn&&Ne.layers.test(q.layers)){let we=Nt.side;Nt.side=wn,Nt.needsUpdate=!0,cm(Ne,$,q,Ln,Nt,Hn),Nt.side=we,Nt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Kt.updateMultisampleRenderTarget(xt),Kt.updateRenderTargetMipmap(xt))}M.setRenderTarget(vt,Ct,Gt),M.setClearColor(Z,mt),ge!==void 0&&(q.viewport=ge),M.toneMapping=Zt}function Rl(R,V,$){let q=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,xt=R.length;Y<xt;Y++){let Lt=R[Y],{object:vt,geometry:Ct,group:Gt}=Lt,Zt=Lt.material;Zt.allowOverride===!0&&q!==null&&(Zt=q),vt.layers.test($.layers)&&cm(vt,V,$,Ct,Zt,Gt)}}function cm(R,V,$,q,Y,xt){I!==null&&Y.isNodeMaterial&&I.setObject(R,Y),R.onBeforeRender(M,V,$,q,Y,xt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(M,V,$,q,R,xt),Y.transparent===!0&&Y.side===Xn&&Y.forceSinglePass===!1?(Y.side=wn,Y.needsUpdate=!0,M.renderBufferDirect($,V,q,Y,R,xt),Y.side=Ys,Y.needsUpdate=!0,M.renderBufferDirect($,V,q,Y,R,xt),Y.side=Xn):M.renderBufferDirect($,V,q,Y,R,xt),R.onAfterRender(M,V,$,q,Y,xt)}function hm(R){let V=0;for(let $ of R)$.texture!==null&&V++;return V}function qo(R,V,$){V.isScene!==!0&&(V=ue);let q=Wt.get(R),Y=_.state.lights,xt=_.state.shadowsArray,Lt=Y.state.version,vt=Q.getParameters(R,Y.state,xt,V,$,_.state.lightProbeGridArray),Ct=Q.getProgramCacheKey(vt),Gt=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,q.fog=V.fog;let Zt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,Zt),q.envMapRotation=q.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",oe),Gt=new Map,q.programs=Gt,q.programVariants=new Map);let ge=Gt.get(Ct);if(ge!==void 0){if(q.currentProgram===ge&&q.lightsStateVersion===Lt)return fm(R,vt),ge}else vt.uniforms=Q.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,$,vt),R.onBeforeCompile(vt,M),ge=Q.acquireProgram(vt,Ct),Gt.set(Ct,ge),q.uniforms=vt.uniforms;let Ut=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=j.uniform),fm(R,vt),q.needsLights=_1(R),q.lightsStateVersion=Lt,q.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=hm(_.state.lightProbeGridArray),q.currentProgram=ge,q.uniformsList=null,ge}function g1(R,V,$,q,Y){let xt=Wt.get(R),Lt=xt.currentProgram.id+","+q+","+Y,vt=xt.programVariants.get(Lt);return vt===void 0?(vt=qo(R,V,$),xt.programVariants.set(Lt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=Y),vt}function um(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=yo.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function fm(R,V){let $=Wt.get(R);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function x1(R,V,$,q,Y){V.isScene!==!0&&(V=ue),Kt.resetTextureUnits();let xt=V.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?V.environment:null,vt=G===null?M.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xe.workingColorSpace,Ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Gt=L.get(q.envMap||Lt,Ct),Zt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ge=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,nn=!!$.morphAttributes.color,ze=es;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ze=M.toneMapping);let Ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ln=Ne!==void 0?Ne.length:0,Nt=Wt.get(q),Hn=_.state.lights;if(ht===!0&&(Pt===!0||R!==W)){let Xe=R===W&&q.id===z;j.setState(q,R,Xe)}let we=!1,ur=!1;q.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Hn.state.version||Y.isBatchedMesh&&Nt.batching===!1||!Y.isBatchedMesh&&Nt.batching===!0||Y.isBatchedMesh&&Nt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Nt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Nt.instancing===!1||!Y.isInstancedMesh&&Nt.instancing===!0||Y.isSkinnedMesh&&Nt.skinning===!1||!Y.isSkinnedMesh&&Nt.skinning===!0||Y.isInstancedMesh&&Nt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Nt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Nt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Nt.instancingMorph===!1&&Y.morphTexture!==null||Nt.envMap!==Gt||q.fog===!0&&Nt.fog!==xt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==j.numPlanes||Nt.numIntersection!==j.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==ge||Nt.morphTargets!==Ut||Nt.morphNormals!==de||Nt.morphColors!==nn||Nt.morphTargetsCount!==Ln||Nt.numLightProbeGrids!==hm(_.state.lightProbeGridArray)?we=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==ze)&&(ur=!0):(we=!0,Nt.__version=q.version);let Nn=Nt.currentProgram;(we===!0||ur===!0)&&(Nn=ur===!0?g1(q,V,Y,vt,ze):qo(q,V,Y),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Nn,Nt));let Pl=!1,Os=!1,fr=!1,_e=Nn.getUniforms(),xn=Nt.uniforms;if(ut.useProgram(Nn.program)&&(Pl=!0,Os=!0,fr=!0),q.id!==z&&(z=q.id,Os=!0),Pl||W!==R){ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(H,"projectionMatrix",R.projectionMatrix),_e.setValue(H,"viewMatrix",R.matrixWorldInverse);let pn=_e.map.cameraPosition;pn!==void 0&&pn.setValue(H,ee.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&_e.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,Os=!0,fr=!0)}if(Nt.needsLights&&(Hn.state.sunShadowMap.length>0&&_e.setValue(H,"sunShadowMap",Hn.state.sunShadowMap,Kt),Hn.state.directionalShadowMap.length>0&&_e.setValue(H,"directionalShadowMap",Hn.state.directionalShadowMap,Kt),Hn.state.spotShadowMap.length>0&&_e.setValue(H,"spotShadowMap",Hn.state.spotShadowMap,Kt),Hn.state.pointShadowMap.length>0&&_e.setValue(H,"pointShadowMap",Hn.state.pointShadowMap,Kt)),Y.isSkinnedMesh){_e.setOptional(H,Y,"bindMatrix"),_e.setOptional(H,Y,"bindMatrixInverse");let Xe=Y.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),_e.setValue(H,"boneTexture",Xe.boneTexture,Kt))}Y.isBatchedMesh&&(_e.setOptional(H,Y,"batchingTexture"),_e.setValue(H,"batchingTexture",Y._matricesTexture,Kt),_e.setOptional(H,Y,"batchingIdTexture"),_e.setValue(H,"batchingIdTexture",Y._indirectTexture,Kt),_e.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_e.setValue(H,"batchingColorTexture",Y._colorsTexture,Kt));let Ri=$.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&O.update(Y,$,Nn),(Os||Nt.receiveShadow!==Y.receiveShadow)&&(Nt.receiveShadow=Y.receiveShadow,_e.setValue(H,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&V.environment!==null&&(xn.envMapIntensity.value=V.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=yS()),Os){if(_e.setValue(H,"toneMappingExposure",M.toneMappingExposure),Nt.needsLights&&v1(xn,fr),xt&&q.fog===!0&&ft.refreshFogUniforms(xn,xt),ft.refreshMaterialUniforms(xn,q,yt,Ot,_.state.transmissionRenderTarget[R.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Xe=b,pn=0;for(let Yi of _.state.lightProbeGridArray)Yi.texture!==null&&(Xe.textures[pn]=Yi.texture,Xe.min[pn]=Yi.boundingBox.min,Xe.max[pn]=Yi.boundingBox.max,Xe.resolution[pn]=Yi.resolution,Xe.intensity[pn]=Yi.intensity,pn++);for(let Yi in Xe)Xe[Yi].length=pn;xn.probesSH.value=Xe.textures,xn.probesMin.value=Xe.min,xn.probesMax.value=Xe.max,xn.probesResolution.value=Xe.resolution,xn.probesIntensity.value=Xe.intensity}yo.upload(H,um(Nt),xn,Kt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(yo.upload(H,um(Nt),xn,Kt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(H,"center",Y.center),_e.setValue(H,"modelViewMatrix",Y.modelViewMatrix),_e.setValue(H,"normalMatrix",Y.normalMatrix),_e.setValue(H,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Xe=q.uniformsGroups;for(let pn=0,Yi=Xe.length;pn<Yi;pn++){let pm=Xe[pn];wt.update(pm,Nn),wt.bind(pm,Nn)}}return Nn}function v1(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function _1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,V,$){let q=Wt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Wt.get(R.texture).__webglTexture=V,Wt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let $=Wt.get(R);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,$=0){G=R,B=V,F=$;let q=null,Y=!1,xt=!1;if(R){let vt=Wt.get(R);if(vt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(H.FRAMEBUFFER,vt.__webglFramebuffer),tt.copy(R.viewport),lt.copy(R.scissor),St=R.scissorTest,ut.viewport(tt),ut.scissor(lt),ut.setScissorTest(St),z=-1;return}else if(vt.__webglFramebuffer===void 0)Kt.setupRenderTarget(R);else if(vt.__hasExternalTextures)Kt.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(vt.__boundDepthTexture!==Zt){if(Zt!==null&&Wt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(R)}}let Ct=R.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(xt=!0);let Gt=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[V])?q=Gt[V][$]:q=Gt[V],Y=!0):R.samples>0&&Kt.useMultisampledRTT(R)===!1?q=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[$]:q=Gt,tt.copy(R.viewport),lt.copy(R.scissor),St=R.scissorTest}else tt.copy(Ht).multiplyScalar(yt).round(),lt.copy(le).multiplyScalar(yt).round(),St=ve;if($!==0&&(q=P),ut.bindFramebuffer(H.FRAMEBUFFER,q)&&ut.drawBuffers(R,q),ut.viewport(tt),ut.scissor(lt),ut.setScissorTest(St),Y){let vt=Wt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,vt.__webglTexture,$)}else if(xt){let vt=V;for(let Ct=0;Ct<R.textures.length;Ct++){let Gt=Wt.get(R.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,Gt.__webglTexture,$,vt)}}else if(R!==null&&$!==0){let vt=Wt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,$)}z=-1};function dm(R){let V=Wt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Le.textureFormatReadable(R.format),V.__typeReadable=Le.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,$,q,Y,xt,Lt,vt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Gt=ut.getBoundFramebuffer(H.READ_FRAMEBUFFER);ut.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);try{let Zt=R.textures[vt],ge=Zt.format,Ut=Zt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+vt);let de=dm(Zt);if(de.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-q&&$>=0&&$<=R.height-Y&&H.readPixels(V,$,q,Y,ct.convert(ge),ct.convert(Ut),xt)}finally{ut.bindFramebuffer(H.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,V,$,q,Y,xt,Lt,vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(V>=0&&V<=R.width-q&&$>=0&&$<=R.height-Y){let Gt=ut.getBoundFramebuffer(H.READ_FRAMEBUFFER);ut.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);let Zt=R.textures[vt],ge=Zt.format,Ut=Zt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+vt);let de=dm(Zt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nn),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels(V,$,q,Y,ct.convert(ge),ct.convert(Ut),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(H.READ_FRAMEBUFFER,Gt);let ze=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await A0(H,ze,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(nn),H.deleteSync(ze),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(R.image.width*q),xt=Math.floor(R.image.height*q),Lt=V!==null?V.x:0,vt=V!==null?V.y:0;Kt.setTexture2D(R,0),ut.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,Lt,vt,Y,xt),ut.unbindTexture()},this.copyTextureToTexture=function(R,V,$=null,q=null,Y=0,xt=0){let Lt,vt,Ct,Gt,Zt,ge,Ut,de,nn,ze=R.isCompressedTexture?R.mipmaps[xt]:R.image;if($!==null)Lt=$.max.x-$.min.x,vt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,Gt=$.min.x,Zt=$.min.y,ge=$.isBox3?$.min.z:0;else{let _e=Math.pow(2,-Y);Lt=Math.floor(R.width*_e),vt=Math.floor(R.height*_e),R.isDataArrayTexture?Ct=ze.depth:R.isData3DTexture?Ct=Math.floor(ze.depth*_e):Ct=1,Gt=0,Zt=0,ge=0}q!==null?(Ut=q.x,de=q.y,nn=q.z):(Ut=0,de=0,nn=0);let Ne=ct.convert(V.format),Ln=ct.convert(V.type),Nt;V.isData3DTexture?(Kt.setTexture3D(V,0),Nt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Kt.setTexture2DArray(V,0),Nt=H.TEXTURE_2D_ARRAY):(Kt.setTexture2D(V,0),Nt=H.TEXTURE_2D),ut.activeTexture(H.TEXTURE0),ut.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),ut.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ut.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Hn=ut.getParameter(H.UNPACK_ROW_LENGTH),we=ut.getParameter(H.UNPACK_IMAGE_HEIGHT),ur=ut.getParameter(H.UNPACK_SKIP_PIXELS),Nn=ut.getParameter(H.UNPACK_SKIP_ROWS),Pl=ut.getParameter(H.UNPACK_SKIP_IMAGES);ut.pixelStorei(H.UNPACK_ROW_LENGTH,ze.width),ut.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze.height),ut.pixelStorei(H.UNPACK_SKIP_PIXELS,Gt),ut.pixelStorei(H.UNPACK_SKIP_ROWS,Zt),ut.pixelStorei(H.UNPACK_SKIP_IMAGES,ge);let Os=R.isDataArrayTexture||R.isData3DTexture,fr=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let _e=Wt.get(R),xn=Wt.get(V),Ri=Wt.get(_e.__renderTarget),Xe=Wt.get(xn.__renderTarget);ut.bindFramebuffer(H.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let pn=0;pn<Ct;pn++)Os&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,Y,ge+pn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.get(V).__webglTexture,xt,nn+pn)),H.blitFramebuffer(Gt,Zt,Gt+Lt,Zt+vt,Ut,de,Ut+Lt,de+vt,H.DEPTH_BUFFER_BIT,H.NEAREST);ut.bindFramebuffer(H.READ_FRAMEBUFFER,null),ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Wt.has(R)){let _e=Wt.get(R),xn=Wt.get(V);ut.bindFramebuffer(H.READ_FRAMEBUFFER,D),ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let Ri=0;Ri<Ct;Ri++)Os?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.__webglTexture,Y,ge+Ri):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_e.__webglTexture,Y),fr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xn.__webglTexture,xt,nn+Ri):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xn.__webglTexture,xt),Y!==0?H.blitFramebuffer(Gt,Zt,Gt+Lt,Zt+vt,Ut,de,Ut+Lt,de+vt,H.COLOR_BUFFER_BIT,H.NEAREST):fr?H.copyTexSubImage3D(Nt,xt,Ut,de,nn+Ri,Gt,Zt,Lt,vt):H.copyTexSubImage2D(Nt,xt,Ut,de,Gt,Zt,Lt,vt);ut.bindFramebuffer(H.READ_FRAMEBUFFER,null),ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fr?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Nt,xt,Ut,de,nn,Lt,vt,Ct,Ne,Ln,ze.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Nt,xt,Ut,de,nn,ze.width,ze.height,Ct,Ne,ze.data):H.texSubImage3D(Nt,xt,Ut,de,nn,Lt,vt,Ct,Ne,Ln,ze):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,xt,Ut,de,Lt,vt,Ne,Ln,ze.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,xt,Ut,de,ze.width,ze.height,Ne,ze.data):H.texSubImage2D(H.TEXTURE_2D,xt,Ut,de,Lt,vt,Ne,Ln,ze);ut.pixelStorei(H.UNPACK_ROW_LENGTH,Hn),ut.pixelStorei(H.UNPACK_IMAGE_HEIGHT,we),ut.pixelStorei(H.UNPACK_SKIP_PIXELS,ur),ut.pixelStorei(H.UNPACK_SKIP_ROWS,Nn),ut.pixelStorei(H.UNPACK_SKIP_IMAGES,Pl),xt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Nt),ut.unbindTexture()},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&Kt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Kt.setTextureCube(R,0):R.isData3DTexture?Kt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Kt.setTexture2DArray(R,0):Kt.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){B=0,F=0,G=null,ut.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var pg=[[52.37667,4.89757,"Haringpakkerssteeg","","\u201CHerring Packers\u2019 Alley\u201D, about 3.5 m wide. The walls here are real photographs, taken by the city\u2019s survey car in January 2019."],[52.3789,4.9003,"Amsterdam Centraal","1889","Pierre Cuypers\u2019 neo-Renaissance station, built on artificial islands and thousands of timber piles."],[52.3764,4.901,"Basilica of St Nicholas","1887","The main Catholic church of the old centre, dedicated to the patron saint of sailors and of Amsterdam."],[52.3761,4.9028,"Schreierstoren","c. 1487","A surviving tower of the medieval city wall. Henry Hudson sailed from here in 1609."],[52.3743,4.8982,"Oude Kerk","1306","Amsterdam\u2019s oldest building. Rembrandt\u2019s wife Saskia is buried inside."],[52.3727,4.9004,"De Waag","1488","Once a city gate, later a weigh house. Rembrandt\u2019s Anatomy Lesson of Dr Tulp was commissioned by the surgeons\u2019 guild that met here."],[52.3732,4.8914,"Royal Palace","1655","Jacob van Campen\u2019s town hall for the richest city in Europe. It stands on 13,659 wooden piles."],[52.374,4.8916,"Nieuwe Kerk","15th century","The \u201Cnew\u201D church, only about 600 years old. Dutch monarchs are inaugurated here."],[52.3728,4.8937,"National Monument","1956","A 22 m pillar by J.J.P. Oud, the focus of Remembrance Day on 4 May."],[52.3751,4.8964,"Beurs van Berlage","1903","H.P. Berlage\u2019s plain brick stock exchange, a starting point for modern Dutch architecture."],[52.3745,4.884,"Westerkerk","1631","Hendrick de Keyser\u2019s church has the tallest church tower in Amsterdam, about 87 m. Rembrandt was buried here in 1669."],[52.3752,4.884,"Anne Frank House","1635","Anne Frank and seven others hid in the back annexe from 1942 until 1944. It has been a museum since 1960."],[52.3795,4.8862,"Noorderkerk","1623","Built for the Jordaan\u2019s working families on a Greek-cross plan, so everyone sat close to the pulpit."],[52.378,4.8936,"Ronde Lutherse Kerk","1671","A round Lutheran church with a copper dome, now used as a concert and event space."],[52.3735,4.89,"Magna Plaza","1899","The former main post office, so ornate that locals mocked its style as \u201Cpost-office Gothic\u201D."],[52.3694,4.89,"Begijnhof","14th century","A hidden courtyard of almshouses. One of the city\u2019s two surviving wooden-fronted houses is here."],[52.3669,4.8932,"Munttoren","1620","The remains of a medieval gate, topped with a spire by Hendrick de Keyser. Coins were minted here in the 1670s."],[52.3668,4.8914,"Bloemenmarkt","1862","The flower market on the Singel, on what were originally flower sellers\u2019 barges."],[52.3663,4.8947,"Tuschinski Theatre","1921","A wildly decorated Art Deco cinema created by Abraham Tuschinski."],[52.366,4.8966,"Rembrandtplein","","Formerly the butter market. The Rembrandt statue is the oldest standing statue in the city."],[52.3694,4.9012,"Rembrandt House","1606","Rembrandt lived and worked here from 1639 until his bankruptcy forced him out in 1658."],[52.37,4.9004,"Zuiderkerk","1611","The first church in Amsterdam built specifically for Protestant worship."],[52.3721,4.9049,"Montelbaanstoren","1516","A defensive tower on the Oudeschans that Rembrandt sketched. Its decorative top was added in 1606."],[52.3675,4.9013,"Stopera","1986","City hall and opera house in one building, fiercely protested when it was planned."],[52.3672,4.9055,"Portuguese Synagogue","1675","Still lit by candles in its huge brass chandeliers. It has no electric lighting in the main hall."],[52.3653,4.9024,"Amstelhof","1683","Built as a home for elderly women, and a museum since 2009."],[52.3636,4.9024,"Magere Brug","1934","The \u201CSkinny Bridge\u201D, a wooden drawbridge. There has been a bridge on this spot since the 17th century."],[52.3624,4.904,"Royal Theatre Carr\xE9","1887","Built as a permanent home for Oscar Carr\xE9\u2019s circus."],[52.36,4.8852,"Rijksmuseum","1885","The national museum, also by Pierre Cuypers. Home of The Night Watch."],[52.3584,4.8811,"Van Gogh Museum","1973","The world\u2019s largest Van Gogh collection, in a building designed by Gerrit Rietveld."],[52.358,4.8798,"Stedelijk Museum","1895","Modern art and design. The white 2012 extension is nicknamed \u201Cthe bathtub\u201D."],[52.3563,4.8791,"Concertgebouw","1888","Its Main Hall is famed for having some of the finest acoustics in the world."],[52.358,4.8686,"Vondelpark","1865","The city\u2019s best-known park, named after the poet Joost van den Vondel."],[52.3642,4.8823,"Leidseplein theatre","1894","The city theatre, now ITA, on the square where the road from Leiden arrived."],[52.3622,4.8839,"Paradiso","1968","A former church turned legendary music venue."],[52.3738,4.9123,"NEMO Science Museum","1997","Renzo Piano\u2019s green ship\u2019s bow rises above the road tunnel under the IJ. The roof is a public square."],[52.3717,4.9149,"National Maritime Museum","1656","The former naval storehouse of the Admiralty of Amsterdam."],[52.3754,4.9042,"Scheepvaarthuis","1916","Built for shipping companies, and the first great building of the Amsterdam School. Now a hotel."],[52.3843,4.9012,"EYE Filmmuseum","2012","The angular white film museum across the IJ, by Delugan Meissl."],[52.3838,4.902,"A\u2019DAM Toren","1971","Shell\u2019s former office tower. Today it has a swing over the edge of the roof."],[52.3781,4.9133,"Muziekgebouw","2005","A glass concert hall for contemporary music on the edge of the IJ."],[52.366,4.9165,"Artis","1838","The oldest zoo in the Netherlands."],[52.3667,4.9264,"De Gooyer windmill","1725","One of the tallest wooden windmills in the country. There is a brewery next door."],[52.3847,4.8829,"Haarlemmerpoort","1840","A neoclassical city gate, built for the entry of King Willem II."]];var mg=`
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
vec3 fogit(vec3 c,vec3 w){float d=distance(w,uEye);float f=1.-exp(-pow(d*uFog,1.6));vec3 v=normalize(w-uEye);v.y=max(v.y,.0);return mix(c,mix(uHor,skyc(normalize(v+vec3(0,.02,0))),.35),f);}
vec3 shade(vec3 alb,vec3 n,vec3 w,float ao,float lamp){float d=max(dot(n,uSun),0.)*step(0.,uSun.y);float sh=d>0.?shadow(w,n):0.;
 vec3 amb=uAmb*(.62+.38*n.y)*ao; vec3 bounce=uSunCol*.10*ao*(1.-uNight)*max(uSun.y,0.);
 return alb*(uSunCol*d*sh+amb+bounce+vec3(1.,.62,.28)*lamp*uNight*.95);}
vec3 tone(vec3 c){c=max(c,0.)*.58;c=c*(2.2*c+.05)/(c*(2.1*c+.55)+.12);return pow(clamp(c,0.,1.),vec3(1./2.2));}
void clipit(vec3 w){if(uClipOn>.5&&w.y<uClip)discard;}
`,gg="vec4 pk(float d){vec4 e=vec4(1.,255.,65025.,16581375.)*d;e=fract(e);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);return e;}",xg=`
attribute vec4 aP;attribute vec4 aU;attribute vec4 aM;varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;
void main(){vH=aM.zw;vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vU=aU*.01;vU.z-=5.;vK=vec3(aP.w,aM.xy);gl_Position=projectionMatrix*viewMatrix*w;}`,vg=`
varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;uniform sampler2D tShop;uniform float uPh;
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
 float kind=floor(vK.x+.5);if(kind>39.5){if(uPh>.5)discard;kind-=40.;}else if(kind>24.5&&uPh<.5)discard;
 float seed=floor(vK.y+.5),era=1500.+vK.z*2.;vec2 L2=lightAt(vW+n*1.2);
 float ao=mix(L2.r,1.,clamp(vU.z/20.,0.,1.));float lamp=L2.g*exp(-max(vU.z-3.5,0.)*.28);
 if(uPh>.5&&vW.y<13.3&&kind!=2.&&kind!=3.){vec2 aq=vW.xz-ALA;float as=dot(aq,ALU),at=dot(aq,vec2(-ALU.y,ALU.x));if(as>8.1&&as<58.&&abs(at)<(at<0.?ALT.x:ALT.y))discard;}if(kind>4.5&&kind<5.5)kind=1.;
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
  else if(kind>24.5){vec3 t=texture2D(tShop,vec2(vU.x,vU.z)/512.).rgb;alb=pow(t,vec3(2.2))*.92;float wm=clamp((t.r-t.b)*2.4,0.,1.);em+=uNight*alb*vec3(1.1,.86,.60)*(.22+1.9*wm);gl=(1.-smoothstep(.12,.3,dot(t,vec3(.33))))*.35;}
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
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,_g=`
attribute vec4 aP;varying vec3 vW;varying float vC;varying vec4 vS;uniform mat4 uRefM;
void main(){vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vC=aP.w;vS=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,yg=`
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
 gl_FragColor=vec4(tone(fogit(shade(alb,n,vW,ao,lamp),vW)),alp);}`,Fh=`
attribute vec4 aI;attribute vec4 aJ;attribute vec3 color;varying vec3 vW,vN,vCo;varying float vG;uniform float uTime,uSway;uniform vec2 uHide;uniform float uZ;
void main(){float a=aJ.x;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));vec3 p=position*vec3(aJ.y,aJ.z,mix(aJ.y,aI.w,uZ));vec3 n=normal;p.xz=R*p.xz;n.xz=R*n.xz;
 vec3 w=aI.xyz+p;w.xz+=uSway*vec2(sin(uTime*1.1+aI.x+p.y*.3),cos(uTime*.9+aI.z))*.045*max(p.y-2.,0.)*.35;
 if(uHide.y>0.){float d=distance(aI.xz,cameraPosition.xz);if(d<uHide.x||d>uHide.y)w=vec3(0,-999.,0);}
 vW=w;vN=n;vCo=color;vG=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,ad=`
varying vec3 vW,vN,vCo;varying float vG;uniform float uKind;
void main(){clipit(vW);vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L2=lightAt(vW);vec3 a=vCo;float ao=mix(L2.r,1.,.55),lamp=L2.g;vec3 em=vec3(0.);
 if(uKind<.5){ /*tree*/ if(vCo.g>vCo.r*1.05){float t=floor(vG*4.);a*=.72*(t<1.?vec3(.95,1.,.75):t<2.?vec3(1.2,1.12,.7):t<3.?vec3(1.05,1.05,1.05):vec3(.85,.95,.8));float px=length(fwidth(vW));vec3 b3=pow(abs(n),vec3(3.));b3/=b3.x+b3.y+b3.z;float q=dot(b3,vec3(ns(vW.yz*4.3),ns(vW.xz*4.3),ns(vW.xy*4.3)))*.55+dot(b3,vec3(ns(vW.yz*11.),ns(vW.xz*11.),ns(vW.xy*11.)))*.45;a*=mix(1.,.45+1.1*q,1.-smoothstep(.05,.5,px));n=normalize(n+vec3(q-.5,.25,.5-q)*.9);}lamp*=exp(-max(vW.y-5.,0.)*.3);}
 else if(uKind<1.5){vec3 t=vG<.25?vec3(.10,.16,.22):vG<.5?vec3(.25,.08,.06):vG<.75?vec3(.09,.17,.11):vec3(.16,.15,.14);if(vCo.r>.95){a=t;}if(vCo.g>.95){float q=fract(vG*7.31);a=q<.22?vec3(.52,.50,.44):q<.4?vec3(.20,.24,.20):q<.55?vec3(.36,.24,.15):q<.7?vec3(.16,.21,.29):q<.85?vec3(.33,.13,.10):vec3(.40,.40,.38);}if(vCo.b>.95){a=vec3(.03);em=vec3(1.,.66,.33)*uNight*.8*step(.35,fract(vG*3.7+floor(vW.x*.3)*.37));}}
 else{if(vCo.r>.95){a=vec3(.8,.75,.6);em=vec3(1.,.72,.38)*uNight*2.4;}}
 vec3 c=shade(a,n,vW,ao,lamp)+em;if(uKind<.5&&vCo.g>vCo.r*1.05)c+=a*uSunCol*pow(max(dot(-V,uSun),0.),3.)*.5*ao;
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,bg="varying vec3 vW;varying vec2 vT;varying vec3 vN;void main(){vW=position;vT=uv;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Mg=`varying vec3 vW;varying vec2 vT;varying vec3 vN;uniform sampler2D tA,tM;uniform float uG;
void main(){clipit(vW);float fade=1.;if(uG<.5){if(texture2D(tM,vT).r>.5)discard;}else{float e=min(min(vT.y,1.-vT.y)*9.,min(vT.x,1.-vT.x)*30.);if(e<h1(floor(vW.xz*60.)))discard;}
 vec3 t=pow(texture2D(tA,vT).rgb,vec3(2.2));float lum=dot(t,vec3(.3,.6,.1));vec3 day=t*(uAmb*.95+uSunCol*.16);
 float z=vW.y;float shop=uG>.5?0.:1.-smoothstep(3.7,4.3,z);float hot=smoothstep(.10,.42,lum);vec3 mx=t-min(min(t.r,t.g),t.b);float neon=smoothstep(.25,.6,max(mx.r,mx.b));
 vec3 nt=t*(vec3(.30,.24,.2)+shop*hot*vec3(2.1,1.7,1.25)+neon*2.2*vec3(1.2,1.,1.2))*1.72;if(uG>.5){nt=t*vec3(1.2,.85,.62);day*=mix(.8,1.35,shadow(vW,vec3(0,1,0)));}
 vec3 o=mix(pow(clamp(fogit(day,vW),0.,1.),vec3(1./2.2)),tone(fogit(nt,vW)),uNight);gl_FragColor=vec4(o,1.);}`,Sg="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",wg=`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=skyc(d);if(d.y>0.){vec2 q=d.xz/(d.y+.12);float f=fbm(q*1.5+uTime*.004),g=fbm(q*3.7-uTime*.006);float m=smoothstep(.46,.78,f*.75+g*.3)*smoothstep(0.,.16,d.y);
 vec3 cc=mix(uHor*1.05+uSunCol*.28,uAmb*1.1,smoothstep(.4,.9,f));c=mix(c,cc,m*.75*(1.-uNight*.7));
 vec2 sp=floor(vec2(atan(d.z,d.x)*220.,d.y*320.));c+=vec3(.7)*step(.9975,h1(sp))*uNight*(1.-m)*smoothstep(.05,.3,d.y);}
 c+=uSunCol*smoothstep(.99965,.9998,dot(d,uSun))*6.*step(-.02,uSun.y);gl_FragColor=vec4(tone(c),1.);}`;var Mp={};Yo(Mp,{_c:()=>QS,_j:()=>jS,_t:()=>tw,add:()=>il,adj:()=>eu,cardText:()=>vp,clearSel:()=>cp,dirText:()=>ex,drawMap:()=>dp,drawStops:()=>pp,focusPlace:()=>xp,gpxText:()=>tx,inPassage:()=>ru,init:()=>op,labels:()=>gp,latlon:()=>nl,markLabels:()=>_p,nav:()=>tu,nextTab:()=>sl,onStop:()=>hp,open:()=>fp,placeAt:()=>bp,press:()=>lp,removeStop:()=>up,render:()=>Ce,routeHere:()=>No,setTab:()=>cs,shiftStop:()=>nu,shownPlaces:()=>yp,streetAt:()=>iu,take:()=>su,tick:()=>ol,tour:()=>He,tourKey:()=>Rs});var Hh={};Yo(Hh,{atLen:()=>Ha,corners:()=>gd,edge:()=>Vh,init:()=>ud,matrix:()=>fd,nameOf:()=>So,named:()=>xd,nearest:()=>ki,ptsOf:()=>pd,route:()=>dd,street:()=>Va,turns:()=>md,within:()=>vd});var Zs,Tn,Cr,Bi,cd=new Map,kh=60,MS=1.35,Tg=(n,t)=>n*4096+t,zh=n=>Math.floor((n+4e3)/kh);function ud(n){Bi=n.names,Zs=n.g.n;let t=Zs.length/2;Cr=Array.from({length:t},()=>[]),Tn=n.g.e.map(([e,i,s,r,o,a,l],c)=>{let u=[[Zs[e*2]/10,Zs[e*2+1]/10]];for(let m=0;m<l.length;m+=2)u.push([l[m]/10,l[m+1]/10]);u.push([Zs[i*2]/10,Zs[i*2+1]/10]);let h=[0];for(let m=1;m<u.length;m++)h.push(h[m-1]+Math.hypot(u[m][0]-u[m-1][0],u[m][1]-u[m-1][1]));let f=h[h.length-1],p={a:e,b:i,nm:s,k:r,sec:a,p:u,c:h,len:f,w:r==1?a*MS*1.15:f*o/100};Cr[e].push(c),i!=e&&Cr[i].push(c);for(let m=1;m<u.length;m++){let y=Math.max(1,Math.ceil((h[m]-h[m-1])/(kh*.6)));for(let g=0;g<=y;g++){let x=u[m-1][0]+(u[m][0]-u[m-1][0])*g/y,w=u[m-1][1]+(u[m][1]-u[m-1][1])*g/y,E=Tg(zh(x),zh(w)),b=cd.get(E);b||cd.set(E,b=new Set),b.add(c)}}return p})}var So=n=>Bi[n];function ki(n,t,e=200,i=s=>s.k!=1){let s=null,r=Math.ceil(e/kh);for(let o=0;o<=r&&!(s&&s.d<(o-1)*kh);o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!=o)continue;let c=cd.get(Tg(zh(n)+a,zh(t)+l));if(c)for(let u of c){let h=Tn[u];if(i(h))for(let f=1;f<h.p.length;f++){let[p,m]=h.p[f-1],[y,g]=h.p[f],x=y-p,w=g-m,E=x*x+w*w||1e-9,b=((n-p)*x+(t-m)*w)/E;b=b<0?0:b>1?1:b;let T=p+x*b,_=m+w*b,d=Math.hypot(T-n,_-t);(!s||d<s.d)&&(s={d,e:u,s:h.c[f-1]+Math.sqrt(E)*b,x:T,z:_})}}}return s&&s.d<=e?s:null}function Va(n,t){let e=ki(n,t,45,i=>i.k!=1&&i.nm);return e?Bi[Tn[e.e].nm]:""}function SS(n,t,e){let i=t<=e,s=Math.min(t,e),r=Math.max(t,e),o=[],a=l=>{let c=1;for(;c<n.c.length-1&&n.c[c]<l;)c++;let u=(l-n.c[c-1])/(n.c[c]-n.c[c-1]||1);return[n.p[c-1][0]+(n.p[c][0]-n.p[c-1][0])*u,n.p[c-1][1]+(n.p[c][1]-n.p[c-1][1])*u]};o.push(a(s));for(let l=0;l<n.c.length;l++)n.c[l]>s+.01&&n.c[l]<r-.01&&o.push(n.p[l]);return o.push(a(r)),i?o:o.reverse()}var qn,Gh;function hd(n,t){let e=Cr.length;qn=new Float64Array(e).fill(1e18),Gh=new Int32Array(e).fill(-1);let i=[],s=[],r=(h,f)=>{let p=i.length;for(i.push(h),s.push(f);p;){let m=p-1>>1;if(s[m]<=f)break;i[p]=i[m],s[p]=s[m],p=m}i[p]=h,s[p]=f},o=()=>{let h=i[0],f=s[0],p=i.pop(),m=s.pop();if(i.length){let y=0;for(;;){let g=y*2+1;if(g>=i.length||(g+1<i.length&&s[g+1]<s[g]&&g++,s[g]>=m))break;i[y]=i[g],s[y]=s[g],y=g}i[y]=p,s[y]=m}return[h,f]},a=Tn[n.e],l=a.w/(a.len||1);qn[a.a]=n.s*l,r(a.a,qn[a.a]);let c=(a.len-n.s)*l;c<qn[a.b]&&(qn[a.b]=c,r(a.b,c));let u=new Set;if(t)for(let h of t)u.add(Tn[h.e].a),u.add(Tn[h.e].b);for(;i.length;){let[h,f]=o();if(!(f>qn[h])){if(t&&(u.delete(h),!u.size))break;for(let p of Cr[h]){let m=Tn[p],y=m.a==h?m.b:m.a,g=f+m.w;g<qn[y]&&(qn[y]=g,Gh[y]=p,r(y,g))}}}}function wS(n,t){let e=Tn[t.e],i=e.w/(e.len||1),s=Math.min(qn[e.a]+t.s*i,qn[e.b]+(e.len-t.s)*i);return n.e==t.e&&(s=Math.min(s,Math.abs(n.s-t.s)*i)),s}function fd(n){return n.map(t=>(hd(t,n),n.map(e=>wS(t,e))))}function dd(n,t){if(!n||!t)return null;let e=Tn[t.e],i=Tn[n.e],s=e.w/(e.len||1);if(n.e==t.e){hd(n,[t]);let l=Math.min(qn[e.a]+t.s*s,qn[e.b]+(e.len-t.s)*s);if(Math.abs(n.s-t.s)*s<=l)return[Oh(e,n.s,t.s)]}else hd(n,[t]);let r=qn[e.a]+t.s*s<=qn[e.b]+(e.len-t.s)*s?e.a:e.b;if(qn[r]>1e17)return null;let o=[Oh(e,r==e.a?0:e.len,t.s)],a=0;for(;Gh[r]>=0&&a++<2e4;){let l=Tn[Gh[r]],c=l.a==r?l.b:l.a;o.push(Oh(l,c==l.a?0:l.len,c==l.a?l.len:0)),r=c}return o.push(Oh(i,n.s,r==i.a?0:i.len)),o.reverse().filter(l=>l.len>.05)}function Oh(n,t,e){return{pts:SS(n,t,e),len:Math.abs(t-e),nm:n.nm,k:n.k,sec:n.k==1?n.sec*Math.abs(t-e)/(n.len||1):0}}var pd=n=>{let t=[];for(let e of n)for(let i of e.pts)(!t.length||Math.hypot(i[0]-t[t.length-1][0],i[1]-t[t.length-1][1])>.05)&&t.push(i);return t},ld=(n,t)=>Math.atan2(t[0]-n[0],-(t[1]-n[1]));function Bh(n,t,e,i){let s=n[t],r=t,o=0;for(;i?r>0:r<n.length-1;){let a=n[i?r-1:r+1],l=Math.hypot(a[0]-s[0],a[1]-s[1]);if(o+l>=e){let c=(e-o)/(l||1);return[s[0]+(a[0]-s[0])*c,s[1]+(a[1]-s[1])*c]}o+=l,s=a,r+=i?-1:1}return s}function md(n){let t=[],e=[],i=0,s=[];for(let a of n){let l=a.k==1?"~"+Bi[a.nm]:a.k==2?Bi[a.nm]?Bi[a.nm]:"^":Bi[a.nm],c=Math.max(0,t.length-1);for(let h of a.pts)(!t.length||Math.hypot(h[0]-t[t.length-1][0],h[1]-t[t.length-1][1])>.05)&&t.push(h);let u=s[s.length-1];u&&u.nm==l?(u.len+=a.len,u.sec+=a.sec):s.push({nm:l,len:a.len,i:c,sec:a.sec,s:i}),i+=a.len}let r=!0;for(;r;){r=!1;for(let a=0;a<s.length;a++){let l=s[a];if(l.nm[0]=="~"||l.nm=="^"&&l.len>=8)continue;let c=s[a-1],u=s[a+1];if(c&&u&&c.nm==u.nm&&l.len<40){c.len+=l.len+u.len,s.splice(a,2),r=!0;break}if((!l.nm||l.nm=="^")&&l.len<30||l.len<9){if(u&&u.nm[0]!="~"){u.len+=l.len,u.s=l.s,u.pre=(u.pre||0)+l.len,u.i=l.i,s.splice(a,1),r=!0;break}if(c&&c.nm[0]!="~"){c.len+=l.len,s.splice(a,1),r=!0;break}}}}let o=["north","north-east","east","south-east","south","south-west","west","north-west"];return s.map((a,l)=>{let c=t[a.i],u=a.nm[0]=="~",h=u?a.nm.slice(1):a.nm=="^"?"the passage":a.nm||"the footpath",f;if(u)f=`Take the ferry (${h}), about ${Math.round(a.sec/60)} min including the wait`;else if(l==0)f=`Head ${o[(Math.round(ld(c,Bh(t,a.i,15))/(Math.PI/4))+8)%8]} on ${h}`;else if(s[l-1].nm[0]=="~")f=`Leave the ferry and follow ${h}`;else{let p=a.i,m=ld(Bh(t,p,14,!0),c),g=((ld(Bh(t,p,a.pre||0),Bh(t,p,(a.pre||0)+14))-m)*180/Math.PI+540)%360-180,x=a.nm=="^"?"go through":"onto";f=Math.abs(g)<28?a.nm=="^"?`Go through ${h}`:`Continue on ${h}`:`${Math.abs(g)<60?"Bear":Math.abs(g)>135?"Turn sharp":"Turn"} ${g>0?"right ":"left "}${a.nm=="^"?"through":"onto"} ${h}`}return{t:f,len:a.len,x:c[0],z:c[1],s:a.s,ferry:u}})}function gd(n){let t=Cr.length,e=f=>Zs[f*2]/10,i=f=>Zs[f*2+1]/10,s=new Map,r=(f,p)=>Math.floor((f+4e3)/20)+","+Math.floor((p+4e3)/20),o=[];for(let f=0;f<t;f++){let p=new Set;for(let m of Cr[f])Tn[m].nm&&Tn[m].k!=1&&p.add(Tn[m].nm);p.size>=2&&o.push({x:e(f),z:i(f),nm:p})}let a=[],l=(f,p)=>{let m=Math.floor((f+4e3)/20),y=Math.floor((p+4e3)/20),g=null,x=17;for(let w=-1;w<=1;w++)for(let E=-1;E<=1;E++)for(let b of s.get(m+w+","+(y+E))||[]){let T=Math.hypot(b.x-f,b.z-p);T<x&&(x=T,g=b)}return g};for(let f of o){let p=l(f.x,f.z);if(p){for(let g of f.nm)p.nm.add(g);p.p.push([f.x,f.z]);continue}p={x:f.x,z:f.z,nm:new Set(f.nm),p:[[f.x,f.z]],pl:[]},a.push(p);let m=r(p.x,p.z),y=s.get(m);y||s.set(m,y=[]),y.push(p)}for(let f of a)f.x=f.p.reduce((p,m)=>p+m[0],0)/f.p.length,f.z=f.p.reduce((p,m)=>p+m[1],0)/f.p.length;let c=f=>f.c==3?-9:f.c==5?-3:0,u=new Map;for(let f of n){if(f.c==4||f.c==6||f.c>6)continue;let p=Math.floor(f.x/40)+","+Math.floor(f.z/40),m=u.get(p);m||u.set(p,m=[]),m.push(f)}let h=(f,p)=>ki(f.x,f.z,26,m=>m.nm==p&&m.k!=1)?.d??99;for(let f of a){let p=Math.floor(f.x/40),m=Math.floor(f.z/40),y=[];for(let x=-1;x<=1;x++)for(let w=-1;w<=1;w++)for(let E of u.get(p+x+","+(m+w))||[]){let b=Math.min(...f.p.map(_=>Math.hypot(_[0]-E.x,_[1]-E.z)));if(b>30)continue;let T=[...f.nm].map(_=>[h(E,_),_]).sort((_,d)=>_[0]-d[0]);T.length<2||T[1][0]>19||y.push([b*.6+T[1][0]+c(E),E,T])}y.sort((x,w)=>x[0]-w[0]);let g=[];for(let[x,w,E]of y){let b=Math.atan2(w.z-f.z,w.x-f.x);if(!g.some(T=>Math.abs((T-b+Math.PI*3)%(Math.PI*2)-Math.PI)<1.05)&&(g.push(b),f.pl.push(w),(!w.cr||w.cr.s>x)&&(w.cr={s:x,x:f.x,z:f.z,a:Bi[E[0][1]],b:Bi[E[1][1]]}),g.length>=4))break}}return a}var Vh=n=>Tn[n],Ga=null;function xd(n){if(!Ga){Ga=new Map;for(let t of Tn)if(t.k!=1&&t.nm){let e=Bi[t.nm],i=Ga.get(e);i||Ga.set(e,i=[]),i.push(t)}}return Ga.get(n)||[]}function Ha(n,t){let e=1;for(;e<n.c.length-1&&n.c[e]<t;)e++;let i=Math.min(1,Math.max(0,(t-n.c[e-1])/(n.c[e]-n.c[e-1]||1)));return[n.p[e-1][0]+(n.p[e][0]-n.p[e-1][0])*i,n.p[e-1][1]+(n.p[e][1]-n.p[e-1][1])*i]}function vd(n,t,e,i){let s=[];for(let r of Tn)if(!(r.k==1||!r.nm))for(let o=0;o<=r.len;o+=60){let[a,l]=Ha(r,o);a>n&&a<e&&l>t&&l<i&&s.push({n:Bi[r.nm],x:a,z:l})}return s}var Yh={};Yo(Yh,{add:()=>Zd,boxes:()=>Ja,data:()=>CS,default:()=>jd,draw:()=>Kd,facing:()=>qd,fronts:()=>Ur,frontsOf:()=>Nr,init:()=>Fd,item:()=>Ao,mb:()=>qa,meshes:()=>Xd,onTell:()=>Hd,panel:()=>$a,rect:()=>Gd,run:()=>Vd,setOn:()=>Za,status:()=>Jd,stream:()=>Wd,under:()=>$d,visit:()=>Yd,working:()=>RS});var Sd={};Yo(Sd,{blob:()=>yd,check:()=>wo,get:()=>Wa,ready:()=>bd,saveAll:()=>Md,state:()=>An});var os={"alley.json":["alley.871ac70e.json",694,"b"],"core00.bin":["core00.8c178afb.bin",89840,"b"],"core01.bin":["core01.b4a1c8ae.bin",85442,"b"],"core02.bin":["core02.1d89b923.bin",168961,"b"],"core03.bin":["core03.a0020de9.bin",196071,"b"],"core04.bin":["core04.0f82d907.bin",169449,"b"],"core05.bin":["core05.51a66a15.bin",201072,"b"],"core06.bin":["core06.8e958ccd.bin",185543,"b"],"core07.bin":["core07.0dc07b1d.bin",173449,"b"],"core08.bin":["core08.ec85ce7e.bin",133111,"b"],"core09.bin":["core09.d26c33dc.bin",158527,"b"],"core10.bin":["core10.204aebc3.bin",155591,"b"],"core11.bin":["core11.5578b663.bin",150521,"b"],"core12.bin":["core12.70336ae7.bin",110202,"b"],"core13.bin":["core13.62d1fe24.bin",65695,"b"],"core14.bin":["core14.ee221ed4.bin",64876,"b"],"core15.bin":["core15.93f269b2.bin",109152,"b"],"core16.bin":["core16.43330712.bin",127935,"b"],"core17.bin":["core17.2e927aac.bin",245368,"b"],"core18.bin":["core18.198c8776.bin",200644,"b"],"core19.bin":["core19.c38da8a1.bin",228052,"b"],"core20.bin":["core20.a82ec790.bin",231230,"b"],"core21.bin":["core21.0bcdd6ac.bin",205997,"b"],"core22.bin":["core22.6aa3ddfe.bin",155365,"b"],"core23.bin":["core23.12797152.bin",122173,"b"],"core24.bin":["core24.9bb229f6.bin",128396,"b"],"core25.bin":["core25.fce37105.bin",118221,"b"],"core26.bin":["core26.59468241.bin",88101,"b"],"core27.bin":["core27.fd354769.bin",49207,"b"],"core28.bin":["core28.9ff442c6.bin",44570,"b"],"core29.bin":["core29.d663cc61.bin",487162,"b"],"core30.bin":["core30.eabd44ac.bin",999329,"b"],"core31.bin":["core31.a3fa0dd6.bin",1052070,"b"],"core32.bin":["core32.26203b86.bin",895803,"b"],"core33.bin":["core33.e9c20c5e.bin",740883,"b"],"core34.bin":["core34.c941b716.bin",605457,"b"],"core35.bin":["core35.559d51ad.bin",293984,"b"],"core36.bin":["core36.eb7752ac.bin",544355,"b"],"fronts.bin":["fronts.b4b0bc0d.bin",514917,"b"],"head.json":["head.738df6e9.json",131432,"b"],"map.jpg":["map.180abecd.jpg",1560354,"b"],"photoG.jpg":["photoG.ff6875c8.jpg",154507,"p"],"photoGbig.jpg":["photoGbig.ee22bb90.jpg",486206,"a"],"photoL.jpg":["photoL.b395b07a.jpg",508465,"p"],"photoLbig.jpg":["photoLbig.959eb36c.jpg",1602666,"a"],"photoR.jpg":["photoR.37e6f48c.jpg",485201,"p"],"photoRbig.jpg":["photoRbig.d432e3b4.jpg",1529817,"a"],"shops.jpg":["shops.a6ff7272.jpg",163030,"b"],"skyL.png":["skyL.9af800df.png",2967,"b"],"skyR.png":["skyR.bd774558.png",3921,"b"],"streets.bin":["streets.c1f520fa.bin",990201,"b"],"t0_0.bin":["t0_0.2fefe068.bin",508302,"b"],"t0_1.bin":["t0_1.03ec1674.bin",709134,"b"],"t0_2.bin":["t0_2.722dc372.bin",558504,"b"],"t10_3.bin":["t10_3.298878c1.bin",323847,"b"],"t10_4.bin":["t10_4.c13cd9bd.bin",334843,"b"],"t10_5.bin":["t10_5.eae2946e.bin",228657,"b"],"t10_6.bin":["t10_6.25e5f7e8.bin",24688,"b"],"t10_7.bin":["t10_7.c6b6803b.bin",241052,"b"],"t10_8.bin":["t10_8.d22e1d00.bin",120501,"b"],"t10_9.bin":["t10_9.6d15f01f.bin",301,"b"],"t11_4.bin":["t11_4.1bfc7796.bin",258,"b"],"t11_5.bin":["t11_5.e9d6a1c0.bin",19096,"b"],"t11_6.bin":["t11_6.12e0de89.bin",308,"b"],"t11_7.bin":["t11_7.6f9fa1f4.bin",409,"b"],"t1_0.bin":["t1_0.58d68103.bin",798513,"b"],"t1_1.bin":["t1_1.242e1573.bin",650189,"b"],"t1_2.bin":["t1_2.f10f9008.bin",945242,"b"],"t1_4.bin":["t1_4.cee98007.bin",604,"b"],"t1_5.bin":["t1_5.67d9c292.bin",10439,"b"],"t1_6.bin":["t1_6.9ec1c026.bin",23733,"b"],"t1_7.bin":["t1_7.f73161fb.bin",1463,"b"],"t2_0.bin":["t2_0.5402b477.bin",975066,"b"],"t2_1.bin":["t2_1.32c2787a.bin",594467,"b"],"t2_2.bin":["t2_2.bf00a64c.bin",792891,"b"],"t2_3.bin":["t2_3.b22fd763.bin",351803,"b"],"t2_4.bin":["t2_4.19f86278.bin",700523,"b"],"t2_5.bin":["t2_5.3b44dd14.bin",748174,"b"],"t2_6.bin":["t2_6.8e8f615d.bin",800037,"b"],"t2_7.bin":["t2_7.897f189e.bin",559366,"b"],"t2_8.bin":["t2_8.316c3c96.bin",117665,"b"],"t2_9.bin":["t2_9.bdc3349f.bin",766,"b"],"t3_0.bin":["t3_0.cb641511.bin",959656,"b"],"t3_1.bin":["t3_1.1b4b877c.bin",1133924,"b"],"t3_10.bin":["t3_10.5252000e.bin",52,"b"],"t3_2.bin":["t3_2.da55efcb.bin",1081036,"b"],"t3_3.bin":["t3_3.b9fd0ad0.bin",1160779,"b"],"t3_4.bin":["t3_4.f4ca966f.bin",1366738,"b"],"t3_5.bin":["t3_5.73033f45.bin",1346431,"b"],"t3_6.bin":["t3_6.0e2bbfac.bin",857549,"b"],"t3_7.bin":["t3_7.69288459.bin",520050,"b"],"t3_8.bin":["t3_8.fd6fce70.bin",694494,"b"],"t3_9.bin":["t3_9.3b9964f5.bin",391312,"b"],"t4_0.bin":["t4_0.a74a2aaa.bin",837842,"b"],"t4_1.bin":["t4_1.e97cbba5.bin",785317,"b"],"t4_10.bin":["t4_10.f3b4a11a.bin",2416,"b"],"t4_2.bin":["t4_2.82c42bde.bin",1706509,"b"],"t4_3.bin":["t4_3.258a9989.bin",1787055,"b"],"t4_4.bin":["t4_4.bd5d178b.bin",1799687,"b"],"t4_5.bin":["t4_5.1424bcdc.bin",1697928,"b"],"t4_6.bin":["t4_6.8ba6b6fb.bin",1611034,"b"],"t4_7.bin":["t4_7.278faf5d.bin",894714,"b"],"t4_8.bin":["t4_8.086523b0.bin",512422,"b"],"t4_9.bin":["t4_9.99518d4d.bin",134762,"b"],"t5_1.bin":["t5_1.708e4207.bin",554004,"b"],"t5_10.bin":["t5_10.182901e1.bin",19951,"b"],"t5_2.bin":["t5_2.abd766ba.bin",1665956,"b"],"t5_3.bin":["t5_3.4ff26021.bin",1864009,"b"],"t5_4.bin":["t5_4.eba45294.bin",2019086,"b"],"t5_5.bin":["t5_5.3f3bd9da.bin",2237879,"b"],"t5_6.bin":["t5_6.53a2137f.bin",1004339,"b"],"t5_7.bin":["t5_7.f1c78890.bin",303053,"b"],"t5_8.bin":["t5_8.c1461578.bin",126800,"b"],"t5_9.bin":["t5_9.4cfc9d65.bin",16208,"b"],"t6_1.bin":["t6_1.0f7270a9.bin",469759,"b"],"t6_10.bin":["t6_10.41e0eb04.bin",47079,"b"],"t6_2.bin":["t6_2.ba2c7d75.bin",1357777,"b"],"t6_3.bin":["t6_3.7e7dd0d4.bin",1120092,"b"],"t6_4.bin":["t6_4.3379c421.bin",2045333,"b"],"t6_5.bin":["t6_5.7af22285.bin",1354618,"b"],"t6_6.bin":["t6_6.9f24469b.bin",107408,"b"],"t6_7.bin":["t6_7.e98b83da.bin",383721,"b"],"t6_8.bin":["t6_8.80b28c62.bin",177401,"b"],"t6_9.bin":["t6_9.a154b7e0.bin",197553,"b"],"t7_1.bin":["t7_1.244dcfcc.bin",258676,"b"],"t7_10.bin":["t7_10.d4dd6bdd.bin",166129,"b"],"t7_2.bin":["t7_2.788b1f4f.bin",927681,"b"],"t7_3.bin":["t7_3.673140f0.bin",856628,"b"],"t7_4.bin":["t7_4.7e7c8e0b.bin",790877,"b"],"t7_5.bin":["t7_5.569e70fe.bin",206755,"b"],"t7_6.bin":["t7_6.5ac02138.bin",79684,"b"],"t7_7.bin":["t7_7.1b1c72d6.bin",424325,"b"],"t7_8.bin":["t7_8.c94fa13b.bin",710498,"b"],"t7_9.bin":["t7_9.a3f8db91.bin",312677,"b"],"t8_1.bin":["t8_1.636d579a.bin",68770,"b"],"t8_10.bin":["t8_10.0451fb29.bin",155405,"b"],"t8_2.bin":["t8_2.e4b1a33c.bin",614271,"b"],"t8_3.bin":["t8_3.0431071c.bin",636437,"b"],"t8_4.bin":["t8_4.db3e9b16.bin",380529,"b"],"t8_5.bin":["t8_5.5935f854.bin",125998,"b"],"t8_6.bin":["t8_6.996529cb.bin",121677,"b"],"t8_7.bin":["t8_7.7530bf27.bin",611006,"b"],"t8_8.bin":["t8_8.b89d48fa.bin",581774,"b"],"t8_9.bin":["t8_9.8b95d51f.bin",617339,"b"],"t9_2.bin":["t9_2.6c27d7ee.bin",227375,"b"],"t9_3.bin":["t9_3.6920c7a6.bin",485419,"b"],"t9_4.bin":["t9_4.4efaef4d.bin",477698,"b"],"t9_5.bin":["t9_5.4ca469ba.bin",104553,"b"],"t9_6.bin":["t9_6.4565e60b.bin",154839,"b"],"t9_7.bin":["t9_7.ea050650.bin",511537,"b"],"t9_8.bin":["t9_8.7b5afb55.bin",372575,"b"],"t9_9.bin":["t9_9.3ba2fc45.bin",99474,"b"]};var _d="ams-data",Wh=n=>"data/"+os[n][0];async function Ag(n){let t=Wh(n),e=null;try{e=await caches.open(_d);let s=await e.match(t);if(s)return s}catch{}let i=await fetch(t);if(!i.ok)throw new Error("Could not fetch "+n+" ("+i.status+")");return e&&e.put(t,i.clone()).catch(()=>{}),i}var Wa=async(n,t)=>{let e=await Ag(n);return t?e[t]():new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},yd=async n=>URL.createObjectURL(await(await Ag(n)).blob()),Eg=n=>Object.keys(os).filter(t=>os[t][2]=="b"||os[t][2]==(n?"p":"a")),An={mb:0,have:0,busy:!1,err:""};async function wo(n){let t=Eg(n);An.mb=t.reduce((e,i)=>e+os[i][1],0)/1e6;try{let e=await caches.open(_d),i=new Set((await e.keys()).map(r=>r.url.split("/").pop()));An.have=t.reduce((r,o)=>r+(i.has(os[o][0])?os[o][1]:0),0)/1e6;let s=!1;for(let r of await caches.keys())r=="ams-app"&&(s=!!await(await caches.open(r)).match("./"));An.app=s}catch{An.none=!0}return An}var bd=()=>An.have>An.mb-.001&&An.app;async function Md(n,t){if(!An.busy){An.busy=!0,An.err="";try{navigator.storage?.persist?.().catch(()=>{}),await wo(n);let e=await caches.open(_d),i=Eg(n),s=[];for(let l of i)await e.match(Wh(l))||s.push(l);let r=0,o=async()=>{for(;r<s.length;){let l=s[r++],c=await fetch(Wh(l));if(!c.ok)throw new Error(l);await e.put(Wh(l),c),An.have+=os[l][1]/1e6,t()}};await Promise.all([o(),o(),o()]);let a=new Set(Object.values(os).map(l=>l[0]));for(let l of await e.keys())a.has(l.url.split("/").pop())||await e.delete(l);await wo(n)}catch(e){An.err=e.name=="QuotaExceededError"?"Not enough free space":"Stopped. Press to carry on",await wo(n)}An.busy=!1,t()}}var ws=n=>document.querySelector(n),Rr=(n,t,e)=>Math.min(e,Math.max(t,n)),AS="https://api.data.amsterdam.nl/panorama/panoramas/?srid=4326&page_size=200&timestamp_after=2019-01-01",Ud="ams-photos",Ng="ams-photo",ES=2.25,_i=40,Ir=4.8,rn,Xa,zi=null,Pd=new Map,ot={f:{},q:[],done:[],no:[],none:{},on:1,auto:1,swap:0},Zn=null,li=!1,Gi=new Map,En=()=>{},Id=0,yi=()=>{try{localStorage.setItem(Ng,JSON.stringify(ot))}catch{}},CS=()=>ot,RS=()=>Zn;function Fd(n,t){rn=n,Xa=t;try{Object.assign(ot,JSON.parse(localStorage.getItem(Ng)||"{}"))}catch{}Dg(),Object.keys(ot.f).length&&Ur().then(()=>{for(let e in ot.f)ot.f[e].v!==void 0&&kg(e);rn.refit(Ja)}),ws("#tph").onclick=()=>Za(),ws("#swnext").onclick=()=>Pg(1),ws("#swoff").onclick=()=>Pg(0)}var Dg=()=>{rn.showPh(ot.on);let n=ws("#tph");n.classList.toggle("off",!ot.on),n.innerHTML="<i></i>Photos "+(ot.on?"on":"off"),n.setAttribute("aria-pressed",!!ot.on)};function Za(n=!ot.on){ot.on=n?1:0,yi(),Dg(),zi&&rn.refit(Ja),qh(),rn.toast(ot.on?"Photos on":"Photos off"),En()}async function Ur(){if(zi)return zi;let n=await Wa("fronts.bin");if(zi)return zi;let t=new DataView(n.buffer,n.byteOffset,n.byteLength),e=[];for(let i=0;i<n.byteLength;i+=16){let s=t.getInt32(i,!0)/100,r=t.getInt32(i+4,!0)/100,o=t.getInt16(i+8,!0)/100,a=t.getInt16(i+10,!0)/100,l=t.getInt16(i+12,!0)/10,c=t.getInt16(i+14,!0)/100,u=Math.hypot(o,a);if(u<1.8)continue;let h=Math.max(1,Math.ceil(u/9));for(let f=0;f<h;f++){let p=s+o*f/h,m=r+a*f/h;e.push({id:Math.round(p*100)+"_"+Math.round(m*100),x:p,z:m,tx:o/u,tz:a/u,nx:-a/u,nz:o/u,w:u/h,h:l,p:c,mx:p+o/h/2,mz:m+a/h/2})}}for(let i of e){let s=Ug(i.mx,i.mz),r=Pd.get(s);r||Pd.set(s,r=[]),r.push(i)}return zi=e}var Ug=(n,t)=>Math.floor(n/40)+","+Math.floor(t/40);function Fg(n,t,e){let i=[],s=Math.ceil(e/40);for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){let a=Pd.get(Ug(n+r*40,t+o*40));if(a)for(let l of a)Math.hypot(l.mx-n,l.mz-t)<e&&i.push(l)}return i}var Od=n=>xd(n);function Ao(n,t,e){let i=Od(n),s=0;for(let r of i)s+=r.len;return i.length?s<420?{n,x:0,z:0,r:0}:(t=Math.round(t/100)*100,e=Math.round(e/100)*100,{n,x:t,z:e,r:150}):null}var Ue=n=>n.n+"@"+n.x+","+n.z,Lr=(n,t)=>n.some(e=>Ue(e)==Ue(t)),Ld=(n,t,e,i=0)=>!n.r||Math.hypot(t-n.x,e-n.z)<n.r+i,wd=new Map;function Nr(n){let t=Ue(n);if(wd.has(t))return wd.get(t);let e=new Set,i=[];for(let s of Od(n.n))for(let r=0;r<=s.len;r+=8){let[o,a]=Ha(s,r);if(Ld(n,o,a))for(let l of Fg(o,a,24)){if(e.has(l.id)||!Ld(n,l.mx,l.mz,10))continue;let c=(o-l.mx)*l.nx+(a-l.mz)*l.nz,u=Math.abs((o-l.mx)*l.tx+(a-l.mz)*l.tz);if(c<.4||c>20||u>l.w/2+6)continue;e.add(l.id);let h=ki(l.mx+l.nx*1.2,l.mz+l.nz*1.2,20,f=>f.k!=1&&f.nm);h&&So(Vh(h.e).nm)==n.n&&i.push(l)}}return wd.set(t,i),i}var Fr=n=>Nr(n).filter(t=>!ot.f[t.id]),Cg=n=>n.mb?Math.max(1,Math.round(n.mb)):qa(n),qa=n=>Math.max(1,Math.round(Fr(n).reduce((t,e)=>t+Math.min(e.w,9),0)*PS)),PS=.09,Ya=(n,t)=>!n||Lr(ot.q,n)||!Fr(n).length?!1:(ot.q.push(n),ot.no=ot.no.filter(i=>i!=Ue(n)),yi(),t||rn.toast(n.n+" added to your photo list"),zd(),!0),Og=(n,t)=>{let e=0,i=0;for(let s=0;s<4;s++){let[r,o]=Xa(e,i),[a,l]=Xa(e+50,i),[c,u]=Xa(e,i+50),h=(a-r)/50,f=(c-r)/50,p=(l-o)/50,m=(u-o)/50,y=h*m-f*p,g=n-r,x=t-o;e+=(g*m-f*x)/y,i+=(h*x-g*p)/y}return[e,i]},IS=(n,t,e,i)=>{let s=Math.ceil(Math.hypot(e-n,i-t)/.6);for(let r=1;r<s;r++)if(rn.cell(n+(e-n)*r/s,t+(i-t)*r/s)==1)return!1;return!0},Rg=()=>new Promise(n=>setTimeout(n,0));async function Bd(n){let t=[],e=new Map;for(let r of n){let o=r.mx+r.nx*4,a=r.mz+r.nz*4;t.some(l=>Math.hypot(l[0]-o,l[1]-a)<22)||t.push([o,a])}let i=0,s=async()=>{for(;i<t.length&&!li;){let[r,o]=t[i++],[a,l]=Xa(r,o),c=`${AS}&near=${l.toFixed(6)},${a.toFixed(6)}&radius=32`;for(let u=0;c&&u<5;u++){let h=await fetch(c);if(!h.ok)throw new Error("The city photo service answered "+h.status);let f=await h.json();for(let p of f._embedded?.panoramas||[]){if(e.has(p.pano_id)||p.surface_type=="W")continue;let[m,y]=p.geometry.coordinates,[g,x]=Og(y,m);e.set(p.pano_id,{x:g,z:x,t:p.timestamp,day:p.timestamp.slice(0,10),y:+p.timestamp.slice(0,4)+ +p.timestamp.slice(5,7)/12,s:p._links.equirectangular_small.href,m:p._links.equirectangular_medium.href,id:p.pano_id,f:[]})}c=f._links?.next?.href}}};return await Promise.all([s(),s(),s()]),[...e.values()]}function kd(n,t){let e=Math.max(...t.map(s=>s.y),2020),i=new Set;for(let s of n){let r=new Map;for(let a of t){let l=a.x-s.mx,c=a.z-s.mz,u=l*s.nx+c*s.nz,h=Math.abs(l*s.tx+c*s.tz);if(u<1.1||u>17||h>Math.max(2.5,u*.55+s.w*.2))continue;let f=h*1.1+Math.abs(u-5)*.22+(e-a.y)*.32,p=r.get(a.day);p&&p[0]<=f||!IS(a.x,a.z,s.mx+s.nx*.9,s.mz+s.nz*.9)||r.set(a.day,[f,a,u])}let o=[...r.values()].sort((a,l)=>a[0]-l[0]).slice(0,4);s.c=[],s.want=o.length,s.yr=o.length?+o[0][1].day.slice(0,4):0;for(let[a,l,c]of o)l.f.push([s,a,c]),c>6.5&&(l.big=1),i.add(l)}return[...i]}var Td=0;async function zd(){if(!(Td||Zn||!navigator.onLine)){Td=1;try{for(await Ur();;){let n=ot.q.find(s=>s.ok===void 0);if(!n||Zn)break;li=!1;let t=Fr(n);for(let s of t)s.want=0;let e=await Bd(t),i=e.length?kd(t,e):[];n.ok=t.filter(s=>s.want).length,n.of=t.length,n.mb=+i.reduce((s,r)=>s+(r.big?.75:.24),0).toFixed(1);{let s=t.map(r=>r.want?r.yr:0).filter(Boolean).sort();n.y=s[s.length>>1]||0}for(let s of t)s.c=null;(n.ok<n.of*.15||n.ok<2&&n.of>3)&&(ot.q=ot.q.filter(s=>s!=n),ot.no.includes(Ue(n))||ot.no.push(Ue(n)),ot.none[Ue(n)]=1,rn.toast(`The city has no photos inside ${n.n}`)),yi(),En()}}catch{}Td=0}}async function LS(n){let t=await fetch(n.big?n.m:n.s);if(!t.ok)throw new Error("A photo did not arrive ("+t.status+")");let e=await t.blob(),i=await createImageBitmap(e),s=document.createElement("canvas");s.width=i.width,s.height=i.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0),i.close?.();let o=r.getImageData(0,0,s.width,s.height);return s.width=s.height=1,[o,e.size]}function Gd(n,t,e,i,s){let r=n.width,o=n.height,a=n.data,l=Math.round(e.w*_i),c=Math.round(Ir*_i),u=new Uint8ClampedArray(l*c*4);for(let h=0;h<l;h++){let f=(h+.5)/_i,p=e.x+e.tx*f+e.nx*e.p-t.x,m=e.z+e.tz*f+e.nz*e.p-t.z,y=Math.hypot(p,m),g=(Math.atan2(p,-m)/6.283185307+.5)%1*r-.5,x=Math.floor(g),w=g-x,E=(x+r)%r,b=(x+1+r)%r;for(let T=0;T<c;T++){let _=Ir-(T+.5)/_i+s-i,d=Rr((.5-Math.atan2(_,y)/Math.PI)*o-.5,0,o-1.01),v=d|0,S=d-v,M=(v*r+E)*4,A=(v*r+b)*4,I=M+r*4,P=A+r*4,D=(T*l+h)*4;for(let N=0;N<3;N++)u[D+N]=(a[M+N]*(1-w)+a[A+N]*w)*(1-S)+(a[I+N]*(1-w)+a[P+N]*w)*S;u[D+3]=255}}return{w:l,h:c,d:u}}function NS(n){let t=[[],[],[]],e=[];for(let o of n)for(let a=0;a<o.d.length;a+=148){let l=o.d[a],c=o.d[a+1],u=o.d[a+2];e.push((l+c+u)/3)}e.sort((o,a)=>o-a);let i=e[e.length*.86|0];for(let o of n)for(let a=0;a<o.d.length;a+=148){let l=o.d[a],c=o.d[a+1],u=o.d[a+2];if((l+c+u)/3>=i&&Math.max(l,c,u)<251)for(let f=0;f<3;f++)t[f].push(o.d[a+f])}let s=t.map(o=>(o.sort((a,l)=>a-l),o.length>9?o[o.length>>1]:200)),r=(s[0]+s[1]+s[2])/3;return s.map(o=>Rr(215/r*Math.pow(r/o,.8),.7,2.3))}function DS(n,t,e){let{w:i,h:s,d:r}=n,o=new Float32Array(i*s);for(let b=0;b<i*s;b++)o[b]=r[b*4]*.3+r[b*4+1]*.59+r[b*4+2]*.11;let a=0,l=0,c=0,u=0,h=0,f=Math.round((Ir-3.2)*_i),p=Math.round((Ir-.4)*_i);for(let b=f;b<p;b++)for(let T=2;T<i-2;T++){let _=b*i+T,d=4*o[_]-o[_-2]-o[_+2]-o[_-2*i]-o[_+2*i];a+=d*d,l++,h+=o[_];let v=r[_*4],S=r[_*4+1],M=r[_*4+2];c+=Math.max(v,S,M)-Math.min(v,S,M),Math.min(v,S,M)>249&&u++}let m=new Float32Array(s);for(let b=2;b<s-2;b++){let T=[];for(let _=1;_<i-1;_+=2)T.push(Math.min(120,Math.abs(o[(b-2)*i+_]+o[(b-1)*i+_]-o[(b+1)*i+_]-o[(b+2)*i+_])));T.sort((_,d)=>_-d),m[b]=T[T.length>>1]}let y=12,g=9,x=new Float32Array(y*g);for(let b=0;b<g;b++)for(let T=0;T<y;T++){let _=0,d=0;for(let v=f+(p-f)*b/g|0;v<f+(p-f)*(b+1)/g;v+=2)for(let S=i*T/y|0;S<i*(T+1)/y;S+=2)_+=o[v*i+S],d++;x[b*y+T]=_/d}let w=0,E=0;for(let b of x)w+=b/x.length;for(let b of x)E+=(b-w)**2/x.length;E=Math.sqrt(E)+6;for(let b=0;b<x.length;b++)x[b]=(x[b]-w)/E;return{q:Math.log(a/l+20)*.55+c/l/28-3.2*u/l-Math.max(0,62-h/l)/16-e*.35,e:m,t:x}}function US(n,t){let e=Math.round((t-.05)*_i),i=Math.round((Ir-t)*_i),s=n.w,r=n.g,o=0,a=0;for(let m=i;m<i+e;m+=3)for(let y=0;y<s;y+=3){let g=(m*s+y)*4;o+=Math.min(255,n.d[g]*r[0])*.3+Math.min(255,n.d[g+1]*r[1])*.59+Math.min(255,n.d[g+2]*r[2])*.11,a++}let l=Rr(108/(o/a||1),.75,1.7),c=r.map(m=>{let y=new Uint8Array(256);for(let g=0;g<256;g++)y[g]=Rr(255*(1-Math.exp(-Math.min(255,g*m*l)/200))/(1-Math.exp(-255/200)),0,255);return y}),u=document.createElement("canvas");u.width=s,u.height=e;let h=u.getContext("2d"),f=h.createImageData(s,e),p=(m,y,g)=>c[g][n.d[(Rr(y,0,n.h-1)*s+Rr(m,0,s-1))*4+g]];for(let m=0;m<e;m++)for(let y=0;y<s;y++){let g=(m*s+y)*4;for(let x=0;x<3;x++){let w=p(y,m+i,x);f.data[g+x]=w+.35*(w-(p(y-1,m+i,x)+p(y+1,m+i,x)+p(y,m+i-1,x)+p(y,m+i+1,x))/4)}f.data[g+3]=255}return h.putImageData(f,0,0),new Promise(m=>u.toBlob(m,"image/jpeg",.82))}async function FS(n,t){let e=n.c;if(n.c=null,!e||!e.length)return 0;if(e.length>2){let c=e[0].st.t.length,u=new Float32Array(c);for(let h=0;h<c;h++){let f=e.map(p=>p.st.t[h]).sort((p,m)=>p-m);u[h]=f.length%2?f[f.length>>1]:(f[f.length/2-1]+f[f.length/2])/2}for(let h of e){let f=0;for(let p=0;p<c;p++)f+=Math.min(1.5,Math.abs(h.st.t[p]-u[p]));h.st.q-=f/c*3.2}}e.sort((c,u)=>u.st.q-u.s*.12-(c.st.q-c.s*.12));let i=new Float32Array(Math.round(Ir*_i));for(let c of e.slice(0,3)){let u=1;for(let h of c.st.e)u=Math.max(u,h);for(let h=0;h<i.length;h++)i[h]+=c.st.e[h]/u}let s=Math.min(4.5,n.h-.35),r=Math.min(3.5,s),o=-9;for(let c=3;c<i.length-3;c++){let u=Ir-c/_i;if(u<2.8||u>s)continue;let h=Math.max(i[c-1],i[c],i[c+1])-Math.abs(u-3.55)*.95;h>o&&(o=h,r=u)}r=Math.round((r+.06)*_i)/_i;let a=e.slice(0,3),l=0;for(let c=0;c<a.length;c++){let u=await US(a[c].r,r);l+=u.size,await t.put(`photo/${n.id}-${c}.jpg`,new Response(u,{headers:{"content-type":"image/jpeg"}}))}return ot.f[n.id]={n:a.length,v:0,t:r,d:a.map(c=>c.day)},kg(n.id),l}async function OS(n,t){let e=Fr(n),i={photos:0,got:0,kept:0,fronts:e.length,none:0};if(!e.length)return i;t(n.n,0,0);for(let h of e)h.want=0;let s=await Bd(e);if(li)return i;let r=s.length?kd(e,s):[];for(let h of e)h.want||i.none++;r.sort((h,f)=>h.x-f.x||h.z-f.z);let o=await caches.open(Ud),a=0,l=0,c=new Map(e.map(h=>[h,r.filter(f=>f.f.some(p=>p[0]==h)).length]));for(let[h,f]of c)!f&&s.length&&(ot.f[h.id]={n:0});let u=async()=>{for(;a<r.length&&!li;){let h=r[a++],f=null,p=0;for(let m=0;m<3&&!f&&!li;m++)try{[f,p]=await LS(h)}catch{if(m==2){if(!navigator.onLine)throw new Error("The connection dropped");break}await new Promise(g=>setTimeout(g,1500*(m+1)))}if(li)return;if(f){i.got+=p,i.photos++;let m=rn.terr(h.x,h.z)+ES,y=[];for(let[x,w,E]of h.f){let b=Gd(f,h,x,m,rn.terr(x.mx+x.nx*.6,x.mz+x.nz*.6));y.push(b),x.c.push({r:b,s:w,day:h.day,st:DS(b,E,Math.abs((h.x-x.mx)*x.tx+(h.z-x.mz)*x.tz)/3)}),await Rg()}let g=NS(y);for(let x of y)x.g=g}f=null,t(n.n,++l,r.length);for(let[m]of h.f){let y=c.get(m)-1;c.set(m,y),y||(i.kept+=await FS(m,o),await Rg())}}};await Promise.all([u(),u()]);for(let h of e)h.c=null;return li||yi(),i}async function Vd(){if(Zn){li=!0,Zn.t="Stopping",En();return}if(!ot.q.length)return;li=!1,Zn={t:"Starting"},En();let n=null,t=null;try{navigator.storage?.persist?.().catch(()=>{}),n=await navigator.wakeLock?.request("screen").catch(()=>null)}catch{}try{for(await Ur();ot.q.length&&!li;){let e=ot.q[0];if(t=await OS(e,(i,s,r)=>{Zn.t=r?`${i}, ${s} of ${r} photos`:`${i}, finding photos`,En()}),zg.last=t,li)break;ot.q.shift(),Lr(ot.done,e)||ot.done.push(e),yi(),Nd()}li||rn.toast("Your street photos are ready")}catch(e){rn.toast((e.name=="QuotaExceededError"?"Not enough free space":e.message=="Failed to fetch"||e.message=="Load failed"?"No connection":e.message)+". Press Download to carry on")}yi(),Nd(),n?.release?.().catch(()=>{}),Zn=null,li=!1,En()}var Hd=n=>{En=n};async function BS(n){let t=new Set;for(let i of ot.done)if(Ue(i)!=Ue(n))for(let s of Nr(i))t.add(s.id);let e=await caches.open(Ud);for(let i of Nr(n)){let s=ot.f[i.id];if(!(!s||t.has(i.id))){for(let r=0;r<s.n;r++)e.delete(`photo/${i.id}-${r}.jpg`);delete ot.f[i.id]}}ot.done=ot.done.filter(i=>Ue(i)!=Ue(n)),ot.no.includes(Ue(n))||ot.no.push(Ue(n)),yi(),Nd(),En()}var Xh=100,Dr=new Map,Bg=(n,t)=>Math.floor(n/Xh)+","+Math.floor(t/Xh),To=new Map;function kg(n){if(!To.size)for(let s of zi)To.set(s.id,s);let t=To.get(n);if(!t)return;let e=Bg(t.mx,t.mz),i=Dr.get(e);i||Dr.set(e,i=new Set),i.add(n)}var Ja=()=>{let n=[];if(!ot.on)return n;for(let t of Dr.values())for(let e of t){let i=To.get(e),s=ot.f[e];i&&s&&s.v>=0&&n.push(i)}return n};function Nd(){for(let[n,t]of Dr)for(let e of[...t])(!ot.f[e]||!ot.f[e].n)&&t.delete(e);for(let n of Gi.values())n.old=!0;Id=1,rn.refit(Ja)}var Dd=(n,t)=>{t.me&&(rn.scene.remove(t.me),t.me.geometry.dispose(),t.me.material.uniforms.tShop.value?.dispose(),t.me.material.dispose()),Gi.delete(n)},kS="attribute float aS;varying vec3 vW;varying vec3 vT;void main(){vW=position;vT=vec3(uv,aS);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",zS="varying vec3 vW;varying vec3 vT;uniform sampler2D tShop;void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L2=lightAt(vW+n*1.2);vec3 t=texture2D(tShop,vT.xy).rgb;vec3 alb=pow(t,vec3(2.2))*.92*mix(1.,.6,vT.z);float wm=clamp((t.r-t.b)*2.4,0.,1.);vec3 em=uNight*alb*vec3(1.1,.86,.60)*(.22+1.9*wm);float gl=(1.-smoothstep(.12,.3,dot(t,vec3(.33))))*.35*(1.-vT.z);vec3 c=shade(alb,n,vW,L2.r,L2.g*.9)+em;if(gl>.01){vec3 r=reflect(-V,n);r.y=abs(r.y)+.08;c=mix(c,skyc(normalize(r))*mix(.35,1.,L2.r),(.10+.75*pow(1.-max(dot(n,V),0.),4.))*gl*(1.-uNight*.7));}gl_FragColor=vec4(tone(fogit(c,vW)),1.);}";async function GS(n,t){let e=await caches.open(Ud),i=[];for(let b of Dr.get(n)||[]){let T=To.get(b),_=ot.f[b];if(!_||!(_.v>=0))continue;let d=await e.match(`photo/${b}-${_.v}.jpg`);if(d)try{i.push([T,_,await createImageBitmap(await d.blob())])}catch{}}i.sort((b,T)=>T[2].height-b[2].height);let s=i.length>45?2048:1024,r=2,o=2,a=0,l=[];for(let[,,b]of i)r+b.width+4>s&&(r=2,o+=a+4,a=0),l.push([r,o]),r+=b.width+4,a=Math.max(a,b.height);let c=Math.min(4096,Math.max(64,o+a+2)),u=Gi.get(n)?.me;if(!i.length){u&&Dd(n,Gi.get(n)),t.busy=0,t.old=!1,Gi.set(n,t);return}let h=document.createElement("canvas");h.width=s,h.height=c;let f=h.getContext("2d"),p=[],m=[],y=[],g=[];i.forEach(([b,T,_],d)=>{let[v,S]=l[d];if(S+_.height>c)return;f.drawImage(_,v-2,S-2,_.width+4,_.height+4),f.drawImage(_,v,S);let M=rn.terr(b.mx+b.nx*.6,b.mz+b.nz*.6),A=b.p+.09,I=(v+.5)/s,P=(v+_.width-.5)/s,D=(S+_.height-.5)/c,N=(S+.5)/c,B=(W,tt,lt)=>[b.x+b.tx*W+b.nx*tt,M+lt,b.z+b.tz*W+b.nz*tt],F=(W,tt,lt)=>{let St=p.length/3;W.forEach(Z=>p.push(...Z)),tt.forEach(Z=>m.push(...Z)),y.push(lt,lt,lt,lt),g.push(St,St+1,St+2,St,St+2,St+3)},G=b.w,z=T.t;F([B(0,A,-.4),B(G,A,-.4),B(G,A,.05),B(0,A,.05)],[[I,D],[P,D],[P,D],[I,D]],.7),F([B(0,A,.05),B(G,A,.05),B(G,A,z),B(0,A,z)],[[I,D],[P,D],[P,N],[I,N]],0),F([B(0,A,z),B(G,A,z),B(G,-.05,z+.03),B(0,-.05,z+.03)],[[I,N],[P,N],[P,N],[I,N]],.3),F([B(0,A,-.4),B(0,A,z),B(0,-.05,z),B(0,-.05,-.4)],[[I,D],[I,N],[I,N],[I,D]],.45),F([B(G,A,-.4),B(G,A,z),B(G,-.05,z),B(G,-.05,-.4)],[[P,D],[P,N],[P,N],[P,D]],.45),_.close?.()});let x=new Mr(h);x.flipY=!1,x.anisotropy=8,x.onUpdate=()=>{x.onUpdate=null,setTimeout(()=>{h.width=h.height=1},50)};let w=new De;w.setAttribute("position",new jt(p,3)),w.setAttribute("uv",new jt(m,2)),w.setAttribute("aS",new jt(y,1)),w.setIndex(g),w.computeBoundingSphere();let E=new $e(w,rn.mat(kS,zS,{tShop:{value:x}}));E.frustumCulled=!0,E.renderOrder=-.5,rn.scene.add(E),u&&Dd(n,Gi.get(n)),t.me=E,t.busy=0,t.old=!1,Gi.set(n,t)}var Ad=0;function Wd(n){if(!zi||Ad)return;let t=rn.X.phone?260:420,e=null,i=t;for(let s of Dr.keys()){let[r,o]=s.split(",").map(Number),a=Math.hypot(Math.max(Math.abs((r+.5)*Xh-n.x)-50,0),Math.max(Math.abs((o+.5)*Xh-n.z)-50,0)),l=Gi.get(s);if(l&&l.me&&a>t+120){Dd(s,l);continue}a<i&&(!l||l.old)&&(i=a,e=s)}e&&(Ad=1,GS(e,{}).catch(()=>{}).finally(()=>{Ad=0}))}var Xd=()=>[...Gi.values()].filter(n=>n.me).map(n=>n.me),as=null;function qd(n){if(as=null,!ot.on||!ot.swap||!zi||n.fly){qh();return}let t=-Math.sin(n.yaw),e=-Math.cos(n.yaw),i=9;for(let s of Fg(n.x,n.z,14)){let r=ot.f[s.id];if(!r||!r.n)continue;let o=t*s.nx+e*s.nz;if(o>-.25)continue;let a=((s.x+s.nx*s.p-n.x)*s.nx+(s.z+s.nz*s.p-n.z)*s.nz)/o;if(a<0||a>i)continue;let l=(n.x+t*a-s.x)*s.tx+(n.z+e*a-s.z)*s.tz;l>=0&&l<=s.w&&(i=a,as=s)}qh()}function qh(){let n=ws("#swap");if(ot.on||(as=null),n.classList.toggle("on",!!as),!as)return;let t=ot.f[as.id];ws("#swt").textContent=t.v<0?"No photo here":`Photo ${t.v+1} of ${t.n}, ${t.d[t.v].slice(0,4)}`,ws("#swnext").style.display=t.n>1||t.v<0?"":"none",ws("#swoff").style.display=t.v<0?"none":""}function Pg(n){if(!as)return;let t=ot.f[as.id];t.v=n?(t.v+1)%t.n:-1,yi();let e=Gi.get(Bg(as.mx,as.mz));e&&(e.old=!0),rn.refit(Ja),qh()}var Ed="",Cd=0,Rd=null;async function Yd(n,t,e){if(!ot.auto||!n||t.fly){Ed="";return}if(n!=Ed){Ed=n,Cd=0,Rd=null;return}if(Cd+=e,Rd||Cd<20)return;Rd=1,await Ur();let i=Ao(n,t.x,t.z);i&&!Lr(ot.done,i)&&!Lr(ot.q,i)&&!ot.no.includes(Ue(i))&&Fr(i).length>=2&&(i.v=1,Ya(i))}var vi="",Ig=0,Lg=n=>{vi=n,clearTimeout(Ig),Ig=setTimeout(()=>{vi="",En()},6e3),En()},Pr=null,VS=(n,t)=>{let e=ki(n,t,60,i=>i.k!=1&&i.nm);return e?So(Vh(e.e).nm):""};function $d(n,t){let e=ws("#pphoto");if(!zi){e.textContent="Loading";return}let i=VS(n,t),s=i&&Ao(i,n,t),r=s?Ue(s):"";if(Pr&&Pr.k==r&&Pr.r==Id+ot.q.length+ot.done.length+Object.keys(ot.none).length*99)return;if(Pr={k:r,it:s,r:Id+ot.q.length+ot.done.length+Object.keys(ot.none).length*99},e.disabled=!1,!s){e.textContent="Move to a street";return}let o=Fr(s).length;e.textContent=ot.none[Ue(s)]?"No photos of this street exist":Lr(ot.q,s)?"Take off the list":o?`Add ${s.r?"this stretch":"this street"}, about ${qa(s)} MB`:Nr(s).length?"Photos saved":"No house fronts here"}function Zd(){let n=Pr&&Pr.it;!n||ot.none[Ue(n)]||(Lr(ot.q,n)?ot.q=ot.q.filter(t=>Ue(t)!=Ue(n)):Ya(n,!0),yi(),Pr=null,En())}function $a(n,t,e,i){if(Ur().then(()=>{$a.k||($a.k=1,En())}),n.appendChild(e("h3","","Street photos")),t(n,"Show photos",ot.on?"On":"Off",()=>Za(),ot.on?"yes":""),!zi){n.appendChild(e("p","note","Loading"));return}let s=ot.q.reduce((h,f)=>h+Cg(f),0);zd(),ot.q.length||Zn?t(n,Zn?Zn.t:"Download now",Zn?"Stop":`about ${s} MB`,()=>Vd(),"act go"):n.appendChild(e("p","note","Move the map to a street and add it. Then download when you are on Wi-Fi, and keep the app open until it finishes."));let r=(h,f,p,m)=>{if(f.length){n.appendChild(e("h3","",h));for(let y of f){let g=t(n,y.n+(y.r?", part":""),p(y),()=>{i.focus(y),rn.padOn()||g.classList.toggle("open")},"stop"),x=e("div","tools"),w=e("u","","Remove");w.setAttribute("role","button"),w.onclick=E=>{E.stopPropagation(),m(y)},x.appendChild(w),g.appendChild(x)}}},o=h=>{ot.q=ot.q.filter(f=>Ue(f)!=Ue(h)),ot.no.includes(Ue(h))||ot.no.push(Ue(h)),yi(),En()},a=h=>h.ok===void 0?`about ${qa(h)} MB`:`${h.ok} of ${h.of} fronts, from ${h.y}, ${Cg(h)} MB`,l=(h,f)=>{f.length>1&&t(n,vi==h?"Press again to take these "+f.length+" off":h,"",()=>{if(vi!=h){Lg(h);return}vi="";for(let p of[...f])o(p)})},c=ot.q.filter(h=>!h.v),u=ot.q.filter(h=>h.v);r("Streets you chose",c,a,o),l("Clear the streets you chose",c),r("Added because you walked there",u,a,o),l("Clear the streets you walked",u),r("On this device",ot.done,h=>{let f=Nr(h).filter(p=>ot.f[p.id]?.n).length;return`${f} front${f==1?"":"s"}`},h=>BS(h)),n.appendChild(e("h3","","Add several at once"));{let h=new Set,f=[];if(vi=="screen")for(let p of vd(...i.box())){let m=Ao(p.n,p.x,p.z);!m||h.has(Ue(m))||f.length>=30||(h.add(Ue(m)),!Lr(ot.q,m)&&Fr(m).length&&f.push(m))}vi=="screen"&&!f.length&&(vi=""),t(n,vi=="screen"?`Press again to add ${f.length} street${f.length==1?"":"s"}${f.length>=30?", the most in one go":""}`:"All the streets on screen",vi=="screen"?`about ${f.reduce((p,m)=>p+qa(m),0)} MB`:"",()=>{if(vi!="screen"){Lg("screen");return}vi="";for(let p of f)Ya(p,!0);En()})}i.walk()&&t(n,`The streets on ${i.walk().w.name}`,"",()=>{let h=0,f=new Set;for(let[p,m,y]of i.walk().pts){let g=Ao(p,m,y);!g||f.has(Ue(g))||(f.add(Ue(g)),Ya(g,!0)&&h++)}rn.toast(h?`${h} added`:"Nothing new on this walk"),En()}),n.appendChild(e("h3","","Settings")),t(n,"Add streets I walk along",ot.auto?"On":"Off",()=>{ot.auto=ot.auto?0:1,yi(),En()},ot.auto?"yes":""),t(n,"Buttons to swap a bad photo",ot.swap?"On":"Off",()=>{ot.swap=ot.swap?0:1,yi(),En()},ot.swap?"yes":""),n.appendChild(e("p","note","Photos: City of Amsterdam, CC BY 4.0. Some will show a van, a closed shutter or an old shop.")),t(n,"Back to options","",()=>i.back())}var Jd=()=>Zn?Zn.t:ot.q.length?`${ot.q.length} to download`:ot.done.length?`${ot.done.length} saved`:"None yet";function Kd(n,t,e,i,s){for(let[r,o]of s?[[ot.done,"#7fd48a"],[ot.q.filter(a=>a.v),"#8fb8ff"],[ot.q.filter(a=>!a.v),"#ffb547"]]:[[ot.done,"#7fd48a"]]){n.strokeStyle=o,n.lineWidth=Rr(i*3,3,9)*(s?1:.7),n.lineCap="round",n.globalAlpha=.8;for(let a of r)for(let l of Od(a.n)){n.beginPath();let c=0;for(let u=0;u<=l.len+7.9;u+=8){let[h,f]=Ha(l,Math.min(u,l.len));if(!Ld(a,h,f)){c=0;continue}c?n.lineTo(t(h),e(f)):n.moveTo(t(h),e(f)),c=1}n.stroke()}}n.globalAlpha=1}var zg={last:null,survey:zd,item:Ao,queue:Ya,fronts:Ur,frontsOf:Nr,D:()=>ot,run:Vd,groups:Gi,cells:Dr,byId:To,local:Og,rect:Gd,look:Bd,assign:kd},jd=zg;var nt,ci,np,Ve=n=>document.querySelector(n),bi=(n,t,e)=>Math.min(e,Math.max(t,n)),re=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},el=[["food","Restaurants",1],["cafe","Caf\xE9s and bars",1],["shop","Shops",0],["sight","Sights and museums",1],["use","Toilets, water, pharmacies",0],["hotel","Hotels",0],["tram","Trams, metro and ferries",1],["num","House numbers",0]],er=[["Slow",3.6],["Relaxed",4.4],["Steady",5],["Brisk",5.8]],Ke={},Oe=[],Jn=0,Cs=[],Me=null,Re="go",yn=-1,Vi=[],js=new Map;var He=null,Qs=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,""),Kn=()=>Oe[Jn];function HS(){try{let n=JSON.parse(localStorage.getItem("ams-walks")||"{}");Oe=n.walks||[],Jn=bi(n.cur||0,0,Math.max(0,Oe.length-1)),Ke=n.show||{},Ke.corner==null&&(Ke.corner=1),Ro=(n.recent||[]).filter(t=>t&&t.t&&t.f),Hi=n.jp??1}catch{}Oe.length||(Oe=[$h()]);for(let[n,,t]of el)n in Ke||(Ke[n]=t);Ke.corner==null&&(Ke.corner=1)}var Ka=()=>{try{localStorage.setItem("ams-walks",JSON.stringify({walks:Oe,cur:Jn,show:Ke,recent:Ro,jp:Hi}))}catch{}},$h=()=>{let n=1;for(;Oe.some(t=>t.name=="Walk "+n);)n++;return{name:"Walk "+n,stops:[],pace:1,start:600,loop:!1}},nl=(n,t)=>{let e=n/1e3,i=t/1e3,s=52.3789,r=4.9003,o=0;for(let a=0;a<4;a++)for(let l=0;l<4-a;l++){let c=e**a*i**l;s+=np[0][o]*c,r+=np[1][o]*c,o++}return[s,r]};async function op(n,t){nt=n,ci=t,np=ci.ll,ud(ci),Fd(n,nl),Hd(()=>{Re=="show"&&nt.isMenu()&&(Ce(),Qh())}),Vi=ci.places.map(e=>({n:e[0],c:e[1],x:e[2]/10,z:e[3]/10,k:e[4],h:e[5],a:e[6],o:e[7]}));for(let e of ci.stops)Vi.push({n:e[0],c:6,x:e[3]/10,z:e[4]/10,k:e[1]=="Tram"?"Tram stop":e[1]=="Metro"?"Metro station":"Ferry",l:e[2]});for(let e of Vi){let i=(e.x/50|0)+","+(e.z/50|0),s=js.get(i);s||js.set(i,s=[]),s.push(e)}Vi=Vi.filter(e=>!(e.c==3&&nt.lms.some(i=>Math.hypot(i.x-e.x,i.z-e.z)<90&&(Qs(e.n).includes(Qs(i.n))||Qs(i.n).includes(Qs(e.n)))))),js.clear();for(let e of Vi){let i=(e.x/50|0)+","+(e.z/50|0),s=js.get(i);s||js.set(i,s=[]),s.push(e)}Wg=gd(Vi),HS(),$S(),KS(),Cn()}var Wg=[],WS=45;function Xg(n,t){let e=null,i=30;for(let s of Jh(n,t,30)){if(!s.cr)continue;let r=Math.hypot(s.x-n,s.z-t);Math.hypot(s.cr.x-n,s.cr.z-t)<24&&r<i&&(i=r,e=s)}return e}var XS=n=>{for(let t of n)if(/^(Turn|Bear|Sharp)/.test(t.t)&&!t.by){let e=Xg(t.x,t.z);e&&(t.by=e.n,t.t+=`, by ${e.n}`)}return n},As=n=>(n=Math.round(n),String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),Wi=n=>n<950?Math.round(n/10)*10+" m":(n/1e3).toFixed(1)+" km",Ts=n=>n<60?Math.max(1,Math.round(n))+" min":Math.floor(n/60)+" h "+String(Math.round(n%60)).padStart(2,"0"),qg=(n,t)=>ki(n,t,90,e=>e.k!=1&&e.k!=5)||ki(n,t,250);function Yg(n){let t=er[n.pace][1]/3.6,e=[],i=n.stops.map(f=>qg(f[0],f[1])),s=n.stops.map((f,p)=>p);n.loop&&s.length>1&&s.push(0);let r=n.start,o=0,a=0,l=0,c=0,u=!1,h=[r];for(let f=1;f<s.length;f++){let p=dd(i[s[f-1]],i[s[f]]);if(!p){u=!0,e.push(null),h.push(r);continue}let m=0,y=0;for(let x of p)x.k==1?y+=x.sec/60:m+=x.len;let g=m/t/60;r+=(n.stops[s[f-1]][3]||0)*(f>1,1),c+=n.stops[s[f-1]][3]||0,r+=g+y,o+=m,a+=g,l+=y,e.push({parts:p,d:m,m:g+y,dirs:XS(md(p)),pts:pd(p)}),h.push(r)}return s.length&&!n.loop&&(c+=n.stops[s[s.length-1]][3]||0,r+=n.stops[s[s.length-1]][3]||0),{w:n,legs:e,sum:{dist:o,walk:a,ferry:l,stay:c,end:r,arr:h,seq:s,bad:u}}}function Cn(){tr=!1;let n=Yg(Kn());Cs=n.legs,Me=n.sum,mp(),Ka(),Re=="walk"&&Ce()}var tr=!1,_n=null,Fe={k:"here"},on=null,Ro=[],Rn=null,Hi=1,Po=()=>tr&&_n?_n:{w:Kn(),legs:Cs,sum:Me},$g=()=>Fe.k=="pt"||Fe.k=="gps"&&Fe.x!=null?[Fe.x,Fe.z,Fe.n]:[nt.P.x,nt.P.z,"Where I am standing"];function ls(n){if(_n=null,on){let t=$g();if(_n=Yg({name:`To ${on.n}`,stops:[[t[0],t[1],t[2],0],[on.x,on.z,on.n,0]],pace:Hi,start:nt.X.nowMin(),loop:!1}),!n&&!_n.sum.bad){let e=s=>s&&Math.round(s.x/8)+","+Math.round(s.z/8),i={f:Fe.k=="pt"?{...Fe}:{k:Fe.k},t:{...on}};Ro=[i,...Ro.filter(s=>!(e(s.t)==e(i.t)&&s.f.k==i.f.k&&e(s.f)==e(i.f)))].slice(0,8)}}tr=!0,mp(),Ka()}function jh(n){Fe=n,Rn=null,nr=Ve("#find").value="",ls(),cs("route"),rl()}function ip(n){nt.toast("Finding you"),nt.X.fix().then(t=>{jh({k:"gps",x:t.x,z:t.z,n:"My real location"})}).catch(t=>{nt.toast(t.message),Fe.k=="gps"&&(Fe={k:"here"},ls(!0),Re=="route"&&Ce())})}function Zg(n,t,e){on={x:+n.toFixed(1),z:+t.toFixed(1),n:e||ja(n,t)},Rn=null,nr=Ve("#find").value="",Fe.k=="gps"&&Fe.x==null&&ip(),ls(),cs("route"),rl()}function No(n,t,e){if(!nt.inside(n,t)){nt.toast("That is outside this map");return}if(!ki(n,t,250)){nt.toast("No footpath near there");return}Re=="route"&&Rn=="from"?jh({k:"pt",x:+n.toFixed(1),z:+t.toFixed(1),n:e||ja(n,t)}):Zg(n,t,e)}var Io=!1,qS={focus:n=>{let t=jd.frontsOf(n),e=t[t.length>>1];e&&nt.focus(e.mx,e.mz,n.n)},back:()=>{Io=!1,Qh(),Ce()},walk:()=>Cs.length?{w:Kn(),get pts(){let n=[];for(let t of Cs)if(t){for(let e of t.parts)if(e.k!=1&&e.nm&&e.len>12)for(let i=0;i<e.pts.length;i+=3)n.push([So(e.nm),e.pts[i][0],e.pts[i][1]])}return n}}:null,box:()=>{let n=nt.mapC.s*.6,t=Ve("#map").clientWidth/n/2,e=Ve("#map").clientHeight/n/2;return[nt.mapC.x-t,nt.mapC.z-e,nt.mapC.x+t,nt.mapC.z+e]}},Qh=()=>{let n=document.body.classList;n.toggle("pv",Re=="show"&&Io),n.toggle("rt",Re=="route"&&!Rn),n.toggle("ask",Re=="route"&&!!Rn),Ve("#proute").textContent=Re=="route"&&Rn?Rn=="from"?"Start here":"Finish here":"Route here"},Gg=n=>{Rn=n,nr=Ve("#find").value="",yn=-1,cs("route"),Ve("#list").scrollTop=0};function YS(n){if(Rn){n.appendChild(re("h3","",Rn=="from"?"Where do you start?":"Where are you going?")),nr.trim()||(Rn=="from"&&(he(n,"My real location","GPS",()=>ip()),he(n,"Where I am standing","In the app",()=>jh({k:"here"}))),n.appendChild(re("p","note","Search above, choose below, or move the map to the spot.")));let s=ap();for(let[r,o,a,l]of s)he(n,r,o,()=>No(a,l,r));s.length||n.appendChild(re("p","","Nothing by that name in this area.")),he(n,"Cancel","",()=>{Rn=null,cs("route")});return}let t=he(n,Fe.k=="here"?"Where I am standing":Fe.k=="gps"?"My real location":Fe.n,"Change",()=>Gg("from"),"end");if(t.prepend(re("i","","A")),Fe.k=="here"){let s=Va(nt.P.x,nt.P.z);s&&t.querySelector(".a").appendChild(re("small","",s))}if(he(n,on?on.n:"Choose where to go",on?"Change":"",()=>Gg("to"),"end"+(on?"":" act")).prepend(re("i","","B")),_n&&_n.sum.bad&&n.appendChild(re("p","bad","There is no way to walk between these two.")),_n&&!_n.sum.bad){let s=_n.sum,r=re("div","sum");r.appendChild(re("strong","",Wi(s.dist))),r.appendChild(re("strong","",Ts(s.end-_n.w.start))),r.appendChild(re("span","",`${s.ferry?Ts(s.ferry)+" of that on a ferry. ":""}Leave now and arrive about ${As(s.end)}, Amsterdam time.`)),n.appendChild(r),he(n,"Preview on foot",ix(_n.legs),()=>Qa(!1),"act go"),he(n,"Preview from the air","",()=>Qa(!0),"act"),he(n,"Swap start and finish","",()=>{let a=$g();Fe={k:"pt",x:on.x,z:on.z,n:on.n},on={x:+a[0].toFixed(1),z:+a[1].toFixed(1),n:a[2]=="Where I am standing"||a[2]=="My real location"?ja(a[0],a[1]):a[2]},ls(),Ce()});let o=he(n,"Pace",`${er[Hi][0]}, ${er[Hi][1]} km/h`,()=>{Hi=(Hi+1)%4,ls(!0),Ce()});o._adj=a=>{Hi=bi(Hi+a,0,3),ls(!0),Ce()},he(n,"Save as a walk","",()=>{let a={...$h(),name:_n.w.name.slice(0,60),pace:Hi,stops:_n.w.stops.map((l,c)=>c?[...l]:[+l[0].toFixed(1),+l[1].toFixed(1),Fe.k=="pt"?l[2]:ja(l[0],l[1]),0])};Oe.length==1&&!Oe[0].stops.length&&(Oe=[]),Oe.push(a),Jn=Oe.length-1,Cn(),cs("walk"),nt.toast("Saved with your walks")}),n.appendChild(re("h3","","Directions"));for(let a of _n.legs)for(let l of a.dirs)he(n,l.t,l.ferry?"":Wi(l.len),()=>nt.focus(l.x,l.z,""),"dir")}let i=Ro.filter(s=>!(on&&s.t.x==on.x&&s.t.z==on.z&&s.f.k==Fe.k&&s.f.x==(Fe.k=="pt"?Fe.x:void 0)));if(i.length){n.appendChild(re("h3","","Recent"));for(let s of i)he(n,s.t.n,"from "+(s.f.k=="pt"?s.f.n:s.f.k=="gps"?"my real location":"where I stand"),()=>{if(on={...s.t},s.f.k=="gps"){Fe={k:"gps"},ls(!0),ip();return}Fe={...s.f},ls(),Ce(),rl()})}}function il(n,t,e){let i=Kn();if(i.stops.length>=40){nt.toast("That is the most stops one walk can hold");return}if(!nt.inside(n,t)){nt.toast("That is outside this map");return}if(!ki(n,t,250)){nt.toast("No footpath near there");return}i.stops.push([+n.toFixed(1),+t.toFixed(1),e||ja(n,t),0]),nt.toast(`${Es(i.stops.length-1)}  ${i.stops[i.stops.length-1][2]} added to ${i.name}`),Cn()}var Es=n=>n<26?String.fromCharCode(65+n):String(n+1);function ja(n,t){let e=null,i=22;for(let s of nt.lms){let r=Math.hypot(s.x-n,s.z-t);r<Math.max(i,38)&&(!e||r<i)&&(e=s.n,i=Math.min(r,22))}for(let s of Jh(n,t,18)){let r=Math.hypot(s.x-n,s.z-t);Ke[el[s.c][0]]&&r<i&&(i=r,e=s.n)}return e||Va(n,t)||"Point on the map"}function Jg(){let n=Kn();if(n.stops.length<4){nt.toast("Add at least four stops first");return}let t=n.stops.map(h=>qg(h[0],h[1]));if(t.some(h=>!h))return;let e=fd(t),i=t.length,s=h=>{let f=0;for(let p=1;p<i;p++)f+=e[h[p-1]][h[p]];return f+(n.loop?e[h[i-1]][h[0]]:0)},r=[0],o=new Set([...Array(i).keys()].slice(1));for(;o.size;){let h=r[r.length-1],f=-1;for(let p of o)(f<0||e[h][p]<e[h][f])&&(f=p);r.push(f),o.delete(f)}let a=Math.min(s(r)),l=!0,c=[...Array(i).keys()];for(s(c)<=a&&(r=c,a=s(c));l;){l=!1;for(let h=1;h<i;h++)for(let f=h;f<i;f++)for(let p of[0,1]){let m;if(p==0)m=r.slice(0,h).concat(r.slice(h,f+1).reverse(),r.slice(f+1));else{m=r.slice();let[g]=m.splice(h,1);m.splice(f,0,g)}let y=s(m);y<a-.5&&(r=m,a=y,l=!0)}}let u=Me.dist;n.stops=r.map(h=>n.stops[h]),Cn(),nt.toast(u-Me.dist>20?`Reordered. ${Wi(u-Me.dist)} shorter`:"Already in the shortest order")}var nr="";function $S(){for(let n of document.querySelectorAll("#tabs button[data-t]"))n.onclick=()=>{cs(n.dataset.t)};Ve("#find").oninput=n=>{nr=n.target.value,Re!="go"&&!(Re=="route"&&Rn)?cs("go"):Ce()},Ve("#pphoto").onclick=()=>Zd(),Ve("#pgo").onclick=()=>nt.goto(),Ve("#proute").onclick=()=>No(nt.mapC.x,nt.mapC.z,nt.pickName()),Ve("#padd").onclick=()=>il(nt.mapC.x,nt.mapC.z,nt.pickName())}function cs(n){n!="show"&&(Io=!1),n!="route"&&(Rn=null);let t=tr;n=="walk"&&(tr=!1),n=="route"&&(tr=!0,Re!="route"&&on&&Fe.k=="here"&&ls(!0)),Re=n,yn=-1,t!=tr&&mp(),Qh();for(let e of document.querySelectorAll("#tabs button[data-t]"))e.classList.toggle("on",e.dataset.t==n);n=="show"&&nt.X.check().then(()=>{Re=="show"&&Ce()}),Ve("#find").style.display=n=="go"||Rn?"":"none",Ce()}var sl=n=>{let t=["go","route","walk","show"];cs(t[(t.indexOf(Re)+n+3)%3])},he=(n,t,e,i,s)=>{let r=re("button","row "+(s||""));return r.appendChild(re("span","a",t)),e&&r.appendChild(re("span","b",e)),r.onclick=i,n.appendChild(r),r};function ap(){let n=Qs(nr.trim()),t=[];if(!n)return nt.lms.map(o=>[o.n,"",o.x,o.z]);let e=n.match(/^(.*\D)\s*(\d+)\s*[a-z]?$/);if(e){let o=e[1].trim();for(let a in ci.hn){let l=Qs(a);if(!l.startsWith(o))continue;let c=ci.hn[a],u=null;for(let h=0;h<c.length;h+=3)(u==null||Math.abs(c[h]-e[2])<Math.abs(c[u]-e[2]))&&(u=h);u!=null&&t.push([a+" "+c[u],c[u]==e[2]?"Address":"Nearest number",c[u+1]/10,c[u+2]/10,l.length])}if(t.sort((a,l)=>a[4]-l[4]),t.length)return t.slice(0,12)}let i=o=>{o=Qs(o);let a=o.indexOf(n);return a<0?-1:(a==0?0:o[a-1]==" "?1:3)+o.length/200},s=[];for(let o of nt.lms){let a=i(o.n);a>=0&&s.push([a-.6,o.n,"Landmark",o.x,o.z])}nt.H.names.forEach((o,a)=>{let l=i(o);if(l>=0){let c=nt.H.lab.filter(h=>h[0]==a),u=c[c.length>>1];u&&s.push([l-.3,o,"Street or water",u[1],u[2]])}});for(let o of Vi){let a=i(o.n);a>=0&&s.push([a,o.n,o.k+(o.l&&o.l.length?" "+o.l.join(", "):""),o.x,o.z])}if(s.length<4)for(let o of Vi)Qs(o.k).includes(n)&&s.push([2+Math.hypot(o.x-nt.mapC.x,o.z-nt.mapC.z)/1e4,o.n,o.k,o.x,o.z]);let r=new Set;return s.sort((o,a)=>o[0]-a[0]).filter(o=>{let a=o[1]+o[2]+Math.round(o[3]/60)+Math.round(o[4]/60);return r.has(a)?!1:(r.add(a),!0)}).slice(0,50).map(o=>o.slice(1))}var Js=0;function Ce(){let n=Ve("#list"),t=n.scrollTop;n.innerHTML="";let e=Kn();if(Re=="go"){let i=ap();for(let[s,r,o,a]of i)he(n,s,r,()=>{nt.focus(o,a,s),yn=-1,Zh()});i.length||n.appendChild(re("p","","Nothing by that name in this area."))}if(Re=="route"&&YS(n),Re=="show"&&Io)$a(n,he,re,qS);else if(Re=="show"){he(n,"Street photos",Jd(),()=>{Io=!0,Qh(),Ce()},"act"),he(n,"Places on corners",Ke.corner?"First":"Off",()=>{Ke.corner=Ke.corner?0:1,Ka(),Ce()},Ke.corner?"yes":"");for(let[i,s]of el)he(n,s,Ke[i]?"On":"Off",()=>{Ke[i]=Ke[i]?0:1,Ka(),Ce()},Ke[i]?"yes":"");n.appendChild(re("p","note","Names appear beside you as you walk, and on the map when you zoom in. Opening hours come from OpenStreetMap volunteers, so check before a special trip.")),n.appendChild(re("h3","","This app"));{let i=he(n,"Time of day",nt.X.clock(),()=>{nt.X.time(1),Ce()});i._adj=s=>{nt.X.time(s*.5),Ce()}}{let i=nt.X.db,s=nt.X.ready();he(n,"Use without internet",i.busy?`Saving, ${Math.round(i.have)} of ${Math.round(i.mb)} MB`:i.err?i.err:s?"Ready":i.none?"Not available in this browser":`Save ${Math.max(1,Math.round(i.mb-i.have))} MB`,()=>{if(!i.none){if(s){nt.toast("The whole city is saved on this device");return}nt.X.saveAll(()=>{Re=="show"&&Ce()}),Ce()}},s?"yes":"")}nt.X.phone&&he(n,"Swipe the screen to look",nt.X.swipe()?"On":"Off",()=>{nt.X.swipe(!nt.X.swipe()),Ce()},nt.X.swipe()?"yes":""),he(n,"Look up and down",nt.ST.inv?"Inverted":"Normal",()=>{nt.ST.inv=!nt.ST.inv,nt.saveSt(),Ce()}),he(n,"Graphics",nt.QL().n,()=>{nt.setQ((nt.ST.q+1)%3),Ce()}),he(n,"Speed report","",()=>nt.X.report())}if(Re=="walk"){let i=re("input","name");if(i.value=e.name,i.setAttribute("aria-label","Name of this walk"),i.onchange=()=>{e.name=i.value.trim()||e.name,Ka(),Ce()},i.onkeydown=r=>{r.code=="Enter"&&i.blur(),r.stopPropagation()},n.appendChild(i),e.stops.length||n.appendChild(re("p","note","Move the map to where you want to start, then add a stop. Add a second stop and the route appears.")),Me&&e.stops.length>1){let r=re("div","sum");r.appendChild(re("strong","",Wi(Me.dist))),r.appendChild(re("strong","",Ts(Me.end-e.start)));let o=[`${Ts(Me.walk)} walking`];Me.stay&&o.push(`${Ts(Me.stay)} at stops`),Me.ferry&&o.push(`${Ts(Me.ferry)} on ferries`),r.appendChild(re("span","",`${As(e.start)} to ${As(Me.end)}. ${o.join(", ")}.`)),Me.bad&&r.appendChild(re("span","bad","One stop cannot be reached on foot.")),n.appendChild(r)}e.stops.forEach((r,o)=>{let a=he(n,r[2],"",()=>{nt.focus(r[0],r[1],r[2]),nt.padOn()||a.classList.toggle("open")},"stop");a.dataset.i=o,a.prepend(re("i","",Es(o)));let l=re("span","b",(Me.arr[o]!=null&&e.stops.length>1?As(Me.arr[o]):"")+(r[3]?`, stay ${r[3]} min`:""));a.appendChild(l);let c=re("div","tools"),u=(h,f,p)=>{let m=re("u","",h);m.title=f,m.setAttribute("role","button"),m.setAttribute("aria-label",f),m.onclick=y=>{y.stopPropagation(),p()},c.appendChild(m)};u("\u22125","Stay 5 minutes less",()=>Qd(o,-5)),u("+5","Stay 5 minutes longer",()=>Qd(o,5)),u("\u2191","Move earlier",()=>sp(o,-1)),u("\u2193","Move later",()=>sp(o,1)),u("Remove","Remove this stop",()=>Kg(o)),a.appendChild(c),a._adj=h=>Qd(o,h*5)});let s=he(n,"Pace",`${er[e.pace][0]}, ${er[e.pace][1]} km/h`,()=>{e.pace=(e.pace+1)%4,Cn()});if(s._adj=r=>{e.pace=bi(e.pace+r,0,3),Cn()},s=he(n,"Set off at",As(e.start),()=>{e.start=(e.start+30)%1440,Cn()}),s._adj=r=>{e.start=(e.start+r*15+1440)%1440,Cn()},he(n,"Finish back at the start",e.loop?"Yes":"No",()=>{e.loop=!e.loop,Cn()}),e.stops.length>1&&!Me.bad){he(n,"Preview on foot","",()=>Qa(!1),"act"),he(n,"Preview from the air","",()=>Qa(!0),"act"),e.stops.length>3&&he(n,"Find the shortest order","",Jg),he(n,"Save for phone maps","GPX file",ZS),he(n,"Save the directions","Text file",JS),he(n,"Send to another device","Link or code",()=>nt.X.send(e)),n.appendChild(re("h3","","Directions"));let r=0;Cs.forEach((o,a)=>{n.appendChild(re("h4","",`${Es(Me.seq[a])} to ${Es(Me.seq[a+1])}, ${Wi(o.d)}, ${Ts(o.m)}`));for(let l of o.dirs)he(n,l.t,l.ferry?"":Wi(l.len),()=>nt.focus(l.x,l.z,""),"dir")})}n.appendChild(re("h3","","Your walks")),Oe.forEach((r,o)=>he(n,r.name,o==Jn?"Open":r.stops.length+(r.stops.length==1?" stop":" stops"),()=>{Jn=o,Js=0,Cn(),Ce(),rl()},o==Jn?"yes":"")),he(n,"Start a new walk","",()=>{Oe.push($h()),Jn=Oe.length-1,Cn(),Ce()}),he(n,"Bring in a walk","Link or GPX file",()=>nt.X.bring()),he(n,Js?"Press again to delete "+e.name:"Delete this walk","",()=>{if(!Js){Js=1,Ce(),setTimeout(()=>{Js&&(Js=0,Re=="walk"&&Ce())},4e3);return}Js=0,Oe.splice(Jn,1),Oe.length||(Oe=[$h()]),Jn=bi(Jn,0,Oe.length-1),Cn(),Ce()},Js?"warn":"")}n.scrollTop=t,Zh()}var Qd=(n,t)=>{let e=Kn().stops[n];e[3]=bi((e[3]||0)+t,0,240),Cn()},sp=(n,t)=>{let e=Kn().stops,i=n+t;i<0||i>=e.length||([e[n],e[i]]=[e[i],e[n]],yn>=0&&(yn+=t),Cn())},Kg=n=>{Kn().stops.splice(n,1),Cn()},Do=()=>[...document.querySelectorAll("#list .row")];function Zh(){let n=Do();yn>=n.length&&(yn=n.length-1),n.forEach((t,e)=>t.classList.toggle("sel",e==yn))}function tu(n){let t=Do();if(!t.length)return;yn=bi(yn+n,0,t.length-1),Zh(),t[yn].scrollIntoView({block:"nearest"});let e=t[yn];if(e.dataset.i!=null){let i=Kn().stops[e.dataset.i];nt.focus(i[0],i[1],i[2],1)}}function eu(n){let t=Do()[yn];return t&&t._adj?(t._adj(n),!0):!1}function lp(){let n=Do()[yn];return n?(n.click(),!0):!1}function cp(){yn>=0&&(yn=-1,Zh())}var hp=()=>{let n=Do()[yn];return n&&n.dataset.i!=null?+n.dataset.i:-1},nu=n=>{let t=hp();return t<0?!1:(sp(t,n),Do()[yn]?.scrollIntoView({block:"nearest"}),!0)},up=()=>{let n=hp();return n<0?!1:(Kg(n),!0)};function fp(){Re=Re||"go",Rn=null,nr=Ve("#find").value="",Re=="route"&&on&&Fe.k=="here"&&ls(!0),cs(Re)}function rl(){let n=Po().w.stops;if(tr&&_n)for(let a of _n.legs)a&&(n=n.concat(a.pts));if(!n.length)return;let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let a of n)t=Math.min(t,a[0]),e=Math.max(e,a[0]),i=Math.min(i,a[1]),s=Math.max(s,a[1]);nt.mapC.x=(t+e)/2,nt.mapC.z=(i+s)/2,nt.stopGlide();let r=Ve("#map").clientWidth,o=Ve("#map").clientHeight;nt.mapC.s=bi(Math.min(r*.82/(e-t+60),o*.78/(s-i+60))/.6,.25,6)}function jg(n,t,e){let i=re("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3),nt.toast(`Saved ${n} to your Downloads folder`)}var Qg=()=>Kn().name.replace(/[^\p{L}\d ._-]/gu,"").trim()||"Walk",tp=n=>n.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]);function tx(){let n=Kn(),t=(i,s)=>{let[r,o]=nl(i,s);return`lat="${r.toFixed(6)}" lon="${o.toFixed(6)}"`},e=`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Amsterdam walk planner" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${tp(n.name)}</name><desc>${Wi(Me.dist)}, ${Ts(Me.end-n.start)}. Map data (c) OpenStreetMap contributors</desc></metadata>
`;n.stops.forEach((i,s)=>{e+=`<wpt ${t(i[0],i[1])}><name>${Es(s)} ${tp(i[2])}</name>${i[3]?`<desc>Stay ${i[3]} min</desc>`:""}</wpt>
`}),e+=`<trk><name>${tp(n.name)}</name>
`;for(let i of Cs)e+=`<trkseg>
`+i.pts.map(s=>`<trkpt ${t(s[0],s[1])}/>`).join(`
`)+`
</trkseg>
`;return e+`</trk>
</gpx>
`}function ex(){let n=Kn(),t=`${n.name}\r
${Wi(Me.dist)}, ${Ts(Me.end-n.start)} in all, ${As(n.start)} to ${As(Me.end)} at ${er[n.pace][1]} km/h\r
`;return Cs.forEach((e,i)=>{let s=n.stops[Me.seq[i]],r=n.stops[Me.seq[i+1]];t+=`\r
${Es(Me.seq[i])}  ${s[2]}${i==0?"":", arrive "+As(Me.arr[i])}${s[3]?`, stay ${s[3]} min`:""}\r
`;for(let o of e.dirs)t+=`   ${o.t}${o.ferry?"":", "+Wi(o.len)}\r
`;i==Cs.length-1&&(t+=`\r
${Es(Me.seq[i+1])}  ${r[2]}, arrive ${As(Me.arr[i+1])}\r
`)}),t+`\r
Map data (c) OpenStreetMap contributors\r
`}var ZS=()=>jg(Qg()+".gpx","application/gpx+xml",tx()),JS=()=>jg(Qg()+" directions.txt","text/plain",ex()),Vg=["#ff8a5c","#ffd166","#c792ea","#7bdff2","#a5e887","#9fb4ff","#ff6fae"];function dp(n,t,e,i,s,r){{let l=Re=="show"&&Io;Kd(n,t,e,i,l),l&&$d(nt.mapC.x,nt.mapC.z)}let o=(l,c,u=20)=>l>-u&&c>-u&&l<s+u&&c<r+u;if(Ke.tram){n.strokeStyle="#ffffff55",n.lineWidth=bi(i*1.1,1,2.5),n.beginPath();for(let l of ci.trams)if(o(t(l[0]/10),e(l[1]/10),500)){n.moveTo(t(l[0]/10),e(l[1]/10));for(let c=2;c<l.length;c+=2)n.lineTo(t(l[c]/10),e(l[c+1]/10))}n.stroke()}if(i>1){n.font='500 12px "Segoe UI",system-ui',n.textAlign="center";let l=[];for(let c of nt.H.lab){let u=t(c[1]),h=e(c[2]);if(!o(u,h))continue;let f=nt.H.names[c[0]],p=f.length*6.4;l.some(m=>Math.abs(m[0]-u)<(m[2]+p)/2+8&&Math.abs(m[1]-h)<16||m[3]==f&&Math.hypot(m[0]-u,m[1]-h)<260)||(l.push([u,h,p,f]),n.lineWidth=3,n.strokeStyle="#15181cb0",n.strokeText(f,u,h),n.fillStyle=c[3]?"#bfe0ff":"#e9e4da",n.fillText(f,u,h))}}let a=Po().legs;if(a.length){for(let[l,c]of[["#15181c",9],["#ff9d1f",5]]){n.strokeStyle=l,n.lineWidth=c,n.lineJoin=n.lineCap="round";for(let u of a)if(u)for(let h of u.parts)n.setLineDash(h.k==1&&c==5?[4,9]:[]),n.beginPath(),h.pts.forEach((f,p)=>p?n.lineTo(t(f[0]),e(f[1])):n.moveTo(t(f[0]),e(f[1]))),n.stroke()}n.setLineDash([])}if(i>.55){let l=[],c=Math.hypot(s,r);for(let u of Vi){if(!Ke[el[u.c][0]]||u.c==5&&i<1.2||i<1.1&&u.c!=6&&u.c!=3)continue;let h=t(u.x),f=e(u.z);if(o(h,f)&&(n.fillStyle="#15181c",n.beginPath(),n.arc(h,f,4.6,0,7),n.fill(),n.fillStyle=Vg[u.c],n.beginPath(),n.arc(h,f,3.4,0,7),n.fill(),i>2.1||u.c==6&&i>1.1)){let p=u.n+(u.l&&u.l.length?"  "+u.l.join(" "):""),m=p.length*6.2;if(l.some(y=>Math.abs(y[0]-h)<(y[2]+m)/2+4&&Math.abs(y[1]-f)<14))continue;l.push([h,f,m]),n.font='500 12px "Segoe UI",system-ui',n.textAlign="center",n.lineWidth=3,n.strokeStyle="#15181c",n.strokeText(p,h,f-8),n.fillStyle=Vg[u.c],n.fillText(p,h,f-8)}}}}function pp(n,t,e){Po().w.stops.forEach((i,s)=>{let r=t(i[0]),o=e(i[1]);n.fillStyle="#fff",n.strokeStyle="#15181c",n.lineWidth=2,n.beginPath(),n.arc(r,o,12,0,7),n.fill(),n.stroke(),n.fillStyle="#15181c",n.font='700 13px "Segoe UI",system-ui',n.textAlign="center",n.fillText(Es(s),r,o+4.5)})}var Ks,Or=[],Co=[],rp=[],Lo=[];function mp(){Ks&&(nt.scene.remove(Ks),Ks.geometry.dispose(),Ks=null);let n=[],t=[],e=[];for(let s of Po().legs){if(!s)continue;let r=[],o=[];for(let c of s.parts)c.pts.forEach((u,h)=>{let f=r[r.length-1];if(!f){r.push(u),o.push(c.k==1);return}let p=Math.hypot(u[0]-f[0],u[1]-f[1]),m=Math.ceil(p/2.5);for(let y=1;y<=m;y++)r.push([f[0]+(u[0]-f[0])*y/m,f[1]+(u[1]-f[1])*y/m]),o.push(c.k==1)});let a=0,l=n.length/3;r.forEach((c,u)=>{let h=r[Math.max(0,u-1)],f=r[Math.min(r.length-1,u+1)],p=f[0]-h[0],m=f[1]-h[1],y=Math.hypot(p,m)||1,g=-m/y*.28,x=p/y*.28;u&&(a+=Math.hypot(c[0]-r[u-1][0],c[1]-r[u-1][1]));let w=o[u]?-.3:nt.terr(c[0],c[1])+.11;if(n.push(c[0]+g,w,c[1]+x,c[0]-g,w,c[1]-x),t.push(a,0,a,1),u){let E=l+u*2;e.push(E-2,E-1,E,E-1,E+1,E)}})}if(rp.forEach(s=>s.e.remove()),rp=Po().w.stops.map((s,r)=>{let o=re("div","pin");return o.appendChild(re("b","",Es(r))),o.appendChild(re("span","",s[2])),Ve("#tags").appendChild(o),{e:o,x:s[0],z:s[1],y:nt.terr(s[0],s[1])+4.6}}),!e.length)return;let i=new De;i.setAttribute("position",new jt(n,3)),i.setAttribute("uv",new jt(t,2)),i.setIndex(e),Ks=new $e(i,nt.mat("varying vec3 vW;varying vec2 vT;void main(){vW=position;vT=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vW;varying vec2 vT;void main(){clipit(vW);float e=abs(vT.y-.5)*2.;float a=fract((vT.x-abs(vT.y-.5)*.9-uTime*1.1)/2.6);float c=smoothstep(.0,.05,a)*(1.-smoothstep(.2,.25,a));vec3 k=mix(vec3(1.,.45,.04),vec3(1.,.88,.6),c);k*=mix(1.,.82,uNight)*(1.-.35*smoothstep(.8,1.,e));float f=1.-exp(-pow(distance(vW,uEye)*uFog,1.6));gl_FragColor=vec4(pow(mix(k,uHor,f*.6),vec3(1./2.2)),1.);}",{},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),Ks.frustumCulled=!1,Ks.renderOrder=4,nt.scene.add(Ks)}function KS(){let n="varying vec3 vW;varying vec3 vC;",t="attribute vec3 color;"+n+"void main(){vW=position;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",e=n+"void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vC;if(vC.r<.2){vec2 b=n.y>.5||n.y<-.5?vW.xz:vec2(dot(vW.xz,vec2(-n.z,n.x)),vW.y);a=vec3(.30,.22,.17)*(.8+.4*h1(floor(b/vec2(.22,.07))));}vec3 c=shade(a,n,vW,max(L.r,.35),L.g)+(vC.r<.2?a*vec3(1.,.72,.42)*.42:vec3(0.));gl_FragColor=vec4(tone(fogit(c,vW)),1.);}",i=(s,r,o,a)=>{let l=new De;l.setAttribute("position",new jt(s,3)),l.setAttribute("color",new jt(r,3)),l.setIndex(o);let c=new $e(l,nt.mat(t,e,{},a));return c.frustumCulled=!1,c.renderOrder=3,nt.scene.add(c),c};{let s=[],r=[],o=[];for(let a of ci.trams){let l=[];for(let c=0;c<a.length;c+=2){let u=[a[c]/10,a[c+1]/10],h=l[l.length-1];if(h){let f=Math.ceil(Math.hypot(u[0]-h[0],u[1]-h[1])/8);for(let p=1;p<=f;p++)l.push([h[0]+(u[0]-h[0])*p/f,h[1]+(u[1]-h[1])*p/f])}else l.push(u)}for(let c of[-.72,.72]){let u=s.length/3;l.forEach((h,f)=>{let p=l[Math.max(0,f-1)],m=l[Math.min(l.length-1,f+1)],y=m[0]-p[0],g=m[1]-p[1],x=Math.hypot(y,g)||1,w=-g/x,E=y/x;for(let b of[-.03,.03]){let T=h[0]+w*(c+b),_=h[1]+E*(c+b);s.push(T,nt.terr(T,_)+.075,_),r.push(.3,.3,.31)}if(f){let b=u+f*2;o.push(b-2,b-1,b,b-1,b+1,b)}})}}nt.ST.rails=i(s,r,o,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})}{let s=[],r=[],o=[],a=(l,c,u,h,f)=>{let p=s.length/3;s.push(...l,...c,...u,...h);for(let m=0;m<4;m++)r.push(...f);o.push(p,p+1,p+2,p,p+2,p+3)};for(let[l,c]of ci.pas){let u=[];for(let y=0;y<l.length;y+=2)u.push([l[y]/10,l[y+1]/10]);let h=u.map((y,g)=>{let x=u[Math.max(0,g-1)],w=u[Math.min(u.length-1,g+1)],E=w[0]-x[0],b=w[1]-x[1],T=Math.hypot(E,b)||1,_=c/2-.02;return[[y[0]-b/T*_,y[1]+E/T*_],[y[0]+b/T*_,y[1]-E/T*_],nt.terr(y[0],y[1])]}),f=[.1,.1,.1],p=[.33,.27,.23],m=3.26;for(let y=1;y<h.length;y++){let[g,x,w]=h[y-1],[E,b,T]=h[y];a([g[0],w,g[1]],[E[0],T,E[1]],[E[0],T+m,E[1]],[g[0],w+m,g[1]],f),a([x[0],w,x[1]],[b[0],T,b[1]],[b[0],T+m,b[1]],[x[0],w+m,x[1]],f),a([g[0],w+m,g[1]],[E[0],T+m,E[1]],[b[0],T+m,b[1]],[x[0],w+m,x[1]],f),a([g[0],w+.03,g[1]],[E[0],T+.03,E[1]],[b[0],T+.03,b[1]],[x[0],w+.03,x[1]],p)}}i(s,r,o)}for(let s=0;s<14;s++){let r=re("div","poi");Ve("#tags").appendChild(r),Or.push(r)}for(let s=0;s<16;s++){let r=re("div","num");Ve("#tags").appendChild(r),Co.push(r)}for(let s in ci.hn){let r=ci.hn[s];for(let o=0;o<r.length;o+=3){let a=r[o+1]/10,l=r[o+2]/10,c="n"+(a/50|0)+","+(l/50|0),u=js.get(c);u||js.set(c,u=[]),u.push([r[o],a,l])}}}function Jh(n,t,e,i=""){let s=[],r=Math.ceil(e/50);for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){let l=js.get(i+((n/50|0)+o)+","+((t/50|0)+a));l&&s.push(...l)}return s}var Eo=new k;function ep(n,t,e,i,s,r){return Eo.set(t,e,i).project(nt.cam),Eo.z>1||Math.abs(Eo.x)>1||Math.abs(Eo.y)>.95?null:[(Eo.x*.5+.5)*s,(-Eo.y*.5+.5)*r]}function gp(n){let t=nt.P,e=innerWidth,i=innerHeight,s=c=>{c._o&&(c.style.opacity=0,c._o=0)},r=(c,u,h=1)=>{c.style.transform=`translate(-50%,-100%) translate(${u[0]|0}px,${u[1]|0}px)`,c._o!=h&&(c.style.opacity=h,c._o=h)};for(let c of rp){let u=Math.hypot(c.x-t.x,c.z-t.z),h=!n&&u<(t.fly||He&&He.air?2500:600)&&ep(c.e,c.x,c.y,c.z,e,i);h?r(c.e,h):s(c.e)}if(Lo=[],n||t.y-nt.terr(t.x,t.z)>45){Or.forEach(s),Co.forEach(s);return}let o=[];for(let c of Jh(t.x,t.z,90)){let u=Ke.corner&&c.cr;if(!u&&!Ke[el[c.c][0]])continue;let h=Math.hypot(c.x-t.x,c.z-t.z);h>(c.c==6||u?88:42)||h<1.5||o.push([h,c,u?h-WS:h])}o.sort((c,u)=>c[2]-u[2]);let a=[],l=0;for(let[c,u]of o){if(l>=Or.length)break;let h=nt.terr(u.x,u.z)+(u.c==6?3.4:2.9),f=ep(0,u.x,h,u.z,e,i);if(!f)continue;let p=u.n.length*7+30;if(a.some(y=>Math.abs(y[0]-f[0])<(y[2]+p)/2&&Math.abs(y[1]-f[1])<24)||!Hg(u.x,u.z,c))continue;a.push([f[0],f[1],p]);let m=Or[l++];m._p!=u&&(m._p=u,m.className="poi k"+u.c+(u.cr&&Ke.corner?" crn":""),m.textContent=u.n,u.l&&u.l.length&&m.appendChild(re("span","",u.l.join("  ")))),r(m,f),Lo.push([u,f,c,m])}for(;l<Or.length;l++)s(Or[l]);if(l=0,Ke.num){let c=[];for(let h of Jh(t.x,t.z,26,"n")){let f=Math.hypot(h[1]-t.x,h[2]-t.z);f<26&&c.push([f,h])}c.sort((h,f)=>h[0]-f[0]);let u=[];for(let[h,f]of c){if(l>=Co.length)break;let p=ep(0,f[1],nt.terr(f[1],f[2])+1.9,f[2],e,i);if(!p||u.some(y=>Math.abs(y[0]-p[0])<30&&Math.abs(y[1]-p[1])<20)||!Hg(f[1],f[2],h))continue;u.push(p);let m=Co[l++];m._n!=f[0]&&(m._n=f[0],m.textContent=f[0]),r(m,p)}}for(;l<Co.length;l++)s(Co[l])}function Hg(n,t,e){let i=nt.P,s=Math.ceil(e/1.2),r=0;for(let o=1;o<s;o++){let a=o/s;if(nt.cell(i.x+(n-i.x)*a,i.z+(t-i.z)*a)==1&&(r+=e/s,r>9))return!1}return!0}function xp(){let n=null,t=1e9;for(let[e,i,s]of Lo){let r=Math.abs(i[0]-innerWidth/2)+Math.abs(i[1]-innerHeight/2)*.6+s*6;s<30&&r<t&&Math.abs(i[0]-innerWidth/2)<innerWidth*.22&&(t=r,n=e)}return n}var vp=n=>[n.n,n.k+(n.l&&n.l.length?", line "+n.l.join(", "):""),[n.cr?`On the corner of ${n.cr.a} and ${n.cr.b}`:"",n.a,n.o?"Outdoor seating":"",n.h?"Hours: "+n.h.replace(/;\s*/g,"; ").replace(/\bPH off\b/,"closed on public holidays"):""].filter(Boolean).join(`
`)||"No more details on the map."],iu=(n,t)=>Va(n,t),nx=(n,t)=>{let e=1e9;for(let i of t)e=Math.min(e,i>n?i-n:(n-i)*2.2);return e<14?4:Math.min(20,4+(e-14)*.36)},ix=n=>{let t=0,e=0;for(let i of n){let s=i.dirs.map(r=>r.s).concat(i.d);for(let r=0;r<i.d;r+=4)t+=4/(er[Hi][1]/3.6*nx(r,s))}return t<75?`about ${Math.max(10,Math.round(t/10)*10)} seconds`:`about ${Math.round(t/60)} min`};function Qa(n){let{w:t,legs:e,sum:i}=Po(),s=[],r=[],o=0;e.forEach((a,l)=>{let c=o;for(let h of a.dirs)r.push([c+h.s,h]);let u=0;a.parts.forEach(h=>h.pts.forEach((f,p)=>{let m=s[s.length-1],y=m?Math.hypot(f[0]-m[0],f[1]-m[1]):0;(!m||y>.05)&&(o+=y,s.push([f[0],f[1],o,h.k==1]))})),r.push([o,{t:"Arrive at "+t.stops[i.seq[l+1]][2],stop:1}])}),He={pts:s,marks:r,len:o,s:0,air:n,sp:n?16:4,auto:!n,v:4,pace:er[t.pace][1],end:t.stops[i.seq[i.seq.length-1]],pause:!1,yo:0,po:0,k:0},nt.closeMenu(),nt.fade(()=>{let a=tl(0),l=tl(8);nt.P.yaw=Math.atan2(a[0]-l[0],a[1]-l[1]),nt.P.fly=!1,He.yaw=nt.P.yaw,ol(0,{lx:0,ly:0},1)}),document.body.classList.add("tour"),Kh()}function tl(n){let t=He.pts;n=bi(n,0,He.len);let e=He.k;for(t[e][2]>n&&(e=0);e<t.length-2&&t[e+1][2]<n;)e++;He.k=e;let i=t[e],s=t[e+1]||i,r=(n-i[2])/(s[2]-i[2]||1);return[i[0]+(s[0]-i[0])*r,i[1]+(s[1]-i[1])*r,s[3]]}function ol(n,t,e){let i=nt.P,s=He;if(!s.pause){if(s.auto){let u=nx(s.s,s.marks.map(h=>h[0]));s.v+=(u-s.v)*(1-Math.exp(-n*2.5)),s.sp=s.v}s.s=Math.min(s.len,s.s+n*s.pace/3.6*s.sp*(1+(t.run||0)*2))}let r=tl(s.s),o=tl(s.s+(s.air?45:6+s.sp*.8)),a=s.s>=s.len-.5?s.end&&Math.hypot(s.end[0]-r[0],s.end[1]-r[1])>1.5?Math.atan2(r[0]-s.end[0],r[1]-s.end[1]):s.yaw:Math.atan2(r[0]-o[0],r[1]-o[1]),l=(a-s.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;s.yaw+=e?l:l*(1-Math.exp(-n*(s.air?1.6:2.2+s.sp*.2))),s.yo=(s.yo-t.lx*2.2*n)*(t.lx?1:Math.exp(-n*.9)),s.po=bi((s.po-t.ly*1.4*n)*(t.ly?1:Math.exp(-n*.9)),-1,1.1),i.yaw=s.yaw+s.yo,i.pitch=(s.air?-.62:-.03)+s.po;let c=nt.terr(r[0],r[1]);if(s.air){i.x=r[0]+Math.sin(s.yaw)*48,i.z=r[1]+Math.cos(s.yaw)*48;let u=c+52;i.y=e?u:i.y+(u-i.y)*(1-Math.exp(-n*2)),i.fly=!0}else{i.x=r[0],i.z=r[1];let u=r[2]?.9:c+.04;i.y=e?u:i.y+(u-i.y)*(1-Math.exp(-n*9)),i.fly=!1,i.vx=s.pause?0:1.2,i.vz=0,i.bob+=s.pause?0:n*2.2,i.ground=!0}((s.f=(s.f||0)+1)%8==0||e)&&Kh(),s.s>=s.len&&!s.pause&&(s.pause=!0,Kh())}function Kh(){let n=He,t=Ve("#tour");if(!n)return;let e=n.marks.find(a=>a[0]>n.s+1),i=[...n.marks].reverse().find(a=>a[0]<=n.s+1),s=n.len-n.s,r=e&&e[0]-n.s<Math.max(25,n.sp*6),o=r?n.marks[n.marks.indexOf(e)+1]:e;Ve("#tnow").textContent=n.s>=n.len?"You have arrived":r?e[1].t:i?i[1].t:"",Ve("#tnext").textContent=n.s>=n.len?"":o?`Then in ${Wi(o[0]-n.s)}: ${o[1].t}`:"",Ve("#tleft").textContent=`${Wi(s)} to go`,Ve("#tsp").textContent=n.pause?"Paused":n.auto?"Quick, slower at turns":n.sp+"\xD7 walking speed",Ve("#tbar i").style.width=n.s/n.len*100+"%"}function Rs(n){let t=He;if(!t)return;let e=[1,2,4,8,16,32];if(n=="pause"&&(t.s>=t.len&&(t.s=0,t.k=0),t.pause=!t.pause),(n=="slow"||n=="fast")&&(t.auto?(t.auto=!1,t.sp=n=="slow"?4:16):t.sp=e[bi(e.indexOf(t.sp)+(n=="slow"?-1:1),0,5)]),n=="air"&&(t.air=!t.air,t.auto=!t.air,t.sp=t.air?16:4,t.v=4,t.yo=t.po=0,ol(0,{lx:0,ly:0},1)),n=="back"&&(t.s=Math.max(0,([...t.marks].reverse().find(i=>i[0]<t.s-6)||[0])[0]),t.k=0),n=="next"&&(t.s=(t.marks.find(i=>i[0]>t.s+3)||[t.len])[0]),n=="stop"){let i=tl(t.s);He=null,document.body.classList.remove("tour"),nt.P.pitch=0,nt.place(i[0],i[1],null),nt.toast("Preview ended. Carry on from here");return}Kh()}var jS={from:jh,to:Zg,get j(){return _n},get recent(){return Ro},ask:()=>Rn,tab:()=>Re,lasts:ix},QS={list:()=>Wg,by:Xg},tw={W:Kn,add:il,calc:Cn,get sum(){return Me},get legs(){return Cs},get walks(){return Oe},shortest:Jg,places:()=>Vi,search:n=>(nr=n,ap()),startTour:Qa,show:()=>Ke,R:Hh,shown:()=>Lo,setCur:n=>{Jn=n}};function su(n){if(n.stops=n.stops.filter(i=>nt.inside(i[0],i[1])),!n.stops.length){nt.toast("That walk is outside this map");return}let t=JSON.stringify(n.stops),e=Oe.findIndex(i=>JSON.stringify(i.stops)==t);if(e>=0)Jn=e;else{let i=n.name,s=2;for(;Oe.some(r=>r.name==i);)i=n.name+" "+s++;n.name=i,Oe.length==1&&!Oe[0].stops.length&&(Oe=[]),Oe.push(n),Jn=Oe.length-1}Cn(),Re="walk",Ce(),rl(),nt.toast(n.name+" is ready under Map, Walk")}function ru(n,t){for(let[e,i]of ci.pas)for(let s=0;s<e.length-2;s+=2){let r=e[s]/10,o=e[s+1]/10,a=e[s+2]/10-r,l=e[s+3]/10-o,c=bi(((n-r)*a+(t-o)*l)/(a*a+l*l||1),0,1);if(Math.hypot(r+a*c-n,o+l*c-t)<i/2+4)return!0}return!1}function _p(n,t){for(let e of Or){let i=e._o;e.classList.toggle("gone",!!n&&i&&e._p==n),e.classList.toggle("cand",!!t&&i&&e._p==t)}}var yp=()=>Lo.map(n=>[n[0],n[1][0]]),bp=n=>{let t=Lo.find(e=>n(e[3]));return t?t[0]:null};var Uo=[.56,.51,.43],ne=[.68,.64,.56],Pe=[.34,.37,.4],Xi=[.17,.18,.2],sx=[.24,.44,.37],ou=[.36,.19,.14],Ze=[.8,.55,.13],ir=[.045,.045,.05],jn=[.8,.8,.76],au=[.09,.2,.48],bn=[.45,.44,.4],lu=(n,t)=>n/2/Math.cos(Math.PI/t);function rx(n,t,e,i){let s=[],r,o,a=[],l=_=>{let d=n.tw[_];return d?(s.length=0,o=e(d[0],d[1]),r=-d[2],d):null},c=(_,d,v)=>s.push([_,d,v]),u=(_,d)=>i(_,d[0],o,d[1],r,s.slice()),h=(_,d,v,S,M,A,I)=>{let P=new pe(Math.max(.01,lu(S,M)),lu(v,M),d-_,M,1);c(P,A,t(0,(_+d)/2,0,1,1,1,I??Math.PI/M))},f=(_,d,v,S,M,A,I)=>{let P=new pe(1,1,1,4,1).rotateY(Math.PI/4),D=P.attributes.position;for(let N=0;N<D.count;N++){let B=D.getY(N)>0,F=Math.sign(Math.round(D.getX(N)*10)),G=Math.sign(Math.round(D.getZ(N)*10));D.setXYZ(N,F*(B?v:_)/2,B?A:M,G*(B?S:d)/2)}c(P,I,t(0,0,0))},p=(_,d,v,S,M,A)=>{let I=_/d*Math.PI*2;c(M,A,new Vt().makeRotationY(I).multiply(t(0,S,v)))},m=(_,d,v,S,M,A=0,I=ir)=>{for(let P=0;P<_;P++)p(P+A,_,d,v+M/2,new te(S,M,.16),I),p(P+A,_,d,v+M,new pe(S/2,S/2,.16,16).rotateX(Math.PI/2),I)},y=(_,d,v,S,M=0,A=au)=>{for(let I=0;I<_;I++){p(I+M,_,d,v,new pe(S*1.1,S*1.1,.14,28).rotateX(Math.PI/2),Ze),p(I+M,_,d+.06,v,new pe(S,S,.14,28).rotateX(Math.PI/2),A);let P=A==au?Ze:ir;p(I+M,_,d+.15,v+S*.33,new te(S*.1,S*.72,.05),P);let D=(I+M)/_*Math.PI*2;c(new te(S*.1,S*.55,.05),P,new Vt().makeRotationY(D).multiply(t(0,v,d+.15)).multiply(new Vt().makeRotationZ(-2.1)).multiply(t(0,S*.24,0)))}},g=(_,d,v,S,M,A,I=.5)=>{for(let P=0;P<_;P++){let D=(P+I)/_*Math.PI*2;c(new pe(M,M*1.1,S-v,8),A,t(Math.sin(D)*d,(v+S)/2,Math.cos(D)*d))}},x=(_,d,v=28)=>c(new Sa(_.map(S=>new at(S[0],S[1])),v),d,t(0,0,0)),w=(_,d,v,S,M,A=16)=>{let I=d-_;x([[v*.82,_],[v,_+I*.18],[v*.97,_+I*.34],[v*.72,_+I*.56],[v*.42,_+I*.76],[S,d]],M,A)},E=(_,d,v=1)=>{c(new pe(.05*v,.11*v,d-_,6),Pe,t(0,(_+d)/2,0)),c(new Wn(.38*v,12,8),Ze,t(0,_+(d-_)*.35,0)),c(new te(1.1*v,.5*v,.07),Ze,t(.1,d-.1,0))},b=(_,d,v,S=ne)=>{h(d,d+.25,_,_,v,S),h(d+.85,d+1.05,_,_,v,S);let M=lu(_,v)*.965,A=v*4;for(let I=0;I<v;I++)for(let P=0;P<4;P++){let D=(I+.5)/v*6.2832,N=(I+1.5)/v*6.2832,B=P/4;c(new te(.14,.7,.14),S,t(Math.sin(D)*M*(1-B)+Math.sin(N)*M*B,d+.55,Math.cos(D)*M*(1-B)+Math.cos(N)*M*B))}},T;if(T=l("wester")){h(39.6,40.7,12.4,12.4,4,ne),b(12,40.7,4),h(40.5,51.4,9.4,9.4,4,Uo);for(let _ of[-1,1])for(let d of[-1,1])c(new pe(.55,.6,10.3,12),ne,t(_*4.85,45.9,d*4.85));m(4,4.72,41.8,3.3,6.4),h(51.2,52.3,11.2,11.2,4,ne),b(10.6,52.3,4),h(52.2,62.6,7.9,7.7,4,bn);for(let _ of[-1,1])for(let d of[-1,1])c(new pe(.42,.46,9.2,10),ne,t(_*4.1,57,d*4.1));y(4,3.98,60,1.75),m(4,3.96,53.2,2.4,3.6),h(62.4,63.6,9.2,9.2,4,Pe),h(63.6,65,7.6,6,8,Pe),h(64.5,71.4,4.7,4.6,8,bn),g(8,2.85,64.8,71.2,.24,ne),m(8,2.36,65.6,1.1,3.6),h(71.2,72.2,6.6,6.4,8,Pe),h(72.2,73.4,5.4,3.6,8,Pe),h(73,77.2,2.7,2.7,8,bn),g(8,1.6,73.2,77.2,.14,ne),h(77.1,77.6,4.1,4.1,8,Ze),x([[1.75,77.6],[2.35,78.6],[2.5,79.6],[2.2,80.7],[1.4,81.6],[.4,82.1]],au,24);for(let _=0;_<8;_++){let d=_*Math.PI/4;for(let[v,S]of[[2.2,78.3],[2.55,79.5],[2.25,80.7],[1.4,81.6]])c(new Wn(.2,8,6),Ze,t(Math.sin(d)*v,S,Math.cos(d)*v))}c(new Wn(.62,14,10),Ze,t(0,82.6,0)),E(82.8,86.6,1.1),u("wester",T)}(T=l("oude"))&&(h(29.7,30.7,10.6,10.6,4,ne),b(10,30.7,4),h(30.5,40.6,7.7,7.5,8,Uo),m(8,3.86,31.6,1.5,4.2),y(4,3.95,38.6,1.35),h(40.4,41.3,8.9,8.9,8,ne),h(41.3,43.4,8,5.6,8,Pe),h(43.2,49.4,4,4,8,bn),g(8,2.55,43.4,49.4,.24,ne),m(8,2.03,43.8,1,3.4),h(49.2,49.9,6.2,6.2,8,Pe),w(49.9,54.6,2.75,1,Pe),h(54.4,58.6,1.9,1.8,8,bn),g(8,1.2,54.6,58.6,.1,ne),h(58.5,58.9,2.9,2.9,8,Pe),w(58.9,61.8,1.25,.2,Pe),E(61.6,67),u("oude",T));for(let _ of["nic1","nic2"])if(T=l(_)){h(32.6,33.4,6.9,6.9,4,ne);for(let d=0;d<4;d++){let v=new pe(.01,2.2,3.4,4).rotateY(Math.PI/4);v.scale(1,1,.35),p(d,4,2.9,35,v,ou),p(d,4,3.55,34.2,new pe(.75,.75,.1,16).rotateX(Math.PI/2),ir)}h(33.4,37,6.4,5.2,4,Xi),h(36.6,50.4,5.3,.25,8,Xi);for(let d of[-1,1])for(let v of[-1,1])h(33.4,38,0,0,4,Xi);c(new Wn(.3,8,6),Ze,t(0,50.6,0)),c(new te(.14,2.4,.14),Ze,t(0,51.8,0)),c(new te(1.1,.14,.14),Ze,t(0,52.2,0)),u(_,T)}if(T=l("nicd")){h(36.4,37.4,14.6,14.6,8,ne),x([[6.7,37.3],[6.9,38.4],[6.65,40.6],[5.9,43],[4.6,45.2],[2.9,46.9],[1.9,47.5]],Xi,8);for(let _=0;_<8;_++){let d=_/8*6.2832;for(let[v,S]of[[6.8,39.2],[6.1,42.4],[4.4,45.4]])c(new Wn(.2,6,5),Ze,t(Math.sin(d)*v,S,Math.cos(d)*v))}m(8,6.55,38.6,1.1,1.2,.5),h(47.3,48,4.6,4.6,8,ne),h(47.8,51.6,2.8,2.7,8,Uo),m(8,1.42,48.3,.7,1.9),g(8,1.75,48,51.6,.14,ne),h(51.5,52,4.2,4.2,8,ne),w(52,55,1.7,.2,Xi,8),c(new Wn(.42,10,8),Ze,t(0,55.3,0)),c(new te(.2,2.9,.2),Ze,t(0,57,0)),c(new te(1.5,.2,.2),Ze,t(0,57.5,0)),u("nicd",T)}for(let _ of["cs1","cs2"])if(T=l(_)){let d=T[3],v=T[4];f(d+.9,v+.9,d+.9,v+.9,25.5,26.4,ne),f(d+.7,v+.7,d*.42,v*.3,26.4,33.6,Xi),f(d*.42+.3,v*.3+.3,d*.42+.3,v*.3+.3,33.5,33.9,Ze);for(let S of[-1,1]){c(new pe(.05,.16,2.4,6),Ze,t(S*d*.19,35,0));for(let M of[-1,1])c(new pe(.02,.5,2.6,8),Xi,t(S*(d/2+.1),27.6,M*(v/2+.1)))}for(let S=0;S<4;S++){let M=(S%2?d:v)/2+.12;y(1,0,0,.001),s.splice(-4);let A=S*Math.PI/2,I=new Vt().makeRotationY(A);for(let[P,D,N]of[[2.25,0,Ze],[2.02,.08,_=="cs1"?[.88,.87,.82]:[.88,.87,.82]]])c(new pe(P,P,.16,32).rotateX(Math.PI/2),N,I.clone().multiply(t(0,21.6,M+D)));for(let[P,D]of[[1.6,.4],[1.15,-1.9]])c(new te(.16,P,.06),ir,I.clone().multiply(t(0,21.6,M+.2)).multiply(new Vt().makeRotationZ(D)).multiply(t(0,P*.42,0)))}u(_,T)}for(let _ of["rij1","rij2"])if(T=l(_)){let d=T[3],v=T[4];f(d+.9,v+.9,d+.9,v+.9,33.4,34.3,ne),f(d+.6,v+.6,d*.42,v*.1,34.3,50,Xi),f(d*.42+.3,.7,d*.42+.3,.7,49.8,50.4,Ze);for(let S of[-1,1]){c(new pe(.05,.22,4.2,6),Ze,t(S*d*.21,52.3,0)),c(new Wn(.3,8,6),Ze,t(S*d*.21,52,0));for(let M of[-1,1]){let A=new pe(.02,1.5,3,4).rotateY(Math.PI/4);c(new te(1.7,2.4,1.2),ne,t(S*d*.2,36.4,M*(v/2-.55))),c(A,Xi,t(S*d*.2,38.9,M*(v/2-.55),.85,.8,.7)),c(new te(.9,1.4,.1),ir,t(S*d*.2,36.5,M*(v/2+.08))),c(new pe(.02,.75,4.4,8),Xi,t(S*(d/2),36.4,M*(v/2)))}}u(_,T)}for(let _ of["rijs1","rijs2","rijs3","rijs4"])if(T=l(_)){let d=T[3],v=T[4];f(d+.7,v+.7,d+.7,v+.7,30.4,31.2,ne),f(d+.5,v+.5,d*.32,v*.08,31.2,42,Xi),f(d*.32+.2,.5,d*.32+.2,.5,41.9,42.3,Ze);for(let S of[-1,1])c(new pe(.04,.16,2.6,6),Ze,t(S*d*.16,43.4,0));u(_,T)}if(T=l("paleis")){h(29.8,33,10.6,10.6,4,Uo),h(33,33.8,11.4,11.4,8,ne),h(33.6,40.4,7.4,7.4,8,Uo),m(8,3.75,34.4,1.6,3.8),g(16,4.7,33.8,40.3,.34,ne),h(40.2,41.3,11,11,16,ne),x([[5,41.2],[4.95,42.4],[4.4,44.3],[3.3,46],[1.9,47.1],[1.4,47.3]],Pe,32);for(let v=0;v<8;v++){let S=v*Math.PI/4;c(new pe(.55,.55,.3,14).rotateX(Math.PI/2),ir,new Vt().makeRotationY(S).multiply(t(0,43.2,4.72)))}h(47.2,47.7,3.6,3.6,8,ne),h(47.6,50.6,2,2,8,bn),g(8,1.3,47.7,50.6,.12,ne),h(50.5,50.9,3.2,3.2,8,ne),w(50.9,52.8,1.2,.15,Pe),c(new pe(.05,.1,2.6,6),Pe,t(0,53.6,0));let _=new te(2,.45,.5,6,1,1),d=_.attributes.position;for(let v=0;v<d.count;v++){let S=d.getX(v);d.setY(v,d.getY(v)+S*S*.28),d.setZ(v,d.getZ(v)*(1-.5*Math.abs(S)))}c(_,Ze,t(0,55,0));for(let v of[-.5,.15,.7])c(new te(.06,1.6-Math.abs(v-.15)*.6,.06),Ze,t(v,55.9,0));for(let v of[-.5,.15])c(new te(.5,.55,.05),Ze,t(v,56.1,0));u("paleis",T)}if((T=l("munt"))&&(h(13,13.9,6.6,6.6,8,ne),b(6.2,13.9,8),h(13.6,19.6,4.8,4.7,8,ou),m(8,2.43,14.2,.9,1.8),y(4,2.5,17.7,1.25,0,au),h(19.4,20.2,6,6,8,ne),h(20.2,21.2,5.2,4,8,Pe),h(21,26.2,2.6,2.6,8,bn),g(8,1.75,21.2,26.2,.2,ne),h(26,26.6,4.6,4.6,8,Pe),w(26.6,29.4,1.95,.8,Pe),h(29.2,32,1.4,1.4,8,bn),g(8,.92,29.4,32,.09,ne),h(31.9,32.3,2.3,2.3,8,Pe),w(32.3,36,.95,.1,Pe),E(35.6,40.5,.9),u("munt",T)),(T=l("montel"))&&(h(20.4,21.3,10.8,10.8,8,ne),b(10.4,21.3,8),h(21.1,27,7,6.9,8,ou),m(8,3.52,21.8,1.2,2.2),y(4,3.6,25.5,1.3),h(26.8,27.6,8.2,8.2,8,ne),h(27.6,29,7.2,5,8,Pe),h(28.8,33.6,3.4,3.4,8,bn),g(8,2.25,29,33.6,.22,ne),h(33.4,34,5.4,5.4,8,Pe),w(34,37.2,2.3,.8,Pe),h(37,39.6,1.5,1.5,8,bn),g(8,.95,37.2,39.6,.09,ne),h(39.5,39.9,2.4,2.4,8,Pe),w(39.9,42.6,1,.12,Pe),E(42.2,46.5,.9),u("montel",T)),T=l("luther")){h(21.4,22.4,26.6,26.6,24,ne),x([[12.7,22.3],[12.6,24],[11.9,26.6],[10.4,29.2],[8.1,31.6],[5.4,33.5],[3.2,34.4]],sx,48);for(let _=0;_<24;_++){let d=_/24*6.2832;for(let[v,S,M,A]of[[12.72,22.5,11.95,26.6],[11.95,26.6,8.15,31.6],[8.15,31.6,3.3,34.4]]){let I=M-v,P=A-S,D=Math.hypot(I,P);c(new te(.22,D,.18),[.3,.52,.44],new Vt().makeRotationY(d).multiply(t(0,(S+A)/2,(v+M)/2+.03)).multiply(new Vt().makeRotationX(Math.atan2(I,P))))}}h(34.2,35.2,7,7,8,ne),h(35,40.6,4.6,4.6,8,bn),m(8,2.33,35.6,1.3,3),g(8,2.85,35.2,40.6,.22,ne),h(40.4,41.2,6.8,6.8,8,ne),x([[2.9,41.1],[2.7,42.3],[1.7,43.6],[.3,44.4]],sx,24),E(44.2,47.4,1),u("luther",T)}if(T=l("zuider")){h(30.4,31.4,11.4,11.4,4,ne),b(10.9,31.4,4),h(31.2,40.6,7.9,7.9,4,Uo);for(let _ of[-1,1])for(let d of[-1,1])c(new pe(.5,.55,8.9,12),ne,t(_*4.3,36,d*4.3));m(4,3.97,32.4,2.9,5),h(40.4,41.5,9.8,9.8,4,ne),h(41.4,47,6.2,6.2,4,bn),y(4,3.12,44.4,1.8),h(46.8,47.7,7.6,7.6,4,Pe),h(47.7,48.8,6,4.6,8,Pe),h(48.6,54,3.1,3.1,8,bn),g(8,2.05,48.8,54,.22,ne),h(53.8,54.4,5,5,8,Pe),w(54.4,58,2.1,.6,Pe),h(57.8,60.4,1.1,1.1,8,bn),w(60.2,63.4,.95,.12,Pe),E(63,68,1),u("zuider",T)}if(T=l("gooyer")){r=.62;let _=[.17,.23,.16];h(-1.5,7.2,11.2,10.6,8,ou),m(4,5.35,.1,1.9,2.4,0,_);for(let v=0;v<8;v++)p(v,8,5.32,4.4,new te(1,1.5,.12),ne);h(7.1,7.4,16.4,16.4,8,bn),h(8.25,8.4,16.3,16.3,8,jn),s.pop();for(let v=0;v<8;v++){let S=(v+.5)/8*6.2832,M=(v+1.5)/8*6.2832,A=lu(16.2,8),I=Math.sin(S)*A,P=Math.cos(S)*A,D=Math.sin(M)*A,N=Math.cos(M)*A,B=Math.hypot(D-I,N-P),F=Math.atan2(-(N-P),D-I);for(let G of[7.85,8.35])c(new te(B,.09,.09),jn,t((I+D)/2,G,(P+N)/2,1,1,1,F));c(new te(.12,1.1,.12),jn,t(I,7.9,P)),c(new te(.18,4.4,.18),bn,new Vt().makeTranslation(I*.84,5.3,P*.84).multiply(new Vt().makeRotationFromEuler(new si(P*.075,0,-I*.075))))}h(7.3,20.2,9.8,6,8,_);for(let v of[11,15.4])for(let S=0;S<4;S++)p(S,4,v==11?4.45:3.8,v,new te(.8,1.2,.12),jn);h(20,20.6,6.7,6.7,16,jn);let d=new Wn(1,18,10,0,6.2832,0,1.62);c(d,[.23,.19,.13],t(0,20.5,-.2,3.25,3.6,4.1)),c(new pe(.38,.38,2.6,10).rotateX(Math.PI/2),ir,t(0,22,4.3));for(let v=0;v<4;v++){let S=new Vt().makeTranslation(0,22,5.45).multiply(new Vt().makeRotationZ(v*Math.PI/2+.42)),M=(A,I,P,D,N)=>c(A,I,S.clone().multiply(t(P,D,N)));M(new te(.34,13.3,.3),[.42,.12,.09],0,6.65,0);for(let A=0;A<16;A++)M(new te(2.1,.07,.07),bn,.95,2.2+A*.72,.02);for(let A of[.75,1.35,1.98])M(new te(.07,10.9,.07),bn,A,7.6,.02);M(new te(.5,11,.05),[.62,.6,.54],-.35,7.6,0)}for(let v of[-1,1])c(new te(.2,15,.2),jn,new Vt().makeTranslation(v*1.4,14.6,-6.6).multiply(new Vt().makeRotationX(.36)));u("gooyer",T)}if(T=l("magere")){for(let _ of[-1,1]){let d=_*8.2;for(let v of[-1,1])c(new te(.5,7.6,.5),jn,t(d,3.8,v*3.1)),c(new te(.24,3,.24),jn,new Vt().makeTranslation(d+_*.9,6.1,v*3.1).multiply(new Vt().makeRotationZ(-_*.7))),c(new te(13.6,.44,.32),jn,new Vt().makeTranslation(d-_*.6,8,v*2.45).multiply(new Vt().makeRotationZ(0))),c(new te(.07,7.4,.07),ir,t(d-_*7.1,4.2,v*2.45));c(new te(.44,.5,7.2),jn,t(d,7.45,0)),c(new te(.3,.34,5.1),jn,t(d-_*7.1,8,0)),c(new te(1.5,.75,5.3),jn,t(d+_*5.4,8,0)),c(new te(.2,.24,5),jn,t(d-_*3.4,8,0));for(let v=0;v<9;v++)c(new Wn(.12,6,5),[.94,.86,.62],t(d,7.05,-2.8+v*.7))}for(let _ of[-1,1])for(let d of[-1,1])c(new te(26,.1,.1),jn,t(d*13.4,1.15,_*4.1));u("magere",T)}}function ox(n){let t=(i,s,r,o,a)=>[new te(i,s,r),o,a],e=[t(1,1.05,1,[1,.4,.4],n(0,-.42,0)),t(1.005,.12,1.03,[.5,.46,.4],n(0,.1,0)),t(.86,2.25,.84,[.2,1,.2],n(-.02,1.25,0)),t(.9,.12,.92,[.16,.16,.17],n(-.02,2.42,0)),t(.1,.35,.4,[.25,.22,.2],n(.18,2.6,.08))];for(let i of[-1,1])for(let s=0;s<5;s++){let r=-.36+s*.17;if(s==3&&i==1){e.push(t(.055,1.75,.012,[.3,.1,.07],n(r,1.05,i*.424)));continue}e.push(t(.115,1,.01,[.72,.7,.64],n(r,1.45,i*.423)),t(.1,.86,.012,[.2,.2,1],n(r,1.45,i*.425)))}return e.push(t(.012,1,.5,[.2,.2,1],n(.412,1.4,0))),e}var tn=n=>document.querySelector(n),Fo=document.body.classList,Tp=(n,t,e)=>Math.min(e,Math.max(t,n)),Si=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},ie={sx:0,sy:0,run:0,lx:0,ly:0,dx:0,dy:0,up:0,dn:0},Ps=null,Is=null,Mi=null,Br=null,hu=Si("ams-swipe")=="1",lx=()=>hu,cx=n=>{hu=n,Si("ams-swipe",n?"1":"0")},hx=()=>!!Mi&&Mi.far&&hu||!!Is&&!!(ie.lx||ie.ly);function Oo(n){Fo.contains("tch")!=n&&(Fo.toggle("tch",n),n||(Ps=Mi=Is=null,ie.sx=ie.sy=ie.run=ie.lx=ie.ly=ie.up=ie.dn=0,cu("#base"),cu("#base2")),Br.changed(n))}var cu=n=>{let t=tn(n);t.classList.remove("on","run"),t.firstElementChild.style.transform="translate(-50%,-50%)"};function ax(n){Fo.toggle("bare",n),Si("ams-bare",n?"1":"0"),tn("#eye").setAttribute("aria-label",n?"Show the controls":"Hide the controls")}var Sp=n=>{tn("#help").classList.toggle("on",n),n||Si("ams-help","1")};function ux(n){Br=n;let t=tn("#pad"),e=tn("#base"),i=tn("#base2");ax(Si("ams-bare")=="1"),n.phone&&(Fo.add("phone"),Oo(!0),!Si("ams-help")&&!n.quiet&&Sp(!0)),addEventListener("pointerdown",u=>{u.pointerType=="touch"?Oo(!0):u.pointerType=="mouse"&&!n.phone&&Oo(!1)},!0);let s=u=>{let h=u.getBoundingClientRect();return h.width?[h.left+h.width/2,h.top+h.height/2]:null},r=(u,h,f)=>{let p=s(u);return p?Math.hypot(h-p[0],f-p[1]):1e9},o=62,a=(u,h,f)=>{let m=h-u.x0,y=f-u.y0,g=Math.hypot(m,y),x=Math.min(g,50*1.2),w=g?x/g:0,E=Tp((g-5)/45,0,1),b=g?m/g:0,T=g?y/g:0;if(u.b.firstElementChild.style.transform=`translate(calc(-50% + ${m*w}px),calc(-50% + ${y*w}px))`,u==Ps)ie.sx=b*E,ie.sy=T*E,ie.run=Tp((g-50*1.1)/(50*.35),0,1),u.b.classList.toggle("run",ie.run>.3);else{let _=Math.pow(E,1.6);ie.lx=b*_*.85,ie.ly=T*_*.7}};t.addEventListener("pointerdown",u=>{u.preventDefault(),t.setPointerCapture(u.pointerId);let h=u.clientX,f=u.clientY,p=n.touring()?1e9:r(e,h,f),m=r(i,h,f),y=g=>{let x=s(g);return g.classList.add("on"),{id:u.pointerId,b:g,x0:x[0],y0:x[1]}};if(p<o&&p<=m){Ps||(Ps=y(e),a(Ps,h,f));return}if(m<o){Is||(Is=y(i),a(Is,h,f));return}Mi||(Mi={id:u.pointerId,x:h,y:f,x0:h,y0:f,t:performance.now(),far:!1,near:Math.min(p,m)<o+26})}),t.addEventListener("pointermove",u=>{for(let f of[Ps,Is])if(f&&u.pointerId==f.id){a(f,u.clientX,u.clientY);return}let h=Mi&&u.pointerId==Mi.id?Mi:null;h&&(!h.far&&Math.hypot(u.clientX-h.x0,u.clientY-h.y0)>9&&(h.far=!0,h.x=u.clientX,h.y=u.clientY),h.far&&(hu&&(ie.dx+=u.clientX-h.x,ie.dy+=u.clientY-h.y),h.x=u.clientX,h.y=u.clientY))});let l=u=>{if(Ps&&u.pointerId==Ps.id){Ps=null,ie.sx=ie.sy=ie.run=0,cu("#base");return}if(Is&&u.pointerId==Is.id){Is=null,ie.lx=ie.ly=0,cu("#base2");return}let h=Mi&&u.pointerId==Mi.id?Mi:null;h&&(Mi=null,!h.far&&!h.near&&u.type=="pointerup"&&performance.now()-h.t<350&&n.tap(h.x0,h.y0))};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l);let c=(u,h)=>{let f=tn(u);f.addEventListener("pointerdown",p=>{p.preventDefault(),f.setPointerCapture(p.pointerId),h(1)});for(let p of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(p,()=>h(0))};c("#tup",u=>ie.up=u),c("#tdn",u=>ie.dn=u),tn("#tfly").onclick=()=>n.fly(),tn("#near").onclick=()=>n.info(),tn("#card").onclick=()=>n.info(),tn("#eye").onclick=()=>ax(!Fo.contains("bare")),tn("#thelp").onclick=()=>Sp(!0),tn("#helpx").onclick=()=>Sp(!1);for(let u of["gesturestart","gesturechange","dblclick"])document.addEventListener(u,h=>h.preventDefault(),{passive:!1});document.addEventListener("contextmenu",u=>{Fo.contains("tch")&&u.preventDefault()}),wp("1"),addEventListener("pagehide",()=>wp("0")),document.addEventListener("visibilitychange",()=>wp(document.hidden?"0":"1")),tn("#repx").onclick=()=>tn("#repbox").classList.remove("on"),tn("#repc").onclick=async()=>{let u=tn("#rep").textContent;try{await navigator.clipboard.writeText(u),tn("#repc").textContent="Copied"}catch{let f=document.createRange();f.selectNodeContents(tn("#rep"));let p=getSelection();p.removeAllRanges(),p.addRange(f),tn("#repc").textContent="Press and hold to copy"}setTimeout(()=>tn("#repc").textContent="Copy",2500)}}function fx(n,t,e,i,s){(ie.sx||ie.sy)&&(t.mx=ie.sx,t.my=ie.sy,t.run=Math.max(t.run,ie.run)),(ie.lx||ie.ly)&&(t.lx=ie.lx,t.ly=ie.ly),ie.up&&(t.up=1),ie.dn&&(t.dn=1),(ie.dx||ie.dy)&&(i?(t.lx=ie.dx*.0058/2.2/Math.max(e,.008),t.ly=ie.dy*.0058/1.4/Math.max(e,.008)):(n.yaw+=ie.dx*.0058,n.pitch=Tp(n.pitch+ie.dy*.0058*(s?-1:1),-1.5,1.5)),ie.dx=ie.dy=0)}var an={t:0,n:0,slow:0,worst:0,fps:[],crash:+(Si("ams-crash")||0)},Ap="",wp=n=>Si("ams-run",n);Si("ams-run")=="1"&&(an.crash++,Si("ams-crash",an.crash),Ap=Si("ams-last")||"");function dx(n){if(n>1e3){an.t=an.n=0;return}if(an.t+=n,an.n++,n>50&&an.slow++,an.worst=Math.max(an.worst,n),an.t>1e3){an.fps.push(Math.round(an.n*1e3/an.t)),an.fps.length>1800&&an.fps.shift(),an.t=an.n=0;let t=Br.now();Si("ams-last",`${t.street}, ${t.fly?"flying":"walking"}, ${t.tiles} tiles, ${t.tris}M`)}}function px(){let n=[...an.fps].sort((i,s)=>i-s),t=Br.stats(),e=i=>n.length?n[Math.floor((n.length-1)*i)]:"-";tn("#rep").textContent=`Amsterdam ${Br.build}, ${Br.phone?"phone":"computer"} settings
Screen ${innerWidth}x${innerHeight} @${devicePixelRatio}, ${Br.home?"own window":"browser tab"}
GPU ${t.gpu}
Load ${t.load}s
Speed: usual ${e(.5)} fps, low ${e(.05)} fps, worst frame ${Math.round(an.worst)} ms, stutters ${an.slow}, over ${n.length}s
Now: ${t.street}, ${t.fly?"flying":"walking"}, ${t.tris}M triangles, ${t.tiles} tiles, sharpness ${t.px}x, ${t.q}, reach ${t.dk}
Unexpected restarts: ${an.crash}${Ap?" (last at "+Ap+")":""}
${navigator.userAgent}`,tn("#repbox").classList.add("on")}var Np={};Yo(Np,{bring:()=>Ip,close:()=>cl,decode:()=>fu,encode:()=>yx,gpx:()=>bx,link:()=>Rp,received:()=>Lp,send:()=>Pp});var Bo=function(n,t){let s=n,r=al[t],o=null,a=0,l=null,c=[],u={},h=function(d,v){a=s*4+17,o=(function(S){let M=new Array(S);for(let A=0;A<S;A+=1){M[A]=new Array(S);for(let I=0;I<S;I+=1)M[A][I]=null}return M})(a),f(0,0),f(a-7,0),f(0,a-7),y(),m(),x(d,v),s>=7&&g(d),l==null&&(l=b(s,r,c)),w(l,v)},f=function(d,v){for(let S=-1;S<=7;S+=1)if(!(d+S<=-1||a<=d+S))for(let M=-1;M<=7;M+=1)v+M<=-1||a<=v+M||(0<=S&&S<=6&&(M==0||M==6)||0<=M&&M<=6&&(S==0||S==6)||2<=S&&S<=4&&2<=M&&M<=4?o[d+S][v+M]=!0:o[d+S][v+M]=!1)},p=function(){let d=0,v=0;for(let S=0;S<8;S+=1){h(!0,S);let M=rr.getLostPoint(u);(S==0||d>M)&&(d=M,v=S)}return v},m=function(){for(let d=8;d<a-8;d+=1)o[d][6]==null&&(o[d][6]=d%2==0);for(let d=8;d<a-8;d+=1)o[6][d]==null&&(o[6][d]=d%2==0)},y=function(){let d=rr.getPatternPosition(s);for(let v=0;v<d.length;v+=1)for(let S=0;S<d.length;S+=1){let M=d[v],A=d[S];if(o[M][A]==null)for(let I=-2;I<=2;I+=1)for(let P=-2;P<=2;P+=1)I==-2||I==2||P==-2||P==2||I==0&&P==0?o[M+I][A+P]=!0:o[M+I][A+P]=!1}},g=function(d){let v=rr.getBCHTypeNumber(s);for(let S=0;S<18;S+=1){let M=!d&&(v>>S&1)==1;o[Math.floor(S/3)][S%3+a-8-3]=M}for(let S=0;S<18;S+=1){let M=!d&&(v>>S&1)==1;o[S%3+a-8-3][Math.floor(S/3)]=M}},x=function(d,v){let S=r<<3|v,M=rr.getBCHTypeInfo(S);for(let A=0;A<15;A+=1){let I=!d&&(M>>A&1)==1;A<6?o[A][8]=I:A<8?o[A+1][8]=I:o[a-15+A][8]=I}for(let A=0;A<15;A+=1){let I=!d&&(M>>A&1)==1;A<8?o[8][a-A-1]=I:A<9?o[8][15-A-1+1]=I:o[8][15-A-1]=I}o[a-8][8]=!d},w=function(d,v){let S=-1,M=a-1,A=7,I=0,P=rr.getMaskFunction(v);for(let D=a-1;D>0;D-=2)for(D==6&&(D-=1);;){for(let N=0;N<2;N+=1)if(o[M][D-N]==null){let B=!1;I<d.length&&(B=(d[I]>>>A&1)==1),P(M,D-N)&&(B=!B),o[M][D-N]=B,A-=1,A==-1&&(I+=1,A=7)}if(M+=S,M<0||a<=M){M-=S,S=-S;break}}},E=function(d,v){let S=0,M=0,A=0,I=new Array(v.length),P=new Array(v.length);for(let F=0;F<v.length;F+=1){let G=v[F].dataCount,z=v[F].totalCount-G;M=Math.max(M,G),A=Math.max(A,z),I[F]=new Array(G);for(let St=0;St<I[F].length;St+=1)I[F][St]=255&d.getBuffer()[St+S];S+=G;let W=rr.getErrorCorrectPolynomial(z),lt=ll(I[F],W.getLength()-1).mod(W);P[F]=new Array(W.getLength()-1);for(let St=0;St<P[F].length;St+=1){let Z=St+lt.getLength()-P[F].length;P[F][St]=Z>=0?lt.getAt(Z):0}}let D=0;for(let F=0;F<v.length;F+=1)D+=v[F].totalCount;let N=new Array(D),B=0;for(let F=0;F<M;F+=1)for(let G=0;G<v.length;G+=1)F<I[G].length&&(N[B]=I[G][F],B+=1);for(let F=0;F<A;F+=1)for(let G=0;G<v.length;G+=1)F<P[G].length&&(N[B]=P[G][F],B+=1);return N},b=function(d,v,S){let M=mx.getRSBlocks(d,v),A=gx();for(let P=0;P<S.length;P+=1){let D=S[P];A.put(D.getMode(),4),A.put(D.getLength(),rr.getLengthInBits(D.getMode(),d)),D.write(A)}let I=0;for(let P=0;P<M.length;P+=1)I+=M[P].dataCount;if(A.getLengthInBits()>I*8)throw"code length overflow. ("+A.getLengthInBits()+">"+I*8+")";for(A.getLengthInBits()+4<=I*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=I*8||(A.put(236,8),A.getLengthInBits()>=I*8));)A.put(17,8);return E(A,M)};u.addData=function(d,v){v=v||"Byte";let S=null;switch(v){case"Numeric":S=nw(d);break;case"Alphanumeric":S=iw(d);break;case"Byte":S=sw(d);break;case"Kanji":S=rw(d);break;default:throw"mode:"+v}c.push(S),l=null},u.isDark=function(d,v){if(d<0||a<=d||v<0||a<=v)throw d+","+v;return o[d][v]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let d=1;for(;d<40;d++){let v=mx.getRSBlocks(d,r),S=gx();for(let A=0;A<c.length;A++){let I=c[A];S.put(I.getMode(),4),S.put(I.getLength(),rr.getLengthInBits(I.getMode(),d)),I.write(S)}let M=0;for(let A=0;A<v.length;A++)M+=v[A].dataCount;if(S.getLengthInBits()<=M*8)break}s=d}h(!1,p())},u.createTableTag=function(d,v){d=d||2,v=typeof v>"u"?d*4:v;let S="";S+='<table style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: "+v+"px;",S+='">',S+="<tbody>";for(let M=0;M<u.getModuleCount();M+=1){S+="<tr>";for(let A=0;A<u.getModuleCount();A+=1)S+='<td style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: 0px;",S+=" width: "+d+"px;",S+=" height: "+d+"px;",S+=" background-color: ",S+=u.isDark(M,A)?"#000000":"#ffffff",S+=";",S+='"/>';S+="</tr>"}return S+="</tbody>",S+="</table>",S},u.createSvgTag=function(d,v,S,M){let A={};typeof arguments[0]=="object"&&(A=arguments[0],d=A.cellSize,v=A.margin,S=A.alt,M=A.title),d=d||2,v=typeof v>"u"?d*4:v,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-description":null,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-title":null;let I=u.getModuleCount()*d+v*2,P,D,N,B,F="",G;for(G="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=A.scalable?"":' width="'+I+'px" height="'+I+'px"',F+=' viewBox="0 0 '+I+" "+I+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=M.text||S.text?' role="img" aria-labelledby="'+T([M.id,S.id].join(" ").trim())+'"':"",F+=">",F+=M.text?'<title id="'+T(M.id)+'">'+T(M.text)+"</title>":"",F+=S.text?'<description id="'+T(S.id)+'">'+T(S.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',N=0;N<u.getModuleCount();N+=1)for(B=N*d+v,P=0;P<u.getModuleCount();P+=1)u.isDark(N,P)&&(D=P*d+v,F+="M"+D+","+B+G);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},u.createDataURL=function(d,v){d=d||2,v=typeof v>"u"?d*4:v;let S=u.getModuleCount()*d+v*2,M=v,A=S-v;return cw(S,S,function(I,P){if(M<=I&&I<A&&M<=P&&P<A){let D=Math.floor((I-M)/d),N=Math.floor((P-M)/d);return u.isDark(N,D)?0:1}else return 1})},u.createImgTag=function(d,v,S){d=d||2,v=typeof v>"u"?d*4:v;let M=u.getModuleCount()*d+v*2,A="";return A+="<img",A+=' src="',A+=u.createDataURL(d,v),A+='"',A+=' width="',A+=M,A+='"',A+=' height="',A+=M,A+='"',S&&(A+=' alt="',A+=T(S),A+='"'),A+="/>",A};let T=function(d){let v="";for(let S=0;S<d.length;S+=1){let M=d.charAt(S);switch(M){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=M;break}}return v},_=function(d){d=typeof d>"u"?2:d;let S=u.getModuleCount()*1+d*2,M=d,A=S-d,I,P,D,N,B,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},G={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},z="";for(I=0;I<S;I+=2){for(D=Math.floor((I-M)/1),N=Math.floor((I+1-M)/1),P=0;P<S;P+=1)B="\u2588",M<=P&&P<A&&M<=I&&I<A&&u.isDark(D,Math.floor((P-M)/1))&&(B=" "),M<=P&&P<A&&M<=I+1&&I+1<A&&u.isDark(N,Math.floor((P-M)/1))?B+=" ":B+="\u2588",z+=d<1&&I+1>=A?G[B]:F[B];z+=`
`}return S%2&&d>0?z.substring(0,z.length-S-1)+Array(S+1).join("\u2580"):z.substring(0,z.length-1)};return u.createASCII=function(d,v){if(d=d||1,d<2)return _(v);d-=1,v=typeof v>"u"?d*2:v;let S=u.getModuleCount()*d+v*2,M=v,A=S-v,I,P,D,N,B=Array(d+1).join("\u2588\u2588"),F=Array(d+1).join("  "),G="",z="";for(I=0;I<S;I+=1){for(D=Math.floor((I-M)/d),z="",P=0;P<S;P+=1)N=1,M<=P&&P<A&&M<=I&&I<A&&u.isDark(D,Math.floor((P-M)/d))&&(N=0),z+=N?B:F;for(D=0;D<d;D+=1)G+=z+`
`}return G.substring(0,G.length-1)},u.renderTo2dContext=function(d,v){v=v||2;let S=u.getModuleCount();for(let M=0;M<S;M++)for(let A=0;A<S;A++)d.fillStyle=u.isDark(M,A)?"black":"white",d.fillRect(A*v,M*v,v,v)},u};Bo.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};Bo.createStringToBytes=function(n,t){let e=(function(){let s=aw(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),h=r(),f=String.fromCharCode(l<<8|c),p=u<<8|h;a[f]=p,o+=1}if(o!=t)throw o+" != "+t;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var kn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},al={L:1,M:0,Q:3,H:2},sr={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},rr=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case sr.PATTERN000:return function(a,l){return(a+l)%2==0};case sr.PATTERN001:return function(a,l){return a%2==0};case sr.PATTERN010:return function(a,l){return l%3==0};case sr.PATTERN011:return function(a,l){return(a+l)%3==0};case sr.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case sr.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case sr.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case sr.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=ll([1],0);for(let l=0;l<o;l+=1)a=a.multiply(ll([1,or.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case kn.MODE_NUMBER:return 10;case kn.MODE_ALPHA_NUM:return 9;case kn.MODE_8BIT_BYTE:return 8;case kn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case kn.MODE_NUMBER:return 12;case kn.MODE_ALPHA_NUM:return 11;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case kn.MODE_NUMBER:return 14;case kn.MODE_ALPHA_NUM:return 13;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1){let p=0,m=o.isDark(h,f);for(let y=-1;y<=1;y+=1)if(!(h+y<0||a<=h+y))for(let g=-1;g<=1;g+=1)f+g<0||a<=f+g||y==0&&g==0||m==o.isDark(h+y,f+g)&&(p+=1);p>5&&(l+=3+p-5)}for(let h=0;h<a-1;h+=1)for(let f=0;f<a-1;f+=1){let p=0;o.isDark(h,f)&&(p+=1),o.isDark(h+1,f)&&(p+=1),o.isDark(h,f+1)&&(p+=1),o.isDark(h+1,f+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(h,f)&&!o.isDark(h,f+1)&&o.isDark(h,f+2)&&o.isDark(h,f+3)&&o.isDark(h,f+4)&&!o.isDark(h,f+5)&&o.isDark(h,f+6)&&(l+=40);for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,h)&&!o.isDark(f+1,h)&&o.isDark(f+2,h)&&o.isDark(f+3,h)&&o.isDark(f+4,h)&&!o.isDark(f+5,h)&&o.isDark(f+6,h)&&(l+=40);let c=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1)o.isDark(f,h)&&(c+=1);let u=Math.abs(100*c/a/a-50)/5;return l+=u*10,l},s})(),or=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),ll=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=or.gexp(or.glog(i.getAt(o))+or.glog(s.getAt(a)));return ll(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=or.glog(i.getAt(0))-or.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=or.gexp(or.glog(s.getAt(a))+r);return ll(o,0).mod(s)},i},mx=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},i=function(s,r){switch(r){case al.L:return n[(s-1)*4+0];case al.M:return n[(s-1)*4+1];case al.Q:return n[(s-1)*4+2];case al.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let u=o[c*3+0],h=o[c*3+1],f=o[c*3+2];for(let p=0;p<u;p+=1)l.push(t(h,f))}return l},e})(),gx=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},nw=function(n){let t=kn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(o){return e.length},i.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},iw=function(n){let t=kn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},sw=function(n){let t=kn.MODE_8BIT_BYTE,e=n,i=Bo.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},rw=function(n){let t=kn.MODE_KANJI,e=n,i=Bo.stringToBytes;(function(o,a){let l=i(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},xx=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},ow=function(){let n=0,t=0,e=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)i+="="}},s.toString=function(){return i},s},aw=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|o(l.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},lw=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,u,h){s[u*e+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let u=2,h=a(u);c.writeByte(u);let f=0;for(;h.length-f>255;)c.writeByte(255),c.writeBytes(h,f,255),f+=255;c.writeByte(h.length-f),c.writeBytes(h,f,h.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let u=c,h=0,f=0,p={};return p.write=function(m,y){if(m>>>y)throw"length over";for(;h+y>=8;)u.writeByte(255&(m<<h|f)),y-=8-h,m>>>=8-h,f=0,h=0;f=m<<h|f,h=h+y},p.flush=function(){h>0&&u.writeByte(f)},p},a=function(c){let u=1<<c,h=(1<<c)+1,f=c+1,p=l();for(let w=0;w<u;w+=1)p.add(String.fromCharCode(w));p.add(String.fromCharCode(u)),p.add(String.fromCharCode(h));let m=xx(),y=o(m);y.write(u,f);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let w=String.fromCharCode(s[g]);g+=1,p.contains(x+w)?x=x+w:(y.write(p.indexOf(x),f),p.size()<4095&&(p.size()==1<<f&&(f+=1),p.add(x+w)),x=w)}return y.write(p.indexOf(x),f),y.write(h,f),y.flush(),m.toByteArray()},l=function(){let c={},u=0,h={};return h.add=function(f){if(h.contains(f))throw"dup key:"+f;c[f]=u,u+=1},h.size=function(){return u},h.indexOf=function(f){return c[f]},h.contains=function(f){return typeof c[f]<"u"},h};return r},cw=function(n,t,e){let i=lw(n,t);for(let a=0;a<t;a+=1)for(let l=0;l<n;l+=1)i.setPixel(l,a,e(l,a));let s=xx();i.write(s);let r=ow(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},vx=Bo,rA=Bo.stringToBytes;var Ae=n=>document.querySelector(n),_x=async(n,t)=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer());async function yx(n){let t=JSON.stringify([1,n.name,n.pace,n.start,n.loop?1:0,...n.stops.map(s=>[Math.round(s[0]*10),Math.round(s[1]*10),s[2],s[3]||0])]),e=await _x(new TextEncoder().encode(t),new CompressionStream("deflate-raw")),i="";for(let s of e)i+=String.fromCharCode(s);return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var Ep=(n,t,e,i)=>Number.isFinite(+n)?Math.min(e,Math.max(t,+n)):i,uu=(n,t)=>String(n??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,80)||t;async function fu(n){let t=String(n).match(/(?:#w=|^\s*)([\w-]{12,})\s*$/);if(!t)return null;try{let e=Uint8Array.from(atob(t[1].replace(/-/g,"+").replace(/_/g,"/")),r=>r.charCodeAt(0)),i=JSON.parse(new TextDecoder().decode(await _x(e,new DecompressionStream("deflate-raw"))));if(!Array.isArray(i)||i[0]!==1)return null;let s=i.slice(5,45).filter(r=>Array.isArray(r)&&Number.isFinite(r[0])&&Number.isFinite(r[1]));return{name:uu(i[1],"Walk"),pace:Math.round(Ep(i[2],0,3,1)),start:Math.round(Ep(i[3],0,1439,600)),loop:!!i[4],stops:s.map(r=>[r[0]/10,r[1]/10,uu(r[2],"Stop"),Ep(r[3],0,240,0)])}}catch{return null}}function bx(n,t){let e=new DOMParser().parseFromString(n,"application/xml"),i=h=>[...e.getElementsByTagName(h)],s=(h,f)=>h.getElementsByTagName(f)[0]?.textContent||"",r=i("wpt");if(r.length||(r=i("rtept")),!r.length)return null;let o=h=>t(+h.getAttribute("lat"),+h.getAttribute("lon")),a=r.slice(0,40).map(h=>{let f=o(h),p=s(h,"desc").match(/Stay (\d+) min/);return f&&[+f[0].toFixed(1),+f[1].toFixed(1),uu(s(h,"name").replace(/^([A-Z]|\d+) /,""),"Stop"),p?Math.min(240,+p[1]):0]}).filter(Boolean);if(!a.length)return null;let l=i("trkpt"),c=l.length&&o(l[l.length-1]),u=!!c&&a.length>1&&Math.hypot(c[0]-a[0][0],c[1]-a[0][1])<60&&Math.hypot(c[0]-a.at(-1)[0],c[1]-a.at(-1)[1])>80;return{name:uu(s(i("metadata")[0]||i("trk")[0]||e.documentElement,"name"),"Walk"),pace:1,start:600,loop:u,stops:a}}var Cp=(n,t)=>{Ae("#sh2").textContent=n,Ae("#shp").textContent=t,Ae("#sharebox").classList.add("on"),Ae("#qr").style.display="none";for(let e of["#shcopy","#shsend","#shin","#shfile","#shadd"])Ae(e).style.display="none";Ae("#sherr").textContent=""},Mx=async n=>{try{await navigator.clipboard.writeText(n),Ae("#shcopy").textContent="Copied"}catch{Ae("#shin").style.display="",Ae("#shin").value=n,Ae("#shin").select(),Ae("#shcopy").textContent="Press and hold the text to copy"}setTimeout(()=>Ae("#shcopy").textContent="Copy the link",2500)},Rp=async n=>location.origin+location.pathname+"#w="+await yx(n);async function Pp(n){let t=await Rp(n);Cp("Send "+n.name,"");let e=Ae("#qr");if(t.length<1100){let i=vx(0,"L");i.addData(t),i.make();let s=i.getModuleCount(),r=Math.max(3,Math.floor(480/(s+8)));e.width=e.height=(s+8)*r;let o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,e.width,e.height),o.fillStyle="#000";for(let a=0;a<s;a++)for(let l=0;l<s;l++)i.isDark(a,l)&&o.fillRect((l+4)*r,(a+4)*r,r,r);e.style.display="",Ae("#shp").textContent="Point the camera of the other device at this code, or send it the link."}else Ae("#shp").textContent="This walk is too long for a scannable code, so send the link instead.";Ae("#shcopy").style.display="",Ae("#shcopy").onclick=()=>Mx(t),navigator.share&&(Ae("#shsend").style.display="",Ae("#shsend").onclick=()=>navigator.share({title:n.name,url:t}).catch(()=>{}))}function Ip(n,t){Cp("Bring in a walk","Paste a walk link, or choose a GPX file saved by this app.");for(let i of["#shin","#shfile","#shadd"])Ae(i).style.display="";Ae("#shin").value="";let e=()=>Ae("#sherr").textContent="No walk found in that. Copy the whole link and try again.";Ae("#shadd").onclick=async()=>{let i=await fu(Ae("#shin").value);if(!i||!i.stops.length)return e();cl(),n(i)},Ae("#shfile input").onchange=async i=>{let s=i.target.files[0];if(i.target.value="",!s)return;let r=null;try{r=bx(await s.text(),t)}catch{}if(!r){Ae("#sherr").textContent="No stops found in that file.";return}cl(),n(r)}}async function Lp(n){Cp(n.name+" has arrived","It is ready under Map, Walk. If you use the Home Screen app, that keeps its own list: copy the link, then in the app choose Walk, Bring in a walk.");let t=await Rp(n);Ae("#shcopy").style.display="",Ae("#shcopy").onclick=()=>Mx(t)}var cl=()=>{Ae("#sharebox").classList.remove("on"),Ae("#shin").blur()};var $t=n=>document.querySelector(n),ke=(n,t,e)=>Math.min(e,Math.max(t,n)),Be=(n,t,e)=>n+(t-n)*e,Al=new URLSearchParams(location.search),Et,Bp,Mt={q:1};try{let n=JSON.parse(localStorage.getItem("ams")||"{}");n.q>=0&&(Mt.q=n.q),Mt.inv=!!n.inv}catch{}var Zp=!1,kx=[],zx=()=>{try{localStorage.setItem("ams",JSON.stringify({q:Mt.q,inv:Mt.inv}))}catch{}};var Sx=new URLSearchParams(location.search).get("phone"),ln=Sx!=null?Sx=="1":/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,fl=Wa,kr=(n,t)=>{$t("#bar i").style.width=n*100+"%",$t("#ltxt").textContent=t};async function hw(){Mt.t0=performance.now(),window.AMS={};let n=ln?"":"big";kr(.05,"Fetching the map of the city"),Et=await fl("head.json","json"),kr(.12,"Fetching the ground, trees and rooftops"),Bp=new Uint8Array(Et.coreRaw);{let l=0,c=0,u=async()=>{for(;l<Et.coreN;){let h=l++;Bp.set(await fl(`core${String(h).padStart(2,"0")}.bin`),h*Et.corePc),kr(.12+.38*++c/Et.coreN,"Fetching the ground, trees and rooftops")}};await Promise.all([u(),u(),u(),u()])}kr(.5,"Learning the streets"),Mt.sd=JSON.parse(new TextDecoder().decode(await fl("streets.bin")));let[t,e,i,s,r,o,a]=await Promise.all([`photoL${n}.jpg`,`photoR${n}.jpg`,`photoG${n}.jpg`,"skyL.png","skyR.png","map.jpg","shops.jpg"].map(yd));AMS.photos={L:t,R:e,G:i,ML:s,MR:r,map:o,SP:a,geo:await fl("alley.json","json")},kr(.65,"Hanging the photographs")}var Jp=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),ar=(n,t,e)=>new e(Bp.buffer,n,t),bl=$t("#c"),We=new Lh({canvas:bl,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Al.has("shot")});We.outputColorSpace=yr;We.autoClear=!1;We.info.autoReset=!1;var Ee=new Fn(68,1,.08,9e3),Gn=new oo,xu=new oo;Gn.matrixAutoUpdate=!1;var Se={uTime:{value:0},uNight:{value:0},uFog:{value:6e-4},uClip:{value:-.38},uClipOn:{value:0},uShOn:{value:1},uWet:{value:0},uSun:{value:new k(0,1,0)},uSunCol:{value:new k},uSky:{value:new k},uHor:{value:new k},uAmb:{value:new k},uEye:{value:new k},tLight:{value:null},tShadow:{value:null},uShM:{value:new Vt},tRef:{value:null},uRefM:{value:new Vt},uRefOn:{value:0},uPh:{value:1}},Gx,lr=(n,t,e={},i={})=>new $n({vertexShader:n,fragmentShader:Gx+mg+t,uniforms:Object.assign({},Se,e),side:Xn,...i}),vu=ln?1024:2048,Ds=[],Vx=[],Hx=[],Wx=[],ml,Us,Tu,gu,dl,Vo,kp,El=(n,t)=>[n+Et.ox-Et.x0,-t+Et.oy-Et.y0],zn={x:-455.46,z:695.6},zp=[];function Xx(n,t){let e=Math.hypot(n-zn.x,t-zn.z);return e>18.5?0:.13*Math.min(6,1+Math.floor((18.5-e)/2.1))}function je(n,t){return Kp(n,t)+Xx(n,t)}function Kp(n,t){let[e,i]=El(n,t);e=ke(e/10,0,Vo-1.001),i=ke(i/10,0,kp-1.001);let s=e|0,r=i|0,o=e-s,a=i-r,l=r*Vo+s;return((dl[l]*(1-o)+dl[l+1]*o)*(1-a)+(dl[l+Vo]*(1-o)+dl[l+Vo+1]*o)*a)/100}function Vn(n,t){let[e,i]=El(n,t),s=e*2|0,r=i*2|0;if(e<0||i<0||s>=Us||r>=Tu)return 0;let o=ml[r*(Us>>2)+(s>>2)]>>(s&3)*2&3;return o==3?0:o}function qx(n,t){let[e,i]=El(n,t),s=e*2|0,r=i*2|0;return e<0||i<0||s>=Us||r>=Tu?!1:(ml[r*(Us>>2)+(s>>2)]>>(s&3)*2&3)==3}function cr(n,t){let[e,i]=El(n,t),s=e|0,r=i|0;return e<0||i<0||s>=Us>>1||r>=Tu>>1?0:gu[r*(Us>>1)+s]*.4-3}function ti(n,t){let e=n+Et.ox,i=-t+Et.oy;return n*n+t*t<(Et.R-15)**2||e>Et.park[0]+15&&e<Et.park[2]-15&&i>Et.park[1]+15&&i<Et.park[3]-15}var gl=(n,t)=>{let e=Vn(n,t);return e==1?cr(n,t):e==2?-.4:je(n,t)+.04};function wx(n,t,e){let i=new De;i.setAttribute("aP",new Sn(n,4));for(let s in t)i.setAttribute(s,new Sn(t[s],4));return i.setIndex(new Sn(e,1)),i}function uw(){let[n,t,e]=Et.mask;Us=t,Tu=e,ml=ar(n,t*e/4,Uint8Array),gu=ar(Et.roof[0],Et.roof[1]*Et.roof[2],Uint8Array),[,Vo,kp]=Et.ter,dl=ar(Et.ter[0],Vo*kp,Int16Array),Gx=`#define SHR ${vu}.
#define LOX ${(Et.ox-Et.x0).toFixed(1)}
#define LOY ${(Et.oy-Et.y0).toFixed(1)}
#define LSX ${(Et.light[1]*2).toFixed(1)}
#define LSY ${(Et.light[2]*2).toFixed(1)}
#define ALA vec2(${(AMS.photos.geo.a[0]-Et.ox).toFixed(3)},${(-(AMS.photos.geo.a[1]-Et.oy)).toFixed(3)})
#define ALT ${(()=>{let _=AMS.photos.geo;return- -_.u[1]*_.r[0]+_.u[0]*-_.r[1]>0?"vec2(2.8,1.95)":"vec2(1.95,2.8)"})()}
#define ALU vec2(${AMS.photos.geo.u[0].toFixed(6)},${(-AMS.photos.geo.u[1]).toFixed(6)})
`;let i=new lo(ar(Et.light[0],Et.light[1]*Et.light[2]*2,Uint8Array),Et.light[1],Et.light[2],is);i.minFilter=i.magFilter=dn,i.needsUpdate=!0,Se.tLight.value=i;let s=lr(xg,vg,{tShop:{value:null}});{let _=new vn;_.flipY=!1,_.anisotropy=8,s.uniforms.tShop.value=_,Jp(AMS.photos.SP).then(d=>{_.image=d,_.needsUpdate=!0})}let r=lr(_g,yg,{},{alphaToCoverage:!0}),o=Et.C,a=(_,d)=>[Et.x0+(_+.5)*o-Et.ox,-(Et.y0+(d+.5)*o-Et.oy)];Mt.mb=s,Mt.mg=r,Mt.at=a;function l(_,d,v,S,M,A,I){let P=new $e(_,d),[D,N]=a(v,S);P.position.set(D,0,N),P.updateMatrixWorld(),P.matrixAutoUpdate=!1,P.frustumCulled=!1,P.renderOrder=I?0:1,Gn.add(P),Ds.push({me:P,b:I,x:D,z:N,box:new gi(new k(D-o/2-45,M,N-o/2-45),new k(D+o/2+45,Math.max(A,M+1),N+o/2+45))})}{let d=[],v=[];for(let D=0;D<5600;D+=20)for(let N=0;N<5400;N+=20){let B=D+Et.x0-Et.ox,F=-(N+Et.y0-Et.oy);if(!ti(B+20/2,F-20/2))continue;let G=!1;for(let W=-5;W<=25&&!G;W+=5)for(let tt=-5;tt<=25;tt+=5)if(Vn(B+W,F-tt)==2){G=!0;break}if(G)continue;let z=d.length/3;for(let[W,tt]of[[0,0],[20,0],[20,20],[0,20]])d.push(B+W,je(B+W,F-tt)-.13,F-tt);v.push(z,z+1,z+2,z,z+2,z+3)}let S=new De;S.setAttribute("aP",new Sn(new Float32Array(d.length/3*4).map((D,N)=>N%4==3?2:d[(N>>2)*3+N%4]*100),4)),S.setIndex(v);let M=new $e(S,r);M.frustumCulled=!1,M.renderOrder=2,Gn.add(M);let A=new De,I=9e5;A.setAttribute("aP",new Sn(new Float32Array([-I,-250,-I,6,I,-250,-I,6,I,-250,I,6,-I,-250,I,6]),4)),A.setIndex([0,1,2,0,2,3]);let P=new $e(A,r);P.frustumCulled=!1,P.renderOrder=3,Gn.add(P),Mt.far=P}let c=_=>{let d=[],v=[],S=[];for(let[A,I,P]of _){let D=A.index?A.toNonIndexed():A;D=D.clone(),P&&D.applyMatrix4(P),D.computeVertexNormals();let N=D.attributes.position.array,B=D.attributes.normal.array;for(let F=0;F<N.length;F+=3)d.push(N[F],N[F+1],N[F+2]),v.push(B[F],B[F+1],B[F+2]),S.push(...I)}let M=new De;return M.setAttribute("position",new jt(d,3)),M.setAttribute("normal",new jt(v,3)),M.setAttribute("color",new jt(S,3)),M},u=(_,d,v,S=1,M=S,A=S,I=0)=>new Vt().compose(new k(_,d,v),new mi().setFromAxisAngle(new k(0,1,0),I),new k(S,M,A)),h=5,f=()=>(h=h*16807%2147483647)/2147483647,p=(_,d)=>{let v=new Hs(1,_).toNonIndexed(),S=v.attributes.position;for(let M=0;M<S.count;M++){let A=S.getX(M),I=S.getY(M),P=S.getZ(M),D=1+d*(Math.sin(A*5.1+I*3.3)*Math.cos(P*4.7+A)+.5*Math.sin(I*9+P*7));S.setXYZ(M,A*D,I*D,P*D)}return v},m=_=>{let d=_.attributes.position.array,v=_.attributes.normal.array,S=_.attributes.color.array;for(let M=0;M<d.length;M+=3)if(S[M+1]>S[M]*1.05){let A=d[M],I=(d[M+1]-.64)*1.1,P=d[M+2],D=Math.hypot(A,I,P)||1;v[M]=Be(v[M],A/D,.7),v[M+1]=Be(v[M+1],I/D,.7),v[M+2]=Be(v[M+2],P/D,.7)}return _},y=[.115,.175,.045],g=[.13,.105,.085],x=[[new pe(.013,.022,.5,7,1,!0),g,u(0,.25,0)]],w=[[0,.7,0,.25],[.15,.6,.05,.18],[-.13,.62,.1,.19],[.02,.58,-.16,.18],[-.06,.84,-.03,.16],[.1,.78,.09,.15],[-.12,.74,-.1,.16]];for(let[_,d,v,S]of w)x.push([p(2,.13),y,u(_,d,v,S,S*.86,S,f()*6)]);for(let _=0;_<4;_++){let d=_*1.7+.4;x.push([new pe(.005,.01,.26,4,1,!0),g,new Vt().makeTranslation(Math.cos(d)*.055,.5,Math.sin(d)*.055).multiply(new Vt().makeRotationFromEuler(new si(Math.sin(d)*.42,0,-Math.cos(d)*.42)))])}let E=[[new pe(.018,.022,.45,3,1,!0),g,u(0,.22,0)],[p(1,.12),y,u(0,.68,0,.31,.28,.31)]],b=(_,d,v)=>lr(Fh,ad,{uKind:{value:_},uSway:{value:d},uHide:{value:v},uZ:{value:0}});Mt.hn=new at(0,170),Mt.hf=new at(170,1500),ul("trees",ar(Et.trees[0],Et.trees[1]*4,Float32Array),4,(_,d)=>{let v=ke(_[d+2],4,24)*(.88+.24*hl(_[d]*.37)),S=v*(_[d+3]==2?1.1:_[d+3]==0?.95:.85)*(.9+.25*hl(_[d+1]*.71));return[_[d],je(_[d],_[d+1]),_[d+1],v,hl(_[d]*1.3+_[d+1])*6.28,S,v,(_[d+3]+hl(_[d]*3.1)*.99)/4]},[[m(c(x)),b(0,1,Mt.hn),1],[m(c(E)),b(0,1,Mt.hf),0]],Vx,26),ul("hboats",ar(Et.hboats[0],Et.hboats[1]*6,Float32Array),6,(_,d)=>[_[d],-.45,_[d+1],_[d+4],-_[d+2],_[d+3],.94+.22*hl(_[d]*.77),_[d+5]],[[c(ox(u)),lr(Fh,ad,{uKind:{value:1},uSway:{value:0},uHide:{value:new at(0,0)},uZ:{value:1}}),1]],Hx,4),rx(Et,u,je,(_,d,v,S,M,A)=>{let I=[];ul(_,new Float32Array([d,S]),2,()=>[d,v,S,1,M,1,1,0],[[c(A),b(2,0,new at(0,0)),1]],I,90),zp.push(...I)});let T=[[new pe(.045,.08,3.7,6,1,!0),[.05,.07,.06],u(0,1.85,0)],[new pe(.19,.11,.42,6),[1,.8,.5],u(0,3.9,0)],[new da(.25,.24,6),[.05,.07,.06],u(0,4.23,0)]];ul("lamps",ar(Et.lamps[0],Et.lamps[1]*2,Float32Array),2,(_,d)=>[_[d],je(_[d],_[d+1]),_[d+1],4,0,1,1,0],[[c(T),b(2,0,new at(0,0)),1]],Wx,5);{let _=[.66,.62,.55],d=[.4,.36,.32],v=[.5,.47,.41],S=Kp(zn.x,zn.z),M=[];for(let G=0;G<6;G++){let z=18.5-G*2.1;M.push([new pe(z,z,.5,72),G%2?d:[.44,.4,.35],u(0,.13*(G+1)-.25,0)])}let A=.78;M.push([new pe(2.6,2.8,.7,40),_,u(0,A+.35,0)],[new pe(1,1.85,20.3,40),_,u(0,A+10.85,0)],[new pe(1.12,1,.35,40),v,u(0,A+21.1,0)]);let I=-86*Math.PI/180,P=41*Math.PI/180,D=(G,z,W)=>{let tt=new uo;return tt.absarc(0,0,z,I,P,!1),tt.absarc(0,0,G,P,I,!0),new Ma(tt,{depth:W,bevelEnabled:!1,curveSegments:40}).rotateX(-Math.PI/2)};M.push([D(6.7,7.6,3.6),_,u(0,A-.3,0)],[D(6.55,7.75,.22),v,u(0,A+3.3,0)]);for(let G=0;G<11;G++){let z=Be(I,P,(G+.5)/11);M.push([new te(.12,1.5,.75),v,new Vt().makeRotationY(z).multiply(u(6.68,A+1.7,0))])}let N=158*Math.PI/180,B=(G,z,W)=>[Math.cos(G)*z,W,-Math.sin(G)*z];for(let G of[-1,1]){let z=N+G*.62,W=B(z,8.6,0),tt=Xx(zn.x+W[0],zn.z+W[2]),lt=new Vt().makeTranslation(W[0],tt,W[2]).multiply(new Vt().makeRotationY(N)),St=(Z,mt,Rt,Ot,yt=1,zt=1,Ie=1)=>M.push([Z,_,lt.clone().multiply(u(mt,Rt,Ot,yt,zt,Ie))]);St(new pe(1,1.05,1.3,28),0,.65,0),St(new Hs(1,2),-.1,1.72,0,.95,.42,.45),St(new Hs(1,2),.72,2.12,0,.42,.46,.42),St(new Hs(1,1),1.08,2.02,0,.2,.17,.2);for(let Z of[-.24,.24])St(new te(.75,.18,.18),.75,1.4,Z)}ul("monument",new Float32Array([zn.x,zn.z]),2,()=>[zn.x,S,zn.z,1,0,1,1,0],[[c(M),b(2,0,new at(0,0)),1]],zp,26);let F=(G,z,W)=>{let[tt,lt]=El(G,z),St=tt*2|0,Z=lt*2|0,mt=Z*(Us>>2)+(St>>2),Rt=(St&3)*2;ml[mt]=ml[mt]&~(3<<Rt)|1<<Rt;let Ot=(lt|0)*(Us>>1)+(tt|0);gu[Ot]=Math.max(gu[Ot],Math.ceil((W+3)/.4))};for(let G=-10;G<=10;G+=.25)for(let z=-10;z<=10;z+=.25){let W=Math.hypot(G,z),tt=Math.atan2(-z,G);if(W<2.5)F(zn.x+G,zn.z+z,S+22);else if(W>6.6&&W<7.7&&tt>I&&tt<P)F(zn.x+G,zn.z+z,S+4.3);else for(let lt of[-1,1]){let St=B(N+lt*.62,8.6,0);Math.hypot(G-St[0],z-St[2])<.9&&F(zn.x+G,zn.z+z,S+2.4)}}}xu.add(new $e(new Wn(100,32,20),lr(Sg,wg,{},{side:wn,depthWrite:!1,depthTest:!1}))),xu.children[0].frustumCulled=!1}var Ti=new Map,_u=0,Tx=0,Ho=(n,t,e)=>Math.hypot(Math.max(Math.abs(n[0]-t)-250,0),Math.max(Math.abs(n[1]-e)-250,0)),fw=()=>{let n=1e9;for(let t of Et.tiles)Ti.get(t[2])?.ok||(n=Math.min(n,Ho(t,U.x,U.z)));return Math.max(n,140)};function Wo(){let n=ln?U.fly?2500:1150:1e6,t=ln?2:4,e=U.x+U.vx*2,i=U.z+U.vz*2;for(let[r,o]of Ti)if(o.ok&&Ho(o.t,e,i)>n+260){for(let a of o.c)Gn.remove(a.me),a.me.geometry.dispose(),Ds.splice(Ds.indexOf(a),1);Ti.delete(r)}if(_u>=t)return;for(let[r,o]of Ti)if(o.ok&&o.stale){o.stale=!1,Ax(o.t,o);return}let s=Et.tiles.filter(r=>!Ti.has(r[2])&&Ho(r,e,i)<n).sort((r,o)=>Ho(r,U.x,U.z)-Ho(o,U.x,U.z));for(let r of s.slice(0,t-_u))Ax(r)}var Yx=n=>kx.filter(t=>Math.abs(t.mx-n[0])<256&&Math.abs(t.mz-n[1])<256);function dw(n,t,e,i){for(let s=0;s<n.length;s+=4){let r=n[s+3];if(r!=21&&r!=18&&r!=17)continue;let o=n[s]/100+t,a=n[s+2]/100+e;for(let l of i){let c=o-l.x,u=a-l.z,h=c*l.tx+u*l.tz;if(h<-.4||h>l.w+.4)continue;let f=c*l.nx+u*l.nz;if(!(f<-.3||f>3.2||n[s+1]/100>je(l.mx,l.mz)+(r==17?2:3.9))){n[s]=n[s+2]=0,n[s+1]=-3e3;break}}}}var pw=0;function mw(n){kx=n(),pw++;let t=e=>Yx(e).map(i=>i.id).sort().join();for(let[e,i]of Ti)i.ok&&(i.fit||"")!=t(i.t)&&(i.stale=!0)}async function Ax(n,t){let e={t:n,ok:!1,c:[],rep:t};Ti.set(n[2],e),_u++;try{let i=await fl(n[2]),s=(l,c,u)=>new u(i.buffer,l,c),r=Et.C,o=(l,c,u,h,f,p,m)=>{for(let E in l.attributes)l.attributes[E].onUpload(function(){this.array=null});l.index.onUpload(function(){this.array=null});let y=new $e(l,c),[g,x]=Mt.at(u,h);y.position.set(g,0,x),y.updateMatrixWorld(),y.matrixAutoUpdate=!1,y.frustumCulled=!1,y.visible=!1,y.renderOrder=m?0:1,Gn.add(y);let w={me:y,b:m,x:g,z:x,box:new gi(new k(g-r/2-45,f,x-r/2-45),new k(g+r/2+45,Math.max(p,f+1),x+r/2+45))};Ds.push(w),e.c.push(w)},a=Yx(n);if(e.fit=a.map(l=>l.id).sort().join(),e.rep){for(let l of e.rep.c)Gn.remove(l.me),l.me.geometry.dispose(),Ds.splice(Ds.indexOf(l),1);e.rep=null}for(let[l,c,u,h,f,p,m,y,g,x]of n[4]){if(a.length){let[w,E]=Mt.at(l,c);dw(s(f,u*4,Int16Array),w,E,a)}o(wx(s(f,u*4,Int16Array),{aU:s(p,u*4,Uint16Array),aM:s(m,u*4,Uint8Array)},u>65535?s(y,h,Uint32Array):s(y,h,Uint16Array)),Mt.mb,l,c,g/100,x/100,1)}for(let[l,c,u,h,f,p]of n[5])o(wx(s(f,u*4,Int16Array),{},u>65535?s(p,h,Uint32Array):s(p,h,Uint16Array)),Mt.mg,l,c,-2,4,0);e.ok=!0}catch{e.rep?Ti.set(n[2],e.rep):Ti.delete(n[2]),Mt.te||(Mt.te=1,cn("Part of the city did not load. Trying again"),setTimeout(()=>Mt.te=0,8e3)),await new Promise(s=>setTimeout(s,2500))}_u--}var $x=()=>Et.tiles.every(n=>Ho(n,U.x,U.z)>210||Ti.get(n[2])?.ok),hl=n=>(n=Math.abs(n),n-Math.floor(n));function ul(n,t,e,i,s,r,o){let l=new Map;for(let c=0;c<t.length;c+=e){let u=Math.floor(t[c]/250)+","+Math.floor(t[c+1]/250),h=l.get(u);h||l.set(u,h=[]),h.push(i(t,c))}for(let[c,u]of l){let[h,f]=c.split(",").map(Number),p=new Float32Array(u.length*4),m=new Float32Array(u.length*4);u.forEach((w,E)=>{p.set(w.slice(0,4),E*4),m.set(w.slice(4),E*4)});let y=new co(p,4),g=new co(m,4),x={x:(h+.5)*250,z:(f+.5)*250,m:[],box:new gi(new k(h*250-12,-2,f*250-12),new k((h+1)*250+12,o+3,(f+1)*250+12))};for(let[w,E,b]of s){let T=new Ca;for(let d in w.attributes)T.setAttribute(d,w.attributes[d]);T.setAttribute("aI",y),T.setAttribute("aJ",g),T.instanceCount=u.length;let _=new $e(T,E);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.sh=b,_.visible=!1,Gn.add(_),x.m.push(_)}r.push(x)}}var gw=[[-163.95,208.35,28.75,-.7,-.714,9.6,2,"VICTORIA",'700 112px Rockwell,"Roboto Slab",Georgia,"Times New Roman",serif',[.6,.17,.055],[1.5,.5,.18],1.5],[-165.15,207.15,26.85,-.7,-.714,5.4,1.45,"HOTEL",'700 112px Rockwell,"Roboto Slab",Georgia,"Times New Roman",serif',[.6,.17,.055],[1.5,.5,.18],1.5],[-152.88,215.81,17.62,.04,-1,2.3,.42,"HOTEL",'700 110px Georgia,"Times New Roman",serif',[.62,.44,.12],[.1,.045,.01],1.5],[-154.39,212.62,17.62,-.66,-.75,2.9,.4,"VICTORIA",'700 110px Georgia,"Times New Roman",serif',[.62,.44,.12],[.1,.045,.01],1.5],[-198.67,401.15,9.86,-.553,.833,5.2,1,"The Grasshopper",'italic 600 118px "Snell Roundhand","Segoe Script","Brush Script MT","Dancing Script",cursive',[.8,.8,.76],[.92,1.15,1.5],1],[-198.62,401.18,13.86,-.553,.833,13.6,1.05,"\u201EDE COST GAET VOOR DE BAET UYT.\u201D",'500 92px "Hoefler Text","Palatino Linotype",Palatino,Georgia,serif',[.035,.03,.025],[.012,.03,.014],0],[-200.28,410.35,14.42,.832,.555,4.6,.6,"\u201EOMNIBUS IDEM\u201D",'500 92px "Hoefler Text","Palatino Linotype",Palatino,Georgia,serif',[.035,.03,.025],[.012,.03,.014],0],[-200.25,410.3,6,.832,.555,4.6,.62,"THE GRASSHOPPER",'800 92px "Avenir Next","Segoe UI",Arial,sans-serif',[.1,.42,.13],[.1,1.6,.22],1],[-449.75,650.5,20.75,.766,.643,14.2,1.95,"DE BIJENKORF",'900 100px "Avenir Next","Montserrat","Segoe UI Black","Arial Black",Arial,sans-serif',[.92,.92,.9],[1.35,1.35,1.3],2],[-411.6,704.7,23.35,-.6,.8,23,1.55,"GRAND HOTEL KRASNAPOLSKY",'600 92px "Avenir Next","Century Gothic","Segoe UI",Arial,sans-serif',[.78,.78,.75],[1.4,1.15,.75],3],[-390.51,1396.14,6.13,-.9095,-.4158,5.7,.62,"THEATER TUSCHINSKI",'800 92px "Copperplate","Avenir Next Condensed","Segoe UI",Arial,sans-serif',[.7,.5,.14],[1.35,.85,.25],3],[-389.97,1394.96,5.13,-.9095,-.4158,2.3,.5,"PATH\xC9",'800 92px "Avenir Next","Segoe UI",Arial,sans-serif',[.8,.6,.18],[1.6,1.1,.35],3]];function xw(){for(let[n,t,e,i,s,r,o,a,l,c,u,h]of gw){let f=h>1?e+je(n,t):e,p=document.createElement("canvas");p.width=1024,p.height=Math.round(1024*o/r);let m=p.getContext("2d");m.font=l,m.textAlign="center",m.textBaseline="middle";let y=Math.min(1e3/m.measureText(a).width,p.height*.86/110);m.translate(512,p.height/2),m.scale(y,y),h&&(m.shadowColor="#0f0",m.shadowBlur=26*y,m.fillStyle="#0f0",m.fillText(a,0,0),m.shadowBlur=0),m.fillStyle="#fff",m.globalCompositeOperation="source-over",m.fillText(a,0,0);let g=new Mr(p);g.anisotropy=We.capabilities.getMaxAnisotropy();let x=new De,w=v=>[n+i*r/2*v,t+s*r/2*v],[E,b]=w(-1),[T,_]=w(1);x.setAttribute("position",new jt([E,f-o/2,b,T,f-o/2,_,T,f+o/2,_,E,f+o/2,b],3)),x.setAttribute("uv",new jt([0,0,1,0,1,1,0,1],2)),x.setIndex([0,1,2,0,2,3]);let d=new $e(x,lr("varying vec3 vW;varying vec2 vT;void main(){vW=position;vT=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vW;varying vec2 vT;uniform sampler2D tA;uniform vec3 uD,uG2;void main(){clipit(vW);vec4 t=texture2D(tA,vT);float core=t.r,halo=max(t.a-core,0.);float a=mix(core,max(core,halo*.55),uNight);if(a<.03)discard;vec3 day=uD*(uAmb*.95+uSunCol*.2);vec3 c=mix(day,uG2*mix(.45,1.,core),uNight);gl_FragColor=vec4(tone(fogit(c,vW)),a);}",{tA:{value:g},uD:{value:new k(...c)},uG2:{value:new k(...u)}},{transparent:!0,depthWrite:!1,side:Xn}));d.frustumCulled=!1,d.renderOrder=6,d.box=new Vs(new k(n,f,t),r),Gn.add(d),Zx.push(d)}}var Zx=[];async function vw(){let n=AMS.photos,t=async(a,l)=>{let c=new vn(await Jp(a));return c.flipY=!0,c.generateMipmaps=l,c.minFilter=l?Ms:dn,c.anisotropy=l?We.capabilities.getMaxAnisotropy():1,c.needsUpdate=!0,c},e=n.geo,i=(a,l)=>[e.a[0]+e.u[0]*a+e.r[0]*l-Et.ox,-(e.a[1]+e.u[1]*a+e.r[1]*l-Et.oy)];Mt.alley=i;let s=[],r=(a,l)=>{for(let c=1;c<a.length;c++)if(l<=a[c][0]||c==a.length-1){let u=ke((l-a[c-1][0])/(a[c][0]-a[c-1][0]),0,1);return Be(a[c-1][1],a[c][1],u)}},o=(a,l,c,u)=>{let h=new De;h.setAttribute("position",new jt(a,3)),h.setAttribute("uv",new jt(l,2)),h.setAttribute("normal",new jt(a,3)),h.setIndex(c);let f=new $e(h,lr(bg,Mg,u));f.frustumCulled=!1,f.renderOrder=-1,Gn.add(f),s.push(f)};for(let a of"LR"){let l=[],c=[],u=[],f=a=="L"?60.2:58.2,p=a=="L"?8.05:7.3;for(let m=0;m<=108;m++){let y=p+(f-p)*m/108,g=r(e[a],y)+(a=="L"?.07:-.07),[x,w]=i(y,g),E=(y-e.s0)/(e.s1-e.s0);if(l.push(x,e.z0,w,x,e.z1,w),c.push(E,0,E,1),m<108){let b=m*2;u.push(b,b+2,b+3,b,b+3,b+1)}}o(l,c,u,{tA:{value:await t(n[a],!0)},tM:{value:await t(n["M"+a],!1)},uG:{value:0}})}{let a=[],l=[],c=[];for(let f=0;f<=54;f++){let p=Be(8.5,57,f/54);for(let m=0;m<=2;m++){let y=Be(r(e.L,p)+.75,r(e.R,p)-.7,m/2),[g,x]=i(p,y);a.push(g,je(g,x)+.025,x),l.push((p-e.s0)/(e.s1-e.s0),(y+2.9)/4.8)}if(f<54)for(let m=0;m<2;m++){let y=f*3+m;c.push(y,y+3,y+4,y,y+4,y+1)}}let h=await t(n.G,!0);o(a,l,c,{tA:{value:h},tM:{value:h},uG:{value:1}})}Mt.ph=s}var qi=+(Al.get("t")||(ln?17.5:21.4)),fi=qi;function _w(){let n=(qi-13.6)/24*Math.PI*2,t=.33,e=.914,i=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),s=-Math.cos(t)*Math.sin(n),r=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n),o=Se.uSun.value.set(s,i,-r).normalize(),a=o.y,l=ke((a+.09)/.28,0,1),c=Math.exp(-(((a-.03)/.13)**2));Se.uNight.value=1-ke((a+.1)/.15,0,1);let u=ke((a+.02)/.2,0,1);Se.uSunCol.value.set(2.5,Be(1.15,2.25,u),Be(.45,1.9,u)).multiplyScalar(ke((a+.015)/.09,0,1)),Se.uSky.value.set(Be(.006,.1,l),Be(.01,.25,l),Be(.028,.6,l)).lerp(new k(.16,.2,.42),c*.5),Se.uHor.value.set(Be(.03,.5,l),Be(.03,.63,l),Be(.052,.78,l)).lerp(new k(1.05,.52,.26),c*.62),Se.uAmb.value.set(Be(.03,.62,l),Be(.036,.72,l),Be(.062,.88,l)).lerp(new k(.5,.4,.44),c*.45)}var Ex=new On(vu,vu,{minFilter:Ge,magFilter:Ge});Se.tShadow.value=null;var Gp=new On(960,540,{minFilter:dn,magFilter:dn}),Pn=new po(-150,150,150,-150,1,700),Yn=new Fn;Pn.matrixWorldAutoUpdate=!0;var Jx,zo;function yw(){let n="precision highp float;"+gg+"void main(){gl_FragColor=pk(min(gl_FragCoord.z,.99999));}";Jx=new $n({vertexShader:"attribute vec4 aP;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz*.01,1.);}",fragmentShader:n,side:Xn}),zo=t=>new $n({vertexShader:Fh.replace("cameraPosition","uEye").replace("uniform vec2 uHide;","uniform vec2 uHide;uniform vec3 uEye;"),fragmentShader:n,side:Xn,uniforms:{uTime:Se.uTime,uSway:{value:t?0:1},uHide:{value:new at(0,t?0:170)},uEye:Se.uEye,uZ:{value:t==2?1:0}}}),zo=[zo(0),zo(1),zo(2)]}var ko=new _s,Cx=new Vt,sn=new k,du=(n,t,e)=>Math.hypot(Math.max(Math.abs(n.x-t)-125,0),Math.max(Math.abs(n.z-e)-125,0));function jp(n,t,e){Cx.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ko.setFromProjectionMatrix(Cx);let i=U.x,s=U.z;for(let a of Ds)a.me.visible=(e!=1||a.b)&&du(a,i,s)<t&&ko.intersectsBox(a.box);let r=[170,1500*us().tree][e==2,1];for(let a of Vx){let l=du(a,i,s),c=l<Math.min(t,r)&&ko.intersectsBox(a.box);a.m[0].visible=c&&l<170&&e!=2,a.m[1].visible=c&&e!=1&&(e==2||l+355>170)}for(let a of[Hx,Wx])for(let l of a){let c=du(l,i,s);l.m[0].visible=c<Math.min(t,e==1?120:700)&&ko.intersectsBox(l.box)}for(let a of zp)a.m[0].visible=du(a,i,s)<t&&ko.intersectsBox(a.box);for(let a of Zx)a.visible=e!=1&&Math.hypot(a.box.center.x-i,a.box.center.z-s)<Math.min(t,600)&&ko.intersectsSphere(a.box);let o=e!=1&&Se.uPh.value>.5;if(Mt.ph)for(let a of Mt.ph)a.visible=o;for(let a of Xd())a.visible=o}var bw=ln?[{n:"Battery saver",sh:0,ref:0,d:.65,tree:.3,px:[.9,1.4]},{n:"Balanced",sh:1,ref:1,d:.9,tree:.4,px:[1.2,2.3]},{n:"Best looking",sh:1,ref:1,d:1.05,tree:.6,px:[1.6,3]}]:[{n:"Battery saver",sh:0,ref:0,d:.55,tree:.5,px:[.55,.8]},{n:"Balanced",sh:1,ref:1,d:.8,tree:.8,px:[.7,1]},{n:"Best looking",sh:1,ref:1,d:1.15,tree:1.2,px:[.85,1.25]}],us=()=>bw[Mt.q],hi=ln?1.8:1,Ml=0;function Mw(){let n=Se.uSun.value;if(!us().sh||n.y<.02||U.y>260){Se.uShOn.value=0;return}Se.uShOn.value=1,Se.tShadow.value=null;let t=ln?ke(80+(U.y-je(U.x,U.z))*1.5,80,220):ke(110+(U.y-je(U.x,U.z))*2,110,420);Pn.left=Pn.bottom=-t,Pn.right=Pn.top=t,Pn.near=1,Pn.far=1200,Pn.updateProjectionMatrix();let e=t*2/vu*8,i=t*.55;sn.set(U.x-Math.sin(U.yaw)*i,0,U.z-Math.cos(U.yaw)*i),sn.x=Math.round(sn.x/e)*e,sn.z=Math.round(sn.z/e)*e,Pn.position.copy(sn).addScaledVector(n,600),Pn.lookAt(sn),Pn.updateMatrixWorld(),Pn.matrixWorldInverse.copy(Pn.matrixWorld).invert(),jp(Pn,t*2.2,1);let s=[];Gn.traverse(r=>{if(r.isMesh&&r.visible){let o=null;r.geometry.attributes.aM?o=Jx:r.geometry.attributes.aI&&r.sh&&(o=zo[r.material.uniforms.uZ.value?2:r.material.uniforms.uKind.value==0?0:1]),s.push([r,r.material,r.visible]),o?r.material=o:r.visible=!1}}),We.setRenderTarget(Ex),We.setClearColor(16777215,1),We.clear(),We.render(Gn,Pn),We.setRenderTarget(null);for(let[r,o,a]of s)r.material=o,r.visible=a;Se.uShM.value.multiplyMatrices(Pn.projectionMatrix,Pn.matrixWorldInverse),Se.tShadow.value=Ex.texture}function Sw(){for(let n=0;n<=120;n+=12)for(let t=0;t<16;t++)if(Vn(U.x+Math.cos(t*.3927)*n,U.z+Math.sin(t*.3927)*n)==2)return!0;return!1}var Dp=null,Rx=0,Px=0;function ww(){if(Se.uRefOn.value=0,!us().ref||U.y>90||((Dp===null||Math.hypot(U.x-Rx,U.z-Px)>6)&&(Dp=Sw(),Rx=U.x,Px=U.z),!Dp))return;let n=-.4;Se.tRef.value=null,Yn.fov=Ee.fov,Yn.aspect=Ee.aspect,Yn.near=.1,Yn.far=Ee.far,Yn.updateProjectionMatrix(),Yn.position.set(Ee.position.x,2*n-Ee.position.y,Ee.position.z);let t=new si(-U.pitch,U.yaw,0,"YXZ");Yn.quaternion.setFromEuler(t),Yn.updateMatrixWorld(),Yn.matrixWorldInverse.copy(Yn.matrixWorld).invert(),jp(Yn,ln?260:420,2),Se.uClipOn.value=1,Mt.far.visible=!1;let e=[];for(let i of Ds)!i.b&&i.me.visible&&(i.me.visible=!0);We.setRenderTarget(Gp),We.setClearColor(0,1),We.clear(),We.render(xu,Yn),We.render(Gn,Yn),We.setRenderTarget(null),Se.uClipOn.value=0,Mt.far.visible=!0,Se.tRef.value=Gp.texture,Se.uRefOn.value=1,Se.uRefM.value.multiplyMatrices(Yn.projectionMatrix,Yn.matrixWorldInverse)}var U={x:0,y:3,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,fly:!1,ground:!0,bob:0,eye:1.68};function Fs(n,t,e,i=.32){if(!ti(n,t))return!0;for(let s=0;s<8;s++){let r=n+Math.cos(s*.7854)*i,o=t+Math.sin(s*.7854)*i,a=Vn(r,o);if(a==2&&e<3.2||a==1&&cr(r,o)>e+.75)return!0}return!1}function Xo(n,t,e){let i=null;for(let s=0;s<90&&!i;s+=.5)for(let r=0;r<Math.max(1,s*8);r++){let o=n+Math.cos(r/(s*8||1)*6.283)*s,a=t+Math.sin(r/(s*8||1)*6.283)*s;if(qx(o,a)&&!Fs(o,a,je(o,a))){let l=0;for(let c=0;c<8;c++)Vn(o+Math.cos(c*.785)*1.2,a+Math.sin(c*.785)*1.2)==0&&l++;if(l>=6){i=[o,a];break}}}return i?(wi=null,[U.x,U.z]=i,U.y=je(...i)+.04,U.vx=U.vy=U.vz=0,U.fly=!1,U.ground=!0,e!=null&&(U.yaw=e,U.pitch=0),!0):!1}var In={},Dt={mx:0,my:0,lx:0,ly:0,run:0,up:0,dn:0},Ix=[],Gr=null,Ai=!1,Lx=(n,t,e=.14)=>{let i=Math.hypot(n,t);if(i<e)return[0,0];let s=Math.min(1,(i-e)/(1-e))/i;return[n*s,t*s]};function Tw(n){let t=navigator.getGamepads?[...navigator.getGamepads()].filter(s=>s&&s.connected&&s.buttons.length>=12):[],e=t.find(s=>s.buttons.some(r=>r.pressed)||s.axes.some(r=>Math.abs(r)>.4))||t.find(s=>Gr&&s.index==Gr.index)||t[0];Gr=e||null;let i=[];if(e){for(let s=0;s<17;s++){let r=!!(e.buttons[s]&&e.buttons[s].pressed);i[s]=r&&!Ix[s],Ix[s]=r,r&&!Ai&&(Ai=!0,Oo(!1),Su())}!Ai&&e.axes.some(s=>Math.abs(s)>.5)&&(Ai=!0,Oo(!1),Su())}return[e,i]}var Au=()=>document.body.classList.contains("tch"),Je=!1,Jt={x:0,z:0,s:1.5};function Kx(n){let[t,e]=Tw(n);if(Dt.mx=Dt.my=Dt.lx=Dt.ly=Dt.run=Dt.up=Dt.dn=Dt.level=0,t){[Dt.mx,Dt.my]=Lx(t.axes[0],t.axes[1]);let[s,r]=Lx(t.axes[2]||0,t.axes[3]||0),o=Math.hypot(s,r);Dt.lx=s*o**.6,Dt.ly=r*o**.6;let a=l=>t.buttons[l]?t.buttons[l].value||+t.buttons[l].pressed:0;Dt.run=a(7),Dt.up=a(0),Dt.dn=Math.max(a(6),a(2))}if((In.KeyW||In.ArrowUp)&&(Dt.my=-1),(In.KeyS||In.ArrowDown)&&(Dt.my=1),(In.KeyA||In.ArrowLeft)&&(Dt.mx=-1),(In.KeyD||In.ArrowRight)&&(Dt.mx=1),In.ShiftLeft&&(Dt.run=1),In.Space&&(Dt.up=1),In.KeyC&&(Dt.dn=1),Je||(fx(U,Dt,n,He,Mt.inv),Aw(n)),He){if(e[0]&&Rs("pause"),e[1]||e[9]||e[8]){Rs("stop");return}e[3]&&Rs("air"),(e[4]||e[14])&&Rs(e[4]?"slow":"back"),(e[5]||e[15])&&Rs(e[5]?"fast":"next"),He&&ol(n,Dt);return}if((e[9]||e[8])&&fs(),Je){Iw(n,e);return}if(e[2]&&$t("#card").classList.contains("on")){r1();return}e[3]&&Qp(),e[1]&&wl(),e[14]&&(fi-=1),e[15]&&(fi+=1),e[12]&&a1(),e[13]&&Mu((Mt.q+1)%3);{let s=$t("#card").classList.contains("on");e[4]&&(s?bu(-1):Hp(-1)),e[5]&&(s?bu(1):Hp(1))}e[0]&&!U.fly&&U.ground&&(U.vy=4.2,U.ground=!1);let i=Ee.fov/68;U.yaw-=Dt.lx*2.5*i*n,U.pitch=ke(U.pitch-Dt.ly*(Mt.inv?-1:1)*1.9*i*n,-1.5,1.5)}var wi=null,Ls=null,pu=new k;function jx(n,t){if(He||Je)return;pu.set(n/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(Ee).sub(Ee.position).normalize();let e=Ee.position,i=null,s=e.x,r=e.z;for(let o=.4;o<(U.fly?900:160);o+=U.fly?1:.2){let a=e.x+pu.x*o,l=e.y+pu.y*o,c=e.z+pu.z*o;if(!ti(a,c))break;let u=Vn(a,c);if(u==1&&cr(a,c)>l){i=[s,r];break}if(l<=(u==2?-.4:je(a,c))){if(u==2&&!U.fly){cn("That is water");return}i=[a,c];break}u!=1&&(s=a,r=c)}if(!i){cn("Tap the ground to walk there");return}e1(i[0],i[1])}var Qx=(n,t,e,i,s)=>{let r=Math.ceil(Math.hypot(e-n,i-t)/.4);for(let o=1;o<r;o++)if(Fs(n+(e-n)*o/r,t+(i-t)*o/r,je(n+(e-n)*o/r,t+(i-t)*o/r),s))return!1;return!0};function t1(n,t,e,i){let r=Math.hypot(e-n,i-t),o=Math.ceil((r*.35+50)/.5),a=Math.round(Math.min(n,e)/.5)-o,l=Math.round(Math.min(t,i)/.5)-o,c=Math.round(Math.max(n,e)/.5)+o-a,u=Math.round(Math.max(t,i)/.5)+o-l;if(c*u>25e5)return null;let h=new Float32Array(c*u).fill(1e9),f=new Int32Array(c*u).fill(-1),p=new Uint8Array(c*u),m=N=>{if(!p[N]){let B=(N%c+a)*.5,F=((N/c|0)+l)*.5,G=je(B,F);p[N]=Fs(B,F,G)?1:Fs(B,F,G,.6)?2:3}return p[N]>1},y=(N,B)=>{let F=Math.round(N/.5)-a,G=Math.round(B/.5)-l,z=-1,W=9;for(let tt=-3;tt<=3;tt++)for(let lt=-3;lt<=3;lt++){let St=(G+tt)*c+F+lt,Z=Math.hypot((F+lt+a)*.5-N,(G+tt+l)*.5-B);Z<W&&m(St)&&(W=Z,z=St)}return z},g=y(n,t),x=y(e,i);if(g<0||x<0)return null;let w=x%c,E=x/c|0,b=N=>Math.hypot(N%c-w,(N/c|0)-E),T=[],_=[],d=(N,B)=>{let F=T.length;for(T.push(B),_.push(N);F;){let G=F-1>>1;if(_[G]<=N)break;_[F]=_[G],T[F]=T[G],F=G}_[F]=N,T[F]=B},v=()=>{let N=T[0],B=_.pop(),F=T.pop(),G=T.length;if(G){let z=0;for(;;){let W=z*2+1;if(W>=G||(W+1<G&&_[W+1]<_[W]&&W++,_[W]>=B))break;_[z]=_[W],T[z]=T[W],z=W}_[z]=B,T[z]=F}return N};h[g]=0,d(b(g),g);let S=0,M=new Uint8Array(c*u);for(;T.length&&S++<9e5;){let N=v();if(M[N])continue;if(M[N]=1,N==x)break;let B=N%c,F=N/c|0;for(let G=-1;G<=1;G++)for(let z=-1;z<=1;z++){if(!z&&!G||B+z<1||F+G<1||B+z>=c-1||F+G>=u-1)continue;let W=N+G*c+z;if(M[W]||!m(W)||z&&G&&(!m(N+z)||!m(N+G*c)))continue;let tt=h[N]+(z&&G?1.4142:1)*(p[W]==2?3:1);tt<h[W]-1e-4&&(h[W]=tt,f[W]=N,d(tt+b(W),W))}}if(!M[x])return null;let A=[[e,i]];for(let N=x;N!=g;N=f[N])A.push([(N%c+a)*.5,((N/c|0)+l)*.5]);A.reverse();let I=[],P=[n,t],D=0;for(;D<A.length;){let N=D;for(let B=64;B>=1;B>>=1)for(;N+B<A.length&&Qx(P[0],P[1],...A[N+B],.5);)N+=B;I.push(P=A[N]),D=N+1}return I}function e1(n,t){let e=[[n,t]];if(!U.fly){for(let s=0;s<3&&Fs(n,t,je(n,t));s+=.3){let r=Math.atan2(U.z-t,U.x-n);n+=Math.cos(r)*.3,t+=Math.sin(r)*.3}if(e=[[n,t]],!Qx(U.x,U.z,n,t,.45)){let s=t1(U.x,U.z,n,t);if(!s){cn("No way to walk there from here");return}e=s}}wi={pts:e,i:0,free:!1,st:0,bx:U.x,bz:U.z,re:U.fly};let i=e[e.length-1];Ls||(Ls=new $e(new Ta(.28,.4,28).rotateX(-Math.PI/2),new ao({color:16758087,transparent:!0,opacity:.9,depthTest:!0})),Ls.frustumCulled=!1,Ls.renderOrder=5,Gn.add(Ls)),Ls.position.set(i[0],je(i[0],i[1])+.09,i[1]),Ls.visible=!U.fly}function Aw(n){if(!wi){Ls&&(Ls.visible=!1);return}if(Dt.mx||Dt.my||Dt.up||Dt.dn||He||Je){wi=null;return}hx()&&(wi.free=!0);let t=wi,e=0,i=t.pts[t.i];for(let h=t.i,f=[U.x,U.z];h<t.pts.length;h++)e+=Math.hypot(t.pts[h][0]-f[0],t.pts[h][1]-f[1]),f=t.pts[h];let s=Math.hypot(i[0]-U.x,i[1]-U.z),r=t.i==t.pts.length-1;if(s<(U.fly?4:r?.35:.4)){if(r){wi=null;return}t.i++;return}let o=(i[0]-U.x)/s,a=(i[1]-U.z)/s;if(!t.free&&s>1.5){let h=Math.atan2(-o,-a),f=((h-U.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;U.yaw+=f*(1-Math.exp(-n*2.4)),U.fly||(U.pitch*=Math.exp(-n*.8))}let l=Math.sin(U.yaw),c=Math.cos(U.yaw),u=ke(s/(U.fly?25:.8),.35,1);if(Dt.mx=(o*c-a*l)*u,Dt.my=(o*l+a*c)*u,Dt.run=U.fly?0:ke((e-6)/25,0,.55),U.fly?Dt.level=1:s<2.5&&(Dt.run=Math.min(Dt.run,.08)),t.st+=n,t.st>1.5){if(Math.hypot(U.x-t.bx,U.z-t.bz)<.35){if(t.re){wi=null;return}let h=t.pts[t.pts.length-1],f=(t.tr=(t.tr||0)+1)<4&&t1(U.x,U.z,h[0],h[1]);if(!f){wi=null;return}t.pts=f,t.i=0}t.st=0,t.bx=U.x,t.bz=U.z}}function Qp(){U.fly=!U.fly,U.fly?(U.vy=5,U.ground=!1,cn(!Ai&&Au()?"Flying. Look up or down and push, or hold Up and Down":Ai?"Flying \u2014 A up, LT down, RT faster, Y to land":"Flying. Space up, C down, Shift faster, F to land")):cn("Coming down"),document.body.classList.toggle("fly",U.fly),wi=null}function n1(n){if(Je||He)return;let t=Math.sin(U.yaw),e=Math.cos(U.yaw);if(U.fly){let i=Math.max(1,U.y-gl(U.x,U.z)),s=Be(7+i*.12,32+i*.75,Dt.run)*Math.min(1,Math.hypot(Dt.mx,Dt.my)),r=Dt.level?1:Math.cos(U.pitch),o=Dt.level?0:Math.sin(U.pitch),a=Math.hypot(Dt.mx,Dt.my)||1,l=Dt.mx/a,c=Dt.my/a,u=(l*e+c*t*r)*s,h=(-l*t+c*e*r)*s,f=-c*o*s+(Dt.up-Dt.dn)*(6+i*.25+Dt.run*18),p=1-Math.exp(-n*3.2);U.vx+=(u-U.vx)*p,U.vy+=(f-U.vy)*p,U.vz+=(h-U.vz)*p;let m=U.x+U.vx*n,y=U.z+U.vz*n;U.y=Math.min(U.y+U.vy*n,ln?400:1400),ti(m,U.z)||(m=U.x,U.vx=0,Dx()),ti(m,y)||(y=U.z,U.vz=0,Dx());let g=(w,E)=>{let b=-9;for(let T=0;T<8;T++){let _=w+Math.cos(T*.785)*.45,d=E+Math.sin(T*.785)*.45;Vn(_,d)==1&&(b=Math.max(b,cr(_,d)))}return b>U.y+1.2};g(m,U.z)&&!g(U.x,U.z)&&(m=U.x,U.vx=0),g(m,y)&&!g(U.x,U.z)&&(y=U.z,U.vz=0),U.x=m,U.z=y;let x=gl(U.x,U.z)+(Vn(U.x,U.z)==2?.6:.25);U.y<x&&(U.y=Be(U.y,x,1-Math.exp(-n*14)),U.vy=Math.max(0,U.vy))}else{let i=Math.min(1,Math.hypot(Dt.mx,Dt.my)),s=Be(1.9,7.5,Dt.run)*i,r=Math.hypot(Dt.mx,Dt.my)||1,o=Dt.mx/r,a=Dt.my/r,l=(o*e+a*t)*s,c=(-o*t+a*e)*s,u=1-Math.exp(-n*(U.ground?11:2.5));U.vx+=(l-U.vx)*u,U.vz+=(c-U.vz)*u;let h=Math.max(1,Math.ceil(Math.hypot(U.vx,U.vz)*n/.15));for(let p=0;p<h;p++){let m=U.x+U.vx*n/h,y=U.z+U.vz*n/h;if(!Fs(m,y,U.y))U.x=m,U.z=y;else if(!Fs(m,U.z,U.y))U.x=m;else if(!Fs(U.x,y,U.y))U.z=y;else break}let f=gl(U.x,U.z);if(Vn(U.x,U.z)==2&&U.y<4&&U.y<.4){U.fly=!0,U.y=.6,U.vy=4,cn("You were about to get wet. Flying again.");return}U.vy-=(U.y-f>25?6:14)*n,U.vy=Math.max(U.vy,-28),U.y+=U.vy*n,U.y<=f?(U.y=U.ground?Be(U.y,f,.4)<f-.3?f:Be(U.y,f,1-Math.exp(-n*18)):f,U.vy<0&&(U.vy=0),U.ground=!0):U.y>f+.35?U.ground=!1:U.ground&&(U.y=Be(U.y,f,1-Math.exp(-n*18))),U.bob+=Math.hypot(U.vx,U.vz)*n*1.9}}var Nx=0;function Dx(){performance.now()-Nx>4e3&&(Nx=performance.now(),cn("That is the edge of the map"))}var Ux;function cn(n){let t=$t("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Ux),Ux=setTimeout(()=>t.classList.remove("on"),2800)}var Qn=[],yu=null,zr=!1;function Ew(){let n=Et.lmk;pg.forEach((t,e)=>{let[i,s]=n[e],r=t[2]=="National Monument"?Kp(i,s)+23:Math.max(je(i,s)+7,Vn(i,s)==1?cr(i,s):0),o=document.createElement("div");o.className="tag",o.innerHTML=`<b>${t[2]}</b><span></span>`,$t("#tags").appendChild(o),Qn.push({x:i,z:s,y:r+3,n:t[2],yr:t[3],t:t[4],e:o,s:o.lastChild})})}var Vp="",Fx=0;function tm(n,t){if(Zp){let s=iu(n,t);if(s)return s}let e=1e9,i="";for(let s of Et.lab){let r=s[3]?1.9:1,o=((s[1]-n)**2+(s[2]-t)**2)*r;o<e&&(e=o,i=s[0])}return e<48400?Et.names[i]:""}function Ox(){let n=AMS.photos.geo,t=U.x+Et.ox-n.a[0],e=-U.z+Et.oy-n.a[1],i=t*n.u[0]+e*n.u[1],s=t*n.r[0]+e*n.r[1];return i>5&&i<61&&s>-3&&s<2.5}function Cw(n){let t=Ee.position.x,e=Ee.position.y,i=Ee.position.z,s=Math.hypot(n.x-t,n.z-i),r=Math.ceil(s/3);for(let o=1;o<r;o++){let a=o/r;if(s*(1-a)<30)break;let l=Be(t,n.x,a),c=Be(i,n.z,a);if(Vn(l,c)==1&&cr(l,c)>Be(e,n.y,a))return!1}return!0}function i1(){let n=innerWidth,t=innerHeight;yu=null;let e=510,i=[];for(let r of Qn){let o=Math.hypot(r.x-U.x,r.z-U.z,(r.y-U.y)*.5);sn.set(r.x,r.y,r.z).project(Ee);{let l=sn.z<1&&Math.abs(sn.x)<1,c=o*(l?1:3);o<170&&c<e&&(e=c,yu=r)}let a=U.fly?1500+U.y*2:430;r.on=!Je&&!zr&&!(He&&!He.air&&o>120)&&sn.z<1&&o<a&&o>14&&Math.abs(sn.x)<.94&&Math.abs(sn.y)<.82,r.d=o,r.on&&!U.fly&&(((Ml+r.x|0)%4==0||r.los==null)&&(r.los=Cw(r)),r.on=r.los),r.sx=(sn.x*.5+.5)*n,r.sy=(-sn.y*.5+.5)*t,r.on?i.push(r):r.e.style.opacity=0}i.sort((r,o)=>r.d-o.d);let s=[];i.forEach((r,o)=>{if(o>9||s.some(a=>Math.abs(a.sx-r.sx)<170&&Math.abs(a.sy-r.sy)<44)){r.e.style.opacity=0;return}s.push(r),r.e.style.opacity=ke(1.25-r.d/(U.fly?2600:430),.35,1),r.e.style.transform=`translate(-50%,-100%) translate(${r.sx|0}px,${r.sy|0}px)`,r.s.textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":Math.round(r.d/10)*10+" m"})}var Eu=()=>Zp&&xp()||yu,s1=n=>n.yr!=null;function Sl(n){let t=$t("#card"),[e,i,s]=s1(n)?[n.n,n.yr,n.t]:vp(n);$t("#card h2").textContent=e,$t("#card small").textContent=i,$t("#card p").textContent=s,t.classList.add("on"),Mt.cardL=n,$t("#mark b").textContent=e,$t("#chint").innerHTML=Ai?"<b>LB</b> <b>RB</b> other places here, <b>X</b> route here, <b>B</b> closes":Au()?"Tap another name to read about it. Tap here to close.":"<b>Q</b> other places here, <b>E</b> closes",Cu()}function wl(){if($t("#card").classList.contains("on")){Cl();return}let n=Eu();if(!n){cn("Nothing to tell you about here");return}Sl(n)}function r1(){let n=Mt.cardL;n&&(Cl(),Je||fs(),No(n.x,n.z,n.n))}$t("#cgo").onclick=n=>{n.stopPropagation(),r1()};function Cl(){$t("#card").classList.remove("on"),Mt.cardL=null,Cu()}function bu(n){let t=[...yp(),...Qn.filter(i=>i.on&&i.d<430).map(i=>[i,i.sx])].sort((i,s)=>i[1]-s[1]).map(i=>i[0]);if(!t.length)return;let e=t.indexOf(Mt.cardL);Sl(t[e<0?0:(e+n+t.length)%t.length])}function Rw(n){let t=n.x-U.x,e=n.z-U.z,i=Math.hypot(t,e),s=((Math.atan2(-t,-e)-U.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,r=Math.abs(s),o=r<.3?"straight ahead":r>2.5?"behind you":r<1.1?s>0?"ahead on the left":"ahead on the right":s>0?"on your left":"on your right";return(i<950?Math.max(5,Math.round(i/5)*5)+" m":(i/1e3).toFixed(1)+" km")+", "+o}function Cu(){let n=$t("#mark"),t=$t("#card").classList.contains("on")&&!Je&&!zr&&Mt.cardL,e=Eu();for(let y of Qn)y.e.classList.toggle("cand",!t&&y==e),y.e.classList.toggle("gone",y==t);if(_p(t||null,t?null:e),n.classList.toggle("on",!!t),!t)return;let i=innerWidth,s=innerHeight,r=s1(t)?t.y:je(t.x,t.z)+3.1;sn.set(t.x,r,t.z).applyMatrix4(Ee.matrixWorldInverse);let o=sn.z>-.1,a=sn.x,l=sn.y;sn.set(t.x,r,t.z).project(Ee);let c=(sn.x*.5+.5)*i,u=(-sn.y*.5+.5)*s,h=n.offsetWidth/2+10,f=Math.max(64,n.offsetHeight+58),p="";(o||c<h||c>i-h)&&(p=(o?a:c-i/2)<0?"l":"r",o&&(u=s*.45)),c=p=="l"?h:p=="r"?i-h:c,u=ke(u,f,s*.62),n.className="on "+p,n.style.transform=`translate(-50%,-100%) translate(${c|0}px,${u|0}px)`;let m=Rw(t);$t("#cdir").textContent!=m&&($t("#cdir").textContent=m)}function o1(n,t){for(let i of Qn)if(i.on&&+i.e.style.opacity>0&&Up(i.e,n,t))return Sl(i),!0;let e=bp(i=>Up(i,n,t));return e?(Sl(e),!0):Mt.cardL&&Up($t("#mark"),n,t)?(Cl(),!0):!1}var Up=(n,t,e)=>{let i=n.getBoundingClientRect(),s=10;return i.width&&t>i.left-s&&t<i.right+s&&e>i.top-s&&e<i.bottom+s};function a1(){zr=!zr,document.body.classList.toggle("clean",zr),zr&&cn("Clean view. D-pad up to bring the labels back")}function Mu(n){Mt.q=n,Mt.cap=0,hi=us().px[1],yl(),zx(),cn("Graphics: "+us().n)}var Go=0;function Hp(n){do Go=(Go+n+Qn.length)%Qn.length;while(!ti(Qn[Go].x,Qn[Go].z));em(Go)}function em(n){let t=Qn[n];Go=n,Cl(),nm(()=>{if(n==0){Wp();return}let e=t.x,i=t.z,s=null,r=ru(e,i)?40:Math.max(8,t.y-3-je(e,i)),o=ke(r*1.5,26,95);for(let a=20;a<=125;a+=5)for(let l=0;l<24;l++){let c=l*.2618,u=e+Math.sin(c)*a,h=i+Math.cos(c)*a;if(!qx(u,h)||!ti(u,h)||ru(u,h))continue;let f=0;for(;f<a&&Vn(u-Math.sin(c)*f,h-Math.cos(c)*f)!=1;)f+=1;let p=a-f,m=0;for(let x=0;x<8;x++)Vn(u+Math.cos(x*.785)*3,h+Math.sin(x*.785)*3)!=1&&m++;let y=0;for(let x=0;x<8;x++)Vn(u+Math.cos(x*.785)*9,h+Math.sin(x*.785)*9)!=1&&y++;let g=(y<4?-25:0)-Math.max(0,o-a)*.5+Math.min(f,o)-p*.9+m*1.5-Math.abs(f-o)*.35;(!s||g>s[0])&&(s=[g,u,h])}s?Xo(s[1],s[2]):Xo(e,i),U.yaw=Math.atan2(U.x-e,U.z-i),U.pitch=ke(Math.atan2(t.y-3-U.y,Math.hypot(U.x-e,U.z-i))*.55,.02,.55)}),cn(t.n)}function nm(n){$t("#fade").classList.add("on"),setTimeout(async()=>{n();{let t=performance.now();for(Wo();!$x()&&performance.now()-t<9e3;)await new Promise(e=>setTimeout(e,60)),Wo()}setTimeout(()=>$t("#fade").classList.remove("on"),120)},240)}function Wp(){let[n,t]=Mt.alley(18.5,-.75),[e,i]=Mt.alley(40,-.2);Xo(n,t),U.yaw=Math.atan2(n-e,t-i),U.pitch=.06}function Su(){let n=Ai;$t("#keys").innerHTML=n?"<b>Y</b>fly / land<b>RT</b>faster<b>B</b>about this place<b>LB RB</b>next landmark<b>\u2630</b>map<b>\u25C4 \u25BA</b>time of day":"<b>WASD</b>move<b>mouse</b>look<b>Shift</b>faster<b>F</b>fly / land<b>E</b>about this place<b>P</b>photos on / off<b>M</b>map<b>[&nbsp;]</b>time of day"}var l1,Ei=$t("#map"),kt=Ei.getContext("2d");function fs(){Je=!Je,document.body.classList.toggle("menu",Je),Je?(document.pointerLockElement&&document.exitPointerLock(),Jt.x=U.x,Jt.z=U.z,hs=null,fp()):($t("#find").blur(),c1())}var hs=null,ui=null,Mn=null,xl=null,pl=!1,Ru=(n,t)=>{let e=(t-4.9003)*67900,i=-(n-52.3789)*111250;if(!(Math.hypot(e,i)<25e3))return isFinite(e+i)?[e,i,1]:null;for(let s=0;s<6;s++){let[r,o]=nl(e,i);e+=(t-o)*67900,i-=(n-r)*111250}return[e,i]};function c1(){xl!=null&&(navigator.geolocation.clearWatch(xl),xl=null),Mn=null,pl=!1}function h1(){if(Mn){ti(Mn.x,Mn.z)?Xp(Mn.x,Mn.z,"You are here"):Bx();return}if(!navigator.geolocation){cn("This device cannot share its location");return}pl=!0,cn("Finding you"),xl==null&&(xl=navigator.geolocation.watchPosition(n=>{let t=Ru(n.coords.latitude,n.coords.longitude);if(!t)return;let e=!Mn;Mn={x:t[0],z:t[1],r:n.coords.accuracy||20},e&&pl&&(pl=!1,ti(Mn.x,Mn.z)?Xp(Mn.x,Mn.z,"You are here"):Bx())},n=>{pl=!1,c1(),cn(n.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")},{enableHighAccuracy:!0,maximumAge:5e3,timeout:2e4}))}var Pw=()=>new Promise((n,t)=>{if(!navigator.geolocation)return t(new Error("This device cannot share its location"));navigator.geolocation.getCurrentPosition(e=>{let i=Ru(e.coords.latitude,e.coords.longitude);if(!i||!ti(i[0],i[1])){let s=i?Math.hypot(i[0],i[1])/1e3:0;return t(new Error(`You are ${s?s<10?s.toFixed(1)+" km":Math.round(s)+" km":"far"} from Centraal, outside this map. Starting from where you stand in the app`))}n({x:i[0],z:i[1]})},e=>t(new Error(e.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")),{enableHighAccuracy:!0,maximumAge:15e3,timeout:15e3})});function Bx(){let n=Math.hypot(Mn.x,Mn.z)/1e3;cn(`You are ${n<10?n.toFixed(1):Math.round(n)} km from Centraal, outside this map`)}$t("#me").onclick=()=>h1();function Xp(n,t,e,i){hs=e?{x:n,z:t,n:e}:null,ui=[n,t],!i&&Jt.s<1.6&&(Jt.s=2.2)}var Tl=()=>hs&&Math.hypot(hs.x-Jt.x,hs.z-Jt.z)<12?hs.n:null;function Iw(n,t){let e=1100/Jt.s*n;if(ui){let i=1-Math.exp(-n*11);Jt.x+=(ui[0]-Jt.x)*i,Jt.z+=(ui[1]-Jt.z)*i,Math.hypot(ui[0]-Jt.x,ui[1]-Jt.z)<.3&&([Jt.x,Jt.z]=ui,ui=null)}if(Gr){(Dt.mx||Dt.my)&&(ui=null,cp()),Jt.x+=Dt.mx*e,Jt.z+=Dt.my*e,Jt.s=ke(Jt.s*Math.exp(-Dt.ly*1.6*n),.25,8),Fp-=n;let i=s=>Gr.buttons[s]&&Gr.buttons[s].pressed;for(let[s,r]of[[13,()=>tu(1)],[12,()=>tu(-1)],[14,()=>eu(-1)],[15,()=>eu(1)]])i(s)&&(t[s]||Fp<0)&&(Fp=t[s]?.35:.08,r());t[0]&&(lp()||u1()),t[2]&&!up()&&il(Jt.x,Jt.z,Tl()),t[7]&&No(Jt.x,Jt.z,Tl()),t[1]&&fs(),t[3]&&sl(1),t[4]&&!nu(-1)&&sl(-1),t[5]&&!nu(1)&&sl(1)}Je&&f1()}var Fp=0;function u1(){let n=Jt.x,t=Jt.z,e=Tl(),i=Qn.findIndex(s=>s.n==e);if(!ti(n,t)){cn("That is outside the map");return}if(fs(),i>=0){em(i);return}nm(()=>{Xo(n,t)||cn("No dry land there")})}function f1(){let n=Ei.clientWidth,t=Ei.clientHeight,e=Jt.s*.6,i=Math.min(2,devicePixelRatio||1);Ei.width=n*i,Ei.height=t*i,kt.setTransform(i,0,0,i,0,0),Jt.x=ke(Jt.x,-3300,2400),Jt.z=ke(Jt.z,-2400,3100),kt.fillStyle="#24282e",kt.fillRect(0,0,n,t);let s=a=>(a-Jt.x)*e+n/2,r=a=>(a-Jt.z)*e+t/2;kt.imageSmoothingEnabled=!0,kt.drawImage(l1,s(Et.x0-Et.ox),r(-(Et.y1-Et.oy)),(Et.x1-Et.x0)*e,(Et.y1-Et.y0)*e),dp(kt,s,r,e,n,t),kt.font='600 13px "Segoe UI",system-ui',kt.textAlign="center";for(let a of Qn){let l=s(a.x),c=r(a.z);l<-50||c<0||l>n+50||c>t||(kt.fillStyle="#ffb547",kt.beginPath(),kt.arc(l,c,4,0,7),kt.fill(),e>.5&&(kt.lineWidth=3,kt.strokeStyle="#15181c",kt.strokeText(a.n,l,c-9),kt.fillStyle="#fff",kt.fillText(a.n,l,c-9)))}if(pp(kt,s,r),Mn){let a=s(Mn.x),l=r(Mn.z);kt.fillStyle="#3d8bff33",kt.beginPath(),kt.arc(a,l,Math.max(8,Mn.r*e),0,7),kt.fill(),kt.fillStyle="#3d8bff",kt.strokeStyle="#fff",kt.lineWidth=3,kt.beginPath(),kt.arc(a,l,8,0,7),kt.fill(),kt.stroke()}kt.save(),kt.translate(s(U.x),r(U.z)),kt.rotate(-U.yaw),kt.fillStyle="#ff4d3d",kt.strokeStyle="#fff",kt.lineWidth=2,kt.beginPath(),kt.moveTo(0,-12),kt.lineTo(8,9),kt.lineTo(0,5),kt.lineTo(-8,9),kt.closePath(),kt.fill(),kt.stroke(),kt.restore(),kt.strokeStyle="#fff",kt.lineWidth=2,kt.beginPath(),kt.arc(n/2,t/2,11,0,7),kt.moveTo(n/2-18,t/2),kt.lineTo(n/2-6,t/2),kt.moveTo(n/2+6,t/2),kt.lineTo(n/2+18,t/2),kt.moveTo(n/2,t/2-18),kt.lineTo(n/2,t/2-6),kt.moveTo(n/2,t/2+6),kt.lineTo(n/2,t/2+18),kt.stroke();let o=ti(Jt.x,Jt.z);{let a=ui?hs?hs.n:$t("#pname").textContent:o?Tl()||tm(Jt.x,Jt.z)||"Here":"Outside the map";$t("#pname").textContent!=a&&($t("#pname").textContent=a),$t("#under").classList.toggle("no",!o)}}var Ns=new Map,vl=0,_l=0;Ei.onpointerdown=n=>{Ns.set(n.pointerId,[n.clientX,n.clientY]),Ei.setPointerCapture?.(n.pointerId),Ns.size==1&&(vl=0),_l=0};Ei.onpointermove=n=>{let t=Ns.get(n.pointerId);if(!t)return;let e=Jt.s*.6;if(Ns.size==1){let i=n.clientX-t[0],s=n.clientY-t[1];vl+=Math.abs(i)+Math.abs(s),vl>6&&(ui=null,Jt.x-=i/e,Jt.z-=s/e)}if(Ns.set(n.pointerId,[n.clientX,n.clientY]),Ns.size==2){vl=99;let[i,s]=[...Ns.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);_l&&(Jt.s=ke(Jt.s*r/_l,.25,8)),_l=r}};Ei.onpointerup=Ei.onpointercancel=n=>{if(Ns.size==1&&vl<=6&&n.type=="pointerup"){let t=Ei.getBoundingClientRect(),e=Jt.s*.6;hs=null,ui=[Jt.x+(n.clientX-t.left-t.width/2)/e,Jt.z+(n.clientY-t.top-t.height/2)/e]}Ns.delete(n.pointerId),_l=0};Ei.onwheel=n=>{Jt.s=ke(Jt.s*Math.exp(-n.deltaY*.0012),.25,8),n.preventDefault()};addEventListener("keydown",n=>{if(n.target.id=="find"){n.code=="Escape"&&fs(),n.code=="Enter"&&($t("#list .row")?.click(),$t("#find").blur());return}if(n.target.tagName!="INPUT"&&!In[n.code]&&(In[n.code]=!0,(n.code=="KeyM"||n.code=="Escape"&&Je)&&fs(),!Je)){if(He){let t={Space:"pause",Escape:"stop",KeyF:"air",BracketLeft:"slow",BracketRight:"fast",KeyN:"next",KeyB:"back"}[n.code];t&&Rs(t),n.preventDefault();return}n.code=="KeyF"&&Qp(),n.code=="KeyP"&&Za(),n.code=="KeyE"&&wl(),n.code=="KeyQ"&&($t("#card").classList.contains("on")?bu(1):wl()),n.code=="BracketLeft"&&(fi-=1),n.code=="BracketRight"&&(fi+=1),n.code=="KeyH"&&a1(),n.code=="KeyG"&&Mu((Mt.q+1)%3),n.code=="KeyN"&&Hp(1),n.code=="Space"&&!U.fly&&U.ground&&(U.vy=4.2,U.ground=!1),["Space","ArrowUp","ArrowDown"].includes(n.code)&&n.preventDefault()}});addEventListener("keyup",n=>{In[n.code]=!1});addEventListener("blur",()=>{for(let n in In)In[n]=!1});bl.onclick=()=>{!ln&&!document.body.classList.contains("tch")&&!Je&&!Al.has("shot")&&bl.requestPointerLock?.()};addEventListener("mousemove",n=>{document.pointerLockElement==bl&&!Je&&(U.yaw-=n.movementX*.0021,U.pitch=ke(U.pitch-n.movementY*.0021*(Mt.inv?-1:1),-1.5,1.5))});document.querySelectorAll("#tour button").forEach(n=>n.onclick=()=>Rs(n.dataset.k));$t("#mclose").onclick=()=>fs();$t("#open").onclick=()=>fs();function qp(){let n=innerWidth,t=innerHeight;We.setPixelRatio(Math.min(hi,ln?devicePixelRatio:1.5)),We.setSize(n,t,!1),Ee.aspect=n/t,Ee.updateProjectionMatrix();let e=ln?1:us().ref==1?.5:1;Gp.setSize(Math.max(2,n*e|0),Math.max(2,t*e|0))}addEventListener("resize",()=>{yl(),Je&&wu()});var Yp=0,Op=0,mu=0,$p=!1,yl=()=>{$p=!0};function wu(){$p&&($p=!1,qp()),Ml++,Se.uTime.value=performance.now()/1e3%3600;let n=Math.max(0,U.y-2);Ee.position.set(U.x,U.y+(U.fly?.6:U.eye+Math.sin(U.bob*3.14)*.022*Math.min(1,Math.hypot(U.vx,U.vz)/2)),U.z),Ee.rotation.set(U.pitch,U.yaw,0,"YXZ"),Ee.near=ke(.08+n*.012,.08,3),Ee.updateProjectionMatrix(),Ee.updateMatrixWorld(),Se.uEye.value.copy(Ee.position);let t=Math.min(fw(),(ln?U.fly?ke(1100+n*12,1100,2500):900:ke(1e3+n*42,1e3,7e3))*us().d*(Mt.dk||1));Se.uFog.value=ln||t<900?1.65/t:1.35/ke(t*1.15,900,8500),We.info.reset(),_w(),Mw(),Se.uEye.value.copy(Ee.position),ww(),jp(Ee,t,0),We.setClearColor(0,1),We.clear(),We.render(xu,Ee),We.render(Gn,Ee)}function d1(n){requestAnimationFrame(d1);let t=n-Yp;Yp=n;let e=Math.min(.05,t/1e3);if(Kx(e),Math.abs(fi-qi)>.001&&(qi+=(fi-qi)*(1-Math.exp(-e*2.2)),fi>=24&&qi>=24&&(qi-=24,fi-=24),fi<0&&qi<0&&(qi+=24,fi+=24)),n1(e),(!Je||Ml%10==0)&&wu(),Ml%2==0&&(i1(),gp(Je||zr),Cu()),n-Fx>350){Fx=n;let i=Ox()?"Haringpakkerssteeg":tm(U.x,U.z);i!=Vp&&(Vp=i,$t("#st").textContent=i);let s=(qi+24)%24;$t("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(U.fly&&"  \xB7  "+Math.max(0,U.y-je(U.x,U.z))|0||""),$t("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(U.fly?`  \xB7  ${Math.max(0,Math.round(U.y-je(U.x,U.z)))} m up`:"");let r=Eu(),o=r?r.n:"";$t("#near").textContent=o&&!$t("#card").classList.contains("on")?!Ai&&Au()?o:`${Ai?"B":"E"}  ${o}`:"",$t("#card").classList.contains("on")&&Mt.cardL&&Math.hypot(Mt.cardL.x-U.x,Mt.cardL.z-U.z)>(Mt.cardL.yr==null?100:450)&&Cl()}if(n-Tx>250&&(Tx=n,Wo(),Wd(U),!Je&&!He&&(qd(U),Yd(Ox()?"":iu(U.x,U.z),U,.25)),document.body.classList.toggle("fly",U.fly&&!He),$t("#tfly").textContent=U.fly?"Land":"Fly"),Je||dx(t),t<200&&!Je&&(Op+=t,mu++,mu>=45)){let i=Op/mu,[s,r]=us().px;Mt.ms=i,ln&&!Mt.half&&i>31&&i<36&&hi<=s&&(Mt.hc=(Mt.hc||0)+1)>4&&(Mt.half=1,Mt.dk=1,hi=(s+r)/2,yl());let o=Mt.half?37:18.6,a=Mt.half?34.5:16.9;i>o&&hi>s?(Mt.rise&&performance.now()-Mt.rise<12e3&&(Mt.cap=Math.max(s,hi-.1)),hi=Math.max(s,hi-.1),yl()):i>o&&hi<=s?Mt.dk=Math.max(.45,(Mt.dk||1)-.08):i<a&&(Mt.dk||1)<1?Mt.dk=Math.min(1,Mt.dk+.04):i<a&&hi<Math.min(r,Mt.cap||9)-.01&&(Mt.up=(Mt.up||0)+1)>6&&(hi=Math.min(r,Mt.cap||9,hi+.15),Mt.up=0,Mt.rise=performance.now(),yl()),i>a+.6&&(Mt.up=0),Op=mu=0}}var im={build:"13",phone:ln,quiet:Al.has("shot"),home:!!navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,touring:()=>!!He,fly:()=>Qp(),tap:(n,t)=>{o1(n,t)||jx(n,t)},changed:n=>{n&&(Ai=!1),Su()},now:()=>({street:Vp||"the alley",fly:U.fly,tiles:[...Ti.values()].filter(n=>n.ok).length,tris:(We.info.render.triangles/1e6).toFixed(2),px:hi.toFixed(1)}),stats:()=>({...im.now(),q:us().n,dk:(Mt.dk||1).toFixed(2)+(Mt.half?", 30 fps mode":""),load:Mt.load,gpu:(()=>{try{let n=We.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"?"}})()})};bl.addEventListener("webglcontextlost",n=>{n.preventDefault(),$t("#lost").classList.add("on")});$t("#again").onclick=()=>location.reload();$t("#shx").onclick=()=>cl();"serviceWorker"in navigator&&location.protocol!="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});async function p1(){if(!location.hash.startsWith("#w="))return;let n=await fu(location.hash);if(history.replaceState(null,"",location.pathname+location.search),!n||!n.stops.length){cn("That walk link is damaged");return}su(n),ln&&!im.home&&Lp(n)}addEventListener("hashchange",p1);var Lw=()=>{let n=(fi+24)%24;return String(n|0).padStart(2,"0")+":"+String(Math.round(n%1*60)).padStart(2,"0")},Nw={swipe:n=>n===void 0?lx():cx(n),nowMin:()=>{try{let[n,t]=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).split(":");return+n*60+ +t}catch{return 600}},fix:Pw,phone:ln,send:n=>Pp(n),bring:()=>Ip(n=>su(n),(n,t)=>{let e=Ru(n,t);return e&&!e[2]?e:null}),report:()=>px(),clock:Lw,time:n=>{fi+=n},db:An,ready:bd,check:()=>wo(ln),saveAll:n=>Md(ln,n)};(async()=>{try{await hw(),l1=await Jp(AMS.photos.map),uw(),yw(),await vw(),xw(),Ew(),await op({P:U,H:Et,U:Se,ST:Mt,scene:Gn,cam:Ee,terr:je,surf:gl,cell:Vn,roofH:cr,inside:ti,place:Xo,fade:nm,toast:cn,mat:lr,lms:Qn,mapC:Jt,focus:Xp,stopGlide:()=>{ui=null,hs=null},pickName:Tl,goto:u1,closeMenu:()=>{Je&&fs()},padOn:()=>Ai&&!!Gr,saveSt:zx,setQ:Mu,QL:us,X:Nw,refit:mw,showPh:n=>{Se.uPh.value=n?1:0},isMenu:()=>Je},Mt.sd),Zp=!0,qp(),Su(),Wp(),window.G={PH:Yh,choose:Sl,others:bu,tapLabel:o1,marker:Cu,cand:Eu,get near(){return yu},tapWalk:jx,goTo:e1,local:Ru,whereAmI:h1,SH:Np,DB:Sd,get auto(){return wi},stop:()=>{wi=null},touchy:Au,stream:()=>Wo(),tilesInfo:()=>[Ti.size,Ds.length],get hb(){return ar(Et.hboats[0],Et.hboats[1]*6,Float32Array)},PL:Mp,H:Et,P:U,U:Se,ST:Mt,R:We,cam:Ee,draw:wu,step:n1,control:Kx,place:Xo,lms:Qn,goLM:em,cell:Vn,terr:je,roofH:cr,inside:ti,street:tm,setHour:n=>{qi=fi=n},setQ:Mu,toggleMenu:fs,tags:i1,mapC:Jt,drawMap:f1,size:qp,inp:Dt,K:In,info:wl,fr:()=>Ml,list,start:Wp,blocked:Fs,surf:gl},kr(.97,"Opening the door");{ux({...im,info:()=>wl()}),U.vx=U.vz=0,Wo();for(let n=0;!$x()&&n<900;n++)await new Promise(t=>setTimeout(t,60)),Wo(),n%8==0&&kr(.7+.25*Math.min(1,n/80),"Laying out the first streets");Mt.load=((performance.now()-Mt.t0)/1e3).toFixed(1)}wu(),$t("#load").classList.add("off"),Al.has("shot")?window.READY=1:requestAnimationFrame(n=>{Yp=n,d1(n)}),p1(),setTimeout(()=>{$t("#sharebox.on,#help.on")||cn("Haringpakkerssteeg, Amsterdam")},900)}catch(n){console.error(n),$t("#ltxt").textContent="Could not start: "+(n.message||n)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
